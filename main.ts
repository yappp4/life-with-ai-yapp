// SPDX-License-Identifier: MIT
// One line about daily life with an AI assistant, written for the judge.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const line =
  'I tell my AI "shorter, friendlier, no emojis" 9 times a day; my family gets one "good morning" and a grunt before coffee.';

if (line.length < 1 || line.length > 140) {
  throw new Error(`line must be 1-140 characters, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, line + "\n", "utf8");
chmodSync(entryPath, 0o644);
console.log(`${line.length} chars from ${here}`);
