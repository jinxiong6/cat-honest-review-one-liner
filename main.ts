import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The cat's honest review of its human, at most 120 characters, in the
// cat's own voice: slow food service, locked doors, and the human asleep
// on the laptop right in the middle of the 3am zoomies. One concrete
// feline detail (the laptop as a bed during zoomies) does the work.
const LINE =
  "Two stars: slow food service, locked doors, and my human keeps sleeping on my laptop during my 3am zoomies.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
