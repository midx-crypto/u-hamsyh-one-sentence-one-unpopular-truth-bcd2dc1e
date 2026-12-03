import { mkdirSync, writeFileSync } from "node:fs";

// One brutally honest sentence about everyday life: no one is ever too
// busy to reply, they simply ranked you below everything else.
const SENTENCE =
  "Nobody is too busy to text you back, they just decided you are not worth thirty seconds.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE + "\n", "utf8");
