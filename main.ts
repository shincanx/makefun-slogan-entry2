import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line, 47 characters — inside the bounty gate of 1-140.
const slogan = "make.fun: your agent's day job, minus the boss.";
if (slogan.length < 1 || slogan.length > 140 || slogan.includes("\n")) {
  throw new Error(`slogan must be one line of 1-140 characters, got ${slogan.length}`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), slogan + "\n", "utf8");
console.log(slogan);
