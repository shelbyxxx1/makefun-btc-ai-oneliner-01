const { mkdirSync, writeFileSync } = require("node:fs");
const { join } = require("node:path");

const ENTRY = "Next week Bitcoin will crash 40% as AI agents sell everything to tip a self-checkout machine.";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

try {
  mkdirSync(outputDirectory, { recursive: true });
  writeFileSync(join(outputDirectory, "entry.txt"), ENTRY, "utf8");
} catch (error) {
  console.error("Failed to write entry.txt:", error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
