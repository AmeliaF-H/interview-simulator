import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(120,119,198,0.18),rgba(255,255,255,0))]" />
      <div className="mx-auto flex max-w-5xl flex-col items-center px-6 py-24 text-center sm:py-32">
        <div className="inline-flex items-center gap-2 rounded-full border bg-background/60 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur">
          <Sparkles className="h-3.5 w-3.5" />
          Powered by Anthropic Claude
        </div>
        <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-6xl">
          Practice the interview
          <br />
          you&apos;ll <span className="text-primary">actually</span> have.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          AI-generated behavioral, case, and situational questions — tailored to
          your background and the job you&apos;re targeting. Get specific feedback
          on every answer, scored against the STAR framework.
        </p>
        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
          <Button size="lg" asChild>
            <Link href="/interview">
              Start practicing
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button size="lg" variant="ghost" asChild>
            <Link href="#features">See what&apos;s inside</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
