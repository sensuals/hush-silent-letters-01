// The rival: a Society scribe racing the player to the evening's
// target score. The rival casts on a timer with visible point gains;
// a silent-letter cast from the player mutes the rival for four
// seconds, stamped on screen, which is the game's central tactic:
// hunt silences to slow the race while tripling your own score.

export const EVENINGS = [
  { name: "Evening One: First Silence", rank: "Novice of the Hush", target: 180, seconds: 110, rivalEveryMs: 5200, rivalMin: 6, rivalMax: 14 },
  { name: "Evening Two: Ghosts and Psalms", rank: "Keeper of Quiet Letters", target: 240, seconds: 110, rivalEveryMs: 4700, rivalMin: 7, rivalMax: 16 },
  { name: "Evening Three: The Quiet Middle", rank: "Fellow of the Society", target: 300, seconds: 105, rivalEveryMs: 4300, rivalMin: 8, rivalMax: 18 },
  { name: "Evening Four: Soft Landings", rank: "Master of Silence", target: 360, seconds: 105, rivalEveryMs: 3900, rivalMin: 9, rivalMax: 20 },
  { name: "Evening Five: Deep Quiet", rank: "Warden of the Deep Quiet", target: 430, seconds: 100, rivalEveryMs: 3500, rivalMin: 10, rivalMax: 22 },
  { name: "Evening Six: Grand Mute Gauntlet", rank: "Grand Mute", target: 500, seconds: 100, rivalEveryMs: 3100, rivalMin: 11, rivalMax: 24 },
];

export function createRival(eveningIndex, rand) {
  const cfg = EVENINGS[eveningIndex];
  return {
    score: 0,
    mutedUntil: 0,
    nextCastAt: cfg.rivalEveryMs,
    lastGain: 0,
    lastWord: "",
    cfg,
    rand,
  };
}

const RIVAL_WORDS = ["QUILL", "VELVET", "CIPHER", "MARBLE", "SABLE", "INKWELL", "SCROLL", "VELUM", "PARCH", "SEAL", "WAXEN", "MARGIN", "FOLIO", "SERIF", "VELLUM", "ARCHIVE"];

// Advance the rival to `nowMs`. Returns a cast event when the rival
// scores, so the renderer can flash the gain.
export function tickRival(rival, nowMs) {
  if (nowMs < rival.mutedUntil) return null;
  if (nowMs < rival.nextCastAt) return null;
  const span = rival.cfg.rivalMax - rival.cfg.rivalMin;
  const gain = rival.cfg.rivalMin + Math.floor(rival.rand() * (span + 1));
  rival.score += gain;
  rival.lastGain = gain;
  rival.lastWord = RIVAL_WORDS[Math.floor(rival.rand() * RIVAL_WORDS.length)];
  const jitter = 0.75 + rival.rand() * 0.5;
  rival.nextCastAt = nowMs + rival.cfg.rivalEveryMs * jitter;
  return { gain, word: rival.lastWord, score: rival.score };
}

export function muteRival(rival, nowMs, seconds = 4) {
  rival.mutedUntil = Math.max(rival.mutedUntil, nowMs) + seconds * 1000;
  rival.nextCastAt = Math.max(rival.nextCastAt, rival.mutedUntil + 600);
  return rival.mutedUntil;
}

export function rivalMuted(rival, nowMs) {
  return nowMs < rival.mutedUntil;
}
