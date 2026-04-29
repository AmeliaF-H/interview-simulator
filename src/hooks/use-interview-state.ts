"use client";

import { useReducer } from "react";
import type {
  AnswerMode,
  AnswerRecord,
  Feedback,
  InterviewConfig,
  Question,
} from "@/lib/types";

export type Step =
  | "setup"
  | "loading_questions"
  | "question"
  | "loading_feedback"
  | "feedback"
  | "summary";

export interface InterviewState {
  step: Step;
  config: InterviewConfig | null;
  questions: Question[];
  currentIndex: number;
  answers: Record<string, AnswerRecord>;
  error: string | null;
}

const initialState: InterviewState = {
  step: "setup",
  config: null,
  questions: [],
  currentIndex: 0,
  answers: {},
  error: null,
};

type Action =
  | { type: "START_SESSION"; config: InterviewConfig }
  | { type: "QUESTIONS_LOADED"; questions: Question[] }
  | { type: "SUBMIT_ANSWER"; answer: string; answerMode: AnswerMode }
  | { type: "FEEDBACK_LOADED"; feedback: Feedback }
  | { type: "NEXT_QUESTION" }
  | { type: "END_SESSION" }
  | { type: "NEW_SESSION" }
  | { type: "ERROR"; message: string }
  | { type: "CLEAR_ERROR" };

function reducer(state: InterviewState, action: Action): InterviewState {
  switch (action.type) {
    case "START_SESSION":
      return {
        ...initialState,
        step: "loading_questions",
        config: action.config,
      };
    case "QUESTIONS_LOADED":
      return {
        ...state,
        step: "question",
        questions: action.questions,
        currentIndex: 0,
      };
    case "SUBMIT_ANSWER": {
      const current = state.questions[state.currentIndex];
      if (!current) return state;
      return {
        ...state,
        step: "loading_feedback",
        answers: {
          ...state.answers,
          [current.id]: {
            questionId: current.id,
            answer: action.answer,
            answerMode: action.answerMode,
          },
        },
      };
    }
    case "FEEDBACK_LOADED": {
      const current = state.questions[state.currentIndex];
      if (!current) return state;
      const existing = state.answers[current.id];
      if (!existing) return state;
      return {
        ...state,
        step: "feedback",
        answers: {
          ...state.answers,
          [current.id]: { ...existing, feedback: action.feedback },
        },
      };
    }
    case "NEXT_QUESTION": {
      const next = state.currentIndex + 1;
      if (next >= state.questions.length) {
        return { ...state, step: "summary" };
      }
      return { ...state, step: "question", currentIndex: next };
    }
    case "END_SESSION":
      return { ...state, step: "summary" };
    case "NEW_SESSION":
      return initialState;
    case "ERROR":
      return { ...state, error: action.message, step: previousStableStep(state) };
    case "CLEAR_ERROR":
      return { ...state, error: null };
  }
}

function previousStableStep(state: InterviewState): Step {
  if (state.step === "loading_questions") return "setup";
  if (state.step === "loading_feedback") return "question";
  return state.step;
}

export function useInterviewState() {
  return useReducer(reducer, initialState);
}
