// One evening of the Society: eight words, three quills, one streak.
// This module owns the rules and the score; rendering lives elsewhere.

import { EVENINGS, poolForEvening } from "./words.js";
import { buildTiles } from "./tiles.js";
import { shuffled } from "./random.js";

const STAMP_POINTS = 100;
const FLAWLESS_BONUS = 50;
const TIME_BONUS_PER_SECOND = 5;
const WRONG_DOCK_SECONDS = 2;
const STARTING_QUILLS = 3;

// Each late evening ends on its showcase word: KNIGHT closes the fifth,
// KNIGHTHOOD closes the Gauntlet.
const FINALES = { 4: "KNIGHT", 5: "KNIGHTHOOD" };

function drawWords(eveningIndex) {
  const evening = EVENINGS[eveningIndex];
  const pool = shuffled(poolForEvening(eveningIndex));
  const drawn = pool.slice(0, evening.words);
  const finaleWord = FINALES[eveningIndex];
  if (finaleWord) {
    const finale = pool.find((entry) => entry.w === finaleWord);
    const withoutFinale = drawn.filter((entry) => entry.w !== finaleWord);
    return [...withoutFinale.slice(0, evening.words - 1), finale];
  }
  return drawn;
}

function freshCurrent(entry) {
  return {
    entry,
    tiles: buildTiles(entry),
    nextSlot: 0,
    wrongs: 0,
    flawless: true,
    hintTier: 0,
    hintText: "",
  };
}

const HINT_COST = 15;

function describeSlot(entry, slotOrder) {
  const index = entry.s[slotOrder];
  if (index === 0) return `stands at the very start, before ${entry.w[1]}`;
  if (index === entry.w.length - 1) return `stands at the very end, after ${entry.w[index - 1]}`;
  return `stands between ${entry.w[index - 1]} and ${entry.w[index + 1]}`;
}

// Hints teach instead of telling: first where the silent letter hides,
// then a narrower tray of tiles. Each tier costs points and the flawless
// bonus, never a quill.
export function useHint(state) {
  if (state.phase !== "playing") return { type: "ignored" };
  const current = state.current;
  if ((current.hintTier || 0) >= 2) return { type: "ignored" };
  current.hintTier = (current.hintTier || 0) + 1;
  current.flawless = false;
  state.score = Math.max(0, state.score - HINT_COST);
  if (current.hintTier === 1) {
    current.hintText = `Society hint: the next silent letter ${describeSlot(current.entry, current.nextSlot)}.`;
  } else {
    const remaining = current.entry.s.slice(current.nextSlot).map((i) => current.entry.w[i]);
    let decoysKept = 0;
    for (const tile of current.tiles) {
      if (tile.used || tile.wrong) continue;
      if (remaining.includes(tile.letter)) continue;
      if (decoysKept < 1) {
        decoysKept += 1;
        continue;
      }
      tile.dimmed = true;
    }
    current.hintText = "Society hint: the tray narrows to the letters still in play.";
  }
  return { type: "hint", tier: current.hintTier };
}

export function createEvening(eveningIndex) {
  const queue = drawWords(eveningIndex);
  return {
    eveningIndex,
    evening: EVENINGS[eveningIndex],
    queue,
    wordIndex: 0,
    score: 0,
    streak: 0,
    bestStreak: 0,
    quills: STARTING_QUILLS,
    results: [],
    current: freshCurrent(queue[0]),
    phase: "playing",
    lastOutcome: null,
  };
}

export function expectedLetter(state) {
  const { entry, nextSlot } = state.current;
  return entry.w[entry.s[nextSlot]];
}

// What the next correct stamp will earn: the streak grows first, so the
// HUD can promise the exact points before the player commits.
export function nextStampPoints(state) {
  return STAMP_POINTS + Math.min(state.streak, 10) * 10;
}

export function guessTile(state, tile, secondsLeft) {
  if (state.phase !== "playing" || tile.used) return { type: "ignored" };
  const current = state.current;
  if (tile.letter === expectedLetter(state)) {
    tile.used = true;
    current.nextSlot += 1;
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const stampPoints = STAMP_POINTS + Math.min(state.streak - 1, 10) * 10;
    state.score += stampPoints;
    if (current.nextSlot >= current.entry.s.length) {
      return finishWord(state, true, secondsLeft, stampPoints);
    }
    return { type: "stamp", points: stampPoints };
  }
  tile.wrong = true;
  current.wrongs += 1;
  current.flawless = false;
  state.streak = 0;
  if (current.wrongs >= 3) {
    return finishWord(state, false, secondsLeft, 0);
  }
  return { type: "wrong", dockSeconds: WRONG_DOCK_SECONDS };
}

export function expireWord(state) {
  if (state.phase !== "playing") return { type: "ignored" };
  state.current.flawless = false;
  return finishWord(state, false, 0, 0);
}

function finishWord(state, mastered, secondsLeft, stampPoints) {
  const current = state.current;
  let bonus = 0;
  if (mastered) {
    bonus = Math.round(secondsLeft) * TIME_BONUS_PER_SECOND;
    if (current.flawless) bonus += FLAWLESS_BONUS;
    state.score += bonus;
  } else {
    state.quills -= 1;
    state.streak = 0;
  }
  state.results.push({ entry: current.entry, mastered, flawless: current.flawless && mastered });
  state.phase = "reveal";
  state.lastOutcome = { mastered, bonus, stampPoints };
  return { type: mastered ? "word-done" : "word-lost", bonus };
}

export function advance(state) {
  state.wordIndex += 1;
  if (state.quills <= 0 || state.wordIndex >= state.queue.length) {
    state.phase = "done";
    return state;
  }
  state.current = freshCurrent(state.queue[state.wordIndex]);
  state.phase = "playing";
  state.lastOutcome = null;
  return state;
}

export function eveningSummary(state) {
  const mastered = state.results.filter((r) => r.mastered).length;
  const flawless = state.results.filter((r) => r.flawless).length;
  const completed = state.quills > 0 && state.results.length >= state.queue.length;
  // Per-family tally: how each silent family fared tonight, in the order
  // the families first appeared.
  const byFamily = [];
  for (const result of state.results) {
    let row = byFamily.find((f) => f.cat === result.entry.cat);
    if (!row) {
      row = { cat: result.entry.cat, mastered: 0, total: 0 };
      byFamily.push(row);
    }
    row.total += 1;
    if (result.mastered) row.mastered += 1;
  }
  return {
    mastered,
    flawless,
    total: state.queue.length,
    completed,
    rank: completed ? state.evening.rank : null,
    byFamily,
  };
}
