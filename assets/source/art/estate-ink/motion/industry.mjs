import { mineRailGauge, mineTravel } from '../scenes/mine-track.mjs';
import {
  warehouseBlockDrop, warehouseChainBase, warehouseChainPitch, warehouseHookDrop, warehouseWinchAt,
} from './live-poses.mjs';

const turn = Math.PI * 2;
const bronze = 0xbb7b3e;
const brass = 0xdfa84e;
const iron = 0x4f4945;
const ironLight = 0x939089;
const timber = 0xa56736;
const darkTimber = 0x633e29;

function quad(m, a, b, c, d, material) {
  m.triangle(a, b, c, material);
  m.triangle(b, d, c, material);
}

const polarXY = (x, y) => (angle, radius, z) => [x + Math.cos(angle) * radius, y + Math.sin(angle) * radius, z];
const polarYZ = (y, z) => (angle, radius, x) => [x, y + Math.cos(angle) * radius, z + Math.sin(angle) * radius];

function rim(m, point, { inner = 0, outer, back, front, phase = 0, count, face, edge, innerEdge = edge }) {
  for (let index = 0; index < count; index += 1) {
    const angle = phase + turn * index / count;
    const next = phase + turn * (index + 1) / count;
    const a = point(angle, outer, back);
    const b = point(next, outer, back);
    const c = point(angle, outer, front);
    const d = point(next, outer, front);
    const shade = face[index % face.length];
    quad(m, a, b, c, d, edge[index % edge.length]);
    if (inner) {
      const e = point(angle, inner, back);
      const f = point(next, inner, back);
      const g = point(angle, inner, front);
      const h = point(next, inner, front);
      quad(m, a, b, e, f, shade);
      quad(m, c, d, g, h, shade);
      quad(m, e, f, g, h, innerEdge[index % innerEdge.length]);
    } else {
      m.triangle(a, b, point(angle, 0, back), shade);
      m.triangle(c, d, point(angle, 0, front), shade);
    }
  }
}

const railGauge = mineRailGauge;
const cartRim = 0.285;
const mineOre = [
  [-0.63, 0.82, -0.35, 0.27, 0.21, 0x5c6060],
  [-0.36, 0.88, -0.84, 0.32, 0.27, 0xa76532],
  [-0.06, 1.08, -0.80, 0.35, 0.27, 0xc38936],
  [0.16, 0.89, -0.34, 0.30, 0.24, 0x697274],
  [0.48, 0.91, -0.90, 0.35, 0.27, 0x777d78],
  [0.62, 0.85, -0.47, 0.27, 0.21, 0x56605f],
  [0.28, 1.20, -0.65, 0.26, 0.22, 0x9b7139],
  [-0.47, 1.12, -0.58, 0.23, 0.23, 0xcc9032],
  [-0.22, 1.36, -0.67, 0.21, 0.18, 0xcf9840],
];

function cartWheel(m, x, z, side, angle) {
  const wheel = polarXY(x, cartRim, z);
  const front = side * 0.057;
  rim(m, wheel, {
    inner: 0.185, outer: cartRim, back: -front, front, phase: angle, count: 14,
    face: [0x706053, 0x7c6857], edge: [0x3e3835, iron], innerEdge: [0x4e3c32],
  });
  rim(m, wheel, {
    inner: 0.222, outer: 0.255, back: front, front: front * 1.22, phase: angle, count: 14,
    face: [0x989085, 0x80766e], edge: [iron],
  });
  for (let index = 0; index < 3; index += 1) {
    const spoke = angle + turn * index / 3;
    m.beam(wheel(spoke, 0.06, 0), wheel(spoke, 0.197, 0), 0.073, darkTimber);
    m.beam(wheel(spoke, 0.07, front * 0.77), wheel(spoke, 0.185, front * 0.77), 0.037,
      index === 0 ? brass : bronze);
  }
  rim(m, wheel, {
    outer: 0.093, back: -front, front: front * 1.54, phase: angle, count: 8,
    face: [bronze], edge: [darkTimber],
  });
  const [hx, hy, hz] = wheel(angle, 0.018, front * 1.65);
  m.rock(hx, hy, hz, 0.041, 0.041, 0.026, brass);
}

function cartBody(m) {
  const center = -railGauge / 2;
  const bottom = [[-0.78, 0.48, -0.15], [0.78, 0.48, -0.15], [-0.78, 0.48, -1.21], [0.78, 0.48, -1.21]];
  const top = [[-1.06, 0.99, 0.05], [1.06, 0.99, 0.05], [-1.06, 0.99, -1.41], [1.06, 0.99, -1.41]];
  m.box(0, 0.405, center, 1.68, 0.15, 1.12, darkTimber);
  m.box(0, 0.53, center, 1.58, 0.08, 1.08, 0x564238);
  for (const [a, b, material] of [[0, 1, timber], [1, 3, 0x8e582e], [3, 2, 0x85512d], [2, 0, 0xb17641]]) {
    quad(m, bottom[a], bottom[b], top[a], top[b], material);
    m.beam(top[a], top[b], 0.108, iron);
    m.beam(top[a].map((value, i) => value + (i === 1 ? 0.043 : 0)),
      top[b].map((value, i) => value + (i === 1 ? 0.043 : 0)), 0.049, 0xb48a60);
    m.beam(bottom[a], top[a], 0.105, 0x62483a);
    for (const proportion of [0.30, 0.63]) {
      const along = (lower, upper) => lower.map((value, i) => value + (upper[i] - value) * proportion);
      m.beam(along(bottom[a], top[a]), along(bottom[b], top[b]), 0.037, darkTimber);
    }
    for (const spacing of [0.12, 0.5, 0.88]) {
      const [x, y, z] = top[a].map((value, i) => value + (top[b][i] - value) * spacing);
      m.rock(x, y + 0.053, z, 0.033, 0.021, 0.033, brass);
    }
  }
  for (const x of [-0.56, 0.56]) {
    m.box(x, 0.48, 0.017, 0.108, 0.51, 0.095, iron);
    m.rock(x, 0.89, 0.068, 0.036, 0.036, 0.023, bronze);
  }
}

function cartLoad(m) {
  for (const [index, [x, y, z, width, height, color]] of mineOre.entries()) {
    m.rock(x, y, z, width, height, width * 0.85, color);
    if (index === 1 || index === 2 || index === 7 || index === 8) {
      m.rock(x - width * 0.22, y + height * 0.63, z + width * 0.40,
        width * 0.24, height * 0.24, width * 0.21, 0xf0b94d);
    }
  }
}

const mineAxles = [-0.64, 0.64].map(x => ({
  draw: m => m.beam([x, cartRim, -railGauge], [x, cartRim, 0], 0.12, iron),
  wheels: [[0, 1], [-railGauge, -1]].map(([z, side]) => ({
    center: [x, cartRim, z],
    draw: (m, roll = 0) => cartWheel(m, x, z, side, roll),
  })),
}));

function cartCoupler(m) {
  m.beam([-1.02, 0.47, -0.68], [1.03, 0.47, -0.68], 0.10, iron);
}

function mineCart(m, phase) {
  cartBody(m);
  const roll = -phase * mineTravel / cartRim;
  for (const axle of mineAxles) {
    axle.draw(m);
    for (const wheel of axle.wheels) wheel.draw(m, roll);
  }
  cartCoupler(m);
}

function loadedMineCart(m, phase) {
  mineCart(m, phase);
  cartLoad(m);
}

export const mineLiveParts = Object.freeze({
  chassis(m) {
    cartBody(m);
    for (const axle of mineAxles) axle.draw(m);
    cartCoupler(m);
  },
  cargo: cartLoad,
  wheels: mineAxles.flatMap(({ wheels }) => wheels),
  rollRadians: -mineTravel / cartRim,
});

function waterWheel(m, phase) {
  const wheel = polarXY(0, 0);
  const spin = -turn * phase;
  for (const z of [-0.33, 0]) {
    rim(m, wheel, {
      inner: 0.80, outer: 1.01, back: z - 0.047, front: z + 0.05, phase: spin, count: 24,
      face: [0xaa703b, 0xb77e42, 0x905a34], edge: [darkTimber, 0x754c32], innerEdge: [0x745037],
    });
    rim(m, wheel, {
      inner: 0.967, outer: 1.014, back: z + 0.042, front: z + 0.064, phase: spin, count: 24,
      face: [0xd49a54, 0xb47c41, 0xc99152], edge: [0x795338],
    });
    for (let index = 0; index < 8; index += 1) {
      const angle = spin + turn * index / 8;
      m.beam(wheel(angle, 0.12, z), wheel(angle, 0.89, z), 0.12, 'wood');
      m.beam(wheel(angle, 0.27, z + 0.053), wheel(angle, 0.78, z + 0.053), 0.043, 0xbf844b);
      m.beam(wheel(angle - 0.067, 0.9, z + 0.071), wheel(angle + 0.067, 0.9, z + 0.071),
        0.077, index === 1 ? 0x75817a : darkTimber);
      const [x, y, depth] = wheel(angle, 0.905, z + 0.116);
      m.rock(x, y, depth, 0.035, 0.035, 0.018, index === 1 ? 0xc4b578 : bronze);
    }
  }
  for (let index = 0; index < 8; index += 1) {
    const angle = spin + turn * (index + 0.42) / 8;
    const paddle = (radius, shift, z) => wheel(angle + shift, radius, z);
    quad(m, paddle(0.71, 0.15, -0.35), paddle(0.71, 0.15, 0.02),
      paddle(1.027, -0.04, -0.35), paddle(1.027, -0.04, 0.02), 0x8e592f);
    quad(m, paddle(0.78, 0.12, -0.35), paddle(0.78, 0.12, 0.02),
      paddle(0.88, -0.21, -0.35), paddle(0.88, -0.21, 0.02), 0x805733);
    m.beam(paddle(1.025, -0.04, -0.35), paddle(1.025, -0.04, 0.02), 0.064, 0x875c3a);
    m.beam(paddle(0.89, -0.21, -0.35), paddle(0.89, -0.21, 0.02), 0.052, darkTimber);
  }
  rim(m, wheel, {
    outer: 0.153, back: -0.422, front: 0.17, phase: spin, count: 12,
    face: [bronze, timber], edge: [0x725036, darkTimber],
  });
  rim(m, wheel, {
    inner: 0.099, outer: 0.192, back: 0.035, front: 0.145, phase: spin, count: 12,
    face: [brass, bronze], edge: [darkTimber],
  });
  rim(m, wheel, {
    outer: 0.077, back: 0.17, front: 0.203, phase: spin, count: 6,
    face: [0xa9a29a, 0x827a6b], edge: [iron],
  });
}

function chainLink(m, y, index) {
  const point = (step) => {
    const phase = turn * step / 8;
    const side = 0.052 * Math.cos(phase);
    return [side * (index % 2 ? 0.29 : 1), y + 0.084 * Math.sin(phase),
      0.19 + side * (index % 2 ? 0.96 : 0)];
  };
  for (let step = 0; step < 8; step += 1) {
    m.beam(point(step), point(step + 1), 0.038, step >= 1 && step <= 3 ? 0x827567 : iron);
  }
}

function winchDrum(m, payout) {
  const drum = polarYZ(0, 0);
  rim(m, drum, {
    outer: 0.096, back: -0.64, front: 0.64, phase: payout, count: 10,
    face: [0x8f5935, timber], edge: [0xaf7744, timber, 0x875634],
  });
  rim(m, drum, {
    outer: 0.148, back: -0.27, front: 0.27, phase: payout, count: 14,
    face: [timber, bronze], edge: [timber, darkTimber],
  });
  for (const [x, radius, width] of [[-.48, .119, .09], [-.278, .155, .058], [.278, .155, .058], [.48, .119, .09]]) {
    rim(m, drum, {
      outer: radius, back: x - width / 2, front: x + width / 2, phase: payout, count: 12,
      face: [ironLight, 0x756454], edge: [iron, 0x6c5d4f],
    });
  }
  const start = -0.224;
  const wraps = 5;
  const coil = (part) => drum(payout + turn * part, 0.153, start + 0.44 * part / wraps);
  for (let step = 0; step < wraps * 12; step += 1) {
    m.beam(coil(step / 12), coil((step + 1) / 12), 0.044, step % 3 ? bronze : brass);
  }
  const crank = (radius, x) => drum(payout, radius, x);
  m.beam(crank(0.03, -0.64), crank(0.215, -0.64), 0.065, iron);
  m.beam(crank(0.215, -0.64), crank(0.215, -0.78), 0.075, bronze);
}

function winchPosts(m) {
  m.beam([-0.04, -0.045, 0.155], [-0.04, -0.24, 0.19], 0.083, bronze);
  m.beam([0.04, -0.045, 0.155], [0.04, -0.24, 0.19], 0.083, brass);
}

function winchChainLink(m, hookY, index) {
  chainLink(m, hookY + warehouseChainBase + index * warehouseChainPitch, index);
}

function winchBlock(m, hookY) {
  const block = polarXY(0, hookY - warehouseBlockDrop);
  rim(m, block, {
    outer: 0.149, back: 0.106, front: 0.26, count: 12,
    face: [bronze, timber], edge: [iron, darkTimber],
  });
  rim(m, block, {
    inner: 0.094, outer: 0.151, back: 0.24, front: 0.278, count: 12,
    face: [brass, bronze], edge: [darkTimber],
  });
  m.rock(0, hookY - warehouseBlockDrop, 0.284, 0.048, 0.048, 0.025, ironLight);
}

function winchHook(m, hookY, swing) {
  const hook = (x, y, z = 0.198) => [x * Math.cos(swing) - y * Math.sin(swing),
    hookY - warehouseHookDrop + x * Math.sin(swing) + y * Math.cos(swing), z];
  const contour = [[0, 0], [0.005, -0.085], [0.085, -0.165], [0.143, -0.233], [0.142, -0.319],
    [0.094, -0.378], [0.017, -0.407], [-0.071, -0.375], [-0.108, -0.317], [-0.094, -0.258]];
  for (let index = 1; index < contour.length; index += 1) {
    const [ax, ay] = contour[index - 1];
    const [bx, by] = contour[index];
    m.beam(hook(ax, ay), hook(bx, by), index > 7 ? 0.065 : 0.087, iron);
    m.beam(hook(ax, ay, 0.234), hook(bx, by, 0.234), index > 7 ? 0.026 : 0.044, 0x948472);
  }
  m.triangle(hook(-0.125, -0.268, 0.232), hook(-0.069, -0.275, 0.232),
    hook(-0.048, -0.221, 0.232), ironLight);
}

function winch(m, phase) {
  const { drum, hookY, links, hook } = warehouseWinchAt(phase);
  winchDrum(m, drum);
  winchPosts(m);
  for (let index = 0; index < links; index += 1) winchChainLink(m, hookY, index);
  winchBlock(m, hookY);
  winchHook(m, hookY, hook);
}

// Live map parts drawn at rest: the drum turns about X, and the chain, block and hook hang from
// `hookY = 0`, the hook about its pivot at y = -warehouseHookDrop.
export const warehouseLiveParts = Object.freeze({
  posts: winchPosts,
  drum: m => winchDrum(m, 0),
  link: (m, index) => winchChainLink(m, 0, index),
  block: m => winchBlock(m, 0),
  hook: m => winchHook(m, 0, 0),
});

export const models = Object.freeze({
  mine: Object.freeze({ draw: loadedMineCart }),
  'mine-empty': Object.freeze({ draw: mineCart }),
  processing: Object.freeze({ frames: 80, draw: waterWheel }),
  warehouse: Object.freeze({ frames: 40, yaw: -0.50, anchor: [0, 0, 0], draw: winch }),
});
