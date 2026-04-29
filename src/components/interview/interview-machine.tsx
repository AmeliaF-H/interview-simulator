"use client";

import { useCallback } from "react";
import { Loader2, X } from "lucide-react";

import { Skeleton } from "@/components/ui/skeleton";
import { useInterviewState } from "@/hooks/use-interview-state";
import type {
  AnswerMode,
  Feedback,
  InterviewConfig,
  Question,
} from "@/lib/types";

import { AnswerInput } from "./answer-input";
import { FeedbackView } from "./feedback-view";
import { QuestionCard } from "./question-card";
import { SessionSummary } from "./session-summary";
import { SetupForm } from "./setup-form";

async function postJson<T>(url: string, body: unknown): Promise<T> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || `Request failed (${res.status})`);
  }
  return res.json() as Promise<T>;
}

export function InterviewMachine() {
  const [state, dispatch] = useInterviewState();

  const startSession = useCallback(
    async (config: InterviewConfig) => {
      dispatch({ type: "START_SESSION", config });
      try {
        const data = await postJson<{ questions: Question[] }>(
          "/api/generate-questions",
          config
        );
        dispatch({ type: "QUESTIONS_LOADED", questions: data.questions });
      } catch (error) {
        dispatch({
          type: "ERROR",
          message:
            error instanceof Error
              ? error.message
              : "Failed to generate questions.",
        });
      }
    },
    [dispatch]
  );

  const submitAnswer = useCallback(
    async (answer: string, answerMode: AnswerMode) => {
      const current = state.questions[state.currentIndex];
      if (!current || !state.config) return;

      dispatch({ type: "SUBMIT_ANSWER", answer, answerMode });
      try {
        const data = await postJson<{ feedback: Feedback }>("/api/feedback", {
          question: {
            id: current.id,
            prompt: current.prompt,
            category: current.category,
            difficulty: current.difficulty,
          },
          answer,
          answerMode,
          jobDescription: state.config.jobDescription,
        });
        dispatch({ type: "FEEDBACK_LOADED", feedback: data.feedback });
      } catch (error) {
        dispatch({
          type: "ERROR",
          message:
            error instanceof Error ? error.message : "Failed to get feedback.",
        });
      }
    },
    [dispatch, state.config, state.currentIndex, state.questions]
  );

  const currentQuestion = state.questions[state.currentIndex];
  const currentAnswer = currentQuestion ? state.answers[currentQuestion.id] : undefined;
  const isLastQuestion =
    state.questions.length > 0 && state.currentIndex === state.questions.length - 1;

  return (
    <div className="space-y-6">
      {state.error && (
        <div className="flex items-start justify-between gap-3 rounded-md border border-rose-300 bg-rose-50 px-4 py-3 text-sm text-rose-900">
          <span>{state.error}</span>
          <button
            type="button"
            onClick={() => dispatch({ type: "CLEAR_ERROR" })}
            className="text-rose-700 hover:text-rose-900"
            aria-label="Dismiss"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {state.step === "setup" && (
        <SetupForm onSubmit={startSession} isLoading={false} />
      )}

      {state.step === "loading_questions" && <QuestionsLoadingSkeleton />}

      {(state.step === "question" || state.step === "loading_feedback") &&
        currentQuestion && (
          <div className="mx-auto w-full max-w-3xl space-y-6">
            <QuestionCard
              prompt={currentQuestion.prompt}
              category={currentQuestion.category}
              difficulty={currentQuestion.difficulty}
              index={state.currentIndex}
              total={state.questions.length}
            />
            <AnswerInput
              question={currentQuestion}
              isSubmitting={state.step === "loading_feedback"}
              onSubmit={submitAnswer}
            />
          </div>
        )}

      {state.step === "feedback" && currentQuestion && currentAnswer?.feedback && (
        <div className="mx-auto w-full max-w-3xl">
          <FeedbackView
            question={currentQuestion}
            answer={currentAnswer.answer}
            feedback={currentAnswer.feedback}
            isLast={isLastQuestion}
            onNext={() => dispatch({ type: "NEXT_QUESTION" })}
            onEnd={() => dispatch({ type: "END_SESSION" })}
          />
        </div>
      )}

      {state.step === "summary" && (
        <SessionSummary
          questions={state.questions}
          answers={state.answers}
          onRestart={() => dispatch({ type: "NEW_SESSION" })}
        />
      )}
    </div>
  );
}

function QuestionsLoadingSkeleton() {
  return (
    <div className="mx-auto w-full max-w-2xl space-y-4">
      <div className="flex items-center justify-center gap-2 py-4 text-sm text-muted-foreground">
        <Loader2 className="h-4 w-4 animate-spin" />
        Generating tailored questions…
      </div>
      <Skeleton className="h-32 w-full" />
      <Skeleton className="h-48 w-full" />
    </div>
  );
}
