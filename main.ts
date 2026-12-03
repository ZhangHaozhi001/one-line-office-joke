import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line about office life, at most 200 characters.
const JOKE =
  "The office AC war ended the day someone stuck a fake thermostat on the wall: nobody has touched the real one since, and morale is up four degrees.";

// Self-check before writing: the gate only accepts UTF-8 text of 1-200
// characters that is not blank, and the brief demands a single tight line.
// Fail loudly here rather than hand the scorer an invalid entry.
function checkJoke(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry must be 1-200 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}
checkJoke(JOKE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
console.log(`wrote entry.txt (${[...JOKE].length} chars)`);
