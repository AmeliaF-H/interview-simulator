"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import type { Category, Difficulty, InterviewConfig } from "@/lib/types";

const CATEGORY_OPTIONS: { value: Category; label: string; hint: string }[] = [
  { value: "behavioral", label: "Behavioral", hint: "STAR · past experience" },
  { value: "case", label: "Case", hint: "Strategy · scenarios" },
  { value: "situational", label: "Situational", hint: "Judgment · dilemmas" },
];

const DIFFICULTY_OPTIONS: { value: Difficulty; label: string }[] = [
  { value: "easy", label: "Easy" },
  { value: "medium", label: "Medium" },
  { value: "hard", label: "Hard" },
];

const COUNT_OPTIONS = [3, 5, 7];

interface SetupFormProps {
  onSubmit: (config: InterviewConfig) => void;
  isLoading: boolean;
}

export function SetupForm({ onSubmit, isLoading }: SetupFormProps) {
  const [category, setCategory] = useState<Category>("behavioral");
  const [difficulty, setDifficulty] = useState<Difficulty>("medium");
  const [count, setCount] = useState(5);
  const [jobDescription, setJobDescription] = useState("");

  const handleSubmit = () => {
    onSubmit({
      category,
      difficulty,
      count,
      jobDescription: jobDescription.trim() || undefined,
    });
  };

  return (
    <Card className="mx-auto w-full max-w-2xl">
      <CardHeader>
        <span className="eyebrow text-muted-foreground">Plate I</span>
        <CardTitle className="text-3xl">Compose your session</CardTitle>
        <CardDescription>
          Choose a question style and difficulty. Optionally paste a job description
          to tailor every prompt to a specific role.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-10">
        <div className="space-y-4">
          <Label>Question type</Label>
          <RadioGroup
            value={category}
            onValueChange={(v) => setCategory(v as Category)}
            className="grid gap-3 sm:grid-cols-3"
          >
            {CATEGORY_OPTIONS.map((opt) => (
              <label
                key={opt.value}
                htmlFor={`cat-${opt.value}`}
                className="flex cursor-pointer flex-col gap-2 border border-border p-4 transition-colors hover:border-foreground has-[[data-state=checked]]:border-foreground has-[[data-state=checked]]:bg-foreground/[0.03]"
              >
                <div className="flex items-center gap-2.5">
                  <RadioGroupItem id={`cat-${opt.value}`} value={opt.value} />
                  <span className="font-serif text-base">{opt.label}</span>
                </div>
                <span className="eyebrow text-muted-foreground">
                  {opt.hint}
                </span>
              </label>
            ))}
          </RadioGroup>
        </div>

        <div className="space-y-4">
          <Label>Difficulty</Label>
          <RadioGroup
            value={difficulty}
            onValueChange={(v) => setDifficulty(v as Difficulty)}
            className="grid grid-cols-3 gap-3"
          >
            {DIFFICULTY_OPTIONS.map((opt) => (
              <label
                key={opt.value}
                htmlFor={`diff-${opt.value}`}
                className="flex cursor-pointer items-center gap-2.5 border border-border p-3.5 transition-colors hover:border-foreground has-[[data-state=checked]]:border-foreground has-[[data-state=checked]]:bg-foreground/[0.03]"
              >
                <RadioGroupItem id={`diff-${opt.value}`} value={opt.value} />
                <span className="font-serif text-base">{opt.label}</span>
              </label>
            ))}
          </RadioGroup>
        </div>

        <div className="space-y-4">
          <Label>Number of questions</Label>
          <RadioGroup
            value={String(count)}
            onValueChange={(v) => setCount(Number(v))}
            className="grid grid-cols-3 gap-3"
          >
            {COUNT_OPTIONS.map((c) => (
              <label
                key={c}
                htmlFor={`count-${c}`}
                className="flex cursor-pointer items-center gap-2.5 border border-border p-3.5 transition-colors hover:border-foreground has-[[data-state=checked]]:border-foreground has-[[data-state=checked]]:bg-foreground/[0.03]"
              >
                <RadioGroupItem id={`count-${c}`} value={String(c)} />
                <span className="font-serif text-base">
                  {c} <span className="serif-italic text-muted-foreground">questions</span>
                </span>
              </label>
            ))}
          </RadioGroup>
        </div>

        <div className="space-y-3">
          <div className="flex items-baseline justify-between">
            <Label htmlFor="jd">
              Job description{" "}
              <span className="serif-italic normal-case tracking-normal text-muted-foreground">
                (optional)
              </span>
            </Label>
            <span className="eyebrow text-muted-foreground">
              {jobDescription.length} / 10,000
            </span>
          </div>
          <Textarea
            id="jd"
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value.slice(0, 10_000))}
            placeholder="Paste the full job description. Each question will be tailored to its responsibilities, required skills, and seniority…"
            className="min-h-[160px]"
          />
        </div>
      </CardContent>
      <CardFooter className="justify-end">
        <Button size="lg" onClick={handleSubmit} disabled={isLoading}>
          {isLoading ? "Composing…" : "Generate questions"}
        </Button>
      </CardFooter>
    </Card>
  );
}
