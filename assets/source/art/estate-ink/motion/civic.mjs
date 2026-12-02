import { ordersSwingAt, ordersSwingHinge, tasksSwingAt, tasksSwingHinge } from './live-poses.mjs';

const turn = Math.PI * 2;
const bronze = 0x986137;
const brass = 0xc38a45;
const gilt = 0xebbb6c;
const umber = 0x4f3228;
const amberDark = 0x723c25;
const red = 0xb84737;
const identity = (x, y, z) => [x, y, z];

function quad(m, a, b, c, d, material) {
  m.triangle(a, b, c, material);
  m.triangle(a, c, d, material);
}

function link(m, at, x, y, z, rx, ry, width, color, twist = 0, first = 0, last = turn) {
  const count = 12;
  const point = (a) => at(x + rx * Math.cos(a) * Math.cos(twist),
    y + ry * Math.sin(a), z + rx * Math.cos(a) * Math.sin(twist));
  for (let i = 0; i < count; i += 1) {
    const from = first + (last - first) * i / count;
    const to = first + (last - first) * (i + 1) / count;
    m.beam(point(from), point(to), width, color);
  }
}

function swing(phase, angle, yaw, hinge = 0) {
  const roll = angle * Math.sin(phase * turn);
  const twist = yaw * Math.sin(phase * turn + 0.65);
  return pivotSwing({ roll, twist }, hinge);
}

// Turns about Y by `twist`, then about Z by `roll` around (0, hinge, 0).
function pivotSwing({ roll, twist }, hinge) {
  const c = Math.cos(roll), s = Math.sin(roll), q = Math.cos(twist), r = Math.sin(twist);
  return (x, y, z) => {
    const dx = x * q + z * r, dy = y - hinge;
    return [dx * c - dy * s, hinge + dx * s + dy * c, -x * r + z * q];
  };
}

function operations(m, phase) {
  m.beam([-0.83, 0, 0], [0.83, 0, 0], 0.137, 0x8b362d);
  m.beam([-0.72, 0.041, 0.05], [0.72, 0.041, 0.05], 0.039, 0xd66b4e);
  for (const side of [-1, 1]) {
    m.box(side * 0.67, -0.103, 0, 0.12, 0.207, 0.192, brass);
    m.box(side * 0.69, -0.083, 0.098, 0.043, 0.172, 0.041, gilt);
    m.rock(side * 0.86, 0, 0, 0.125, 0.123, 0.122, brass);
  }
  const time = phase * turn;
  function cloth(u, v, lift = 0) {
    const across = u * Math.min(1, (1 - v) / 0.22);
    const x = 0.61 * across * (0.94 + 0.06 * Math.cos(time) * v) + 0.124 * Math.sin(time) * v;
    const y = -0.09 - 2.29 * v + 0.067 * across * v * Math.sin(time + v * 2.3);
    const z = 0.015 + v * (0.125 * Math.sin(time - 4 * v + 2.3 * across) + 0.049 * Math.sin(10 * across));
    return [x, y, z + lift];
  }
  const warp = [-1, -0.79, -0.55, -0.31, -0.07, 0.16, 0.4, 0.68, 1];
  const weft = [0, 0.13, 0.27, 0.42, 0.57, 0.7, 0.78, 0.86, 0.94, 1];
  const folds = [0x872f2a, 0xb04134, 0xc04b3a, 0xa93331, 0xa63a32, 0xb34135, 0x96302d, 0x7f2928];
  for (let i = 0; i < warp.length - 1; i += 1) {
    for (let j = 0; j < weft.length - 1; j += 1) {
      const u = warp[i], u1 = warp[i + 1], v = weft[j], v1 = weft[j + 1];
      m.triangle(cloth(u, v), cloth(u1, v), cloth(u1, v1), folds[i]);
      if (v1 < 1) m.triangle(cloth(u, v), cloth(u1, v1), cloth(u, v1), folds[i]);
    }
  }
  for (const side of [-1, 1]) {
    for (let i = 0; i < weft.length - 1; i += 1) {
      const p = weft[i], q = weft[i + 1];
      m.beam(cloth(side, p), cloth(side, q), 0.058, 0x652b28);
      m.beam(cloth(side * 0.89, p, 0.036), cloth(side * 0.89, q, 0.036), 0.034, gilt);
    }
    m.beam(cloth(side * 0.87, 0.102, 0.042), cloth(side * 0.64, 0.102, 0.042), 0.035, gilt);
    m.beam(cloth(side * 0.64, 0.1, 0.042), cloth(side * 0.64, 0.158, 0.042), 0.035, gilt);
  }
  for (let i = 0; i < warp.length - 1; i += 1) {
    m.beam(cloth(warp[i], 0.058, 0.039), cloth(warp[i + 1], 0.058, 0.039), 0.039, 0xcf914e);
  }

  const thread = (u, v) => cloth(u, v, 0.048);
  for (let i = 0; i < 4; i += 1) {
    m.beam(thread(0, 0.32 + i * 0.11), thread(0, 0.43 + i * 0.11), 0.038, gilt);
  }
  for (const side of [-1, 1]) {
    for (let i = 0; i < 3; i += 1) {
      const leaf = 0.41 + i * 0.1;
      const u = side * (0.31 + 0.04 * i);
      const base = thread(0, leaf), tip = thread(1.4 * u, leaf - 0.119);
      m.triangle(base, thread(u, leaf - 0.04), tip, 0xf0bf67);
      m.triangle(base, tip, thread(u * 0.54, leaf - 0.099), 0xdca153);
    }
  }
  quad(m, thread(0, 0.16), thread(0.136, 0.262), thread(0, 0.35), thread(-0.136, 0.262), 0xf2c47a);
  m.beam(thread(-0.24, 0.717), thread(0, 0.793), 0.036, 0xe9ae61);
  m.beam(thread(0, 0.793), thread(0.24, 0.717), 0.036, 0xe9ae61);
}

function cageOutline(bevel) {
  return [[-bevel, 1], [bevel, 1], [1, bevel], [1, -bevel],
    [bevel, -1], [-bevel, -1], [-1, -bevel], [-1, bevel]];
}

function cage(m, at, bands, colors, bevel) {
  const outline = cageOutline(bevel);
  const rings = bands.map(([y, rx, rz]) => outline.map(([x, z]) => at(x * rx, y, z * rz)));
  for (let j = 0; j < bands.length - 1; j += 1) {
    const a = rings[j], b = rings[j + 1], color = colors[j];
    for (let i = 0; i < outline.length; i += 1) {
      const next = (i + 1) % outline.length;
      const brightness = [1, 0.86, 0.67, 0.53, 0.57, 0.63, 0.76, 0.94][i];
      const tinted = (shift) => Math.round(((color >> shift) & 255) * brightness);
      quad(m, a[i], a[next], b[next], b[i], (tinted(16) << 16) | (tinted(8) << 8) | tinted(0));
    }
  }
  for (const j of [0, bands.length - 1]) {
    for (let i = 0; i < outline.length; i += 1) {
      m.triangle(at(0, bands[j][0], 0), rings[j][i], rings[j][(i + 1) % outline.length], colors[j ? j - 1 : 0]);
    }
  }
  return rings;
}

// `part` draws the 'frame' without the glowing panes, only the 'panes', or 'all'.
function glazing(m, at, roof, bottom, radius, depth, bevel, phase, compact, part = 'all') {
  const frame = part !== 'panes';
  const panes = part !== 'frame';
  const [base, top] = frame
    ? cage(m, at, [[bottom, radius, depth], [roof, radius, depth]], [amberDark], bevel) : [];
  const outline = cageOutline(bevel);
  const glow = 0.055 * Math.sin(phase * turn + 0.45);
  for (let i = 0; i < outline.length; i += 1) {
    const next = (i + 1) % outline.length;
    const [x, z] = outline[i];
    const [qx, qz] = outline[next];
    const across = (u, y) => at((x + (qx - x) * u) * (radius + 0.012), y, (z + (qz - z) * u) * (depth + 0.012));
    const p = across(0.06, bottom + 0.07);
    const right = across(0.94, bottom + 0.07).map((coord, axis) => coord - p[axis]);
    const up = across(0.06, roof - 0.051).map((coord, axis) => coord - p[axis]);
    const w = i % 2 ? 8 : 15;
    const h = compact ? 20 : 24;
    if (panes) m.face(p, right, up, w, h, (u, v) => {
      const dx = (u + 0.5) / w - 0.49;
      const dy = (v + 0.5) / h - 0.51 + glow;
      const heat = (dx / 0.46) ** 2 + (dy / 0.64) ** 2;
      if (u === 1 && v >= 2 && v < h / 4) return 0xffdd8b;
      if (heat < 0.105) return 0xffedac;
      if (heat < 0.29) return 0xffd569;
      if (heat < 0.62) return 0xf9ab43;
      return 0xcb6c2c;
    });
    if (!frame) continue;
    m.beam(base[i], top[i], compact ? 0.052 : 0.061, i < 2 || i > 6 ? brass : bronze);
    if (!compact && (i === 0 || i === 2 || i === 6)) {
      m.beam(across(0.5, bottom), across(0.5, roof), 0.036, bronze);
      m.beam(across(0.03, bottom + 0.23), across(0.98, bottom + 0.23), 0.037, brass);
    }
  }
}

function tasksMount(m) {
  m.box(0, -0.15, 0, 0.145, 0.23, 0.137, umber);
  m.box(0, 0.042, 0, 0.225, 0.055, 0.192, bronze);
}

function tasksLantern(m, at, phase, part = 'all') {
  const bevel = 0.64;
  if (part !== 'panes') {
    link(m, at, 0, -0.22, 0, 0.151, 0.155, 0.06, bronze);
    cage(m, at, [[-0.744, 0.70, 0.49], [-0.67, 0.70, 0.49], [-0.52, 0.61, 0.414],
      [-0.43, 0.46, 0.313], [-0.33, 0.29, 0.209], [-0.295, 0.17, 0.154]],
    [umber, brass, bronze, 0xaa784d, gilt], bevel);
  }
  glazing(m, at, -0.72, -1.62, 0.535, 0.371, bevel, phase, false, part);
  if (part === 'panes') return;
  cage(m, at, [[-1.985, 0.077, 0.075], [-1.94, 0.163, 0.144], [-1.856, 0.18, 0.16],
    [-1.824, 0.265, 0.216], [-1.764, 0.447, 0.324], [-1.697, 0.584, 0.405],
    [-1.635, 0.601, 0.427], [-1.563, 0.557, 0.389]],
  [bronze, brass, umber, bronze, brass, umber, gilt], bevel);
}

function tasks(m, phase) {
  tasksMount(m);
  tasksLantern(m, pivotSwing(tasksSwingAt(phase), tasksSwingHinge[1]), phase);
}

function merchantLamp(m, phase) {
  link(m, identity, 0.007, -0.035, 0, 0.127, 0.127, 0.078, umber, 0, -1.49, 3.41);
  m.beam([0.017, -0.15, 0], [0.003, -0.3, 0], 0.071, bronze);
  const at = swing(phase, 0.058, 0.11, -0.28);
  link(m, at, 0, -0.35, 0, 0.113, 0.137, 0.045, 0x9a7753, 0.28);
  const bevel = 0.79;
  cage(m, at, [[-0.836, 0.45, 0.305], [-0.768, 0.464, 0.315], [-0.719, 0.432, 0.30],
    [-0.552, 0.189, 0.151], [-0.466, 0.159, 0.144]],
  [umber, gilt, 0x635752, brass], bevel);
  glazing(m, at, -0.805, -1.49, 0.361, 0.255, bevel, phase, true);
  cage(m, at, [[-1.685, 0.113, 0.094], [-1.629, 0.235, 0.176], [-1.576, 0.26, 0.19],
    [-1.544, 0.418, 0.292], [-1.487, 0.425, 0.299], [-1.414, 0.397, 0.279]],
  [umber, 0x695950, umber, gilt, brass], bevel);
}

function ordersMount(m) {
  link(m, identity, 0, -0.07, 0, 0.207, 0.201, 0.079, brass);
}

function orders(m, phase) {
  ordersMount(m);
  ordersSign(m, pivotSwing(ordersSwingAt(phase), ordersSwingHinge[1]));
}

function ordersSign(m, at) {
  for (let i = 0; i < 4; i += 1) {
    link(m, at, 0, -0.305 - 0.137 * i, 0, 0.064, 0.106, 0.046, i % 2 ? brass : bronze, i % 2 ? 0.64 : -0.6);
  }
  link(m, at, 0, -0.91, 0, 0.105, 0.088, 0.046, brass);

  const octagon = [[-1.03, 0], [-0.93, 0.096], [0.93, 0.096], [1.03, 0],
    [1.03, -0.75], [0.93, -0.846], [-0.93, -0.846], [-1.03, -0.75]];
  const centerY = -1.332;
  const rim = (x, y, depth) => at(x, y - 0.957, depth);
  const front = octagon.map(([x, y]) => rim(x, y, 0.118));
  const back = octagon.map(([x, y]) => rim(x, y, -0.104));
  const inset = octagon.map(([x, y]) => rim(x * 0.906, -0.375 + (y + 0.375) * 0.775, 0.132));
  for (let i = 0; i < octagon.length; i += 1) {
    const next = (i + 1) % octagon.length;
    quad(m, back[i], back[next], front[next], front[i], i < 3 ? bronze : umber);
    quad(m, front[i], front[next], inset[next], inset[i], i < 3 || i > 5 ? gilt : brass);
    m.triangle(at(0, centerY, -0.104), back[i], back[next], 0x937345);
    m.triangle(at(0, centerY, 0.132), inset[i], inset[next], 0xead4a4);
  }

  const surface = (x, y, raised = 0) => at(x, centerY + y, 0.144 + raised);
  m.triangle(surface(-0.918, -0.30), surface(0, 0.095), surface(0.918, -0.30), 0xf7e4b9);
  const fold = surface(0, -0.113, 0.013);
  for (const side of [-1, 1]) {
    const top = surface(side * 0.918, 0.302);
    m.triangle(top, fold, surface(0, 0.307), 0xffeabb);
    m.beam(top, fold, 0.03, 0x9d7046);
    m.beam(surface(side * 0.916, -0.304), surface(side * 0.479, -0.027), 0.028, 0xab8250);
    m.beam(surface(side * 0.86, -0.345), surface(side * 0.45, -0.345), 0.025, 0xf4d38c);
  }

  const seal = (x, y, z) => surface(x + 0.018, y - 0.113, z);
  const impressed = [[0, 0.205], [0.128, 0.166], [0.207, 0.07], [0.192, -0.103], [0.072, -0.187],
    [-0.104, -0.177], [-0.197, -0.093], [-0.203, 0.068], [-0.125, 0.175]];
  for (let i = 0; i < impressed.length; i += 1) {
    const [x, y] = impressed[i], [qx, qy] = impressed[(i + 1) % impressed.length];
    quad(m, seal(x, y, 0.005), seal(qx, qy, 0.005), seal(qx * 0.78, qy * 0.78, 0.073),
      seal(x * 0.78, y * 0.78, 0.073), i > 1 && i < 6 ? 0x96362c : 0xd05b43);
    m.triangle(seal(0, 0, 0.075), seal(x * 0.78, y * 0.78, 0.073), seal(qx * 0.78, qy * 0.78, 0.073), red);
  }
  quad(m, seal(0, 0.108, 0.083), seal(0.09, 0.006, 0.083), seal(0, -0.102, 0.083), seal(-0.09, 0.006, 0.083), 0x8c342b);
  quad(m, seal(0, 0.059, 0.089), seal(0.044, 0.006, 0.089), seal(0, -0.048, 0.089), seal(-0.044, 0.006, 0.089), 0xdeb16d);
}

function merchantFlag(m, phase) {
  m.box(0, -0.095, 0, 0.235, 0.211, 0.209, bronze);
  m.box(0, -0.064, 0.106, 0.157, 0.131, 0.033, brass);
  m.rock(0, 0, 0.13, 0.045, 0.048, 0.03, gilt);
  m.beam([0, 0.052, 0], [0, 1.98, 0], 0.114, bronze);
  m.beam([-0.026, 0.06, 0.055], [-0.026, 1.96, 0.055], 0.032, gilt);
  for (const y of [0.49, 1.777]) m.box(0, y, 0, 0.176, 0.091, 0.17, brass);
  m.rock(0, 1.998, 0, 0.166, 0.168, 0.168, brass);

  const t = phase * turn;
  function cloth(u, v) {
    const across = (1 - u) ** 0.8 * v;
    const x = 0.07 + u * (1.96 + 0.14 * Math.cos(t - 0.4)) - 0.10 * u ** 2 * Math.sin(t) * across;
    const y = 1.76 + 0.098 * Math.sin(7.5 * u - t) * u - 0.09 * u
      - u ** 1.7 * (0.035 + 0.41 * Math.sin(t)) - across * 0.71;
    const z = 0.021 + 0.28 * u * Math.sin(7.3 * u - t + 0.38 * across) + 0.105 * u * across;
    return [x, y, z];
  }
  const warp = (v) => [0, 0.113, 0.24, 0.51 - 0.23 * v, 0.66 - 0.24 * v, 0.81 - 0.23 * v, 0.91, 1];
  const stripe = [0xb34433, 0xd35c3e, 0xe16c49, 0xe7c69a, 0xf6deab, 0xcf563a, 0x9a3b32];
  const seams = [0x973b30, 0xc05438, 0xba4836, 0xba9b77, 0xddbe8e, 0xa74233, 0x823327];
  const rows = [0, 0.117, 0.32, 0.53, 0.72, 0.92, 1];
  for (let j = 0; j < rows.length - 1; j += 1) {
    const v = rows[j], q = rows[j + 1], a = warp(v), b = warp(q);
    for (let i = 0; i < a.length - 1; i += 1) {
      const p = cloth(a[i], v), r = cloth(a[i + 1], v);
      const s = cloth(b[i + 1], q), u = cloth(b[i], q);
      if (a[i + 1] < 1) m.triangle(p, r, s, j === rows.length - 2 ? seams[i] : stripe[i]);
      m.triangle(p, s, u, j === 0 || j === rows.length - 2 ? seams[i] : stripe[i]);
    }
  }
  for (const v of [0, 0.91]) {
    const edge = warp(v);
    for (let i = 0; i < edge.length - 1; i += 1) {
      m.beam(cloth(edge[i], v), cloth(edge[i + 1], v), 0.036, seams[i]);
    }
  }
  for (const [v, y] of [[0.02, 1.745], [0.94, 1.12]]) {
    m.beam([-0.032, y, 0.05], cloth(0.041, v), 0.065, gilt);
    m.rock(0.086, y, 0.072, 0.056, 0.051, 0.042, brass);
  }
}

// Live map parts drawn at rest in model space; the map swings the lantern and sign about their hinges.
export const tasksLiveParts = Object.freeze({
  mount: tasksMount,
  lantern: m => tasksLantern(m, identity, 0, 'frame'),
  panes: (m, phase) => tasksLantern(m, identity, phase, 'panes'),
});
export const ordersLiveParts = Object.freeze({
  mount: ordersMount,
  sign: m => ordersSign(m, identity),
});

export const models = {
  operations: { frames: 8, anchor: [0, 0, 0], draw: operations },
  tasks: { frames: 8, anchor: [0, 0.045, 0], draw: tasks },
  orders: { frames: 8, anchor: [0, 0.15, 0], draw: orders },
  'merchant-flag': { frames: 4, anchor: [0, 0, 0], draw: merchantFlag },
  'merchant-lamp': { frames: 8, anchor: [0.007, 0.115, 0], draw: merchantLamp },
};
