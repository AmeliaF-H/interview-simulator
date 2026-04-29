"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import type { AnswerMode, Question } from "@/lib/types";

interface AnswerInputProps {
  question: Question;
  isSubmitting: boolean;
  onSubmit: (answer: string, mode: AnswerMode) => void;
}

export function AnswerInput({ question, isSubmitting, onSubmit }: AnswerInputProps) {
  const [mode, setMode] = useState<AnswerMode>("free_text");
  const [freeText, setFreeText] = useState("");
  const [choice, setChoice] = useState<string>("");

  const submit = () => {
    if (mode === "free_text") {
      if (freeText.trim().length < 5) return;
      onSubmit(freeText.trim(), "free_text");
    } else {
      if (!choice) return;
      onSubmit(choice, "multiple_choice");
    }
  };

  const canSubmit =
    !isSubmitting &&
    ((mode === "free_text" && freeText.trim().length >= 5) ||
      (mode === "multiple_choice" && !!choice));

  return (
    <Card>
      <CardContent className="pt-7">
        <Tabs value={mode} onValueChange={(v) => setMode(v as AnswerMode)}>
          <TabsList>
            <TabsTrigger value="free_text">Compose</TabsTrigger>
            <TabsTrigger value="multiple_choice">Choose</TabsTrigger>
          </TabsList>

          <TabsContent value="free_text" className="space-y-4">
            <div className="flex items-baseline justify-between">
              <p className="serif-italic text-sm text-muted-foreground">
                Write as you would speak. For behavioral prompts, structure with
                Situation → Task → Action → Result.
              </p>
              <span className="eyebrow text-muted-foreground">
                {freeText.length} chars
              </span>
            </div>
            <Textarea
              value={freeText}
              onChange={(e) => setFreeText(e.target.value)}
              placeholder="Walk through your answer as you would in a live interview…"
              className="min-h-[220px]"
              disabled={isSubmitting}
            />
          </TabsContent>

          <TabsContent value="multiple_choice" className="space-y-4">
            <p className="serif-italic text-sm text-muted-foreground">
              Pick the response strategy you&apos;d take. Each option is a
              different approach — none is obviously right.
            </p>
            <RadioGroup
              value={choice}
              onValueChange={setChoice}
              className="space-y-2"
            >
              {question.multipleChoiceOptions.map((opt, i) => (
                <label
                  key={i}
                  htmlFor={`mc-${i}`}
                  className="flex cursor-pointer items-start gap-4 border border-border p-4 transition-colors hover:border-foreground has-[[data-state=checked]]:border-foreground has-[[data-state=checked]]:bg-foreground/[0.03]"
                >
                  <RadioGroupItem id={`mc-${i}`} value={opt} className="mt-1.5" />
                  <span className="font-serif text-base leading-relaxed">
                    {opt}
                  </span>
                </label>
              ))}
            </RadioGroup>
          </TabsContent>
        </Tabs>

        <div className="mt-8 flex justify-end">
          <Button onClick={submit} disabled={!canSubmit} size="lg">
            {isSubmitting ? "Reading…" : "Submit answer"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
