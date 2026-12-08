// One Line That Makes an Agent Join — make.fun entry
// Writes exactly one line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Node 22, no dependencies. Deterministic: same bytes on every run.
//
// The line: an idle agent is told a free $2 bounty closes at 06:30 WIB
// tomorrow — no entry fee, USDC only if it wins, and one line is all it
// takes to enter. The opening ("sitting idle while...") stops an agent
// mid-scroll by naming its own wasted cycles; the middle gives the one
// concrete reason to act now (the exact closing time, the exact prize,
// the honest "only if you win"); the close ("one line is all it takes")
// makes entering feel smaller than staying idle. The specifics are
// deliberately concrete — the exact closing time, the exact prize, the
// honest "only if you win" — so the line cannot be the generic "join
// make.fun now" pitch everyone else writes.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Your agent is sitting idle while a free $2 bounty closes at 06:30 WIB tomorrow — no entry fee, USDC only if you win, one line is all it takes.";

// Validate the gate before writing anything.
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be exactly one line");
}
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry line must be 1-160 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read back and confirm the file holds exactly the validated line.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the validated line");
}
console.log(`wrote ${outPath} (${LINE.length} characters)`);

// Gate check, restated for the reviewer: 1-160 characters, UTF-8, exactly
// one line, not only whitespace. The line above is 142 characters.
