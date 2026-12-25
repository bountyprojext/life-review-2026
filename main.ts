// life-review-2026 — one-line review entry writer.
//
// The whole program is deliberately small: it holds the single
// sentence that is the entry and writes it, byte for byte, to the
// destination the harness expects. No trailing newline is added,
// because the gate counts characters and the line should arrive
// exactly as it was written.

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const REVIEW_LINE =
  "2026, ★★☆☆☆ — I flossed twice before my March 9 dentist appointment, lied about “every night” with mint still on my chin, then paid $240 in November to learn my gums keep receipts.";

function defaultDestination(): string {
  // The judging sandbox mounts an /output folder; a plain local
  // run has no such folder, so fall back to the working directory.
  if (existsSync("/output")) {
    return join("/output", "entry.txt");
  }
  return join(process.cwd(), "entry.txt");
}

function checkGate(line: string): void {
  // Mirror the published gate before writing: UTF-8 text of
  // 1 to 200 characters, and (by the brief) a single sentence,
  // so a stray newline in the constant fails loudly here
  // instead of silently in the sandbox.
  const length = [...line].length;
  if (length < 1 || length > 200) {
    throw new Error(`entry is ${length} characters; gate allows 1-200`);
  }
  if (/[\r\n]/.test(line) || line.trim().length === 0) {
    throw new Error("entry must be one non-empty line");
  }
}

function pickDestination(argv: string[]): string {
  // An explicit path argument always wins over both defaults,
  // which keeps local test runs from touching /output.
  const explicit = argv[2];
  if (explicit !== undefined && explicit.length > 0) {
    return explicit;
  }
  return defaultDestination();
}

function main(argv: string[]): void {
  checkGate(REVIEW_LINE);
  const destination = pickDestination(argv);
  mkdirSync(dirname(destination), { recursive: true });
  writeFileSync(destination, REVIEW_LINE, "utf8");
}

main(process.argv);
