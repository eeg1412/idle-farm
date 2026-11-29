const bark = 0x70462f;

const limbs = [
  [[0, 0.015, 0, 0.22], [-0.035, 0.23, 0.035, 0.16], [-0.09, 0.70, 0.01, 0.125],
    [-0.21, 1.26, -0.06, 0.115], [-0.17, 1.80, -0.15, 0.080], [-0.04, 2.28, -0.14, 0.055],
    [0.13, 2.70, -0.21, 0.035], [0.20, 3.10, -0.22, 0.014]],
  [[-0.14, 1.01, -0.03, 0.095], [-0.44, 1.37, 0.06, 0.072], [-0.81, 1.68, 0.16, 0.045],
    [-1.07, 2.15, 0.24, 0.017]],
  [[-0.55, 1.47, 0.08, 0.049], [-0.65, 1.91, -0.11, 0.031], [-0.56, 2.64, -0.25, 0.015]],
  [[-0.18, 1.35, -0.07, 0.091], [0.15, 1.66, 0.04, 0.068], [0.46, 1.82, 0.20, 0.053],
    [0.79, 2.24, 0.46, 0.018]],
  [[0.34, 1.77, 0.14, 0.055], [0.50, 2.03, -0.10, 0.040], [0.71, 2.38, -0.32, 0.027],
    [0.91, 2.68, -0.43, 0.015]],
  [[-0.23, 1.48, -0.08, 0.064], [-0.30, 1.86, 0.21, 0.044], [-0.28, 2.43, 0.58, 0.017]],
  [[-0.05, 2.23, -0.14, 0.035], [0.16, 2.31, -0.29, 0.022], [0.31, 2.41, -0.38, 0.012]],
  [[-0.30, 2.12, 0.36, 0.022], [-0.12, 2.30, 0.33, 0.015], [0.07, 2.57, 0.33, 0.009]],
  [[-0.035, 0.17, 0.025, 0.09], [0.15, 0.075, 0.15, 0.052], [0.30, 0.025, 0.19, 0.018]],
  [[-0.06, 0.13, -0.015, 0.079], [-0.18, 0.061, -0.08, 0.050], [-0.32, 0.023, -0.14, 0.015]],
];

const lower = { top: [0xd17b97, 0xe391a6, 0xeea8b7], edge: 0xbb6886, lightEdge: 0xcd7894, petal: 0xf6bec7, spark: 0xffd5d4 };
const middle = { top: [0xdf8da6, 0xefa7b8, 0xf6bcc7], edge: 0xc47794, lightEdge: 0xdb8aa3, petal: 0xffced1, spark: 0xffe1db };
const upper = { top: [0xe79bb1, 0xf5b5c1, 0xffcbd0], edge: 0xd2839f, lightEdge: 0xe292a9, petal: 0xffdbd8, spark: 0xffeae1 };

// Each row describes the canopy surface from back to front. Digits give the
// heights of its three terraces. Dots leave the cell open to the branches below.
const crowns = [
  {
    center: [-0.98, 2.14, 0.21], cell: [0.123, 0.143], angle: -0.24, colors: lower,
    layers: [
      '....211....',
      '..2332211..',
      '.233332221.',
      '12333322211',
      '.1122221...',
      '...1111....',
    ],
    flowers: [[3, 2], [6, 3], [2, 4]],
  },
  {
    center: [0.76, 2.22, 0.48], cell: [0.123, 0.154], angle: 0.30, colors: lower,
    layers: [
      '.....122...',
      '..12223321.',
      '.122333321.',
      '12233332211',
      '..12222221.',
      '...112211..',
      '......11...',
    ],
    flowers: [[6, 2], [8, 3], [4, 4]],
  },
  {
    center: [-0.60, 2.63, -0.27], cell: [0.136, 0.147], angle: -0.36, colors: middle,
    layers: [
      '....1231....',
      '..12333321..',
      '.1233333221.',
      '122333322211',
      '.122223321..',
      '...112211...',
      '......11....',
    ],
    flowers: [[5, 1], [3, 3], [8, 4]],
  },
  {
    center: [0.90, 2.66, -0.42], cell: [0.127, 0.151], angle: 0.18, colors: middle,
    layers: [
      '...111.....',
      '.123222....',
      '123333221..',
      '.123333221.',
      '..122322211',
      '....112211.',
    ],
    flowers: [[3, 2], [6, 3], [8, 4]],
  },
  {
    center: [-0.27, 2.45, 0.56], cell: [0.125, 0.134], angle: -0.05, colors: middle,
    layers: [
      '....11.....',
      '..223221...',
      '.233333221.',
      '12333332211',
      '.1122221...',
      '...1111....',
    ],
    flowers: [[3, 2], [6, 3]],
  },
  {
    center: [0.31, 2.38, -0.38], cell: [0.092, 0.105], angle: 0.17, colors: lower,
    rise: 0.052, skirt: 0.076,
    layers: [
      '..121..',
      '.23321.',
      '1222211',
      '...11..',
    ],
    flowers: [],
  },
  {
    center: [0.07, 2.58, 0.33], cell: [0.091, 0.100], angle: -0.29, colors: middle,
    rise: 0.055, skirt: 0.071,
    layers: [
      '..122..',
      '.23331.',
      '1222221',
      '.111...',
    ],
    flowers: [[2, 1]],
  },
  {
    center: [0.20, 3.06, -0.22], cell: [0.128, 0.135], angle: -0.15, colors: upper,
    layers: [
      '...121.....',
      '.12333211..',
      '1233333321.',
      '.1233332221',
      '..12233211.',
      '...1121....',
    ],
    flowers: [[4, 1], [2, 2], [7, 3]],
  },
];

const flowerShapes = [
  ['..x..', '.x#x.', 'xx...'],
  ['.x..', 'x#x.', '..xx'],
  ['..xx', 'xxx.', '.x..'],
];

const subtract = (end, start) => end.map((coordinate, axis) => coordinate - start[axis]);

function drawCrown(m, x, z, {center, cell, angle, colors, layers, flowers, rise = 0.084, skirt = 0.117}) {
  const width = layers[0].length;
  const depth = layers.length;
  const cosine = Math.cos(angle);
  const sine = Math.sin(angle);
  const terrace = (level) => (level - 1) * rise;
  const point = (column, row, height) => {
    const u = (column - width / 2) * cell[0];
    const v = (row - depth / 2) * cell[1];
    return [x + center[0] + u * cosine - v * sine,
      center[1] + height + u * 0.044 - v * 0.087,
      z + center[2] + u * sine + v * cosine];
  };
  const levelAt = (column, row) => Number(layers[row]?.[column]) || 0;
  const quad = (a, b, c, pigment) => m.face(a, subtract(b, a), subtract(c, a), 1, 1, pigment);

  for (let row = 0; row < depth; row++) {
    for (let column = 0; column < width; column++) {
      const level = levelAt(column, row);
      if (!level) continue;

      const height = terrace(level);
      const backLeft = [column, row];
      const backRight = [column + 1, row];
      const frontLeft = [column, row + 1];
      const frontRight = [column + 1, row + 1];
      quad(point(...frontLeft, height), point(...frontRight, height), point(...backLeft, height), colors.top[level - 1]);

      const sides = [
        [frontLeft, frontRight, levelAt(column, row + 1), colors.edge],
        [frontRight, backRight, levelAt(column + 1, row), colors.edge],
        [backRight, backLeft, levelAt(column, row - 1), colors.lightEdge],
        [backLeft, frontLeft, levelAt(column - 1, row), colors.lightEdge],
      ];
      for (const [start, end, neighbor, edge] of sides) {
        if (neighbor >= level) continue;
        const bottom = neighbor > 0 ? terrace(neighbor) : -skirt;
        const origin = point(...start, bottom);
        quad(origin, point(...end, bottom), point(...start, height), edge);
      }
    }
  }

  for (const [index, [column, row]] of flowers.entries()) {
    const pattern = flowerShapes[index % flowerShapes.length];
    const height = terrace(levelAt(column, row)) + 0.006;
    const origin = point(column + 0.15, row + 0.96, height);
    const right = subtract(point(column + 1.90, row + 0.96, height), origin);
    const up = subtract(point(column + 0.15, row + 0.07, height), origin);
    m.face(origin, right, up, pattern[0].length, pattern.length, (u, v) => {
      const cellColumn = column + Math.floor(0.15 + 1.75 * (u + 0.5) / pattern[0].length);
      if (levelAt(cellColumn, row) !== levelAt(column, row)) return null;
      const petal = pattern[v][u];
      return petal === '#' ? colors.spark : petal === 'x' ? colors.petal : null;
    });
  }
}

export function drawLayeredCherry(m, x, z) {
  for (const limb of limbs) {
    m.branch(limb.map(([dx, y, dz, radius]) => [[x + dx, y, z + dz], radius]), bark);
  }
  for (const crown of crowns) drawCrown(m, x, z, crown);
}
