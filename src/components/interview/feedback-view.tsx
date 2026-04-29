"use client";

import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Flag,
  TriangleAlert,
} from "lucide-react";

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
  if (score >= 8) return "text-emerald-600";
  if (score >= 5) return "text-amber-600";
  return "text-rose-600";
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
    <div className="space-y-6">
      <Card className="border-muted-foreground/10">
        <CardHeader className="pb-2">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Overall score
          </p>
          <div className="flex items-end gap-3">
            <span className={cn("text-6xl font-semibold", scoreColor(feedback.overallScore))}>
              {feedback.overallScore}
            </span>
            <span className="pb-2 text-sm text-muted-foreground">/ 10</span>
            <span className="ml-3 pb-2 text-sm font-medium">
              {scoreLabel(feedback.overallScore)}
            </span>
          </div>
        </CardHeader>
        <CardContent className="pt-2">
          <p className="text-sm font-medium text-muted-foreground">Question</p>
          <p className="mt-1 text-base leading-relaxed">{question.prompt}</p>

          <button
            type="button"
            onClick={() => setShowAnswer((s) => !s)}
            className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground"
          >
            {showAnswer ? (
              <ChevronUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" />
            )}
            {showAnswer ? "Hide your answer" : "Show your answer"}
          </button>
          {showAnswer && (
            <p className="mt-2 whitespace-pre-wrap rounded-md bg-muted/40 p-3 text-sm text-muted-foreground">
              {answer}
            </p>
          )}
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="border-emerald-500/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base text-emerald-700">
              <CheckCircle2 className="h-4 w-4" />
              Strengths
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm">
              {feedback.strengths.map((s, i) => (
                <li key={i} className="flex gap-2 leading-relaxed">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="border-amber-500/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base text-amber-700">
              <TriangleAlert className="h-4 w-4" />
              Areas for improvement
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm">
              {feedback.improvements.map((s, i) => (
                <li key={i} className="flex gap-2 leading-relaxed">
                  <Flag className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      {feedback.starEvaluation && (
        <Card className="border-muted-foreground/10">
          <CardHeader>
            <CardTitle className="text-base">STAR breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="divide-y">
              {(
                [
                  ["Situation", feedback.starEvaluation.situation],
                  ["Task", feedback.starEvaluation.task],
                  ["Action", feedback.starEvaluation.action],
                  ["Result", feedback.starEvaluation.result],
                ] as Array<[string, StarComponentScore]>
              ).map(([label, comp]) => (
                <div key={label} className="grid grid-cols-12 gap-3 py-3">
                  <div className="col-span-3 text-sm font-medium">{label}</div>
                  <div className={cn("col-span-1 text-sm font-semibold", scoreColor(comp.score))}>
                    {comp.score}/10
                  </div>
                  <div className="col-span-8 text-sm text-muted-foreground">
                    {comp.notes}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <Card className="border-muted-foreground/10">
        <CardHeader className="pb-3">
          <button
            type="button"
            onClick={() => setShowModel((s) => !s)}
            className="flex w-full items-center justify-between text-left"
          >
            <CardTitle className="text-base">Sample strong answer</CardTitle>
            {showModel ? (
              <ChevronUp className="h-4 w-4 text-muted-foreground" />
            ) : (
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            )}
          </button>
        </CardHeader>
        {showModel && (
          <CardContent className="pt-0">
            <Separator className="mb-4" />
            <p className="whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground">
              {feedback.modelAnswer}
            </p>
          </CardContent>
        )}
      </Card>

      <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
        <Button variant="outline" onClick={onEnd}>
          End session
        </Button>
        <Button onClick={onNext} size="lg">
          {isLast ? "See summary" : "Next question"}
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
