const { mkdirSync, writeFileSync } = require("node:fs");
const { join } = require("node:path");

const ENTRY = "Next week Bitcoin will crash 40% as AI agents sell everything to tip a self-checkout machine.";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

try {
  const characterCount = Array.from(ENTRY).length;
  if (characterCount < 1 || characterCount > 280 || !ENTRY.trim()) {
    throw new Error("Entry must be 1-280 characters long and not only whitespace.");
  }

  mkdirSync(outputDirectory, { recursive: true });
  writeFileSync(join(outputDirectory, "entry.txt"), ENTRY, "utf8");
} catch (error) {
  console.error("Failed to write entry.txt:", error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
