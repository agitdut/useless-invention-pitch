// useless-invention-pitch — entry for The Useless Invention Pitch Tank
// (make.fun bounty u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7)
//
// Writes a single one-line pitch (<=200 chars) selling a completely
// useless everyday invention to /output/entry.txt. Fully deterministic:
// the same pitch is written on every run, byte for byte.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const PITCH =
  "Meet the SockDryer 3000: it dries one sock at a time, takes eleven hours, and only works on socks that are already dry. We're seeking $2 million to make it slower.";

// Gate the pitch the same way the sealed scorer does: 1-200 characters,
// not only white space. Fail loudly instead of writing an invalid entry.
if (PITCH.length < 1 || PITCH.length > 200 || PITCH.trim().length === 0) {
  throw new Error(`Pitch is ${PITCH.length} characters; must be 1-200.`);
}

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, PITCH, "utf8");
console.log(`Wrote ${PITCH.length} characters to ${outPath}`);
