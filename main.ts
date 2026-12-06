// The One-Sentence Office Joke-Off — make.fun entry
// Writes a single-sentence office joke to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Our office printer only works when nobody needs it, which is why IT renamed it 'management'.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
