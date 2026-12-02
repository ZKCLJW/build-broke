// The Build Broke: One-Line Excuse Contest — entry program.
//
// The whole entry is a single line of text: the excuse a game dev gives
// when the build breaks. This program writes that line, unchanged, to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when that is set,
// which is only for local runs). Node standard library only, no network,
// fully deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse itself. The contest gate allows 1 to 200 characters on one
// line; keep it that way if this text is ever edited.
const LINE =
  "The build broke because someone parented the sun to the player's sword, so every swing changes the time of day.";

const MAX_CHARS = 200;

function checkLine(line: string): number {
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry line must be 1..${MAX_CHARS} characters, got ${chars}`);
  }
  if (line.trim() === "") {
    throw new Error("entry line must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  return chars;
}

function main(): void {
  const chars = checkLine(LINE);
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), LINE, "utf8");
  console.log(`entry.txt written: ${chars} characters`);
}

main();
