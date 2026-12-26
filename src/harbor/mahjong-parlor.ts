import { Group } from 'three'
import { Kit, release } from './bricks'
import { lawnLamp, signLamp, signLampFace, type LampView } from './line-light'
import { mountMahjongSign } from './mahjong-sign'
import { boardEdge as edge, boardWidth } from './plot-grid'
import { tavernDoorHeight as lintel, tavernDoorWidth, tavernDoorZ } from './tavern-layout'

// Local coordinate convention (1×1 plot, 7×7 studs, stud centers -3..3):
// - Center (0, 0, 0), x ∈ [-3.5, 3.5], z ∈ [-3.5, 3.5].
// - Ground floor: 7×7 perimeter, front wall z = 3, rear wall z = -3, side walls x = ±3.
// - Doorway spans columns -1, 0, 1 (x ∈ [-1.5, 1.5]), hinged at (±1.5, 0, 3.5), height 3.6.
// - Visitor walk channel: x ∈ [-1.5, 1.5], z ∈ [0.2, 4.5], y ∈ [0, 3.0] kept unobstructed.
// - Second floor: 5×5 pavilion inset aligned to stud centers -2..2 (x, z ∈ [-2.5, 2.5]).
const sides = [-1, 1] as const
const half = tavernDoorWidth / 2
const front = tavernDoorZ - 0.5 // z = 3
const back = -edge // z = -3

// Two-tier East Asian / Showa Mahjong Pavilion (雀庄 · 麻将馆) ABS palette
const wallCream = 0xf5ebd2
const ivory = 0xfaf6e8
const stone = 0x8a939e
const slateDark = 0x3f4c5c
const cedarDark = 0x2f1a11
const timber = 0x452517
const timberMid = 0x733f22
const hinoki = 0xba7a3c
const vermilion = 0xb82924
const vermilionDark = 0x7d1916
const tatamiA = 0xd9cf94
const tatamiB = 0xc9be7f
const jadePrimary = 0x186e4c
const jadeAccent = 0x269666
const jadeDark = 0x104732
const tileGreenBack = 0x1c8a56
const tileRedMark = 0xd62828
const feltGreen = 0x1e7d4b
const signBack = 0x0d2b1f
const brass = 0xffc83d
const iron = 0x242c36
const shojiPaper = 0xffe29e
const lampWarm = 0xfff0c4
const lanternRed = 0xe03a2b
const lanternRib = 0x941b12
const bambooLeaf = 0x369c54
const bambooStalk = 0x62b852

// Stud-aligned ground-floor shoji window bay with glazed jade wainscot
// and green-and-gold fretwork lattice (1-stud or 2-stud span).
function groundWindowBay(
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
  const width = span - 0.24

  function layer(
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

  // Deep glazed jade tile lower skirt (y = 0.42..0.88) + gold trim rail
  layer(k, 0, 0.42, 0.02, span - 0.06, 0.44, 0.06, jadeDark)
  layer(k, 0, 0.86, 0.04, span - 0.06, 0.06, 0.06, brass)

  // Window surround, glowing shoji pane, and green-gold kumiko lattice
  layer(k, 0, 1.02, 0.015, width + 0.16, 2.02, 0.12, timber)
  layer(glass, 0, 1.14, 0.095, width - 0.08, 1.78, 0.06, shojiPaper)

  // Lattice bars clearly proud of glass front (0.095 + 0.03 = 0.125 -> bars at 0.155, back 0.135)
  for (const ry of [1.58, 2.03, 2.48]) {
    layer(k, 0, ry, 0.155, width - 0.04, 0.065, 0.04, jadePrimary)
  }
  if (span > 1) {
    for (const u of [-width * 0.28, 0, width * 0.28]) {
      layer(k, u, 1.13, 0.155, 0.065, 1.80, 0.04, jadePrimary)
    }
    // Gold fretwork accent diamond in center of 2-stud windows
    layer(k, 0, 1.94, 0.185, 0.26, 0.24, 0.03, brass)
  } else {
    layer(k, 0, 1.13, 0.155, 0.065, 1.80, 0.04, jadePrimary)
    layer(k, 0, 1.95, 0.185, 0.18, 0.20, 0.03, brass)
  }

  // Projecting cedar sill and lintel cap
  layer(k, 0, 0.92, 0.08, width + 0.22, 0.16, 0.28, timber)
  layer(k, 0, 3.00, 0.065, width + 0.22, 0.16, 0.24, timber)
}

// Interior Easter egg: miniature emerald-felt 3D mahjong table with four tile walls
// and cushions at z = -1.35 (strictly behind tavernInsideZ = 0.5 and clear of door sweep).
function interiorMahjongTable(k: Kit) {
  const tz = -1.35
  // Pedestal base & column
  k.box(0, 0.04, tz, 0.62, 0.08, 0.62, timber)
  k.box(0, 0.12, tz, 0.32, 0.56, 0.32, timber)
  // Wooden table frame & raised emerald green felt surface
  k.box(0, 0.68, tz, 1.16, 0.12, 1.16, timberMid)
  k.box(0, 0.80, tz, 0.98, 0.05, 0.98, feltGreen)
  // Center golden compass / dice plate
  k.box(0, 0.85, tz, 0.22, 0.025, 0.22, brass)

  // Four miniature ivory mahjong tile walls (牌山) with green tile backs
  for (const s of sides) {
    // North/South walls along X
    k.box(0, 0.85, tz + s * 0.33, 0.54, 0.055, 0.08, ivory)
    k.box(0, 0.905, tz + s * 0.33, 0.54, 0.025, 0.08, tileGreenBack)
    // East/West walls along Z
    k.box(s * 0.33, 0.85, tz, 0.08, 0.055, 0.54, ivory)
    k.box(s * 0.33, 0.905, tz, 0.08, 0.025, 0.54, tileGreenBack)
  }

  // Four floor cushions (zabuton) around the table:
  // rear-most z = -2.31 (inside back wall -2.5), front-most z = -0.39 (clear of z = 0.2)
  for (const [cx, cz] of [[0, tz - 0.79], [0, tz + 0.79], [-0.79, tz], [0.79, tz]] as const) {
    k.box(cx, 0.04, cz, 0.34, 0.10, 0.34, vermilionDark)
    k.box(cx, 0.14, cz, 0.26, 0.025, 0.26, brass)
  }
}

// 3D Mahjong Tile Pillar + Red-Gold Lucky Lantern flanking the entrance (|x| > 1.5).
function mahjongTilePillar(k: Kit, lanternGlass: Kit, side: number) {
  const px = side * 2.96
  const pz = tavernDoorZ + 0.28 // z = 3.78, outside front wall z = 3.5

  // Stone plinth + gold collar
  k.box(px, 0.04, pz, 0.56, 0.28, 0.42, slateDark)
  k.box(px, 0.32, pz, 0.50, 0.06, 0.38, brass)

  // Two stacked 3D mahjong tiles (vibrant green back + crisp ivory front face)
  for (const [idx, ty] of [[0, 0.40], [1, 1.18]] as const) {
    // Dark separator groove beneath upper tile
    if (idx === 1) k.box(px, 1.12, pz, 0.40, 0.06, 0.30, timber)
    // Green back layer (z ∈ [3.57, 3.71]) and ivory front face (z ∈ [3.73, 3.93])
    k.box(px, ty, pz - 0.14, 0.48, 0.70, 0.14, tileGreenBack)
    k.box(px, ty, pz + 0.05, 0.48, 0.70, 0.20, ivory)
    // Carved tile face motif on front (z = 3.945, proud of ivory front 3.93)
    const markColor = idx === 0 ? tileRedMark : tileGreenBack
    k.box(px, ty + 0.20, pz + 0.165, 0.20, 0.28, 0.03, markColor)
    k.box(px, ty + 0.30, pz + 0.188, 0.08, 0.08, 0.02, brass)
  }

  // Vermilion lantern neck + glowing red-gold chochin lantern + mini jade cap
  k.box(px, 1.90, pz, 0.26, 0.24, 0.26, vermilion)
  k.cyl(px, 2.14, pz, 0.16, 0.08, iron)
  lanternGlass.cyl(px, 2.22, pz, 0.21, 0.52, lanternRed)
  for (const ry of [2.32, 2.48, 2.64]) {
    k.cyl(px, ry, pz, 0.232, 0.035, lanternRib)
  }
  k.cyl(px, 2.74, pz, 0.17, 0.08, iron)
  k.box(px, 2.82, pz, 0.44, 0.10, 0.44, jadePrimary)
  k.cyl(px, 2.92, pz, 0.08, 0.14, brass)
}

// Ground floor shell (7×7, y = 0..3.6): bluestone footing, tatami floor,
// vermilion columns, glazed jade wainscot, shoji windows, Noren curtain,
// flanking mahjong tile pillars, bamboo planters, and interior mahjong table.
function groundFloor(k: Kit, glass: Kit, lanternGlass: Kit) {
  k.tile(0, 0, 0, boardWidth, boardWidth, cedarDark, 0.023)
  function lay(x: number, z: number, w: number, d: number, color: number) {
    k.flat(x, 0.016, z, w - 0.026, 0.017, d - 0.026, color)
  }
  function footing(x: number, z: number, w: number, d: number) {
    lay(x, z, w, d, slateDark)
    k.tile(x, 0.04, z, w, d, stone, 0.36)
  }

  // Tatami interior flooring visible when double doors swing open
  for (let z = back + 1; z < front; z++) {
    const side = z % 2 ? 1 : -1
    lay(side * 1.5, z, 2, 1, tatamiA)
    lay(-side, z, 3, 1, tatamiB)
  }
  // Flush warm hinoki threshold & rear stone footing + center pier
  lay(0, front, tavernDoorWidth, 1, hinoki)
  footing(0, back, boardWidth, 1)
  k.tile(0, 0.4, back, 1, 1, wallCream, lintel - 0.4)
  k.box(0, 0.42, back - 0.52, 0.94, 0.44, 0.06, jadeDark)
  k.box(0, 0.86, back - 0.54, 0.94, 0.06, 0.06, brass)
  k.box(0, 0.92, back - 0.53, 0.18, lintel - 0.94, 0.08, vermilion)

  for (const s of sides) {
    const x = s * edge
    footing(x, 0, 1, boardWidth - 2)
    footing(s * (half + 1), front, 2, 1)

    // Mid-side pier (x = ±3, z = 0) with glazed jade skirt & vermilion pilaster
    k.tile(x, 0.4, 0, 1, 1, wallCream, lintel - 0.4)
    k.box(s * (edge + 0.52), 0.42, 0, 0.06, 0.44, 0.94, jadeDark)
    k.box(s * (edge + 0.54), 0.86, 0, 0.06, 0.06, 0.94, brass)
    k.box(s * (edge + 0.53), 0.92, 0, 0.08, lintel - 0.94, 0.18, vermilion)

    // Four vermilion corner columns (x = ±3, z = ±3) with brass plinth & capital bands
    for (const end of [back, front]) {
      k.tile(x, 0.4, end, 1, 1, vermilion, lintel - 0.4)
      k.box(s * (edge + 0.3), 0.42, end + Math.sign(end) * 0.3, 0.48, 0.20, 0.48, brass)
      k.box(s * (edge + 0.3), 3.06, end + Math.sign(end) * 0.3, 0.48, 0.20, 0.48, brass)
    }

    // Front 1-stud window, rear 2-stud windows, side 2-stud windows
    groundWindowBay(k, glass, s * (half + 0.5), front, 0, 1, 1)
    groundWindowBay(k, glass, s * 1.5, back, 0, -1, 2)
    for (const z of [-1.5, 1.5]) {
      groundWindowBay(k, glass, x, z, s, 0, 2)
    }

    // Vermilion door jamb clear of inward-swinging leaves (x = ±1.58)
    k.box(s * (half + 0.08), 0.04, tavernDoorZ, 0.16, lintel - 0.04, 0.18, vermilion)

    // Flanking 3D mahjong tile pillars with glowing red-gold lanterns
    mahjongTilePillar(k, lanternGlass, s)

    // Dwarf bamboo planters between doorway and tile pillar (strictly outside [-1.5, 1.5])
    const bx = s * 2.04
    const bz = tavernDoorZ + 0.24
    k.box(bx, 0.04, bz, 0.82, 0.38, 0.34, timber)
    k.box(bx, 0.42, bz, 0.88, 0.06, 0.38, brass)
    for (const [ox, h] of [[-0.24, 0.28], [0, 0.36], [0.24, 0.26]] as const) {
      k.cyl(bx + ox, 0.48, bz, 0.055, h, bambooStalk)
      k.box(bx + ox, 0.48 + h - 0.09, bz, 0.22, 0.11, 0.20, bambooLeaf)
    }
  }

  // Entrance Noren curtain (y = 3.05..3.54, z = 3.72: strictly above y = 3.0 visitor channel
  // and safely in front of the inward-swinging door leaves at z = 3.5..3.61)
  const norenZ = tavernDoorZ + 0.22
  k.box(0, 3.48, norenZ, 2.96, 0.06, 0.06, timber)
  for (const s of sides) {
    k.cyl(s * 1.48, 3.47, norenZ, 0.05, 0.08, brass)
  }
  const norenPanels: readonly [number, number][] = [
    [-1.02, jadePrimary],
    [-0.34, vermilion],
    [0.34, vermilion],
    [1.02, jadePrimary],
  ]
  for (const [nx, color] of norenPanels) {
    k.box(nx, 3.08, norenZ, 0.60, 0.40, 0.04, color)
    k.box(nx, 3.05, norenZ, 0.62, 0.03, 0.055, brass)
    k.box(nx, 3.21, norenZ + 0.032, 0.16, 0.16, 0.02, ivory)
  }

  // Interior 3D mahjong table behind the visitor walk zone
  interiorMahjongTable(k)
}

// First-floor four-sided heavy jade eaves (一层四面重檐, y = 3.60..4.26)
// with raised tile ribs aligned on integer studs and upturned golden corner wings.
function lowerHeavyEaves(k: Kit) {
  // Perimeter vermilion & timber cornice ring (7×7)
  for (const z of [back, front]) {
    k.tile(0, lintel, z, boardWidth, 1, vermilion, 0.24)
  }
  for (const s of sides) {
    k.tile(s * edge, lintel, 0, 1, boardWidth - 2, vermilion, 0.24)
  }

  // Four-sided sloped emerald tile skirt from outer edge ±3.85 up to 2nd-floor base ±2.45
  const run = 1.40
  const rise = 0.52
  const pitch = Math.atan2(rise, run)
  const slopeLen = Math.hypot(run, rise)
  const midOff = 3.15
  const midY = 3.92

  for (const s of sides) {
    // Front (+Z) and Back (-Z) sloped eave decks
    k.box(0, midY - 0.09, s * midOff, 6.24, 0.18, slopeLen, jadePrimary, 0, s * pitch)
    // Dark soffit trim underneath
    k.box(0, midY - 0.19, s * (midOff + 0.12), 6.20, 0.08, slopeLen - 0.18, timber, 0, s * pitch)
    // Raised kawara tile ribs aligned on integer x = -3..3
    for (let rx = -edge; rx <= edge; rx++) {
      // Skip center front ribs behind the signboard frame for clean joinery
      if (s > 0 && Math.abs(rx) <= 1) continue
      k.box(rx, midY + 0.05, s * midOff, 0.15, 0.10, slopeLen - 0.06, jadeAccent, 0, s * pitch)
    }

    // Left (-X) and Right (+X) sloped eave decks
    k.box(s * midOff, midY - 0.09, 0, slopeLen, 0.18, 6.24, jadePrimary, -s * pitch, 0)
    k.box(s * (midOff + 0.12), midY - 0.19, 0, slopeLen - 0.18, 0.08, 6.20, timber, -s * pitch, 0)
    for (let rz = -edge; rz <= edge; rz++) {
      k.box(s * midOff, midY + 0.05, rz, slopeLen - 0.06, 0.10, 0.15, jadeAccent, -s * pitch, 0)
    }
  }

  // Four corner hip wedges + diagonal golden hip ridges + upturned golden wing eaves (金翘角)
  for (const sx of sides) {
    for (const sz of sides) {
      const diagY = Math.atan2(sx, sz)
      // Corner infill roof block sealing the hip corner
      k.box(sx * 3.18, 3.80, sz * 3.18, 1.06, 0.22, 1.06, jadePrimary)
      k.box(sx * 3.24, 3.68, sz * 3.24, 1.00, 0.10, 1.00, timber)
      // Diagonal golden hip ridge sloping outward from 2nd-floor corner to eave corner
      k.box(sx * 3.16, 3.96, sz * 3.16, 0.20, 0.14, 1.88, brass, 0, pitch * 0.78, diagY)
      // Upturned golden wing tip (金翘角) flaring gracefully upward at the corner
      k.box(sx * 3.84, 3.82, sz * 3.84, 0.26, 0.16, 0.44, brass, 0, -0.46, diagY)
      k.box(sx * 3.74, 3.70, sz * 3.74, 0.28, 0.10, 0.34, jadeAccent, 0, -0.25, diagY)
    }
  }
}

// Second-floor 5×5 inset pavilion (二层雀楼阁, x, z ∈ [-2.5, 2.5], y = 4.20..5.85):
// vermilion corner columns, four-sided glowing tall lattice windows,
// wrap-around dark wood & gold balcony railing, and Four Winds golden corner lanterns.
function upperPavilion(k: Kit, glass: Kit) {
  const floorY = 4.20
  const wallY = 4.42
  const wallH = 1.43 // top at y = 5.85

  // 5×5 stud-aligned floor deck
  k.tile(0, floorY, 0, 5, 5, timber, 0.22)

  // Four vermilion corner columns aligned on (±2, ±2)
  for (const sx of sides) {
    for (const sz of sides) {
      k.tile(sx * 2, wallY, sz * 2, 1, 1, vermilion, wallH)
      k.box(sx * 2.26, wallY + 0.02, sz * 2.26, 0.46, 0.14, 0.46, brass)
      k.box(sx * 2.26, wallY + wallH - 0.18, sz * 2.26, 0.46, 0.14, 0.46, brass)
    }
  }

  // Four 3-stud wall bays with tall glowing shoji lattice windows
  function upperWindowWall(cx: number, cz: number, dx: number, dz: number) {
    const w = dx ? 1 : 3
    const d = dz ? 1 : 3
    k.tile(cx, wallY, cz, w, d, wallCream, wallH)

    function layer(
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
        cx + dx * (0.5 + relief) + dz * u,
        y,
        cz + dz * (0.5 + relief) - dx * u,
        dx ? depth : length,
        h,
        dz ? depth : length,
        color,
      )
    }

    // Lower jade skirt & timber window frame
    layer(k, 0, wallY + 0.02, 0.02, 2.86, 0.22, 0.06, jadeDark)
    layer(k, 0, wallY + 0.24, 0.015, 2.74, 1.06, 0.10, timber)
    // Glowing tall shoji window pane
    layer(glass, 0, wallY + 0.34, 0.085, 2.52, 0.86, 0.055, shojiPaper)
    // Crisp kumiko lattice grid (cleanly proud of glass front 0.1125 -> at 0.14)
    layer(k, 0, wallY + 0.74, 0.14, 2.54, 0.06, 0.04, timberMid)
    for (const u of [-0.84, -0.42, 0, 0.42, 0.84]) {
      layer(k, u, wallY + 0.33, 0.14, 0.055, 0.88, 0.04, timberMid)
    }
    // Gold upper transom bar
    layer(k, 0, wallY + 1.24, 0.05, 2.80, 0.10, 0.14, brass)
  }

  upperWindowWall(0, 2, 0, 1)
  upperWindowWall(0, -2, 0, -1)
  upperWindowWall(-2, 0, -1, 0)
  upperWindowWall(2, 0, 1, 0)

  // Wrap-around dark wood & gold lacquer balcony railing on terrace perimeter (±2.96)
  const railY = 4.24
  const railOff = 2.96
  // Rear full rail
  k.box(0, railY, -railOff, 5.76, 0.10, 0.12, timber)
  k.box(0, railY + 0.44, -railOff, 5.84, 0.09, 0.14, brass)
  for (let rx = -2; rx <= 2; rx++) {
    k.box(rx, railY + 0.08, -railOff, 0.10, 0.38, 0.10, vermilion)
  }
  // Left & Right full rails
  for (const s of sides) {
    k.box(s * railOff, railY, 0, 0.12, 0.10, 5.76, timber)
    k.box(s * railOff, railY + 0.44, 0, 0.14, 0.09, 5.84, brass)
    for (let rz = -2; rz <= 2; rz++) {
      k.box(s * railOff, railY + 0.08, rz, 0.10, 0.38, 0.10, vermilion)
    }
    // Front wing rails flanking the signboard archway (x ∈ [±1.66, ±2.94])
    k.box(s * 2.30, railY, railOff, 1.28, 0.10, 0.12, timber)
    k.box(s * 2.30, railY + 0.44, railOff, 1.30, 0.09, 0.14, brass)
    k.box(s * 2.0, railY + 0.08, railOff, 0.10, 0.38, 0.10, vermilion)
  }

  // Four Winds Golden Lantern Posts (四风小金灯柱) at integer corners (±3, ±3)
  for (const sx of sides) {
    for (const sz of sides) {
      const lx = sx * 3
      const lz = sz * 3
      k.box(lx, railY, lz, 0.34, 0.42, 0.34, vermilion)
      k.box(lx, railY + 0.42, lz, 0.38, 0.06, 0.38, brass)
      glass.box(lx, railY + 0.48, lz, 0.28, 0.36, 0.28, lampWarm)
      // Corner mullions framing the lantern glass
      for (const ox of [-0.14, 0.14]) {
        for (const oz of [-0.14, 0.14]) {
          k.box(lx + ox, railY + 0.48, lz + oz, 0.05, 0.36, 0.05, timber)
        }
      }
      k.box(lx, railY + 0.84, lz, 0.44, 0.10, 0.44, jadePrimary)
      k.gridStud(lx, railY + 0.94, lz, brass)
    }
  }
}

// Second-floor hip-and-gable emerald tile roof (二层歇山式翡翠绿瓦顶, y = 5.85..6.90)
// with X-axis main ridge, upturned golden corner wings, stud-aligned golden ridge studs,
// and centerpiece 3D Mahjong Tile Roof Crest (立体麻将牌造型阁顶宝顶, top y = 7.45).
function upperPavilionRoof(k: Kit) {
  const base = 5.85

  // 5×5 upper cornice collar & roof deck
  k.tile(0, base, 0, 5, 5, vermilion, 0.18)
  k.tile(0, base + 0.18, 0, 4, 4, timber, 0.16)

  // Front (+Z) and Back (-Z) broad emerald tile roof slopes (X-axis ridge silhouette)
  const runZ = 2.60
  const riseZ = 0.84
  const pitchZ = Math.atan2(riseZ, runZ)
  const lenZ = Math.hypot(runZ, riseZ)
  const midZ = 1.62
  const midY = base + 0.48

  for (const sz of sides) {
    // Broad lower-to-upper sloped tile deck
    k.box(0, midY - 0.09, sz * midZ, 5.20, 0.18, lenZ, jadePrimary, 0, sz * pitchZ)
    k.box(0, midY - 0.18, sz * (midZ + 0.12), 5.10, 0.08, lenZ - 0.20, timber, 0, sz * pitchZ)
    // Raised kawara tile ribs aligned on integer x = -2..2
    for (let rx = -2; rx <= 2; rx++) {
      k.box(rx, midY + 0.05, sz * midZ, 0.14, 0.10, lenZ - 0.08, jadeAccent, 0, sz * pitchZ)
    }
  }

  // Left (-X) and Right (+X) hipped side slopes + upper East Asian gable triangles
  const runX = 1.56
  const riseX = 0.56
  const pitchX = Math.atan2(riseX, runX)
  const lenX = Math.hypot(runX, riseX)

  for (const sx of sides) {
    // Lower hipped side slope
    k.box(sx * 2.18, base + 0.30, 0, lenX, 0.18, 5.20, jadePrimary, -sx * pitchX, 0)
    k.box(sx * 2.26, base + 0.21, 0, lenX - 0.16, 0.08, 5.10, timber, -sx * pitchX, 0)
    for (let rz = -2; rz <= 2; rz++) {
      k.box(sx * 2.18, base + 0.44, rz, lenX - 0.08, 0.10, 0.14, jadeAccent, -sx * pitchX, 0)
    }
    // Recessed gable end wall & golden diamond crest on East/West gable
    k.box(sx * 1.48, base + 0.34, 0, 0.28, 0.52, 2.40, wallCream)
    k.box(sx * 1.66, base + 0.50, 0, 0.06, 0.34, 0.34, brass, 0, Math.PI / 4)
    // Bargeboard trim framing the gable end
    for (const sz of sides) {
      k.box(sx * 1.66, base + 0.58, sz * 0.72, 0.16, 0.14, 1.54, timber, 0, sz * pitchZ)
    }
  }

  // Four upper corner hip wedges, diagonal gold ridges & upturned golden wing eaves (金翘角)
  for (const sx of sides) {
    for (const sz of sides) {
      const diagY = Math.atan2(sx, sz)
      k.box(sx * 2.46, base + 0.16, sz * 2.46, 0.96, 0.20, 0.96, jadePrimary)
      k.box(sx * 2.28, base + 0.36, sz * 2.28, 0.18, 0.12, 1.80, brass, 0, pitchZ * 0.85, diagY)
      k.box(sx * 2.94, base + 0.18, sz * 2.94, 0.24, 0.14, 0.42, brass, 0, -0.48, diagY)
      k.box(sx * 2.86, base + 0.07, sz * 2.86, 0.26, 0.10, 0.32, jadeAccent, 0, -0.25, diagY)
    }
  }

  // Main X-axis ridge beam (正脊) + stud-aligned golden studs + upturned ridge end finials
  const ridgeY = base + 0.87 // y = 6.72
  k.tile(0, ridgeY, 0, 3, 1, jadeAccent, 0.14)
  k.box(0, ridgeY + 0.14, 0, 3.10, 0.08, 0.42, brass)
  for (const rx of [-1, 1]) {
    k.gridStud(rx, ridgeY + 0.22, 0, brass)
  }
  for (const sx of sides) {
    k.box(sx * 1.62, ridgeY + 0.14, 0, 0.28, 0.26, 0.34, brass, -sx * 0.32, 0)
  }

  // Centerpiece 3D Mahjong Tile Roof Crest (立体麻将牌造型阁顶宝顶, y = 6.94..7.45)
  const crestY = ridgeY + 0.22 // y = 6.94
  k.box(0, crestY, 0, 0.72, 0.08, 0.50, timber)
  k.box(0, crestY + 0.08, 0, 0.62, 0.06, 0.42, brass)
  // Standing 3D Mahjong Tile: golden frame rim + green tile back + ivory front face + emerald jewel
  const tileY = crestY + 0.14 // y = 7.08
  k.box(0, tileY, 0, 0.56, 0.37, 0.24, brass)
  k.box(0, tileY + 0.03, -0.075, 0.48, 0.31, 0.11, tileGreenBack)
  k.box(0, tileY + 0.03, 0.075, 0.48, 0.31, 0.11, ivory)
  // Emerald center pip proud of ivory front face (0.075 + 0.055 = 0.13 -> pip at 0.145)
  k.box(0, tileY + 0.11, 0.145, 0.15, 0.15, 0.03, tileGreenBack)
  // Mirror emerald pip on rear green/gold side for 360° readability
  k.box(0, tileY + 0.11, -0.145, 0.15, 0.15, 0.03, brass)
}

// Archway-style grand signboard (牌楼式大招牌) bridging the 1st-floor eave and 2nd-floor pavilion.
// mountMahjongSign renders a 2.02×2.02 plane at (0, signY, signZ);
// backing face front sits at signZ - 0.03 (clean 0.03 Z-clearance, zero Z-fighting).
const signY = 4.78
const signZ = tavernDoorZ + 0.52 // z = 4.02
const faceWidth = 2.48
const faceHeight = 2.08
const lampX = 1.18
const lampY = 1.08
const signPaint = signLampFace(faceWidth, faceHeight, lampX, lampY)

function archwaySignboard(root: Group, k: Kit, view: LampView) {
  const face = new Kit()
  const glass = new Kit()

  // Main emerald-and-vermilion signboard backing box (z ∈ [3.53, 3.85], cleanly behind face)
  k.box(0, signY - 1.12, signZ - 0.33, 2.74, 2.24, 0.32, jadePrimary)
  // Night-illuminated plaque backing plate (z ∈ [3.87, 3.99], 0.03 behind sign plane at 4.02)
  face.box(0, signY - faceHeight / 2, signZ - 0.09, faceWidth, faceHeight, 0.12, signBack)
  // Gold base sill resting over the doorway eave
  k.box(0, signY - 1.24, signZ - 0.22, 3.18, 0.18, 0.48, brass)

  // Twin flanking vermilion archway pillars with miniature 3D mahjong tile reliefs
  // (x = ±1.46, strictly outside the [-1.01, 1.01] plaque artwork)
  for (const s of sides) {
    const px = s * 1.46
    k.box(px, signY - 1.06, signZ - 0.20, 0.24, 2.18, 0.38, vermilion)
    k.box(px, signY - 1.06, signZ - 0.20, 0.28, 0.12, 0.42, brass)
    k.box(px, signY + 1.00, signZ - 0.20, 0.28, 0.12, 0.42, brass)
    // Mini 3D green-and-ivory mahjong tile relief on pillar front
    k.box(px, signY - 0.26, signZ + 0.015, 0.18, 0.50, 0.05, tileGreenBack)
    k.box(px, signY - 0.23, signZ + 0.055, 0.16, 0.44, 0.03, ivory)
    k.box(px, signY - 0.06, signZ + 0.08, 0.07, 0.10, 0.02, tileRedMark)
    // Structural anchor struts tying archway cleanly back to 2nd-floor front wall (z = 2.50)
    for (const sy of [signY - 0.55, signY + 0.65]) {
      k.box(px, sy, 3.04, 0.16, 0.16, 1.08, timber)
    }
    // Twin top brass spotlights illuminating the 「發」 plaque (y = 5.86, above icon top 5.79)
    const lx = s * lampX
    const ly = signY + lampY
    k.box(lx, ly - 0.08, signZ - 0.10, 0.18, 0.20, 0.20, iron)
    k.box(lx, ly + 0.08, signZ - 0.02, 0.38, 0.09, 0.28, brass)
    glass.box(lx, ly - 0.05, signZ + 0.05, 0.28, 0.12, 0.12, lampWarm)
  }

  // Miniature archway jade-and-gold eave cap crowning the signboard
  k.box(0, signY + 1.12, signZ - 0.20, 3.22, 0.14, 0.44, vermilion)
  k.box(0, signY + 1.24, signZ - 0.14, 3.44, 0.14, 0.56, jadePrimary, 0, 0.20)
  k.box(0, signY + 1.36, signZ - 0.22, 3.48, 0.08, 0.18, brass)
  for (const s of sides) {
    k.box(s * 1.74, signY + 1.34, signZ - 0.16, 0.18, 0.14, 0.22, brass, -s * 0.42, 0)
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
  // Lower dark-vermilion lacquered waist panel with gold trim
  k.box(center, 0.40, 0.064, half - 0.30, 0.69, 0.02, timber)
  k.box(center, 0.49, 0.084, half - 0.44, 0.51, 0.018, vermilionDark)
  k.box(center, 0.69, 0.104, half - 0.72, 0.12, 0.014, brass)
  // Upper shoji window panel (glowing warm amber at night) + hinoki kumiko lattice
  k.box(center, 1.86, 0.064, half - 0.30, 1.31, 0.02, timber)
  glass.box(center, 1.97, 0.084, half - 0.47, 1.09, 0.016, shojiPaper)
  k.flat(center, 1.95, 0.104, 0.075, 1.13, 0.016, hinoki)
  for (const ry of [2.25, 2.65]) {
    k.flat(center, ry, 0.104, half - 0.45, 0.07, 0.016, hinoki)
  }
  // Brass hinge barrels & traditional brass ring pulls (黄铜门环)
  for (const y of [0.42, 2.82]) k.cyl(0, y, 0, 0.095, 0.41, brass)
  k.cyl(inward * 1.22, 1.62, 0.078, 0.11, 0.032, brass, 0.11, 0, Math.PI / 2)
  k.box(inward * 1.22, 1.48, 0.102, 0.14, 0.16, 0.024, brass)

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

  groundFloor(k, glass, lanternGlass)
  lowerHeavyEaves(k)
  upperPavilion(k, glass)
  upperPavilionRoof(k)

  const root = new Group()
  const left = parlorDoorLeaf(-1, view)
  const right = parlorDoorLeaf(1, view)
  archwaySignboard(root, k, view)

  root.add(k.build(), left, right)
  lawnLamp(root, glass, view)
  lawnLamp(root, lanternGlass, view)

  const disposeSign = mountMahjongSign(root, 0, signY, signZ, 2.02)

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
