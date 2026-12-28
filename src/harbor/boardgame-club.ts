import { Group } from 'three'
import { Kit, release } from './bricks'
import { mountBoardGameSign } from './boardgame-sign'
import { lawnLamp, signLamp, signLampFace, type LampView } from './line-light'
import { boardEdge as edge, boardWidth } from './plot-grid'
import { tavernDoorHeight as lintel, tavernDoorWidth, tavernDoorZ } from './tavern-layout'

// Local coordinate convention (1×1 plot, 7×7 studs, stud centers -3..3):
// - Center (0, 0, 0), x ∈ [-3.5, 3.5], z ∈ [-3.5, 3.5].
// - Ground floor: 7×7 perimeter, front wall z = 3, rear wall z = -3, side walls x = ±3.
// - Doorway spans columns -1, 0, 1 (x ∈ [-1.5, 1.5]), hinged at (±1.5, 0, 3.5), height 3.6.
// - Visitor walk channel: x ∈ [-1.5, 1.5], z ∈ [0.2, 4.5], y ∈ [0, 3.0] kept unobstructed.
// - Second floor: 5×5 timber attic inset aligned to stud centers -2..2 (x, z ∈ [-2.5, 2.5]).
const sides = [-1, 1] as const
const half = tavernDoorWidth / 2
const front = tavernDoorZ - 0.5 // z = 3
const back = -edge // z = -3

// Cozy European Wooden Tabletop Guildhouse (桌游社) ABS palette
const wallCream = 0xf7eed8
const diceIvory = 0xfcf8ee
const diceNavy = 0x1b3459
const diceRed = 0xd42c28
const stoneWarm = 0x9c9284
const stoneTrim = 0x6b6359
const walnutDark = 0x311c10
const walnut = 0x4a2c1a
const oakMid = 0x8b562e
const oakWarm = 0xc58b4e
const oakFloorA = 0xd6a66a
const oakFloorB = 0xc28f52
const terracotta = 0xb8462c
const terracottaRib = 0xd45b3d
const terracottaDark = 0x8c311d
const gold = 0xf2be42
const brass = 0xe8b538
const iron = 0x293038
const signBack = 0x241710
const windowWarm = 0xffdf94
const lampWarm = 0xfff0c4
const lanternAmber = 0xffca57

// Playful tabletop game primary colors (Meeples, Ludo board, game boxes, pawns)
const gameRed = 0xd93832
const gameBlue = 0x2474c4
const gameYellow = 0xf5c02e
const gameGreen = 0x2d9c52
const boxPurple = 0x7b4bb7
const boxTeal = 0x28998e
const boxCoral = 0xe86842
const foliage = 0x3b8f48
const flowerCoral = 0xee6455
const flowerYellow = 0xf7cf46
const flowerBlue = 0x5ca4e8

// Stud-aligned ground-floor showcase window bay with oak wainscot, glowing panes,
// miniature colorful board game box display shelves, and crisp walnut mullions.
function groundShowcaseWindow(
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

  // Warm oak lower wainscot (y = 0.42..0.86) + top trim molding (y = 0.86..0.92)
  layer(k, 0, 0.42, 0.02, span - 0.06, 0.44, 0.06, oakMid)
  layer(k, 0, 0.86, 0.045, span - 0.06, 0.06, 0.06, walnut)

  // Walnut window surround seated cleanly between sill (1.04) and lintel (3.00)
  layer(k, 0, 1.04, 0.02, width + 0.16, 1.96, 0.10, walnut)
  // Glowing warm glass pane (front at 0.60, +0.03 proud of surround front 0.57)
  layer(glass, 0, 1.12, 0.08, width - 0.08, 1.78, 0.04, windowWarm)

  // Two display shelves + colorful miniature board game boxes (+0.025 proud of glass front 0.60)
  const shelfYs = [1.22, 2.02] as const
  for (const sy of shelfYs) {
    layer(k, 0, sy, 0.145, width - 0.12, 0.05, 0.04, oakWarm)
  }
  if (span > 1) {
    const lowerBoxes: readonly [number, number, number, number][] = [
      [-0.58, 0.22, 0.44, gameRed],
      [-0.30, 0.24, 0.50, gameBlue],
      [0.02, 0.26, 0.40, gameYellow],
      [0.34, 0.22, 0.48, gameGreen],
      [0.60, 0.20, 0.36, boxPurple],
    ]
    const upperBoxes: readonly [number, number, number, number][] = [
      [-0.54, 0.24, 0.46, boxTeal],
      [-0.22, 0.28, 0.38, boxCoral],
      [0.14, 0.22, 0.52, gameBlue],
      [0.48, 0.26, 0.42, gameRed],
    ]
    for (const [u, bw, bh, c] of lowerBoxes) {
      layer(k, u, 1.27, 0.145, bw, bh, 0.04, c)
    }
    for (const [u, bw, bh, c] of upperBoxes) {
      layer(k, u, 2.07, 0.145, bw, bh, 0.04, c)
    }
  } else {
    const lowerBoxes: readonly [number, number, number, number][] = [
      [-0.18, 0.22, 0.46, gameRed],
      [0.14, 0.24, 0.40, gameYellow],
    ]
    const upperBoxes: readonly [number, number, number, number][] = [
      [-0.16, 0.24, 0.42, gameBlue],
      [0.16, 0.22, 0.48, gameGreen],
    ]
    for (const [u, bw, bh, c] of lowerBoxes) {
      layer(k, u, 1.27, 0.145, bw, bh, 0.04, c)
    }
    for (const [u, bw, bh, c] of upperBoxes) {
      layer(k, u, 2.07, 0.145, bw, bh, 0.04, c)
    }
  }

  // Crisp walnut mullions (+0.0225 proud of display boxes front 0.665)
  layer(k, 0, 1.97, 0.205, width - 0.04, 0.065, 0.035, walnut)
  if (span > 1) {
    for (const u of [-width * 0.28, width * 0.28]) {
      layer(k, u, 1.11, 0.205, 0.065, 1.80, 0.035, walnut)
    }
  } else {
    layer(k, 0, 1.11, 0.205, 0.06, 1.80, 0.035, walnut)
  }

  // Projecting oak sill and walnut lintel hood
  layer(k, 0, 0.92, 0.12, width + 0.22, 0.12, 0.30, oakMid)
  layer(k, 0, 3.00, 0.10, width + 0.22, 0.16, 0.26, walnut)
}

// Interior Easter egg: miniature Four-Nation Ludo (Flying Chess) table with
// red/yellow/blue/green corner hangars, white cross track, central golden die,
// and four colorful stools at z = -1.35 (strictly behind z = 0.2 walk channel).
function interiorLudoTable(k: Kit) {
  const tz = -1.35
  // Pedestal base & turned walnut column
  k.box(0, 0.04, tz, 0.64, 0.08, 0.64, walnutDark)
  k.box(0, 0.12, tz, 0.32, 0.56, 0.32, walnut)
  // Deep walnut square tabletop (y = 0.68..0.80)
  k.box(0, 0.68, tz, 1.24, 0.12, 1.24, walnut)
  // Crisp white cross-track Ludo board base (y = 0.80..0.84)
  k.box(0, 0.80, tz, 1.06, 0.04, 1.06, diceIvory)

  // Four colored corner hangars (y = 0.84..0.87, +0.03 above white board)
  const hangars: readonly [number, number, number][] = [
    [-0.33, tz - 0.33, gameRed],
    [0.33, tz - 0.33, gameYellow],
    [0.33, tz + 0.33, gameBlue],
    [-0.33, tz + 0.33, gameGreen],
  ]
  for (const [hx, hz, color] of hangars) {
    k.box(hx, 0.84, hz, 0.34, 0.03, 0.34, color)
    k.box(hx, 0.87, hz, 0.12, 0.02, 0.12, diceIvory)
  }

  // Colored home-run lanes along the white cross (stopping short of center die at ±0.11)
  k.box(0, 0.84, tz - 0.31, 0.09, 0.025, 0.34, gameRed)
  k.box(0.31, 0.84, tz, 0.34, 0.025, 0.09, gameYellow)
  k.box(0, 0.84, tz + 0.31, 0.09, 0.025, 0.34, gameBlue)
  k.box(-0.31, 0.84, tz, 0.34, 0.025, 0.09, gameGreen)

  // Central golden mini die (y = 0.84..1.02) + crisp dark top pip
  k.box(0, 0.84, tz, 0.18, 0.18, 0.18, gold)
  k.box(0, 1.02, tz, 0.045, 0.02, 0.045, walnutDark)

  // Four colorful stools around the table:
  // rear-most edge z = -2.35 (inside back wall -2.5), front-most edge z = -0.35 (clear of z = 0.2)
  const stools: readonly [number, number, number][] = [
    [0, tz - 0.82, gameRed],
    [0.82, tz, gameYellow],
    [0, tz + 0.82, gameBlue],
    [-0.82, tz, gameGreen],
  ]
  for (const [sx, sz, color] of stools) {
    k.box(sx, 0.04, sz, 0.26, 0.34, 0.26, walnut)
    k.box(sx, 0.38, sz, 0.36, 0.12, 0.36, color)
    k.box(sx, 0.50, sz, 0.16, 0.02, 0.16, brass)
  }
}

// Flanking "Tabletop Twin Pillar" (|x| > 1.5): walnut timber pillar topped with
// a large colorful wooden Meeple (Red left / Blue right) and a warm amber post lantern.
function meepleLanternPillar(k: Kit, lanternGlass: Kit, side: number) {
  const px = side * 2.96
  const pz = tavernDoorZ + 0.28 // z = 3.78, outside front wall z = 3.5
  const meepleColor = side < 0 ? gameRed : gameBlue

  // Stone base plinth + walnut timber pillar + wider twin-mount top pedestal
  k.box(px, 0.04, pz, 0.58, 0.28, 0.46, stoneWarm)
  k.box(px, 0.32, pz, 0.52, 0.08, 0.42, walnutDark)
  k.box(px, 0.40, pz, 0.42, 1.00, 0.38, walnut)
  // Oak decorative front inset on pillar (+0.025 proud of pillar front)
  k.box(px, 0.52, pz + 0.20, 0.26, 0.74, 0.03, oakWarm)
  // Wide twin-pedestal shelf spanning x ∈ [±2.53, ±3.39] (clear of window & doorway)
  k.box(px, 1.40, pz, 0.86, 0.10, 0.44, walnutDark)
  k.box(px, 1.50, pz, 0.82, 0.05, 0.40, brass)

  // Inner half (x = ±2.74): Large Colorful Wooden Meeple (红/蓝米宝棋子, y = 1.55..2.43)
  const mx = side * 2.74
  // Splayed legs with clear center notch
  k.box(mx - 0.11, 1.55, pz, 0.15, 0.26, 0.20, meepleColor)
  k.box(mx + 0.11, 1.55, pz, 0.15, 0.26, 0.20, meepleColor)
  // Solid Meeple torso
  k.box(mx, 1.77, pz, 0.30, 0.36, 0.20, meepleColor)
  // Iconic outstretched Meeple arms (total span 0.50 -> x ∈ [±2.49, ±2.99])
  k.box(mx, 1.98, pz, 0.50, 0.15, 0.20, meepleColor)
  // Neck & rounded Meeple head
  k.box(mx, 2.13, pz, 0.14, 0.06, 0.18, meepleColor)
  k.box(mx, 2.19, pz, 0.24, 0.24, 0.20, meepleColor)

  // Outer half (x = ±3.22): Warm Yellow Glass Post Lantern (暖黄琉璃灯笼, y = 1.55..3.14)
  const lx = side * 3.22
  k.cyl(lx, 1.55, pz, 0.075, 0.80, iron)
  k.cyl(lx, 2.35, pz, 0.18, 0.08, brass)
  lanternGlass.cyl(lx, 2.43, pz, 0.165, 0.48, lanternAmber)
  // Crisp iron lantern ribs proud of glass radius 0.165
  for (const ry of [2.56, 2.74]) {
    k.cyl(lx, ry, pz, 0.188, 0.03, iron)
  }
  k.cyl(lx, 2.91, pz, 0.19, 0.08, brass)
  k.box(lx, 2.99, pz, 0.36, 0.09, 0.36, terracotta)
  k.cyl(lx, 3.08, pz, 0.065, 0.10, gold)
}

// Ground floor shell (7×7, y = 0..3.6): warm stone footing, oak plank floor,
// dark walnut columns & half-timbering, showcase game-box windows, Meeple twin pillars,
// flower boxes, and interior Four-Nation Ludo table.
function groundFloor(k: Kit, glass: Kit, lanternGlass: Kit) {
  k.tile(0, 0, 0, boardWidth, boardWidth, walnutDark, 0.023)
  function lay(x: number, z: number, w: number, d: number, color: number) {
    k.flat(x, 0.016, z, w - 0.026, 0.017, d - 0.026, color)
  }
  function footing(x: number, z: number, w: number, d: number) {
    lay(x, z, w, d, stoneTrim)
    k.tile(x, 0.04, z, w, d, stoneWarm, 0.36)
  }

  // Warm oak plank interior flooring visible when double doors swing open
  for (let z = back + 1; z < front; z++) {
    const side = z % 2 ? 1 : -1
    lay(side * 1.5, z, 2, 1, oakFloorA)
    lay(-side, z, 3, 1, oakFloorB)
  }
  // Flush warm oak threshold across doorway (x ∈ [-1.5, 1.5], z = 3)
  lay(0, front, tavernDoorWidth, 1, oakWarm)

  // Rear stone footing & center half-timber pier (x = 0, z = -3)
  footing(0, back, boardWidth, 1)
  k.tile(0, 0.4, back, 1, 1, wallCream, lintel - 0.4)
  k.box(0, 0.42, back - 0.52, 0.94, 0.44, 0.06, oakMid)
  k.box(0, 0.86, back - 0.545, 0.94, 0.06, 0.06, walnut)
  k.box(0, 0.92, back - 0.53, 0.20, lintel - 0.94, 0.08, walnut)

  for (const s of sides) {
    const x = s * edge
    footing(x, 0, 1, boardWidth - 2)
    footing(s * (half + 1), front, 2, 1)

    // Mid-side pier (x = ±3, z = 0) with oak wainscot & walnut pilaster
    k.tile(x, 0.4, 0, 1, 1, wallCream, lintel - 0.4)
    k.box(s * (edge + 0.52), 0.42, 0, 0.06, 0.44, 0.94, oakMid)
    k.box(s * (edge + 0.545), 0.86, 0, 0.06, 0.06, 0.94, walnut)
    k.box(s * (edge + 0.53), 0.92, 0, 0.08, lintel - 0.94, 0.20, walnut)

    // Four dark walnut corner columns (x = ±3, z = ±3) with stone plinth & oak capital
    for (const end of [back, front]) {
      k.tile(x, 0.4, end, 1, 1, walnut, lintel - 0.4)
      k.box(s * (edge + 0.30), 0.42, end + Math.sign(end) * 0.30, 0.48, 0.22, 0.48, stoneTrim)
      k.box(s * (edge + 0.30), 3.10, end + Math.sign(end) * 0.30, 0.48, 0.20, 0.48, oakWarm)
    }

    // Front 1-stud showcase windows, rear 2-stud windows, side 2-stud windows
    groundShowcaseWindow(k, glass, s * (half + 0.5), front, 0, 1, 1)
    groundShowcaseWindow(k, glass, s * 1.5, back, 0, -1, 2)
    for (const z of [-1.5, 1.5]) {
      groundShowcaseWindow(k, glass, x, z, s, 0, 2)
    }

    // Walnut door jambs strictly clear of doorway [-1.5, 1.5] (inner edge at ±1.50)
    k.box(s * (half + 0.08), 0.04, tavernDoorZ, 0.16, lintel - 0.04, 0.18, walnut)

    // Flanking Tabletop Twin Pillars (Meeple + warm amber glass lantern)
    meepleLanternPillar(k, lanternGlass, s)

    // Cozy flower boxes beneath front showcase windows (x ∈ [±1.58, ±2.42], clear of doorway)
    const bx = s * 2.00
    const bz = tavernDoorZ + 0.26
    k.box(bx, 0.04, bz, 0.82, 0.36, 0.34, walnut)
    k.box(bx, 0.40, bz, 0.86, 0.06, 0.38, oakWarm)
    k.box(bx, 0.46, bz, 0.74, 0.16, 0.26, foliage)
    const blooms: readonly [number, number][] = [
      [-0.24, flowerCoral],
      [0, flowerYellow],
      [0.24, flowerBlue],
    ]
    for (const [ox, color] of blooms) {
      k.box(bx + ox, 0.62, bz, 0.14, 0.10, 0.14, color)
    }
  }

  // Timber entryway transom beam strictly above visitor clearance y = 3.0 (y = 3.24..3.56)
  k.box(0, 3.28, tavernDoorZ + 0.16, 2.96, 0.24, 0.14, walnut)
  k.box(0, 3.24, tavernDoorZ + 0.20, 2.86, 0.04, 0.18, gold)

  // Interior Four-Nation Ludo table behind visitor channel
  interiorLudoTable(k)
}

// First-floor four-sided terracotta porch eaves (一层赤陶瓦坡檐, y = 3.60..4.26)
// with raised tile ribs aligned on integer studs and clean straight European hip corners.
function lowerPorchEaves(k: Kit) {
  // Perimeter dark walnut cornice beam ring (7×7)
  for (const z of [back, front]) {
    k.tile(0, lintel, z, boardWidth, 1, walnut, 0.24)
  }
  for (const s of sides) {
    k.tile(s * edge, lintel, 0, 1, boardWidth - 2, walnut, 0.24)
  }

  // Four-sided sloped terracotta tile skirt from outer edge ±3.85 up to 2nd-floor base ±2.45
  const run = 1.40
  const rise = 0.52
  const pitch = Math.atan2(rise, run)
  const slopeLen = Math.hypot(run, rise)
  const midOff = 3.15
  const midY = 3.92
  const ribOffY = 0.13 * Math.cos(pitch)
  const ribOffH = 0.13 * Math.sin(pitch)

  for (const s of sides) {
    // Front (+Z) and Back (-Z) sloped eave decks
    k.box(0, midY - 0.09, s * midOff, 6.24, 0.18, slopeLen, terracotta, 0, s * pitch)
    k.box(0, midY - 0.19, s * (midOff + 0.12), 6.20, 0.08, slopeLen - 0.18, walnutDark, 0, s * pitch)
    for (let rx = -edge; rx <= edge; rx++) {
      if (s > 0 && Math.abs(rx) <= 1) continue
      k.box(
        rx,
        midY - 0.05 + ribOffY,
        s * (midOff + ribOffH),
        0.15,
        0.10,
        slopeLen - 0.06,
        terracottaRib,
        0,
        s * pitch,
      )
    }

    // Left (-X) and Right (+X) sloped eave decks
    k.box(s * midOff, midY - 0.09, 0, slopeLen, 0.18, 6.24, terracotta, -s * pitch, 0)
    k.box(s * (midOff + 0.12), midY - 0.19, 0, slopeLen - 0.18, 0.08, 6.20, walnutDark, -s * pitch, 0)
    for (let rz = -edge; rz <= edge; rz++) {
      k.box(
        s * (midOff + ribOffH),
        midY - 0.05 + ribOffY,
        rz,
        slopeLen - 0.06,
        0.10,
        0.15,
        terracottaRib,
        -s * pitch,
        0,
      )
    }
  }

  // Straight European hip corners + terracotta hip cap ridges (no upturned wings)
  for (const sx of sides) {
    for (const sz of sides) {
      const diagY = Math.atan2(sx, sz)
      k.box(sx * 3.18, 3.80, sz * 3.18, 1.06, 0.22, 1.06, terracotta)
      k.box(sx * 3.24, 3.68, sz * 3.24, 1.00, 0.10, 1.00, walnutDark)
      k.box(sx * 3.18, 3.96, sz * 3.18, 0.20, 0.14, 1.86, terracottaDark, 0, pitch * 0.78, diagY)
    }
  }
}

// Second-floor 5×5 inset timber attic (二层暖木阁楼, x, z ∈ [-2.5, 2.5], y = 4.20..5.85):
// walnut corner posts, warm glowing casement windows, wrap-around timber balcony railing,
// and four stud-aligned corner balcony lamp posts.
function upperAttic(k: Kit, glass: Kit) {
  const floorY = 4.20
  const wallY = 4.42
  const wallH = 1.43 // top at y = 5.85

  // 5×5 stud-aligned warm oak floor deck
  k.tile(0, floorY, 0, 5, 5, oakMid, 0.22)

  // Four dark walnut corner columns aligned on (±2, ±2)
  for (const sx of sides) {
    for (const sz of sides) {
      k.tile(sx * 2, wallY, sz * 2, 1, 1, walnut, wallH)
      k.box(sx * 2.26, wallY + 0.02, sz * 2.26, 0.46, 0.14, 0.46, oakWarm)
      k.box(sx * 2.26, wallY + wallH - 0.18, sz * 2.26, 0.46, 0.14, 0.46, oakWarm)
    }
  }

  // Four 3-stud half-timbered walls with tall glowing casement lattice windows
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

    // Lower oak wainscot & walnut window surround
    layer(k, 0, wallY + 0.02, 0.02, 2.86, 0.22, 0.06, oakMid)
    layer(k, 0, wallY + 0.24, 0.02, 2.74, 1.06, 0.10, walnut)
    // Glowing warm casement window pane (+0.03 proud of surround front 0.57)
    layer(glass, 0, wallY + 0.34, 0.08, 2.52, 0.86, 0.04, windowWarm)
    // Crisp walnut lattice bars (+0.025 proud of glass front 0.60)
    layer(k, 0, wallY + 0.74, 0.145, 2.54, 0.06, 0.04, walnut)
    for (const u of [-0.84, -0.42, 0, 0.42, 0.84]) {
      layer(k, u, wallY + 0.33, 0.145, 0.055, 0.88, 0.04, walnut)
    }
    // Warm oak lintel transom bar
    layer(k, 0, wallY + 1.26, 0.05, 2.80, 0.10, 0.14, oakWarm)
  }

  upperWindowWall(0, 2, 0, 1)
  upperWindowWall(0, -2, 0, -1)
  upperWindowWall(-2, 0, -1, 0)
  upperWindowWall(2, 0, 1, 0)

  // Wrap-around warm timber balcony railing on terrace perimeter (±2.96)
  const railY = 4.24
  const railOff = 2.96
  // Rear rail
  k.box(0, railY, -railOff, 5.76, 0.10, 0.12, walnut)
  k.box(0, railY + 0.44, -railOff, 5.84, 0.10, 0.15, oakWarm)
  for (let rx = -2; rx <= 2; rx++) {
    k.box(rx, railY + 0.08, -railOff, 0.10, 0.38, 0.10, oakMid)
  }
  // Left & Right rails + front wings flanking the signboard
  for (const s of sides) {
    k.box(s * railOff, railY, 0, 0.12, 0.10, 5.76, walnut)
    k.box(s * railOff, railY + 0.44, 0, 0.15, 0.10, 5.84, oakWarm)
    for (let rz = -2; rz <= 2; rz++) {
      k.box(s * railOff, railY + 0.08, rz, 0.10, 0.38, 0.10, oakMid)
    }
    k.box(s * 2.30, railY, railOff, 1.28, 0.10, 0.12, walnut)
    k.box(s * 2.30, railY + 0.44, railOff, 1.30, 0.10, 0.15, oakWarm)
    k.box(s * 2.0, railY + 0.08, railOff, 0.10, 0.38, 0.10, oakMid)
  }

  // Four warm-glowing balcony corner lamp posts aligned on integer studs (±3, ±3)
  for (const sx of sides) {
    for (const sz of sides) {
      const lx = sx * 3
      const lz = sz * 3
      k.box(lx, railY, lz, 0.34, 0.42, 0.34, walnut)
      k.box(lx, railY + 0.42, lz, 0.38, 0.06, 0.38, brass)
      glass.box(lx, railY + 0.48, lz, 0.28, 0.36, 0.28, lampWarm)
      for (const ox of [-0.14, 0.14]) {
        for (const oz of [-0.14, 0.14]) {
          k.box(lx + ox, railY + 0.48, lz + oz, 0.05, 0.36, 0.05, walnutDark)
        }
      }
      k.box(lx, railY + 0.84, lz, 0.44, 0.10, 0.44, terracotta)
      k.gridStud(lx, railY + 0.94, lz, gold)
    }
  }
}

// Giant 3D brick-style Six-Sided Die (超大号立体积木风格六面骰子) centered on roof ridge:
// ivory cube with bold red & navy pips on all visible faces (opposite faces sum to 7).
function giantRoofDie(k: Kit, baseY: number) {
  // Walnut & gold crest pedestal (y = baseY..baseY+0.12)
  k.box(0, baseY, 0, 1.04, 0.07, 0.72, walnutDark)
  k.box(0, baseY + 0.07, 0, 0.96, 0.05, 0.64, gold)

  const cubeY = baseY + 0.12
  const size = 0.86
  const halfSize = size / 2 // 0.43
  const centerY = cubeY + halfSize
  const pipOff = 0.22
  const pipSize = 0.14
  const pipDepth = 0.04 // embedded 0.01 inside face, protruding +0.03 proud

  // Main ivory brick-style die body
  k.box(0, cubeY, 0, size, size, size, diceIvory)

  // Top (+Y): 1 — oversized crimson red center pip
  k.box(0, cubeY + size - 0.01, 0, 0.26, pipDepth, 0.26, diceRed)

  // Front (+Z): 5 — crisp navy pips in X-pattern
  const five: readonly [number, number][] = [
    [-pipOff, -pipOff],
    [pipOff, -pipOff],
    [0, 0],
    [-pipOff, pipOff],
    [pipOff, pipOff],
  ]
  for (const [u, v] of five) {
    k.box(u, centerY + v - pipSize / 2, halfSize + 0.01, pipSize, pipSize, pipDepth, diceNavy)
  }

  // Back (-Z): 2 — navy diagonal pips (5 + 2 = 7)
  for (const [u, v] of [[-pipOff, -pipOff], [pipOff, pipOff]] as const) {
    k.box(u, centerY + v - pipSize / 2, -(halfSize + 0.01), pipSize, pipSize, pipDepth, diceNavy)
  }

  // Right (+X): 3 — navy diagonal pips
  for (const [u, v] of [[-pipOff, -pipOff], [0, 0], [pipOff, pipOff]] as const) {
    k.box(halfSize + 0.01, centerY + v - pipSize / 2, u, pipDepth, pipSize, pipSize, diceNavy)
  }

  // Left (-X): 4 — crimson red corner pips (3 + 4 = 7)
  const four: readonly [number, number][] = [
    [-pipOff, -pipOff],
    [pipOff, -pipOff],
    [-pipOff, pipOff],
    [pipOff, pipOff],
  ]
  for (const [u, v] of four) {
    k.box(-(halfSize + 0.01), centerY + v - pipSize / 2, u, pipDepth, pipSize, pipSize, diceRed)
  }
}

// Mini colorful chess-pawn roof finial flanking the giant die on the ridge.
function miniPawnSpire(k: Kit, x: number, baseY: number, color: number) {
  k.cyl(x, baseY, 0, 0.16, 0.09, color, 0.12)
  k.cyl(x, baseY + 0.09, 0, 0.105, 0.22, color, 0.06)
  k.cyl(x, baseY + 0.28, 0, 0.12, 0.05, gold)
  k.box(x, baseY + 0.33, 0, 0.17, 0.17, 0.17, color)
}

// Second-floor double-pitched terracotta gable roof (二层双坡赤陶瓦屋顶, y = 5.85..8.14)
// with half-timber gable ends, glowing skylights, integer-aligned terracotta tile ribs,
// warm gold ridge beam with stud-aligned ridge studs, giant 3D six-sided die crest,
// and four colorful mini pawn spires (Red, Yellow, Blue, Green).
function upperGableRoof(k: Kit, glass: Kit) {
  const base = 5.85

  // 5×5 upper walnut cornice ring
  k.tile(0, base, 0, 5, 5, walnut, 0.18)

  // Half-timbered gable end walls on Left (-X) & Right (+X) tucked cleanly under the double pitch
  const gableSteps: readonly [number, number, number][] = [
    [6.03, 0.16, 4.20],
    [6.19, 0.24, 3.10],
    [6.43, 0.24, 1.96],
    [6.67, 0.25, 0.86],
  ]
  for (const sx of sides) {
    for (const [gy, gh, gd] of gableSteps) {
      k.box(sx * 2.28, gy, 0, 0.36, gh, gd, wallCream)
    }
    // Walnut half-timber king-post & tie-beam + warm glowing attic gable window
    k.box(sx * 2.48, 6.04, 0, 0.07, 0.88, 0.16, walnut)
    k.box(sx * 2.48, 6.32, 0, 0.07, 0.12, 2.50, walnut)
    k.box(sx * 2.50, 6.44, 0, 0.09, 0.38, 0.38, walnut)
    glass.box(sx * 2.55, 6.48, 0, 0.04, 0.30, 0.30, windowWarm)
  }

  // Front (+Z) and Back (-Z) double-pitched terracotta roof slopes (X-axis main ridge)
  const runZ = 2.94
  const riseZ = 1.08
  const pitchZ = Math.atan2(riseZ, runZ)
  const lenZ = Math.hypot(runZ, riseZ)
  const midZ = runZ / 2 // 1.47
  const midY = 5.92 + riseZ / 2 // 6.46
  const nx = Math.cos(pitchZ)
  const nz = Math.sin(pitchZ)

  for (const sz of sides) {
    // Broad terracotta roof deck (width 5.56 overhangs ±2.50 gables cleanly)
    k.box(0, midY - 0.09, sz * midZ, 5.56, 0.18, lenZ, terracotta, 0, sz * pitchZ)
    // Dark walnut soffit trim underneath
    k.box(0, midY - 0.20, sz * (midZ + 0.08), 5.44, 0.08, lenZ - 0.18, walnutDark, 0, sz * pitchZ)

    // Raised terracotta tile ribs strictly aligned on integer studs x = -2..2
    const ribNormal = 0.13
    for (let rx = -2; rx <= 2; rx++) {
      k.box(
        rx,
        midY - 0.05 + ribNormal * nx,
        sz * (midZ + ribNormal * nz),
        0.16,
        0.10,
        lenZ - 0.06,
        terracottaRib,
        0,
        sz * pitchZ,
      )
    }

    // Walnut bargeboards framing the East/West gable edges
    for (const sx of sides) {
      k.box(sx * 2.74, midY - 0.07, sz * midZ, 0.18, 0.24, lenZ + 0.06, walnut, 0, sz * pitchZ)
    }

    // Two warm glowing attic skylights (暖光天窗) centered between tile ribs at x = ±1.50
    for (const sx of sides) {
      const skX = sx * 1.50
      const frameN = 0.11
      const glassN = 0.195
      const barN = 0.23
      k.box(
        skX,
        midY - 0.07 + frameN * nx,
        sz * (midZ + frameN * nz),
        0.74,
        0.14,
        0.92,
        walnut,
        0,
        sz * pitchZ,
      )
      glass.box(
        skX,
        midY - 0.025 + glassN * nx,
        sz * (midZ + glassN * nz),
        0.58,
        0.05,
        0.76,
        windowWarm,
        0,
        sz * pitchZ,
      )
      k.box(
        skX,
        midY - 0.015 + barN * nx,
        sz * (midZ + barN * nz),
        0.05,
        0.03,
        0.78,
        walnut,
        0,
        sz * pitchZ,
      )
      k.box(
        skX,
        midY - 0.015 + barN * nx,
        sz * (midZ + barN * nz),
        0.60,
        0.03,
        0.05,
        walnut,
        0,
        sz * pitchZ,
      )
    }
  }

  // Main X-axis warm gold ridge beam (y = 6.92..7.16) + integer stud-aligned gold ridge studs
  const ridgeBaseY = 6.92
  k.tile(0, ridgeBaseY, 0, 5, 1, terracottaDark, 0.14)
  k.box(0, ridgeBaseY + 0.14, 0, 5.66, 0.10, 0.42, gold)
  const ridgeTopY = ridgeBaseY + 0.24 // y = 7.16

  // Stud-aligned gold ridge studs at integer (-2, 0) and (+2, 0)
  for (const rx of [-2, 2]) {
    k.gridStud(rx, ridgeTopY, 0, gold)
  }

  // Centerpiece Giant 3D brick-style Six-Sided Die (x ∈ [-0.52, 0.52], y = 7.16..8.14)
  giantRoofDie(k, ridgeTopY)

  // Four colorful mini pawn spires flanking the giant die (Red, Yellow, Blue, Green)
  miniPawnSpire(k, -2.62, ridgeTopY, gameRed)
  miniPawnSpire(k, -1.20, ridgeTopY, gameYellow)
  miniPawnSpire(k, 1.20, ridgeTopY, gameBlue)
  miniPawnSpire(k, 2.62, ridgeTopY, gameGreen)
}

// European timber-and-gold grand signboard (三维暖木金边牌楼框架) with twin brass spotlights.
// mountBoardGameSign renders a 2.02×2.02 plane at (0, signY, signZ);
// backing face front sits at signZ - 0.03 (exact 0.03 Z-clearance, zero Z-fighting).
const signY = 4.78
const signZ = tavernDoorZ + 0.52 // z = 4.02
const faceWidth = 2.48
const faceHeight = 2.08
const lampX = 1.18
const lampY = 1.06
const signPaint = signLampFace(faceWidth, faceHeight, lampX, lampY)

function guildSignboard(root: Group, k: Kit, view: LampView) {
  const face = new Kit()
  const signGlass = new Kit()

  // Walnut signboard housing behind backing plate (z ∈ [3.53, 3.85])
  k.box(0, signY - 1.12, signZ - 0.33, 2.76, 2.24, 0.32, walnut)
  // Night-illuminated plaque backing plate (z ∈ [3.87, 3.99], exact 0.03 behind sign plane at 4.02)
  face.box(0, signY - faceHeight / 2, signZ - 0.09, faceWidth, faceHeight, 0.12, signBack)

  // Warm oak & gold lower sill resting over the doorway eave
  k.box(0, signY - 1.24, signZ - 0.22, 3.16, 0.18, 0.48, oakMid)
  k.box(0, signY - 1.27, signZ - 0.20, 3.22, 0.06, 0.52, gold)

  // Twin flanking walnut & gold pillars with mini 3D die reliefs (x = ±1.46, outside [-1.01, 1.01])
  for (const s of sides) {
    const px = s * 1.46
    k.box(px, signY - 1.06, signZ - 0.20, 0.24, 2.24, 0.38, walnut)
    k.box(px, signY - 1.06, signZ - 0.20, 0.28, 0.12, 0.42, gold)
    k.box(px, signY + 1.06, signZ - 0.20, 0.28, 0.12, 0.42, gold)
    // Mini 3D die tile emblem on pillar front (+0.025 proud of pillar front 4.01)
    k.box(px, signY - 0.18, signZ + 0.035, 0.18, 0.36, 0.04, diceIvory)
    k.box(px, signY - 0.09, signZ + 0.065, 0.07, 0.07, 0.02, s < 0 ? diceRed : diceNavy)
    k.box(px, signY + 0.05, signZ + 0.065, 0.07, 0.07, 0.02, s < 0 ? diceRed : diceNavy)
    // Structural anchor struts tying signboard frame back to 2nd-floor front wall (z = 2.50)
    for (const sy of [signY - 0.55, signY + 0.65]) {
      k.box(px, sy, 3.04, 0.16, 0.16, 1.08, walnutDark)
    }
    // Twin top brass spotlights illuminating the plaque (ly = 5.84, clear above icon top 5.79)
    const lx = s * lampX
    const ly = signY + lampY
    k.box(lx, ly - 0.06, signZ - 0.08, 0.16, 0.18, 0.22, iron)
    k.box(lx, ly + 0.06, signZ - 0.01, 0.36, 0.08, 0.26, brass)
    signGlass.box(lx, ly - 0.04, signZ + 0.06, 0.26, 0.10, 0.12, lampWarm)
  }

  // European walnut architrave & pitched terracotta gable pediment cap
  k.box(0, signY + 1.16, signZ - 0.18, 3.16, 0.06, 0.48, gold)
  k.box(0, signY + 1.22, signZ - 0.20, 3.24, 0.14, 0.44, walnut)
  k.box(0, signY + 1.36, signZ - 0.20, 1.92, 0.14, 0.34, wallCream)
  k.box(0, signY + 1.50, signZ - 0.20, 0.72, 0.14, 0.34, wallCream)
  for (const s of sides) {
    k.box(s * 0.85, signY + 1.52, signZ - 0.16, 1.84, 0.14, 0.56, terracotta, -s * 0.22, 0)
  }
  k.box(0, signY + 1.72, signZ - 0.16, 0.36, 0.14, 0.60, gold)

  signLamp(root, face, signGlass, view, signPaint)
}

// Double inward-swinging glass-and-oak doors hinged at x = ±1.5, z = 3.5.
function clubDoorLeaf(side: number, view: LampView) {
  const k = new Kit()
  const glass = new Kit()
  const inward = -side
  const center = inward * half / 2

  // Warm oak door slab
  k.box(center, 0.04, 0.027, half - 0.024, lintel - 0.09, 0.05, oakMid)
  // Horizontal dark walnut rails (+0.022 proud of slab front 0.052)
  for (const y of [0.16, 1.24, 3.28]) {
    k.box(center, y, 0.064, half - 0.12, 0.14, 0.02, walnut)
  }
  // Lower paneled oak wainscot with walnut frame & gold diamond inlay
  k.box(center, 0.38, 0.064, half - 0.28, 0.74, 0.02, walnut)
  k.box(center, 0.48, 0.086, half - 0.44, 0.54, 0.018, oakWarm)
  k.box(center, 0.68, 0.108, 0.16, 0.16, 0.016, gold, Math.PI / 4)

  // Tall upper warm-glowing multi-pane glass window + crisp oak muntins
  k.box(center, 1.44, 0.064, half - 0.26, 1.76, 0.02, walnut)
  glass.box(center, 1.54, 0.086, half - 0.42, 1.56, 0.018, windowWarm)
  k.flat(center, 1.53, 0.108, 0.07, 1.58, 0.016, walnut)
  for (const ry of [2.04, 2.56]) {
    k.flat(center, ry, 0.108, half - 0.40, 0.065, 0.016, walnut)
  }

  // Brass hinge barrels & brass vertical door pull bar
  for (const y of [0.42, 2.82]) k.cyl(0, y, 0, 0.095, 0.41, brass)
  k.box(inward * 1.22, 1.38, 0.106, 0.08, 0.42, 0.03, brass)
  k.box(inward * 1.22, 1.42, 0.078, 0.12, 0.08, 0.03, walnutDark)
  k.box(inward * 1.22, 1.68, 0.078, 0.12, 0.08, 0.03, walnutDark)

  const leaf = k.build()
  lawnLamp(leaf, glass, view)
  leaf.name = side < 0 ? 'boardgame-door-left' : 'boardgame-door-right'
  leaf.userData.motion = true
  leaf.position.set(side * half, 0, tavernDoorZ)
  return leaf
}

export function boardGameClub(view: LampView) {
  const k = new Kit()
  const glass = new Kit()
  const lanternGlass = new Kit()

  groundFloor(k, glass, lanternGlass)
  lowerPorchEaves(k)
  upperAttic(k, glass)
  upperGableRoof(k, glass)

  const root = new Group()
  const left = clubDoorLeaf(-1, view)
  const right = clubDoorLeaf(1, view)
  guildSignboard(root, k, view)

  root.add(k.build(), left, right)
  lawnLamp(root, glass, view)
  lawnLamp(root, lanternGlass, view)

  const disposeSign = mountBoardGameSign(root, 0, signY, signZ, 2.02)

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
