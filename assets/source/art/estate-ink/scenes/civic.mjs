import { estateDoorPivot, estateTurnPoint } from '../../../../../scripts/estate-ink-kit.mjs';

const honey = 0xa4713d;
const oak = 0x996136;
const edge = 0xc59154;
const shadow = 0x503624;
const limestone = 0xb59b80;
const roofCopper = 0xb45432;
const roofJade = 0x4d7652;
const roofBlue = 0x50737b;
const kraft = 0xc79957;
const paper = 0xf6dfab;

// The four civic models face +Z. Each separate sprite attaches to anchors.prop.
function foundation(m, w, d, h = 0.34) {
  m.box(0, 0, 0, w, h, d, 'stone');
  const columns = Math.round(w / 0.55);
  const depth = Math.round(d / 0.55);
  const shades = [0xb49b7e, 0xa18b79, 0x927d6b, 0xc2a78a, 0xa69783];
  for (let row = 0; row < 2; row += 1) {
    const y = row * h / 2 + 0.025;
    for (let i = 0; i < columns; i += 1) {
      const spacing = w / columns;
      const x = (i + 0.5) * spacing - w / 2;
      m.box(x, y, d / 2, spacing - 0.045, h / 2 - 0.037, 0.075, shades[(i + row * 2) % shades.length]);
    }
    for (const side of [-1, 1]) {
      for (let i = 0; i < depth; i += 1) {
        const spacing = d / depth;
        const z = (i + 0.5) * spacing - d / 2;
        m.box(side * w / 2, y, z, 0.075, h / 2 - 0.037, spacing - 0.045, shades[(i + row * 2 + 1) % shades.length]);
      }
    }
  }
  m.box(0, h, 0, w + 0.12, 0.095, d + 0.12, limestone);
}

function chimney(m, x, y, z, height, width = 0.63) {
  const rows = Math.ceil(height / 0.21);
  const courses = height / rows;
  const shades = [0xae9077, 0xc3a48c, 0x9f826c, 0xb99b81];
  m.box(x, y, z, width, height, width, 0x89725f);
  for (let row = 0; row < rows; row += 1) {
    for (const side of [-1, 1]) {
      const offset = (row % 2 ? 0.04 : -0.04) * side;
      m.box(x + side * width / 4 + offset, y + row * courses + 0.013, z + width / 2, width / 2 - 0.035, courses - 0.026, 0.047, shades[(row + (side > 0 ? 1 : 0)) % shades.length]);
      m.box(x + side * width / 2, y + row * courses + 0.013, z, 0.047, courses - 0.026, width - 0.017, shades[(row + 2) % shades.length]);
    }
  }
  m.box(x, y + height, z, width + 0.16, 0.15, width + 0.16, 0xc9ab8b);
  m.box(x, y + height + 0.15, z, width * 0.61, 0.019, width * 0.61, 'dark');
}

function sideWindow(m, x, y, z, width, height) {
  m.box(x, y - 0.06, z, 0.15, height + 0.12, width + 0.18, shadow);
  m.box(x, y, z, 0.185, height, width, 'window');
  m.box(x, y + height * 0.47, z, 0.21, 0.045, width, oak);
  m.box(x, y, z, 0.21, height, 0.05, oak);
  m.box(x, y - 0.12, z, 0.32, 0.11, width + 0.24, edge);
}

function shrubs(m, x, z, scale, blossoms) {
  for (const [dx, dz, height, size, hue] of [
    [-0.24, 0.01, 0.21, 0.37, 0x517f30],
    [0.02, -0.16, 0.29, 0.42, 0x64923d],
    [0.32, 0.04, 0.19, 0.34, 0x719f3d],
  ]) {
    m.rock(x + dx * scale, height * scale, z + dz * scale, size * scale, height * scale, size * scale, hue);
  }
  for (const [dx, dz, height] of [[-0.32, 0.21, 0.31], [-0.08, 0.26, 0.46], [0.16, 0.22, 0.39], [0.35, 0.16, 0.32]]) {
    m.rock(x + dx * scale, height * scale, z + dz * scale, 0.078 * scale, 0.047 * scale, 0.081 * scale, blossoms);
    m.rock(x + dx * scale, (height + 0.036) * scale, z + dz * scale, 0.033 * scale, 0.02 * scale, 0.038 * scale, 'gold');
  }
}

function frontFrame(m, x, z, w, bottom, top) {
  m.box(x, bottom, z, w, 0.15, 0.14, oak);
  m.box(x, top - 0.16, z, w, 0.16, 0.14, shadow);
  for (const side of [-1, 1]) {
    m.box(x + side * (w / 2 - 0.08), bottom, z, 0.16, top - bottom, 0.15, oak);
    m.beam([x + side * (w / 2 - 0.13), bottom + 0.16, z + 0.025], [x + side * (w / 2 - 0.46), bottom + 0.57, z + 0.025], 0.10, honey);
  }
}

const portalWood = 0x85522f;
const portalSwing = Math.PI * 0.455;
const portalHinge = (x, y, z, width, side) => [x + side * width / 2, y, z + 0.065];

function portalLeaf(m, x, y, z, width, sideHeight, side) {
  const radius = width / 2;
  const spring = y + sideHeight;
  const center = x + side * radius * 0.5;
  m.box(center, y + 0.024, z + 0.082, radius - 0.013, sideHeight, 0.096, portalWood);
  m.box(center, y + 0.13, z + 0.135, radius - 0.044, 0.09, 0.064, shadow);
  for (let row = 0; row < 7; row += 1) {
    const h = (row + 0.6) * radius / 7;
    const span = Math.sqrt(radius ** 2 - h ** 2);
    m.box(x + side * span / 2, spring + row * radius / 7 - 0.025, z + 0.09, span, radius / 7 + 0.026, 0.08, portalWood);
  }
  m.box(x + side * 0.018, y + 0.04, z + 0.123, 0.036, sideHeight + radius - 0.09, 0.045, shadow);
  const windowX = x + side * radius * 0.53;
  m.box(windowX, y + sideHeight * 0.49, z + 0.102, width * 0.26, sideHeight * 0.33, 0.065, 'window');
  m.beam([windowX - width * 0.12, y + sideHeight * 0.49, z + 0.15],
    [windowX + width * 0.12, y + sideHeight * 0.82, z + 0.15], 0.033, oak);
  m.rock(x + side * 0.092, y + sideHeight * 0.37, z + 0.16, 0.037, 0.037, 0.025, 'gold');
}

function portalInterior(m, x, y, z, width, sideHeight) {
  const radius = width / 2;
  m.box(x, y, z - 1.66, width, sideHeight + radius, 0.11, 0x40302a);
  m.box(x, y - 0.035, z - 0.76, width, 0.035, 1.68, 0x8b735c);
}

function portal(m, x, y, z, width, sideHeight, phase, part) {
  const radius = width / 2;
  const spring = y + sideHeight;
  for (const side of [-1, 1]) {
    for (let row = 0; row < 5; row += 1) {
      m.box(x + side * (radius + 0.095), y + row * sideHeight / 5 + 0.016, z + 0.055, 0.185, sideHeight / 5 - 0.025, 0.24, row % 2 ? 0xc2aa8e : limestone);
    }
  }
  const stones = 10;
  for (let i = 0; i < stones; i += 1) {
    const from = i * Math.PI / stones + 0.015;
    const to = (i + 1) * Math.PI / stones - 0.015;
    const position = (a) => [x + Math.cos(a) * (radius + 0.095), spring + Math.sin(a) * (radius + 0.095), z + 0.055];
    m.beam(position(from), position(to), 0.183, i % 2 ? limestone : 0xc5ad92);
  }
  if (phase > 0 || part === 'frame') {
    portalInterior(m, x, y, z, width, sideHeight);
    if (part !== 'frame') {
      for (const side of [-1, 1]) {
        m.turn(side * phase * portalSwing, portalHinge(x, y, z, width, side),
          () => portalLeaf(m, x, y, z, width, sideHeight, side));
      }
    }
    return;
  }
  m.door(x, y, z + 0.025, width, sideHeight, portalWood);
  // The arched boards form the upper part of the closed double door.
  for (let row = 0; row < 7; row += 1) {
    const h = (row + 0.6) * radius / 7;
    const span = 2 * Math.sqrt(radius ** 2 - h ** 2);
    m.box(x, spring + row * radius / 7 - 0.025, z + 0.09, span, radius / 7 + 0.026, 0.08, portalWood);
  }
  m.box(x, y + 0.04, z + 0.12, 0.05, sideHeight + radius - 0.09, 0.065, shadow);
  for (const side of [-1, 1]) {
    m.box(x + side * radius * 0.53, y + sideHeight * 0.49, z + 0.102, width * 0.26, sideHeight * 0.33, 0.065, 'window');
    m.beam([x + side * radius * 0.53 - width * 0.12, y + sideHeight * 0.49, z + 0.15],
      [x + side * radius * 0.53 + width * 0.12, y + sideHeight * 0.82, z + 0.15], 0.033, oak);
    m.rock(x + side * 0.092, y + sideHeight * 0.37, z + 0.16, 0.037, 0.037, 0.025, 'gold');
  }
}

function stoneSteps(m, x, z, width, height, count = 3) {
  for (let step = 0; step < count; step += 1) {
    const depth = 0.35 * (count - step);
    m.box(x, step * height / count, z - step * 0.175, width - step * 0.08, height / count, depth, step % 2 ? 0xc5b295 : limestone);
  }
}

function note(m, x, y, z, w, h, seal) {
  m.box(x + 0.015, y - 0.027, z, w, h, 0.026, shadow);
  m.box(x, y, z + 0.019, w, h, 0.033, paper);
  m.box(x, y + h - 0.095, z + 0.042, w * 0.69, 0.035, 0.02, 0xb28752);
  for (let row = 0; row < Math.floor(h / 0.12) - 1; row += 1) {
    m.box(x - w * (row % 2 ? 0.09 : 0.02), y + h - 0.19 - row * 0.09, z + 0.042, w * (row % 2 ? 0.56 : 0.68), 0.019, 0.02, 0xc19d6b);
  }
  m.rock(x, y + h - 0.025, z + 0.06, 0.043, 0.043, 0.023, 'iron');
  if (seal) m.rock(x + w * 0.3, y + 0.10, z + 0.066, 0.064, 0.065, 0.023, 'rust');
}

function crate(m, x, y, z, w, h = w, d = w) {
  m.box(x, y, z, w, h, d, honey);
  const front = z + d / 2;
  m.box(x, y + 0.075, front, w - 0.105, h - 0.15, 0.065, shadow);
  for (const level of [y + 0.035, y + h - 0.075]) m.box(x, level, front + 0.035, w, 0.067, 0.075, edge);
  for (const side of [-1, 1]) {
    m.box(x + side * (w / 2 - 0.043), y, front + 0.035, 0.085, h, 0.075, edge);
    m.beam([x + side * (w / 2 - 0.06), y + 0.076, front + 0.07],
      [x - side * (w / 2 - 0.06), y + h - 0.076, front + 0.07], 0.057, edge);
    m.box(x + side * w / 2, y + 0.06, z, 0.05, h - 0.12, d - 0.15, 0x795131);
    m.beam([x + side * (w / 2 + 0.035), y + 0.075, z - d / 2 + 0.055],
      [x + side * (w / 2 + 0.035), y + h - 0.075, front - 0.055], 0.058, edge);
  }
  m.box(x, y + h, z, w + 0.05, 0.06, d + 0.034, edge);
  for (const side of [-1, 1]) m.box(x + side * w * 0.16, y + h + 0.06, z, 0.026, 0.013, d * 0.87, shadow);
}

function parcel(m, x, y, z, w, h, d) {
  m.box(x, y, z, w, h, d, kraft);
  m.box(x, y + h, z, w, 0.025, 0.042, paper);
  m.box(x, y + h, z, 0.044, 0.027, d, paper);
  m.box(x, y, z + d / 2, 0.044, h, 0.02, paper);
}

const operationsFoundation = 0.39;
const operationsDoor = [0, operationsFoundation + 0.095, 2.18, 1.62, 1.18];

function operations(m, phase = 0, doorPart = 'all') {
  m.ground(0, 0.28, 8.9, 5.75, 'grass');
  m.paving(0, 2.75, 2.43, 1.02, 'path');
  const foundationHeight = operationsFoundation;
  foundation(m, 7.55, 3.24, foundationHeight);

  // The closed door leaf covers a recess between the two front walls.
  const [, doorFloor, , openingWidth] = operationsDoor;
  const openingTop = 2.4;
  const porticoTie = 2.71;
  const loftSill = 2.86;
  m.box(0, 0.46, -0.56, 7.42, 2.03, 2.02, 'cream');
  m.box(0, openingTop, 1.285, openingWidth, 2.46 - openingTop, 1.67, 'cream');
  m.gable(0, 2.49, 0, 8.03, 3.7, 1.25, roofCopper, 'cream');
  m.gableCross(0, 2.46, 0.7, 3.13, 3.18, 1.66, roofCopper, 'cream');
  chimney(m, -2.21, 2.94, -0.68, 1.18);
  chimney(m, 2.73, 2.75, -0.41, 1.04, 0.55);

  for (const side of [-1, 1]) {
    m.box(side * 2.26, 0.46, 1.01, 2.90, 2.03, 1.12, 'cream');
    m.box(side * 1.0625, 0.46, 1.845, 0.505, 2.0, 0.55, 'cream');
    const bay = side * 2.50;
    frontFrame(m, bay, 1.61, 2.45, 0.46, 2.49);
    m.box(bay, 0.63, 1.64, 0.10, 1.68, 0.095, oak);
    for (const shift of [-0.57, 0.57]) {
      m.window(bay + shift, 1.10, 1.68, 0.48, 0.76);
      m.box(bay + shift, 1.03, 1.71, 0.64, 0.10, 0.19, limestone);
    }
    for (const depth of [-0.77, 0.66]) {
      sideWindow(m, side * 3.72, 1.12, depth, 0.54, 0.78);
      m.box(side * 3.72, 0.49, depth - 0.59, 0.16, 1.98, 0.13, oak);
    }
    m.box(side * 3.73, 0.49, 0, 0.13, 0.15, 3.19, oak);
    m.box(side * 3.73, 2.33, 0, 0.13, 0.13, 3.19, shadow);
    m.box(side * 1.37, 0.48, 2.13, 0.19, 1.98, 0.18, oak);
    m.box(side * 1.34, 0, 2.45, 0.33, 0.69, 0.38, 'stone');
    m.rock(side * 1.34, 0.73, 2.45, 0.18, 0.16, 0.19, limestone);
    m.beam([side * 1.37, 2.44, 2.20], [side * 1.16, porticoTie, 2.20], 0.11, oak);
    m.beam([0, 3.99, 2.28], [side * 1.58, 2.48, 2.29], 0.17, edge);
    m.beam([side * 1.16, porticoTie + 0.10, 2.23], [side * 0.52, 3.16, 2.23], 0.104, oak);
    m.box(side * 0.69, porticoTie + 0.10, 2.23, 0.11, 0.54, 0.11, oak);
    shrubs(m, side * 3.58, 1.97, 1.11, side === -1 ? 0xe7a38c : 0xe7c54a);
    m.rock(side * 3.22, 0.14, 2.68, 0.26, 0.18, 0.26, limestone);
  }
  m.box(0, openingTop, 2.065, 1.84, 0.17, 0.10, shadow);
  m.box(0, porticoTie, 2.20, 2.36, 0.11, 0.12, shadow);
  m.box(0, porticoTie + 0.10, 2.23, 0.14, 3.88 - porticoTie - 0.10, 0.15, oak);
  m.window(0, loftSill + 0.08, 2.32, 0.58, 0.62);
  m.box(0, loftSill, 2.36, 0.77, 0.14, 0.22, limestone);
  m.box(0, 0, 1.82, 2.36, foundationHeight, 0.50, 'stone');
  m.box(0, foundationHeight, 1.82, 2.36, doorFloor - foundationHeight, 0.50, limestone);
  stoneSteps(m, 0, 2.53, 2.36, doorFloor);
  portal(m, ...operationsDoor, phase, doorPart);

  m.box(1.65, 1.44, 1.67, 0.16, 0.49, 0.16, shadow);
  m.beam([1.65, 1.55, 1.73], [1.65, 1.98, 2.19], 0.11, oak);
  m.box(1.65, 1.94, 1.98, 0.18, 0.15, 0.67, oak);
  m.rock(1.65, 1.94, 2.295, 0.076, 0.076, 0.076, 'iron');
}

const taskSill = 0.20;
const taskDoor = { x: -2.16, y: taskSill, z: -1.27, width: 1.12, height: 1.94, hinge: -1 };
const taskDoorYaw = -Math.PI / 2;
const taskDoorMount = [taskDoor.x, 0, taskDoor.z];

function taskOfficeDoor(m, phase, part) {
  const { x, y, z, width, height, hinge } = taskDoor;
  m.turn(taskDoorYaw, taskDoorMount, () => {
    if (part !== 'frame') {
      m.door(x, y, z, width, height, 0x976039, { phase, hinge, part: 'leaf' });
    }
    if (part === 'leaf') return;
    const jambWidth = 0.055;
    const jambOffset = (width + jambWidth) / 2;
    for (const side of [-1, 1]) {
      m.box(x + side * (jambOffset + 0.0025), y, z + 0.025, jambWidth, height + 0.07, 0.18, oak);
    }
    m.box(x, y + height, z + 0.025, 2 * jambOffset + jambWidth + 0.005, 0.15, 0.20, shadow);
    m.box(x, y - 0.085, z + 0.08, width + 0.14, 0.085, 0.41, limestone);
    m.box(x, 0, z + 0.31, width + 0.22, 0.10, 0.64, 'stone');
  });
}

function taskOffice(m, phase, part) {
  const centerX = -0.24, centerZ = -1.28;
  const front = -0.19, rear = -2.37, side = taskDoor.x;
  const wallTop = 2.48;
  const { z, width, height } = taskDoor;
  m.box(centerX, 0, centerZ, 3.84, taskSill, front - rear, 'stone');
  m.box(centerX, taskSill, front, 3.84, wallTop - taskSill, 0.16, 'cream');
  m.box(centerX, taskSill, rear, 3.84, wallTop - taskSill, 0.16, 'cream');
  m.box(1.68, taskSill, centerZ, 0.16, wallTop - taskSill, front - rear, 'cream');
  for (const [start, end] of [[rear, z - width / 2], [z + width / 2, front]]) {
    m.box(side, taskSill, (start + end) / 2, 0.17, wallTop - taskSill, end - start, 'cream');
  }
  m.box(side, taskSill + height, z, 0.17, wallTop - taskSill - height, width, 'cream');
  for (const depth of [rear, front]) {
    for (const x of [side, 1.68]) {
      m.box(x, taskSill, depth, 0.17, wallTop - taskSill, 0.17, oak);
    }
  }
  m.box(centerX, 2.36, rear, 3.87, 0.11, 0.17, oak);
  m.box(centerX, 2.36, front, 3.87, 0.11, 0.17, oak);
  m.box(side, 2.36, centerZ, 0.18, 0.11, 2.20, oak);
  m.gable(centerX, wallTop, centerZ, 4.15, 2.45, 0.66, roofJade, 'cream');
  sideWindow(m, 1.69, 1.01, -1.06, 0.64, 0.75);
  taskOfficeDoor(m, phase, part);
}

function tasks(m, phase = 1, doorPart = 'all') {
  m.ground(0, 0.17, 6.25, 3.82, 'grass');
  taskOffice(m, phase, doorPart);
  for (const side of [-1, 1]) {
    const x = side * 1.83;
    m.box(x, 0, 0.17, 0.65, 0.18, 0.68, 'stone');
    m.box(x, 0.18, 0.17, 0.51, 0.17, 0.55, limestone);
    m.box(x, 0.34, 0.16, 0.30, 2.72, 0.38, oak);
    m.box(x - 0.044, 0.38, 0.36, 0.072, 2.53, 0.026, edge);
    m.box(x, 2.53, -0.25, 0.25, 0.24, 1.55, honey);
    m.beam([x, 2.2, 0.20], [x, 2.61, 0.73], 0.145, oak);
    m.beam([x, 2.2, -0.05], [x, 2.61, -0.88], 0.13, oak);
    m.rock(x, 2.73, 0.74, 0.114, 0.12, 0.114, edge);
    shrubs(m, side * 2.36, 0.64, 1.07, side === -1 ? 0xe6bc49 : 0xf4e5ba);
    m.rock(side * 1.72, 0.12, 0.82, 0.30, 0.14, 0.2, 'stone');
  }

  m.box(0, 0.77, 0.12, 3.38, 1.81, 0.17, shadow);
  const boards = [0xa67141, 0xb47f48, 0xad7643, 0x976335, 0xbd8b50, 0xa76e3d];
  for (let i = 0; i < boards.length; i += 1) m.box(0, 0.8 + i * 0.288, 0.24, 3.39, 0.273, 0.095, boards[i]);
  m.box(0, 0.72, 0.34, 3.75, 0.16, 0.19, edge);
  m.box(0, 2.44, 0.33, 3.73, 0.17, 0.19, edge);
  note(m, -1.02, 1.36, 0.31, 0.56, 0.67, true);
  note(m, -1.16, 0.91, 0.31, 0.37, 0.39, false);
  note(m, -0.24, 1.65, 0.31, 0.50, 0.47, false);
  note(m, -0.15, 0.92, 0.31, 0.61, 0.55, true);
  note(m, 0.83, 1.17, 0.31, 0.76, 0.92, true);
  note(m, 1.38, 0.89, 0.31, 0.23, 0.26, false);

  // The canvas sags between the ridge and eaves, with battens bracing its ends.
  const widths = [0.37, 0.39, 0.10, 0.51, 0.48, 0.12, 0.44, 0.50, 0.11, 0.44, 0.42, 0.36];
  const canvas = [0x427b77, 0x5e9d93, 0xce7351, 0xe7d1a1, 0xf3e0b2, 0xcf7754,
    0xf3e0b2, 0xe7d1a1, 0xcd7452, 0xeed9ac, 0x5e9d93, 0x427b77];
  let cursor = -widths.reduce((sum, width) => sum + width, 0) / 2;
  for (let i = 0; i < widths.length; i += 1) {
    const width = widths[i];
    for (const side of [-1, 1]) {
      const eave = -0.06 + side * 0.96;
      const fold = -0.06 + side * 0.48;
      const start = side === 1 ? cursor : cursor + width;
      const across = [width * side, 0, 0];
      const light = canvas[i];
      const crease = light - 0x0c0b09;
      m.face([start, 2.67, eave], across, [0, 0.15, fold - eave], 8, 8,
        (x, y) => x === 0 || y === 7 ? crease : light);
      m.face([start, 2.82, fold], across, [0, 0.35, -0.06 - fold], 8, 8,
        (x) => x === 0 ? crease : light);
      m.box(cursor + width / 2, 2.59, eave, width + 0.008, 0.12, 0.069, light);
    }
    cursor += width;
  }
  m.beam([-cursor, 3.18, -0.06], [cursor, 3.18, -0.06], 0.095, 0x739186);
  for (const side of [-1, 1]) {
    const x = side * cursor;
    m.beam([x, 2.65, -1.02], [x, 2.82, -0.54], 0.15, edge);
    m.beam([x, 2.82, -0.54], [x, 3.2, -0.06], 0.15, edge);
    m.beam([x, 3.2, -0.06], [x, 2.82, 0.42], 0.15, honey);
    m.beam([x, 2.82, 0.42], [x, 2.65, 0.9], 0.15, honey);
    m.rock(x, 3.23, -0.06, 0.147, 0.155, 0.14, edge);
  }
  m.box(1.96, 2.25, 0.50, 0.15, 0.38, 0.18, shadow);
  m.beam([1.96, 2.34, 0.58], [1.96, 2.52, 0.87], 0.095, oak);
  m.box(1.96, 2.51, 0.73, 0.14, 0.12, 0.41, oak);
  m.rock(1.96, 2.48, 0.985, 0.053, 0.066, 0.052, 'iron');
}

const ordersDoor = { x: 2.84, y: 0.525, z: -0.64, width: 1.12, height: 1.87, hinge: 1 };
const ordersSideOpening = { bottom: ordersDoor.y, top: ordersDoor.y + ordersDoor.height,
  minZ: ordersDoor.z - ordersDoor.width / 2, maxZ: ordersDoor.z + ordersDoor.width / 2 };
const ordersDoorYaw = Math.PI / 2;
const ordersDoorMount = [ordersDoor.x, 0, ordersDoor.z];

function ordersEntrance(m, phase, part = 'all') {
  const { x, y, z, width, height, hinge } = ordersDoor;
  const jambWidth = 0.055;
  const jambOffset = (width + jambWidth) / 2;
  m.turn(ordersDoorYaw, ordersDoorMount, () => {
    if (part === 'leaf') {
      m.door(x, y, z, width, height, 0x976039, { phase, hinge, handle: -1, part });
      return;
    }
    const localZ = z;
    m.box(x, y, localZ - 0.61, width + 0.08, height + 0.034, 0.06, 0x3a2c25);
    m.box(x, y - 0.054, localZ - 0.31, width + 0.04, 0.054, 0.63, 0x78614b);
    // Keep the visible inner lining just inside the outer casing plane.
    for (const side of [-1, 1]) {
      m.box(x + side * (jambOffset - 0.004), y, localZ - 0.30, jambWidth, height, 0.62, 0x6b5040);
    }
    m.box(x, y + height - 0.015, localZ - 0.30, width + 2 * jambWidth, 0.055, 0.62, shadow);
    if (part === 'frame') {
      const casingZ = localZ - 0.040;
      for (const side of [-1, 1]) {
        m.box(x + side * jambOffset, y, casingZ, jambWidth, height + 0.02, 0.113, 'darkwood');
      }
      m.box(x, y + height + 0.02, casingZ, width + 2 * jambWidth, 0.055, 0.113, 'darkwood');
      m.box(x, y - 0.036, casingZ, width, 0.036, 0.113, 'darkwood');
    } else {
      m.door(x, y, localZ, width, height, 0x976039, { phase, hinge, handle: -1, part, jambWidth });
    }
    m.box(x, 0.016, localZ + 0.53, 1.55, 0.171, 0.48, 'stone');
    m.box(x, 0.016, localZ + 0.34, 1.54, 0.338, 0.43, 'stone');
    m.box(x, 0.016, localZ + 0.095, 1.46, y - 0.016, 0.41, limestone);
  });
}

function orders(m, phase, doorPart = 'all') {
  m.ground(0, 0.1, 6.94, 5.1, 'grass');
  m.paving(-0.27, 2.235, 3.37, 0.99, 'path');
  foundation(m, 5.64, 3.63, 0.43);
  const opening = doorPart === 'frame' ? { ...ordersSideOpening, depth: 0.60 }
    : phase === undefined ? undefined : ordersSideOpening;
  m.box(0, 0.48, 0, 5.56, 1.95, 3.49, 'cream', opening);
  m.gableCross(0, 2.38, 0, 6.13, 4.18, 1.63, roofJade, 'cream');
  chimney(m, 1.76, 2.75, -0.66, 1.17);
  for (const side of [-1, 1]) {
    m.box(side * 2.79, 0.54, 1.71, 0.18, 1.84, 0.17, oak);
    m.box(side * 2.79, 0.54, -1.68, 0.18, 1.84, 0.17, oak);
    for (const y of [0.54, 2.2]) {
      if (doorPart === 'frame' && side === 1) {
        const { minZ, maxZ } = ordersSideOpening;
        m.box(2.8, y, (-1.74 + minZ) / 2, 0.13, 0.16, minZ + 1.74, oak);
        m.box(2.8, y, (maxZ + 1.74) / 2, 0.13, 0.16, 1.74 - maxZ, oak);
      } else m.box(side * 2.8, y, 0, 0.13, 0.16, 3.48, oak);
    }
    sideWindow(m, side * 2.8, 0.97, 0.5, 0.66, 0.81);
    m.beam([0, 4.01, 2.09], [side * 3.08, 2.36, 2.1], 0.16, honey);
    m.beam([side * 2.14, 2.07, 1.86], [side * 2.67, 2.36, 1.86], 0.15, oak);
    shrubs(m, side * 2.72, 1.65, 0.66, 0xf0d172);
  }
  m.box(0, 2.40, 2.09, 0.16, 1.56, 0.17, oak);
  m.box(0, 2.42, 1.84, 4.78, 0.18, 0.19, shadow);
  const counter = -0.27;
  m.box(counter, 0.88, 1.78, 3.67, 1.34, 0.13, 'darkwood');
  m.box(counter, 1.47, 1.89, 3.51, 0.10, 0.28, oak);
  m.box(counter + 0.25, 0.94, 1.88, 0.10, 1.23, 0.28, oak);
  for (const side of [-1, 1]) {
    const end = counter + side * 1.84;
    m.box(end, 0.57, 1.84, 0.21, 1.79, 0.24, oak);
    m.beam([end, 1.94, 1.95], [end - side * 0.42, 2.31, 1.95], 0.12, honey);
    m.beam([end - side * 0.15, 0.58, 1.88], [end - side * 0.15, 0.88, 2.08], 0.13, oak);
  }
  m.box(counter, 0.87, 1.97, 4.0, 0.14, 0.56, edge);
  m.box(counter, 1.52, 1.83, 3.58, 0.67, 0.10, 'window');
  for (const offset of [-1.81, -0.61, 0.61, 1.81]) {
    m.box(counter + offset, 1.52, 1.89, 0.085, 0.67, 0.15, oak);
  }
  m.box(counter, 1.54, 1.89, 3.67, 0.085, 0.15, oak);
  m.box(counter, 1.88, 1.89, 3.67, 0.055, 0.15, oak);
  m.box(counter, 2.19, 1.94, 3.98, 0.26, 0.38, honey);
  m.box(counter, 2.39, 2.18, 3.91, 0.085, 0.19, edge);
  parcel(m, -1.27, 1.02, 1.98, 0.70, 0.41, 0.37);
  parcel(m, -1.19, 1.57, 1.94, 0.54, 0.38, 0.28);
  parcel(m, -0.73, 1.57, 1.95, 0.26, 0.25, 0.22);
  for (const [x, y, w] of [[0.44, 1.06, 0.54], [1.02, 1.06, 0.41], [0.46, 1.6, 0.46], [0.97, 1.58, 0.37]]) {
    m.box(x, y, 2.02, w, w * 0.65, 0.09, paper);
    m.beam([x - w / 2, y + w * 0.60, 2.08], [x, y + w * 0.29, 2.08], 0.026, 0xb78758);
    m.beam([x + w / 2, y + w * 0.60, 2.08], [x, y + w * 0.29, 2.08], 0.026, 0xb78758);
  }

  m.box(-0.71, 2.81, 1.97, 0.18, 0.32, 0.13, oak);
  m.beam([-0.71, 2.88, 2.0], [-0.71, 3.08, 2.33], 0.091, oak);
  m.box(-0.71, 3.03, 2.17, 0.14, 0.13, 0.53, oak);
  m.rock(-0.71, 3.025, 2.43, 0.052, 0.053, 0.052, 'iron');
  if (phase !== undefined) ordersEntrance(m, phase, doorPart);
}

const warehouseDoor = { x: 0.72, y: 0.395, z: 1.79, width: 2.24, top: 2.36, slatCount: 13 };
const warehouseSlatPaint = [0x6b7d7b, 0x7c8c85, 0x75847f, 0x81918a];

function warehouseSlat(m, index) {
  const { x, y, z, width, top, slatCount } = warehouseDoor;
  const height = (top - y) / slatCount;
  const level = y + index * height;
  m.box(x, level, z, width, height, 0.061, warehouseSlatPaint[index % warehouseSlatPaint.length]);
  m.box(x, level, z + 0.038, width, index === 0 ? 0.055 : 0.024, 0.027, 0x495a58);
  m.box(x, level + height - 0.022, z + 0.035, width, 0.017, 0.023, 0xa0a99a);
  if (index === 1) {
    m.box(x, level + 0.042, z + 0.068, 0.28, 0.045, 0.060, 0x3e504d);
    m.box(x + 0.34, level + 0.049, z + 0.050, 0.068, 0.061, 0.031, 'iron');
  }
}

function warehouse(m) {
  m.ground(0.18, 0.18, 8.28, 5.93, 'grass');
  m.paving(0.71, 2.57, 3.59, 0.97, 'path');
  const foundationHeight = 0.30;
  foundation(m, 6.38, 3.61, foundationHeight);
  const wall = 0x9b6d41;
  const back = -1.73;
  const doorFloor = foundationHeight + 0.095;
  const { x: doorX, top: openingTop, width: doorWidth } = warehouseDoor;
  const leftEdge = doorX - doorWidth / 2;
  const rightEdge = doorX + doorWidth / 2;
  m.box(0, 0.36, back, 6.24, 2.26, 0.16, wall);
  m.box(-3.07, 0.36, 0, 0.17, 2.26, 3.42, wall);
  m.box(3.07, 0.36, 0, 0.17, 2.26, 3.42, wall);
  m.box((leftEdge - 3.16) / 2, 0.36, 1.72, leftEdge + 3.16, 2.22, 0.16, wall);
  m.box(doorX, openingTop, 1.72, doorWidth, 2.62 - openingTop, 0.16, wall);
  m.box((rightEdge + 3.16) / 2, 0.36, 1.72, 3.16 - rightEdge, 2.22, 0.16, wall);
  // Keep the path from the loading apron to the stock room unobstructed.
  m.box(-0.58, 0.40, 0.3, 1.46, 1.79, 0.13, shadow);
  m.box(2.04, 0.40, 0.3, 1.48, 1.79, 0.13, shadow);
  m.gable(0, 2.61, 0, 6.91, 4.22, 1.39, roofBlue, honey);

  const planks = [0xb27e4d, 0x976b41, 0xa37445, 0x835b36, 0xab7b49];
  for (const side of [-1, 1]) {
    for (let plank = 0; plank < 11; plank += 1) {
      m.box(side * 3.16, 0.41, -1.55 + plank * 0.31, 0.08, 2.10, 0.289, planks[plank % planks.length]);
    }
    m.box(side * 3.2, 0.52, 0, 0.13, 0.15, 3.52, shadow);
    m.box(side * 3.2, 2.25, 0, 0.13, 0.15, 3.52, oak);
    m.beam([side * 3.43, 2.63, 2.12], [side * 3.43, 4.01, 0], 0.13, edge);
    m.beam([side * 3.43, 4.01, 0], [side * 3.43, 2.63, -2.12], 0.13, honey);
    m.box(side * 3.28, 2.55, 0, 0.13, 1.34, 0.135, shadow);
    m.beam([side * 3.29, 2.58, -1.08], [side * 3.29, 3.35, -0.15], 0.12, oak);
    m.beam([side * 3.29, 2.58, 1.08], [side * 3.29, 3.35, 0.15], 0.12, oak);
    shrubs(m, side * 3.32, 0.76, side === -1 ? 0.81 : 0.94, 0xd5b44e);
  }
  m.beam([-3.45, 4.02, 0], [3.45, 4.02, 0], 0.135, edge);
  for (let i = 0; i < 19; i += 1) {
    const x = -3.03 + i * 0.335;
    const insideOpening = x + 0.152 > leftEdge && x - 0.152 < rightEdge;
    const bottom = insideOpening ? openingTop + 0.02 : 0.41;
    m.box(x, bottom, 1.835, 0.304, 2.57 - bottom, 0.09, planks[i % planks.length]);
  }
  m.box(0, 2.44, 1.90, 6.39, 0.19, 0.21, oak);
  m.box(doorX, openingTop, 1.88, doorWidth + 0.34, 0.29, 0.46, 0x546966);
  m.box(doorX, openingTop + 0.038, 2.125, doorWidth + 0.23, 0.065, 0.065, 0x87918a);
  m.box(doorX, openingTop + 0.22, 2.091, doorWidth + 0.34, 0.058, 0.072, shadow);
  for (const edgeX of [leftEdge, rightEdge]) {
    const outward = Math.sign(edgeX - doorX);
    m.box(edgeX + outward * 0.067, doorFloor, 1.90, 0.134, openingTop - doorFloor, 0.19, 0x495e59);
    m.box(edgeX + outward * 0.042, doorFloor, 2.01, 0.034, openingTop - doorFloor, 0.063, 0x829189);
  }
  for (const x of [-3.12, -1.38, 2.72, 3.10]) {
    m.box(x, 0.37, 1.93, 0.16, 2.24, 0.19, honey);
    for (const y of [0.62, 2.16]) m.rock(x, y, 2.05, 0.034, 0.033, 0.028, 'iron');
  }
  for (const direction of [-1, 1]) {
    m.beam([-2.26 - direction * 0.66, 0.64, 1.96], [-2.26 + direction * 0.66, 1.75, 1.96], 0.098, edge);
  }
  m.box(-2.32, 1.72, 1.99, 1.48, 0.11, 0.18, shadow);
  for (let i = 0; i < 5; i += 1) {
    const x = -2.32 + (i - 2) * 0.25;
    m.beam([x, 1.74, 2.06], [x, 1.25, 2.64], 0.228, planks[(i + 1) % planks.length]);
  }
  m.beam([-2.95, 1.24, 2.66], [-1.69, 1.24, 2.66], 0.09, honey);

  stoneSteps(m, 0.75, 2.30, 3.49, doorFloor);
  crate(m, -2.84, 0, 2.55, 0.67);
  crate(m, -2.84, 0.73, 2.54, 0.63);
  crate(m, -2.01, 0, 2.63, 0.7);
  parcel(m, -2.02, 0.77, 2.6, 0.57, 0.37, 0.58);
  crate(m, -0.69, doorFloor, 1.12, 0.56);
  crate(m, -0.17, doorFloor, 1.08, 0.59);
  crate(m, 2.46, doorFloor, 1.18, 0.66);
  crate(m, 2.37, doorFloor + 0.73, 1.10, 0.60);
  crate(m, 1.66, doorFloor, 1.20, 0.71);
  for (const [x, z, scale] of [[2.52, 2.1, 1], [2.91, 2.37, 0.87]]) {
    m.rock(x, 0.3 * scale, z, 0.24 * scale, 0.31 * scale, 0.23 * scale, 0xd8bd8c);
    m.box(x, 0.58 * scale, z, 0.16 * scale, 0.15 * scale, 0.15 * scale, paper);
    m.box(x, 0.56 * scale, z, 0.19 * scale, 0.035, 0.17 * scale, oak);
  }

  // The moving sprite supplies its own horizontal spindle, rope and hook.
  m.box(3.01, 0.36, 1.91, 0.21, 2.17, 0.23, oak);
  m.box(3.2, 2.35, 2.01, 0.78, 0.18, 0.22, oak);
  m.box(3.49, 2.30, 2.39, 0.21, 0.20, 1.02, edge);
  m.beam([3.06, 1.66, 2.04], [3.48, 2.34, 2.73], 0.14, oak);
  m.rock(3.49, 2.39, 2.91, 0.105, 0.1, 0.07, 'iron');
}

export const models = {
  operations: { draw: operations, anchors: { prop: [1.65, 1.90, 2.32], sign: [0, 0, 3.17] } },
  tasks: { draw: tasks, anchors: { prop: [1.96, 2.44, 1.01], sign: [0, 0, 1.88] } },
  orders: { draw: orders, anchors: { prop: [-0.71, 2.98, 2.45], sign: [-0.27, 0, 2.75] } },
  warehouse: { draw: warehouse, anchors: { prop: [3.49, 2.39, 2.94], sign: [0.75, 0, 3.08] } },
};

export const liveParts = {
  operations: {
    structure: { draw: m => operations(m, 0, 'frame') },
    doors: [-1, 1].map(side => ({
      label: side === -1 ? 'Operations left door' : 'Operations right door',
      angle: side * portalSwing,
      pivot: portalHinge(...operationsDoor.slice(0, 4), side),
      draw: m => portalLeaf(m, ...operationsDoor, side),
    })),
  },
  tasks: {
    structure: { draw: m => tasks(m, 0, 'frame') },
    defaultOpen: true,
    passage: [
      [-1.05, taskSill, taskDoor.z],
      [taskDoor.x, taskSill, taskDoor.z],
      [-2.40, taskSill, taskDoor.z],
      [-2.52, 0.10, taskDoor.z],
      [-2.75, 0.10, taskDoor.z],
      [-2.83, 0, taskDoor.z],
      [-3.72, 0, taskDoor.z],
      [-3.72, 0, 1.77],
      [-1.28, 0, 1.93],
    ],
    reachAt: 4,
    clearAt: 6,
    doors: [{
      label: 'Task office wood door',
      angle: -0.51 * Math.PI,
      pivot: estateTurnPoint(estateDoorPivot(taskDoor), taskDoorYaw, taskDoorMount),
      draw: m => taskOfficeDoor(m, 0, 'leaf'),
    }],
  },
  orders: {
    structure: { draw: m => orders(m, 0, 'frame') },
    doors: [{
      label: 'Orders side door',
      angle: 0.51 * Math.PI,
      pivot: estateTurnPoint(estateDoorPivot(ordersDoor), ordersDoorYaw, ordersDoorMount),
      draw: m => ordersEntrance(m, 0, 'leaf'),
    }],
  },
  warehouse: {
    structure: { draw: warehouse },
    defaultOpen: true,
    passage: [
      [0.72, 0.395, 0.65],
      [0.72, 0.395, 1.79],
      [0.72, 0.395, 2.10],
      [0.72, 0.395 * 2 / 3, 2.15],
      [0.72, 0.395 * 2 / 3, 2.43],
      [0.72, 0.395 / 3, 2.50],
      [0.72, 0.395 / 3, 2.79],
      [0.72, 0, 2.85],
    ],
    reachAt: 3,
    clearAt: 4,
    doors: Array.from({ length: warehouseDoor.slatCount }, (_, index) => {
      const { x, y, z, top, slatCount } = warehouseDoor;
      return {
        label: `Warehouse roll-up slat ${index + 1}`,
        pivot: [x, y + index * (top - y) / slatCount, z],
        travel: [0, top - y, 0],
        hideAt: 1 - index / slatCount,
        draw: m => warehouseSlat(m, index),
      };
    }),
  },
};
