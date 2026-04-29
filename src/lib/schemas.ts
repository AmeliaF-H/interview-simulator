import { z } from "zod";

export const categorySchema = z.enum(["behavioral", "case", "situational"]);
export const difficultySchema = z.enum(["easy", "medium", "hard"]);
export const answerModeSchema = z.enum(["free_text", "multiple_choice"]);

export const generateQuestionsRequestSchema = z.object({
  category: categorySchema,
  difficulty: difficultySchema,
  count: z.number().int().min(1).max(10).optional().default(5),
  jobDescription: z.string().max(10_000).optional(),
});

export const questionFromModelSchema = z.object({
  prompt: z.string().min(10),
  multipleChoiceOptions: z.array(z.string().min(1)).length(4),
});

export const questionsModelOutputSchema = z.object({
  questions: z.array(questionFromModelSchema).min(1).max(10),
});

export const feedbackRequestSchema = z.object({
  question: z.object({
    id: z.string(),
    prompt: z.string(),
    category: categorySchema,
    difficulty: difficultySchema,
  }),
  answer: z.string().min(1).max(20_000),
  answerMode: answerModeSchema,
  jobDescription: z.string().max(10_000).optional(),
});

const starComponentSchema = z.object({
  score: z.number().int().min(1).max(10),
  notes: z.string().min(1),
});

export const feedbackModelOutputSchema = z.object({
  overallScore: z.number().int().min(1).max(10),
  strengths: z.array(z.string().min(1)).min(1).max(6),
  improvements: z.array(z.string().min(1)).min(1).max(6),
  starEvaluation: z
    .object({
      situation: starComponentSchema,
      task: starComponentSchema,
      action: starComponentSchema,
      result: starComponentSchema,
    })
    .optional(),
  modelAnswer: z.string().min(1),
});

export type GenerateQuestionsRequest = z.infer<typeof generateQuestionsRequestSchema>;
export type FeedbackRequest = z.infer<typeof feedbackRequestSchema>;
