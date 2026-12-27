import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = process.argv[2] ?? "/output/entry.txt";

const ENTRY_LINE =
  "Hold on, I'm checking if I already used food poisoning this month—give me nine minutes to decide.";

function writeAlarmLine(outputPath: string, line: string): void {
  const cleaned = line.trim();
  if (cleaned.length < 1 || cleaned.length > 160 || cleaned.includes("\n")) {
    throw new Error(`Invalid entry length or newline: ${cleaned.length}`);
  }
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, cleaned, "utf8");
}

writeAlarmLine(OUTPUT_PATH, ENTRY_LINE);
