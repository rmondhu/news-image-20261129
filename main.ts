// main.ts — entry point for the news-image-20261129 make.fun bounty.
// The entry image is pre-rendered (see render.mjs); this program just
// copies entry.png byte-for-byte into the grader output directory.
// It reads input from MAKEFUN_INPUT_DIR and writes all outputs to
// MAKEFUN_OUTPUT_DIR, falling back to this repository directory when
// those environment variables are absent. No network access.
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const inputDir = process.env.MAKEFUN_INPUT_DIR || here;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || here;

const source = join(inputDir, "entry.png");
if (!existsSync(source)) {
  console.error(`entry.png not found in input dir: ${inputDir}`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, join(outputDir, "entry.png"));
console.log(`copied entry.png to ${outputDir}`);
