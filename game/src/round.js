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

function drawWords(eveningIndex) {
  const evening = EVENINGS[eveningIndex];
  const pool = shuffled(poolForEvening(eveningIndex));
  const drawn = pool.slice(0, evening.words);
  if (eveningIndex === EVENINGS.length - 1) {
    const finale = pool.find((entry) => entry.w === "KNIGHT");
    const withoutFinale = drawn.filter((entry) => entry.w !== "KNIGHT");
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
  };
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
  return {
    mastered,
    flawless,
    total: state.queue.length,
    completed,
    rank: completed ? state.evening.rank : null,
  };
}
