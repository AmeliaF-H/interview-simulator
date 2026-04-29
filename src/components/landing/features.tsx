import {
  Briefcase,
  ListChecks,
  MessageSquareText,
  ScanSearch,
  Target,
  UserCog,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const FEATURES = [
  {
    icon: MessageSquareText,
    title: "Behavioral (STAR)",
    body: "Open-ended past-experience questions, evaluated component-by-component against Situation, Task, Action, Result.",
  },
  {
    icon: ListChecks,
    title: "Case questions",
    body: "Strategy and product scenarios that reward structured thinking, explicit assumptions, and a clear recommendation.",
  },
  {
    icon: ScanSearch,
    title: "Situational judgment",
    body: "Hypothetical workplace dilemmas to sharpen your reasoning about stakeholders and trade-offs.",
  },
  {
    icon: Briefcase,
    title: "Job-description tailored",
    body: "Paste a JD and get questions that probe the specific responsibilities and skills the role requires.",
  },
  {
    icon: Target,
    title: "Detailed feedback",
    body: "Strengths, improvements, an overall score, and a model strong answer — for every question you submit.",
  },
  {
    icon: UserCog,
    title: "Personalized to you",
    body: "Reads your CLAUDE.md to tailor questions and feedback to your industry, level, and goals.",
  },
];

export function Features() {
  return (
    <section id="features" className="border-t bg-muted/30">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight">
            Built for the interview that matters
          </h2>
          <p className="mt-4 text-muted-foreground">
            Every question and every piece of feedback is generated for you,
            not pulled from a static bank.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, body }) => (
            <Card key={title} className="border-muted-foreground/10">
              <CardHeader>
                <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-md bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <CardTitle className="text-lg">{title}</CardTitle>
                <CardDescription>{body}</CardDescription>
              </CardHeader>
              <CardContent />
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
