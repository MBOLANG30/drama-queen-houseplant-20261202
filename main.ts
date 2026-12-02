// Drama Queen Houseplant — one line from a houseplant nobody has watered.
// The program writes the entry line to <output>/entry.txt and nothing else:
// the gate wants UTF-8 text of 1 to 140 characters, a single line, no
// trailing newline, so the file holds exactly the line, byte for byte.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Day forty-seven without water: I've begun drinking my own tears, and frankly, they taste like your broken promises.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

if (line.length < 1 || line.length > 140) {
  throw new Error(`entry line fails the gate: ${line.length} chars, want 1-140`);
}
if (line.includes("\n") || line.trim().length === 0) {
  throw new Error("entry line must be a single non-blank line");
}

const target = join(outDir, "entry.txt");
writeFileSync(target, line, "utf8");
// Read it back: the file on disk must hold exactly the line, so a stale
// entry.txt from an earlier run can never survive unnoticed.
const written = readFileSync(target, "utf8");
if (written !== line) {
  throw new Error("entry.txt read-back mismatch");
}
console.log(`wrote ${target} (${line.length} chars)`);
