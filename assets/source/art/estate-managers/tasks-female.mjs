const ink = 0x292136;
const navy = 0x303d73;
const blue = 0x445998;
const blueLight = 0x617cc0;
const navyShade = 0x23284b;
const lilac = 0xb6a7ca;
const ivory = 0xf2e7dc;
const white = 0xfff4e5;
const goldEdge = 0x8d5c37;
const gold = 0xe1a94e;
const goldLight = 0xffdb77;
const leatherDark = 0x392532;
const leather = 0x633b3b;
const leatherLight = 0x935a46;
const hairDark = 0x482a38;
const hairShade = 0x633a44;
const hair = 0x935546;
const hairLight = 0xb67757;
const hairGlint = 0xd59666;
const skinShade = 0xd59077;
const skin = 0xf3b89a;
const skinLight = 0xffd1a9;

function polygon(m, vertices, color) {
  for (let index = 1; index < vertices.length - 1; index++) {
    m.triangle(vertices[0], vertices[index], vertices[index + 1], color);
  }
}

function front(m, z, coordinates, color) {
  polygon(m, coordinates.map(([x, y]) => [x, y, z]), color);
}

function stroke(m, points, width, color) {
  for (let index = 1; index < points.length; index++) {
    m.beam(points[index - 1], points[index], width, color);
  }
}

// Cross sections have broad front planes and faceted corners, so the garments
// keep their volume in profile without blurring their silhouettes in pixels.
function loft(m, sections, colors) {
  const rings = sections.map(([y, w, d, z, x = 0, corner = 0.26]) => [
    [x - w * (1 - corner), y, z + d], [x + w * (1 - corner), y, z + d],
    [x + w, y, z + d * (1 - corner)], [x + w, y, z - d * (1 - corner)],
    [x + w * (1 - corner), y, z - d], [x - w * (1 - corner), y, z - d],
    [x - w, y, z - d * (1 - corner)], [x - w, y, z + d * (1 - corner)],
  ]);
  const [frontColor, left, right, back, cap, base] = colors;
  const sides = [frontColor, right, right, back, back, left, left, left];
  const first = rings[0];
  polygon(m, [...first].reverse(), base ?? back);
  polygon(m, rings.at(-1), cap ?? frontColor);
  for (let layer = 1; layer < rings.length; layer++) {
    const lower = rings[layer - 1];
    const upper = rings[layer];
    for (let side = 0; side < 8; side++) {
      const next = (side + 1) % 8;
      polygon(m, [lower[side], lower[next], upper[next], upper[side]], sides[side]);
    }
  }
}

function armPose(m, dy, dz) {
  const move = ([x, y, z]) => [x, y + dy, z + dz];
  return {
    triangle: (a, b, c, color) => m.triangle(move(a), move(b), move(c), color),
    beam: (a, b, w, color) => m.beam(move(a), move(b), w, color),
    rock: (x, y, z, ...args) => m.rock(x, y + dy, z + dz, ...args),
  };
}

function drawEmptyArms(m, stride, swing, reach) {
  for (const side of [-1, 1]) {
    const reaching = reach && side === 1;
    const wristZ = reaching ? 1.045 : -side * stride * 0.45 + 0.13;
    const wristY = reaching ? 2.21 : 1.78 + Math.abs(swing) * 0.03;
    const wristX = side * (reaching ? 0.96 : 1.055);
    m.rock(side * 0.87, 2.49, -0.025, 0.36, 0.43, 0.38, lilac);
    m.rock(side * 0.99, 2.22, wristZ * 0.40, 0.31, reaching ? 0.28 : 0.38, reaching ? 0.40 : 0.30, ivory);
    m.rock(wristX, wristY + 0.18, wristZ * 0.79, 0.24, 0.29, 0.23, white);
    m.rock(wristX, wristY + 0.13, wristZ - (reaching ? 0.12 : 0.009), 0.214, 0.119, 0.183, lilac);
    m.rock(wristX, wristY + 0.093, wristZ + 0.042, 0.178, 0.092, 0.156, ivory);
    m.rock(wristX, wristY, wristZ + 0.062, 0.157, reaching ? 0.127 : 0.172, reaching ? 0.202 : 0.144, skin);
    m.rock(wristX - side * 0.087, wristY + (reaching ? 0.069 : 0), wristZ + 0.15, 0.08, 0.090, 0.076, skinLight);
  }
}

function drawClothes(m, detail, { stride, swing, reach, roam, quillArm, boardArm }) {
  for (const x of [-0.37, 0.37]) {
    const offset = Math.sign(x) * stride * 0.48;
    const lift = Math.max(0, Math.sign(x) * swing) * 0.26;
    loft(m, [[0.01 + lift, 0.29, 0.42, 0.20 + offset, x], [0.16 + lift, 0.31, 0.44, 0.19 + offset, x]],
      [ink, leatherDark, ink, ink]);
    loft(m, [[0.16 + lift, 0.30, 0.43, 0.19 + offset, x], [0.33 + lift, 0.25, 0.36, 0.12 + offset, x], [0.53 + lift, 0.22, 0.26, 0.04 + offset * 0.77, x]],
      [leather, leatherLight, leatherDark, ink, leatherLight]);
    loft(m, [[0.46 + lift, 0.23, 0.245, 0.04 + offset * 0.81, x], [0.83 + lift * 0.31, 0.242, 0.248, 0.03 + offset * 0.31, x], [1.19, 0.24, 0.25, 0.025, x]],
      [navy, blue, navyShade, ink, blue]);
    if (detail) {
      m.box(x - 0.03, 0.159 + lift, 0.627 + offset, 0.28, 0.08, 0.03, leatherLight);
      m.box(x, 0.45 + lift, 0.279 + offset * 0.87, 0.32, 0.08, 0.03, goldEdge);
      m.box(x - 0.07, 0.465 + lift, 0.302 + offset * 0.87, 0.10, 0.09, 0.035, gold);
    }
  }

  loft(m, [[0.91, 0.96, 0.54, -0.015], [1.09, 0.94, 0.56, 0], [1.36, 0.81, 0.47, 0], [1.81, 0.62, 0.37, 0]],
    [navyShade, navy, ink, ink, navy]);
  loft(m, [[1.07, 0.95, 0.54, -0.015], [1.19, 0.91, 0.52, 0], [1.42, 0.80, 0.48, 0], [1.84, 0.62, 0.38, 0]],
    [navy, blue, navyShade, navyShade, blue]);
  if (detail) {
    front(m, 0.546, [[-0.63, 1.19], [-0.30, 1.19], [-0.41, 1.47], [-0.50, 1.44]], blue);
    front(m, 0.548, [[0.34, 1.16], [0.59, 1.15], [0.49, 1.36], [0.33, 1.43]], navyShade);
    front(m, 0.551, [[-0.68, 1.13], [0.67, 1.13], [0.66, 1.20], [-0.68, 1.20]], goldEdge);
    front(m, 0.553, [[-0.68, 1.16], [0.26, 1.16], [0.26, 1.205], [-0.68, 1.205]], gold);
  }

  loft(m, [[1.60, 0.62, 0.40, 0.02], [1.77, 0.66, 0.43, 0.02], [2.15, 0.60, 0.44, 0.02], [2.31, 0.59, 0.40, 0.04]],
    [leather, leatherLight, leatherDark, leatherDark, leatherLight]);
  loft(m, [[2.17, 0.55, 0.39, 0.03], [2.43, 0.70, 0.44, 0.015], [2.76, 0.67, 0.39, 0.015], [2.99, 0.37, 0.34, 0.01]],
    [ivory, white, lilac, lilac, ivory]);
  m.box(0, 2.88, 0.02, 0.49, 0.35, 0.48, skinShade);
  m.rock(0, 2.98, 0.19, 0.268, 0.15, 0.245, ivory);

  // The back cape extends behind the skirt and sleeves, keeping the gold hem visible from the side.
  loft(m, [[1.19, 1.07, 0.18, -0.48], [1.31, 1.06, 0.19, -0.48], [2.40, 0.81, 0.30, -0.26], [2.83, 0.64, 0.29, -0.18]],
    [navyShade, blue, navyShade, navy, blue]);
  loft(m, [[1.23, 1.075, 0.18, -0.485], [1.32, 1.065, 0.19, -0.485]],
    [goldEdge, gold, goldEdge, gold, gold]);

  if (roam) {
    drawEmptyArms(m, stride, swing, reach);
  } else {
    m.rock(-0.86, 2.50, 0.015, 0.37, 0.50, 0.43, lilac);
    quillArm.rock(-1.035, 2.25, 0.23, 0.385, 0.38, 0.34, ivory);
    quillArm.rock(-1.20, 2.40, 0.40, 0.26, 0.35, 0.29, white);
    quillArm.rock(-1.28, 2.61, 0.48, 0.23, 0.18, 0.25, lilac);
    quillArm.rock(-1.33, 2.68, 0.56, 0.22, 0.15, 0.20, ivory);
    quillArm.rock(-1.40, 2.86, 0.65, 0.17, 0.25, 0.17, skin);
    quillArm.rock(-1.34, 2.86, 0.76, 0.11, 0.13, 0.095, skinLight);

    m.rock(0.85, 2.49, 0.0, 0.37, 0.46, 0.40, lilac);
    boardArm.rock(0.98, 2.21, 0.16, 0.36, 0.41, 0.38, ivory);
    boardArm.rock(1.15, 1.95, 0.42, 0.36, 0.26, 0.31, white);
    boardArm.rock(1.43, 1.99, 0.56, 0.18, 0.22, 0.22, lilac);
    boardArm.rock(1.53, 2.05, 0.56, 0.19, 0.24, 0.195, ivory);
  }

  const leftCape = [[-0.28, 2.94, 0.31], [-0.66, 2.99, 0.07], [-1.09, 2.79, 0.03], [-1.27, 2.56, 0.24], [-0.57, 2.26, 0.49], [-0.37, 2.66, 0.48]];
  const rightCape = [[0.20, 2.94, 0.33], [0.62, 2.97, 0.05], [1.04, 2.75, 0.05], [1.18, 2.58, 0.25], [0.60, 2.33, 0.49], [0.34, 2.67, 0.48]];
  for (const [points, brighter] of [[leftCape, true], [rightCape, false]]) {
    const [collar, shoulder, outer, tip, hem, inner] = points;
    m.triangle(collar, shoulder, inner, brighter ? blue : navy);
    m.triangle(shoulder, outer, tip, brighter ? navy : navyShade);
    m.triangle(shoulder, tip, hem, brighter ? navy : navyShade);
    m.triangle(shoulder, hem, inner, brighter ? blue : navy);
    stroke(m, [outer, tip, hem, inner], 0.10, ink);
    if (detail) {
      stroke(m, [tip, hem, inner].map(([x, y, z]) => [x, y + 0.052, z + 0.033]), 0.074, brighter ? gold : goldEdge);
    }
  }

  front(m, 0.505, [[-0.42, 2.93], [-0.13, 2.88], [-0.02, 2.74], [-0.33, 2.72]], white);
  front(m, 0.507, [[0.42, 2.93], [0.32, 2.72], [0.02, 2.74], [0.14, 2.88]], ivory);
  front(m, 0.566, [[-0.07, 2.75], [-0.48, 2.78], [-0.40, 2.53], [-0.12, 2.56]], navyShade);
  front(m, 0.573, [[-0.10, 2.74], [-0.44, 2.75], [-0.36, 2.57], [-0.09, 2.60]], blueLight);
  front(m, 0.568, [[0.04, 2.75], [0.12, 2.56], [0.43, 2.56], [0.46, 2.77]], navyShade);
  front(m, 0.574, [[0.08, 2.72], [0.11, 2.61], [0.38, 2.59], [0.40, 2.73]], blue);
  front(m, 0.558, [[-0.09, 2.67], [-0.35, 2.31], [-0.17, 2.29], [0.03, 2.57]], navy);
  front(m, 0.559, [[0.06, 2.66], [0.15, 2.38], [0.32, 2.40], [0.16, 2.65]], blue);
  m.rock(0, 2.71, 0.585, 0.177, 0.177, 0.08, goldEdge);
  m.rock(0, 2.725, 0.645, 0.144, 0.145, 0.055, goldLight);
  m.rock(0, 2.725, 0.697, 0.105, 0.105, 0.048, 0x338ab3);
  if (detail) {
    m.box(-0.028, 2.755, 0.744, 0.074, 0.055, 0.012, 0x9de4d6);
    m.box(0.15, 2.242, 0.47, 0.07, 0.072, 0.023, gold);
    m.box(0, 1.67, 0.451, 0.99, 0.104, 0.085, leatherDark);
    for (const y of [1.72, 1.91, 2.10]) {
      const width = y === 1.72 ? 0.29 : 0.23;
      m.box(0.016, y, 0.494, width, 0.115, 0.034, gold);
      m.box(0.018, y + 0.025, 0.515, width - 0.075, 0.061, 0.015, leatherDark);
      m.box(-0.065, y + 0.087, 0.521, 0.055, 0.027, 0.014, goldLight);
    }
    m.beam([-0.39, 1.85, 0.454], [-0.35, 2.14, 0.459], 0.033, leatherLight);
    m.beam([0.39, 1.86, 0.455], [0.36, 2.13, 0.452], 0.034, leatherDark);
  }
}

function drawHead(m, detail) {
  loft(m, [[3.04, 0.74, 0.48, -0.12], [3.17, 1.04, 0.69, -0.12], [3.57, 1.20, 0.80, -0.13], [4.31, 1.20, 0.85, -0.17], [4.76, 1.04, 0.75, -0.19], [4.93, 0.69, 0.51, -0.25]],
    [hairShade, hair, hairDark, hairDark, hair]);
  loft(m, [[3.05, 0.36, 0.43, 0.19, 0.025], [3.18, 0.62, 0.58, 0.16, 0.025], [3.38, 0.89, 0.67, 0.14, 0.025], [4.17, 0.91, 0.67, 0.14, 0.025], [4.44, 0.76, 0.61, 0.12, 0.025], [4.55, 0.54, 0.47, 0.12, 0.025]],
    [skinLight, skin, skinShade, skinShade, skinLight]);
  m.rock(-0.88, 3.69, 0.52, 0.17, 0.21, 0.14, skin);
  m.rock(0.89, 3.69, 0.51, 0.15, 0.19, 0.13, skinShade);

  // Chestnut bob, split fringe, and outward-turned ends.
  m.rock(-1.00, 3.53, 0.34, 0.28, 0.49, 0.39, hairDark);
  m.rock(-0.98, 3.61, 0.47, 0.23, 0.46, 0.34, hairShade);
  m.rock(0.99, 3.61, 0.32, 0.28, 0.51, 0.39, hairDark);
  m.rock(1.03, 3.68, 0.43, 0.22, 0.45, 0.34, hair);
  m.rock(-0.86, 3.20, 0.48, 0.25, 0.16, 0.28, hairShade);
  m.rock(0.97, 3.27, 0.46, 0.26, 0.17, 0.25, hairShade);
  const fringeRoot = [0.17, 4.78, 0.47];
  const fringeCrown = [-0.48, 4.62, 0.70];
  const leftTemple = [-0.89, 4.28, 0.74];
  const leftTip = [-0.81, 3.68, 0.77];
  const leftCut = [-0.59, 4.10, 0.868];
  const leftPart = [-0.26, 4.27, 0.89];
  const fringeTip = [0.07, 3.94, 0.91];
  const fringeRight = [0.47, 4.14, 0.86];
  const fringeCrease = [0.53, 4.44, 0.80];
  const rightTemple = [0.90, 4.23, 0.72];
  const rightTip = [0.83, 3.71, 0.76];
  m.triangle(fringeRoot, fringeCrown, leftTemple, hair);
  m.triangle(fringeCrown, leftTemple, leftCut, hairLight);
  m.triangle(leftTemple, leftTip, leftCut, hair);
  m.triangle(fringeCrown, leftCut, leftPart, hair);
  m.triangle(fringeCrown, leftPart, fringeRoot, hairLight);
  m.triangle(fringeRoot, leftPart, fringeTip, hair);
  m.triangle(fringeRoot, fringeTip, fringeRight, hairLight);
  m.triangle(fringeRoot, fringeRight, fringeCrease, hair);
  m.triangle(fringeRoot, fringeCrease, rightTemple, hairLight);
  m.triangle(fringeCrease, rightTemple, rightTip, hair);
  m.triangle(fringeCrease, rightTip, fringeRight, hairShade);
  // Sweep the central lock over the forehead with a shallow raised ridge.
  const sweptRoot = [-0.22, 4.62, 0.84];
  const sweptCrown = [0.31, 4.66, 0.85];
  const sweptSide = [0.46, 4.39, 0.875];
  const sweptRidge = [0.155, 4.40, 0.925];
  m.triangle(sweptRoot, sweptCrown, sweptRidge, hair);
  m.triangle(sweptCrown, sweptSide, sweptRidge, hairLight);
  m.triangle(sweptSide, fringeRight, sweptRidge, hair);
  m.triangle(fringeRight, fringeTip, sweptRidge, hairShade);
  m.triangle(fringeTip, leftPart, sweptRidge, hair);
  m.triangle(leftPart, sweptRoot, sweptRidge, hairLight);
  if (detail) {
    front(m, 0.898, [[-0.57, 4.33], [-0.48, 4.52], [-0.37, 4.57], [-0.44, 4.40]], hairGlint);
    front(m, 0.931, [[0.015, 4.48], [0.16, 4.42], [0.22, 4.46], [0.09, 4.53]], hairGlint);
    front(m, 0.914, [[0.27, 4.47], [0.32, 4.45], [0.36, 4.51], [0.33, 4.53]], hairGlint);
    m.beam([-1.025, 3.36, 0.73], [-1.10, 3.68, 0.68], 0.067, hairLight);
    m.beam([1.035, 3.45, 0.686], [1.12, 3.77, 0.63], 0.055, hairLight);
  }

  // The beret sits behind the fringe and tilts independently of the head.
  loft(m, [[4.38, 0.99, 0.67, -0.25, -0.21], [4.65, 1.14, 0.72, -0.24, -0.25], [4.97, 1.02, 0.67, -0.27, -0.25], [5.19, 0.77, 0.59, -0.29, -0.30], [5.30, 0.52, 0.44, -0.30, -0.34]],
    [navy, blue, navyShade, navyShade, blue]);
  stroke(m, [[-1.32, 4.61, 0.13], [-1.19, 4.76, 0.30], [-0.91, 4.90, 0.44], [-0.53, 4.99, 0.455], [-0.15, 4.98, 0.435], [0.16, 4.88, 0.40]], 0.082, detail ? gold : navy);
  const curl = [[0.20, 4.72, 0.49], [0.335, 5.09, 0.48], [0.41, 5.33, 0.45], [0.60, 5.50, 0.42], [0.86, 5.45, 0.41], [0.99, 5.29, 0.41], [0.92, 5.13, 0.45], [0.72, 5.10, 0.46]];
  stroke(m, curl, 0.126, hairShade);
  if (detail) {
    stroke(m, curl.slice(2, 7).map(([x, y, z]) => [x - 0.014, y + 0.019, z + 0.065]), 0.062, hairLight);
  }

  front(m, 0.563, [[-1.12, 4.58], [-1.53, 4.66], [-1.42, 4.42], [-1.13, 4.39]], navy);
  front(m, 0.566, [[-1.11, 4.47], [-1.49, 4.26], [-1.59, 4.12], [-1.27, 4.15]], navyShade);
  front(m, 0.569, [[-1.12, 4.47], [-1.24, 4.15], [-1.23, 4.02], [-1.01, 4.23]], blue);
  if (detail) {
    front(m, 0.574, [[-1.12, 4.52], [-1.45, 4.61], [-1.438, 4.57], [-1.12, 4.48]], blueLight);
    m.rock(-1.155, 4.475, 0.60, 0.204, 0.194, 0.085, goldEdge);
    m.rock(-1.155, 4.487, 0.651, 0.161, 0.152, 0.065, gold);
    for (const [tipX, tipY, wingX, wingY] of [[-1.155, 4.72, -1.21, 4.52], [-1.155, 4.25, -1.10, 4.45], [-1.40, 4.49, -1.20, 4.43], [-0.91, 4.49, -1.11, 4.55]]) {
      front(m, 0.733, [[-1.155, 4.487], [tipX, tipY], [wingX, wingY]], goldLight);
    }
  }
}

const eyePixels = [
  '..ddddd..',
  '.dDccDd..',
  'dWKppKwd.',
  '.wWppKww.',
  '.wKAaAww.',
  '..AaAAw..',
  '...AA....',
];

const eyeColors = {
  d: 0x4b2b3d, D: 0x693448, c: 0x88553f, W: 0xffffff, w: 0xffeee0,
  K: 0x79432e, p: 0x452937, A: 0xc7833f, a: 0xf7b957,
};

const glassPixels = [
  '...lll.....',
  '..l...g....',
  '.l.....g...',
  'l.......g..',
  'g........g.',
  'g........g.',
  '.g.......g.',
  '.g......G..',
  '..G....G...',
  '...GGGG....',
];

function drawExpression(m) {
  for (const [x, mirrored] of [[-0.385, false], [0.399, true]]) {
    m.face([x - 0.35, 3.480, 0.831], [0.70, 0, 0], [0, 0.54, 0], 9, 7,
      (u, v) => eyeColors[eyePixels[v][mirrored ? 8 - u : u]] ?? null);
    m.face([x - 0.43, 3.373, 0.853], [0.86, 0, 0], [0, 0.68, 0], 11, 10, (u, v) => {
      const pixel = glassPixels[v][mirrored ? 10 - u : u];
      if (pixel === 'l') return mirrored ? gold : goldLight;
      if (pixel === 'g') return 0xbc8448;
      return pixel === 'G' ? 0x754936 : null;
    });
  }
  m.box(0.007, 3.670, 0.852, 0.18, 0.060, 0.034, gold);
  m.box(-0.756, 3.707, 0.804, 0.16, 0.064, 0.087, gold);
  m.box(0.793, 3.711, 0.799, 0.15, 0.055, 0.08, goldEdge);
  m.box(0.025, 3.470, 0.825, 0.11, 0.065, 0.040, skin);
  m.box(-0.56, 3.405, 0.818, 0.22, 0.065, 0.012, 0xeaa490);
  m.box(0.58, 3.405, 0.818, 0.20, 0.059, 0.012, 0xeaa490);
  m.face([-0.151, 3.238, 0.804], [0.29, 0, 0], [0, 0.17, 0], 5, 3, (u, v) => {
    const pixel = ['s...s', '.s.s.', '..s..'][v][u];
    return pixel === 's' ? 0x9b5250 : null;
  });
}

function drawQuill(m, detail) {
  const nib = [-1.25, 2.75, 0.75];
  const base = [-1.57, 3.22, 0.67];
  const shoulder = [-1.86, 3.54, 0.64];
  const end = [-2.12, 3.83, 0.59];
  stroke(m, [nib, base, shoulder, end], 0.094, goldEdge);
  const featherTop = [[-2.19, 3.88, 0.616], [-1.90, 3.87, 0.641], [-1.71, 3.78, 0.67], [-1.60, 3.65, 0.692], [-1.59, 3.44, 0.70], [-1.55, 3.30, 0.71]];
  const featherBottom = [[-2.19, 3.88, 0.616], [-2.05, 3.75, 0.648], [-1.98, 3.61, 0.66], [-1.90, 3.61, 0.673], [-1.82, 3.44, 0.69], [-1.67, 3.35, 0.705], [-1.55, 3.30, 0.71]];
  polygon(m, featherTop, white);
  polygon(m, featherBottom, ivory);
  if (detail) {
    stroke(m, [[-2.15, 3.86, 0.647], [-1.82, 3.62, 0.704], [-1.57, 3.32, 0.737]], 0.040, lilac);
    m.beam([-1.94, 3.73, 0.695], [-1.96, 3.63, 0.693], 0.039, lilac);
    m.beam([-1.79, 3.57, 0.727], [-1.81, 3.45, 0.721], 0.038, lilac);
    m.beam([-1.53, 3.23, 0.707], [-1.39, 3.02, 0.745], 0.056, goldLight);
  }
}

function drawBoard(m, detail) {
  const corner = [0.82, 1.60, 0.54];
  const across = [1.02, -0.18, 0.14];
  const up = [0.34, 1.42, 0.12];
  const point = (u, v, lift = 0) => corner.map((axis, i) => axis + u * across[i] + v * up[i] + (i === 2 ? lift : 0));
  const panel = (u, v, width, height, lift, color) => polygon(m, [point(u, v, lift), point(u + width, v, lift), point(u + width, v + height, lift), point(u, v + height, lift)], color);
  panel(0, 0, 1, 1, 0.00, leatherDark);
  panel(0.025, 0.022, 0.95, 0.974, 0.11, leatherLight);
  panel(0.082, 0.054, 0.835, 0.873, 0.123, goldEdge);
  panel(0.112, 0.078, 0.78, 0.837, 0.129, ivory);
  panel(0.112, 0.825, 0.78, 0.09, 0.131, white);
  for (const [u, v, uu, vv, color] of [[0, 0, 1, 0, leatherDark], [1, 0, 1, 1, leather], [1, 1, 0, 1, leatherLight], [0, 1, 0, 0, leatherDark]]) {
    polygon(m, [point(u, v), point(uu, vv), point(uu, vv, 0.11), point(u, v, 0.11)], color);
  }
  panel(0.312, 0.862, 0.405, 0.121, 0.178, goldEdge);
  panel(0.335, 0.89, 0.356, 0.093, 0.195, gold);
  const [clipX, clipY, clipZ] = point(0.51, 1.013, 0.12);
  m.rock(clipX, clipY, clipZ, 0.122, 0.128, 0.083, gold);
  m.rock(clipX, clipY + 0.023, clipZ + 0.075, 0.053, 0.045, 0.019, leatherDark);
  if (detail) {
    for (const [index, y] of [0.698, 0.546, 0.394, 0.242].entries()) {
      const line = index % 2 === 0 ? 0.412 : 0.345;
      panel(0.41, y + 0.015, line, 0.026, 0.14, 0xb1a092);
      panel(0.202, y - 0.012, 0.139, 0.085, 0.14, index < 3 ? 0xb95f49 : 0x9c8981);
      panel(0.228, y + 0.002, 0.091, 0.058, 0.146, white);
      if (index < 3) {
        stroke(m, [point(0.217, y + 0.031, 0.159), point(0.263, y - 0.001, 0.159), point(0.369, y + 0.086, 0.159)], 0.042, 0xb95f49);
      }
    }
  }
  const [x, y, z] = point(0.94, 0.34, 0.164);
  m.rock(x + 0.05, y - 0.01, z + 0.011, 0.16, 0.22, 0.141, skinShade);
  m.rock(x - 0.025, y + 0.037, z + 0.107, 0.151, 0.162, 0.088, skinLight);
  if (detail) {
    m.beam([x - 0.13, y + 0.072, z + 0.183], [x + 0.012, y + 0.110, z + 0.196], 0.043, skin);
    m.beam([x - 0.13, y + 0.010, z + 0.181], [x + 0.045, y + 0.048, z + 0.197], 0.043, skin);
  }
}

export function drawTaskManager(m, stage = 'final', phase = null, pose = 'work') {
  const mesh = stage === 'silhouette' ? {
    box: (...args) => m.box(...args.slice(0, -1), ink),
    beam: (...args) => m.beam(...args.slice(0, -1), ink),
    triangle: (...args) => m.triangle(...args.slice(0, -1), ink),
    rock: (...args) => m.rock(...args.slice(0, -1), ink),
  } : m;
  const detail = stage === 'final';
  const walking = typeof phase === 'number';
  const angle = walking ? phase * Math.PI * 2 : 0;
  const stride = walking ? Math.cos(angle) : 0;
  const swing = Math.sin(angle);
  const roam = pose === 'roam';
  const quillArm = roam ? null : armPose(mesh, swing * 0.072, stride * 0.17);
  const boardArm = roam ? null : armPose(mesh, -swing * 0.062, -stride * 0.13);
  drawClothes(mesh, detail, { stride, swing, reach: phase === 'reach', roam, quillArm, boardArm });
  drawHead(mesh, detail);
  if (!roam) {
    drawQuill(quillArm, detail);
    drawBoard(boardArm, detail);
  }
  if (detail) drawExpression(mesh);
}
