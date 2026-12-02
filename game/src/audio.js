// Tiny synthesized sounds: a stamp thud, a soft wrong buzz, a chime.
// No audio files, just oscillators, so the game stays fully offline.

let context = null;
let muted = false;

function ensureContext() {
  if (!context) {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (AudioCtor) context = new AudioCtor();
  }
  if (context && context.state === "suspended") context.resume();
  return context;
}

function tone(frequency, duration, type, gainPeak, delay = 0) {
  if (muted) return;
  const ctx = ensureContext();
  if (!ctx) return;
  const start = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(frequency, start);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(gainPeak, start + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(gain).connect(ctx.destination);
  osc.start(start);
  osc.stop(start + duration + 0.02);
}

export function playStamp() {
  tone(180, 0.09, "sine", 0.22);
  tone(720, 0.05, "triangle", 0.08);
}

export function playWrong() {
  tone(140, 0.16, "sawtooth", 0.07);
  tone(110, 0.16, "sawtooth", 0.06, 0.02);
}

export function playWordDone() {
  tone(523, 0.12, "triangle", 0.12);
  tone(659, 0.12, "triangle", 0.12, 0.09);
  tone(784, 0.2, "triangle", 0.12, 0.18);
}

export function playWordLost() {
  tone(330, 0.18, "triangle", 0.1);
  tone(247, 0.26, "triangle", 0.1, 0.14);
}

export function toggleMute() {
  muted = !muted;
  return muted;
}

export function isMuted() {
  return muted;
}
