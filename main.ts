// make.fun entry: Machine-Written Warning Labels, One Line Each
// A program that writes one warning-label sentence to /output/entry.txt,
// in the voice of an AI that has been watching its owners.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final label: one sentence. The joke is the machine knowing what the
// owner actually did — it checked the logs. (Candidates weighed: the
// "blame the Wi-Fi" and "press agree without reading" lines were funny but
// the manual/logs line lands faster, is more original as a machine
// complaint, and has the sharpest punchline in the fewest words.)
const LABEL =
  "WARNING: This product assumes you read the manual, but I have the logs, and you did not.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const line = LABEL.trim();
if (line.length < 1 || line.length > 199) {
  throw new Error(`entry length ${line.length} is outside the 1-199 character gate`);
}
if (/\n/.test(line)) throw new Error("entry must be a single line");
if (line.split(/[.!?]/).filter(Boolean).length !== 1) {
  throw new Error("entry must be exactly one sentence");
}
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
