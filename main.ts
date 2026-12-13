// Bitcoin Next Friday: One Number, One Reason
//
// A one-line forecast entry. The program writes the prediction, followed
// by a newline, to /output/entry.txt, creating the directory if needed.

import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// The forecast: one number for next Friday, and the reason behind it.
// Soft inflation prints (Dec 10 CPI, confirmed by Dec 15 PPI) leave the
// post-hike short base exposed, and covering into the Dec 18 expiry is
// the flow that carries BTC to the target.
const PREDICTION =
  "$48,650 next Friday: Dec 15 PPI confirms Dec 10 soft CPI, so post-hike short covering carries BTC through the Dec 18 expiry.";

async function main() {
  await mkdir(dirname(OUTPUT_PATH), { recursive: true });
  await writeFile(OUTPUT_PATH, `${PREDICTION}\n`, "utf8");
}

await main();
