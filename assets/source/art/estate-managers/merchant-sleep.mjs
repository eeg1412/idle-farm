import { drawManager } from './model.mjs';

function quad(m, a, b, c, d, color) {
  m.triangle(a, b, c, color);
  m.triangle(a, c, d, color);
}

function cushionRing([z, width, bottom, crown]) {
  const height = crown - bottom;
  return [
    [-width * 0.78, bottom, z], [width * 0.78, bottom, z],
    [width, bottom + height * 0.30, z], [width * 0.93, bottom + height * 0.78, z],
    [width * 0.68, crown, z], [-width * 0.68, crown, z],
    [-width * 0.93, bottom + height * 0.78, z], [-width, bottom + height * 0.30, z],
  ];
}

function stitchSurface(m, sections, colors) {
  const rings = sections.map(cushionRing);
  for (let r = 1; r < rings.length; r++) {
    const previous = rings[r - 1];
    const next = rings[r];
    for (let i = 0; i < previous.length; i++) {
      const j = (i + 1) % previous.length;
      const color = colors[i];
      quad(m, previous[i], previous[j], next[j], next[i], Array.isArray(color) ? color[(r - 1) % color.length] : color);
    }
  }
  for (const end of [rings[0], rings.at(-1)]) {
    for (let i = 1; i < end.length - 1; i++) m.triangle(end[0], end[i], end[i + 1], colors[0]);
  }
  return rings;
}

const radians = degrees => degrees * Math.PI / 180;
const add = (a, b) => a.map((value, axis) => value + b[axis]);
const subtract = (a, b) => a.map((value, axis) => value - b[axis]);
const times = (v, amount) => v.map(value => value * amount);
const dot = (a, b) => a.reduce((sum, value, axis) => sum + value * b[axis], 0);
const cross = ([x, y, z], [a, b, c]) => [y * c - z * b, z * a - x * c, x * b - y * a];
const norm = v => Math.hypot(...v);
const unit = v => times(v, 1 / Math.max(0.00001, norm(v)));
const mix = (a, b, weight) => a + (b - a) * weight;
const blend = (a, b, weight) => a.map((value, axis) => mix(value, b[axis], weight));
const smooth = t => t * t * (3 - 2 * t);
const clamp = (n, low = 0, high = 1) => Math.max(low, Math.min(high, n));

function mappedInk(m, point, lidColor) {
  return {
    litByScene: m.litByScene,
    box(x, y, z, w, h, d, paint) {
      const sides = [[w, 0, 0], [0, h, 0], [0, 0, d]];
      const center = [x, y + h / 2, z];
      for (let axis = 0; axis < 3; axis++) {
        const a = sides[(axis + 1) % 3];
        const b = sides[(axis + 2) % 3];
        for (const direction of [-1, 1]) {
          const origin = add(add(add(center, times(sides[axis], direction / 2)), times(a, -0.5)), times(b, -0.5));
          const corners = [origin, add(origin, a), add(add(origin, a), b), add(origin, b)].map(point);
          if (direction < 0) corners.reverse();
          quad(m, ...corners, paint);
        }
      }
    },
    rock(x, y, z, width, height, depth, paint) {
      const turns = 8;
      const rings = [2.26, 1.48, 0.68].map((ring, band) =>
        Array.from({ length: turns }, (_, index) => {
          const angle = (index + 0.18 * (band % 2)) * Math.PI * 2 / turns;
          return point([x + Math.cos(angle) * width * Math.sin(ring), y + height * Math.cos(ring),
            z + Math.sin(angle) * depth * Math.sin(ring)]);
        }));
      const bottom = point([x, y - height, z]);
      const top = point([x, y + height, z]);
      for (let i = 0; i < turns; i++) {
        const next = (i + 1) % turns;
        m.triangle(bottom, rings[0][i], rings[0][next], paint);
        for (let ring = 1; ring < rings.length; ring++) {
          quad(m, rings[ring - 1][i], rings[ring][i], rings[ring][next], rings[ring - 1][next], paint);
        }
        m.triangle(rings[2][i], top, rings[2][next], paint);
      }
    },
    triangle(a, b, c, paint) { m.triangle(point(a), point(b), point(c), paint); },
    beam(a, b, width, paint) { m.beam(point(a), point(b), width, paint); },
    face(origin, right, up, width, height, paint) {
      const target = point(origin);
      m.face(target, subtract(point(add(origin, right)), target), subtract(point(add(origin, up)), target),
        width, height, lidColor == null ? paint :
          (x, y) => (x >= 1 && x <= 5 && y === (x === 1 || x === 5 ? 1 : 2)) ? lidColor : null);
    },
  };
}

// Two-bone pose mapping preserves the existing parts and their palette. Knees
// and elbows bend toward their own poles while the ankle and wrist hit their
// authored contact points.
function limbJoint(start, end, upperLength, lowerLength, pole) {
  const span = subtract(end, start);
  const distance = clamp(norm(span), 0.001, upperLength + lowerLength - 0.001);
  const direction = unit(span);
  const side = unit(subtract(pole, times(direction, dot(pole, direction))));
  const offset = (distance ** 2 + upperLength ** 2 - lowerLength ** 2) / (2 * distance);
  return add(add(start, times(direction, offset)),
    times(side, Math.sqrt(Math.max(0, upperLength ** 2 - offset ** 2))));
}

function bonePoint(source, end, target, targetEnd, right) {
  const axis = unit(subtract(end, source));
  const side = unit(subtract([1, 0, 0], times(axis, axis[0])));
  const depth = cross(side, axis);
  const targetAxis = unit(subtract(targetEnd, target));
  const targetSide = unit(subtract(right, times(targetAxis, dot(right, targetAxis))));
  const targetDepth = cross(targetSide, targetAxis);
  const axialScale = norm(subtract(targetEnd, target)) / norm(subtract(end, source));
  return point => {
    const offset = subtract(point, source);
    return add(add(add(target, times(targetSide, dot(offset, side))),
      times(targetAxis, dot(offset, axis) * axialScale)), times(targetDepth, dot(offset, depth)));
  };
}

function posedLimb(sourceStart, sourceJoint, sourceTip, start, end, right, pole, blendWidth) {
  const joint = limbJoint(start, end, norm(subtract(sourceJoint, sourceStart)), norm(subtract(sourceTip, sourceJoint)), pole);
  const upper = bonePoint(sourceStart, sourceJoint, start, joint, right);
  const lower = bonePoint(sourceJoint, sourceTip, joint, end, right);
  return point => {
    const amount = clamp(0.5 + (point[1] - sourceJoint[1]) / blendWidth);
    if (amount === 0) return lower(point);
    if (amount === 1) return upper(point);
    return blend(lower(point), upper(point), smooth(amount));
  };
}

const hipAnchor = [0, 1.62, 0];
const neckAnchor = [0, 2.95, 0];
const hatAnchor = [0, 4.66, -0.09];
const parkedHat = [1.57, 0.20, 1.80];

const standing = {
  hip: hipAnchor, yaw: 0, tilt: 0, nod: 0, footL: [-0.377, 0.15, 0.05], footR: [0.377, 0.15, 0.05],
  brace: 0, hat: 0, mat: 0, cover: 0, closed: false,
};
const sleeping = {
  hip: [0, 0.92, -0.87], yaw: 180, tilt: -90, nod: 0, footL: [0.38, 0.92, -2.34], footR: [-0.38, 0.92, -2.34],
  brace: 0, hat: 1, mat: 1, cover: 1, closed: true,
};

// Entry and waking use separately timed poses. The left hand follows the
// ground brace longer when pushing back up than when lowering the body.
const entry = [
  [0, standing],
  [0.13, { ...standing, hip: [-0.48, 1.46, -0.14], yaw: 35, tilt: 12, nod: 15,
    footL: [-0.88, 0.16, -0.09], footR: [-0.14, 0.31, 0.11], mat: 0.18 }],
  [0.28, { ...standing, hip: [-0.61, 1.34, -0.39], yaw: 108, tilt: 16, nod: 9,
    footL: [-1.02, 0.15, -0.48], footR: [-0.15, 0.16, -0.70], hat: 0.24, mat: 0.65 }],
  [0.41, { ...standing, hip: [-0.24, 1.09, -0.71], yaw: 166, tilt: 15, nod: 12,
    footL: [0.23, 0.15, -1.15], footR: [-0.75, 0.15, -1.18], brace: 0.36, hat: 0.58, mat: 1 }],
  [0.57, { ...sleeping, hip: [-0.04, 0.86, -0.92], tilt: -13, nod: 10,
    footL: [0.44, 0.15, -1.59], footR: [-0.45, 0.15, -1.65], brace: 1, hat: 1, cover: 0, closed: false }],
  [0.73, { ...sleeping, hip: [0, 0.89, -0.87], tilt: -67, nod: 13,
    footL: [0.42, 0.51, -2.08], footR: [-0.41, 0.59, -2.14], brace: 0.54, cover: 0.12, closed: false }],
  [0.86, { ...sleeping, tilt: -87, nod: 3, footL: [0.38, 0.89, -2.32], footR: [-0.38, 0.91, -2.36],
    cover: 0.6, closed: false }],
  [1, sleeping],
];
const wake = [
  [0, sleeping],
  [0.14, { ...sleeping, nod: 4, cover: 0.52, closed: false }],
  [0.26, { ...sleeping, hip: [0.10, 0.91, -0.87], tilt: -68, nod: 16, brace: 0.58,
    footL: [0.43, 0.69, -2.20], footR: [-0.41, 0.53, -1.94], cover: 0 }],
  [0.41, { ...sleeping, hip: [-0.02, 0.86, -0.93], tilt: -19, yaw: 172, nod: 12, brace: 1,
    footL: [0.48, 0.15, -1.54], footR: [-0.55, 0.15, -1.43], cover: 0, closed: false }],
  [0.58, { ...standing, hip: [-0.36, 1.06, -0.68], yaw: 145, tilt: 28, nod: 14,
    footL: [0.06, 0.15, -1.21], footR: [-0.82, 0.15, -0.96], brace: 0.57, mat: 0.8, hat: 0.66 }],
  [0.73, { ...standing, hip: [-0.66, 1.34, -0.32], yaw: 80, tilt: 14, nod: 4,
    footL: [-0.97, 0.15, -0.61], footR: [-0.34, 0.26, -0.11], brace: 0.24, mat: 0.37, hat: 0.29 }],
  [0.88, { ...standing, hip: [-0.33, 1.52, -0.05], yaw: 23, tilt: 4,
    footL: [-0.64, 0.15, -0.10], footR: [0.23, 0.19, 0.06], mat: 0.02 }],
  [1, standing],
];

function samplePose(keys, progress) {
  const next = keys.findIndex(([time]) => progress < time);
  if (next === -1) return keys.at(-1)[1];
  const [start, from] = keys[next - 1];
  const [end, to] = keys[next];
  const weight = smooth((progress - start) / (end - start));
  return Object.fromEntries(Object.keys(from).map(name => {
    const a = from[name];
    const b = to[name];
    return [name, Array.isArray(a) ? blend(a, b, weight) : typeof a === 'boolean' ? (weight < 0.5 ? a : b) : mix(a, b, weight)];
  }));
}

function drawPosedMerchant(m, profile, pose) {
  const yaw = radians(pose.yaw);
  const tilt = radians(pose.tilt);
  const forward = [Math.sin(yaw), 0, Math.cos(yaw)];
  const right = [Math.cos(yaw), 0, -Math.sin(yaw)];
  const basis = angle => ({
    up: add(times(forward, Math.sin(angle)), [0, Math.cos(angle), 0]),
    front: add(times(forward, Math.cos(angle)), [0, -Math.sin(angle), 0]),
  });
  const rigidPoint = (source, target, orientation) => point => {
    const [x, y, z] = subtract(point, source);
    return add(add(add(target, times(right, x)), times(orientation.up, y)), times(orientation.front, z));
  };
  const torso = rigidPoint(hipAnchor, pose.hip, basis(tilt));
  const head = rigidPoint(neckAnchor, torso(neckAnchor), basis(tilt + radians(pose.nod)));
  const hatCenter = blend(head(hatAnchor), parkedHat, pose.hat);
  const headwear = point => {
    const planted = add(parkedHat, subtract(point, hatAnchor));
    return add(hatCenter, blend(subtract(head(point), head(hatAnchor)), subtract(planted, parkedHat), pose.hat));
  };

  drawManager(m, profile, null, (part, side, shoulder) => {
    if (part === 'torso') return mappedInk(m, torso);
    if (part === 'head') return mappedInk(m, head, pose.closed ? profile.hair : undefined);
    if (part === 'headwear') return mappedInk(m, headwear);
    if (part === 'leg') {
      const start = [side * 0.328, 1.62, 0];
      const knee = [side * 0.377, 0.93, 0];
      const ankle = [side * 0.377, 0.15, 0.05];
      return mappedInk(m, posedLimb(start, knee, ankle, torso(start), side < 0 ? pose.footL : pose.footR,
        right, add(forward, [0, 0.43, 0]), 0.28));
    }

    const start = [side * (shoulder + 0.12), 2.53, 0.01];
    const elbow = [side * (shoulder + 0.29), 2.20, 0.04];
    const wrist = [side * (shoulder + 0.40), 1.74, 0.095];
    const planted = [side * 1.04, 0.24, pose.hip[2] + 0.46];
    let reach = blend(torso(wrist), planted, pose.brace * (side < 0 ? 1 : 0.72));
    const grip = 4 * pose.hat * (1 - pose.hat);
    if (side > 0 && grip > 0) {
      reach = blend(reach, add(hatCenter, [0, -0.13, -0.14]), grip);
    }
    if (pose.cover > 0 && pose.cover < 1) {
      const quiltGrip = 4 * pose.cover * (1 - pose.cover);
      reach = blend(reach, [side * 0.95, 1.13, quiltTip(pose.cover)], quiltGrip);
    }
    return mappedInk(m, posedLimb(start, elbow, wrist, torso(start), reach, right, times(right, side), 0.25));
  });
}

const matColors = [0x473e32, 0x524637, 0x8f6e4d, 0xa8845d, 0xc5a378, 0xa1815e, 0x88694c, 0x524637];
const pillowColors = [0x80735e, 0x8f816a, 0xb5a884, 0xd2c3a2, 0xe4d4b1, 0xc7be9e, 0xafa081, 0x8a7c63];
const quiltColors = [0x323840, 0x434c4b, 0x53685d, 0x688473, [0x8ba287, 0x829b80], 0x78927a, 0x62806e, 0x434c4b];
const quiltTip = amount => mix(-2.32, 0.44, amount);

function drawRoll(m, z, radius) {
  const circles = [-1.18, 1.18].map(x => Array.from({ length: 12 }, (_, index) => {
    const angle = index * Math.PI / 6;
    return [x, 0.02 + radius * (1 + Math.sin(angle)), z + radius * Math.cos(angle)];
  }));
  const cloth = [0x566c61, 0x637a6a, 0x839a81, 0x9cb094, 0x93a489, 0x84997d,
    0x667c68, 0x4e675a, 0x41574b, 0x45564e, 0x4a5c51, 0x526258];
  for (let i = 0; i < 12; i++) {
    const j = (i + 1) % 12;
    quad(m, circles[0][i], circles[0][j], circles[1][j], circles[1][i], cloth[i]);
    for (const [side, ring] of circles.entries()) {
      m.triangle([ring[0][0], radius + 0.02, z], ring[i], ring[j], cloth[(i + side + 3) % 12]);
    }
  }
  for (const x of [-0.75, 0.75]) {
    for (let i = 0; i < 12; i++) {
      const angle = i * Math.PI / 6;
      const next = (i + 1) * Math.PI / 6;
      const thickness = radius + 0.017;
      m.beam([x, radius + 0.02 + Math.sin(angle) * thickness, z + Math.cos(angle) * thickness],
        [x, radius + 0.02 + Math.sin(next) * thickness, z + Math.cos(next) * thickness], 0.045, 0x9d7650);
    }
  }
}

export function drawPackedMerchantCamp(m) {
  drawRoll(m, 2.12, 0.43);
}

function drawBedding(m, mat, cover) {
  const foot = mix(2.12, -2.75, mat);
  if (mat > 0) {
    const z = value => Math.max(foot, value);
    const sections = [
      [-2.75, 0.72, 0.035, 0.21], [-2.58, 1.24, 0.025, 0.22],
      [2.33, 1.24, 0.025, 0.22], [2.65, 1.04, 0.035, 0.21],
    ].filter(([position], index) => position > foot || index === 0)
      .map(([position, ...shape]) => [z(position), ...shape]);
    stitchSurface(m, sections, matColors);
    const inflate = clamp((mat - 0.08) * 2.2);
    if (inflate > 0.02) {
      stitchSurface(m, [
        [0.65, 0.82, 0.17, 0.39], [1.01, 1.18, 0.16, 0.55],
        [2.05, 1.24, 0.16, 0.62], [2.43, 1.04, 0.17, 0.46],
      ].map(([position, w, bottom, top]) => [position, w, bottom, mix(bottom, top, inflate)]), pillowColors);
    }
  }
  if (mat < 0.995) drawRoll(m, foot, mix(0.43, 0.045, mat));
  if (mat < 0.98) return;

  const tip = quiltTip(cover);
  const quilt = stitchSurface(m, Array.from({ length: 7 }, (_, index) => {
    const part = index / 6;
    const width = index === 0 ? 0.68 : mix(1.00, 1.36, part);
    const lift = index === 0 ? 0 : 4 * cover * (1 - cover) * part * 0.34;
    return [mix(-2.78, tip, part), width, 0.14, mix(0.46, part > 0.14 ? 1.58 : 0.72, cover) + lift];
  }), quiltColors);
  for (const ring of quilt.slice(1, -1)) {
    for (let edge = 3; edge <= 5; edge++) m.beam(ring[edge], ring[edge + 1], 0.044, 0x5b7768);
  }
  const collar = quilt.at(-1);
  for (let edge = 2; edge <= 6; edge++) m.beam(collar[edge], collar[edge + 1], 0.15, 0xd4bf90);
  for (let i = 1; i < quilt.length; i++) m.beam(quilt[i - 1][3], quilt[i][3], 0.057, 0x404a42);
  const [x, y, z] = collar[3];
  m.box(x, y + 0.018, z - 0.12, 0.15, 0.058, 0.13, 0xc99555);
}

export function drawSleepingMerchant(m, profile) {
  drawBedding(m, sleeping.mat, sleeping.cover);
  drawPosedMerchant(m, profile, sleeping);
}

export function drawMerchantBedTransition(m, profile, sequence, progress) {
  if ((sequence === 'entry' && progress === 1) || (sequence === 'wake' && progress === 0)) {
    drawSleepingMerchant(m, profile);
    return;
  }
  if ((sequence === 'entry' && progress === 0) || (sequence === 'wake' && progress === 1)) {
    drawManager(m, profile);
    drawPackedMerchantCamp(m);
    return;
  }
  const pose = samplePose(sequence === 'entry' ? entry : wake, progress);
  drawBedding(m, pose.mat, pose.cover);
  drawPosedMerchant(m, profile, pose);
}
