// Rendering: every visible change the game makes goes through here.
// The renderer reads plain state objects and writes DOM; it owns no
// rules. Silent letters in the tray are painted gold the moment a
// word earns the triple, so the twist is visible before the cast.

import { LETTER_VALUES, previewText } from "./scoring.js";
import { FAMILIES, silenceOf } from "./silent.js";

const $ = (id) => document.getElementById(id);

export function showScreen(name) {
  for (const s of ["title", "game", "result", "end"]) {
    $(`screen-${s}`).classList.toggle("hidden", s !== name);
  }
}

export function renderAtlas() {
  $("atlas").innerHTML = FAMILIES.map((f) => {
    const [letter] = f.cat.replace("Silent ", "");
    return `<div><b>${letter}</b> ${f.ex}</div>`;
  }).join("");
}

function tileHtml(letter, extraClass = "") {
  return `<span class="tile ${extraClass}">${letter}<small>${LETTER_VALUES[letter]}</small></span>`;
}

export function renderTray(state) {
  const word = state.tray.map((t) => t.letter).join("");
  const silence = word.length >= 3 ? silenceOf(word) : null;
  const silentSet = new Set(silence ? silence.positions : []);
  $("tray").innerHTML = state.tray.length
    ? state.tray.map((t, i) => tileHtml(t.letter, `clickable${silentSet.has(i) ? " silent" : ""}`)).join("")
    : `<span style="color:#5a6a96;font-size:14px">click rack tiles or type letters</span>`;
  [...$("tray").children].forEach((el, i) => {
    el.addEventListener("click", () => state.onTrayClick(i));
  });
}

export function renderRack(state) {
  $("rack").innerHTML = state.rack.map((letter, i) => {
    const echo = state.echo && letter === state.echo && !state.used.has(i) ? " echo" : "";
    return tileHtml(letter, `${state.used.has(i) ? "used" : "clickable"}${echo}`);
  }).join("");
  [...$("rack").children].forEach((el, i) => {
    el.addEventListener("click", () => state.onRackClick(i));
  });
}

export function renderEcho(state) {
  const el = $("echo-banner");
  if (!state.echo) {
    el.classList.add("hidden");
    return;
  }
  el.textContent = `ECHO ${state.echo}: your next word containing ${state.echo} scores ×2`;
  el.classList.remove("hidden");
}

export function renderPreview(state, scored, valid) {
  const el = $("preview");
  if (!scored) {
    el.textContent = "Build a word from the rack. Silent letters score ×3 and mute the rival.";
    return;
  }
  if (!valid) {
    el.innerHTML = `${scored.word} is not in the Society lexicon.`;
    return;
  }
  const sil = scored.silence
    ? ` <span class="silent-tag">SILENT ${scored.silence.cat.replace("Silent ", "")} — rival muted 4s</span>`
    : "";
  const echo = scored.echoMultiplier > 1
    ? ` <span class="silent-tag">ECHO CAUGHT</span>`
    : "";
  const breakdown = previewText(scored).replace(` = ${scored.total}`, "");
  el.innerHTML = `<span class="preview-total">${scored.word} = ${scored.total}</span> <span class="preview-breakdown">${breakdown}</span>${sil}${echo}`;
}

export function renderFeedback(text, good = false) {
  const el = $("feedback");
  el.textContent = text;
  el.className = `feedback${good ? " good" : ""}`;
}

export function shakeTray() {
  const tray = $("tray");
  tray.classList.remove("shake");
  void tray.offsetWidth;
  tray.classList.add("shake");
}

export function renderRace(state) {
  const target = state.evening.target;
  $("you-bar").style.width = `${Math.min(100, (state.score / target) * 100)}%`;
  $("rival-bar").style.width = `${Math.min(100, (state.rival.score / target) * 100)}%`;
  $("you-score").textContent = state.score;
  $("rival-score").textContent = state.rival.score;
  $("target-label").textContent = target;
  $("evening-name").textContent = state.evening.name;
}

export function renderTimer(secondsLeft) {
  const m = Math.floor(secondsLeft / 60);
  const s = Math.floor(secondsLeft % 60);
  const el = $("timer");
  el.textContent = `${m}:${String(s).padStart(2, "0")}`;
  el.classList.toggle("low", secondsLeft <= 15);
}

export function renderRival(state, nowMs) {
  const muted = nowMs < state.rival.mutedUntil;
  $("muted-stamp").classList.toggle("hidden", !muted);
  if (muted) {
    const left = Math.ceil((state.rival.mutedUntil - nowMs) / 1000);
    $("rival-last").textContent = `muted — ${left}s left`;
  } else if (state.rival.lastWord) {
    $("rival-last").textContent = `cast ${state.rival.lastWord} for +${state.rival.lastGain}`;
  }
}

export function renderContracts(contracts) {
  $("contracts").innerHTML = contracts.map((c) => `
    <li class="${c.done ? "done" : ""}">
      <span>${c.done ? "✓" : "○"} ${c.label}</span>
      <span class="tick">${c.done ? "done" : `${c.progress ?? 0}/${c.goal}`}</span>
    </li>`).join("");
}

export function renderStreak(streak) {
  $("streak-fill").style.width = `${Math.min(100, streak * 20)}%`;
  const mult = streak >= 5 ? "×3" : streak >= 3 ? "×2" : streak >= 2 ? "×1.5" : "×1";
  $("streak-label").textContent = streak > 0
    ? `Streak ${streak} — next clean cast scores ${mult}. A rejected word breaks it.`
    : "Clean casts build your multiplier: 2 → ×1.5 · 3 → ×2 · 5 → ×3";
}

export function renderHistory(history) {
  $("history").innerHTML = history.slice(-8).reverse().map((h) => `
    <li><span>${h.word}${h.silent ? ` <span class="sil">silent ${h.silent}</span>` : ""}</span><span class="pts">+${h.points}</span></li>`).join("")
    || `<li style="color:#9fb0d8">No casts yet tonight.</li>`;
}

export function renderWhy(word, silence) {
  if (!silence) return;
  const letters = silence.positions.map((i) => word[i]).join(" and ");
  $("why-card").innerHTML = `<b>${letters} is silent in ${word}.</b> ${silence.why}`;
}

export function renderPopup(text) {
  const el = $("score-popup");
  el.textContent = text;
  el.classList.remove("hidden");
}

export function hidePopup() {
  $("score-popup").classList.add("hidden");
}

export function renderStats(elId, stats) {
  $(elId).innerHTML = stats.map(([value, label]) =>
    `<div class="stat"><b>${value}</b><span>${label}</span></div>`).join("");
}
