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

function main(): void {
  // Make sure the output directory exists in the grading sandbox.
  mkdirSync("/output", { recursive: true });

  // Write exactly one line, with no trailing newline.
  writeFileSync("/output/entry.txt", LINE, "utf8");
}

main();
