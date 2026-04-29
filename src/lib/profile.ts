import { promises as fs } from "fs";
import path from "path";

const PLACEHOLDER =
  "(No CLAUDE.md found at project root. Default to general professional context.)";

let cached: string | null = null;

export async function getProfile(): Promise<string> {
  if (cached !== null) return cached;
  const profilePath = path.join(process.cwd(), "CLAUDE.md");
  try {
    const contents = await fs.readFile(profilePath, "utf8");
    cached = contents.trim() || PLACEHOLDER;
  } catch {
    cached = PLACEHOLDER;
  }
  return cached;
}
