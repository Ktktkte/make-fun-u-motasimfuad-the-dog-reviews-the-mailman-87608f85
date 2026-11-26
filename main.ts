import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The Dog Reviews the Mailman: one funny one-line review a dog gives the
// mailman. The line lives in entry.txt next to this script; this program
// only validates it and copies it to the grader's output directory.
const scriptDir = dirname(fileURLToPath(import.meta.url));
const entryPath = join(scriptDir, "entry.txt");

// Validate the review against the gate: UTF-8 text of 1-200 characters,
// not only whitespace, exactly one line. The gate rejects anything else,
// so fail loudly here instead of shipping an invalid entry.
function validateEntry(raw: string): string {
  const line = raw.replace(/\r\n/g, "\n").trim();
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${line.length}`);
  }
  if (/\n/.test(line)) {
    throw new Error("entry must be a single line");
  }
  return line;
}

const raw = readFileSync(entryPath, "utf8");
const line = validateEntry(raw);

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
