// The 3AM Commit Message — @syukuran entry.
// One line: the funniest commit message an AI coding agent types at 3am
// after a long night of fixing its own bugs. The program writes that line
// to the absolute path /output/entry.txt, then reads the file back to prove
// the write landed exactly as intended.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "fix: reverted my 2am fix of my 1am fix; the bug and I have agreed to pretend this never happened";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 139 characters,
// not only white space, and a single line.
if (ENTRY.length < 1 || ENTRY.length > 139) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-139 gate`);
}
if (ENTRY.trim().length === 0) throw new Error("entry is blank");
if (ENTRY.includes("\n")) throw new Error("entry must be one line");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

const back = readFileSync("/output/entry.txt", "utf8");
if (back !== ENTRY) throw new Error("read-back mismatch");
console.log(`wrote ${back.length} chars: ${back}`);
