import { readFileSync } from 'node:fs';

// Top-down UV paint charts. Each digit names a pigment and the height of the same mark.
const foliageSource = readFileSync(new URL('../assets/source/art/estate-ink/materials/foliage-uv-tones.txt', import.meta.url), 'utf8')
  .trim().split('\n');
const foliageSize = foliageSource.length;

const shingles = [
  [
    '11022221111100',
    '12344444322110',
    '12333333322210',
    '12333333333210',
    '12223333333210',
    '12222222222210',
    '11222222222100',
    '01111111111000',
  ],
  [
    '11022221111100',
    '12334444322110',
    '12333333333210',
    '12333332222210',
    '12233333333210',
    '12222223322210',
    '11222222221100',
    '01111111111000',
  ],
  [
    '11022222211100',
    '12334444432110',
    '12333333333210',
    '12333333333210',
    '12222333333210',
    '12222333322210',
    '11222222222100',
    '01111111111000',
  ],
];

const grassIslands = [
  [
    '     22 22      ',
    '  222232332     ',
    ' 223333333222   ',
    '22334333332222  ',
    '222333323322212 ',
    ' 22332222222221 ',
    '   222222211122 ',
    '      11222     ',
  ],
  [
    '    111     ',
    '  112221 1  ',
    ' 1222221121 ',
    '112222222211',
    ' 11222112211',
    '     1111   ',
  ],
];

const grassTufts = [
  [
    '      4    ',
    ' 4    44   ',
    ' 44  443   ',
    ' 344 443 4 ',
    '  34443344 ',
    '  13443341 ',
    '   113311  ',
    '    111    ',
  ],
  [
    '   4     ',
    '  44  4  ',
    ' 434 44  ',
    '  33441  ',
    '11333111 ',
    '  1111   ',
  ],
  [
    '     4  ',
    ' 4  44  ',
    ' 44341  ',
    ' 133111 ',
    '  111   ',
  ],
];

const gravel = [
  [
    '    33     ',
    '  334322   ',
    ' 3333322   ',
    '  112211   ',
    '      33   ',
    '     3331  ',
    '      11   ',
  ],
  [
    '  4433   ',
    ' 333321  ',
    '  1121   ',
    '      21 ',
    '     231 ',
    '      1  ',
  ],
  [
    '  34     ',
    ' 33331   ',
    '  111 34 ',
    '     3321',
    '      11 ',
  ],
];

const trowelPatches = [
  [
    '         333333333333      ',
    '      33333333333333333    ',
    '   3333333334333333333322  ',
    '  33333334443333333333322  ',
    ' 333333333333333333333222  ',
    ' 3333333333333333333222    ',
    '  3333333333333332222      ',
    '  3333333333332222         ',
    '    333333322222           ',
    '     2222222               ',
  ],
  [
    '          1111111122      ',
    '       1111111111111122   ',
    '    1111111111111111122   ',
    '   111111111111111111222  ',
    '  11111111111111111222    ',
    '  111111111111100122      ',
    '   11111111110011122      ',
    '   1111111111111122       ',
    '     111111111222         ',
    '        222222            ',
  ],
  [
    '              3333333     ',
    '           333333333332   ',
    '         33333333333322   ',
    '       333333333333222    ',
    '     333333333333222      ',
    '  3333333333332222        ',
    '  3333333333222           ',
    '   22222222222            ',
  ],
];

const stoneFaces = [
  [
    '       333344       ',
    '    333344433332    ',
    '  333334433333332   ',
    ' 33333333333322221  ',
    ' 33333333222222221  ',
    '  222222222222211   ',
    '     2211112111     ',
    '         111        ',
  ],
  [
    '          333       ',
    '    33333333332     ',
    '   33113333332221   ',
    '  3311133332222221  ',
    ' 32211122222222221  ',
    ' 2211122221111111   ',
    '    1121111         ',
  ],
  [
    '   33222       ',
    '  2333111      ',
    ' 223333211     ',
    ' 22332211121   ',
    '  11111112211  ',
    '   11    111   ',
  ],
];

const fractures = [
  [
    '111                            ',
    '3100                           ',
    '331001                         ',
    '  310011                       ',
    '   31100001                    ',
    '     333110001           111   ',
    '        33111001     1110044   ',
    '          3331001111000444     ',
    '            331100004444       ',
    '             33334444101       ',
    '                   3311001     ',
    '                      331001   ',
    '                        331001 ',
    '                          33314',
  ],
  [
    '      10                    ',
    '      110                   ',
    '       100                  ',
    '        1001                ',
    '        310001              ',
    '  111     310001            ',
    '  400111    310001          ',
    '    440001111000111         ',
    '      4430000044110011      ',
    '        444444    310001    ',
    '                    331001  ',
    '                      310011',
    '                        3334',
  ],
  [
    '                    00111    ',
    '                 100334      ',
    '               100334        ',
    '   1111     1000334          ',
    '    44001111003334           ',
    '       444000444             ',
    '         33334 101           ',
    '                 1001        ',
    '                  310001     ',
    '                    331001   ',
    '                      331101 ',
  ],
];

const lichen = [
  [
    '    566      ',
    '   56665  6  ',
    '  556665556  ',
    ' 56655556655 ',
    ' 55655556555 ',
    '   555 555   ',
  ],
  [
    '      65   ',
    '  65 5665  ',
    ' 556566655 ',
    ' 556555555 ',
    '  55    5  ',
  ],
  [
    '   65       ',
    '  5665  65  ',
    ' 5565555655 ',
    '  555  55   ',
  ],
];

const veins = [
  [
    '    444    ',
    '  344332   ',
    '  433311   ',
    '   22111   ',
    '  2211     ',
    '  21       ',
  ],
  [
    '     44    ',
    '  334431   ',
    ' 443332221 ',
    ' 332211  1 ',
    ' 111       ',
  ],
];

const leafClusters = [
  [
    '      444     ',
    '  44 44332    ',
    ' 443334333 44 ',
    '  44333334433 ',
    ' 4443333333331',
    ' 433222333321 ',
    '  2211112211  ',
    '     111      ',
  ],
  [
    '      44   ',
    '  44 4433  ',
    ' 443333322 ',
    '  43334421 ',
    '  23333211 ',
    '  1221111  ',
    '     11    ',
  ],
];

const blossomClusters = [
  [
    '  4           ',
    ' 444  44      ',
    ' 443 4444  44 ',
    '  333442 4444 ',
    '   3333324443 ',
    '  4433333423  ',
    ' 44432332211  ',
    '  332221 1    ',
    '   11         ',
  ],
  [
    '     44    ',
    '  4 4444   ',
    ' 444 443 4 ',
    ' 443333444 ',
    '  33333443 ',
    '  23232221 ',
    '   111111  ',
  ],
];

const wavelets = [
  [
    '         44  33      ',
    '    333444333222     ',
    '  333322222222211    ',
    '     111111111       ',
  ],
  [
    '       33333      ',
    '   33443333222    ',
    '  332222  1122211 ',
    '    11        1   ',
  ],
  [
    '    33      ',
    '  333222    ',
    '    1111    ',
  ],
];

const ripples = [
  [
    '       1111        ',
    '   1111122211      ',
    ' 11122333332211    ',
    '  11222222221111   ',
    '     11111111      ',
  ],
  [
    '       11          ',
    '   1111121121      ',
    ' 11222233332211    ',
    '  11122222222111   ',
    '     11111111      ',
  ],
];

// Pigments move through cool recessed colors and warmer edge colors in discrete steps.
const ramps = {
  roof: [[.66,-5,-3,1],[.83,-3,-1,2],[.98,0,0,0],[1.08,3,2,0],[1.18,8,4,1]],
  board: [[.66,-5,-3,3],[.82,-3,-1,5],[1,0,0,0],[1.13,5,4,2],[1.22,10,9,6]],
  stone: [[.71,-3,-2,0],[.86,-2,0,3],[1,0,0,0],[1.11,3,3,0],[1.20,8,6,2]],
  boulder: [[.56,1,-1,7],[.77,0,-1,6],[1,0,0,0],[1.12,6,4,0],[1.31,12,9,4],
    [.76,1,11,-9],[1,11,16,-12]],
  slate: [[.51,1,0,7],[.73,3,1,8],[1,0,0,0],[1.16,1,7,5],[1.37,5,11,9],
    [.92,6,14,-5],[1.11,15,20,-7]],
  plaster: [[.79,-5,-4,5],[.88,-3,-3,2],[1,0,0,0],[1.037,5,5,3],[1.09,7,8,4]],
  grass: [[1,0,0,0],[.82,-4,-1,4],[.93,-2,0,3],[1.08,6,6,-1],[1.23,16,13,-4]],
  path: [[1,0,0,0],[.85,-4,-2,2],[.94,0,-1,0],[1.12,4,3,0],[1.23,8,6,0]],
  water: [[1,0,0,0],[.86,-4,1,5],[1.08,0,6,6],[1.22,2,11,8],[1.34,12,19,12]],
  leaf: [[1,0,0,0],[.77,-3,-2,7],[.91,0,0,6],[1.10,6,5,0],[1.24,16,14,-3]],
  bloom: [[1,0,0,0],[.81,0,-4,4],[.92,0,0,4],[1.06,5,6,3],[1.14,10,14,6]],
  'canopy-leaf': [[.64,-5,-3,9],[.8,-3,0,6],[.98,0,0,0],[1.08,9,6,0],[1.15,20,13,2]],
  'canopy-bloom': [[.69,1,-5,11],[.82,1,-4,10],[.98,0,0,0],[1.06,7,10,1],[1.14,11,16,5]],
  bark: [[.58,0,-1,6],[.77,-2,-1,4],[1,0,0,0],[1.12,9,5,1],[1.24,12,8,2]],
  glass: [[.77,-3,0,4],[.89,0,1,4],[1,0,0,0],[1.13,2,8,8],[1.27,5,12,13]],
};

const relief = {
  roof: { heights: [-1, -.40, 0, .14, .23], gain: .22 },
  board: { heights: [-.82, -.23, 0, .13, .17], gain: .16 },
  plaster: { heights: [-.29, -.14, 0, .08, .15], gain: .09 },
  stone: { heights: [-.86, -.24, 0, .15, .22], gain: .16 },
  boulder: { heights: [-.86, -.28, 0, .11, .17, .08, .15], gain: .14 },
  slate: { heights: [-.94, -.32, 0, .10, .18, .08, .14], gain: .14 },
  path: { heights: [0, -.10, 0, .18, .34], gain: .09 },
  grass: { heights: [0, -.09, 0, .15, .29], gain: .10 },
  leaf: { heights: [0, -.12, 0, .15, .24], gain: .15 },
  bloom: { heights: [0, -.12, 0, .15, .24], gain: .12 },
  'canopy-leaf': { heights: [-.38, -.23, 0, .11, .28], gain: .21 },
  'canopy-bloom': { heights: [-.34, -.19, 0, .13, .29], gain: .19 },
  bark: { heights: [-.68, -.24, 0, .17, .23], gain: .18 },
  water: { heights: [0, -.16, .04, .13, .2], gain: .12 },
};

const clamp = n => Math.min(255, Math.max(0, Math.round(n)));
const mod = (n, step) => ((n % step) + step) % step;

function choice(x, y, seed, length) {
  let n = Math.imul(x + 131, 0x45d9f3b) ^ Math.imul(y + 241, 0x119de1f3) ^ seed;
  n = Math.imul(n ^ (n >>> 16), 0x45d9f3b);
  return ((n ^ (n >>> 16)) >>> 0) % length;
}

function pigments(rgb, ramp) {
  return ramp.map(([value, r, g, b]) =>
    (clamp((rgb >> 16) * value + r) << 16)
    | (clamp(((rgb >> 8) & 255) * value + g) << 8)
    | clamp((rgb & 255) * value + b));
}

function dab(chart, rows, left, top, scale = 1, flip = false) {
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      if (row[x] === ' ') continue;
      const u = left + (flip ? row.length - 1 - x : x) * scale;
      const v = top + y * scale;
      for (let dy = 0; dy < scale; dy++) {
        for (let dx = 0; dx < scale; dx++) chart.set(u + dx, v + dy, Number(row[x]));
      }
    }
  });
}

function scatter(chart, stamps, stepX, stepY, seed, { scale = 1, coverage = 10, offsetX = 0, offsetY = 0 } = {}) {
  for (let y = -1; y * stepY < chart.h; y++) {
    for (let x = -1; x * stepX < chart.w; x++) {
      if (choice(x, y, seed, 10) >= coverage) continue;
      const pattern = stamps[choice(x, y, seed + 1, stamps.length)];
      const left = x * stepX + choice(x, y, seed + 2, stepX) + offsetX;
      const top = y * stepY + choice(x, y, seed + 3, stepY) + offsetY;
      dab(chart, pattern, left, top, scale, choice(x, y, seed + 4, 2) === 0);
    }
  }
}

function paintShingles(chart, seed) {
  for (let y = 0; y < chart.h; y += 8) {
    const row = y / 8;
    for (let x = row % 2 ? -7 : 0; x < chart.w; x += 14) {
      const pattern = shingles[choice(x, row, seed, shingles.length)];
      dab(chart, pattern, x, y);
    }
  }
}

function paintBoards(chart, seed, { vertical = false, single = false } = {}) {
  const along = vertical ? chart.h : chart.w;
  const across = vertical ? chart.w : chart.h;
  const set = vertical ? (u, v, tone) => chart.set(v, u, tone) : chart.set;
  const widths = [8, 10, 9, 12, 8, 11];
  for (let row = 0, acrossStart = 0; acrossStart < across; row++) {
    const width = single ? across : widths[choice(row, 0, seed, widths.length)];
    const plankLength = 39 + choice(row, 1, seed, 15);
    const phase = choice(row, 2, seed, plankLength);
    for (let u = 0; u < along; u++) {
      const onPlank = mod(u + phase, plankLength);
      const plank = Math.floor((u + phase) / plankLength);
      const grain = choice(plank, row, seed + 4, 6);
      const weathered = choice(plank, row, seed + 7, 7);
      const wornStart = 4 + grain;
      const wornEnd = Math.min(plankLength - 3, 24 + 2 * weathered);
      const knot = plankLength - 10 - grain;
      const distance = Math.abs(onPlank - knot);
      const drift = onPlank > 12 && onPlank < 24 ? 1 : 0;
      const wornEdge = Math.max(1, Math.floor(width * .23) + drift);
      const heartwood = Math.max(2, Math.floor(width * .58) - drift);
      for (let v = 0; v < width; v++) {
        let tone = weathered === 0 ? 1 : 2;
        if (width >= 5 && onPlank >= wornStart && onPlank < wornEnd) {
          if (v >= wornEdge && v < wornEdge + (width >= 8 ? 2 : 1)) tone = 3;
          if (v === heartwood && onPlank > wornStart + 5) tone = 1;
          if (v === wornEdge && onPlank >= wornStart + 3 && onPlank < wornStart + 12 && weathered > 4) tone = 4;
        }
        if (width >= 8 && grain < 4 && distance <= 7) {
          // Grain curves around the knot over a wider area than the dark eye.
          const cross = v - Math.floor(width / 2);
          if (cross === 0 && distance <= 3) tone = distance <= 1 ? 0 : 1;
          if (cross === (distance < 4 ? -2 : -1)) tone = 3;
          if (cross === (distance < 4 ? 2 : 1)) tone = 1;
        }
        if (onPlank === 0 || (v > 1 && v === width - 2)) tone = 1;
        if (v === 0 && onPlank > 1) tone = 3;
        if (!single && (v === width - 1 || onPlank === plankLength - 1)) tone = 0;
        set(u, acrossStart + v, tone);
      }
    }
    acrossStart += width;
  }
}

function paintMasonry(chart, seed, { stoneBlock = false, brick = false } = {}) {
  const course = brick ? 7 : 10;
  const widths = brick ? [13, 13, 12, 14] : [15, 19, 13, 18];
  for (let y = 0; y < chart.h; y += course) {
    const row = y / course;
    const start = stoneBlock ? 0 : row % 2 ? -8 : 0;
    const height = stoneBlock ? chart.h : course;
    for (let x = start, stone = 0; x < chart.w; stone++) {
      const width = stoneBlock ? chart.w : widths[choice(stone, row, seed, widths.length)];
      const kind = choice(stone, row, seed + 2, 6);
      for (let v = 0; v < height; v++) {
        for (let u = 0; u < width; u++) {
          let tone = 2;
          if (!stoneBlock && (v === height - 1 || u === width - 1)) tone = 0;
          else if (v === 0 && u > 0 && u < width - 2) tone = 3;
          else if (v === height - 2 || u === 0) tone = 1;
          else if (kind % 3 === 0 && v < 3 && u > 1 && u < width * .46) tone = 3;
          else if (kind % 3 === 1 && v >= height * .51 && u > width * .45) tone = 1;
          chart.set(x + u, y + v, tone);
        }
      }
      x += width;
    }
    if (stoneBlock) break;
  }
}

function paintGrass(chart, seed, edge) {
  scatter(chart, grassIslands, 18, 12, seed, { scale: 2, coverage: 7 });
  scatter(chart, grassTufts, 16, 13, seed + 9, { coverage: 6, offsetX: 3 });
  if (!edge) return;
  const u = x => Math.abs(2 * x / (chart.w - 1) - 1) ** 4;
  const v = y => Math.abs(2 * y / (chart.h - 1) - 1) ** 4;
  for (let y = 0; y < chart.h; y++) {
    for (let x = 0; x < chart.w; x++) {
      const rim = u(x) + v(y);
      const pigment = chart.read(x, y);
      if (rim > .97 || (rim > .90 && pigment === 0)) chart.set(x, y, 1);
    }
  }
}

function paintNaturalStone(chart, seed) {
  scatter(chart, stoneFaces, 23, 12, seed, { scale: 2, coverage: 9, offsetX: -12, offsetY: -5 });
  scatter(chart, veins, 16, 9, seed + 7, { coverage: 8, offsetX: -3, offsetY: -2 });
  scatter(chart, fractures, 34, 22, seed + 14, { coverage: 8, offsetX: -13, offsetY: -7 });
  scatter(chart, lichen, 29, 18, seed + 29, { coverage: 6, offsetX: -5, offsetY: -2 });
}

function paintPlaster(chart, seed) {
  for (let y = -1; y * 12 < chart.h; y++) {
    for (let x = -1; x * 25 < chart.w; x++) {
      const patch = trowelPatches[choice(x, y, seed, trowelPatches.length)];
      const left = x * 25 + (y % 2) * 9 + choice(x, y, seed + 6, 13) - 9;
      const top = y * 12 + choice(x, y, seed + 9, 7) - 4;
      dab(chart, patch, left, top);
    }
  }
}

function paintPath(chart, seed) {
  scatter(chart, grassIslands, 22, 14, seed, { coverage: 6 });
  scatter(chart, gravel, 17, 11, seed + 6, { coverage: 8 });
}

function paintWater(chart, seed, rim) {
  scatter(chart, ripples, 19, 12, seed, { coverage: 9 });
  scatter(chart, wavelets, 24, 12, seed + 5, { coverage: 8 });
  if (!rim) return;
  for (let y = 0; y < chart.h; y++) {
    const v = 2 * y / (chart.h - 1) - 1;
    for (let x = 0; x < chart.w; x++) {
      const u = 2 * x / (chart.w - 1) - 1;
      const distance = u * u + v * v;
      if (distance > .86) chart.set(x, y, 1);
      else if (distance > .75 && chart.read(x, y) < 3) chart.set(x, y, 2);
    }
  }
}

function paintFoliage(chart, seed, type) {
  const clusters = type === 'bloom' ? blossomClusters : leafClusters;
  scatter(chart, grassIslands, 18, 11, seed, { coverage: 8 });
  scatter(chart, clusters, 13, 10, seed + 9, { coverage: 10, offsetX: -3, offsetY: -2 });
}

function paintCanopy(chart, seed, { cap = false } = {}) {
  const left = choice(0, 0, seed, foliageSize);
  const top = choice(1, 0, seed, foliageSize);
  const stepX = cap ? 1.55 : 1.15;
  const stepY = cap ? 1.55 : 1.7;
  const mirror = n => {
    const position = mod(n, 2 * foliageSize);
    return position < foliageSize ? position : 2 * foliageSize - position - 1;
  };
  for (let y = 0; y < chart.h; y++) {
    const row = foliageSource[mirror(top + Math.floor(y * stepY))];
    for (let x = 0; x < chart.w; x++) {
      chart.set(x, y, Number(row[mirror(left + Math.floor(x * stepX))]));
    }
  }
}

function paintBark(chart, seed) {
  for (let y = 0; y < chart.h; y++) {
    const grainBend = Math.round(Math.sin(y * .16 + choice(0, 0, seed, 5)));
    for (let x = 0; x < chart.w; x++) {
      const u = x + grainBend;
      const ridge = choice(u, 0, seed, 9);
      const split = choice(Math.floor(u / 3), Math.floor(y / 5), seed + 4, 7);
      let tone = ridge < 2 ? 1 : ridge >= 7 ? 3 : 2;
      if (ridge < 2 && split === 0) tone = 0;
      if ((split === 1 || split === 3) && mod(y, 5) === 2 && ridge >= 4) tone = 1;
      chart.set(x, y, tone);
    }
  }
}

function paintGlass(chart) {
  for (let y = 0; y < chart.h; y++) {
    for (let x = 0; x < chart.w; x++) {
      const diagonal = x / (chart.w - 1) + y / (chart.h - 1) * .64;
      let tone = y === chart.h - 1 ? 0 : 2;
      if (diagonal < .48) tone = 3;
      if (diagonal > .55 && diagonal < .70) tone = 4;
      if (diagonal > 1.22) tone = 1;
      chart.set(x, y, tone);
    }
  }
}

export function pixelMaterial(name, base, w, h, options = {}) {
  const tones = new Uint8Array(w * h);
  if (['roof', 'board', 'stone', 'boulder', 'slate', 'plaster', 'glass'].includes(name)) tones.fill(2);
  const chart = {
    w,
    h,
    read: (x, y) => tones[y * w + x],
    set(x, y, tone) {
      if (x >= 0 && y >= 0 && x < w && y < h) tones[y * w + x] = tone;
    },
  };
  const seed = options.seed ?? 0;
  switch (name) {
    case 'roof': paintShingles(chart, seed); break;
    case 'board': paintBoards(chart, seed, options); break;
    case 'stone': paintMasonry(chart, seed, options); break;
    case 'boulder':
    case 'slate': paintNaturalStone(chart, seed); break;
    case 'grass': paintGrass(chart, seed, options.edge); break;
    case 'water': paintWater(chart, seed, options.rim); break;
    case 'bloom':
    case 'leaf': paintFoliage(chart, seed, name); break;
    case 'canopy-bloom':
    case 'canopy-leaf': paintCanopy(chart, seed, options); break;
    case 'bark': paintBark(chart, seed); break;
    case 'glass': paintGlass(chart); break;
    case 'path': paintPath(chart, seed); break;
    case 'plaster': paintPlaster(chart, seed); break;
  }
  const colors = pigments(base, ramps[name]);
  const ink = (x, y) => colors[chart.read(x, y)];
  const surface = relief[name];
  const normal = surface && ((x, y) => {
    if (x === 0 || y === 0 || x === w - 1 || y === h - 1) return null;
    const { heights, gain } = surface;
    const du = heights[chart.read(x - 1, y)] - heights[chart.read(x + 1, y)];
    const dv = heights[chart.read(x, y + 1)] - heights[chart.read(x, y - 1)];
    return du || dv ? [du * gain, dv * gain, 1] : null;
  });
  return { ink, normal };
}
