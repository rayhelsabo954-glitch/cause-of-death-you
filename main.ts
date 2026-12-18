// Houseplant's One-Line Complaint — one text message to /output/entry.txt.
// Final angle after review: after a week unwatered, the plant does
// paperwork — an emergency contact and a cause of death. Bureaucracy
// is funnier than wilting, the cactus is the only witness thriving,
// and clipped lowercase reads like a real text sent on day seven.
// The will beat was cut: two paperwork jokes land harder than three.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "day 7, no water. emergency contact is now the cactus. cause of death: you.";

const chars = [...line].length;
if (chars < 1 || chars > 160 || line.trim().length === 0) {
  throw new Error(`entry line out of bounds: ${chars} chars (gate is 1-160)`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", {
  encoding: "utf8",
  mode: 0o644,
});
console.log(line);
console.log(`${chars} chars`);
