// Entry for make.fun "JSON Cleanup Sprint: One Program, Perfect Output".
// Writes the judged artifact: source code of a Node.js 22 program that
// reads a JSON array from stdin, keeps the first record per id, sorts
// survivors by ascending numeric id, and writes the JSON array to stdout.
import { mkdirSync, writeFileSync } from "node:fs";

const program = `// JSON cleanup: keep the first record per id, sort by numeric id.
const chunks = [];
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => chunks.push(chunk));
process.stdin.on("end", () => {
  const records = JSON.parse(chunks.join(""));
  const firstById = new Map();
  for (const record of records) {
    // First record for an id wins; later duplicates are dropped,
    // even when they carry different data.
    if (!firstById.has(record.id)) firstById.set(record.id, record);
  }
  // Compare ids as numbers, never as strings, so negatives and
  // large safe integers order correctly. An empty input array
  // simply yields an empty output array.
  const survivors = [...firstById.values()].sort((a, b) =>
    a.id < b.id ? -1 : a.id > b.id ? 1 : 0
  );
  process.stdout.write(JSON.stringify(survivors));
});
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", program, "utf8");
