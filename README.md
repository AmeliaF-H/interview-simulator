# Behavioral Interview Simulator

A Next.js + Anthropic API web app that generates behavioral, case, and
situational-judgment interview questions, accepts free-text or multiple-choice
answers, and returns structured AI feedback (with STAR scoring for behavioral
questions). Personalized to your background via `CLAUDE.md`.

## Features

- Three question categories: **behavioral** (STAR), **case**, and **situational**
- Three difficulty levels: easy / medium / hard
- Optional **job description** input — paste a JD to generate role-tailored questions
- Two answer modes per question: free-text or multiple-choice
- Detailed feedback: overall score, strengths, improvements, sample strong answer
- STAR rubric breakdown for behavioral answers (Situation / Task / Action / Result)
- Personalization driven by `CLAUDE.md` at the project root

## Local Setup

```bash
cd interview-simulator
npm install
cp .env.example .env.local
# Add your ANTHROPIC_API_KEY to .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Personalization

Edit `CLAUDE.md` in the project root. The server reads it at request time and
injects it into the system prompt. No rebuild required for local dev.

## Vercel Deploy

1. Push this repo to GitHub.
2. Import the repo in Vercel (root directory: `interview-simulator/`).
3. Add an environment variable: `ANTHROPIC_API_KEY = sk-ant-...`
4. Deploy.

The API key is read **server-side only** — it is never exposed to the browser.

## Stack

- Next.js 15 (App Router) + React 19 + TypeScript
- Tailwind CSS v4
- shadcn-style UI primitives built on Radix
- `@anthropic-ai/sdk` (model: `claude-sonnet-4-6`)
- Forced tool use for structured JSON output, validated with Zod
- Prompt caching on the system prompt for efficiency

## Project Structure

```
src/
  app/
    layout.tsx, page.tsx, globals.css
    interview/page.tsx
    api/generate-questions/route.ts
    api/feedback/route.ts
  components/
    ui/                # primitives (button, card, tabs, etc.)
    landing/           # hero, features, cta
    interview/         # state machine + step components
  lib/
    anthropic.ts       # SDK client
    profile.ts         # reads CLAUDE.md
    prompts.ts         # system prompts + tool schemas
    schemas.ts         # Zod validation
    types.ts
    utils.ts           # cn() helper
  hooks/
    use-interview-state.ts
```
