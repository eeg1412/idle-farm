import { Group } from 'three'
import { resolveHouseRoofPalette, type HouseRoofColorId, type HouseRoofPalette } from '../game/house-catalog.ts'
import { Kit, release } from './bricks'
import { lawnLamp, type LampView } from './line-light'
import { boardEdge as edge, boardWidth } from './plot-grid'

// Board space, +Z towards the street. A compact single-storey timber-and-stucco
// studio cabin on a 7×7 plot with an east-west gable roof, timber porch and
// centered inward-swinging double doors.
export const studioCabinDoorWidth = 3
export const studioCabinDoorHeight = 3.6
export const studioCabinDoorZ = 2.5
export const studioCabinOutsideZ = 4.5
export const studioCabinInsideZ = 0

const lintel = studioCabinDoorHeight
const half = studioCabinDoorWidth / 2
const back = -edge
const frontWall = 2
const porch = edge
const sides = [-1, 1]

// Frozen studioCabin palette: warm grey stone plinth, honey timber dado, cream
// plaster upper wall, dark oak corner posts & door frame, iron hinges, brass pulls.
const warmStone = 0xb0a99c
const stoneLight = 0xc7c0b3
const darkSlate = 0x626c78
const porchWood = 0xc98a4b
const floorLight = 0xdeb078
const timber = 0xc47b3f
const timberDark = 0x8a4d24
const timberLight = 0xe3a05b
const timberDeep = 0x5e3318
const creamWall = 0xfff5e2
const creamTrim = 0xfff6e6
const ironDark = 0x38434f
const brass = 0xffcb45
const doorPane = 0x4ca3d6
const lampGlow = 0xfff0c2
const leaf = 0x55b841
const leafDark = 0x3c9433
const soil = 0x5d412e
const flowers = [0xe85a4f, 0xffc845, 0xf27da1, 0xfff5dc]

function lay(k: Kit, x: number, z: number, w: number, d: number, color: number) {
  k.flat(x, 0.016, z, w - 0.026, 0.017, d - 0.026, color)
}

function footing(k: Kit, x: number, z: number, w: number, d: number) {
  lay(k, x, z, w, d, darkSlate)
  k.tile(x, 0.04, z, w, d, warmStone, 0.36)
}

function wallStack(k: Kit, x: number, z: number, w: number, d: number) {
  // Lower timber clapboard dado (y = 0.40..1.60) + upper cream plaster (y = 1.60..3.60).
  k.tile(x, 0.4, z, w, d, timber, 1.2)
  k.tile(x, 1.6, z, w, d, creamWall, lintel - 1.6)
}

// Horizontal timber clapboard courses + oak belt rail along a wall segment
// running parallel to the X axis (facing front +1 or back -1).
function dadoRunX(k: Kit, cx: number, zFace: number, dir: number, span: number) {
  for (const y of [0.46, 0.82, 1.18]) {
    k.box(cx, y, zFace + dir * 0.015, span, 0.28, 0.06, timberLight)
  }
  k.box(cx, 1.52, zFace + dir * 0.025, span, 0.08, 0.06, timberDark)
}

// Horizontal timber clapboard courses + oak belt rail along a wall segment
// running parallel to the Z axis (facing east +1 or west -1).
function dadoRunZ(k: Kit, xFace: number, dir: number, cz: number, span: number) {
  for (const y of [0.46, 0.82, 1.18]) {
    k.box(xFace + dir * 0.015, y, cz, 0.06, 0.28, span, timberLight)
  }
  k.box(xFace + dir * 0.025, 1.52, cz, 0.06, 0.08, span, timberDark)
}

// 1-stud front window flanking the porch entrance at x = ±2, with 2×2 cream
// muntins and a compact timber window flower box tucked cleanly under the sill.
function frontWindow(k: Kit, glass: Kit, x: number) {
  wallStack(k, x, frontWall, 1, 1)

  // Window frame, glass pane and split 2×2 muntins (all layers stepped >= 0.02).
  k.box(x, 1.75, frontWall + 0.52, 0.48, 1.3, 0.08, timberDark)
  k.box(x, 1.81, frontWall + 0.555, 0.4, 1.18, 0.06, creamTrim)
  glass.box(x, 1.85, frontWall + 0.585, 0.34, 1.1, 0.05, doorPane)
  k.box(x, 1.85, frontWall + 0.615, 0.045, 1.1, 0.04, creamTrim)
  for (const t of sides) {
    k.box(x + t * 0.096, 2.38, frontWall + 0.615, 0.148, 0.045, 0.04, creamTrim)
  }
  // Projecting sill (y = 1.63..1.75, clear of y = 1.60 dado rail) and header.
  k.box(x, 1.63, frontWall + 0.58, 0.58, 0.12, 0.24, timberLight)
  k.box(x, 3.05, frontWall + 0.56, 0.6, 0.14, 0.2, timberDark)

  // Compact bracketed window flower box mounted below the y = 1.63 sill.
  for (const t of sides) {
    k.box(x + t * 0.18, 1.04, frontWall + 0.58, 0.09, 0.14, 0.16, timberDark)
  }
  k.box(x, 1.18, frontWall + 0.64, 0.56, 0.22, 0.24, timber)
  k.box(x, 1.38, frontWall + 0.64, 0.6, 0.05, 0.28, timberLight)
  k.box(x, 1.39, frontWall + 0.64, 0.48, 0.04, 0.18, soil)
  for (let i = -1; i <= 1; i++) {
    const fx = x + i * 0.16
    const fz = frontWall + 0.65
    k.box(fx, 1.43, fz, 0.18, 0.1, 0.18, i === 0 ? leaf : leafDark, i * 0.24, 0.16)
    k.cyl(fx, 1.5, fz + 0.02, 0.075, 0.07, flowers[(i + 1 + (x > 0 ? 1 : 0)) % flowers.length], 0.075, 0, 0.14)
    k.cyl(fx, 1.56, fz + 0.03, 0.034, 0.03, i === 0 ? brass : creamTrim, 0.034, 0, 0.14)
  }
}

// 2-stud side cottage window centered at z = -0.5 with timber shutters and a
// lively under-sill flower box.
function sideWindow(k: Kit, glass: Kit, side: number) {
  const x = side * edge
  const cz = -0.5
  wallStack(k, x, cz, 1, 2)

  // Window casing, glass pane and split 2×2 cream muntins.
  k.box(x + side * 0.52, 1.75, cz, 0.08, 1.3, 1.52, timberDark)
  k.box(x + side * 0.555, 1.81, cz, 0.06, 1.18, 1.4, creamTrim)
  glass.box(x + side * 0.585, 1.85, cz, 0.05, 1.1, 1.3, doorPane)
  k.box(x + side * 0.615, 1.85, cz, 0.04, 1.1, 0.065, creamTrim)
  for (const t of sides) {
    k.box(x + side * 0.615, 2.38, cz + t * 0.34, 0.04, 0.06, 0.615, creamTrim)
  }
  k.box(x + side * 0.58, 1.63, cz, 0.24, 0.12, 1.68, timberLight)
  k.box(x + side * 0.56, 3.05, cz, 0.2, 0.14, 1.72, timberDark)

  // Folded honey-timber board shutters flanking the window on z = -2 and z = 1.
  for (const t of sides) {
    const sz = cz + t * 1.08
    k.box(x + side * 0.53, 1.77, sz, 0.06, 1.26, 0.44, timber)
    for (const by of [1.94, 2.78]) {
      k.box(x + side * 0.565, by, sz, 0.03, 0.1, 0.42, timberDark)
    }
  }

  // Timber window box tucked below the y = 1.63 sill.
  for (const t of sides) {
    k.box(x + side * 0.58, 0.98, cz + t * 0.44, 0.18, 0.14, 0.11, timberDark)
  }
  k.box(x + side * 0.64, 1.12, cz, 0.26, 0.24, 1.32, timber)
  k.box(x + side * 0.64, 1.34, cz, 0.3, 0.05, 1.36, timberLight)
  k.box(x + side * 0.64, 1.35, cz, 0.2, 0.04, 1.22, soil)
  for (let i = 0; i < 4; i++) {
    const fz = cz - 0.42 + i * 0.28
    const fx = x + side * 0.66
    k.box(fx, 1.39, fz, 0.22, 0.12, 0.24, i % 2 ? leafDark : leaf, -side * 0.18, (i - 1.5) * 0.16)
    k.cyl(fx + side * 0.02, 1.47, fz, 0.088, 0.08, flowers[i], 0.088, -side * 0.14)
    k.cyl(fx + side * 0.03, 1.54, fz, 0.04, 0.032, i % 2 ? brass : creamTrim, 0.04, -side * 0.14)
  }
}

// 2-stud rear window centered on half-integer seam cx = ±1.5.
function backWindow(k: Kit, glass: Kit, cx: number) {
  wallStack(k, cx, back, 2, 1)
  k.box(cx, 1.75, back - 0.52, 1.44, 1.3, 0.08, timberDark)
  k.box(cx, 1.81, back - 0.555, 1.32, 1.18, 0.06, creamTrim)
  glass.box(cx, 1.85, back - 0.585, 1.22, 1.1, 0.05, doorPane)
  k.box(cx, 1.85, back - 0.615, 0.065, 1.1, 0.04, creamTrim)
  for (const t of sides) {
    k.box(cx + t * 0.32, 2.38, back - 0.615, 0.575, 0.06, 0.04, creamTrim)
  }
  k.box(cx, 1.63, back - 0.58, 1.6, 0.12, 0.24, timberLight)
  k.box(cx, 3.05, back - 0.56, 1.64, 0.14, 0.2, timberDark)
}

// Rustic dark-iron and brass warm wall lantern mounted on the door surround.
function porchLantern(k: Kit, glass: Kit, side: number) {
  const lx = side * 1.61
  k.box(lx, 2.39, 2.615, 0.13, 0.24, 0.05, ironDark)
  k.box(lx, 2.55, 2.68, 0.06, 0.06, 0.14, ironDark)
  k.box(lx, 2.26, 2.74, 0.18, 0.05, 0.18, ironDark)
  glass.box(lx, 2.31, 2.74, 0.14, 0.2, 0.14, lampGlow)
  k.box(lx, 2.51, 2.74, 0.22, 0.06, 0.22, ironDark)
  k.cyl(lx, 2.57, 2.74, 0.042, 0.06, brass)
}

function shell(k: Kit, glass: Kit) {
  // Base backing plates finish the floor, door threshold and central porch
  // walkway at y = 0.033, clear beneath both inward-swinging double doors.
  k.tile(0, 0, -0.5, boardWidth, 6, timberDeep, 0.023)
  k.tile(0, 0, porch, boardWidth, 1, darkSlate, 0.023)

  // Interior timber plank floor across x = -2..2, z = -2..1.
  for (let z = back + 1; z < frontWall; z++) {
    const side = z % 2 ? 1 : -1
    lay(k, side * 1.5, z, 2, 1, porchWood)
    lay(k, -side, z, 3, 1, floorLight)
  }
  // Oak door threshold and flush wood-plank front porch walkway at x = -1, 0, 1.
  lay(k, 0, frontWall, studioCabinDoorWidth, 1, timberDark)
  lay(k, -1, porch, 1, 1, porchWood)
  lay(k, 0, porch, 1, 1, floorLight)
  lay(k, 1, porch, 1, 1, porchWood)

  // Rear stone footing, central bay and continuous rear timber dado relief.
  footing(k, 0, back, boardWidth, 1)
  wallStack(k, 0, back, 1, 1)
  dadoRunX(k, 0, back - 0.487, -1, 6.42)

  // Interior timber baseboards and rear-left stone hearth beneath the (-2, -2) chimney.
  k.box(0, 0.04, -2.465, 4.94, 0.22, 0.05, timberDark)
  k.box(-2, 0.04, -2.42, 0.96, 1.5, 0.12, warmStone)
  k.box(-2, 0.26, -2.35, 0.56, 0.7, 0.04, darkSlate)
  k.box(-2, 1.54, -2.4, 1.12, 0.12, 0.18, timberDark)

  for (const s of sides) {
    const x = s * edge
    footing(k, x, -0.5, 1, 4)
    footing(k, s * 2.5, frontWall, 2, 1)

    // Flanking porch platforms: warm grey stone plinth topped with wooden porch deck.
    lay(k, s * 2.5, porch, 2, 1, darkSlate)
    k.tile(s * 2.5, 0.04, porch, 2, 1, warmStone, 0.267)
    k.box(s * 2.5, 0.31, porch, 2 - 0.026, 0.09, 1 - 0.026, porchWood)

    // Side solid bays at z = -2 and z = 1, continuous side/front dado relief and interior baseboards.
    wallStack(k, x, -2, 1, 1)
    wallStack(k, x, 1, 1, 1)
    dadoRunZ(k, x + s * 0.487, s, -0.5, 5.42)
    dadoRunX(k, s * 2.44, frontWall + 0.487, 1, 1.54)
    k.box(s * 2.465, 0.04, -0.5, 0.05, 0.22, 3.94, timberDark)
    k.box(s * 2, 0.04, 1.535, 0.94, 0.22, 0.05, timberDark)

    // Four sturdy dark-oak corner posts at (±3, -3) and (±3, 2) with light collar bands.
    for (const end of [back, frontWall]) {
      wallStack(k, x, end, 1, 1)
      const pz = end === frontWall ? 2.4 : -3.4
      const px = s * 3.4
      k.box(px, 0.4, pz, 0.32, lintel - 0.42, 0.32, timberDark)
      for (const cy of [1.5, 3.44]) {
        k.box(px, cy, pz, 0.36, 0.1, 0.36, timberLight)
      }
    }

    frontWindow(k, glass, s * 2)
    sideWindow(k, glass, s)
    backWindow(k, glass, s * 1.5)

    // Timber door jamb pilasters at x = ±1.58, preserving clear 3-stud opening [-1.5, 1.5].
    k.box(s * (half + 0.08), 0.04, studioCabinDoorZ, 0.16, lintel - 0.04, 0.18, timberDark)
    porchLantern(k, glass, s)

    // Porch corner timber columns strictly grid-aligned at (±3, 3).
    k.box(x, 0.4, porch, 0.56, 0.36, 0.56, warmStone)
    k.box(x, 0.76, porch, 0.62, 0.08, 0.62, timberLight)
    k.box(x, 0.84, porch, 0.36, 2.56, 0.36, timberDark)
    k.box(x, 3.4, porch, 0.48, 0.08, 0.48, timberLight)
    k.box(x, 3.48, porch, 0.62, 0.12, 0.62, timberDark)
    // Angled timber knee brace supporting the porch header beam.
    k.box(s * 2.63, 3.09, porch, 0.14, 0.58, 0.16, timberDark, s * 0.72)

    // Low front timber porch railing between corner post (±3, 3) and entrance edge (±1.68).
    k.box(s * 1.68, 0.4, 3.22, 0.18, 0.84, 0.18, timberDark)
    k.box(s * 1.68, 1.24, 3.22, 0.22, 0.06, 0.22, timberLight)
    k.box(s * 2.28, 0.54, 3.22, 1.12, 0.1, 0.12, timberDark)
    k.box(s * 2.28, 1.12, 3.22, 1.16, 0.1, 0.16, timberLight)
    for (const bx of [1.98, 2.28, 2.58]) {
      k.box(s * bx, 0.64, 3.22, 0.1, 0.48, 0.1, timber)
    }

    // Low side timber porch railing between corner post (±3, 3) and cabin corner (±3, 2).
    k.box(s * 3.16, 0.54, 2.74, 0.12, 0.1, 0.46, timberDark)
    k.box(s * 3.16, 1.12, 2.74, 0.16, 0.1, 0.5, timberLight)
    for (const bz of [2.62, 2.86]) {
      k.box(s * 3.16, 0.64, bz, 0.1, 0.48, 0.1, timber)
    }

    // Side eaves timber tie-beams across x = ±3, z = -2..2.
    k.tile(x, lintel, 0, 1, boardWidth - 2, timberDark)
    k.box(s * (edge + 0.52), lintel + 0.24, 0, 0.07, 0.13, boardWidth + 0.04, timberLight)
  }

  // Door lintel crown, perimeter eaves timber ring and light-tight ceiling plate.
  k.box(0, lintel, studioCabinDoorZ, studioCabinDoorWidth + 0.36, 0.2, 0.22, timberDark)
  k.box(0, lintel + 0.14, studioCabinDoorZ + 0.04, studioCabinDoorWidth + 0.44, 0.08, 0.18, timberLight)
  k.tile(0, lintel, back, boardWidth, 1, timberDark)
  k.tile(0, lintel, porch, boardWidth, 1, timberDark)
  k.tile(0, lintel, frontWall, 5, 1, creamWall)
  k.tile(0, lintel + 0.2, -0.5, 5, 4, creamWall, 0.2)

  // Front and rear eaves fascia boards + grid-aligned timber rafter tails.
  for (const zDir of sides) {
    k.box(0, lintel + 0.24, zDir * (edge + 0.52), boardWidth + 0.06, 0.13, 0.07, timberLight)
    for (let rx = -edge; rx <= edge; rx++) {
      k.box(rx, lintel + 0.06, zDir * (edge + 0.53), 0.14, 0.14, 0.14, timberDark)
    }
  }
}

function roof(k: Kit, palette: HouseRoofPalette) {
  // Clean east-west gable roof (ridge along X at z = 0, slopes toward ±Z).
  // Slope ratio 1.75 / 3.5 = 0.5 exactly; ridge cap tops at y = 5.98, ridge
  // studs peak at y = 6.18, and the rear-left stone chimney peaks at y = 6.25.
  const base = lintel + 0.4
  const rise = 1.75
  const run = boardWidth / 2
  const pitch = Math.atan2(rise, run)
  const length = Math.hypot(run, rise)
  const tileSlope = 1 / Math.cos(pitch) - 0.025

  // Light-tight attic floor plate inset inside the east/west gable walls.
  k.tile(0, base, 0, boardWidth - 2, boardWidth, palette.dark, 0.16)
  k.tile(0, base + 0.96, 0, boardWidth - 2, 1, palette.dark, 0.52)

  // East & west cream plaster gables with exposed dark-oak timber trusswork
  // and circular attic louver vents (every layer stepped >= 0.02).
  for (const s of sides) {
    const x = s * edge
    k.tile(x, base, 0, 1, 5, creamWall, 0.48)
    for (const t of sides) {
      k.box(x, base, t * 2.72, 0.974, 0.22, 0.52, creamWall)
    }
    k.tile(x, base + 0.48, 0, 1, 3, creamWall, 0.48)
    k.tile(x, base + 0.96, 0, 1, 1, creamWall, 0.5)

    // Timber gable collar beams, queen posts and central king post.
    k.box(s * 3.505, base + 0.02, 0, 0.08, 0.14, 5.56, timberDark)
    k.box(s * 3.505, base + 0.74, 0, 0.08, 0.12, 3.08, timberDark)
    k.box(s * 3.505, base + 0.86, 0, 0.08, 0.68, 0.16, timberDark)
    for (const t of sides) {
      k.box(s * 3.505, base + 0.16, t * 1.15, 0.07, 0.58, 0.12, timberLight)
    }
    // Circular timber louver vent centered in the lower gable bay.
    k.cyl(s * 3.5, base + 0.45 - 0.045, 0, 0.24, 0.09, timberDark, 0.24, Math.PI / 2)
    k.cyl(s * 3.525, base + 0.45 - 0.045, 0, 0.16, 0.09, timberDeep, 0.16, Math.PI / 2)
    for (const dy of [-0.045, 0.045]) {
      k.flat(s * 3.582, base + 0.45 + dy - 0.016, 0, 0.024, 0.032, 0.26, timberLight)
    }
  }

  // Front and rear dark roof underlays sealing all shingle joints.
  for (const s of sides) {
    const angle = s * pitch
    k.box(0, base + rise / 2 - 0.22, s * (run / 2), boardWidth - 0.26, 0.22, length - 0.1, palette.dark, 0, angle)

    // Staggered roof shingle courses aligned to half-stud joints along X.
    for (let row = 1; row <= edge; row++) {
      const y = base + rise * (1 - row / run) - 0.03
      const spans = row === 1 ? [2, 3, 2] : row === 2 ? [3, 2, 2] : [2, 2, 3]
      let joint = -run
      for (const span of spans) {
        const cx = joint + span / 2
        const accent = (row === 1 && cx > 1) || (row === 2 && cx < 0) || (row === 3 && cx > 0)
        k.box(cx, y, s * row, span - 0.026, 0.24, tileSlope, accent ? palette.light : palette.main, 0, angle)
        joint += span
      }
    }

    // Timber gable bargeboards framing both east/west roof rakes cleanly.
    for (const end of sides) {
      k.box(end * (run + 0.01), base + rise / 2 - 0.15, s * (run / 2), 0.14, 0.26, length + 0.04, timberDark, 0, angle)
      k.box(end * (run + 0.08), base + rise / 2 - 0.12, s * (run / 2), 0.05, 0.1, length + 0.06, timberLight, 0, angle)
    }
  }

  // Main east-west ridge cap along z = 0 with 7 grid-aligned studs at x = -3..3.
  k.tile(0, base + rise - 0.12, 0, boardWidth, 1, palette.dark, 0.36)
  for (let x = -edge; x <= edge; x++) {
    k.gridStud(x, base + rise + 0.23, 0, palette.dark)
  }

  // Compact stone masonry chimney strictly grid-aligned at rear-left (-2, -2).
  k.tile(-2, 4.3, -2, 1, 1, warmStone, 1.467)
  k.box(-2, 5.04, -2, 1.04, 0.16, 1.04, stoneLight)
  k.box(-2, 5.76, -2, 1.06, 0.12, 1.06, stoneLight)
  k.box(-2, 5.88, -2, 1.12, 0.14, 1.12, darkSlate)
  k.box(-2, 6.02, -2, 0.72, 0.06, 0.72, darkSlate)
  k.cyl(-2, 6.08, -2, 0.21, 0.14, warmStone, 0.19)
  k.cyl(-2, 6.15, -2, 0.14, 0.1, darkSlate)
}

// Centered double inward-swinging cabin doors (unique exterior-interior sync
// reference): warm oak frame, honey-wood lower vertical planks with deep grooves,
// light-wood horizontal rails, upper 2×2 cream grid window with light-blue glass,
// dark iron outer strap hinges and central brass pull handles.
function doorLeaf(side: number, view: LampView) {
  const k = new Kit()
  const leafGlass = new Kit()
  const inward = -side
  const center = (inward * half) / 2

  // Solid warm-oak door slab (z = 0.00..0.06, y = 0.05..3.55, clear above y = 0.033 sill).
  k.box(center, 0.05, 0.03, half - 0.024, lintel - 0.1, 0.06, timberDark)

  // Light-oak horizontal trim rails (z_front = 0.084, +0.024 proud of slab).
  for (const y of [0.16, 1.58, 3.36]) {
    k.box(center, y, 0.072, 1.08, 0.1, 0.024, timberLight)
  }

  // Lower recessed deep-wood groove panel (z_front = 0.080) with 3 vertical
  // honey-wood planks (z_front = 0.102, +0.022 proud of groove backing).
  k.box(center, 0.3, 0.07, 1.04, 1.22, 0.02, timberDeep)
  for (const offset of [-0.32, 0, 0.32]) {
    k.box(center + offset, 0.36, 0.09, 0.28, 1.1, 0.024, timber)
  }

  // Upper 2×2 cream-white wood grid window with glowing light-blue glass.
  k.box(center, 1.76, 0.07, 1.04, 1.52, 0.024, creamTrim)
  leafGlass.box(center, 1.86, 0.092, 0.86, 1.32, 0.02, doorPane)
  k.box(center, 1.86, 0.112, 0.06, 1.32, 0.024, creamTrim)
  for (const t of sides) {
    k.box(center + t * 0.23, 2.49, 0.112, 0.4, 0.06, 0.024, creamTrim)
  }

  // Outer dark-iron hinge barrels on the pivot axis and decorative strap plates.
  for (const y of [0.48, 2.86]) {
    k.cyl(0, y, 0, 0.072, 0.36, ironDark)
    k.box(inward * 0.11, y + 0.12, 0.074, 0.18, 0.11, 0.024, ironDark)
  }

  // Central brass pull handle mounted cleanly on the inner meeting stile.
  k.box(inward * 1.37, 1.44, 0.072, 0.09, 0.44, 0.024, brass)
  for (const y of [1.52, 1.8]) {
    k.cyl(inward * 1.37, y, 0.096, 0.032, 0.036, brass, 0.032, 0, Math.PI / 2)
  }
  k.box(inward * 1.37, 1.5, 0.116, 0.048, 0.34, 0.032, brass)

  const leaf = k.build()
  lawnLamp(leaf, leafGlass, view)
  leaf.name = side < 0 ? 'studio-cabin-door-left' : 'studio-cabin-door-right'
  leaf.userData.motion = true
  leaf.position.set(side * half, 0, studioCabinDoorZ)
  return leaf
}

export function studioCabin(view: LampView = 'map', roofColor?: HouseRoofColorId) {
  const palette = resolveHouseRoofPalette('studioCabin', roofColor)
  const k = new Kit()
  const glass = new Kit()
  shell(k, glass)
  roof(k, palette)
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
