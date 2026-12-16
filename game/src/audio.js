// Tiny WebAudio chimes: a bright ding for a find, a low thud for a miss.
let ctx = null;

function tone(freq, start, dur, type = 'sine', gain = 0.12) {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  const t = ctx.currentTime + start;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  amp.gain.setValueAtTime(gain, t);
  amp.gain.exponentialRampToValueAtTime(0.001, t + dur);
  osc.connect(amp).connect(ctx.destination);
  osc.start(t);
  osc.stop(t + dur);
}

export function playFind(combo = 0) {
  const base = 660 + Math.min(combo, 6) * 60;
  tone(base, 0, 0.18);
  tone(base * 1.5, 0.07, 0.24);
}

export function playMiss() {
  tone(150, 0, 0.2, 'triangle', 0.1);
}

export function playWin() {
  [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.34));
}
