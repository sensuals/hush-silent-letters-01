// Scoring: every cast is priced in the open. Letter values, a length
// bonus, the silent-letter triple, the streak multiplier, and the
// echo all show in the preview line before the player commits, so
// the feedback on each move is readable at a glance. The echo is the
// chain the silences leave behind: a silent cast echoes its silent
// letter, and the next word containing that letter scores double,
// so every silence sets up the cast after it.

import { silenceOf } from "./silent.js";

export const LETTER_VALUES = {
  A: 1, B: 3, C: 3, D: 2, E: 1, F: 4, G: 2, H: 4, I: 1, J: 8, K: 5,
  L: 1, M: 3, N: 1, O: 1, P: 3, Q: 10, R: 1, S: 1, T: 1, U: 1, V: 4,
  W: 4, X: 8, Y: 4, Z: 10,
};

export const LENGTH_BONUS = { 3: 0, 4: 2, 5: 6, 6: 12, 7: 22, 8: 36, 9: 55 };

export function letterSum(word) {
  let total = 0;
  for (const ch of word.toUpperCase()) total += LETTER_VALUES[ch] ?? 0;
  return total;
}

export function streakMultiplier(streak) {
  if (streak >= 5) return 3;
  if (streak >= 3) return 2;
  if (streak >= 2) return 1.5;
  return 1;
}

// Price a word exactly as the preview line shows it. `streak` is the
// player's current run of clean casts before this one, and
// `echoLetter` is the silent letter the last silent cast left
// echoing, or null. A word containing the echo letter scores double.
export function scoreWord(word, streak, echoLetter = null) {
  const w = word.toUpperCase();
  const base = letterSum(w);
  const lengthBonus = LENGTH_BONUS[w.length] ?? 0;
  const silence = silenceOf(w);
  const silentMultiplier = silence ? 3 : 1;
  const mult = streakMultiplier(streak);
  const echoMultiplier = echoLetter && w.includes(echoLetter) ? 2 : 1;
  const total = Math.round((base + lengthBonus) * silentMultiplier * mult * echoMultiplier);
  return { word: w, base, lengthBonus, silence, silentMultiplier, streakMultiplier: mult, echoLetter, echoMultiplier, total };
}

export function previewText(scored) {
  const parts = [`letters ${scored.base}`];
  if (scored.lengthBonus) parts.push(`length +${scored.lengthBonus}`);
  if (scored.silence) {
    const letters = scored.silence.positions.map((i) => scored.word[i]).join("");
    parts.push(`×3 silent ${letters}`);
  }
  if (scored.echoMultiplier > 1) parts.push(`echo ${scored.echoLetter} ×2`);
  if (scored.streakMultiplier > 1) parts.push(`streak ×${scored.streakMultiplier}`);
  return `${parts.join(" · ")} = ${scored.total}`;
}
