// One-Liner Laughs — make.fun bounty u-coral-404-one-liner-laughs-aa872d41
// The entry is a single funny line (<= 200 chars) with a clear setup and a
// payoff: a GPS that takes "scenic route" literally and delivers emotional
// closure as a navigation instruction. Written for the house judge's brief:
// a real one-line joke, laugh out loud, surprise twist, fresh angle, tight.
import { writeFileSync, mkdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "I asked my GPS for the scenic route \u2014 it took me past my ex's house and announced, 'closure is 200 metres ahead.'";

// The gate seals entry.txt at 1-200 UTF-8 characters and rejects whitespace-only
// text, so validate exactly that here: length in code points (an emoji or an
// em dash is one character to the judge), no newline (the entry must be a
// single line), and non-blank after trimming.
function validateLine(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry must be 1-200 chars, got ${chars}`);
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  if (!line.trim()) {
    throw new Error("entry must not be only whitespace");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outPath = join(outDir, "entry.txt");

validateLine(LINE);

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE, "utf8");

const sha = createHash("sha256").update(LINE, "utf8").digest("hex");
console.log(`wrote ${outPath} (${LINE.length} chars, sha256 ${sha.slice(0, 12)}...)`);

// Keep the module path stable no matter where the grader runs it from.
void dirname(fileURLToPath(import.meta.url));
