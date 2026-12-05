// The rack: nine letter tiles the player builds words from. Racks are
// dealt around a seed word from the silent lexicon so a silent play is
// always within reach, and refills keep at least a handful of playable
// words on the table. Playable words are found through a signature
// index over the whole lexicon: every subset of the rack is looked up
// by its sorted letters.

import { LEXICON } from "../vendor/english-lexicon.js";
import { silenceOf, silentSeedWords } from "./silent.js";

const WORD_SET = new Set(LEXICON);
const BY_SIGNATURE = new Map();
for (const w of LEXICON) {
  const sig = [...w].sort().join("");
  const list = BY_SIGNATURE.get(sig);
  if (list) list.push(w);
  else BY_SIGNATURE.set(sig, [w]);
}

export function isWord(word) {
  return WORD_SET.has(word.toLowerCase());
}

export function playableWords(rackLetters) {
  const letters = rackLetters.map((c) => c.toLowerCase());
  const found = new Set();
  const n = letters.length;
  for (let mask = 1; mask < (1 << n); mask++) {
    let bits = 0;
    const sub = [];
    for (let i = 0; i < n; i++) {
      if (mask & (1 << i)) { bits++; sub.push(letters[i]); }
    }
    if (bits < 3) continue;
    const hits = BY_SIGNATURE.get(sub.sort().join(""));
    if (hits) for (const h of hits) found.add(h.toUpperCase());
  }
  return [...found];
}

export function playableSilences(rackLetters) {
  return playableWords(rackLetters).filter((w) => silenceOf(w));
}

const FILLER = "ETAOINSHRDLUCMFWYPVBGKQXJZ".split("");
const FILLER_WEIGHTS = [12, 9, 8, 8, 7, 7, 6, 6, 5, 5, 4, 4, 3, 3, 3, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1];

function drawFiller(rand) {
  let roll = rand() * FILLER_WEIGHTS.reduce((a, b) => a + b, 0);
  for (let i = 0; i < FILLER.length; i++) {
    roll -= FILLER_WEIGHTS[i];
    if (roll <= 0) return FILLER[i];
  }
  return "E";
}

function shuffled(list, rand) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

// Deal a fresh rack of nine around one silent seed word, so the
// evening's signature play is always on the table.
export function dealRack(rand, size = 9) {
  const seeds = silentSeedWords(size - 2);
  const seed = seeds[Math.floor(rand() * seeds.length)];
  const letters = [...seed];
  while (letters.length < size) letters.push(drawFiller(rand));
  return shuffled(letters, rand);
}

// Refill the tiles a cast word spent. Every third refill leans toward
// the letters of a fresh silent seed, and the rack is re-dealt filler
// until it holds at least five playable words with one silence among
// them, so the table never goes dead.
export function refillRack(rack, spentIndexes, rand, refillCount) {
  const next = [...rack];
  const lean = refillCount % 3 === 2;
  let seedLetters = [];
  if (lean) {
    const seeds = silentSeedWords(6);
    seedLetters = shuffled([...seeds[Math.floor(rand() * seeds.length)]], rand);
  }
  for (const i of spentIndexes) {
    next[i] = seedLetters.length ? seedLetters.pop() : drawFiller(rand);
  }
  for (let tries = 0; tries < 24; tries++) {
    const playable = playableWords(next);
    if (playable.length >= 5 && playable.some((w) => silenceOf(w))) return next;
    const i = Math.floor(rand() * next.length);
    next[i] = drawFiller(rand);
  }
  return next;
}

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
