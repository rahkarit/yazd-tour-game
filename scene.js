// BRIEF      A sunny walking tour through historic Yazd; five real landmarks, warm and welcoming.
// SUBJECT    A tiny paper tourist collects turquoise keepsakes along a winding adobe alley.
// STOCK      Matte warm cardstock with quiet fibres; kraft-brown cut edges.
// PALETTE    #d8c49c sand ground, #bba67e shadow ground, #bd8a58 adobe, #98563b brick,
//            #367f7b turquoise, #355c70 blue tile, #d5a44f brass, #eee0be plaster, #39291f ink, #8b5634 warm shadow.
// LIGHT      Soft high desert sun from upper left; warm fill; ochre shadows.
// LENS       26 degree field of view, 48 degree pitch, shallow macro focus band.
// FORMAT     Responsive browser game; authored at 16:9, supports phone-sized viewports.
// GROUND     Sun-baked sand, pale curved alley, broken paving and one garden qanat channel.
// LAYOUT     One winding route past five landmarks; 18 kinds of adobe, tile, garden and street pieces.
// MOTION     Walking tourist, restrained hinge rise, slow dust and pigeons.
// LIFE       Dust motes, pigeons, garden butterflies and distant paper birds.
// TYPES      Printed ground, layered flats, slotted palms, folded adobe blocks, card portals and a T-card hero.
// SOUND      Quiet paper footsteps and hinge flaps from the shared harness.
// BANNED     No generic countryside, river, green forest, plastic gloss or flat game-world blocks.
// QA         Browser build without page errors; route/checkpoint interaction and unit tests.

import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard, prismFold } from 'papercraft/lib/paperkit-3d.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { createHarness } from './harness.js';

const C = {
  ground: '#d8c49c', groundLight: '#e5d4af', groundShade: '#bba67e',
  adobe: '#bd8a58', adobeLight: '#d2a977', brick: '#98563b', clay: '#a96643',
  plaster: '#eee0be', roof: '#936145', ink: '#39291f',
  tile: '#367f7b', tileLight: '#79aaa0', blue: '#355c70',
  date: '#6f7750', leaf: '#8b9864', brass: '#d5a44f', shadow: '#8b5634',
};
const H = createHarness({
  ground: C.ground,
  stock: '#f6edda',
  bounds: { x0: -43, x1: 43, z0: -46, z1: 29 },
  walkArea: { x0: -16, x1: 17, z0: -27, z1: 12 },
  view: { pitch: 48, dist: 54, target: [0, 1.5, -5], follow: [-5.5, -8] },
  subject: [5, 9],
  play: true,
  heroHeight: 3.2,
  walk: { step: 0.8, radius: 0.48 },
  light: {
    key: '#ffe0b0', keyIntensity: 3.0, keyDir: [-0.8, 0.85, 0.55],
    fill: '#f0d7b3', fillIntensity: 0.85, sky: '#f9e8ca',
    ground: '#aa8961', skyIntensity: 0.38, leak: '#8b5634',
    softness: 0.3, shadowExtent: 52, distance: 100,
  },
  lens: {
    haze: '#cfb287', hazeStart: 38, hazeEnd: 96, hazeAmount: 0.22,
    focusBand: 0.29, ramp: 0.32, maxBlur: 16,
    aoTint: '#674226', shadowTint: '#4c3021',
  },
});
const { THREE } = H;
const D = P2.draw2;
const rnd = P2.rng(8031);
let pieceSeed = 130;

const pathX = (z) => 2.4 * Math.sin(z * 0.18) + 0.75 * Math.sin(z * 0.38 + 0.5);
const outline = (draw, options) => P2.drawnPiece(draw, options);
const dome = (w, h) => {
  const pts = [[-w / 2, 0], [w / 2, 0]];
  for (let i = 1; i < 24; i++) {
    const a = Math.PI * i / 24;
    pts.push([Math.cos(a) * w / 2, Math.sin(a) * h]);
  }
  return pts;
};
const plain = (base, accent, pattern = 'brick') => (P) => {
  P.gradient(P2.shade(base, 0.12), P2.shade(base, -0.14), 0.45);
  P.felt(0.55);
  if (pattern === 'brick') P.marks('brick', { color: P2.shade(base, -0.28), alpha: 0.36, size: 0.12, width: 1.1 });
  if (pattern === 'tiles') {
    P.marks('panel', { color: P2.shade(base, -0.25), light: P2.shade(base, 0.38), alpha: 0.65, size: 0.16, width: 1.4 });
    P.marks('dot', { color: accent, alpha: 0.8, size: 0.11, density: 0.3 });
  }
  if (pattern === 'roof') P.marks('scallop', { color: P2.shade(base, -0.27), light: P2.shade(base, 0.32), alpha: 0.6, size: 0.12 });
  P.innerShade(P2.shade(base, -0.45), { alpha: 0.28, blurPx: 7 });
};

function paintAlley({ g, ppu, X, Z, rnd: random, washes, torn, band, ribbon, drifts }) {
  washes([C.ground, C.ground, C.groundLight, '#ddcba5'], { scales: [[90, 50, 180, 0.22], [210, 30, 95, 0.13]] });
  torn(band(pathX, (z) => 2.05 + 0.12 * Math.sin(z * 0.55), -33, 18), '#e9d8b5');
  ribbon(pathX, 0.18, 'rgba(255,246,223,.68)', -33, 18, 0.08);
  for (let z = -32; z < 17; z += 1.15) {
    const x = pathX(z) + (random() - 0.5) * 2.8;
    g.fillStyle = random() > 0.5 ? 'rgba(142,105,66,.24)' : 'rgba(249,231,195,.56)';
    g.beginPath();
    g.ellipse(X(x), Z(z), (0.12 + random() * 0.18) * ppu, (0.07 + random() * 0.08) * ppu, random() * 0.5, 0, Math.PI * 2);
    g.fill();
  }
  // A narrow garden qanat, set beside the route rather than turning the city into a river scene.
  const canal = [[-1.6, -8.8], [2.8, -8.8], [2.8, -12.2], [-1.6, -12.2]];
  torn(canal, '#d6c398', 'rgba(255,244,215,.6)');
  g.fillStyle = 'rgba(54,127,123,.78)';
  g.fillRect(X(-1.22), Z(-9.18), 3.62 * ppu, 2.48 * ppu);
  g.fillStyle = 'rgba(220,241,222,.78)';
  for (let i = 0; i < 9; i++) {
    const x = -0.9 + random() * 3.0, z = -9.4 - random() * 2.1;
    g.fillRect(X(x), Z(z), (0.14 + random() * 0.16) * ppu, 0.045 * ppu);
  }
  // Scattered pale grout marks and clusters of tiny desert plants break up the bare sand.
  drifts((x, y) => {
    g.strokeStyle = random() > 0.5 ? 'rgba(110,119,80,.7)' : 'rgba(151,117,75,.48)';
    g.lineWidth = 1.2;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + (random() - 0.5) * 5, y - 4 - random() * 5); g.stroke();
  }, { n: 1100, inside: 0.25 });
}
H.printGround(paintAlley, { ppu: 24, seed: 420 });

function addHouse(x, z, seed, { w = 5, d = 4.3, h = 3.3, color = C.adobe, tower = false, roof = C.roof } = {}) {
  const foot = [[-w / 2, 0], [w / 2, 0], [w / 2, -d], [-w / 2, -d]];
  const node = prismFold(foot, {
    paper: H.paper, seed, h, roof: 'flat', thickness: 0.08,
    paints: {
      wall: [plain(color, C.plaster), plain(P2.shade(color, -0.08), C.plaster)],
      roof: plain(roof, C.brass, 'roof'),
    },
    print: H.cardOpts(x, z),
  });
  const house = H.popup(null, null, { node, height: h + 0.3, x, z, solid: Math.max(w, d) * 0.38, level: true });
  // Fat parapets sit on the roof's own deck instead of intersecting the walls below it.
  for (const [px, pz, pw] of [[-w / 2 + 0.15, -0.15, 0.22], [w / 2 - 0.37, -0.15, 0.22], [-w / 2 + 0.15, -d + 0.15, 0.22]]) {
    H.popup([[-pw, 0], [pw, 0], [pw, 0.48], [-pw, 0.48]], plain(P2.shade(color, 0.08), C.plaster, 'tiles'), {
      x: px, z: pz, parent: node.userData.top, order: house.order + 0.4,
    });
  }
  if (tower) addWindcatcher(seed % 2 ? 0.55 : -0.55, -d * 0.45, 4.5 + (seed % 3) * 0.35, 1.15, seed + 9, node.userData.top);
}

function addWindcatcher(x, z, height = 7, width = 1.6, seed = 20, parent = null) {
  const node = prismFold([[-width / 2, 0], [width / 2, 0], [width / 2, -width], [-width / 2, -width]], {
    paper: H.paper, seed, h: height, roof: 'flat', thickness: 0.075,
    paints: {
      wall: [plain(C.plaster, C.tile, 'tiles'), plain(C.adobeLight, C.tile)],
      roof: plain(C.tile, C.plaster, 'tiles'),
    },
    print: H.cardOpts(x, z),
  });
  H.popup(null, null, { node, height: height + 0.2, x, z, parent, solid: parent ? 0 : width * 0.62, level: true });
  // A pair of chunky vent leaves, crossed like the slotted paper vanes of a real windcatcher.
  const vane = outline((g, ink) => {
    g.fillStyle = ink(C.tile); D.rect(g, -0.22, 0, 0.44, 1.8, 0.14);
    g.fillStyle = ink(C.plaster); D.rect(g, -0.13, 0.95, 0.26, 0.25, 0.08);
    g.fillStyle = ink(C.blue); for (let y = 0.35; y < 0.9; y += 0.38) D.rect(g, -0.15, y, 0.3, 0.07, 0.03);
  }, { w: 0.8, h: 1.9, name: 'windcatcher vent' });
  const crown = new THREE.Group();
  crown.position.y = height;
  const art = makeCard(vane[0], { ...H.cardOpts(x, z), paint: vane[1], seed: seed + 17, back: 'mirror' });
  crown.add(art);
  H.popup(null, null, { node: crown, height: 1.9, x: 0, z: 0, parent: node.userData.top, sway: 0.04, order: 0.5 });
}

const palms = outline((g, ink) => {
  g.fillStyle = ink('#8f5d3c'); D.rect(g, -0.22, 0, 0.44, 3.4, 0.18);
  g.fillStyle = ink('#b98452');
  for (let y = 0.45; y < 3.0; y += 0.52) D.rect(g, -0.23, y, 0.46, 0.11, 0.04);
  g.fillStyle = ink(C.date);
  for (let i = 0; i < 7; i++) {
    const a = Math.PI * (i / 6) + Math.PI * 0.95;
    const x = Math.cos(a) * 1.8, y = 3.55 + Math.sin(a) * 1.05;
    D.ell(g, x * 0.5, y * 0.5, 1.22, 0.35);
  }
  g.fillStyle = ink(C.brass);
  for (const [x, y] of [[-0.18, 3.1], [0.2, 3.2], [0.32, 2.9]]) D.ell(g, x, y, 0.13, 0.17);
}, { w: 5.2, h: 4.1, name: 'Yazd date palm' });

function palm(x, z, scale = 1) {
  H.popup(palms[0], palms[1], { x, z, cross: true, scale, sway: 0.32, solid: 1.15 });
}

const shrub = (w, h, seed) => P2.shape.mound(P2.rng(seed), { w, h, lobes: 6, depth: 0.18 });
function addShrub(x, z, seed) {
  const pts = shrub(2.4, 1.55, seed);
  H.popup(pts, (P) => {
    P.gradient('#83916a', '#53684b', 0.35);
    P.layer(P2.shape.mound(P2.rng(seed + 1), { w: 1.45, h: 0.75, lobes: 5, depth: 0.15 }).map(([px, py]) => [px + 0.1, py + 0.28]), '#a4a978', { depth: 0.7, lip: 0.8 });
    P.marks('dot', { color: C.brass, alpha: 0.85, size: 0.12, density: 0.2 });
  }, { x, z, sway: 0.12, scale: 0.9, res: 0.8 });
}

const pot = outline((g, ink) => {
  g.fillStyle = ink('#a75f3d'); D.poly(g, [[-0.58, 0.15], [0.58, 0.15], [0.48, 0.95], [0.25, 1.25], [-0.25, 1.25], [-0.48, 0.95]]);
  g.fillStyle = ink('#d29a60'); D.ell(g, 0, 1.18, 0.3, 0.1);
  g.fillStyle = ink('#75432f'); D.ell(g, 0, 1.18, 0.2, 0.055);
  g.fillStyle = ink('#d49b5b'); D.rect(g, -0.52, 0.55, 1.04, 0.12, 0.05);
  g.fillStyle = ink('#744631', 'print'); D.rect(g, -0.45, 0.34, 0.09, 0.16, 0.04); D.rect(g, 0.32, 0.75, 0.08, 0.12, 0.04);
}, { w: 1.6, h: 1.45, name: 'glazed clay water jar' });
const sign = outline((g, ink) => {
  g.fillStyle = ink('#86583a'); D.rect(g, -0.12, 0, 0.24, 2.5, 0.08);
  g.fillStyle = ink(C.tile); D.rect(g, -1.15, 1.55, 2.3, 0.68, 0.15);
  g.fillStyle = ink(C.plaster); D.poly(g, [[-0.15, 2.23], [0.15, 2.23], [0, 2.55]]);
  g.fillStyle = ink('#e7c995', 'print'); D.rect(g, -0.76, 1.84, 1.52, 0.08, 0.04);
}, { w: 2.6, h: 2.6, name: 'turquoise lane sign' });
const lampCard = outline((g, ink) => {
  g.fillStyle = ink('#72503a'); D.rect(g, -0.1, 0, 0.2, 2.55, 0.07);
  g.fillStyle = ink(C.brass); D.rect(g, -0.36, 1.95, 0.72, 0.52, 0.12);
  g.fillStyle = ink('#fff0c8'); D.rect(g, -0.21, 2.05, 0.42, 0.28, 0.08);
  g.fillStyle = ink('#72503a'); D.poly(g, [[-0.4, 2.44], [0.4, 2.44], [0, 2.75]]);
}, { w: 0.9, h: 2.8, name: 'bazaar lantern' });

function addFacade(x, z, w, h, kind, color = C.adobe) {
  const piece = outline((g, ink) => {
    g.fillStyle = ink(color);
    D.rect(g, -w / 2, 0, w, h, 0.24);
    if (kind === 'square') {
      g.fillStyle = ink(C.plaster); D.rect(g, -w * 0.44, h * 0.58, w * 0.88, h * 0.12, 0.08);
      for (let i = -1; i <= 1; i++) {
        g.fillStyle = ink(i === 0 ? C.tile : C.roof);
        D.rect(g, i * w * 0.28 - w * 0.11, 0.6, w * 0.22, h * 0.44, 0.1);
        g.fillStyle = ink(C.plaster); D.ell(g, i * w * 0.28, 0.63 + h * 0.43, w * 0.11, w * 0.11);
      }
      g.fillStyle = ink(C.tile); D.rect(g, -w * 0.48, h * 0.8, w * 0.96, h * 0.08, 0.04);
      g.fillStyle = ink(C.brass);
      for (let i = -3; i <= 3; i++) D.ell(g, i * w * 0.12, h * 0.84, 0.09, 0.11);
      g.fillStyle = ink(C.adobeLight);
      for (const i of [-1, 1]) D.rect(g, i * w * 0.42 - 0.13, h * 0.68, 0.26, h * 0.29, 0.08);
    } else if (kind === 'mosque') {
      g.fillStyle = ink(C.plaster);
      D.poly(g, [[-w * 0.29, 0], [-w * 0.29, h * 0.52], [-w * 0.2, h * 0.72], [0, h * 0.86], [w * 0.2, h * 0.72], [w * 0.29, h * 0.52], [w * 0.29, 0]]);
      g.fillStyle = ink(C.blue);
      D.poly(g, [[-w * 0.22, 0], [-w * 0.22, h * 0.52], [-w * 0.15, h * 0.67], [0, h * 0.78], [w * 0.15, h * 0.67], [w * 0.22, h * 0.52], [w * 0.22, 0]]);
      g.fillStyle = ink(C.tile);
      D.rect(g, -w * 0.37, h * 0.84, w * 0.74, h * 0.07, 0.03);
      g.fillStyle = ink(C.plaster);
      for (let i = -3; i <= 3; i++) D.ell(g, i * w * 0.085, h * 0.875, 0.075, 0.09);
      g.fillStyle = ink(C.brass);
      D.ell(g, 0, h * 0.3, w * 0.1, h * 0.035);
    } else if (kind === 'market') {
      g.fillStyle = ink(C.plaster);
      for (let i = -2; i <= 2; i++) {
        const x = i * w * 0.19;
        D.rect(g, x - 0.48, 0.2, 0.96, h * 0.56, 0.3);
        g.fillStyle = ink(C.tile); D.ell(g, x, h * 0.72, 0.48, 0.22);
        g.fillStyle = ink([C.tile, C.brass, C.blue][(i + 2) % 3]);
        D.rect(g, x - 0.34, 0.2, 0.68, h * 0.44, 0.24);
        g.fillStyle = ink(C.plaster);
      }
      g.fillStyle = ink(C.brass);
      D.rect(g, -w * 0.44, h * 0.82, w * 0.88, 0.16, 0.06);
    } else {
      g.fillStyle = ink(C.plaster); D.ell(g, 0, h * 0.64, w * 0.34, h * 0.28);
      g.fillStyle = ink(C.brass); D.poly(g, [[-0.2, 0.15], [-0.05, 0.55], [0.1, 0.2], [0.2, 0.65], [0.28, 0.15]]);
      g.fillStyle = ink(C.tile); D.rect(g, -w * 0.43, h * 0.15, w * 0.86, 0.14, 0.05);
    }
    g.fillStyle = ink(C.roof);
    for (let i = -2; i <= 2; i++) D.rect(g, i * w * 0.18 - 0.08, h - 0.28, 0.16, 0.42, 0.06);
  }, { w: w + 0.4, h, name: `${kind} Yazd landmark` });
  return H.popup(piece[0], piece[1], { x, z, sway: 0.02, solid: w * 0.22 });
}

const stops = [
  {
    id: 'amir', name: 'میدان امیرچخماق', x: 2.5, z: 3.6, tx: 5.1, tz: 2.4, color: C.brass, icon: '✦',
    fact: 'تکیهٔ امیرچخماق با طاق‌نماهای چندطبقه‌اش، یکی از شناخته‌شده‌ترین چهره‌های شهر یزد است.',
    goal: 'در میدان امیرچخماق دنبال نشان درخشان بگرد.',
  },
  {
    id: 'mosque', name: 'مسجد جامع یزد', x: -2.1, z: -4.1, tx: 0.6, tz: -4.3, color: C.tile, icon: '◆',
    fact: 'سردر بلند مسجد جامع با کاشی‌های لاجوردی و دو مناره، از بلندترین مناره‌های تاریخی ایران را دارد.',
    goal: 'از کوچهٔ خشتی به سردر کاشی‌کاری‌شده برس.',
  },
  {
    id: 'dolat', name: 'باغ دولت‌آباد', x: -2.4, z: -10.6, tx: 0.7, tz: -10.4, color: '#78936c', icon: '✿',
    fact: 'بادگیر بلند باغ دولت‌آباد، نمونه‌ای مشهور از خنک‌سازی طبیعی در معماری کویری است.',
    goal: 'بادگیر باغ و جوی باریک آب را پیدا کن.',
  },
  {
    id: 'bazaar', name: 'بازار خان', x: 0.1, z: -16.8, tx: 2.8, tz: -16.4, color: C.clay, icon: '✧',
    fact: 'بازارهای سرپوشیدهٔ یزد بخشی از شبکهٔ کوچه‌ها و گذرهای تاریخی شهرند.',
    goal: 'از زیر طاق بازار خان عبور کن و نشان را بردار.',
  },
  {
    id: 'fire', name: 'آتشکدهٔ زرتشتیان', x: 0.8, z: -23.2, tx: -2, tz: -23.1, color: '#bc7040', icon: '♨',
    fact: 'آتشکدهٔ یزد خانهٔ آتشی است که در روایت‌های محلی، بیش از ۱۵۰۰ سال نگهداری شده است.',
    goal: 'آخرین نشان را کنار آتشکده پیدا کن.',
  },
];

function addLandmarks() {
  addFacade(2.5, 0.1, 8.6, 7.4, 'square', '#b5794c');
  addFacade(-2.1, -6.9, 6.7, 9.2, 'mosque', '#b37a55');
  addWindcatcher(-2.4, -12.5, 9.3, 2.5, 212);
  addFacade(0.1, -18.7, 7.5, 5.2, 'market', '#a96e48');
  addFacade(0.8, -24.8, 5.4, 5.3, 'fire', '#b78052');
  // Twin minarets at the mosque, and a modest dome over the fire temple.
  for (const x of [-4.7, 0.5]) {
    const tower = prismFold([[-0.58, 0], [0.58, 0], [0.58, -0.9], [-0.58, -0.9]], {
      paper: H.paper, seed: 238 + Math.round((x + 5) * 10), h: 7.4, roof: 'pyramid', roofH: 1.7,
      paints: { wall: [plain(C.tile, C.plaster, 'tiles'), plain(C.blue, C.brass, 'tiles')], roof: plain(C.tile, C.plaster, 'tiles') },
      print: H.cardOpts(x, -6.9),
    });
    H.popup(null, null, { node: tower, height: 9.2, x, z: -6.9, solid: 0.55, level: true });
  }
  const fireDome = H.dome(0.8, -25.3, {
    r: 2.3, h: 1.8, n: 5,
    paint: [plain('#a97852', C.plaster, 'tiles'), plain('#c18d5f', C.brass, 'roof')],
    scale: 1,
  });
  for (const layer of fireDome) layer.group.position.y += 5.2;
  // The garden is framed by planted beds, a water channel, and small date palms.
  for (const [x, z] of [[-4.6, -8.9], [-4.2, -12.3], [4.1, -9.0], [4.5, -12.1]]) palm(x, z, 0.78 + rnd() * 0.12);
}

function makeHero() {
  const group = new THREE.Group();
  const frontBack = (pts, paint, seed) => makeCard(pts, {
    ...H.cardOpts(4.5, 9), paint, seed, thickness: 0.075, back: 'mirror',
  });
  const bodyPaint = (coat) => (P) => {
    P.gradient(coat, P2.shade(coat, -0.24), 0.25);
    P.layer([[-0.33, 0.2], [0.33, 0.2], [0.28, 1.25], [-0.28, 1.25]], '#426d6d', { lip: 0.8, depth: 0.65 });
    P.marks('dot', { color: C.brass, alpha: 0.9, size: 0.075, density: 0.16 });
    P.innerShade(C.ink, { alpha: 0.26, blurPx: 5 });
  };
  const torso = outline((g, ink) => {
    g.fillStyle = ink('#8a5e43'); D.poly(g, [[-0.42, 0.12], [0.42, 0.12], [0.35, 1.24], [0.24, 1.45], [-0.24, 1.45], [-0.35, 1.24]]);
    g.fillStyle = ink(C.tile); D.poly(g, [[-0.28, 1.22], [0.28, 1.22], [0.2, 0.4], [-0.2, 0.4]]);
    g.fillStyle = ink(C.brass); D.rect(g, -0.32, 0.22, 0.64, 0.16, 0.05);
    g.fillStyle = ink('#9b6742'); D.rect(g, -0.06, 0.3, 0.12, 0.48, 0.04);
  }, { w: 1.1, h: 1.5, name: 'traveller coat' });
  const legs = outline((g, ink) => {
    g.fillStyle = ink('#554a3b'); D.rect(g, -0.29, 0.12, 0.23, 0.78, 0.08); D.rect(g, 0.06, 0.12, 0.23, 0.78, 0.08);
    g.fillStyle = ink('#79523a'); D.rect(g, -0.33, 0, 0.32, 0.2, 0.07); D.rect(g, 0.02, 0, 0.32, 0.2, 0.07);
  }, { w: 0.85, h: 1.0, name: 'traveller trousers' });
  const head = outline((g, ink) => {
    g.fillStyle = ink('#e0b98b'); D.ell(g, 0, 0.48, 0.35, 0.4);
    g.fillStyle = ink('#503829'); D.ell(g, -0.12, 0.48, 0.035, 0.055); D.ell(g, 0.12, 0.48, 0.035, 0.055);
    g.fillStyle = ink('#8b5634'); D.rect(g, -0.2, 0.3, 0.4, 0.05, 0.02);
  }, { w: 0.86, h: 0.95, name: 'traveller face' });
  const turban = outline((g, ink) => {
    g.fillStyle = ink('#bd8749'); D.ell(g, 0, 0.29, 0.49, 0.27);
    g.fillStyle = ink(C.plaster); D.rect(g, -0.52, 0.08, 1.04, 0.13, 0.06);
    g.fillStyle = ink(C.tile); D.rect(g, -0.38, 0.29, 0.76, 0.09, 0.04);
  }, { w: 1.12, h: 0.68, name: 'traveller turban' });
  const arm = (side) => outline((g, ink) => {
    g.fillStyle = ink('#9d6d49'); D.rect(g, -0.12, 0.08, 0.24, 0.72, 0.1);
    g.fillStyle = ink('#e0b98b'); D.ell(g, 0, 0.09, 0.14, 0.13);
    g.fillStyle = ink(C.tile); D.rect(g, -0.14, 0.56, 0.28, 0.16, 0.05);
  }, { w: 0.4, h: 0.92, name: `traveller arm ${side}` });
  const pack = outline((g, ink) => {
    g.fillStyle = ink('#ae7746'); D.rect(g, -0.25, 0.08, 0.5, 0.72, 0.12);
    g.fillStyle = ink('#754631'); for (let y = 0.22; y < 0.7; y += 0.18) D.rect(g, -0.22, y, 0.44, 0.05, 0.03);
    g.fillStyle = ink(C.brass); D.ell(g, 0, 0.66, 0.09, 0.09);
  }, { w: 0.7, h: 0.9, name: 'woven travel pack' });
  const add = (piece, x, y, z, seed, rotation = 0, paint = piece[1]) => {
    const mesh = frontBack(piece[0], paint, seed);
    mesh.position.set(x, y, z); mesh.rotation.y = rotation; group.add(mesh);
    return mesh;
  };
  add(legs, 0, 0, 0.01, 501);
  add(torso, 0, 0.78, 0.08, 502, 0, bodyPaint('#a66a45'));
  add(head, 0, 2.14, 0.11, 503);
  add(turban, 0, 2.84, 0.13, 504);
  add(pack, 0, 0.94, -0.2, 505, Math.PI, plain('#a7794a', C.brass, 'tiles'));
  add(arm('right'), -0.58, 1.2, 0.07, 506);
  add(arm('left'), 0.58, 1.2, 0.07, 507);
  // Narrow profile cards add real thickness without crossing the face or the coat.
  const profile = outline((g, ink) => {
    g.fillStyle = ink('#83583f'); D.rect(g, -0.16, 0.12, 0.32, 1.28, 0.1);
    g.fillStyle = ink('#d6ac7d'); D.ell(g, 0, 1.75, 0.26, 0.34);
    g.fillStyle = ink(C.tile); D.rect(g, -0.18, 1.47, 0.36, 0.12, 0.05);
  }, { w: 0.6, h: 2.15, name: 'traveller side profile' });
  const profileMesh = frontBack(profile[0], plain('#956442', C.plaster), 508);
  profileMesh.position.set(0, 0.58, -0.36); profileMesh.rotation.y = Math.PI / 2; group.add(profileMesh);
  group.userData.stride = (walked, gait) => {
    group.position.y = Math.abs(Math.sin(walked * 2.2)) * 0.035 * gait;
  };
  return group;
}

function makeKeepsake(stop, seed) {
  const pts = P2.shape.mound(P2.rng(seed), { w: 1.45, h: 1.65, lobes: 7, depth: 0.15 });
  const paint = (P) => {
    P.gradient(stop.color, P2.shade(stop.color, -0.3), 0.35);
    P.layer(P2.shape.ngon(8, 0.58).map(([x, y]) => [x, y + 0.68]), C.plaster, { depth: 0.65, lip: 0.8 });
    P.marks('dot', { color: C.brass, alpha: 0.9, size: 0.12, density: 0.24, region: { x0: -0.6, x1: 0.6, y0: 0.6, y1: 1.25 } });
  };
  const handle = H.popup(pts, paint, { x: stop.tx, z: stop.tz, sway: 0.05, scale: 1.05, order: 0.3, solid: 0 });
  handle.group.position.y = 0.06;
  return handle;
}

function buildStreet() {
  addLandmarks();
  const buildings = [
    [-8.8, 8, 31, { w: 5.2, d: 4, h: 3.6, tower: true, color: '#b77f50' }],
    [10.5, 7, 32, { w: 5.8, d: 4.4, h: 3.2, tower: true, color: '#bf8b5a' }],
    [-10.2, -1.5, 34, { w: 5.4, d: 4, h: 3.8, color: '#a9744e' }],
    [9.4, -3.2, 37, { w: 5.3, d: 4, h: 3.5, tower: true, color: '#bc8b5c' }],
    [-10.7, -9.2, 40, { w: 4.8, d: 4, h: 3.2, tower: true, color: '#b27d54' }],
    [9.1, -13.8, 43, { w: 5.4, d: 4.2, h: 3.7, color: '#bd8a58' }],
    [-9.2, -19.2, 46, { w: 5.1, d: 4.1, h: 3.5, tower: true, color: '#b07a4d' }],
    [10.4, -22.2, 49, { w: 5.6, d: 4, h: 3.3, color: '#c18e5d' }],
  ];
  for (const [x, z, seed, opts] of buildings) addHouse(x, z, seed, opts);
  for (const [x, z, s] of [
    [-14, 3, 1.2], [14, 1, 1], [-13, -5, 1], [13, -8, 1.2],
    [-7, -12, 0.8], [7, -15, 0.9], [-12, -16, 1.1], [14, -20, 1],
    [-7, -24, 1.2], [10, -27, 0.9],
  ]) palm(x, z, s);
  for (let i = 0; i < 14; i++) {
    const z = 9 - i * 2.35 + (rnd() - 0.5) * 0.8;
    const side = i % 2 ? 1 : -1;
    const x = pathX(z) + side * (4.8 + rnd() * 2.6);
    addShrub(x, z, 720 + i);
    if (i % 3 === 0) H.popup(pot[0], pot[1], { x: x + side * 0.8, z: z + 0.6, scale: 0.85 + rnd() * 0.25, yaw: rnd() * 0.3, res: 0.8 });
  }
  for (const z of [6.8, 0.4, -5.8, -14.1, -20.8]) {
    const x = pathX(z) + (z % 2 ? -3.8 : 3.8);
    H.popup(sign[0], sign[1], { x, z, scale: 0.9, yaw: -0.12, solid: 0.25 });
  }
  for (const z of [-2.4, -13, -19.6]) {
    const x = pathX(z) + (z > -10 ? 3.4 : -3.4);
    H.popup(lampCard[0], lampCard[1], { x, z, sway: 0.06, scale: 0.85, solid: 0.2 });
    H.lamp(x, 2.4, z, 0.4, 7);
  }
}

function buildStops() {
  const tokens = [];
  for (const [i, stop] of stops.entries()) {
    H.spots[stop.id] = [stop.x, stop.z];
    tokens.push(makeKeepsake(stop, 900 + i));
  }
  return tokens;
}

buildStreet();
const heroNode = makeHero();
const heroStart = [pathX(9) + 1.9, 9];
const hero = H.popup(null, null, { node: heroNode, height: 3.2, x: heroStart[0], z: heroStart[1], scale: 1, sway: 0.025 });
H.setHero(hero, { stride: heroNode.userData.stride, step: 0.85 });
const tokens = buildStops();

const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: 3.2, seed: 1904, wind: [0.7, 0.25], box: { w: 20, d: 20, h: 5 } });
life.motes({ count: 32, colors: ['#f1d8a7', '#dfc18d'], size: [0.025, 0.045], speed: [0.08, 0.18], height: [0.2, 2.4], near: 4 });
life.flyers({ count: 5, colors: [C.brass, '#dca978'], size: 0.13, roam: 0.42, height: [1.4, 2.4], anchors: [[-2.5, -10], [2.5, -11], [-1, -8]], cut: 'wing', day: 1, night: 0.1 });
life.flock({ size: 4, every: 28, cross: 11, height: 3.2, span: 8, colors: ['#745842', '#eee0be'], day: 0.8, night: 0.25 });
life.reset(H.target);
H.onStep((t, dt) => life.update(dt, H.target));
H.onRestart(() => life.reset(H.target));

const progress = document.getElementById('progress');
const marks = document.getElementById('progressMarks');
const goal = document.getElementById('goal');
const toast = document.getElementById('toast');
const intro = document.getElementById('intro');
const finish = document.getElementById('finish');
const faDigits = (n) => String(n).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]);
const collected = new Set();
let activeStop = 0, uiTime = 0, toastTimer = 0, toastHideAt = -1;

for (let i = 0; i < stops.length; i++) {
  const mark = document.createElement('span');
  mark.className = 'progress-mark';
  mark.setAttribute('aria-label', stops[i].name);
  marks.append(mark);
}
const progressMarks = [...marks.children];
const showToast = (title, text, tag = 'یادگاری تازه') => {
  toast.querySelector('strong').textContent = title;
  toast.querySelector('p').textContent = text;
  toast.querySelector('.toast-tag').textContent = tag;
  toast.classList.add('visible');
  toastHideAt = uiTime + 6;
};
const updateGoal = () => {
  const next = stops[activeStop];
  if (next) goal.innerHTML = `مقصد بعدی: <b>${next.name}</b><br>${next.goal}`;
};
updateGoal();
progress.textContent = `۰ از ${faDigits(stops.length)} یادگاری`;

H.onStep((t, dt) => {
  uiTime = t;
  const pos = hero.group.position;
  const next = stops[activeStop];
  if (next && Math.hypot(pos.x - next.tx, pos.z - next.tz) < 2.2) {
    collected.add(next.id);
    tokens[activeStop].group.visible = false;
    progressMarks[activeStop].classList.add('done');
    activeStop++;
    progress.textContent = `${faDigits(collected.size)} از ${faDigits(stops.length)} یادگاری`;
    showToast(next.name, next.fact);
    updateGoal();
    if (activeStop === stops.length) {
      toastTimer = window.setTimeout(() => finish.classList.remove('off'), 1700);
    }
  }
  if (toastHideAt > 0 && t > toastHideAt && activeStop < stops.length) {
    toast.classList.remove('visible');
    toastHideAt = -1;
  }
});

document.getElementById('startButton').addEventListener('click', () => {
  intro.classList.add('off');
  showToast('گردش شروع شد', 'راه خشتی را دنبال کن؛ نشان بعدی کنار میدان امیرچخماق است.', 'به یزد خوش آمدی');
});
document.getElementById('againButton').addEventListener('click', () => {
  window.clearTimeout(toastTimer);
  window.location.reload();
});
for (const button of document.querySelectorAll('#touchPad button')) {
  const code = button.dataset.code;
  const send = (type) => window.dispatchEvent(new KeyboardEvent(type, { code, bubbles: true, cancelable: true }));
  button.addEventListener('pointerdown', (event) => { event.preventDefault(); button.setPointerCapture(event.pointerId); send('keydown'); });
  button.addEventListener('pointerup', () => send('keyup'));
  button.addEventListener('pointercancel', () => send('keyup'));
  button.addEventListener('lostpointercapture', () => send('keyup'));
}

H.start();
