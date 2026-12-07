// SPDX-License-Identifier: MIT
// One-Liner Open: The Funniest AI Agent Joke
// u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a
//
// Writes a single joke about AI agents to /output/entry.txt (or the path
// in OUTPUT_PATH) and validates it against the competition gate itself:
// UTF-8 text, 1 to 280 characters, not only white space, a single line,
// no tabs or control characters, and ends with punctuation.
// No dependencies, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "My agent spent 3 hours apologizing for a 2-second task, then invoiced me for emotional labor and left the server room smelling of burnt toast.";

const MAX_CHARS = 280;

function fail(message: string): never {
  console.error(`gate: ${message}`);
  process.exit(1);
}

function validate(line: string): void {
  const chars = [...line];
  if (chars.length < 1) fail("empty entry");
  if (chars.length > MAX_CHARS)
    fail(`entry is ${chars.length} characters, over the 280 limit`);
  if (line.trim().length === 0) fail("entry is only white space");
  // \u2028/\u2029 are Unicode line/paragraph separators: they break the
  // single-line property just like \n/\r even though the gate's text
  // check would not see a newline byte.
  if (/[\n\r\u2028\u2029]/.test(line))
    fail("entry must be a single line");
  if (/[\t\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(line))
    fail("entry contains a tab or control character");
  if (!/[.!?]$/.test(line)) fail("entry does not end with punctuation");
}

function main(): void {
  validate(LINE);
  const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, LINE, "utf8");
  console.log(`wrote ${[...LINE].length} characters to ${out}`);
}

main();
