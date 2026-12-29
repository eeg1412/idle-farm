import { BONE, CARROT, COATS, INK, LEAF, PINK, TONGUE } from './animal-motifs.ts'
import { BLOSSOM, BLOSSOM_HEART, FRUITS, LEAF_DARK, SEED, STEM } from './fruit-motifs.ts'

// Draw on a 100 × 200 grid, with the hinge at the left. Both the card and
// the moving leaf use the resulting normalized centres and full dimensions.
type Level = 1 | 2 | 3 | 4
type Part = readonly [
  x: number, y: number, w: number, h: number, color: number, level: Level, angle?: number,
]
const yScale = (3.46 / 200) / (1.7 / 100)
const brass = 0xffc344
const cream = 0xffefc3
const steel = 0xbbdce3
const iron = 0x27334a
const bronze = 0x7b3c1c

function block(x: number, y: number, w: number, h: number, color: number, level: Level = 1, angle = 0): Part {
  return [x / 100, y / 200, w / 100, h / 200, color, level, angle]
}

// Width and rotation are in physical leaf space, including on a scaled card.
function bar(x0: number, y0: number, x1: number, y1: number, thickness: number, color: number, level: Level): Part {
  const dx = x1 - x0
  const dy = (y1 - y0) * yScale
  return block((x0 + x1) / 2, (y0 + y1) / 2, Math.hypot(dx, dy), thickness / yScale, color, level, Math.atan2(dy, dx))
}

function diamond(x: number, y: number, span: number, color: number, level: Level): Part {
  const side = span * Math.SQRT1_2
  return block(x, y, side, side / yScale, color, level, Math.PI / 4)
}

function rays(x: number, y: number, count: number, inner: number, outer: number, width: number, color: number, level: Level) {
  const r = (outer + inner) / 2
  return Array.from({ length: count }, (_, i) => {
    const a = (i * 2 * Math.PI) / count
    return block(x + r * Math.cos(a), y + r * Math.sin(a) / yScale, outer - inner, width / yScale, color, level, a)
  })
}

function panel(x: number, y: number, w: number, h: number, edge: number, face: number): Part[] {
  return [block(x, y, w, h, edge), block(x, y, w - 6, h - 6, face, 2)]
}

function pane(x: number, y: number, w: number, h: number, edge: number, glass: number, glint: number): Part[] {
  return [...panel(x, y, w, h, edge, glass), block(x - w * 0.16, y - h / 2 + 7, w * 0.36, 3, glint, 3)]
}

function lever(metal: number, plate: number): Part[] {
  return [block(89, 132, 8, 18, plate, 3), block(85, 130, 15, 4, metal, 4)]
}

function pull(metal: number, plate: number): Part[] {
  return [block(89, 132, 9, 26, plate, 3), block(89, 132, 4, 20, metal, 4)]
}

function door(base: number, trim: number, parts: Part[], handle = lever(brass, bronze)) {
  // Resolve paint order just once, independently of how many rooms use a style.
  const ordered: readonly Part[] = [...parts, ...handle].sort((a, b) => a[5] - b[5])
  return { base, trim, parts: ordered } as const
}

// Two eyes with a glint, d either side of the middle.
function eyes(d: number, y: number, w: number, h: number, level: 2 | 3): Part[] {
  return [-d, d].flatMap(dx => [
    block(50 + dx, y, w, h, INK, level),
    block(50 + dx + w * 0.2, y - h * 0.24, w * 0.32, h * 0.28, 0xffffff, level === 2 ? 3 : 4),
  ])
}

export const doorPatterns = Object.freeze({
  // Joinery and woven surfaces
  cedarPlankDoor: door(0x78351f, 0x9e4224, [
    ...[0xd75b2e, 0xec8146, 0xc6542b, 0xe96c39, 0xff9357, 0xc95627].map((c, i) =>
      block(50, 19 + i * 32.4, 94, 30, c)),
    ...[18, 182].flatMap(y => [12, 88].map(x => block(x, y, 5, 5, bronze, 2))),
  ]),
  barnBraceDoor: door(0x982223, 0x71251e, [
    ...[14, 32, 50, 68, 86].map(x => block(x, 100, 16, 188, 0xe43928)),
    bar(13, 179, 87, 21, 11, cream, 2),
    ...[17, 183].map(y => block(50, y, 94, 13, cream, 3)),
    ...[17, 183].flatMap(y => [12, 88].map(x => block(x, y, 5, 5, iron, 4))),
  ], pull(iron, 0xffbc65)),
  mapleShakerDoor: door(0xf8ab53, 0xa24b20, [
    ...panel(50, 100, 76, 174, 0xbc5c26, 0xe78b36),
    block(50, 100, 59, 157, 0xffc878, 3),
  ]),
  pineCrossDoor: door(0xffc165, 0x9e4d23, [
    ...[29, 71].flatMap(x => [54, 146].flatMap(y => panel(x, y, 34, 82, 0xa6561a, 0xe28427))),
    diamond(50, 100, 17, bronze, 3),
    diamond(50, 100, 9, brass, 4),
  ]),
  rattanDoor: door(0xab5223, 0x713621, [
    block(50, 100, 77, 174, 0x85431e),
    ...[20, 35, 50, 65, 80].map(x => block(x, 100, 10, 168, 0xf6a936, 2)),
    ...Array.from({ length: 8 }, (_, row) =>
      block(50, 23 + row * 22, 68, 13, 0xffd36c, 3)),
    ...Array.from({ length: 8 }, (_, row) =>
      (row % 2 ? [35, 65] : [20, 50, 80]).map(x => block(x, 23 + row * 22, 10, 15, 0xf6a936, 4))).flat(),
  ], pull(brass, bronze)),
  louverDoor: door(0xffefb0, 0xc67624, [
    ...[52, 148].flatMap(y => [
      block(50, y, 76, 82, 0x9f4a12),
      ...Array.from({ length: 8 }, (_, i) => block(50, y - 35 + i * 10, 72, 8, 0xffc043, 2)),
    ]),
    block(50, 100, 82, 6, 0xe98c31, 2),
  ], lever(iron, 0xe98c31)),
  walnutLadderDoor: door(0x512417, 0x351927, [
    ...[17, 83].map(x => block(x, 100, 10, 188, 0x9f4c28)),
    ...[21, 53, 85, 117, 149, 181].map(y => block(50, y, 71, 12, 0xd27c3a, 2)),
    ...[21, 181].flatMap(y => [17, 83].map(x => block(x, y, 6, 6, brass, 3))),
  ], pull(brass, bronze)),
  bambooDoor: door(0x315e27, 0x26432c, [
    ...[0x9ac83e, 0x65aa31, 0xa8ce40, 0x76b930, 0xb6d844].flatMap((c, i) => [
      block(14 + i * 18, 100, 16, 192, c),
      ...[20, 76, 132].map(y => block(14 + i * 18, y + (i % 2) * 28, 17, 6, 0xffdf72, 2)),
    ]),
  ], pull(0xffe666, 0x386627)),
  honeyBoardDoor: door(0x91410b, 0xd97510, [
    ...[0xff9b09, 0xffbb18, 0xffcd3a, 0xffa50f].map((c, i) => block(14 + i * 24, 100, 22, 194, c)),
    ...[26, 174].map(y => block(50, y, 90, 9, bronze, 2)),
    ...[26, 174].flatMap(y => [14, 38, 62, 86].map(x => diamond(x, y, 7, brass, 3))),
  ], lever(bronze, cream)),
  teakChevronDoor: door(0x682e1d, 0x482224, [
    ...[0xc66329, 0xe69341, 0xac4720, 0xe98931, 0xd77734, 0xfba455].flatMap((c, i) => [
      bar(10, 37 + i * 29, 50, 12 + i * 29, 20, c, 1),
      bar(50, 12 + i * 29, 90, 37 + i * 29, 20, c, 2),
    ]),
    block(50, 100, 5, 190, brass, 3),
  ], pull(cream, bronze)),

  // Coloured glazing, transoms and screens
  mintSlotDoor: door(0x51edaf, 0x057568, [
    ...pane(29, 87, 24, 148, 0x08877d, 0x6cebf7, 0xeeffff),
    block(29, 132, 12, 46, 0x22c8d3, 3),
    block(50, 185, 87, 9, 0x109982),
  ], lever(cream, 0x087766)),
  cherryHatchDoor: door(0xe71f4f, 0x941337, [
    ...pane(50, 57, 72, 71, cream, 0x64c4fc, 0xe5ffff),
    bar(43, 78, 75, 46, 7, 0xa1ecff, 3),
    ...panel(50, 147, 66, 73, 0xb50b30, 0xff4260),
    block(50, 97, 82, 6, 0xffb13f, 2),
  ]),
  indigoGridDoor: door(0x3337ad, 0x1b1958, [
    block(50, 73, 80, 126, 0x181b56),
    ...[0xb3ebff, 0x7dc5fa, 0x47a8ed, 0x3980dd].flatMap((c, row) =>
      [25, 50, 75].map(x => block(x, 28 + row * 30, 21, 26, c, 2))),
    block(50, 162, 78, 34, 0x21257e),
    block(50, 162, 68, 6, 0x686aff, 2),
  ], pull(steel, iron)),
  lemonPortDoor: door(0xffd619, 0xed8b00, [
    block(50, 61, 63, 45, iron),
    block(50, 61, 45, 62, iron, 2),
    block(50, 61, 49, 43, 0x13bddf, 3),
    block(50, 61, 41, 48, 0x13bddf, 4),
    ...[22, 78].flatMap(x => [47, 75].map(y => block(x, y, 4, 4, steel, 3))),
    ...[109, 174].map(y => block(50, y, 84, 7, cream)),
  ], pull(steel, iron)),
  roseFanDoor: door(0xf96a95, 0xab2454, [
    ...[-2, -1, 0, 1, 2].map(i => {
      const a = i * Math.PI / 6
      return bar(50 + 18 * Math.sin(a), 71 - 18 * Math.cos(a),
        50 + 44 * Math.sin(a), 71 - 44 * Math.cos(a), 9, i % 2 ? 0xfbd5fa : 0x98efff, 2)
    }),
    diamond(50, 69, 22, brass, 3),
    block(50, 78, 87, 7, cream),
    ...[31, 69].flatMap(x => panel(x, 138, 30, 95, 0xbe305b, 0xffa5b3)),
  ]),
  skyTwinDoor: door(0x249be9, 0x0b4d96, [
    ...[30, 70].flatMap(x => [
      ...pane(x, 74, 33, 121, cream, 0x81ecff, 0xffffff),
      block(x, 110, 22, 38, 0x56caf5, 3),
    ]),
    block(50, 167, 74, 26, 0x1472c7),
    block(50, 167, 68, 19, 0x55c6ff, 2),
  ], lever(steel, iron)),
  reedScreenDoor: door(0x925027, 0x563626, [
    block(50, 92, 78, 162, 0x97f3bf),
    ...[19, 29, 39, 49, 59, 69, 79].map((x, i) => block(x, 92, 5, 156, i % 2 ? 0xffd871 : 0xe69638, 2)),
    ...[49, 105, 159].map(y => block(50, y, 84, 6, 0x714220, 3)),
    block(50, 185, 78, 10, 0xea8e36),
  ], pull(cream, bronze)),
  pearlTransomDoor: door(0xfff9e6, 0x9361b3, [
    ...[22, 50, 78].flatMap(x => pane(x, 26, 25, 30, 0x9764be, 0xd7bdff, 0xffffff)),
    block(50, 48, 94, 5, brass),
    ...panel(50, 120, 83, 129, 0xd298de, 0xffe8f9),
    diamond(50, 90, 24, 0xffffff, 3),
  ], lever(brass, 0x78499f)),
  amberPaneDoor: door(0x7d2615, 0x431624, [
    ...pane(50, 100, 64, 180, brass, 0xff9516, 0xfff7ad),
    ...[0xffd335, 0xffb20f, 0xfc6f0b, 0xe4400b].map((c, i) => block(50, 45 + i * 39, 51, 34, c, 3)),
    ...[65, 143].map(y => diamond(50, y, 19, cream, 4)),
  ], pull(brass, bronze)),
  icePixelDoor: door(0x7ceafa, 0x2466ad, [
    ...[16, 33, 50, 67, 84].flatMap((x, i) =>
      Array.from({ length: [3, 6, 4, 8, 5][i] }, (_, j) =>
        block(x, 15 + j * 17, 15, 15, [0x0874d9, 0x3cacfe, 0xd4fbff][(i + j) % 3]))),
    ...[21, 39, 57, 75].map((x, i) => block(x, i % 2 ? 171 : 185, 16, 16, 0xe6fdff)),
  ], lever(0xffffff, 0x1c4eaa)),

  // Workshop, transport and technical fixtures
  loftSteelDoor: door(0x385570, 0x182331, [
    ...[30, 70].flatMap(x => [30, 69].flatMap(y => pane(x, y, 38, 37, iron, 0x49a7c8, 0xa3eeff))),
    block(50, 98, 94, 9, steel),
    ...[25, 41, 57, 73].map(x => block(x, 149, 7, 70, 0x1c334b)),
  ], pull(steel, iron)),
  safeDialDoor: door(0x37688f, 0x142942, [
    ...panel(50, 100, 81, 174, iron, 0x517fa3),
    ...[36, 161].map(y => block(14, y, 21, 15, steel, 3)),
    ...rays(49, 92, 8, 11, 32, 7, steel, 3),
    diamond(49, 92, 26, brass, 4),
    block(50, 145, 38, 8, iron, 3),
  ], pull(brass, iron)),
  racingDoor: door(0xfb232c, 0x7e1222, [
    ...[23, 42].map(x => block(x, 100, 14, 196, 0xffffff)),
    block(50, 66, 94, 34, iron, 2),
    ...Array.from({ length: 6 }, (_, i) => block(12.5 + i * 15, i % 2 ? 74 : 58, 14, 15, cream, 3)),
    block(78, 29, 21, 7, 0xffc000),
  ], lever(steel, iron)),
  copperBoltDoor: door(0x732c1a, 0x38262e, [
    ...[36, 100, 164].map(y => block(50, y, 92, 60, 0xd96726)),
    ...[16, 56, 80, 120, 144, 184].flatMap(y =>
      [15, 85].map(x => diamond(x, y, 12, 0xffbd60, 2))),
    ...[67, 133].map(y => block(38, y, 66, 7, iron, 2)),
  ], pull(0xffc674, iron)),
  signalDoor: door(0xffaf00, 0x332b3c, [
    block(50, 75, 45, 128, iron),
    ...[0xff2634, 0xffd70b, 0x00e884].flatMap((c, i) => [
      block(50, 36 + i * 39, 30, 29, c, 2),
      block(44, 30 + i * 39, 9, 5, cream, 3),
    ]),
    ...[16, 39, 62, 85].map(x => bar(x - 9, 187, x + 9, 157, 9, iron, 1)),
  ], lever(cream, iron)),
  airlockDoor: door(0xd0eef5, 0x214464, [
    ...pane(50, 50, 79, 38, iron, 0x00cadd, 0xe4ffff),
    ...[16, 84].flatMap(x => [
      bar(x, 78, 50, 108, 9, 0x24699a, x === 16 ? 1 : 2),
      bar(x, 180, 50, 122, 9, 0x24699a, x === 16 ? 2 : 1),
    ]),
    diamond(50, 115, 34, iron, 3),
    diamond(50, 115, 20, 0xff690d, 4),
  ], pull(0xff6300, iron)),
  metroDoor: door(0xe5f3f4, 0x126084, [
    ...pane(50, 59, 76, 93, iron, 0x168fb4, 0xadffff),
    bar(24, 83, 64, 43, 10, 0x44cce1, 3),
    block(50, 142, 96, 50, 0x008d9d),
    block(50, 173, 96, 7, 0xffb009),
    block(50, 190, 96, 12, steel),
  ], pull(steel, iron)),
  studioDoor: door(0x40214b, 0x1f162b, [
    ...pane(50, 37, 60, 41, iron, 0xa959cf, 0xf4ddff),
    ...[25, 47, 72, 35, 54, 81, 41, 22].map((h, i) =>
      block(15 + i * 10, 111, 7, h, i % 2 ? 0xff3381 : 0xff913e)),
    ...[166, 177, 188].map(y => block(50, y, 75, 7, 0x764689)),
  ], lever(steel, iron)),
  circuitDoor: door(0x006151, 0x092e33, [
    block(49, 85, 41, 41, iron),
    block(49, 85, 29, 29, 0x079885, 2),
    ...[19, 40, 61, 82].flatMap((x, i) => {
      const y = i % 2 ? 29 : 16
      return [
        bar(x, y, 31 + i * 12, 65, 4, brass, 2), diamond(x, y, 12, cream, 3),
        bar(31 + i * 12, 105, x, y + 148, 4, 0x27eeac, 2), diamond(x, y + 148, 12, cream, 3),
      ]
    }),
    block(49, 85, 15, 15, 0x4effc8, 3),
  ], lever(brass, iron)),
  cargoDoor: door(0xb4380a, 0x542021, [
    ...[14, 32, 50, 68, 86].map(x => block(x, 100, 12, 186, 0xff6c0b)),
    ...[20, 80].map(x => block(x, 100, 6, 192, steel, 2)),
    ...[24, 98, 177].flatMap(y => [20, 80].map(x => block(x, y, 14, 8, iron, 3))),
    block(50, 52, 33, 25, cream, 2),
    ...[46, 56].map(y => block(50, y, 21, 4, iron, 3)),
  ], pull(steel, iron)),

  // Toy reliefs
  forestDoor: door(0x71dfd0, 0x086643, [
    block(50, 159, 96, 78, 0x459634),
    ...[22, 77].flatMap(x => [
      block(x, 111, 9, 37, bronze, 2),
      ...[16, 27, 38].map((w, i) => block(x, 62 + i * 19, w, 18, 0x0f8765, 3)),
    ]),
    block(50, 123, 11, 52, 0x864022, 2),
    ...[14, 28, 42, 56].map((w, i) => block(50, 35 + i * 24, w, 23, 0x0b6039, 4)),
    block(50, 178, 80, 10, 0x8dd539, 2),
  ]),
  tulipDoor: door(0xffefa7, 0xea496b, [
    block(50, 125, 7, 115, 0x2a9043),
    bar(16, 105, 42, 144, 16, 0x6ebe2d, 2),
    bar(58, 138, 83, 88, 16, 0x15aa5b, 2),
    block(50, 67, 54, 31, 0xff1756, 2),
    ...[26, 50, 74].map(x => diamond(x, x === 50 ? 33 : 44, 23, 0xff4973, 3)),
    block(50, 55, 20, 35, 0xe80848, 4),
    block(50, 187, 86, 8, 0x9ecf38),
  ], lever(cream, 0xdf184b)),
  sunsetDoor: door(0xff7043, 0x922459, [
    block(50, 29, 96, 53, 0xff405f),
    block(50, 151, 96, 94, 0x873478),
    block(50, 81, 47, 57, 0xffe630, 2),
    block(50, 87, 62, 36, 0xffe630, 3),
    ...[94, 104, 114].map((y, i) => block(50, y, 94, 5, i ? 0xbd235d : 0xff8a22, 4)),
    ...[45, 33, 18].map((w, i) => block(50, 128 + i * 13, w, 6, 0xffb33e, 3)),
  ], lever(brass, 0x581d57)),
  oceanDoor: door(0x137ce5, 0x09348d, [
    block(50, 49, 94, 91, 0x35d4f5),
    ...[100, 132, 164].flatMap((y, row) =>
      [14, 32, 50, 68, 86].map((x, i) =>
        block(x, y - [0, 12, 20, 6, 0][i], 17, 31, [0x0097ad, 0x005bcd, 0x012f89][row], 2))),
    ...[11, 29, 47, 65, 83].map((x, i) => block(x, [85, 73, 65, 79, 85][i], 16, 9, 0xffffff, 3)),
    ...[20, 47, 72].map((x, i) => diamond(x, [54, 27, 43][i], 11, 0xe7ffff, 3)),
  ], pull(cream, iron)),
  snowDoor: door(0x276cef, 0x152c98, [
    ...rays(50, 82, 6, 6, 43, 6, 0xffffff, 1),
    ...rays(50, 82, 6, 25, 32, 20, 0x9ef8ff, 2),
    diamond(50, 82, 25, cream, 3),
    ...[24, 76].flatMap(x => [26, 160].map(y => diamond(x, y, 15, 0xcdfaff, 2))),
    block(50, 186, 94, 16, 0x9eeeff),
  ], lever(0xffffff, 0x183769)),
  heartDoor: door(0xffa6cf, 0xe61661, [
    diamond(50, 83, 78, 0xf21b4f, 1),
    ...[32, 68].map(x => block(x, 61, 32, 32, 0xf21b4f, 2)),
    block(26, 56, 11, 6, cream, 3),
    ...[20, 50, 80].flatMap(x => [22, 175].map(y => diamond(x, y, 17, cream, 2))),
  ], lever(cream, 0xdb145c)),
  pawDoor: door(0xffb732, 0xb74719, [
    block(50, 97, 51, 28, 0x552339),
    block(50, 80, 30, 19, 0x552339, 2),
    ...[16, 38, 62, 84].map((x, i) => block(x, i === 0 || i === 3 ? 63 : 44, 15, 21, 0x552339)),
    ...[23, 50, 77].map(x => block(x, 161, 18, 26, 0xffdf73)),
    block(50, 186, 93, 8, bronze),
  ], pull(cream, 0x552339)),
  pianoDoor: door(0x17152b, 0x531933, [
    ...Array.from({ length: 7 }, (_, i) => block(50, 27 + i * 24, 90, 22, 0xfff8db)),
    ...[39, 63, 111, 135, 159].map(y => block(34, y, 60, 13, 0x17152b, 2)),
    block(7, 99, 6, 176, 0xbe092d, 3),
  ], pull(brass, iron)),
  rocketDoor: door(0x28237f, 0x19173e, [
    ...[28, 72].map(x => block(x, 118, 18, 37, 0xfb3043)),
    block(50, 148, 18, 43, 0xff7207),
    diamond(50, 42, 43, 0xff3342, 1),
    block(50, 86, 34, 82, 0xfff2d1, 2),
    block(50, 69, 24, 24, iron, 3),
    block(50, 69, 15, 15, 0x22ddf2, 4),
    block(50, 146, 9, 27, 0xffdb17, 2),
    ...[15, 83, 20, 78].map((x, i) => diamond(x, [38, 72, 163, 181][i], 13, cream, 2)),
  ], lever(brass, 0x17143f)),
  castleDoor: door(0x5986f9, 0x422a9d, [
    block(50, 59, 10, 91, brass),
    block(67, 25, 30, 21, 0xfc184a, 2),
    block(50, 139, 87, 83, 0xffaa48, 2),
    ...[24, 76].flatMap(x => [
      block(x, 112, 16, 100, cream, 3),
      diamond(x, 62, 33, 0xee2046, 4),
      block(x, 100, 9, 23, 0x59367e, 4),
    ]),
    ...[39, 50, 61].map(x => block(x, 97, 9, 25, 0xffce65, 3)),
    block(50, 153, 24, 54, 0x673396, 3),
    block(50, 186, 92, 8, bronze),
  ]),

  // Jewel inlays and formal ornament
  jadeRingDoor: door(0x036951, 0x073933, [
    ...[10, 90].map(x => block(x, 100, 4, 181, brass)),
    ...[18, 180].map(y => block(50, y, 75, 5, brass)),
    ...rays(50, 86, 12, 23, 36, 12, 0x71ffb3, 2),
    diamond(50, 86, 29, brass, 3),
    diamond(50, 86, 17, 0x03d890, 4),
    block(50, 145, 8, 38, 0xf94032, 2),
  ], pull(brass, 0x063629)),
  rubyCrestDoor: door(0x950c2a, 0x4c1530, [
    block(50, 66, 67, 60, brass),
    diamond(50, 95, 68, brass, 2),
    diamond(50, 75, 57, 0xee0037, 3),
    diamond(43, 66, 18, 0xff99a8, 4),
    ...[21, 50, 79].map(x => diamond(x, 20, 15, cream, 2)),
    ...[31, 69].map(x => bar(x, 144, 50, 184, 6, brass, x === 31 ? 1 : 2)),
  ]),
  ebonyStepDoor: door(0x20132c, 0x54212b, [
    ...[15, 29, 43, 57, 71, 85].map((x, i) =>
      block(x, 100, 10, [174, 139, 103, 67, 103, 139][i], i % 2 ? 0xb67325 : brass)),
    diamond(50, 100, 55, 0x24162d, 2),
    diamond(50, 100, 30, cream, 3),
    diamond(50, 100, 18, 0x1c1018, 4),
  ], pull(brass, iron)),
  ivoryArchDoor: door(0xfff0ba, 0xb66b26, [
    ...[16, 84].map(x => block(x, 114, 11, 141, 0xe9a334)),
    ...[27, 73].map(x => block(x, 39, 18, 19, 0xe9a334, 2)),
    block(50, 24, 38, 15, 0xe9a334),
    diamond(50, 25, 18, 0xffffff, 3),
    ...[36, 64].flatMap(x => panel(x, 111, 22, 116, 0xd88c3f, 0xfffcde)),
    block(50, 186, 92, 10, 0xc67a2a, 2),
  ]),
  peacockDoor: door(0x033f66, 0x021f46, [
    ...[-2, -1, 0, 1, 2].flatMap(i => {
      const x = 50 + i * 19
      const y = 26 + i * i * 13
      return [
        bar(x, y, 50 + i * 7, 149, 6, 0x13d5a8, 1),
        diamond(x, y, 21, brass, 2),
        diamond(x, y, 13, 0x3020bb, 3),
      ]
    }),
    diamond(50, 148, 43, 0x00b790, 2),
    diamond(50, 148, 24, 0x9bffc8, 3),
    block(50, 179, 8, 21, brass),
  ], pull(brass, iron)),
  lotusDoor: door(0x008484, 0x064048, [
    diamond(50, 81, 45, 0xff9ebc, 1),
    ...[25, 75].map(x => diamond(x, 98, 42, 0xff4783, 2)),
    diamond(50, 107, 39, 0xffeff2, 3),
    diamond(50, 112, 18, brass, 4),
    ...[30, 70].map(x => block(x, 131, 36, 9, 0x65dc60)),
    ...[32, 167, 180].map((y, i) => block(50, y, [30, 82, 49][i], 5, 0x8affda)),
  ], lever(cream, 0x11384b)),
  royalCrownDoor: door(0x5821a9, 0x30145e, [
    ...[20, 50, 80].map((x, i) => bar(x, i === 1 ? 33 : 54, 30 + i * 20, 101, 14, brass, 1)),
    ...[20, 50, 80].map((x, i) => diamond(x, i === 1 ? 33 : 54, 18, cream, 2)),
    block(50, 106, 64, 19, brass, 2),
    ...[29, 50, 71].map(x => diamond(x, 106, 14, x === 50 ? 0xf31548 : 0x00abac, 3)),
    ...[38, 62].map(x => block(x, 156, 8, 55, 0x964ffc)),
    block(50, 185, 86, 7, brass, 2),
  ], pull(brass, 0x340c5b)),
  mosaicDoor: door(0x342062, 0x181038, [
    ...[0xff3460, 0x16e3cd, 0xffce26, 0x288aff, 0xef67fc].flatMap((c, row) => [
      diamond(50, 26 + row * 37, 35, c, 1),
      diamond(50, 26 + row * 37, 16, cream, 2),
      ...[19, 81].map(x => diamond(x, 26 + row * 37, 24, row % 2 ? 0xff8126 : 0x05cbcb, 1)),
    ]),
    ...[44, 81, 118, 155].flatMap(y => [34, 66].map(x => diamond(x, y, 13, brass, 1))),
  ]),
  starGateDoor: door(0x17184e, 0x291058, [
    ...[12, 88].map(x => block(x, 100, 5, 184, 0x7853ef)),
    ...[22, 178].map(y => block(50, y, 70, 5, 0xc390fe)),
    diamond(50, 89, 63, 0x9358ff, 1),
    block(50, 89, 46, 45, 0xffdc72, 2),
    diamond(50, 89, 59, cream, 3),
    diamond(50, 89, 23, 0x5335e6, 4),
    ...[25, 75].flatMap(x => [44, 153].map(y => diamond(x, y, 13, 0xb6fcff, 2))),
  ], pull(cream, 0x5120ba)),
  sunRayDoor: door(0xb92a0c, 0x7d1916, [
    ...rays(50, 83, 16, 22, 47, 7, brass, 1),
    ...rays(50, 83, 8, 15, 31, 7, 0xffef84, 2),
    diamond(50, 83, 43, 0xffec4d, 3),
    diamond(50, 83, 23, cream, 4),
    ...[18, 148, 163, 178].map((y, i) => block(50, y, [64, 76, 54, 32][i], 7, 0xff9811)),
  ]),

  // Animals standing in the doorway, head to paws
  catDoor: door(COATS.cat.accent, 0x2872a8, [
    ...[28, 72].flatMap(x => [diamond(x, 40, 34, COATS.cat.coat, 1), diamond(x, 38, 16, PINK, 2)]),
    block(50, 74, 72, 58, COATS.cat.coat),
    ...[41, 50, 59].map(x => block(x, x === 50 ? 53 : 51, 4.5, x === 50 ? 15 : 11, COATS.cat.dark, 2)),
    ...eyes(17, 71, 10, 12, 2),
    block(50, 87, 30, 18, COATS.cat.pale, 2), block(50, 82, 9, 6, PINK, 3), block(50, 89.5, 2.5, 7, INK, 3),
    ...[-1, 1].flatMap(s => [
      bar(50 + s * 33, 83, 50 + s * 19, 86, 2.5, COATS.cat.dark, 2),
      bar(50 + s * 33, 94, 50 + s * 19, 91, 2.5, COATS.cat.dark, 2),
    ]),
    block(50, 147, 54, 90, COATS.cat.coat), block(50, 148, 32, 58, COATS.cat.pale, 2),
    block(48, 148, 17, 10, 0x2f8fd0, 3), diamond(59, 148, 11, 0x2f8fd0, 3), block(43.5, 146.5, 2.6, 2.6, INK, 4),
    block(50, 107, 50, 7, 0xef5943, 2), diamond(50, 113, 11, brass, 3),
    ...[37, 63].map(x => block(x, 185.5, 18, 11, COATS.cat.pale, 2)),
    block(80, 181, 8, 8, COATS.cat.coat), block(84, 168, 8, 34, COATS.cat.coat), block(84, 156, 8, 7, COATS.cat.dark, 2),
  ]),
  dogDoor: door(COATS.dog.accent, 0x8a2f22, [
    block(50, 66, 60, 62, COATS.dog.coat), ...[11, 89].map(x => block(x, 70, 15, 52, COATS.dog.dark)),
    block(66, 58, 23, 26, COATS.dog.dark, 2), ...eyes(16, 59, 10, 12, 3),
    block(50, 83, 38, 22, COATS.dog.pale, 2), block(50, 77, 15, 9, INK, 3), block(50, 88.5, 11, 10, TONGUE, 3),
    block(50, 147, 54, 96, COATS.dog.coat), block(50, 105, 50, 8, 0x2c7bd0, 2), diamond(50, 112, 12, brass, 3),
    block(50, 152, 32, 52, COATS.dog.pale, 2), block(50, 158, 12, 9, COATS.dog.dark, 3),
    ...[41.8, 47.2, 52.8, 58.2].map((x, i) => block(x, i % 3 ? 147.5 : 151, 4.2, 4.6, COATS.dog.dark, 3)),
    ...[37, 63].map(x => block(x, 186.5, 18, 11, COATS.dog.pale, 2)),
    bar(75, 183, 89, 160, 8, COATS.dog.coat, 1),
  ], lever(brass, iron)),
  hamsterDoor: door(COATS.hamster.dark, 0x8a4a1c, [
    ...[26, 74].flatMap(x => [block(x, 36, 20, 20, COATS.hamster.coat), block(x, 35.5, 11, 11, PINK, 2)]),
    block(50, 76, 74, 64, COATS.hamster.coat), ...eyes(16, 68, 10, 12, 2),
    block(50, 93, 46, 24, COATS.hamster.pale, 2), ...[20, 80].map(x => block(x, 89, 10, 10, PINK, 2)),
    block(50, 85, 9, 6, PINK, 3), block(50, 95.5, 11, 9, COATS.hamster.dark, 3), block(50, 94.5, 7, 6, 0xffffff, 4),
    block(50, 151, 66, 82, COATS.hamster.coat), block(50, 150, 44, 62, COATS.hamster.pale, 2),
    block(50, 148, 20, 30, INK, 3), diamond(50, 133, 20, INK, 3),
    ...[45.5, 54.5].map(x => block(x, 149, 3, 20, BONE, 4)),
    ...[33, 67].map(x => block(x, 150, 11, 9, COATS.hamster.coat, 3)),
    ...[33, 67].map(x => block(x, 187, 18, 8, PINK, 2)),
  ]),
  sheepDoor: door(COATS.sheep.accent, 0x2f7d5f, [
    block(50, 64, 64, 50, COATS.sheep.coat), block(50, 64, 48, 64, COATS.sheep.coat),
    block(50, 72, 36, 42, COATS.sheep.pale, 2), ...[23, 77].map(x => block(x, 66, 14, 9, COATS.sheep.pale, 2)),
    block(50, 52, 20, 11, COATS.sheep.coat, 3), ...eyes(8.5, 70, 6.5, 8.5, 3),
    ...[37.5, 62.5].map(x => block(x, 81, 6, 5, PINK, 3)),
    block(50, 81, 10, 5, COATS.hamster.dark, 3), block(50, 87, 2.5, 5, INK, 3),
    block(50, 138, 72, 60, COATS.sheep.coat), block(50, 138, 56, 78, COATS.sheep.coat),
    ...[[30, 121], [52, 112], [67, 125], [38, 139], [59, 149], [28, 158]]
      .map(([x, y]) => block(x, y, 10, 4, COATS.sheep.dark, 2)),
    ...[36, 64].flatMap(x => [
      block(x, 184.2, 10, 13, COATS.sheep.pale), block(x, 187, 11, 6, COATS.dog.dark, 2),
    ]),
    block(50, 195.5, 94, 7, LEAF),
  ], lever(cream, 0x2f7d5f)),
  rabbitDoor: door(COATS.rabbit.accent, 0xd9587f, [
    ...[34, 66].flatMap(x => [block(x, 32, 15, 54, COATS.rabbit.coat), block(x, 32, 7, 38, PINK, 2)]),
    block(50, 76, 66, 52, COATS.rabbit.coat), ...eyes(15, 72, 10, 12, 2),
    block(50, 82, 9, 6, PINK, 2), block(50, 89, 2.5, 6, INK, 2), ...[25, 75].map(x => block(x, 86, 10, 7, PINK, 2)),
    block(50, 148, 54, 88, COATS.rabbit.coat),
    ...[41, 59].map(x => block(x, 107, 14, 12, 0xef4f7d, 3)), block(50, 107, 8, 8, 0xc8305f, 4),
    block(50, 146, 18, 18, CARROT, 3), block(50, 160, 12, 12, CARROT, 3), block(50, 169, 6, 8, CARROT, 3),
    block(50, 130, 5, 12, LEAF, 3), bar(42, 124.5, 46, 133, 4, LEAF, 3), bar(58, 124.5, 54, 133, 4, LEAF, 3),
    block(45.5, 143, 7, 2.5, 0xffb066, 4), block(54.5, 150, 7, 2.5, 0xffb066, 4),
    ...[35, 65].map(x => block(x, 148, 9, 8, COATS.rabbit.dark, 2)),
    ...[36, 64].map(x => block(x, 186, 15, 8, PINK, 2)),
  ], lever(brass, 0xc8305f)),

  // One big fruit per door
  peachDoor: door(FRUITS.peach.dark, 0xc94f55, [
    block(50, 86, 76, 52, FRUITS.peach.skin), block(50, 86, 58, 70, FRUITS.peach.skin), diamond(50, 114, 50, FRUITS.peach.skin, 1),
    bar(50, 54, 56, 74, 4, FRUITS.peach.dark, 2), bar(56, 72, 56, 98, 4, FRUITS.peach.dark, 2), bar(56, 96, 50, 120, 4, FRUITS.peach.dark, 2),
    block(27, 100, 15, 12, FRUITS.peach.dark, 2), block(29, 68, 16, 7, FRUITS.peach.pale, 2, -0.4),
    block(50, 40, 6, 26, STEM, 2), block(71, 35, 34, 15, LEAF, 3, -0.4), block(30, 36, 28, 13, LEAF_DARK, 3, 0.4),
    ...rays(28, 165, 5, 3, 17, 12, BLOSSOM, 1), block(28, 165, 9, 9, BLOSSOM_HEART, 2),
    ...rays(68, 175, 5, 2, 13, 9, 0xfff3df, 1), block(68, 175, 7, 7, BLOSSOM_HEART, 2),
  ]),
  lemonDoor: door(FRUITS.lemon.accent, 0x5f8f24, [
    block(50, 62, 64, 63, FRUITS.lemon.skin), diamond(50, 62, 90, FRUITS.lemon.skin, 1),
    block(50, 62, 55, 54, FRUITS.lemon.pale, 2), diamond(50, 62, 78, FRUITS.lemon.pale, 2),
    ...rays(50, 62, 8, 11.5, 26, 8.5, FRUITS.lemon.skin, 3),
    block(43, 160, 52, 30, FRUITS.lemon.skin), block(43, 160, 38, 40, FRUITS.lemon.skin),
    ...[14.4, 71.6].map(x => block(x, 160, 5, 12, FRUITS.lemon.dark)),
    block(31, 149, 14, 5, FRUITS.lemon.pale, 2, -0.3),
    ...[[50, 166], [58, 157], [42, 172]].map(([x, y]) => block(x, y, 4, 4, FRUITS.lemon.dark, 2)),
    block(60, 133, 28, 12, LEAF, 2, -0.5), block(35, 134, 20, 10, LEAF_DARK, 3, 0.5),
  ], lever(cream, 0x5f8f24)),
  // An ice lolly
  melonDoor: door(FRUITS.melon.dark, 0x0f4a2a, [
    block(48, 72, 66, 100, FRUITS.melon.flesh), block(48, 17, 52, 10, FRUITS.melon.flesh),
    block(48, 127, 66, 10, FRUITS.melon.pale), block(48, 142, 66, 20, FRUITS.melon.skin),
    ...[24, 40, 56, 72].map((x, i) => block(x, 142, 6, i % 2 ? 14 : 18, FRUITS.melon.dark, 2)),
    block(48, 171, 17, 38, 0xf2c27a), block(48, 157, 17, 6, 0xc9893f, 2),
    block(23, 60, 5, 54, 0xff9aa0, 2), block(23, 95, 5, 8, 0xff9aa0, 2),
    ...[[40, 36], [62, 48], [44, 66], [66, 78], [40, 96], [60, 108]].map(([x, y], i) => block(x, y, 6, 11, SEED, 2, i % 2 ? 0.25 : -0.25)),
  ], lever(cream, FRUITS.melon.flesh)),
} as const)
