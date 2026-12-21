import type { Kit } from '../bricks'

export type FurnitureBuilder = (k: Kit, lamp: Kit) => void

// Palette tuned to match harbor/villa.ts & harbor/line-parts.ts
const C = {
  // Whites, creams & stone
  white: 0xfafaf8,
  porcelain: 0xf4f6f8,
  porcelainShade: 0xe2e8ee,
  ivory: 0xf5f1e6,
  cream: 0xf7efe0,
  creamDark: 0xe6d9c3,
  apricotCream: 0xf7e7cc,
  apricotShade: 0xe4cda9,
  marble: 0xf5f3ee,
  marbleVein: 0xd9d7d0,
  stone: 0xc2beb5,
  stoneDark: 0x8e8b84,
  trayGrey: 0xd7dce2,
  trayRim: 0xe7ebf0,

  // Woods
  oakLight: 0xe8b572,
  oak: 0xd89b52,
  oakDark: 0xb67a36,
  hinoki: 0xebb978,
  hinokiAlt: 0xe0aa64,
  hinokiDark: 0xcf944d,
  walnut: 0x7d4525,
  walnutLight: 0x965833,
  walnutDark: 0x5c3018,
  mahogany: 0x753820,

  // Fabrics & leathers
  caramel: 0xb8622a,
  caramelLight: 0xc97338,
  caramelDark: 0x874118,
  caramelDeep: 0x662f10,
  sage: 0x99b396,
  sageLight: 0xacc4a9,
  sageDark: 0x799477,
  matcha: 0x7da66d,
  terracotta: 0xd96b43,
  terracottaLight: 0xe6815c,
  ochre: 0xe3b146,
  royalBlue: 0x244c8c,
  royalBlueLight: 0x315ea8,
  royalBlueDark: 0x1a3869,
  warmGrey: 0x9c9891,
  warmGreyLight: 0xb0aba3,
  warmGreyDark: 0x7d7973,
  slateBlue: 0x5c7a8f,
  slateBlueDark: 0x486275,
  slateGrey: 0x6b7f8a,
  tealSoft: 0x5ca69c,
  emerald: 0x265442,
  emeraldDark: 0x1c3f31,
  burgundy: 0x7d232b,
  burgundyDark: 0x5e181f,
  navy: 0x243b5c,
  linen: 0xe8dfd0,
  linenDark: 0xd6c9b4,
  blush: 0xe89ca8,

  // Metals & darks
  chrome: 0xd0d6de,
  chromeLight: 0xe6ebf0,
  chromeDark: 0x9aa3ae,
  brass: 0xdcb452,
  brassLight: 0xf0cc70,
  brassDark: 0xb58b2e,
  copper: 0xc46b3b,
  copperLight: 0xd9804c,
  iron: 0x2a2e36,
  screen: 0x222833,
  screenDark: 0x171b22,
  screenGlint: 0x4a576b,
  mirror: 0xc6e0ec,
  mirrorGlint: 0xf0f8fc,

  // Plants & water & accents
  soil: 0x4f3827,
  bark: 0x6e4a2e,
  leaf: 0x347d41,
  leafLight: 0x449650,
  leafDark: 0x245e30,
  waterBlue: 0x5cc7f0,
  waterSpa: 0x4cc4ed,
  waterOnsen: 0x78d4e8,
  glassTint: 0xaee2f5,
  ledBlue: 0x3ac4ff,
  ledGreen: 0x4cd97b,

  // Warm lamp glow colors (for lamp.box only)
  lampWarm: 0xfff0c4,
  lampGold: 0xffd15c,
  lampAmber: 0xff9b38,
  lampFlame: 0xff6e2b,
} as const

// Horizontal cylinder centered at (x, cy, z) with axis along X.
function cylX(k: Kit, x: number, cy: number, z: number, r: number, len: number, c: number) {
  k.cyl(x, cy - len / 2, z, r, len, c, r, Math.PI / 2, 0)
}

// Horizontal cylinder centered at (x, cy, z) with axis along Z.
function cylZ(k: Kit, x: number, cy: number, z: number, r: number, len: number, c: number) {
  k.cyl(x, cy - len / 2, z, r, len, c, r, 0, Math.PI / 2)
}

// Tapered vertical leg from y0 to y0 + h.
function leg(k: Kit, x: number, y0: number, z: number, h: number, c: number, r = 0.08, top = 0.064) {
  k.cyl(x, y0, z, r, h, c, top)
}

// Small mirror panel with crisp metallic/wood frame and diagonal glossy glints.
function framedMirror(
  k: Kit,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  frameC: number,
  border = 0.08,
  depth = 0.06,
) {
  k.box(x, y, z, w, h, depth, frameC)
  const iw = w - border * 2
  const ih = h - border * 2
  k.flat(x, y + border, z + depth / 2 + 0.008, iw, ih, 0.014, C.mirror)
  const gx = x - iw * 0.16
  const gy = y + border + ih * 0.34
  k.flat(gx, gy, z + depth / 2 + 0.018, 0.08, ih * 0.48, 0.008, C.mirrorGlint, -0.45)
  k.flat(gx + 0.18, gy - 0.08, z + depth / 2 + 0.018, 0.04, ih * 0.36, 0.008, C.mirrorGlint, -0.45)
}

// ============================================================================
// LIVING ROOM — SOFAS (5)
// ============================================================================

// 1. lsCreamLoveseat (2×1):米白布艺双人沙发、圆润扶手、两颗抹茶/暖橙抱枕、短木腿
function lsCreamLoveseat(k: Kit) {
  // Short wooden legs
  for (const sx of [-1.58, 1.58]) {
    for (const sz of [-0.66, 0.64]) {
      leg(k, sx, 0, sz, 0.24, C.oakDark, 0.09, 0.072)
    }
  }
  // Base deck & lower wood trim
  k.box(0, 0.22, -0.02, 3.44, 0.08, 1.54, C.oak)
  k.box(0, 0.28, -0.02, 3.52, 0.24, 1.58, C.creamDark)

  // Two plush cream seat cushions
  for (const sx of [-0.73, 0.73]) {
    k.box(sx, 0.50, 0.10, 1.42, 0.30, 1.32, C.cream)
    k.flat(sx, 0.78, 0.10, 1.34, 0.03, 1.24, C.ivory)
  }

  // Rounded pillowy armrests on left & right
  for (const sx of [-1.62, 1.62]) {
    k.box(sx, 0.44, -0.02, 0.44, 0.62, 1.56, C.cream)
    cylZ(k, sx, 1.06, -0.02, 0.22, 1.56, C.ivory)
  }

  // Backrest frame & two soft angled back cushions
  k.box(0, 0.50, -0.68, 3.36, 0.96, 0.36, C.creamDark)
  cylX(k, 0, 1.46, -0.68, 0.18, 3.36, C.cream)
  for (const sx of [-0.73, 0.73]) {
    k.box(sx, 0.76, -0.46, 1.38, 0.76, 0.32, C.ivory, 0, -0.14)
  }

  // Matcha green pillow (left) & warm terracotta-orange pillow (right)
  k.box(-1.14, 0.80, -0.18, 0.52, 0.46, 0.18, C.matcha, -0.16, -0.22, 0.36)
  k.box(-1.14, 0.94, -0.11, 0.10, 0.10, 0.10, C.cream, -0.16, -0.22, 0.36)
  k.box(1.14, 0.80, -0.18, 0.52, 0.46, 0.18, C.terracottaLight, 0.16, -0.22, -0.36)
  k.box(1.14, 0.94, -0.11, 0.10, 0.10, 0.10, C.cream, 0.16, -0.22, -0.36)
}

// 2. lsCaramelLeather (3×1): 焦糖真皮三人沙发、拉扣靠背、厚实扶手、金属底脚
function lsCaramelLeather(k: Kit) {
  // Sleek dark metal frame & tapered metal feet
  for (const sx of [-2.56, 0, 2.56]) {
    for (const sz of [-0.68, 0.66]) {
      leg(k, sx, 0, sz, 0.22, C.iron, 0.075, 0.06)
    }
  }
  k.box(0, 0.18, -0.02, 5.44, 0.06, 1.56, C.iron)

  // Leather base apron
  k.box(0, 0.24, -0.02, 5.56, 0.24, 1.62, C.caramelDark)

  // Three plump caramel leather seat cushions
  for (const sx of [-1.62, 0, 1.62]) {
    k.box(sx, 0.46, 0.12, 1.58, 0.32, 1.34, C.caramelLight)
    k.flat(sx, 0.76, 0.12, 1.48, 0.03, 1.24, C.caramel)
  }

  // Thick chunky leather armrests
  for (const sx of [-2.60, 2.60]) {
    k.box(sx, 0.38, -0.02, 0.56, 0.84, 1.66, C.caramel)
    k.box(sx, 1.18, -0.02, 0.58, 0.10, 1.68, C.caramelLight)
    // Front leather piping band
    k.flat(sx, 0.44, 0.82, 0.46, 0.72, 0.03, C.caramelDark)
  }

  // Tall leather backrest with recessed button tufting
  k.box(0, 0.46, -0.64, 5.04, 1.16, 0.44, C.caramel)
  k.box(0, 1.56, -0.64, 5.12, 0.12, 0.46, C.caramelLight)
  // Cushion panel seams & 2 rows of dark leather tuft buttons
  for (const sx of [-0.82, 0.82]) {
    k.flat(sx, 0.78, -0.41, 0.04, 0.76, 0.03, C.caramelDeep)
  }
  for (const ty of [1.02, 1.32]) {
    for (const tx of [-2.02, -1.22, -0.40, 0.40, 1.22, 2.02]) {
      k.flat(tx, ty, -0.41, 0.12, 0.12, 0.03, C.caramelDeep)
      k.flat(tx, ty + 0.02, -0.39, 0.07, 0.07, 0.02, C.caramelDark)
    }
  }
}

// 3. lsSageSectional (3×2): 浅鼠尾草绿 L 形转角贵妃沙发（长段靠 -Z，贵妃榻伸向右侧 +Z）+ 多颗抱枕
function lsSageSectional(k: Kit) {
  // Wooden legs under main section & chaise
  for (const [lx, lz] of [
    [-2.62, -1.62], [-2.62, -0.36], [0, -1.62], [0, -0.36],
    [2.62, -1.62], [1.06, 1.64], [2.62, 1.64], [1.06, 0.36], [2.62, 0.36],
  ]) {
    leg(k, lx, 0, lz, 0.20, C.oakDark, 0.08, 0.064)
  }

  // Base platform: long rear section + right chaise extension toward +Z
  k.box(0, 0.20, -1.00, 5.60, 0.26, 1.64, C.sageDark)
  k.box(1.84, 0.20, 0.80, 1.92, 0.26, 2.04, C.sageDark)

  // Main section seat cushions (left & middle) + long chaise cushion (right)
  k.box(-1.66, 0.44, -0.88, 1.56, 0.30, 1.36, C.sage)
  k.box(-0.04, 0.44, -0.88, 1.60, 0.30, 1.36, C.sageLight)
  k.box(1.74, 0.44, 0.12, 1.68, 0.30, 3.36, C.sage)
  // Soft seam divider across chaise cushion
  k.flat(1.74, 0.72, -0.20, 1.62, 0.03, 0.04, C.sageDark)

  // Continuous rear backrest along -Z
  k.box(0, 0.44, -1.64, 5.60, 1.04, 0.38, C.sageDark)
  for (const bx of [-1.66, -0.04, 1.68]) {
    k.box(bx, 0.72, -1.36, 1.56, 0.78, 0.32, C.sageLight, 0, -0.14)
  }

  // Left armrest & right half-chaise armrest
  k.box(-2.64, 0.40, -1.00, 0.38, 0.74, 1.64, C.sage)
  cylZ(k, -2.64, 1.14, -1.00, 0.19, 1.64, C.sageLight)
  k.box(2.64, 0.40, -0.68, 0.38, 0.74, 2.28, C.sage)
  cylZ(k, 2.64, 1.14, -0.68, 0.19, 2.28, C.sageLight)

  // Draped cream knit throw blanket over the front edge of the chaise
  k.box(1.34, 0.74, 1.24, 0.74, 0.05, 1.14, C.cream)
  k.box(1.34, 0.42, 1.80, 0.74, 0.36, 0.06, C.cream)
  k.flat(1.34, 0.42, 1.83, 0.74, 0.05, 0.02, C.ochre)

  // Four cozy throw pillows
  k.box(-2.14, 0.76, -1.06, 0.50, 0.46, 0.18, C.cream, -0.18, -0.22, 0.42)
  k.box(-1.72, 0.76, -1.16, 0.46, 0.42, 0.16, C.ochre, 0.12, -0.20, 0.16)
  k.box(1.16, 0.76, -1.14, 0.52, 0.46, 0.18, C.terracottaLight, -0.14, -0.22, -0.22)
  k.box(2.14, 0.76, -1.02, 0.48, 0.44, 0.18, C.cream, 0.20, -0.20, -0.48)
}

// 4. lsVelvetChaise (2×1): 法式宝蓝丝绒贵妃躺椅、单侧高卷背、金脚滚边、圆柱抱枕
function lsVelvetChaise(k: Kit) {
  // Four French brass legs
  for (const sx of [-1.48, 1.48]) {
    for (const sz of [-0.58, 0.58]) {
      leg(k, sx, 0, sz, 0.34, C.brass, 0.075, 0.055)
      k.cyl(sx, 0, sz, 0.095, 0.05, C.brassDark)
    }
  }

  // Gold brass trim base frame
  k.box(0, 0.34, 0, 3.44, 0.10, 1.42, C.brass)
  k.box(0, 0.42, 0, 3.38, 0.34, 1.38, C.royalBlue)
  // Soft rounded foot end (+X) & cushion top
  cylZ(k, 1.66, 0.59, 0, 0.18, 1.38, C.royalBlueLight)
  k.box(0.06, 0.72, 0, 3.24, 0.08, 1.30, C.royalBlueLight)

  // Gold piping accents along front apron
  for (let i = -3; i <= 3; i++) {
    cylZ(k, i * 0.46, 0.39, 0.71, 0.032, 0.04, C.brassLight)
  }

  // Single-sided high scrolled backrest on the left (-X)
  k.box(-1.54, 0.68, 0, 0.36, 0.86, 1.38, C.royalBlue, 0.22)
  cylZ(k, -1.66, 1.54, 0, 0.20, 1.42, C.royalBlueLight)
  // Gold scroll-edge trim on front face of left roll
  cylZ(k, -1.66, 1.54, 0.72, 0.12, 0.04, C.brass)

  // Sweeping French half-backrest along -Z curving down from left to center-right
  k.box(-0.96, 0.74, -0.58, 1.18, 0.78, 0.24, C.royalBlue)
  k.box(-0.08, 0.74, -0.58, 0.88, 0.52, 0.24, C.royalBlue)
  k.box(0.56, 0.74, -0.58, 0.56, 0.28, 0.24, C.royalBlue)
  k.box(-0.96, 1.52, -0.58, 1.20, 0.06, 0.26, C.brass)
  k.box(-0.08, 1.26, -0.58, 0.90, 0.06, 0.26, C.brass)

  // Cylindrical bolster pillow resting against the scrolled head
  cylZ(k, -1.10, 0.96, 0, 0.20, 1.14, C.royalBlueDark)
  cylZ(k, -1.10, 0.96, 0.58, 0.09, 0.06, C.brassLight)
  cylZ(k, -1.10, 0.96, -0.58, 0.09, 0.06, C.brassLight)
}

// 5. lsGreyArmchair (1×1): 暖灰单人懒人扶手沙发 + 软垫脚踏/抱枕
function lsGreyArmchair(k: Kit) {
  // Armchair positioned at z = [-0.90, +0.26]
  for (const sx of [-0.68, 0.68]) {
    for (const sz of [-0.74, 0.12]) {
      leg(k, sx, 0, sz, 0.22, C.oakDark, 0.07, 0.056)
    }
  }
  k.box(0, 0.22, -0.32, 1.56, 0.22, 1.10, C.warmGreyDark)
  k.box(0, 0.42, -0.24, 1.16, 0.28, 0.96, C.warmGreyLight)

  // Rounded armrests
  for (const sx of [-0.68, 0.68]) {
    k.box(sx, 0.42, -0.32, 0.28, 0.50, 1.10, C.warmGrey)
    cylZ(k, sx, 0.92, -0.32, 0.14, 1.10, C.warmGreyLight)
  }

  // Reclined lounge backrest + plush cushion
  k.box(0, 0.46, -0.74, 1.50, 1.02, 0.28, C.warmGreyDark, 0, -0.10)
  k.box(0, 0.68, -0.58, 1.12, 0.80, 0.26, C.warmGreyLight, 0, -0.14)

  // Mustard accent throw pillow
  k.box(-0.22, 0.72, -0.36, 0.46, 0.40, 0.16, C.ochre, -0.18, -0.20, 0.24)

  // Matching padded footrest ottoman in front (z = +0.64)
  for (const sx of [-0.36, 0.36]) {
    for (const sz of [0.46, 0.82]) {
      leg(k, sx, 0, sz, 0.20, C.oakDark, 0.055, 0.044)
    }
  }
  k.box(0, 0.20, 0.64, 0.94, 0.12, 0.54, C.warmGreyDark)
  k.box(0, 0.30, 0.64, 0.96, 0.24, 0.56, C.warmGreyLight)
  k.flat(0, 0.54, 0.64, 0.10, 0.02, 0.10, C.warmGreyDark)
}

// ============================================================================
// LIVING ROOM — COFFEE TABLES & TV CONSOLES (5)
// ============================================================================

// 6. ltOakCoffee (2×1): 原木低矮茶几、下层置物格、桌面茶盘与精装画册
function ltOakCoffee(k: Kit) {
  // Four oak legs
  for (const sx of [-1.62, 1.62]) {
    for (const sz of [-0.66, 0.66]) {
      leg(k, sx, 0, sz, 0.70, C.oakDark, 0.085, 0.068)
    }
  }
  // Lower storage shelf & woven basket
  k.box(0, 0.22, 0, 3.36, 0.08, 1.38, C.oak)
  k.box(0.86, 0.30, 0, 0.98, 0.30, 0.92, C.linenDark)
  k.box(0.86, 0.56, 0, 1.02, 0.06, 0.96, C.linen)
  // Top apron & warm oak tabletop
  k.box(0, 0.58, 0, 3.32, 0.12, 1.36, C.oakDark)
  k.box(0, 0.68, 0, 3.68, 0.12, 1.66, C.oakLight)

  // Walnut tea tray on left-center with teapot & two teacups
  k.box(-0.74, 0.80, 0.04, 1.24, 0.05, 0.88, C.walnut)
  for (const sz of [-0.36, 0.44]) k.box(-0.74, 0.85, sz, 1.24, 0.05, 0.06, C.walnutLight)
  for (const sx of [-1.33, -0.15]) k.box(sx, 0.85, 0.04, 0.06, 0.05, 0.88, C.walnutLight)
  // Ceramic teapot
  k.cyl(-1.02, 0.85, 0.02, 0.20, 0.24, C.ivory, 0.16)
  k.cyl(-1.02, 1.09, 0.02, 0.06, 0.05, C.oak)
  k.box(-0.78, 0.96, 0.02, 0.16, 0.06, 0.06, C.ivory, 0.38)
  k.box(-1.22, 0.94, 0.02, 0.08, 0.14, 0.05, C.ivory)
  // Two teacups with green tea
  for (const [cx, cz] of [[-0.46, -0.14], [-0.46, 0.20]]) {
    k.cyl(cx, 0.85, cz, 0.10, 0.12, C.white)
    k.cyl(cx, 0.95, cz, 0.075, 0.03, C.matcha)
  }

  // Stack of hardcover art books on right
  k.box(0.88, 0.80, 0.04, 0.94, 0.09, 0.72, C.navy, 0, 0, -0.08)
  k.box(0.86, 0.89, 0.02, 0.86, 0.08, 0.66, C.ivory, 0, 0, 0.06)
  k.box(0.86, 0.97, 0.02, 0.80, 0.07, 0.60, C.terracotta, 0, 0, 0.14)
}

// 7. ltMarbleOval (2×1): 白大理石椭圆/切角茶几、香槟金细框架、小花束托盘
function ltMarbleOval(k: Kit) {
  // Champagne gold slender frame legs & lower oval stretcher
  for (const sx of [-1.24, 1.24]) {
    for (const sz of [-0.52, 0.52]) {
      k.cyl(sx, 0, sz, 0.045, 0.68, C.brass)
    }
  }
  k.box(0, 0.14, -0.52, 2.48, 0.045, 0.045, C.brass)
  k.box(0, 0.14, 0.52, 2.48, 0.045, 0.045, C.brass)
  k.box(-1.24, 0.14, 0, 0.045, 0.045, 1.04, C.brass)
  k.box(1.24, 0.14, 0, 0.045, 0.045, 1.04, C.brass)

  // Gold bezel rim & chamfered/oval Carrera marble tabletop
  k.box(0, 0.64, 0, 2.36, 0.08, 1.54, C.brass)
  k.cyl(-1.14, 0.64, 0, 0.77, 0.08, C.brass)
  k.cyl(1.14, 0.64, 0, 0.77, 0.08, C.brass)

  k.box(0, 0.68, 0, 2.32, 0.10, 1.48, C.marble)
  k.cyl(-1.12, 0.68, 0, 0.74, 0.10, C.marble)
  k.cyl(1.12, 0.68, 0, 0.74, 0.10, C.marble)
  // Subtle diagonal grey marble veins
  k.flat(-0.44, 0.782, -0.14, 1.12, 0.008, 0.05, C.marbleVein, 0, 0, 0.34)
  k.flat(0.62, 0.782, 0.18, 0.84, 0.008, 0.04, C.marbleVein, 0, 0, -0.28)

  // Gold-rimmed tray with miniature floral bouquet & candle cup
  k.cyl(0.28, 0.78, 0.02, 0.56, 0.04, C.brass)
  k.cyl(0.28, 0.81, 0.02, 0.50, 0.02, C.ivory)
  // Ceramic bud vase + bouquet
  k.cyl(0.14, 0.83, -0.04, 0.15, 0.30, C.white, 0.10)
  for (const [bx, bz, bh, fc] of [
    [0.06, -0.08, 0.24, C.blush],
    [0.22, -0.10, 0.28, C.ivory],
    [0.14, 0.04, 0.22, C.terracottaLight],
    [0.10, -0.02, 0.32, C.ochre],
  ]) {
    k.cyl(bx, 1.10, bz, 0.025, bh, C.leafDark)
    k.cyl(bx, 1.10 + bh, bz, 0.08, 0.07, fc)
  }
  k.box(0.02, 1.16, 0.04, 0.22, 0.06, 0.12, C.leaf, 0.28, 0.20)
  k.box(0.26, 1.18, 0.04, 0.22, 0.06, 0.12, C.leafLight, -0.26, -0.16)
  // Small amber candle jar beside vase
  k.cyl(0.52, 0.83, 0.12, 0.10, 0.14, C.oakLight)
  k.cyl(0.52, 0.96, 0.12, 0.08, 0.02, C.cream)
}

// 8. ltMinimalTv (2×1): 现代简约木白撞色落地电视柜 + 宽屏黑色平板电视 + 机顶盒
function ltMinimalTv(k: Kit) {
  // Short oak legs
  for (const sx of [-1.66, 1.66]) {
    for (const sz of [-0.58, 0.42]) {
      leg(k, sx, 0, sz, 0.16, C.oakDark, 0.075, 0.06)
    }
  }
  // Crisp white cabinet carcass with real hollow center media niche
  k.box(0, 0.16, -0.08, 3.74, 0.08, 1.30, C.white)
  k.box(0, 0.74, -0.08, 3.78, 0.08, 1.34, C.ivory)
  k.box(0, 0.24, -0.68, 3.74, 0.50, 0.10, C.white)

  // Left & right closed cabinet bays with warm oak doors and sleek recessed pulls
  for (const sx of [-1.26, 1.26]) {
    k.box(sx, 0.24, -0.08, 1.22, 0.50, 1.26, C.white)
    k.box(sx, 0.26, 0.56, 1.14, 0.46, 0.06, C.oakLight)
    k.flat(sx - Math.sign(sx) * 0.40, 0.48, 0.60, 0.12, 0.04, 0.02, C.iron)
  }

  // Open center media cubby + dark backing + oak shelf + sleek black set-top box
  k.flat(0, 0.24, -0.62, 1.28, 0.50, 0.02, C.iron)
  k.box(0, 0.48, -0.08, 1.28, 0.045, 1.12, C.oakLight)
  k.box(0, 0.24, 0.12, 0.92, 0.13, 0.58, C.screenDark)
  k.flat(0.32, 0.29, 0.42, 0.07, 0.03, 0.02, C.ledGreen)

  // Wide flat-screen black TV on slim dual feet
  for (const sx of [-0.94, 0.94]) {
    k.box(sx, 0.82, -0.32, 0.08, 0.16, 0.52, C.iron)
  }
  k.box(0, 0.96, -0.34, 3.16, 1.54, 0.11, C.iron)
  k.flat(0, 1.02, -0.28, 3.04, 1.42, 0.02, C.screen)
  k.flat(-0.62, 1.44, -0.265, 0.14, 0.78, 0.01, C.screenGlint, -0.42)
  k.flat(-0.34, 1.32, -0.265, 0.06, 0.58, 0.01, C.screenGlint, -0.42)

  // Mini potted succulent & remote control on front deck
  k.cyl(1.48, 0.82, 0.24, 0.13, 0.16, C.white)
  k.cyl(1.48, 0.98, 0.24, 0.11, 0.09, C.matcha, 0.08)
  k.box(-1.26, 0.82, 0.28, 0.34, 0.04, 0.12, C.iron, 0, 0, 0.18)
}

// 9. ltFireplaceTv (3×1, lamp): 壁炉造型电视墙柜（中央壁炉暖火 lamp.box、上方挂大电视、两侧书格）
function ltFireplaceTv(k: Kit, lamp: Kit) {
  // Central fireplace pedestal & hollow cream mantel surround (back at z = -0.96)
  k.box(0, 0, -0.18, 3.52, 0.22, 1.54, C.stone)
  k.box(0, 0.22, -0.84, 3.36, 1.12, 0.24, C.ivory)
  for (const sx of [-1.32, 1.32]) {
    k.box(sx, 0.22, -0.34, 0.72, 1.12, 1.24, C.ivory)
  }
  k.box(0, 1.06, -0.34, 1.96, 0.28, 1.24, C.ivory)
  k.box(0, 1.34, -0.22, 3.60, 0.14, 1.48, C.oak)
  // Upper TV backing wall panel
  k.box(0, 1.48, -0.78, 3.44, 1.58, 0.36, C.cream)

  // Open recessed dark firebox cavity lined with dark iron surround
  k.box(0, 0.22, -0.66, 1.92, 0.84, 0.12, C.screenDark)
  for (const sx of [-0.92, 0.92]) {
    k.box(sx, 0.22, -0.18, 0.10, 0.84, 0.92, C.iron)
  }
  k.box(0, 1.00, 0.24, 1.96, 0.08, 0.08, C.iron)
  // Charred firewood logs sitting visibly inside the open firebox
  cylX(k, -0.24, 0.34, -0.12, 0.09, 0.96, C.walnutDark)
  cylX(k, 0.28, 0.34, -0.04, 0.085, 0.90, C.walnut)
  // Warm glowing fire embers & dancing flames using lamp.box ONLY
  lamp.box(0, 0.26, -0.06, 1.42, 0.12, 0.30, C.lampFlame)
  lamp.box(-0.36, 0.38, -0.04, 0.32, 0.36, 0.18, C.lampAmber, 0.12)
  lamp.box(0.02, 0.38, -0.06, 0.42, 0.50, 0.20, C.lampGold, -0.06)
  lamp.box(0.38, 0.38, -0.04, 0.30, 0.32, 0.18, C.lampAmber, -0.14)
  lamp.box(0, 0.44, 0.02, 0.22, 0.26, 0.14, C.lampWarm)

  // Soundbar & large wall-mounted flat-screen TV above mantel
  k.box(0, 1.48, -0.46, 1.86, 0.11, 0.20, C.iron)
  k.box(0, 1.66, -0.54, 3.04, 1.28, 0.11, C.iron)
  k.flat(0, 1.72, -0.48, 2.92, 1.16, 0.02, C.screen)
  k.flat(-0.56, 2.06, -0.465, 0.12, 0.64, 0.01, C.screenGlint, -0.42)

  // Left & right flanking tall bookcases (x = ±2.30)
  const bookColors = [C.navy, C.terracotta, C.ochre, C.sage, C.ivory, C.walnutLight]
  for (const side of [-1, 1]) {
    const bx = side * 2.30
    // Back panel & vertical sides
    k.box(bx, 0, -0.90, 1.22, 3.06, 0.12, C.creamDark)
    for (const dx of [-0.56, 0.56]) {
      k.box(bx + dx, 0, -0.34, 0.10, 3.06, 1.22, C.ivory)
    }
    // Lower closed cabinet door
    k.box(bx, 0.06, -0.32, 1.06, 0.90, 1.14, C.ivory)
    k.box(bx, 0.12, 0.25, 0.96, 0.78, 0.05, C.cream)
    k.cyl(bx - side * 0.34, 0.52, 0.29, 0.04, 0.05, C.brass, 0.04, 0, Math.PI / 2)
    // Open upper shelves + books & decor
    for (let row = 0; row < 4; row++) {
      const sy = 0.96 + row * 0.50
      k.box(bx, sy, -0.34, 1.08, 0.07, 1.12, C.oakLight)
      if (row < 3) {
        for (let b = 0; b < 4; b++) {
          const bh = 0.26 + ((row + b) % 3) * 0.05
          const c = bookColors[(row * 3 + b + (side > 0 ? 2 : 0)) % bookColors.length]
          k.box(bx - 0.36 + b * 0.17, sy + 0.07, -0.26, 0.13, bh, 0.36, c)
        }
        // Small decorative ceramic pot on alternate shelf end
        k.cyl(bx + 0.34, sy + 0.07, -0.22, 0.10, 0.22, row % 2 ? C.sage : C.terracottaLight, 0.08)
      }
    }
    // Crown top cap
    k.box(bx, 3.00, -0.32, 1.28, 0.10, 1.28, C.oak)
  }
}

// 10. ltVinylConsole (2×1): 胡桃木复古黑胶影音矮柜 + 顶面黑胶唱机 + 左右音箱 + 唱片竖插格
function ltVinylConsole(k: Kit) {
  // Four mid-century splayed walnut legs
  for (const sx of [-1.58, 1.58]) {
    for (const sz of [-0.56, 0.44]) {
      k.cyl(sx, 0, sz, 0.075, 0.36, C.walnutDark, 0.055, sx > 0 ? -0.10 : 0.10)
    }
  }
  // Walnut console body
  k.box(0, 0.34, -0.06, 3.68, 0.10, 1.38, C.walnut)
  k.box(0, 1.08, -0.06, 3.72, 0.10, 1.42, C.walnutLight)
  k.box(0, 0.44, -0.68, 3.64, 0.64, 0.10, C.walnutDark)
  for (const dx of [-1.78, -0.92, 0.92, 1.78]) {
    k.box(dx, 0.44, -0.06, 0.10, 0.64, 1.34, C.walnut)
  }
  // Left & right closed doors with brass knobs
  for (const sx of [-1.35, 1.35]) {
    k.box(sx, 0.46, 0.56, 0.78, 0.60, 0.06, C.walnutLight)
    k.cyl(sx - Math.sign(sx) * 0.24, 0.76, 0.61, 0.04, 0.05, C.brass, 0.04, 0, Math.PI / 2)
  }
  // Center vertical vinyl LP record dividers & colorful upright sleeves
  k.box(0, 0.44, -0.04, 0.06, 0.64, 1.26, C.walnutDark)
  const lpColors = [C.terracotta, C.ochre, C.navy, C.ivory, C.sage, C.iron, C.blush, C.tealSoft]
  for (let i = 0; i < 8; i++) {
    const lx = (i < 4 ? -0.78 + i * 0.18 : 0.16 + (i - 4) * 0.18)
    k.box(lx, 0.44, 0.04, 0.11, 0.56, 0.88, lpColors[i])
  }

  // Top center retro turntable
  k.box(0, 1.18, -0.04, 1.28, 0.14, 0.98, C.walnutDark)
  k.cyl(-0.10, 1.32, -0.04, 0.40, 0.04, C.screenDark)
  k.cyl(-0.10, 1.36, -0.04, 0.14, 0.02, C.terracotta)
  k.cyl(-0.10, 1.38, -0.04, 0.03, 0.04, C.chrome)
  // Tonearm & pivot
  k.cyl(0.44, 1.32, -0.32, 0.07, 0.08, C.chrome)
  k.box(0.34, 1.38, -0.06, 0.04, 0.03, 0.56, C.chromeLight, 0, 0, -0.34)
  // Translucent propped acrylic dust cover
  k.water.flat(0, 1.34, -0.52, 1.24, 0.58, 0.04, C.glassTint, 0, -0.45)

  // Left & right vintage walnut bookshelf speakers
  for (const sx of [-1.34, 1.34]) {
    k.box(sx, 1.18, -0.08, 0.68, 0.84, 0.66, C.walnut)
    k.box(sx, 1.23, 0.24, 0.58, 0.74, 0.05, C.iron)
    // Woofer & tweeter cones facing +Z
    cylZ(k, sx, 1.44, 0.27, 0.20, 0.04, C.chromeDark)
    cylZ(k, sx, 1.44, 0.29, 0.08, 0.03, C.brass)
    cylZ(k, sx, 1.78, 0.27, 0.11, 0.04, C.chromeDark)
    cylZ(k, sx, 1.78, 0.29, 0.045, 0.03, C.brassLight)
  }
}

// ============================================================================
// LIVING ROOM — RUGS & PLANTS (5)
// ============================================================================

// 11. ldGeoRug (2×2, floor): 暖米与青灰几何菱格编织地毯（总高 ≤ 0.06，带流苏边）
function ldGeoRug(k: Kit) {
  // Base warm beige weave (top = 0.034)
  k.flat(0, 0.01, 0, 3.56, 0.024, 3.44, C.cream)
  // Outer slate-grey woven frame stripes (top = 0.045)
  for (const sz of [-1.54, 1.54]) k.flat(0, 0.034, sz, 3.46, 0.011, 0.14, C.slateGrey)
  for (const sx of [-1.62, 1.62]) k.flat(sx, 0.034, 0, 0.14, 0.011, 3.22, C.slateGrey)

  // Interlocking geometric diamond lattice (top = 0.055 <= 0.06)
  for (const gx of [-0.90, 0, 0.90]) {
    for (const gz of [-0.90, 0, 0.90]) {
      const alt = (gx === 0) !== (gz === 0)
      k.flat(gx, 0.034, gz, 0.68, 0.012, 0.68, alt ? C.slateBlue : C.slateGrey, 0, 0, Math.PI / 4)
      k.flat(gx, 0.045, gz, 0.42, 0.009, 0.42, alt ? C.cream : C.ivory, 0, 0, Math.PI / 4)
      k.flat(gx, 0.053, gz, 0.16, 0.005, 0.16, C.ochre, 0, 0, Math.PI / 4)
    }
  }

  // Fringe tassels along left & right edges
  for (let i = -8; i <= 8; i++) {
    const fz = i * 0.20
    k.flat(-1.86, 0.012, fz, 0.18, 0.014, 0.06, C.ivory)
    k.flat(1.86, 0.012, fz, 0.18, 0.014, 0.06, C.ivory)
  }
}

// 12. ldPersianRug (3×2, floor): 酒红与金蓝边框波斯花纹长地毯（总高 ≤ 0.06，多层图案块）
function ldPersianRug(k: Kit) {
  // Base burgundy body (top = 0.032)
  k.flat(0, 0.01, 0, 5.44, 0.022, 3.56, C.burgundy)

  // Layered navy & gold Persian borders (top = 0.044)
  for (const sz of [-1.62, 1.62]) k.flat(0, 0.032, sz, 5.26, 0.012, 0.18, C.navy)
  for (const sx of [-2.54, 2.54]) k.flat(sx, 0.032, 0, 0.18, 0.012, 3.42, C.navy)

  for (const sz of [-1.42, 1.42]) k.flat(0, 0.033, sz, 4.90, 0.011, 0.14, C.brass)
  for (const sx of [-2.36, 2.36]) k.flat(sx, 0.033, 0, 0.14, 0.011, 2.98, C.brass)

  for (const sz of [-1.28, 1.28]) k.flat(0, 0.034, sz, 4.66, 0.010, 0.07, C.cream)
  for (const sx of [-2.22, 2.22]) k.flat(sx, 0.034, 0, 0.07, 0.010, 2.63, C.cream)

  // Geometric border motifs along gold band
  for (let i = -5; i <= 5; i++) {
    for (const sz of [-1.42, 1.42]) {
      k.flat(i * 0.42, 0.044, sz, 0.12, 0.008, 0.08, C.burgundyDark)
    }
  }

  // Four corner spandrels & central ornate Persian medallion (top = 0.056 <= 0.06)
  for (const sx of [-1.84, 1.84]) {
    for (const sz of [-0.94, 0.94]) {
      k.flat(sx, 0.034, sz, 0.54, 0.011, 0.48, C.navy)
      k.flat(sx, 0.045, sz, 0.28, 0.009, 0.24, C.brass)
    }
  }
  k.flat(0, 0.034, 0, 1.78, 0.010, 1.18, C.navy, 0, 0, Math.PI / 4)
  k.flat(0, 0.044, 0, 1.24, 0.007, 0.84, C.brass, 0, 0, Math.PI / 4)
  k.flat(0, 0.051, 0, 0.68, 0.005, 0.48, C.cream, 0, 0, Math.PI / 4)
  for (const sx of [-1.36, 1.36]) {
    k.flat(sx, 0.038, 0, 0.42, 0.010, 0.42, C.brass, 0, 0, Math.PI / 4)
    k.flat(sx, 0.048, 0, 0.20, 0.007, 0.20, C.navy, 0, 0, Math.PI / 4)
  }

  // Cream fringe tassels at both ends
  for (let i = -8; i <= 8; i++) {
    const fz = i * 0.21
    k.flat(-2.81, 0.012, fz, 0.18, 0.014, 0.06, C.cream)
    k.flat(2.81, 0.012, fz, 0.18, 0.014, 0.06, C.cream)
  }
}

// 13. ldRoundPlushRug (2×2, floor): 暖杏奶白圆形绒毛地毯（多层同心薄圆柱，总高 ≤ 0.06）
function ldRoundPlushRug(k: Kit) {
  k.cyl(0, 0.010, 0, 1.84, 0.022, C.apricotCream)
  k.cyl(0, 0.030, 0, 1.54, 0.012, C.cream)
  k.cyl(0, 0.040, 0, 1.16, 0.010, C.ivory)
  k.cyl(0, 0.048, 0, 0.72, 0.008, C.apricotCream)
  k.cyl(0, 0.054, 0, 0.34, 0.005, C.white)
  // Soft braided plush tufts around outer apricot ring (top = 0.042)
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2
    k.cyl(Math.cos(a) * 1.68, 0.032, Math.sin(a) * 1.68, 0.09, 0.010, i % 2 ? C.ivory : C.apricotShade)
  }
}

// 14. ldFiddleFig (1×1): 白色条纹陶盆 + 高大琴叶榕枝干与宽阔深绿大叶片
function ldFiddleFig(k: Kit) {
  // Saucer & ribbed white ceramic planter
  k.cyl(0, 0, 0, 0.54, 0.08, C.ivory)
  k.cyl(0, 0.08, 0, 0.44, 0.80, C.white, 0.52)
  // Vertical ceramic flutes/ribs around pot
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2
    k.box(Math.cos(a) * 0.48, 0.12, Math.sin(a) * 0.48, 0.06, 0.72, 0.06, C.porcelainShade, 0, 0, -a)
  }
  k.cyl(0, 0.84, 0, 0.54, 0.08, C.white)
  k.cyl(0, 0.86, 0, 0.46, 0.06, C.soil)

  // Tall woody trunk splitting into 3 sculptural branches
  k.cyl(0, 0.88, 0, 0.075, 1.18, C.bark, 0.06)
  k.cyl(-0.14, 1.72, 0.06, 0.05, 0.84, C.bark, 0.04, 0.24, 0.10)
  k.cyl(0.16, 1.80, -0.08, 0.05, 0.90, C.bark, 0.04, -0.22, -0.14)
  k.cyl(0.02, 1.94, 0.04, 0.045, 0.88, C.bark, 0.035, 0.06, 0.08)

  // Broad fiddle-shaped deep green leaves arranged spirally (strictly inside [-0.92, +0.92])
  const leaves: Array<[number, number, number, number, number, number, number]> = [
    [-0.44, 1.62, 0.24, 0.56, 0.42, 0.34, 0.4],
    [0.42, 1.72, 0.28, 0.54, 0.40, -0.32, -0.5],
    [0.04, 1.84, -0.44, 0.56, 0.44, 0.08, Math.PI],
    [-0.46, 2.04, -0.24, 0.60, 0.44, 0.36, 2.2],
    [0.46, 2.12, -0.18, 0.58, 0.44, -0.34, -2.1],
    [-0.18, 2.22, 0.42, 0.58, 0.42, 0.26, 0.2],
    [0.24, 2.38, 0.34, 0.56, 0.42, -0.28, -0.3],
    [-0.38, 2.48, 0.06, 0.54, 0.40, 0.30, 1.3],
    [0.36, 2.58, -0.10, 0.52, 0.40, -0.28, -1.5],
    [-0.08, 2.72, -0.26, 0.50, 0.38, 0.16, 2.8],
    [0.08, 2.84, 0.12, 0.46, 0.36, -0.14, 0.4],
  ]
  leaves.forEach(([lx, ly, lz, lw, ld, tilt, yaw], idx) => {
    const col = idx % 3 === 0 ? C.leafDark : idx % 3 === 1 ? C.leaf : C.leafLight
    k.box(lx, ly, lz, lw, 0.055, ld, col, tilt, 0.18, yaw)
    k.flat(lx, ly + 0.055, lz, lw * 0.72, 0.015, 0.04, C.matcha, tilt, 0.18, yaw)
  })
}

// 15. ldMonsteraPot (1×1): 红陶花盆配木脚架 + 茂密龟背竹大叶簇
function ldMonsteraPot(k: Kit) {
  // Mid-century oak plant stand
  for (const sx of [-0.46, 0.46]) {
    for (const sz of [-0.46, 0.46]) {
      k.box(sx, 0, sz, 0.09, 0.74, 0.09, C.oak)
    }
  }
  k.box(0, 0.30, 0, 0.96, 0.09, 0.10, C.oakDark)
  k.box(0, 0.30, 0, 0.10, 0.09, 0.96, C.oakDark)

  // Terracotta clay pot nestled in stand
  k.cyl(0, 0.34, 0, 0.34, 0.66, C.terracotta, 0.44)
  k.cyl(0, 0.92, 0, 0.47, 0.12, C.terracottaLight)
  k.cyl(0, 0.98, 0, 0.41, 0.05, C.soil)

  // Lush arching Monstera stems + split-lobed broad leaves
  const fronds: Array<[number, number, number, number, number]> = [
    [-0.44, 1.38, 0.30, 0.45, 0.38],
    [0.46, 1.44, 0.24, -0.55, 0.40],
    [-0.36, 1.56, -0.36, 2.35, 0.36],
    [0.38, 1.62, -0.34, -2.35, 0.36],
    [0.02, 1.54, 0.48, 0.05, 0.42],
    [-0.48, 1.72, -0.02, 1.55, 0.32],
    [0.44, 1.78, 0.04, -1.50, 0.32],
    [-0.12, 1.88, -0.26, 2.85, 0.26],
    [0.14, 1.94, 0.16, -0.30, 0.24],
  ]
  fronds.forEach(([fx, fy, fz, yaw, pitch], idx) => {
    // Arching petiole stem from center soil toward leaf base
    k.cyl(fx * 0.42, 1.00, fz * 0.42, 0.032, fy - 0.96, C.leafDark, 0.028, -fx * 0.45, fz * 0.45)
    const col = idx % 3 === 0 ? C.leaf : idx % 3 === 1 ? C.leafLight : C.leafDark
    // Fenestrated Monstera leaf built from twin slightly-gapped lobed segments
    k.box(fx, fy, fz, 0.56, 0.05, 0.24, col, 0, pitch, yaw)
    k.box(fx + Math.sin(yaw) * 0.16, fy - 0.04, fz + Math.cos(yaw) * 0.16, 0.44, 0.05, 0.18, col, 0, pitch + 0.08, yaw)
    k.box(fx - Math.sin(yaw) * 0.14, fy + 0.02, fz - Math.cos(yaw) * 0.14, 0.46, 0.05, 0.18, col, 0, pitch - 0.06, yaw)
  })
}

// ============================================================================
// BATHROOM — BATHTUBS & SHOWERS (5)
// ============================================================================

// 16. btFreeTub (2×1): 现代洁白独立浴缸、内置蓝色清澈水面（k.water）、立式银色龙头
function btFreeTub(k: Kit) {
  // Modern freestanding oval/capsule white acrylic tub (x = -1.78..+1.36)
  const cx = -0.22
  // Solid plinth & floor of tub
  k.box(cx, 0.02, 0, 1.88, 0.24, 1.46, C.porcelainShade)
  k.cyl(cx - 0.88, 0.02, 0, 0.72, 0.24, C.porcelainShade)
  k.cyl(cx + 0.88, 0.02, 0, 0.72, 0.24, C.porcelainShade)

  // Outer hollow shell walls (front, back, left curved end, right curved end)
  k.box(cx, 0.22, -0.66, 1.92, 0.84, 0.16, C.white)
  k.box(cx, 0.22, 0.66, 1.92, 0.84, 0.16, C.white)
  // Rounded end walls & smooth curved rim cap built from perimeter arcs
  for (const end of [-1, 1]) {
    const ex = cx + end * 0.96
    for (let i = -3; i <= 3; i++) {
      const a = (i / 3) * (Math.PI / 2)
      const px = ex + end * Math.cos(a) * 0.62
      const pz = Math.sin(a) * 0.62
      k.box(px, 0.22, pz, 0.18, 0.84, 0.26, C.white, 0, 0, -end * a)
      k.box(px, 1.02, pz, 0.21, 0.08, 0.28, C.porcelain, 0, 0, -end * a)
    }
  }
  // Smooth continuous rim cap along straight sides
  k.box(cx, 1.02, -0.64, 1.96, 0.08, 0.20, C.porcelain)
  k.box(cx, 1.02, 0.64, 1.96, 0.08, 0.20, C.porcelain)

  // Chrome drain inside bottom
  k.cyl(cx + 0.82, 0.25, 0, 0.09, 0.03, C.chrome)

  // Clear blue bathwater (k.water)
  k.water.box(cx, 0.28, 0, 1.86, 0.62, 1.14, C.waterBlue)
  k.water.cyl(cx - 0.88, 0.28, 0, 0.56, 0.62, C.waterBlue)
  k.water.cyl(cx + 0.88, 0.28, 0, 0.56, 0.62, C.waterBlue)
  // Subtle floating soap foam bubbles
  for (const [bx, bz, r] of [[-0.64, 0.18, 0.14], [-0.46, 0.26, 0.10], [0.22, -0.22, 0.12], [0.40, -0.14, 0.08]]) {
    k.cyl(bx, 0.88, bz, r, 0.04, C.white)
  }

  // Floor-mounted freestanding silver faucet tower on right (x = +1.64)
  k.cyl(1.64, 0, -0.34, 0.16, 0.06, C.chrome)
  k.cyl(1.64, 0.06, -0.34, 0.055, 1.38, C.chromeLight)
  // Spout reaching over right rim
  k.box(1.42, 1.34, -0.34, 0.48, 0.065, 0.065, C.chromeLight)
  k.cyl(1.22, 1.24, -0.34, 0.036, 0.12, C.chrome)
  // Side temperature lever & slim handheld wand
  k.box(1.64, 1.26, -0.22, 0.05, 0.05, 0.18, C.chrome)
  k.cyl(1.64, 1.04, -0.48, 0.035, 0.28, C.chromeDark)
}

// 17. btClawfootTub (2×1): 法式复古猫脚浴缸（四只金色狮爪脚）、白色弧身、金色花洒龙头、蓝色水面
function btClawfootTub(k: Kit) {
  // Four ornate golden lion-paw claw feet
  for (const sx of [-1.20, 1.16]) {
    for (const sz of [-0.52, 0.52]) {
      k.cyl(sx, 0, sz, 0.13, 0.09, C.brassDark)
      k.box(sx, 0.08, sz, 0.16, 0.22, 0.16, C.brass, sx > 0 ? -0.22 : 0.22)
      k.cyl(sx, 0.22, sz, 0.09, 0.10, C.brassLight)
    }
  }

  // Elevated white rolled-rim curved tub body (y = 0.22..1.14)
  k.box(-0.04, 0.22, 0, 1.94, 0.22, 1.32, C.porcelainShade)
  k.cyl(-0.96, 0.22, 0, 0.66, 0.22, C.porcelainShade)
  k.cyl(0.90, 0.22, 0, 0.66, 0.22, C.porcelainShade)

  // Hollow perimeter walls
  k.box(-0.04, 0.36, -0.60, 1.98, 0.74, 0.15, C.white)
  k.box(-0.04, 0.36, 0.60, 1.98, 0.74, 0.15, C.white)
  for (const end of [-1, 1]) {
    const ex = (end < 0 ? -0.96 : 0.90)
    const wallH = end < 0 ? 0.84 : 0.74 // slightly higher French slipper backrest on left
    for (let i = -3; i <= 3; i++) {
      const a = (i / 3) * (Math.PI / 2)
      const px = ex + end * Math.cos(a) * 0.58
      const pz = Math.sin(a) * 0.58
      k.box(px, 0.36, pz, 0.16, wallH, 0.24, C.white, 0, 0, -end * a)
    }
  }
  // Rolled white rim along front & back
  cylX(k, -0.04, 1.12, -0.62, 0.09, 2.04, C.porcelain)
  cylX(k, -0.04, 1.12, 0.62, 0.09, 2.04, C.porcelain)

  // Clear blue water inside (k.water)
  k.water.box(-0.04, 0.42, 0, 1.92, 0.56, 1.04, C.waterBlue)
  k.water.cyl(-0.96, 0.42, 0, 0.50, 0.56, C.waterBlue)
  k.water.cyl(0.90, 0.42, 0, 0.50, 0.56, C.waterBlue)

  // Vintage golden brass bath filler & telephone shower cradle at right end
  k.cyl(1.52, 1.08, -0.18, 0.05, 0.34, C.brass)
  k.cyl(1.52, 1.08, 0.18, 0.05, 0.34, C.brass)
  cylZ(k, 1.52, 1.34, 0, 0.055, 0.46, C.brassLight)
  // Filler spout & cross handles
  k.box(1.30, 1.30, 0, 0.36, 0.065, 0.065, C.brassLight)
  for (const sz of [-0.22, 0.22]) {
    k.box(1.52, 1.42, sz, 0.14, 0.04, 0.04, C.brass)
    k.box(1.52, 1.42, sz, 0.04, 0.04, 0.14, C.brass)
  }
  // Telephone-style handheld brass shower head resting on cradle
  cylZ(k, 1.56, 1.52, 0, 0.045, 0.42, C.brass)
  k.cyl(1.56, 1.48, 0.22, 0.09, 0.08, C.brassLight, 0.06, 0, Math.PI / 2)
}

// 18. btGlassShower (2×2): 现代干湿分离玻璃淋浴房、浅灰防滑底座、透明玻璃围屏（k.water）、顶喷花洒与置物台
function btGlassShower(k: Kit) {
  // Light-grey non-slip shower tray base (3.76 × 3.76)
  k.box(0, 0, 0, 3.76, 0.20, 3.76, C.trayGrey)
  for (const sz of [-1.80, 1.80]) k.box(0, 0.18, sz, 3.76, 0.08, 0.16, C.trayRim)
  for (const sx of [-1.80, 1.80]) k.box(sx, 0.18, 0, 0.16, 0.08, 3.76, C.trayRim)
  // Anti-slip grooves & linear chrome floor drain
  for (let i = -3; i <= 3; i++) {
    k.flat(0.24, 0.202, i * 0.42, 2.20, 0.008, 0.05, C.porcelainShade)
  }
  k.flat(-1.26, 0.204, 0, 0.22, 0.012, 2.40, C.chromeDark)

  // Tiled corner back wall (-Z) & left wall (-X)
  k.box(0, 0.22, -1.82, 3.72, 2.94, 0.14, C.porcelain)
  k.box(-1.82, 0.22, 0.04, 0.14, 2.94, 3.58, C.porcelain)
  // Subtle horizontal tile grout lines on back & left walls
  for (let row = 0; row < 6; row++) {
    const gy = 0.64 + row * 0.44
    k.flat(0, gy, -1.74, 3.56, 0.02, 0.015, C.marbleVein)
    k.flat(-1.74, gy, 0.04, 0.015, 0.02, 3.44, C.marbleVein)
  }

  // Translucent frameless glass screens along +Z and +X (k.water)
  k.water.flat(0.04, 0.24, 1.80, 3.56, 2.86, 0.06, C.glassTint)
  k.water.flat(1.80, 0.24, 0, 0.06, 2.86, 3.56, C.glassTint)
  // Slim matte-iron perimeter channels & door hardware
  k.box(1.80, 0.22, 1.80, 0.09, 2.94, 0.09, C.iron)
  k.box(1.80, 0.22, -1.80, 0.09, 2.94, 0.09, C.iron)
  k.box(-1.80, 0.22, 1.80, 0.09, 2.94, 0.09, C.iron)
  k.box(0, 3.10, 1.80, 3.68, 0.07, 0.09, C.iron)
  k.box(1.80, 3.10, 0, 0.09, 0.07, 3.68, C.iron)
  // Glass door chrome vertical pull handle on front +Z
  k.cyl(0.68, 1.38, 1.88, 0.032, 0.56, C.chromeLight)
  k.box(0.68, 1.44, 1.82, 0.04, 0.04, 0.12, C.chrome)
  k.box(0.68, 1.86, 1.82, 0.04, 0.04, 0.12, C.chrome)

  // Overhead rain shower column & thermostatic mixer on -Z wall
  k.box(0, 1.38, -1.66, 0.52, 0.12, 0.14, C.chromeLight)
  k.cyl(-0.22, 1.38, -1.56, 0.055, 0.08, C.chrome, 0.055, 0, Math.PI / 2)
  k.cyl(0.22, 1.38, -1.56, 0.055, 0.08, C.chrome, 0.055, 0, Math.PI / 2)
  k.cyl(0, 1.46, -1.66, 0.04, 1.56, C.chromeLight)
  k.box(0, 2.96, -1.08, 0.07, 0.07, 1.20, C.chromeLight)
  k.box(0, 2.88, -0.52, 0.66, 0.07, 0.66, C.chrome)
  k.flat(0, 2.87, -0.52, 0.56, 0.02, 0.56, C.chromeDark)

  // Wall toiletry shelf on left wall with colorful bath bottles
  k.box(-1.54, 1.30, -0.76, 0.42, 0.07, 1.06, C.chromeLight)
  k.cyl(-1.54, 1.37, -1.04, 0.09, 0.34, C.tealSoft, 0.075)
  k.cyl(-1.54, 1.71, -1.04, 0.035, 0.08, C.white)
  k.cyl(-1.54, 1.37, -0.76, 0.085, 0.30, C.ochre, 0.07)
  k.cyl(-1.54, 1.67, -0.76, 0.035, 0.07, C.white)
  k.cyl(-1.54, 1.37, -0.48, 0.08, 0.24, C.ivory, 0.07)
}

// 19. btHinokiTub (2×2): 日式温润桧木泡澡桶、铜箍桶身、木踏凳、热气水面与木水瓢
function btHinokiTub(k: Kit) {
  // Hinoki cypress soaking tub positioned slightly back-left (cx=-0.24, cz=-0.34)
  const cx = -0.24
  const cz = -0.34
  const tw = 2.96
  const td = 2.66

  // Solid tub floor & submerged wooden bench along -Z interior
  k.box(cx, 0.04, cz, tw - 0.16, 0.18, td - 0.16, C.hinokiDark)
  k.box(cx, 0.22, cz - 0.82, tw - 0.42, 0.38, 0.68, C.hinokiAlt)

  // Vertical wooden stave walls (4 sides with alternating warm cypress plank tones)
  for (let i = 0; i < 8; i++) {
    const px = cx - tw / 2 + 0.185 + i * 0.37
    const col = i % 2 ? C.hinoki : C.hinokiAlt
    k.box(px, 0.04, cz - td / 2 + 0.09, 0.35, 1.14, 0.18, col)
    k.box(px, 0.04, cz + td / 2 - 0.09, 0.35, 1.14, 0.18, col)
  }
  for (let j = 0; j < 7; j++) {
    const pz = cz - td / 2 + 0.19 + j * 0.38
    const col = j % 2 ? C.hinokiAlt : C.hinoki
    k.box(cx - tw / 2 + 0.09, 0.04, pz, 0.18, 1.14, 0.36, col)
    k.box(cx + tw / 2 - 0.09, 0.04, pz, 0.18, 1.14, 0.36, col)
  }

  // Smooth Hinoki top rim collar
  k.box(cx, 1.16, cz - td / 2 + 0.11, tw + 0.04, 0.08, 0.24, C.hinoki)
  k.box(cx, 1.16, cz + td / 2 - 0.11, tw + 0.04, 0.08, 0.24, C.hinoki)
  k.box(cx - tw / 2 + 0.11, 1.16, cz, 0.24, 0.08, td + 0.04, C.hinoki)
  k.box(cx + tw / 2 - 0.11, 1.16, cz, 0.24, 0.08, td + 0.04, C.hinoki)

  // Two burnished copper hoops wrapping the tub body
  for (const hy of [0.34, 0.88]) {
    k.box(cx, hy, cz - td / 2 - 0.01, tw + 0.08, 0.07, 0.04, C.copper)
    k.box(cx, hy, cz + td / 2 + 0.01, tw + 0.08, 0.07, 0.04, C.copperLight)
    k.box(cx - tw / 2 - 0.01, hy, cz, 0.04, 0.07, td + 0.08, C.copper)
    k.box(cx + tw / 2 + 0.01, hy, cz, 0.04, 0.07, td + 0.08, C.copperLight)
  }

  // Warm steaming onsen water (k.water) + floating yuzu fruits + gentle steam wisps
  k.water.box(cx, 0.22, cz, tw - 0.38, 0.82, td - 0.38, C.waterOnsen)
  k.cyl(cx - 0.56, 1.00, cz + 0.24, 0.11, 0.09, C.ochre)
  k.cyl(cx - 0.30, 1.00, cz + 0.42, 0.09, 0.08, C.ochre)
  k.water.cyl(cx - 0.44, 1.18, cz - 0.14, 0.22, 0.34, C.white)
  k.water.cyl(cx + 0.36, 1.24, cz + 0.12, 0.18, 0.30, C.white)

  // Wooden bath ladle resting solidly across the front-right rim (z = +0.88, y = 1.24)
  k.box(cx + 1.24, 1.24, cz + 1.22, 0.54, 0.05, 0.08, C.hinokiDark, 0, 0, 0.12)
  k.cyl(cx + 0.92, 1.24, cz + 1.22, 0.16, 0.15, C.hinoki, 0.18)

  // Matching Hinoki wooden step stool in front (+Z)
  for (const sx of [-0.66, 0.34]) {
    k.box(sx, 0, 1.44, 0.12, 0.38, 0.58, C.hinokiDark)
  }
  for (const sz of [1.22, 1.44, 1.66]) {
    k.box(-0.16, 0.38, sz, 1.26, 0.07, 0.18, C.hinoki)
  }

  // Traditional small wooden bath bucket with copper band on right side
  k.cyl(1.52, 0, 0.56, 0.30, 0.38, C.hinoki, 0.34)
  k.cyl(1.52, 0.16, 0.56, 0.33, 0.05, C.copperLight)
  k.water.cyl(1.52, 0.26, 0.56, 0.27, 0.08, C.waterOnsen)
}

// 20. btSpaJacuzzi (2×2): 豪华嵌入式按摩大浴缸、大理石阶梯围台、多气泡水面与香薰蜡烛
function btSpaJacuzzi(k: Kit) {
  // Recessed dark plinth & Carrera marble deck surround
  k.box(0, 0, -0.22, 3.60, 0.10, 3.20, C.stoneDark)
  // Four marble perimeter surround walls forming recessed spa cavity
  k.box(0, 0.10, -1.62, 3.76, 0.92, 0.50, C.marble)
  k.box(0, 0.10, 1.18, 3.76, 0.92, 0.48, C.marble)
  k.box(-1.62, 0.10, -0.22, 0.52, 0.92, 2.34, C.marble)
  k.box(1.62, 0.10, -0.22, 0.52, 0.92, 2.34, C.marble)
  // Marble veins along deck edges
  k.flat(-0.84, 1.022, 1.18, 1.24, 0.008, 0.06, C.marbleVein, 0, 0, 0.22)
  k.flat(0.92, 1.022, -1.62, 1.12, 0.008, 0.06, C.marbleVein, 0, 0, -0.20)

  // Wide front marble entry step (z = +1.64)
  k.box(0, 0, 1.62, 2.52, 0.08, 0.48, C.stoneDark)
  k.box(0, 0.08, 1.64, 2.64, 0.40, 0.54, C.marble)

  // White acrylic spa basin floor, inner walls & dark-grey padded headrests
  k.box(0, 0.14, -0.22, 2.74, 0.14, 2.34, C.porcelainShade)
  for (const hx of [-0.74, 0.74]) {
    k.box(hx, 0.96, -1.42, 0.72, 0.16, 0.24, C.iron, 0, 0.22)
  }
  // Chrome deck-mounted waterfall faucet at center-back
  k.box(0, 1.02, -1.58, 0.48, 0.16, 0.24, C.chromeLight)
  k.box(0, 1.10, -1.36, 0.36, 0.06, 0.24, C.chrome)

  // Translucent turquoise jacuzzi water (k.water) + multi-bubble foam clusters
  k.water.box(0, 0.28, -0.22, 2.72, 0.66, 2.32, C.waterSpa)
  const bubbles: Array<[number, number, number]> = [
    [-0.92, -0.84, 0.18], [-0.72, -0.96, 0.13], [-1.04, -0.62, 0.12],
    [0.88, -0.82, 0.17], [1.04, -0.64, 0.12], [0.68, -0.94, 0.11],
    [-0.86, 0.54, 0.16], [-0.66, 0.64, 0.11], [0.84, 0.48, 0.18],
    [0.64, 0.62, 0.12], [0.06, -0.18, 0.14], [-0.14, -0.08, 0.10],
  ]
  for (const [bx, bz, br] of bubbles) {
    k.cyl(bx, 0.92, bz, br, 0.06, C.white)
  }

  // Scented spa candles on left & right front marble corners + rolled white towel
  for (const [cx, cz, ch, cc] of [
    [-1.60, 1.16, 0.28, C.cream],
    [-1.40, 1.00, 0.20, C.blush],
    [-1.66, 0.88, 0.16, C.apricotCream],
  ]) {
    k.cyl(cx, 1.02, cz, 0.085, ch, cc)
    k.cyl(cx, 1.02 + ch, cz, 0.028, 0.06, C.lampGold, 0.01)
  }
  cylZ(k, 1.60, 1.13, 0.92, 0.11, 0.56, C.white)
  cylZ(k, 1.44, 1.13, 0.92, 0.11, 0.56, C.ivory)
}

// ============================================================================
// BATHROOM — VANITIES & SINKS (5)
// ============================================================================

// 21. bnPedestalSink (1×1): 法式简约白色立柱陶瓷洗手盆、银色龙头与香皂盒
function bnPedestalSink(k: Kit) {
  // Stepped French porcelain plinth & fluted column pedestal
  k.box(0, 0, -0.20, 0.76, 0.12, 0.70, C.porcelainShade)
  k.box(0, 0.12, -0.20, 0.62, 0.10, 0.58, C.white)
  k.cyl(0, 0.22, -0.20, 0.24, 0.96, C.white, 0.28)
  k.cyl(0, 1.10, -0.20, 0.34, 0.12, C.porcelain)

  // Sculpted wide ceramic basin with recessed bowl & backsplash lip
  k.box(0, 1.20, -0.18, 1.48, 0.18, 1.12, C.porcelain)
  // Basin perimeter walls forming inner bowl
  k.box(0, 1.36, -0.60, 1.56, 0.14, 0.30, C.white)
  k.box(0, 1.36, 0.30, 1.56, 0.14, 0.16, C.white)
  k.box(-0.68, 1.36, -0.14, 0.20, 0.14, 0.76, C.white)
  k.box(0.68, 1.36, -0.14, 0.20, 0.14, 0.76, C.white)
  k.flat(0, 1.37, -0.10, 1.14, 0.02, 0.64, C.porcelainShade)
  k.cyl(0, 1.38, -0.12, 0.07, 0.02, C.chromeDark)
  // Low ceramic backsplash
  k.box(0, 1.48, -0.72, 1.54, 0.12, 0.08, C.white)

  // Chrome gooseneck faucet & dual cross knobs
  k.cyl(0, 1.48, -0.56, 0.045, 0.30, C.chromeLight)
  k.box(0, 1.74, -0.42, 0.06, 0.06, 0.32, C.chromeLight)
  k.cyl(0, 1.66, -0.28, 0.032, 0.10, C.chrome)
  for (const sx of [-0.24, 0.24]) {
    k.cyl(sx, 1.48, -0.56, 0.045, 0.10, C.chrome)
    k.box(sx, 1.56, -0.56, 0.12, 0.035, 0.035, C.chromeLight)
  }

  // Ceramic soap dish & pastel sage soap bar on right rim
  k.box(0.52, 1.50, -0.50, 0.30, 0.04, 0.22, C.ivory)
  k.box(0.52, 1.54, -0.50, 0.22, 0.06, 0.14, C.sageLight)
}

// 22. bnOakMirrorVanity (2×1, lamp): 原木洗漱柜 + 陶瓷台上盆 + 镜柜顶部暖光灯条（lamp.box）+ 漱口杯
function bnOakMirrorVanity(k: Kit, lamp: Kit) {
  // Oak legs & lower slatted shelf
  for (const sx of [-1.64, 1.64]) {
    for (const sz of [-0.82, 0.34]) {
      leg(k, sx, 0, sz, 0.24, C.oakDark, 0.075, 0.06)
    }
  }
  for (const sz of [-0.62, -0.24, 0.14]) {
    k.box(0, 0.24, sz, 3.36, 0.06, 0.26, C.oakLight)
  }
  // Folded cream towels on lower shelf
  k.box(0.92, 0.30, -0.20, 0.72, 0.16, 0.62, C.cream)
  k.box(0.92, 0.46, -0.20, 0.68, 0.14, 0.58, C.sageLight)

  // Oak vanity cabinet body (two wide drawers)
  k.box(0, 0.64, -0.24, 3.56, 0.66, 1.32, C.oak)
  k.box(0, 0.68, 0.42, 3.44, 0.26, 0.06, C.oakLight)
  k.box(0, 0.99, 0.42, 3.44, 0.26, 0.06, C.oakLight)
  k.flat(0, 0.95, 0.43, 3.44, 0.03, 0.04, C.oakDark)

  // White countertop + ceramic vessel basin on left-center
  k.box(0, 1.30, -0.24, 3.64, 0.09, 1.38, C.white)
  const vx = -0.54
  k.cyl(vx, 1.39, -0.16, 0.54, 0.28, C.white, 0.58)
  k.cyl(vx, 1.64, -0.16, 0.48, 0.04, C.porcelainShade)
  k.cyl(vx, 1.66, -0.16, 0.07, 0.03, C.chromeDark)
  // Tall chrome basin mixer behind vessel sink
  k.cyl(vx, 1.39, -0.76, 0.045, 0.48, C.chromeLight)
  k.box(vx, 1.82, -0.60, 0.06, 0.06, 0.34, C.chromeLight)

  // Rinse tumblers with tiny toothbrushes & soap dispenser on right counter
  k.cyl(0.84, 1.39, -0.32, 0.11, 0.22, C.tealSoft, 0.12)
  k.box(0.80, 1.56, -0.32, 0.03, 0.20, 0.03, C.white, 0.16)
  k.box(0.88, 1.56, -0.30, 0.03, 0.18, 0.03, C.terracottaLight, -0.14)
  k.cyl(1.16, 1.39, -0.36, 0.10, 0.20, C.cream, 0.11)
  k.cyl(1.46, 1.39, -0.44, 0.11, 0.24, C.ivory, 0.08)
  k.cyl(1.46, 1.63, -0.44, 0.03, 0.08, C.chrome)

  // Wall-mounted oak mirror cabinet (back at z = -0.96)
  k.box(0, 1.94, -0.82, 3.36, 1.08, 0.28, C.oak)
  framedMirror(k, 0, 1.98, -0.68, 3.24, 1.00, C.oakLight, 0.06, 0.04)

  // Overhead warm light strip mounted above mirror cabinet using lamp.box ONLY
  k.box(0, 3.04, -0.82, 3.28, 0.10, 0.24, C.oakDark)
  lamp.box(0, 3.02, -0.72, 3.12, 0.09, 0.14, C.lampWarm)
}

// 23. bnDoubleMarble (2×1, lamp): 双人大理石台面洗漱台 + 双台盆 + 宽幅金框镜 + 双侧壁灯（lamp.box）
function bnDoubleMarble(k: Kit, lamp: Kit) {
  // Champagne gold frame legs & lower rail
  for (const sx of [-1.74, 0, 1.74]) {
    for (const sz of [-0.82, 0.36]) {
      k.cyl(sx, 0, sz, 0.055, 0.18, C.brass)
    }
  }
  k.box(0, 0.14, -0.24, 3.68, 0.06, 1.32, C.brass)

  // Cream-white double vanity body with 4 cabinet doors & gold handles
  k.box(0, 0.20, -0.24, 3.74, 1.12, 1.36, C.ivory)
  for (const dx of [-1.36, -0.48, 0.48, 1.36]) {
    k.box(dx, 0.28, 0.44, 0.80, 0.96, 0.05, C.white)
    const hx = dx + (dx === -1.36 || dx === 0.48 ? 0.28 : -0.28)
    k.box(hx, 0.66, 0.48, 0.04, 0.28, 0.04, C.brassLight)
  }

  // Veined white marble countertop & backsplash
  k.box(0, 1.32, -0.24, 3.82, 0.12, 1.44, C.marble)
  k.box(0, 1.44, -0.90, 3.82, 0.18, 0.10, C.marble)
  k.flat(0, 1.442, 0.26, 2.20, 0.008, 0.05, C.marbleVein)

  // Dual symmetric basins + champagne gold faucets
  for (const sx of [-1.02, 1.02]) {
    k.box(sx, 1.42, -0.14, 1.16, 0.07, 0.86, C.white)
    k.flat(sx, 1.48, -0.14, 0.98, 0.02, 0.68, C.porcelainShade)
    k.cyl(sx, 1.49, -0.14, 0.06, 0.02, C.brassDark)
    // Gold faucet
    k.cyl(sx, 1.44, -0.72, 0.04, 0.28, C.brassLight)
    k.box(sx, 1.68, -0.58, 0.055, 0.055, 0.30, C.brassLight)
  }

  // Central gold tray with diffuser & folded white towel
  k.box(0, 1.44, -0.22, 0.56, 0.04, 0.42, C.brass)
  k.cyl(-0.12, 1.48, -0.26, 0.07, 0.18, C.ivory, 0.05)
  k.box(0.14, 1.48, -0.18, 0.22, 0.10, 0.26, C.white)

  // Wide gold-framed mirror above (back at z = -0.96)
  framedMirror(k, 0, 1.84, -0.92, 2.86, 1.22, C.brass, 0.08, 0.07)

  // Pair of warm wall sconces flanking left & right of the mirror using lamp.box ONLY
  for (const sx of [-1.66, 1.66]) {
    k.box(sx, 2.30, -0.93, 0.16, 0.34, 0.06, C.brass)
    k.box(sx, 2.44, -0.84, 0.06, 0.06, 0.16, C.brassDark)
    k.box(sx, 2.26, -0.78, 0.18, 0.06, 0.18, C.brass)
    lamp.box(sx, 2.32, -0.78, 0.16, 0.36, 0.16, C.lampWarm)
    k.box(sx, 2.68, -0.78, 0.18, 0.05, 0.18, C.brass)
  }
}

// 24. bnCeramicCabinet (1×1): 紧凑蓝灰漆面洗漱下柜 + 白色台下盆 + 毛巾挂环
function bnCeramicCabinet(k: Kit) {
  // Short tapered feet
  for (const sx of [-0.66, 0.66]) {
    for (const sz of [-0.80, 0.22]) {
      leg(k, sx, 0, sz, 0.16, C.slateBlueDark, 0.065, 0.052)
    }
  }
  // Compact slate-blue lacquered cabinet
  k.box(0, 0.16, -0.28, 1.54, 1.14, 1.22, C.slateBlue)
  for (const dx of [-0.36, 0.36]) {
    k.box(dx, 0.24, 0.34, 0.66, 0.96, 0.05, C.slateBlueDark)
    k.box(dx, 0.30, 0.37, 0.54, 0.84, 0.03, C.slateBlue)
    k.cyl(dx - Math.sign(dx) * 0.20, 0.82, 0.40, 0.04, 0.05, C.brassLight, 0.04, 0, Math.PI / 2)
  }

  // Glossy white ceramic countertop & recessed undermount basin
  k.box(0, 1.30, -0.28, 1.64, 0.12, 1.30, C.white)
  k.flat(0, 1.41, -0.18, 1.08, 0.025, 0.74, C.porcelainShade)
  k.cyl(0, 1.42, -0.18, 0.06, 0.02, C.chromeDark)
  // Chrome mixer faucet & soap pump
  k.cyl(0, 1.42, -0.72, 0.04, 0.26, C.chromeLight)
  k.box(0, 1.64, -0.58, 0.055, 0.055, 0.28, C.chromeLight)
  k.cyl(-0.56, 1.42, -0.68, 0.09, 0.22, C.ivory, 0.075)
  k.cyl(-0.56, 1.64, -0.68, 0.028, 0.06, C.chrome)

  // Side-mounted chrome towel ring & hanging cream hand towel on right flank (x <= 0.95)
  k.cyl(0.80, 1.00, -0.18, 0.05, 0.08, C.chrome, 0.05, Math.PI / 2, 0)
  k.box(0.86, 0.94, -0.18, 0.04, 0.14, 0.26, C.chromeLight)
  k.box(0.86, 0.48, -0.18, 0.08, 0.48, 0.32, C.cream)
  k.flat(0.905, 0.56, -0.18, 0.015, 0.06, 0.30, C.slateBlue)
}

// 25. bnBrassVintage (2×1, lamp): 深绿护墙风复古黄铜洗漱台 + 椭圆金镜 + 暖光灯（lamp.box）+ 黄铜龙头
function bnBrassVintage(k: Kit, lamp: Kit) {
  // Deep forest-emerald wainscoted back wall panel (back flush at z = -0.96)
  k.box(0, 0, -0.91, 3.74, 1.72, 0.10, C.emerald)
  for (let i = -5; i <= 5; i++) {
    k.flat(i * 0.32, 0.14, -0.855, 0.04, 1.46, 0.02, C.emeraldDark)
  }
  k.box(0, 1.70, -0.88, 3.80, 0.08, 0.16, C.emeraldDark)

  // Vintage tubular brass stand + lower slatted brass towel shelf
  for (const sx of [-1.58, 1.58]) {
    for (const sz of [-0.74, 0.36]) {
      k.cyl(sx, 0, sz, 0.055, 1.30, C.brass)
    }
  }
  for (const sz of [-0.52, -0.22, 0.08]) {
    k.box(0, 0.28, sz, 3.16, 0.045, 0.07, C.brassLight)
  }
  // Rolled emerald & cream towels on lower brass shelf
  cylZ(k, -0.86, 0.42, -0.22, 0.11, 0.72, C.cream)
  cylZ(k, -0.60, 0.42, -0.22, 0.11, 0.72, C.ivory)

  // Deep emerald upper apron drawers with brass cup pulls
  k.box(0, 0.78, -0.20, 3.24, 0.52, 1.24, C.emerald)
  for (const dx of [-0.78, 0.78]) {
    k.box(dx, 0.86, 0.42, 1.40, 0.36, 0.05, C.emeraldDark)
    k.box(dx, 1.02, 0.46, 0.24, 0.08, 0.05, C.brassLight)
  }

  // Cream marble counter + recessed oval porcelain sink + antique brass bridge faucet
  k.box(0, 1.30, -0.20, 3.48, 0.12, 1.38, C.marble)
  k.cyl(0, 1.40, -0.14, 0.62, 0.05, C.white)
  k.cyl(0, 1.43, -0.14, 0.52, 0.03, C.porcelainShade)
  // Antique brass bridge faucet
  for (const sx of [-0.26, 0.26]) {
    k.cyl(sx, 1.42, -0.68, 0.045, 0.24, C.brass)
    k.box(sx, 1.66, -0.68, 0.14, 0.035, 0.035, C.brassLight)
  }
  cylX(k, 0, 1.56, -0.68, 0.04, 0.52, C.brass)
  k.cyl(0, 1.56, -0.68, 0.04, 0.34, C.brassLight)
  k.box(0, 1.86, -0.52, 0.06, 0.06, 0.34, C.brassLight)
  k.cyl(0, 1.76, -0.36, 0.035, 0.12, C.brass)

  // Vertical oval antique brass mirror above faucet (y = 1.98..3.14, z = -0.90)
  k.box(0, 2.48, -0.90, 1.08, 0.18, 0.07, C.brass)
  cylZ(k, 0, 2.66, -0.90, 0.54, 0.07, C.brass)
  cylZ(k, 0, 2.48, -0.90, 0.54, 0.07, C.brass)
  k.flat(0, 2.48, -0.855, 0.92, 0.18, 0.02, C.mirror)
  cylZ(k, 0, 2.66, -0.855, 0.46, 0.02, C.mirror)
  cylZ(k, 0, 2.48, -0.855, 0.46, 0.02, C.mirror)
  k.flat(-0.12, 2.42, -0.842, 0.08, 0.52, 0.008, C.mirrorGlint, -0.45)

  // Flanking vintage brass warm-glow lanterns using lamp.box ONLY
  for (const sx of [-1.02, 1.02]) {
    cylZ(k, sx, 2.52, -0.93, 0.11, 0.06, C.brass)
    k.box(sx, 2.49, -0.82, 0.055, 0.055, 0.22, C.brassDark)
    k.box(sx, 2.36, -0.72, 0.22, 0.05, 0.22, C.brass)
    lamp.box(sx, 2.41, -0.72, 0.20, 0.26, 0.20, C.lampWarm)
    k.box(sx, 2.67, -0.72, 0.24, 0.05, 0.24, C.brassLight)
  }
}

// ============================================================================
// TOILET — TOILETS (5)
// ============================================================================

// 26. tfClassicWhite (1×1): 白色经典分体水箱坐便器 + 盖板 + 侧边纸巾筒
function tfClassicWhite(k: Kit) {
  const tx = -0.14
  // Ceramic pedestal base & curved bowl
  k.cyl(tx, 0, -0.02, 0.30, 0.44, C.porcelainShade, 0.34)
  k.cyl(tx, 0.38, 0.14, 0.36, 0.38, C.white, 0.42)
  k.box(tx, 0.38, -0.22, 0.76, 0.38, 0.56, C.white)
  // Distinct seat ring & closed lid
  k.cyl(tx, 0.76, 0.14, 0.42, 0.05, C.porcelain)
  k.box(tx, 0.76, -0.14, 0.78, 0.05, 0.42, C.porcelain)
  k.cyl(tx, 0.81, 0.14, 0.39, 0.05, C.white)
  k.box(tx, 0.81, -0.12, 0.74, 0.05, 0.38, C.white)
  k.box(tx, 0.80, -0.34, 0.42, 0.06, 0.08, C.chrome)

  // Separate rear cistern tank + chrome flush lever
  k.box(tx, 0.76, -0.62, 0.90, 0.74, 0.42, C.white)
  k.box(tx, 1.50, -0.62, 0.96, 0.08, 0.48, C.porcelain)
  k.box(tx - 0.50, 1.36, -0.58, 0.14, 0.05, 0.05, C.chromeLight)

  // Side freestanding chrome toilet-paper holder (x = +0.66)
  k.cyl(0.66, 0, -0.16, 0.20, 0.05, C.chrome)
  k.cyl(0.66, 0.05, -0.16, 0.036, 1.06, C.chromeLight)
  cylX(k, 0.66, 1.06, -0.16, 0.028, 0.34, C.chrome)
  cylX(k, 0.66, 1.06, -0.16, 0.14, 0.24, C.white)
  cylX(k, 0.66, 1.06, -0.16, 0.045, 0.25, C.oakDark)
  k.flat(0.66, 0.82, -0.02, 0.22, 0.24, 0.02, C.ivory)
}

// 27. tfSmartBidet (1×1): 现代流线型一体无水箱智能马桶 + 侧边操作面板与蓝光指示
function tfSmartBidet(k: Kit) {
  // Smooth skirted tankless one-piece body
  k.box(0, 0, -0.34, 0.90, 0.80, 0.86, C.white)
  k.cyl(0, 0, 0.22, 0.44, 0.80, C.white)
  // Soft subtle nightlight blue strip under front skirt
  k.flat(0, 0.04, 0.65, 0.44, 0.04, 0.03, C.ledBlue)

  // Contoured sleek smart lid & raised rear electronic module
  k.cyl(0, 0.80, 0.22, 0.43, 0.08, C.porcelain)
  k.box(0, 0.80, -0.22, 0.88, 0.09, 0.72, C.porcelain)
  k.box(0, 0.86, -0.58, 0.90, 0.13, 0.40, C.white)
  // Brushed silver rear electronic accent bar
  k.flat(0, 0.97, -0.58, 0.86, 0.03, 0.14, C.chromeLight)

  // Right-side integrated smart bidet control panel with indicator LEDs
  k.box(0.55, 0.74, -0.24, 0.24, 0.08, 0.56, C.porcelain)
  k.flat(0.57, 0.82, -0.24, 0.16, 0.015, 0.46, C.iron)
  k.flat(0.57, 0.835, -0.38, 0.09, 0.015, 0.09, C.ledBlue)
  k.flat(0.57, 0.835, -0.24, 0.09, 0.015, 0.09, C.terracottaLight)
  k.flat(0.57, 0.835, -0.10, 0.09, 0.015, 0.09, C.chromeLight)
  // Front-right blue status indicator LED
  k.flat(0.36, 0.88, -0.38, 0.12, 0.03, 0.03, C.ledBlue)
}

// 28. tfVintageHighTank (1×1): 复古英伦高位挂墙水箱马桶 + 黄铜拉链长冲水管 + 木质马桶圈
function tfVintageHighTank(k: Kit) {
  // Molded classic white porcelain pedestal & bowl
  k.cyl(0, 0, 0.08, 0.34, 0.12, C.porcelainShade)
  k.cyl(0, 0.12, 0.08, 0.26, 0.34, C.white, 0.32)
  k.cyl(0, 0.42, 0.18, 0.36, 0.34, C.white, 0.42)
  k.box(0, 0.42, -0.18, 0.74, 0.34, 0.52, C.white)

  // Rich mahogany wooden toilet seat & lid with brass hinges
  k.cyl(0, 0.76, 0.18, 0.43, 0.06, C.mahogany)
  k.box(0, 0.76, -0.12, 0.78, 0.06, 0.42, C.mahogany)
  k.cyl(0, 0.82, 0.18, 0.39, 0.06, C.walnutLight)
  k.box(0, 0.82, -0.10, 0.72, 0.06, 0.38, C.walnutLight)
  k.box(0, 0.82, -0.32, 0.42, 0.06, 0.08, C.brassLight)

  // High wall-mounted Victorian cistern tank (back flush at z = -0.96, y = 2.46..3.11)
  k.box(0, 2.48, -0.68, 1.14, 0.54, 0.56, C.walnut)
  k.box(0, 2.56, -0.39, 0.96, 0.38, 0.04, C.mahogany)
  k.box(0, 3.02, -0.65, 1.24, 0.09, 0.62, C.walnutLight)
  // Pair of brass wall-support brackets beneath high tank
  for (const sx of [-0.42, 0.42]) {
    k.box(sx, 2.18, -0.91, 0.08, 0.32, 0.08, C.brass)
    k.box(sx, 2.34, -0.74, 0.07, 0.08, 0.38, C.brass, 0, -0.58)
  }

  // Long brass flush downpipe connecting tank to rear of bowl
  k.cyl(0, 0.62, -0.68, 0.055, 1.88, C.brassLight)
  k.box(0, 0.60, -0.52, 0.11, 0.11, 0.36, C.brass)
  // Brass wall pipe clips
  for (const py of [1.26, 1.88]) {
    k.box(0, py, -0.82, 0.14, 0.06, 0.28, C.brassDark)
  }

  // Brass pull-chain & porcelain teardrop pull handle on right side
  k.box(0.56, 2.66, -0.58, 0.16, 0.05, 0.05, C.brass)
  k.cyl(0.60, 1.38, -0.58, 0.02, 1.30, C.brassLight)
  k.cyl(0.60, 1.20, -0.58, 0.06, 0.18, C.white, 0.045)
}

// 29. tfWallHung (1×1): 极简隐蔽假墙水箱 + 悬空壁挂坐便器 + 银色双按冲水板
function tfWallHung(k: Kit) {
  // Half-height concealed-cistern false wall (back flush at z = -0.96)
  k.box(0, 0, -0.70, 1.88, 2.04, 0.52, C.ivory)
  for (let row = 0; row < 4; row++) {
    k.flat(0, 0.44 + row * 0.44, -0.435, 1.84, 0.02, 0.015, C.marbleVein)
  }
  // Warm oak top ledge on false wall (back flush at z = -0.96) + tiny vase & folded cloth
  k.box(0, 2.04, -0.67, 1.92, 0.09, 0.58, C.oakLight)
  k.cyl(-0.56, 2.13, -0.68, 0.11, 0.22, C.sage, 0.08)
  k.box(0.44, 2.13, -0.66, 0.42, 0.10, 0.32, C.white)

  // Brushed silver dual-flush actuator plate on false wall
  k.box(0, 1.44, -0.44, 0.54, 0.32, 0.04, C.chrome)
  k.flat(-0.08, 1.50, -0.415, 0.22, 0.20, 0.02, C.chromeLight)
  k.flat(0.14, 1.50, -0.415, 0.12, 0.20, 0.02, C.chromeLight)

  // Cantilevered floating wall-hung porcelain bowl (clear gap y = 0..0.32 below!)
  k.box(0, 0.32, -0.18, 0.82, 0.46, 0.56, C.white)
  k.cyl(0, 0.32, 0.18, 0.40, 0.46, C.white)
  // Ultra-slim flat soft-close seat & lid
  k.box(0, 0.78, -0.14, 0.80, 0.06, 0.52, C.porcelain)
  k.cyl(0, 0.78, 0.18, 0.39, 0.06, C.porcelain)
}

// 30. tfCreamRound (1×1): 奶油杏色圆润胶囊造型坐便器 + 柔和弧顶水箱
function tfCreamRound(k: Kit) {
  // Soft rounded capsule pedestal & plump cream-apricot bowl
  k.cyl(0, 0, 0.04, 0.38, 0.36, C.apricotShade, 0.44)
  k.cyl(0, 0.34, 0.14, 0.46, 0.42, C.apricotCream)
  k.box(0, 0.34, -0.22, 0.88, 0.42, 0.54, C.apricotCream)

  // Soft rounded pale-ivory capsule lid
  k.cyl(0, 0.76, 0.14, 0.44, 0.08, C.ivory)
  k.box(0, 0.76, -0.12, 0.82, 0.08, 0.38, C.ivory)

  // Domed curved-top cream cistern tank
  k.box(0, 0.68, -0.58, 0.68, 0.74, 0.46, C.apricotCream)
  k.cyl(-0.34, 0.68, -0.58, 0.23, 0.74, C.apricotCream)
  k.cyl(0.34, 0.68, -0.58, 0.23, 0.74, C.apricotCream)
  // Soft curved dome crest across top of tank
  cylX(k, 0, 1.42, -0.58, 0.21, 0.74, C.apricotCream)
  k.cyl(-0.34, 1.38, -0.58, 0.21, 0.12, C.apricotCream, 0.16)
  k.cyl(0.34, 1.38, -0.58, 0.21, 0.12, C.apricotCream, 0.16)
  // Champagne gold dual-press round button on crest
  k.cyl(0, 1.59, -0.58, 0.10, 0.06, C.brassLight)
  k.flat(0, 1.65, -0.58, 0.02, 0.015, 0.16, C.brassDark)
}

// ============================================================================
// TOILET — STORAGE CABINETS & ORGANIZERS (5)
// ============================================================================

// 31. tsSlimRack (1×1): 窄缝多层白木收纳架 + 叠放卷纸、洁厕液与小香薰
function tsSlimRack(k: Kit) {
  // Four tiny dark caster wheels at y = 0..0.12
  for (const sx of [-0.38, 0.38]) {
    for (const sz of [-0.62, 0.62]) {
      k.cyl(sx, 0, sz, 0.055, 0.10, C.iron)
    }
  }
  // Slender white wood vertical corner posts
  for (const sx of [-0.42, 0.42]) {
    for (const sz of [-0.68, 0.68]) {
      k.box(sx, 0.10, sz, 0.08, 2.08, 0.08, C.white)
    }
  }
  // 4 pale-oak shelves with slim white side guard rails
  for (const sy of [0.12, 0.70, 1.28, 1.86]) {
    k.box(0, sy, 0, 0.84, 0.06, 1.38, C.oakLight)
    for (const sx of [-0.42, 0.42]) {
      k.box(sx, sy + 0.16, 0, 0.05, 0.05, 1.36, C.white)
    }
  }
  k.box(0, 2.14, 0, 0.90, 0.05, 1.44, C.white)

  // Tier 1 (bottom): toilet cleaner bottles & brush cup
  k.cyl(-0.14, 0.18, 0.34, 0.11, 0.36, C.slateBlue, 0.06)
  k.box(-0.14, 0.52, 0.38, 0.06, 0.09, 0.10, C.white, 0, 0.35)
  k.cyl(0.16, 0.18, 0.24, 0.10, 0.32, C.tealSoft, 0.06)
  k.cyl(0, 0.18, -0.34, 0.14, 0.28, C.porcelain)
  k.cyl(0, 0.44, -0.34, 0.025, 0.22, C.chrome)

  // Tier 2: stacked toilet paper rolls
  for (const [rx, ry, rz] of [
    [-0.18, 0.76, -0.30], [0.18, 0.76, -0.30],
    [-0.18, 0.76, 0.28], [0.18, 0.76, 0.28],
    [0, 1.00, 0.02],
  ]) {
    k.cyl(rx, ry, rz, 0.15, 0.24, C.white)
    k.cyl(rx, ry + 0.23, rz, 0.05, 0.02, C.oakDark)
  }

  // Tier 3: woven basket with rolled sage towels
  k.box(0, 1.34, 0, 0.70, 0.32, 1.14, C.linenDark)
  cylX(k, 0, 1.66, -0.24, 0.11, 0.56, C.sageLight)
  cylX(k, 0, 1.66, 0.24, 0.11, 0.56, C.cream)

  // Tier 4 (top): amber reed diffuser & mini ceramic jar
  k.cyl(-0.08, 1.92, 0.24, 0.12, 0.20, C.oakDark, 0.08)
  for (const [rx, rz] of [[-0.22, 0.12], [0.18, -0.18], [0.06, 0.24]]) {
    k.cyl(-0.08, 2.08, 0.24, 0.014, 0.26, C.oakLight, 0.014, rx, rz)
  }
  k.cyl(0.08, 1.92, -0.32, 0.14, 0.18, C.ivory)
  k.cyl(0.08, 2.10, -0.32, 0.12, 0.04, C.oak)
}

// 32. tsMirrorWallCab (1×1, wall): 壁挂镜面卫浴吊柜（悬于 y=1.8..3.1，背面紧贴 z=-0.96）+ 底部毛巾杆
function tsMirrorWallCab(k: Kit) {
  // Upper closed cabinet suspended at y = 2.30..3.10, back flush at z = -0.96 (front at -0.44)
  k.box(0, 2.30, -0.70, 1.56, 0.76, 0.52, C.white)
  // Warm oak top cap (back flush at z = -0.96) & full-height oak side frames
  k.box(0, 3.04, -0.69, 1.60, 0.06, 0.54, C.oakLight)
  k.box(-0.76, 2.04, -0.70, 0.06, 1.00, 0.52, C.oakLight)
  k.box(0.76, 2.04, -0.70, 0.06, 1.00, 0.52, C.oakLight)

  // Genuine open lower niche shelf (y = 2.04..2.30) with visible toiletry bottles
  k.box(0, 2.04, -0.70, 1.50, 0.05, 0.52, C.white)
  k.box(0, 2.09, -0.92, 1.48, 0.21, 0.08, C.ivory)
  k.cyl(-0.42, 2.09, -0.64, 0.075, 0.16, C.tealSoft, 0.06)
  k.cyl(0.36, 2.09, -0.64, 0.08, 0.14, C.cream)

  // Twin front mirror doors (y = 2.30..3.02)
  for (const sx of [-0.37, 0.37]) {
    framedMirror(k, sx, 2.30, -0.44, 0.72, 0.72, C.chromeLight, 0.035, 0.04)
  }
  // Tiny chrome bottom door pulls
  for (const sx of [-0.08, 0.08]) {
    k.box(sx, 2.32, -0.40, 0.08, 0.03, 0.04, C.chrome)
  }

  // Integrated bottom chrome towel bar & draped towel strictly within y = 1.80..2.04
  for (const sx of [-0.56, 0.56]) {
    k.cyl(sx, 1.88, -0.64, 0.028, 0.16, C.chrome)
  }
  cylX(k, 0, 1.89, -0.64, 0.03, 1.24, C.chromeLight)
  // Neatly folded sky-teal hand towel over towel bar (bottom y = 1.80)
  k.box(0, 1.80, -0.64, 0.64, 0.13, 0.12, C.tealSoft)
  k.flat(0, 1.82, -0.575, 0.64, 0.03, 0.015, C.white)
}

// 33. tsLaundryHamper (1×1): 原木框架布艺脏衣篮柜 + 顶部台面与叠好毛巾
function tsLaundryHamper(k: Kit) {
  // Warm oak frame posts & horizontal rails
  for (const sx of [-0.72, 0.72]) {
    for (const sz of [-0.56, 0.56]) {
      k.box(sx, 0, sz, 0.11, 1.36, 0.11, C.oak)
    }
    // Side slats
    for (const sy of [0.18, 0.66, 1.14]) {
      k.box(sx, sy, 0, 0.08, 0.08, 1.08, C.oakDark)
    }
  }
  for (const sz of [-0.56, 0.56]) {
    k.box(0, 0.14, sz, 1.44, 0.08, 0.09, C.oakDark)
    k.box(0, 1.24, sz, 1.44, 0.08, 0.09, C.oakDark)
  }

  // Removable woven linen fabric laundry basket inside frame
  k.box(0, 0.22, 0.02, 1.26, 0.96, 1.02, C.linen)
  k.box(0, 1.12, 0.02, 1.30, 0.10, 1.06, C.linenDark)
  // Leather pull handle on front of hamper
  k.box(0, 0.88, 0.54, 0.34, 0.08, 0.05, C.walnutLight)
  // Subtle hint of soft laundry cloth inside top rim
  k.box(-0.22, 1.18, 0.04, 0.48, 0.09, 0.58, C.slateBlue, 0.06)
  k.box(0.24, 1.18, -0.06, 0.44, 0.08, 0.52, C.blush, -0.05)

  // Solid oak tabletop + neat stack of 3 folded plush towels
  k.box(0, 1.34, 0, 1.64, 0.10, 1.32, C.oakLight)
  k.box(-0.10, 1.44, -0.02, 0.96, 0.14, 0.76, C.cream)
  k.box(-0.08, 1.58, -0.02, 0.92, 0.13, 0.72, C.sageLight)
  k.box(-0.06, 1.71, -0.02, 0.84, 0.12, 0.66, C.terracottaLight)
  // Small soap/lavender jar beside folded towels
  k.cyl(0.56, 1.44, 0.12, 0.12, 0.18, C.white)
  k.cyl(0.56, 1.62, 0.12, 0.10, 0.04, C.oak)
}

// 34. tsTowelWarmer (1×1, wall): 壁挂式金色/铬色多横杆电热毛巾烘热架（悬于 y=1.5..2.9，背面贴 z=-0.96）+ 挂放彩色毛巾
function tsTowelWarmer(k: Kit) {
  // Four wall mounting brackets flush at z = -0.96 (strictly inside y = 1.50..2.90)
  for (const sx of [-0.64, 0.64]) {
    for (const sy of [1.66, 2.74]) {
      cylZ(k, sx, sy, -0.94, 0.075, 0.04, C.brassDark)
      cylZ(k, sx, sy, -0.80, 0.036, 0.28, C.brass)
    }
    // Vertical brushed-gold side manifold rails
    k.cyl(sx, 1.54, -0.66, 0.052, 1.34, C.brassLight)
  }
  // Compact bottom-right thermostat control module with amber power pip
  k.box(0.64, 1.50, -0.66, 0.15, 0.16, 0.14, C.brassDark)
  k.flat(0.64, 1.56, -0.585, 0.05, 0.04, 0.02, C.terracottaLight)

  // Seven heated horizontal crossbars
  for (let i = 0; i < 7; i++) {
    const ry = 1.68 + i * 0.18
    cylX(k, 0, ry, -0.66, 0.034, 1.28, C.brassLight)
  }

  // Upper colorful coral-terracotta towel draped over 6th bar (y = 2.58, hanging to 2.08)
  k.box(-0.18, 2.54, -0.66, 0.68, 0.09, 0.18, C.terracottaLight)
  k.box(-0.18, 2.08, -0.59, 0.68, 0.48, 0.06, C.terracottaLight)
  k.box(-0.18, 2.16, -0.73, 0.68, 0.40, 0.05, C.terracotta)
  k.flat(-0.18, 2.16, -0.555, 0.68, 0.06, 0.015, C.cream)

  // Lower colorful teal-sage towel draped over 3rd bar (y = 2.04, hanging to 1.54)
  k.box(0.20, 2.00, -0.66, 0.64, 0.09, 0.18, C.tealSoft)
  k.box(0.20, 1.54, -0.59, 0.64, 0.48, 0.06, C.tealSoft)
  k.box(0.20, 1.62, -0.73, 0.64, 0.40, 0.05, C.sageDark)
  k.flat(0.20, 1.62, -0.555, 0.64, 0.06, 0.015, C.ivory)
}

// 35. tsCleanCloset (1×1): 立式百叶清洁工具储物柜 + 露出的拖把杆/刷具收纳格
function tsCleanCloset(k: Kit) {
  // Base plinth & tall utility cabinet shell (z = -0.90..+0.36)
  k.box(0, 0, -0.28, 1.62, 0.14, 1.22, C.stoneDark)
  k.box(0, 0.14, -0.84, 1.66, 2.82, 0.12, C.ivory)
  k.box(-0.78, 0.14, -0.26, 0.10, 2.82, 1.24, C.ivory)
  k.box(0.78, 0.14, -0.26, 0.10, 2.82, 1.24, C.ivory)
  k.box(0.22, 0.14, -0.28, 0.08, 2.82, 1.18, C.creamDark)
  // Floor & top crown oak cap
  k.box(0, 0.14, -0.26, 1.60, 0.08, 1.22, C.creamDark)
  k.box(0, 2.96, -0.24, 1.74, 0.11, 1.32, C.oakLight)

  // Left louvered/shuttered door (x = -0.74..+0.18)
  k.box(-0.28, 0.22, 0.30, 0.92, 2.70, 0.07, C.white)
  // Horizontal louver slats recessed across door face
  for (let i = 0; i < 12; i++) {
    const ly = 0.40 + i * 0.20
    k.box(-0.28, ly, 0.34, 0.72, 0.09, 0.04, C.cream, 0, 0.28)
  }
  // Vertical brass cabinet handle
  k.box(0.10, 1.44, 0.37, 0.045, 0.34, 0.05, C.brass)

  // Right open cleaning-tool bay (x = +0.26..+0.74)
  // Upper shelf with detergent box & sponge
  k.box(0.50, 2.42, -0.28, 0.48, 0.06, 1.08, C.oakLight)
  k.box(0.46, 2.48, -0.18, 0.30, 0.34, 0.26, C.slateBlue)
  k.box(0.56, 2.48, 0.14, 0.18, 0.10, 0.18, C.ochre)

  // Blue bucket & spray bottle at floor of open bay
  k.cyl(0.50, 0.22, -0.44, 0.19, 0.34, C.slateBlue, 0.22)
  k.cyl(0.50, 0.22, 0.12, 0.08, 0.26, C.ochre, 0.06)
  k.box(0.50, 0.48, 0.16, 0.05, 0.07, 0.12, C.white)

  // Long wooden mop handle & fluffy cotton mop head visible in open bay
  k.cyl(0.38, 0.36, -0.02, 0.036, 2.02, C.oak, 0.036, -0.05, 0.04)
  k.cyl(0.35, 0.22, 0.04, 0.14, 0.20, C.cream, 0.08)
  // Scrub broom / brush beside mop clipped to wall hook rail
  k.box(0.50, 1.76, -0.74, 0.44, 0.08, 0.06, C.oakDark)
  k.cyl(0.62, 0.44, -0.12, 0.03, 1.88, C.tealSoft, 0.03, 0.04, -0.03)
  k.box(0.64, 0.22, -0.14, 0.14, 0.22, 0.32, C.oakDark)
}

export const furniturePart2: Readonly<Record<string, FurnitureBuilder>> = {
  // Living — Sofas (5)
  lsCreamLoveseat,
  lsCaramelLeather,
  lsSageSectional,
  lsVelvetChaise,
  lsGreyArmchair,

  // Living — Coffee Tables & TV Consoles (5)
  ltOakCoffee,
  ltMarbleOval,
  ltMinimalTv,
  ltFireplaceTv,
  ltVinylConsole,

  // Living — Rugs & Plants (5)
  ldGeoRug,
  ldPersianRug,
  ldRoundPlushRug,
  ldFiddleFig,
  ldMonsteraPot,

  // Bathroom — Tubs & Showers (5)
  btFreeTub,
  btClawfootTub,
  btGlassShower,
  btHinokiTub,
  btSpaJacuzzi,

  // Bathroom — Vanities (5)
  bnPedestalSink,
  bnOakMirrorVanity,
  bnDoubleMarble,
  bnCeramicCabinet,
  bnBrassVintage,

  // Toilet — Toilets (5)
  tfClassicWhite,
  tfSmartBidet,
  tfVintageHighTank,
  tfWallHung,
  tfCreamRound,

  // Toilet — Storage Cabinets & Organizers (5)
  tsSlimRack,
  tsMirrorWallCab,
  tsLaundryHamper,
  tsTowelWarmer,
  tsCleanCloset,
}
