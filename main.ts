// Placard from 3026 — one deadpan museum wall card for a 2026 household object.
// Writes a single sentence to /output/entry.txt (gate: UTF-8, 1-280 characters).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// Revised placard: smart speaker. Wake-word specificity ("summoned by name"),
// the thanked/obeyed parallel, and a tighter closing clause so the final
// observation lands without announcement.
const PLACARD =
  "Household voice assistant, circa 2026, a countertop cylinder summoned by name for weather, timers, and music, thanked when it complied, obeyed when it misheard, and unplugged only when its owners suspected it of listening, which they discussed in front of it.";

function main(): void {
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, PLACARD, "utf8");
}

main();
