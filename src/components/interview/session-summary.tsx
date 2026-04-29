"use client";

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

function scoreClass(score: number): string {
  if (score >= 8) return "text-[color:var(--color-sage)]";
  if (score >= 5) return "text-[color:var(--color-ochre)]";
  return "text-[color:var(--color-brick)]";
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
      <CardHeader className="space-y-3">
        <span className="eyebrow text-muted-foreground">Folio · Closing notes</span>
        <CardTitle className="text-3xl">Session summary</CardTitle>
        <CardDescription>
          {scored.length} of {questions.length} answered
          {average !== null && (
            <>
              {" · "}average score{" "}
              <span className={cn("font-serif not-italic", scoreClass(average))}>
                {average}
              </span>{" "}
              / 10
            </>
          )}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-8 px-0">
        <div className="border-t border-border">
          {questions.map((q, i) => {
            const record = answers[q.id];
            const score = record?.feedback?.overallScore;
            return (
              <div
                key={q.id}
                className="grid grid-cols-12 gap-4 border-b border-border px-7 py-5"
              >
                <div className="col-span-2 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground sm:col-span-1">
                  № {String(i + 1).padStart(2, "0")}
                </div>
                <div className="col-span-8 font-serif text-base leading-relaxed sm:col-span-9">
                  {q.prompt}
                </div>
                <div className="col-span-2 text-right">
                  {typeof score === "number" ? (
                    <span className={cn("font-serif text-2xl leading-none", scoreClass(score))}>
                      {score}
                    </span>
                  ) : (
                    <span className="eyebrow text-muted-foreground">Skipped</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex justify-end px-7">
          <Button onClick={onRestart} size="lg">
            Begin a new session
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
