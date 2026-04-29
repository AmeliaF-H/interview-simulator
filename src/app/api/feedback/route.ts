import { NextResponse } from "next/server";

import { getAnthropic, MODEL } from "@/lib/anthropic";
import { getProfile } from "@/lib/profile";
import {
  buildFeedbackUserPrompt,
  buildSystemPrompt,
  returnFeedbackTool,
} from "@/lib/prompts";
import {
  feedbackModelOutputSchema,
  feedbackRequestSchema,
} from "@/lib/schemas";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = feedbackRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid request.", details: parsed.error.flatten() },
      { status: 400 }
    );
  }
  const { question, answer, answerMode, jobDescription } = parsed.data;

  let client;
  try {
    client = getAnthropic();
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Server misconfigured." },
      { status: 500 }
    );
  }

  const profile = await getProfile();
  const systemPrompt = buildSystemPrompt(profile);
  const userPrompt = buildFeedbackUserPrompt({
    questionPrompt: question.prompt,
    category: question.category,
    difficulty: question.difficulty,
    answer,
    answerMode,
    jobDescription,
  });

  let response;
  try {
    response = await client.messages.create({
      model: MODEL,
      max_tokens: 1500,
      system: [
        {
          type: "text",
          text: systemPrompt,
          cache_control: { type: "ephemeral" },
        },
      ],
      tools: [returnFeedbackTool],
      tool_choice: { type: "tool", name: "return_feedback" },
      messages: [{ role: "user", content: userPrompt }],
    });
  } catch (error) {
    console.error("Anthropic API error (feedback):", error);
    return NextResponse.json(
      { error: "Failed to generate feedback. Please try again." },
      { status: 502 }
    );
  }

  const toolUse = response.content.find((block) => block.type === "tool_use");
  if (!toolUse || toolUse.type !== "tool_use") {
    return NextResponse.json(
      { error: "Model did not return a structured response." },
      { status: 502 }
    );
  }

  const validated = feedbackModelOutputSchema.safeParse(toolUse.input);
  if (!validated.success) {
    console.error("Feedback output failed validation:", validated.error.flatten());
    return NextResponse.json(
      { error: "Model returned an invalid format." },
      { status: 502 }
    );
  }

  let feedback = validated.data;
  if (question.category !== "behavioral" && feedback.starEvaluation) {
    const { starEvaluation: _omit, ...rest } = feedback;
    feedback = rest;
  }

  return NextResponse.json({ feedback });
}
