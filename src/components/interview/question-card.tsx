import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { Category, Difficulty } from "@/lib/types";

const CATEGORY_LABEL: Record<Category, string> = {
  behavioral: "Behavioral",
  case: "Case",
  situational: "Situational",
};

const DIFFICULTY_LABEL: Record<Difficulty, string> = {
  easy: "Easy",
  medium: "Medium",
  hard: "Hard",
};

interface QuestionCardProps {
  prompt: string;
  category: Category;
  difficulty: Difficulty;
  index: number;
  total: number;
}

export function QuestionCard({
  prompt,
  category,
  difficulty,
  index,
  total,
}: QuestionCardProps) {
  const progress = ((index + 1) / total) * 100;
  return (
    <Card>
      <CardHeader className="space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Badge variant="default">{CATEGORY_LABEL[category]}</Badge>
            <Badge variant="secondary">{DIFFICULTY_LABEL[difficulty]}</Badge>
          </div>
          <span className="eyebrow text-muted-foreground">
            № {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
        </div>
        <Progress value={progress} />
        <CardTitle className="font-serif text-2xl leading-snug tracking-tight sm:text-[1.75rem]">
          {prompt}
        </CardTitle>
      </CardHeader>
      <CardContent />
    </Card>
  );
}
