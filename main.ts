import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "WARNING: Haunted server room. Ghost only merges Dependabot PRs. Our most reliable engineer.";

function writeEntry(outputDir: string): void {
  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, ENTRY, "utf8");
  
  // Self-check: read back and verify
  const written = readFileSync(outputPath, "utf8");
  if (written !== ENTRY) {
    throw new Error("Self-check failed: written content does not match ENTRY constant");
  }
  console.error(`Entry written: ${written.length} characters`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
writeEntry(outputDir);