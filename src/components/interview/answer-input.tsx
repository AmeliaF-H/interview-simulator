"use client";

import { useState } from "react";
import { Loader2, Send } from "lucide-react";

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
    <Card className="border-muted-foreground/10">
      <CardContent className="pt-6">
        <Tabs
          value={mode}
          onValueChange={(v) => setMode(v as AnswerMode)}
        >
          <TabsList className="grid w-full grid-cols-2 sm:w-fit">
            <TabsTrigger value="free_text">Write answer</TabsTrigger>
            <TabsTrigger value="multiple_choice">Multiple choice</TabsTrigger>
          </TabsList>

          <TabsContent value="free_text" className="space-y-3">
            <div className="flex items-baseline justify-between">
              <p className="text-sm text-muted-foreground">
                Type your answer below. For behavioral questions, structure with
                Situation → Task → Action → Result.
              </p>
              <span className="text-xs text-muted-foreground">
                {freeText.length} chars
              </span>
            </div>
            <Textarea
              value={freeText}
              onChange={(e) => setFreeText(e.target.value)}
              placeholder="Walk through your answer as you would in a live interview…"
              className="min-h-[200px]"
              disabled={isSubmitting}
            />
          </TabsContent>

          <TabsContent value="multiple_choice" className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Pick the response approach you&apos;d take. Each option is a
              different strategy — none is obviously right.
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
                  className="flex cursor-pointer items-start gap-3 rounded-lg border p-4 hover:border-primary/40 has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary/5"
                >
                  <RadioGroupItem id={`mc-${i}`} value={opt} className="mt-1" />
                  <span className="text-sm leading-relaxed">{opt}</span>
                </label>
              ))}
            </RadioGroup>
          </TabsContent>
        </Tabs>

        <div className="mt-6 flex justify-end">
          <Button onClick={submit} disabled={!canSubmit} size="lg">
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Analyzing…
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                Submit answer
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
