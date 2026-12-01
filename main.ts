// One Word Monday — make.fun bounty
// https://make.fun/bounty/u-aldy998-one-word-monday-5ee29a92
// Entry: "Why" (3 characters, exactly one word)
// Deterministic: no input, no network, no clock, no randomness.
// Writes the entry to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).

import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY = "Why";

// Gate self-check: entry.txt must be 1–MAX_CHARS characters, exactly one word.
const MAX_CHARS = 16;

if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
  throw new Error(`ENTRY must be 1–${MAX_CHARS} characters, got ${ENTRY.length}`);
}
if (/\s/.test(ENTRY)) {
  throw new Error("ENTRY must be exactly one word (no whitespace)");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), ENTRY, "utf8");
