import { Group } from 'three'
import { resolveHouseRoofPalette, type HouseRoofColorId, type HouseRoofPalette } from '../game/house-catalog.ts'
import { Kit, release } from './bricks'
import { lawnLamp, type LampView } from './line-light'
import { boardEdge as edge, boardWidth } from './plot-grid'

// Board space, +Z towards the street. A luxury single-storey French-style
// garden villa on a 7×7 plot: 7×5 champagne-marble residence (z = -3..1) with
// a steep Mansard slate roof, dormer and gilded cresting, plus a 7×2 formal
// front garden (z = 2..3) featuring marble gate piers, a tiered fountain pool,
// a sculpted spiral topiary and rose beds flanking a flush 3-stud promenade.
export const villaLuxuryDoorWidth = 3
export const villaLuxuryDoorHeight = 3.6
export const villaLuxuryDoorZ = 1.5
export const villaLuxuryOutsideZ = 4.5
export const villaLuxuryInsideZ = -1

const lintel = villaLuxuryDoorHeight
const half = villaLuxuryDoorWidth / 2
const back = -edge
const frontWall = 1
const wallBase = 0.42
const wallHeight = lintel - wallBase
const sides = [-1, 1]

// Luxury champagne marble, carved white stone, French slate, gilded brass,
// wrought iron, rich mahogany and formal garden foliage/roses.
const champagne = 0xfff8ea
const marble = 0xfffef7
const marbleSoft = 0xe8dfd0
const carvedStone = 0xc9c1b2
const darkStone = 0x4e5968
const slateDark = 0x223042
const gold = 0xf5be3b
const iron = 0x24303e
const mahogany = 0x5e2c1c
const mahoganyDeep = 0x451e12
const cypress = 0x1e6b47
const ivy = 0x3f9e49
const brightLeaf = 0x68c443
const lawn = 0x4da64c
const soil = 0x5a3e2c
const roseRed = 0xd93848
const rosePink = 0xf47ca2
const goldFlower = 0xffc940
const creamFlower = 0xfff5dc
const roses = [roseRed, rosePink, goldFlower, creamFlower]
const waterBlue = 0x27b5e8
const waterFoam = 0x9cf0ff
const waterBed = 0x55a8c4
const pane = 0x3a96cc
const glint = 0xb8e6fa
const lampGlow = 0xfff0c2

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
    k.cyl(fx, baseY - 0.02, fz, 0.045, dy + 0.05, cypress)
    k.box(fx, fy - 0.05, fz, 0.24, 0.13, 0.24, i % 2 ? ivy : brightLeaf, (i - 1.5) * 0.22, (i % 2 ? 1 : -1) * 0.16)
    k.cyl(fx, fy + 0.06, fz, 0.11, 0.095, roses[colorIdx % roses.length])
    k.cyl(fx, fy + 0.155, fz, 0.046, 0.038, colorIdx % 2 ? goldFlower : creamFlower)
  }
}

// Tall French viewing window on the front wall (x = ±2, z = 1), well clear of
// the doorway jamb pilaster (x = ±1.58) and corner quoins (x = ±3), with a
// wrought-iron gilded flower rail below the y = 0.84 sill.
function frontWindow(k: Kit, glass: Kit, x: number) {
  k.tile(x, wallBase, frontWall, 1, 1, champagne, wallHeight)
  const zFace = frontWall + 0.5
  k.box(x, 0.84, zFace + 0.07, 0.68, 0.14, 0.26, marble)
  for (const t of sides) {
    k.box(x + t * 0.22, 0.72, zFace + 0.06, 0.09, 0.12, 0.16, marble)
  }
  k.box(x, 0.98, zFace + 0.015, 0.58, 2.14, 0.12, marble)
  k.box(x, 1.04, zFace + 0.065, 0.48, 2.02, 0.06, slateDark)
  glass.box(x, 1.09, zFace + 0.095, 0.40, 1.92, 0.05, pane)
  k.box(x, 1.08, zFace + 0.125, 0.048, 1.94, 0.04, marble)
  for (const my of [1.72, 2.38]) {
    k.box(x, my, zFace + 0.125, 0.42, 0.048, 0.04, marble)
  }
  k.flat(x + 0.09, 2.66, zFace + 0.128, 0.048, 0.26, 0.008, glint, -0.52)
  // Sculpted marble header with slim gilded frieze accent.
  k.box(x, 3.12, zFace + 0.07, 0.70, 0.16, 0.24, marble)
  k.flat(x, 3.22, zFace + 0.195, 0.64, 0.038, 0.014, gold)
  k.box(x, 3.28, zFace + 0.06, 0.56, 0.08, 0.18, marble)

  // Compact wrought-iron floral balconette tucked cleanly beneath the y = 0.84 sill.
  k.box(x, 0.54, zFace + 0.12, 0.54, 0.16, 0.18, mahogany)
  k.box(x, 0.68, zFace + 0.12, 0.46, 0.03, 0.12, soil)
  k.box(x, 0.54, zFace + 0.22, 0.58, 0.032, 0.032, iron)
  k.box(x, 0.75, zFace + 0.22, 0.58, 0.032, 0.032, iron)
  for (const dx of [-0.24, -0.08, 0.08, 0.24]) {
    k.box(x + dx, 0.54, zFace + 0.22, 0.028, 0.23, 0.028, iron)
    k.cyl(x + dx, 0.77, zFace + 0.22, 0.022, 0.045, gold, 0.008)
  }
  for (let i = -1; i <= 1; i++) {
    const fx = x + i * 0.16
    k.box(fx, 0.68, zFace + 0.15, 0.16, 0.09, 0.14, i === 0 ? brightLeaf : ivy, i * 0.2, 0.18)
    k.cyl(fx, 0.74, zFace + 0.17, 0.065, 0.06, roses[(i + 1 + (x > 0 ? 1 : 0)) % roses.length], 0.065, 0, 0.16)
    k.cyl(fx, 0.80, zFace + 0.18, 0.028, 0.024, goldFlower, 0.028, 0, 0.16)
  }
}

// Triple panoramic French window across the 3 middle side bays (z = -2, -1, 0),
// divided by two slender white marble pilasters with a gilded wrought-iron
// flower rail and cascading blossoms mounted clearly beneath the y = 0.90 sill.
function sideWindow(k: Kit, glass: Kit, side: number) {
  const x = side * edge
  const xFace = side * (edge + 0.5)
  const cz = -1
  k.tile(x, wallBase, cz, 1, 3, champagne, wallHeight)

  // Continuous white marble sill and three carved corbel brackets.
  k.box(xFace + side * 0.07, 0.9, cz, 0.26, 0.14, 2.86, marble)
  for (const bz of [-2.15, -1, 0.15]) {
    k.box(xFace + side * 0.06, 0.76, bz, 0.18, 0.14, 0.12, marble)
  }
  // Outer white marble surround and sculpted header cornice.
  k.box(xFace + side * 0.015, 1.04, cz, 0.12, 2.08, 2.74, marble)
  k.box(xFace + side * 0.065, 3.12, cz, 0.24, 0.18, 2.9, marble)
  k.flat(xFace + side * 0.19, 3.24, cz, 0.016, 0.042, 2.82, gold)
  k.box(xFace + side * 0.075, 3.3, cz, 0.22, 0.11, 1.28, marble)

  // Center wide main bay (z = -1) + two slender flanking sidelights (z = -2.04, +0.04).
  const bays: [number, number, boolean][] = [
    [cz, 1.12, true],
    [cz - 1.04, 0.56, false],
    [cz + 1.04, 0.56, false],
  ]
  for (const [bz, frameDz, isMain] of bays) {
    k.box(xFace + side * 0.065, 1.08, bz, 0.06, 2.0, frameDz, slateDark)
    glass.box(xFace + side * 0.095, 1.13, bz, 0.05, 1.9, frameDz - 0.1, pane)
    if (isMain) {
      k.box(xFace + side * 0.125, 1.12, bz, 0.04, 1.92, 0.06, marble)
      k.flat(xFace + side * 0.128, 2.66, bz - 0.22, 0.008, 0.28, 0.055, glint, 0, 0.42)
    }
    for (const my of [1.74, 2.4]) {
      k.box(xFace + side * 0.125, my, bz, 0.04, 0.055, frameDz - 0.08, marble)
    }
  }

  // Two slender white marble pilasters separating the three French window bays.
  for (const t of sides) {
    const pz = cz + t * 0.66
    k.box(xFace + side * 0.07, 1.04, pz, 0.16, 0.14, 0.18, marble)
    k.box(xFace + side * 0.065, 1.18, pz, 0.13, 1.76, 0.14, marble)
    k.box(xFace + side * 0.075, 2.94, pz, 0.15, 0.045, 0.16, gold)
    k.box(xFace + side * 0.075, 2.985, pz, 0.18, 0.135, 0.19, marble)
  }

  // Gilded wrought-iron flower rail and visible cascading blooms strictly below y = 0.90 sill.
  k.box(xFace + side * 0.14, 0.48, cz, 0.24, 0.22, 2.48, mahogany)
  k.box(xFace + side * 0.14, 0.68, cz, 0.18, 0.035, 2.38, soil)
  k.box(xFace + side * 0.27, 0.5, cz, 0.035, 0.035, 2.58, iron)
  k.box(xFace + side * 0.27, 0.78, cz, 0.035, 0.035, 2.58, iron)
  for (let i = -4; i <= 4; i++) {
    const rz = cz + i * 0.31
    k.box(xFace + side * 0.27, 0.48, rz, 0.032, 0.32, 0.032, iron)
    k.cyl(xFace + side * 0.27, 0.8, rz, 0.025, 0.05, gold, 0.008)
  }
  for (let i = 0; i < 6; i++) {
    const fz = cz - 1.0 + i * 0.4
    const fx = xFace + side * 0.22
    k.box(fx, 0.68, fz, 0.22, 0.11, 0.28, i % 2 ? ivy : brightLeaf, -side * 0.24, (i - 2.5) * 0.14)
    k.cyl(fx + side * 0.04, 0.76, fz, 0.09, 0.08, roses[(i + (side > 0 ? 1 : 0)) % roses.length], 0.09, -side * 0.2)
    k.cyl(fx + side * 0.06, 0.835, fz, 0.038, 0.032, i % 2 ? goldFlower : creamFlower, 0.038, -side * 0.2)
  }
}

// 2-stud rear French window with carved marble header and compact flower box.
function backWindow(k: Kit, glass: Kit, cx: number) {
  const zFace = back - 0.5
  k.tile(cx, wallBase, back, 2, 1, champagne, wallHeight)
  k.box(cx, 0.84, zFace - 0.07, 1.78, 0.14, 0.26, marble)
  for (const t of sides) {
    k.box(cx + t * 0.58, 0.7, zFace - 0.06, 0.12, 0.14, 0.18, marble)
  }
  k.box(cx, 0.98, zFace - 0.015, 1.66, 2.14, 0.12, marble)
  k.box(cx, 1.04, zFace - 0.065, 1.52, 2.02, 0.06, slateDark)
  glass.box(cx, 1.09, zFace - 0.095, 1.4, 1.92, 0.05, pane)
  k.box(cx, 1.08, zFace - 0.125, 0.065, 1.94, 0.042, marble)
  for (const my of [1.72, 2.38]) {
    k.box(cx, my, zFace - 0.125, 1.42, 0.06, 0.042, marble)
  }
  for (const s of sides) {
    k.flat(cx + s * 0.34, 2.66, zFace - 0.128, 0.06, 0.3, 0.008, glint, -0.52)
  }
  k.box(cx, 3.12, zFace - 0.07, 1.84, 0.18, 0.24, marble)
  k.flat(cx, 3.24, zFace - 0.195, 1.76, 0.04, 0.015, gold)

  // Compact flower box neatly tucked below y = 0.84 sill.
  k.box(cx, 0.48, zFace - 0.13, 1.36, 0.22, 0.22, mahogany)
  k.box(cx, 0.68, zFace - 0.13, 1.26, 0.035, 0.16, soil)
  for (let i = 0; i < 4; i++) {
    const fx = cx - 0.45 + i * 0.3
    k.box(fx, 0.69, zFace - 0.18, 0.24, 0.1, 0.2, i % 2 ? ivy : brightLeaf, (i - 1.5) * 0.16, -0.22)
    k.cyl(fx, 0.76, zFace - 0.21, 0.08, 0.07, roses[i % roses.length], 0.08, 0, -0.2)
    k.cyl(fx, 0.825, zFace - 0.22, 0.035, 0.028, i % 2 ? goldFlower : creamFlower, 0.035, 0, -0.2)
  }
}

// Formal front garden occupying z = 2, 3 (left x = -3..-2, right x = 2..3),
// keeping the central 3-stud marble promenade x ∈ [-1.5, 1.5] completely open.
function garden(k: Kit, glass: Kit) {
  for (const s of sides) {
    // Manicured lawn beds and crisp white marble curbing bordering the promenade.
    k.box(s * 2.42, 0.04, 2.02, 1.72, 0.12, 0.94, lawn)
    k.box(s * 2.84, 0.04, 2.86, 0.88, 0.12, 0.78, lawn)
    k.box(s * 1.56, 0.04, 2.06, 0.08, 0.14, 1.08, marble)
    k.box(s * 1.97, 0.04, 2.54, 0.84, 0.14, 0.08, marble)

    // Grand marble entrance gate pier centered on (±2, 3), leaving x ∈ [-1.5, 1.5] clear.
    const gx = s * 2
    const gz = 3
    k.box(gx, 0.04, gz, 0.76, 0.24, 0.76, carvedStone)
    k.box(gx, 0.28, gz, 0.7, 0.08, 0.7, marble)
    k.box(gx, 0.36, gz, 0.56, 1.06, 0.56, marble)
    // Recessed champagne panel detail with slim gold trim on all 4 pier faces.
    k.box(gx, 0.5, gz, 0.6, 0.78, 0.36, champagne)
    k.box(gx, 0.5, gz, 0.36, 0.78, 0.6, champagne)
    k.box(gx, 1.36, gz, 0.6, 0.04, 0.6, gold)
    k.box(gx, 1.42, gz, 0.74, 0.1, 0.74, marble)
    k.box(gx, 1.52, gz, 0.62, 0.06, 0.62, marble)
    // Gilded wrought-iron coach lantern atop each gate pier (y = 1.58..2.12).
    k.box(gx, 1.58, gz, 0.3, 0.07, 0.3, iron)
    k.box(gx, 1.65, gz, 0.24, 0.04, 0.24, gold)
    glass.box(gx, 1.69, gz, 0.22, 0.26, 0.22, lampGlow)
    for (const dx of sides) {
      for (const dz of sides) {
        k.box(gx + dx * 0.11, 1.69, gz + dz * 0.11, 0.03, 0.26, 0.03, iron)
      }
    }
    k.box(gx, 1.95, gz, 0.32, 0.06, 0.32, iron)
    k.box(gx, 2.01, gz, 0.2, 0.05, 0.2, iron)
    k.cyl(gx, 2.06, gz, 0.055, 0.07, gold, 0.012)

    // Front outer corner marble pier at (±3.34, 3.34) with golden ball finial.
    const cx = s * 3.34
    const cz = 3.34
    k.box(cx, 0.04, cz, 0.3, 0.24, 0.3, carvedStone)
    k.box(cx, 0.28, cz, 0.26, 0.6, 0.26, marble)
    k.box(cx, 0.88, cz, 0.3, 0.08, 0.3, marble)
    k.cyl(cx, 0.96, cz, 0.08, 0.12, gold, 0.042)

    // Low marble curb wall + gilded spearhead wrought-iron front fence (z = 3.42).
    const fx = s * 2.78
    k.box(fx, 0.04, 3.42, 0.82, 0.26, 0.12, carvedStone)
    k.box(fx, 0.3, 3.42, 0.82, 0.05, 0.14, marble)
    k.box(fx, 0.44, 3.42, 0.82, 0.035, 0.035, iron)
    k.box(fx, 0.77, 3.42, 0.82, 0.035, 0.035, iron)
    for (let i = 0; i < 4; i++) {
      const px = s * (2.48 + i * 0.2)
      k.box(px, 0.35, 3.42, 0.036, 0.44, 0.036, iron)
      k.cyl(px, 0.79, 3.42, 0.032, 0.09, gold, 0.008)
    }

    // Side garden marble wall + wrought-iron gilded fence along x = ±3.445 (z = 1.50..3.19).
    const sx = s * 3.445
    k.box(sx, 0.04, 2.345, 0.1, 0.26, 1.69, carvedStone)
    k.box(sx, 0.3, 2.345, 0.11, 0.05, 1.69, marble)
    k.box(sx, 0.44, 2.345, 0.035, 0.035, 1.69, iron)
    k.box(sx, 0.77, 2.345, 0.035, 0.035, 1.69, iron)
    for (let i = 0; i < 7; i++) {
      const pz = 1.64 + i * 0.24
      k.box(sx, 0.35, pz, 0.036, 0.44, 0.036, iron)
      k.cyl(sx, 0.79, pz, 0.032, 0.09, gold, 0.008)
    }
  }

  // Left garden (-3, 2): sculpted white marble urn + 3-tier manicured spiral topiary
  // (peaking at y = 2.65, placed at x = -2.92 so it never obscures the (-2, 1) window).
  const tx = -2.92
  const tz = 1.98
  k.box(tx, 0.16, tz, 0.56, 0.1, 0.56, marble)
  k.cyl(tx, 0.26, tz, 0.15, 0.12, marble, 0.12)
  k.cyl(tx, 0.38, tz, 0.16, 0.24, marble, 0.27)
  k.cyl(tx, 0.62, tz, 0.28, 0.05, gold)
  k.cyl(tx, 0.64, tz, 0.22, 0.04, soil)
  k.cyl(tx, 0.68, tz, 0.072, 1.74, mahogany)
  // Three graduated emerald-to-bright-leaf clipped foliage tiers + gilded tip bud.
  k.cyl(tx, 0.88, tz, 0.33, 0.46, cypress, 0.21)
  k.box(tx, 0.96, tz, 0.52, 0.22, 0.52, cypress, 0, 0, Math.PI / 4)
  k.cyl(tx, 1.44, tz, 0.26, 0.42, ivy, 0.15)
  k.box(tx, 1.52, tz, 0.4, 0.18, 0.4, ivy, 0, 0, Math.PI / 6)
  k.cyl(tx, 1.96, tz, 0.19, 0.36, brightLeaf, 0.09)
  k.box(tx, 2.02, tz, 0.28, 0.14, 0.28, brightLeaf, 0, 0, Math.PI / 4)
  k.cyl(tx, 2.32, tz, 0.09, 0.22, brightLeaf, 0.03)
  k.cyl(tx, 2.54, tz, 0.055, 0.11, gold, 0.02)

  // Left garden (-2, 2) and (-3, 3): lush formal 3D rose beds (y ≤ 0.82).
  k.box(-2.0, 0.16, 2.04, 0.72, 0.22, 0.72, cypress)
  k.box(-2.0, 0.34, 2.04, 0.54, 0.06, 0.54, soil)
  roseCluster(k, -2.0, 0.42, 2.04, [
    [-0.18, 0.12, -0.14, 0],
    [0.16, 0.14, -0.12, 1],
    [-0.14, 0.1, 0.16, 2],
    [0.18, 0.12, 0.16, 3],
    [0, 0.2, 0.02, 0],
  ])
  k.box(-2.82, 0.16, 2.86, 0.7, 0.24, 0.62, cypress)
  k.box(-2.82, 0.36, 2.86, 0.54, 0.06, 0.46, soil)
  roseCluster(k, -2.82, 0.44, 2.86, [
    [-0.18, 0.14, -0.11, 1],
    [0.17, 0.12, -0.1, 0],
    [-0.14, 0.16, 0.13, 3],
    [0.16, 0.18, 0.11, 2],
    [0.02, 0.22, 0, 0],
  ])

  // Right garden (3, 2): tiered marble courtyard fountain pool strictly aligned
  // on integer cell (3, 2) with translucent water, grid-aligned water ripple
  // stud, twin overflowing basins, gilded nozzle and crystalline jet (y ≈ 1.56).
  const fx = 3
  const fz = 2
  k.box(fx, 0.04, fz, 0.78, 0.12, 0.78, carvedStone)
  // Four hollow basin walls enclosing a 0.64×0.64 water pool + chamfered corner posts,
  // stopping at x = 3.385 strictly clear of the x = 3.445 right side garden fence.
  k.box(fx, 0.16, fz - 0.3525, 0.77, 0.3, 0.065, marble)
  k.box(fx, 0.16, fz + 0.3525, 0.77, 0.3, 0.065, marble)
  k.box(fx - 0.3525, 0.16, fz, 0.065, 0.3, 0.64, marble)
  k.box(fx + 0.3525, 0.16, fz, 0.065, 0.3, 0.64, marble)
  for (const dx of sides) {
    for (const dz of sides) {
      k.box(fx + dx * 0.335, 0.16, fz + dz * 0.335, 0.1, 0.33, 0.1, marble)
      k.cyl(fx + dx * 0.335, 0.49, fz + dz * 0.335, 0.036, 0.055, gold, 0.018)
    }
  }
  k.box(fx, 0.16, fz, 0.64, 0.08, 0.64, waterBed)
  k.water.box(fx, 0.24, fz, 0.64, 0.14, 0.64, waterBlue)
  k.water.gridStud(3, 0.37, 2, waterBlue)
  // Central sculpted column, double marble overflow bowls and sparkling water streams.
  k.cyl(fx, 0.24, fz, 0.1, 0.5, marble, 0.08)
  k.cyl(fx, 0.72, fz, 0.14, 0.12, marble, 0.28)
  k.cyl(fx, 0.84, fz, 0.29, 0.05, marble)
  k.water.cyl(fx, 0.83, fz, 0.24, 0.07, waterBlue)
  k.cyl(fx, 0.86, fz, 0.065, 0.28, marble, 0.055)
  k.cyl(fx, 1.12, fz, 0.09, 0.09, marble, 0.17)
  k.water.cyl(fx, 1.19, fz, 0.14, 0.05, waterFoam)
  k.cyl(fx, 1.21, fz, 0.045, 0.1, gold, 0.02)
  k.water.cyl(fx, 1.3, fz, 0.032, 0.21, waterFoam, 0.015)
  k.water.cyl(fx, 1.5, fz, 0.058, 0.06, waterFoam, 0.02)
  for (const d of sides) {
    k.water.cyl(fx + d * 0.24, 0.38, fz, 0.022, 0.46, waterFoam, 0.016)
    k.water.cyl(fx, 0.38, fz + d * 0.24, 0.022, 0.46, waterFoam, 0.016)
  }

  // Right garden (2, 2) and (3, 3): clipped boxwood hedges + companion rose blooms (y ≤ 0.80).
  k.box(2.0, 0.16, 2.04, 0.7, 0.28, 0.7, cypress)
  k.box(2.0, 0.44, 2.04, 0.62, 0.08, 0.62, ivy)
  roseCluster(k, 2.0, 0.46, 2.04, [
    [-0.16, 0.1, -0.14, 1],
    [0.16, 0.12, -0.12, 0],
    [-0.14, 0.12, 0.16, 3],
    [0.16, 0.1, 0.14, 2],
  ])
  k.box(2.82, 0.16, 2.86, 0.7, 0.26, 0.62, cypress)
  k.box(2.82, 0.42, 2.86, 0.62, 0.08, 0.54, ivy)
  roseCluster(k, 2.82, 0.44, 2.86, [
    [-0.17, 0.14, -0.11, 0],
    [0.17, 0.12, -0.11, 2],
    [-0.14, 0.16, 0.13, 1],
    [0.16, 0.16, 0.13, 3],
    [0, 0.2, 0.02, 1],
  ])
}

function shell(k: Kit, glass: Kit, palette: HouseRoofPalette) {
  // Backing plates show dark stone grout lines between flush floor tiles (top y = 0.033).
  k.tile(0, 0, -1, boardWidth, 5, darkStone, 0.023)
  k.tile(0, 0, 2.5, boardWidth, 2, darkStone, 0.023)

  // Interior champagne & white marble checkerboard floor across x = -2..2, z = -2..0.
  for (let x = -2; x <= 2; x++) {
    for (let z = -2; z <= 0; z++) {
      lay(k, x, z, 1, 1, (x + z) % 2 === 0 ? marble : marbleSoft)
    }
  }
  // Flush marble-and-stone threshold (z = 1) and central 3×2 garden promenade (z = 2, 3).
  lay(k, -1, frontWall, 1, 1, carvedStone)
  lay(k, 0, frontWall, 1, 1, marble)
  lay(k, 1, frontWall, 1, 1, carvedStone)
  for (let x = -1; x <= 1; x++) {
    for (let z = 2; z <= 3; z++) {
      lay(k, x, z, 1, 1, (x + z) % 2 === 0 ? marble : marbleSoft)
    }
  }

  // Whole-stud aligned carved stone footings around the 7×5 house perimeter.
  footing(k, 0, back, boardWidth, 1)
  k.tile(0, wallBase, back, 1, 1, champagne, wallHeight)
  // Central rear decorative white marble pilaster at (0, -3).
  k.box(0, wallBase, back - 0.51, 0.52, 0.16, 0.14, marble)
  k.box(0, wallBase + 0.16, back - 0.505, 0.42, wallHeight - 0.36, 0.11, marble)
  k.box(0, lintel - 0.24, back - 0.51, 0.46, 0.045, 0.13, gold)
  k.box(0, lintel - 0.195, back - 0.515, 0.54, 0.195, 0.16, marble)

  // Interior mahogany baseboards and central carved white marble fireplace with gilded mirror.
  k.box(0, 0.04, -2.465, 4.94, 0.22, 0.05, mahogany)
  k.box(0, 0.04, -2.41, 1.38, 0.12, 0.16, marble)
  k.box(0, 0.16, -2.44, 1.18, 1.06, 0.1, marble)
  k.box(0, 0.16, -2.385, 0.64, 0.68, 0.03, slateDark)
  k.box(0, 0.2, -2.37, 0.34, 0.12, 0.02, gold)
  k.box(0, 1.22, -2.41, 1.38, 0.14, 0.16, marble)
  k.flat(0, 1.27, -2.325, 1.26, 0.03, 0.012, gold)
  k.box(0, 1.5, -2.44, 0.96, 1.16, 0.08, gold)
  k.flat(0, 1.58, -2.395, 0.8, 1.0, 0.015, glint)
  k.box(0, 2.66, -2.43, 0.44, 0.1, 0.09, gold)

  // Continuous rear plinth cap molding.
  k.box(0, 0.37, back - 0.51, boardWidth + 0.06, 0.06, 0.08, marble)

  for (const s of sides) {
    const x = s * edge
    footing(k, x, -1, 1, 3)
    footing(k, s * 2.5, frontWall, 2, 1)

    // Exterior plinth cap ledges along side and front flank walls (clear of doorway).
    k.box(s * (edge + 0.51), 0.37, -1, 0.08, 0.06, 5.06, marble)
    k.box(s * 2.52, 0.37, villaLuxuryDoorZ + 0.01, 1.98, 0.06, 0.08, marble)

    // Interior mahogany baseboards on side walls and front flank walls (clear of doorway).
    k.box(s * 2.465, 0.04, -1, 0.05, 0.22, 2.94, mahogany)
    k.box(s * 2.0, 0.04, 0.48, 0.9, 0.22, 0.05, mahogany)

    // Four main building corners (±3, -3) and (±3, 1) with carved white marble quoin pilasters.
    for (const end of [back, frontWall]) {
      k.tile(x, wallBase, end, 1, 1, champagne, wallHeight)
      const zFace = end === frontWall ? 1.48 : -3.48
      // Base collar and classical capital with gold neck ring.
      const zEdge = end === frontWall ? 1.5 : -3.5
      const zSign = end === frontWall ? -1 : 1
      k.box(s * (edge + 0.5 - 0.34), wallBase, zFace, 0.66, 0.16, 0.14, marble)
      k.box(s * (edge + 0.48), wallBase, zEdge + zSign * 0.34, 0.14, 0.16, 0.66, marble)
      for (let i = 0; i < 5; i++) {
        const qy = wallBase + 0.18 + i * 0.56
        const span = i % 2 ? 0.66 : 0.48
        const zCorner = zEdge + zSign * (span / 2)
        k.box(s * (edge + 0.5 - span / 2), qy, zFace, span - 0.02, 0.52, 0.13, marble)
        k.box(s * (edge + 0.48), qy, zCorner, 0.13, 0.52, span - 0.02, marble)
      }
      k.box(s * (edge + 0.5 - 0.34), lintel - 0.22, zFace, 0.66, 0.04, 0.15, gold)
      k.box(s * (edge + 0.48), lintel - 0.22, zEdge + zSign * 0.34, 0.15, 0.04, 0.66, gold)
      k.box(s * (edge + 0.5 - 0.36), lintel - 0.18, zFace, 0.7, 0.18, 0.16, marble)
      k.box(s * (edge + 0.48), lintel - 0.18, zEdge + zSign * 0.36, 0.16, 0.18, 0.7, marble)
    }

    frontWindow(k, glass, s * 2)
    sideWindow(k, glass, s)
    backWindow(k, glass, s * 1.5)

    // White marble fluted doorway jamb pilasters at x = ±1.58, strictly outside [-1.5, 1.5].
    const jx = s * (half + 0.08)
    k.box(jx, 0.04, villaLuxuryDoorZ, 0.15, 0.38, 0.18, carvedStone)
    k.box(jx, wallBase, villaLuxuryDoorZ, 0.15, wallHeight - 0.22, 0.18, marble)
    k.flat(jx, wallBase + 0.1, villaLuxuryDoorZ + 0.092, 0.045, wallHeight - 0.42, 0.012, champagne)
    k.box(jx, lintel - 0.22, villaLuxuryDoorZ, 0.17, 0.045, 0.2, gold)
    k.box(jx, lintel - 0.175, villaLuxuryDoorZ, 0.19, 0.175, 0.22, marble)

    // Pair of wrought-iron & gilded luxury wall sconces flanking the doorway (x = ±1.60).
    const lx = s * 1.6
    k.box(lx, 2.42, 1.58, 0.08, 0.28, 0.08, iron)
    k.box(lx, 2.46, 1.65, 0.05, 0.06, 0.12, gold)
    k.box(lx, 2.42, 1.68, 0.18, 0.06, 0.18, iron)
    glass.box(lx, 2.48, 1.68, 0.14, 0.24, 0.14, lampGlow)
    k.box(lx, 2.72, 1.68, 0.22, 0.06, 0.22, iron)
    k.box(lx, 2.78, 1.68, 0.14, 0.05, 0.14, gold)
    k.cyl(lx, 2.83, 1.68, 0.036, 0.07, gold, 0.01)

    // Carved white marble scroll brackets supporting the cantilevered entry canopy
    // (located at x = ±1.60, strictly outside [-1.5, 1.5] and above the y = 2.90 sconces).
    k.box(lx, 3.36, 1.8, 0.16, 0.28, 0.6, marble)
    k.box(lx, 3.14, 1.68, 0.15, 0.22, 0.36, marble)
    k.box(lx, 2.98, 1.59, 0.13, 0.16, 0.18, marble)
    k.cyl(lx, 3.04, 1.72, 0.045, 0.16, gold, 0.045, Math.PI / 2)

    // Side cornice beams along x = ±3, z = -2..0.
    k.tile(x, lintel, -1, 1, 3, marble, 0.4)
  }

  // Front & rear cornice beams + light-tight attic ceiling plate.
  k.tile(0, lintel, back, boardWidth, 1, marble, 0.4)
  k.tile(0, lintel, frontWall, boardWidth, 1, marble, 0.4)
  k.tile(0, lintel + 0.2, -1, 5, 3, palette.dark, 0.22)

  // Continuous projecting cornice crown molding and gilded frieze trim around all 4 facades.
  for (const zEdge of [back - 0.53, frontWall + 0.53]) {
    k.box(0, lintel + 0.12, zEdge, boardWidth + 0.08, 0.055, 0.06, gold)
    k.box(0, lintel + 0.28, zEdge, boardWidth + 0.16, 0.14, 0.12, marble)
  }
  for (const s of sides) {
    const xEdge = s * (edge + 0.53)
    k.box(xEdge, lintel + 0.12, -1, 0.06, 0.055, 5.08, gold)
    k.box(xEdge, lintel + 0.28, -1, 0.12, 0.14, 5.16, marble)
  }

  // Cantilevered luxury entry portico canopy (y = 3.60..3.93, z = 1.50..2.35)
  // with gilded frieze trim and rooftop wrought-iron cresting railing.
  k.box(0, lintel, villaLuxuryDoorZ + 0.04, villaLuxuryDoorWidth + 0.46, 0.16, 0.22, marble)
  k.box(0, lintel + 0.04, 1.925, 3.54, 0.16, 0.85, marble)
  k.box(0, lintel + 0.2, 1.94, 3.66, 0.08, 0.9, marble)
  k.box(0, lintel + 0.28, 1.94, 3.56, 0.05, 0.84, palette.dark)
  k.flat(0, lintel + 0.12, 2.355, 3.56, 0.045, 0.02, gold)
  for (const s of sides) {
    k.flat(s * 1.775, lintel + 0.12, 1.925, 0.02, 0.045, 0.86, gold)
  }
  // Delicate gilded iron balustrade crowning the portico canopy (y = 3.93..4.22).
  k.box(0, 3.95, 2.34, 3.5, 0.032, 0.032, iron)
  k.box(0, 4.14, 2.34, 3.5, 0.032, 0.032, iron)
  for (let i = -6; i <= 6; i++) {
    const px = i * 0.29
    k.box(px, 3.93, 2.34, 0.03, 0.22, 0.03, iron)
    const isAccent = Math.abs(i) === 6 || i === 0
    k.cyl(px, 4.15, 2.34, isAccent ? 0.048 : 0.026, isAccent ? 0.095 : 0.06, gold, 0.01)
  }
  for (const s of sides) {
    k.box(s * 1.74, 3.95, 1.94, 0.032, 0.032, 0.8, iron)
    k.box(s * 1.74, 4.14, 1.94, 0.032, 0.032, 0.8, iron)
    for (const pz of [1.68, 1.9, 2.12]) {
      k.box(s * 1.74, 3.93, pz, 0.03, 0.22, 0.03, iron)
      k.cyl(s * 1.74, 4.15, pz, 0.026, 0.06, gold, 0.01)
    }
  }
}

function mansardRoof(k: Kit, glass: Kit, palette: HouseRoofPalette) {
  const base = 4.02
  const rise = 1.32
  const run = 1.0
  const cz = -1
  const slopeLen = Math.hypot(run, rise)
  const tilt = Math.atan2(run, rise) // angle from vertical (~37.15°)
  const courses = 4
  const courseH = slopeLen / courses + 0.045

  // Light-tight stepped inner core tucked strictly behind the slopes.
  for (let i = 0; i < courses; i++) {
    const t0 = i / courses
    const t1 = (i + 1) / courses
    const y0 = base + t0 * rise
    const h = (t1 - t0) * rise
    const inset = t1 * run + 0.05
    k.box(0, y0, cz, boardWidth - 2 * inset, h, 5 - 2 * inset, palette.dark)
  }

  // Four-sided steep French Mansard shingle courses (staggered main / light).
  for (let i = 0; i < courses; i++) {
    const tc = (i + 0.5) / courses
    const cy = base + tc * rise - 0.02
    const inset = tc * run
    const spanX = boardWidth - 2 * inset - 0.06
    const spanZ = 5 - 2 * inset - 0.06

    // Front (+Z) and rear (-Z) slopes.
    for (const sz of sides) {
      const tileZ = cz + sz * (2.5 - inset - 0.045)
      const rx = -sz * tilt
      const segments = i % 2 ? 5 : 4
      const segW = spanX / segments
      for (let j = 0; j < segments; j++) {
        const tx = -spanX / 2 + (j + 0.5) * segW
        // Skip center bottom tile directly behind the projecting dormer window sill.
        if (sz > 0 && i === 0 && Math.abs(tx) < 0.62) continue
        const accent = (i + j + (sz > 0 ? 0 : 1)) % 3 === 0
        k.box(tx, cy - courseH / 2, tileZ, segW - 0.028, courseH, 0.13, accent ? palette.light : palette.main, 0, rx)
      }
    }

    // Left (-X) and right (+X) slopes.
    for (const sx of sides) {
      const tileX = sx * (3.5 - inset - 0.045)
      const rz = sx * tilt
      const segments = i % 2 ? 4 : 3
      const segD = spanZ / segments
      for (let j = 0; j < segments; j++) {
        const tz = cz - spanZ / 2 + (j + 0.5) * segD
        const accent = (i + j + (sx > 0 ? 1 : 0)) % 3 === 0
        k.box(tileX, cy - courseH / 2, tz, 0.13, courseH, segD - 0.028, accent ? palette.light : palette.main, rz, 0)
      }
    }
  }

  // Sealed four-corner diagonal hip ribs with delicate gilded standing seams.
  const hipLen = Math.hypot(Math.SQRT2, rise)
  const hipTilt = Math.atan2(Math.SQRT2, rise)
  for (const sx of sides) {
    for (const sz of sides) {
      const hx = sx * 3.0
      const hz = cz + sz * 2.0
      const hy = base + rise / 2
      const ry = Math.atan2(-sx, -sz)
      k.box(hx, hy - hipLen / 2, hz, 0.16, hipLen + 0.02, 0.16, palette.dark, 0, hipTilt, ry)
      k.box(hx + sx * 0.055, hy - (hipLen - 0.06) / 2, hz + sz * 0.055, 0.052, hipLen - 0.06, 0.052, gold, 0, hipTilt, ry)
    }
  }

  // Central front French Dormer window (x = 0, z = 1 front slope, y = 4.04..5.90).
  k.box(0, 4.06, 0.98, 1.32, 1.06, 0.94, champagne)
  k.box(0, 4.04, 1.48, 1.46, 0.1, 0.18, marble)
  k.box(0, 4.14, 1.46, 1.36, 0.96, 0.1, marble)
  for (const s of sides) {
    k.box(s * 0.62, 4.14, 1.49, 0.14, 0.96, 0.1, marble)
  }
  k.box(0, 4.2, 1.495, 1.0, 0.84, 0.05, slateDark)
  glass.box(0, 4.24, 1.515, 0.88, 0.76, 0.045, pane)
  k.box(0, 4.23, 1.542, 0.055, 0.78, 0.032, marble)
  k.box(0, 4.6, 1.542, 0.9, 0.055, 0.032, marble)
  k.flat(0.22, 4.78, 1.546, 0.045, 0.18, 0.008, glint, -0.52)
  k.box(0, 5.1, 1.48, 1.48, 0.1, 0.22, marble)
  // Mini white triangular pediment gable, pitched roof and gilded finial orb.
  k.box(0, 5.2, 1.44, 1.1, 0.12, 0.16, marble)
  k.box(0, 5.32, 1.44, 0.7, 0.11, 0.16, marble)
  k.box(0, 5.43, 1.44, 0.32, 0.1, 0.16, marble)
  k.cyl(0, 5.29, 1.52, 0.065, 0.04, gold, 0.065, 0, Math.PI / 2)
  const riseD = 0.4
  const runD = 0.74
  const pitchD = Math.atan2(riseD, runD)
  const lenD = Math.hypot(runD, riseD)
  for (const s of sides) {
    const rz = -s * pitchD
    const ux = s * (runD / 2)
    k.box(ux, 5.16 + riseD / 2, 1.01, lenD + 0.04, 0.12, 1.1, palette.dark, rz)
    k.box(ux, 5.12 + riseD / 2, 1.53, lenD + 0.04, 0.12, 0.14, marble, rz)
  }
  k.box(0, 5.52, 0.99, 0.22, 0.12, 1.06, palette.dark)
  k.cyl(0, 5.64, 1.5, 0.075, 0.12, gold, 0.05)
  k.cyl(0, 5.76, 1.5, 0.036, 0.14, gold, 0.008)

  // Upper 5×3 flat roof deck (x = -2..2, z = -2..0) with molded perimeter cornice.
  const deckY = base + rise // 5.34
  k.tile(0, deckY, cz, 5, 3, palette.dark, 0.24)
  for (const dz of [-2.52, 0.52]) {
    k.box(0, deckY - 0.03, dz, 5.12, 0.1, 0.1, marble)
    k.flat(0, deckY + 0.05, dz + (dz > cz ? 0.052 : -0.052), 5.06, 0.035, 0.015, gold)
  }
  for (const s of sides) {
    k.box(s * 2.52, deckY - 0.03, cz, 0.1, 0.1, 3.12, marble)
    k.flat(s * 2.572, deckY + 0.05, cz, 0.015, 0.035, 3.06, gold)
  }

  // French gilded wrought-iron roof cresting railing encircling the 5×3 deck
  // (cleanly clearing the chimney at (-2, -2) and dormer ridge at (0, 0.46)).
  const railBase = deckY + 0.24 // 5.58
  // Rear cresting rail (z = -2.40, x = -1.42..2.40).
  k.box(0.49, railBase + 0.03, -2.4, 3.82, 0.03, 0.03, iron)
  k.box(0.49, railBase + 0.21, -2.4, 3.82, 0.03, 0.03, iron)
  for (let i = 0; i <= 12; i++) {
    const px = -1.36 + i * (3.76 / 12)
    k.box(px, railBase, -2.4, 0.028, 0.22, 0.028, iron)
    k.cyl(px, railBase + 0.22, -2.4, 0.024, 0.06, gold, 0.008)
  }
  // Front cresting wings flanking the dormer ridge (z = +0.40).
  for (const s of sides) {
    k.box(s * 1.59, railBase + 0.03, 0.4, 1.62, 0.03, 0.03, iron)
    k.box(s * 1.59, railBase + 0.21, 0.4, 1.62, 0.03, 0.03, iron)
    for (let i = 0; i <= 5; i++) {
      const px = s * (0.78 + i * (1.62 / 5))
      k.box(px, railBase, 0.4, 0.028, 0.22, 0.028, iron)
      const isEnd = i === 0 || i === 5
      k.cyl(px, railBase + 0.22, 0.4, isEnd ? 0.05 : 0.024, isEnd ? 0.14 : 0.06, gold, 0.01)
    }
  }
  // Right cresting rail (x = +2.40, z = -2.40..0.40).
  k.box(2.4, railBase + 0.03, cz, 0.03, 0.03, 2.8, iron)
  k.box(2.4, railBase + 0.21, cz, 0.03, 0.03, 2.8, iron)
  for (let i = 0; i <= 9; i++) {
    const pz = -2.4 + i * (2.8 / 9)
    k.box(2.4, railBase, pz, 0.028, 0.22, 0.028, iron)
    const isCorner = i === 0 || i === 9
    k.cyl(2.4, railBase + 0.22, pz, isCorner ? 0.05 : 0.024, isCorner ? 0.14 : 0.06, gold, 0.01)
  }
  // Left cresting rail clear of chimney (x = -2.40, z = -1.42..0.40).
  k.box(-2.4, railBase + 0.03, -0.51, 0.03, 0.03, 1.82, iron)
  k.box(-2.4, railBase + 0.21, -0.51, 0.03, 0.03, 1.82, iron)
  for (let i = 0; i <= 6; i++) {
    const pz = -1.4 + i * (1.8 / 6)
    k.box(-2.4, railBase, pz, 0.028, 0.22, 0.028, iron)
    k.cyl(-2.4, railBase + 0.22, pz, 0.024, 0.06, gold, 0.008)
  }

  // Central 3×1 roof ridge crown (x = -1, 0, 1, z = -1) with 3 grid-aligned studs.
  k.tile(0, railBase, cz, 3, 1, palette.dark, 0.3)
  for (const dz of [-0.495, 0.495]) {
    k.flat(0, railBase + 0.22, cz + dz, 2.94, 0.036, 0.015, gold)
  }
  for (let x = -1; x <= 1; x++) {
    k.gridStud(x, railBase + 0.29, cz, palette.dark)
  }

  // Symmetrical exposed deck grid studs across all unobstructed integer cells of the 5×3 top deck.
  const deckStudCells: [number, number][] = [
    [-2, -1],
    [2, -1],
    [-1, -2],
    [0, -2],
    [1, -2],
    [2, -2],
    [-2, 0],
    [-1, 0],
    [0, 0],
    [1, 0],
    [2, 0],
  ]
  for (const [sx, sz] of deckStudCells) {
    k.gridStud(sx, deckY + 0.23, sz, palette.dark)
  }

  // Carved marble fireplace chimney strictly aligned to rear-left grid cell (-2, -2).
  k.tile(-2, 4.2, -2, 1, 1, champagne, 1.38)
  k.box(-2, 5.57, -2, 1.04, 0.1, 1.04, marble)
  k.box(-2, 5.67, -2, 1.01, 0.06, 1.01, gold)
  k.tile(-2, 5.73, -2, 1, 1, marble, 0.25)
  k.box(-2, 5.97, -2, 1.08, 0.13, 1.08, palette.dark)
  k.box(-2, 6.1, -2, 0.8, 0.05, 0.8, iron)
  for (const dx of [-0.2, 0.2]) {
    k.cyl(-2 + dx, 6.12, -2, 0.13, 0.2, gold, 0.11)
    k.cyl(-2 + dx, 6.17, -2, 0.075, 0.15, iron, 0.068)
  }
}

// Both mahogany-and-gold French door leaves swing inward 90° into the villa.
// Every leaf sits on the local +Z side of its hinge axis so opening clears
// both jambs, walls and interior furnishings with zero interpenetration.
function doorLeaf(side: number, view: LampView) {
  const k = new Kit()
  const glass = new Kit()
  const inward = -side
  const center = (inward * half) / 2
  const leafW = half - 0.024

  // Main mahogany leaf body (y = 0.04..3.55).
  k.box(center, 0.04, 0.027, leafW, lintel - 0.09, 0.05, mahogany)
  // Brushed gold kickplate and horizontal accent rails.
  k.box(center, 0.06, 0.054, leafW - 0.08, 0.24, 0.014, gold)
  for (const y of [1.18, 3.34]) {
    k.box(center, y, 0.054, leafW - 0.12, 0.08, 0.014, gold)
  }
  // Lower recessed mahogany panel with gilded molding border.
  k.box(center, 0.38, 0.054, leafW - 0.24, 0.72, 0.012, gold)
  k.box(center, 0.42, 0.062, leafW - 0.34, 0.64, 0.012, mahoganyDeep)
  k.box(center, 0.49, 0.07, leafW - 0.48, 0.5, 0.01, mahogany)
  // Upper grand 6-pane French glass window (strictly glass.box for lawnLamp).
  k.box(center, 1.32, 0.054, leafW - 0.24, 1.94, 0.014, gold)
  k.box(center, 1.36, 0.06, leafW - 0.32, 1.86, 0.012, marble)
  glass.box(center, 1.4, 0.066, leafW - 0.4, 1.78, 0.012, pane)
  k.flat(center, 1.4, 0.075, 0.055, 1.78, 0.012, marble)
  for (const y of [1.97, 2.57]) {
    k.flat(center, y, 0.075, leafW - 0.38, 0.055, 0.012, marble)
  }
  k.flat(center - inward * 0.26, 2.8, 0.076, 0.05, 0.26, 0.008, glint, -0.52)

  // Gilded brass hinges on the pivot axis and slender elongated door pulls.
  for (const y of [0.46, 1.72, 2.94]) {
    k.cyl(0, y, 0, 0.068, 0.34, gold)
  }
  const hx = inward * 1.28
  k.box(hx, 1.34, 0.056, 0.11, 0.68, 0.014, gold)
  for (const y of [1.46, 1.9]) {
    k.cyl(hx, y, 0.068, 0.036, 0.026, gold, 0.036, 0, Math.PI / 2)
  }
  k.box(hx, 1.44, 0.084, 0.048, 0.5, 0.018, gold)

  const leaf = k.build()
  lawnLamp(leaf, glass, view)
  leaf.name = side < 0 ? 'villa-luxury-door-left' : 'villa-luxury-door-right'
  leaf.userData.motion = true
  leaf.position.set(side * half, 0, villaLuxuryDoorZ)
  return leaf
}

export function villaLuxury(view: LampView = 'map', roofColor?: HouseRoofColorId) {
  const palette = resolveHouseRoofPalette('villaLuxury', roofColor)
  const k = new Kit()
  const glass = new Kit()
  shell(k, glass, palette)
  garden(k, glass)
  mansardRoof(k, glass, palette)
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
