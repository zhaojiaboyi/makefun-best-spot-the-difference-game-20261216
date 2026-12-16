// Harbor Lights: find every change hiding in the twin picture.
import { SCENES } from './scenes.js';
import { playFind, playMiss, playWin } from './audio.js';

const $ = (id) => document.getElementById(id);
const left = $('left'), right = $('right');
const HIT_R = 40;

let level = 0;
let found = new Set();
let misses = 0, score = 0, hints = 3, combo = 0;
let startedAt = Date.now(), timerId = null, finished = false;
let hintSpot = null, missSpot = null, ring = { x: 280, y: 200, side: 1 };
let pulses = [];

function fmtTime(ms) {
  const s = Math.floor(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function paint(canvas, alt) {
  const c = canvas.getContext('2d');
  SCENES[level].draw(c, alt);
  // markers on every difference found so far, mirrored on both pictures
  for (const i of found) {
    const [x, y] = SCENES[level].diffs[i];
    c.strokeStyle = '#2ee66b'; c.lineWidth = 4;
    c.beginPath(); c.arc(x, y, 30, 0, 7); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 1.6;
    c.beginPath(); c.arc(x, y, 34, 0, 7); c.stroke();
    c.fillStyle = '#2ee66b'; c.beginPath(); c.arc(x + 24, y - 24, 11, 0, 7); c.fill();
    c.strokeStyle = '#0c3d1e'; c.lineWidth = 3; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x + 18, y - 24); c.lineTo(x + 22, y - 19); c.lineTo(x + 30, y - 29); c.stroke();
  }
  for (const p of pulses) {
    c.strokeStyle = `rgba(46,230,107,${p.a})`; c.lineWidth = 3;
    c.beginPath(); c.arc(p.x, p.y, p.r, 0, 7); c.stroke();
  }
  if (hintSpot) {
    c.strokeStyle = '#ffd94d'; c.lineWidth = 4; c.setLineDash([8, 7]);
    c.beginPath(); c.arc(hintSpot[0], hintSpot[1], 52, 0, 7); c.stroke(); c.setLineDash([]);
    c.fillStyle = '#ffd94d'; c.font = 'bold 26px Georgia'; c.textAlign = 'center';
    c.fillText('?', hintSpot[0], hintSpot[1] - 58);
  }
  if (missSpot && missSpot.side === (alt ? 1 : 0)) {
    c.strokeStyle = '#ff5c5c'; c.lineWidth = 5; c.lineCap = 'round';
    const { x, y } = missSpot;
    c.beginPath();
    c.moveTo(x - 13, y - 13); c.lineTo(x + 13, y + 13);
    c.moveTo(x + 13, y - 13); c.lineTo(x - 13, y + 13); c.stroke();
  }
  if (ring.side === (alt ? 1 : 0) && ring.show) {
    c.strokeStyle = '#ffffff'; c.lineWidth = 2.5; c.setLineDash([5, 5]);
    c.beginPath(); c.arc(ring.x, ring.y, 26, 0, 7); c.stroke(); c.setLineDash([]);
    c.fillStyle = '#fff'; c.beginPath(); c.arc(ring.x, ring.y, 3, 0, 7); c.fill();
  }
}

function render() {
  paint(left, false);
  paint(right, true);
  const total = SCENES[level].diffs.length;
  $('sceneName').textContent = SCENES[level].name;
  $('foundCount').textContent = `${found.size} / ${total}`;
  $('remainCount').textContent = total - found.size;
  $('score').textContent = score;
  $('misses').textContent = misses;
  $('hintsLeft').textContent = hints;
  $('dots').innerHTML = SCENES[level].diffs
    .map((_, i) => `<span class="dot${found.has(i) ? ' on' : ''}"></span>`).join('');
  document.querySelectorAll('#levels button').forEach((b, i) =>
    b.classList.toggle('active', i === level));
}

function say(text) { $('message').textContent = text; }

function startLevel(n, keepScore = true) {
  level = n; found = new Set(); misses = 0; hints = 3; combo = 0;
  if (!keepScore) score = 0;
  finished = false; hintSpot = null; missSpot = null; pulses = [];
  startedAt = Date.now();
  $('win').hidden = true;
  clearInterval(timerId);
  timerId = setInterval(() => { $('timer').textContent = fmtTime(Date.now() - startedAt); }, 250);
  $('timer').textContent = '0:00';
  say(`Scene ${n + 1}: ${SCENES[n].name}. ${SCENES[n].diffs.length} changes hide in the twin — click either picture.`);
  render();
}

function mark(x, y, side) {
  if (finished) return;
  const diffs = SCENES[level].diffs;
  let best = -1, bestD = HIT_R;
  diffs.forEach((d, i) => {
    if (found.has(i)) return;
    const spots = d[3] ? [[d[0], d[1]], d[3]] : [[d[0], d[1]]];
    for (const [sx, sy] of spots) {
      const dist = Math.hypot(x - sx, y - sy);
      if (dist < bestD) { bestD = dist; best = i; }
    }
  });
  if (best >= 0) {
    found.add(best); combo += 1;
    const gained = 100 + Math.min(combo - 1, 5) * 20;
    score += gained; hintSpot = null; missSpot = null;
    pulses.push({ x: diffs[best][0], y: diffs[best][1], r: 12, a: 0.9 });
    playFind(combo);
    const leftCount = diffs.length - found.size;
    say(`✓ ${diffs[best][2]}. +${gained} points — ${leftCount === 0 ? 'that was the last one!' : `${leftCount} still hiding.`}`);
    if (leftCount === 0) return win();
  } else {
    misses += 1; combo = 0; score = Math.max(0, score - 25);
    missSpot = { x, y, side };
    playMiss();
    say('✗ Nothing changed there. −25 points — compare shapes, colours and counts.');
    setTimeout(() => { missSpot = null; render(); }, 650);
  }
  render();
}

function win() {
  finished = true;
  clearInterval(timerId);
  const secs = Math.floor((Date.now() - startedAt) / 1000);
  const bonus = Math.max(0, 300 - secs) + hints * 50;
  score += bonus;
  playWin();
  render();
  $('winTitle').textContent = `${SCENES[level].name} cleared! 🎉`;
  $('winText').textContent =
    `All ${SCENES[level].diffs.length} differences found in ${fmtTime(Date.now() - startedAt)} ` +
    `with ${misses} miss${misses === 1 ? '' : 'es'}. Time + hint bonus +${bonus}. Score ${score}.`;
  $('nextBtn').textContent = level < SCENES.length - 1 ? 'Next scene →' : 'Play again from Harbor Dawn ↻';
  $('win').hidden = false;
}

function useHint() {
  if (finished || hints <= 0) { if (hints <= 0) say('No hints left — trust your eyes, compare corner by corner.'); return; }
  const open = SCENES[level].diffs.map((d, i) => i).filter((i) => !found.has(i));
  if (!open.length) return;
  const pick = open[Math.floor(Math.random() * open.length)];
  hints -= 1; score = Math.max(0, score - 40);
  hintSpot = SCENES[level].diffs[pick];
  say('💡 A dashed ring circles the neighbourhood of one change. −40 points.');
  render();
  setTimeout(() => { hintSpot = null; render(); }, 2600);
}

for (const [canvas, side] of [[left, 0], [right, 1]]) {
  canvas.addEventListener('click', (e) => {
    const r = canvas.getBoundingClientRect();
    mark((e.clientX - r.left) * 560 / r.width, (e.clientY - r.top) * 400 / r.height, side);
  });
}
$('hintBtn').addEventListener('click', useHint);
$('restartBtn').addEventListener('click', () => startLevel(level));
$('nextBtn').addEventListener('click', () => startLevel((level + 1) % SCENES.length, level < SCENES.length - 1));
document.querySelectorAll('#levels button').forEach((b) =>
  b.addEventListener('click', () => startLevel(Number(b.dataset.level))));

document.addEventListener('keydown', (e) => {
  const step = e.shiftKey ? 28 : 12;
  if (e.key.startsWith('Arrow')) {
    ring.show = true;
    if (e.key === 'ArrowLeft') ring.x = Math.max(10, ring.x - step);
    if (e.key === 'ArrowRight') ring.x = Math.min(550, ring.x + step);
    if (e.key === 'ArrowUp') ring.y = Math.max(10, ring.y - step);
    if (e.key === 'ArrowDown') ring.y = Math.min(390, ring.y + step);
    e.preventDefault(); render();
  } else if (e.key === 'Enter' || e.key === ' ') {
    ring.show = true; mark(ring.x, ring.y, ring.side); e.preventDefault();
  } else if (e.key === 'Tab') {
    ring.side = 1 - ring.side; ring.show = true; e.preventDefault(); render();
  } else if (e.key.toLowerCase() === 'h') useHint();
  else if (e.key.toLowerCase() === 'r') startLevel(level);
  else if (['1', '2', '3'].includes(e.key)) startLevel(Number(e.key) - 1);
});

// gentle pulse animation for fresh finds
setInterval(() => {
  if (!pulses.length) return;
  pulses = pulses.map((p) => ({ ...p, r: p.r + 4, a: p.a - 0.09 })).filter((p) => p.a > 0);
  render();
}, 50);

// Screenshot / demo states: ?shot=1|2|3 opens a scene mid-hunt with markers shown.
const shot = new URLSearchParams(location.search).get('shot');
startLevel(0, false);
if (shot) {
  const plan = { 1: [0, 4], 2: [1, 3], 3: [2, 6] }[shot] || [0, 4];
  startLevel(plan[0], false);
  for (let i = 0; i < plan[1]; i++) found.add(i);
  score = plan[1] * 120; misses = 1;
  startedAt = Date.now() - 94000;
  $('timer').textContent = fmtTime(94000);
  if (shot === '2') hintSpot = SCENES[level].diffs[7];
  say(`✓ ${SCENES[level].diffs[plan[1] - 1][2]}. ${SCENES[level].diffs.length - plan[1]} still hiding — keep hunting!`);
  render();
}
