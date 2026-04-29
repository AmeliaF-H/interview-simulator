"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

import { Asterism } from "@/components/brand/asterism";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import type { Feedback, Question, StarComponentScore } from "@/lib/types";

interface FeedbackViewProps {
  question: Question;
  answer: string;
  feedback: Feedback;
  isLast: boolean;
  onNext: () => void;
  onEnd: () => void;
}

function scoreColor(score: number): string {
  if (score >= 8) return "text-[oklch(var(--color-sage))]";
  if (score >= 5) return "text-[oklch(var(--color-ochre))]";
  return "text-[oklch(var(--color-brick))]";
}

// Use direct color tokens to avoid arbitrary-value runtime issues
function scoreClass(score: number): string {
  if (score >= 8) return "text-[color:var(--color-sage)]";
  if (score >= 5) return "text-[color:var(--color-ochre)]";
  return "text-[color:var(--color-brick)]";
}

function scoreLabel(score: number): string {
  if (score >= 9) return "Outstanding";
  if (score >= 7) return "Strong";
  if (score >= 5) return "Solid with gaps";
  if (score >= 3) return "Needs work";
  return "Significant gaps";
}

export function FeedbackView({
  question,
  answer,
  feedback,
  isLast,
  onNext,
  onEnd,
}: FeedbackViewProps) {
  const [showAnswer, setShowAnswer] = useState(false);
  const [showModel, setShowModel] = useState(false);

  return (
    <div className="space-y-10">
      <Card>
        <CardHeader className="space-y-6">
          <div className="flex items-center justify-between">
            <span className="eyebrow text-muted-foreground">Critique</span>
            <span className="eyebrow text-muted-foreground">
              {scoreLabel(feedback.overallScore)}
            </span>
          </div>
          <div className="flex items-end gap-4">
            <span
              className={cn(
                "font-serif text-7xl font-normal leading-none tracking-tight",
                scoreClass(feedback.overallScore)
              )}
            >
              {feedback.overallScore}
            </span>
            <span className="serif-italic pb-2 text-lg text-muted-foreground">
              / 10
            </span>
          </div>
        </CardHeader>
        <CardContent className="space-y-4 pt-2">
          <Separator />
          <p className="eyebrow text-muted-foreground">The question</p>
          <p className="font-serif text-lg leading-relaxed">
            {question.prompt}
          </p>
          <button
            type="button"
            onClick={() => setShowAnswer((s) => !s)}
            className="eyebrow inline-flex items-center gap-1 text-muted-foreground transition-colors hover:text-foreground"
          >
            {showAnswer ? (
              <ChevronUp className="h-3 w-3" />
            ) : (
              <ChevronDown className="h-3 w-3" />
            )}
            {showAnswer ? "Hide your answer" : "Show your answer"}
          </button>
          {showAnswer && (
            <p className="serif-italic whitespace-pre-wrap border-l border-border pl-4 text-base text-muted-foreground">
              {answer}
            </p>
          )}
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="border-l-2 border-l-[color:var(--color-sage)]">
          <CardHeader>
            <span className="eyebrow text-[color:var(--color-sage)]">
              In your favor
            </span>
            <CardTitle className="text-lg">Strengths</CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="space-y-3">
              {feedback.strengths.map((s, i) => (
                <li key={i} className="flex gap-3 font-serif text-base leading-relaxed">
                  <span className="font-mono text-xs text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>

        <Card className="border-l-2 border-l-[color:var(--color-ochre)]">
          <CardHeader>
            <span className="eyebrow text-[color:var(--color-ochre)]">
              To revise
            </span>
            <CardTitle className="text-lg">Areas for improvement</CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="space-y-3">
              {feedback.improvements.map((s, i) => (
                <li key={i} className="flex gap-3 font-serif text-base leading-relaxed">
                  <span className="font-mono text-xs text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>
      </div>

      {feedback.starEvaluation && (
        <Card>
          <CardHeader className="pb-2">
            <span className="eyebrow text-muted-foreground">Rubric</span>
            <CardTitle className="text-lg">STAR breakdown</CardTitle>
          </CardHeader>
          <CardContent className="px-0">
            <div className="border-t border-border">
              {(
                [
                  ["Situation", feedback.starEvaluation.situation],
                  ["Task", feedback.starEvaluation.task],
                  ["Action", feedback.starEvaluation.action],
                  ["Result", feedback.starEvaluation.result],
                ] as Array<[string, StarComponentScore]>
              ).map(([label, comp]) => (
                <div
                  key={label}
                  className="grid grid-cols-12 gap-4 border-b border-border px-7 py-5"
                >
                  <div className="col-span-3 font-mono text-xs uppercase tracking-[0.18em] text-foreground">
                    {label}
                  </div>
                  <div className={cn("col-span-1 font-serif text-2xl leading-none", scoreClass(comp.score))}>
                    {comp.score}
                  </div>
                  <div className="col-span-8 font-serif text-base leading-relaxed text-muted-foreground">
                    {comp.notes}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader className="pb-3">
          <button
            type="button"
            onClick={() => setShowModel((s) => !s)}
            className="flex w-full items-center justify-between text-left"
          >
            <div>
              <span className="eyebrow text-muted-foreground">Reference</span>
              <CardTitle className="mt-1 text-lg">Sample strong answer</CardTitle>
            </div>
            {showModel ? (
              <ChevronUp className="h-4 w-4 text-muted-foreground" />
            ) : (
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            )}
          </button>
        </CardHeader>
        {showModel && (
          <CardContent>
            <Separator className="mb-5" />
            <p className="serif-italic whitespace-pre-wrap text-base leading-relaxed text-foreground/80">
              {feedback.modelAnswer}
            </p>
          </CardContent>
        )}
      </Card>

      <div className="flex justify-center text-muted-foreground/40">
        <Asterism className="h-3 w-12" />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
        <Button variant="outline" onClick={onEnd}>
          End session
        </Button>
        <Button onClick={onNext} size="lg">
          {isLast ? "See summary" : "Next question"}
        </Button>
      </div>
    </div>
  );
}
