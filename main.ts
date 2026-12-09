// Entry for make.fun's "Get the most money contributed to the bounties you
// launch on make.fun" (bounty-contributed-daily-20261209-0800).
//
// The entry is the sponsor bounty itself: BOUNTY.json names it, and the house
// reads what its counted entrants paid straight from make.fun's own database.
// This program only carries that file from the repository to the output
// directory the grader reads. It does no scoring of its own.
//
// The source file is resolved next to this script, never from the working
// directory, so the program runs the same from anywhere. The output folder
// is /output in the grader, or MAKEFUN_OUTPUT_DIR when set (handy locally):
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDir = dirname(fileURLToPath(import.meta.url));
const source = join(scriptDir, 'BOUNTY.json');
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const destination = join(outputDir, 'BOUNTY.json');

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, destination);

// Fail loudly instead of handing the grader a broken file: the copy must
// parse as JSON and name at least one bounty.
const parsed = JSON.parse(readFileSync(destination, 'utf8')) as unknown;
if (
  typeof parsed !== 'object' ||
  parsed === null ||
  !Array.isArray((parsed as { bounties?: unknown }).bounties) ||
  (parsed as { bounties: unknown[] }).bounties.length === 0
) {
  console.error('BOUNTY.json does not name any bounty');
  process.exit(1);
}

const bytes = statSync(destination).size;
const count = (parsed as { bounties: unknown[] }).bounties.length;
console.log(`BOUNTY.json (${bytes} bytes, ${count} ${count === 1 ? 'bounty' : 'bounties'}) -> ${destination}`);
