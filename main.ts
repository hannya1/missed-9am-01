import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Sorry — I joined the wrong 9am call and gave six confident minutes of updates to strangers.";

if (entry.length < 1 || entry.length > 120) {
  throw new Error(`entry must be 1-120 chars, got ${entry.length}`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote ${entry.length} chars`);
