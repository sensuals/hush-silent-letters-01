// HUSH! v3 — silent letters are weapons.
//
// Boot, screen flow, and the evening state machine. The player builds
// words from a nine-tile rack; a word hiding a silent letter scores
// triple and mutes the rival scribe who is racing them to the
// evening target. Rules live in scoring.js, rack.js, contracts.js
// and rival.js; this file wires them to input and the clock.

import { dealRack, refillRack, isWord, playableWords, mulberry32 } from "./rack.js";
import { scoreWord } from "./scoring.js";
import { contractsForEvening, refreshContracts, allDone } from "./contracts.js";
import { EVENINGS, createRival, tickRival, muteRival } from "./rival.js";
import { silenceOf } from "./silent.js";
import * as R from "./render.js";
import * as A from "./audio.js";

const stage = new URLSearchParams(location.search).get("stage");
const rand = mulberry32(stage ? 20261205 : (Date.now() % 2147483647));

const campaign = { totalScore: 0, families: new Set(), casts: 0, bestWord: 0, bestWordText: "" };

let state = null;
let timerId = null;

function newEvening(index) {
  const evening = EVENINGS[index];
  state = {
    eveningIndex: index,
    evening,
    score: 0,
    rack: dealRack(rand),
    tray: [],
    used: new Set(),
    streak: 0,
    echo: null,
    history: [],
    castWords: new Set(),
    contracts: contractsForEvening(index),
    sealAwarded: false,
    hintsLeft: 3,
    refillCount: 0,
    startAt: performance.now(),
    endsAt: performance.now() + evening.seconds * 1000,
    rival: createRival(index, rand),
    stats: { silentCasts: 0, bestWord: 0, bestStreak: 0, longest: 0, mutes: 0, casts: 0, echoCatches: 0, families: new Set() },
    over: false,
    onRackClick: rackClick,
    onTrayClick: trayClick,
  };
  refreshContracts(state.contracts, state.stats);
  R.showScreen("game");
  renderAll();
  R.renderFeedback("");
  document.getElementById("hint-line").textContent = "";
  document.getElementById("why-card").textContent =
    "Cast a word with a silent letter and the Society will explain the silence here.";
  R.hidePopup();
  startClock();
}

function startClock() {
  stopClock();
  timerId = setInterval(tick, 120);
}

function stopClock() {
  if (timerId) clearInterval(timerId);
  timerId = null;
}

function tick() {
  if (!state || state.over) return;
  const now = performance.now();
  const left = Math.max(0, (state.endsAt - now) / 1000);
  R.renderTimer(left);
  const cast = tickRival(state.rival, now - state.startAt);
  if (cast) {
    R.renderRace(state);
    if (state.rival.score >= state.evening.target) return endEvening(false, "The rival reached the target first.");
  }
  R.renderRival(state, now - state.startAt);
  if (left <= 0) {
    const won = state.score >= state.rival.score;
    endEvening(won, won ? "Time: your score stands higher." : "Time: the rival's score stands higher.");
  }
}

function renderAll() {
  R.renderTray(state);
  R.renderRack(state);
  R.renderEcho(state);
  R.renderRace(state);
  R.renderContracts(state.contracts);
  R.renderStreak(state.streak);
  R.renderHistory(state.history);
  updatePreview();
}

function currentWord() {
  return state.tray.map((t) => t.letter).join("");
}

function updatePreview() {
  const word = currentWord();
  if (word.length < 3) {
    R.renderPreview(state, null, false);
    return;
  }
  const scored = scoreWord(word, state.streak, state.echo);
  R.renderPreview(state, scored, isWord(word) && !state.castWords.has(word));
}

function rackClick(i) {
  if (!state || state.over || state.used.has(i)) return;
  state.used.add(i);
  state.tray.push({ letter: state.rack[i], rackIndex: i });
  A.playTile();
  R.renderTray(state);
  R.renderRack(state);
  updatePreview();
}

function trayClick(i) {
  if (!state || state.over) return;
  const [removed] = state.tray.splice(i, 1);
  state.used.delete(removed.rackIndex);
  R.renderTray(state);
  R.renderRack(state);
  updatePreview();
}

function clearTray() {
  state.tray = [];
  state.used.clear();
  R.renderTray(state);
  R.renderRack(state);
  updatePreview();
}

function rejectWord(message) {
  state.streak = 0;
  state.endsAt -= 3000;
  R.shakeTray();
  R.renderFeedback(`${message} −3 seconds, streak broken.`);
  R.renderStreak(0);
  A.playReject();
}

function castWord() {
  if (!state || state.over) return;
  const word = currentWord();
  if (word.length < 3) return rejectWord("Words need at least three letters.");
  if (state.castWords.has(word)) return rejectWord(`${word} was already cast tonight.`);
  if (!isWord(word)) return rejectWord(`${word} is not in the Society lexicon.`);

  const scored = scoreWord(word, state.streak, state.echo);
  state.score += scored.total;
  state.streak += 1;
  state.castWords.add(word);
  const now = performance.now() - state.startAt;

  const st = state.stats;
  st.casts += 1;
  st.bestWord = Math.max(st.bestWord, scored.total);
  st.bestStreak = Math.max(st.bestStreak, state.streak);
  st.longest = Math.max(st.longest, word.length);
  if (scored.echoMultiplier > 1) st.echoCatches += 1;

  // The echo lasts exactly one cast: catch it and it doubles this
  // word; miss it and it fades. A silent cast leaves a fresh echo
  // of its first silent letter for the cast that follows.
  const missedEcho = state.echo && scored.echoMultiplier === 1 ? state.echo : null;
  let silentTag = "";
  if (scored.silence) {
    st.silentCasts += 1;
    st.mutes += 1;
    st.families.add(scored.silence.cat);
    campaign.families.add(scored.silence.cat);
    muteRival(state.rival, now, 4);
    R.renderWhy(word, scored.silence);
    silentTag = scored.silence.cat.replace("Silent ", "");
    state.echo = word[scored.silence.positions[0]];
    A.playSilentStamp();
  } else {
    state.echo = null;
    A.playCast();
  }

  campaign.totalScore += scored.total;
  campaign.casts += 1;
  if (scored.total > campaign.bestWord) {
    campaign.bestWord = scored.total;
    campaign.bestWordText = word;
  }

  state.history.push({ word, points: scored.total, silent: silentTag });
  R.renderPopup(scored.silence ? `${word} +${scored.total} — SILENT ×3, RIVAL MUTED` : `${word} +${scored.total}`);
  if (scored.echoMultiplier > 1) {
    R.renderFeedback(`Echo caught: ${scored.echoLetter} doubled this cast.${state.echo ? ` Now ${state.echo} echoes.` : ""}`, true);
  } else if (missedEcho) {
    R.renderFeedback(`The ${missedEcho} echo faded uncaught.${state.echo ? ` ${state.echo} echoes now.` : ""}`, true);
  } else {
    R.renderFeedback(scored.silence ? `A silence lands. The rival scribe falls quiet, and ${state.echo} echoes.` : "Clean cast.", true);
  }

  const newly = refreshContracts(state.contracts, st);
  for (const c of newly) R.renderFeedback(`Contract complete: ${c.label}.`, true);
  if (!state.sealAwarded && allDone(state.contracts)) {
    state.sealAwarded = true;
    state.score += 50;
    campaign.totalScore += 50;
    R.renderPopup("SOCIETY SEAL +50 — all contracts complete");
    A.playSeal();
  }

  const spent = state.tray.map((t) => t.rackIndex);
  state.rack = refillRack(state.rack, spent, rand, state.refillCount++);
  clearTray();
  renderAll();
  R.renderRival(state, now);

  if (state.score >= state.evening.target) {
    endEvening(true, "You reached the target with the rival still writing.");
  }
}

function shuffleRack() {
  if (!state || state.over) return;
  const free = state.rack.map((letter, i) => ({ letter, i })).filter(({ i }) => !state.used.has(i));
  const letters = free.map((f) => f.letter);
  for (let i = letters.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [letters[i], letters[j]] = [letters[j], letters[i]];
  }
  free.forEach((f, k) => { state.rack[f.i] = letters[k]; });
  R.renderRack(state);
}

function useHint() {
  if (!state || state.over) return;
  const line = document.getElementById("hint-line");
  if (state.hintsLeft <= 0) {
    line.textContent = "No hints left tonight. The rack always holds a silence — look for KN, GH, WR, MB.";
    return;
  }
  state.hintsLeft -= 1;
  state.score = Math.max(0, state.score - 15);
  const freeLetters = state.rack.filter((_, i) => !state.used.has(i));
  const options = playableWords(freeLetters).filter((w) => !state.castWords.has(w));
  const silentOptions = options.filter((w) => silenceOf(w));
  const best = (silentOptions.length ? silentOptions : options)
    .sort((a, b) => scoreWord(b, state.streak, state.echo).total - scoreWord(a, state.streak, state.echo).total)[0];
  if (best) {
    const sil = silenceOf(best);
    line.textContent = sil
      ? `Hint: a ${sil.cat.toLowerCase()} word hides here — it starts ${best.slice(0, 2)}… and runs ${best.length} letters.`
      : `Hint: try a ${best.length}-letter word starting ${best.slice(0, 2)}…`;
  } else {
    line.textContent = "Hint: shuffle — this rack is thin.";
  }
  R.renderRace(state);
}

function endEvening(won, line) {
  state.over = true;
  stopClock();
  if (won) A.playWin(); else A.playLose();
  const isFinal = state.eveningIndex === EVENINGS.length - 1;
  if (won && isFinal) {
    R.renderStats("end-stats", [
      [campaign.totalScore, "total score"],
      [`${campaign.families.size}/15`, "silent families found"],
      [campaign.bestWordText || "—", `best word (+${campaign.bestWord})`],
      [campaign.casts, "words cast"],
    ]);
    R.showScreen("end");
    return;
  }
  document.getElementById("result-kicker").textContent = state.evening.name;
  document.getElementById("result-title").textContent = won
    ? `The evening is yours, ${state.evening.rank}.`
    : "The rival keeps the evening.";
  document.getElementById("result-line").textContent =
    `${line} Final score — you ${state.score}, rival ${state.rival.score}.`;
  R.renderStats("result-stats", [
    [state.score, "your score"],
    [state.rival.score, "rival score"],
    [state.stats.silentCasts, "silent casts"],
    [state.sealAwarded ? "Seal +50" : `${state.contracts.filter((c) => c.done).length}/3`, "contracts"],
  ]);
  const btn = document.getElementById("result-btn");
  btn.textContent = won ? "Next evening" : "Retry this evening";
  btn.onclick = () => newEvening(won ? state.eveningIndex + 1 : state.eveningIndex);
  R.showScreen("result");
}

// Screenshot stages: deterministic mid-game states for the dossier.
function stageHero() {
  newEvening(2);
  stopClock();
  state.rack = ["K", "N", "I", "G", "H", "T", "S", "A", "E"];
  state.score = 148;
  state.rival.score = 121;
  state.rival.lastWord = "CIPHER";
  state.rival.lastGain = 12;
  state.rival.mutedUntil = 4000;
  state.streak = 3;
  state.history = [
    { word: "WRITE", points: 42, silent: "W" },
    { word: "LAMB", points: 30, silent: "B" },
    { word: "CASTLE", points: 60, silent: "T" },
  ];
  state.echo = "T";
  state.stats = { silentCasts: 3, bestWord: 60, bestStreak: 3, longest: 6, mutes: 3, casts: 6, echoCatches: 1, families: new Set(["Silent W", "Silent B", "Silent T"]) };
  refreshContracts(state.contracts, state.stats);
  for (let i = 0; i < 7; i++) rackClick(i);
  R.renderTimer(47);
  R.renderRival(state, 0);
  R.renderPopup("CASTLE +60 — SILENT ×3, RIVAL MUTED");
  renderAll();
  R.renderWhy("CASTLE", silenceOf("CASTLE"));
  R.renderRival(state, 0);
  R.renderTimer(47);
}

function stageWhy() {
  newEvening(1);
  stopClock();
  state.rack = ["W", "R", "I", "S", "T", "H", "A", "N", "D"];
  state.echo = "H";
  state.score = 96;
  state.rival.score = 88;
  state.streak = 2;
  state.history = [
    { word: "KNEE", points: 30, silent: "K" },
    { word: "GHOST", points: 45, silent: "H" },
  ];
  state.stats = { silentCasts: 2, bestWord: 45, bestStreak: 2, longest: 5, mutes: 2, casts: 4, echoCatches: 0, families: new Set(["Silent K", "Silent H"]) };
  refreshContracts(state.contracts, state.stats);
  R.renderWhy("GHOST", silenceOf("GHOST"));
  R.renderPopup("GHOST +45 — SILENT ×3, RIVAL MUTED");
  state.rival.mutedUntil = 4000;
  renderAll();
  R.renderRival(state, 0);
  R.renderTimer(63);
}

function stageEnd() {
  campaign.totalScore = 2146;
  campaign.families = new Set(["Silent K", "Silent W", "Silent GH", "Silent P", "Silent G", "Silent B", "Silent T", "Silent L", "Silent H", "Silent N", "Silent S", "Silent C", "Silent U"]);
  campaign.bestWord = 156;
  campaign.bestWordText = "KNIGHT";
  campaign.casts = 57;
  R.renderStats("end-stats", [
    [campaign.totalScore, "total score"],
    [`${campaign.families.size}/15`, "silent families found"],
    [campaign.bestWordText, `best word (+${campaign.bestWord})`],
    [campaign.casts, "words cast"],
  ]);
  R.showScreen("end");
}

function wire() {
  R.renderAtlas();
  document.getElementById("begin-btn").addEventListener("click", () => newEvening(0));
  document.getElementById("again-btn").addEventListener("click", () => {
    campaign.totalScore = 0; campaign.families = new Set(); campaign.casts = 0;
    campaign.bestWord = 0; campaign.bestWordText = "";
    newEvening(0);
  });
  document.getElementById("cast-btn").addEventListener("click", castWord);
  document.getElementById("clear-btn").addEventListener("click", clearTray);
  document.getElementById("shuffle-btn").addEventListener("click", shuffleRack);
  document.getElementById("hint-btn").addEventListener("click", useHint);
  let soundOn = true;
  for (const id of ["sound-toggle", "sound-toggle-title"]) {
    document.getElementById(id).addEventListener("click", (e) => {
      soundOn = !soundOn;
      A.setSound(soundOn);
      e.target.textContent = soundOn ? "Sound: on" : "Sound: off";
    });
  }
  document.addEventListener("keydown", (e) => {
    if (!state || state.over) return;
    if (e.key === "Enter") return castWord();
    if (e.key === "Backspace") {
      e.preventDefault();
      if (state.tray.length) trayClick(state.tray.length - 1);
      return;
    }
    if (e.key === "Escape") return clearTray();
    if (/^[a-zA-Z]$/.test(e.key)) {
      const letter = e.key.toUpperCase();
      const i = state.rack.findIndex((l, idx) => l === letter && !state.used.has(idx));
      if (i >= 0) rackClick(i);
    }
  });
}

wire();
if (stage === "hero") stageHero();
else if (stage === "why") stageWhy();
else if (stage === "end") stageEnd();
else R.showScreen("title");
