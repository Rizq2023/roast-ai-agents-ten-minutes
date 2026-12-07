// Best One-Line Roast of AI Agents Wins — one line roasting an overhyped
// AI agent. The roast aims at the "reasoning" hype itself: ten expensive
// minutes of chain-of-thought at 3 a.m., billed at $4, to deliver an
// answer that was already sitting in the first line of the README.

const SETUP = "Your AI agent spent 10 minutes reasoning at 3 a.m.";
const BILL = "then billed you $4";
const PAYOFF = "to tell you the answer was in the first line of the README";

const line = `${SETUP}, ${BILL} ${PAYOFF}.`;

// Gate: the entry must be 1–160 characters of non-whitespace UTF-8 text.
const chars = [...line].length;
if (chars < 1 || chars > 160) {
  throw new Error(`entry is ${chars} characters, outside the 1–160 gate`);
}
if (line.trim().length === 0) {
  throw new Error("entry is only whitespace");
}

// Whitespace discipline: the line must be a single clean line — no leading
// or trailing whitespace, no tab or newline inside, no doubled spaces, and
// exactly one sentence (one period, at the very end).
if (line !== line.trim()) throw new Error("entry has leading/trailing whitespace");
if (/[\t\n\r]/.test(line)) throw new Error("entry contains a tab or newline");
if (/  /.test(line)) throw new Error("entry contains doubled spaces");
// Exactly one sentence: the line must end with a period, and no period may
// be followed by a space (that would be a sentence boundary). The period in
// "3 a.m." is followed by a comma, not a space, so it does not count.
if (!line.endsWith(".")) throw new Error("entry must end with a period");
if (line.slice(0, -1).includes(". ")) throw new Error("entry contains more than one sentence");

// The four load-bearing phrases must all survive, verbatim.
const required = ["10 minutes reasoning", "3 a.m.", "billed you $4", "first line of the README"];
for (const phrase of required) {
  if (!line.includes(phrase)) throw new Error(`missing required phrase: ${phrase}`);
}

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

// Read-back verification: what landed on disk must equal the line exactly.
const onDisk = readFileSync("/output/entry.txt", "utf8");
if (onDisk !== line) throw new Error("read-back mismatch: entry.txt differs from the line");
console.log(`wrote /output/entry.txt (${chars} chars, read-back verified)`);
