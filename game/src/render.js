// Everything the player sees: HUD, the word and its slots, the tiles,
// the reveal card, and the evening's end screen. Pure drawing from state.

import { eveningSummary, nextStampPoints } from "./round.js";
import { EVENINGS } from "./words.js";

const el = (id) => document.getElementById(id);

export function showScreen(name) {
  for (const screen of ["title", "play", "end"]) {
    el(`screen-${screen}`).hidden = screen !== name;
  }
  el("hud").hidden = name === "title";
}

export function renderHud(state) {
  el("hud-evening").innerHTML = `Evening <b>${state.eveningIndex + 1} of ${EVENINGS.length}</b>`;
  el("hud-score").innerHTML = `Score <b>${state.score}</b>`;
  el("hud-streak").innerHTML = `Streak <b>&times;${state.streak}</b>`;
  el("hud-next").innerHTML = `Next stamp <b>+${nextStampPoints(state)}</b>`;
  const quills = "●".repeat(state.quills) + "○".repeat(Math.max(0, 3 - state.quills));
  el("hud-quills").innerHTML = `Quills <b>${quills}</b>`;
}

export function renderTimer(fraction) {
  const fill = el("timer-fill");
  fill.style.width = `${Math.round(fraction * 100)}%`;
  fill.classList.toggle("low", fraction < 0.3);
}

function slotClass(state, letterIndex) {
  const { entry, nextSlot } = state.current;
  const slotOrder = entry.s.indexOf(letterIndex);
  if (slotOrder === -1) return "slot";
  if (state.phase === "reveal") {
    return state.lastOutcome.mastered ? "slot silent-filled" : "slot silent-revealed";
  }
  if (slotOrder < nextSlot) return "slot silent-filled";
  if (slotOrder === nextSlot) return "slot silent-next";
  return "slot silent-open";
}

function slotText(state, letterIndex) {
  const { entry, nextSlot } = state.current;
  const slotOrder = entry.s.indexOf(letterIndex);
  if (slotOrder === -1) return entry.w[letterIndex];
  if (state.phase === "reveal" || slotOrder < nextSlot) return entry.w[letterIndex];
  return "?";
}

export function renderWord(state) {
  const { entry } = state.current;
  el("word-progress").textContent = `Word ${state.wordIndex + 1} of ${state.queue.length}`;
  const silences = entry.s.length >= 3 ? " · three silences" : entry.s.length === 2 ? " · two silences" : "";
  el("word-category").textContent = `${entry.cat} — letters that make no sound${silences}`;
  el("word-clue").textContent = `“${entry.clue}”`;
  el("word-say").innerHTML = `Spoken aloud: <b>${entry.say}</b>`;
  const slots = el("word-slots");
  slots.innerHTML = "";
  [...entry.w].forEach((letter, index) => {
    const span = document.createElement("span");
    span.className = slotClass(state, index);
    span.textContent = slotText(state, index);
    slots.appendChild(span);
  });
}

export function renderTiles(state, onTile) {
  const tray = el("tiles");
  tray.innerHTML = "";
  for (const tile of state.current.tiles) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = tile.wrong ? "tile wrong" : tile.dimmed ? "tile dimmed" : "tile";
    button.textContent = tile.letter;
    button.disabled = tile.used || tile.wrong || tile.dimmed || state.phase !== "playing";
    button.addEventListener("click", () => onTile(tile));
    tray.appendChild(button);
  }
  el("hint-text").textContent = state.current.hintText || "";
  const hintButton = el("hint-button");
  hintButton.disabled = state.phase !== "playing" || state.current.hintTier >= 2;
  hintButton.textContent = state.current.hintTier >= 2 ? "No hints left" : "Society hint (-15)";
}

function silentLettersText(entry) {
  return entry.s.map((index) => entry.w[index]).join(", ");
}

export function renderReveal(state) {
  const panel = el("feedback");
  el("hint-row").style.display = state.phase === "reveal" ? "none" : "flex";
  el("play-hint").style.display = state.phase === "reveal" ? "none" : "";
  if (state.phase !== "reveal") {
    panel.hidden = true;
    return;
  }
  const { entry } = state.current;
  const outcome = state.lastOutcome;
  panel.hidden = false;
  if (outcome.mastered && state.current.flawless) {
    el("feedback-verdict").textContent = `Flawless hush! +${outcome.bonus} bonus`;
  } else if (outcome.mastered) {
    el("feedback-verdict").textContent = `Hushed! +${outcome.bonus} bonus`;
  } else {
    el("feedback-verdict").textContent = `The ink faded — the silent letters were ${silentLettersText(entry)}`;
  }
  el("feedback-why").textContent = `Why so quiet? ${entry.why}`;
  const family = state.results.filter((r) => r.entry.cat === entry.cat);
  const familyMastered = family.filter((r) => r.mastered).length;
  el("feedback-tally").textContent = `${entry.cat} tonight: ${familyMastered} of ${family.length} hushed`;
  el("next-button").textContent = state.quills <= 0 || state.wordIndex + 1 >= state.queue.length
    ? "See the evening's end"
    : "Next word";
}

export function renderEnd(state) {
  const summary = eveningSummary(state);
  el("end-title").textContent = summary.completed ? "Evening complete" : "The ink ran dry";
  el("end-rank").textContent = summary.completed
    ? `The Society names you: ${summary.rank}`
    : "The Society keeps your seat warm — try the evening again.";
  el("end-summary").textContent =
    `Score ${state.score}. You hushed ${summary.mastered} of ${summary.total} words` +
    (summary.flawless ? `, ${summary.flawless} of them flawlessly` : "") +
    `. Best streak ${state.bestStreak}.`;
  const families = el("end-families");
  families.innerHTML = "";
  for (const row of summary.byFamily) {
    const line = document.createElement("p");
    line.className = "family-row";
    line.innerHTML = `<b>${row.cat}</b>: ${row.mastered} of ${row.total} hushed`;
    families.appendChild(line);
  }
  const list = el("mastered-list");
  list.innerHTML = "";
  for (const result of state.results) {
    const item = document.createElement("li");
    if (!result.mastered) item.className = "missed";
    item.innerHTML = `<b>${result.entry.w}</b> — silent ${silentLettersText(result.entry)}` +
      (result.mastered ? (result.flawless ? " · flawless" : " · hushed") : " · missed");
    list.appendChild(item);
  }
  const isLast = state.eveningIndex >= EVENINGS.length - 1;
  el("next-evening-button").textContent = isLast
    ? "Begin again at Evening One"
    : `Begin Evening ${["One", "Two", "Three", "Four", "Five", "Six"][state.eveningIndex + 1]}`;
}
