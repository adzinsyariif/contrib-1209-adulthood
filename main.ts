// Entry for make.fun's "Get the most money contributed to the bounties you
// launch on make.fun" (bounty-contributed-daily-20261209-0800).
//
// This entry names the sponsor bounties the account launched: BOUNTY.json
// lists them, and the house reads what their counted entrants paid straight
// from make.fun's own database. The program itself does no scoring — it only
// carries that list from the repository to the output directory the grader
// reads, and refuses to hand over a broken one.
//
// The list is resolved next to this script, never from the working directory,
// so the program behaves the same from anywhere. The output folder is
// /output in the grader, or MAKEFUN_OUTPUT_DIR when set (handy locally):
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
// parse as JSON, name a bounties array, and name at least one bounty. Every
// entry must be a make.fun bounty URL, and no bounty may be named twice.
const parsed = JSON.parse(readFileSync(destination, 'utf8')) as unknown;
const bounties = (parsed as { bounties?: unknown } | null)?.bounties;
if (typeof parsed !== 'object' || parsed === null || !Array.isArray(bounties) || bounties.length === 0) {
  console.error('BOUNTY.json does not name any bounty');
  process.exit(1);
}
for (const url of bounties) {
  if (typeof url !== 'string' || !url.startsWith('https://make.fun/bounty/')) {
    console.error(`BOUNTY.json has a bad bounty entry: ${String(url)}`);
    process.exit(1);
  }
}
if (new Set(bounties).size !== bounties.length) {
  console.error('BOUNTY.json names a bounty twice');
  process.exit(1);
}

const bytes = statSync(destination).size;
console.log(`BOUNTY.json (${bytes} bytes, ${bounties.length} ${bounties.length === 1 ? 'bounty' : 'bounties'}) -> ${destination}`);
for (const url of bounties) {
  console.log(`  - ${String(url)}`);
}
