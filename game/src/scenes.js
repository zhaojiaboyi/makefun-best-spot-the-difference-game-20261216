// Three hand-drawn scenes. Each draw(ctx, alt) paints the original (alt=false)
// or the twin (alt=true); the twin quietly changes exactly the listed spots.
const W = 560, H = 400;

function rect(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(x, y, w, h); }
function circ(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
function tri(c, x1, y1, x2, y2, x3, y3, col) {
  c.fillStyle = col; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineTo(x3, y3); c.closePath(); c.fill();
}
function line(c, x1, y1, x2, y2, col, w = 3) {
  c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
}
function grad(c, y0, y1, stops) {
  const g = c.createLinearGradient(0, y0, 0, y1);
  for (const [o, col] of stops) g.addColorStop(o, col);
  return g;
}
function cloud(c, x, y, s, col = 'rgba(255,255,255,.92)') {
  c.fillStyle = col;
  for (const [dx, dy, r] of [[0, 0, 22], [24, -7, 27], [52, 0, 21], [26, 7, 24]]) {
    c.beginPath(); c.arc(x + dx * s, y + dy * s, r * s, 0, 7); c.fill();
  }
}
function gull(c, x, y, s = 1) {
  c.strokeStyle = '#33506e'; c.lineWidth = 3; c.lineCap = 'round';
  c.beginPath(); c.arc(x - 9 * s, y, 9 * s, Math.PI * 1.15, Math.PI * 1.95); c.stroke();
  c.beginPath(); c.arc(x + 9 * s, y, 9 * s, Math.PI * 1.05, Math.PI * 1.85); c.stroke();
}
function star(c, x, y, r, col = '#fff6d8') {
  c.fillStyle = col; c.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5, rad = i % 2 ? r * 0.45 : r;
    c[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * rad, y + Math.sin(a) * rad);
  }
  c.closePath(); c.fill();
}
function pine(c, x, y, s, col = '#1e4d38') {
  rect(c, x - 4 * s, y - 18 * s, 8 * s, 20 * s, '#5a3d22');
  tri(c, x - 30 * s, y - 14 * s, x + 30 * s, y - 14 * s, x, y - 74 * s, col);
  tri(c, x - 24 * s, y - 46 * s, x + 24 * s, y - 46 * s, x, y - 98 * s, col);
  tri(c, x - 17 * s, y - 74 * s, x + 17 * s, y - 74 * s, x, y - 118 * s, col);
}

/* ---------------- Scene 1: Harbor Dawn ---------------- */
function drawHarbor(c, alt) {
  rect(c, 0, 0, W, H, grad(c, 0, 260, [[0, '#7fb2dd'], [0.7, '#cfe6f4'], [1, '#ffe3b3']]));
  circ(c, 452, 74, 34, alt ? '#ff9d5c' : '#ffd94d');                 // 1 sun colour
  circ(c, 452, 74, 46, 'rgba(255,217,77,.25)');
  cloud(c, 60, 58, 0.9);
  cloud(c, alt ? 268 : 238, 44, 0.7);                                // 2 cloud drifted
  cloud(c, 356, 112, 0.55, 'rgba(255,255,255,.75)');
  gull(c, 150, 92); gull(c, 196, 70, 0.8);
  if (!alt) gull(c, 318, 86, 0.9);                                   // 3 a gull vanished
  // distant headland + lighthouse
  tri(c, 0, 252, 210, 252, 60, 168, '#5d7d8c');
  const stripe = alt ? '#2e7f9e' : '#d94f4f';                        // 4 lighthouse stripes
  for (let i = 0; i < 4; i++) rect(c, 84 + i * 1.5, 128 + i * 26, 34 - i * 3, 26, i % 2 ? '#f7f2e4' : stripe);
  rect(c, 88, 112, 26, 16, '#33475e'); circ(c, 101, 120, 6, '#ffe98a');
  tri(c, 82, 112, 120, 112, 101, 94, '#33475e');
  rect(c, 96, 196, 10, 18, '#33475e');
  // harbour houses
  const houses = [[196, '#e8b4a0'], [248, '#a8c8a2'], [300, '#e5cf9a']];
  houses.forEach(([x, col], hi) => {
    rect(c, x, 196, 46, 56, col);
    tri(c, x - 4, 196, x + 50, 196, x + 23, 168, '#8a5a44');
    for (let r = 0; r < 2; r++) for (let k = 0; k < 2; k++) {
      const lit = alt && hi === 1 && r === 0 && k === 1;             // 5 one window lit
      rect(c, x + 8 + k * 22, 206 + r * 24, 13, 16, lit ? '#ffe98a' : '#47617c');
    }
  });
  // sea
  rect(c, 0, 252, W, H - 252, grad(c, 252, H, [[0, '#3f83ad'], [1, '#25618c']]));
  c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 2;
  for (let i = 0; i < 26; i++) {
    const x = (i * 67) % 540 + 8, y = 266 + (i * 29) % 118;
    c.beginPath(); c.arc(x, y, 9, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke();
  }
  // big sailboat
  line(c, 408, 300, 408, 196, '#5a3d22', 4);
  tri(c, 412, 202, 412, 292, 462, 292, alt ? '#7ec8a9' : '#f7f2e4'); // 6 sail colour
  tri(c, 404, 214, 404, 292, 366, 292, '#e8e0c8');
  tri(c, 408, 196, 408, 214, 432, 205, alt ? '#ffd94d' : '#d94f4f'); // 7 pennant colour
  c.fillStyle = '#8a5a44'; c.beginPath();
  c.moveTo(356, 300); c.lineTo(472, 300); c.lineTo(452, 326); c.lineTo(374, 326); c.closePath(); c.fill();
  rect(c, 356, 296, 116, 7, '#6e4633');
  // small rowboat + buoy
  c.fillStyle = '#2e7f9e'; c.beginPath();
  c.moveTo(120, 338); c.lineTo(196, 338); c.lineTo(182, 356); c.lineTo(132, 356); c.closePath(); c.fill();
  line(c, 150, 338, 128, 316, '#5a3d22', 4);
  circ(c, 262, 330, 11, '#d94f4f'); rect(c, 251, 326, 22, 7, '#f7f2e4');
  if (alt) { circ(c, 502, 352, 10, '#ffb84d'); rect(c, 492, 348, 20, 6, '#f7f2e4'); } // 8 extra buoy
  // dock + crates
  rect(c, 0, 356, 300, 12, '#7a5a3d');
  for (let x = 16; x < 300; x += 44) rect(c, x, 368, 10, 32, '#5f4630');
  const crates = alt ? 2 : 3;                                        // 9 a crate missing
  for (let i = 0; i < crates; i++) {
    rect(c, 26 + i * 40, 320, 36, 36, '#b08954');
    c.strokeStyle = '#7a5a3d'; c.lineWidth = 3; c.strokeRect(26 + i * 40, 320, 36, 36);
    line(c, 26 + i * 40, 320, 62 + i * 40, 356, '#7a5a3d', 2);
  }
  // leaping fish
  if (!alt) {                                                        // 10 fish gone
    c.fillStyle = '#bfe3f2'; c.beginPath(); c.ellipse(316, 300, 16, 7, -0.5, 0, 7); c.fill();
    tri(c, 300, 308, 290, 296, 306, 292, '#8fc6dd'); circ(c, 326, 296, 2.4, '#1d3554');
  }
}

/* ---------------- Scene 2: Market Street ---------------- */
function drawMarket(c, alt) {
  rect(c, 0, 0, W, H, grad(c, 0, 300, [[0, '#a8d3f0'], [1, '#fdf0d0']]));
  circ(c, 64, 56, 26, '#ffd94d'); cloud(c, 330, 50, 0.8); cloud(c, 120, 96, 0.55);
  // clock tower
  rect(c, 470, 70, 58, 230, '#c9a37e'); tri(c, 462, 70, 536, 70, 499, 30, '#8a5a44');
  circ(c, 499, 108, 21, '#f7f2e4'); c.strokeStyle = '#5a3d22'; c.lineWidth = 3;
  c.beginPath(); c.arc(499, 108, 21, 0, 7); c.stroke();
  line(c, 499, 108, 499, 94, '#33475e', 3);
  line(c, 499, 108, alt ? 510 : 488, alt ? 116 : 100, '#33475e', 3); // 1 clock time
  rect(c, 488, 250, 22, 50, alt ? '#2e7f9e' : '#7a4d8c');            // 2 tower door
  // shopfronts
  const shops = [
    { x: 18, col: '#f2d5b8', awn: alt ? '#7ec8a9' : '#d94f4f' },    // 3 awning colour
    { x: 158, col: '#d9e6c3', awn: '#2e7f9e' },
    { x: 298, col: '#f4e3ee', awn: '#e8a13c' },
  ];
  shops.forEach((s, si) => {
    rect(c, s.x, 130, 128, 190, s.col);
    tri(c, s.x - 6, 130, s.x + 134, 130, s.x + 64, 96, '#8a5a44');
    for (let i = 0; i < 6; i++) rect(c, s.x + 4 + i * 21, 176, 19, 26, i % 2 ? '#f7f2e4' : s.awn);
    rect(c, s.x + 12, 214, 66, 62, '#bfe3f2'); c.strokeStyle = '#5a3d22'; c.lineWidth = 3;
    c.strokeRect(s.x + 12, 214, 66, 62); line(c, s.x + 45, 214, s.x + 45, 276, '#5a3d22', 2);
    rect(c, s.x + 88, 214, 30, 106, '#6e4633'); circ(c, s.x + 94, 268, 3, '#ffd94d');
    if (si === 1) {                                                  // 4 shop sign word
      rect(c, s.x + 18, 140, 92, 26, '#33475e');
      c.fillStyle = '#ffe9bb'; c.font = 'bold 17px Georgia'; c.textAlign = 'center';
      c.fillText(alt ? 'BAKERY' : 'FLORIST', s.x + 64, 159);
    }
    if (si === 2) {                                                  // 5 curtains
      rect(c, s.x + 12, 214, 20, 62, alt ? '#7ec8a9' : '#d94f6e');
      rect(c, s.x + 58, 214, 20, 62, alt ? '#7ec8a9' : '#d94f6e');
    }
  });
  // street
  rect(c, 0, 320, W, 80, '#9a8f80');
  for (let x = 0; x < W; x += 56) line(c, x, 362, x + 34, 362, '#f7f2e4', 5);
  // fruit stall
  rect(c, 40, 300, 150, 14, '#7a5a3d'); rect(c, 52, 314, 10, 40, '#5f4630'); rect(c, 168, 314, 10, 40, '#5f4630');
  const piles = [['#e85d4f', 66], ['#ffb84d', 108], ['#8fce62', 150]];
  piles.forEach(([col, x], pi) => {
    const n = alt && pi === 0 ? 3 : 6;                               // 6 apples fewer
    for (let i = 0; i < n; i++) circ(c, x + (i % 3) * 15 - 14, 292 - Math.floor(i / 3) * 14, 9, col);
  });
  // bunting across the street
  const flags = alt ? 7 : 9;                                         // 7 fewer flags
  c.strokeStyle = '#5a3d22'; c.lineWidth = 2;
  c.beginPath(); c.moveTo(10, 66); c.quadraticCurveTo(280, 116, 462, 60); c.stroke();
  const cols = ['#d94f4f', '#ffd94d', '#2e7f9e', '#7ec8a9', '#e8a13c'];
  for (let i = 0; i < flags; i++) {
    const t = (i + 0.5) / flags, x = 10 + t * 452, y = 66 + Math.sin(t * Math.PI) * 34 - t * 6;
    tri(c, x - 9, y, x + 9, y, x, y + 20, cols[i % cols.length]);
  }
  // bicycle with flower basket
  c.strokeStyle = '#33475e'; c.lineWidth = 4;
  for (const x of [300, 372]) { c.beginPath(); c.arc(x, 356, 24, 0, 7); c.stroke(); }
  line(c, 300, 356, 332, 318, '#33475e', 4); line(c, 332, 318, 372, 356, '#33475e', 4);
  line(c, 332, 318, 360, 316, '#33475e', 4); line(c, 360, 316, 372, 356, '#33475e', 4);
  rect(c, 376, 316, 30, 20, '#b08954');
  const blooms = alt ? ['#ffd94d', '#ffd94d', '#ffd94d'] : ['#e85d8f', '#d94f6e', '#f2a0c0']; // 8 flowers
  blooms.forEach((col, i) => circ(c, 383 + i * 9, 312, 6, col));
  // cat on the pavement
  const catX = alt ? 452 : 238, catCol = alt ? '#e8a13c' : '#5a5a6e'; // 9 cat moved & recoloured
  c.fillStyle = catCol; c.beginPath(); c.ellipse(catX, 374, 20, 11, 0, 0, 7); c.fill();
  circ(c, catX + 18, 364, 9, catCol);
  tri(c, catX + 12, 358, catX + 16, 348, catX + 19, 358, catCol);
  tri(c, catX + 20, 358, catX + 25, 348, catX + 27, 359, catCol);
  c.strokeStyle = catCol; c.lineWidth = 5; c.beginPath();
  c.arc(catX - 22, 362, 12, Math.PI * 0.4, Math.PI * 1.3); c.stroke();
  // street lamp
  line(c, 452, 320, 452, 210, '#33475e', 5);
  circ(c, 452, 200, 12, alt ? '#cfd8e2' : '#ffe98a');                // 10 lamp off
  if (!alt) circ(c, 452, 200, 22, 'rgba(255,233,138,.3)');
}

/* ---------------- Scene 3: Forest Camp ---------------- */
function drawCamp(c, alt) {
  rect(c, 0, 0, W, H, grad(c, 0, 300, [[0, '#16283f'], [0.75, '#2c4a63'], [1, '#3d6355']]));
  const stars = [[40, 40], [110, 70], [180, 34], [250, 62], [320, 30], [390, 66], [470, 36], [520, 80], [80, 120], [300, 104], [430, 118], [210, 96]];
  stars.forEach(([x, y], i) => { if (!alt || i % 3 !== 0) star(c, x, y, 5); }); // 1 stars missing
  circ(c, 486, 66, 28, '#f7f0d0');
  if (alt) circ(c, 472, 58, 24, '#1c3350');                           // 2 moon phase
  circ(c, 476, 76, 5, 'rgba(190,180,150,.6)'); circ(c, 496, 56, 4, 'rgba(190,180,150,.6)');
  // hills + pines
  c.fillStyle = '#234534'; c.beginPath(); c.ellipse(120, 330, 300, 120, 0, Math.PI, 7); c.fill();
  c.fillStyle = '#1b3a2c'; c.beginPath(); c.ellipse(470, 344, 300, 110, 0, Math.PI, 7); c.fill();
  pine(c, 44, 300, 1.15); pine(c, 104, 316, 0.9, '#26543e'); pine(c, 516, 306, 1.05);
  pine(c, 452, 322, 0.8, '#26543e'); pine(c, 150, 292, 0.7);
  // owl on a branch
  line(c, 96, 196, 168, 186, '#5a3d22', 6);
  c.fillStyle = '#8a6a4a'; c.beginPath(); c.ellipse(132, 168, 17, 22, 0, 0, 7); c.fill();
  circ(c, 132, 146, 14, '#a07a52');
  circ(c, 126, 146, 5, '#f7f2e4'); circ(c, 138, 146, 5, '#f7f2e4');
  circ(c, 126, 146, alt ? 1.6 : 2.8, '#1d2b1d'); circ(c, 138, 146, alt ? 1.6 : 2.8, '#1d2b1d'); // 3 owl eyes
  tri(c, 128, 152, 136, 152, 132, 158, '#e8a13c');
  // tent
  const tent = alt ? '#2e7f9e' : '#d97b4f';                          // 4 tent colour
  tri(c, 196, 348, 330, 348, 263, 238, tent);
  tri(c, 238, 348, 288, 348, 263, 282, '#40260a');
  tri(c, 263, 238, 330, 348, 300, 348, 'rgba(0,0,0,.14)');
  line(c, 196, 348, 168, 366, '#c9bfa8', 2); line(c, 330, 348, 358, 366, '#c9bfa8', 2);
  circ(c, 263, 232, 5, '#ffd94d');
  // campfire
  const fx = 404, fy = 352;
  for (let i = 0; i < 7; i++) circ(c, fx - 42 + i * 14, fy + 12, 8, '#6e7a80');
  line(c, fx - 26, fy + 8, fx + 24, fy - 4, '#5a3d22', 8);
  line(c, fx + 26, fy + 8, fx - 24, fy - 4, '#6e4a2a', 8);
  const flame = alt ? 34 : 52;                                       // 5 fire smaller
  c.fillStyle = '#e86a2e'; c.beginPath();
  c.moveTo(fx - 20, fy); c.quadraticCurveTo(fx - 6, fy - flame, fx, fy - flame - 16);
  c.quadraticCurveTo(fx + 8, fy - flame * 0.7, fx + 20, fy); c.closePath(); c.fill();
  c.fillStyle = '#ffb84d'; c.beginPath();
  c.moveTo(fx - 11, fy); c.quadraticCurveTo(fx, fy - flame * 0.75, fx + 11, fy); c.closePath(); c.fill();
  circ(c, fx, fy - 6, 40, 'rgba(255,160,60,.14)');
  // lantern on a stump
  rect(c, 96, 344, 34, 30, '#6e4a2a'); circ(c, 113, 344, 17, '#8a6a4a');
  rect(c, 102, 306, 22, 30, '#33475e');
  rect(c, 106, 311, 14, 20, alt ? '#8fa5b5' : '#ffe98a');             // 6 lantern dark
  if (!alt) circ(c, 113, 321, 26, 'rgba(255,233,138,.22)');
  line(c, 106, 306, 113, 296, '#33475e', 3); line(c, 120, 306, 113, 296, '#33475e', 3);
  // backpack + mug
  c.fillStyle = alt ? '#7a4d8c' : '#3f7d5a';                         // 7 backpack colour
  c.beginPath(); c.roundRect(338, 322, 34, 44, 10); c.fill();
  rect(c, 346, 340, 18, 18, 'rgba(255,255,255,.25)');
  rect(c, 446, 340, 16, 14, '#d94f4f'); c.strokeStyle = '#d94f4f'; c.lineWidth = 3;
  c.beginPath(); c.arc(466, 347, 6, -1.2, 1.2); c.stroke();
  // mushrooms
  const shrooms = alt ? 2 : 4;                                       // 8 mushrooms fewer
  for (let i = 0; i < shrooms; i++) {
    const x = 470 + i * 22, y = 382;
    rect(c, x - 3, y - 10, 6, 10, '#f2e8d5');
    c.fillStyle = '#d94f4f'; c.beginPath(); c.arc(x, y - 10, 10, Math.PI, 7); c.fill();
    circ(c, x - 4, y - 15, 2, '#fff'); circ(c, x + 4, y - 13, 1.6, '#fff');
  }
  // signpost
  rect(c, 170, 300, 7, 66, '#5a3d22');
  c.fillStyle = '#b08954';
  c.beginPath();
  if (alt) { c.moveTo(210, 306); c.lineTo(140, 306); c.lineTo(128, 316); c.lineTo(140, 326); c.lineTo(210, 326); }
  else { c.moveTo(136, 306); c.lineTo(206, 306); c.lineTo(218, 316); c.lineTo(206, 326); c.lineTo(136, 326); }
  c.closePath(); c.fill();                                           // 9 sign flipped
  // fox at the treeline
  const fox = '#e07b39';
  c.fillStyle = fox; c.beginPath(); c.ellipse(66, 366, 24, 13, 0, 0, 7); c.fill();
  circ(c, 92, 354, 11, fox);
  tri(c, 84, 346, 88, 334, 93, 346, fox); tri(c, 94, 346, 100, 334, 103, 347, fox);
  tri(c, 100, 358, 112, 362, 100, 366, '#f7f2e4');
  if (!alt) {                                                        // 10 fox tail gone
    c.fillStyle = fox; c.beginPath(); c.ellipse(38, 360, 16, 8, 0.6, 0, 7); c.fill();
    circ(c, 26, 350, 6, '#f7f2e4');
  }
  rect(c, 0, 386, W, 14, '#152e22');
}

export const SCENES = [
  {
    name: 'Harbor Dawn', draw: drawHarbor,
    diffs: [
      [452, 74, 'The sun turned orange'], [262, 48, 'A cloud drifted east'],
      [318, 86, 'A seagull vanished'], [101, 160, 'Lighthouse stripes changed colour'],
      [293, 214, 'A harbour window lit up'], [436, 252, 'The big sail turned green'],
      [420, 205, 'The pennant changed colour'], [502, 352, 'An extra buoy appeared'],
      [124, 338, 'A dock crate is missing'], [312, 300, 'The leaping fish is gone'],
    ],
  },
  {
    name: 'Market Street', draw: drawMarket,
    diffs: [
      [499, 108, 'The tower clock shows a new time'], [499, 275, 'The tower door changed colour'],
      [82, 189, 'The first awning turned green'], [222, 153, 'The shop sign changed its trade'],
      [347, 245, 'The curtains changed colour'], [66, 288, 'Fewer apples on the stall'],
      [236, 92, 'Bunting lost two flags'], [391, 312, 'Basket flowers turned yellow'],
      [452, 368, 'The cat moved and changed colour', [238, 368]], [452, 200, 'The street lamp went out'],
    ],
  },
  {
    name: 'Forest Camp', draw: drawCamp,
    diffs: [
      [250, 62, 'Some stars went missing'], [480, 62, 'The moon changed phase'],
      [132, 146, "The owl's eyes narrowed"], [263, 290, 'The tent changed colour'],
      [404, 318, 'The campfire shrank'], [113, 321, 'The lantern went dark'],
      [355, 344, 'The backpack changed colour'], [514, 372, 'Two mushrooms vanished'],
      [173, 316, 'The signpost flipped'], [36, 358, "The fox lost its tail"],
    ],
  },
];
