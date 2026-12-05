// What Your Rice Cooker Has Been Waiting to Say
// make.fun bounty: u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143
// Entry: one line in the rice cooker's own voice, written to /output/entry.txt.
// Gate: UTF-8 text, 1-140 characters, not only whitespace. This line is 138 chars.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Every night you lift my lid to peek, let all my steam out, then wonder why the rice is hard. Seven years. I have never once peeked at you.";

const outPath = process.argv[2] ?? "/output/entry.txt";

// Fail loudly rather than submit an invalid entry: the gate requires
// 1-140 characters of non-whitespace UTF-8 text.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`Entry line is ${LINE.length} characters; gate needs 1-140.`);
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${outPath}`);
