import { estateDoorPivot } from '../../../../../scripts/estate-ink-kit.mjs';

const copper = 0xa94e2d;
const copperLight = 0xdb8850;
const copperDark = 0x6f3124;
const sandstone = 0xddbf8b;
const mortar = 0xa58d69;
const glass = 0x8dbcae;
const reagent = 0x219f8b;
const wood = 0x9a562f;
const axleWood = 0x623a29;
const millAwningDeep = 0x386c73;
const millAwningLight = 0x6a9b9c;
const canvasRed = 0xb53e30;
const canvasCream = 0xf0d09a;
const tau = Math.PI * 2;

export const processingWheelMount = {
  position: [0.96, 0.83, 1.88],
  yaw: 0,
  scale: 0.90,
};

const entrances = {
  processing: { x: -1.57, y: 0.18, z: 1.14, width: 1.06, height: 1.89, jambWidth: 0.055 },
  refining: { x: 0.23, y: 0.18, z: 1.28, width: 1.12, height: 1.89, jambWidth: 0.055 },
  research: { x: -0.72, y: 0.18, z: 1.67, width: 1.04, height: 1.89, hinge: 1, jambWidth: 0.055 },
};

export const processingEntrance = entrances.processing;

const delta = (end, start) => end.map((value, axis) => value - start[axis]);

function panel(m, bottomLeft, bottomRight, topLeft, width, height, paint) {
  m.face(bottomLeft, delta(bottomRight, bottomLeft), delta(topLeft, bottomLeft), width, height, paint);
}

function ringPoint(x, y, z, radius, step, steps) {
  const angle = tau * step / steps;
  return [x + radius * Math.cos(angle), y, z + radius * Math.sin(angle)];
}

function horizontalRing(m, x, y, z, radius, thickness, material, steps = 12) {
  for (let index = 0; index < steps; index += 1) {
    m.beam(ringPoint(x, y, z, radius, index, steps), ringPoint(x, y, z, radius, index + 1, steps), thickness, material);
  }
}

function vessel(m, x, z, rings, steps = 12) {
  for (let index = 1; index < rings.length; index += 1) {
    const [bottomY, bottomRadius] = rings[index - 1];
    const [topY, topRadius, material] = rings[index];
    for (let step = 0; step < steps; step += 1) {
      const a = ringPoint(x, bottomY, z, bottomRadius, step + 1, steps);
      const b = ringPoint(x, bottomY, z, bottomRadius, step, steps);
      const c = ringPoint(x, topY, z, topRadius, step + 1, steps);
      const d = ringPoint(x, topY, z, topRadius, step, steps);
      m.triangle(a, b, c, material);
      m.triangle(b, d, c, material);
    }
  }
}

function barrel(m, x, y, z, radius, height, material = wood) {
  vessel(m, x, z, [
    [y, radius * 0.83], [y + height * 0.25, radius * 0.98, material],
    [y + height * 0.72, radius, material], [y + height, radius * 0.85, material],
    [y + height, 0, wood],
  ], 10);
  for (const [fraction, rim] of [[0.18, 0.97], [0.70, 1.01], [0.95, 0.9]]) {
    horizontalRing(m, x, y + height * fraction, z, radius * rim, 0.037, 'iron', 10);
  }
}

function boxAroundDoor(m, x, y, z, width, height, depth, material, door) {
  const left = x - width / 2;
  const right = x + width / 2;
  const top = y + height;
  const front = z + depth / 2;
  const back = z - depth / 2;
  const cutLeft = Math.max(left, door.x - door.width / 2);
  const cutRight = Math.min(right, door.x + door.width / 2);
  const cutBottom = Math.max(y, door.y);
  const cutTop = Math.min(top, door.y + door.height);
  const cutBack = Math.max(back, door.z - 0.62);

  if (cutLeft >= cutRight || cutBottom >= cutTop || cutBack >= front) {
    m.box(x, y, z, width, height, depth, material);
    return;
  }
  function section(a, b, bottom, end, far = back, near = front) {
    if (a < b && bottom < end && far < near) {
      m.box((a + b) / 2, bottom, (far + near) / 2, b - a, end - bottom, near - far, material);
    }
  }
  section(left, cutLeft, y, top);
  section(cutRight, right, y, top);
  section(cutLeft, cutRight, y, cutBottom);
  section(cutLeft, cutRight, cutTop, top);
  section(cutLeft, cutRight, cutBottom, cutTop, back, cutBack);
}

function masonryFace(m, x, y, z, width, rows, blockWidth, height, depth, material, door) {
  for (let row = 0; row < rows; row += 1) {
    const stagger = (row % 2) * blockWidth / 2;
    let left = -width / 2;
    for (let edge = left + blockWidth - stagger; left < width / 2 - 0.001; edge += blockWidth) {
      const right = Math.min(width / 2, edge);
      const brick = [x + (left + right) / 2, y + row * height, z, right - left - 0.015, height - 0.018, depth, material];
      if (door) boxAroundDoor(m, ...brick, door);
      else m.box(...brick);
      left = right;
    }
  }
}

function chimney(m, x, y, z, width, height, material) {
  m.box(x, y, z, width, height, width, mortar);
  const rows = Math.ceil(height / 0.16);
  const course = height / rows;
  for (const direction of [-1, 1]) {
    masonryFace(m, x, y, z + direction * width / 2, width + 0.03, rows, width / 2, course, 0.055, material);
    for (let row = 0; row < rows; row += 1) {
      const blocks = row % 2 ? [width / 4, width / 2, width / 4] : [width / 2, width / 2];
      let length = -width / 2;
      for (const block of blocks) {
        m.box(x + direction * width / 2, y + row * course, z + length + block / 2, 0.054, course - 0.018, block - 0.013, material);
        length += block;
      }
    }
    m.box(x + direction * (width / 2 - 0.025), y + height, z, 0.17, 0.16, width + 0.16, material);
    m.box(x, y + height, z + direction * (width / 2 - 0.025), width + 0.16, 0.16, 0.17, material);
  }
  m.box(x, y + height - 0.03, z, width * 0.66, 0.038, width * 0.66, 'dark');
}

function woodEntrance(m, door, phase, stairWidth, steps, tread, landing, material = 'stone', part = 'all') {
  const { x, y, z, width, height, hinge, jambWidth } = door;
  if (phase > 0 || part === 'frame') {
    m.box(x, y, z - 0.60, width, height, 0.06, 0x382a24);
    m.box(x, y - 0.045, z - 0.30, width, 0.045, 0.60, 0x6c5846);
  }
  m.door(x, y, z, width, height, 'wood', { phase, hinge, part, jambWidth });
  const ground = 0.015;
  const rise = (y - ground) / steps;
  const sillDepth = 0.12;
  m.box(x, ground, z + (landing - sillDepth) / 2, stairWidth, y - ground, landing + sillDepth, material);
  for (let step = 1; step < steps; step += 1) {
    m.box(x, ground, z + landing + (step - 0.5) * tread, stairWidth, (steps - step) * rise, tread, material);
  }
}

function brush(m, x, z, scale) {
  m.rock(x, 0.15 * scale, z, 0.32 * scale, 0.27 * scale, 0.27 * scale, 'green');
  m.rock(x + 0.21 * scale, 0.14 * scale, z + 0.07 * scale, 0.20 * scale, 0.18 * scale, 0.19 * scale, 'grass');
  m.rock(x - 0.14 * scale, 0.35 * scale, z - 0.05 * scale, 0.23 * scale, 0.25 * scale, 0.22 * scale, 'green');
  for (const [dx, dy, dz] of [[0.15, 0.29, 0.21], [-0.11, 0.35, 0.22], [0.03, 0.52, 0.08]]) {
    m.rock(x + dx * scale, dy * scale, z + dz * scale, 0.06 * scale, 0.057 * scale, 0.05 * scale, 'gold');
  }
}

function processingMillrace(m) {
  const [x, y, z] = processingWheelMount.position;

  // The race follows the front wall. Its two banks carry the shaft across it.
  m.paving(1.39, z, 3.24, 1.10, 'deepwater');
  for (const [bankZ, height] of [[1.36, 0.13], [2.39, 0.10]]) {
    for (const [stoneX, width] of [[0.05, 0.37], [0.48, 0.46], [0.94, 0.43],
      [1.40, 0.46], [1.89, 0.47], [2.36, 0.43], [2.78, 0.34]]) {
      m.box(stoneX, -0.008, bankZ, width, height, 0.15, 'stone');
    }
  }
  for (const [rockX, rockZ, size] of [[-0.14, 1.40, 0.13], [-0.19, 2.38, 0.15],
    [2.96, 1.39, 0.17], [2.92, 2.34, 0.14]]) {
    m.rock(rockX, 0.07, rockZ, size, size * 0.66, size * 0.85, 'stone');
  }

  const outerBearing = 2.39;
  m.box(x, 0.41, 1.18, 0.37, 0.64, 0.20, 'darkwood');
  m.box(x, y - 0.13, 1.30, 0.28, 0.26, 0.19, 'iron');
  m.beam([x, y, 1.28], [x, y, z - 0.28], 0.135, axleWood);

  m.box(x + 0.12, 0.014, outerBearing, 0.57, 0.19, 0.31, 'stone');
  m.box(x, 0.20, outerBearing, 0.16, y - 0.20, 0.17, 'darkwood');
  m.beam([x + 0.34, 0.21, outerBearing], [x + 0.06, y - 0.17, outerBearing], 0.103, 'wood');
  m.box(x, y - 0.11, outerBearing, 0.24, 0.22, 0.21, 'iron');
  m.beam([x, y, z + 0.15], [x, y, outerBearing + 0.14], 0.117, axleWood);
  m.rock(x, y, outerBearing + 0.14, 0.071, 0.071, 0.036, 'iron');
}

function processing(m, phase = 0, doorPart = 'all') {
  const entrance = processingEntrance;
  const sill = entrance.y;
  const eave = 2.76;
  m.ground(0.05, 0.2, 6.5, 4.8, 'grass');
  m.paving(-1.57, 1.91, 1.58, 1.26, 'stone');
  m.box(-0.57, 0.03, -0.32, 4.37, sill - 0.03, 2.94, 'stone');
  boxAroundDoor(m, -0.57, sill, -0.32, 4.22, eave - sill, 2.8, 'cream', entrance);
  m.gable(-0.57, eave, -0.32, 4.68, 3.36, 0.67, 'roof', 'cream');
  masonryFace(m, -0.57, 0.03, 1.15, 4.39, 1, 0.39, 0.15, 0.12, 'stone');
  for (const x of [-2.68, -0.12, 1.54]) {
    m.box(x, sill, 1.09, 0.13, eave - sill, 0.14, 'darkwood');
  }
  m.box(1.54, sill, -1.69, 0.16, eave - sill, 0.13, 'darkwood');
  m.box(-0.57, 2.56, 1.08, 4.35, 0.14, 0.13, 'darkwood');
  m.box(1.54, 2.56, -0.32, 0.13, 0.14, 2.89, 'darkwood');
  m.window(-0.55, 1.06, 1.11, 0.44, 0.62);
  m.window(0.72, 1.47, 1.11, 0.64, 0.69);
  m.box(1.65, 2.85, -0.31, 0.09, 0.35, 0.39, 'darkwood');
  m.box(1.706, 2.9, -0.31, 0.02, 0.24, 0.27, 'window');
  m.box(1.722, 2.9, -0.31, 0.03, 0.24, 0.035, 'darkwood');
  woodEntrance(m, entrance, phase, 1.50, 2, 0.22, 0.32, 'stone', doorPart);
  for (const x of [-2.55, -0.84]) {
    m.box(x, 0.02, 1.90, 0.11, 2.26, 0.11, 'wood');
    m.beam([x, 1.98, 1.90], [x, 2.35, 1.62], 0.075, 'wood');
  }
  panel(m, [-2.66, 2.25, 2.00], [-0.72, 2.25, 2.00], [-2.66, 2.56, 1.09], 48, 18,
    (column) => Math.floor(column / 6) % 2 ? millAwningDeep : millAwningLight);
  m.beam([-2.67, 2.25, 2.00], [-0.71, 2.25, 2.00], 0.045, 'wood');
  barrel(m, -0.54, 0.06, 1.84, 0.22, 0.47);
  chimney(m, 0.62, 2.49, -0.83, 0.56, 1.27, 'stone');

  processingMillrace(m);
  brush(m, -2.86, 0.78, 0.95);
  brush(m, 2.34, -1.27, 1.1);
  brush(m, 2.42, 0.92, 0.69);
}

export const processingLiveParts = {
  structure: { draw: m => processing(m, 0, 'frame') },
  door: {
    draw(m) {
      const { x, y, z, width, height, hinge } = processingEntrance;
      m.door(x, y, z, width, height, 'wood', { hinge, part: 'leaf' });
    },
  },
};

function refining(m, phase = 0, doorPart = 'all') {
  const entrance = entrances.refining;
  const sill = entrance.y;
  const eave = 2.76;
  m.ground(0, 0.16, 6.57, 4.64, 'grass');
  m.paving(0.23, 2.02, 1.53, 1.21, 'stone');
  m.box(0.17, 0.03, -0.29, 4.23, sill - 0.03, 2.91, 'stone');
  boxAroundDoor(m, 0.17, sill, -0.29, 4.08, eave - sill, 2.79, 'cream', entrance);
  m.gableCross(0.17, eave, -0.29, 4.53, 3.29, 0.81, 'blue', 'cream');
  masonryFace(m, 0.17, 0.03, 1.16, 4.20, 1, 0.38, 0.15, 0.13, 'stone');
  for (const x of [-1.87, 1.07, 2.21]) {
    m.box(x, sill, 1.12, 0.14, eave - sill, 0.12, 'darkwood');
  }
  m.box(0.17, 2.67, 1.34, 4.22, 0.14, 0.11, 'darkwood');
  m.beam([0.17, 3.53, 1.35], [0.17, 2.81, 1.35], 0.09, 'darkwood');
  m.beam([-0.94, 2.81, 1.35], [-0.47, 3.14, 1.35], 0.07, 'wood');
  m.beam([1.28, 2.81, 1.35], [0.79, 3.14, 1.35], 0.07, 'wood');
  m.window(0.17, 2.93, 1.37, 0.27, 0.28);
  m.window(-0.86, 0.97, 1.14, 0.50, 0.63);
  m.window(1.61, 1.05, 1.14, 0.59, 0.72);
  woodEntrance(m, entrance, phase, 1.54, 2, 0.22, 0.34, 'stone', doorPart);
  chimney(m, 2.02, 0.08, 0.70, 0.63, 3.70, 'brick');

  const stillX = -1.94;
  const stillZ = 1.13;
  m.box(stillX, 0.055, stillZ, 1.35, 0.46, 1.1, 'stone');
  masonryFace(m, stillX, 0.055, stillZ + 0.53, 1.36, 3, 0.33, 0.15, 0.15, 'stone');
  vessel(m, stillX, stillZ, [
    [0.49, 0.37], [0.69, 0.55, copperDark], [1.43, 0.58, copper], [1.66, 0.52, copperLight],
    [1.87, 0.30, copperLight], [1.96, 0.16, copper], [1.98, 0, copper],
  ]);
  horizontalRing(m, stillX, 0.70, stillZ, 0.55, 0.058, copperLight);
  horizontalRing(m, stillX, 1.44, stillZ, 0.58, 0.067, copperLight);
  horizontalRing(m, stillX, 1.62, stillZ, 0.53, 0.045, copperDark);
  for (const step of [1, 2, 3, 4, 5]) {
    const [x, y, z] = ringPoint(stillX, 1.35, stillZ, 0.58, step, 12);
    m.rock(x, y, z, 0.044, 0.042, 0.038, 'gold');
  }
  for (const [a, b] of [
    [[stillX, 1.91, stillZ], [stillX, 2.32, stillZ]],
    [[stillX, 2.32, stillZ], [-1.83, 2.48, stillZ]],
    [[-1.83, 2.48, stillZ], [-1.54, 2.48, stillZ]],
    [[-1.54, 2.48, stillZ], [-1.40, 2.36, stillZ]],
    [[-1.40, 2.36, stillZ], [-1.40, 1.90, stillZ]],
    [[-1.40, 1.90, stillZ], [-0.75, 1.90, stillZ]],
  ]) m.beam(a, b, 0.15, copper);
  horizontalRing(m, stillX, 2.11, stillZ, 0.11, 0.042, copperLight, 8);
  horizontalRing(m, -1.40, 2.20, stillZ, 0.11, 0.042, copperLight, 8);
  m.box(2.57, 0.08, 0.95, 0.57, 0.59, 0.54, 'wood');
  barrel(m, 2.57, 0.67, 0.95, 0.21, 0.39, 0xbd8550);
  brush(m, -2.79, 0.48, 0.95);
  brush(m, 2.27, 1.88, 1.0);
  brush(m, 1.61, 2.18, 0.82);
}

function research(m, phase = 0, doorPart = 'all') {
  const entrance = entrances.research;
  const sill = entrance.y;
  const mainEave = 2.61;
  const wingEave = 2.78;
  m.ground(0.02, 0.16, 6.38, 4.61, 'grass');
  m.paving(-0.72, 2.18, 1.97, 1.13, 'stone');
  m.box(0.14, 0.03, -0.26, 4.78, sill - 0.03, 2.89, 'stone');
  m.box(-0.65, 0.03, 0.36, 3.22, sill - 0.03, 2.48, 'stone');
  m.box(0.64, sill, -0.33, 3.74, mainEave - sill, 2.65, sandstone);
  m.gable(0.64, mainEave, -0.33, 3.91, 2.95, 0.44, 'blue', sandstone);
  masonryFace(m, 0.64, sill, 1.01, 3.78, 12, 0.47, 0.20, 0.14, sandstone);
  boxAroundDoor(m, -0.65, sill, 0.22, 3.14, wingEave - sill, 2.63, sandstone, entrance);
  m.gableCross(-0.65, wingEave, 0.19, 3.40, 2.92, 0.72, 'teal', sandstone);
  masonryFace(m, -0.65, sill, 1.55, 3.16, 13, 0.46, 0.20, 0.11, sandstone, entrance);
  m.box(-0.65, 2.61, 1.61, 3.25, 0.11, 0.16, 'cream');
  m.beam([-2.34, 2.75, 1.67], [-0.65, 3.52, 1.67], 0.15, 'cream');
  m.beam([-0.65, 3.52, 1.67], [1.04, 2.75, 1.67], 0.15, 'cream');
  chimney(m, -1.85, 2.14, -0.72, 0.40, 0.90, sandstone);
  chimney(m, 1.69, 2.14, -0.93, 0.43, 0.97, sandstone);
  m.window(-0.65, 2.89, 1.68, 0.34, 0.30);
  for (const x of [-1.77, 0.33]) m.window(x, 1.10, 1.62, 0.45, 0.72);
  for (const x of [1.28, 2.08]) m.window(x, 1.28, 1.12, 0.38, 0.69);
  woodEntrance(m, entrance, phase, 1.54, 2, 0.22, 0.34, sandstone, doorPart);
  for (const x of [-1.63, 0.19]) {
    m.box(x, 0.02, 2.17, 0.28, 0.34, 0.31, 'stone');
    m.box(x, 0.36, 2.17, 0.36, 0.10, 0.38, sandstone);
    m.rock(x, 0.52, 2.17, 0.11, 0.10, 0.11, 'cream');
  }
  const beakerX = 1.52;
  const beakerZ = 1.82;
  m.box(beakerX, 0.10, beakerZ, 1.36, 0.2, 0.85, 'stone');
  for (const x of [1.04, 2]) m.box(x, 0.30, beakerZ, 0.13, 0.45, 0.68, 'wood');
  m.box(beakerX, 0.73, beakerZ, 1.35, 0.14, 0.87, sandstone);
  m.box(1.43, 0.34, 2.11, 0.37, 0.25, 0.16, 'wood');
  barrel(m, 1.79, 0.31, 2.09, 0.14, 0.28, 0xb88341);
  vessel(m, beakerX, beakerZ, [
    [0.87, 0.33], [0.98, 0.43, 0x248378], [1.64, 0.43, reagent],
    [1.64, 0, 0x66d2b2],
  ], 14);
  vessel(m, beakerX, beakerZ, [
    [1.64, 0.43], [1.93, 0.43, glass], [1.99, 0.49, 0xb8d2bc], [1.97, 0, 0x567f70],
  ], 14);
  horizontalRing(m, beakerX, 0.95, beakerZ, 0.41, 0.049, 0xa7d4bd, 14);
  horizontalRing(m, beakerX, 1.99, beakerZ, 0.48, 0.057, 'cream', 14);
  m.beam([1.31, 1.02, 2.20], [1.31, 1.94, 2.20], 0.047, 0xc4efd3);
  m.beam([1.43, 1.14, 2.23], [1.43, 1.54, 2.23], 0.028, 0x8ed8bc);
  for (const [x, z, scale] of [[-2.6, 1.25, 1.35], [-2.53, 1.91, 0.95], [0.52, 1.44, 0.93], [2.60, 1.32, 1.3], [2.39, 2.07, 0.8]]) {
    brush(m, x, z, scale);
  }
  for (const [x, y, z] of [[0.88, 1.08, 1.59], [0.91, 1.40, 1.59], [0.83, 1.76, 1.63], [0.86, 2.02, 1.62], [0.69, 2.28, 1.66]]) {
    m.rock(x, y, z, 0.18, 0.24, 0.14, 'green');
    m.rock(x - 0.095, y + 0.063, z + 0.113, 0.06, 0.058, 0.051, 'gold');
  }
}

const cartAxles = [-1.35, 1.23];
const cartWheelZ = 1.13;
const wheelContacts = cartAxles.map((x) => [x, 0, cartWheelZ]);
const canopy = [[1.32, 2.59], [0.86, 2.72], [0.29, 2.98], [-0.43, 3.14], [-0.90, 3.02], [-1.32, 2.74]];
const cartLeft = -1.99;
const cartRight = 1.97;
const cartPostX = [-1.79, 1.76];
const cartPostTops = [[1.23, 2.68], [-1.15, 2.89]];
const cartWheelRadius = 0.53;
const cartWheelHub = 0.60;
const cartCoverSections = [[0.95, 0.92], [0.82, 1.42], [0.55, 1.70], [0.10, 1.94], [-0.39, 1.82],
  [-0.76, 1.39], [-0.9, 0.92]];

function wheel(m, x, z) {
  const radius = cartWheelRadius;
  const hubY = cartWheelHub;
  const direction = Math.sign(z);
  const front = z + direction * 0.05;
  const rimPoint = (angle, r, depth) => [x + r * Math.cos(angle), hubY + r * Math.sin(angle), depth];
  for (let index = 0; index < 16; index += 1) {
    const angle = tau * index / 16;
    const next = tau * (index + 1) / 16;
    m.beam(rimPoint(angle, radius, z), rimPoint(next, radius, z), 0.135, axleWood);
    m.beam(rimPoint(angle, radius, front), rimPoint(next, radius, front), 0.077, index % 2 ? 'wood' : wood);
  }
  for (let index = 0; index < 8; index += 1) {
    const angle = tau * index / 8;
    m.beam(rimPoint(angle, 0.09, z), rimPoint(angle, 0.49, z), 0.069, wood);
    m.beam(rimPoint(angle, 0.13, front), rimPoint(angle, 0.45, front), 0.027, 0xc58449);
  }
  m.rock(x, hubY, front, 0.149, 0.149, 0.091, axleWood);
  m.rock(x, hubY, front + direction * 0.072, 0.107, 0.107, 0.047, wood);
  m.rock(x, hubY, front + direction * 0.10, 0.055, 0.055, 0.03, 'gold');
}

function cartCanopy(m) {
  const stripes = 8;
  const stripeWidth = (cartRight - cartLeft) / stripes;
  for (let index = 0; index < stripes; index += 1) {
    const left = cartLeft + index * stripeWidth;
    const right = left + stripeWidth;
    const material = index % 2 ? canvasCream : canvasRed;
    const seam = index % 2 ? 0xd5ac76 : 0x90372c;
    for (let section = 1; section < canopy.length; section += 1) {
      const [prevZ, prevY] = canopy[section - 1];
      const [z, y] = canopy[section];
      panel(m, [left, prevY, prevZ], [right + 0.001, prevY, prevZ], [left, y, z], 12, 11,
        (column) => column === 0 || column === 11 ? seam : material);
    }
    for (const [z, y] of [canopy[0], canopy.at(-1)]) {
      panel(m, [left, y - 0.225, z], [right + 0.001, y - 0.225, z], [left, y + 0.01, z], 13, 9, (column, row) => {
        const depth = 8 - Math.floor((Math.abs(column - 6) / 6) ** 1.8 * 4);
        if (row > depth) return null;
        return row === depth || column === 0 ? seam : material;
      });
    }
  }
  for (const x of [cartLeft, cartRight]) {
    for (let index = 1; index < canopy.length; index += 1) {
      const [prevZ, prevY] = canopy[index - 1];
      const [z, y] = canopy[index];
      m.beam([x, prevY, prevZ], [x, y, z], 0.04, 0x9a372e);
    }
  }
  for (const [z, y] of [canopy[0], canopy[3], canopy.at(-1)]) {
    m.beam([cartLeft - 0.08, y + 0.015, z], [cartRight + 0.08, y + 0.015, z], 0.052, wood);
    for (const x of [cartLeft - 0.08, cartRight + 0.08]) {
      m.rock(x, y + 0.014, z, 0.09, 0.09, 0.095, 'gold');
    }
  }
}

function crate(m, x, y, z, width, height, depth) {
  m.box(x, y, z, width, height, depth, wood);
  const front = z + depth / 2 + 0.015;
  for (const side of [-1, 1]) {
    m.box(x + side * (width / 2 - 0.039), y, front, 0.071, height, 0.055, 'wood');
  }
  m.beam([x - width / 2 + 0.034, y + 0.045, front], [x + width / 2 - 0.03, y + height - 0.04, front], 0.046, 'wood');
  m.beam([x + width / 2 - 0.034, y + 0.045, front], [x - width / 2 + 0.03, y + height - 0.04, front], 0.046, 'wood');
  for (const line of [y + 0.032, y + height - 0.043]) {
    m.box(x, line, front + 0.014, width, 0.055, 0.059, 'wood');
  }
}

function sack(m, x, y, z, width, height) {
  m.rock(x, y + height * 0.39, z, width, height * 0.55, width * 0.77, 0xd8b27e);
  m.rock(x, y + height * 0.93, z, width * 0.44, height * 0.095, width * 0.48, 0xd8b27e);
  m.beam([x - width * 0.34, y + height * 0.86, z], [x + width * 0.34, y + height * 0.84, z], 0.035, 'darkwood');
}

function openCargo(m) {
  crate(m, -1.37, 0.85, 0.35, 0.79, 0.63, 0.78);
  crate(m, -1.16, 1.48, 0.24, 0.62, 0.35, 0.59);
  crate(m, -0.39, 0.85, -0.48, 0.69, 0.46, 0.54);
  for (const [y, z, material] of [[0.99, 0.78, 'blue'], [1.17, 0.74, 'rust'], [1.35, 0.66, 0xe3bb7d]]) {
    m.beam([-0.89, y, z], [-0.19, y, z], 0.14, material);
    m.rock(-0.18, y, z, 0.042, 0.079, 0.082, material);
    m.rock(-0.14, y, z, 0.027, 0.038, 0.041, 0x9b7255);
  }
  sack(m, 0.1, 0.87, 0.48, 0.32, 0.66);
  sack(m, 0.22, 0.86, -0.16, 0.39, 0.95);
  barrel(m, 1.45, 0.84, -0.4, 0.35, 0.70, 0xb77b3c);
  vessel(m, 1.10, 0.44, [[0.85, 0.18], [1, 0.25, copperDark], [1.33, 0.27, copper], [1.45, 0.14, copperLight], [1.52, 0.15, copper]]);
  horizontalRing(m, 1.10, 1.52, 0.44, 0.142, 0.053, copperDark, 10);
}

function coveredCargo(m) {
  const crossSections = cartCoverSections;
  const ribs = [-1.59, -1.29, -0.85, -0.34, 0.20, 0.62, 1.15, 1.55, 1.81];
  const folds = [-0.35, 0.015, -0.12, -0.015, 0.04, -0.16, -0.02, -0.09, -0.35];
  for (let column = 1; column < ribs.length; column += 1) {
    for (let row = 1; row < crossSections.length; row += 1) {
      const [prevZ, prevY] = crossSections[row - 1];
      const [z, y] = crossSections[row];
      const a = [ribs[column - 1], prevY + folds[column - 1], prevZ];
      const b = [ribs[column], prevY + folds[column], prevZ];
      const c = [ribs[column - 1], y + folds[column - 1], z];
      const d = [ribs[column], y + folds[column], z];
      m.triangle(a, b, c, column % 2 ? 0x58646a : 0x747d7a);
      m.triangle(b, d, c, column % 2 ? 0x697476 : 0x535e65);
    }
  }
  for (const x of [ribs[0], ribs.at(-1)]) {
    for (let row = 1; row < crossSections.length; row += 1) {
      const [prevZ, prevY] = crossSections[row - 1];
      const [z, y] = crossSections[row];
      m.triangle([x, 0.80, 0], [x, prevY - 0.35, prevZ], [x, y - 0.35, z], 0x4f5b61);
    }
  }
  for (const [x, index] of [[-0.85, 2], [0.62, 5]]) {
    m.beam([x, 0.85, 1.01], [x, 1.00 + folds[index], 0.95], 0.054, 0xc89c60);
    for (let row = 1; row < crossSections.length; row += 1) {
      const [prevZ, prevY] = crossSections[row - 1];
      const [z, y] = crossSections[row];
      m.beam([x, prevY + folds[index] + 0.026, prevZ + 0.008], [x, y + folds[index] + 0.026, z + 0.008], 0.055, 0xc89c60);
    }
    m.rock(x, 0.96, 1.012, 0.093, 0.059, 0.043, 'gold');
  }
}

function cart(m, stalled) {
  m.box(-0.03, 0.67, 0, 3.67, 0.18, 2.05, axleWood);
  for (let index = 0; index < 9; index += 1) {
    m.box(-1.66 + index * 0.411, 0.84, 0, 0.397, 0.083, 1.98, index % 2 ? 'wood' : wood);
  }
  for (const z of [-1.02, 1.02]) {
    m.box(-0.03, 0.70, z, 3.75, 0.13, 0.134, 'darkwood');
    m.box(-0.03, 0.83, z, 3.74, 0.17, 0.129, 'wood');
    m.beam([-1.90, 0.98, z], [1.85, 0.98, z], 0.066, wood);
    m.beam([1.65, 0.74, z], [2.66, 0.76, z * 0.86], 0.16, wood);
    m.box(2.66, 0.69, z * 0.86, 0.19, 0.16, 0.179, 'wood');
  }
  for (const x of cartAxles) {
    m.beam([x, 0.60, -cartWheelZ], [x, 0.60, cartWheelZ], 0.16, axleWood);
    for (const z of [-cartWheelZ, cartWheelZ]) wheel(m, x, z);
  }
  for (const x of cartPostX) {
    m.box(x, 0.78, 0, 0.14, 0.20, 2.02, 'wood');
    for (const [z, y] of cartPostTops) {
      m.beam([x, 0.82, z * 0.83], [x, y, z], 0.146, wood);
      m.rock(x, y - 0.10, z, 0.106, 0.086, 0.106, 'gold');
      m.box(x, 0.92, z * 0.84, 0.21, 0.12, 0.18, 'wood');
    }
  }
  if (stalled) coveredCargo(m);
  else {
    openCargo(m);
    m.beam([1.32, 2.72, 1.20], [1.32, 2.49, 1.32], 0.055, 'iron');
  }
  cartCanopy(m);
}

// Keep the awning, supports and rolling chassis in the same shadow registration.
// The solar silhouette omits paint and trim but retains openings between real solids.
function cartShadow(stalled) {
  const occluders = [];
  const quad = (a, b, c, d) => [[a, b, c], [b, d, c]];
  function canopyStrip(left, right, contour) {
    for (let section = 1; section < contour.length; section++) {
      const [z0, y0] = contour[section - 1];
      const [z1, y1] = contour[section];
      occluders.push(quad([left, y0, z0], [right, y0, z0], [left, y1, z1], [right, y1, z1]));
    }
  }
  function boxSides(a, b) {
    const sides = [];
    for (let i = 0; i < 4; i++) {
      const next = (i + 1) % 4;
      sides.push(...quad(a[i], a[next], b[i], b[next]));
    }
    sides.push(...quad(a[0], a[1], a[3], a[2]), ...quad(b[0], b[1], b[3], b[2]));
    occluders.push(sides);
  }
  function horizontalFrame(x, y, z, width, depth) {
    return [[x - width / 2, y, z - depth / 2], [x + width / 2, y, z - depth / 2],
      [x + width / 2, y, z + depth / 2], [x - width / 2, y, z + depth / 2]];
  }
  canopyStrip(cartLeft, cartRight, canopy);
  for (const [z, y] of [canopy[0], canopy.at(-1)]) {
    occluders.push(quad([cartLeft, y, z], [cartRight, y, z], [cartLeft, y - 0.13, z], [cartRight, y - 0.13, z]));
  }
  boxSides(horizontalFrame(-0.03, 0.67, 0, 3.67, 2.05), horizontalFrame(-0.03, 0.92, 0, 3.67, 2.05));
  for (const x of cartPostX) {
    for (const [z, y] of cartPostTops) {
      boxSides(horizontalFrame(x, 0.82, z * 0.83, 0.146, 0.146), horizontalFrame(x, y, z, 0.146, 0.146));
    }
  }
  for (const x of cartAxles) {
    boxSides(horizontalFrame(x, 0.52, 0, 0.16, 2 * cartWheelZ), horizontalFrame(x, 0.68, 0, 0.16, 2 * cartWheelZ));
    for (const z of [-cartWheelZ, cartWheelZ]) {
      const rim = (angle, radius) => [x + radius * Math.cos(angle), cartWheelHub + radius * Math.sin(angle), z];
      const wheelTriangles = [];
      for (let i = 0; i < 8; i++) {
        const a = tau * i / 8;
        const b = tau * (i + 1) / 8;
        wheelTriangles.push(...quad(rim(a, cartWheelRadius + 0.0675), rim(b, cartWheelRadius + 0.0675),
          rim(a, cartWheelRadius - 0.0675), rim(b, cartWheelRadius - 0.0675)));
        const spoke = (r, side) => {
          const [px, py] = rim(a, r);
          return [px - side * 0.0345 * Math.sin(a), py + side * 0.0345 * Math.cos(a), z];
        };
        wheelTriangles.push(...quad(spoke(0, -1), spoke(0, 1), spoke(0.49, -1), spoke(0.49, 1)));
      }
      occluders.push(wheelTriangles);
    }
  }
  if (stalled) canopyStrip(-1.29, 1.55, cartCoverSections);
  return { occluders };
}

export const models = {
  processing: {
    draw: processing,
    anchors: { prop: processingWheelMount.position, smoke: [0.62, 3.87, -0.83], sign: [-0.26, 0, 1.9] },
  },
  refining: {
    draw: refining,
    anchors: { smoke: [2.02, 3.90, 0.70], sign: [0.23, 0, 1.95] },
  },
  research: {
    draw: research,
    anchors: { bubbles: [1.52, 1.36, 2.28], sign: [-0.72, 0, 2.36] },
  },
  merchant: {
    draw: (m) => cart(m, false),
    shadow: () => cartShadow(false),
    anchors: { pennant: [2.05, 3.18, -0.43], lantern: [1.32, 2.49, 1.32], wheels: wheelContacts, sign: [0, 0, 1.12] },
  },
  'merchant-closed': {
    draw: (m) => cart(m, true),
    shadow: () => cartShadow(true),
    anchors: { wheels: wheelContacts, sign: [0, 0, 1.12] },
  },
};

function liveWoodEntrance(draw, entrance, label) {
  const { x, y, z, width, height, hinge = -1 } = entrance;
  return {
    structure: { draw: mesh => draw(mesh, 0, 'frame') },
    doors: [{
      label,
      angle: hinge * 0.51 * Math.PI,
      pivot: estateDoorPivot(entrance),
      draw: mesh => mesh.door(x, y, z, width, height, 'wood', { hinge, part: 'leaf' }),
    }],
  };
}

export const liveParts = {
  refining: liveWoodEntrance(refining, entrances.refining, 'Refining door'),
  research: liveWoodEntrance(research, entrances.research, 'Research door'),
};
