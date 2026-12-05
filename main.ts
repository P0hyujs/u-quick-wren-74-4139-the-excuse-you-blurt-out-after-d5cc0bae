import * as fs from "node:fs";
import * as path from "node:path";

// The excuse a developer blurts out one second after wiping production:
// it really was staging — until staging turned out to hold real customers.
const excuse =
  "It was staging! It said staging! Why did staging have 40,000 real customers?";

if (excuse.length < 1 || excuse.length > 140 || excuse.trim().length === 0) {
  throw new Error(`excuse length ${excuse.length} outside gate 1-140`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), excuse, "utf8");
