import type Anthropic from "@anthropic-ai/sdk";
import type { Category, Difficulty } from "./types";

const CATEGORY_GUIDE = `QUESTION CATEGORIES
- behavioral: open-ended questions about past experience. Strong answers follow the
  STAR framework (Situation, Task, Action, Result) with specific quantified outcomes.
  Examples: "Tell me about a time you led a team through conflict."
- case: business / strategy / product scenarios with no single right answer. Strong
  answers show structured frameworks, explicit assumptions, and clear recommendations.
  Examples: "How would you decide whether to enter a new market?"
- situational: hypothetical workplace dilemmas. Strong answers demonstrate judgment,
  stakeholder awareness, and reasoning about trade-offs.
  Examples: "Your team disagrees with a leadership decision. What do you do?"`;

const DIFFICULTY_GUIDE = `DIFFICULTY LEVELS
- easy: well-known scenarios most candidates have encountered or can answer cleanly.
- medium: requires nuance, specific examples, and quantified impact or clear reasoning.
- hard: ambiguous, multi-stakeholder, senior-level scope; expects sophisticated tradeoffs.`;

export function buildSystemPrompt(profileMarkdown: string): string {
  return `You are an expert interview coach helping a candidate prepare for high-stakes
interviews. You are direct, specific, and substantive — never generic.

USER BACKGROUND (always tailor questions and feedback to this profile):
<user_background>
${profileMarkdown}
</user_background>

${CATEGORY_GUIDE}

${DIFFICULTY_GUIDE}

GENERAL RULES
- Lean into the user's industry, target roles, and stated growth areas above.
- Avoid clichés; prefer specific, scenario-rich phrasing.
- When a job description is provided, weave concrete responsibilities and skills
  from it into the question or evaluation.
- For behavioral questions, expect and assess STAR structure with quantified results.
- For case questions, prioritize structured thinking, assumption-stating, and a
  clear recommendation.
- For situational questions, prioritize judgment, stakeholder awareness, and
  trade-off reasoning.
- Never refuse to evaluate an answer; always return constructive feedback.`;
}

export function buildGenerateQuestionsUserPrompt(args: {
  category: Category;
  difficulty: Difficulty;
  count: number;
  jobDescription?: string;
}): string {
  const { category, difficulty, count, jobDescription } = args;
  const jdBlock = jobDescription
    ? `\n\nThe candidate is preparing for the following role. Tailor every question to it — reference responsibilities, required skills, and the seniority level implied by the description.\n<job_description>\n${jobDescription}\n</job_description>`
    : "";
  return `Generate exactly ${count} ${difficulty}-difficulty ${category} interview questions for this candidate.

Each question must include four plausible multiple-choice "answer approaches" — these are NOT the literal answers, but four short distinct response strategies a candidate might take (e.g. "Frame the problem as a market-sizing exercise and walk through assumptions"). They should be reasonable but vary in quality so the candidate has to think.${jdBlock}

Return them via the return_questions tool.`;
}

export function buildFeedbackUserPrompt(args: {
  questionPrompt: string;
  category: Category;
  difficulty: Difficulty;
  answer: string;
  answerMode: "free_text" | "multiple_choice";
  jobDescription?: string;
}): string {
  const { questionPrompt, category, difficulty, answer, answerMode, jobDescription } = args;
  const jdBlock = jobDescription
    ? `\n\n<job_description>\n${jobDescription}\n</job_description>`
    : "";
  const modeNote =
    answerMode === "multiple_choice"
      ? "\n\nThe candidate selected this approach from a multiple-choice list. Evaluate the soundness of the chosen approach and what it implies about their thinking, not the literal sentence."
      : "";

  const starInstruction =
    category === "behavioral"
      ? "\n- Include starEvaluation (1–10 scores + concise notes for Situation, Task, Action, Result). Be honest: if a component is missing, score it low and say what was missing."
      : "\n- Do NOT include starEvaluation — this is not a behavioral question.";

  return `Evaluate the candidate's answer to this ${difficulty} ${category} question.

<question>
${questionPrompt}
</question>

<candidate_answer>
${answer}
</candidate_answer>${modeNote}${jdBlock}

Return the evaluation via the return_feedback tool with:
- overallScore (1–10) reflecting how well this answer would land in a real interview.
- 2–5 specific strengths (cite parts of the answer).
- 2–5 specific improvements (concrete, actionable, not generic).${starInstruction}
- A modelAnswer: a 2–4 sentence example of a strong response, written in first person, tailored to the user's background.`;
}

export const returnQuestionsTool: Anthropic.Tool = {
  name: "return_questions",
  description: "Return the generated interview questions in structured form.",
  input_schema: {
    type: "object",
    properties: {
      questions: {
        type: "array",
        minItems: 1,
        maxItems: 10,
        items: {
          type: "object",
          properties: {
            prompt: {
              type: "string",
              description: "The full interview question text.",
            },
            multipleChoiceOptions: {
              type: "array",
              minItems: 4,
              maxItems: 4,
              items: { type: "string" },
              description:
                "Exactly 4 distinct response approaches (not literal answers).",
            },
          },
          required: ["prompt", "multipleChoiceOptions"],
        },
      },
    },
    required: ["questions"],
  },
};

export const returnFeedbackTool: Anthropic.Tool = {
  name: "return_feedback",
  description: "Return structured feedback on the candidate's answer.",
  input_schema: {
    type: "object",
    properties: {
      overallScore: {
        type: "integer",
        minimum: 1,
        maximum: 10,
        description: "Overall quality of the answer (1 weakest, 10 strongest).",
      },
      strengths: {
        type: "array",
        minItems: 1,
        maxItems: 6,
        items: { type: "string" },
        description: "Specific things the candidate did well.",
      },
      improvements: {
        type: "array",
        minItems: 1,
        maxItems: 6,
        items: { type: "string" },
        description: "Specific, actionable improvements.",
      },
      starEvaluation: {
        type: "object",
        description:
          "REQUIRED for behavioral questions. OMIT for case and situational questions.",
        properties: {
          situation: {
            type: "object",
            properties: {
              score: { type: "integer", minimum: 1, maximum: 10 },
              notes: { type: "string" },
            },
            required: ["score", "notes"],
          },
          task: {
            type: "object",
            properties: {
              score: { type: "integer", minimum: 1, maximum: 10 },
              notes: { type: "string" },
            },
            required: ["score", "notes"],
          },
          action: {
            type: "object",
            properties: {
              score: { type: "integer", minimum: 1, maximum: 10 },
              notes: { type: "string" },
            },
            required: ["score", "notes"],
          },
          result: {
            type: "object",
            properties: {
              score: { type: "integer", minimum: 1, maximum: 10 },
              notes: { type: "string" },
            },
            required: ["score", "notes"],
          },
        },
        required: ["situation", "task", "action", "result"],
      },
      modelAnswer: {
        type: "string",
        description: "A 2–4 sentence example of a strong response.",
      },
    },
    required: ["overallScore", "strengths", "improvements", "modelAnswer"],
  },
};
