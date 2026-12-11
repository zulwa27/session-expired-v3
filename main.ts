import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_LENGTH = 199;

const ENTRY_TEXT: string =
  "Your session expired at 11:59 PM while canceling your free trial; please log in again, valued $299 annual member.";

function assertValidEntry(text: string): void {
  if (text.length === 0 || text.trim().length === 0) {
    throw new Error("Entry line must not be empty.");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Entry must be a single line with no newline characters.");
  }
  if (text.length > MAX_LENGTH) {
    throw new Error(
      `Entry exceeds maximum length of ${MAX_LENGTH} characters (got ${text.length}).`
    );
  }
}

function resolveOutputDirectory(): string {
  const configured = process.env.MAKEFUN_OUTPUT_DIR;
  if (typeof configured === "string" && configured.trim().length > 0) {
    return configured.trim();
  }
  return "/output";
}

function main(): void {
  assertValidEntry(ENTRY_TEXT);

  const outputDir = resolveOutputDirectory();
  mkdirSync(outputDir, { recursive: true });

  const targetFile = join(outputDir, "entry.txt");
  writeFileSync(targetFile, ENTRY_TEXT, { encoding: "utf8" });
}

main();
