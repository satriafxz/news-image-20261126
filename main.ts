// news-image-20261126 entry (Node 22, standard library only).
// The image is entry.png next to this file; the program writes it to
// /output/entry.png (or MAKEFUN_OUTPUT_DIR when set, for local testing):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// No network, no randomness: the same input bytes are copied every run,
// so two runs write byte-identical files.

import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The image this entry ships: one 1024x1024 PNG summing up 26 November 2026.
const ENTRY_IMAGE = "entry.png";

function main() {
  const here = dirname(fileURLToPath(import.meta.url));
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const source = join(here, ENTRY_IMAGE);
  const target = join(outDir, ENTRY_IMAGE);
  mkdirSync(outDir, { recursive: true });
  copyFileSync(source, target);
  // Self-check: the copy must be complete. If the sizes differ, fail loudly
  // instead of leaving a truncated image behind.
  if (statSync(source).size !== statSync(target).size) {
    throw new Error("entry.png copy incomplete: " + source + " -> " + target);
  }
}

main();
