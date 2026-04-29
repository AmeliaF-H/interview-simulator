import type { Metadata } from "next";
import Link from "next/link";
import { MessageSquareText } from "lucide-react";

import "./globals.css";

export const metadata: Metadata = {
  title: "Interview Simulator",
  description:
    "Practice behavioral, case, and situational interview questions with AI-generated, role-tailored prompts and detailed feedback.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-dvh bg-background font-sans text-foreground antialiased">
        <header className="sticky top-0 z-30 border-b bg-background/80 backdrop-blur">
          <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
            <Link href="/" className="flex items-center gap-2 font-semibold">
              <MessageSquareText className="h-5 w-5 text-primary" />
              Interview Simulator
            </Link>
            <Link
              href="/interview"
              className="text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              Practice →
            </Link>
          </div>
        </header>

        <main>{children}</main>

        <footer className="border-t py-8">
          <div className="mx-auto max-w-6xl px-6 text-center text-xs text-muted-foreground">
            Built with Next.js and the Anthropic API. Personalized via{" "}
            <code className="rounded bg-muted px-1 py-0.5 text-[0.7rem]">CLAUDE.md</code>.
          </div>
        </footer>
      </body>
    </html>
  );
}
