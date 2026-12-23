import { Group } from 'three'
import { resolveHouseRoofPalette, type HouseRoofColorId, type HouseRoofPalette } from '../game/house-catalog.ts'
import { Kit, release } from './bricks'
import { lawnLamp, type LampView } from './line-light'
import { boardEdge as edge, boardWidth } from './plot-grid'

// Board space, +Z towards the street. A grand royal single-storey Palladian
// domed palace villa on a 7×7 plot: 7×5 ivory-marble residence (z = -3..1)
// with a freestanding Corinthian portico, gilded sunburst pediment, rooftop
// marble balustrade terrace with corner gilded urns, illuminated clerestory
// drum and ribbed verdigris copper dome, plus a 7×2 symmetrical royal garden
// (z = 2..3) with twin courtyard fountains, rose beds, palace coach-lantern
// gate piers and a flush crimson-carpeted marble promenade.
export const villaPalaceDoorWidth = 3
export const villaPalaceDoorHeight = 3.6
export const villaPalaceDoorZ = 1.5
export const villaPalaceOutsideZ = 4.5
export const villaPalaceInsideZ = -1

const lintel = villaPalaceDoorHeight
const half = villaPalaceDoorWidth / 2
const back = -edge
const frontWall = 1
const wallBase = 0.42
const wallHeight = lintel - wallBase
const sides = [-1, 1]

// Royal ivory marble, warm cream marble, carved warm stone, brushed & deep
// gilded brass, royal crimson carpet, verdigris/emerald copper dome, dark
// ebony doors and formal palace rose garden foliage.
const marble = 0xfffdf5
const creamMarble = 0xfff4dd
const marbleSoft = 0xede2cc
const carvedStone = 0xd0c6b4
const darkStone = 0x46525e
const gold = 0xf6c13c
const deepGold = 0xd99b26
const crimson = 0x9e1f34
const crimsonRich = 0x7d1426
const iron = 0x222c38
const ebony = 0x4a2216
const ebonyDeep = 0x33150c
const waterBlue = 0x26bce8
const waterFoam = 0xa6f4ff
const waterBed = 0x4ca8bf
const cypress = 0x1d6a45
const ivy = 0x389448
const brightLeaf = 0x5cc042
const lawn = 0x48a349
const soil = 0x563928
const roseCrimson = 0xd92b43
const roseGold = 0xffca3a
const roseWhite = 0xfff8e6
const roses = [roseCrimson, roseGold, roseWhite]
const pane = 0x3997cc
const glint = 0xc2ecff
const lampGlow = 0xfff2c6

function lay(k: Kit, x: number, z: number, w: number, d: number, color: number) {
  k.flat(x, 0.016, z, w - 0.026, 0.017, d - 0.026, color)
}

function footing(k: Kit, x: number, z: number, w: number, d: number) {
  k.tile(x, 0.04, z, w, d, carvedStone, 0.38)
}

function roseCluster(
  k: Kit,
  cx: number,
  baseY: number,
  cz: number,
  offsets: [number, number, number, number][],
) {
  for (let i = 0; i < offsets.length; i++) {
    const [dx, dy, dz, colorIdx] = offsets[i]
    const fx = cx + dx
    const fy = baseY + dy
    const fz = cz + dz
    k.cyl(fx, baseY - 0.02, fz, 0.042, dy + 0.05, cypress)
    k.box(fx, fy - 0.045, fz, 0.22, 0.12, 0.22, i % 2 ? ivy : brightLeaf, (i - 1.5) * 0.2, (i % 2 ? 1 : -1) * 0.16)
    k.cyl(fx, fy + 0.055, fz, 0.105, 0.09, roses[colorIdx % roses.length])
    k.cyl(fx, fy + 0.145, fz, 0.044, 0.036, colorIdx % 2 ? roseGold : roseWhite)
  }
}

// Tall Palladian viewing window on the front flank wall centered at x = ±2.42
// (outer surround |x| ∈ [2.14, 2.70]), leaving 0.28 studs of clear vista from
// the ±1.68 portico columns (outer plinth edge 1.86) and 0.22 studs clear of
// the corner quoin pilasters (inner edge 2.92).
function frontWindow(k: Kit, glass: Kit, side: number) {
  const x = side * 2.42
  const zFace = frontWall + 0.5
  // White marble sill + carved corbel brackets (y = 0.74..0.98).
  k.box(x, 0.86, zFace + 0.07, 0.62, 0.12, 0.24, marble)
  k.flat(x, 0.91, zFace + 0.195, 0.56, 0.03, 0.012, gold)
  for (const t of sides) {
    k.box(x + t * 0.2, 0.74, zFace + 0.06, 0.085, 0.12, 0.16, marble)
  }
  // White marble surround, dark bronze sash frame and glowing glass.box pane.
  k.box(x, 0.98, zFace + 0.015, 0.56, 2.1, 0.12, marble)
  k.box(x, 1.04, zFace + 0.065, 0.46, 1.98, 0.06, iron)
  glass.box(x, 1.09, zFace + 0.095, 0.38, 1.88, 0.05, pane)
  // Gilded fine French muntins & reflection glint.
  k.box(x, 1.08, zFace + 0.125, 0.042, 1.9, 0.036, gold)
  for (const my of [1.72, 2.38]) {
    k.box(x, my, zFace + 0.125, 0.4, 0.042, 0.036, gold)
  }
  k.flat(x + 0.085, 2.66, zFace + 0.128, 0.044, 0.25, 0.008, glint, -0.52)

  // Arched/pedimented Palladian gilded window hood & keystone (y = 3.08..3.38).
  k.box(x, 3.08, zFace + 0.07, 0.64, 0.13, 0.24, marble)
  k.flat(x, 3.16, zFace + 0.195, 0.58, 0.038, 0.014, gold)
  k.box(x, 3.21, zFace + 0.065, 0.48, 0.09, 0.19, marble)
  k.box(x, 3.3, zFace + 0.06, 0.32, 0.07, 0.16, marble)
  k.box(x, 3.12, zFace + 0.15, 0.11, 0.22, 0.08, gold)

  // Miniature gilded flower balconette strictly below the y = 0.86 sill.
  k.box(x, 0.54, zFace + 0.11, 0.5, 0.15, 0.16, marble)
  k.box(x, 0.67, zFace + 0.11, 0.42, 0.03, 0.11, soil)
  k.box(x, 0.54, zFace + 0.205, 0.54, 0.03, 0.03, iron)
  k.box(x, 0.74, zFace + 0.205, 0.54, 0.03, 0.03, gold)
  for (const dx of [-0.22, -0.075, 0.075, 0.22]) {
    k.box(x + dx, 0.54, zFace + 0.205, 0.026, 0.22, 0.026, iron)
    k.cyl(x + dx, 0.76, zFace + 0.205, 0.02, 0.045, gold, 0.008)
  }
  for (let i = -1; i <= 1; i++) {
    const fx = x + i * 0.145
    k.box(fx, 0.67, zFace + 0.14, 0.14, 0.085, 0.12, i === 0 ? brightLeaf : ivy, i * 0.18, 0.16)
    k.cyl(fx, 0.73, zFace + 0.16, 0.06, 0.055, roses[(i + 1 + (side > 0 ? 1 : 0)) % roses.length], 0.06, 0, 0.15)
    k.cyl(fx, 0.785, zFace + 0.17, 0.026, 0.022, roseGold, 0.026, 0, 0.15)
  }
}

// Palladian Serlian triple panoramic window across the 3 middle side bays
// (z = -2, -1, 0): taller arched-crown central bay with gilded keystone flanked
// by two sidelights and separated by slender gilded-capital white marble columns,
// with a gilded rose balconette strictly below the y = 0.90 sill.
function sideWindow(k: Kit, glass: Kit, side: number) {
  const x = side * edge
  const xFace = side * (edge + 0.5)
  const cz = -1
  k.tile(x, wallBase, cz, 1, 3, creamMarble, wallHeight)

  // Continuous white marble sill + 3 carved corbel brackets (y = 0.76..1.04).
  k.box(xFace + side * 0.07, 0.9, cz, 0.26, 0.14, 2.86, marble)
  k.flat(xFace + side * 0.205, 0.96, cz, 0.014, 0.032, 2.78, gold)
  for (const bz of [-2.12, -1, 0.12]) {
    k.box(xFace + side * 0.06, 0.76, bz, 0.18, 0.14, 0.12, marble)
  }

  // White marble outer surround backing the flanking and central bays.
  k.box(xFace + side * 0.015, 1.04, cz, 0.12, 1.98, 2.74, marble)
  // Flanking horizontal marble & gold entablature caps above the two sidelights.
  for (const t of sides) {
    const fz = cz + t * 1.02
    k.box(xFace + side * 0.065, 2.98, fz, 0.23, 0.14, 0.76, marble)
    k.flat(xFace + side * 0.185, 3.06, fz, 0.014, 0.036, 0.72, gold)
  }

  // Tall central arched-crown Palladian bay surround & gilded keystone (y = 1.04..3.46).
  k.box(xFace + side * 0.02, 1.04, cz, 0.13, 2.24, 1.24, marble)
  k.box(xFace + side * 0.065, 3.16, cz, 0.24, 0.14, 1.32, marble)
  k.box(xFace + side * 0.06, 3.3, cz, 0.22, 0.1, 0.96, marble)
  k.box(xFace + side * 0.055, 3.4, cz, 0.2, 0.08, 0.56, marble)
  k.flat(xFace + side * 0.185, 3.22, cz, 0.015, 0.04, 1.24, gold)
  // Gilded keystone crowning the Palladian arch.
  k.box(xFace + side * 0.13, 3.22, cz, 0.12, 0.28, 0.16, gold)

  // Three window bays: tall center bay (z = -1) + two lower flanking sidelights.
  const bays: [number, number, number, boolean][] = [
    [cz, 1.08, 2.04, true],
    [cz - 1.02, 0.54, 1.84, false],
    [cz + 1.02, 0.54, 1.84, false],
  ]
  for (const [bz, frameDz, frameH, isMain] of bays) {
    k.box(xFace + side * 0.065, 1.08, bz, 0.06, frameH, frameDz, iron)
    glass.box(xFace + side * 0.095, 1.13, bz, 0.05, frameH - 0.1, frameDz - 0.1, pane)
    if (isMain) {
      k.box(xFace + side * 0.125, 1.12, bz, 0.04, frameH - 0.08, 0.052, gold)
      k.flat(xFace + side * 0.128, 2.74, bz - 0.22, 0.008, 0.28, 0.055, glint, 0, 0.42)
      for (const my of [1.74, 2.38, 2.9]) {
        k.box(xFace + side * 0.125, my, bz, 0.04, 0.048, frameDz - 0.08, gold)
      }
    } else {
      for (const my of [1.72, 2.34]) {
        k.box(xFace + side * 0.125, my, bz, 0.04, 0.046, frameDz - 0.08, gold)
      }
    }
  }

  // Two slender engaged Corinthian marble columns separating the three bays.
  for (const t of sides) {
    const pz = cz + t * 0.64
    k.box(xFace + side * 0.075, 1.04, pz, 0.17, 0.1, 0.18, marble)
    k.cyl(xFace + side * 0.075, 1.14, pz, 0.072, 0.045, gold)
    k.cyl(xFace + side * 0.075, 1.185, pz, 0.064, 1.6, marble, 0.058)
    k.cyl(xFace + side * 0.075, 2.785, pz, 0.072, 0.045, gold)
    k.cyl(xFace + side * 0.075, 2.83, pz, 0.065, 0.11, deepGold, 0.095)
    k.box(xFace + side * 0.08, 2.94, pz, 0.18, 0.08, 0.19, marble)
  }

  // Marble-bracketed gilded flower rail + cascading royal roses strictly below y = 0.90 sill.
  k.box(xFace + side * 0.14, 0.48, cz, 0.24, 0.21, 2.48, marble)
  k.box(xFace + side * 0.14, 0.67, cz, 0.18, 0.035, 2.38, soil)
  k.box(xFace + side * 0.27, 0.5, cz, 0.035, 0.035, 2.58, iron)
  k.box(xFace + side * 0.27, 0.77, cz, 0.035, 0.035, 2.58, gold)
  for (let i = -4; i <= 4; i++) {
    const rz = cz + i * 0.31
    k.box(xFace + side * 0.27, 0.48, rz, 0.03, 0.31, 0.03, iron)
    k.cyl(xFace + side * 0.27, 0.79, rz, 0.024, 0.05, gold, 0.008)
  }
  for (let i = 0; i < 6; i++) {
    const fz = cz - 1.0 + i * 0.4
    const fx = xFace + side * 0.22
    k.box(fx, 0.67, fz, 0.21, 0.1, 0.26, i % 2 ? ivy : brightLeaf, -side * 0.24, (i - 2.5) * 0.14)
    k.cyl(fx + side * 0.04, 0.745, fz, 0.085, 0.075, roses[(i + (side > 0 ? 1 : 0)) % roses.length], 0.085, -side * 0.2)
    k.cyl(fx + side * 0.06, 0.815, fz, 0.036, 0.03, i % 2 ? roseGold : roseWhite, 0.036, -side * 0.2)
  }
}

// 2-stud rear Palladian French window with gilded cornice crest & flower box.
function backWindow(k: Kit, glass: Kit, cx: number) {
  const zFace = back - 0.5
  k.tile(cx, wallBase, back, 2, 1, creamMarble, wallHeight)
  k.box(cx, 0.86, zFace - 0.07, 1.78, 0.13, 0.26, marble)
  k.flat(cx, 0.92, zFace - 0.205, 1.7, 0.032, 0.014, gold)
  for (const t of sides) {
    k.box(cx + t * 0.58, 0.72, zFace - 0.06, 0.12, 0.14, 0.18, marble)
  }
  k.box(cx, 0.99, zFace - 0.015, 1.66, 2.12, 0.12, marble)
  k.box(cx, 1.05, zFace - 0.065, 1.52, 2.0, 0.06, iron)
  glass.box(cx, 1.1, zFace - 0.095, 1.4, 1.9, 0.05, pane)
  k.box(cx, 1.09, zFace - 0.125, 0.056, 1.92, 0.04, gold)
  for (const my of [1.72, 2.38]) {
    k.box(cx, my, zFace - 0.125, 1.42, 0.052, 0.04, gold)
  }
  for (const s of sides) {
    k.flat(cx + s * 0.34, 2.66, zFace - 0.128, 0.058, 0.28, 0.008, glint, -0.52)
  }
  // Stepped marble pedimented window hood with gilded frieze & keystone.
  k.box(cx, 3.11, zFace - 0.07, 1.84, 0.16, 0.24, marble)
  k.flat(cx, 3.21, zFace - 0.195, 1.76, 0.04, 0.015, gold)
  k.box(cx, 3.27, zFace - 0.065, 1.24, 0.09, 0.2, marble)
  k.box(cx, 3.16, zFace - 0.16, 0.14, 0.22, 0.08, gold)

  // Marble flower box neatly tucked below y = 0.86 sill.
  k.box(cx, 0.48, zFace - 0.13, 1.36, 0.22, 0.22, marble)
  k.box(cx, 0.68, zFace - 0.13, 1.26, 0.035, 0.16, soil)
  k.box(cx, 0.69, zFace - 0.25, 1.42, 0.032, 0.032, gold)
  for (let i = 0; i < 4; i++) {
    const fx = cx - 0.45 + i * 0.3
    k.box(fx, 0.69, zFace - 0.18, 0.23, 0.1, 0.19, i % 2 ? ivy : brightLeaf, (i - 1.5) * 0.16, -0.22)
    k.cyl(fx, 0.76, zFace - 0.21, 0.078, 0.068, roses[i % roses.length], 0.078, 0, -0.2)
    k.cyl(fx, 0.82, zFace - 0.22, 0.034, 0.026, i % 2 ? roseGold : roseWhite, 0.034, 0, -0.2)
  }
}

// Freestanding Corinthian marble portico column at (x, z = 2.15), y = 0.04..3.60.
// Plinth width 0.36 at |x| = 1.68 covers |x| ∈ [1.50, 1.86], strictly clear of
// the 3-stud entrance walkway x ∈ [-1.5, 1.5].
function porticoColumn(k: Kit, x: number, z: number) {
  k.box(x, 0.04, z, 0.36, 0.3, 0.36, carvedStone)
  k.box(x, 0.34, z, 0.34, 0.1, 0.34, marble)
  k.cyl(x, 0.44, z, 0.165, 0.07, marble)
  k.cyl(x, 0.51, z, 0.148, 0.05, gold)
  k.cyl(x, 0.56, z, 0.145, 2.56, marble, 0.132)
  // Gilded astragal necking ring & sculpted Corinthian acanthus capital.
  k.cyl(x, 3.12, z, 0.156, 0.06, gold)
  k.cyl(x, 3.18, z, 0.145, 0.18, deepGold, 0.2)
  k.cyl(x, 3.36, z, 0.175, 0.12, gold, 0.22)
  k.box(x, 3.34, z, 0.32, 0.14, 0.32, gold, 0, 0, Math.PI / 4)
  // Square white marble abacus supporting the y = 3.60 portico architrave.
  k.box(x, 3.48, z, 0.36, 0.12, 0.36, marble)
}

// Flush white-and-cream marble floor with embedded royal crimson velvet carpet
// bordered by double gold trim from z = -2.42 (interior hearth) to z = 3.45
// (front entrance), strictly flush at y = 0.033 with zero step or z-fighting.
function royalFloor(k: Kit) {
  // Backing plates showing dark bronze-stone grout lines (y = 0..0.016).
  k.tile(0, 0, -1, boardWidth, 5, darkStone, 0.023)
  k.tile(0, 0, 2.5, boardWidth, 2, darkStone, 0.023)

  // Interior outer columns x = ±2, z = -2..0: full 1×1 marble checkerboard.
  for (const s of sides) {
    for (let z = -2; z <= 0; z++) {
      lay(k, s * 2, z, 1, 1, (s * 2 + z) % 2 === 0 ? marble : marbleSoft)
    }
  }
  // Marble tiles flanking the central 1.20-wide carpet across x = ±1, z = -2..3
  // (|x| ∈ [0.62, 1.487], leaving a crisp 0.02 grout seam beside the carpet).
  for (const s of sides) {
    for (let z = -2; z <= 3; z++) {
      const color = (z + (s > 0 ? 1 : 0)) % 2 === 0 ? marble : creamMarble
      k.flat(s * 1.0535, 0.016, z, 0.867, 0.017, 0.974, color)
    }
  }

  // Royal crimson velvet carpet with double gilded border (x ∈ [-0.60, 0.60],
  // z ∈ [-2.42, 3.45]), every strip flush at y = 0.016..0.033.
  const midZ = 0.515
  const runLen = 5.71
  k.flat(0, 0.016, midZ, 0.7, 0.017, runLen, crimson)
  for (const s of sides) {
    k.flat(s * 0.38, 0.016, midZ, 0.04, 0.017, runLen, gold)
    k.flat(s * 0.46, 0.016, midZ, 0.1, 0.017, runLen, crimsonRich)
    k.flat(s * 0.56, 0.016, midZ, 0.08, 0.017, runLen, gold)
  }
  // Gilded end-cap bars closing both ends of the carpet cleanly.
  k.flat(0, 0.016, 3.41, 1.2, 0.017, 0.08, gold)
  k.flat(0, 0.016, -2.38, 1.2, 0.017, 0.08, gold)
}

// Symmetrical twin royal courtyard fountain pool strictly centered on (±3, 2),
// with marble-and-gold basin, translucent turquoise water, grid-aligned water
// stud, twin lotus overflow bowls and crystalline jet (y ≈ 1.58).
function courtyardFountain(k: Kit, side: number) {
  const fx = side * 3
  const fz = 2
  k.box(fx, 0.04, fz, 0.78, 0.12, 0.78, carvedStone)
  // Hollow marble basin walls (|x| ∈ [2.615, 3.385], clear of ±3.445 side fence).
  k.box(fx, 0.16, fz - 0.3525, 0.77, 0.29, 0.065, marble)
  k.box(fx, 0.16, fz + 0.3525, 0.77, 0.29, 0.065, marble)
  k.box(fx - 0.3525, 0.16, fz, 0.065, 0.29, 0.64, marble)
  k.box(fx + 0.3525, 0.16, fz, 0.065, 0.29, 0.64, marble)
  // Gilded brass rim trim capping the four basin walls.
  k.box(fx, 0.45, fz - 0.3525, 0.77, 0.032, 0.072, gold)
  k.box(fx, 0.45, fz + 0.3525, 0.77, 0.032, 0.072, gold)
  k.box(fx - 0.3525, 0.45, fz, 0.072, 0.032, 0.64, gold)
  k.box(fx + 0.3525, 0.45, fz, 0.072, 0.032, 0.64, gold)
  for (const dx of sides) {
    for (const dz of sides) {
      k.box(fx + dx * 0.335, 0.16, fz + dz * 0.335, 0.1, 0.34, 0.1, marble)
      k.cyl(fx + dx * 0.335, 0.5, fz + dz * 0.335, 0.038, 0.055, gold, 0.016)
    }
  }
  k.box(fx, 0.16, fz, 0.64, 0.08, 0.64, waterBed)
  k.water.box(fx, 0.24, fz, 0.64, 0.14, 0.64, waterBlue)
  k.water.gridStud(fx, 0.37, fz, waterBlue)

  // Sculpted marble & gold pedestal, twin lotus bowls and sparkling water streams.
  k.cyl(fx, 0.24, fz, 0.105, 0.48, marble, 0.08)
  k.cyl(fx, 0.68, fz, 0.095, 0.045, gold)
  k.cyl(fx, 0.72, fz, 0.14, 0.12, marble, 0.27)
  k.cyl(fx, 0.84, fz, 0.285, 0.045, gold)
  k.water.cyl(fx, 0.83, fz, 0.24, 0.068, waterBlue)
  k.cyl(fx, 0.86, fz, 0.065, 0.26, marble, 0.054)
  k.cyl(fx, 1.12, fz, 0.09, 0.09, marble, 0.175)
  k.cyl(fx, 1.21, fz, 0.18, 0.03, gold)
  k.water.cyl(fx, 1.2, fz, 0.14, 0.05, waterFoam)
  k.cyl(fx, 1.23, fz, 0.046, 0.1, gold, 0.018)
  k.water.cyl(fx, 1.32, fz, 0.032, 0.21, waterFoam, 0.014)
  k.water.cyl(fx, 1.52, fz, 0.058, 0.06, waterFoam, 0.02)
  for (const d of sides) {
    k.water.cyl(fx + d * 0.235, 0.38, fz, 0.022, 0.46, waterFoam, 0.016)
    k.water.cyl(fx, 0.38, fz + d * 0.235, 0.022, 0.46, waterFoam, 0.016)
  }
}

// Symmetrical royal front garden across z = 2, 3 (left x = -3..-2, right x = 2..3),
// keeping the central 3-stud promenade x ∈ [-1.5, 1.5] 100% open.
function garden(k: Kit, glass: Kit, palette: HouseRoofPalette) {
  for (const s of sides) {
    // Manicured emerald lawn & crisp white marble promenade curbing.
    k.box(s * 2.5, 0.04, 2.02, 1.78, 0.12, 0.94, lawn)
    k.box(s * 2.86, 0.04, 2.9, 1.06, 0.12, 0.88, lawn)
    k.box(s * 1.56, 0.04, 2.06, 0.08, 0.14, 1.08, marble)
    k.box(s * 1.98, 0.04, 2.56, 0.84, 0.14, 0.08, marble)

    // Royal marble entrance gate pier strictly centered on (±2, 3).
    const gx = s * 2
    const gz = 3
    k.box(gx, 0.04, gz, 0.78, 0.24, 0.78, carvedStone)
    k.box(gx, 0.28, gz, 0.72, 0.1, 0.72, marble)
    k.box(gx, 0.38, gz, 0.58, 1.06, 0.58, marble)
    // Recessed cream panels, gilded waist belt & crimson royal escutcheon.
    k.box(gx, 0.5, gz, 0.62, 0.8, 0.36, creamMarble)
    k.box(gx, 0.5, gz, 0.36, 0.8, 0.62, creamMarble)
    k.box(gx, 0.86, gz, 0.63, 0.045, 0.63, gold)
    k.box(gx, 0.96, gz + 0.31, 0.16, 0.22, 0.024, gold)
    k.box(gx, 1.0, gz + 0.32, 0.1, 0.14, 0.018, crimson)
    k.box(gx, 1.4, gz, 0.62, 0.045, 0.62, gold)
    k.box(gx, 1.445, gz, 0.78, 0.115, 0.78, marble)
    k.box(gx, 1.56, gz, 0.64, 0.06, 0.64, marble)

    // Double-tier gilded royal palace lantern atop each gate pier (y = 1.62..2.26).
    k.box(gx, 1.62, gz, 0.34, 0.06, 0.34, iron)
    k.box(gx, 1.68, gz, 0.28, 0.04, 0.28, gold)
    glass.box(gx, 1.72, gz, 0.24, 0.3, 0.24, lampGlow)
    for (const dx of sides) {
      for (const dz of sides) {
        k.box(gx + dx * 0.12, 1.72, gz + dz * 0.12, 0.032, 0.3, 0.032, gold)
      }
    }
    k.box(gx, 1.86, gz, 0.27, 0.025, 0.27, deepGold)
    k.box(gx, 2.02, gz, 0.36, 0.05, 0.36, gold)
    k.cyl(gx, 2.07, gz, 0.16, 0.08, palette.main, 0.08)
    k.cyl(gx, 2.15, gz, 0.065, 0.05, gold, 0.04)
    k.cyl(gx, 2.2, gz, 0.036, 0.065, gold, 0.008)

    // Front outer corner marble pier at (±3.34, 3.34) with golden orb finial.
    const cx = s * 3.34
    const cz = 3.34
    k.box(cx, 0.04, cz, 0.3, 0.24, 0.3, carvedStone)
    k.box(cx, 0.28, cz, 0.26, 0.6, 0.26, marble)
    k.box(cx, 0.84, cz, 0.28, 0.04, 0.28, gold)
    k.box(cx, 0.88, cz, 0.32, 0.08, 0.32, marble)
    k.cyl(cx, 0.96, cz, 0.085, 0.075, gold, 0.085)
    k.cyl(cx, 1.035, cz, 0.085, 0.05, gold, 0.035)
    k.cyl(cx, 1.085, cz, 0.03, 0.055, gold, 0.008)

    // Low marble curb wall + gilded spearhead wrought-iron front fence (z = 3.42).
    const fx = s * 2.79
    k.box(fx, 0.04, 3.42, 0.8, 0.26, 0.12, carvedStone)
    k.box(fx, 0.3, 3.42, 0.8, 0.05, 0.14, marble)
    k.box(fx, 0.44, 3.42, 0.8, 0.035, 0.035, iron)
    k.box(fx, 0.77, 3.42, 0.8, 0.035, 0.035, gold)
    for (let i = 0; i < 4; i++) {
      const px = s * (2.49 + i * 0.2)
      k.box(px, 0.35, 3.42, 0.034, 0.44, 0.034, iron)
      k.cyl(px, 0.79, 3.42, 0.032, 0.095, gold, 0.008)
    }

    // Side garden marble curb + gilded spearhead fence along x = ±3.445.
    const sx = s * 3.445
    k.box(sx, 0.04, 2.355, 0.1, 0.26, 1.67, carvedStone)
    k.box(sx, 0.3, 2.355, 0.11, 0.05, 1.67, marble)
    k.box(sx, 0.44, 2.355, 0.035, 0.035, 1.67, iron)
    k.box(sx, 0.77, 2.355, 0.035, 0.035, 1.67, gold)
    for (let i = 0; i < 7; i++) {
      const pz = 1.64 + i * 0.24
      k.box(sx, 0.35, pz, 0.034, 0.44, 0.034, iron)
      k.cyl(sx, 0.79, pz, 0.032, 0.095, gold, 0.008)
    }

    // Twin mirrored courtyard fountain pools strictly centered on (±3, 2).
    courtyardFountain(k, s)

    // Inner formal rose & topiary planter at (±2.24, 2.06) (|x| ∈ [1.97, 2.51]),
    // clear of both the ±1.68 column plinth (1.86) and the ±3 fountain (2.61).
    const ix = s * 2.24
    const iz = 2.06
    k.box(ix, 0.16, iz, 0.54, 0.18, 0.54, marble)
    k.box(ix, 0.34, iz, 0.56, 0.035, 0.56, gold)
    k.box(ix, 0.34, iz, 0.44, 0.04, 0.44, soil)
    // Clipped central emerald ball topiary + corner crimson/gold/white roses (y ≤ 0.84).
    k.cyl(ix, 0.38, iz, 0.048, 0.18, ebony)
    k.cyl(ix, 0.54, iz, 0.145, 0.15, cypress, 0.16)
    k.cyl(ix, 0.69, iz, 0.16, 0.12, brightLeaf, 0.075)
    k.cyl(ix, 0.81, iz, 0.03, 0.045, gold, 0.01)
    roseCluster(k, ix, 0.38, iz, [
      [-0.16, 0.08, -0.15, 0],
      [0.16, 0.08, -0.15, 1],
      [-0.16, 0.08, 0.15, 2],
      [0.16, 0.08, 0.15, 0],
    ])

    // Front corner formal royal rose bed at (±2.88, 2.86) (|x| ∈ [2.54, 3.22],
    // z ∈ [2.57, 3.15]), framed in gold-trimmed white marble curbing.
    const rx = s * 2.88
    const rz = 2.86
    k.box(rx, 0.16, rz, 0.68, 0.19, 0.58, marble)
    k.box(rx, 0.35, rz, 0.7, 0.032, 0.6, gold)
    k.box(rx, 0.35, rz, 0.56, 0.045, 0.46, soil)
    roseCluster(k, rx, 0.4, rz, [
      [-0.18, 0.14, -0.11, 0],
      [0.18, 0.13, -0.11, 1],
      [-0.15, 0.15, 0.12, 2],
      [0.16, 0.16, 0.11, 0],
      [0, 0.22, 0.01, 1],
    ])
  }
}

// Palladian portico entablature (y = 3.60..3.98) and classical triangular
// pediment with gilded sunburst emblem and apex flame finial (y = 3.98..5.04),
// solidly borne by the two freestanding Corinthian columns at (±1.68, 2.15).
function porticoPediment(k: Kit, palette: HouseRoofPalette) {
  // Architrave, cream frieze, gilded molding & projecting cornice (y = 3.60..3.98).
  k.box(0, lintel, 1.93, 3.84, 0.16, 0.86, marble)
  k.box(0, lintel + 0.16, 1.94, 3.92, 0.12, 0.88, creamMarble)
  k.box(0, lintel + 0.19, 2.39, 3.94, 0.055, 0.024, gold)
  for (const s of sides) {
    k.box(s * 1.965, lintel + 0.19, 1.94, 0.024, 0.055, 0.88, gold)
  }
  // Fine dentil row tucked beneath the portico cornice lip.
  for (let i = -8; i <= 8; i++) {
    k.box(i * 0.22, lintel + 0.24, 2.395, 0.09, 0.045, 0.045, marble)
  }
  k.box(0, lintel + 0.28, 1.95, 4.1, 0.1, 0.9, marble)

  // Recessed warm cream marble front tympanum, verdigris pitched gable core
  // and solid cream-marble rear closing gable wall (z ∈ [1.51, 1.63]) sealing
  // the pediment cavity cleanly against the z = 1.50 roof terrace front edge.
  const pedBase = 3.98
  const layers = 12
  const pedH = 0.66
  const slopeRatio = 2.02 / 0.68
  k.box(0, pedBase, 1.56, 3.96, 0.08, 0.12, marble)
  for (let i = 0; i < layers; i++) {
    const t = i / layers
    const ly = pedBase + t * pedH
    const lh = pedH / layers + 0.008
    const halfSpan = Math.max(0.08, (4.66 - (ly + lh * 0.5)) * slopeRatio)
    const tympW = Math.max(0.16, halfSpan * 1.84)
    const backW = Math.max(0.16, halfSpan * 1.98)
    k.box(0, ly, 2.24, tympW, lh, 0.14, creamMarble)
    k.box(0, ly, 1.9, backW, lh, 0.58, i % 2 === 0 ? palette.main : palette.light)
    k.box(0, ly, 1.57, backW, lh, 0.12, creamMarble)
  }

  // Two crisp sloped white marble raking cornices + gilded soffit + roof caps.
  const slopeAngle = Math.atan2(0.68, 2.02)
  const slopeLen = Math.hypot(2.02, 0.68) + 0.12
  for (const s of sides) {
    const rz = -s * slopeAngle
    k.box(s * 1.02, 4.32 - 0.055, 1.955, slopeLen, 0.11, 0.91, marble, rz)
    k.box(s * 1.02, 4.26 - 0.02, 2.385, slopeLen - 0.06, 0.04, 0.03, gold, rz)
    k.box(s * 1.02, 4.4 - 0.03, 1.9, slopeLen - 0.04, 0.06, 0.76, palette.light, rz)
  }
  // Gilded ridge cap running back from the pediment apex to z = 1.51.
  k.box(0, 4.65, 1.91, 0.16, 0.06, 0.8, gold)

  // Gilded sunburst emblem centered in the pediment tympanum (x = 0, y = 4.24, z = 2.33).
  k.cyl(0, 4.215, 2.32, 0.145, 0.05, gold, 0.145, 0, Math.PI / 2)
  k.cyl(0, 4.22, 2.34, 0.075, 0.04, crimson, 0.075, 0, Math.PI / 2)
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4
    const rx = Math.cos(a) * 0.22
    const ry = 4.24 + Math.sin(a) * 0.17
    k.box(rx, ry - 0.02, 2.325, 0.16, 0.036, 0.028, gold, a)
  }

  // Apex gilded flame urn acroterion + twin corner gold finials.
  k.box(0, 4.68, 2.26, 0.24, 0.07, 0.24, marble)
  k.cyl(0, 4.75, 2.26, 0.085, 0.07, deepGold, 0.05)
  k.cyl(0, 4.82, 2.26, 0.06, 0.11, gold, 0.115)
  k.cyl(0, 4.93, 2.26, 0.07, 0.12, gold, 0.012)
  for (const s of sides) {
    k.box(s * 1.98, 4.02, 2.28, 0.16, 0.06, 0.16, marble)
    k.cyl(s * 1.98, 4.08, 2.28, 0.06, 0.14, gold, 0.014)
  }
}

function shell(k: Kit, glass: Kit, palette: HouseRoofPalette) {
  royalFloor(k)

  // Whole-stud carved stone perimeter footings (y = 0.04..0.42).
  footing(k, 0, back, boardWidth, 1)
  k.tile(0, wallBase, back, 1, 1, creamMarble, wallHeight)

  // Central rear decorative marble pilaster with gilded royal medallion at (0, -3).
  k.box(0, wallBase, back - 0.51, 0.54, 0.16, 0.14, marble)
  k.box(0, wallBase + 0.16, back - 0.505, 0.44, wallHeight - 0.36, 0.11, marble)
  k.box(0, 1.54, back - 0.565, 0.2, 0.96, 0.03, gold)
  k.box(0, 1.72, back - 0.58, 0.12, 0.6, 0.02, crimson)
  k.box(0, lintel - 0.24, back - 0.51, 0.48, 0.045, 0.13, gold)
  k.box(0, lintel - 0.195, back - 0.515, 0.56, 0.195, 0.16, marble)

  // Interior palace ebony-and-gold baseboards & grand dual-column marble fireplace
  // with glowing candle hearth and gilded Versailles portrait on the rear wall.
  k.box(0, 0.04, -2.465, 4.94, 0.22, 0.05, ebony)
  k.box(0, 0.24, -2.46, 4.94, 0.032, 0.06, gold)
  // Marble hearth plinth & twin flanking mini-columns.
  k.box(0, 0.04, -2.38, 1.66, 0.12, 0.22, marble)
  k.flat(0, 0.09, -2.265, 1.6, 0.032, 0.014, gold)
  k.box(0, 0.16, -2.43, 1.48, 1.1, 0.12, marble)
  k.box(0, 0.16, -2.37, 0.82, 0.78, 0.04, darkStone)
  k.box(0, 0.2, -2.35, 0.52, 0.08, 0.04, gold)
  glass.box(0, 0.28, -2.355, 0.36, 0.2, 0.07, lampGlow)
  for (const s of sides) {
    k.cyl(s * 0.56, 0.16, -2.33, 0.078, 0.06, gold)
    k.cyl(s * 0.56, 0.22, -2.33, 0.068, 0.9, marble, 0.062)
    k.cyl(s * 0.56, 1.12, -2.33, 0.085, 0.12, gold, 0.105)
    // Miniature golden mantel candlesticks.
    k.cyl(s * 0.66, 1.42, -2.33, 0.045, 0.16, gold, 0.025)
    k.cyl(s * 0.66, 1.58, -2.33, 0.022, 0.09, marble)
  }
  // Carved marble mantelshelf + gilded frieze.
  k.box(0, 1.26, -2.37, 1.72, 0.16, 0.24, marble)
  k.flat(0, 1.33, -2.245, 1.62, 0.036, 0.014, gold)
  // Grand gilded royal palace portrait/mirror frame above the mantel.
  k.box(0, 1.54, -2.43, 1.18, 1.32, 0.08, gold)
  k.box(0, 1.61, -2.41, 1.02, 1.18, 0.06, deepGold)
  k.box(0, 1.68, -2.39, 0.88, 1.04, 0.04, crimson)
  k.cyl(0, 2.183, -2.365, 0.16, 0.035, gold, 0.16, 0, Math.PI / 2)
  k.box(0, 2.86, -2.42, 0.56, 0.12, 0.09, gold)
  k.cyl(0, 2.98, -2.42, 0.09, 0.12, gold, 0.018)

  // Continuous rear plinth cap molding with gold accent.
  k.box(0, 0.37, back - 0.51, boardWidth + 0.06, 0.06, 0.08, marble)
  k.flat(0, 0.415, back - 0.552, boardWidth + 0.02, 0.024, 0.012, gold)

  for (const s of sides) {
    const x = s * edge
    footing(k, x, -1, 1, 3)
    footing(k, s * 2.5, frontWall, 2, 1)

    // Single whole-stud 2×1 front flank wall tile (x = ±2, ±3, z = 1) so the
    // x = ±2.42 window sits on continuous seamless cream marble masonry.
    k.tile(s * 2.5, wallBase, frontWall, 2, 1, creamMarble, wallHeight)

    // Exterior plinth cap ledges along side and front flank walls.
    k.box(s * (edge + 0.51), 0.37, -1, 0.08, 0.06, 5.06, marble)
    k.flat(s * (edge + 0.552), 0.415, -1, 0.012, 0.024, 5.02, gold)
    k.box(s * 2.535, 0.37, villaPalaceDoorZ + 0.01, 1.99, 0.06, 0.08, marble)

    // Interior ebony-and-gold baseboards on side & front flank walls (clear of doors).
    k.box(s * 2.465, 0.04, -1, 0.05, 0.22, 2.94, ebony)
    k.box(s * 2.46, 0.24, -1, 0.06, 0.032, 2.94, gold)
    k.box(s * 2.02, 0.04, 0.475, 0.92, 0.22, 0.05, ebony)
    k.box(s * 2.02, 0.24, 0.47, 0.92, 0.032, 0.06, gold)

    // Four building corners (±3, -3) and (±3, 1): white marble quoin pilasters
    // (front span ≤ 0.58 → |x| ≥ 2.92, leaving 0.18 clear from ±2.42 window hood).
    for (const end of [back, frontWall]) {
      if (end === back) k.tile(x, wallBase, end, 1, 1, creamMarble, wallHeight)
      const zFace = end === frontWall ? 1.48 : -3.48
      const zEdge = end === frontWall ? 1.5 : -3.5
      const zSign = end === frontWall ? -1 : 1
      k.box(s * (edge + 0.5 - 0.3), wallBase, zFace, 0.58, 0.16, 0.14, marble)
      k.box(s * (edge + 0.48), wallBase, zEdge + zSign * 0.3, 0.14, 0.16, 0.58, marble)
      for (let i = 0; i < 5; i++) {
        const qy = wallBase + 0.18 + i * 0.56
        const span = i % 2 ? 0.58 : 0.44
        const zCorner = zEdge + zSign * (span / 2)
        k.box(s * (edge + 0.5 - span / 2), qy, zFace, span - 0.02, 0.52, 0.13, marble)
        k.box(s * (edge + 0.48), qy, zCorner, 0.13, 0.52, span - 0.02, marble)
      }
      k.box(s * (edge + 0.5 - 0.3), lintel - 0.22, zFace, 0.58, 0.045, 0.15, gold)
      k.box(s * (edge + 0.48), lintel - 0.22, zEdge + zSign * 0.3, 0.15, 0.045, 0.58, gold)
      k.box(s * (edge + 0.5 - 0.31), lintel - 0.175, zFace, 0.62, 0.175, 0.16, marble)
      k.box(s * (edge + 0.48), lintel - 0.175, zEdge + zSign * 0.31, 0.16, 0.175, 0.62, marble)
    }

    frontWindow(k, glass, s)
    sideWindow(k, glass, s)
    backWindow(k, glass, s * 1.5)

    // Engaged Corinthian wall pilaster at (±1.68, z = 1.54), strictly outside [-1.5, 1.5].
    const px = s * 1.68
    k.box(px, 0.04, 1.54, 0.32, 0.38, 0.14, carvedStone)
    k.box(px, wallBase, 1.54, 0.28, 0.12, 0.13, marble)
    k.box(px, wallBase + 0.12, 1.535, 0.24, wallHeight - 0.52, 0.12, marble)
    k.flat(px, wallBase + 0.24, 1.6, 0.08, wallHeight - 0.72, 0.012, creamMarble)
    k.box(px, 3.16, 1.54, 0.28, 0.055, 0.15, gold)
    k.box(px, 3.215, 1.545, 0.32, 0.265, 0.16, deepGold)
    k.box(px, 3.32, 1.55, 0.34, 0.12, 0.17, gold)
    k.box(px, 3.48, 1.55, 0.36, 0.12, 0.18, marble)

    // Pair of gilded royal palace wall sconce lanterns at (±1.68, z = 1.72, y = 2.40..2.94),
    // cleanly separated from the freestanding column at z = 2.15 (front 1.79 vs column back 1.98).
    k.box(px, 2.4, 1.61, 0.1, 0.3, 0.06, iron)
    k.box(px, 2.44, 1.67, 0.055, 0.06, 0.12, gold)
    k.box(px, 2.4, 1.72, 0.19, 0.06, 0.19, gold)
    glass.box(px, 2.46, 1.72, 0.14, 0.24, 0.14, lampGlow)
    for (const dx of sides) {
      for (const dz of sides) {
        k.box(px + dx * 0.072, 2.46, 1.72 + dz * 0.072, 0.022, 0.24, 0.022, gold)
      }
    }
    k.box(px, 2.7, 1.72, 0.22, 0.055, 0.22, iron)
    k.cyl(px, 2.755, 1.72, 0.095, 0.075, palette.main, 0.045)
    k.cyl(px, 2.83, 1.72, 0.036, 0.08, gold, 0.008)

    // Freestanding Corinthian marble portico column at (±1.68, z = 2.15).
    porticoColumn(k, px, 2.15)

    // Side cornice beams along x = ±3, z = -2..0.
    k.tile(x, lintel, -1, 1, 3, marble, 0.44)
  }

  // Front & rear cornice beams + light-tight attic ceiling plate.
  k.tile(0, lintel, back, boardWidth, 1, marble, 0.44)
  k.tile(0, lintel, frontWall, boardWidth, 1, marble, 0.44)
  k.tile(0, lintel + 0.2, -1, 5, 3, palette.dark, 0.24)

  // Continuous projecting royal cornice molding, gilded frieze & fine dentils on all 4 facades.
  for (const zEdge of [back - 0.53, frontWall + 0.53]) {
    k.box(0, lintel + 0.14, zEdge, boardWidth + 0.08, 0.06, 0.06, gold)
    k.box(0, lintel + 0.3, zEdge, boardWidth + 0.18, 0.14, 0.12, marble)
    const dentilZ = zEdge + (zEdge > 0 ? 0.02 : -0.02)
    for (let i = -14; i <= 14; i++) {
      if (zEdge > 0 && Math.abs(i * 0.24) < 2.04) continue
      k.box(i * 0.24, lintel + 0.24, dentilZ, 0.09, 0.05, 0.05, marble)
    }
  }
  for (const s of sides) {
    const xEdge = s * (edge + 0.53)
    k.box(xEdge, lintel + 0.14, -1, 0.06, 0.06, 5.08, gold)
    k.box(xEdge, lintel + 0.3, -1, 0.12, 0.14, 5.18, marble)
    for (let i = -9; i <= 9; i++) {
      k.box(xEdge + s * 0.02, lintel + 0.24, -1 + i * 0.25, 0.05, 0.05, 0.09, marble)
    }
  }

  porticoPediment(k, palette)
}

// Corner marble pedestal pier topped with a royal twin-handled gilded urn.
function cornerUrnPier(k: Kit, x: number, z: number, baseY: number) {
  k.box(x, baseY, z, 0.44, 0.42, 0.44, marble)
  k.box(x, baseY + 0.34, z, 0.46, 0.04, 0.46, gold)
  k.box(x, baseY + 0.42, z, 0.5, 0.06, 0.5, marble)
  // Sculpted classical gilded chalice / urn (y = baseY + 0.48..baseY + 0.86).
  k.cyl(x, baseY + 0.48, z, 0.115, 0.065, deepGold, 0.068)
  k.cyl(x, baseY + 0.545, z, 0.075, 0.11, gold, 0.155)
  k.cyl(x, baseY + 0.655, z, 0.155, 0.07, deepGold, 0.115)
  for (const s of sides) {
    k.box(x + s * 0.155, baseY + 0.58, z, 0.05, 0.12, 0.036, gold)
  }
  k.cyl(x, baseY + 0.725, z, 0.065, 0.135, gold, 0.012)
}

// Turned white marble balustrade segment along X or Z (y = baseY..baseY + 0.38).
function balustradeRun(
  k: Kit,
  x: number,
  z: number,
  length: number,
  alongZ: boolean,
  baseY: number,
) {
  const count = Math.max(2, Math.round(length / 0.32))
  k.box(x, baseY, z, alongZ ? 0.14 : length, 0.07, alongZ ? length : 0.14, marble)
  k.box(x, baseY + 0.3, z, alongZ ? 0.16 : length, 0.08, alongZ ? length : 0.16, marble)
  k.flat(x, baseY + 0.36, z, alongZ ? 0.168 : length - 0.02, 0.024, alongZ ? length - 0.02 : 0.168, gold)
  for (let i = 0; i < count; i++) {
    const offset = -length / 2 + ((i + 0.5) * length) / count
    const bx = alongZ ? x : x + offset
    const bz = alongZ ? z + offset : z
    k.cyl(bx, baseY + 0.07, bz, 0.048, 0.23, marble)
    k.cyl(bx, baseY + 0.14, bz, 0.068, 0.09, marble)
  }
}

// Royal marble balustrade terrace, 6 grid-aligned deck studs, 3×3 dome plinth,
// 8-column illuminated clerestory drum, ribbed verdigris copper dome and
// glowing gilded cupola spire (y = 4.04..7.13).
function royalDomeRoof(k: Kit, glass: Kit, palette: HouseRoofPalette) {
  const cz = -1
  const deckY = 4.04
  const railY = 4.2

  // 7×5 roof terrace deck (top y = 4.193).
  k.tile(0, deckY, cz, boardWidth, 5, palette.dark, 0.16)

  // Four corner marble piers with royal gilded urns at (±3.24, -3.24) & (±3.24, 1.24).
  for (const s of sides) {
    cornerUrnPier(k, s * 3.24, -3.24, railY)
    cornerUrnPier(k, s * 3.24, 1.24, railY)
  }

  // Rear marble balustrade (z = -3.34) with intermediate piers & central gold crest.
  balustradeRun(k, -2.085, -3.34, 1.87, false, railY)
  balustradeRun(k, 0, -3.34, 1.7, false, railY)
  balustradeRun(k, 2.085, -3.34, 1.87, false, railY)
  for (const s of sides) {
    k.box(s * 1.0, railY, -3.32, 0.3, 0.42, 0.28, marble)
    k.box(s * 1.0, railY + 0.38, -3.32, 0.34, 0.05, 0.32, gold)
  }
  k.box(0, railY + 0.38, -3.34, 0.44, 0.14, 0.12, gold)
  k.cyl(0, railY + 0.52, -3.34, 0.075, 0.1, gold, 0.014)

  // Side marble balustrades (x = ±3.34) with intermediate piers.
  for (const s of sides) {
    const sx = s * 3.34
    balustradeRun(k, sx, -2.585, 0.87, true, railY)
    balustradeRun(k, sx, -1.0, 1.7, true, railY)
    balustradeRun(k, sx, 0.585, 0.87, true, railY)
    for (const pz of [-2.0, 0.0]) {
      k.box(s * 3.32, railY, pz, 0.28, 0.42, 0.3, marble)
      k.box(s * 3.32, railY + 0.38, pz, 0.32, 0.05, 0.34, gold)
    }
    // Front terrace marble balustrade flanks clear of the portico pediment (|x| ∈ [2.18, 3.02]),
    // anchored cleanly to end piers at (±2.06, 1.32).
    k.box(s * 2.06, railY, 1.32, 0.24, 0.42, 0.24, marble)
    k.box(s * 2.06, railY + 0.38, 1.32, 0.28, 0.05, 0.28, gold)
    balustradeRun(k, s * 2.6, 1.34, 0.84, false, railY)
  }

  // Six wide-open symmetrical integer-grid terrace studs on the left & right roof
  // decks, well clear of both the 3×3 dome plinth (|x| ≤ 1.50) and side balustrades (|x| ≥ 3.26).
  for (const s of sides) {
    for (const sz of [-2, -1, 0]) {
      k.gridStud(s * 2, deckY + 0.15, sz, palette.dark)
    }
  }

  // Central 3×3 white marble dome plinth strictly aligned to (0, -1), x ∈ [-1.5, 1.5], z ∈ [-2.5, 0.5].
  const plinthY = 4.2
  k.tile(0, plinthY, cz, 3, 3, marble, 0.24)
  for (const dz of [-1.495, 1.495]) {
    k.flat(0, plinthY + 0.17, cz + dz, 2.94, 0.04, 0.018, gold)
  }
  for (const dx of [-1.495, 1.495]) {
    k.flat(dx, plinthY + 0.17, cz, 0.018, 0.04, 2.94, gold)
  }
  // Four gilded Baroque corner orb finials framing the square dome plinth.
  for (const dx of sides) {
    for (const dz of sides) {
      const fx = dx * 1.34
      const fz = cz + dz * 1.34
      k.box(fx, 4.44, fz, 0.22, 0.12, 0.22, marble)
      k.cyl(fx, 4.56, fz, 0.075, 0.07, gold, 0.075)
      k.cyl(fx, 4.63, fz, 0.075, 0.045, gold, 0.025)
      k.cyl(fx, 4.675, fz, 0.026, 0.06, gold, 0.008)
    }
  }

  // Circular white marble illuminated clerestory drum (y = 4.44..5.28, center (0, -1)).
  k.cyl(0, 4.44, cz, 1.36, 0.08, marble)
  k.cyl(0, 4.52, cz, 1.34, 0.04, gold)
  k.cyl(0, 4.52, cz, 1.24, 0.64, marble)
  k.cyl(0, 4.62, cz, 1.255, 0.46, creamMarble)

  // 8 slender white marble colonnettes with gilded capitals at octant offsets (22.5° + i×45°).
  for (let i = 0; i < 8; i++) {
    const a = Math.PI / 8 + (i * Math.PI) / 4
    const cx = Math.sin(a) * 1.32
    const pz = cz + Math.cos(a) * 1.32
    k.cyl(cx, 4.54, pz, 0.074, 0.045, gold)
    k.cyl(cx, 4.585, pz, 0.056, 0.44, marble, 0.052)
    k.cyl(cx, 5.025, pz, 0.072, 0.045, gold)
    k.cyl(cx, 5.07, pz, 0.062, 0.075, deepGold, 0.088)
  }

  // 4 cardinal + 4 diagonal glowing clerestory windows (strictly glass.box for lawnLamp).
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4
    const isCardinal = i % 2 === 0
    const wx = Math.sin(a) * 1.25
    const wz = cz + Math.cos(a) * 1.25
    const fw = isCardinal ? 0.62 : 0.42
    const fh = isCardinal ? 0.46 : 0.38
    const fy = isCardinal ? 4.62 : 4.66
    k.box(wx, fy, wz, fw, fh, 0.08, gold, 0, 0, a)
    glass.box(wx + Math.sin(a) * 0.015, fy + 0.04, wz + Math.cos(a) * 0.015, fw - 0.1, fh - 0.08, 0.075, pane, 0, 0, a)
    k.box(wx + Math.sin(a) * 0.042, fy + 0.03, wz + Math.cos(a) * 0.042, 0.036, fh - 0.06, 0.032, gold, 0, 0, a)
    k.box(wx + Math.sin(a) * 0.042, fy + fh / 2 - 0.018, wz + Math.cos(a) * 0.042, fw - 0.08, 0.036, 0.032, gold, 0, 0, a)
  }

  // Drum projecting marble cornice & gleaming golden ring (y = 5.14..5.28).
  k.cyl(0, 5.14, cz, 1.4, 0.09, marble)
  k.cyl(0, 5.23, cz, 1.42, 0.05, gold)

  // Smoothly tapered 6-tier royal dome (y = 5.28..6.42).
  const domeTiers: [number, number, number, number, number][] = [
    [5.28, 5.4, 1.38, 1.34, palette.dark],
    [5.4, 5.6, 1.34, 1.22, palette.main],
    [5.6, 5.82, 1.22, 1.02, palette.light],
    [5.82, 6.04, 1.02, 0.76, palette.main],
    [6.04, 6.24, 0.76, 0.48, palette.light],
    [6.24, 6.42, 0.48, 0.28, palette.dark],
  ]
  for (const [y0, y1, r0, r1, color] of domeTiers) {
    k.cyl(0, y0, cz, r0, y1 - y0, color, r1)
  }
  k.cyl(0, 5.28, cz, 1.39, 0.035, gold)
  k.cyl(0, 6.38, cz, 0.34, 0.045, gold)

  // 8 curved segmented gilded ribs following the dome profile every 45°.
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4
    // Ornamental gold finial bead anchoring each rib at the drum cornice.
    k.cyl(Math.sin(a) * 1.38, 5.28, cz + Math.cos(a) * 1.38, 0.05, 0.1, gold, 0.018)
    for (const [y0, y1, r0, r1] of domeTiers) {
      const rm = (r0 + r1) / 2 + 0.028
      const ym = (y0 + y1) / 2
      const len = Math.hypot(r0 - r1, y1 - y0) + 0.025
      const tilt = Math.atan2(r0 - r1, y1 - y0)
      k.box(Math.sin(a) * rm, ym - len / 2, cz + Math.cos(a) * rm, 0.068, len, 0.064, gold, 0, -tilt, a)
    }
  }

  // Illuminated gilded cupola lantern & royal spire finial (y = 6.42..7.13).
  k.cyl(0, 6.42, cz, 0.3, 0.07, marble)
  k.cyl(0, 6.49, cz, 0.28, 0.03, gold)
  glass.box(0, 6.52, cz, 0.24, 0.22, 0.24, pane)
  for (const dx of sides) {
    for (const dz of sides) {
      k.cyl(dx * 0.145, 6.5, cz + dz * 0.145, 0.028, 0.25, gold)
    }
  }
  k.cyl(0, 6.74, cz, 0.285, 0.045, gold)
  k.cyl(0, 6.785, cz, 0.24, 0.1, palette.main, 0.09)
  k.cyl(0, 6.885, cz, 0.075, 0.04, deepGold)
  k.cyl(0, 6.925, cz, 0.088, 0.055, gold, 0.088)
  k.cyl(0, 6.98, cz, 0.088, 0.045, gold, 0.036)
  k.cyl(0, 7.01, cz, 0.028, 0.12, gold, 0.006)
}

// Both royal ebony-and-gold double door leaves swing inward 90° into the palace
// foyer. Every leaf component sits strictly on the local +Z side of its hinge
// axis (x = ±1.5, z = 1.5) so opening clears jambs, pilasters, columns and hall.
function doorLeaf(side: number, view: LampView) {
  const k = new Kit()
  const glass = new Kit()
  const inward = -side
  const center = (inward * half) / 2
  const leafW = half - 0.024

  // Main royal ebony leaf body (y = 0.04..3.55).
  k.box(center, 0.04, 0.027, leafW, lintel - 0.09, 0.05, ebony)
  // Prominent gilded perimeter frame, wide brass kickplate & molding rails.
  k.box(center, 0.06, 0.054, leafW - 0.06, 0.26, 0.014, gold)
  for (const y of [1.18, 3.38]) {
    k.box(center, y, 0.054, leafW - 0.08, 0.08, 0.014, gold)
  }
  for (const t of sides) {
    k.box(center + t * (leafW / 2 - 0.055), 0.32, 0.054, 0.055, 3.1, 0.014, gold)
  }

  // Lower double-framed gilded diamond-relief royal panel (y = 0.36..1.14).
  k.box(center, 0.36, 0.054, leafW - 0.22, 0.76, 0.012, gold)
  k.box(center, 0.41, 0.062, leafW - 0.32, 0.66, 0.012, ebonyDeep)
  k.box(center, 0.48, 0.068, leafW - 0.46, 0.52, 0.01, deepGold)
  k.box(center, 0.52, 0.074, leafW - 0.54, 0.44, 0.01, ebony)
  k.box(center, 0.63, 0.08, 0.22, 0.22, 0.012, gold, Math.PI / 4)
  k.box(center, 0.685, 0.086, 0.11, 0.11, 0.01, crimson, Math.PI / 4)

  // Upper grand 6-pane French glass window (strictly glass.box for lawnLamp).
  k.box(center, 1.3, 0.054, leafW - 0.2, 2.0, 0.014, gold)
  k.box(center, 1.35, 0.06, leafW - 0.3, 1.9, 0.012, marble)
  glass.box(center, 1.39, 0.066, leafW - 0.38, 1.82, 0.012, pane)
  // Fine gilded muntins dividing the window into 6 crisp royal panes.
  k.flat(center, 1.39, 0.075, 0.05, 1.82, 0.012, gold)
  for (const y of [1.98, 2.58]) {
    k.flat(center, y, 0.075, leafW - 0.36, 0.05, 0.012, gold)
  }
  k.flat(center - inward * 0.26, 2.8, 0.076, 0.05, 0.26, 0.008, glint, -0.52)

  // Gilded brass hinges on the pivot axis & elongated royal palace door pulls.
  for (const y of [0.46, 1.72, 2.94]) {
    k.cyl(0, y, 0, 0.065, 0.34, gold)
  }
  const hx = inward * 1.28
  k.box(hx, 1.3, 0.056, 0.12, 0.74, 0.014, gold)
  for (const y of [1.44, 1.9]) {
    k.cyl(hx, y, 0.068, 0.036, 0.026, gold, 0.036, 0, Math.PI / 2)
  }
  k.box(hx, 1.42, 0.084, 0.048, 0.52, 0.018, gold)

  const leaf = k.build()
  lawnLamp(leaf, glass, view)
  leaf.name = side < 0 ? 'villa-palace-door-left' : 'villa-palace-door-right'
  leaf.userData.motion = true
  leaf.position.set(side * half, 0, villaPalaceDoorZ)
  return leaf
}

export function villaPalace(view: LampView = 'map', roofColor?: HouseRoofColorId) {
  const palette = resolveHouseRoofPalette('villaPalace', roofColor)
  const k = new Kit()
  const glass = new Kit()
  shell(k, glass, palette)
  garden(k, glass, palette)
  royalDomeRoof(k, glass, palette)
  const root = new Group()
  const left = doorLeaf(-1, view)
  const right = doorLeaf(1, view)
  root.add(k.build(), left, right)
  lawnLamp(root, glass, view)
  function setDoorOpen(fraction: number) {
    const angle = Math.max(0, Math.min(1, fraction)) * Math.PI / 2
    left.rotation.y = angle
    right.rotation.y = -angle
  }
  return { root, setDoorOpen, dispose: () => release(root) }
}
