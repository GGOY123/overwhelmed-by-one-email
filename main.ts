// Entry for the Make.Fun bounty "Funniest One-Line Excuse for
// Forgetting to Reply": one standalone English sentence, at most
// 200 characters, written to /output/entry.txt.
// Judge order in the sealed kit brief: (1) one-line excuse for
// forgetting to reply to a text; (2) humor first, through
// surprise, specificity or a twist; (3) originality, not a stock
// joke; (4) clarity in one read; (5) relatability.
// Mechanism: the daily capacity window. The excuse is not "busy"
// in general but a precise, absurd schedule: 23 of 24 hours are
// reserved for being overwhelmed by exactly one email, leaving
// the message no slot to land in. The "(1)" makes the overload
// funnier by counting it. It won three independent shuffled
// scorings (ranks 2/1/1 of 18 candidates across six mechanism
// families), beat the strong anchor 3/3, and won a paste-verbatim
// A/B swap against the runner-up in both orders.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Your message arrived during my daily 23-hour window of " +
  "being overwhelmed by one (1) email.";

const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 200;

function assertValidLine(text: string): void {
  const chars = [...text].length;
  if (chars < GATE_MIN_CHARS || chars > GATE_MAX_CHARS) {
    throw new Error(
      `entry length ${chars} outside ${GATE_MIN_CHARS}-${GATE_MAX_CHARS} chars`,
    );
  }
  if (text.trim() !== text || text.includes("\n")) {
    throw new Error("entry must be one line, no edge whitespace");
  }
}

function writeEntry(text: string): void {
  assertValidLine(text);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text + "\n", "utf8");
}

// Deterministic: same line, same bytes, every run. The gate
// check above runs before every write, so a future edit that
// breaks the 1-200 character rule fails loudly instead of
// submitting an invalid entry.
writeEntry(line);
console.log(`entry written: ${[...line].length} chars`);
