// The Song on Repeat in Your Headphones the Longest — one line entry.
// New Order's synth line and the "bolt of blue" lyric, tied to the
// weekly habit of ironing Monday's work shirt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Trimmed after a first run measured 202 characters, over the
// 200-character gate; this version keeps the lyric and the habit.
const line =
  "New Order's 'Bizarre Love Triangle,' six years on repeat: 'shot right through with a bolt of blue' hits while I iron Monday's work shirt, and I restart it before the crease sets.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
