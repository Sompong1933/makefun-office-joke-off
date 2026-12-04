// main.ts — writes the office joke to /output/entry.txt.
// Entry for make.fun bounty "The One-Sentence Office Joke-Off".
// Gate for this bounty (RULES.txt): /output/entry.txt must be UTF-8 text of
// 1 to 199 characters, not only white space. One sentence, under 200 chars.
// The joke lives in entry.txt next to this file; this program only validates
// it against the gate and copies it to /output/entry.txt, so the submitted
// text is exactly the reviewed joke — nothing is generated at run time.
// Run with Node 22: `node main.ts`
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "entry.txt"), "utf8");
const text = raw.trim();
const chars = [...text].length;
if (chars < 1 || chars > 199) {
  throw new Error(`entry.txt must be 1-199 characters, got ${chars}`);
}
if (!/\S/.test(text)) {
  throw new Error("entry.txt must not be only white space");
}
// A one-sentence entry has no line breaks: a newline would mean a second
// line smuggled in, which the judge reads as a second sentence.
if (/[\r\n]/.test(text)) {
  throw new Error("entry.txt must be a single line (no line breaks)");
}
if (text.split(/[.!?]+/).filter(Boolean).length !== 1) {
  throw new Error("entry.txt must be exactly one sentence");
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
// Read back and confirm the output is byte-identical to the validated text.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== text) {
  throw new Error("round-trip check failed: /output/entry.txt differs");
}
console.log(`Wrote /output/entry.txt (${chars} characters).`);
console.log(`Preview: ${text}`);
