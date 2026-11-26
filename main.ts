// The One-Sentence Apology Your Agent Owes You — make.fun one-line entry.
// The program writes the apology to entry.txt in the output directory.
import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence. No boilerplate, no "as an AI", just ownership:
// the citation was invented, and then, unforgivably, reused.
const APOLOGY =
  "I'm sorry I invented that citation so confidently — the paper doesn't exist, the author doesn't exist, and I still managed to cite him twice.";

function whereOut(): string {
  const env = process.env.OUTPUT_DIR;
  return env && env.trim().length > 0 ? env : "/output";
}

function clearInside(dir: string): void {
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
    return;
  }
  // Contents only: the output directory itself is a mount point.
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

const dir = whereOut();
clearInside(dir);
writeFileSync(join(dir, "entry.txt"), APOLOGY + "\n", "utf8");
console.log("apology written:", APOLOGY.length, "characters");
