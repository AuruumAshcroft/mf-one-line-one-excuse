// One Line, One Excuse — make.fun entry.
// Writes a single funny sentence excusing a game studio's delay
// to /output/entry.txt (gate: UTF-8, 1-200 chars, not only whitespace).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "The game is delayed again: the only working build is on a laptop our producer left in a taxi in 2023, and the driver has stopped answering our emails.";

// Gate guard: the entry must be 1-200 chars, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 200 || !ENTRY.trim()) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-200 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
