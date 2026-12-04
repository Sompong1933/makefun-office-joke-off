// main.ts — writes the office joke to /output/entry.txt.
// Entry for make.fun bounty "The One-Sentence Office Joke-Off".
// Gate for this bounty (RULES.txt): /output/entry.txt must be UTF-8 text of
// 1 to 199 characters, not only white space. One sentence, under 200 chars.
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
if (text.split(/[.!?]+/).filter(Boolean).length !== 1) {
  throw new Error("entry.txt must be exactly one sentence");
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log(`Wrote /output/entry.txt (${chars} characters).`);
console.log(`Preview: ${text}`);
