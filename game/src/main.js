// HUSH! boot and wiring: screens, the countdown, tile and key input,
// and the walk from Evening One to the Grand Mute.

import { createEvening, guessTile, expireWord, advance, useHint } from "./round.js";
import { createCountdown } from "./timer.js";
import { attachKeyboard } from "./input.js";
import { playStamp, playWrong, playWordDone, playWordLost, toggleMute } from "./audio.js";
import { showScreen, renderHud, renderTimer, renderWord, renderTiles, renderReveal, renderEnd } from "./render.js";
import { WORD_BANK, EVENINGS } from "./words.js";
import { buildTiles } from "./tiles.js";

let state = null;
let countdown = null;

function fitStage() {
  const scale = Math.min(window.innerWidth / 1280, window.innerHeight / 480);
  document.getElementById("stage").style.transform =
    `translate(-50%, -50%) scale(${scale})`;
}

function renderAll() {
  renderHud(state);
  renderWord(state);
  renderTiles(state, onTile);
  renderReveal(state);
}

function startCountdown() {
  if (countdown) countdown.stop();
  countdown = createCountdown(
    state.evening.seconds,
    (fraction) => renderTimer(fraction),
    () => {
      const outcome = expireWord(state);
      if (outcome.type === "word-lost") {
        playWordLost();
        renderAll();
      }
    },
  );
  renderTimer(1);
  countdown.start();
}

function startEvening(eveningIndex) {
  state = createEvening(eveningIndex);
  showScreen("play");
  renderAll();
  startCountdown();
}

function onTile(tile) {
  if (!state || state.phase !== "playing") return;
  const outcome = guessTile(state, tile, countdown ? countdown.secondsLeft() : 0);
  if (outcome.type === "stamp") {
    playStamp();
  } else if (outcome.type === "wrong") {
    playWrong();
    if (countdown) countdown.dock(outcome.dockSeconds);
  } else if (outcome.type === "word-done") {
    playWordDone();
    if (countdown) countdown.stop();
  } else if (outcome.type === "word-lost") {
    playWordLost();
    if (countdown) countdown.stop();
  }
  renderAll();
}

function onLetterKey(letter) {
  if (!state || state.phase !== "playing") return;
  const tile = state.current.tiles.find((t) => !t.used && !t.wrong && !t.dimmed && t.letter === letter);
  if (tile) onTile(tile);
}

function onHint() {
  if (!state || state.phase !== "playing") return;
  if (useHint(state).type === "hint") renderAll();
}

function onContinue() {
  if (!state) return;
  if (state.phase !== "reveal") return;
  advance(state);
  if (state.phase === "done") {
    if (countdown) countdown.stop();
    showScreen("end");
    renderHud(state);
    renderEnd(state);
    return;
  }
  renderAll();
  startCountdown();
}

function stageKnighthood() {
  const knighthood = WORD_BANK.find((entry) => entry.w === "KNIGHTHOOD");
  state = createEvening(5);
  state.queue = [knighthood, ...state.queue.filter((e) => e.w !== "KNIGHTHOOD")].slice(0, 8);
  state.wordIndex = 2;
  state.score = 1450;
  state.streak = 5;
  state.bestStreak = 7;
  state.quills = 3;
  state.current = { entry: knighthood, tiles: buildTiles(knighthood), nextSlot: 0, wrongs: 0, flawless: true, hintTier: 0, hintText: "" };
  showScreen("play");
}

function stageForScreenshot(name) {
  if (name === "play") {
    stageKnighthood();
    const wrongTile = state.current.tiles.find((t) => !["K", "G", "H"].includes(t.letter));
    guessTile(state, wrongTile, 8);
    const kTile = state.current.tiles.find((t) => t.letter === "K");
    guessTile(state, kTile, 7);
    useHint(state);
    state.streak = 5;
    state.score = 1590;
    renderAll();
    renderTimer(0.62);
  } else if (name === "reveal") {
    stageKnighthood();
    for (const letter of ["K", "G", "H"]) {
      const tile = state.current.tiles.find((t) => !t.used && t.letter === letter);
      guessTile(state, tile, 6);
    }
    renderAll();
    renderTimer(0.45);
  } else if (name === "end") {
    state = createEvening(5);
    state.score = 3125;
    state.bestStreak = 9;
    state.quills = 2;
    const showcase = ["THOUGHT", "BOUGHT", "CAUGHT", "FLIGHT", "MIDNIGHT", "TWILIGHT", "PSALMIST", "KNIGHTHOOD"];
    state.results = showcase.map((word, i) => ({
      entry: WORD_BANK.find((entry) => entry.w === word),
      mastered: word !== "PSALMIST",
      flawless: word !== "PSALMIST" && i % 3 === 0,
    }));
    state.phase = "done";
    showScreen("end");
    renderHud(state);
    renderEnd(state);
  } else {
    showScreen("title");
  }
}

function boot() {
  fitStage();
  window.addEventListener("resize", fitStage);
  document.getElementById("start-button").addEventListener("click", () => startEvening(0));
  document.getElementById("hint-button").addEventListener("click", onHint);
  document.getElementById("next-button").addEventListener("click", onContinue);
  document.getElementById("next-evening-button").addEventListener("click", () => {
    startEvening(state.eveningIndex >= EVENINGS.length - 1 ? 0 : state.eveningIndex + 1);
  });
  document.getElementById("replay-button").addEventListener("click", () => {
    startEvening(state.eveningIndex);
  });
  document.getElementById("mute-button").addEventListener("click", (event) => {
    event.target.textContent = toggleMute() ? "Sound: off" : "Sound: on";
  });
  attachKeyboard(onLetterKey, onContinue);
  const stage = new URLSearchParams(window.location.search).get("stage");
  if (stage) {
    stageForScreenshot(stage);
  } else {
    showScreen("title");
  }
}

boot();
