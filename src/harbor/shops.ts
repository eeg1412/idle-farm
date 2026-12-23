import { Group } from 'three'
import { shopDefinitions, type ShopKind, type ShopStockTier } from '../game/shop-catalog.ts'
import { Kit, release } from './bricks'
import { lawnLamp, signLamp, signLampFace, type LampView } from './line-light'
import { mountStockRail } from './line-progress'
import { boardEdge as edge, boardWidth, plotWidth } from './plot-grid'
import { mountShopSign } from './shop-sign'
import {
  tavernDoorHeight as lintel,
  tavernDoorWidth,
  tavernDoorZ,
  tavernInsideZ,
  tavernOutsideZ,
} from './tavern-layout'

// Local coordinate convention (1×2 plots, total 7×15 studs):
// - Primary plot (front boutique): center (0, 0, 0), x ∈ [-3.5, 3.5], z ∈ [-3.5, 3.5]
//   Front wall at z = 3, door hinges at z = 3.5 (matching tavern-layout).
// - Seam connector corridor: z = -4 (z ∈ [-4.5, -3.5]), width 5 (x ∈ [-2.5, 2.5]).
// - Secondary plot (rear 5-tier warehouse): center (0, 0, -8), x ∈ [-3.5, 3.5], z ∈ [-11.5, -4.5].
export const shopDoorWidth = tavernDoorWidth
export const shopDoorHeight = lintel
export const shopDoorZ = tavernDoorZ
export const shopOutsideZ = tavernOutsideZ
export const shopInsideZ = tavernInsideZ

const sides = [-1, 1] as const
const half = shopDoorWidth / 2
const front = shopDoorZ - 0.5 // z = 3
const shopBack = -edge // z = -3
const seamZ = -edge - 1 // z = -4
const warehouseCenterZ = -plotWidth // z = -8
const warehouseFront = warehouseCenterZ + edge // z = -5
const warehouseBack = warehouseCenterZ - edge // z = -11

// Shared ABS architectural tones
const white = 0xfffef3
const cream = 0xfff5dc
const stoneLight = 0xb8bec8
const stone = 0x8f98a4
const slateDark = 0x435163
const woodLight = 0xd99b52
const woodMid = 0xb86d34
const cedar = 0x5c2e1c
const brass = 0xffcb45
const iron = 0x2a3442
const pane = 0x3590c8
const glint = 0xa8e2f5
const lampWarm = 0xffebbc
const safetyYellow = 0xf5c038

// Shared warehouse crate tones
const crateWood = 0xd4964f
const crateWoodAlt = 0xc68642
const crateTrim = 0x995d28
const crateDark = 0x73411b

type ShopTheme = {
  wall: number
  corner: number
  roofPrimary: number
  roofAccent: number
  bargeboard: number
  awningA: number
  awningB: number
  windowFrame: number
  windowSill: number
  doorWood: number
  doorPanel: number
  doorTrim: number
  signFrame: number
  signBack: number
  floorA: number
  floorB: number
  warehouseWall: number
  warehousePost: number
}

const shopThemes: Readonly<Record<ShopKind, ShopTheme>> = {
  shopBakery: {
    wall: 0xfff3d4,
    corner: 0xfffaf0,
    roofPrimary: 0xc85d2e,
    roofAccent: 0xe38642,
    bargeboard: 0xfff7e2,
    awningA: 0xc84b31,
    awningB: 0xfff6e0,
    windowFrame: 0x8f4722,
    windowSill: 0xfff6e0,
    doorWood: 0xb55d28,
    doorPanel: 0x7a3818,
    doorTrim: 0xeb9b46,
    signFrame: 0xc84b31,
    signBack: 0x452014,
    floorA: 0xf0ba72,
    floorB: 0xffd796,
    warehouseWall: 0xf4dec0,
    warehousePost: 0x8a4722,
  },
  shopBeverage: {
    wall: 0xf2ebd4,
    corner: 0xfbf7ea,
    roofPrimary: 0x1e5c45,
    roofAccent: 0x2f825e,
    bargeboard: 0xf4ecd8,
    awningA: 0x1e5c45,
    awningB: 0xf6eedb,
    windowFrame: 0x194736,
    windowSill: 0xe9dfc8,
    doorWood: 0x6b3b22,
    doorPanel: 0x4a2614,
    doorTrim: 0xc48a47,
    signFrame: 0x1e5c45,
    signBack: 0x133327,
    floorA: 0xd9a15b,
    floorB: 0xecc07e,
    warehouseWall: 0xe2dac3,
    warehousePost: 0x225440,
  },
  shopDeli: {
    wall: 0xf7e6c4,
    corner: 0xfff5de,
    roofPrimary: 0x992a20,
    roofAccent: 0xc44332,
    bargeboard: 0xf5d482,
    awningA: 0x8f241c,
    awningB: 0xf2c249,
    windowFrame: 0x5c2718,
    windowSill: 0xf0d9b5,
    doorWood: 0x662c1a,
    doorPanel: 0x471b0e,
    doorTrim: 0xd99a3b,
    signFrame: 0x8f241c,
    signBack: 0x401410,
    floorA: 0xdfa255,
    floorB: 0xf2c179,
    warehouseWall: 0xe8d0a9,
    warehousePost: 0x632b1a,
  },
  shopSeafood: {
    wall: 0xdff1f8,
    corner: 0xffffff,
    roofPrimary: 0x1b4d7a,
    roofAccent: 0x2c78b8,
    bargeboard: 0xffffff,
    awningA: 0x1b4d7a,
    awningB: 0xffffff,
    windowFrame: 0x183c5e,
    windowSill: 0xffffff,
    doorWood: 0x265680,
    doorPanel: 0x183a59,
    doorTrim: 0x68a8d8,
    signFrame: 0x1b4d7a,
    signBack: 0x0f2a47,
    floorA: 0xc8d9e3,
    floorB: 0xe2edf2,
    warehouseWall: 0xcde4f0,
    warehousePost: 0x1d4b75,
  },
  shopApothecary: {
    wall: 0xf5eedb,
    corner: 0xfcf8ec,
    roofPrimary: 0x256651,
    roofAccent: 0x3b8c6e,
    bargeboard: 0xf5ecd6,
    awningA: 0x256651,
    awningB: 0xfaf4e6,
    windowFrame: 0x7d4c2a,
    windowSill: 0xeadbc0,
    doorWood: 0x8a5430,
    doorPanel: 0x5c361c,
    doorTrim: 0xc99653,
    signFrame: 0x256651,
    signBack: 0x153b2f,
    floorA: 0xdeae6f,
    floorB: 0xf0cc95,
    warehouseWall: 0xe6dec8,
    warehousePost: 0x6e4526,
  },
  shopTextile: {
    wall: 0xfbf0e8,
    corner: 0xfffaf6,
    roofPrimary: 0x56326e,
    roofAccent: 0x8050a1,
    bargeboard: 0xfff7f0,
    awningA: 0x56326e,
    awningB: 0xfaf0e2,
    windowFrame: 0x61387a,
    windowSill: 0xfffaf6,
    doorWood: 0x70428a,
    doorPanel: 0x4c2863,
    doorTrim: 0xf0c975,
    signFrame: 0x56326e,
    signBack: 0x2d173d,
    floorA: 0xedd3c0,
    floorB: 0xf7e5d7,
    warehouseWall: 0xefe0d6,
    warehousePost: 0x5d3775,
  },
  shopGeneral: {
    wall: 0xf5e8cf,
    corner: 0xfcf3e0,
    roofPrimary: 0x8c5a1e,
    roofAccent: 0xc98a2c,
    bargeboard: 0xf7ebd2,
    awningA: 0xc98a2c,
    awningB: 0x6e4119,
    windowFrame: 0x693f1a,
    windowSill: 0xebe3d5,
    doorWood: 0x9e5b27,
    doorPanel: 0x6b3a16,
    doorTrim: 0xe09c44,
    signFrame: 0x8c5a1e,
    signBack: 0x3d2410,
    floorA: 0xdca560,
    floorB: 0xf0c484,
    warehouseWall: 0xe8d9be,
    warehousePost: 0x7a4a1e,
  },
  shopJewelry: {
    wall: 0xfdfaf0,
    corner: 0xffffff,
    roofPrimary: 0x1a3570,
    roofAccent: 0x2e59b5,
    bargeboard: 0xf5c842,
    awningA: 0x1a3570,
    awningB: 0xf2c94c,
    windowFrame: 0x1a3366,
    windowSill: 0xf2c94c,
    doorWood: 0x1f3666,
    doorPanel: 0x132245,
    doorTrim: 0xf5c842,
    signFrame: 0x1a3570,
    signBack: 0x0e1c3d,
    floorA: 0xe8dfc8,
    floorB: 0xf7f1e1,
    warehouseWall: 0xede6d5,
    warehousePost: 0x213d78,
  },
}

// Reusable 1- and 2-stud framed shop window (matching tavern wall clearances).
function windowBay(
  k: Kit,
  glass: Kit,
  theme: ShopTheme,
  x: number,
  z: number,
  dx: number,
  dz: number,
  span: number,
  mullionColor: number,
) {
  const w = dx ? 1 : span
  const d = dz ? 1 : span
  k.tile(x, 0.4, z, w, d, theme.wall, lintel - 0.4)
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
  frame(k, 0, 1.02, 0.005, width + 0.16, 2.04, 0.15, theme.windowFrame)
  frame(glass, 0, 1.16, 0.1, width - 0.07, 1.78, 0.072, pane)
  frame(k, 0, 1.15, 0.145, 0.09, 1.8, 0.075, mullionColor)
  frame(k, 0, 2.18, 0.145, width, 0.1, 0.075, mullionColor)
  frame(k, 0, 0.91, 0.075, width + 0.21, 0.19, 0.35, theme.windowSill)
  frame(k, 0, 3.0, 0.06, width + 0.21, 0.18, 0.28, theme.windowSill)
  if (dz > 0) {
    for (const s of sides) {
      k.flat(x + s * width * 0.22, 2.47, z + dz * 0.642, 0.072, 0.36, 0.009, glint, -0.52)
    }
  }
}

// Front boutique shell (x ∈ [-3.5, 3.5], z ∈ [-3.5, 3.5]).
function shopShell(k: Kit, glass: Kit, kind: ShopKind, theme: ShopTheme) {
  k.tile(0, 0, 0, boardWidth, boardWidth, cedar, 0.023)
  function lay(x: number, z: number, w: number, d: number, color: number) {
    k.flat(x, 0.016, z, w - 0.026, 0.017, d - 0.026, color)
  }
  function footing(x: number, z: number, w: number, d: number) {
    lay(x, z, w, d, slateDark)
    k.tile(x, 0.04, z, w, d, stone, 0.36)
  }

  for (let z = shopBack + 1; z < front; z++) {
    const side = z % 2 ? 1 : -1
    lay(side * 1.5, z, 2, 1, theme.floorA)
    lay(-side, z, 3, 1, theme.floorB)
  }
  // Flush front & rear doorway thresholds
  lay(0, front, shopDoorWidth, 1, theme.doorWood)
  lay(0, shopBack, shopDoorWidth, 1, theme.floorA)

  const mullion = kind === 'shopJewelry' ? brass : kind === 'shopApothecary' ? woodLight : white

  for (const s of sides) {
    const x = s * edge
    footing(x, 0, 1, boardWidth - 2)
    footing(s * (half + 1), front, 2, 1)
    footing(s * (half + 1), shopBack, 2, 1)
    // Mid-side solid pier (x = ±3, z = 0) & 4 corner columns (x = ±3, z = ±3)
    k.tile(x, 0.4, 0, 1, 1, theme.wall, lintel - 0.4)
    for (const end of [shopBack, front]) {
      k.tile(x, 0.4, end, 1, 1, theme.corner, lintel - 0.4)
    }

    // Corner quoins or gilded pilasters for Jewelry
    if (kind === 'shopJewelry') {
      for (const t of sides) {
        k.box(s * (edge + 0.3), 0.42, t * (edge + 0.3), 0.52, 2.94, 0.52, white)
        k.box(s * (edge + 0.3), 3.36, t * (edge + 0.3), 0.6, 0.22, 0.6, brass)
      }
    } else {
      for (let i = 0; i < 4; i++) {
        const y = 0.4 + i * 0.8
        const span = i % 2 ? 0.96 : 0.7
        for (const t of sides) {
          k.box(s * (edge + 0.5 - span / 2), y, t * (edge + 0.47), span - 0.03, 0.76, 0.16, theme.corner)
          k.box(s * (edge + 0.47), y, t * (edge + 0.5 - span / 2), 0.16, 0.76, span - 0.03, theme.corner)
        }
      }
    }

    // Front 1-stud display window, rear 1-stud wall flanking corridor passage, two 2-stud side windows
    windowBay(k, glass, theme, s * (half + 0.5), front, 0, 1, 1, mullion)
    k.tile(s * (half + 0.5), 0.4, shopBack, 1, 1, theme.wall, lintel - 0.4)
    for (const z of [-1.5, 1.5]) {
      windowBay(k, glass, theme, x, z, s, 0, 2, mullion)
    }

    // Cornice side plates
    k.tile(x, lintel, 0, 1, boardWidth - 2, theme.corner)
    // Door jamb clear of the inward-swinging leaves
    k.box(s * (half + 0.075), 0.04, shopDoorZ, 0.15, lintel - 0.04, 0.15, theme.windowFrame)

    // 4-stripe classic modular shop awning on each wing (x ∈ [1.51, 3.49] and [-3.49, -1.51])
    for (let i = 0; i < 4; i++) {
      const u = half + 0.25 + i * 0.5
      const stripe = i % 2 === 0 ? theme.awningA : theme.awningB
      k.box(s * u, 3.39, shopDoorZ + 0.16, 0.48, 0.2, 0.72, stripe, 0, 0.26)
      k.box(s * u, 3.13, shopDoorZ + 0.48, 0.48, 0.28, 0.14, stripe)
    }
    // Awning brass brackets
    for (const bx of [half + 0.14, edge + 0.36]) {
      k.box(s * bx, 3.1, shopDoorZ + 0.24, 0.08, 0.09, 0.46, iron, 0, -0.35)
    }
  }

  // Rear doorway lintel & full front/back cornice beams
  k.tile(0, 3.2, shopBack, shopDoorWidth, 1, theme.windowFrame, 0.4)
  for (const z of [shopBack, front]) {
    k.tile(0, lintel, z, boardWidth, 1, theme.corner)
  }
}

// Pitched Lego roof over front shop (base y = 4.0, ridge at x = 0, z = -3..3).
function shopRoof(k: Kit, kind: ShopKind, theme: ShopTheme) {
  const base = lintel + 0.4
  const rise = 1.44
  const run = boardWidth / 2
  const pitch = Math.atan2(rise, run)
  const length = Math.hypot(run, rise)

  k.tile(0, base, 0, boardWidth, boardWidth, theme.windowFrame, 0.2)
  for (const z of [shopBack, front]) {
    k.tile(0, base + 0.2, z, 5, 1, theme.wall, 0.39)
    k.tile(0, base + 0.59, z, 3, 1, theme.wall, 0.39)
  }
  k.tile(0, base + 0.98, 0, 1, boardWidth, theme.corner, 0.42)

  for (const s of sides) {
    const angle = -s * pitch
    k.box(s * run / 2, base + rise / 2 - 0.22, 0, length - 0.12, 0.26, boardWidth - 0.28, theme.roofPrimary, angle)
    for (let row = 1; row <= edge; row++) {
      const y = base + rise * (1 - row / run)
      const spans = row % 2 ? [2, 3, 2] : [3, 2, 2]
      let joint = -run
      for (const span of spans) {
        const z = joint + span / 2
        const color = (row === 2 && z < 0) || (row === 1 && z > 1) ? theme.roofAccent : theme.roofPrimary
        k.box(s * row, y - 0.035, z, 1 / Math.cos(pitch) - 0.025, 0.25, span - 0.026, color, angle)
        joint += span
      }
    }
    for (const t of sides) {
      k.box(s * run / 2, base + rise / 2 - 0.25, t * (run - 0.08), length - 0.2, 0.51, 0.21, theme.bargeboard, angle)
    }
  }

  k.tile(0, base + 1.4, 0, 1, boardWidth, theme.roofAccent)
  const ridgeStudColor = kind === 'shopJewelry' ? brass : theme.roofAccent
  for (let z = shopBack; z <= front; z++) {
    k.gridStud(0, base + 1.79, z, ridgeStudColor)
  }
}

// Shop-specific architectural accents & storefront displays (strictly outside [-1.5, 1.5] doorway
// and seated below the y = 0.91 front window sill so zero items intersect the sill).
function shopProps(k: Kit, kind: ShopKind) {
  const displayZ = shopDoorZ + 0.24 // z = 3.74 (tucked neatly under front windows)

  if (kind === 'shopBakery') {
    // Roof chimney on left slope at (-2, -1) seated firmly into slope, with steam puffs
    k.tile(-2, 4.35, -1, 1, 1, 0xb8532a, 1.85)
    k.tile(-2, 6.2, -1, 1.12, 1.12, cream, 0.18)
    k.cyl(-2, 6.46, -1, 0.24, 0.22, white)
    k.cyl(-1.82, 6.72, -1.12, 0.19, 0.18, white)
    // Twin outdoor pastry counters (top <= 0.86 < 0.91 sill)
    for (const s of sides) {
      const x = s * 2.42
      k.box(x, 0.04, displayZ, 1.24, 0.52, 0.42, woodMid)
      k.box(x, 0.56, displayZ, 1.32, 0.08, 0.48, cream)
      // Golden loaves & frosted cupcakes
      k.box(x - 0.34, 0.64, displayZ, 0.34, 0.16, 0.24, 0xeb9b3d)
      k.cyl(x + 0.04, 0.64, displayZ, 0.14, 0.14, 0xf2b263)
      k.cyl(x + 0.04, 0.78, displayZ, 0.13, 0.08, 0xff82a9)
      k.box(x + 0.36, 0.64, displayZ, 0.28, 0.16, 0.22, 0xd97d2b)
    }
  } else if (kind === 'shopBeverage') {
    // Roof tea-house cupola vent at (2, -1)
    k.tile(2, 4.35, -1, 1, 1, 0x1e5c45, 1.35)
    k.tile(2, 5.7, -1, 1.16, 1.16, 0x2f825e, 0.24)
    k.gridStud(2, 5.93, -1, brass)
    // Left: twin oak wine/ale barrels with iron hoops (top 0.85 < 0.91)
    for (const dx of [-2.72, -2.06]) {
      k.cyl(dx, 0.04, displayZ, 0.26, 0.76, woodMid)
      for (const hy of [0.18, 0.62]) k.cyl(dx, hy, displayZ, 0.28, 0.07, iron)
      k.cyl(dx, 0.8, displayZ, 0.22, 0.05, woodLight)
    }
    // Right: tea canister rack (top 0.88 < 0.91)
    k.box(2.42, 0.04, displayZ, 1.24, 0.48, 0.4, 0x194736)
    k.box(2.42, 0.52, displayZ, 1.3, 0.08, 0.46, woodLight)
    for (const [ox, col] of [[-0.36, 0x2f825e], [0, 0xe8b53a], [0.36, 0xc84b31]] as const) {
      k.cyl(2.42 + ox, 0.6, displayZ, 0.13, 0.22, col)
      k.cyl(2.42 + ox, 0.82, displayZ, 0.1, 0.06, brass)
    }
  } else if (kind === 'shopDeli') {
    // Roof kitchen flue chimney at (2, -1)
    k.tile(2, 4.35, -1, 1, 1, 0x8f241c, 1.65)
    k.tile(2, 6.0, -1, 1.14, 1.14, brass, 0.18)
    // Warm food-box & bamboo steamer tables (top 0.88 < 0.91) + mini hanging red lanterns
    for (const s of sides) {
      const x = s * 2.42
      k.box(x, 0.04, displayZ, 1.24, 0.46, 0.42, 0x5c2718)
      k.box(x, 0.5, displayZ, 1.32, 0.08, 0.48, 0xf0d9b5)
      // Stacked bamboo steamers & red lacquer food box
      k.cyl(x - 0.3, 0.58, displayZ, 0.19, 0.15, 0xe0b56a)
      k.cyl(x - 0.3, 0.74, displayZ, 0.19, 0.14, 0xd4a253)
      k.box(x + 0.26, 0.58, displayZ, 0.42, 0.24, 0.3, 0xb82b22)
      k.box(x + 0.26, 0.82, displayZ, 0.46, 0.06, 0.34, brass)
      // Red lantern tucked under outer awning corner
      k.cyl(s * 3.18, 2.74, shopDoorZ + 0.36, 0.15, 0.28, 0xd92626)
      k.cyl(s * 3.18, 2.68, shopDoorZ + 0.36, 0.09, 0.06, brass)
      k.cyl(s * 3.18, 3.02, shopDoorZ + 0.36, 0.09, 0.08, brass)
    }
  } else if (kind === 'shopSeafood') {
    // Iced fresh-fish crates on both sides (top 0.82 < 0.91)
    for (const s of sides) {
      const x = s * 2.42
      k.box(x, 0.04, displayZ, 1.26, 0.56, 0.44, 0x2b6fa8)
      k.box(x, 0.6, displayZ, 1.14, 0.12, 0.34, 0xbef2ff) // crushed ice
      k.box(x - 0.26, 0.72, displayZ, 0.34, 0.1, 0.16, 0x6ea8cc, 0.18)
      k.box(x + 0.24, 0.72, displayZ, 0.32, 0.1, 0.16, 0xf27b50, -0.2)
    }
    // Red-and-white lifebuoy ring on left corner pier & anchor emblem on right pier
    k.cyl(-3, 2.02, shopDoorZ + 0.08, 0.34, 0.11, white, 0.34, 0, Math.PI / 2)
    k.cyl(-3, 2.02, shopDoorZ + 0.11, 0.18, 0.12, 0xd9362b, 0.18, 0, Math.PI / 2)
    k.box(3, 1.78, shopDoorZ + 0.08, 0.12, 0.56, 0.1, 0x183a59)
    k.box(3, 2.16, shopDoorZ + 0.09, 0.34, 0.08, 0.12, 0x183a59)
    k.box(3, 1.78, shopDoorZ + 0.09, 0.46, 0.12, 0.12, 0x183a59)
    k.cyl(3, 2.34, shopDoorZ + 0.08, 0.11, 0.1, brass, 0.11, 0, Math.PI / 2)
  } else if (kind === 'shopApothecary') {
    // Herb boxes & colorful potion/essence bottle racks (top 0.88 < 0.91)
    for (const s of sides) {
      const x = s * 2.42
      k.box(x, 0.04, displayZ, 1.24, 0.48, 0.42, 0x7d4c2a)
      if (s < 0) {
        // Lush herb planter box
        k.box(x, 0.52, displayZ, 1.12, 0.08, 0.32, 0x5c3a24)
        for (const [ox, fc] of [[-0.36, 0xa86be0], [0, 0xf5cc45], [0.36, 0x78d99c]] as const) {
          k.cyl(x + ox, 0.6, displayZ, 0.15, 0.18, 0x2e854d)
          k.cyl(x + ox, 0.78, displayZ, 0.09, 0.1, fc)
        }
      } else {
        // Apothecary essence vials on counter
        k.box(x, 0.52, displayZ, 1.3, 0.08, 0.46, 0xeadbc0)
        for (const [ox, vc] of [[-0.38, 0x2ec486], [-0.12, 0xf0a830], [0.14, 0x38b6d9], [0.4, 0xd95b8c]] as const) {
          k.cyl(x + ox, 0.6, displayZ, 0.095, 0.22, vc)
          k.cyl(x + ox, 0.82, displayZ, 0.06, 0.06, woodLight)
        }
      }
    }
    // Side window herb boxes tucked cleanly below the y = 0.91 window sill
    for (const s of sides) {
      for (const z of [-1.5, 1.5]) {
        k.box(s * (edge + 0.64), 0.52, z, 0.24, 0.2, 1.18, 0x7d4c2a)
        k.box(s * (edge + 0.64), 0.72, z, 0.2, 0.16, 1.06, 0x3b8c52)
      }
    }
  } else if (kind === 'shopTextile') {
    // Gilded rear gable finial
    k.cyl(0, 5.99, shopBack, 0.14, 0.36, brass, 0.05)
    // Vibrant fabric bolt display racks flanking the door (top 0.88 < 0.91)
    const bolts = [0xe84a5f, 0x38b2ac, 0xf5be3b, 0x9b6bcc]
    for (const s of sides) {
      const x = s * 2.42
      k.box(x, 0.04, displayZ, 1.24, 0.38, 0.4, 0x61387a)
      k.box(x, 0.42, displayZ, 1.3, 0.07, 0.44, white)
      for (let i = 0; i < 4; i++) {
        const bx = x - 0.42 + i * 0.28
        const col = bolts[(i + (s > 0 ? 2 : 0)) % bolts.length]
        k.cyl(bx, 0.49, displayZ, 0.11, 0.34, col)
        k.cyl(bx, 0.83, displayZ, 0.06, 0.05, cream)
      }
    }
  } else if (kind === 'shopGeneral') {
    // Left: supply barrel (at corner pier x = -2.74, clear of window sill) + tool crate
    k.cyl(-2.74, 0.04, displayZ, 0.24, 0.72, woodMid)
    k.cyl(-2.74, 0.76, displayZ, 0.05, 0.46, woodLight) // broom handle
    k.box(-2.12, 0.04, displayZ, 0.58, 0.58, 0.42, crateWood)
    k.box(-2.12, 0.62, displayZ, 0.48, 0.16, 0.34, 0xc98a2c)
    // Right: dry-goods stand with copper kettle & jars (top 0.88 < 0.91)
    k.box(2.42, 0.04, displayZ, 1.24, 0.48, 0.42, 0x693f1a)
    k.box(2.42, 0.52, displayZ, 1.32, 0.08, 0.46, woodLight)
    k.cyl(2.12, 0.6, displayZ, 0.17, 0.22, 0xe08d3c) // copper kettle
    k.cyl(2.12, 0.82, displayZ, 0.1, 0.06, brass)
    k.cyl(2.5, 0.6, displayZ, 0.12, 0.24, 0x2b7cb3)
    k.cyl(2.8, 0.6, displayZ, 0.12, 0.2, 0xd44d3b)
  } else if (kind === 'shopJewelry') {
    // Gilded marble gem pedestals flanking entrance (top 0.88 < 0.91)
    const gems = [0xe62e4d, 0x2484ff, 0x28c76f]
    for (const s of sides) {
      const x = s * 2.42
      k.box(x, 0.04, displayZ, 1.18, 0.48, 0.42, white)
      k.box(x, 0.52, displayZ, 1.24, 0.08, 0.46, brass)
      k.box(x, 0.6, displayZ, 1.04, 0.07, 0.32, 0x1a3570) // velvet cushion
      for (let i = -1; i <= 1; i++) {
        k.cyl(x + i * 0.32, 0.67, displayZ, 0.11, 0.21, gems[(i + 1 + (s > 0 ? 1 : 0)) % gems.length], 0.03)
      }
    }
    // Gold ridge cresting seated cleanly in the gaps between ridge studs
    for (const z of [-2.5, -1.5, -0.5, 0.5, 1.5, 2.5]) {
      k.box(0, 5.8, z, 0.14, 0.24, 0.22, brass)
    }
  }
}

// Storefront signboard + twin night-lit lamps (matching tavern.ts geometry & signPaint).
const signY = 4.84
const signZ = shopDoorZ + 0.4 // z = 3.90
const faceWidth = 2.64
const faceHeight = 2.11
const lampX = 1.22
const lampY = 1.01
const signPaint = signLampFace(faceWidth, faceHeight, lampX, lampY)

function storefrontSign(root: Group, k: Kit, theme: ShopTheme, view: LampView) {
  const face = new Kit()
  const glass = new Kit()
  k.box(0, signY - 1.175, signZ - 0.32, 2.92, 2.35, 0.38, theme.signFrame)
  face.box(0, signY - faceHeight / 2, signZ - 0.09, faceWidth, faceHeight, 0.13, theme.signBack)
  k.box(0, lintel, signZ - 0.26, 3.12, 0.19, 0.5, brass)
  for (const s of sides) {
    k.cyl(s * 1.19, signY - 0.055, signZ - 0.026, 0.071, 0.11, brass, 0.071, 0, Math.PI / 2)
    const x = s * lampX
    const y = signY + lampY
    k.box(x, y - 0.14, signZ - 0.1, 0.19, 0.23, 0.2, iron)
    k.box(x, y + 0.06, signZ - 0.03, 0.4, 0.095, 0.29, theme.signFrame)
    glass.box(x, y - 0.07, signZ + 0.045, 0.3, 0.14, 0.13, lampWarm)
  }
  signLamp(root, face, glass, view, signPaint)
}

// Double inward-swinging shop doors (hinged at x = ±1.5, z = 3.5).
function shopDoorLeaf(side: number, theme: ShopTheme, view: LampView) {
  const k = new Kit()
  const glass = new Kit()
  const inward = -side
  const center = inward * half / 2
  k.box(center, 0.04, 0.027, half - 0.024, lintel - 0.09, 0.05, theme.doorWood)
  for (const y of [0.16, 1.23, 3.29]) {
    k.box(center, y, 0.055, half - 0.12, 0.14, 0.014, theme.doorTrim)
  }
  k.box(center, 0.4, 0.055, half - 0.32, 0.69, 0.014, theme.doorPanel)
  k.box(center, 0.49, 0.065, half - 0.48, 0.51, 0.012, theme.doorWood)
  k.box(center, 1.86, 0.055, half - 0.32, 1.31, 0.014, theme.windowFrame)
  glass.box(center, 1.97, 0.065, half - 0.49, 1.09, 0.012, pane)
  k.flat(center, 1.95, 0.074, 0.085, 1.13, 0.014, theme.doorTrim)
  k.flat(center, 2.47, 0.074, half - 0.47, 0.09, 0.013, theme.doorTrim)
  for (const y of [0.42, 2.82]) k.cyl(0, y, 0, 0.095, 0.41, brass)
  for (const y of [1.51, 1.87]) k.cyl(inward * 1.25, y, 0.066, 0.077, 0.032, brass, 0.077, 0, Math.PI / 2)
  k.box(inward * 1.25, 1.58, 0.084, 0.105, 0.4, 0.02, brass)
  const leaf = k.build()
  lawnLamp(leaf, glass, view)
  leaf.name = side < 0 ? 'shop-door-left' : 'shop-door-right'
  leaf.userData.motion = true
  leaf.position.set(side * half, 0, shopDoorZ)
  return leaf
}

// 1-stud board-seam connector corridor at z = -4 (x ∈ [-2.5, 2.5]).
function connectorCorridor(k: Kit, glass: Kit, theme: ShopTheme) {
  // Base plate & flush walkthrough floor
  k.tile(0, 0, seamZ, 5, 1, cedar, 0.023)
  k.flat(0, 0.016, seamZ, 3 - 0.026, 0.017, 1 - 0.026, theme.floorB)

  // Left & right corridor side walls at x = ±2, z = -4 with small glazed transoms
  for (const s of sides) {
    const x = s * 2
    k.tile(x, 0.04, seamZ, 1, 1, stone, 0.36)
    k.tile(x, 0.4, seamZ, 1, 1, theme.wall, 2.8)
    // Compact side archway window facing ±X
    k.box(x + s * 0.505, 1.36, seamZ, 0.12, 1.26, 0.68, theme.windowFrame)
    glass.box(x + s * 0.56, 1.46, seamZ, 0.06, 1.06, 0.52, pane)
    k.box(x + s * 0.56, 1.26, seamZ, 0.24, 0.12, 0.78, theme.windowSill)
  }

  // Overhead tie beam & stud-aligned connector roof slab
  k.tile(0, 3.2, seamZ, 5, 1, theme.corner, 0.4)
  k.tile(0, 3.6, seamZ, 5, 1, theme.roofPrimary, 0.4)
  for (let x = -2; x <= 2; x++) {
    k.gridStud(x, 3.99, seamZ, theme.roofPrimary)
  }
}

// Semi-open Lego loading warehouse on the rear 7×7 plot (x ∈ [-3.5, 3.5], z ∈ [-11.5, -4.5]).
// Low perimeter pony walls + slender posts + exposed overhead gable trusses ensure
// stacked cargo crates are clearly readable from all 4 isometric camera angles.
const warehouseFloorY = 0.36

function warehouseStructure(k: Kit, glass: Kit, theme: ShopTheme) {
  // 7×7 industrial stone plinth (y = 0..0.24)
  k.tile(0, 0, warehouseCenterZ, boardWidth, boardWidth, slateDark, 0.24)

  // 5×5 timber storage floor deck (x ∈ [-2.5, 2.5], z ∈ [-10.5, -5.5], y = 0.24..0.36)
  for (let z = warehouseBack + 1; z <= warehouseFront - 1; z++) {
    k.tile(0, 0.24, z, 5, 1, z % 2 === 0 ? 0xcfa06b : 0xb88956, 0.12)
  }

  // Front warehouse doorway threshold (flush at y = 0.36) & rear loading apron (z = -11)
  k.tile(0, 0.24, warehouseFront, 3, 1, 0xb88956, 0.12)
  k.tile(0, 0.24, warehouseBack, 5, 1, stoneLight, 0.12)
  // Painted hazard curb along rear dock edge (z = -11.38)
  for (let x = -2; x <= 2; x++) {
    k.box(x, 0.36, warehouseBack - 0.38, 0.92, 0.08, 0.18, Math.abs(x) % 2 === 0 ? safetyYellow : iron)
  }

  // Side curbs, corner piers, mid posts & low pony walls (height <= 1.12 so crates remain visible)
  for (const s of sides) {
    const x = s * edge
    k.tile(x, 0.24, warehouseCenterZ, 1, boardWidth, stone, 0.16)
    // Corner piers at (x = ±3, z = -5 and z = -11)
    for (const z of [warehouseFront, warehouseBack]) {
      k.tile(x, 0.4, z, 1, 1, stoneLight, 0.72)
      k.box(x, 1.12, z, 0.7, 2.28, 0.7, theme.warehousePost)
    }
    // Mid-side structural post at (x = ±3, z = -8)
    k.tile(x, 0.4, warehouseCenterZ, 1, 1, stoneLight, 0.72)
    k.box(x, 1.12, warehouseCenterZ, 0.54, 2.28, 0.54, theme.warehousePost)

    // Low side brick pony walls between posts (z = -10..-9 and z = -7..-6)
    for (const wz of [warehouseCenterZ - 1.5, warehouseCenterZ + 1.5]) {
      k.tile(x, 0.4, wz, 1, 2, theme.warehouseWall, 0.56)
      k.tile(x, 0.96, wz, 1, 2, theme.corner, 0.16)
      k.gridStud(x, 1.11, wz - 0.5, theme.corner)
      k.gridStud(x, 1.11, wz + 0.5, theme.corner)
    }

    // Front transition wing walls (x = ±2, z = -5) connecting seamlessly to corridor
    k.tile(s * 2, 0.24, warehouseFront, 1, 1, stone, 0.16)
    k.tile(s * 2, 0.4, warehouseFront, 1, 1, theme.warehouseWall, 3.0)

    // Rear loading dock safety bollards at (x = ±2, z = -11)
    k.cyl(s * 2, 0.36, warehouseBack, 0.2, 0.64, iron)
    k.cyl(s * 2, 1.0, warehouseBack, 0.21, 0.14, safetyYellow)

    // Side longitudinal top tie beams (running cleanly from z = -5.50 to -11.35, clear of front eave)
    k.box(x, 3.4, warehouseCenterZ - 0.42, 0.58, 0.32, 5.86, theme.warehousePost)
  }

  // Front warehouse protective eave strip (z = -5, w = 7, d = 1) uniting roof line with connector
  k.tile(0, 3.4, warehouseFront, boardWidth, 1, theme.roofPrimary, 0.4)
  for (let x = -edge; x <= edge; x++) {
    if (x !== 0) k.gridStud(x, 3.79, warehouseFront, theme.roofPrimary)
  }

  // Exposed open gable trusses at z = -5, -8, -11 (leaves cargo yard wide open to top-down view)
  const trussRise = 1.08
  const trussRun = 3.25
  const trussPitch = Math.atan2(trussRise, trussRun)
  const rafterLen = Math.hypot(trussRun, trussRise)

  for (const tz of [warehouseFront, warehouseCenterZ, warehouseBack]) {
    // Horizontal tie beam for mid & rear bents (z = -5 uses the solid front eave as its tie beam)
    if (tz !== warehouseFront) {
      k.box(0, 3.44, tz, 5.42, 0.24, 0.34, theme.warehousePost)
    }
    // King post
    const kingBottom = tz === warehouseFront ? 3.8 : 3.68
    k.box(0, kingBottom, tz, 0.28, 3.64 + trussRise - kingBottom, 0.28, theme.warehousePost)
    // Sloping rafters
    for (const s of sides) {
      k.box(s * trussRun / 2, 3.54 + trussRise / 2, tz, rafterLen, 0.24, 0.3, theme.roofPrimary, -s * trussPitch)
    }
    // Ridge cap (encloses rafter apex with >= 0.04 relief on all sides; top y = 4.92 supports stock rail)
    k.box(0, 3.56 + trussRise, tz, 0.62, 0.28, 0.42, theme.roofAccent)
  }

  // Longitudinal overhead hoist beam supported across all 3 gable trusses (z = -11..-5) & mini brass pulley
  k.box(0, 3.52 + trussRise, warehouseCenterZ, 0.28, 0.24, 6.0, theme.warehousePost)
  k.box(0, 3.28 + trussRise, warehouseCenterZ, 0.16, 0.24, 0.22, iron)
  k.cyl(0, 3.16 + trussRise, warehouseCenterZ, 0.16, 0.1, brass, 0.16, 0, Math.PI / 2)

  // Warm overhead loading-bay lantern mounted under the front warehouse eave
  k.box(0, 3.26, warehouseFront - 0.34, 0.56, 0.14, 0.32, iron)
  glass.box(0, 3.12, warehouseFront - 0.34, 0.42, 0.14, 0.22, lampWarm)
}

// Reusable stud-aligned 1×1 Lego wooden cargo crate module.
// Height is strictly 0.90 per stack layer so stacked crates sit cleanly on the stud below
// with >= 0.02 relief between all distinct colored faces (zero Z-fighting).
const crateHeight = 0.9

function crateModule(
  k: Kit,
  x: number,
  y: number,
  z: number,
  woodColor: number,
  sealColor: number,
) {
  // Framed wooden shipping crate with corner posts, recessed slat core, wood lid & shop seal
  k.box(x, y, z, 0.92, 0.12, 0.92, crateTrim)
  k.box(x, y + 0.12, z, 0.78, 0.66, 0.78, woodColor)
  k.box(x, y + 0.78, z, 0.92, 0.1, 0.92, crateTrim)
  k.box(x, y + 0.88, z, 0.78, 0.02, 0.78, woodColor)
  for (const sx of sides) {
    for (const sz of sides) {
      k.box(x + sx * 0.39, y + 0.12, z + sz * 0.39, 0.1, 0.66, 0.1, crateDark)
    }
  }
  // Recessed shipping seal badge on front & back faces (protrudes 0.03 past core, inside rim)
  k.box(x, y + 0.34, z, 0.34, 0.22, 0.84, sealColor)
  k.gridStud(x, y + 0.89, z, woodColor)
}

type CrateSpec = readonly [x: number, layer: number, z: number]

const warehouseXs = [-2, -1, 0, 1, 2] as const
const warehouseZs = [-6, -7, -8, -9, -10] as const

function buildStockTierLayout(): readonly (readonly CrateSpec[])[] {
  const tier1: CrateSpec[] = []
  const tier2: CrateSpec[] = []
  const tier3: CrateSpec[] = []
  const tier4: CrateSpec[] = []

  for (const z of warehouseZs) {
    for (const x of warehouseXs) {
      const isTier1Slot = x !== 0 && (z === -6 || z === -7)
      const layer0Spec: CrateSpec = [x, 0, z]
      if (isTier1Slot) {
        tier1.push(layer0Spec)
      } else {
        tier2.push(layer0Spec)
      }
      tier3.push([x, 1, z])
      tier4.push([x, 2, z])
    }
  }

  return [tier1, tier2, tier3, tier4]
}

// 4 incremental stock tiers (0 -> 8 -> 25 -> 50 -> 75 crates) filling the 5×5×3 warehouse grid.
// Every layer > 0 crate sits directly on a crate from the previous tier.
const stockTierLayout: readonly (readonly CrateSpec[])[] = buildStockTierLayout()

function buildStockTiers(kind: ShopKind): Group[] {
  const accent = shopDefinitions[kind].accentColor
  return stockTierLayout.map((specs, idx) => {
    const kit = new Kit()
    for (const [x, layer, z] of specs) {
      const y = warehouseFloorY + layer * crateHeight
      const woodColor = (Math.abs(x) + layer) % 2 === 0 ? crateWood : crateWoodAlt
      crateModule(kit, x, y, z, woodColor, accent)
    }
    const group = kit.build()
    group.name = `shop-stock-tier-${idx + 1}`
    return group
  })
}

const warehouseRailY = 3.56 + 1.08 + 0.28

export function shopModel(
  kind: ShopKind,
  view: LampView,
  initialTier: ShopStockTier = 0,
  initialRatio = 0,
) {
  const theme = shopThemes[kind]
  const k = new Kit()
  const glass = new Kit()

  shopShell(k, glass, kind, theme)
  shopRoof(k, kind, theme)
  shopProps(k, kind)
  connectorCorridor(k, glass, theme)
  warehouseStructure(k, glass, theme)

  const root = new Group()
  const left = shopDoorLeaf(-1, theme, view)
  const right = shopDoorLeaf(1, theme, view)
  storefrontSign(root, k, theme, view)
  const stockRail = mountStockRail(root, k, {
    x: 0,
    y: warehouseRailY,
    z: warehouseCenterZ,
    trim: theme.roofAccent,
  })

  const tierGroups = buildStockTiers(kind)
  root.add(k.build(), left, right, ...tierGroups)
  lawnLamp(root, glass, view)

  const disposeSign = mountShopSign(root, kind, 0, signY, signZ, 1.98)

  function setDoorOpen(fraction: number) {
    const angle = Math.max(0, Math.min(1, fraction)) * Math.PI / 2
    left.rotation.y = angle
    right.rotation.y = -angle
  }

  function setStockTier(tier: ShopStockTier) {
    const clamped = tier <= 0 ? 0 : tier >= 4 ? 4 : tier
    for (let i = 0; i < tierGroups.length; i++) {
      tierGroups[i].visible = clamped >= i + 1
    }
  }

  function setStockRatio(ratio: number) {
    stockRail.setRatio(ratio)
  }

  setStockTier(initialTier)
  setStockRatio(initialRatio)

  return {
    root,
    setDoorOpen,
    setStockTier,
    setStockRatio,
    ...(view !== 'card' ? { animate: (time: number) => stockRail.tick(time) } : {}),
    dispose: () => {
      disposeSign()
      release(root)
    },
  }
}
