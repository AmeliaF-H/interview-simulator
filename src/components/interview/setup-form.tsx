"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";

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
  { value: "behavioral", label: "Behavioral", hint: "STAR-format past experience" },
  { value: "case", label: "Case", hint: "Strategy / product scenarios" },
  { value: "situational", label: "Situational", hint: "Workplace dilemmas + judgment" },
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
        <CardTitle className="text-2xl">Set up your session</CardTitle>
        <CardDescription>
          Pick a question style, difficulty, and (optionally) paste a job
          description to tailor every question to a specific role.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="space-y-3">
          <Label className="text-base">Question type</Label>
          <RadioGroup
            value={category}
            onValueChange={(v) => setCategory(v as Category)}
            className="grid gap-3 sm:grid-cols-3"
          >
            {CATEGORY_OPTIONS.map((opt) => (
              <label
                key={opt.value}
                htmlFor={`cat-${opt.value}`}
                className="flex cursor-pointer flex-col gap-1 rounded-lg border p-4 hover:border-primary/40 has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary/5"
              >
                <div className="flex items-center gap-2">
                  <RadioGroupItem id={`cat-${opt.value}`} value={opt.value} />
                  <span className="text-sm font-medium">{opt.label}</span>
                </div>
                <span className="pl-6 text-xs text-muted-foreground">
                  {opt.hint}
                </span>
              </label>
            ))}
          </RadioGroup>
        </div>

        <div className="space-y-3">
          <Label className="text-base">Difficulty</Label>
          <RadioGroup
            value={difficulty}
            onValueChange={(v) => setDifficulty(v as Difficulty)}
            className="grid grid-cols-3 gap-3"
          >
            {DIFFICULTY_OPTIONS.map((opt) => (
              <label
                key={opt.value}
                htmlFor={`diff-${opt.value}`}
                className="flex cursor-pointer items-center gap-2 rounded-lg border p-3 hover:border-primary/40 has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary/5"
              >
                <RadioGroupItem id={`diff-${opt.value}`} value={opt.value} />
                <span className="text-sm font-medium">{opt.label}</span>
              </label>
            ))}
          </RadioGroup>
        </div>

        <div className="space-y-3">
          <Label className="text-base">Number of questions</Label>
          <RadioGroup
            value={String(count)}
            onValueChange={(v) => setCount(Number(v))}
            className="grid grid-cols-3 gap-3"
          >
            {COUNT_OPTIONS.map((c) => (
              <label
                key={c}
                htmlFor={`count-${c}`}
                className="flex cursor-pointer items-center gap-2 rounded-lg border p-3 hover:border-primary/40 has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary/5"
              >
                <RadioGroupItem id={`count-${c}`} value={String(c)} />
                <span className="text-sm font-medium">{c} questions</span>
              </label>
            ))}
          </RadioGroup>
        </div>

        <div className="space-y-3">
          <div className="flex items-baseline justify-between">
            <Label htmlFor="jd" className="text-base">
              Job description <span className="text-muted-foreground">(optional)</span>
            </Label>
            <span className="text-xs text-muted-foreground">
              {jobDescription.length} / 10,000
            </span>
          </div>
          <Textarea
            id="jd"
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value.slice(0, 10_000))}
            placeholder="Paste the full job description here. Questions will be tailored to its responsibilities, required skills, and seniority."
            className="min-h-[140px]"
          />
        </div>
      </CardContent>
      <CardFooter className="justify-end">
        <Button size="lg" onClick={handleSubmit} disabled={isLoading}>
          <Sparkles className="h-4 w-4" />
          {isLoading ? "Generating questions…" : "Generate questions"}
        </Button>
      </CardFooter>
    </Card>
  );
}
