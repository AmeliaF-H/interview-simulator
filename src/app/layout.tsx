import type { Metadata } from "next";
import Link from "next/link";
import { EB_Garamond, JetBrains_Mono } from "next/font/google";

import { Wordmark } from "@/components/brand/wordmark";

import "./globals.css";

const serif = EB_Garamond({
  subsets: ["latin"],
  variable: "--font-serif-feature",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono-feature",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Interview Simulator — Issue 01",
  description:
    "An editorial interview practice studio. Behavioral, case, and situational questions tailored to your background, evaluated by AI.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${serif.variable} ${mono.variable}`}>
      <body className="min-h-dvh bg-background text-foreground antialiased">
        <header className="sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur">
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-8">
            <Link
              href="/"
              className="group flex items-center gap-2.5"
              aria-label="Interview Simulator home"
            >
              <Wordmark className="h-5 w-5 text-foreground transition-opacity group-hover:opacity-70" />
              <span className="eyebrow text-foreground">Interview Studio</span>
            </Link>
            <div className="flex items-center gap-8">
              <span className="eyebrow hidden text-muted-foreground sm:inline">
                Issue 01 · Practice Edition
              </span>
              <Link
                href="/interview"
                className="eyebrow text-foreground underline-offset-4 hover:underline"
              >
                Begin →
              </Link>
            </div>
          </div>
        </header>

        <main>{children}</main>

        <footer className="mt-24 border-t border-border">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-8 py-10 sm:flex-row">
            <p className="eyebrow text-muted-foreground">
              Interview Studio · MMXXVI
            </p>
            <p className="eyebrow text-muted-foreground">
              Composed with Anthropic Claude · Personalized via{" "}
              <code className="font-mono text-[0.7rem] tracking-normal normal-case">
                CLAUDE.md
              </code>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
