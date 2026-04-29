export type Category = "behavioral" | "case" | "situational";
export type Difficulty = "easy" | "medium" | "hard";
export type AnswerMode = "free_text" | "multiple_choice";

export interface Question {
  id: string;
  category: Category;
  difficulty: Difficulty;
  prompt: string;
  multipleChoiceOptions: string[];
}

export interface StarComponentScore {
  score: number;
  notes: string;
}

export interface StarEvaluation {
  situation: StarComponentScore;
  task: StarComponentScore;
  action: StarComponentScore;
  result: StarComponentScore;
}

export interface Feedback {
  overallScore: number;
  strengths: string[];
  improvements: string[];
  starEvaluation?: StarEvaluation;
  modelAnswer: string;
}

export interface InterviewConfig {
  category: Category;
  difficulty: Difficulty;
  count: number;
  jobDescription?: string;
}

export interface AnswerRecord {
  questionId: string;
  answer: string;
  answerMode: AnswerMode;
  feedback?: Feedback;
}
