// Best Excuse Wins — writes one funny one-sentence excuse for missing a
// deadline to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt).
// Node 22, no dependencies, no network, fully deterministic: the same
// fixed line is written on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "My laptop died, my backup died, and the cloud went down for a nap — the deadline never stood a chance.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate self-check: the sealed scorer requires UTF-8 text of 1 to 140
// characters, not only whitespace, in a single sentence. Fail loudly
// rather than writing an invalid entry.
const chars = [...EXCUSE].length;
if (chars < 1 || chars > 140 || EXCUSE.trim().length === 0) {
  throw new Error(`excuse is ${chars} characters, outside the 1-140 gate`);
}
if ((EXCUSE.match(/\./g) ?? []).length > 1) {
  throw new Error("excuse must be a single sentence");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
