// Draw on a 20 × 44 grid (one square = 0.1 world units). A half wall keeps rows 28–43.
type Level = 1 | 2 | 3
type Part = readonly [x: number, y: number, w: number, h: number, color: number, level: Level]

function rect(left: number, top: number, width: number, height: number, color: number, level: Level = 1): Part {
  return [(left + width / 2) / 20, (top + height / 2) / 44, width / 20, height / 44, color, level]
}

function band(y: number, h: number, color: number, level: Level = 1) {
  return rect(0, y, 20, h, color, level)
}

function pair(x: number, y: number, w: number, h: number, color: number, level: Level = 1) {
  return [rect(x, y, w, h, color, level), rect(20 - x - w, y, w, h, color, level)]
}

function wall(base: number, trim: number, ...parts: Part[]) {
  parts.push(band(42, 2, trim))
  parts.sort((a, b) => a[5] - b[5])
  return { base, trim, parts: parts as readonly Part[] } as const
}

const cream = 0xfff4d6
const white = 0xfffefa
const gold = 0xffba31
const navy = 0x173566
const leaf = 0x298644

function sparkle(x: number, y: number, color: number) {
  return [rect(x - 1, y - 3, 2, 6, color, 2), rect(x - 3, y - 1, 6, 2, color, 3)]
}

function heart(y: number, color: number) {
  return [
    ...pair(4, y, 5, 2, color), rect(2, y + 2, 16, 5, color),
    rect(4, y + 7, 12, 2, color), rect(6, y + 9, 8, 2, color),
    rect(8, y + 11, 4, 2, color), rect(5, y + 2, 3, 3, white, 2),
  ]
}

export const wallPatterns = {
  linenBand: wall(0xffedca, 0xa96535,
    ...[4, 16, 28].flatMap(y => [
      band(y, 7, 0xedb36d), band(y + 1, 1, cream, 2), band(y + 5, 1, cream, 2),
    ]),
    band(40, 2, 0xd68c46),
  ),
  oatBattens: wall(0xe5ae62, 0xaf662d,
    ...[1, 6, 11, 16].flatMap(x => [
      rect(x, 0, 3, 42, 0xffdf94), rect(x, 0, 1, 42, 0xffefb6, 2),
    ]),
    band(1, 3, 0xc38340, 3), band(32, 3, 0xc38340, 3),
  ),
  blushDado: wall(0xffe6db, 0xbb4d57,
    band(0, 3, 0xff9c89), band(20, 22, 0xe86a6f), band(19, 3, cream, 2),
    ...pair(1, 24, 8, 16, 0xa94458, 2), ...pair(2, 25, 6, 14, 0xffa59c, 3),
    band(41, 1, cream, 2),
  ),
  pineLodge: wall(0x8f4320, 0x71351e,
    ...[0xffba53, 0xe98b35, 0xffa638, 0xef9530, 0xffc05a, 0xd87523, 0xfca23f].flatMap((color, i) => [
      band(i * 6, 5.5, color), band(i * 6, 1, 0xffda85, 2),
      rect(i % 2 ? 3 : 13, i * 6 + 2.5, 4, 1.5, 0xb95721, 2),
    ]),
  ),
  bambooScreen: wall(0x287441, 0x185031,
    ...[1, 6, 11, 16].flatMap((x, i) => [
      rect(x, 0, 4, 42, i % 2 ? 0x8dcc37 : 0x61b54b),
      rect(x, 0, 1, 42, 0xbbeb62, 2),
      ...[3, 15, 27].map(y => rect(x - 1, y + (i % 2) * 6, 5, 2, 0xe3ed66, 3)),
    ]),
  ),
  terracottaBond: wall(0xffcf8d, 0x823322,
    ...[0, 14, 28].flatMap(y => [
      rect(0.5, y, 12, 6.5, 0xd74b24), rect(13, y, 7, 6.5, 0xef7134),
      rect(0.5, y + 7, 5, 6.5, 0xb03b21), rect(6, y + 7, 14, 6.5, 0xea5627),
    ]),
  ),
  seaShiplap: wall(0x126295, navy,
    ...[0, 8, 16, 24, 32].flatMap(y => [
      band(y, 7, y % 16 ? 0x2896c3 : 0x30b8ce), band(y + 5, 2, 0x95edee, 2),
      ...pair(2, y + 2, 1.5, 1.5, 0x196692, 2),
    ]),
    band(40, 2, white),
  ),
  cloudBlock: wall(0x93b4cb, 0x5682a4,
    ...[0, 21].flatMap(y => [
      rect(0.5, y, 7, 13, white), rect(8, y, 11.5, 6.5, 0xe7f4ff),
      rect(8, y + 7, 11.5, 6, 0xd4ebfe), rect(0.5, y + 13.5, 19, 7, 0xf6fbff),
      rect(1.5, y + 1, 1, 10, 0xc0e2f4, 2), rect(2, y + 18.5, 16, 1, 0xd9eefa, 2),
    ]),
  ),
  wickerReed: wall(0x9e521a, 0x773615,
    ...[1, 6, 11, 16].map(x => rect(x, 0, 3, 42, 0xd88526)),
    ...[1, 8, 15, 22, 29, 36].flatMap((y, i) => [
      band(y, 5, 0xffc465, 2),
      ...[1, 11].map(x => rect(x + i % 2 * 5, y, 3, 5, 0xf09b31, 3)),
    ]),
  ),
  cedarSlats: wall(0x68301d, 0x512429,
    ...Array.from({ length: 8 }, (_, i) => [
      rect(i * 2.5, 0, 2, 42, i % 2 ? 0xb64a24 : 0xcc632f),
      rect(i * 2.5, 0, 0.5, 42, 0xffaa56, 2),
    ]).flat(),
    band(0, 2, 0x85371c, 3), band(40, 2, 0x85371c, 3),
  ),

  mintMetro: wall(white, 0x107769,
    ...[0, 10, 20, 30].flatMap(y => [
      rect(0.5, y, 19.5, 4.5, 0x61dbb3),
      ...pair(0.25, y + 5, 9.5, 4.5, 0x37bfa3),
      rect(2, y + 0.5, 11, 1, 0xb4ffe1, 2),
    ]),
    band(40, 2, 0x1d9f89),
  ),
  indigoCheck: wall(0xe6eeff, 0x192856,
    ...Array.from({ length: 8 }, (_, i) => [
      rect(i % 2 * 5, i * 5, 5, 5, 0x3446a2),
      rect(10 + i % 2 * 5, i * 5, 5, 5, 0x23317a),
    ]).flat(),
    band(40, 2, 0x7387ed),
  ),
  butterScallop: wall(0xffc638, 0xc77b1a,
    ...[0, 14, 28].flatMap(y => [
      band(y, 5, cream),
      ...pair(1, y + 5, 8, 3, cream), ...pair(3, y + 8, 4, 2, cream),
      ...pair(3, y + 2, 4, 4, 0xffde73, 2),
    ]),
  ),
  melonStripe: wall(0xe4fba7, 0x2a813f,
    ...pair(1, 0, 4, 42, 0x6ecd50), ...pair(6, 0, 1, 42, 0x36a563),
    rect(8, 0, 4, 42, 0xff8563),
    ...[4, 13, 22, 31].map(y => rect(9, y, 2, 3, 0x943f36, 2)),
    band(38, 2, white, 2), band(40, 2, 0x54ae30, 2),
  ),
  lilacLattice: wall(0xe6ccff, 0x6830ad,
    ...pair(4, 0, 2, 42, 0xb278de),
    ...[4, 14, 24, 34].flatMap(y => [
      band(y, 2, 0x9c5dcc, 2), ...pair(3, y - 1, 4, 4, white, 3),
    ]),
  ),
  oceanTide: wall(0x96f0fc, 0x103c79,
    band(0, 2, white), band(24, 18, 0x0972b4),
    ...[0, 10].flatMap(x => [
      rect(x, 20, 7, 7, 0x0cbecf, 2), rect(x + 2, 17, 7, 3, 0x0cbecf, 2),
      rect(x + 5, 16, 4, 2, white, 3), rect(x + 7, 18, 3, 3, white, 3),
      rect(x + 3, 27, 7, 3, 0x0099ce, 2), rect(x, 34, 6, 2, 0x61daed, 2),
    ]),
    band(39, 3, 0x07518a, 2),
  ),
  caramelPlaid: wall(0xffdf9e, 0x793119,
    rect(3, 0, 6, 42, 0xdb7828), rect(14, 0, 2, 42, 0xb24c1c),
    ...[2, 16, 30].flatMap(y => [
      band(y, 6, 0xf19941, 2), band(y + 9, 1, 0xb64c22, 2),
      rect(3, y, 6, 6, 0x994518, 3), rect(14, y, 2, 6, 0x7d3518, 3),
    ]),
  ),
  oliveMosaic: wall(0xfff6d1, 0x3a5821,
    ...[0, 14, 28].flatMap(y => [
      rect(0.5, y, 8, 8, 0x64811a), rect(9, y, 4, 8, 0xd0df49),
      rect(13.5, y, 6, 4, 0x3c802c), rect(13.5, y + 4.5, 6, 9, 0xa0be32),
      rect(0.5, y + 8.5, 4, 5, gold), rect(5, y + 8.5, 8, 5, 0x76ac32),
    ]),
  ),
  coralBraid: wall(0xffd1bd, 0xbc3a41,
    ...[6, 28].flatMap(y => [
      band(y - 2, 1, 0xe34e53), band(y + 11, 1, 0xe34e53),
      ...[0, 1, 2, 3].flatMap(i => [
        rect(i * 5, y + i * 2, 5, 4, 0xf66257, i < 2 ? 1 : 2),
        rect(i * 5, y + 6 - i * 2, 5, 4, white, i < 2 ? 2 : 1),
      ]),
    ]),
  ),
  pearlBeads: wall(0x177a92, 0x144665,
    ...[6, 19, 32].flatMap(y => [
      band(y, 1, gold),
      ...pair(0, y - 1, 3, 3, cream, 2), ...pair(4, y, 3, 3, cream, 2),
      rect(7, y + 2, 6, 5, 0xb4e8eb, 2), rect(8, y + 2, 3, 3, white, 3),
    ]),
  ),

  daisyField: wall(0x6bcf45, 0x246b39,
    ...[0, 1, 2].flatMap(i => {
      const x = i % 2 ? 9 : 1
      const y = i * 13 + 1
      return [
        rect(x + 4, y + 7, 2, 6, leaf), rect(x + 6, y + 10, 4, 2, leaf),
        rect(x + 3, y, 4, 10, white, 2),
        rect(x, y + 3, 3, 4, white, 2), rect(x + 7, y + 3, 3, 4, white, 2),
        rect(x + 3, y + 3, 4, 4, gold, 3),
      ]
    }),
  ),
  tulipGarden: wall(0xa0efff, 0x267745,
    band(35, 7, 0x8bd743),
    ...[1, 11].flatMap((x, i) => {
      const y = i ? 14 : 6
      const petal = i ? 0xff9920 : 0xf22d62
      return [
        rect(x + 3, y + 10, 2, 38 - y - 10, leaf, 2),
        rect(x, y + 3, 8, 5, petal), rect(x, y, 2, 3, petal), rect(x + 6, y, 2, 3, petal),
        rect(x + 3, y + 1, 2, 2, petal), rect(x + 1, y + 8, 6, 2, petal),
        rect(x, 27 + i * 3, 3, 6, 0x47b843, 2), rect(x + 5, 32, 3, 5, 0x288c31, 2),
      ]
    }),
  ),
  fernFrond: wall(0xd6fa9b, 0x145f45,
    rect(9, 4, 2, 38, 0x1b733d), rect(8, 1, 4, 6, leaf, 2),
    ...[8, 15, 22, 29].flatMap((y, i) => [
      ...pair(5, y, 4, 4, leaf), ...pair(4 - i, y - 3, 3 + i, 4, 0x48ac39, 2),
    ]),
    ...pair(3, 36, 6, 3, 0x73c833),
  ),
  cactusPot: wall(0xffdd8d, 0x963621,
    rect(7, 7, 6, 23, 0x22a772), rect(8, 6, 4, 1, 0x22a772),
    rect(1, 13, 4, 9, 0x208654), rect(5, 18, 2, 4, 0x208654),
    rect(15, 17, 4, 9, 0x208654), rect(13, 22, 2, 4, 0x208654),
    rect(8, 9, 1, 19, 0x76df89, 2), rect(2, 14, 1, 5, 0x76df89, 2),
    rect(8, 2, 4, 6, 0xe52d65, 2), rect(6, 4, 8, 3, 0xff4572, 3),
    rect(3, 30, 14, 4, 0xff722b), rect(5, 34, 10, 7, 0xcc4520),
    rect(5, 36, 10, 2, cream, 2), ...pair(7, 36, 2, 2, 0x05a196, 3),
  ),
  cherryPair: wall(0xffebd7, 0xa02138,
    ...[2, 22].flatMap(y => [
      rect(8, y + 2, 4, 4, 0x623f1f),
      ...pair(5, y + 5, 3, 6, 0x704324),
      rect(11, y, 6, 4, leaf, 2), rect(15, y + 2, 4, 3, 0x68b82e, 3),
      ...pair(1, y + 10, 8, 6, 0xe3263e, 2), ...pair(2, y + 16, 6, 2, 0xad1235, 2),
      ...pair(3, y + 11, 2, 2, white, 3),
    ]),
  ),
  lemonTree: wall(0x83ecf2, 0x295d32,
    band(38, 4, 0x7abf31), rect(8, 21, 4, 17, 0x9a541d),
    rect(5, 4, 10, 24, leaf, 2), ...pair(1, 9, 4, 15, 0x269549, 2),
    rect(7, 2, 6, 2, 0x47b72c, 2),
    rect(4, 10, 4, 5, 0xffe224, 3), rect(12, 15, 4, 5, 0xffd721, 3),
    rect(6, 20, 4, 5, 0xffeb28, 3), rect(10, 6, 4, 5, 0xffe22d, 3),
    rect(2, 35, 4, 4, 0xffce17, 2), rect(14, 35, 5, 3, 0x28a244, 2),
  ),
  sproutRow: wall(0xf1ffbb, 0x8e491e,
    ...[6, 28].flatMap(y => [
      band(y + 10, 3, 0xcf7536), band(y + 9, 1, 0x80c239),
      ...[0, 10].flatMap(x => [
        rect(x + 4, y + 3, 2, 6, leaf), rect(x, y + 2, 4, 3, 0x44ad44),
        rect(x + 6, y, 4, 4, 0x78c722), rect(x + 4, y + 11, 2, 1, 0x984725, 2),
      ]),
    ]),
  ),
  snowPines: wall(0x528fcb, 0x78bcdd,
    band(36, 6, white), rect(9, 27, 2, 9, 0x693423),
    ...[0, 1, 2].flatMap(i => [
      rect(6 - i * 2, 8 + i * 7, 8 + i * 4, 6, 0x106558, 2),
      rect(5 - i * 2, 13 + i * 7, 10 + i * 4, 2, 0x114f53, 3),
      rect(6 - i * 2, 8 + i * 7, 8 + i * 4, 2, white, 3),
    ]),
    rect(8, 4, 4, 4, white), ...pair(2, 3, 2, 2, white), ...pair(2, 31, 3, 2, white),
    rect(1, 39, 9, 1, 0xbceaff, 2),
  ),
  lotusPond: wall(0x98f3eb, 0x146282,
    band(28, 14, 0x16a4c0), band(34, 2, 0x38d4db, 2),
    rect(9, 8, 2, 17, 0xeb357c), rect(7, 11, 6, 15, 0xff5690, 2),
    ...pair(3, 15, 4, 9, 0xff94ad), ...pair(1, 20, 2, 5, 0xff609a),
    rect(3, 24, 14, 3, 0xda3168, 3), rect(8, 20, 4, 4, gold, 3),
    rect(0, 27, 9, 4, 0x278b50, 2), rect(11, 27, 9, 4, 0x40af4d, 2),
    ...pair(2, 38, 6, 1, white, 2),
  ),
  autumnMaple: wall(0xffcf6c, 0x913923,
    rect(9, 5, 2, 34, 0x963518),
    rect(7, 9, 6, 18, 0xdb2e16, 2), ...pair(3, 13, 4, 12, 0xff4e1e, 2),
    ...pair(0, 19, 3, 4, 0xec3e16, 2), ...pair(4, 25, 3, 3, 0xda3113, 2),
    rect(9, 14, 2, 13, 0xff8a14, 3), ...pair(5, 20, 4, 2, 0xff8a14, 3),
    ...pair(2, 33, 4, 3, 0xfc631c), band(39, 3, 0xd84518),
  ),

  skyKites: wall(0x4abaff, 0x247ac4,
    rect(0, 5, 5, 3, white), rect(2, 3, 4, 2, white), rect(15, 22, 5, 3, white),
    ...[4, 8, 12, 16, 12, 8, 4].map((w, i) =>
      rect(10 - w / 2, 8 + i * 2, w, 2, i < 3 ? gold : 0xf5354c)),
    rect(9, 8, 2, 14, cream, 2), rect(2, 14, 16, 2, cream, 3),
    rect(9, 22, 2, 6, white), rect(6, 28, 5, 2, white), rect(6, 30, 2, 6, white),
    rect(6, 36, 6, 2, white), rect(10, 38, 2, 4, white),
    ...pair(6, 25, 3, 3, 0xef3550, 2), rect(3, 32, 8, 2, gold, 2),
    rect(9, 38, 6, 2, 0xfc3d54, 2),
  ),
  duskSkyline: wall(0xa263d6, 0x1c2857,
    band(10, 10, 0xf87982), band(20, 22, 0xffac49),
    rect(2, 7, 8, 8, 0xffe461, 2), rect(0, 25, 6, 17, navy, 2),
    rect(6, 18, 8, 24, 0x413882, 2), rect(10, 14, 1, 4, navy, 2),
    rect(14, 29, 6, 13, 0x242559, 2),
    ...[21, 26, 31, 36].flatMap(y => pair(7, y, 2, 3, 0xffda68, 3)),
    rect(1, 28, 3, 2, 0xffbd59, 3), rect(2, 34, 3, 2, gold, 3),
    rect(16, 31, 2, 5, 0xffd257, 3),
  ),
  alpinePeaks: wall(0x62d4ff, 0x194d6e,
    rect(2, 4, 5, 5, 0xffcc3e), rect(9, 8, 3, 4, white), rect(7, 12, 7, 4, white),
    rect(5, 16, 11, 4, white), rect(3, 20, 15, 4, 0x579add),
    band(24, 18, 0x397fc5), rect(7, 20, 3, 3, white, 2), rect(12, 20, 2, 5, white, 2),
    rect(0, 29, 6, 7, 0x12699c, 2), rect(14, 27, 6, 9, 0x12699c, 2),
    rect(2, 26, 3, 3, white, 2), rect(16, 24, 4, 3, white, 2),
    band(36, 6, 0x185887, 2), band(39, 1, 0x45c0dc, 3),
  ),
  navyAnchor: wall(navy, 0x0a234c,
    band(0, 2, 0xde3646), rect(6, 5, 8, 8, white), rect(8, 7, 4, 4, navy, 2),
    rect(9, 13, 2, 20, white), rect(3, 15, 14, 3, gold, 2),
    ...pair(1, 23, 5, 3, white), ...pair(2, 26, 3, 4, white),
    ...pair(5, 29, 4, 3, white), rect(7, 32, 6, 3, white, 2),
    band(38, 2, white), band(40, 2, 0xdd3643),
  ),
  rainbowArch: wall(0x86e3ff, 0x3181ca,
    ...[0xf43c59, 0xff9327, 0xffde24, 0x2ebd6c].flatMap((color, i) => {
      const inset = i * 2
      return [
        rect(2 + inset, 7 + inset, 16 - 2 * inset, 2, color),
        ...pair(inset, 9 + inset, 2, 27 - inset, color),
      ]
    }),
    ...pair(1, 33, 6, 4, white, 2), ...pair(0, 37, 9, 4, white, 2),
  ),
  moonStars: wall(0x252569, 0x131749,
    rect(6, 5, 9, 14, 0xffde57), rect(4, 8, 2, 8, 0xffde57),
    rect(10, 5, 6, 11, 0x252569, 2), rect(8, 7, 2, 7, 0x252569, 2),
    ...sparkle(17, 12, white), ...sparkle(4, 25, 0xffe169), ...sparkle(14, 34, white),
    rect(2, 36, 2, 2, gold), rect(10, 26, 2, 2, white), rect(16, 22, 2, 2, gold),
    band(40, 2, 0x5349aa),
  ),
  candyCastle: wall(0xe0aafa, 0x9554c6,
    band(36, 6, 0xffb3cd), rect(6, 11, 8, 25, 0xfff0b9),
    rect(8, 7, 4, 4, 0xf33774), rect(9, 3, 2, 4, 0xf33774), rect(11, 3, 5, 3, gold),
    ...pair(1, 19, 5, 17, 0xff689e), ...pair(0, 17, 7, 3, cream, 2),
    ...pair(2, 14, 3, 3, 0xff3874), ...pair(2, 23, 3, 5, 0x7e3eb1, 2),
    rect(8, 15, 4, 6, 0x5b9be4, 2), rect(6, 25, 8, 2, gold, 2),
    rect(8, 29, 4, 7, 0xb44594, 2), band(39, 2, white, 2),
  ),
  pixelHearts: wall(0xffc4d6, 0xaf2357,
    ...heart(4, 0xe62057), ...heart(25, 0xff5272),
    ...pair(2, 20, 3, 3, white), rect(9, 20, 2, 2, 0xd94887), band(40, 2, 0xfc79a0),
  ),
  pianoKeys: wall(0x252040, 0x161428,
    ...[5, 8, 11, 14, 17].map(y => band(y, 0.75, 0xe1d9ff)),
    rect(3, 13, 4, 4, gold, 2), rect(6, 6, 1, 7, gold, 2),
    rect(12, 10, 4, 4, gold, 2), rect(15, 6, 1, 4, gold, 2), rect(6, 4, 10, 2, gold, 2),
    band(22, 2, 0xed3045),
    ...[0, 4, 8, 12, 16].map(x => rect(x, 24, 3.7, 18, white)),
    ...[3, 7, 15].map(x => rect(x, 24, 2, 11, 0x121228, 2)),
  ),
  snowFlake: wall(0x2d8ad6, 0x1954a4,
    rect(9, 8, 2, 22, white), rect(0, 18, 20, 2, white, 2),
    ...[10, 26].flatMap(y => pair(6, y, 3, 2, white)),
    ...[13, 22].flatMap(y => pair(4, y, 3, 3, white)),
    ...[16, 20].flatMap(y => pair(7, y, 2, 2, white)),
    rect(8, 17, 4, 4, 0x73ecff, 3), ...pair(2, 3, 2, 2, 0x90edff),
    ...sparkle(10, 36, white), ...pair(2, 33, 3, 3, 0xc9faff), band(40, 2, 0x78ddfa),
  ),

  jadeFret: wall(0x08725a, 0x064b41,
    ...[2, 23].flatMap(y => [
      rect(1, y, 18, 2, 0xbdf89e), rect(1, y + 2, 2, 15, 0xbdf89e),
      rect(17, y + 2, 2, 11, 0xbdf89e), rect(5, y + 11, 12, 2, 0xbdf89e),
      rect(5, y + 4, 2, 7, 0xbdf89e), rect(7, y + 4, 8, 2, 0xbdf89e),
      rect(13, y + 6, 2, 3, 0xbdf89e), rect(9, y + 7, 2, 2, gold),
      rect(3, y + 15, 16, 2, 0xbdf89e),
    ]),
    band(20, 2, gold),
  ),
  rubyVelvet: wall(0x820e36, 0x550b23,
    ...pair(0, 0, 5, 42, 0xd81039), ...pair(1, 0, 2, 42, 0xf53549, 2),
    rect(5, 0, 10, 10, 0xed2047), rect(7, 10, 6, 4, 0xc00d3b),
    rect(5, 10, 2, 2, gold), rect(13, 10, 2, 2, gold), rect(7, 14, 6, 2, gold),
    ...pair(0, 23, 6, 3, gold, 3), ...pair(5, 26, 2, 5, gold),
    ...pair(5, 31, 3, 11, 0xb40f3c), band(39, 2, gold, 3),
  ),
  brassArcade: wall(0x114252, 0x302339,
    ...pair(1, 12, 3, 27, 0xbd7623), ...pair(2, 12, 1, 27, 0xffdc72, 2),
    ...pair(0, 10, 5, 3, gold, 3), ...pair(3, 7, 3, 3, 0xe99523),
    ...pair(5, 5, 3, 2, gold), rect(8, 3, 4, 4, 0xffd362),
    ...pair(0, 37, 5, 2, gold, 3), band(39, 3, 0xd69038),
    rect(9, 7, 2, 9, 0xbf7838), rect(7, 16, 6, 7, 0xffdf6b),
    rect(8, 17, 4, 5, cream, 2),
  ),
  ebonyDeco: wall(0x222038, 0x0e1025,
    ...[1, 4, 7].flatMap((x, i) => [
      ...pair(x, 3 + 6 * i, 1.5, 36 - 12 * i, i === 1 ? gold : 0xffdf8a),
      ...pair(x, 2 + 6 * i, 3, 1, gold), ...pair(x, 39 - 6 * i, 3, 1, gold),
    ]),
    rect(9, 17, 2, 8, 0x16bfa3), ...pair(4, 20, 4, 2, 0x21dac2, 2),
    band(41, 1, gold),
  ),
  shellInlay: wall(0x28768b, 0x1b536d,
    ...[2, 23].flatMap(y => [
      rect(1, y, 18, 18, 0x7ddbc9), rect(2, y + 1, 16, 16, 0x235980, 2),
      rect(8, y + 3, 4, 11, 0xfef6dc, 3), ...pair(5, y + 5, 3, 8, 0xf9bad2, 3),
      ...pair(3, y + 7, 2, 4, 0x94e6ff, 3), rect(7, y + 14, 6, 2, gold, 3),
    ]),
  ),
  copperPipes: wall(0x214455, 0x102e3b,
    rect(2, 0, 4, 42, 0xd96d32), rect(3, 0, 1, 42, 0xffb967, 2),
    rect(6, 9, 12, 4, 0xe27736), rect(14, 13, 4, 29, 0xdf6930),
    rect(6, 10, 11, 1, 0xffb362, 2), rect(15, 13, 1, 29, 0xffb362, 2),
    ...[5, 15, 32].map(y => rect(1, y, 6, 3, 0x9e4825, 3)),
    ...[19, 32].map(y => rect(13, y, 6, 3, 0xa1431a, 3)),
    rect(8, 24, 7, 2, 0xbc6731, 2), rect(6, 22, 4, 6, 0xf33e28, 3),
  ),
  sapphireGem: wall(0x132069, 0x0e1948,
    ...[3, 24].flatMap(y => [
      rect(4, y, 12, 3, 0x83f1ff), rect(1, y + 3, 18, 4, 0x1687fe),
      rect(3, y + 7, 14, 3, 0x2367f1), rect(5, y + 10, 10, 3, 0x134cea),
      rect(7, y + 13, 6, 2, 0x3473ff), rect(9, y + 15, 2, 2, 0x78bcff),
      rect(7, y + 3, 6, 4, 0x57cfff, 2), rect(9, y + 7, 2, 6, 0x38a5fa, 2),
      rect(4, y + 2, 3, 3, white, 3),
    ]),
    band(21, 1, gold),
  ),
  ivoryPillar: wall(0x672653, 0xc38435,
    band(0, 3, cream), band(3, 2, gold), rect(2, 5, 16, 4, 0xffdf9a),
    rect(4, 9, 12, 28, cream), ...pair(5, 10, 2, 26, 0xe7ad58, 2),
    rect(9, 10, 2, 26, 0xe7ad58, 2), ...pair(3, 5, 3, 3, white, 2),
    rect(3, 37, 14, 2, gold), rect(1, 39, 18, 3, cream),
  ),
  galaPennant: wall(0x493097, 0x34176f,
    ...[4, 25].flatMap((y, i) => [
      band(y, 1, cream), rect(5, y + 1, 10, 8, i ? 0x04c8b5 : 0xed2357),
      rect(7, y + 9, 6, 3, i ? 0x04c8b5 : 0xed2357),
      rect(9, y + 12, 2, 2, i ? 0x04c8b5 : 0xed2357),
      ...pair(0, y + 1, 3, 6, gold), ...sparkle(10, y + 5, cream),
      ...pair(3, y + 12, 2, 2, 0xffbb32),
    ]),
    band(40, 2, gold),
  ),
  sunTemple: wall(0x882b22, 0x592427,
    band(0, 3, gold), rect(5, 12, 10, 10, 0xff9a0b), rect(7, 10, 6, 14, 0xffc41f, 2),
    rect(3, 14, 14, 6, 0xffc41f, 3), rect(9, 5, 2, 4, 0xffeb78),
    ...pair(3, 8, 3, 3, 0xffe249), ...pair(0, 16, 2, 2, gold),
    ...pair(3, 23, 3, 3, 0xffd94a), rect(9, 25, 2, 3, gold),
    rect(6, 29, 8, 3, gold), rect(4, 32, 12, 3, 0xf07317),
    rect(2, 35, 16, 3, 0xffba34), band(38, 4, 0xe9691e), rect(8, 32, 4, 10, 0x692325, 2),
  ),
} as const
