// REDLINE DEBT — "Every Overtake Heats the Engine"
//
// Entrypoint for the make.fun browser-game entry. The playable game lives in
// game/ beside this file and its four renders live in screenshots/ beside it;
// this program hands both to the grader exactly as they stand and adds the
// dossier the scorer rebuilds and compares byte for byte.
//
// Everything is resolved from this file's own location, never from the
// process working directory, so the program behaves the same whether the
// scorer launches it from the repository root or from somewhere else
// entirely. It touches no network and reads nothing outside the entry.

import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

// The dossier caps this bounty is graded under. Only text_max_bytes shapes
// the dossier bytes; the remaining caps make this program refuse the same
// inputs the scorer would refuse, so a local run that succeeds here is a
// run the scorer accepts.
const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
} as const;

// The entry directory: the folder holding this file, game/, screenshots/
// and vendor/. Anchoring on import.meta.url keeps every path below correct
// regardless of the caller's cwd.
const entryDir = dirname(fileURLToPath(import.meta.url));

// The grader names its output directory through the environment. When it
// does not (a plain local run), the entry directory itself is the output,
// which simply refreshes dossier.json in place.
const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? entryDir);

// Copy one entry subtree (game/ or screenshots/) into the output directory,
// replacing whatever a previous run left there so stale files can never
// leak into a later dossier. When the output is the entry directory the
// subtree is already in place and is left untouched.
function placeSubtree(name: string): void {
  const source = join(entryDir, name);
  const target = join(outputDir, name);
  if (resolve(source) === resolve(target)) return;
  if (!existsSync(source)) {
    throw new Error(`REDLINE DEBT: missing ${name}/ beside main.ts`);
  }
  rmSync(target, { recursive: true, force: true });
  cpSync(source, target, { recursive: true });
}

function main(): void {
  mkdirSync(outputDir, { recursive: true });

  // Hand the grader the game and its screenshots first, then build the
  // dossier from the output directory itself. Building from the output —
  // rather than from the source tree — guarantees the dossier describes
  // exactly what was handed in, which is what the scorer recomputes.
  placeSubtree('game');
  placeSubtree('screenshots');

  const dossier = buildDossier(outputDir, CAPS);
  if (dossier.length === 0) {
    throw new Error('REDLINE DEBT: buildDossier returned an empty dossier');
  }
  writeFileSync(join(outputDir, 'dossier.json'), dossier);

  // One quiet line for the operator running this by hand; the grader reads
  // only the files, so the message carries no part of the entry itself.
  console.log(`REDLINE DEBT: dossier.json written (${dossier.length} bytes)`);
}

main();
