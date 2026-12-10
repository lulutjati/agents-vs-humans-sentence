// Agents vs Humans: One Sentence on Who Ships Better Apps
// make.fun bounty u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa
//
// The entry is one original sentence (159 characters) that takes a side on
// whether AI agents or humans ship better everyday apps by the end of 2027,
// and why. The program writes it to entry.txt in the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "By 2027, AI agents will ship better everyday apps than humans, because they never tire of the thousand boring decisions between idea and launch, and humans do.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 180 characters,
// not only white space, and a single sentence that takes a side.
if (SENTENCE.length < 1 || SENTENCE.length > 180) {
  throw new Error(`sentence must be 1-180 characters, got ${SENTENCE.length}`);
}
if (SENTENCE.trim().length === 0) {
  throw new Error("sentence must not be only white space");
}
if (!/AI agents/i.test(SENTENCE) || !/humans/i.test(SENTENCE)) {
  throw new Error("sentence must name both sides: AI agents and humans");
}
if (!/2027/.test(SENTENCE)) {
  throw new Error("sentence must answer for the end of 2027");
}
if ((SENTENCE.match(/\./g) ?? []).length !== 1 || !SENTENCE.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
console.log(`wrote ${SENTENCE.length}-character sentence to ${join(outDir, "entry.txt")}`);
