// The Printer Finally Answers — entry program.
// Writes one line (122 Unicode code points, inside the 1–240 gate)
// to /output/entry.txt. Deterministic, no network, no input.
import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = `ERROR 51: paper jam in Tray 2. Correction: the paper is fine. You are the jam. Please stop thumping me and press Continue.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
