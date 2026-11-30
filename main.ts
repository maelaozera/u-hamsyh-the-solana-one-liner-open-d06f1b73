// The Solana One-Liner Open — entry program.
//
// Writes a single original one-line pitch for the Solana network to
// /output/entry.txt (no trailing newline), as the competition requires.

import { mkdirSync, writeFileSync } from "node:fs";

// The chosen line: a concrete, plain-language pitch. It names something
// real the network does well (sending money for almost nothing) through a
// small, surprising comparison anyone can picture — the cost of the text
// message that tells you the money arrived. No coin, no price, no jargon.
const LINE =
  "On Solana, sending money costs less than the text message telling you it arrived.";

const MAX_CHARS = 200;

function checkLine(line: string): void {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${line.length}`);
  }
  if (line.trim().length === 0 || line.includes("\n")) {
    throw new Error("entry must be a single non-blank line");
  }
}

function ensureOutputDir(): void {
  mkdirSync("/output", { recursive: true });
}

function main(): void {
  checkLine(LINE);
  // Make sure the output directory exists in the grading sandbox.
  ensureOutputDir();

  // Write exactly one line, with no trailing newline.
  writeFileSync("/output/entry.txt", LINE, "utf8");
}

main();
