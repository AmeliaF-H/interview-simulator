import { NextResponse } from "next/server";
import crypto from "crypto";

import { getAnthropic, MODEL } from "@/lib/anthropic";
import { getProfile } from "@/lib/profile";
import {
  buildGenerateQuestionsUserPrompt,
  buildSystemPrompt,
  returnQuestionsTool,
} from "@/lib/prompts";
import {
  generateQuestionsRequestSchema,
  questionsModelOutputSchema,
} from "@/lib/schemas";
import type { Question } from "@/lib/types";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = generateQuestionsRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid request.", details: parsed.error.flatten() },
      { status: 400 }
    );
  }
  const { category, difficulty, count, jobDescription } = parsed.data;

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
  const userPrompt = buildGenerateQuestionsUserPrompt({
    category,
    difficulty,
    count,
    jobDescription,
  });

  let response;
  try {
    response = await client.messages.create({
      model: MODEL,
      max_tokens: 2048,
      system: [
        {
          type: "text",
          text: systemPrompt,
          cache_control: { type: "ephemeral" },
        },
      ],
      tools: [returnQuestionsTool],
      tool_choice: { type: "tool", name: "return_questions" },
      messages: [{ role: "user", content: userPrompt }],
    });
  } catch (error) {
    console.error("Anthropic API error (generate-questions):", error);
    return NextResponse.json(
      { error: "Failed to generate questions. Please try again." },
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

  const validated = questionsModelOutputSchema.safeParse(toolUse.input);
  if (!validated.success) {
    console.error("Model output failed validation:", validated.error.flatten());
    return NextResponse.json(
      { error: "Model returned an invalid format." },
      { status: 502 }
    );
  }

  const questions: Question[] = validated.data.questions.map((q) => ({
    id: crypto.randomUUID(),
    category,
    difficulty,
    prompt: q.prompt,
    multipleChoiceOptions: q.multipleChoiceOptions,
  }));

  return NextResponse.json({ questions });
}
