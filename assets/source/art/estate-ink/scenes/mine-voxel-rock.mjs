import { mineRailGauge, mineTrackPoint } from './mine-track.mjs';

const grid = 0.24;
const texel = grid / 2;
const stone = [0x716b71, 0x827980, 0x95888b, 0xa5999a, 0xb6a5a3, 0xc5b2ab];
const slate = [0x304355, 0x3d536b, 0x4b657d, 0x587b94, 0x6d9ab1, 0x83b7c7];
const grass = [0x5d642d, 0x6c762e, 0x7b8131, 0x8b9338, 0x9da644, 0xaeb44e];

const faceShade = { top: 1.15, bottom: 0.57, front: 0.97, back: 0.74, near: 0.79, far: 0.87 };
const minus = (a, b) => a.map((value, axis) => value - b[axis]);

function hash(a, b, seed) {
  let bits = Math.imul(a + 127, 0x45d9f3b) ^ Math.imul(b - 311, 0x119de1f3) ^ seed;
  bits = Math.imul(bits ^ (bits >>> 16), 0x45d9f3b);
  return ((bits ^ (bits >>> 16)) >>> 0) / 4294967296;
}

function shade(color, factor, heat = 0) {
  const channel = (shift, warmth) => Math.min(255, Math.round(((color >> shift) & 255) * factor + heat * warmth));
  return (channel(16, 1) << 16) | (channel(8, 0.47) << 8) | channel(0, 0.12);
}

function pigment(palette, a, b, seed, width = 3, height = 2, bias = 0) {
  const row = Math.floor(b / height);
  const column = Math.floor((a + Math.floor(hash(16, row, seed) * width)) / width);
  const patch = hash(column, row, seed);
  const detail = hash(a, b, seed);
  const index = Math.floor(0.38 + patch * 4.35 + detail * 1.45 + bias);
  return palette[Math.max(0, Math.min(palette.length - 1, index))];
}

function face(m, name, origin, right, up, painter) {
  const point = mineTrackPoint(...origin);
  const rightVector = minus(mineTrackPoint(...right), point);
  const upVector = minus(mineTrackPoint(...up), point);
  const width = Math.max(1, Math.round(Math.hypot(...rightVector) / texel));
  const height = Math.max(1, Math.round(Math.hypot(...upVector) / texel));

  m.face(point, rightVector, upVector, width, height, (u, v) => {
    const across = (u + 0.5) / width;
    const above = 1 - (v + 0.5) / height;
    const position = origin.map((value, axis) =>
      value + across * (right[axis] - value) + above * (up[axis] - value));
    return painter(name, position);
  });
}

function block(m, [x, y, z, end, top, far], painter) {
  face(m, 'top', [x, top, z], [end, top, z], [x, top, far], painter);
  face(m, 'bottom', [x, y, far], [end, y, far], [x, y, z], painter);
  face(m, 'front', [end, y, z], [end, y, far], [end, top, z], painter);
  face(m, 'back', [x, y, far], [x, y, z], [x, top, far], painter);
  face(m, 'near', [end, y, far], [x, y, far], [end, top, far], painter);
  face(m, 'far', [x, y, z], [end, y, z], [x, top, z], painter);
}

function texelCoordinates(name, [x, y, z]) {
  if (name === 'top' || name === 'bottom') return [Math.floor(x / texel), Math.floor(z / texel)];
  const across = name === 'front' || name === 'back' ? z : x;
  return [Math.floor(across / texel), Math.floor(y / texel)];
}

function mossAt(name, [x, y, z], [start, , side, end, top, near], edge, seed) {
  if (!edge || (name !== 'top' && name !== edge)) return false;
  const front = edge === 'front';
  const across = front ? z - side : x - start;
  const span = front ? near - side : end - start;
  const along = Math.floor(across / texel);
  const fromEdge = name === 'top' ? (front ? end - x : near - z) : top - y;
  const broad = 1 - Math.abs(across / span - 0.58) / 0.37;
  return broad > 0 && fromEdge < texel * (0.64 + hash(along, 3, seed) * 1.7 + broad);
}

function drawStone(m, cells, palette, seed, moss) {
  const bounds = cells.map(value => value * grid);
  block(m, bounds, (name, position) => {
    const [a, b] = texelCoordinates(name, position);
    const top = name === 'top';
    const base = mossAt(name, position, bounds, moss, seed)
      ? pigment(grass, a, b, seed, 2, 3, -0.25)
      : pigment(palette, a, b, seed, top ? 2 : 4, top ? 3 : 2, palette === slate ? -0.24 : 0);
    const foot = Math.min(1, position[1] * 0.32 + 0.84);
    return shade(base, faceShade[name] * foot);
  });
}

const [trackX, , trackZ] = minus(mineTrackPoint(1, 0, 0), mineTrackPoint(0, 0, 0));
const mossyMountainRocks = new Set([0, 4, 7, 12, 17]);

export function drawVoxelMountainRock(m, distance, y, lateral, rx, ry, rz, material, index) {
  // The old ellipsoids measure X and Z in the world frame. Project their
  // horizontal support into the track frame before fitting the stepped mass.
  const depth = Math.hypot(rx * trackX, rz * trackZ);
  const width = Math.hypot(rx * trackZ, rz * trackX);
  const palette = material === 'slate' ? slate : stone;
  const pickCell = value => Math.round(value / grid);
  const low = Math.max(0, pickCell(y - ry * 0.79));
  const rim = pickCell(y + ry);
  const skirt = Math.max(low + 1, pickCell(y - ry * 0.23));
  const shoulder = Math.max(skirt + 1, pickCell(y + ry * 0.38));
  const crown = Math.max(shoulder + 1, pickCell(y + ry * 0.76));
  const shift = index % 3 - 1;
  const towardOutside = lateral > -mineRailGauge / 2 ? 1 : -1;
  const seed = 437 + index * 151;
  const moss = mossyMountainRocks.has(index) ? (towardOutside === 1 ? 'near' : 'front') : undefined;

  function course(bottom, top, depthScale, widthScale, depthOffset, widthOffset, mark) {
    if (top <= bottom) return;
    const start = pickCell(distance + depth * (depthOffset - depthScale));
    const end = pickCell(distance + depth * (depthOffset + depthScale));
    let side = pickCell(lateral + width * (widthOffset - widthScale));
    let edge = pickCell(lateral + width * (widthOffset + widthScale));
    // Leave the existing gold-bearing loose rock visible in front of the cut.
    if (index === 5 && bottom < 3) edge = Math.min(edge, 10);
    // Preserve the baseline timber aperture and prevent the squared corners
    // of the roof stones projecting down into the tunnel.
    if (bottom < 11) {
      if (lateral >= 0.70) side = Math.max(side, 3);
      else if (lateral <= -2.10) edge = Math.min(edge, -9);
      else bottom = 11;
    }
    if (side < edge && start < end && bottom < top) {
      drawStone(m, [start, bottom, side, end, top, edge], palette, seed + mark * 11, mark === 2 || mark === 3 ? moss : undefined);
    }
  }

  course(low, Math.min(skirt, rim), 0.61, 0.64, -0.13, 0.06 * towardOutside, 0);
  course(skirt, Math.min(shoulder, rim), 0.85, 0.83, 0.04, 0.02 * towardOutside, 1);
  course(shoulder, Math.min(crown, rim), 0.63, 0.65, -0.12 * shift, -0.04 * towardOutside, 2);
  course(crown, rim, 0.43, 0.43, -0.19 * shift - 0.06, -0.14 * towardOutside, 3);
}

