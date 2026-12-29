import { BONE, CARROT, COATS, INK, LEAF, PINK, TONGUE } from './animal-motifs.ts'
import { BLOSSOM, BLOSSOM_HEART, FRUITS, LEAF_DARK, SEED, STEM } from './fruit-motifs.ts'

type Level = 1 | 2 | 3
type Part = readonly [
  x: number, y: number, w: number, h: number, color: number, level: Level, angle?: number,
]

// Lay out a single 2×2 cell on a 100-unit drafting grid, +y down. Both renderers
// consume the same normalized rectangles, back to front, with clockwise angles.
function rect(x: number, y: number, w: number, h: number, color: number, level: Level = 1, angle = 0): Part {
  return [x / 100, y / 100, w / 100, h / 100, color, level, angle]
}

function square(x: number, y: number, side: number, color: number, level: Level = 1, angle = 0): Part {
  return rect(x, y, side, side, color, level, angle)
}

const diagonal = Math.PI / 4

function diamond(x: number, y: number, side: number, color: number, level: Level = 1): Part {
  return square(x, y, side, color, level, diagonal)
}

function frame(side: number, band: number, color: number, level: Level = 1): Part[] {
  const offset = (side - band) / 2
  return [-offset, offset].flatMap(d => [
    rect(50, 50 + d, side, band, color, level),
    rect(50 + d, 50, band, side - 2 * band - 2, color, level),
  ])
}

function spokes(count: number, radius: number, length: number, width: number, color: number, level: Level = 1, start = 0): Part[] {
  return Array.from({ length: count }, (_, i) => {
    const angle = start + 2 * Math.PI * i / count
    return rect(50 + radius * Math.cos(angle), 50 + radius * Math.sin(angle), length, width, color, level, angle)
  })
}

function pattern(base: number, ...parts: Part[]) {
  return { base, parts: parts as readonly Part[] } as const
}

// Paw print of width s, toes up.
function paw(x: number, y: number, s: number, color: number, level: Level = 1): Part[] {
  return [
    rect(x, y + 0.16 * s, 0.5 * s, 0.38 * s, color, level),
    ...([[-0.37, -0.14], [-0.14, -0.34], [0.14, -0.34], [0.37, -0.14]] as const)
      .map(([dx, dy]) => square(x + dx * s, y + dy * s, 0.21 * s, color, level)),
  ]
}

function bone(x: number, y: number, len: number, knob: number, angle: number, color: number, level: Level = 1): Part[] {
  const cos = Math.cos(angle), sin = Math.sin(angle)
  return [
    rect(x, y, len - knob, knob * 0.9, color, level, angle),
    ...[-1, 1].flatMap(u => [-1, 1].map(v => {
      const dx = u * (len - knob) / 2, dy = v * knob / 2
      return square(x + dx * cos - dy * sin, y + dx * sin + dy * cos, knob, color, level, angle)
    })),
  ]
}

// Two squares an eighth of a turn apart, for round fruit.
function octagon(x: number, y: number, side: number, color: number, level: Level = 1): Part[] {
  return [square(x, y, side, color, level), diamond(x, y, side, color, level)]
}

// Bars round a point, each `r` from it to its own middle.
function radial(x: number, y: number, count: number, r: number, len: number, w: number, color: number, level: Level, start = 0): Part[] {
  return Array.from({ length: count }, (_, i) => {
    const a = start + (i * 2 * Math.PI) / count
    return rect(x + r * Math.cos(a), y + r * Math.sin(a), len, w, color, level, a)
  })
}

// The animal and fruit cells are checkered: face and emblem lie on the backing, between two raised plain tiles.
const plainTiles = [[75, 25], [25, 75]] as const

export const floorPatterns = {
  // Boards and joinery
  walnutRaft: pattern(0x532722,
    ...[0xa85431, 0xc97a43, 0xa95d33, 0xb76c40, 0x904529].map((c, i) => rect(10 + 20 * i, 50, 18.5, 98, c)),
    ...[18, 82].map(y => rect(50, y, 92, 10, 0x6b3222, 2)),
    ...[18, 82].flatMap(y => [11, 89].map(x => square(x, y, 6, 0xffbb4a, 3))),
  ),
  mapleBasket: pattern(0x9a4b23,
    ...[0xffb348, 0xf89332, 0xffcd75].flatMap((c, i) => {
      const p = 9 + 16 * i
      return [rect(25, p, 48, 14.5, c), rect(75, p + 50, 48, 14.5, c),
        rect(p, 75, 14.5, 48, c), rect(p + 50, 25, 14.5, 48, c)]
    }),
  ),
  cedarLadder: pattern(0x783920,
    ...[10, 90].map(x => rect(x, 50, 18, 98, 0xd57732)),
    ...[10, 30, 50, 70, 90].map(y => rect(50, y, 59, 15, 0xffc06a)),
    ...[10, 90].flatMap(x => [10, 50, 90].map(y => square(x, y, 7, 0x9f4724, 2))),
  ),
  bambooMat: pattern(0x387443,
    ...[0xb9da47, 0x89c53e, 0xd0e464, 0x98cd40, 0xc7df55, 0x80bb38, 0xc3dd5b, 0xa2d546]
      .map((c, i) => rect(6.25 + 12.5 * i, 50, 11, 98, c)),
    ...[22, 78].flatMap(y => [-4, 4].map(d => rect(50, y + d, 98, 5, 0xffda70, 2))),
  ),
  pineCabin: pattern(0x894327,
    ...frame(98, 14, 0xfb9d32), ...frame(66, 13, 0xffcc62),
    square(50, 50, 36, 0xe5812b), diamond(50, 50, 19, 0xffe397, 2),
  ),
  teakDeck: pattern(0x5c2b24,
    ...[0xa35329, 0xc2692f, 0x9a4624, 0xdb8138].flatMap((c, i) => {
      const x = 12.5 + i * 25
      const joint = i % 2 ? 74 : 26
      return [rect(x, joint / 2, 23.5, joint - 1.5, c), rect(x, 50 + joint / 2, 23.5, 98.5 - joint, 0xb75a26)]
    }),
    ...[0, 1, 2, 3].flatMap(i => [-6, 6].map(d => square(12.5 + i * 25, (i % 2 ? 74 : 26) + d, 5, 0xffcd60, 2))),
  ),
  ashWeave: pattern(0x855432,
    ...[25, 75].map(x => rect(x, 50, 34, 98, 0xffdd96)),
    ...[25, 75].map(y => rect(50, y, 98, 34, 0xe99548, 2)),
    ...[25, 75].map(p => rect(p, p, 34, 39, 0xffdd96, 3)),
  ),
  corkPatch: pattern(0x8d4d2e,
    rect(20, 29, 38, 56, 0xf69c4e), rect(70, 13, 58, 24, 0xffd382),
    rect(55, 42, 28, 30, 0xd37236), rect(85, 63, 28, 72, 0xe88c3a),
    rect(12, 79, 22, 40, 0xffcb70), rect(47, 79, 44, 40, 0xefad58),
    square(13, 22, 8, 0xc6662d, 2, 0.22), square(25, 39, 6, 0xffd88b, 2, -0.3),
    square(80, 72, 9, 0xffbd54, 2, 0.4), rect(47, 84, 14, 7, 0xc97337, 2, -0.2),
  ),
  chestnutRail: pattern(0x512222,
    ...[0xa73d23, 0xc95b2d, 0xb54c2c, 0xd56031].map((c, i) => rect(50, 12.5 + i * 25, 98, 23.5, c)),
    ...[27, 73].map(x => rect(x, 50, 14, 98, 0x6e2f20, 2)),
    ...[27, 73].map(x => rect(x, 50, 5, 98, 0xffb53d, 3)),
  ),
  birchSteps: pattern(0xb46c36,
    ...[12.5, 37.5, 62.5, 87.5].flatMap((y, i) => {
      const joint = 20 + 20 * i
      return [rect(joint / 2, y, joint - 2, 23, 0xffe7a8), rect(50 + joint / 2, y, 98 - joint, 23, 0xf6b550)]
    }),
    ...[12.5, 37.5, 62.5, 87.5].map((y, i) => rect(12 + 20 * i, y, 6, 18, 0xe18c38, 2)),
  ),

  // Masonry and stone
  metroBond: pattern(0x347a97,
    ...[12.5, 62.5].flatMap(y => [rect(25, y, 48, 23, 0xc4f5ef), rect(75, y, 48, 23, 0xf1ffed)]),
    ...[37.5, 87.5].flatMap(y => [rect(12.5, y, 23, 23, 0x8de3db),
      rect(50, y, 48, 23, 0xe5fff6), rect(87.5, y, 23, 23, 0x8de3db)]),
  ),
  slateStack: pattern(0x18364e,
    ...([[0x2f6b8e, 68], [0x4697a6, 36], [0x305d85, 55], [0x408ab0, 22], [0x337491, 74], [0x61b5c4, 43]] as const)
      .flatMap(([c, joint], i) => {
        const y = (i + 0.5) * 100 / 6
        return [rect(joint / 2, y, joint - 2, 15, c), rect(50 + joint / 2, y, 98 - joint, 15, 0x285779)]
      }),
  ),
  sandFlag: pattern(0xa26b40,
    square(33, 33, 64, 0xffd783), rect(83, 17, 32, 32, 0xe99140),
    rect(83, 67, 32, 64, 0xffbb53), rect(17, 83, 32, 32, 0xffbf69),
    square(50, 83, 30, 0xffe5a3), rect(34, 23, 50, 5, 0xeeb259, 2, -0.12),
    rect(26, 38, 30, 5, 0xffefb6, 2, -0.12),
  ),
  lavaPaver: pattern(0xff5b15,
    rect(21, 17, 36, 25, 0x48263b, 1, -0.12), rect(70, 15, 52, 22, 0x311f38, 1, 0.07),
    rect(16, 57, 22, 42, 0x30233e, 1, 0.12), square(51, 50, 32, 0x5e3041, 1, -0.13),
    rect(86, 48, 20, 32, 0x412239, 1, 0.08), rect(17, 90, 29, 14, 0x572840, 1, -0.09),
    rect(48, 86, 25, 22, 0x382037, 1, 0.12), rect(81, 84, 30, 25, 0x302138, 1, -0.12),
    diamond(32, 76, 6, 0xffd337, 2), diamond(72, 30, 6, 0xffc13d, 2),
  ),
  chalkCross: pattern(0x609ac7,
    ...[18, 82].flatMap(x => [18, 82].map(y => square(x, y, 34, 0x3175ae))),
    rect(50, 50, 26, 98, 0xfff4da), ...[18, 82].map(x => rect(x, 50, 34, 26, 0xfff4da)),
    square(50, 50, 17, 0xffcf66, 2),
  ),
  clayPinwheel: pattern(0x773628,
    rect(35, 15, 68, 28, 0xff9145), rect(85, 35, 28, 68, 0xc94d2d),
    rect(65, 85, 68, 28, 0xf57c38), rect(15, 65, 28, 68, 0xb44123),
    square(50, 50, 38, 0xffd377), diamond(50, 50, 19, 0x2a9396, 2),
  ),
  jadeSquare: pattern(0x0c554d,
    ...[-1, 1].flatMap(s => [-1, 1].map(t => rect(34 + s * 13, 50 + t * 13, 27, 8, 0x4de0a1, 1, -s * t * diagonal))),
    diamond(66, 50, 44, 0xffd76a, 2), diamond(66, 50, 28, 0x138675, 3),
    ...[14, 86].map(y => diamond(50, y, 14, 0xbaffcc, 3)),
  ),
  iceBrick: pattern(0x3287d8,
    ...[17, 83].flatMap(y => [rect(17, y, 32, 31, 0x81e9ff), rect(67, y, 64, 31, 0xbafaff)]),
    rect(33, 50, 64, 31, 0x72cdff), square(83, 50, 31, 0xacf1ff),
    ...[17, 83].map(y => rect(75, y, 30, 7, 0xf6ffff, 2, -diagonal)),
    ...[25, 38].map(x => rect(x, 50, 29, 6, 0xdffeff, 2, -diagonal)),
  ),
  basaltTrack: pattern(0x212039,
    ...[14, 50, 86].map(x => rect(x, 50, 26, 98, 0x404469)),
    ...[32, 68].map(x => rect(x, 50, 6, 98, 0xffb534)),
    ...[12.5, 37.5, 62.5, 87.5].map(y => rect(50, y, 7, 15, 0xd8edf5, 2)),
  ),
  pearlOctagon: pattern(0x316684,
    square(50, 50, 62, 0xfff3d8),
    ...[19, 81].flatMap(x => [19, 81].map(y => diamond(x, y, 25, 0x316684, 2))),
    ...[19, 81].flatMap(x => [19, 81].map(y => diamond(x, y, 13, 0x54e2d5, 3))),
    diamond(50, 50, 21, 0xf3b55b, 3),
  ),

  // Textiles and confections
  lemonGingham: pattern(0xfff9c5,
    ...[25, 75].map(x => rect(x, 50, 24, 99, 0xffe255)),
    ...[25, 75].map(y => rect(50, y, 99, 24, 0xffe255, 2)),
    ...[25, 75].flatMap(x => [25, 75].map(y => square(x, y, 24, 0xffa71f, 3))),
  ),
  mintRibbon: pattern(0x167980,
    rect(50, 50, 113, 23, 0x80ffd3, 1, diagonal),
    rect(50, 50, 113, 23, 0x39dbad, 2, -diagonal),
    rect(50, 50, 113, 6, 0xffffd5, 3, -diagonal),
    ...spokes(4, 36, 12, 12, 0xc4ffdd, 3, 0),
  ),
  coralPlus: pattern(0x9d2e48,
    ...frame(96, 8, 0xffbc72),
    ...[26, 74].flatMap(x => [26, 74].map(y => square(x, y, 26, 0xff7565))),
    rect(50, 50, 16, 78, 0xffe2b4), ...[26, 74].map(x => rect(x, 50, 28, 16, 0xffe2b4)),
    diamond(50, 50, 21, 0xdc3748, 2), diamond(50, 50, 10, 0xffbc72, 3),
  ),
  oceanWave: pattern(0x1353ab,
    ...[0x65e3ff, 0x14aacd, 0x62ffee, 0x1eb2e3].flatMap((c, i) => {
      const y = 14 + i * 24
      return [rect(25, y, 46, 11, c, 1, -0.26), rect(75, y, 46, 11, c, 1, 0.26)]
    }),
    ...[8, 56].map(y => diamond(50, y, 9, 0xe6fffa, 2)),
  ),
  denimStitch: pattern(0x163878,
    rect(50, 50, 64, 98, 0x286ac1),
    ...[24, 76].flatMap(x => [10, 30, 50, 70, 90].map(y => rect(x, y, 5, 13, 0xffcd54, 2))),
    ...[0, 1, 2].map(i => rect(50, 27 + i * 23, 32, 5, 0x5592dc, 2, -0.42)),
  ),
  lilacBow: pattern(0x7636a5,
    ...[-1, 1].map(s => rect(50 + s * 13, 65, 16, 49, 0xd488ff, 1, -s * 0.36)),
    ...[25, 75].map(x => diamond(x, 39, 33, 0xf5bcff, 2)),
    ...[22, 78].map(x => diamond(x, 39, 14, 0xb652e7, 3)),
    square(50, 42, 21, 0xffd362, 3),
  ),
  honeyComb: pattern(0xe67a14,
    ...spokes(6, 35, 8, 34, 0xffdb52),
    ...spokes(6, 22, 11, 17, 0xffb326, 2),
    diamond(50, 50, 18, 0xffee91, 3),
  ),
  melonSlice: pattern(0x138859,
    rect(50, 42, 90, 82, 0xb6f879),
    rect(50, 36, 78, 70, 0xff4560, 2),
    ...[28, 50, 72].map(x => rect(x, 23, 7, 12, 0x411e39, 3, (x - 50) / 44)),
    ...[39, 61].map(x => rect(x, 50, 7, 12, 0x411e39, 3, (x - 50) / 30)),
    ...[16, 50, 84].map(x => rect(x, 90, 15, 11, 0x34ca69, 3)),
  ),
  cocoaBar: pattern(0x4b1e20,
    ...[0x95401f, 0xb15a2d].flatMap((c, i) => [17, 50, 83].map(y => rect(25 + i * 50, y, 46, 30, c))),
    ...[25, 75].flatMap(x => [17, 50, 83].map(y => rect(x, y - 1, 32, 18, 0xd87b3e, 2))),
  ),
  berryTartan: pattern(0x9e174d,
    ...[19, 81].map(p => rect(p, 50, 26, 99, 0x651560)),
    rect(50, 50, 7, 99, 0xff8e9d),
    ...[19, 81].map(p => rect(50, p, 99, 26, 0x651560, 2)),
    ...[19, 81].flatMap(x => [19, 81].map(y => square(x, y, 26, 0x331253, 3))),
    ...[44, 56].map(y => rect(50, y, 99, 5, 0xffd778, 3)),
  ),

  // Geometric inlays
  inkMaze: pattern(0xffefcc,
    rect(44, 8, 84, 10, 0x183252), rect(92, 44, 10, 84, 0x183252),
    rect(56, 92, 84, 10, 0x183252), rect(8, 56, 10, 84, 0x183252),
    rect(52, 29, 56, 10, 0x183252), rect(29, 58, 10, 46, 0x183252),
    rect(58, 71, 46, 10, 0x183252), rect(71, 50, 10, 30, 0x183252),
    square(50, 50, 12, 0xd84636),
  ),
  goldKey: pattern(0x8a152d,
    ...frame(98, 8, 0xffbc24),
    rect(44, 21, 54, 8, 0xffd657), rect(21, 55, 8, 58, 0xffd657),
    rect(55, 79, 58, 8, 0xffd657), rect(79, 45, 8, 58, 0xffd657),
    rect(53, 39, 42, 8, 0xffd657), rect(36, 55, 8, 21, 0xffd657),
    rect(54, 61, 25, 8, 0xffd657),
  ),
  roseBloom: pattern(0x760d40,
    ...spokes(4, 29, 28, 27, 0xe82a61, 1, diagonal),
    ...spokes(4, 24, 25, 22, 0xff8196, 2),
    diamond(50, 50, 24, 0xffc744, 3),
  ),
  azureStar: pattern(0x123573,
    square(50, 50, 64, 0x26b6fa),
    diamond(50, 50, 65, 0x77edff, 2),
    diamond(50, 50, 34, 0x126cd3, 3),
    ...spokes(4, 39, 8, 8, 0xffed9a, 3),
  ),
  mossPath: pattern(0x35893c,
    rect(41, 16, 52, 26, 0xffda7a, 1, -0.06), rect(61, 50, 51, 28, 0xedb455, 1, 0.13),
    rect(39, 84, 47, 25, 0xffca61, 1, -0.1),
    diamond(16, 46, 14, 0x8dd936), diamond(24, 60, 8, 0xd2fa63),
    diamond(84, 14, 14, 0xa2e642), diamond(78, 83, 17, 0x78bf2a),
    diamond(92, 91, 5, 0xc9ec32),
  ),
  amberKite: pattern(0x014f66,
    diamond(50, 37, 48, 0xffab16), rect(50, 37, 6, 64, 0xffe690, 2),
    rect(50, 37, 64, 6, 0xffe690, 3),
    ...[40, 60].map(x => diamond(x, 79, 13, 0xff8115, 3)),
    diamond(50, 91, 9, 0xffd246, 3),
  ),
  violetHourglass: pattern(0x441680,
    ...[8, 92].map(y => rect(50, y, 80, 11, 0xe1a5ff)),
    ...[22, 78].map(y => rect(50, y, 51, 11, 0xc476ff)),
    ...[35, 65].map(y => rect(50, y, 28, 11, 0x984bf5)),
    diamond(50, 50, 17, 0xffdc64, 2),
  ),
  emberArrow: pattern(0x491d2a,
    ...[0xffcc29, 0xff7912, 0xed3a25].flatMap((c, i) => [-1, 1].map(s =>
      rect(50 + s * 23, 18 + i * 32, 41, 14, c, 1, s * 0.52))),
    ...[8, 40, 72].map(y => diamond(50, y, 10, 0xffeba2, 2)),
  ),
  sunburst: pattern(0xff8115,
    ...spokes(12, 37, 19, 10, 0xffdc2d),
    diamond(50, 50, 36, 0xfff2a5, 2),
    square(50, 50, 20, 0xffc123, 3),
  ),
  ivoryFan: pattern(0x0b7877,
    ...[-3, -2, -1, 0, 1, 2, 3].map(i => {
      const angle = i * 0.3
      return rect(50 + 46 * Math.sin(angle), 81 - 46 * Math.cos(angle), 9, 27, i % 2 ? 0xffca61 : 0xfff1c4, 1, angle)
    }),
    ...[-1, 0, 1].map(i => rect(50 + i * 13, 58 + Math.abs(i) * 4, 8, 18, 0xffe598, 2, i * 0.6)),
    diamond(50, 78, 19, 0xf36a32, 3),
  ),

  // Medallions and ornamental borders
  royalSeal: pattern(0x560e63,
    ...frame(98, 7, 0xffcb38),
    square(50, 50, 72, 0x9c247d),
    rect(50, 66, 54, 10, 0xffbe1b, 2),
    ...[-1, 1].map(s => rect(50 + s * 23, 47, 12, 24, 0xffd539, 2, s * 0.27)),
    diamond(50, 42, 24, 0xffe259, 2),
    diamond(50, 42, 10, 0xe5244b, 3),
    ...[27, 73].map(x => square(x, 66, 6, 0xfff5b0, 3)),
  ),
  lagoonDiamond: pattern(0x075895,
    diamond(50, 50, 68, 0x36dbcf),
    ...[16, 84].flatMap(x => [16, 84].map(y => diamond(x, y, 17, 0x18aacf, 2))),
    diamond(50, 50, 45, 0x087da9, 2),
    ...spokes(4, 15, 16, 12, 0xb4ffeb, 3),
    diamond(50, 50, 8, 0xffdb78, 3),
  ),
  opalCompass: pattern(0x1f4166,
    ...spokes(4, 31, 20, 9, 0x55cdff, 1, diagonal),
    ...spokes(4, 30, 34, 11, 0x6cf5ce),
    diamond(50, 50, 36, 0xffedbd, 2),
    rect(50, 14, 7, 16, 0xff726a, 2),
    diamond(50, 50, 18, 0xe769af, 3),
  ),
  rubyTrefoil: pattern(0x660f2d,
    ...spokes(3, 26, 32, 29, 0xffb745, 1, -Math.PI / 2),
    ...spokes(3, 27, 24, 20, 0xe91a42, 2, -Math.PI / 2),
    rect(50, 75, 9, 34, 0xffc154, 2),
    diamond(50, 50, 20, 0xff98ac, 3),
  ),
  midnightOrbit: pattern(0x141454,
    ...spokes(10, 40, 5, 21, 0x826cff),
    diamond(50, 50, 29, 0x4e7dff, 2),
    diamond(90, 50, 12, 0xffca42, 2),
    square(18, 26, 10, 0xff69c1, 2, diagonal),
    square(55, 45, 11, 0xb9f7ff, 3),
  ),
  copperGear: pattern(0x23375a,
    ...spokes(8, 39, 18, 14, 0xe58231),
    ...spokes(8, 25, 11, 15, 0xffb64b, 2),
  ),
  emeraldKnot: pattern(0x064b49,
    ...frame(70, 11, 0x2ace78),
    ...spokes(4, 31, 10, 49, 0xffd044, 2, diagonal),
    ...[-1, 1].flatMap(s => [
      rect(50 + s * 29.5, 50 - s * 14, 11, 16, 0x2ace78, 3),
      rect(50 + s * 14, 50 + s * 29.5, 16, 11, 0x2ace78, 3),
    ]),
    diamond(50, 50, 17, 0x77ffbd, 3),
  ),
  onyxDeco: pattern(0x16172e,
    ...[0, 1, 2].flatMap(i => [-1, 1].map(s => rect(50 + s * (12 + i * 14), 60 + 7 * i, 7, 74 - 14 * i, 0xffb624))),
    ...[-1, 1].map(s => rect(50 + s * 23, 27, 46, 8, 0xffe386, 2, s * 0.59)),
    diamond(50, 50, 27, 0x1bc1a3, 2),
    diamond(50, 50, 12, 0xffd853, 3),
  ),
  porcelainLotus: pattern(0xc2fff1,
    ...[-1, 1].map(s => rect(50 + s * 27, 56, 20, 39, 0x1189ad, 1, s * 0.83)),
    diamond(50, 35, 34, 0x1462a5, 2),
    ...[-1, 1].map(s => rect(50 + s * 19, 74, 34, 10, 0x14ae9e, 2, -s * 0.25)),
    diamond(50, 34, 16, 0x78f7df, 3),
    rect(50, 62, 23, 8, 0xffbf40, 3),
    rect(50, 86, 52, 5, 0x1a6298, 3),
  ),
  prismQuilt: pattern(0x3d215d,
    ...[0xeb2574, 0xff9f1d, 0x17c89f, 0x5d49d8].map((c, i) => square(25 + i % 2 * 50, 25 + Math.floor(i / 2) * 50, 47, c)),
    ...[0xff9f1d, 0xffef66, 0x3ff6ed, 0xb572ff].map((c, i) => diamond(25 + i % 2 * 50, 25 + Math.floor(i / 2) * 50, 29, c, 2)),
    diamond(50, 50, 31, 0xfff6d9, 3),
  ),

  // Animals: face at top left, emblem at bottom right
  catPawTile: pattern(COATS.cat.accent,
    rect(25, 29, 34, 28, COATS.cat.coat),
    ...[16, 34].flatMap(x => [diamond(x, 16, 11, COATS.cat.coat), diamond(x, 14.5, 5, PINK, 2)]),
    ...[20.8, 25, 29.2].map(x => rect(x, 18, 2.5, 5, COATS.cat.dark, 2)),
    ...[17, 33].map(x => square(x, 28, 5, INK, 2)),
    ...[11.5, 38.5].map(x => rect(x, 36, 6, 1.8, COATS.cat.dark, 2)),
    rect(25, 36, 14, 9, COATS.cat.pale, 2), rect(25, 34, 5, 3.5, PINK, 3),
    ...paw(75, 75, 42, COATS.cat.pale), rect(75, 81.7, 12, 8, PINK, 2),
    ...plainTiles.flatMap(([x, y]) => [
      square(x, y, 46, COATS.cat.pale),
      rect(x - 3, y, 22, 12, 0x2f8fd0, 2), diamond(x + 12, y, 9, 0x2f8fd0, 2),
      square(x - 9, y - 1.5, 3, INK, 3),
    ]),
  ),
  dogBoneTile: pattern(COATS.dog.accent,
    square(25, 25, 30, COATS.dog.coat),
    ...[6.4, 43.6].map(x => rect(x, 24, 6.4, 24, COATS.dog.dark)),
    rect(32, 20.5, 11, 12, COATS.dog.dark, 2),
    ...[18, 32].map(x => square(x, 21, 4.5, INK, 3)),
    rect(25, 33, 19, 11, COATS.dog.pale, 2), rect(25, 30.5, 7, 4.5, INK, 3),
    rect(25, 36, 5, 4.5, TONGUE, 3),
    ...bone(75, 75, 36, 9, -diagonal, BONE),
    ...plainTiles.flatMap(([x, y]) => [
      square(x, y, 46, COATS.dog.pale), ...paw(x, y, 27, COATS.dog.dark, 2),
    ]),
  ),
  hamsterSeedTile: pattern(COATS.hamster.dark,
    rect(25, 27, 36, 30, COATS.hamster.coat),
    ...[12, 38].flatMap(x => [square(x, 12, 10, COATS.hamster.coat), square(x, 11.5, 5, PINK, 2)]),
    ...[17.5, 32.5].map(x => square(x, 24, 5, INK, 2)),
    rect(25, 35, 24, 13, COATS.hamster.pale, 2),
    ...[10, 40].map(x => square(x, 34, 5, PINK, 2)),
    rect(25, 30.5, 5, 3.5, PINK, 3), rect(25, 35.5, 7, 2.6, COATS.hamster.dark, 3),
    ...[0, 1, 2, 3].map(i => rect(75, 75, 42, 12, COATS.hamster.accent, 1, i * diagonal)),
    square(75, 75, 19, 0x6b3a1c, 2),
    ...[-4.5, 4.5].flatMap(d => [square(75 + d, 75 - d, 3.5, BONE, 3), square(75 + d, 75 + d, 3.5, BONE, 3)]),
    ...plainTiles.flatMap(([x, y]) => [
      square(x, y, 46, COATS.hamster.accent),
      rect(x, y + 3, 14, 20, INK, 2), diamond(x, y - 7, 9.9, INK, 2),
      ...[-3, 3].map(d => rect(x + d, y + 3, 2.2, 15, BONE, 3)),
    ]),
  ),
  sheepMeadowTile: pattern(COATS.sheep.accent,
    rect(25, 24, 40, 28, COATS.sheep.coat), rect(25, 24, 28, 40, COATS.sheep.coat),
    square(25, 28, 20, COATS.sheep.pale, 2),
    ...[10.5, 39.5].map(x => rect(x, 24, 7, 5, COATS.sheep.pale, 2)),
    rect(25, 19, 12, 5, COATS.sheep.coat, 3),
    ...[20, 30].map(x => square(x, 27, 3.5, INK, 3)),
    ...[18, 32].map(x => square(x, 33, 3, PINK, 3)),
    rect(25, 33.5, 5, 3, COATS.hamster.dark, 3),
    rect(75, 75, 32, 12, 0xffffff), rect(75, 75, 12, 32, 0xffffff), square(75, 75, 12, 0xffcf3d, 2),
    ...[61, 89].flatMap(x => [61, 89].map(y => diamond(x, y, 8, LEAF))),
    ...plainTiles.flatMap(([x, y]) => [
      square(x, y, 46, 0x8edb5a),
      ...[-1, 0, 1].map(i => rect(x + i * 7, y - (i ? 0 : 3), 4, i ? 16 : 22, 0x2f8f45, 2, i * 0.4)),
    ]),
  ),
  rabbitCarrotTile: pattern(COATS.rabbit.accent,
    rect(25, 32, 30, 24, COATS.rabbit.coat),
    ...[17, 33].flatMap(x => [rect(x, 13, 8, 22, COATS.rabbit.coat), rect(x, 12, 3.5, 14, PINK, 2)]),
    ...[18, 32].map(x => square(x, 30, 4.5, INK, 2)),
    ...[14, 36].map(x => rect(x, 37, 5, 4, PINK, 2)),
    rect(25, 34.5, 4.5, 3, PINK, 2), rect(25, 38, 1.8, 3, INK, 2),
    rect(75, 73, 18, 14, CARROT), rect(75, 83.5, 12, 9, CARROT), rect(75, 90, 6, 7, CARROT),
    rect(75, 60, 5, 11, LEAF), ...[-1, 1].map(s => rect(75 + s * 7, 60, 4, 10, LEAF, 1, s * 0.5)),
    rect(70, 71, 6, 2.2, 0xffb066, 2), rect(80, 76, 6, 2.2, 0xffb066, 2),
    ...plainTiles.flatMap(([x, y]) => [
      square(x, y, 46, 0xfff0f4),
      ...[-5.5, 5.5].flatMap(dx => [-5.5, 5.5].map(dy => square(x + dx, y + dy, 9.5, LEAF, 2))),
      diamond(x, y, 6, 0xb8e86a, 3),
    ]),
  ),

  // Fruit
  peachBlossomTile: pattern(FRUITS.peach.dark,
    rect(25, 26, 34, 22, FRUITS.peach.skin), rect(25, 26, 26, 28, FRUITS.peach.skin), diamond(25, 36, 14, FRUITS.peach.skin),
    rect(26, 18, 2.6, 11, FRUITS.peach.dark, 2, -0.25), rect(27, 27.5, 2.6, 11, FRUITS.peach.dark, 2),
    rect(26, 37, 2.6, 11, FRUITS.peach.dark, 2, 0.25),
    square(15, 31, 6, FRUITS.peach.dark, 2), rect(16, 19.5, 7, 3.4, FRUITS.peach.pale, 2, -0.5),
    rect(25, 8.5, 2.6, 9, STEM, 3), rect(34.8, 9.5, 14, 6, LEAF, 3, -0.4), rect(15.8, 9.5, 12, 5.5, LEAF_DARK, 3, 0.4),
    ...radial(75, 75, 5, 11, 12, 12, BLOSSOM, 1, -Math.PI / 2), square(75, 75, 8, BLOSSOM_HEART, 2),
    ...[58, 92].flatMap(x => [58, 92].map(y => diamond(x, y, 7, LEAF))),
    ...plainTiles.flatMap(([x, y]) => [
      square(x, y, 46, FRUITS.peach.pale),
      square(x, y, 14, FRUITS.peach.dark, 2), diamond(x, y + 6, 9.9, FRUITS.peach.dark, 2),
      rect(x + 5, y - 8.5, 11, 4.6, LEAF, 3, -0.4),
    ]),
  ),
  lemonSliceTile: pattern(FRUITS.lemon.accent,
    ...octagon(25, 25, 30, FRUITS.lemon.skin), ...octagon(25, 25, 25, FRUITS.lemon.pale, 2),
    ...radial(25, 25, 8, 8.6, 7, 3.9, FRUITS.lemon.skin, 3),
    rect(75, 76, 32, 20, FRUITS.lemon.skin), rect(75, 76, 22, 26, FRUITS.lemon.skin),
    ...[57.4, 92.6].map(x => rect(x, 76, 3.2, 8, FRUITS.lemon.dark)),
    rect(67.5, 69.5, 9, 3.4, FRUITS.lemon.pale, 2, -0.3),
    ...[[80, 80], [74, 84]].map(([x, y]) => square(x, y, 2.6, FRUITS.lemon.dark, 2)),
    rect(85, 60.5, 15, 6.5, LEAF, 3, -0.5),
    ...plainTiles.flatMap(([x, y]) => [
      square(x, y, 46, FRUITS.lemon.pale),
      rect(x - 6, y - 2, 17, 7.5, LEAF, 2, 0.55), rect(x + 7, y + 2, 15, 6.5, LEAF_DARK, 3, -0.6),
    ]),
  ),
  melonSeedTile: pattern(FRUITS.melon.dark,
    square(25, 25, 46, FRUITS.melon.pale), rect(25, 41, 40, 5, FRUITS.melon.skin, 2),
    ...[34, 27, 20, 13].map((y, i) => rect(25, y, 32 - i * 8, 7, FRUITS.melon.flesh, 2)),
    ...[[17, 33], [25, 33], [33, 33], [25, 22]].map(([x, y]) => rect(x, y, 2.6, 5, SEED, 3)),
    ...octagon(75, 75, 31, FRUITS.melon.pale), ...octagon(75, 75, 25, FRUITS.melon.flesh, 2),
    ...radial(75, 75, 6, 8, 5, 2.8, SEED, 3, -Math.PI / 2),
    ...plainTiles.flatMap(([x, y]) => [
      square(x, y, 46, FRUITS.melon.skin),
      ...[-15, 0, 15].map(d => rect(x + d, y, 5, 40, FRUITS.melon.dark, 2)),
      rect(x - 11, y - 8, 3.4, 10, FRUITS.melon.dark, 2), rect(x + 11, y + 8, 3.4, 10, FRUITS.melon.dark, 2),
    ]),
  ),
} as const
