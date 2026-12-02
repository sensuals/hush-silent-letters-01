// Letter tiles: the correct silent letters plus believable decoys.
// Decoys favour letters that are silent in other words, so a guess
// has to come from knowing the word, not from spotting the odd tile.

import { pickDistinct, shuffled } from "./random.js";

const SILENT_ALPHABET = ["K", "W", "G", "H", "P", "B", "T", "L", "N", "S", "C", "U", "D", "M"];
const FILLER_ALPHABET = ["A", "E", "I", "O", "R", "Y", "F", "V", "X", "Z"];
const TILE_COUNT = 8;

export function buildTiles(entry) {
  const needed = entry.s.map((index) => entry.w[index]);
  const decoysWanted = Math.max(0, TILE_COUNT - needed.length);
  const decoyPool = [...SILENT_ALPHABET, ...FILLER_ALPHABET];
  const decoys = pickDistinct(decoyPool, decoysWanted, needed);
  const letters = shuffled([...needed, ...decoys]);
  return letters.map((letter, id) => ({ id, letter, used: false, wrong: false }));
}
