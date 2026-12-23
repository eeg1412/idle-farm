import { Group } from 'three'
import { resolveHouseRoofPalette, type HouseRoofColorId, type HouseRoofPalette } from '../game/house-catalog.ts'
import { Kit, release } from './bricks'
import { lawnLamp, type LampView } from './line-light'
import { boardEdge as edge, boardWidth } from './plot-grid'

// Board space, +Z towards the street. A single-storey coastal villa on a
// 7×7 plot with a 3-stud entrance porch, French double doors and terracotta roof.
export const villaDoorWidth = 3
export const villaDoorHeight = 3.6
export const villaDoorZ = 2.5
export const villaOutsideZ = 4.5
export const villaInsideZ = 0

const lintel = villaDoorHeight
const half = villaDoorWidth / 2
const back = -edge
const frontWall = 2
const porch = edge
const sides = [-1, 1]

// Warm ivory stucco, cream trim, terracotta tiles, sage shutters and walnut doors.
const ivory = 0xfff5e0
const cream = 0xfffef4
const warmStone = 0xb5afa3
const darkSlate = 0x5c6773
const patioStone = 0xd8d0c0
const patioLight = 0xe6dfd1
const sage = 0x3b7d5c
const sageDark = 0x2a5f45
const leaf = 0x55b841
const leafDark = 0x3c9433
const soil = 0x5d412e
const walnut = 0xa85528
const honey = 0xe39246
const floorWarm = 0xf2bf78
const cedar = 0x6d3320
const brass = 0xffcb45
const pane = 0x358ec4
const glint = 0xa2def1
const lampGlow = 0xfff1c9
const flowers = [0xe85a4f, 0xffc845, 0xf27da1, 0xfff5dc]

function lay(k: Kit, x: number, z: number, w: number, d: number, color: number) {
  k.flat(x, 0.016, z, w - 0.026, 0.017, d - 0.026, color)
}

function footing(k: Kit, x: number, z: number, w: number, d: number) {
  lay(k, x, z, w, d, darkSlate)
  k.tile(x, 0.04, z, w, d, warmStone, 0.36)
}

// 1-stud front window flanking the porch entrance; sill clears the planter
// foliage below and the narrow shutters stay clear of the door jamb at ±1.65.
function frontWindow(k: Kit, glass: Kit, x: number) {
  k.tile(x, 0.4, frontWall, 1, 1, ivory, lintel - 0.4)
  k.box(x, 1.38, frontWall + 0.515, 0.44, 1.66, 0.13, cream)
  k.box(x, 1.44, frontWall + 0.565, 0.38, 1.54, 0.06, sageDark)
  glass.box(x, 1.47, frontWall + 0.595, 0.32, 1.48, 0.05, pane)
  k.box(x, 1.46, frontWall + 0.625, 0.05, 1.5, 0.045, cream)
  k.box(x, 2.24, frontWall + 0.625, 0.34, 0.05, 0.045, cream)
  k.flat(x + 0.075, 2.52, frontWall + 0.628, 0.048, 0.25, 0.008, glint, -0.52)
  k.box(x, 1.24, frontWall + 0.58, 0.66, 0.14, 0.28, cream)
  k.box(x, 3.04, frontWall + 0.565, 0.66, 0.15, 0.24, cream)
  for (const t of sides) {
    const sx = x + t * 0.28
    k.box(sx, 1.4, frontWall + 0.535, 0.11, 1.62, 0.07, sage)
    for (const ly of [1.56, 1.9, 2.24, 2.58, 2.86]) {
      k.flat(sx, ly, frontWall + 0.576, 0.085, 0.045, 0.015, sageDark)
    }
  }
}

// 2-stud side window centered on z = -0.5 with folded sage shutters on the
// adjacent z = -2 and z = 1 bays plus a compact flower box under the sill.
function sideWindow(k: Kit, glass: Kit, side: number) {
  const x = side * edge
  const cz = -0.5
  k.tile(x, 0.4, cz, 1, 2, ivory, lintel - 0.4)
  k.box(x + side * 0.515, 1.28, cz, 0.13, 1.76, 1.66, cream)
  k.box(x + side * 0.565, 1.35, cz, 0.06, 1.62, 1.52, sageDark)
  glass.box(x + side * 0.595, 1.4, cz, 0.05, 1.52, 1.42, pane)
  k.box(x + side * 0.625, 1.39, cz, 0.045, 1.54, 0.085, cream)
  k.box(x + side * 0.625, 2.24, cz, 0.045, 0.075, 1.44, cream)
  k.box(x + side * 0.58, 1.12, cz, 0.3, 0.16, 1.82, cream)
  k.box(x + side * 0.565, 3.04, cz, 0.25, 0.16, 1.86, cream)
  // Shutters unfold onto z = -2 and z = 1, staying clear of the corner quoins.
  for (const t of sides) {
    const sz = cz + t * 1.15
    k.box(x + side * 0.535, 1.3, sz, 0.08, 1.72, 0.54, sage)
    for (let i = 0; i < 5; i++) {
      k.flat(x + side * 0.58, 1.44 + i * 0.34, sz, 0.016, 0.055, 0.44, sageDark)
    }
  }
  // Small window box mounted clearly below the y = 1.12 sill with tilted leaves and round blossoms.
  for (const t of sides) {
    k.box(x + side * 0.58, 0.5, cz + t * 0.44, 0.2, 0.14, 0.11, cream)
  }
  k.box(x + side * 0.64, 0.64, cz, 0.28, 0.26, 1.36, walnut)
  k.box(x + side * 0.64, 0.87, cz, 0.31, 0.05, 1.4, honey)
  k.box(x + side * 0.64, 0.87, cz, 0.22, 0.04, 1.26, soil)
  for (let i = 0; i < 4; i++) {
    const fz = cz - 0.45 + i * 0.3
    const fx = x + side * 0.66
    k.box(fx, 0.9, fz, 0.24, 0.13, 0.26, i % 2 ? leafDark : leaf, -side * 0.18, (i - 1.5) * 0.18)
    k.cyl(fx + side * 0.02, 0.99, fz, 0.095, 0.085, flowers[i], 0.095, -side * 0.15)
    k.cyl(fx + side * 0.03, 1.07, fz, 0.042, 0.035, i % 2 ? brass : cream, 0.042, -side * 0.15)
  }
}

// 2-stud rear window with crisp cream casing and compact sage inner frame.
function backWindow(k: Kit, glass: Kit, cx: number) {
  k.tile(cx, 0.4, back, 2, 1, ivory, lintel - 0.4)
  k.box(cx, 1.28, back - 0.515, 1.64, 1.76, 0.13, cream)
  k.box(cx, 1.35, back - 0.565, 1.5, 1.62, 0.06, sage)
  glass.box(cx, 1.41, back - 0.595, 1.38, 1.5, 0.05, pane)
  k.box(cx, 1.4, back - 0.625, 0.08, 1.52, 0.045, cream)
  k.box(cx, 2.24, back - 0.625, 1.4, 0.075, 0.045, cream)
  for (const s of sides) {
    k.flat(cx + s * 0.34, 2.52, back - 0.628, 0.065, 0.32, 0.008, glint, -0.52)
  }
  k.box(cx, 1.12, back - 0.58, 1.78, 0.16, 0.28, cream)
  k.box(cx, 3.04, back - 0.565, 1.8, 0.16, 0.24, cream)
}

function shell(k: Kit, glass: Kit) {
  // Backing plates show through floor seams and finish the floor/walkway at
  // y = 0.033, clear beneath both inward-swinging French doors.
  k.tile(0, 0, -0.5, boardWidth, 6, cedar, 0.023)
  k.tile(0, 0, porch, boardWidth, 1, darkSlate, 0.023)
  // Interior parquet wood floor across x = -2..2, z = -2..1.
  for (let z = back + 1; z < frontWall; z++) {
    const side = z % 2 ? 1 : -1
    lay(k, side * 1.5, z, 2, 1, honey)
    lay(k, -side, z, 3, 1, floorWarm)
  }
  // Threshold sill and flush stone porch walkway across x = -1, 0, 1.
  lay(k, 0, frontWall, villaDoorWidth, 1, walnut)
  lay(k, -1, porch, 1, 1, patioStone)
  lay(k, 0, porch, 1, 1, patioLight)
  lay(k, 1, porch, 1, 1, patioStone)

  // Stone wall footings and porch plinths (whole-stud aligned, non-overlapping).
  footing(k, 0, back, boardWidth, 1)
  k.tile(0, 0.4, back, 1, 1, ivory, lintel - 0.4)

  // Interior walnut baseboards and subtle hearth backing on the rear wall.
  k.box(0, 0.04, -2.465, 4.94, 0.22, 0.05, walnut)
  k.box(-2, 0.04, -2.42, 0.96, 1.55, 0.12, warmStone)
  k.box(-2, 0.26, -2.35, 0.56, 0.72, 0.04, darkSlate)
  k.box(-2, 1.59, -2.4, 1.12, 0.12, 0.18, walnut)

  for (const s of sides) {
    const x = s * edge
    footing(k, x, -0.5, 1, 4)
    footing(k, s * 2.5, frontWall, 2, 1)
    footing(k, s * 2.5, porch, 2, 1)

    // Side solid bays at z = -2 and z = 1 plus interior baseboards.
    k.tile(x, 0.4, -2, 1, 1, ivory, lintel - 0.4)
    k.tile(x, 0.4, 1, 1, 1, ivory, lintel - 0.4)
    k.box(s * 2.465, 0.04, -0.5, 0.05, 0.22, 3.94, walnut)
    k.box(s * 2, 0.04, 1.535, 0.94, 0.22, 0.05, walnut)

    // Subtle horizontal stone stringcourse along exposed side wall courses.
    for (const zBay of [-2, 1]) {
      for (const y of [0.4, 1.12, 3.04]) {
        k.flat(s * (edge + 0.5), y, zBay, 0.04, 0.035, 0.96, warmStone)
      }
    }

    // Four main building corners with staggered cream quoins.
    for (const end of [back, frontWall]) {
      k.tile(x, 0.4, end, 1, 1, ivory, lintel - 0.4)
      const zFace = end === frontWall ? 2.48 : -3.48
      for (let i = 0; i < 4; i++) {
        const y = 0.4 + i * 0.8
        const span = i % 2 ? 0.82 : 0.56
        const zCorner = end === frontWall ? 2.5 - span / 2 : -3.5 + span / 2
        k.box(s * (edge + 0.5 - span / 2), y, zFace, span - 0.025, 0.765, 0.14, cream)
        k.box(s * (edge + 0.48), y, zCorner, 0.14, 0.765, span - 0.025, cream)
      }
    }

    frontWindow(k, glass, s * 2)
    sideWindow(k, glass, s)
    backWindow(k, glass, s * 1.5)

    // Door jambs sit at x = ±1.575, preserving full 3-stud clear width [-1.5, 1.5].
    k.box(s * (half + 0.075), 0.04, villaDoorZ, 0.15, lintel - 0.04, 0.15, cream)

    // Front porch corner columns at (±3, 3) rising cleanly to the y = 3.60 cornice.
    k.box(x, 0.4, porch, 0.58, 0.4, 0.58, warmStone)
    k.box(x, 0.8, porch, 0.66, 0.1, 0.66, cream)
    k.box(x, 0.9, porch, 0.54, 0.14, 0.54, cream)
    k.cyl(x, 1.04, porch, 0.2, 2.32, cream)
    k.cyl(x, 3.36, porch, 0.25, 0.08, cream)
    k.box(x, 3.44, porch, 0.72, 0.16, 0.72, cream)

    // Low white balustrade connecting porch column (±3, 3) to front corner (±3, 2).
    k.box(s * (edge + 0.12), 0.54, 2.66, 0.1, 0.1, 0.34, cream)
    k.box(s * (edge + 0.12), 1.08, 2.66, 0.14, 0.1, 0.44, cream)
    k.box(s * (edge + 0.12), 0.64, 2.66, 0.09, 0.44, 0.09, cream)

    // Front porch brass wall lanterns mounted on the street face of columns (±3, 3).
    k.box(x, 2.38, 3.24, 0.14, 0.24, 0.14, brass)
    k.box(x, 2.34, 3.34, 0.24, 0.06, 0.24, cedar)
    glass.box(x, 2.4, 3.34, 0.18, 0.22, 0.18, lampGlow)
    k.box(x, 2.62, 3.34, 0.28, 0.07, 0.28, cedar)
    k.box(x, 2.69, 3.34, 0.18, 0.06, 0.18, brass)
    k.cyl(x, 2.75, 3.34, 0.045, 0.06, brass)

    // Front window planters at (±2, 3) styled after the harbour flower boxes:
    // tilted foliage bricks with round blossom discs, kept clear of x ∈ [-1.5, 1.5]
    // and peaking at y = 1.145 below the y = 1.24 window sill.
    const px = s * 2
    const pz = 3.04
    k.box(px, 0.4, pz, 0.78, 0.28, 0.58, walnut)
    k.box(px, 0.65, pz, 0.84, 0.07, 0.64, honey)
    k.box(px, 0.67, pz, 0.72, 0.04, 0.52, soil)
    k.box(px, 0.72, pz + 0.09, 0.56, 0.14, 0.22, leaf, 0, 0.18)
    for (let j = -1; j <= 1; j++) {
      const ux = px + j * 0.22
      const uz = pz + (j === 0 ? -0.05 : 0.06)
      const v = 0.84 + 0.07 * (1 - Math.abs(j))
      k.cyl(ux, 0.7, uz, 0.075, v - 0.66, leafDark)
      k.box(ux, v - 0.06, uz, 0.3, 0.16, 0.28, j === 0 ? leaf : leafDark, j * 0.32, j === 0 ? -0.14 : 0.16)
      k.cyl(ux, v + 0.08, uz, 0.125, 0.11, flowers[(j + 1 + (s > 0 ? 1 : 0)) % flowers.length])
      k.cyl(ux, v + 0.19, uz, 0.055, 0.045, j === 0 ? brass : cream)
    }
    k.cyl(px - s * 0.05, 0.86, pz + 0.14, 0.095, 0.08, flowers[s > 0 ? 0 : 2])
    k.cyl(px - s * 0.05, 0.94, pz + 0.14, 0.042, 0.035, cream)

    // Cornice side beams across x = ±3, z = -2..2.
    k.tile(x, lintel, 0, 1, boardWidth - 2, cream)
    k.box(s * (edge + 0.52), lintel + 0.27, 0, 0.08, 0.13, boardWidth + 0.04, cream)
  }

  // Door lintel cap, continuous cornice ring, front wall tie beam and ceiling.
  k.box(0, lintel, villaDoorZ, villaDoorWidth + 0.3, 0.16, 0.18, cream)
  k.tile(0, lintel, back, boardWidth, 1, cream)
  k.tile(0, lintel, porch, boardWidth, 1, cream)
  k.tile(0, lintel, frontWall, 5, 1, ivory)
  k.tile(0, lintel + 0.2, -0.5, 5, 4, ivory, 0.2)
  for (const zEdge of [-edge - 0.52, edge + 0.52]) {
    k.box(0, lintel + 0.27, zEdge, boardWidth + 0.08, 0.13, 0.08, cream)
  }
}

function roof(k: Kit, glass: Kit, palette: HouseRoofPalette) {
  // Main roof ridge runs along X at z = 0; symmetrical front/rear slopes cover
  // z = -3..-1 and z = 1..3 so the front slope shelters the porch naturally.
  const base = lintel + 0.4
  const rise = 1.5
  const run = boardWidth / 2
  const pitch = Math.atan2(rise, run)
  const length = Math.hypot(run, rise)
  const tileSlope = 1 / Math.cos(pitch) - 0.025

  // Light-tight attic floor plate inset from the side gables so the ivory
  // gable walls meet the white cornice cleanly with no red band showing.
  k.tile(0, base, 0, boardWidth - 2, boardWidth, palette.dark, 0.16)
  for (const s of sides) {
    const x = s * edge
    k.tile(x, base, 0, 1, 5, ivory, 0.44)
    for (const t of sides) {
      k.box(x, base, t * 2.74, 0.974, 0.22, 0.54, ivory)
    }
    k.tile(x, base + 0.44, 0, 1, 3, ivory, 0.42)
    // Circular attic louver ornament centered on each side gable.
    k.cyl(s * (edge + 0.5), 4.74 - 0.045, 0, 0.29, 0.09, cream, 0.29, Math.PI / 2)
    k.cyl(s * (edge + 0.52), 4.74 - 0.035, 0, 0.21, 0.07, sageDark, 0.21, Math.PI / 2)
    for (const dy of [-0.06, 0.06]) {
      k.flat(s * (edge + 0.555), 4.74 + dy - 0.018, 0, 0.02, 0.036, 0.34, cream)
    }
  }
  k.tile(0, base + 0.86, 0, boardWidth, 1, ivory, 0.52)

  // Rear slope underlay spans full width; front slope underlay flanks the
  // pediment cleanly while its central span stops behind the pediment wall.
  k.box(0, base + rise / 2 - 0.22, -run / 2, boardWidth - 0.24, 0.24, length - 0.12, palette.dark, 0, -pitch)
  for (const s of sides) {
    k.box(s * 2.46, base + rise / 2 - 0.22, run / 2, 1.88, 0.24, length - 0.12, palette.dark, 0, pitch)
  }
  const midRun = 2.95
  const midLen = Math.hypot(midRun, rise * (midRun / run))
  k.box(0, base + rise * (1 - midRun / (2 * run)) - 0.22, midRun / 2, 3.04, 0.24, midLen - 0.08, palette.dark, 0, pitch)

  // Terracotta tile courses aligned to half-stud joints along X.
  const valleyLen = 0.74 / Math.cos(pitch)
  for (const s of sides) {
    const angle = s * pitch
    for (let row = 1; row <= edge; row++) {
      const y = base + rise * (1 - row / run) - 0.035
      if (s > 0 && row === edge) {
        // Front eave flanks the pediment and tucks a valley infill course behind
        // the pediment gable (z = 2.51..3.25) so the junction is completely sealed.
        for (const side of sides) {
          const color = side < 0 ? palette.light : palette.main
          k.box(side * 2.5, y, s * row, 2 - 0.026, 0.24, tileSlope, color, 0, angle)
          const vy = base + rise * (1 - 2.88 / run) - 0.035
          k.box(side * 1.17, vy, 2.88, 0.63, 0.24, valleyLen, palette.main, 0, angle)
        }
        continue
      }
      const spans = row % 2 ? [2, 3, 2] : [3, 2, 2]
      let joint = -run
      for (const span of spans) {
        const cx = joint + span / 2
        const accent = (row === 2 && cx < 0) || (row === 1 && cx > 1) || (row === 3 && cx < -1)
        k.box(cx, y, s * row, span - 0.026, 0.24, tileSlope, accent ? palette.light : palette.main, 0, angle)
        joint += span
      }
    }
    // Slim cream bargeboards along x = ±3.43 meeting cleanly beneath the ridge cap.
    for (const end of sides) {
      k.box(end * (run - 0.07), base + rise / 2 - 0.16, s * run / 2, 0.16, 0.3, length - 0.02, cream, 0, angle)
    }
  }

  // Main ridge cap along z = 0 with 7 grid-aligned studs at x = -3..3.
  k.tile(0, base + 1.38, 0, boardWidth, 1, palette.dark)
  for (let x = -edge; x <= edge; x++) {
    k.gridStud(x, base + 1.77, 0, palette.dark)
  }

  // Front cross-gable pediment over x ∈ [-1.5, 1.5]. With riseP = 1.05 and
  // runP = 1.50, its valley line runs cleanly from (0, 1.05) to (±1.5, 3.50).
  const riseP = 1.05
  const runP = half
  const pitchP = Math.atan2(riseP, runP)
  const lenP = Math.hypot(runP, riseP)

  // Stepped ivory pediment wall tucked cleanly inside the pitched slopes.
  k.box(0, base, 2.98, 2.6, 0.12, 0.76, ivory)
  k.box(0, base + 0.12, 2.98, 1.74, 0.3, 0.76, ivory)
  k.box(0, base + 0.42, 2.98, 0.9, 0.3, 0.76, ivory)
  k.box(0, base + 0.72, 2.98, 0.36, 0.2, 0.76, ivory)

  // Brass-framed diamond attic window using glass.box so lawnLamp renders it
  // in the same instanced mesh as every other glowing pane.
  k.box(0, 4.4 - 0.37 / 2, 3.38, 0.37, 0.37, 0.08, brass, Math.PI / 4)
  k.box(0, 4.4 - 0.3 / 2, 3.395, 0.3, 0.3, 0.06, cream, Math.PI / 4)
  glass.box(0, 4.4 - 0.24 / 2, 3.41, 0.24, 0.24, 0.05, pane, Math.PI / 4)
  k.flat(0, 4.4 - 0.31 / 2, 3.442, 0.034, 0.31, 0.014, cream)
  k.flat(0, 4.4 - 0.034 / 2, 3.442, 0.31, 0.034, 0.014, cream)

  // Smooth full-slope terracotta pediment panels split into rear/front courses
  // along Z; their rear ends tuck naturally beneath the main front roof slope.
  for (const s of sides) {
    const rz = -s * pitchP
    const ux = s * (runP / 2)
    k.box(ux, base + riseP / 2 - 0.12, 2.32, lenP - 0.08, 0.14, 2.24, palette.dark, rz)
    k.box(ux, base + riseP / 2 - 0.06, 1.805, lenP, 0.2, 1.37, s > 0 ? palette.light : palette.main, rz)
    k.box(ux, base + riseP / 2 - 0.06, 3.005, lenP, 0.2, 0.99, s < 0 ? palette.light : palette.main, rz)
    // Front pediment bargeboards meeting cleanly at the apex beneath the ridge cap.
    k.box(ux, base + riseP / 2 - 0.16, 3.36, lenP, 0.22, 0.18, cream, rz)
  }

  // Pediment ridge cap at x = 0 with grid-aligned studs at (0, 2) and (0, 3).
  k.tile(0, 4.92, 2.5, 1, 2, palette.dark, 0.28)
  k.box(0, 4.92, 1.32, 0.974, 0.273, 0.42, palette.dark)
  k.gridStud(0, 5.19, 2, palette.dark)
  k.gridStud(0, 5.19, 3, palette.dark)

  // Stone fireplace chimney strictly aligned to rear-left grid cell (-2, -2).
  k.tile(-2, 4.2, -2, 1, 1, warmStone, 1.38)
  k.box(-2, 5.57, -2, 1.04, 0.14, 1.04, cream)
  k.tile(-2, 5.71, -2, 1, 1, warmStone, 0.25)
  k.box(-2, 5.95, -2, 1.08, 0.14, 1.08, palette.dark)
  k.box(-2, 6.09, -2, 0.72, 0.06, 0.72, darkSlate)
  k.cyl(-2, 6.09, -2, 0.22, 0.16, palette.main, 0.2)
  k.cyl(-2, 6.15, -2, 0.14, 0.11, darkSlate)
}

// Both French door leaves swing inward into the villa. Every leaf sits on the
// local +Z side of its hinge axis so opening 90° clears the jamb and wall.
function doorLeaf(side: number, view: LampView) {
  const k = new Kit()
  const glass = new Kit()
  const inward = -side
  const center = (inward * half) / 2
  k.box(center, 0.04, 0.027, half - 0.024, lintel - 0.09, 0.05, walnut)
  for (const y of [0.14, 1.24, 3.32]) {
    k.box(center, y, 0.054, half - 0.14, 0.11, 0.014, honey)
  }
  // Lower raised walnut panel.
  k.box(center, 0.34, 0.054, half - 0.3, 0.8, 0.014, cedar)
  k.box(center, 0.43, 0.064, half - 0.44, 0.62, 0.012, walnut)
  // Upper French multi-pane glass window.
  k.box(center, 1.44, 0.054, half - 0.28, 1.78, 0.014, cream)
  glass.box(center, 1.53, 0.064, half - 0.44, 1.6, 0.012, pane)
  k.flat(center, 1.52, 0.073, 0.065, 1.62, 0.013, cream)
  for (const y of [2.03, 2.58]) {
    k.flat(center, y, 0.073, half - 0.42, 0.065, 0.013, cream)
  }
  // Brass hinges on the pivot axis and pulls kept within door clearance.
  for (const y of [0.46, 2.86]) {
    k.cyl(0, y, 0, 0.075, 0.38, brass)
  }
  for (const y of [1.48, 1.84]) {
    k.cyl(inward * 1.24, y, 0.065, 0.068, 0.028, brass, 0.068, 0, Math.PI / 2)
  }
  k.box(inward * 1.24, 1.49, 0.081, 0.088, 0.38, 0.018, brass)

  const leaf = k.build()
  lawnLamp(leaf, glass, view)
  leaf.name = side < 0 ? 'villa-door-left' : 'villa-door-right'
  leaf.userData.motion = true
  leaf.position.set(side * half, 0, villaDoorZ)
  return leaf
}

export function villa(view: LampView = 'map', roofColor?: HouseRoofColorId) {
  const palette = resolveHouseRoofPalette('villa', roofColor)
  const k = new Kit()
  const glass = new Kit()
  shell(k, glass)
  roof(k, glass, palette)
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
