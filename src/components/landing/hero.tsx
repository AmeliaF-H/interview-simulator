import Link from "next/link";

import { Asterism } from "@/components/brand/asterism";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative">
      <div className="mx-auto grid max-w-6xl grid-cols-12 items-end gap-y-10 px-8 pb-24 pt-24 sm:pt-32">
        <div className="col-span-12 flex items-center justify-between sm:col-span-12">
          <span className="eyebrow text-muted-foreground">No. 01 — Practice Edition</span>
          <span className="eyebrow hidden text-muted-foreground sm:inline">
            Folio · MMXXVI
          </span>
        </div>

        <div className="col-span-12 sm:col-span-9">
          <h1 className="font-serif text-[3.25rem] font-normal leading-[0.95] tracking-tight text-foreground sm:text-[5.5rem]">
            Practice the <span className="serif-italic">interview</span>
            <br />
            you&apos;ll{" "}
            <span className="serif-italic">actually</span> have.
          </h1>
        </div>

        <div className="col-span-12 sm:col-span-3 sm:pb-3">
          <p className="font-serif text-base italic leading-relaxed text-muted-foreground">
            An editorial studio for behavioral, case, and situational interviews
            — composed by Claude, tailored to your background.
          </p>
        </div>

        <div className="col-span-12 mt-4 flex flex-col items-start gap-6 sm:mt-8 sm:flex-row sm:items-center">
          <Button size="lg" asChild>
            <Link href="/interview">Begin a session</Link>
          </Button>
          <Link
            href="#features"
            className="eyebrow text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            See the contents →
          </Link>
        </div>

        <div className="col-span-12 mt-16 flex items-center justify-center text-muted-foreground/60">
          <Asterism className="h-3 w-12" />
        </div>
      </div>
    </section>
  );
}
