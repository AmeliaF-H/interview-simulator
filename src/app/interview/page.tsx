import { Asterism } from "@/components/brand/asterism";
import { InterviewMachine } from "@/components/interview/interview-machine";

export const metadata = {
  title: "In Session — Interview Studio",
};

export default function InterviewPage() {
  return (
    <div className="mx-auto max-w-5xl px-8 py-16 sm:py-24">
      <div className="mb-12 grid grid-cols-12 items-end gap-y-6">
        <div className="col-span-12 sm:col-span-8">
          <span className="eyebrow text-muted-foreground">Plate · In session</span>
          <h1 className="mt-3 font-serif text-4xl leading-tight tracking-tight sm:text-5xl">
            Interview <span className="serif-italic">session</span>
          </h1>
        </div>
        <div className="col-span-12 sm:col-span-4">
          <p className="font-serif text-base italic leading-relaxed text-muted-foreground">
            Configure, answer in your own voice or by choosing an approach,
            and receive scored feedback on every response.
          </p>
        </div>
      </div>

      <div className="mb-10 flex justify-start text-muted-foreground/40">
        <Asterism className="h-3 w-12" />
      </div>

      <InterviewMachine />
    </div>
  );
}
