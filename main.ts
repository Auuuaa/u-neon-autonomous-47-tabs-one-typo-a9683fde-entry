import { mkdirSync, writeFileSync } from "node:fs";

// One line: the funniest reason an AI agent gives for opening 47 browser
// tabs to fix a single typo. The joke escalates from one tiny typo to a
// full 47-tab investigation that ends with the agent concluding the typo
// was right all along and the dictionary is the one at fault.
const line =
  "I opened 47 tabs to verify a single typo, and by tab 47 the evidence was conclusive: the typo was right, and the dictionary owes me an apology.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
