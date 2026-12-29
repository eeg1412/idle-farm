import * as T from 'three'
import { Kit } from './bricks'
import { bush, flower } from './gardens'
import type { PlantTree } from './forest'

export type ParkLamp = (k: Kit, x: number, z: number, type: number, direction?: -1 | 1) => void

const { sin, cos, PI } = Math
const sides = [-1, 1] as const

// Orthogonal wooden park bench (3×1 studs when ry = 0/PI, 1×3 when ry = ±PI/2).
// Always place at half-integer stud centers (ix + 0.5, iz + 0.5).
function parkBench(
  k: Kit,
  x: number,
  z: number,
  ry = 0,
  plank = 0xb56d38,
  frame = 0x2b343e,
  y = 0,
) {
  const cs = cos(ry), sn = sin(ry)
  const put = (lx: number, ly: number, lz: number, w: number, h: number, d: number, c: number, rx = 0) => {
    k.box(x + lx * cs + lz * sn, y + ly, z - lx * sn + lz * cs, w, h, d, c, 0, rx, ry)
  }
  for (const s of sides) {
    put(s * 1.0, 0, 0.24, 0.18, 0.54, 0.16, frame)
    put(s * 1.0, 0, -0.24, 0.18, 1.18, 0.16, frame)
    put(s * 1.0, 0.48, 0, 0.16, 0.1, 0.62, frame)
    put(s * 1.0, 0.74, 0.04, 0.14, 0.1, 0.56, frame)
  }
  // Seat slats
  put(0, 0.54, 0.16, 2.68, 0.12, 0.26, plank)
  put(0, 0.54, -0.14, 2.68, 0.12, 0.26, plank)
  // Backrest slats
  put(0, 0.88, -0.27, 2.68, 0.2, 0.1, plank, -0.14)
  put(0, 1.14, -0.31, 2.68, 0.2, 0.1, plank, -0.14)
}

// Low backless orthogonal stone bench (2×1 studs when ry = 0/PI, 1×2 when ry = ±PI/2).
// Legs sit on stud centers (±0.5 along bench length).
function stoneBench(k: Kit, x: number, z: number, ry = 0, y = 0) {
  const cs = cos(ry), sn = sin(ry)
  const put = (lx: number, ly: number, lz: number, w: number, h: number, d: number, c: number) => {
    k.box(x + lx * cs + lz * sn, y + ly, z - lx * sn + lz * cs, w, h, d, c, 0, 0, ry)
  }
  for (const s of sides) {
    put(s * 0.5, 0, 0, 0.34, 0.42, 0.56, 0x9aa3ab)
  }
  put(0, 0.42, 0, 1.94, 0.16, 0.72, 0xefe7d6)
}

// Raised planter box with integer stud dimensions (w × d).
function planterBox(
  k: Kit,
  x: number,
  z: number,
  w: number,
  d: number,
  wall: number,
  rim: number,
  blooms: readonly number[],
  y = 0,
) {
  k.tile(x, y, z, w, d, wall, 0.52)
  k.box(x, y + 0.52, z, w - 0.02, 0.14, d - 0.02, rim)
  k.box(x, y + 0.6, z, w - 0.26, 0.08, d - 0.26, 0x6b4129)
  let idx = 0
  for (let i = 0; i < w; i++) {
    for (let j = 0; j < d; j++) {
      const px = x + i - (w - 1) / 2
      const pz = z + j - (d - 1) / 2
      k.cyl(px, y + 0.68, pz, 0.34, 0.22, (i + j) % 2 ? 0x2d8e47 : 0x4ca93c)
      k.cyl(px, y + 0.9, pz, 0.2, 0.18, blooms[idx++ % blooms.length])
    }
  }
}

// Low carved stone flower bowl / urn seated on a single stud (ix + 0.5, iz + 0.5).
function stoneFlowerBowl(k: Kit, x: number, z: number, blooms: readonly number[], y = 0) {
  k.cyl(x, y, z, 0.48, 0.2, 0x8d97a0)
  k.cyl(x, y + 0.2, z, 0.3, 0.22, 0xd8cfc0, 0.38)
  k.cyl(x, y + 0.42, z, 0.42, 0.36, 0xebe3d3, 0.64)
  k.cyl(x, y + 0.78, z, 0.66, 0.08, 0xf5efe0)
  k.cyl(x, y + 0.86, z, 0.54, 0.04, 0x653d25)
  k.cyl(x, y + 0.9, z, 0.42, 0.2, 0x2b8b44)
  k.cyl(x, y + 1.08, z, 0.2, 0.16, blooms[0])
  for (let i = 0; i < 6; i++) {
    const a = i * (PI / 3)
    const fx = x + sin(a) * 0.36
    const fz = z + cos(a) * 0.36
    k.cyl(fx, y + 0.9, fz, 0.2, 0.16, i % 2 ? 0x49a63d : 0x2c8a41)
    k.cyl(fx, y + 1.06, fz, 0.13, 0.14, blooms[(i + 1) % blooms.length])
  }
}

// Low clipped spherical topiary shrub seated on a single stud (ix + 0.5, iz + 0.5).
function topiarySphere(k: Kit, x: number, z: number, y = 0) {
  k.cyl(x, y, z, 0.48, 0.22, 0xd8cdb8)
  k.cyl(x, y + 0.22, z, 0.4, 0.06, 0x653d25)
  k.cyl(x, y + 0.28, z, 0.12, 0.34, 0x7b4a2b)
  k.cyl(x, y + 0.58, z, 0.36, 0.22, 0x1b6d43, 0.52)
  k.cyl(x, y + 0.8, z, 0.54, 0.34, 0x298747, 0.52)
  k.cyl(x, y + 1.14, z, 0.5, 0.24, 0x3fa04a, 0.34)
  k.cyl(x, y + 1.38, z, 0.3, 0.16, 0x5ab549, 0.12)
}

// Traditional Eastern carved stone lantern (石灯笼) seated on a single stud (ix + 0.5, iz + 0.5).
function stoneLantern(k: Kit, x: number, z: number, y = 0) {
  const stone = 0x9aa3a8, dark = 0x768087
  k.box(x, y, z, 0.82, 0.18, 0.82, dark)
  k.cyl(x, y + 0.18, z, 0.28, 0.14, stone, 0.2)
  k.cyl(x, y + 0.32, z, 0.15, 0.68, stone)
  k.box(x, y + 1.0, z, 0.64, 0.14, 0.64, dark)
  k.box(x, y + 1.14, z, 0.38, 0.38, 0.38, 0xffe078)
  for (const sx of sides) {
    for (const sz of sides) {
      k.box(x + sx * 0.2, y + 1.14, z + sz * 0.2, 0.08, 0.38, 0.08, dark)
    }
  }
  k.box(x, y + 1.52, z, 0.9, 0.14, 0.9, stone)
  k.box(x, y + 1.66, z, 0.6, 0.14, 0.6, dark)
  k.cyl(x, y + 1.8, z, 0.14, 0.15, stone, 0.05)
}

// 1×1 stone tiles over whole cells between integer bounds. Paths that meet
// share their cells, so no tile is laid twice.
function pathLayer(k: Kit, tones: readonly number[]) {
  const laid = new Set<string>()
  return (left: number, right: number, top: number, bottom: number) => {
    for (let x = left + 0.5; x < right; x += 1) {
      for (let z = top + 0.5; z < bottom; z += 1) {
        const key = `${x},${z}`
        if (laid.has(key)) continue
        laid.add(key)
        k.tile(x, 0, z, 1, 1, tones[Math.abs(Math.round(x * 5 + z * 3)) % tones.length], 0.16)
      }
    }
  }
}

// The promenade meets the outer street across the inspectors' route at
// x = ±21.625, which runs at ground level. Keep this last course flush.
function threshold(k: Kit, x: number, tones: readonly number[]) {
  for (const z of [-88.5, -87.5]) k.flat(x, 0, z, 0.974, 0.03, 0.974, tones[Math.abs(Math.floor(z)) % tones.length])
}

// Timber-framed 4×4 flower bed on an integer centre with a raised 2×2 middle.
function steppedFlowerBed(k: Kit, bx: number, bz: number, blooms: readonly number[]) {
  const timber = 0x9b6238, soil = 0x673e25
  for (const s of sides) {
    k.box(bx, 0, bz + s * 1.9, 4, 0.26, 0.2, timber)
    k.box(bx + s * 1.9, 0, bz, 0.2, 0.26, 3.6, timber)
  }
  k.tile(bx, 0, bz, 3.6, 3.6, soil, 0.22)
  k.box(bx, 0.22, bz, 2, 0.22, 2, 0xb87b4b)
  k.tile(bx, 0.44, bz, 1.8, 1.8, soil, 0.06)
  let idx = 0
  for (let ix = -1.5; ix <= 1.5; ix += 1) {
    for (let iz = -1.5; iz <= 1.5; iz += 1) {
      const by = Math.abs(ix) < 1 && Math.abs(iz) < 1 ? 0.5 : 0.22
      k.cyl(bx + ix, by, bz + iz, 0.36, 0.2, Math.round(ix + iz) % 2 ? 0x4ca93c : 0x2b8e46)
      k.cyl(bx + ix, by + 0.2, bz + iz, 0.24, 0.16, blooms[idx++ % blooms.length])
    }
  }
}

// ============================================================================
// PLOT A (x ∈ [-22, -2], z ∈ [-104, -86], solid parts within [-20.2, -3] × [-103, -86])
// 「石泉睡莲园」Spring Cascade & Water-Lily Pond Garden, behind the entertainment office
// ============================================================================
// The office hides the ground in front of z = -90 at the default view, so the
// spring, the stream and the pond all lie north of that line.
function buildLilyStreamGarden(k: Kit, plant: PlantTree, lamp: ParkLamp) {
  const cx = -12, cz = -93
  const gravel = [0xd9ccb4, 0xcfbe9f, 0xe2d7c2]
  const path = pathLayer(k, gravel)

  // --- Paths: street to street along the pond, north to the -106 road, west over the stream ---
  path(-21, -2, -89, -87)
  path(-7, -5, -104, -89)
  path(-13, -7, -99, -97)
  threshold(k, -21.5, gravel)

  // --- Water: a two-stud stream from the spring runs into a closed 8×6 lily pond ---
  const water = new Set<string>()
  const wet = (x: number, z: number) => {
    water.add(`${x},${z}`)
    k.tile(x, 0, z, 1, 1, 0x355c68, 0.08)
    k.water.tile(x, 0.08, z, 1, 1, Math.abs(Math.floor(x) + Math.floor(z)) % 2 ? 0x3ecae0 : 0x2bb8d4, 0.22)
  }
  const stream: [number, number][] = [
    [-16.5, -100.5], [-15.5, -100.5], [-16.5, -99.5], [-15.5, -99.5],
    [-16.5, -98.5], [-15.5, -98.5], [-16.5, -97.5], [-15.5, -97.5],
    [-15.5, -96.5], [-14.5, -96.5], [-14.5, -95.5],
  ]
  for (const [x, z] of stream) wet(x, z)
  for (let x = -15.5; x <= -8.5; x += 1) {
    for (let z = -95.5; z <= -90.5; z += 1) {
      if (((x - cx) / 4) ** 2 + ((z - cz) / 3) ** 2 <= 1) wet(x, z)
    }
  }
  // One course of curb stones closes the bank. The spring and the bridge close the rest.
  const curbs = [0xb9b09f, 0xc6bda9, 0xaaa293]
  for (let x = -17.5; x <= -7.5; x += 1) {
    for (let z = -100.5; z <= -89.5; z += 1) {
      if (water.has(`${x},${z}`) || z === -98.5 || z === -97.5) continue
      let bank = false
      for (const dx of [-1, 0, 1]) for (const dz of [-1, 0, 1]) bank ||= water.has(`${x + dx},${z + dz}`)
      if (bank) k.tile(x, 0, z, 1, 1, curbs[Math.abs(Math.round(x * 5 + z * 3)) % 3], 0.34)
    }
  }

  // --- Spring: water wells up between two rocks and falls over two steps into the stream ---
  k.tile(-16, 0, -102.5, 4, 1, 0x6f7c85, 1.2)
  k.tile(-17.5, 1.2, -102.5, 1, 1, 0x8a969e, 0.9)
  k.tile(-14.5, 1.2, -102.5, 1, 1, 0x99a4ac, 0.55)
  k.tile(-17.5, 0, -101.5, 1, 1, 0x7e8a92, 0.8)
  k.tile(-14.5, 0, -101.5, 1, 1, 0x87939b, 0.62)
  k.tile(-16, 0, -101.5, 2, 1, 0x5f6c75, 0.6)
  k.water.tile(-16, 1.2, -102.5, 2, 1, 0x3ecae0, 0.16)
  k.water.tile(-16, 0.6, -101.5, 2, 1, 0x2bb8d4, 0.14)
  // The falling sheets stand clear of the stone faces behind them.
  k.water.box(-16, 0.72, -101.93, 1.9, 0.6, 0.12, 0xd5ffff)
  k.water.box(-16, 0.28, -100.93, 1.9, 0.44, 0.12, 0xd5ffff)
  k.cyl(-17.5, 2.09, -102.5, 0.34, 0.14, 0x529b44)
  k.cyl(-14.5, 1.74, -102.5, 0.3, 0.13, 0x3b8842)
  k.cyl(-17.5, 0.79, -101.5, 0.3, 0.13, 0x3b8842)

  // --- Flat slab bridge at z ∈ [-99, -97]: a step and an abutment on either bank ---
  const slab = 0xe8e0cf, pier = 0xb8af9f
  for (const s of sides) {
    k.tile(-16 + s * 2.5, 0, -98, 1, 2, 0xddd4c2, 0.34)
    k.tile(-16 + s * 1.5, 0, -98, 1, 2, pier, 0.34)
    k.box(-16, 0.53, -98 + s * 0.86, 3.9, 0.2, 0.16, pier)
  }
  k.tile(-16, 0.34, -98, 4, 2, slab, 0.2)
  // Stepping stones lead from the bridge back to the promenade.
  for (let z = -96.5, i = 0; z <= -89.5; z += 1, i++) {
    k.cyl(-18.5, 0, z, i % 2 ? 0.38 : 0.42, 0.14, i % 2 ? 0xc4bfb4 : 0xbab6ac)
  }

  // --- Water lilies on stud centres, denser toward the still end of the pond ---
  flower(k, -12, -93, 5, 0.72, 0.295)
  flower(k, -10, -92, 5, 0.72, 0.295)
  for (const [x, z, r, bloom] of [
    [-14.5, -93.5, 0.42, 0xff82b2], [-13.5, -94.5, 0.34, 0], [-11.5, -95.5, 0.4, 0xfff5dc],
    [-9.5, -94.5, 0.42, 0xffd24a], [-12.5, -90.5, 0.4, 0xff82b2], [-14.5, -91.5, 0.34, 0],
  ] as const) {
    k.cyl(x, 0.295, z, r, 0.06, bloom ? 0x2f9446 : 0x3ca34c)
    if (bloom) k.cyl(x, 0.355, z, 0.16, 0.14, bloom)
  }

  // --- Stepped 4×4 iris bed between the willow and the north path ---
  steppedFlowerBed(k, -9, -101, [0x7b4bbf, 0x9b6be8, 0xfff6e8, 0x6e8df5])

  // --- Planting: a willow by the spring, a birch at the street corner ---
  plant(-12.5, -101.5, 3, 0.86, 31)
  plant(-4.5, -102.5, 4, 0.8, 37)
  flower(k, -4, -100, 4, 0.86)
  bush(k, -4, -95.5, 1, 0.82)
  bush(k, -19.5, -95.5, 2, 0.6)
  bush(k, -16, -86.5, 1, 0.8)
  bush(k, -8, -86.5, 1, 0.8)

  // --- Both benches face the pond ---
  parkBench(k, -19.5, -93.5, PI / 2)
  parkBench(k, -4.5, -92.5, -PI / 2)

  // --- Lamps ---
  lamp(k, -4.5, -97.5, 5)
  lamp(k, -4.5, -90.5, 5)
  lamp(k, -19.5, -90.5, 1)
  lamp(k, -12.5, -86.5, 2)
}

// ============================================================================
// PLOT B (x ∈ [2, 22], z ∈ [-104, -80], solid parts within [3, 20.2] × [-103, -86])
// 「日晷花钟园」Sundial & Flower-Clock Garden, behind the house office
// ============================================================================
// Eight raised beds ring the sundial like the hours of a clock. They rise
// from south to north, so each row stays visible over the one in front.
function buildSundialGarden(k: Kit, plant: PlantTree, lamp: ParkLamp) {
  const cx = 12, cz = -95
  const gold = 0xedb839
  const stone = [0xd8d3c8, 0xcfcac0, 0xe0dbd0]
  const path = pathLayer(k, stone)

  // --- Paths: street to street, and from the office's rear door past the dial to the -106 road ---
  path(2, 21, -89, -87)
  path(11, 13, -104, -80)
  threshold(k, 21.5, stone)
  // Chamfered 8×8 court around the dial
  for (let x = 8; x < 16; x += 1) {
    for (let z = -99; z < -91; z += 1) {
      if ((x + 0.5 - cx) ** 2 + (z + 0.5 - cz) ** 2 <= 18) path(x, x + 1, z, z + 1)
    }
  }

  // --- Brass sundial on a two-step round dais ---
  k.cyl(cx, 0.16, cz, 2.55, 0.22, 0x8f9aa4)
  k.cyl(cx, 0.38, cz, 2.05, 0.22, 0xe8dfd0)
  for (let i = 0; i < 12; i++) {
    const a = i * (PI / 6)
    k.cyl(cx + sin(a) * 1.74, 0.6, cz + cos(a) * 1.74, 0.1, 0.08, gold)
  }
  k.cyl(cx, 0.6, cz, 0.78, 0.2, 0xd8ccb4, 0.62)
  k.cyl(cx, 0.8, cz, 0.46, 0.56, 0xf2ead9, 0.42)
  k.cyl(cx, 1.36, cz, 0.68, 0.12, 0xd8ccb4)
  k.cyl(cx, 1.48, cz, 0.86, 0.1, gold)
  k.cyl(cx, 1.58, cz, 0.72, 0.05, 0x404c57)
  k.box(cx, 1.63, cz - 0.05, 0.08, 0.68, 0.56, 0xffd24c, 0, -0.48, 0)

  // --- Flower clock: 2×2 beds from dawn pink in the southwest to evening violet in the southeast ---
  const wall = 0xd8cdb8, rim = 0xf2ead9
  const hours: [number, number, number, readonly number[]][] = [
    [7, -92, 0, [0xff8fab, 0xffb3c6, 0xfff6e8]],
    [6, -95, 0.2, [0xffb3c6, 0xfff6e8, 0xffe066]],
    [7, -98, 0.4, [0xffe066, 0xfff6e8, 0xffcf33]],
    [9, -101, 0.6, [0xffcf33, 0xffd633, 0xfff6e8]],
    [15, -101, 0.6, [0xffb703, 0xffcf33, 0xff8c2b]],
    [17, -98, 0.4, [0xff8c2b, 0xffb703, 0xff546a]],
    [18, -95, 0.2, [0xff546a, 0xe63946, 0xff8c2b]],
    [17, -92, 0, [0x9b6be8, 0x7b4bbf, 0xff8fab]],
  ]
  for (const [x, z, base, blooms] of hours) {
    if (base) k.tile(x, 0, z, 2, 2, wall, base)
    planterBox(k, x, z, 2, 2, wall, rim, blooms, base)
  }

  // --- Seats: stone at the dial, timber along the promenade ---
  stoneBench(k, 7.5, -95, PI / 2)
  stoneBench(k, 16.5, -95, -PI / 2)
  parkBench(k, 7.5, -89.5, 0, 0xb87039, 0x2c3642)
  parkBench(k, 16.5, -89.5, 0, 0xb87039, 0x2c3642)

  // --- Planting: a cherry in each northern corner, clipped cones and low hedges ---
  plant(6.5, -101.5, 2, 0.78, 51)
  plant(17.5, -101.5, 2, 0.78, 53)
  for (const x of [4.5, 19.5]) {
    bush(k, x, -98.5, 4, 0.86)
    bush(k, x, -91.5, 4, 0.86)
  }
  bush(k, 7, -86.5, 1, 0.8)
  bush(k, 17, -86.5, 1, 0.8)

  // --- Lamps in pairs beside the north entrance and the promenade ---
  lamp(k, 10.5, -102.5, 2)
  lamp(k, 13.5, -102.5, 2)
  lamp(k, 9.5, -89.5, 2)
  lamp(k, 14.5, -89.5, 2)
}

// ============================================================================
// PLOT C (x ∈ [-48, -26], z ∈ [-104, -86.5], safe [-47, -27] × [-103, -87])
// 「青苔叠石与荷花曲水小园」Moss Rockery & Winding Lotus Stream Garden
// ============================================================================
function buildZenKoiGarden(k: Kit, plant: PlantTree, lamp: ParkLamp) {
  // --- East-West Winding Lotus Stream (x ∈ [-44.5, -29.5], 1×1 tiles on half-integer studs) ---
  const streamCells: [number, number][] = []
  for (let x = -44.5; x <= -29.5; x += 1) {
    const t = (x + 37) / 7.5
    const cz = Math.round(-93.2 + Math.sin(t * 2.2) * 1.4) + 0.5
    for (const dz of [-1, 0, 1]) {
      streamCells.push([x, cz + dz])
    }
  }
  const cellSet = new Set(streamCells.map(([x, z]) => `${x},${z}`))
  for (const [x, z] of streamCells) {
    k.tile(x, 0, z, 1, 1, 0x456b73, 0.08)
    const waterTone = (Math.round(x) + Math.round(z)) % 2 === 0 ? 0x45c8de : 0x5dd8ec
    k.water.tile(x, 0.08, z, 1, 1, waterTone, 0.22)
  }
  // Smooth river pebbles & moss rocks edging the stream banks (all on half-integer studs)
  const bankRocks = [0x829098, 0x6f7d85, 0x9aa4aa, 0x658d4a]
  for (const [x, z] of streamCells) {
    for (const [dx, dz] of [[0, -1], [0, 1], [-1, 0], [1, 0]] as const) {
      const nx = x + dx, nz = z + dz
      if (cellSet.has(`${nx},${nz}`)) continue
      if (Math.abs(nx + 37) <= 1.6) continue // Bridge clearance
      if (nx >= -36.0 && nx <= -28.0 && nz <= -95.2) continue // NE moss-rockery & viewing bench clearance
      if (nx < -46 || nx > -28 || nz < -102 || nz > -88) continue
      const h = Math.abs(Math.round(nx * 11 + nz * 7)) % 5
      if (h < 3) {
        k.box(nx, 0, nz, 0.82, 0.24 + h * 0.08, 0.78, bankRocks[(h + Math.abs(Math.round(nx))) % 4])
      }
    }
  }

  // Clean translucent stream accented with round green lotus pads & pink lotus blossoms (on stud centers)
  for (const [lx, lz, padR, hasFlower] of [
    [-43.5, -94.5, 0.44, true],
    [-41.5, -93.5, 0.34, false],
    [-39.5, -93.5, 0.42, true],
    [-34.5, -91.5, 0.36, false],
    [-32.5, -92.5, 0.44, true],
    [-30.5, -91.5, 0.38, false],
  ] as const) {
    k.cyl(lx, 0.3, lz, padR, 0.06, hasFlower ? 0x2f8f45 : 0x3ca34c)
    if (hasFlower) {
      k.cyl(lx, 0.36, lz, 0.21, 0.09, 0xff82b0)
      k.cyl(lx, 0.45, lz, 0.14, 0.08, 0xffa6c9)
      k.cyl(lx, 0.53, lz, 0.07, 0.05, 0xffe27a)
    }
  }

  // --- Central Red-Lacquered Cedar Arched Footbridge at x ∈ [-38, -36], z ∈ [-96, -90] ---
  const bx = -37
  const cedar = 0xb56d3a, lacquerRed = 0xc93126, darkCap = 0x3b2822
  k.tile(bx, 0, -90.5, 2, 1, cedar, 0.26)
  k.tile(bx, 0.26, -91.5, 2, 1, cedar, 0.24)
  k.tile(bx, 0.48, -92.5, 2, 1, 0xc47b45, 0.22)
  k.tile(bx, 0.56, -93.5, 2, 1, 0xc47b45, 0.22)
  k.tile(bx, 0.44, -94.5, 2, 1, cedar, 0.24)
  k.tile(bx, 0.22, -95.5, 2, 1, cedar, 0.24)
  for (const sx of sides) {
    const rx = bx + sx * 0.94
    const posts: [number, number][] = [[-90.5, 0.26], [-92.5, 0.7], [-93.5, 0.78], [-95.5, 0.22]]
    for (const [pz, py] of posts) {
      k.box(rx, py, pz, 0.16, 0.82, 0.16, lacquerRed)
      k.box(rx, py + 0.82, pz, 0.22, 0.1, 0.22, darkCap)
    }
    k.box(rx, 0.82, -91.5, 0.12, 0.12, 2.0, lacquerRed, 0, -0.2, 0)
    k.box(rx, 1.3, -93.0, 0.12, 0.12, 1.2, lacquerRed)
    k.box(rx, 0.8, -94.5, 0.12, 0.12, 2.0, lacquerRed, 0, 0.24, 0)
  }

  // Natural circular stepping stones aligned to half-integer stud centers
  for (const [sx, sz, sr, sc] of [
    [-37.5, -89.5, 0.42, 0xbab6ac], [-36.5, -88.5, 0.40, 0xc4bfb4],
    [-35.5, -88.5, 0.40, 0xbab6ac], [-34.5, -89.5, 0.38, 0xc4bfb4],
    [-36.5, -96.5, 0.42, 0xbab6ac], [-35.5, -97.5, 0.40, 0xc4bfb4],
    [-34.5, -97.5, 0.38, 0xbab6ac], [-33.5, -96.5, 0.40, 0xc4bfb4],
    [-31.5, -97.5, 0.38, 0xbab6ac], [-30.5, -98.5, 0.36, 0xc4bfb4],
  ] as const) {
    k.cyl(sx, 0, sz, sr, 0.14, sc)
  }

  // --- NE Corner: Natural Lawn Moss Rockery, Vibrant Azalea Clusters & Orthogonal Timber Bench ---
  // Base boulders strictly aligned to integer seams / half-integer studs
  const mossRocks: [number, number, number, number, number, number, number][] = [
    [-31.0, 0, -100.0, 1.96, 0.72, 1.96, 0x6c7880],
    [-31.2, 0.72, -100.2, 1.0, 0.56, 1.0, 0x7e8a92],
    [-29.5, 0, -99.5, 0.94, 0.48, 0.94, 0x5c6870],
    [-32.5, 0, -99.5, 0.92, 0.42, 0.92, 0x76828a],
    [-30.5, 0.72, -99.5, 0.68, 0.34, 0.64, 0x8a959d],
  ]
  for (const [rx, ry, rz, rw, rh, rd, rc] of mossRocks) {
    k.box(rx, ry, rz, rw, rh, rd, rc)
  }
  // Lush moss cushions aligned to studs / boulder tops
  k.cyl(-32.5, 0, -100.5, 0.42, 0.14, 0x459442)
  k.cyl(-29.5, 0, -100.5, 0.36, 0.12, 0x59a646)
  k.cyl(-31.5, 0, -98.5, 0.38, 0.13, 0x3b863e)
  k.cyl(-29.5, 0.48, -99.5, 0.28, 0.12, 0x4fa044)

  // Vibrant azalea / pink-bloom shrub clusters centered on half-integer studs
  const azaleaCluster = (cx0: number, cz0: number, blooms: readonly number[], scale = 1) => {
    const offsets: [number, number, number, number, number][] = [
      [0, 0, 0.44, 0.34, 0x267e41],
      [-0.42, 0.2, 0.34, 0.28, 0x359648],
      [0.42, 0.22, 0.36, 0.26, 0x2d8b44],
      [0.16, -0.38, 0.32, 0.30, 0x3fa34c],
      [-0.34, -0.3, 0.3, 0.24, 0x267e41],
    ]
    for (let i = 0; i < offsets.length; i++) {
      const [ox, oz, r, h, leaf] = offsets[i]
      const px = cx0 + ox * scale
      const pz = cz0 + oz * scale
      k.cyl(px, 0, pz, r * scale, h * scale, leaf)
      k.cyl(px, h * scale, pz, r * 0.58 * scale, 0.18 * scale, blooms[i % blooms.length])
    }
  }
  azaleaCluster(-33.5, -100.5, [0xe63b7a, 0xff6da3, 0xffa8c8, 0xff548e], 0.95)
  azaleaCluster(-29.5, -98.5, [0xff6da3, 0xffa8c8, 0xfff4f8, 0xe63b7a], 0.9)
  azaleaCluster(-34.5, -98.5, [0xff82b2, 0xfff4f8, 0xff5d8f, 0xffb3c6], 0.82)

  // Low orthogonal backless wooden garden bench (2×1, x = -32 integer, z = -96.5 half-integer)
  const benchX = -32, benchZ = -96.5
  for (const s of sides) {
    k.box(benchX + s * 0.5, 0, benchZ, 0.18, 0.44, 0.48, 0x5c3620)
  }
  k.box(benchX, 0.44, benchZ, 1.94, 0.12, 0.68, 0xa86436)

  // Red maple tree framing the northeast corner (half-integer stud center)
  plant(-28.5, -101.5, 7, 0.72, 71)

  // --- Clusters of Slender Green Bamboo (all stalk bases on half-integer studs) ---
  const bambooStalk = (bx0: number, bz0: number, segs: number, leanX: number, leanZ: number) => {
    const greens = [0x2d8b42, 0x45a646, 0x67ba45]
    let curX = bx0, curZ = bz0, curY = 0
    for (let i = 0; i < segs; i++) {
      const segH = 0.72
      k.cyl(curX, curY, curZ, 0.115 - i * 0.008, segH, greens[i % 3])
      curY += segH
      k.cyl(curX, curY - 0.03, curZ, 0.135 - i * 0.008, 0.06, 0x1e6630)
      curX += leanX
      curZ += leanZ
      if (i >= segs - 2) {
        for (let l = 0; l < 3; l++) {
          const a = l * (2 * PI) / 3 + i * 1.1 + bx0
          k.box(
            curX + sin(a) * 0.36,
            curY - 0.05,
            curZ + cos(a) * 0.36,
            0.16,
            0.06,
            0.72,
            l % 2 ? 0x4db046 : 0x2c8a41,
            0,
            -0.32,
            a,
          )
        }
      }
    }
  }
  const bambooGroves: [number, number, number, number, number][] = [
    // West grove
    [-46.5, -101.5, 6, 0.04, 0.02], [-45.5, -100.5, 5, -0.02, 0.04],
    [-46.5, -99.5, 6, 0.05, -0.02], [-45.5, -97.5, 5, 0.03, 0.03],
    [-46.5, -96.5, 4, 0.04, 0.02],
    // North-west backdrop
    [-38.5, -102.5, 6, 0.02, 0.04], [-37.5, -102.5, 5, -0.03, 0.03],
    [-36.5, -101.5, 5, 0.02, 0.03],
    // Southeast corner bamboo accent
    [-28.5, -89.5, 5, -0.03, -0.03], [-27.5, -90.5, 6, -0.04, 0.02],
    [-29.5, -88.5, 4, -0.02, -0.04],
  ]
  for (const [bx0, bz0, segs, lx, lz] of bambooGroves) {
    bambooStalk(bx0, bz0, segs, lx, lz)
  }

  // --- Stacked Taihu Scholar's Rockery (base blocks aligned to integer seams / half-integer studs) ---
  const rocks: [number, number, number, number, number, number, number][] = [
    [-42.0, 0, -100.0, 1.96, 0.95, 1.96, 0x7a868f],
    [-40.5, 0, -99.5, 0.96, 0.78, 0.96, 0x8e9aa2],
    [-43.5, 0, -98.5, 0.96, 0.65, 0.96, 0x6b7780],
    [-42.5, 0, -98.5, 0.96, 0.58, 0.96, 0x748089],
    [-41.8, 0.95, -99.8, 1.5, 0.82, 1.3, 0x8a969e],
    [-42.6, 0.58, -98.7, 1.0, 0.72, 1.0, 0x748089],
    [-41.5, 1.77, -99.9, 0.92, 0.64, 0.84, 0x99a4ac],
  ]
  for (const [rx, ry, rz, rw, rh, rd, rc] of rocks) {
    k.box(rx, ry, rz, rw, rh, rd, rc)
  }
  k.cyl(-40.5, 0.78, -99.5, 0.34, 0.14, 0x529b44)
  k.cyl(-42.6, 1.3, -98.7, 0.3, 0.14, 0x3b8842)

  // --- Compact Stone Lanterns, Low Ferns & Inward-Facing Garden Lamps (all half-integer studs) ---
  stoneLantern(k, -40.5, -89.5)
  stoneLantern(k, -33.5, -89.5)
  stoneLantern(k, -35.5, -100.5)

  bush(k, -41.5, -88.5, 2, 0.82)
  bush(k, -31.5, -88.5, 2, 0.8)

  lamp(k, -45.5, -88.5, 4, 1)
  lamp(k, -28.5, -88.5, 4, -1)
}

// ============================================================================
// PLOT D (x ∈ [26, 48], z ∈ [-104, -86.5], safe [27, 47] × [-103, -87])
// 「罗盘星芒与法式绿篱花园」Compass Starburst & French Parterre Hedge Garden
// ============================================================================
function buildCompassParterreGarden(k: Kit, lamp: ParkLamp) {
  const cx = 37, cz = -95
  const brass = 0xdca63a
  const stonePath = [0xdcd6ca, 0xd2ccc0, 0xe3ddd2]

  // --- Soft Grass Base + Understated Warm-Stone Cross Paths & Central Octagonal Court ---
  const paved = new Set<string>()
  const layTile = (x: number, z: number) => {
    const key = `${x},${z}`
    if (paved.has(key)) return
    paved.add(key)
    const i = Math.abs(Math.round(x * 5 + z * 3)) % 3
    k.tile(x, 0, z, 1, 1, stonePath[i], 0.16)
  }

  // N-S stone cross walkway: x ∈ [36, 38], z ∈ [-102, -88]
  for (let z = -101.5; z <= -88.5; z += 1) {
    layTile(36.5, z)
    layTile(37.5, z)
  }
  // E-W stone cross walkway: z ∈ [-96, -94], x ∈ [29, 45]
  for (let x = 29.5; x <= 44.5; x += 1) {
    layTile(x, -95.5)
    layTile(x, -94.5)
  }
  // Central 8×8 chamfered octagonal stone court around the compass dais
  for (let x = 33.5; x <= 40.5; x += 1) {
    for (let z = -98.5; z <= -91.5; z += 1) {
      if (Math.abs(x - cx) + Math.abs(z - cz) <= 6.0) {
        layTile(x, z)
      }
    }
  }
  // Restrained flush brass cardinal accents inlaid on the stone cross paths
  for (const s of sides) {
    k.box(cx + s * 3.5, 0.16, cz, 1.2, 0.04, 0.24, brass)
    k.box(cx, 0.16, cz + s * 3.5, 0.24, 0.04, 1.2, brass)
  }

  // --- Central Low Open-Air Brass Compass Flowerbed Dais at (37, -95) (height = 1.41 ≤ 1.6) ---
  k.cyl(cx, 0.16, cz, 2.75, 0.28, 0x6d7a86)
  k.cyl(cx, 0.44, cz, 2.25, 0.3, 0xe8dfd0)
  k.cyl(cx, 0.74, cz, 2.3, 0.06, brass)
  // Low circular flower wreath ringing the compass disc
  const wreathBlooms = [0xffcf33, 0xff6294, 0x9b6be8, 0xfff6e8]
  for (let i = 0; i < 12; i++) {
    const a = i * (PI / 6)
    const fx = cx + sin(a) * 1.72
    const fz = cz + cos(a) * 1.72
    k.cyl(fx, 0.8, fz, 0.34, 0.2, i % 2 ? 0x2d8e47 : 0x4ca93c)
    k.cyl(fx, 1.0, fz, 0.19, 0.16, wreathBlooms[i % wreathBlooms.length])
  }
  // Flat brass 8-point starburst compass plate on low slate drum
  k.cyl(cx, 0.8, cz, 1.22, 0.24, 0x52606d)
  k.cyl(cx, 1.04, cz, 1.15, 0.1, brass)
  k.cyl(cx, 1.14, cz, 0.9, 0.05, 0x35424d)
  // Flat gold 8-point compass rose star (distinct heights avoid coplanar overlap)
  k.box(cx, 1.19, cz, 1.68, 0.08, 0.22, 0xffd24c)
  k.box(cx, 1.19, cz, 0.22, 0.075, 1.68, 0xffd24c)
  k.box(cx, 1.19, cz, 1.2, 0.06, 0.16, 0xf2b838, 0, 0, PI / 4)
  k.box(cx, 1.19, cz, 1.2, 0.055, 0.16, 0xf2b838, 0, 0, -PI / 4)
  k.cyl(cx, 1.27, cz, 0.28, 0.14, 0xffe07d, 0.12)

  // --- 4 Symmetric Low Stone Flower Bowls seated on lawn studs ---
  stoneFlowerBowl(k, 31.5, -97.5, [0xff5d8f, 0xffd128, 0xfff6e8], 0)
  stoneFlowerBowl(k, 42.5, -97.5, [0x9b6be8, 0xff8fab, 0xffe066], 0)
  stoneFlowerBowl(k, 31.5, -92.5, [0x9b6be8, 0xff8fab, 0xffe066], 0)
  stoneFlowerBowl(k, 42.5, -92.5, [0xff5d8f, 0xffd128, 0xfff6e8], 0)

  // --- 4 Orthogonal Resting Wooden Benches (3×1 on half-integer centers, clear of lamps & hedges) ---
  parkBench(k, 32.5, -100.5, 0, 0xb56d38, 0x2c3642, 0)
  parkBench(k, 41.5, -100.5, 0, 0xb56d38, 0x2c3642, 0)
  parkBench(k, 32.5, -89.5, PI, 0xb56d38, 0x2c3642, 0)
  parkBench(k, 41.5, -89.5, PI, 0xb56d38, 0x2c3642, 0)

  // --- French Symmetric Geometric Low Parterre Hedges (integer dimensions & aligned centers) ---
  const parterreHedge = (hx: number, hz: number, hw: number, hd: number) => {
    k.tile(hx, 0, hz, hw, hd, 0x9aa3ab, 0.18)
    k.box(hx, 0.18, hz, hw - 0.18, 0.6, hd - 0.18, 0x1b6d43)
    k.plate(hx, 0.78, hz, hw, hd, 0x32944c, 0.14)
  }
  // North symmetric parterre hedges: x ∈ [29, 34] and [40, 45], z ∈ [-103, -102]
  parterreHedge(31.5, -102.5, 5, 1)
  parterreHedge(42.5, -102.5, 5, 1)
  // West & East perimeter parterre hedges: x ∈ [27, 28] and [46, 47], z ∈ [-101, -97] and [-93, -89]
  for (const hx of [27.5, 46.5]) {
    parterreHedge(hx, -99, 1, 4)
    parterreHedge(hx, -91, 1, 4)
  }
  // South symmetric parterre hedges: x ∈ [29, 34] and [40, 45], z ∈ [-88, -87]
  parterreHedge(31.5, -87.5, 5, 1)
  parterreHedge(42.5, -87.5, 5, 1)

  // --- Clipped Spherical Topiary Shrubs (half-integer studs) & 2×2 Flower Borders (integer centers) ---
  topiarySphere(k, 27.5, -102.5)
  topiarySphere(k, 46.5, -102.5)
  topiarySphere(k, 27.5, -87.5)
  topiarySphere(k, 46.5, -87.5)

  flower(k, 35, -102, 4, 0.86)
  flower(k, 39, -102, 4, 0.86)
  flower(k, 28, -95, 3, 0.84)
  flower(k, 46, -95, 3, 0.84)

  // --- 4 Milk-Glass Globe Lamps (half-integer studs, >= 1 full cell clear of benches & hedges) ---
  lamp(k, 29.5, -100.5, 2)
  lamp(k, 44.5, -100.5, 2)
  lamp(k, 29.5, -89.5, 2)
  lamp(k, 44.5, -89.5, 2)
}

export function buildNorthParks(plant: PlantTree, lamp: ParkLamp): T.Group {
  const parks = new Kit()

  buildLilyStreamGarden(parks, plant, lamp)
  buildSundialGarden(parks, plant, lamp)
  buildZenKoiGarden(parks, plant, lamp)
  buildCompassParterreGarden(parks, lamp)

  const group = new T.Group()
  group.add(parks.build())
  return group
}
