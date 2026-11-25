// One Word, First Thought — make.fun bounty u-0xkianno-one-word-first-thought-106abaf8
// The entry writes exactly one word — the first word that came to mind —
// to /output/entry.txt. No list, no choosing, no randomness: one word.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "palimpsest";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 24 characters,
// exactly one word. Fail loudly instead of writing an invalid entry.
if (!/^\S{1,24}$/.test(WORD)) {
  throw new Error("entry must be exactly one word of 1 to 24 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
