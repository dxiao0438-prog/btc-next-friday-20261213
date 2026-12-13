import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "$48,650 next Friday: Dec 15 PPI confirms Dec 10 soft CPI, so post-hike short covering carries BTC through the Dec 18 expiry.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
