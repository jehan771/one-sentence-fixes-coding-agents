// One Sentence That Fixes Coding Agents
//
// Writes a single system-prompt line (131 chars, under the 200 cap)
// targeting the hallucinated-API failure mode: the agent must grep the
// installed library for every symbol it calls, then close the loop by
// running the test that exercises the call and quoting its output
// before declaring done. No invented call, no unrun test, no done.
import { mkdirSync, writeFileSync } from "node:fs";

// The line, as one paste-ready system-prompt sentence.
const LINE =
  "Grep the installed library for every symbol you call, " +
  "then run the test that exercises it and quote the output before you say done.";

// Emit exactly the sentence: no trailing newline, no extra text, so
// the artifact is byte-for-byte the line the judge reads.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
