// Seen in the Dark Ages — one funny sentence for when the Wi-Fi dies.
// Copies the deliverable sentence to the output directory and exits.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Fail loudly rather than ship an out-of-spec sentence (gate: 1-240 chars).
const sentence = readFileSync(join(here, "entry.txt"), "utf8").trim();
if (sentence.length < 1 || sentence.length > 240) {
  throw new Error(`entry.txt must be 1-240 characters, got ${sentence.length}`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.txt"), join(outDir, "entry.txt"));
console.log(`Wrote ${sentence.length}-character backup plan to ${join(outDir, "entry.txt")}`);
