// Entry for make.fun "The Funniest Deadline Excuse".
//
// One line, at most 120 characters: the funniest excuse a human gives
// for missing a deadline. The humour is in the chain of blame — the
// calendar called the deadline "aspirational", and every other tool
// in the chain politely believed it.
//
// The program writes the line to /output/entry.txt as UTF-8 text.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for
// /output, so a local run is:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse itself, short enough to say out loud with a straight face.
const line =
  "I missed it because my calendar labelled the deadline 'aspirational' and my alarm clock, out of respect, believed it.";

// The grader reads /output; a local run may point elsewhere instead.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputFile = join(outputDir, "entry.txt");

// Write the line verbatim so every run is byte-identical — this
// excuse, at least, shows up exactly when it is supposed to.
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputFile, line, "utf8");
