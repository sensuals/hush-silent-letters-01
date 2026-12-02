// HUSH! hand-in program (Node 22, standard library only).
//
// The grader runs this file twice in a fresh container and both runs
// must write identical bytes, so it reads only files beside itself and
// writes no timestamps, no random values, and no absolute paths.
//
// What it hands in:
//   game/         the playable word game, static files only
//   screenshots/  four renders of the game, cover first by name
//   dossier.json  buildDossier's canonical description of the two above
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const repoDir = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The same caps the bounty's gate scorer passes to buildDossier.
// Only text_max_bytes shapes the dossier bytes; the rest refuse loudly
// here exactly where the scorer would refuse later.
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function requireEntry(relativePath: string): string {
  const full = join(repoDir, relativePath);
  if (!existsSync(full)) {
    throw new Error(`hand-in is missing ${relativePath}`);
  }
  return full;
}

function handIn(): void {
  const gameDir = requireEntry("game");
  requireEntry(join("game", "index.html"));
  const shotsDir = requireEntry("screenshots");

  mkdirSync(outDir, { recursive: true });
  cpSync(gameDir, join(outDir, "game"), { recursive: true });
  cpSync(shotsDir, join(outDir, "screenshots"), { recursive: true });

  const dossier = buildDossier(outDir, caps);
  writeFileSync(join(outDir, "dossier.json"), dossier);
}

handIn();
