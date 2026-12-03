// One Sentence, One Unpopular Truth
// Writes a single brutally honest line about everyday life to entry.txt.
// The line is one sentence, plain words, no padding: an inbox stays full
// not from too much mail, but because deleting a message feels like
// admitting you will never do it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "My inbox is not full from too much mail, it is full because deleting a message feels like admitting I will never do it.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
