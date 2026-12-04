// The One-Sentence Office Joke-Off — make.fun entry
// Writes exactly one sentence to /output/entry.txt: one original
// office-life joke, a single sentence under 200 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My promotion came with a raise, a title, and an inbox full of complaints from people I used to be allowed to ignore.";

// Gate: exactly one sentence, 1–199 characters, as RULES.txt requires.
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${LINE.length}`);
}
if (LINE.trim().split(/[.!?]+/).filter(Boolean).length !== 1) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
