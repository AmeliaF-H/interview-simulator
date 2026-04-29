import { InterviewMachine } from "@/components/interview/interview-machine";

export const metadata = {
  title: "Interview · Interview Simulator",
};

export default function InterviewPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-10 sm:py-16">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight">Interview session</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Configure your session, answer each question in your own voice or by
          choosing an approach, and get scored feedback on every response.
        </p>
      </div>
      <InterviewMachine />
    </div>
  );
}
