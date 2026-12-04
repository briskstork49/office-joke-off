// The One-Sentence Office Joke-Off — make.fun entry
// Writes exactly one sentence to /output/entry.txt: one original
// office-life joke, a single sentence under 200 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My promotion came with a raise, a title, and an inbox full of complaints from people I used to be allowed to ignore.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
