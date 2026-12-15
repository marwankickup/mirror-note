// Mirror Note
//
// Entry for the make.fun bounty "The Funniest One-Line Note You'd
// Stick on a Bathroom Mirror": one short note (1-140 characters) a
// real person would stick on a bathroom mirror for their kid,
// partner or housemate to find in the morning.
//
// Pure Node standard library. Deterministic: every run writes the
// same bytes to entry.txt in MAKEFUN_OUTPUT_DIR (default /output).
// Run with --check to validate and print the line without writing.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line (v1). First draft of the shower-singing idea: the
// five-versus-nine-minutes gap is the joke, but "I love hearing you
// happy" states the warmth instead of showing it, and the payoff
// lands mid-line rather than at the end.
const LINE =
  "Good morning! Your five-minute showers are nine minutes of singing, but I love hearing you happy.";

function validate(line: string): void {
  if (typeof line !== "string") {
    throw new Error("entry line must be a string");
  }
  if (line.length < 1 || line.length > 140) {
    throw new Error(
      `entry line must be 1-140 characters, got ${line.length}`,
    );
  }
  if (!/\S/.test(line)) {
    throw new Error("entry line must not be only whitespace");
  }
  if (/[\u0000-\u001F\u007F]/.test(line)) {
    throw new Error("entry line must not contain control characters");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
}

function main(): void {
  validate(LINE);

  if (process.argv.includes("--check")) {
    console.log(LINE);
    console.log(`chars: ${LINE.length}`);
    console.log("check: ok");
    return;
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
