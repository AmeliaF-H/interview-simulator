import Link from "next/link";

import { HairlineRule } from "@/components/brand/asterism";
import { Button } from "@/components/ui/button";

export function Cta() {
  return (
    <section className="border-t border-border">
      <div className="mx-auto max-w-3xl px-8 py-24 text-center">
        <span className="eyebrow text-muted-foreground">Colophon</span>
        <h2 className="mt-6 font-serif text-4xl leading-tight tracking-tight sm:text-5xl">
          Ready when you are.
        </h2>
        <p className="serif-italic mx-auto mt-4 max-w-md text-lg text-muted-foreground">
          Pick a category, set the difficulty, and start in under thirty seconds.
        </p>
        <div className="mt-10 flex justify-center text-muted-foreground/40">
          <HairlineRule className="h-2 w-48" />
        </div>
        <Button size="lg" className="mt-10" asChild>
          <Link href="/interview">Begin a session</Link>
        </Button>
      </div>
    </section>
  );
}
