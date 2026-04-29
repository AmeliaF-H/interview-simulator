import { IssueNumeral } from "@/components/brand/asterism";

const FEATURES = [
  {
    n: 1,
    title: "Behavioral",
    italic: "STAR-format past experience",
    body: "Open-ended questions about prior work, evaluated component-by-component against Situation, Task, Action, and Result.",
  },
  {
    n: 2,
    title: "Case",
    italic: "Strategy & product scenarios",
    body: "Business prompts that reward structured thinking, explicit assumptions, and a recommendation that earns its conclusion.",
  },
  {
    n: 3,
    title: "Situational",
    italic: "Workplace dilemmas",
    body: "Hypotheticals that probe judgment, stakeholder awareness, and reasoning about trade-offs under ambiguity.",
  },
  {
    n: 4,
    title: "Job-tailored",
    italic: "Bring the description",
    body: "Paste a job description and every question becomes specific to its responsibilities, required skills, and seniority.",
  },
  {
    n: 5,
    title: "Detailed feedback",
    italic: "Strengths, gaps, a model answer",
    body: "Each answer returns an overall score, what landed, what was missed, and a sample of how a strong response reads.",
  },
  {
    n: 6,
    title: "Personalized",
    italic: "Composed for you",
    body: "Reads your CLAUDE.md to tailor questions and feedback to your industry, experience level, and stated career goals.",
  },
];

export function Features() {
  return (
    <section id="features" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-8 py-24">
        <div className="mb-16 grid grid-cols-12 items-end gap-y-6">
          <div className="col-span-12 sm:col-span-4">
            <span className="eyebrow text-muted-foreground">Contents</span>
          </div>
          <div className="col-span-12 sm:col-span-8">
            <h2 className="font-serif text-3xl leading-tight tracking-tight sm:text-4xl">
              Six entries, one studio. <span className="serif-italic">Built for the interview that matters.</span>
            </h2>
          </div>
        </div>

        <ol className="divide-y divide-border border-y border-border">
          {FEATURES.map(({ n, title, italic, body }) => (
            <li
              key={n}
              className="grid grid-cols-12 items-start gap-x-6 gap-y-3 py-8 transition-colors hover:bg-card/40"
            >
              <div className="col-span-2 sm:col-span-1">
                <IssueNumeral n={n} className="h-9 w-9 text-foreground" />
              </div>
              <div className="col-span-10 sm:col-span-4">
                <h3 className="font-serif text-2xl leading-snug tracking-tight">
                  {title}
                </h3>
                <p className="serif-italic mt-1 text-sm text-muted-foreground">
                  {italic}
                </p>
              </div>
              <p className="col-span-12 font-serif text-base leading-relaxed text-foreground/80 sm:col-span-7">
                {body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
