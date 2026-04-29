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
    <Card className="border-muted-foreground/10">
      <CardHeader className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary">{CATEGORY_LABEL[category]}</Badge>
            <Badge variant="outline">{DIFFICULTY_LABEL[difficulty]}</Badge>
          </div>
          <span className="text-xs font-medium text-muted-foreground">
            Question {index + 1} of {total}
          </span>
        </div>
        <Progress value={progress} />
        <CardTitle className="text-xl leading-relaxed sm:text-2xl">
          {prompt}
        </CardTitle>
      </CardHeader>
      <CardContent />
    </Card>
  );
}
