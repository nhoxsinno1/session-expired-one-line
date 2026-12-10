// Your Session Has Expired: The One-Line Version That Hurts.
// Writes one line (<=199 chars) to /output/entry.txt: the expired-session
// notice rewritten to be as funny and as painful as possible.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Your session has expired. Your unsaved work loved you once. It has since learned to save itself.";

// The gate allows 1-199 characters; fail loudly rather than submit an invalid line.
if (LINE.length < 1 || LINE.length > 199 || LINE.trim() === "") {
  throw new Error(`entry line must be 1-199 chars, got ${LINE.length}`);
}
if (LINE.includes("\n")) throw new Error("entry must be exactly one line");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
