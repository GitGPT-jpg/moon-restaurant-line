// One-Sentence Moon Restaurant Review — entry program.
// Writes one sentence (<=240 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22+ standard library only. Run: node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

// Angle: commit to the conceit with concrete lunar details (cheese floor,
// floating waiter, gravity-late bill) and land the turn on the view.
const LINE =
  "The cheese platter was literally the floor, the waiter took forty minutes to float over, and the bill arrived before gravity did — but five stars for the view, because nowhere else serves silence this fresh.";

if (LINE.includes("\n")) throw new Error("entry must be a single sentence on one line");
if (LINE.length > 240) throw new Error(`entry is ${LINE.length} chars, over the 240 limit`);
if (LINE.includes("  ")) throw new Error("entry must not contain double spaces");

writeFileSync(join(outDir, "entry.txt"), LINE + "\n");
console.log(`wrote entry.txt (${LINE.length} chars)`);
