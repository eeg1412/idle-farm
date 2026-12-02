import { drawTaskManager } from './tasks-female.mjs';

const ink = 0x252331;
const cream = 0xf3e2c6;
const paper = 0xffedd9;
const gold = 0xe8ae62;
const darkWood = 0x4d3440;

function blend(from, to, ratio) {
  const channels = [16, 8, 0].map(shift => {
    const a = (from >> shift) & 255;
    const b = (to >> shift) & 255;
    return Math.round(a + (b - a) * ratio) << shift;
  });
  return channels[0] | channels[1] | channels[2];
}

const darken = (color, amount = 0.28) => blend(color, ink, amount);
const lighten = (color, amount = 0.24) => blend(color, paper, amount);

function polygon(m, points, color) {
  for (let i = 1; i + 1 < points.length; i++) m.triangle(points[0], points[i], points[i + 1], color);
}

function front(m, z, points, color) {
  polygon(m, points.map(([x, y]) => [x, y, z]), color);
}

function outline(m, points, width, color) {
  for (let i = 1; i < points.length; i++) m.beam(points[i - 1], points[i], width, color);
}

function loft(m, layers, color, lit = lighten(color), shade = darken(color)) {
  const rings = layers.map(([y, w, d, x = 0, z = 0, bevel = 0.25]) => {
    const a = w * (1 - bevel);
    const b = d * (1 - bevel);
    return [
      [x - a, y, z + d], [x + a, y, z + d], [x + w, y, z + b], [x + w, y, z - b],
      [x + a, y, z - d], [x - a, y, z - d], [x - w, y, z - b], [x - w, y, z + b],
    ];
  });
  const materials = [color, shade, shade, shade, darken(shade), lit, lit, lit];
  polygon(m, rings[0].slice().reverse(), m.litByScene ? color : shade);
  polygon(m, rings.at(-1), m.litByScene ? color : lit);
  for (let l = 1; l < rings.length; l++) {
    const lower = rings[l - 1];
    const upper = rings[l];
    for (let i = 0; i < lower.length; i++) {
      const j = (i + 1) % lower.length;
      polygon(m, [lower[i], lower[j], upper[j], upper[i]], m.litByScene ? color : materials[i]);
    }
  }
}

function drawBoots(p, walk, part) {
  const boot = p.outfit === 'uniform' ? 0x3c3946 : p.outfit === 'work' ? 0x6e5146 : 0x63404a;
  const pants = darken(p.cloth, 0.47);
  for (const direction of [-1, 1]) {
    const m = part('leg', direction);
    const x = direction * 0.377;
    const toe = direction * walk.forward * 0.57;
    const lift = Math.max(0, direction * walk.up) * 0.30;
    const knee = toe * 0.31;
    const bootHeight = p.outfit === 'work' ? 0.64 : 0.54;
    loft(m, [[0.012 + lift, 0.27, 0.40, x, toe + 0.15], [0.145 + lift, 0.29, 0.42, x, toe + 0.15]], ink, darkWood);
    loft(m, [[0.145 + lift, 0.28, 0.41, x, toe + 0.15], [0.35 + lift, 0.23, 0.31, x, toe + 0.09], [bootHeight + lift, 0.215, 0.25, x, toe]], boot);
    loft(m, [[bootHeight + lift - 0.06, 0.222, 0.245, x, toe], [0.93 + lift * 0.28, 0.24, 0.25, x, knee], [1.62, 0.31, 0.35, x * 0.87, 0]], pants);
    m.box(x - 0.025, 0.175 + lift, 0.56 + toe, 0.23, 0.062, 0.024, lighten(boot));
    m.box(x, bootHeight - 0.11 + lift, 0.253 + toe, 0.33, 0.072, 0.041, darken(boot));
    m.box(x + direction * 0.072, bootHeight - 0.095 + lift, 0.28 + toe, 0.088, 0.064, 0.03, p.trim);
  }
}

const coatSkirts = new Set(['coat', 'dress', 'cape']);

function drawOutfit(m, p, shoulder, female) {
  const { cloth, trim, accent, outfit } = p;
  const shade = darken(cloth);
  const lit = lighten(cloth);
  const tunic = outfit === 'vest' || outfit === 'apron' ? cream : cloth;
  const fullSkirt = outfit === 'dress' || (outfit === 'cape' && female);
  const hem = fullSkirt ? 1.05 : outfit === 'coat' ? 1.15 : 1.49;
  const flare = fullSkirt ? 0.93 : outfit === 'coat' ? 0.80 : 0.67;
  loft(m, [[hem, flare * 0.98, 0.44], [hem + 0.12, flare, 0.48], [1.84, 0.59, 0.39]], shade, lit);
  loft(m, [[hem + 0.10, flare * 0.95, 0.456], [1.84, 0.61, 0.41]], cloth, lit);
  loft(m, [[1.66, 0.62, 0.41], [2.35, shoulder, 0.44], [2.73, shoulder, 0.38], [2.96, 0.33, 0.30]], tunic);
  m.box(0, 2.84, 0.00, 0.45, 0.37, 0.47, p.skin);
  if (coatSkirts.has(outfit)) {
    m.beam([-flare * 0.68, hem + 0.125, 0.465], [flare * 0.68, hem + 0.125, 0.465], 0.068, trim);
    front(m, 0.479, [[-0.47, hem + 0.12], [-0.21, hem + 0.12], [-0.31, 1.65]], lit);
  }
  if (outfit === 'vest' || outfit === 'coat' || outfit === 'uniform') {
    front(m, 0.461, [[-0.49, 1.74], [-0.43, 2.78], [-0.26, 2.86], [-0.12, 2.50], [-0.06, 1.74]], lit);
    front(m, 0.463, [[0.06, 1.74], [0.12, 2.50], [0.26, 2.86], [0.43, 2.78], [0.49, 1.74]], shade);
    front(m, 0.477, [[-0.33, 2.80], [-0.19, 2.88], [0.02, 2.52], [-0.22, 2.57]], trim);
    front(m, 0.479, [[0.33, 2.80], [0.19, 2.88], [0.03, 2.52], [0.22, 2.57]], darken(trim, 0.29));
    for (const y of [1.93, 2.17, 2.41]) m.box(0.04, y, 0.477, 0.092, 0.092, 0.039, trim);
  }
  if (outfit === 'apron' || outfit === 'work') {
    const bib = outfit === 'apron' ? accent : shade;
    front(m, 0.486, [[-0.58, 1.49], [0.58, 1.49], [0.44, 2.47], [-0.42, 2.47]], bib);
    m.beam([-0.28, 2.47, 0.498], [-0.46, 2.84, 0.408], 0.094, trim);
    m.beam([0.28, 2.47, 0.498], [0.46, 2.84, 0.408], 0.094, darken(trim));
    m.box(0.17, 1.64, 0.497, 0.41, 0.28, 0.025, darken(bib));
    m.box(0.17, 1.87, 0.521, 0.40, 0.067, 0.022, lighten(bib));
  }
  if (outfit === 'cape') {
    loft(m, [[1.16, flare + 0.06, 0.14, 0, -0.45], [2.51, shoulder + 0.11, 0.22, 0, -0.29], [2.92, 0.48, 0.19, 0, -0.18]], shade, lit);
    for (const d of [-1, 1]) {
      const points = [[d * 0.21, 2.95, 0.32], [d * 0.70, 2.89, 0.18], [d * 1.05, 2.63, 0.19], [d * 0.64, 2.37, 0.47], [d * 0.29, 2.67, 0.48]];
      polygon(m, points, d < 0 ? lit : shade);
      outline(m, points.slice(2), 0.075, trim);
    }
  }
  if (outfit === 'dress' || outfit === 'cape') {
    front(m, 0.494, [[-0.40, 2.80], [-0.07, 2.71], [-0.10, 2.55], [-0.38, 2.58]], accent);
    front(m, 0.494, [[0.40, 2.80], [0.07, 2.71], [0.10, 2.55], [0.38, 2.58]], darken(accent));
    m.rock(0, 2.69, 0.54, 0.13, 0.13, 0.05, trim);
    m.rock(0, 2.70, 0.584, 0.073, 0.071, 0.026, lighten(accent));
  }
  m.box(0, 1.65, 0.463, 1.08, 0.113, 0.085, darkWood);
  m.box(0, 1.63, 0.518, 0.245, 0.152, 0.036, trim);
  m.box(0, 1.673, 0.54, 0.139, 0.066, 0.024, darkWood);
}

const waveAngles = { 'Wave 1': -0.06, 'Wave 2': 0.34, 'Wave 3': 0.79 };
export const merchantWavePhases = Object.freeze(Object.keys(waveAngles));

function armRing(center, angle, radius, depth) {
  const right = [Math.cos(angle), -Math.sin(angle)];
  return Array.from({ length: 8 }, (_, i) => {
    const corner = Math.PI / 8 + i * Math.PI / 4;
    const side = Math.cos(corner) * radius;
    return [center[0] + right[0] * side, center[1] + right[1] * side, center[2] - depth * Math.sin(corner)];
  });
}

function armSolid(m, rings, color) {
  polygon(m, [...rings[0]].reverse(), color);
  for (let i = 1; i < rings.length; i++) {
    const previous = rings[i - 1];
    const current = rings[i];
    for (let corner = 0; corner < current.length; corner++) {
      const next = (corner + 1) % current.length;
      polygon(m, [previous[corner], previous[next], current[next], current[corner]], color);
    }
  }
  polygon(m, rings.at(-1), color);
}

// The cuff, palm and thumb follow the forearm line given by `along` at `angle`.
function drawMerchantWaveHand(m, along, angle, wrist, { cuff, skin }) {
  armSolid(m, [wrist, armRing(along(1.07, 0.83), angle, 0.197, 0.165)], cuff);

  // The palm faces forward and the thumb opens toward the figure.
  armSolid(m, [armRing(along(1.05, 0.84), angle, 0.123, 0.120),
    armRing(along(1.23, 0.88), angle, 0.198, 0.132), armRing(along(1.49, 0.88), angle, 0.169, 0.100),
    armRing(along(1.55, 0.88), angle, 0.101, 0.068)], skin);
  const [thumbX, thumbY, thumbZ] = along(1.22, 0.94);
  m.rock(thumbX - 0.148 * Math.cos(angle), thumbY + 0.148 * Math.sin(angle), thumbZ,
    0.102, 0.124, 0.090, lighten(skin));
}

export function drawMerchantWaveArm(m, shoulder, phase, { sleeve, cuff, skin }) {
  const angle = waveAngles[phase];
  const elbowX = shoulder + 0.93;
  const elbowY = 3.03;
  const along = (distance, depth) => [elbowX + Math.sin(angle) * distance, elbowY + Math.cos(angle) * distance, depth];
  const raisedStart = [shoulder + 0.11, 2.53, 0.017];
  const elbow = along(0, 0.45);
  const bend = armRing(elbow, (1.02 + angle) / 2, 0.248, 0.23);
  const wrist = armRing(along(0.94, 0.79), angle, 0.188, 0.167);
  m.rock(...raisedStart, 0.314, 0.314, 0.326, sleeve);
  armSolid(m, [armRing(raisedStart, 1.02, 0.282, 0.293), bend, wrist], sleeve);
  drawMerchantWaveHand(m, along, angle, wrist, { cuff, skin });
}

// Wave pivot in model and GLB coordinates (no axis swap or scale on export): +x figure's right, +y up, +z front.
const waveElbowDepth = 0.45;
export function merchantWaveElbow(shoulder) {
  return [shoulder + 0.93, 3.03, waveElbowDepth];
}

const waveUpperBend = (1.02 + (waveAngles['Wave 1'] + waveAngles['Wave 3']) / 2) / 2;

// Shoulder and upper sleeve up to the elbow ring, fixed at the middle wave angle. Absolute coordinates.
export function drawMerchantWaveUpper(m, shoulder, { sleeve }) {
  const raisedStart = [shoulder + 0.11, 2.53, 0.017];
  const bend = armRing(merchantWaveElbow(shoulder), waveUpperBend, 0.248, 0.23);
  m.rock(...raisedStart, 0.314, 0.314, 0.326, sleeve);
  armSolid(m, [armRing(raisedStart, 1.02, 0.282, 0.293), bend], sleeve);
}

// Forearm sleeve, cuff, palm and thumb at angle 0, relative to merchantWaveElbow(shoulder).
// The sleeve starts slightly behind the pivot and an elbow knob covers the joint for every wave angle.
export function drawMerchantWaveForearm(m, shoulder, { sleeve, cuff, skin }) {
  const along = (distance, depth) => [0, distance, depth - waveElbowDepth];
  const wrist = armRing(along(0.94, 0.79), 0, 0.188, 0.167);
  m.rock(...along(0, waveElbowDepth), 0.215, 0.215, 0.195, sleeve);
  armSolid(m, [armRing(along(-0.07, 0.425), 0, 0.248, 0.23), wrist], sleeve);
  drawMerchantWaveHand(m, along, 0, wrist, { cuff, skin });
}

// Quaternion [x, y, z, w] for the `Wave forearm` node. The source turns the forearm from +y toward +x,
// which is a rotation of -angle about +z in GLB space.
export function merchantWaveForearmRotation(angle) {
  return [0, 0, -Math.sin(angle / 2), Math.cos(angle / 2)];
}

// One wave: rise to the high angle, swing back and forth once, then return to rest.
const waveKeys = [
  [0, waveAngles['Wave 1']], [1 / 3, waveAngles['Wave 3']], [1 / 2, waveAngles['Wave 2']],
  [2 / 3, waveAngles['Wave 3']], [1, waveAngles['Wave 1']],
];
export function merchantWaveAngleAt(progress) {
  const t = Math.min(1, Math.max(0, Number.isFinite(progress) ? progress : 0));
  let index = 1;
  while (index < waveKeys.length - 1 && t > waveKeys[index][0]) index++;
  const [startTime, from] = waveKeys[index - 1];
  const [endTime, to] = waveKeys[index];
  const eased = (1 - Math.cos(Math.PI * (t - startTime) / (endTime - startTime))) / 2;
  return from + (to - from) * eased;
}

function drawArms(p, walk, shoulder, part) {
  const sleeve = sleeveColor(p);
  for (const direction of [-1, 1]) {
    const m = part('arm', direction, shoulder);
    if (walk.wave && direction === 1) {
      drawMerchantWaveArm(m, shoulder, walk.wave, { sleeve, cuff: p.trim, skin: p.skin });
      continue;
    }
    const reaching = walk.reach && direction === 1;
    const x = direction * (shoulder + (reaching ? 0.30 : 0.40));
    const z = reaching ? 1.08 : direction * -walk.forward * 0.47 + 0.095;
    const y = reaching ? 2.23 : 1.74 + Math.abs(walk.up) * 0.035;
    m.rock(direction * (shoulder + 0.12), 2.53, 0.01, 0.32, 0.37, 0.34, sleeve);
    m.rock(direction * (shoulder + 0.29), 2.24, z * 0.41, 0.27, reaching ? 0.27 : 0.38, reaching ? 0.35 : 0.28, sleeve);
    m.rock(x - direction * 0.105, y + 0.16, z * 0.84, 0.23, 0.26, 0.23, lighten(sleeve));
    m.rock(x - direction * 0.04, y + (reaching ? 0.055 : 0.13), z - (reaching ? 0.095 : 0.018), 0.191, 0.139, 0.174, p.trim);
    m.rock(x, y, z, 0.166, reaching ? 0.135 : 0.191, reaching ? 0.217 : 0.159, p.skin);
    m.rock(x - direction * 0.105, y + (reaching ? 0.085 : -0.020), z + 0.086, 0.083, 0.092, 0.091, lighten(p.skin));
  }
}

function drawHead(m, p, female, headwear) {
  const { skin, hair, hairLight, hairStyle, trim, accent } = p;
  const shade = darken(hair, 0.44);
  const skinLit = lighten(skin, 0.27);
  const skinShade = blend(skin, 0x9d555d, 0.30);
  const long = ['bob', 'long', 'bun', 'braid', 'curly'].includes(hairStyle);
  const base = long ? 3.15 : 3.52;
  loft(m, [[base, 0.66, 0.46, 0, -0.12], [base + 0.24, 1.03, 0.67, 0, -0.11], [4.28, 1.09, 0.77, 0, -0.12], [4.73, 0.95, 0.66, 0, -0.14], [4.97, 0.56, 0.46, 0, -0.17]], hair, hairLight, shade);
  loft(m, [[3.05, 0.39, 0.46, 0, 0.15], [3.21, female ? 0.65 : 0.72, 0.60, 0, 0.13], [3.43, 0.88, 0.68, 0, 0.12, 0.20], [4.17, 0.88, 0.68, 0, 0.12, 0.20], [4.45, 0.70, 0.58, 0, 0.11], [4.59, 0.50, 0.46, 0, 0.09]], skinLit, skin, skinShade);
  for (const direction of [-1, 1]) {
    m.rock(direction * 0.91, 3.68, 0.40, 0.172, 0.204, 0.14, direction < 0 ? skin : skinShade);
    if (long) {
      const y = hairStyle === 'bob' ? 3.53 : 3.59;
      m.rock(direction * 0.94, y, 0.36, 0.251, 0.49, 0.34, hair);
      m.beam([direction * 1.04, y + 0.28, 0.605], [direction * 0.96, y - 0.22, 0.654], 0.068, direction < 0 ? hairLight : shade);
    }
  }
  if (hairStyle === 'long') {
    loft(m, [[2.40, 0.79, 0.22, 0, -0.41], [3.05, 1.02, 0.29, 0, -0.36], [4.06, 1.02, 0.42, 0, -0.31]], hair, hairLight, shade);
    m.rock(-0.93, 3.03, 0.03, 0.22, 0.59, 0.27, hairLight);
    m.rock(0.94, 3.04, -0.08, 0.23, 0.60, 0.25, shade);
  }
  if (hairStyle === 'bun') {
    m.rock(0.31, 4.67, -0.57, 0.54, 0.49, 0.50, shade);
    m.rock(0.54, 4.83, -0.63, 0.44, 0.40, 0.38, hairLight);
    m.beam([0.72, 4.76, -0.26], [0.99, 4.83, -0.38], 0.093, accent);
  }
  if (hairStyle === 'braid') {
    for (const [i, y] of [3.36, 3.11, 2.88, 2.67, 2.48].entries()) {
      const x = 0.98 + (i % 2) * 0.104;
      const radius = 0.23 - i * 0.024;
      m.rock(x, y, 0.51 + i * 0.036, radius, 0.224 - i * 0.01, radius, i % 2 ? hairLight : hair);
    }
    m.box(1.035, 2.42, 0.67, 0.23, 0.097, 0.23, trim);
  }
  if (hairStyle === 'curly') {
    for (const [x, y, z, r] of [[-0.76, 4.56, 0.43, 0.36], [-0.33, 4.75, 0.53, 0.34], [0.14, 4.78, 0.51, 0.31], [0.58, 4.68, 0.41, 0.37], [0.89, 4.37, 0.36, 0.30], [-0.99, 4.22, 0.35, 0.27]]) {
      m.rock(x, y, z, r, r, r * 0.84, x < 0.30 ? hairLight : hair);
    }
  }
  const ridge = [hairStyle === 'swept' ? -0.49 : 0.14, 4.68, 0.84];
  const tip = [hairStyle === 'swept' ? 0.57 : -0.04, hairStyle === 'swept' ? 4.12 : 4.09, 0.833];
  const left = [-0.93, 4.21, 0.69];
  const right = [0.92, 4.20, 0.68];
  const middle = [-0.42, 4.20, 0.833];
  m.triangle(left, [-0.60, 4.65, 0.71], ridge, hairLight);
  m.triangle(left, ridge, middle, hair);
  m.triangle(middle, ridge, tip, hairLight);
  m.triangle(tip, ridge, [0.48, 4.39, 0.827], hair);
  m.triangle(ridge, [0.78, 4.57, 0.66], right, hair);
  m.triangle(ridge, right, [0.48, 4.39, 0.827], shade);
  if (long) {
    m.triangle(left, middle, [-0.77, 3.78, 0.77], hair);
    m.triangle(right, [0.48, 4.39, 0.827], [0.78, 3.78, 0.77], shade);
  }
  m.beam([-0.58, 4.46, 0.80], [-0.34, 4.56, 0.841], 0.058, lighten(hairLight));
  drawFace(m, p, female, shade, skinShade);
  drawHeadwear(headwear, p);
  if (p.goggles) drawGoggles(m);
  if (p.headTie) drawHeadTie(m);
}

const eyes = ['.DDDDD.', 'DwppwD.', '.wpPw..', '..Pp...'];

function drawFace(m, p, female, hairShade, skinShade) {
  const iris = p.eye ?? 0xba824d;
  const pixels = { D: hairShade, w: 0xffefe0, p: darken(iris, 0.63), P: iris };
  for (const direction of [-1, 1]) {
    const x = direction * 0.382;
    const width = female ? 0.48 : 0.47;
    m.face([x - width / 2, 3.55, 0.818], [width, 0, 0], [0, female ? 0.35 : 0.30, 0], 7, 4,
      (u, v) => pixels[eyes[v][direction > 0 ? 6 - u : u]] ?? null);
    const y = female ? 3.976 : 3.941;
    m.beam([x - 0.17, y - direction * (p.brow ? 0.065 : 0.033), 0.831], [x + 0.15, y + direction * (p.brow ? 0.050 : 0.028), 0.831], p.brow ? 0.084 : 0.047, hairShade);
    if (female) m.box(direction * 0.61, 3.47, 0.81, 0.165, 0.058, 0.016, skinShade);
    if (p.glasses) {
      const frame = p.trim;
      const ring = [[x - 0.21, 3.91, 0.852], [x + 0.19, 3.91, 0.852], [x + 0.28, 3.80, 0.853], [x + 0.25, 3.57, 0.86], [x + 0.14, 3.48, 0.861], [x - 0.12, 3.48, 0.861], [x - 0.27, 3.59, 0.855], [x - 0.27, 3.78, 0.852], [x - 0.21, 3.91, 0.852]];
      outline(m, ring, 0.048, darken(frame, 0.16));
      m.beam(ring[0], ring[1], 0.054, lighten(frame));
    }
  }
  if (p.glasses) m.beam([-0.113, 3.74, 0.856], [0.113, 3.74, 0.856], 0.056, p.trim);
  m.box(0, 3.47, 0.817, 0.13, 0.074, 0.052, skinShade);
  if (p.facialHair || p.hairStyle === 'beard') {
    front(m, 0.803, [[-0.65, 3.54], [-0.43, 3.43], [-0.30, 3.26], [0.30, 3.26], [0.43, 3.43], [0.65, 3.53], [0.56, 3.22], [0.24, 3.03], [-0.24, 3.03], [-0.56, 3.22]], p.hair);
    m.rock(-0.14, 3.405, 0.834, 0.19, 0.068, 0.045, hairShade);
    m.rock(0.14, 3.405, 0.834, 0.19, 0.068, 0.045, hairShade);
    m.box(-0.10, 3.18, 0.808, 0.17, 0.06, 0.016, p.hairLight);
  } else {
    outline(m, [[-0.134, 3.36, 0.81], [-0.046, 3.306, 0.814], [0.055, 3.306, 0.814], [0.127, 3.36, 0.81]], 0.045, 0x9d5960);
  }
}

function drawHeadwear(m, { hat, cloth, trim, accent, hatColor }) {
  if (hat === 'none') return;
  const tone = hatColor ?? cloth;
  const shaded = darken(tone);
  const lit = lighten(tone);
  if (hat === 'beret') {
    loft(m, [[4.53, 0.96, 0.61, -0.14, -0.18], [4.72, 1.16, 0.71, -0.21, -0.16], [4.98, 1.09, 0.68, -0.21, -0.19], [5.23, 0.74, 0.51, -0.28, -0.26]], tone, lit, shaded);
    outline(m, [[-1.23, 4.64, 0.19], [-0.88, 4.80, 0.53], [-0.11, 4.83, 0.53], [0.48, 4.72, 0.36]], 0.085, trim);
    m.rock(-0.99, 4.69, 0.491, 0.155, 0.14, 0.049, trim);
    return;
  }
  if (hat === 'hood' || hat === 'kerchief') {
    const hood = hat === 'hood';
    loft(m, [[hood ? 3.22 : 4.62, hood ? 0.98 : 1.11, 0.47, 0, -0.44], [4.77, 1.14, 0.74, 0, -0.20], [5.07, 0.91, 0.61, 0, -0.19], [5.20, 0.56, 0.43, 0, -0.23]], hood ? shaded : hatColor ?? accent, lit);
    outline(m, [[-1.03, hood ? 3.43 : 4.26, 0.39], [-1.05, 4.46, 0.50], [-0.69, 4.79, 0.53], [0.60, 4.81, 0.51], [1.04, 4.48, 0.46], [1.03, hood ? 3.45 : 4.26, 0.40]], 0.112, trim);
    if (!hood) {
      m.rock(-0.98, 4.42, -0.18, 0.19, 0.16, 0.15, lit);
      front(m, -0.19, [[-0.98, 4.47], [-1.44, 4.37], [-1.40, 4.11], [-1.12, 4.24]], accent);
    }
    return;
  }
  const wide = hat === 'wide';
  const helmet = hat === 'helmet';
  const main = hatColor ?? (wide ? blend(trim, 0xc49059, 0.45) : helmet ? blend(cloth, 0x8b9d9e, 0.44) : cloth);
  const brim = wide ? 1.48 : 1.13;
  loft(m, [[4.52, brim, wide ? 0.93 : 0.78, 0, 0.035], [4.64, brim, wide ? 0.96 : 0.84, 0, 0.034], [4.70, brim * 0.95, wide ? 0.90 : 0.84, 0, 0.035]], darken(main), main);
  loft(m, [[4.64, 1.03, 0.68, 0, -0.14], [4.94, 0.96, 0.65, 0, -0.15], [5.21, 0.73, 0.55, 0, -0.15], [5.31, 0.46, 0.37, 0, -0.17]], main);
  loft(m, [[4.69, 1.045, 0.69, 0, -0.14], [4.83, 1.023, 0.674, 0, -0.14]], helmet ? darken(main) : accent, trim);
  if (helmet) {
    m.rock(0, 4.95, 0.566, 0.23, 0.23, 0.11, ink);
    m.rock(0, 4.957, 0.651, 0.156, 0.151, 0.061, trim);
    m.box(-0.04, 4.99, 0.709, 0.10, 0.063, 0.018, paper);
  } else if (!wide) {
    m.rock(0, 4.82, 0.553, 0.143, 0.15, 0.055, trim);
  }
}

function drawGoggles(m) {
  const strap = 0x553941;
  const rim = 0xb77c48;
  outline(m, [[-0.95, 4.27, -0.43], [-1.08, 4.25, 0.18], [-0.88, 4.24, 0.63], [-0.57, 4.25, 0.83], [0.57, 4.25, 0.83], [0.88, 4.24, 0.63], [1.08, 4.25, 0.18], [0.95, 4.27, -0.43]], 0.116, strap);
  m.beam([-0.16, 4.245, 0.915], [0.16, 4.245, 0.915], 0.102, rim);
  for (const side of [-1, 1]) {
    const x = 0.335 * side;
    m.rock(x, 4.252, 0.861, 0.302, 0.205, 0.116, strap);
    m.rock(x, 4.263, 0.938, 0.266, 0.177, 0.074, side < 0 ? 0xd99c5d : rim);
    m.rock(x, 4.263, 0.997, 0.184, 0.122, 0.042, side < 0 ? 0x4f818c : 0x3f5c73);
    m.box(x - 0.055, 4.283, 1.036, 0.14, 0.076, 0.019, side < 0 ? 0xbacfc0 : 0x7aadb2);
  }
}

function drawHeadTie(m) {
  const green = 0x526c4e;
  const bright = 0x92a565;
  const knot = [-1.04, 4.40, 0.36];
  polygon(m, [knot, [-1.37, 4.43, 0.34], [-1.32, 4.25, 0.39], [-1.13, 4.29, 0.37]], bright);
  polygon(m, [knot, [-1.30, 4.22, 0.35], [-1.33, 3.96, 0.37], [-1.11, 4.11, 0.40]], green);
  polygon(m, [knot, [-1.13, 4.20, 0.43], [-1.09, 4.03, 0.43], [-0.94, 4.23, 0.39]], darken(green));
  m.rock(...knot, 0.179, 0.149, 0.123, green);
  m.rock(-1.065, 4.44, 0.464, 0.114, 0.078, 0.042, bright);
}

function resolveManager(profile) {
  const female = profile.id?.endsWith('-female') ?? false;
  const p = {
    skin: 0xe4aa8f, hair: 0x6c4142, hairStyle: female ? 'bob' : 'short',
    cloth: 0x415e72, trim: gold, accent: 0xa65652, hat: 'none', outfit: 'coat',
    ...profile,
    hairLight: profile.hairLight ?? lighten(profile.hair ?? 0x6c4142, 0.25),
  };
  return { female, p, shoulder: female ? 0.63 : 0.73 };
}

function sleeveColor(p) {
  const whiteSleeves = p.outfit === 'apron' || p.outfit === 'cape' || p.outfit === 'vest';
  return whiteSleeves ? cream : lighten(p.cloth, 0.17);
}

// Shoulder width and colors that drawMerchantWaveUpper / drawMerchantWaveForearm need for a merchant profile.
export function merchantWaveArm(profile) {
  const { p, shoulder } = resolveManager(profile);
  return { shoulder, colors: { sleeve: sleeveColor(p), cuff: p.trim, skin: p.skin } };
}

// The `Wave 1` stance without the waving (direction 1) arm.
export function drawMerchantWaveBase(m, profile) {
  const skip = { litByScene: m.litByScene, rock() {}, triangle() {}, beam() {}, box() {} };
  drawManager(m, profile, 'Wave 1', (name, direction) => (name === 'arm' && direction === 1 ? skip : m));
}

export function drawManager(m, profile, phase = null, part = () => m) {
  if (profile.id === 'tasks-female') {
    drawTaskManager(m, 'final', phase, 'roam');
    return;
  }
  const { female, p, shoulder } = resolveManager(profile);
  const angle = typeof phase === 'number' ? Math.PI * 2 * phase : 0;
  const walk = {
    forward: typeof phase === 'number' ? Math.cos(angle) : 0,
    up: Math.sin(angle),
    reach: phase === 'reach',
    wave: merchantWavePhases.includes(phase) ? phase : null,
  };
  drawBoots(p, walk, part);
  drawOutfit(part('torso'), p, shoulder, female);
  drawArms(p, walk, shoulder, part);
  drawHead(part('head'), p, female, part('headwear'));
}
