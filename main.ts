// Pitch a Game in One Line — entry for
// u-shino-pitch-a-game-in-one-line-a0014c57
// Writes one fixed pitch line (133 characters) to /output/entry.txt.
// Deterministic: hardcoded string, no network, no model calls, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "In TIDELINE, you play a lighthouse keeper who steers ships home by lying to the sea — every fib saves a crew, but the tide remembers.";

// Gate guard: the sealed scorer only accepts 1–140 characters, so refuse
// to write anything outside that range instead of submitting an invalid line.
if (PITCH.length < 1 || PITCH.length > 140) {
  throw new Error(`pitch must be 1-140 characters, got ${PITCH.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");
