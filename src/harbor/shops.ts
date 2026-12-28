import { Group } from 'three'
import type { ShopKind } from '../game/shop-catalog.ts'
import { Kit, release } from './bricks'
import { lawnLamp, signLamp, signLampFace, type LampView } from './line-light'
import { mountStockRail } from './line-progress'
import { boardEdge as edge, boardWidth } from './plot-grid'
import { mountShopSign } from './shop-sign'
import {
  tavernDoorHeight as lintel,
  tavernDoorWidth,
  tavernDoorZ,
  tavernInsideZ,
  tavernOutsideZ,
} from './tavern-layout'

// Local coordinate convention (1×1 plot, 7×7 studs):
// - Boutique plot: center (0, 0, 0), x ∈ [-3.5, 3.5], z ∈ [-3.5, 3.5]
//   Front wall at z = 3, rear wall at z = -3, door hinges at z = 3.5 (matching tavern-layout).
export const shopDoorWidth = tavernDoorWidth
export const shopDoorHeight = lintel
export const shopDoorZ = tavernDoorZ
export const shopOutsideZ = tavernOutsideZ
export const shopInsideZ = tavernInsideZ

const sides = [-1, 1] as const
const half = shopDoorWidth / 2
const front = shopDoorZ - 0.5 // z = 3
const shopBack = -edge // z = -3

// Shared ABS architectural tones
const white = 0xfffef3
const cream = 0xfff5dc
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
  },
  shopRawMarket: {
    wall: 0xf7ebd2,
    corner: 0x8c552b,
    roofPrimary: 0x4c7a38,
    roofAccent: 0xc98234,
    bargeboard: 0x70401e,
    awningA: 0x3a7a3e,
    awningB: 0xfff8e6,
    windowFrame: 0x6b3e1f,
    windowSill: 0xb8763a,
    doorWood: 0x8f5226,
    doorPanel: 0x5e3418,
    doorTrim: 0xd99b4a,
    signFrame: 0x4c7a38,
    signBack: 0x253b1c,
    floorA: 0xd6a163,
    floorB: 0xe8be82,
  },
  shopMaterialMarket: {
    wall: 0xe3ded4,
    corner: 0x9e4330,
    roofPrimary: 0x36526e,
    roofAccent: 0x7c858f,
    bargeboard: 0x2b3642,
    awningA: 0x36526e,
    awningB: 0xd9c3a3,
    windowFrame: 0x2a3442,
    windowSill: 0x7d8691,
    doorWood: 0x543c2c,
    doorPanel: 0x38271c,
    doorTrim: 0x8c96a3,
    signFrame: 0x9e4330,
    signBack: 0x1e2c3a,
    floorA: 0x9ea5ad,
    floorB: 0xb8bec4,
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
  if (dz !== 0) {
    for (const s of sides) {
      k.flat(x + s * width * 0.22, 2.47, z + dz * 0.642, 0.072, 0.36, 0.009, glint, -0.52)
    }
  }
}

// Boutique shell (x ∈ [-3.5, 3.5], z ∈ [-3.5, 3.5]).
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
  // Flush front doorway threshold & full rear stone footing + center pier
  lay(0, front, shopDoorWidth, 1, theme.doorWood)
  footing(0, shopBack, boardWidth, 1)
  k.tile(0, 0.4, shopBack, 1, 1, theme.wall, lintel - 0.4)

  const mullion = kind === 'shopJewelry' ? brass : kind === 'shopApothecary' ? woodLight : white

  for (const s of sides) {
    const x = s * edge
    footing(x, 0, 1, boardWidth - 2)
    footing(s * (half + 1), front, 2, 1)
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

    // Front 1-stud display window, two symmetric 2-stud rear windows, and two 2-stud side windows
    windowBay(k, glass, theme, s * (half + 0.5), front, 0, 1, 1, mullion)
    windowBay(k, glass, theme, s * 1.5, shopBack, 0, -1, 2, mullion)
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

  // Full front/back cornice beams
  for (const z of [shopBack, front]) {
    k.tile(0, lintel, z, boardWidth, 1, theme.corner)
  }
}

// Pitched brick-style roof over shop (base y = 4.0, ridge at x = 0, z = -3..3).
function shopRoof(k: Kit, theme: ShopTheme) {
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
}

// Shop-specific architectural accents & storefront displays (strictly outside [-1.5, 1.5] doorway
// and seated below the y = 0.91 front window sill so zero items intersect the sill).
function shopProps(k: Kit, kind: ShopKind) {
  const displayZ = shopDoorZ + 0.24 // z = 3.74 (tucked neatly under front windows)

  if (kind === 'shopBakery') {
    // Roof chimney on left slope at (-2, -1) seated firmly into slope
    k.tile(-2, 4.35, -1, 1, 1, 0xb8532a, 1.85)
    k.tile(-2, 6.2, -1, 1.12, 1.12, cream, 0.18)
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
    k.box(-2.12, 0.04, displayZ, 0.58, 0.58, 0.42, 0xd4964f)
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

// Timber-lattice market window for shopRawMarket (preserves y = 0.91 sill clearance).
function rawMarketWindowBay(
  k: Kit,
  glass: Kit,
  theme: ShopTheme,
  x: number,
  z: number,
  dx: number,
  dz: number,
  span: number,
) {
  const w = dx ? 1 : span
  const d = dz ? 1 : span
  k.tile(x, 0.4, z, w, d, theme.wall, lintel - 0.4)
  const width = span - 0.21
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
  frame(k, 0, 1.04, 0.005, width + 0.16, 2.02, 0.15, theme.windowFrame)
  frame(glass, 0, 1.18, 0.1, width - 0.06, 1.74, 0.072, pane)
  // Wide timber-lattice mullions (double vertical bars on 2-stud bays, single on 1-stud front)
  if (span >= 2) {
    for (const u of [-0.34, 0.34]) frame(k, u, 1.17, 0.145, 0.085, 1.76, 0.075, woodLight)
  } else {
    frame(k, 0, 1.17, 0.145, 0.085, 1.76, 0.075, woodLight)
  }
  for (const my of [1.72, 2.32]) frame(k, 0, my, 0.145, width - 0.02, 0.085, 0.075, woodLight)
  // Sturdy protruding timber sill & heavy timber header
  frame(k, 0, 0.91, 0.075, width + 0.22, 0.19, 0.34, theme.windowSill)
  frame(k, 0, 3.02, 0.065, width + 0.24, 0.2, 0.28, theme.windowFrame)
  if (dz !== 0) {
    for (const s of sides) {
      k.flat(x + s * width * 0.22, 2.48, z + dz * 0.642, 0.072, 0.34, 0.009, glint, -0.52)
    }
  }
}

// Warm timber-truss farmers & raw-goods market hall shell (7×7 stud aligned).
function rawMarketShell(k: Kit, glass: Kit, theme: ShopTheme) {
  const warmStone = 0xa6967c
  const warmStoneDark = 0x635746
  k.tile(0, 0, 0, boardWidth, boardWidth, cedar, 0.023)
  function lay(x: number, z: number, w: number, d: number, color: number) {
    k.flat(x, 0.016, z, w - 0.026, 0.017, d - 0.026, color)
  }
  function footing(x: number, z: number, w: number, d: number) {
    lay(x, z, w, d, warmStoneDark)
    k.tile(x, 0.04, z, w, d, warmStone, 0.36)
  }

  for (let z = shopBack + 1; z < front; z++) {
    const side = z % 2 ? 1 : -1
    lay(side * 1.5, z, 2, 1, theme.floorA)
    lay(-side, z, 3, 1, theme.floorB)
  }
  // Flush timber doorway threshold & full rear warm-stone plinth
  lay(0, front, shopDoorWidth, 1, theme.doorWood)
  footing(0, shopBack, boardWidth, 1)
  // Rear center pier: rammed earth core + exposed vertical oak post
  k.tile(0, 0.4, shopBack, 1, 1, theme.wall, lintel - 0.4)
  k.box(0, 0.44, shopBack - 0.51, 0.36, 3.1, 0.12, theme.bargeboard)

  for (const s of sides) {
    const x = s * edge
    footing(x, 0, 1, boardWidth - 2)
    footing(s * (half + 1), front, 2, 1)

    // Mid-side pier with exposed vertical oak timber post & iron base strap
    k.tile(x, 0.4, 0, 1, 1, theme.wall, lintel - 0.4)
    k.box(x + s * 0.51, 0.44, 0, 0.12, 3.1, 0.36, theme.bargeboard)
    k.box(x + s * 0.53, 0.46, 0, 0.1, 0.18, 0.42, iron)

    // 4 heavy oak corner columns (x = ±3, z = ±3) with timber rail collars & iron straps
    for (const end of [shopBack, front]) {
      k.tile(x, 0.4, end, 1, 1, theme.corner, lintel - 0.4)
    }
    for (const t of sides) {
      // Raised corner oak post pilasters & base/head iron brackets (non-coplanar >= 0.02)
      k.box(s * (edge + 0.32), 0.44, t * (edge + 0.32), 0.48, 3.1, 0.48, theme.bargeboard)
      for (const by of [0.46, 3.34]) {
        k.box(s * (edge + 0.33), by, t * (edge + 0.33), 0.52, 0.16, 0.52, iron)
      }
      // Horizontal oak tie-beam lintel strip across corner wing faces
      k.box(s * (edge + 0.51), 3.3, t * 2.95, 0.1, 0.24, 0.92, theme.bargeboard)
    }

    // Timber-lattice market windows: front 1-stud, rear two 2-stud, side two 2-stud
    rawMarketWindowBay(k, glass, theme, s * (half + 0.5), front, 0, 1, 1)
    rawMarketWindowBay(k, glass, theme, s * 1.5, shopBack, 0, -1, 2)
    for (const z of [-1.5, 1.5]) {
      rawMarketWindowBay(k, glass, theme, x, z, s, 0, 2)
    }

    // Heavy oak cornice side beam + exposed rafter tails along eaves
    k.tile(x, lintel, 0, 1, boardWidth - 2, theme.corner)
    for (let z = -edge; z <= edge; z++) {
      k.box(s * (edge + 0.56), lintel + 0.22, z, 0.22, 0.14, 0.18, theme.bargeboard)
    }

    // Door jamb clear of inward-swinging leaves
    k.box(s * (half + 0.075), 0.04, shopDoorZ, 0.15, lintel - 0.04, 0.15, theme.windowFrame)

    // Wide green-and-white striped farmers-market canvas awnings (|x| ∈ [1.5, 3.5])
    for (let i = 0; i < 4; i++) {
      const u = half + 0.25 + i * 0.5
      const stripe = i % 2 === 0 ? theme.awningA : theme.awningB
      k.box(s * u, 3.38, shopDoorZ + 0.22, 0.48, 0.18, 0.84, stripe, 0, 0.28)
      k.box(s * u, 3.08, shopDoorZ + 0.58, 0.48, 0.26, 0.13, stripe)
    }
    // Diagonal timber support brackets on outer corner post (clear of front window) + inner upper corbel
    for (const bx of [2.62, 3.34]) {
      k.box(s * bx, 3.06, shopDoorZ + 0.25, 0.1, 0.11, 0.62, woodMid, 0, -0.52)
    }
    k.box(s * (half + 0.12), 3.16, shopDoorZ + 0.26, 0.1, 0.1, 0.48, woodMid, 0, -0.3)
  }

  // Full front & rear heavy oak cornice beams
  for (const z of [shopBack, front]) {
    k.tile(0, lintel, z, boardWidth, 1, theme.corner)
  }
}

// Double-slope timber-truss market-hall roof with olive/amber stripes, rear louver vent,
// and flat 1×7 center ridge beam supporting mountStockRail at y = 5.80.
function rawMarketRoof(k: Kit, theme: ShopTheme) {
  const base = lintel + 0.4
  const rise = 1.44
  const run = boardWidth / 2
  const pitch = Math.atan2(rise, run)
  const length = Math.hypot(run, rise)

  k.tile(0, base, 0, boardWidth, boardWidth, theme.windowFrame, 0.2)
  // Stepped rammed-earth front/rear gables & ridge spine
  for (const z of [shopBack, front]) {
    k.tile(0, base + 0.2, z, 5, 1, theme.wall, 0.39)
    k.tile(0, base + 0.59, z, 3, 1, theme.wall, 0.39)
  }
  k.tile(0, base + 0.98, 0, 1, boardWidth, theme.corner, 0.42)

  // Rear gable exposed timber A-frame truss & breathable louver vent (z = -3.5)
  k.box(0, base + 0.02, -run - 0.02, boardWidth - 0.16, 0.18, 0.12, theme.bargeboard)
  k.box(0, base + 0.3, -run - 0.01, 1.56, 0.72, 0.08, 0x3b2416)
  for (let i = 0; i < 4; i++) {
    k.box(0, base + 0.36 + i * 0.16, -run - 0.06, 1.44, 0.08, 0.07, woodLight, 0, -0.32)
  }
  k.box(0, base + 0.2, -run - 0.08, 0.18, 1.16, 0.09, theme.bargeboard)
  for (const s of sides) {
    k.box(s * 0.82, base + 0.2, -run - 0.06, 0.16, 0.84, 0.1, theme.bargeboard)
    k.box(s * 1.42, base + 0.22, -run - 0.05, 0.14, 0.56, 0.1, theme.bargeboard, -s * 0.64)
    // Front outer gable tie-beam wings & diagonal timber struts (strictly outside signboard |x| <= 1.46)
    k.box(s * 2.49, base + 0.02, run + 0.02, 1.86, 0.18, 0.12, theme.bargeboard)
    k.box(s * 2.02, base + 0.18, run + 0.02, 0.14, 0.5, 0.1, theme.bargeboard, s * 0.65)
  }

  // Olive-green & amber-timber alternating striped market-hall roof slopes (stud-aligned 1-2-1-2-1)
  const bands: readonly [number, number][] = [
    [1, theme.roofAccent],
    [2, theme.roofPrimary],
    [1, theme.roofAccent],
    [2, theme.roofPrimary],
    [1, theme.roofAccent],
  ]
  for (const s of sides) {
    const angle = -s * pitch
    k.box(
      s * (run / 2 + 0.04),
      base + rise / 2 - 0.24,
      0,
      length + 0.06,
      0.22,
      boardWidth - 0.24,
      theme.bargeboard,
      angle,
    )
    for (let row = 1; row <= edge; row++) {
      const y = base + rise * (1 - row / run)
      let joint = -run
      for (const [span, color] of bands) {
        const z = joint + span / 2
        k.box(s * row, y - 0.035, z, 1 / Math.cos(pitch) - 0.025, 0.25, span - 0.026, color, angle)
        joint += span
      }
    }
    for (const t of sides) {
      k.box(
        s * (run / 2 + 0.03),
        base + rise / 2 - 0.24,
        t * (run - 0.08),
        length + 0.02,
        0.46,
        0.18,
        theme.bargeboard,
        angle,
      )
    }
  }

  // Flat 1×7 amber timber ridge beam (top y = 5.793 -> supports mountStockRail at y = 5.80)
  k.tile(0, base + 1.4, 0, 1, boardWidth, theme.roofAccent)
}

// Raw-market storefront displays (|x| > 1.5, z = 3.74, max y <= 0.87 < 0.91 window sill):
// Left: plump burlap grain sack w/ wheat sheaves + produce crate (red fruits & greens)
// Right: woven bamboo fish/egg basket + rough raw ore crate (iron/copper/gold chunks)
function rawMarketProps(k: Kit) {
  const displayZ = shopDoorZ + 0.24 // z = 3.74

  // Left 1: Plump burlap grain sack with wheat sheaves (x = -2.86, top 0.87)
  k.box(-2.86, 0.04, displayZ, 0.56, 0.07, 0.44, woodMid)
  k.cyl(-2.86, 0.11, displayZ, 0.23, 0.46, 0xd4b47c, 0.19)
  k.cyl(-2.86, 0.57, displayZ, 0.13, 0.07, 0x8c6239)
  k.cyl(-2.86, 0.64, displayZ, 0.12, 0.08, 0xdcc08c, 0.17)
  k.cyl(-2.91, 0.68, displayZ, 0.045, 0.18, 0xf2c138, 0.025, 0.24)
  k.cyl(-2.81, 0.68, displayZ, 0.045, 0.19, 0xe8ae2a, 0.025, -0.22)
  k.cyl(-2.86, 0.69, displayZ - 0.04, 0.042, 0.17, 0xf7d054, 0.022, 0.06, -0.18)

  // Left 2: Slatted produce crate with red fruit & leafy greens (x = -2.14, top 0.81)
  k.box(-2.14, 0.04, displayZ, 0.74, 0.44, 0.44, woodLight)
  k.box(-2.14, 0.22, displayZ + 0.23, 0.72, 0.06, 0.02, woodMid)
  k.box(-2.14, 0.48, displayZ, 0.64, 0.05, 0.36, 0x5c3a24)
  k.cyl(-2.34, 0.53, displayZ - 0.04, 0.09, 0.13, 0xd9362b)
  k.cyl(-2.22, 0.53, displayZ + 0.06, 0.09, 0.13, 0xd9362b)
  k.cyl(-2.28, 0.64, displayZ, 0.085, 0.13, 0xe84838)
  k.cyl(-1.98, 0.53, displayZ, 0.11, 0.17, 0x3e9e42)
  k.cyl(-1.98, 0.7, displayZ, 0.08, 0.11, 0x68c44f)
  k.cyl(-1.86, 0.53, displayZ + 0.04, 0.09, 0.15, 0x4db848)

  // Right 1: Woven bamboo fish creel / egg basket (x = 2.08, top 0.84)
  k.box(2.08, 0.04, displayZ, 0.6, 0.24, 0.44, woodMid)
  k.cyl(2.08, 0.28, displayZ, 0.21, 0.36, 0xdcb15c, 0.24)
  k.cyl(2.08, 0.44, displayZ, 0.23, 0.06, 0x9e7330, 0.235)
  k.cyl(2.08, 0.64, displayZ, 0.25, 0.06, 0x9e7330)
  k.cyl(2.0, 0.68, displayZ + 0.04, 0.07, 0.12, 0xfff6dc)
  k.cyl(2.14, 0.68, displayZ + 0.05, 0.07, 0.12, 0xfff6dc)
  k.box(2.1, 0.68, displayZ - 0.06, 0.14, 0.16, 0.09, 0x5ca4cc, -0.35)

  // Right 2: Rough wooden raw-ore crate with iron, copper & gold chunks (x = 2.82, top 0.84)
  k.box(2.82, 0.04, displayZ, 0.68, 0.46, 0.44, 0x6e472b)
  for (const sx of [2.52, 3.12]) k.box(sx, 0.06, displayZ + 0.23, 0.06, 0.42, 0.02, iron)
  k.box(2.82, 0.5, displayZ, 0.58, 0.06, 0.34, slateDark)
  k.box(2.64, 0.56, displayZ - 0.02, 0.2, 0.2, 0.18, 0x7c8a99, 0.28, 0.18)
  k.box(2.84, 0.56, displayZ + 0.06, 0.19, 0.22, 0.18, 0xd46f38, -0.22, 0.24)
  k.box(2.98, 0.56, displayZ - 0.05, 0.18, 0.24, 0.17, 0xf5c438, 0.34, -0.18)
}

// Industrial iron-lintel tall workshop window for shopMaterialMarket (preserves y = 0.91 sill).
function depotWindowBay(
  k: Kit,
  glass: Kit,
  theme: ShopTheme,
  x: number,
  z: number,
  dx: number,
  dz: number,
  span: number,
) {
  const w = dx ? 1 : span
  const d = dz ? 1 : span
  k.tile(x, 0.52, z, w, d, theme.wall, lintel - 0.52)
  const width = span - 0.21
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
  // Cut-stone sill (y = 0.91..1.09) + tall dark-iron workshop glazing (y = 1.09..3.10)
  frame(k, 0, 0.91, 0.07, width + 0.2, 0.18, 0.32, theme.windowSill)
  frame(k, 0, 1.09, 0.005, width + 0.14, 2.02, 0.15, iron)
  frame(glass, 0, 1.18, 0.1, width - 0.06, 1.84, 0.072, pane)
  // Multi-pane industrial iron mullions
  if (span >= 2) {
    for (const u of [-0.36, 0.36]) frame(k, u, 1.17, 0.145, 0.075, 1.86, 0.075, iron)
  } else {
    frame(k, 0, 1.17, 0.145, 0.075, 1.86, 0.075, iron)
  }
  for (const my of [1.74, 2.38]) frame(k, 0, my, 0.145, width - 0.02, 0.075, 0.075, iron)
  // Heavy dark-iron I-beam lintel with steel rivets
  frame(k, 0, 3.1, 0.065, width + 0.26, 0.22, 0.26, iron)
  for (const u of [-width * 0.44, 0, width * 0.44]) {
    frame(k, u, 3.17, 0.195, 0.08, 0.08, 0.04, 0x6b7685)
  }
  if (dz !== 0) {
    for (const s of sides) {
      k.flat(x + s * width * 0.22, 2.6, z + dz * 0.642, 0.072, 0.34, 0.009, glint, -0.52)
    }
  }
}

// Brick-and-timber workshop wholesale depot shell (7×7 stud aligned).
function materialMarketShell(k: Kit, glass: Kit, theme: ShopTheme) {
  const brickLight = 0xb3523d
  const brickDark = 0x853525
  const capStone = 0x6b7685
  k.tile(0, 0, 0, boardWidth, boardWidth, iron, 0.023)
  function lay(x: number, z: number, w: number, d: number, color: number) {
    k.flat(x, 0.016, z, w - 0.026, 0.017, d - 0.026, color)
  }
  function footing(x: number, z: number, w: number, d: number) {
    lay(x, z, w, d, iron)
    k.tile(x, 0.04, z, w, d, slateDark, 0.4)
    k.tile(x, 0.44, z, w, d, capStone, 0.08)
  }

  for (let z = shopBack + 1; z < front; z++) {
    const side = z % 2 ? 1 : -1
    lay(side * 1.5, z, 2, 1, theme.floorA)
    lay(-side, z, 3, 1, theme.floorB)
  }
  // Flush cut-stone doorway threshold & heavy rear slate plinth
  lay(0, front, shopDoorWidth, 1, slateDark)
  footing(0, shopBack, boardWidth, 1)
  // Rear center terracotta brick pilaster with stone capital
  k.tile(0, 0.52, shopBack, 1, 1, theme.corner, lintel - 0.52)
  k.box(0, 3.36, shopBack - 0.52, 0.92, 0.22, 0.12, theme.windowSill)

  for (const s of sides) {
    const x = s * edge
    footing(x, 0, 1, boardWidth - 2)
    footing(s * (half + 1), front, 2, 1)

    // Mid-side terracotta brick pilaster (x = ±3, z = 0) + stone capital
    k.tile(x, 0.52, 0, 1, 1, theme.corner, lintel - 0.52)
    k.box(x + s * 0.52, 3.36, 0, 0.12, 0.22, 0.92, theme.windowSill)

    // 4 terracotta brick corner pilasters (x = ±3, z = ±3) with staggered masonry relief
    for (const end of [shopBack, front]) {
      k.tile(x, 0.52, end, 1, 1, theme.corner, lintel - 0.52)
    }
    for (let i = 0; i < 4; i++) {
      const y = 0.56 + i * 0.74
      const span = i % 2 ? 0.92 : 0.68
      const col = i % 2 ? brickLight : brickDark
      for (const t of sides) {
        k.box(s * (edge + 0.5 - span / 2), y, t * (edge + 0.47), span - 0.03, 0.68, 0.14, col)
        k.box(s * (edge + 0.47), y, t * (edge + 0.5 - span / 2), 0.14, 0.68, span - 0.03, col)
      }
    }

    // Tall iron-lintel workshop windows
    depotWindowBay(k, glass, theme, s * (half + 0.5), front, 0, 1, 1)
    depotWindowBay(k, glass, theme, s * 1.5, shopBack, 0, -1, 2)
    for (const z of [-1.5, 1.5]) {
      depotWindowBay(k, glass, theme, x, z, s, 0, 2)
    }

    // Side elevation iron hoist beam + brass pulley & vertical measuring gauge on mid-pilaster
    k.box(x + s * 0.66, 3.44, 0, 0.34, 0.14, 0.16, iron)
    k.box(x + s * 0.58, 3.12, 0, 0.08, 0.36, 0.1, iron, -s * 0.62)
    k.cyl(x + s * 0.76, 3.26, 0, 0.1, 0.08, brass, 0.1, 0, Math.PI / 2)
    k.box(x + s * 0.53, 1.1, 0, 0.06, 1.6, 0.24, iron)
    k.box(x + s * 0.57, 1.15, 0, 0.06, 1.5, 0.08, brass)
    for (let m = 0; m < 5; m++) {
      k.box(x + s * 0.59, 1.3 + m * 0.3, 0, 0.04, 0.04, 0.2, iron)
    }

    // Brick cornice + cut-stone coping lip
    k.tile(x, lintel, 0, 1, boardWidth - 2, theme.corner, 0.28)
    k.tile(x, lintel + 0.28, 0, 1, boardWidth - 2, theme.roofAccent, 0.12)

    // Door jamb clear of inward-swinging leaves
    k.box(s * (half + 0.075), 0.04, shopDoorZ, 0.15, lintel - 0.04, 0.15, iron)

    // Thick slate-blue & warm-tan striped depot rain canopy with iron rain-gutter fascia
    for (let i = 0; i < 4; i++) {
      const u = half + 0.25 + i * 0.5
      const stripe = i % 2 === 0 ? theme.awningA : theme.awningB
      k.box(s * u, 3.36, shopDoorZ + 0.18, 0.48, 0.18, 0.76, stripe, 0, 0.16)
    }
    k.box(s * (half + 1), 3.22, shopDoorZ + 0.54, 1.98, 0.16, 0.1, iron)
    for (const bx of [half + 0.14, edge + 0.34]) {
      k.box(s * bx, 3.34, shopDoorZ + 0.24, 0.08, 0.08, 0.5, iron, 0, -0.22)
    }
  }

  // Full front/rear brick cornice + stone cap + iron doorway lintel highlight
  for (const z of [shopBack, front]) {
    k.tile(0, lintel, z, boardWidth, 1, theme.corner, 0.28)
    k.tile(0, lintel + 0.28, z, boardWidth, 1, theme.roofAccent, 0.12)
  }
}

const materialRoofRailY = 6.0

// Stepped Monitor / Clerestory Depot Roof for shopMaterialMarket:
// - Lower sloped side wings (|x| ∈ [1.5, 3.5]) in slate-blue & warm grey
// - Central 3-stud raised clerestory loft (x ∈ [-1.5, 1.5]) with night-lit ribbon glass windows
// - Flat 1×7 metal-trimmed LED platform at y = 6.00 (unobstructed & clear of front signboard)
function materialMarketRoof(k: Kit, glass: Kit, theme: ShopTheme) {
  const base = lintel + 0.4 // 4.00
  const wingRun = 2.0
  const wingRise = 0.6
  const wingPitch = Math.atan2(wingRise, wingRun)
  const wingLen = Math.hypot(wingRun, wingRise)
  const run = boardWidth / 2

  k.tile(0, base, 0, boardWidth, boardWidth, iron, 0.2)

  // Lower sloped side wings (rows 2 & 3 on each side)
  for (const s of sides) {
    const angle = -s * wingPitch
    k.box(s * 2.5, base + 0.3, 0, wingLen - 0.06, 0.22, boardWidth - 0.24, theme.roofPrimary, angle)
    for (const row of [2, 3]) {
      const y = base + 0.18 + wingRise * (run - row) / wingRun
      const spans = row === 2 ? [2, 3, 2] : [3, 2, 2]
      let joint = -run
      let idx = 0
      for (const span of spans) {
        const z = joint + span / 2
        const color = (row + idx) % 2 === 1 ? theme.roofAccent : theme.roofPrimary
        k.box(s * row, y - 0.1, z, 1 / Math.cos(wingPitch) - 0.025, 0.22, span - 0.026, color, angle)
        joint += span
        idx++
      }
    }
    for (const t of sides) {
      k.tile(s * 2, base + 0.2, t * edge, 1, 1, theme.corner, 0.38)
      k.box(s * 2.5, base + 0.3, t * (run - 0.08), wingLen - 0.08, 0.36, 0.18, theme.bargeboard, angle)
    }
  }

  // Central 3-stud raised clerestory monitor loft (x ∈ [-1.5, 1.5])
  k.tile(0, base + 0.2, 0, 3, boardWidth, theme.corner, 0.76) // y = 4.20..4.953
  // Recessed dark core + front/rear monitor walls (front face z = 3.36 < 3.39 signboard back)
  k.box(0, 4.96, -0.06, 2.68, 0.61, 6.56, iron)
  k.box(0, 4.96, 3.16, 2.3, 0.62, 0.38, theme.corner)
  for (const s of sides) {
    k.box(s * 1.32, 4.96, -3.28, 0.34, 0.62, 0.4, theme.corner)
    k.box(s * 1.32, 4.96, 3.16, 0.34, 0.62, 0.4, theme.corner)
    // Continuous clerestory sills, iron headers, mullions & night-lit ribbon glass panes
    k.box(s * 1.5, 4.94, -0.05, 0.18, 0.08, 6.24, theme.roofAccent)
    k.box(s * 1.5, 5.48, -0.06, 0.2, 0.1, 6.84, iron)
    for (const z of [-2.5, -1.5, -0.5, 0.5, 1.5, 2.5]) {
      glass.box(s * 1.45, 5.02, z, 0.08, 0.46, 0.86, pane)
    }
    for (const z of [-2, -1, 0, 1, 2]) {
      k.box(s * 1.49, 5.02, z, 0.08, 0.46, 0.11, iron)
    }
    // Flanking monitor cap roof panels + metal standing-seam ribs (y <= 5.86 < 6.00 rail)
    k.box(s * 1, 5.58, -0.06, 0.974, 0.22, 6.84, theme.roofPrimary)
    for (const z of [-2.5, -0.8, 0.8, 2.5]) {
      k.box(s * 1, 5.8, z, 0.84, 0.06, 0.14, theme.roofAccent)
    }
    // Iron side trim flanges framing central 1×7 LED platform
    k.box(s * 0.51, 5.8, -0.055, 0.05, 0.16, 6.85, iron)
  }

  // Rear clerestory transom window (z = -3.46, night-lit)
  k.box(0, 4.94, -3.46, 2.4, 0.08, 0.18, theme.roofAccent)
  k.box(0, 5.48, -3.46, 2.96, 0.1, 0.18, iron)
  glass.box(0, 5.02, -3.45, 2.26, 0.46, 0.08, pane)
  for (const mx of [-0.6, 0, 0.6]) {
    k.box(mx, 5.02, -3.49, 0.09, 0.46, 0.06, iron)
  }

  // Central 1×7 metal-trimmed LED pedestal platform (top y = 5.993, z ∈ [-3.48, 3.37])
  k.box(0, 5.58, -0.055, 0.974, 0.24, 6.85, theme.bargeboard)
  k.box(0, 5.82, -0.055, 0.974, 0.173, 6.85, theme.roofAccent)
}

// Material-market storefront displays (|x| > 1.5, z = 3.74, max y <= 0.84 < 0.91 window sill):
// Left: planed lumber plank stack + tied flour sacks
// Right: dyed rolled fabric bolt rack + gleaming stacked metal ingots (iron/copper/gold)
function materialMarketProps(k: Kit) {
  const displayZ = shopDoorZ + 0.24 // z = 3.74

  // Left 1: Planed lumber stack on iron sleepers with iron binding straps (x = -2.76, top 0.59)
  for (const sx of [-3.02, -2.5]) k.box(sx, 0.04, displayZ, 0.12, 0.08, 0.4, iron)
  k.box(-2.76, 0.12, displayZ, 0.82, 0.1, 0.38, 0xd99b52)
  k.box(-2.76, 0.24, displayZ, 0.8, 0.1, 0.36, 0xe8be78)
  k.box(-2.76, 0.36, displayZ, 0.78, 0.1, 0.36, 0xc9823c)
  k.box(-2.76, 0.48, displayZ, 0.74, 0.1, 0.34, 0xebca88)
  for (const sx of [-2.96, -2.56]) k.box(sx, 0.11, displayZ, 0.05, 0.48, 0.41, iron)

  // Left 2: Tied flour sacks on timber pallet (x = -2.02, top 0.84)
  k.box(-2.02, 0.04, displayZ, 0.52, 0.06, 0.42, woodMid)
  k.box(-2.02, 0.1, displayZ, 0.48, 0.24, 0.36, 0xfaf6eb)
  k.box(-2.02, 0.18, displayZ + 0.185, 0.4, 0.06, 0.02, 0xc94a38)
  k.cyl(-2.02, 0.34, displayZ, 0.18, 0.38, 0xfffdf5, 0.14)
  k.cyl(-2.02, 0.72, displayZ, 0.1, 0.05, woodMid)
  k.cyl(-2.02, 0.77, displayZ, 0.09, 0.07, 0xf5eedb, 0.13)

  // Right 1: Rolled dyed fabric bolts rack (x = 2.08, top 0.84)
  k.box(2.08, 0.04, displayZ, 0.62, 0.32, 0.42, 0x3b4959)
  k.box(2.08, 0.36, displayZ, 0.66, 0.06, 0.44, woodLight)
  for (const [bx, col] of [[1.88, 0xc93848], [2.08, 0x2b5f9e], [2.28, 0xe8a82e]] as const) {
    k.cyl(bx, 0.42, displayZ, 0.09, 0.36, col)
    k.cyl(bx, 0.78, displayZ, 0.045, 0.06, cream)
  }

  // Right 2: Gleaming cast metal ingot pyramid (iron/copper/gold) on slate bench (x = 2.82, top 0.81)
  k.box(2.82, 0.04, displayZ, 0.72, 0.3, 0.44, slateDark)
  k.box(2.82, 0.34, displayZ, 0.74, 0.06, 0.46, iron)
  for (const ix of [2.58, 2.82, 3.06]) k.box(ix, 0.4, displayZ, 0.2, 0.13, 0.34, 0xb8c4d0)
  for (const ix of [2.7, 2.94]) k.box(ix, 0.54, displayZ, 0.2, 0.13, 0.34, 0xe07a3d)
  k.box(2.82, 0.68, displayZ, 0.2, 0.13, 0.34, 0xffcf3d)
}

const roofRidgeRailY = lintel + 0.4 + 1.4 + 0.4

export function shopModel(
  kind: ShopKind,
  view: LampView,
  initialRatio = 0,
) {
  const theme = shopThemes[kind]
  const k = new Kit()
  const glass = new Kit()

  let roofRailY = roofRidgeRailY
  if (kind === 'shopRawMarket') {
    rawMarketShell(k, glass, theme)
    rawMarketRoof(k, theme)
    rawMarketProps(k)
  } else if (kind === 'shopMaterialMarket') {
    materialMarketShell(k, glass, theme)
    materialMarketRoof(k, glass, theme)
    materialMarketProps(k)
    roofRailY = materialRoofRailY
  } else {
    shopShell(k, glass, kind, theme)
    shopRoof(k, theme)
    shopProps(k, kind)
  }

  const root = new Group()
  const left = shopDoorLeaf(-1, theme, view)
  const right = shopDoorLeaf(1, theme, view)
  storefrontSign(root, k, theme, view)
  const stockRail = mountStockRail(root, k, {
    x: 0,
    y: roofRailY,
    z: 0,
    trim: theme.roofAccent,
    frontEdge: 3.37,
  })

  root.add(k.build(), left, right)
  lawnLamp(root, glass, view)

  const disposeSign = mountShopSign(root, kind, 0, signY, signZ, 1.98)

  function setDoorOpen(fraction: number) {
    const angle = Math.max(0, Math.min(1, fraction)) * Math.PI / 2
    left.rotation.y = angle
    right.rotation.y = -angle
  }

  function setStockRatio(ratio: number) {
    stockRail.setRatio(ratio)
  }

  setStockRatio(initialRatio)

  return {
    root,
    setDoorOpen,
    setStockRatio,
    ...(view !== 'card' ? { animate: (time: number) => stockRail.tick(time) } : {}),
    dispose: () => {
      disposeSign()
      release(root)
    },
  }
}
