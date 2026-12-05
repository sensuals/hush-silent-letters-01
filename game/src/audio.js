// Synthesized sounds: a stamp thud for silent casts, a bright chime
// for clean words, a low buzz for rejected ones. No audio files, no
// network: everything is WebAudio oscillators and noise.

let ctx = null;
let enabled = true;

function ensureCtx() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === "suspended") ctx.resume();
  return ctx;
}

export function setSound(on) {
  enabled = on;
}

function tone(freq, dur, type = "sine", gainPeak = 0.16, when = 0) {
  if (!enabled || !ensureCtx()) return;
  const t0 = ctx.currentTime + when;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(gainPeak, t0 + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export function playTile() {
  tone(620, 0.06, "triangle", 0.07);
}

export function playCast() {
  tone(523, 0.1, "triangle", 0.12);
  tone(784, 0.14, "triangle", 0.1, 0.05);
}

export function playSilentStamp() {
  tone(140, 0.16, "sine", 0.3);
  tone(880, 0.2, "triangle", 0.12, 0.03);
  tone(1174, 0.26, "triangle", 0.1, 0.09);
}

export function playReject() {
  tone(160, 0.16, "sawtooth", 0.06);
}

export function playSeal() {
  [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.18, "triangle", 0.11, i * 0.07));
}

export function playWin() {
  [392, 523, 659, 784, 1046].forEach((f, i) => tone(f, 0.24, "triangle", 0.12, i * 0.09));
}

export function playLose() {
  [392, 330, 262].forEach((f, i) => tone(f, 0.26, "sine", 0.1, i * 0.12));
}
