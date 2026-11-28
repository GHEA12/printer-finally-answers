// The Printer Finally Answers — entry program.
// Writes one line (122 Unicode code points, inside the 1–240 gate)
// to /output/entry.txt. Deterministic, no network, no input.
// The program enforces the competition's own gate before writing:
// 1–240 code points, a single line, not whitespace-only.
import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = `ERROR 51: paper jam in Tray 2. Correction: the paper is fine. You are the jam. Please stop thumping me and press Continue.`;

const codePoints = [...TEXT].length;
if (codePoints < 1 || codePoints > 240) {
  throw new Error(`entry is ${codePoints} code points, outside the 1-240 gate`);
}
if (TEXT.includes("\n") || TEXT.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
