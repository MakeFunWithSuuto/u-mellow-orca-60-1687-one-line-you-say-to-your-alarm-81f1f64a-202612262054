import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = process.argv[2] ?? "/output/entry.txt";

const ENTRY_LINE =
  "Give me till 6:27; skip breakfast, yesterday's shirt, I'm still four minutes early. I'm not even sleeping, just ring at 6:36 in case.";

function writeAlarmLine(outputPath: string, line: string): void {
  const cleaned = line.trim();
  if (cleaned.length < 1 || cleaned.length > 160 || cleaned.includes("\n")) {
    throw new Error(`Invalid entry length or newline: ${cleaned.length}`);
  }
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, cleaned, "utf8");
}

writeAlarmLine(OUTPUT_PATH, ENTRY_LINE);
