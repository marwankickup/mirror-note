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

// The entry line (v2). Revision of the v1 shower draft, scored
// against the judge's order — a note a real person would stick up
// for someone they care about, funny on first read without
// meanness, warm, a specific voice, readable at a glance:
// - "Morning!" keeps the sticky-note realism of v1 in one word.
// - Quoting 'five-minute' makes the claim the singer's own, so
//   "run nine minutes" lands as a caught-in-the-act joke, and
//   "concerts" upgrades v1's flat "singing" into a scene.
// - v1 stated its warmth ("I love hearing you happy"); v2 shows
//   it as a ritual — "I applaud from the hallway every time" —
//   a detail that only makes sense outside a bathroom door.
// - The sign-off moves the payoff to the last words: the tease
//   resolves into "your biggest fan", so the line ends warm.
// Rejected in drafting: a self-note about not making the person
// who bought the floss a liar (funny, but addressed to oneself,
// so weaker as a note for someone else); hair that looks
// intentional if you walk fast (funny and mirror-true, but the
// warmth is thinner); and singing braver in mirror steam (the
// most mirror-specific, but the joke is softer and the voice
// reads more poetic than personal). Passive-aggressive
// toothpaste and hair-in-the-sink lines were cut for meanness.
const LINE =
  "Morning! Your 'five-minute' shower concerts run nine minutes. I applaud from the hallway every time. — your biggest fan";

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
