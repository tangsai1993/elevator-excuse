// The elevator finally answers back.
//
// A one-line excuse, told in the elevator's own voice: the joke turns a
// stuck car into a debt collection. This program simply delivers that
// line exactly as written — into entry.txt for the grader, and to
// stdout for whoever runs it by hand. Pure Node, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = {
  fileName: "entry.txt",
  line: "I stopped between 4 and 5 because the man in 5B presses my close-door button like it owes him money, and today I collected.",
};

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv && fromEnv.trim() !== "" ? fromEnv.trim() : ".";
}

function deliver(): void {
  // The contest caps the excuse at 160 characters; fail loudly rather
  // than submit an over-long line if the text is ever edited.
  if (entry.line.length > 160) {
    throw new Error(`entry line is ${entry.line.length} chars, over the 160 limit`);
  }
  const outputDir = resolveOutputDir();
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, entry.fileName), `${entry.line}\n`, "utf8");
  console.log(entry.line);
}

deliver();
