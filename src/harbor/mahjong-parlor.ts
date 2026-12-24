import { Group } from 'three'
import { Kit, release } from './bricks'
import { lawnLamp, signLamp, signLampFace, type LampView } from './line-light'
import { mountMahjongSign } from './mahjong-sign'
import { boardEdge as edge, boardWidth } from './plot-grid'
import { tavernDoorHeight as lintel, tavernDoorWidth, tavernDoorZ } from './tavern-layout'

// Local coordinate convention (1×1 plot, 7×7 studs, stud centers -3..3):
// - Center (0, 0, 0), x ∈ [-3.5, 3.5], z ∈ [-3.5, 3.5].
// - Front wall at z = 3, rear wall at z = -3, side walls at x = ±3.
// - Doorway spans columns -1, 0, 1 (x ∈ [-1.5, 1.5]), hinged at (±1.5, 0, 3.5).
const sides = [-1, 1] as const
const half = tavernDoorWidth / 2
const front = tavernDoorZ - 0.5 // z = 3
const back = -edge // z = -3

// Japanese Riichi Mahjong Parlor (雀庄) ABS palette
const wallCream = 0xf7ecd2
const stone = 0x8f98a4
const slateDark = 0x435163
const cedarDark = 0x3b2014
const timber = 0x4d2a1a
const timberMid = 0x7a4324
const hinoki = 0xb87638
const tatamiA = 0xd9cf94
const tatamiB = 0xc9be7f
const jadePrimary = 0x1b6b4b
const jadeAccent = 0x288f64
const jadeDark = 0x134d36
const signBack = 0x0f3023
const brass = 0xffcb45
const iron = 0x262e38
const shojiPaper = 0xffe09c
const lampWarm = 0xffebbc
const lanternRed = 0xd93829
const lanternRib = 0x991e14
const bambooLeaf = 0x389c56
const bambooStalk = 0x62b852

// Stud-aligned Japanese shoji lattice window bay (1-stud or 2-stud span).
function shojiWindowBay(
  k: Kit,
  glass: Kit,
  x: number,
  z: number,
  dx: number,
  dz: number,
  span: number,
) {
  const w = dx ? 1 : span
  const d = dz ? 1 : span
  k.tile(x, 0.4, z, w, d, wallCream, lintel - 0.4)
  const width = span - 0.23
  function frame(
    kit: Kit,
    u: number,
    y: number,
    relief: number,
    length: number,
    h: number,
    depth: number,
    color: number,
  ) {
    kit.box(
      x + dx * (0.5 + relief) + dz * u,
      y,
      z + dz * (0.5 + relief) - dx * u,
      dx ? depth : length,
      h,
      dz ? depth : length,
      color,
    )
  }
  // Lower dark cedar wainscot (koshi-ita) cleanly below the y = 0.91 sill
  frame(k, 0, 0.42, 0.015, span - 0.08, 0.47, 0.06, timber)
  // Window surround, glowing shoji rice-paper pane, and kumiko lattice bars
  frame(k, 0, 1.02, 0.005, width + 0.16, 2.04, 0.15, timber)
  frame(glass, 0, 1.16, 0.1, width - 0.07, 1.78, 0.072, shojiPaper)
  // Kumiko horizontal rails
  for (const ry of [1.62, 2.06, 2.50]) {
    frame(k, 0, ry, 0.145, width - 0.02, 0.075, 0.06, timberMid)
  }
  // Kumiko vertical mullions (1 for 1-stud bay, 2 for 2-stud bay)
  if (span > 1) {
    for (const u of [-width * 0.26, 0, width * 0.26]) {
      frame(k, u, 1.15, 0.145, 0.075, 1.8, 0.06, timberMid)
    }
  } else {
    frame(k, 0, 1.15, 0.145, 0.075, 1.8, 0.06, timberMid)
  }
  // Projecting cedar sill and lintel cap
  frame(k, 0, 0.91, 0.075, width + 0.22, 0.19, 0.35, timber)
  frame(k, 0, 3.0, 0.06, width + 0.22, 0.18, 0.28, timber)
}

// Parlor shell: stone footing, tatami floor, timber-framed plaster walls,
// shoji windows, jade eaves, hanging red lanterns and dwarf bamboo planters.
function parlorShell(k: Kit, glass: Kit, lanternGlass: Kit) {
  k.tile(0, 0, 0, boardWidth, boardWidth, cedarDark, 0.023)
  function lay(x: number, z: number, w: number, d: number, color: number) {
    k.flat(x, 0.016, z, w - 0.026, 0.017, d - 0.026, color)
  }
  function footing(x: number, z: number, w: number, d: number) {
    lay(x, z, w, d, slateDark)
    k.tile(x, 0.04, z, w, d, stone, 0.36)
  }

  // Tatami interior flooring visible when the double doors swing open
  for (let z = back + 1; z < front; z++) {
    const side = z % 2 ? 1 : -1
    lay(side * 1.5, z, 2, 1, tatamiA)
    lay(-side, z, 3, 1, tatamiB)
  }
  // Flush wood doorway threshold & rear stone footing + center pier
  lay(0, front, tavernDoorWidth, 1, hinoki)
  footing(0, back, boardWidth, 1)
  k.tile(0, 0.4, back, 1, 1, wallCream, lintel - 0.4)
  k.box(0, 0.42, back - 0.515, 0.92, 0.47, 0.06, timber)
  k.box(0, 0.89, back - 0.515, 0.14, lintel - 0.91, 0.08, timber)

  for (const s of sides) {
    const x = s * edge
    footing(x, 0, 1, boardWidth - 2)
    footing(s * (half + 1), front, 2, 1)

    // Mid-side pier (x = ±3, z = 0) with dark timber vertical post & wainscot
    k.tile(x, 0.4, 0, 1, 1, wallCream, lintel - 0.4)
    k.box(s * (edge + 0.515), 0.42, 0, 0.06, 0.47, 0.92, timber)
    k.box(s * (edge + 0.515), 0.89, 0, 0.08, lintel - 0.91, 0.14, timber)

    // Four timber corner columns (x = ±3, z = ±3) with brass plinth & header collars
    for (const end of [back, front]) {
      k.tile(x, 0.4, end, 1, 1, timber, lintel - 0.4)
      k.box(s * (edge + 0.3), 0.42, end + Math.sign(end) * 0.3, 0.48, 0.18, 0.48, brass)
      k.box(s * (edge + 0.3), 3.0, end + Math.sign(end) * 0.3, 0.48, 0.18, 0.48, brass)
    }

    // Front 1-stud shoji window, rear 2-stud shoji window, two side 2-stud shoji windows
    shojiWindowBay(k, glass, s * (half + 0.5), front, 0, 1, 1)
    shojiWindowBay(k, glass, s * 1.5, back, 0, -1, 2)
    for (const z of [-1.5, 1.5]) {
      shojiWindowBay(k, glass, x, z, s, 0, 2)
    }

    // Cornice side plates
    k.tile(x, lintel, 0, 1, boardWidth - 2, timber)
    // Door jamb clear of the inward-swinging leaves
    k.box(s * (half + 0.075), 0.04, tavernDoorZ, 0.15, lintel - 0.04, 0.15, timber)

    // Japanese jade-emerald eave canopies over each front wing (x ∈ [1.51, 3.49])
    for (let i = 0; i < 4; i++) {
      const u = half + 0.25 + i * 0.5
      const ribColor = i % 2 === 0 ? jadePrimary : jadeAccent
      k.box(s * u, 3.39, tavernDoorZ + 0.16, 0.48, 0.18, 0.72, ribColor, 0, 0.24)
      k.box(s * u, 3.19, tavernDoorZ + 0.48, 0.48, 0.18, 0.12, timber)
    }
    for (const bx of [half + 0.14, edge + 0.36]) {
      k.box(s * bx, 3.16, tavernDoorZ + 0.22, 0.08, 0.09, 0.42, iron, 0, -0.3)
    }

    // Twin festive red Japanese hanging lanterns (chochin) mounted on outer corner pillars,
    // clear of both the doorway swing [-1.5, 1.5] and the front shoji window [1.62, 2.38]
    const lx = s * 2.94
    const lz = tavernDoorZ + 0.36
    k.box(lx, 3.06, tavernDoorZ + 0.18, 0.09, 0.08, 0.42, iron)
    k.cyl(lx, 2.90, lz, 0.03, 0.16, iron)
    k.cyl(lx, 2.80, lz, 0.16, 0.10, iron)
    lanternGlass.cyl(lx, 2.34, lz, 0.21, 0.46, lanternRed)
    for (const ry of [2.42, 2.57, 2.72]) {
      k.cyl(lx, ry, lz, 0.23, 0.04, lanternRib)
    }
    k.cyl(lx, 2.24, lz, 0.16, 0.10, iron)
    k.cyl(lx, 2.08, lz, 0.045, 0.16, brass)

    // Dwarf bamboo planters flanking the entrance (strictly outside [-1.5, 1.5] and top < 0.91 sill)
    const px = s * 2.42
    const pz = tavernDoorZ + 0.28
    k.box(px, 0.04, pz, 1.18, 0.42, 0.38, timber)
    k.box(px, 0.46, pz, 1.24, 0.06, 0.42, timberMid)
    for (const [ox, h] of [[-0.32, 0.30], [0, 0.36], [0.32, 0.28]] as const) {
      k.cyl(px + ox, 0.52, pz, 0.06, h, bambooStalk)
      k.box(px + ox, 0.52 + h - 0.10, pz, 0.24, 0.12, 0.22, bambooLeaf)
    }
  }

  // Full front & rear cornice beams + subtle brass fascia accent
  for (const z of [back, front]) {
    k.tile(0, lintel, z, boardWidth, 1, timber)
  }
}

// Stud-aligned Japanese kawara jade-emerald tile roof with raised ribs and golden finials.
function parlorRoof(k: Kit) {
  const base = lintel + 0.4 // y = 4.0
  const rise = 1.44
  const run = boardWidth / 2 // 3.5
  const pitch = Math.atan2(rise, run)
  const length = Math.hypot(run, rise)

  // Base roof plate & stepped gable walls (stud-aligned)
  k.tile(0, base, 0, boardWidth, boardWidth, timber, 0.2)
  for (const z of [back, front]) {
    k.tile(0, base + 0.2, z, 5, 1, wallCream, 0.39)
    k.tile(0, base + 0.59, z, 3, 1, wallCream, 0.39)
  }
  k.tile(0, base + 0.98, 0, 1, boardWidth, timber, 0.42)

  // Rear gable timber decorative cross-bar & golden crest
  k.box(0, base + 0.56, back - 0.515, 2.6, 0.12, 0.07, timber)
  k.box(0, base + 0.22, back - 0.515, 0.14, 0.72, 0.07, timber)
  k.box(0, base + 0.46, back - 0.56, 0.42, 0.42, 0.06, brass, Math.PI / 4)

  // Sloped kawara tile courses + raised tile ribs aligned on integer z = -3..3
  for (const s of sides) {
    const angle = -s * pitch
    k.box(s * run / 2, base + rise / 2 - 0.22, 0, length - 0.12, 0.26, boardWidth - 0.28, jadeDark, angle)
    for (let row = 1; row <= edge; row++) {
      const y = base + rise * (1 - row / run)
      const spans = row % 2 ? [2, 3, 2] : [3, 2, 2]
      let joint = -run
      for (const span of spans) {
        const z = joint + span / 2
        const color = (row === 2 && z < 0) || (row === 1 && z > 1) ? jadeAccent : jadePrimary
        k.box(s * row, y - 0.035, z, 1 / Math.cos(pitch) - 0.025, 0.25, span - 0.026, color, angle)
        joint += span
      }
    }
    // Raised kawara tile ribs proud of roof tile deck (>= 0.05 clearance, zero Z-fighting)
    for (let rz = -edge; rz <= edge; rz++) {
      k.box(s * (run / 2 + 0.02), base + rise / 2 + 0.14, rz, length - 0.14, 0.12, 0.15, jadeAccent, angle)
    }
    // Dark cedar bargeboards + golden eave corner caps
    for (const t of sides) {
      k.box(s * run / 2, base + rise / 2 - 0.25, t * (run - 0.08), length - 0.2, 0.51, 0.21, timber, angle)
      k.box(s * (run + 0.04), base - 0.06, t * (run - 0.06), 0.22, 0.2, 0.24, brass)
    }
  }

  // Jade ridge beam (mune), stud-aligned golden ridge studs, and twin golden ridge finials
  k.tile(0, base + 1.4, 0, 1, boardWidth, jadeAccent)
  for (let z = back + 1; z <= front - 1; z++) {
    k.gridStud(0, base + 1.79, z, brass)
  }
  // Rear finial at z = -3 and front finial at z = 2.98 (clear of signboard back at z = 3.39)
  for (const [fz, studZ] of [[-3.0, -3], [2.98, 3]] as const) {
    k.box(0, base + 1.80, fz, 0.72, 0.18, 0.50, timber)
    k.box(0, base + 1.98, fz, 0.44, 0.34, 0.30, brass)
    k.gridStud(0, base + 2.31, studZ, brass)
  }
}

// Storefront signboard + twin night-lit lamps (matching tavern.ts & shops.ts layout).
const signY = 4.84
const signZ = tavernDoorZ + 0.4 // z = 3.90
const faceWidth = 2.64
const faceHeight = 2.11
const lampX = 1.22
const lampY = 1.01
const signPaint = signLampFace(faceWidth, faceHeight, lampX, lampY)

function storefrontSign(root: Group, k: Kit, view: LampView) {
  const face = new Kit()
  const glass = new Kit()
  k.box(0, signY - 1.175, signZ - 0.32, 2.92, 2.35, 0.38, jadePrimary)
  face.box(0, signY - faceHeight / 2, signZ - 0.09, faceWidth, faceHeight, 0.13, signBack)
  k.box(0, lintel, signZ - 0.26, 3.12, 0.19, 0.5, brass)
  for (const s of sides) {
    k.cyl(s * 1.19, signY - 0.055, signZ - 0.026, 0.071, 0.11, brass, 0.071, 0, Math.PI / 2)
    const x = s * lampX
    const y = signY + lampY
    k.box(x, y - 0.14, signZ - 0.1, 0.19, 0.23, 0.2, iron)
    k.box(x, y + 0.06, signZ - 0.03, 0.4, 0.095, 0.29, jadePrimary)
    glass.box(x, y - 0.07, signZ + 0.045, 0.3, 0.14, 0.13, lampWarm)
  }
  signLamp(root, face, glass, view, signPaint)
}

// Double inward-swinging wood-and-shoji doors hinged at x = ±1.5, z = 3.5.
function parlorDoorLeaf(side: number, view: LampView) {
  const k = new Kit()
  const glass = new Kit()
  const inward = -side
  const center = inward * half / 2
  // Main cedar door slab
  k.box(center, 0.04, 0.027, half - 0.024, lintel - 0.09, 0.05, timberMid)
  // Horizontal dark timber rails (cleanly proud of slab face z = 0.052)
  for (const y of [0.16, 1.23, 3.29]) {
    k.box(center, y, 0.064, half - 0.12, 0.14, 0.02, timber)
  }
  // Lower recessed panel
  k.box(center, 0.4, 0.064, half - 0.32, 0.69, 0.02, timber)
  k.box(center, 0.49, 0.084, half - 0.48, 0.51, 0.016, hinoki)
  // Upper shoji window panel (glowing warm amber at night) + wooden lattice
  k.box(center, 1.86, 0.064, half - 0.32, 1.31, 0.02, timber)
  glass.box(center, 1.97, 0.084, half - 0.49, 1.09, 0.016, shojiPaper)
  k.flat(center, 1.95, 0.104, 0.08, 1.13, 0.016, hinoki)
  for (const ry of [2.25, 2.65]) {
    k.flat(center, ry, 0.104, half - 0.47, 0.075, 0.016, hinoki)
  }
  // Brass hinge barrels & vertical brass bar pulls
  for (const y of [0.42, 2.82]) k.cyl(0, y, 0, 0.095, 0.41, brass)
  for (const y of [1.51, 1.87]) k.cyl(inward * 1.25, y, 0.074, 0.077, 0.032, brass, 0.077, 0, Math.PI / 2)
  k.box(inward * 1.25, 1.58, 0.098, 0.105, 0.4, 0.02, brass)
  const leaf = k.build()
  lawnLamp(leaf, glass, view)
  leaf.name = side < 0 ? 'mahjong-door-left' : 'mahjong-door-right'
  leaf.userData.motion = true
  leaf.position.set(side * half, 0, tavernDoorZ)
  return leaf
}

export function mahjongParlor(view: LampView) {
  const k = new Kit()
  const glass = new Kit()
  const lanternGlass = new Kit()

  parlorShell(k, glass, lanternGlass)
  parlorRoof(k)

  const root = new Group()
  const left = parlorDoorLeaf(-1, view)
  const right = parlorDoorLeaf(1, view)
  storefrontSign(root, k, view)

  root.add(k.build(), left, right)
  lawnLamp(root, glass, view)
  lawnLamp(root, lanternGlass, view)

  const disposeSign = mountMahjongSign(root, 0, signY, signZ, 1.98)

  function setDoorOpen(fraction: number) {
    const angle = Math.max(0, Math.min(1, fraction)) * Math.PI / 2
    left.rotation.y = angle
    right.rotation.y = -angle
  }

  return {
    root,
    setDoorOpen,
    dispose: () => {
      disposeSign()
      release(root)
    },
  }
}
