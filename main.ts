// AETHERIA entrypoint: hand the game and its screenshots to the judge.
//
// The playable game lives in game/ as one self-contained index.html (no
// assets, no network). The four screenshots in screenshots/ are stored in
// the repository as base64 text because the publishing path is text-only,
// so this program decodes them back to JPEG bytes. It then writes
// dossier.json with the vendored make.fun library, exactly as the scorer
// recomputes it.
//
// Local check:  MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function copyGame(): void {
  mkdirSync(outDir, { recursive: true });
  cpSync(join(here, 'game'), join(outDir, 'game'), { recursive: true });
}

function copyScreenshots(): string[] {
  const srcDir = join(here, 'screenshots');
  const dstDir = join(outDir, 'screenshots');
  mkdirSync(dstDir, { recursive: true });
  if (!existsSync(srcDir)) return [];
  const written: string[] = [];
  for (const name of readdirSync(srcDir).sort()) {
    const raw = readFileSync(join(srcDir, name));
    const alreadyImage = (raw[0] === 0xff && raw[1] === 0xd8) || raw[0] === 0x89;
    const bytes = alreadyImage ? raw : Buffer.from(raw.toString('utf8').trim(), 'base64');
    writeFileSync(join(dstDir, name), bytes);
    written.push(name);
  }
  return written;
}

copyGame();
const shots = copyScreenshots();
const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});
writeFileSync(join(outDir, 'dossier.json'), dossier);
console.log(`AETHERIA handed in: game/ + ${shots.length} screenshots (${shots.join(', ')}) + dossier.json`);
