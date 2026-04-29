import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Cta() {
  return (
    <section className="border-t">
      <div className="mx-auto max-w-4xl px-6 py-20 text-center">
        <h2 className="text-3xl font-semibold tracking-tight">
          Ready when you are.
        </h2>
        <p className="mt-3 text-muted-foreground">
          Pick a category, set the difficulty, and start in under thirty seconds.
        </p>
        <Button size="lg" className="mt-8" asChild>
          <Link href="/interview">
            Start a session
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
