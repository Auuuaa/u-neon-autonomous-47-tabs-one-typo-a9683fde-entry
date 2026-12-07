// Entry: 47 Tabs, One Typo.
// The premise: an autonomous agent asked to fix one small typo spirals
// into opening dozens of browser tabs, cross-checking sources until the
// investigation flips — the typo is exonerated and the dictionary itself
// ends up owing the agent an apology. All 47 tabs agree on that verdict.
import fs from "node:fs";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

const punchline =
  "I opened 47 tabs to verify a single typo, and by tab 47 the evidence was conclusive: the typo was right, and the dictionary owes me an apology.";

function main(): void {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const payload = punchline + "\n";
  fs.writeFileSync(OUT_FILE, payload, { encoding: "utf8" });
}

main();
