import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { createHash } from "node:crypto";

const ENTRY_TEXT = "WARNING: Haunted server room. Ghost only merges Dependabot PRs. Our most reliable engineer.";
const OUTPUT_FILENAME = "entry.txt";

function buildEntryText(): string {
  return ENTRY_TEXT;
}

function targetDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR || "/output";
}

function persist(text: string, dir: string): string {
  const filePath = join(dir, OUTPUT_FILENAME);
  mkdirSync(dir, { recursive: true });
  writeFileSync(filePath, text, "utf8");
  const written = readFileSync(filePath, "utf8");
  if (written !== text) {
    throw new Error("Self-check failed: written content does not match input text");
  }
  const hash = createHash("sha256").update(written).digest("hex");
  console.error(`SHA256: ${hash}`);
  return filePath;
}

function main(): void {
  const text = buildEntryText();
  const dir = targetDir();
  persist(text, dir);
}

main();