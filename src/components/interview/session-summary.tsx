"use client";

import { RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { AnswerRecord, Question } from "@/lib/types";

interface SessionSummaryProps {
  questions: Question[];
  answers: Record<string, AnswerRecord>;
  onRestart: () => void;
}

function scoreColor(score: number): string {
  if (score >= 8) return "text-emerald-600";
  if (score >= 5) return "text-amber-600";
  return "text-rose-600";
}

export function SessionSummary({
  questions,
  answers,
  onRestart,
}: SessionSummaryProps) {
  const scored = questions
    .map((q) => answers[q.id]?.feedback?.overallScore)
    .filter((s): s is number => typeof s === "number");
  const average =
    scored.length > 0
      ? Math.round((scored.reduce((a, b) => a + b, 0) / scored.length) * 10) / 10
      : null;

  return (
    <Card className="mx-auto w-full max-w-3xl">
      <CardHeader>
        <CardTitle className="text-2xl">Session summary</CardTitle>
        <CardDescription>
          {scored.length} of {questions.length} answered
          {average !== null && (
            <>
              {" · average score "}
              <span className={cn("font-semibold", scoreColor(average))}>
                {average} / 10
              </span>
            </>
          )}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="divide-y rounded-lg border">
          {questions.map((q, i) => {
            const record = answers[q.id];
            const score = record?.feedback?.overallScore;
            return (
              <div key={q.id} className="grid grid-cols-12 gap-3 p-4">
                <div className="col-span-1 text-xs font-semibold text-muted-foreground">
                  Q{i + 1}
                </div>
                <div className="col-span-9 text-sm leading-relaxed">{q.prompt}</div>
                <div className="col-span-2 text-right">
                  {typeof score === "number" ? (
                    <span className={cn("text-base font-semibold", scoreColor(score))}>
                      {score}/10
                    </span>
                  ) : (
                    <span className="text-xs text-muted-foreground">Skipped</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex justify-end">
          <Button onClick={onRestart} size="lg">
            <RotateCcw className="h-4 w-4" />
            Start a new session
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
