// The Microwave's Best Excuse — one line from the microwave itself.
// The food came out cold, the plate kept turning: the microwave only made it dizzy.
// Winner-takes-all $2 bounty; the line must land on the first read, out loud in a kitchen.
// Gate: 1-280 UTF-8 chars, one line, exactly one sentence, not blank.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "The food was already cold — I just made it dizzy for three minutes.";

// Gate guard: enforce the sealed scorer's rules before writing anything.
const bytes = Buffer.byteLength(LINE, "utf8");
if (bytes < 1 || bytes > 280) {
  throw new Error(`line is ${bytes} bytes, outside 1-280`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be one line");
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be blank");
}
// Exactly one sentence: strip one trailing terminator, reject any remaining.
const body = LINE.replace(/[.?!]$/, "");
if (/[.!?]/.test(body)) {
  throw new Error("line must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE);
