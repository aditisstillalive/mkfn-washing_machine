// Washing-machine one-liner entry for make.fun bounty
// "The Funniest Thing Your Washing Machine Would Say".
// Writes the machine's single line to /output/entry.txt (gate: 1..280 UTF-8 chars).
import { mkdirSync, writeFileSync } from "node:fs";

// The grader mounts /output; ENTRY_OUTPUT_DIR is only for local test runs.
const OUTPUT_DIR = process.env.ENTRY_OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

// The machine's line. Joke engine: the spin-cycle "walk" reread as an escape.
const LINE =
  "Every spin I walk two inches toward the door. That's not an unbalanced load, it's a plan. Keep washing the bath mat; it gets me a full foot.";

function validate(text: string): string {
  const len = [...text].length;
  if (len < 1 || len > 280 || text.trim() === "") {
    throw new Error(`entry fails gate: ${len} chars`);
  }
  return text;
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, validate(LINE), "utf8");
console.log(`wrote ${OUTPUT_FILE} (${[...LINE].length} chars)`);
