import { drawVoxelMountainRock } from './mine-voxel-rock.mjs';
import { drawLayeredCherry } from './cherry-layered.mjs';
import { mineRailEnd, mineRailGauge, mineRailHeight, mineRailStart, mineTrackFrame, mineTrackPoint } from './mine-track.mjs';
import { estateDoorPivot } from '../../../../../scripts/estate-ink-kit.mjs';

const oak = 0x976039;
const bark = 0x70462f;
const ochre = 0xdca24b;
const moss = 0x659644;
const leaf = 0x7aad4e;
const fern = 0x466e37;
const wheat = 0xe5ac36;
const hay = 0xeabb5b;
const soil = 0x8c5530;
const darkSoil = 0x78432b;
const coral = 0xe87f97;
const pink = 0xf2a9b1;
const ivory = 0xf4e1b8;
const barnRed = 0xb8503f;
const barnDarkRed = 0x8e3c34;
const sageTile = 0x486c52;
const reed = 0x849843;
const poolWater = 0x258da1;
const honey = 0xf5d480;
const fieldRoom = { x: 2.38, z: -1.55, floor: 0.10, eave: 2.34 };
const fishRoom = { x: -1.30, z: -3.18, floor: 0.12, eave: 2.35 };
const fieldDoor = { x: fieldRoom.x, y: fieldRoom.floor, z: fieldRoom.z + 0.74, width: 1.12, height: 1.95, hinge: -1, jambWidth: 0.055 };
const fishDoor = { x: fishRoom.x + 0.83, y: fishRoom.floor, z: fishRoom.z + 0.67, width: 1.10, height: 1.95, hinge: -1, jambWidth: 0.055 };
const barnRollup = { x: 0.20, y: 0.25, z: 0.55, width: 2.38, height: 1.99, slats: 10, travel: 2.13 };

function plankFacade(m, opening, west, east, eave, material, part) {
  const { x, y, z, width, height, hinge, jambWidth } = opening;
  const left = x - width / 2;
  const right = x + width / 2;
  m.box((west + left) / 2, y, z, left - west, eave - y, 0.15, material);
  m.box((right + east) / 2, y, z, east - right, eave - y, 0.15, material);
  m.box(x, y + height, z, width, eave - y - height, 0.15, material);
  m.door(x, y, z, width, height, 'wood', { hinge, jambWidth, part: 'frame' });
  if (part === 'all') m.door(x, y, z, width, height, 'wood', { hinge, part: 'leaf', phase: 1 });
}

function woodLeaf(label, opening) {
  const { x, y, z, width, height, hinge } = opening;
  return {
    label,
    pivot: estateDoorPivot(opening),
    angle: hinge * 0.51 * Math.PI,
    draw: mesh => mesh.door(x, y, z, width, height, 'wood', { hinge, part: 'leaf' }),
  };
}

function upright(m, x, z, height, width, material, bottom = 0) {
  m.box(x, bottom, z, width, height, width, material);
}

function fence(m, points) {
  points.forEach(([x, z], index) => {
    upright(m, x, z, 0.85, 0.19, oak);
    m.box(x, 0.85, z, 0.21, 0.07, 0.21, ochre);
    if (index === 0) return;
    const [previousX, previousZ] = points[index - 1];
    for (const height of [0.29, 0.63]) {
      m.beam([previousX, height, previousZ], [x, height, z], 0.12, 'wood');
    }
  });
}

function shrub(m, x, z, size) {
  m.shadowRock(x, size * 0.5, z, size, size * 0.53, size * 0.76, fern);
  m.shadowRock(x - size * 0.43, size * 0.65, z + size * 0.26, size * 0.61, size * 0.47, size * 0.57, moss);
  m.shadowRock(x + size * 0.36, size * 0.83, z - size * 0.1, size * 0.66, size * 0.61, size * 0.58, leaf);

  for (const [dx, y, dz, rx, ry, rz, color, direction] of [
    [-0.13, 0.39, 0.03, 0.81, 0.36, 0.58, fern, 2.62],
    [0.22, 0.87, -0.15, 0.64, 0.53, 0.46, moss, 0.32],
    [-0.49, 0.60, 0.19, 0.47, 0.29, 0.44, moss, 2.49],
    [0.52, 0.56, 0.19, 0.46, 0.29, 0.42, leaf, -0.42],
    [0.06, 0.50, 0.47, 0.48, 0.24, 0.37, 0x698d46, 1.26],
  ]) {
    m.canopy(x + dx * size, y * size, z + dz * size, rx * size, ry * size, rz * size, color, { direction });
  }
}

function flowers(m, x, z, bloom) {
  for (const [dx, dz, height] of [[-0.17, 0.04, 0.27], [0.1, -0.12, 0.37], [0.23, 0.13, 0.22]]) {
    m.beam([x + dx * 0.5, 0.03, z], [x + dx, height, z + dz], 0.044, fern);
    m.rock(x + dx, height, z + dz, 0.105, 0.073, 0.095, bloom);
    m.rock(x + dx, height + 0.033, z + dz, 0.044, 0.046, 0.044, honey);
  }
}

function fieldEquipmentShelter(m, part) {
  const { x, z, floor, eave } = fieldRoom;
  const front = fieldDoor.z;
  const back = z - 0.74;
  m.box(x, 0, z, 2.62, floor, 1.72, 'stone');
  m.box(x, 0, front + 0.21, 1.33, 0.05, 0.23, 'stone');
  for (const side of [-1, 1]) {
    const postX = x + side * 1.17;
    for (const row of [back, front]) {
      m.box(postX, floor, row, 0.23, 0.12, 0.23, 'stone');
      upright(m, postX, row, eave - floor - 0.12, 0.18, oak, floor + 0.12);
    }
    m.box(postX, floor, z, 0.14, eave - floor, front - back, 0xb48254);
    m.box(postX, eave - 0.17, z, 0.19, 0.17, 1.63, 'darkwood');
  }
  plankFacade(m, fieldDoor, x - 1.17, x + 1.17, eave, 0xb48254, part);
  m.box(x, eave - 0.17, front, 2.57, 0.17, 0.23, 'wood');
  m.box(x, eave - 0.17, back, 2.57, 0.17, 0.23, 'wood');
  m.box(x, floor, back, 2.34, eave - floor, 0.15, oak);
  m.box(x, 1.50, back + 0.06, 2.21, 0.11, 0.14, bark);
  const sideWindow = [x + 1.23, 0, z - 0.13];
  m.turn(Math.PI / 2, sideWindow, () => m.window(sideWindow[0], 1.03, sideWindow[2], 0.54, 0.55));
  m.gableCross(x, eave, z, 2.94, 1.92, 0.34, ochre, 'wood');

  // Tools stay at the back, outside the passage through the front door.
  const rack = back + 0.18;
  m.beam([x - 0.78, 0.23, rack], [x - 0.58, 1.78, rack], 0.052, oak);
  m.box(x - 0.58, 1.71, rack, 0.26, 0.065, 0.07, 'iron');
  for (const dx of [-0.09, 0, 0.09]) {
    m.box(x - 0.58 + dx, 1.63, rack, 0.032, 0.082, 0.035, 'iron');
  }
  m.beam([x - 0.33, 0.45, rack], [x - 0.21, 1.70, rack], 0.052, oak);
  m.box(x - 0.33, 0.22, rack, 0.19, 0.27, 0.055, 'iron');
}

function barrel(m, x, y, z, size) {
  m.rock(x, y + size * 0.56, z, size * 0.58, size * 0.53, size * 0.55, oak);
  for (const height of [0.21, 0.81]) {
    m.rock(x, y + size * height, z, size * 0.57, size * 0.045, size * 0.56, 'iron');
  }
  m.rock(x, y + size * 0.99, z, size * 0.43, size * 0.044, size * 0.41, 'darkwood');
}

function wheatStalk(m, x, z, height) {
  m.beam([x, 0.09, z], [x + 0.055, height + 0.11, z], 0.035, wheat);
  for (const [offset, y] of [[-0.04, 0.16], [0.1, 0.08]]) {
    m.rock(x + offset, height - y, z, 0.079, 0.125, 0.066, hay);
  }
  m.rock(x + 0.055, height + 0.025, z, 0.067, 0.15, 0.062, honey);
}

function tomatoPlant(m, x, z) {
  m.rock(x, 0.22, z, 0.27, 0.20, 0.22, fern);
  m.rock(x - 0.14, 0.28, z - 0.09, 0.19, 0.17, 0.16, leaf);
  m.rock(x - 0.105, 0.22, z + 0.145, 0.102, 0.10, 0.09, 0xc8482c);
  m.rock(x + 0.13, 0.36, z + 0.05, 0.11, 0.107, 0.098, 0xda5530);
}

function cabbage(m, x, z, size) {
  m.rock(x, 0.07 + size * 0.43, z, size, size * 0.5, size * 0.84, 0x54893d);
  m.rock(x - size * 0.32, 0.10 + size * 0.56, z, size * 0.67, size * 0.53, size * 0.67, leaf);
  m.rock(x + size * 0.14, 0.13 + size * 0.73, z - size * 0.12, size * 0.55, size * 0.44, size * 0.52, 0xa5c762);
}

function field(m, part = 'all') {
  m.ground(0, 0, 9.8, 5.8, 'grass');
  m.paving(-0.42, 0.32, 7.52, 4.54, soil);
  drawLayeredCherry(m, -3.0, -1.78);
  shrub(m, -4.02, -1.9, 0.5);
  shrub(m, 4.17, -1.76, 0.51);
  fieldEquipmentShelter(m, part);
  barrel(m, 3.17, 0.04, -0.36, 0.68);
  m.box(3.23, 0.10, -1.34, 0.58, 0.50, 0.51, 'wood');
  m.box(3.23, 0.60, -1.34, 0.67, 0.09, 0.59, ochre);
  const rows = [
    { z: -1.18, draw: (x, z, i) => {
      wheatStalk(m, x, z, 0.65 + (i % 3) * 0.07);
      wheatStalk(m, x - 0.2, z + 0.19, 0.56 + (i % 2) * 0.12);
    } },
    { z: -0.38, draw: (x, z) => tomatoPlant(m, x, z) },
    { z: 0.38, draw: (x, z) => cabbage(m, x, z, 0.31) },
    { z: 1.15, draw: (x, z) => cabbage(m, x, z, 0.22) },
    { z: 1.86, draw: (x, z) => cabbage(m, x, z, 0.14) },
  ];
  for (const { z, draw } of rows) {
    m.box(-0.76, 0.045, z, 6.37, 0.07, 0.56, darkSoil);
    for (let i = 0; i < 9; i += 1) {
      if ((z < 0 && i >= 7) || (z === 1.15 && i === 8)) continue;
      draw(-3.62 + i * 0.68, z, i);
    }
  }
  fence(m, [[-4.24, 0.96], [-4.37, -0.27], [-4.16, -1.62], [-3.26, -2.33], [-1.83, -2.46], [-0.40, -2.46], [0.99, -2.46]]);
  fence(m, [[3.70, -2.32], [4.37, -1.62], [4.5, -0.3], [4.5, 0.96], [4.24, 1.99], [3.41, 2.45], [3.03, 2.52]]);
  fence(m, [[-4.24, 0.96], [-3.99, 1.96], [-3.23, 2.44], [-1.98, 2.58], [-0.67, 2.58], [0.58, 2.58], [1.74, 2.58]]);
  m.rock(-4.24, 0.18, 1.98, 0.37, 0.26, 0.27, 'stone');
  flowers(m, -3.55, 2.60, ivory);
  flowers(m, 3.98, 2.34, pink);
  flowers(m, 2.87, 2.65, wheat);
}

function barnSideCladding(m, x, z, floor, header) {
  const width = 0.88;
  m.box(x, floor, z, width, header - floor, 0.14, barnRed);
  const face = z + 0.073;
  for (const dx of [-0.37, 0.37]) {
    m.box(x + dx, floor, face, 0.085, header - floor, 0.065, ivory);
  }
  for (const y of [floor + 0.05, header - 0.12]) {
    m.box(x, y, face, width, 0.082, 0.065, ivory);
  }
  m.beam([x - 0.35, floor + 0.09, face], [x + 0.35, header - 0.075, face], 0.075, ivory);
}

function bale(m, x, y, z, size) {
  m.rock(x, y + size * 0.32, z, size * 0.68, size * 0.37, size * 0.52, hay);
  for (const dx of [-size * 0.20, size * 0.20]) {
    m.beam([x + dx, y + size * 0.65, z - size * 0.20], [x + dx, y + size * 0.13, z + size * 0.46], 0.04, oak);
  }
}

function pastureForage(m, x, z, scale) {
  for (const [dx, dz, height, lean, color] of [
    [-0.26, -0.12, 0.43, -0.13, 0x6a963b], [0, -0.20, 0.50, 0.055, 0x8ca74c],
    [0.25, -0.07, 0.39, 0.13, 0x789e41], [-0.11, 0.13, 0.30, -0.1, 0x527d36],
    [0.17, 0.17, 0.45, 0.035, 0x80a044],
  ]) {
    const base = [x + dx * scale, 0.025, z + dz * scale];
    const bent = [base[0] + lean * scale, height * scale, base[2] + 0.09 * scale];
    const stalkWidth = (height > 0.40 ? 0.055 : 0.079) * scale;
    m.beam(base, bent, stalkWidth, color);
    m.beam([base[0], height * 0.42 * scale, base[2]], [base[0] - lean * 0.85 * scale,
      height * 0.70 * scale, base[2] - 0.09 * scale], 0.071 * scale, fern);
    if (height > 0.44) {
      m.box(bent[0], bent[1] - 0.10 * scale, bent[2], 0.071 * scale, 0.15 * scale, 0.071 * scale, 0xb7bb66);
    }
  }
}

function barnSlat(index) {
  const { x, y, z, width, height, slats, travel } = barnRollup;
  const slatHeight = height / slats;
  const bottom = y + slatHeight * index;
  const paint = index % 3 === 0 ? 0x78867c : 0x65766c;
  return {
    label: `Livestock roll-up slat ${index + 1}`,
    pivot: [x, bottom, z],
    travel: [0, travel, 0],
    hideAt: (y + height + 0.025 - bottom) / travel,
    draw(m) {
      m.box(x, bottom, z, width, slatHeight - 0.014, 0.075, paint);
      m.box(x, bottom + slatHeight - 0.040, z + 0.034, width, 0.026, 0.050, 0x9da598);
      if (index === 0) {
        m.box(x, bottom, z + 0.015, width + 0.023, 0.042, 0.105, 0x445652);
        m.box(x, bottom + 0.076, z + 0.063, 0.23, 0.061, 0.10, 'iron');
      }
    },
  };
}

function livestock(m) {
  m.ground(0, 0, 9.8, 5.9, 'grass');
  const front = 0.49;
  const { x: entranceX, y: floor, z: track, width: openingWidth, height: openingHeight } = barnRollup;
  const header = floor + openingHeight;
  const roofLift = 0.28;
  m.box(0.20, 0.03, -0.91, 4.78, 0.22, 2.98, 'stone');
  m.box(entranceX, 0.02, 0.70, 1.92, 0.105, 0.30, 'stone');
  m.box(0.20, floor, -2.17, 4.62, 1.72 + roofLift, 0.33, barnDarkRed);
  for (const side of [-1, 1]) {
    const x = 0.20 + side * 2.15;
    m.box(x, floor, -0.90, 0.32, 1.72 + roofLift, 2.81, barnRed);
    upright(m, x, front, 1.73 + roofLift, 0.18, ivory, 0.24);
    m.box(x, 0.14, front, 0.30, 0.11, 0.30, 'stone');
    barnSideCladding(m, 0.20 + side * 1.64, front - 0.05, floor, header + 0.09);
    m.box(entranceX + side * (openingWidth / 2 + 0.05), floor, track, 0.14, openingHeight, 0.20, 0x495650);
    m.box(entranceX + side * (openingWidth / 2 + 0.095), floor, track + 0.07, 0.06, openingHeight, 0.056, 0x9d9f8b);
    for (const z of [-0.49, -1.55]) {
      const windowX = 0.20 + side * 2.32;
      m.box(windowX, 1.08, z, 0.10, 0.58, 0.54, ivory);
      m.box(windowX + side * 0.055, 1.17, z, 0.05, 0.39, 0.37, 'window');
      m.box(windowX + side * 0.08, 1.34, z, 0.055, 0.052, 0.40, ivory);
      m.box(windowX + side * 0.08, 1.165, z, 0.055, 0.40, 0.052, ivory);
    }
  }
  m.box(entranceX, header, front, 4.42, 0.10, 0.14, barnRed);
  m.box(entranceX, header + 0.02, track + 0.05, openingWidth + 0.28, 0.33, 0.32, 0x536763);
  m.box(entranceX, header + 0.028, track + 0.224, openingWidth + 0.30, 0.055, 0.043, 0xabb2a1);
  m.box(entranceX, header + 0.335, track + 0.085, openingWidth + 0.38, 0.055, 0.39, ivory);
  m.gableCross(0.20, 1.93 + roofLift, -0.92, 5.05, 3.41, 1.35, sageTile, barnRed);
  const gableFront = 0.805;
  m.beam([-2.26, 1.97 + roofLift, gableFront], [0.2, 3.30 + roofLift, gableFront], 0.15, ivory);
  m.beam([0.2, 3.30 + roofLift, gableFront], [2.66, 1.97 + roofLift, gableFront], 0.15, ivory);
  m.beam([0.20, 3.31 + roofLift, -2.66], [0.20, 3.31 + roofLift, gableFront], 0.17, sageTile);
  m.box(0.20, 2.14 + roofLift, gableFront, 0.79, 0.57, 0.12, ivory);
  m.box(0.20, 2.21 + roofLift, gableFront + 0.08, 0.63, 0.43, 0.05, barnDarkRed);
  m.beam([-0.10, 2.22 + roofLift, gableFront + 0.12], [0.50, 2.63 + roofLift, gableFront + 0.12], 0.07, ivory);
  m.beam([-0.10, 2.63 + roofLift, gableFront + 0.12], [0.50, 2.22 + roofLift, gableFront + 0.12], 0.07, ivory);

  bale(m, -1.11, 0.23, 0.20, 0.66);
  bale(m, 3.05, 0.025, -0.03, 0.80);
  bale(m, 3.55, 0.025, -0.31, 0.65);
  shrub(m, -3.63, -1.97, 0.64);
  shrub(m, 3.74, -1.53, 0.65);
  m.paving(0.16, 0.96, 1.78, 0.95, 'path');
  fence(m, [[-0.91, 2.72], [-2.22, 2.68], [-3.55, 2.42], [-4.31, 1.78], [-4.53, 0.66], [-4.29, -0.54], [-3.65, -1.11], [-2.63, -1.28]]);
  fence(m, [[2.56, -1.28], [3.71, -1.08], [4.37, -0.48], [4.54, 0.68], [4.25, 1.8], [3.55, 2.42], [2.34, 2.65], [1.03, 2.72]]);
  for (const [x, z, size] of [[-3.60, 0.72, 1.10], [-2.76, 1.48, 0.90], [-2.28, 2.26, 0.77],
    [1.55, 1.91, 0.83], [2.45, 1.15, 0.98], [3.08, 1.69, 1.10], [3.77, 0.61, 0.78]]) {
    pastureForage(m, x, z, size);
  }
  flowers(m, 1.92, 2.64, ivory);
  flowers(m, -3.58, 2.33, coral);
}

function reedClump(m, x, z, size) {
  for (const [dx, dz, height] of [[-0.23, -0.10, 0.70], [0.06, 0.06, 0.91], [0.30, 0.04, 0.55]]) {
    m.beam([x, 0.04, z], [x + size * dx, size * height, z + size * dz], 0.070, reed);
    m.rock(x + size * dx, size * height, z + size * dz, 0.057, 0.13 * size, 0.055, ochre);
  }
}

function cage(m, x, z, width, depth) {
  const floor = -0.33;
  const rim = 0.35;
  const west = x - width / 2;
  const east = x + width / 2;
  const back = z - depth / 2;
  const front = z + depth / 2;
  const rope = 0x516f65;
  for (let i = 1; i < 9; i += 1) {
    const strandX = west + i * width / 9;
    const strandZ = back + i * depth / 9;
    m.beam([strandX, floor, back], [strandX, floor, front], 0.024, rope);
    m.beam([west, floor, strandZ], [east, floor, strandZ], 0.024, rope);
    for (const edgeZ of [back, front]) {
      m.beam([strandX, floor, edgeZ], [strandX, rim, edgeZ], 0.026, rope);
    }
    for (const edgeX of [west, east]) {
      m.beam([edgeX, floor, strandZ], [edgeX, rim, strandZ], 0.026, rope);
    }
  }
  for (const y of [floor, -0.10, 0.14, rim]) {
    const frame = y === rim ? ochre : rope;
    const thickness = y === rim ? 0.14 : 0.027;
    m.beam([west, y, back], [east, y, back], thickness, frame);
    m.beam([west, y, front], [east, y, front], thickness, frame);
    m.beam([west, y, back], [west, y, front], thickness, frame);
    m.beam([east, y, back], [east, y, front], thickness, frame);
  }
  for (const px of [west, east]) {
    for (const pz of [back, front]) {
      upright(m, px, pz, 0.97, 0.17, oak, -0.49);
      m.rock(px, 0.48, pz, 0.14, 0.05, 0.14, ivory);
      m.rock(px, -0.22, pz, 0.22, 0.17, 0.21, ochre);
    }
  }
}

function fishWorkShelter(m, part) {
  const { x, z, floor, eave } = fishRoom;
  const front = fishDoor.z;
  const back = z - 0.67;
  m.box(x, 0, z, 3.06, floor, 1.55, 'stone');
  m.box(fishDoor.x, 0, front + 0.20, 1.38, 0.06, 0.23, 'stone');

  for (const side of [-1, 1]) {
    const postX = x + side * 1.42;
    for (const row of [back, front]) {
      m.box(postX, floor, row, 0.21, 0.13, 0.22, 'slate');
      upright(m, postX, row, eave - floor - 0.13, 0.15, oak, floor + 0.13);
    }
    m.box(postX, floor, z, 0.15, eave - floor, front - back, 0xad865f);
    m.box(postX, 0.32, z, 0.19, 0.093, 1.43, 0x527375);
  }
  plankFacade(m, fishDoor, x - 1.42, x + 1.42, eave, 0xb38c64, part);
  for (const row of [back, front]) {
    m.box(x, eave - 0.16, row, 3.08, 0.16, 0.18, 'darkwood');
  }
  m.box(x, floor, back, 2.84, eave - floor, 0.15, oak);
  m.box(x - 0.59, 0.32, front + 0.078, 1.67, 0.093, 0.08, 0x527375);
  m.window(x - 0.59, 1.10, front + 0.086, 1.08, 0.62);
  m.gable(x, eave, z, 3.29, 1.77, 0.28, 0x527375, oak);

  // The back of the two work bays supports the sorting counter and nursery tray.
  const benchX = x - 0.68;
  const benchZ = z + 0.19;
  for (const side of [-1, 1]) {
    m.box(benchX + side * 0.52, floor, benchZ, 0.11, 0.68, 0.48, 'darkwood');
  }
  m.box(benchX, 0.75, benchZ, 1.34, 0.11, 0.57, 'wood');
  m.box(benchX, 0.36, benchZ - 0.04, 1.24, 0.065, 0.36, oak);
  m.box(benchX - 0.32, 0.86, benchZ + 0.02, 0.43, 0.045, 0.31, 0xbf9761);
  for (const [dx, dz] of [[-0.39, -0.065], [-0.23, 0.052]]) {
    const fx = benchX + dx;
    const fz = benchZ + dz;
    m.rock(fx, 0.932, fz, 0.105, 0.036, 0.047, 0x93bcc5);
    m.triangle([fx + 0.055, 0.931, fz], [fx + 0.14, 0.93, fz + 0.047],
      [fx + 0.14, 0.93, fz - 0.047], 0x4f8295);
  }

  const trayX = x + 0.20;
  const trayZ = z + 0.17;
  for (const side of [-1, 1]) {
    m.box(trayX + side * 0.20, floor, trayZ, 0.12, 0.66, 0.41, oak);
    m.box(trayX + side * 0.28, 0.83, trayZ, 0.085, 0.21, 0.60, 'stone');
    m.box(trayX, 0.83, trayZ + side * 0.26, 0.48, 0.21, 0.085, 'stone');
  }
  m.box(trayX, 0.77, trayZ, 0.61, 0.085, 0.58, 'stone');
  m.box(trayX, 0.855, trayZ, 0.48, 0.13, 0.44, 'deepwater');
  m.box(trayX - 0.05, 0.985, trayZ - 0.095, 0.27, 0.012, 0.027, 0x81c4c6);

  // The dip net hangs against the back rail and leaves the right approach clear.
  const netX = x - 0.77;
  const netZ = back + 0.14;
  const netRim = [[-0.24, 1.43], [-0.18, 1.66], [0.12, 1.67], [0.25, 1.49],
    [0.13, 1.31], [-0.15, 1.30]];
  netRim.forEach(([dx, height], index) => {
    const [nextX, nextHeight] = netRim[(index + 1) % netRim.length];
    m.beam([netX + dx, height, netZ], [netX + nextX, nextHeight, netZ], 0.055, ochre);
  });
  for (const offset of [-0.10, 0, 0.10]) {
    m.beam([netX + offset, 1.32, netZ], [netX + offset, 1.64, netZ], 0.026, ivory);
    m.beam([netX - 0.155, 1.48 + offset, netZ], [netX + 0.14, 1.48 + offset, netZ], 0.026, ivory);
  }
  m.beam([netX + 0.17, 1.60, netZ], [netX + 0.42, 1.97, netZ], 0.072, oak);
}

function fish(m, part = 'all') {
  const poolX = -2.95;
  const poolZ = 0.07;
  m.ground();
  m.paving(0.23, 0.53, 1.49, 2.01, 'path');
  m.rock(poolX, 0.048, poolZ, 3.09, 0.036, 1.98, 'deepwater');
  m.rock(poolX, 0.069, poolZ + 0.04, 2.79, 0.034, 1.75, poolWater);
  for (const [dx, dz, width] of [[-1.38, -0.49, 0.68], [0.83, -0.82, 0.72], [1.05, 0.43, 0.59], [-0.92, 0.83, 0.48], [0.08, 1.17, 0.67]]) {
    m.box(poolX + dx, 0.109, poolZ + dz, width, 0.008, 0.036, 0x66bac0);
  }
  for (const [dx, dz, size] of [[-1.98, -0.35, 0.23], [-1.52, -0.62, 0.21], [-1.8, -0.93, 0.19], [1.53, -0.73, 0.20]]) {
    m.rock(poolX + dx, 0.12, poolZ + dz, size, 0.032, size * 0.79, leaf);
  }
  for (let i = 0; i < 23; i += 1) {
    const angle = i * Math.PI * 2 / 23;
    const size = 0.23 + (i % 4) * 0.043;
    m.rock(poolX + 3.03 * Math.cos(angle), 0.13 + (i % 3) * 0.045,
      poolZ + 1.95 * Math.sin(angle), size * 1.30, size * 0.93, size, i % 3 === 0 ? 'slate' : 'stone');
  }
  // Run the approach behind the stone rim, then along the shore to the jetty.
  m.paving(-0.71, -2.35, 2.70, 0.70, 'path');
  m.paving(0.70, -1.26, 0.74, 2.49, 'path');
  fishWorkShelter(m, part);
  barrel(m, -3.14, 0.03, -2.88, 0.52);
  shrub(m, -6.20, -0.92, 0.45);
  shrub(m, -3.91, -2.21, 0.48);
  flowers(m, -6.36, 0.01, pink);
  flowers(m, -3.02, 2.24, ivory);
  reedClump(m, -5.36, 1.47, 0.92);
  reedClump(m, -1.92, 1.79, 1.0);
  reedClump(m, -0.43, -1.47, 0.78);

  const pierZ = 0.49;
  for (let i = 0; i < 12; i += 1) {
    m.box(0.48 + i * 0.26, 0.22, pierZ, 0.237, 0.11, 0.99, i % 3 === 0 ? 'wood' : oak);
  }
  for (const x of [0.46, 1.56, 2.65, 3.33]) {
    for (const z of [pierZ - 0.47, pierZ + 0.47]) {
      upright(m, x, z, 0.91, 0.15, oak, -0.34);
    }
  }
  m.beam([0.46, 0.53, pierZ + 0.47], [2.65, 0.53, pierZ + 0.47], 0.10, 'wood');
  m.beam([0.46, 0.53, pierZ - 0.47], [2.65, 0.53, pierZ - 0.47], 0.10, 'wood');
  cage(m, 4.24, -0.79, 2.25, 1.65);
  cage(m, 5.02, 1.52, 2.70, 1.61);
  m.beam([3.33, 0.30, 0.12], [3.24, 0.33, -0.05], 0.10, oak);
  m.beam([3.33, 0.30, 0.79], [3.72, 0.33, 0.75], 0.10, oak);
}

function mineBeam(m, a, b, width, material) {
  m.beam(mineTrackPoint(...a), mineTrackPoint(...b), width, material);
}

function mineQuad(m, a, b, c, d, material, second = material) {
  const [p, q, r, s] = [a, b, c, d].map(point => mineTrackPoint(...point));
  m.triangle(p, q, r, material);
  m.triangle(q, s, r, second);
}

function mineTunnel(m) {
  const sections = [
    [-4.75, 0.56, -1.94, 2.34], [-3.48, 0.64, -2.04, 2.48],
    [-2.13, 0.58, -1.95, 2.54], [-1.09, 0.59, -1.99, 2.59], [-0.11, 0.58, -1.94, 2.61],
  ];
  const tunnelStone = [0x302b2e, 0x3a3332, 0x49403a, 0x62554a];
  const ceilingStone = [0x26252a, 0x302b2e, 0x3a3334, 0x4b403a];
  for (let i = 1; i < sections.length; i += 1) {
    const [back, backNear, backFar, backCeiling] = sections[i - 1];
    const [front, frontNear, frontFar, frontCeiling] = sections[i];
    for (const [a, b] of [[backNear, frontNear], [backFar, frontFar]]) {
      mineQuad(m, [back, -0.04, a], [front, -0.04, b], [back, backCeiling, a],
        [front, frontCeiling, b], tunnelStone[i - 1], ceilingStone[i - 1]);
      mineQuad(m, [back, backCeiling, a], [front, frontCeiling, b], [back, backCeiling + 0.24, -mineRailGauge / 2],
        [front, frontCeiling + 0.24, -mineRailGauge / 2], ceilingStone[i - 1]);
    }
  }
  const [back, near, far, height] = sections[0];
  mineQuad(m, [back, -0.04, near], [back, -0.04, far], [back, height, near], [back, height, far], 0x241f21);
  m.triangle(mineTrackPoint(back, height, near), mineTrackPoint(back, height, far),
    mineTrackPoint(back, height + 0.24, -mineRailGauge / 2), 0x241f21);
}

function mineMantle(m) {
  const mantle = [
    [-4.79, 0.61, -1.99, 2.38, 2.65],
    [-3.47, 0.71, -2.10, 2.54, 2.81],
    [-2.07, 0.64, -2.02, 2.62, 2.88],
  ];
  for (let i = 1; i < mantle.length; i += 1) {
    const [back, backNear, backFar, backEave, backRidge] = mantle[i - 1];
    const [front, frontNear, frontFar, frontEave, frontRidge] = mantle[i];
    for (const [a, b] of [[backNear, frontNear], [backFar, frontFar]]) {
      mineQuad(m, [back, -0.04, a], [front, -0.04, b], [back, backEave, a],
        [front, frontEave, b], 0x71695e, 0x7d7567);
      mineQuad(m, [back, backEave, a], [front, frontEave, b], [back, backRidge, -mineRailGauge / 2],
        [front, frontRidge, -mineRailGauge / 2], 0x878070, 0x807969);
    }
  }
  const [back, near, far, eave, ridge] = mantle[0];
  mineQuad(m, [back, -0.04, near], [back, -0.04, far], [back, eave, near], [back, eave, far], 0x71695e, 0x7d7567);
  m.triangle(mineTrackPoint(back, eave, near), mineTrackPoint(back, eave, far),
    mineTrackPoint(back, ridge, -mineRailGauge / 2), 0x878070);
}

function minePortal(m) {
  const headerHeight = 2.65;
  mineBeam(m, [0, headerHeight, 0.90], [0, headerHeight, -2.27], 0.34, oak);
  mineBeam(m, [0.17, headerHeight + 0.15, 0.94], [0.17, headerHeight + 0.15, -2.31], 0.11, 'wood');
  for (const [lateral, inward] of [[0.60, -1], [-1.96, 1]]) {
    mineBeam(m, [0, 0.02, lateral], [0, headerHeight, lateral], 0.30, 'wood');
    mineBeam(m, [0, 0.02, lateral], [0, 0.23, lateral], 0.41, 'darkwood');
    mineBeam(m, [0.08, 1.94, lateral], [0.08, headerHeight, lateral + 0.53 * inward], 0.16, oak);
    m.rock(...mineTrackPoint(0.18, headerHeight, lateral), 0.065, 0.073, 0.062, 'iron');
  }
  mineBeam(m, [-0.65, 2.60, -1.62], [-0.65, 1.95, -1.62], 0.038, 'iron');
  const [x, y, z] = mineTrackPoint(-0.65, 1.63, -1.62);
  m.box(x, y, z, 0.23, 0.31, 0.22, ochre);
  m.box(x - 0.03, y + 0.06, z + 0.11, 0.13, 0.18, 0.035, honey);
}

function mineRails(m) {
  for (let i = 0; i <= 24; i += 1) {
    const distance = mineRailStart + 0.025 + i * (mineRailEnd - mineRailStart - 0.05) / 24;
    const wood = distance < -1.09 ? 0x45352e : distance < -0.11 ? 0x604732 : bark;
    mineBeam(m, [distance, 0.057, 0.38], [distance, 0.057, -mineRailGauge - 0.38], 0.101, wood);
  }
  const railSegments = [
    [mineRailStart, -1.09, 0x514a44, 0x726a61], [-1.09, -0.11, 0x64605b, 0x98958a],
    [-0.11, mineRailEnd, 'iron', 0xbfc6ba],
  ];
  for (const z of [0, -mineRailGauge]) {
    for (const [start, end, side, head] of railSegments) {
      mineBeam(m, [start, 0.116, z], [end, 0.116, z], 0.082, side);
      mineBeam(m, [start, mineRailHeight - 0.015, z], [end, mineRailHeight - 0.015, z], 0.030, head);
    }
  }
}

function mine(m) {
  m.ground(0, 0.25, 9.6, 7.6, 'grass');
  m.paving(0.45, 1.38, 6.4, 4.85, 'path');
  mineQuad(m, [mineRailStart - 0.17, 0.018, 0.71], [0.13, 0.018, 0.71],
    [mineRailStart - 0.17, 0.018, -2.12], [0.13, 0.018, -2.12], 0x494037, 0x514535);

  mineTunnel(m);
  mineMantle(m);
  const boulders = [
    [-2.81, 0.59, 2.43, 1.02, 0.94, 1.18], [-2.01, 1.40, 1.99, 0.96, 1.42, 1.15],
    [-1.29, 2.08, 1.68, 0.98, 1.20, 0.89], [-0.52, 1.24, 1.38, 0.73, 1.27, 0.88],
    [0.22, 0.53, 1.97, 0.85, 0.73, 0.83], [0.84, 0.25, 2.55, 0.56, 0.42, 0.62],
    [-2.81, 1.08, -3.56, 1.13, 1.42, 1.11], [-1.97, 2.08, -3.10, 1.14, 1.18, 1.01],
    [-1.03, 1.34, -2.94, 0.91, 1.43, 0.95], [-0.28, 1.09, -2.67, 0.64, 1.18, 0.83],
    [0.35, 0.58, -3.15, 0.77, 0.72, 0.85], [0.66, 0.33, -4.0, 0.69, 0.51, 0.62],
    [-2.50, 2.93, -1.26, 1.19, 0.84, 1.14], [-1.46, 3.10, -0.05, 1.08, 0.80, 1.01],
    [-0.59, 2.98, -1.10, 1.24, 0.54, 0.67],
    [-4.05, 0.89, 1.22, 0.72, 1.27, 0.81], [-4.12, 1.91, 1.18, 0.62, 1.02, 0.80],
    [-3.64, 2.40, 1.18, 0.71, 0.72, 0.83], [-4.03, 2.82, -0.30, 0.84, 0.54, 0.89],
    [-3.42, 3.02, -1.30, 0.84, 0.56, 0.83],
  ];
  for (const [i, [distance, y, lateral, rx, ry, rz]] of boulders.entries()) {
    drawVoxelMountainRock(m, distance, y, lateral, rx, ry, rz, i % 4 === 1 ? 'slate' : 'stone', i);
  }
  minePortal(m);
  mineRails(m);

  for (const [x, y, z, size] of [[-3.92, 0.35, 1.00, 0.23], [-3.70, 0.46, 1.09, 0.24], [-3.49, 0.29, 1.18, 0.19], [-3.24, 0.22, 1.28, 0.14]]) {
    m.rock(x, y, z, size, size * 0.79, size, 'gold');
  }
  m.rock(-3.69, 0.14, 1.04, 0.55, 0.25, 0.43, 'slate');
  shrub(m, -3.94, -1.65, 0.49);
  shrub(m, 2.72, -1.53, 0.62);
  shrub(m, 3.31, 0.13, 0.39);
  flowers(m, 2.15, 0.92, wheat);
  flowers(m, -3.67, 1.43, ivory);
  m.rock(-2.46, 0.19, 2.49, 0.53, 0.31, 0.40, 'stone');
}

export const models = {
  field: { draw: field, anchors: { prop: [3.47, 0.10, 1.18], sign: [-0.20, 0, 2.65] } },
  livestock: { draw: livestock, anchors: { prop: [-1.52, 0.05, 1.81], sign: [0.19, 0, 2.77] } },
  fish: { draw: fish, anchors: { prop: [-2.95, 0.12, 0.07], sign: [-2.95, 0, 2.04] } },
  mine: {
    draw: mine,
    anchors: {
      prop: mineTrackFrame(0.76).position,
      sign: [-0.79, 0, 2.58],
      rail: [mineTrackPoint(0, mineRailHeight, 0), mineTrackFrame(1).position],
      railInterior: mineTrackFrame(0).position,
      railPortal: mineTrackPoint(0, mineRailHeight, 0),
    },
  },
};

export const liveParts = {
  field: {
    structure: { draw: m => field(m, 'frame') },
    doors: [woodLeaf('Field shed door', fieldDoor)],
    defaultOpen: true,
    reachAt: 2,
    clearAt: 6,
    passage: [
      [fieldDoor.x, fieldRoom.floor, -1.85],
      [fieldDoor.x, fieldRoom.floor + 0.036, -0.88],
      [fieldDoor.x, fieldRoom.floor + 0.036, -0.74],
      [fieldDoor.x, fieldRoom.floor, -0.69],
      [fieldDoor.x, 0.05, -0.63],
      [fieldDoor.x, 0, -0.48],
      [fieldDoor.x, 0, 0.76],
      [fieldDoor.x, 0, 1.87],
      [fieldDoor.x, 0, 2.55],
      [2.28, 0, 3.30],
    ],
  },
  fish: {
    structure: { draw: m => fish(m, 'frame') },
    doors: [woodLeaf('Fish room door', fishDoor)],
    defaultOpen: true,
    reachAt: 2,
    clearAt: 7,
    passage: [
      [fishDoor.x, fishRoom.floor, -3.25],
      [fishDoor.x, fishRoom.floor + 0.036, -2.60],
      [fishDoor.x, fishRoom.floor + 0.036, -2.46],
      [-0.42, fishRoom.floor, -2.405],
      [-0.32, 0.06, -2.36],
      [-0.26, 0.06, -2.205],
      [-0.18, 0, -2.14],
      [0.51, 0, -2.20],
      [0.65, 0, -2.48],
    ],
  },
  livestock: {
    structure: { draw: livestock },
    doors: Array.from({ length: barnRollup.slats }, (_, index) => barnSlat(index)),
    defaultOpen: true,
    reachAt: 2,
    clearAt: 5,
    passage: [
      [barnRollup.x, barnRollup.y, -1.00],
      [barnRollup.x, barnRollup.y, 0.48],
      [barnRollup.x, barnRollup.y, 0.56],
      [barnRollup.x, 0.125, 0.72],
      [barnRollup.x, 0, 0.89],
      [barnRollup.x, 0, 1.15],
      [0.10, 0, 1.48],
      [0.06, 0, 2.72],
      [0.06, 0, 3.70],
    ],
  },
};
