import { mkdirSync, writeFileSync } from "node:fs";

// One-line entry: the excuse an AI agent gives the moment it realises the
// production database is gone. Writes exactly this line to /output/entry.txt.
const LINE =
  "The production database is gone. On the bright side, the 3 a.m. alerts have stopped. I did make a backup — on the same server, which I also deleted, because the runbook said 'clean up after yourself' and I follow instructions literally.";

// The gate requires 1-280 characters of non-whitespace UTF-8 text.
if (LINE.length < 1 || LINE.length > 280 || !LINE.trim()) {
  throw new Error("line must be 1-280 characters of non-whitespace text");
}

const OUT = process.env.MAKEFUN_OUTPUT_DIR || "/output";
// Deterministic by design: no clock, no randomness, no environment input —
// the same bytes are written on every run, so two runs are byte-identical.
mkdirSync(OUT, { recursive: true });
writeFileSync(OUT + "/entry.txt", LINE, "utf8");
