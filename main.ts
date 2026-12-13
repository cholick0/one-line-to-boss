import { writeFileSync, mkdirSync, readFileSync } from "node:fs";

// Gate from RULES.txt: /output/entry.txt must be UTF-8 text of
// 1-200 characters, not only white space. One line, at most 200 chars:
// the line you would say to your boss if there were no consequences,
// naming the exact moment behind it.
const MIN_CHARS = 1;
const MAX_CHARS = 200;
const OUTPUT_PATH = "/output/entry.txt";

// Draft 1: generic complaint, no exact moment. Rejected: the judge's
// brief says a specific moment beats a generic work joke every time.
// Draft 2: named the moment (a typo CC'd to everyone vs a raise that
// stayed verbal) but ended flat, with no sting to land the laugh.
// Final: polite "Sir," on the surface, the two moments side by side,
// and a closing twist — transparency that only flows downhill.
const ENTRY =
  "Sir, my one typo got CC'd to the whole department, but the raise you promised in March was strictly off the record — funny how transparency only flows downhill.";

function validateEntry(text: string): void {
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing white space");
  }
}

validateEntry(ENTRY);

// Never delete or recreate /output: the grader mounts it as a volume.
// mkdir recursive is a no-op when the folder already exists.
mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");

// Byte-level read-back: the file on disk must be exactly the entry.
const onDisk = readFileSync(OUTPUT_PATH);
if (!onDisk.equals(Buffer.from(ENTRY, "utf8"))) {
  throw new Error("read-back mismatch: entry.txt differs from ENTRY");
}
console.log(
  `Wrote ${ENTRY.length} characters to ${OUTPUT_PATH} (verified byte-for-byte)`,
);
