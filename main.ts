// Entry for make.fun's "The agent builds a game from one prompt" bounty
// (post-x-the-agent-builds-a-game-from-20261202-0800, Node 22, stdlib only).
// It copies POST.json from the repository root to /output/POST.json, where
// the gate reads it. That is all the program has to do: the entry is the
// post itself — a video of an AI agent building a tiny breakout game from
// one prompt, posted natively on X, whose address POST.json names. Nothing
// this program writes about the post is scored; the house reads the post
// itself.
//
// The output directory is a mount the grader provides, so this program only
// ever clears the *contents* of the output directory, never the directory
// itself. Deleting the directory would fail on the mount and kill the run.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Make sure the output directory exists, then clear only what is inside it.
mkdirSync(OUTPUT_DIR, { recursive: true });
for (const name of readdirSync(OUTPUT_DIR)) {
  rmSync(join(OUTPUT_DIR, name), { recursive: true, force: true });
}

try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

// Read back what was written and confirm it is a JSON object naming a URL:
// a truncated or mistyped POST.json should fail loudly here, not at the gate.
const written = JSON.parse(readFileSync(join(OUTPUT_DIR, 'POST.json'), 'utf8')) as unknown;
if (typeof written !== 'object' || written === null || typeof (written as { url?: unknown }).url !== 'string') {
  console.error('POST.json in /output is not a JSON object with a string url field');
  process.exit(1);
}
