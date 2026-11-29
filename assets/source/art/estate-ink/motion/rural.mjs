const turn = 2 * Math.PI;

function shell(m, lower, upper, palette) {
  for (let index = 0; index < lower.length; index += 1) {
    const next = (index + 1) % lower.length;
    const material = palette(index);
    m.triangle(lower[index], lower[next], upper[index], material);
    m.triangle(lower[next], upper[next], upper[index], material);
  }
}

const fleece = 0xf6e2bc;
const honeyFleece = 0xe8cca6;
const umberSkin = 0x67504b;
const hornHoof = 0x3d302d;
const eyeBlack = 0x241c19;

function sheep(m, phase, walking = false) {
  const nod = walking ? 0.10 * (1 - Math.cos(phase * turn)) : (1 - Math.cos(phase * turn)) / 2;
  const angle = nod * 0.58;
  const cosine = Math.cos(angle);
  const sine = Math.sin(angle);
  const head = (x, y, z) => [-0.73 + x * cosine - y * sine, 1.12 + x * sine + y * cosine, z + 0.23];

  const legs = [[-0.26, -0.36, -0.04, 0], [0.49, -0.35, -0.04, 0.75],
    [-0.57, 0.42, -0.08, 0.5], [0.91, 0.34, -0.04, 0.25]];
  for (const [x, z, toe, offset] of legs) {
    const step = (phase + offset) % 1;
    const swing = Math.max(0, (step - 0.62) / 0.38);
    const stride = walking ? 0.68 * (step < 0.62 ? step / 0.62 - 0.5 : Math.cos(swing * Math.PI) / 2) : 0;
    const lift = walking ? 0.19 * Math.sin(swing * Math.PI) : 0;
    const knee = x + 0.052 + stride * 0.52;
    m.beam([x, 0.77, z], [knee, 0.29 + lift * 0.58, z], 0.20, umberSkin);
    m.beam([knee, 0.31 + lift * 0.58, z], [x + toe + stride, 0.12 + lift, z], 0.17, 0x57413b);
    m.rock(x + toe * 1.45 + stride, 0.104 + lift, z, 0.152, 0.106, 0.117, hornHoof);
  }

  m.rock(0.29, 1.06, 0, 1.09, 0.63, 0.64, honeyFleece);
  m.rock(-0.63, 1.12, 0.06, 0.45, 0.56, 0.56, fleece);
  const locks = [
    [-0.61, 1.45, -0.30, 0.41, 0.36, 0.38, fleece],
    [-0.11, 1.54, -0.37, 0.48, 0.32, 0.40, fleece],
    [0.43, 1.59, -0.34, 0.46, 0.33, 0.42, 0xffeac7],
    [0.94, 1.43, -0.27, 0.40, 0.38, 0.41, honeyFleece],
    [-0.43, 1.47, 0.39, 0.45, 0.36, 0.37, 0xffebcb],
    [0.08, 1.57, 0.43, 0.40, 0.34, 0.37, fleece],
    [0.58, 1.48, 0.43, 0.45, 0.36, 0.34, fleece],
    [1.02, 1.37, 0.26, 0.32, 0.39, 0.40, honeyFleece],
    [-0.66, 0.94, 0.39, 0.43, 0.34, 0.35, honeyFleece],
    [-0.21, 1.01, 0.57, 0.44, 0.38, 0.32, fleece],
    [0.28, 1.10, 0.61, 0.44, 0.39, 0.31, 0xf8dfb7],
    [0.81, 0.91, 0.49, 0.40, 0.36, 0.34, honeyFleece],
  ];
  for (const [x, y, z, rx, ry, rz, material] of locks) m.rock(x, y, z, rx, ry, rz, material);
  m.rock(1.27, 1.19, -0.07, 0.19, 0.25, 0.22, fleece);

  m.rock(-0.91, 1.37, 0.08, 0.42, 0.38, 0.42, fleece);
  m.rock(-0.98, 1.18, 0.33, 0.36, 0.34, 0.34, honeyFleece);
  m.rock(...head(-0.19, 0.38, 0.03), 0.36, 0.35, 0.39, fleece);
  m.rock(...head(-0.28, 0.18, 0.14), 0.28, 0.26, 0.31, honeyFleece);
  m.rock(...head(-0.61, 0.43, 0.15), 0.42, 0.40, 0.44, umberSkin);
  m.rock(...head(-0.83, 0.34, 0.24), 0.29, 0.25, 0.33, 0x856b5e);
  m.rock(...head(-1.01, 0.30, 0.24), 0.17, 0.14, 0.20, 0x4d3935);
  const chew = Math.sin(2 * phase * turn) * nod * 0.035;
  m.rock(...head(-0.86, 0.18 + chew, 0.26), 0.24, 0.11, 0.23, 0x614a43);

  for (const side of [-1, 1]) {
    const flick = 0.105 * Math.sin(phase * turn + side * 0.74);
    const root = head(-0.49 + side * 0.16, 0.71, side * 0.23 + 0.07);
    const ear = head(-0.49 + side * 0.37, 0.60 + flick, side * 0.51 + 0.07);
    const tip = head(-0.49 + side * 0.62, 0.52 + flick, side * 0.73 + 0.07);
    const upper = [ear[0] - 0.10, ear[1] + 0.111, ear[2]];
    const lower = [ear[0] + 0.11, ear[1] - 0.112, ear[2] + 0.025];
    m.rock(...ear, 0.22, 0.13, 0.20, 0xc38e74);
    m.triangle(root, upper, tip, 0xefd6b2);
    m.triangle(root, lower, tip, 0xdb9b7d);
    m.triangle(upper, lower, tip, 0xf0ab93);
  }
  m.rock(...head(-0.70, 0.53, 0.59), 0.086, 0.091, 0.049, eyeBlack);
  m.rock(...head(-0.723, 0.56, 0.636), 0.028, 0.029, 0.018, 0xffe6bd);

  for (const [x, y, z, radius, material] of [
    [-0.79, 0.81, 0.02, 0.22, fleece],
    [-0.55, 0.92, 0.09, 0.26, 0xffe9c5],
    [-0.29, 0.82, -0.07, 0.22, honeyFleece],
    [-0.67, 0.79, 0.31, 0.21, 0xffeac8],
    [-0.42, 0.77, 0.30, 0.21, fleece],
  ]) {
    m.rock(...head(x, y, z), radius, radius * 0.90, radius * 0.85, material);
  }
}

const straw = 0xe7ba65;
const strawTips = 0xf3d080;
const cloth = 0x698174;
const clothLight = 0x879b87;
const clothShade = 0x4f655d;

function scarecrow(m, phase) {
  const wind = Math.sin(phase * turn);
  m.box(0, 0, 0.04, 0.135, 2.04, 0.15, 'wood');
  m.beam([0.018, 0.02, 0.123], [0.018, 1.16, 0.123], 0.030, 0xc69056);
  m.beam([-0.96, 1.67, 0.03], [0.96, 1.67, 0.03], 0.135, 'wood');

  const shoulders = [[-0.31, 1.80, 0.21], [0.28, 1.81, 0.21], [0.29, 1.80, -0.19], [-0.31, 1.79, -0.19]];
  const waist = [[-0.31, 1.42, 0.25], [0.29, 1.43, 0.25], [0.29, 1.42, -0.23], [-0.30, 1.43, -0.23]];
  const hem = (x, z, tuck = 0) => [x + wind * 0.052, 1.02 + tuck + x * wind * 0.09, z + wind * x * 0.16];
  const skirt = [hem(-0.45, 0.31), hem(0.43, 0.31), hem(0.40, -0.27), hem(-0.41, -0.27)];
  shell(m, shoulders, waist, (index) => [clothLight, cloth, clothShade, cloth][index]);
  shell(m, waist, skirt, (index) => [cloth, clothShade, 0x465c52, cloth][index]);
  for (const [x, y, material] of [
    [-0.37, 0.03, clothShade], [-0.25, -0.025, clothLight], [-0.10, 0.015, 0x778c79],
    [0.045, -0.027, clothShade], [0.20, 0.018, clothLight], [0.34, -0.022, clothShade],
  ]) {
    m.triangle([x * 0.62, 1.45, 0.263], hem(x - 0.07, 0.322, 0.06), hem(x + 0.065, 0.322, y), material);
  }
  const [patchX, patchY, patchZ] = hem(-0.21, 0.329, 0.16);
  m.face([patchX - 0.098, patchY - 0.027, patchZ], [0.173, -0.043, 0], [0.052, 0.219, -0.046],
    8, 9, (x, y) => (x < 1 || y < 1 || x > 6 || y > 7) ? 0xa78556 : ((x + 2 * y) % 4 === 0 ? 0xcaac73 : 0xd9bd87));

  for (const side of [-1, 1]) {
    const lift = 0.11 * Math.sin(phase * turn + side * 0.45);
    const sleeveRoot = [side * 0.25, 1.68, 0.045];
    const cuff = [side * 0.66, 1.59 + lift, 0.05 + side * wind * 0.135];
    const hand = [side * 0.92, 1.61 + lift * 1.55, 0.08 + side * wind * 0.24];
    m.beam(sleeveRoot, cuff, 0.34, cloth);
    m.beam([side * 0.58, cuff[1] + 0.015, cuff[2]], cuff, 0.365, clothLight);
    m.beam(cuff, hand, 0.114, 'wood');
    m.beam([side * 0.83, hand[1], hand[2]], hand, 0.145, 0xc9974e);
    for (const [i, tilt] of [-0.26, -0.16, -0.055, 0.06, 0.20].entries()) {
      const end = [side * (1.13 + 0.07 * Math.sin(i * 0.79)), hand[1] + tilt + 0.055 * wind, hand[2] + tilt * 0.31];
      m.beam(hand, end, 0.042 - 0.004 * (i % 2), i % 2 === 0 ? straw : strawTips);
    }
  }

  m.rock(0, 2.055, 0.035, 0.35, 0.39, 0.29, 0xc69e62);
  m.rock(-0.005, 1.791, 0.268, 0.10, 0.076, 0.077, strawTips);
  for (const side of [-1, 1]) {
    m.beam([0, 1.794, 0.30], [side * 0.108 + wind * 0.075, 1.50 + side * wind * 0.052, 0.354], 0.054, straw);
  }

  const hatRing = (radius, height, brimFlex) => Array.from({ length: 16 }, (_, index) => {
    const angle = turn * index / 16;
    const x = radius * Math.cos(angle);
    const z = radius * 0.83 * Math.sin(angle);
    const bend = brimFlex * (0.065 * Math.cos(2 * angle) + 0.093 * Math.sin(angle + phase * turn));
    return [x + 0.025 * wind * (height - 1.4), height + x * 0.16 + bend, z + 0.03];
  });
  const outer = hatRing(0.71, 2.291, 1);
  const welt = hatRing(0.69, 2.346, 1);
  const brim = hatRing(0.42, 2.399, 0.15);
  const crownBase = hatRing(0.35, 2.421, 0);
  const ribbon = hatRing(0.338, 2.510, 0);
  const weave = hatRing(0.290, 2.673, 0);
  const crownTop = hatRing(0.20, 2.766, 0);
  const brimShade = hatRing(0.29, 2.297, 0);
  shell(m, brimShade, outer, (index) => index % 3 === 0 ? 0xb48046 : 0x9b6b38);
  shell(m, outer, welt, (index) => index % 4 === 0 ? 0xcf9c52 : strawTips);
  shell(m, welt, brim, (index) => index % 3 === 0 ? 0xdeac5c : straw);
  shell(m, brim, crownBase, () => 0xd8a755);
  shell(m, crownBase, ribbon, () => 0x966138);
  shell(m, ribbon, weave, (index) => index % 3 === 0 ? 0xcd9d52 : straw);
  shell(m, weave, crownTop, (index) => index % 3 === 0 ? straw : strawTips);
  for (let index = 0; index < crownTop.length; index += 1) {
    m.triangle(crownTop[index], crownTop[(index + 1) % crownTop.length], [0.025 * wind, 2.811, 0.03], strawTips);
  }
}

const carpBack = 0x625a3d;
const carpShoulder = 0x907747;
const carpFlank = 0xbd9857;
const carpLowerFlank = 0xd1ae71;
const carpBelly = 0xe2c692;
const carpFinEdge = 0x584231;
const carpFinRay = 0x835c3d;
const carpFinMembrane = 0x9b7048;

// F02 鲤鱼, based on the mature river carp in public/art/fish/animals/F02.webp.
const carpRings = [
  [-1.46, -0.068, 0.057, 0.105],
  [-1.33, -0.034, 0.157, 0.194],
  [-1.12, 0.023, 0.252, 0.245],
  [-0.85, 0.058, 0.344, 0.311],
  [-0.57, 0.064, 0.390, 0.339],
  [-0.29, 0.060, 0.365, 0.330],
  [-0.01, 0.044, 0.309, 0.286],
  [0.26, 0.016, 0.234, 0.220],
  [0.52, -0.009, 0.153, 0.151],
  [0.76, -0.026, 0.092, 0.099],
  [1.00, -0.036, 0.074, 0.075],
];
const carpBands = [carpBack, carpShoulder, carpFlank, carpLowerFlank, carpBelly, carpBelly];

function fin(m, root, leadingTip, tip, trailingTip, ridge) {
  m.triangle(root, leadingTip, ridge, carpFinEdge);
  m.triangle(leadingTip, tip, ridge, carpFinRay);
  m.triangle(ridge, tip, trailingTip, carpFinMembrane);
  m.triangle(root, ridge, trailingTip, carpFinRay);
}

function wake(m, x, z, side, intensity) {
  const water = [0x65a9a6, 0x8abdba, 0xc3e0ce];
  const crest = [];
  const trough = [];
  for (let index = 0; index < 5; index += 1) {
    const t = index / 4;
    const width = Math.sin(t * Math.PI) * (0.16 + intensity * 0.05);
    const curve = side * (t * t - t) * 0.98;
    crest.push([x + 0.74 * (t - 0.5), -0.12 + width * 0.40, z + curve]);
    trough.push([x + 0.74 * (t - 0.5), -0.12, z + curve + side * width]);
  }
  for (let index = 0; index < crest.length - 1; index += 1) {
    const next = index + 1;
    if (next < crest.length - 1) m.triangle(crest[index], trough[next], crest[next], water[index === 1 ? 2 : 1]);
    if (index > 0) m.triangle(crest[index], trough[index], trough[next], water[0]);
  }
}

function carp(m, phase) {
  const wave = phase * turn;
  const spine = (x) => {
    const distance = (x + 1.46) / 2.46;
    return 0.28 * distance * distance * Math.sin(wave - distance * 2.2);
  };
  const sections = carpRings.map(([x, y, radiusY, radiusZ]) => Array.from({ length: 12 }, (_, index) => {
    const angle = turn * index / 12;
    return [x, y + radiusY * Math.cos(angle), spine(x) + radiusZ * Math.sin(angle)];
  }));
  for (let index = 0; index < sections.length - 1; index += 1) {
    shell(m, sections[index], sections[index + 1], (sector) => {
      const band = Math.min(sector, 11 - sector);
      const scaleRow = index > 2 && index < 8 && (index + band) % 2 === 0;
      if (scaleRow && band === 2) return 0xb28d50;
      if (scaleRow && band === 3) return 0xc5a264;
      return carpBands[band];
    });
  }

  for (let index = 0; index < 12; index += 1) {
    m.triangle([-1.50, -0.078, 0], sections[0][index], sections[0][(index + 1) % 12], carpLowerFlank);
  }
  m.rock(-1.451, -0.097, 0, 0.071, 0.034, 0.116, 0x836142);
  m.rock(-1.434, -0.123, 0, 0.070, 0.031, 0.109, carpBelly);
  for (const side of [-1, 1]) {
    const point = (x, y, z) => [x, y, spine(x) + side * z];
    m.rock(...point(-1.22, 0.071, 0.207), 0.085, 0.080, 0.047, 0xd7b472);
    m.rock(...point(-1.235, 0.075, 0.248), 0.056, 0.056, 0.026, eyeBlack);
    m.rock(...point(-1.253, 0.097, 0.268), 0.021, 0.019, 0.013, 0xf6ddad);
    const gill = point(-0.97, 0.006, 0.287);
    m.beam(point(-0.99, 0.135, 0.278), gill, 0.027, 0x886841);
    m.beam(gill, point(-1.02, -0.121, 0.251), 0.027, 0x886841);
    m.beam(point(-1.42, -0.089, 0.116), point(-1.39, -0.188, 0.181), 0.035, 0xb89359);
    m.beam(point(-1.46, -0.103, 0.095), point(-1.49, -0.150, 0.133), 0.024, 0xb89359);
    const paddle = 0.17 * Math.sin(wave + side * 1.22);
    fin(m, point(-0.87, -0.13, 0.23), point(-0.72, -0.24, 0.41 + paddle),
      point(-0.39, -0.37, 0.58 + paddle), point(-0.31, -0.21, 0.40 + paddle),
      point(-0.55, -0.23, 0.42 + paddle));
    fin(m, point(-0.13, -0.21, 0.14), point(0.06, -0.32, 0.28), point(0.31, -0.36, 0.34),
      point(0.33, -0.20, 0.20), point(0.13, -0.26, 0.26));
  }

  const dorsalFlex = 0.07 * Math.sin(wave - 0.8);
  const dorsalRoot = [-0.81, 0.394, spine(-0.81)];
  const dorsalPeak = [-0.53, 0.615, spine(-0.53) + dorsalFlex];
  const dorsalRidge = [-0.29, 0.423, spine(-0.29) + dorsalFlex * 0.38];
  const dorsalEnd = [0.65, 0.111, spine(0.65)];
  m.triangle(dorsalRoot, dorsalPeak, dorsalRidge, carpFinRay);
  m.triangle(dorsalPeak, [0.01, 0.506, spine(0.01) + dorsalFlex], dorsalRidge, carpFinMembrane);
  m.triangle(dorsalRidge, [0.01, 0.506, spine(0.01) + dorsalFlex], dorsalEnd, carpFinRay);
  m.triangle(dorsalRidge, dorsalEnd, [0.06, 0.320, spine(0.06)], carpFinEdge);
  fin(m, [0.39, -0.190, spine(0.39)], [0.48, -0.303, spine(0.48)], [0.63, -0.327, spine(0.63)],
    [0.77, -0.117, spine(0.77)], [0.56, -0.226, spine(0.56)]);

  const tailRoot = spine(1);
  const turnTail = 0.31 * Math.sin(wave - 2.95);
  const tail = (x, y, z) => [x, y, tailRoot + z + (x - 1) * turnTail];
  const caudalRoot = sections[sections.length - 1].map((_, index) => {
    const angle = turn * index / 12;
    return tail(1.17, -0.036 + 0.058 * Math.cos(angle), 0.045 * Math.sin(angle));
  });
  shell(m, sections[sections.length - 1], caudalRoot, (sector) => carpBands[Math.min(sector, 11 - sector)]);
  for (let index = 0; index < caudalRoot.length; index += 1) {
    m.triangle(caudalRoot[index], caudalRoot[(index + 1) % caudalRoot.length], tail(1.33, -0.035, 0), carpFinRay);
  }
  const fork = tail(1.43, -0.035, 0.014);
  fin(m, tail(1.07, -0.035, 0), tail(1.34, 0.195, -0.081), tail(1.74, 0.340, -0.131),
    fork, tail(1.43, 0.097, -0.037));
  fin(m, tail(1.07, -0.035, 0), tail(1.36, -0.256, 0.108), tail(1.73, -0.367, 0.170),
    fork, tail(1.43, -0.156, 0.096));

  wake(m, 0.47 + 0.085 * Math.sin(wave), -0.75, 1, Math.sin(wave));
  wake(m, 0.36 + 0.065 * Math.cos(wave), 0.74, -1, Math.cos(wave));
}

export const models = {
  livestock: { frames: 8, anchor: [0.083, 0, 0.38], yaw: -0.17, draw: sheep,
    walkFrames: 8, drawWalk: (m, phase) => sheep(m, phase, true) },
  field: { frames: 8, anchor: [0, 0, 0.04], draw: scarecrow },
  fish: { frames: 8, anchor: [0, 0, 0], draw: carp },
};
