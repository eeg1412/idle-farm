import type { Kit } from '../bricks'
import type { FurnitureBuilder, FurniturePart } from './furniture-part3'

// High-saturation LEGO ABS palette harmonized with harbor buildings, park-leisure & line-parts.
const C = {
  // Whites, creams & stone
  white: 0xfffef4,
  porcelain: 0xf7fbff,
  porcelainShade: 0xdce6f0,
  ivory: 0xfff8e6,
  cream: 0xfff5dc,
  creamDark: 0xf2dfc0,
  apricotCream: 0xffebd0,
  apricotShade: 0xf2cfa0,
  marble: 0xfffdf8,
  marbleVein: 0xd0d9e3,
  stone: 0xb8c2cc,
  stoneDark: 0x6f7d8c,
  trayGrey: 0xd2dce6,
  trayRim: 0xebf1f7,

  // Woods
  oakLight: 0xf2b563,
  oak: 0xe89f50,
  oakDark: 0xc47832,
  hinoki: 0xf7c678,
  hinokiAlt: 0xeba954,
  hinokiDark: 0xd48b3b,
  walnut: 0x8f4824,
  walnutLight: 0xb56232,
  walnutDark: 0x753522,
  mahogany: 0x8a341e,

  // Fabrics & leathers
  caramel: 0xd46a24,
  caramelLight: 0xeb8438,
  caramelDark: 0xa64b14,
  caramelDeep: 0x78320c,
  sage: 0x3b8f65,
  sageLight: 0x58b585,
  sageDark: 0x266e4c,
  matcha: 0x59af29,
  terracotta: 0xef5943,
  terracottaLight: 0xff755e,
  ochre: 0xffb824,
  royalBlue: 0x1269ce,
  royalBlueLight: 0x2b85eb,
  royalBlueDark: 0x0d4c9c,
  warmGrey: 0x8894a2,
  warmGreyLight: 0xa8b4c2,
  warmGreyDark: 0x5c6878,
  slateBlue: 0x389bd8,
  slateBlueDark: 0x2272ab,
  slateGrey: 0x47576b,
  tealSoft: 0x28b8a4,
  emerald: 0x009878,
  emeraldDark: 0x006e58,
  burgundy: 0xb5243c,
  burgundyDark: 0x851629,
  navy: 0x18385a,
  linen: 0xf5e8cd,
  linenDark: 0xe0cda8,
  blush: 0xff8fab,

  // Metals & darks
  chrome: 0xdce4ec,
  chromeLight: 0xf2f7fa,
  chromeDark: 0x8f9dad,
  brass: 0xffc434,
  brassLight: 0xffd65c,
  brassDark: 0xd99b1e,
  copper: 0xd96832,
  copperLight: 0xf08548,
  iron: 0x243040,
  screen: 0x1c2b3d,
  screenDark: 0x14202e,
  screenGlint: 0x4a6b8c,
  mirror: 0xa8e0fa,
  mirrorGlint: 0xf2fbff,

  // Plants & water & accents
  soil: 0x6b3e24,
  bark: 0x854927,
  leaf: 0x3b9e42,
  leafLight: 0x59bf42,
  leafDark: 0x227834,
  waterBlue: 0x38b6f2,
  waterSpa: 0x28c7f5,
  waterOnsen: 0x5cdcf2,
  glassTint: 0x8cd8fa,
  ledBlue: 0x29c4ff,
  ledGreen: 0x34e07c,

  // Warm lamp glow colors (for lamp.box only)
  lampWarm: 0xfff0b8,
  lampGold: 0xffd24c,
  lampAmber: 0xff9829,
  lampFlame: 0xff5c1c,
} as const

// Horizontal cylinder centered at (x, cy, z) with axis along X.
function cylX(k: Kit, x: number, cy: number, z: number, r: number, len: number, c: number) {
  k.cyl(x, cy - len / 2, z, r, len, c, r, Math.PI / 2, 0)
}

// Horizontal cylinder centered at (x, cy, z) with axis along Z.
function cylZ(k: Kit, x: number, cy: number, z: number, r: number, len: number, c: number) {
  k.cyl(x, cy - len / 2, z, r, len, c, r, 0, Math.PI / 2)
}

// Chunky LEGO-style framed mirror panel with thick bevel border and crisp glossy glints.
// Centered in Z at `z`, occupying [z - depth / 2, z + depth / 2 + 0.05].
function framedMirror(
  k: Kit,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  frameC: number,
  border = 0.12,
  depth = 0.12,
) {
  k.box(x, y, z, w, h, depth, frameC)
  const iw = w - border * 2
  const ih = h - border * 2
  k.box(x, y + border, z + depth / 2 + 0.01, iw, ih, 0.05, C.mirror)
  const gx = x - iw * 0.16
  const gy = y + border + ih * 0.30
  k.box(gx, gy, z + depth / 2 + 0.03, 0.10, ih * 0.46, 0.03, C.mirrorGlint, -0.45)
  k.box(gx + 0.20, gy - 0.08, z + depth / 2 + 0.03, 0.06, ih * 0.34, 0.03, C.mirrorGlint, -0.45)
}

// ============================================================================
// LIVING ROOM — SOFAS (5)
// ============================================================================

// 1. lsCreamLoveseat (2×1): LEGO 积木风米白布艺双人沙发、粗短圆木脚、厚实双座垫、翡翠绿/珊瑚橙抱枕
function lsCreamLoveseat(k: Kit) {
  // Chunky short oak cylindrical feet (r = 0.14, h = 0.28).
  for (const sx of [-1.52, 1.52]) {
    for (const sz of [-0.62, 0.58]) {
      k.cyl(sx, 0, sz, 0.14, 0.28, C.oakDark, 0.14)
    }
  }
  // Thick oak trim base & upholstered lower deck.
  k.box(0, 0.26, -0.01, 3.52, 0.18, 1.54, C.oak)
  k.box(0, 0.42, -0.005, 3.60, 0.26, 1.59, C.creamDark)

  // Two thick milk-white seat cushions (top y = 1.02).
  for (const sx of [-0.72, 0.72]) {
    k.box(sx, 0.66, 0.08, 1.40, 0.34, 1.38, C.white)
    k.box(sx, 0.94, 0.08, 1.30, 0.08, 1.28, C.ivory)
  }

  // Thick rounded brick-block armrests on left & right.
  for (const sx of [-1.64, 1.64]) {
    k.box(sx, 0.42, -0.005, 0.48, 0.78, 1.63, C.cream)
    cylZ(k, sx, 1.20, -0.005, 0.24, 1.67, C.white)
  }

  // Chunky backrest frame & plump angled back cushions (overall height 1.92).
  k.box(0, 0.42, -0.66, 3.44, 1.30, 0.40, C.creamDark)
  cylX(k, 0, 1.72, -0.66, 0.20, 3.48, C.cream)
  for (const sx of [-0.72, 0.72]) {
    k.box(sx, 0.96, -0.40, 1.38, 0.88, 0.34, C.white, 0, -0.14)
  }

  // Two high-saturation emerald-green & coral-orange chunky throw pillows.
  k.box(-1.14, 1.00, -0.14, 0.56, 0.50, 0.22, C.emerald, -0.16, -0.22, 0.34)
  k.box(-1.14, 1.16, -0.06, 0.12, 0.12, 0.12, C.brass, -0.16, -0.22, 0.34)
  k.box(1.14, 1.00, -0.14, 0.56, 0.50, 0.22, C.terracotta, 0.16, -0.22, -0.34)
  k.box(1.14, 1.16, -0.06, 0.12, 0.12, 0.12, C.white, 0.16, -0.22, -0.34)
}

// 2. lsCaramelLeather (3×1): LEGO 积木风焦糖真皮三人沙发、厚实方扶手、拉扣高靠背、粗金属底脚与撞色抱枕
function lsCaramelLeather(k: Kit) {
  // Chunky dark-iron cylindrical feet (r = 0.11, h = 0.28) & solid iron rail base.
  for (const sx of [-2.54, 0, 2.54]) {
    for (const sz of [-0.62, 0.58]) {
      k.cyl(sx, 0, sz, 0.11, 0.28, C.iron, 0.11)
    }
  }
  k.box(0, 0.24, -0.02, 5.44, 0.14, 1.56, C.iron)

  // Thick deep-caramel upholstered lower deck.
  k.box(0, 0.36, -0.02, 5.58, 0.28, 1.62, C.caramelDark)

  // Three plump caramel leather seat cushions (top y = 1.04).
  for (const sx of [-1.54, 0, 1.54]) {
    k.box(sx, 0.64, 0.08, 1.48, 0.36, 1.38, C.caramelLight)
    k.box(sx, 0.96, 0.08, 1.38, 0.08, 1.28, C.caramel)
  }

  // Thick blocky leather armrests (width 0.56) with bold piping trim.
  for (const sx of [-2.56, 2.56]) {
    k.box(sx, 0.36, -0.02, 0.56, 0.90, 1.66, C.caramel)
    k.box(sx, 1.22, -0.02, 0.58, 0.16, 1.68, C.caramelLight)
    k.box(sx, 0.44, 0.81, 0.44, 0.76, 0.08, C.caramelDeep)
  }

  // Tall caramel leather backrest with chunky top roll (top y = 2.06) & bold tufted buttons.
  k.box(0, 0.44, -0.62, 5.06, 1.40, 0.46, C.caramel)
  cylX(k, 0, 1.84, -0.62, 0.22, 5.10, C.caramelLight)
  for (const sx of [-0.78, 0.78]) {
    k.box(sx, 0.96, -0.39, 0.08, 0.84, 0.08, C.caramelDeep)
  }
  for (const ty of [1.14, 1.50]) {
    for (const tx of [-1.96, -1.18, -0.38, 0.38, 1.18, 1.96]) {
      k.box(tx, ty, -0.39, 0.14, 0.14, 0.08, C.caramelDeep)
      k.box(tx, ty + 0.03, -0.35, 0.08, 0.08, 0.06, C.brass)
    }
  }

  // Contrasting chunky cream & royal-blue throw pillows at both corners.
  k.box(-2.02, 1.02, -0.10, 0.54, 0.48, 0.22, C.cream, -0.16, -0.20, 0.32)
  k.box(2.02, 1.02, -0.10, 0.54, 0.48, 0.22, C.royalBlue, 0.16, -0.20, -0.32)
}

// 3. lsSageSectional (3×2): LEGO 积木风鼠尾草绿 L 形转角贵妃沙发（长段靠 -Z，贵妃榻伸向右前 +Z）+ 搭毯与四颗厚抱枕
function lsSageSectional(k: Kit) {
  // Chunky oak cylindrical legs (r = 0.13, h = 0.26).
  for (const [lx, lz] of [
    [-2.58, -1.58], [-2.58, -0.36], [0, -1.58], [0, -0.36],
    [2.58, -1.58], [1.06, 1.58], [2.58, 1.58], [1.06, 0.34], [2.58, 0.34],
  ]) {
    k.cyl(lx, 0, lz, 0.13, 0.26, C.oakDark, 0.13)
  }

  // Thick honey-oak trim base & deep-sage lower deck.
  k.box(0, 0.24, -0.97, 5.56, 0.16, 1.60, C.oak)
  k.box(1.84, 0.24, 0.78, 1.90, 0.16, 2.00, C.oak)
  k.box(0, 0.38, -0.97, 5.64, 0.26, 1.64, C.sageDark)
  k.box(1.84, 0.38, 0.78, 1.96, 0.26, 2.04, C.sageDark)

  // Thick seat cushions & long right chaise mattress (top y = 1.04).
  k.box(-1.60, 0.64, -0.84, 1.54, 0.36, 1.38, C.sage)
  k.box(-1.60, 0.96, -0.84, 1.44, 0.08, 1.28, C.sageLight)
  k.box(-0.02, 0.64, -0.84, 1.54, 0.36, 1.38, C.sageLight)
  k.box(-0.02, 0.96, -0.84, 1.44, 0.08, 1.28, C.sage)
  k.box(1.72, 0.64, 0.14, 1.70, 0.36, 3.30, C.sage)
  k.box(1.72, 0.96, 0.14, 1.60, 0.08, 3.18, C.sageLight)
  k.box(1.72, 0.98, -0.18, 1.64, 0.08, 0.10, C.sageDark)

  // Continuous chunky rear backrest along -Z (top y = 1.99) + 3 plump back cushions.
  k.box(0, 0.42, -1.61, 5.64, 1.36, 0.44, C.sageDark)
  cylX(k, 0, 1.78, -1.60, 0.21, 5.68, C.sage)
  for (const bx of [-1.60, -0.02, 1.68]) {
    k.box(bx, 0.96, -1.32, 1.50, 0.88, 0.34, C.sageLight, 0, -0.14)
  }

  // Thick rounded left armrest & right half-chaise armrest (width 0.44).
  // The rolls stop inside the backrest at the rear and stand 0.02 proud in front.
  k.box(-2.62, 0.40, -0.97, 0.44, 0.80, 1.68, C.sage)
  cylZ(k, -2.62, 1.20, -0.95, 0.22, 1.68, C.sageLight)
  k.box(2.62, 0.40, -0.62, 0.44, 0.80, 2.38, C.sage)
  cylZ(k, 2.62, 1.20, -0.60, 0.22, 2.38, C.sageLight)

  // Chunky draped cream knit throw blanket with ochre stripe over chaise front edge.
  k.box(1.32, 0.98, 1.24, 0.82, 0.12, 1.14, C.cream)
  k.box(1.32, 0.44, 1.80, 0.82, 0.64, 0.12, C.cream)
  k.box(1.32, 0.52, 1.82, 0.84, 0.12, 0.12, C.ochre)

  // Four vibrant chunky throw pillows.
  k.box(-2.12, 1.00, -1.04, 0.54, 0.48, 0.22, C.cream, -0.16, -0.22, 0.40)
  k.box(-1.66, 1.00, -1.14, 0.50, 0.44, 0.20, C.ochre, 0.14, -0.20, 0.16)
  k.box(1.12, 1.00, -1.12, 0.54, 0.48, 0.22, C.terracotta, -0.14, -0.22, -0.22)
  k.box(2.12, 1.00, -1.00, 0.52, 0.46, 0.22, C.cream, 0.18, -0.20, -0.44)
}

// 4. lsVelvetChaise (2×1): LEGO 积木风法式宝蓝丝绒贵妃躺椅、高卷背、粗黄铜脚滚边与圆柱抱枕
function lsVelvetChaise(k: Kit) {
  // Four chunky turned brass legs (r = 0.11, foot r = 0.14).
  for (const sx of [-1.44, 1.44]) {
    for (const sz of [-0.56, 0.56]) {
      k.cyl(sx, 0, sz, 0.14, 0.09, C.brassDark, 0.14)
      k.cyl(sx, 0.08, sz, 0.11, 0.30, C.brass, 0.10)
    }
  }

  // Thick brass trim frame & royal-blue plush chaise cushion (top y = 1.04).
  k.box(0, 0.36, 0, 3.44, 0.14, 1.48, C.brass)
  k.box(0, 0.48, 0, 3.36, 0.44, 1.44, C.royalBlue)
  cylZ(k, 1.66, 0.74, 0, 0.24, 1.48, C.royalBlueLight)
  k.box(0.06, 0.90, 0, 3.16, 0.14, 1.34, C.royalBlueLight)

  // Bold brass accent buttons along front apron.
  for (let i = -2; i <= 2; i++) {
    cylZ(k, i * 0.62, 0.43, 0.73, 0.065, 0.08, C.brassLight)
  }

  // High scrolled royal-blue backrest on left (-X, top y = 2.06).
  k.box(-1.50, 0.86, 0, 0.46, 0.96, 1.44, C.royalBlue, 0.20)
  cylZ(k, -1.62, 1.82, 0, 0.24, 1.48, C.royalBlueLight)
  cylZ(k, -1.62, 1.82, 0.74, 0.14, 0.08, C.brass)
  cylZ(k, -1.62, 1.82, -0.74, 0.14, 0.08, C.brass)

  // Sweeping French stepped half-backrest along -Z with thick brass crest rails.
  k.box(-0.88, 0.88, -0.58, 1.24, 0.88, 0.34, C.royalBlue)
  k.box(0.06, 0.88, -0.58, 0.86, 0.58, 0.34, C.royalBlue)
  k.box(0.72, 0.88, -0.58, 0.58, 0.30, 0.34, C.royalBlue)
  k.box(-0.88, 1.74, -0.58, 1.28, 0.12, 0.38, C.brass)
  k.box(0.06, 1.44, -0.58, 0.90, 0.12, 0.38, C.brass)
  k.box(0.72, 1.16, -0.58, 0.60, 0.10, 0.36, C.brass)

  // Plump cylindrical bolster pillow with brass end caps.
  cylZ(k, -1.02, 1.24, 0, 0.24, 1.20, C.royalBlueDark)
  cylZ(k, -1.02, 1.24, 0.61, 0.12, 0.08, C.brassLight)
  cylZ(k, -1.02, 1.24, -0.61, 0.12, 0.08, C.brassLight)
}

// 5. lsGreyArmchair (1×1): LEGO 积木风暖灰厚扶手单人沙发 + 软垫脚踏与明黄抱枕
function lsGreyArmchair(k: Kit, _lamp: Kit, part: FurniturePart) {
  // Armchair chunky oak feet (r = 0.11, h = 0.26).
  for (const sx of [-0.70, 0.70]) {
    for (const sz of [-0.72, 0.14]) {
      k.cyl(sx, 0, sz, 0.11, 0.26, C.oakDark, 0.11)
    }
  }
  // Upholstered base & plump seat cushion (top y = 1.02).
  k.box(0, 0.26, -0.285, 1.66, 0.34, 1.07, C.warmGreyDark)
  k.box(0, 0.60, -0.20, 1.12, 0.36, 0.98, C.warmGreyLight)
  k.box(0, 0.94, -0.20, 1.02, 0.08, 0.88, C.ivory)

  // Thick rounded brick-block armrests (width 0.36, outer x = ±0.92).
  for (const sx of [-0.74, 0.74]) {
    k.box(sx, 0.44, -0.285, 0.36, 0.72, 1.11, C.warmGrey)
    cylZ(k, sx, 1.16, -0.285, 0.18, 1.15, C.warmGreyLight)
  }

  // Tall lounge backrest (top y = 1.96, Z_back >= -0.86) + plump back cushion.
  k.box(0, 0.46, -0.66, 1.66, 1.32, 0.34, C.warmGreyDark, 0, -0.04)
  cylX(k, 0, 1.78, -0.66, 0.18, 1.70, C.warmGrey)
  k.box(0, 0.96, -0.45, 1.10, 0.84, 0.30, C.warmGreyLight, 0, -0.10)

  // Vibrant mustard-ochre throw pillow with terracotta button.
  const pillow = part('pillow', -0.20, 1.22, -0.24)
  pillow.box(-0.20, 1.00, -0.24, 0.46, 0.44, 0.20, C.ochre, -0.18, -0.18, 0.24)
  pillow.box(-0.20, 1.16, -0.15, 0.10, 0.10, 0.10, C.terracotta, -0.18, -0.18, 0.24)

  // Matching chunky padded ottoman footrest in front (z = +0.66, Z_max = +0.93).
  for (const sx of [-0.38, 0.38]) {
    for (const sz of [0.48, 0.82]) {
      k.cyl(sx, 0, sz, 0.09, 0.24, C.oakDark, 0.09)
    }
  }
  k.box(0, 0.24, 0.66, 1.02, 0.22, 0.50, C.warmGreyDark)
  k.box(0, 0.46, 0.66, 1.06, 0.32, 0.54, C.warmGreyLight)
  k.box(0, 0.76, 0.66, 0.14, 0.06, 0.14, C.ochre)
}

// ============================================================================
// LIVING ROOM — COFFEE TABLES & TV CONSOLES (5)
// ============================================================================

// 6. ltOakCoffee (2×1): LEGO 积木风原木茶几、粗壮桌腿与下层厚置物板、茶壶双杯与鲜亮书本
function ltOakCoffee(k: Kit) {
  // Four chunky 0.18×0.18 oak legs.
  for (const sx of [-1.60, 1.60]) {
    for (const sz of [-0.66, 0.66]) {
      k.box(sx, 0, sz, 0.18, 0.76, 0.18, C.oakDark)
    }
  }
  // Thick lower storage shelf & chunky woven basket.
  k.box(0, 0.24, 0, 3.36, 0.14, 1.38, C.oak)
  k.box(0.84, 0.38, 0, 1.04, 0.24, 0.94, C.linenDark)
  k.box(0.84, 0.56, 0, 1.08, 0.08, 0.98, C.linen)
  // Upper apron & thick warm oak tabletop (top y = 0.90, thickness 0.16).
  k.box(0, 0.60, 0, 3.32, 0.14, 1.36, C.oakDark)
  k.box(0, 0.74, 0, 3.72, 0.16, 1.68, C.oakLight)

  // Chunky walnut tea tray on left-center with teapot & two teacups.
  k.box(-0.74, 0.90, 0.02, 1.28, 0.08, 0.92, C.walnut)
  for (const sz of [-0.42, 0.46]) k.box(-0.74, 0.96, sz, 1.32, 0.08, 0.08, C.walnutLight)
  for (const sx of [-1.36, -0.12]) k.box(sx, 0.96, 0.02, 0.08, 0.08, 0.96, C.walnutLight)
  // Chunky LEGO ceramic teapot.
  k.cyl(-1.04, 0.98, 0.00, 0.23, 0.28, C.white, 0.18)
  k.cyl(-1.04, 1.24, 0.00, 0.14, 0.08, C.emerald, 0.10)
  k.cyl(-1.04, 1.32, 0.00, 0.06, 0.06, C.brass, 0.06)
  k.box(-0.78, 1.12, 0.00, 0.18, 0.09, 0.09, C.white, 0.36)
  k.box(-1.28, 1.08, 0.00, 0.10, 0.18, 0.08, C.white)
  // Two chunky teacups with bright matcha green tea.
  for (const [cx, cz] of [[-0.44, -0.18], [-0.44, 0.20]]) {
    k.cyl(cx, 0.98, cz, 0.12, 0.15, C.cream, 0.12)
    k.cyl(cx, 1.11, cz, 0.09, 0.04, C.matcha, 0.09)
  }

  // Vibrant chunky hardcover book stack on right.
  k.box(0.88, 0.90, 0.02, 0.98, 0.12, 0.74, C.royalBlue, 0, 0, -0.08)
  k.box(0.86, 1.02, 0.00, 0.88, 0.11, 0.66, C.cream, 0, 0, 0.06)
  k.box(0.86, 1.13, 0.00, 0.80, 0.10, 0.60, C.terracotta, 0, 0, 0.14)
}

// 7. ltMarbleOval (2×1): LEGO 积木风白大理石胶囊茶几、粗香槟金框架、花束托盘与精装书
function ltMarbleOval(k: Kit) {
  // Four chunky champagne-gold cylindrical legs (r = 0.10) & thick lower stretcher frame.
  for (const sx of [-1.20, 1.20]) {
    for (const sz of [-0.48, 0.48]) {
      k.cyl(sx, 0, sz, 0.10, 0.76, C.brass, 0.10)
    }
  }
  k.box(0, 0.18, -0.48, 2.40, 0.12, 0.12, C.brassDark)
  k.box(0, 0.18, 0.48, 2.40, 0.12, 0.12, C.brassDark)
  k.box(-1.20, 0.18, 0, 0.12, 0.12, 1.08, C.brassDark)
  k.box(1.20, 0.18, 0, 0.12, 0.12, 1.08, C.brassDark)

  // Thick brass bezel rim & chunky white marble capsule tabletop (top y = 0.92).
  // Round ends sit 0.02 below the centre slabs so their lids never share a plane.
  k.box(0, 0.68, 0, 2.28, 0.12, 1.56, C.brass)
  k.cyl(-1.14, 0.68, 0, 0.78, 0.10, C.brass)
  k.cyl(1.14, 0.68, 0, 0.78, 0.10, C.brass)

  k.box(0, 0.76, 0, 2.24, 0.16, 1.48, C.marble)
  k.cyl(-1.12, 0.76, 0, 0.74, 0.14, C.marble)
  k.cyl(1.12, 0.76, 0, 0.74, 0.14, C.marble)
  // Crisp inlaid marble vein blocks.
  k.box(-0.46, 0.885, -0.14, 1.06, 0.04, 0.08, C.marbleVein, 0, 0, 0.34)
  k.box(0.60, 0.885, 0.18, 0.82, 0.04, 0.07, C.marbleVein, 0, 0, -0.28)

  // Emerald art book on left half of tabletop.
  k.box(-0.92, 0.92, 0.04, 0.78, 0.12, 0.62, C.emerald, 0, 0, -0.14)
  k.box(-0.92, 1.02, 0.04, 0.52, 0.04, 0.36, C.cream, 0, 0, -0.14)

  // Chunky brass-rimmed floral tray on right-center.
  k.cyl(0.26, 0.92, 0.02, 0.58, 0.08, C.brass)
  k.cyl(0.26, 0.96, 0.02, 0.50, 0.06, C.ivory)
  // Cobalt-blue ceramic vase + chunky brick-block floral bouquet.
  k.cyl(0.08, 1.02, -0.04, 0.18, 0.36, C.royalBlue, 0.13)
  k.cyl(0.08, 1.36, -0.04, 0.15, 0.07, C.white)
  k.box(0.08, 1.38, -0.04, 0.44, 0.16, 0.38, C.leaf, 0, 0, 0.30)
  k.box(0.08, 1.46, -0.04, 0.38, 0.14, 0.34, C.leafLight, 0, 0, -0.48)
  for (const [bx, by, bz, fc] of [
    [-0.04, 1.52, -0.10, C.blush],
    [0.20, 1.54, -0.10, C.ivory],
    [0.06, 1.52, 0.10, C.terracottaLight],
    [0.10, 1.60, -0.02, C.ochre],
  ]) {
    k.cyl(bx, by, bz, 0.11, 0.10, fc)
  }
  // Chunky amber candle jar beside vase.
  k.cyl(0.56, 1.02, 0.14, 0.13, 0.20, C.ochre)
  k.cyl(0.56, 1.20, 0.14, 0.10, 0.06, C.cream)
}

// 8. ltMinimalTv (2×1): LEGO 积木风北欧木白电视柜（台面 1.20）+ 厚框宽屏电视（总高 2.68）+ 条形音箱与机顶盒
function ltMinimalTv(k: Kit) {
  // Four chunky oak cylindrical legs (r = 0.11, h = 0.26).
  for (const sx of [-1.60, 1.60]) {
    for (const sz of [-0.62, 0.42]) {
      k.cyl(sx, 0, sz, 0.11, 0.26, C.oakDark, 0.11)
    }
  }
  // Thick crisp white media cabinet carcass (top deck y = 1.20, back at z = -0.80 >= -0.86).
  k.box(0, 0.26, -0.10, 3.74, 0.14, 1.34, C.white)
  k.box(0, 1.06, -0.10, 3.80, 0.14, 1.40, C.ivory)
  k.box(0, 0.40, -0.70, 3.74, 0.66, 0.14, C.white)

  // Left & right closed bays with thick honey-oak doors & dark iron pulls.
  for (const sx of [-1.26, 1.26]) {
    k.box(sx, 0.40, -0.10, 1.22, 0.66, 1.28, C.white)
    k.box(sx, 0.43, 0.56, 1.12, 0.60, 0.12, C.oakLight)
    k.box(sx - Math.sign(sx) * 0.36, 0.70, 0.63, 0.18, 0.08, 0.08, C.iron)
  }

  // Open center media cubby + thick oak shelf + set-top box & router.
  k.box(0, 0.40, -0.62, 1.30, 0.66, 0.08, C.iron)
  k.box(0, 0.68, -0.10, 1.30, 0.10, 1.14, C.oakLight)
  k.box(0, 0.40, 0.12, 0.94, 0.18, 0.58, C.screenDark)
  k.box(0.32, 0.46, 0.42, 0.10, 0.06, 0.06, C.ledGreen)
  k.box(0, 0.78, 0.08, 0.78, 0.14, 0.48, C.porcelain)

  // Chunky thick-bezel wide flat-screen TV on solid dual feet (top y = 2.68).
  for (const sx of [-0.92, 0.92]) {
    k.box(sx, 1.20, -0.34, 0.16, 0.18, 0.56, C.iron)
  }
  k.box(0, 1.34, -0.38, 3.24, 1.34, 0.18, C.iron)
  k.box(0, 1.44, -0.30, 2.98, 1.14, 0.06, C.screen)
  k.box(-0.62, 1.72, -0.265, 0.16, 0.72, 0.03, C.screenGlint, -0.42)
  k.box(-0.32, 1.60, -0.265, 0.08, 0.52, 0.03, C.screenGlint, -0.42)
  k.box(1.30, 1.37, -0.28, 0.10, 0.06, 0.04, C.ledBlue)

  // Front deck soundbar, potted succulent & chunky remote.
  k.box(0, 1.20, 0.18, 1.56, 0.14, 0.24, C.iron)
  k.box(0, 1.24, 0.30, 1.36, 0.06, 0.04, C.brass)
  k.cyl(1.52, 1.20, 0.22, 0.16, 0.20, C.terracotta, 0.18)
  k.box(1.52, 1.38, 0.22, 0.26, 0.20, 0.26, C.matcha, 0, 0, 0.40)
  k.box(-1.34, 1.20, 0.24, 0.36, 0.07, 0.14, C.iron, 0, 0, 0.20)
  k.box(-1.22, 1.25, 0.22, 0.06, 0.05, 0.06, C.terracotta, 0, 0, 0.20)
}

// 9. ltFireplaceTv (3×1, lamp): LEGO 积木风石砌壁炉电视柜（壁炉暖火 lamp.box、1.46 高台面、厚框大电视与两侧书架）
function ltFireplaceTv(k: Kit, lamp: Kit) {
  // Chunky stone hearth pedestal & masonry firebox surround (back at z = -0.96).
  k.box(0, 0, -0.14, 3.56, 0.20, 1.62, C.stoneDark)
  k.box(0, 0.18, -0.14, 3.60, 0.10, 1.66, C.stone)
  k.box(0, 0.28, -0.84, 3.44, 1.02, 0.24, C.stone)

  // Staggered LEGO stone masonry piers flanking the open firebox.
  const courseColors = [C.stone, C.ivory, C.creamDark, C.stone]
  for (let row = 0; row < 4; row++) {
    const cy = 0.28 + row * 0.255
    for (const sx of [-1.32, 1.32]) {
      k.box(sx, cy, -0.28, 0.84, 0.24, 1.30, courseColors[row])
    }
  }
  // Stone lintel & proud keystone above firebox opening.
  k.box(0, 1.06, -0.27, 1.88, 0.24, 1.32, C.ivory)
  k.box(0, 1.04, -0.23, 0.44, 0.28, 1.30, C.stone)

  // Raised thick honey-oak mantel slab (top at y = 1.46).
  // Its ends stop inside the bookcase side walls (inner faces at x = ±1.82).
  k.box(0, 1.30, -0.17, 3.60, 0.16, 1.54, C.oak)

  // Upper cream TV backing wall panel.
  k.box(0, 1.46, -0.78, 3.44, 1.70, 0.36, C.cream)

  // Recessed dark iron firebox cavity + charred firewood logs.
  k.box(0, 0.28, -0.66, 1.78, 0.78, 0.14, C.screenDark)
  for (const sx of [-0.86, 0.86]) {
    k.box(sx, 0.28, -0.16, 0.14, 0.78, 1.02, C.iron)
  }
  k.box(0, 0.96, 0.28, 1.88, 0.12, 0.14, C.iron)
  cylX(k, -0.24, 0.40, -0.12, 0.11, 0.98, C.walnutDark)
  cylX(k, 0.26, 0.40, -0.04, 0.10, 0.92, C.walnut)

  // Warm glowing fire embers & bold flames in lamp kit (lamp.box ONLY).
  lamp.box(0, 0.30, -0.06, 1.36, 0.14, 0.34, C.lampFlame)
  lamp.box(-0.36, 0.42, -0.04, 0.34, 0.36, 0.22, C.lampAmber, 0.12)
  lamp.box(0.02, 0.42, -0.06, 0.44, 0.50, 0.24, C.lampGold, -0.06)
  lamp.box(0.36, 0.42, -0.04, 0.32, 0.34, 0.22, C.lampAmber, -0.14)
  lamp.box(0, 0.48, 0.04, 0.24, 0.26, 0.18, C.lampWarm)

  // Chunky soundbar, mantel accents & thick-bezel wide TV above mantel.
  k.box(0, 1.46, -0.38, 1.92, 0.16, 0.26, C.iron)
  k.box(0, 1.52, -0.25, 1.76, 0.04, 0.04, C.brass)
  // Mini emerald plant (left mantel) & chunky brass clock (right mantel).
  k.cyl(-1.42, 1.46, 0.08, 0.14, 0.18, C.white, 0.16)
  k.box(-1.42, 1.62, 0.08, 0.24, 0.20, 0.24, C.emerald, 0, 0, 0.35)
  k.box(1.42, 1.46, 0.08, 0.28, 0.28, 0.16, C.brass)
  k.box(1.42, 1.50, 0.16, 0.18, 0.18, 0.04, C.white)
  // Chunky thick-bezel TV.
  k.box(0, 1.72, -0.52, 3.12, 1.32, 0.18, C.iron)
  k.box(0, 1.85, -0.44, 2.84, 1.06, 0.06, C.screen)
  k.box(-0.56, 2.12, -0.405, 0.14, 0.64, 0.02, C.screenGlint, -0.42)
  k.box(1.24, 1.76, -0.425, 0.10, 0.05, 0.03, C.ledGreen)

  // Left & right chunky flanking bookcases (x = ±2.30, outer crown edge ±2.94).
  const bookColors = [C.royalBlue, C.terracotta, C.ochre, C.emerald, C.white, C.slateBlue]
  for (const side of [-1, 1]) {
    const bx = side * 2.30
    // Back panel (between the outer side wall and the hearth masonry) & thick vertical side walls.
    k.box(side * 2.31, 0, -0.89, 1.18, 3.04, 0.14, C.creamDark)
    for (const dx of [-0.55, 0.55]) {
      k.box(bx + dx, 0, -0.305, 0.14, 3.06, 1.23, C.ivory)
    }
    // Lower chunky closed cabinet with plinth & brass knob.
    k.box(bx, 0, -0.32, 1.12, 0.18, 1.20, C.oakDark)
    k.box(bx, 0.18, -0.32, 1.10, 0.86, 1.18, C.ivory)
    k.box(bx, 0.22, 0.26, 0.96, 0.78, 0.12, C.cream)
    k.cyl(bx - side * 0.30, 0.62 - 0.04, 0.34, 0.065, 0.08, C.brass, 0.065, 0, Math.PI / 2)

    // Three thick oak shelves loaded with chunky books & vibrant ceramic decor.
    for (let row = 0; row < 3; row++) {
      const sy = 1.04 + row * 0.66
      k.box(bx, sy, -0.32, 1.08, 0.12, 1.14, C.oakLight)
      for (let b = 0; b < 3; b++) {
        const bh = 0.34 + ((row + b) % 3) * 0.06
        const c = bookColors[(row * 3 + b + (side > 0 ? 2 : 0)) % bookColors.length]
        k.box(bx - 0.32 + b * 0.20, sy + 0.12, -0.24, 0.16, bh, 0.42, c)
      }
      const potColor = row === 0 ? C.emerald : row === 1 ? C.terracottaLight : C.slateBlue
      k.cyl(bx + 0.32, sy + 0.12, -0.20, 0.13, 0.28, potColor, 0.10)
    }
    // Thick oak crown cap.
    k.box(bx, 3.04, -0.29, 1.28, 0.14, 1.30, C.oak)
  }
}

// 10. ltVinylConsole (2×1): LEGO 积木风胡桃木黑胶影音柜（台面 1.28）+ 唱机、防尘盖、双音箱与彩色唱片格
function ltVinylConsole(k: Kit, _lamp: Kit, part: FurniturePart) {
  // Four chunky mid-century splayed walnut legs (r = 0.11, h = 0.40).
  for (const sx of [-1.54, 1.54]) {
    for (const sz of [-0.58, 0.42]) {
      k.cyl(sx, 0, sz, 0.11, 0.40, C.walnutDark, 0.095, sx > 0 ? -0.09 : 0.09)
    }
  }
  // Thick walnut console carcass (top deck y = 1.28, back at z = -0.80 >= -0.86).
  k.box(0, 0.38, -0.08, 3.68, 0.14, 1.38, C.walnut)
  k.box(0, 1.14, -0.08, 3.76, 0.14, 1.44, C.walnutLight)
  k.box(0, 0.52, -0.70, 3.64, 0.64, 0.14, C.walnutDark)
  for (const dx of [-1.76, -0.90, 0.90, 1.76]) {
    k.box(dx, 0.52, -0.08, 0.14, 0.64, 1.34, C.walnut)
  }
  // Left & right closed doors with chunky brass knobs.
  for (const sx of [-1.33, 1.33]) {
    k.box(sx, 0.54, 0.56, 0.78, 0.60, 0.12, C.walnutLight)
    cylZ(k, sx - Math.sign(sx) * 0.22, 0.84, 0.64, 0.065, 0.08, C.brass)
  }
  // Center vinyl LP record dividers & vibrant chunky upright record sleeves.
  k.box(0, 0.52, -0.06, 0.10, 0.64, 1.24, C.walnutDark)
  const lpColors = [C.terracotta, C.ochre, C.royalBlue, C.ivory, C.emerald, C.iron, C.blush, C.tealSoft]
  for (let i = 0; i < 8; i++) {
    const lx = i < 4 ? -0.76 + i * 0.19 : 0.19 + (i - 4) * 0.19
    k.box(lx, 0.52, 0.04, 0.14, 0.58, 0.94, lpColors[i])
  }

  // Top center chunky retro turntable + translucent propped dust cover.
  k.box(0, 1.28, -0.04, 1.32, 0.18, 1.02, C.walnutDark)
  const record = part('record', -0.12, 1.46, -0.04, { parked: true })
  record.cyl(-0.12, 1.46, -0.04, 0.42, 0.07, C.screenDark)
  record.cyl(-0.12, 1.52, -0.04, 0.16, 0.04, C.terracotta)
  // Off-centre marks on the label and in the grooves show the spin.
  record.box(-0.03, 1.54, -0.04, 0.08, 0.04, 0.05, C.cream)
  record.box(-0.345, 1.51, -0.04, 0.07, 0.04, 0.12, C.slateGrey)
  k.cyl(-0.12, 1.55, -0.04, 0.05, 0.06, C.chrome)
  k.cyl(0.46, 1.46, -0.32, 0.10, 0.12, C.chrome)
  const arm = part('arm', 0.46, 1.57, -0.32)
  arm.box(0.34, 1.54, -0.06, 0.07, 0.06, 0.56, C.chromeLight, 0, 0, -0.32)
  arm.box(0.22, 1.52, 0.18, 0.10, 0.10, 0.12, C.brass)
  k.water.box(0, 1.48, -0.52, 1.26, 0.62, 0.08, C.glassTint, 0, -0.45)

  // Left & right chunky walnut bookshelf speakers.
  for (const sx of [-1.34, 1.34]) {
    k.box(sx, 1.28, -0.08, 0.76, 0.92, 0.72, C.walnut)
    k.box(sx, 1.34, 0.28, 0.66, 0.80, 0.10, C.iron)
    const cone = part(sx < 0 ? 'coneL' : 'coneR', sx, 1.58, 0.34)
    cylZ(cone, sx, 1.58, 0.34, 0.22, 0.08, C.chromeDark)
    cylZ(cone, sx, 1.58, 0.36, 0.10, 0.08, C.brass)
    cylZ(k, sx, 1.94, 0.34, 0.12, 0.08, C.chromeDark)
    cylZ(k, sx, 1.94, 0.36, 0.06, 0.08, C.brassLight)
  }
}

// ============================================================================
// LIVING ROOM — RUGS & PLANTS (5)
// ============================================================================

// 11. ldGeoRug (2×2, floor): LEGO 积木风暖米青蓝几何拼花地毯（y=0..0.066，圆角块面拼花与粗流苏）
function ldGeoRug(k: Kit) {
  // Low rounded base mat starting flush at y = 0.
  k.box(0, 0, 0, 3.44, 0.044, 3.48, C.cream)
  // Bold outer slate-grey border bars.
  for (const sz of [-1.52, 1.52]) k.box(0, 0.022, sz, 3.30, 0.034, 0.22, C.slateGrey)
  for (const sx of [-1.50, 1.50]) k.box(sx, 0.022, 0, 0.22, 0.034, 2.86, C.slateGrey)

  // Chunky geometric diamond tile lattice (max top = 0.066 <= 0.07). Tips meet
  // without overlapping: the 0.65 tile diagonal stays under the 0.92 pitch.
  for (const gx of [-0.92, 0, 0.92]) {
    for (const gz of [-0.92, 0, 0.92]) {
      const alt = (gx === 0) !== (gz === 0)
      k.box(gx, 0.024, gz, 0.65, 0.034, 0.65, alt ? C.slateBlue : C.slateGrey, 0, 0, Math.PI / 4)
      k.box(gx, 0.032, gz, 0.44, 0.030, 0.44, alt ? C.cream : C.ivory, 0, 0, Math.PI / 4)
      k.box(gx, 0.038, gz, 0.20, 0.028, 0.20, C.ochre, 0, 0, Math.PI / 4)
    }
  }

  // Bold chunky ivory fringe blocks along left & right edges (X_max = 1.92 <= 1.96).
  for (let i = -5; i <= 5; i++) {
    const fz = i * 0.30
    k.box(-1.82, 0, fz, 0.20, 0.036, 0.16, C.ivory)
    k.box(1.82, 0, fz, 0.20, 0.036, 0.16, C.ivory)
  }
}

// 12. ldPersianRug (3×2, floor): LEGO 积木风酒红金蓝波斯长地毯（y=0..0.068，多层几何花砖与粗流苏）
function ldPersianRug(k: Kit) {
  // Rich burgundy rounded base body (y = 0..0.042).
  k.box(0, 0, 0, 5.42, 0.042, 3.56, C.burgundy)

  // Bold layered navy & brass-gold borders.
  for (const sz of [-1.58, 1.58]) k.box(0, 0.020, sz, 5.20, 0.034, 0.24, C.navy)
  for (const sx of [-2.49, 2.49]) k.box(sx, 0.020, 0, 0.24, 0.034, 2.96, C.navy)

  for (const sz of [-1.34, 1.34]) k.box(0, 0.024, sz, 4.74, 0.034, 0.18, C.brass)
  for (const sx of [-2.26, 2.26]) k.box(sx, 0.024, 0, 0.18, 0.034, 2.52, C.brass)

  // Chunky geometric border motifs along top & bottom gold bands.
  for (let i = -4; i <= 4; i++) {
    for (const sz of [-1.34, 1.34]) {
      k.box(i * 0.48, 0.034, sz, 0.18, 0.030, 0.14, C.burgundyDark)
    }
  }

  // Four chunky corner spandrels & central ornate Persian medallion (max top = 0.068 <= 0.07).
  for (const sx of [-1.82, 1.82]) {
    for (const sz of [-0.92, 0.92]) {
      k.box(sx, 0.024, sz, 0.58, 0.034, 0.50, C.navy)
      k.box(sx, 0.034, sz, 0.30, 0.030, 0.26, C.brass)
    }
  }
  k.box(0, 0.024, 0, 1.74, 0.034, 1.18, C.navy, 0, 0, Math.PI / 4)
  k.box(0, 0.032, 0, 1.18, 0.030, 0.80, C.brass, 0, 0, Math.PI / 4)
  k.box(0, 0.038, 0, 0.62, 0.030, 0.44, C.cream, 0, 0, Math.PI / 4)
  for (const sx of [-1.36, 1.36]) {
    k.box(sx, 0.026, 0, 0.48, 0.034, 0.48, C.brass, 0, 0, Math.PI / 4)
    k.box(sx, 0.034, 0, 0.24, 0.030, 0.24, C.navy, 0, 0, Math.PI / 4)
  }

  // Chunky cream fringe blocks along left & right ends (X_max = 2.92 <= 2.96).
  for (let i = -5; i <= 5; i++) {
    const fz = i * 0.31
    k.box(-2.82, 0, fz, 0.20, 0.034, 0.16, C.cream)
    k.box(2.82, 0, fz, 0.20, 0.034, 0.16, C.cream)
  }
}

// 13. ldRoundPlushRug (2×2, floor): LEGO 积木风暖杏奶白同心圆形绒毛地毯（y=0..0.068，外圈立体绒球）
function ldRoundPlushRug(k: Kit) {
  k.cyl(0, 0, 0, 1.84, 0.044, C.apricotCream)
  k.cyl(0, 0.022, 0, 1.50, 0.032, C.cream)
  k.cyl(0, 0.028, 0, 1.10, 0.032, C.ivory)
  k.cyl(0, 0.034, 0, 0.68, 0.030, C.apricotShade)
  k.cyl(0, 0.038, 0, 0.34, 0.030, C.white)
  // Chunky braided plush pom-pom puffs around outer apricot ring (r <= 1.80).
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2
    k.cyl(Math.cos(a) * 1.66, 0.024, Math.sin(a) * 1.66, 0.14, 0.034, i % 2 ? C.ivory : C.blush)
  }
}

// 14. ldFiddleFig (1×1): LEGO 积木风白色条纹阶梯陶盆 + 粗壮树干 + 大块层叠琴叶榕树冠（总高 2.68）
function ldFiddleFig(k: Kit) {
  // Chunky stepped white ceramic saucer & fluted planter.
  k.cyl(0, 0, 0, 0.56, 0.12, C.ivory)
  k.cyl(0, 0.10, 0, 0.46, 0.72, C.white, 0.54)
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2
    k.box(Math.cos(a) * 0.50, 0.14, Math.sin(a) * 0.50, 0.10, 0.64, 0.10, C.porcelainShade, 0, 0, -a)
  }
  k.cyl(0, 0.78, 0, 0.58, 0.14, C.white)
  k.cyl(0, 0.84, 0, 0.48, 0.12, C.soil)

  // Thick LEGO tree trunk splitting into 3 sturdy branches.
  k.cyl(0, 0.90, 0, 0.13, 0.84, C.bark, 0.11)
  k.cyl(-0.14, 1.56, 0.08, 0.09, 0.60, C.bark, 0.08, 0.22, 0.10)
  k.cyl(0.16, 1.62, -0.08, 0.09, 0.62, C.bark, 0.08, -0.20, -0.12)
  k.cyl(0.02, 1.68, 0.04, 0.085, 0.64, C.bark, 0.08, 0.06, 0.06)

  // Chunky stacked brick-block fiddle-leaf canopy (total height 2.68, inside ±0.88).
  const canopy: Array<[number, number, number, number, number, number, number, number]> = [
    [-0.42, 1.56, 0.24, 0.62, 0.18, 0.52, C.leafDark, 0.35],
    [0.42, 1.64, 0.24, 0.60, 0.18, 0.52, C.leaf, -0.40],
    [0.04, 1.70, -0.40, 0.64, 0.18, 0.54, C.leafDark, 0.15],
    [-0.40, 1.88, -0.26, 0.64, 0.20, 0.54, C.leaf, 0.60],
    [0.42, 1.94, -0.22, 0.62, 0.20, 0.54, C.leafLight, -0.55],
    [-0.14, 2.02, 0.36, 0.64, 0.20, 0.54, C.leaf, 0.20],
    [0.26, 2.16, 0.22, 0.60, 0.20, 0.52, C.leafLight, -0.25],
    [-0.28, 2.26, -0.04, 0.58, 0.20, 0.50, C.leaf, 0.45],
    [0.24, 2.34, -0.14, 0.56, 0.20, 0.48, C.matcha, -0.35],
    [0.02, 2.48, 0.00, 0.54, 0.20, 0.50, C.leafLight, 0.30],
  ]
  for (const [lx, ly, lz, lw, lh, ld, col, yaw] of canopy) {
    k.box(lx, ly, lz, lw, lh, ld, col, 0, 0, yaw)
  }
}

// 15. ldMonsteraPot (1×1): LEGO 积木风红陶盆配粗木十字脚架 + 粗茎与层叠宽阔龟背竹大叶簇（总高 2.44）
function ldMonsteraPot(k: Kit) {
  // Chunky mid-century oak X-stand.
  for (const sx of [-0.48, 0.48]) {
    for (const sz of [-0.48, 0.48]) {
      k.box(sx, 0, sz, 0.15, 0.84, 0.15, C.oak)
    }
  }
  k.box(0, 0.34, 0, 1.04, 0.14, 0.16, C.oakDark)
  k.box(0, 0.34, 0, 0.16, 0.14, 1.04, C.oakDark)

  // Chunky stepped terracotta clay pot nestled in stand.
  k.cyl(0, 0.40, 0, 0.38, 0.62, C.terracotta, 0.48)
  k.cyl(0, 0.98, 0, 0.54, 0.18, C.terracottaLight)
  k.cyl(0, 1.08, 0, 0.44, 0.10, C.soil)

  // Thick central stem crown & 6 sturdy outward-arching green petioles.
  k.cyl(0, 1.12, 0, 0.12, 0.48, C.leafDark, 0.10)
  const fronds: Array<[number, number, number, number, number]> = [
    [-0.42, 1.50, 0.30, 0.50, 0.24],
    [0.44, 1.56, 0.26, -0.55, 0.24],
    [-0.38, 1.68, -0.36, 2.35, 0.22],
    [0.40, 1.74, -0.34, -2.35, 0.22],
    [0.02, 1.64, 0.44, 0.05, 0.26],
    [-0.42, 1.92, -0.02, 1.55, 0.18],
    [0.40, 1.98, 0.04, -1.50, 0.18],
  ]
  fronds.forEach(([fx, fy, fz, yaw, pitch], idx) => {
    k.cyl(fx * 0.40, 1.14, fz * 0.40, 0.08, fy - 1.08, C.leafDark, 0.075, -fx * 0.38, fz * 0.38)
    const col = idx % 3 === 0 ? C.leaf : idx % 3 === 1 ? C.leafLight : C.leafDark
    // Bold stepped Monstera twin-lobe brick leaves.
    k.box(fx, fy, fz, 0.58, 0.16, 0.30, col, 0, pitch, yaw)
    k.box(fx + Math.sin(yaw) * 0.18, fy - 0.04, fz + Math.cos(yaw) * 0.18, 0.46, 0.14, 0.22, col, 0, pitch + 0.08, yaw)
  })
  // Upright central tropical crown frond (total height 2.44).
  k.cyl(0.02, 1.48, -0.04, 0.08, 0.72, C.leaf, 0.075)
  k.box(0.02, 2.14, -0.04, 0.56, 0.18, 0.48, C.matcha, 0, 0.12, 0.35)
  k.box(-0.04, 2.26, 0.04, 0.44, 0.18, 0.40, C.leafLight, 0, -0.10, -0.40)
}

// ============================================================================
// BATHROOM — BATHTUBS & SHOWERS (5)
// ============================================================================

// 16. btFreeTub (2×1): LEGO 积木风现代洁白独立浴缸（厚缸壁 0.22、沿高 1.14）、清澈蓝水、小黄鸭与粗银立式龙头
function btFreeTub(k: Kit) {
  const cx = -0.24
  // Solid porcelain plinth & floor.
  // Round ends of the floor and the water sit 0.02 below the centre blocks.
  k.box(cx, 0, 0, 1.88, 0.26, 1.48, C.porcelainShade)
  k.cyl(cx - 0.90, 0, 0, 0.74, 0.24, C.porcelainShade)
  k.cyl(cx + 0.90, 0, 0, 0.74, 0.24, C.porcelainShade)

  // Thick hollow shell walls (0.20..0.24 thick, rim top y = 1.14).
  k.box(cx, 0.22, -0.66, 1.94, 0.82, 0.20, C.white)
  k.box(cx, 0.22, 0.66, 1.94, 0.82, 0.20, C.white)
  for (const end of [-1, 1]) {
    const ex = cx + end * 0.94
    for (let i = -3; i <= 3; i++) {
      const a = (i / 3) * (Math.PI / 2)
      const px = ex + end * Math.cos(a) * 0.62
      const pz = Math.sin(a) * 0.62
      k.box(px, 0.22, pz, 0.22, 0.82, 0.32, C.white, 0, 0, -end * a)
      k.box(px, 1.00, pz, 0.24, 0.14, 0.34, C.porcelain, 0, 0, -end * a)
    }
  }
  k.box(cx, 1.00, -0.65, 1.96, 0.14, 0.24, C.porcelain)
  k.box(cx, 1.00, 0.65, 1.96, 0.14, 0.24, C.porcelain)

  // Chrome drain inside bottom.
  k.cyl(cx + 0.76, 0.25, 0, 0.11, 0.06, C.chrome)

  // Vivid clear blue bathwater (k.water).
  k.water.box(cx, 0.28, 0, 1.84, 0.68, 1.12, C.waterBlue)
  k.water.cyl(cx - 0.88, 0.28, 0, 0.56, 0.66, C.waterBlue)
  k.water.cyl(cx + 0.88, 0.28, 0, 0.56, 0.66, C.waterBlue)
  // Chunky soap foam puffs & playful yellow rubber ducky.
  for (const [bx, by, bz, r] of [[-0.70, 0.92, 0.20, 0.18], [-0.46, 0.945, 0.28, 0.13], [0.34, 0.92, -0.22, 0.15]]) {
    k.cyl(bx, by, bz, r, 0.08, C.white)
  }
  k.box(-0.08, 0.92, 0.10, 0.22, 0.14, 0.16, C.ochre, 0, 0, 0.25)
  k.box(0.02, 1.04, 0.12, 0.14, 0.12, 0.14, C.ochre, 0, 0, 0.25)
  k.box(0.11, 1.06, 0.14, 0.08, 0.06, 0.08, C.terracotta, 0, 0, 0.25)

  // Chunky floor-mounted freestanding chrome faucet tower on right (x = +1.66).
  k.cyl(1.66, 0, -0.34, 0.20, 0.10, C.chromeDark)
  k.cyl(1.66, 0.10, -0.34, 0.09, 1.46, C.chromeLight)
  k.box(1.42, 1.42, -0.34, 0.54, 0.12, 0.12, C.chromeLight)
  k.cyl(1.225, 1.32, -0.34, 0.06, 0.14, C.chrome)
  k.box(1.66, 1.34, -0.18, 0.08, 0.08, 0.24, C.chrome)
  k.cyl(1.66, 1.06, -0.52, 0.06, 0.34, C.chromeDark)
}

// 17. btClawfootTub (2×1): LEGO 积木风法式复古猫脚浴缸（四只粗壮金色狮爪脚）、高靠背卷边、粗黄铜电话花洒与蓝水
function btClawfootTub(k: Kit) {
  // Four chunky golden lion-paw claw feet.
  for (const sx of [-1.20, 1.14]) {
    for (const sz of [-0.52, 0.52]) {
      k.cyl(sx, 0, sz, 0.16, 0.12, C.brassDark)
      k.box(sx, 0.10, sz, 0.20, 0.24, 0.20, C.brass, sx > 0 ? -0.20 : 0.20)
      k.cyl(sx, 0.26, sz, 0.12, 0.12, C.brassLight)
    }
  }

  // Elevated white curved tub base (y = 0.26..0.50).
  // Round ends of the floor and the water sit 0.02 below the centre blocks.
  k.box(-0.04, 0.26, 0, 1.94, 0.24, 1.36, C.porcelainShade)
  k.cyl(-0.96, 0.26, 0, 0.68, 0.22, C.porcelainShade)
  k.cyl(0.90, 0.26, 0, 0.68, 0.22, C.porcelainShade)

  // Thick hollow perimeter walls (0.20 thick) with taller French slipper backrest on left.
  k.box(-0.04, 0.42, -0.60, 1.98, 0.66, 0.20, C.white)
  k.box(-0.04, 0.42, 0.60, 1.98, 0.66, 0.20, C.white)
  for (const end of [-1, 1]) {
    const ex = end < 0 ? -0.96 : 0.90
    const wallH = end < 0 ? 0.76 : 0.66
    for (let i = -3; i <= 3; i++) {
      const a = (i / 3) * (Math.PI / 2)
      const px = ex + end * Math.cos(a) * 0.58
      const pz = Math.sin(a) * 0.58
      k.box(px, 0.42, pz, 0.20, wallH, 0.30, C.white, 0, 0, -end * a)
      k.box(px, 0.42 + wallH - 0.04, pz, 0.24, 0.10, 0.32, C.porcelain, 0, 0, -end * a)
    }
  }
  // Thick rolled porcelain rim cylinders along front & back (rim top y = 1.19, slipper top y = 1.24).
  cylX(k, -0.04, 1.08, -0.62, 0.11, 2.04, C.porcelain)
  cylX(k, -0.04, 1.08, 0.62, 0.11, 2.04, C.porcelain)

  // Clear blue bathwater (k.water).
  k.water.box(-0.04, 0.48, 0, 1.90, 0.56, 1.02, C.waterBlue)
  k.water.cyl(-0.96, 0.48, 0, 0.50, 0.54, C.waterBlue)
  k.water.cyl(0.90, 0.48, 0, 0.50, 0.54, C.waterBlue)

  // Chunky vintage golden brass bath filler & telephone shower cradle on right end.
  k.cyl(1.54, 1.12, -0.20, 0.08, 0.36, C.brass)
  k.cyl(1.54, 1.12, 0.20, 0.08, 0.36, C.brass)
  cylZ(k, 1.54, 1.42, 0, 0.104, 0.52, C.brassLight)
  k.box(1.30, 1.38, 0, 0.44, 0.10, 0.10, C.brassLight)
  for (const sz of [-0.22, 0.22]) {
    k.box(1.54, 1.50, sz, 0.18, 0.07, 0.07, C.brass)
    k.box(1.54, 1.50, sz, 0.07, 0.07, 0.18, C.brass)
  }
  cylZ(k, 1.58, 1.62, 0, 0.07, 0.48, C.brass)
  k.cyl(1.58, 1.56, 0.26, 0.12, 0.12, C.brassLight, 0.08, 0, Math.PI / 2)
}

// 18. btGlassShower (2×2): LEGO 积木风干湿分离玻璃淋浴房（总高 3.18、厚黑框 0.16、粗顶喷花洒与洗浴置物台）
function btGlassShower(k: Kit) {
  // Chunky light-grey non-slip shower tray base (Z_back = -1.85 >= -1.86).
  k.box(0, 0, 0, 3.66, 0.26, 3.66, C.trayGrey)
  for (const sz of [-1.75, 1.75]) k.box(0, 0.20, sz, 3.70, 0.12, 0.20, C.trayRim)
  for (const sx of [-1.75, 1.75]) k.box(sx, 0.20, 0, 0.20, 0.12, 3.70, C.trayRim)
  k.box(-1.20, 0.24, 0, 0.26, 0.06, 2.30, C.chromeDark)

  // Thick tiled corner back wall (-Z) & left wall (-X) with crisp blue tile waist stripe.
  k.box(0, 0.26, -1.745, 3.60, 2.90, 0.15, C.porcelain)
  k.box(-1.745, 0.26, 0.04, 0.15, 2.90, 3.58, C.porcelain)
  k.box(0.06, 1.58, -1.66, 3.44, 0.18, 0.06, C.slateBlue)
  k.box(-1.66, 1.58, 0.06, 0.06, 0.18, 3.44, C.slateBlue)

  // Thick matte-iron perimeter posts & top rails (0.16 thick, top y = 3.18).
  k.box(1.78, 0.26, 1.78, 0.16, 2.92, 0.16, C.iron)
  k.box(1.78, 0.26, -1.76, 0.16, 2.92, 0.16, C.iron)
  k.box(-1.76, 0.26, 1.78, 0.16, 2.92, 0.16, C.iron)
  k.box(-0.08, 0.32, 1.78, 0.14, 2.86, 0.14, C.iron)
  k.box(0, 3.02, 1.78, 3.70, 0.16, 0.16, C.iron)
  k.box(1.78, 3.02, 0, 0.16, 0.16, 3.70, C.iron)

  // Translucent blue glass screens along +Z and +X (k.water).
  k.water.box(0.02, 0.30, 1.78, 3.44, 2.74, 0.08, C.glassTint)
  k.water.box(1.78, 0.30, 0.02, 0.08, 2.74, 3.44, C.glassTint)

  // Chunky chrome vertical door pull handle on front +Z (Z_max = 1.96).
  k.cyl(0.68, 1.38, 1.90, 0.06, 0.62, C.chromeLight)
  k.box(0.68, 1.48, 1.83, 0.08, 0.08, 0.14, C.chrome)
  k.box(0.68, 1.90, 1.83, 0.08, 0.08, 0.14, C.chrome)

  // Chunky overhead rain shower column & thermostatic mixer on -Z wall.
  k.box(0, 1.40, -1.58, 0.64, 0.18, 0.18, C.chromeLight)
  cylZ(k, -0.26, 1.49, -1.46, 0.08, 0.10, C.chrome)
  cylZ(k, 0.26, 1.49, -1.46, 0.08, 0.10, C.chrome)
  k.cyl(0, 1.54, -1.58, 0.08, 1.48, C.chromeLight)
  k.box(0, 2.94, -1.04, 0.184, 0.14, 1.18, C.chromeLight)
  k.box(0, 2.82, -0.50, 0.74, 0.14, 0.74, C.chrome)
  k.box(0, 2.78, -0.50, 0.62, 0.06, 0.62, C.chromeDark)

  // Chunky wall toiletry shelf on left wall with colorful bath bottles.
  k.box(-1.46, 1.36, -0.72, 0.44, 0.12, 1.12, C.chromeLight)
  k.cyl(-1.46, 1.48, -1.04, 0.12, 0.36, C.tealSoft, 0.10)
  k.cyl(-1.46, 1.84, -1.04, 0.055, 0.10, C.white)
  k.cyl(-1.46, 1.48, -0.72, 0.11, 0.32, C.ochre, 0.095)
  k.cyl(-1.46, 1.80, -0.72, 0.055, 0.09, C.white)
  k.cyl(-1.46, 1.48, -0.40, 0.11, 0.26, C.terracottaLight, 0.095)
}

// 19. btHinokiTub (2×2): LEGO 积木风日式桧木泡澡桶（沿高 1.24）、粗铜箍、柚子热气水面、木踏凳与木桶
function btHinokiTub(k: Kit) {
  const cx = -0.22
  const cz = -0.34
  const tw = 2.96
  const td = 2.66

  // Solid tub floor & submerged cypress soaking bench.
  k.box(cx, 0, cz, tw - 0.20, 0.22, td - 0.20, C.hinokiDark)
  k.box(cx, 0.22, cz - 0.78, tw - 0.46, 0.40, 0.70, C.hinokiAlt)

  // Thick vertical cypress stave walls (0.22 thick, alternating plank tones).
  for (let i = 0; i < 8; i++) {
    const px = cx - tw / 2 + 0.185 + i * 0.37
    const col = i % 2 ? C.hinoki : C.hinokiAlt
    k.box(px, 0, cz - td / 2 + 0.11, 0.35, 1.14, 0.22, col)
    k.box(px, 0, cz + td / 2 - 0.11, 0.35, 1.14, 0.22, col)
  }
  for (let j = 0; j < 7; j++) {
    const pz = cz - td / 2 + 0.19 + j * 0.38
    const col = j % 2 ? C.hinokiAlt : C.hinoki
    k.box(cx - tw / 2 + 0.11, 0, pz, 0.22, 1.14, 0.36, col)
    k.box(cx + tw / 2 - 0.11, 0, pz, 0.22, 1.14, 0.36, col)
  }

  // Thick Hinoki top rim collar (top y = 1.24).
  k.box(cx, 1.12, cz - td / 2 + 0.13, tw + 0.06, 0.12, 0.28, C.hinoki)
  k.box(cx, 1.12, cz + td / 2 - 0.13, tw + 0.06, 0.12, 0.28, C.hinoki)
  k.box(cx - tw / 2 + 0.13, 1.12, cz, 0.28, 0.12, td + 0.06, C.hinoki)
  k.box(cx + tw / 2 - 0.13, 1.12, cz, 0.28, 0.12, td + 0.06, C.hinoki)

  // Two bold burnished copper barrel hoops; side bands butt against the front and rear bands.
  for (const hy of [0.34, 0.86]) {
    k.box(cx, hy, cz - td / 2 - 0.02, tw + 0.12, 0.10, 0.08, C.copper)
    k.box(cx, hy, cz + td / 2 + 0.02, tw + 0.12, 0.10, 0.08, C.copperLight)
    k.box(cx - tw / 2 - 0.02, hy, cz, 0.08, 0.10, td - 0.04, C.copper)
    k.box(cx + tw / 2 + 0.02, hy, cz, 0.08, 0.10, td - 0.04, C.copperLight)
  }

  // Steaming turquoise onsen water (k.water) + bright floating yuzu citruses + steam wisps.
  k.water.box(cx, 0.24, cz, tw - 0.44, 0.84, td - 0.44, C.waterOnsen)
  k.cyl(cx - 0.56, 1.02, cz + 0.24, 0.12, 0.11, C.ochre)
  k.cyl(cx - 0.28, 1.02, cz + 0.42, 0.11, 0.10, C.ochre)
  k.cyl(cx + 0.18, 1.02, cz - 0.22, 0.10, 0.10, C.ochre)
  k.water.cyl(cx - 0.44, 1.22, cz - 0.14, 0.24, 0.38, C.white)
  k.water.cyl(cx + 0.36, 1.28, cz + 0.12, 0.20, 0.34, C.white)

  // Chunky wooden bath ladle resting on front-right rim.
  k.box(cx + 1.18, 1.24, cz + 1.20, 0.62, 0.08, 0.10, C.hinokiDark, 0, 0, 0.12)
  k.cyl(cx + 0.84, 1.24, cz + 1.20, 0.18, 0.18, C.hinoki, 0.20)

  // Chunky Hinoki wooden step stool in front (+Z, Z_max = 1.84).
  for (const sx of [-0.66, 0.34]) {
    k.box(sx, 0, 1.48, 0.18, 0.40, 0.64, C.hinokiDark)
  }
  for (const sz of [1.24, 1.48, 1.72]) {
    k.box(-0.16, 0.40, sz, 1.32, 0.12, 0.20, C.hinoki)
  }

  // Traditional wooden bath bucket with copper band on right side (X_max = 1.90).
  k.cyl(1.54, 0, 0.56, 0.32, 0.46, C.hinoki, 0.36)
  k.cyl(1.54, 0.18, 0.56, 0.35, 0.08, C.copperLight)
  k.water.cyl(1.54, 0.30, 0.56, 0.29, 0.10, C.waterOnsen)
}

// 20. btSpaJacuzzi (2×2): LEGO 积木风大理石嵌入式按摩浴缸（台高 1.10）、宽石阶、瀑布龙头、多气泡水与香薰蜡烛
function btSpaJacuzzi(k: Kit) {
  // Recessed stone plinth & thick Carrera marble surround walls (Z_back = -1.85 >= -1.86, top y = 1.10).
  k.box(0, 0, -0.23, 3.60, 0.14, 3.16, C.stoneDark)
  k.box(0, 0.14, -1.60, 3.74, 0.96, 0.50, C.marble)
  k.box(0, 0.14, 1.14, 3.74, 0.96, 0.48, C.marble)
  k.box(-1.61, 0.14, -0.23, 0.52, 0.96, 2.28, C.marble)
  k.box(1.61, 0.14, -0.23, 0.52, 0.96, 2.28, C.marble)
  // Crisp marble vein inlays.
  k.box(-0.82, 1.07, 1.14, 1.20, 0.04, 0.08, C.marbleVein, 0, 0, 0.22)
  k.box(0.88, 1.07, -1.60, 1.10, 0.04, 0.08, C.marbleVein, 0, 0, -0.20)

  // Wide chunky front marble entry step (Z_max = 1.91 <= 1.96).
  k.box(0, 0, 1.62, 2.56, 0.12, 0.52, C.stoneDark)
  k.box(0, 0.12, 1.62, 2.68, 0.42, 0.58, C.marble)

  // Basin floor, dual dark padded headrests & chunky chrome waterfall faucet.
  k.box(0, 0.14, -0.23, 2.72, 0.18, 2.26, C.porcelainShade)
  for (const hx of [-0.74, 0.74]) {
    k.box(hx, 1.04, -1.40, 0.74, 0.20, 0.28, C.iron, 0, 0.22)
  }
  k.box(0, 1.10, -1.58, 0.56, 0.20, 0.28, C.chromeLight)
  k.box(0, 1.18, -1.34, 0.44, 0.10, 0.28, C.chrome)

  // Translucent turquoise jacuzzi water (k.water) + chunky bubble clusters.
  k.water.box(0, 0.32, -0.23, 2.70, 0.68, 2.24, C.waterSpa)
  const bubbles: Array<[number, number, number]> = [
    [-0.90, -0.82, 0.20], [-0.66, -0.92, 0.14], [-1.02, -0.58, 0.14],
    [0.86, -0.80, 0.19], [1.02, -0.58, 0.14], [0.64, -0.92, 0.13],
    [-0.84, 0.52, 0.18], [-0.62, 0.62, 0.13], [0.84, 0.48, 0.19],
    [0.62, 0.60, 0.13], [0.06, -0.18, 0.16], [-0.16, -0.06, 0.12],
  ]
  for (const [bx, bz, br] of bubbles) {
    // Small bubbles ride 0.025 higher, so overlapping tops never share a plane.
    k.cyl(bx, br < 0.15 ? 0.985 : 0.96, bz, br, 0.08, C.white)
  }

  // Scented spa candles on left front corner & rolled spa towels on right front corner.
  for (const [cx, cz, ch, cc] of [
    [-1.60, 1.12, 0.32, C.cream],
    [-1.38, 0.96, 0.24, C.blush],
    [-1.66, 0.84, 0.18, C.ochre],
  ]) {
    k.cyl(cx, 1.10, cz, 0.10, ch, cc)
    k.cyl(cx, 1.10 + ch, cz, 0.05, 0.08, C.lampGold, 0.02)
  }
  cylZ(k, 1.64, 1.23, 0.92, 0.13, 0.58, C.white)
  cylZ(k, 1.38, 1.23, 0.92, 0.13, 0.58, C.tealSoft)
}

// ============================================================================
// BATHROOM — VANITIES & SINKS (5)
// ============================================================================

// 21. bnPedestalSink (1×1): LEGO 积木风法式洁白立柱陶瓷洗手盆（台高 1.56、背面齐平 z>=-0.86）、粗鹅颈龙头与皂盒
function bnPedestalSink(k: Kit) {
  // Stepped French porcelain plinth & chunky column pedestal.
  k.box(0, 0, -0.20, 0.84, 0.16, 0.76, C.porcelainShade)
  k.box(0, 0.16, -0.20, 0.68, 0.14, 0.62, C.white)
  k.cyl(0, 0.28, -0.20, 0.28, 0.98, C.white, 0.34)
  k.cyl(0, 1.16, -0.20, 0.38, 0.16, C.porcelain)

  // Sculpted chunky porcelain basin with recessed bowl (top y = 1.56, Z_back = -0.86).
  k.box(0, 1.26, -0.18, 1.54, 0.18, 1.16, C.porcelain)
  k.box(0, 1.40, -0.60, 1.62, 0.16, 0.34, C.white)
  k.box(0, 1.40, 0.32, 1.62, 0.16, 0.20, C.white)
  k.box(-0.70, 1.40, -0.14, 0.22, 0.16, 0.82, C.white)
  k.box(0.70, 1.40, -0.14, 0.22, 0.16, 0.82, C.white)
  k.box(0, 1.40, -0.12, 1.18, 0.06, 0.66, C.porcelainShade)
  k.cyl(0, 1.44, -0.12, 0.09, 0.05, C.chromeDark)
  k.box(0, 1.54, -0.79, 1.60, 0.18, 0.14, C.white)

  // Chunky chrome gooseneck faucet & dual cross knobs.
  k.cyl(0, 1.56, -0.58, 0.07, 0.34, C.chromeLight)
  k.box(0, 1.84, -0.42, 0.10, 0.10, 0.38, C.chromeLight)
  k.cyl(0, 1.74, -0.26, 0.083, 0.14, C.chrome)
  for (const sx of [-0.28, 0.28]) {
    k.cyl(sx, 1.56, -0.58, 0.07, 0.12, C.chrome)
    k.box(sx, 1.66, -0.58, 0.16, 0.06, 0.06, C.chromeLight)
  }

  // Ceramic soap dish & bright emerald soap bar on right rim.
  k.box(0.54, 1.56, -0.54, 0.34, 0.07, 0.24, C.ivory)
  k.box(0.54, 1.62, -0.54, 0.24, 0.08, 0.16, C.emerald)
}

// 22. bnOakMirrorVanity (2×1, lamp): LEGO 积木风原木洗漱柜（台高 1.56）+ 台上盆 + 宽镜柜（顶 3.04）+ 顶暖光灯条（lamp.box）
function bnOakMirrorVanity(k: Kit, lamp: Kit) {
  // Chunky oak legs (r = 0.11) & lower slatted towel shelf.
  for (const sx of [-1.62, 1.62]) {
    for (const sz of [-0.70, 0.36]) {
      k.cyl(sx, 0, sz, 0.11, 0.32, C.oakDark, 0.11)
    }
  }
  for (const sz of [-0.52, -0.16, 0.20]) {
    k.box(0, 0.28, sz, 3.38, 0.10, 0.28, C.oakLight)
  }
  // Folded cream & sage towels on lower shelf.
  k.box(0.90, 0.38, -0.16, 0.78, 0.18, 0.64, C.cream)
  k.box(0.90, 0.56, -0.16, 0.72, 0.16, 0.58, C.sageLight)

  // Chunky oak vanity cabinet with twin wide drawers (Z_back = -0.85 >= -0.86).
  k.box(0, 0.74, -0.17, 3.56, 0.68, 1.36, C.oak)
  k.box(0, 0.78, 0.52, 3.40, 0.28, 0.12, C.oakLight)
  k.box(0, 1.10, 0.52, 3.40, 0.28, 0.12, C.oakLight)
  k.box(0, 1.06, 0.53, 3.42, 0.06, 0.08, C.oakDark)
  k.box(0, 0.92, 0.59, 0.54, 0.07, 0.08, C.oakDark)
  k.box(0, 1.24, 0.59, 0.54, 0.07, 0.08, C.oakDark)

  // Thick white countertop (top y = 1.56, Z_back = -0.86) + raised ceramic vessel basin.
  k.box(0, 1.42, -0.16, 3.68, 0.14, 1.40, C.white)
  const vx = -0.58
  k.cyl(vx, 1.56, -0.10, 0.54, 0.32, C.white, 0.58)
  k.cyl(vx, 1.84, -0.10, 0.46, 0.06, C.porcelainShade)
  k.cyl(vx, 1.87, -0.10, 0.09, 0.05, C.chromeDark)
  k.cyl(vx, 1.56, -0.68, 0.07, 0.54, C.chromeLight)
  k.box(vx, 2.02, -0.52, 0.10, 0.10, 0.38, C.chromeLight)

  // Chunky rinse tumblers, toothbrushes & soap dispenser on right counter.
  k.cyl(0.84, 1.56, -0.24, 0.13, 0.24, C.tealSoft, 0.14)
  k.box(0.79, 1.76, -0.24, 0.06, 0.22, 0.06, C.white, 0.16)
  k.box(0.89, 1.76, -0.22, 0.06, 0.20, 0.06, C.terracotta, -0.14)
  k.cyl(1.18, 1.56, -0.28, 0.12, 0.22, C.cream, 0.13)
  k.cyl(1.50, 1.56, -0.36, 0.13, 0.26, C.ivory, 0.10)
  k.cyl(1.50, 1.82, -0.36, 0.06, 0.10, C.chrome)

  // Wall-mounted oak mirror cabinet (Z_back = -0.86, top y = 3.02).
  k.box(0, 1.98, -0.70, 3.38, 1.04, 0.32, C.oak)
  framedMirror(k, 0, 2.02, -0.54, 3.24, 0.96, C.oakLight, 0.10, 0.10)

  // Bold warm overhead light bar using lamp.box ONLY (top y = 3.14, Z_back = -0.86).
  k.box(0, 3.02, -0.70, 3.32, 0.12, 0.32, C.oakDark)
  lamp.box(0, 2.96, -0.52, 3.10, 0.14, 0.18, C.lampWarm)
}

// 23. bnDoubleMarble (2×1, lamp): LEGO 积木风双人大理石洗漱台（台高 1.58）+ 双盆金龙头 + 宽金镜（顶 3.08）+ 双壁灯（lamp.box）
function bnDoubleMarble(k: Kit, lamp: Kit) {
  // Chunky brass feet (r = 0.09) & solid lower gold rail plinth.
  for (const sx of [-1.72, 0, 1.72]) {
    for (const sz of [-0.70, 0.38]) {
      k.cyl(sx, 0, sz, 0.09, 0.26, C.brass, 0.09)
    }
  }
  k.box(0, 0.22, -0.16, 3.66, 0.12, 1.32, C.brass)

  // Cream-white double vanity body with 4 chunky doors & brass handles (Z_back = -0.84 >= -0.86).
  k.box(0, 0.32, -0.16, 3.74, 1.10, 1.36, C.ivory)
  for (const dx of [-1.36, -0.48, 0.48, 1.36]) {
    k.box(dx, 0.38, 0.53, 0.80, 0.98, 0.10, C.white)
    const hx = dx + (dx === -1.36 || dx === 0.48 ? 0.26 : -0.26)
    k.box(hx, 0.74, 0.59, 0.07, 0.30, 0.07, C.brassLight)
  }

  // Thick veined marble countertop (top y = 1.58, Z_back = -0.86) & backsplash.
  k.box(0, 1.42, -0.15, 3.82, 0.16, 1.42, C.marble)
  k.box(0, 1.58, -0.80, 3.82, 0.20, 0.12, C.marble)
  k.box(0, 1.545, 0.41, 2.20, 0.04, 0.08, C.marbleVein)

  // Dual symmetric porcelain basins + chunky gold faucets.
  for (const sx of [-1.02, 1.02]) {
    k.box(sx, 1.56, -0.06, 1.18, 0.10, 0.88, C.white)
    k.box(sx, 1.62, -0.06, 0.96, 0.06, 0.66, C.porcelainShade)
    k.cyl(sx, 1.65, -0.06, 0.08, 0.05, C.brassDark)
    k.cyl(sx, 1.58, -0.62, 0.07, 0.32, C.brassLight)
    k.box(sx, 1.84, -0.48, 0.10, 0.10, 0.34, C.brassLight)
  }

  // Center gold tray with diffuser & folded teal towel.
  k.box(0, 1.58, -0.14, 0.58, 0.07, 0.46, C.brass)
  k.cyl(-0.12, 1.64, -0.18, 0.09, 0.22, C.ivory, 0.07)
  k.box(0.14, 1.64, -0.10, 0.26, 0.12, 0.30, C.tealSoft)

  // Wide chunky gold-framed mirror above (Z_back = -0.86, top y = 3.08).
  framedMirror(k, 0, 1.92, -0.80, 2.86, 1.16, C.brass, 0.12, 0.12)

  // Flanking chunky brass warm-glow wall sconces using lamp.box ONLY (Z_back = -0.86).
  for (const sx of [-1.68, 1.68]) {
    k.box(sx, 2.28, -0.81, 0.22, 0.40, 0.10, C.brass)
    k.box(sx, 2.44, -0.70, 0.10, 0.10, 0.20, C.brassDark)
    k.box(sx, 2.24, -0.64, 0.24, 0.08, 0.24, C.brass)
    lamp.box(sx, 2.32, -0.64, 0.22, 0.40, 0.22, C.lampWarm)
    k.box(sx, 2.72, -0.64, 0.24, 0.08, 0.24, C.brassLight)
  }
}

// 24. bnCeramicCabinet (1×1): LEGO 积木风紧凑蓝灰漆面洗漱柜（台高 1.56、背面 z>=-0.86）+ 白瓷盆与侧挂毛巾环
function bnCeramicCabinet(k: Kit) {
  // Four chunky tapered feet (r = 0.09, h = 0.24).
  for (const sx of [-0.62, 0.62]) {
    for (const sz of [-0.70, 0.24]) {
      k.cyl(sx, 0, sz, 0.09, 0.24, C.slateBlueDark, 0.09)
    }
  }
  // Compact slate-blue shaker vanity cabinet (Z_back = -0.85 >= -0.86).
  k.box(0, 0.24, -0.23, 1.50, 1.16, 1.24, C.slateBlue)
  for (const dx of [-0.35, 0.35]) {
    k.box(dx, 0.32, 0.40, 0.66, 1.00, 0.10, C.slateBlueDark)
    k.box(dx, 0.40, 0.43, 0.50, 0.84, 0.08, C.slateBlue)
    cylZ(k, dx - Math.sign(dx) * 0.18, 0.92, 0.48, 0.065, 0.08, C.brassLight)
  }

  // Thick glossy white ceramic countertop (top y = 1.56, Z_back = -0.86) & recessed sink.
  k.box(0, 1.40, -0.21, 1.60, 0.16, 1.30, C.white)
  k.box(0, 1.52, -0.10, 1.08, 0.06, 0.72, C.porcelainShade)
  k.cyl(0, 1.55, -0.10, 0.08, 0.05, C.chromeDark)
  // Chunky chrome faucet & ivory soap pump.
  k.cyl(0, 1.56, -0.66, 0.07, 0.30, C.chromeLight)
  k.box(0, 1.80, -0.52, 0.10, 0.10, 0.32, C.chromeLight)
  k.cyl(-0.54, 1.56, -0.62, 0.11, 0.24, C.ivory, 0.09)
  k.cyl(-0.54, 1.80, -0.62, 0.05, 0.08, C.chrome)

  // Side-mounted chunky chrome towel ring & hanging cream hand towel on right flank (X_max = 0.93 <= 0.96).
  cylX(k, 0.80, 1.14, -0.14, 0.07, 0.12, C.chrome)
  k.box(0.86, 1.04, -0.14, 0.08, 0.18, 0.34, C.chromeLight)
  k.box(0.86, 0.56, -0.14, 0.12, 0.54, 0.38, C.cream)
  k.box(0.88, 0.66, -0.14, 0.10, 0.08, 0.42, C.slateBlue)
}

// 25. bnBrassVintage (2×1, lamp): LEGO 积木风深绿护墙复古黄铜洗漱台（台高 1.58）+ 椭圆金镜（顶 3.12）+ 双灯笼（lamp.box）
function bnBrassVintage(k: Kit, lamp: Kit) {
  // Deep forest-emerald wainscoted back wall panel (Z_back = -0.86).
  k.box(0, 0, -0.79, 3.74, 1.84, 0.14, C.emerald)
  for (let i = -3; i <= 3; i++) {
    k.box(i * 0.48, 0.16, -0.72, 0.08, 1.54, 0.06, C.emeraldDark)
  }
  k.box(0, 1.76, -0.75, 3.80, 0.12, 0.18, C.emeraldDark)

  // Chunky tubular brass stand (r = 0.09) & lower slatted brass towel shelf.
  for (const sx of [-1.56, 1.56]) {
    for (const sz of [-0.64, 0.40]) {
      k.cyl(sx, 0, sz, 0.09, 1.44, C.brass, 0.09)
    }
  }
  for (const sz of [-0.44, -0.12, 0.20]) {
    k.box(0, 0.30, sz, 3.18, 0.08, 0.12, C.brassLight)
  }
  cylZ(k, -0.84, 0.50, -0.12, 0.13, 0.72, C.cream)
  cylZ(k, -0.54, 0.50, -0.12, 0.13, 0.72, C.ivory)

  // Deep emerald upper drawer apron with chunky brass cup pulls.
  k.box(0, 0.88, -0.12, 3.24, 0.54, 1.24, C.emerald)
  for (const dx of [-0.78, 0.78]) {
    k.box(dx, 0.96, 0.50, 1.38, 0.38, 0.10, C.emeraldDark)
    k.box(dx, 1.12, 0.56, 0.30, 0.10, 0.08, C.brassLight)
  }

  // Thick cream marble counter (top y = 1.58) + oval porcelain basin + antique brass bridge faucet.
  k.box(0, 1.42, -0.12, 3.52, 0.16, 1.40, C.marble)
  k.cyl(0, 1.54, -0.06, 0.64, 0.08, C.white)
  k.cyl(0, 1.58, -0.06, 0.52, 0.06, C.porcelainShade)
  for (const sx of [-0.28, 0.28]) {
    k.cyl(sx, 1.58, -0.60, 0.07, 0.28, C.brass)
    k.box(sx, 1.84, -0.60, 0.18, 0.07, 0.07, C.brassLight)
  }
  cylX(k, 0, 1.74, -0.60, 0.065, 0.56, C.brass)
  k.cyl(0, 1.74, -0.60, 0.065, 0.36, C.brassLight)
  k.box(0, 2.02, -0.44, 0.10, 0.10, 0.38, C.brassLight)
  k.cyl(0, 1.92, -0.28, 0.083, 0.14, C.brass)

  // Chunky vertical oval antique brass mirror (y = 1.86..3.12, Z_back = -0.86).
  // The boxes only fill the waist between the two discs, recessed 0.02 from their faces.
  k.box(0, 2.42, -0.80, 1.12, 0.14, 0.08, C.brass)
  cylZ(k, 0, 2.56, -0.80, 0.56, 0.12, C.brass)
  cylZ(k, 0, 2.42, -0.80, 0.56, 0.12, C.brass)
  k.box(0, 2.42, -0.74, 0.92, 0.14, 0.04, C.mirror)
  cylZ(k, 0, 2.56, -0.73, 0.46, 0.06, C.mirror)
  cylZ(k, 0, 2.42, -0.73, 0.46, 0.06, C.mirror)
  k.box(-0.14, 2.38, -0.695, 0.10, 0.54, 0.03, C.mirrorGlint, -0.45)

  // Flanking chunky vintage brass warm-glow lanterns using lamp.box ONLY (Z_back = -0.86).
  for (const sx of [-1.06, 1.06]) {
    cylZ(k, sx, 2.54, -0.81, 0.14, 0.10, C.brass)
    k.box(sx, 2.50, -0.70, 0.10, 0.10, 0.24, C.brassDark)
    k.box(sx, 2.34, -0.58, 0.28, 0.08, 0.28, C.brass)
    lamp.box(sx, 2.42, -0.58, 0.24, 0.34, 0.24, C.lampWarm)
    k.box(sx, 2.76, -0.58, 0.30, 0.09, 0.30, C.brassLight)
    k.cyl(sx, 2.85, -0.58, 0.07, 0.08, C.brass)
  }
}

// ============================================================================
// TOILET — TOILETS (5)
// ============================================================================

// 26. tfClassicWhite (1×1): LEGO 积木风白色经典分体水箱坐便器（座高 0.96、背面 z>=-0.86）+ 粗立式纸巾架
function tfClassicWhite(k: Kit) {
  const tx = -0.14
  // Chunky porcelain pedestal & plump bowl.
  k.cyl(tx, 0, 0.02, 0.32, 0.46, C.porcelainShade, 0.38)
  k.cyl(tx, 0.40, 0.18, 0.40, 0.44, C.white, 0.46)
  k.box(tx, 0.40, -0.18, 0.84, 0.44, 0.62, C.white)
  // Thick seat ring & closed lid (top y = 0.96).
  k.cyl(tx, 0.82, 0.18, 0.46, 0.08, C.porcelain)
  k.box(tx, 0.82, -0.10, 0.86, 0.06, 0.44, C.porcelain)
  k.cyl(tx, 0.88, 0.18, 0.42, 0.08, C.white)
  k.box(tx, 0.88, -0.08, 0.845, 0.06, 0.40, C.white)
  k.box(tx, 0.88, -0.32, 0.46, 0.10, 0.10, C.chrome)

  // Thick rear cistern tank (Z_back = -0.86) + chunky chrome flush lever.
  k.box(tx, 0.82, -0.62, 0.94, 0.80, 0.48, C.white)
  k.box(tx, 1.62, -0.60, 1.00, 0.12, 0.52, C.porcelain)
  k.box(tx - 0.54, 1.48, -0.56, 0.18, 0.08, 0.08, C.chromeLight)

  // Chunky freestanding chrome toilet-paper holder on right (x = +0.66).
  k.cyl(0.66, 0, -0.12, 0.22, 0.10, C.chromeDark)
  k.cyl(0.66, 0.10, -0.12, 0.06, 1.06, C.chromeLight)
  cylX(k, 0.66, 1.12, -0.12, 0.16, 0.28, C.white)
  cylX(k, 0.66, 1.12, -0.12, 0.06, 0.32, C.oakDark)
  k.box(0.66, 0.84, 0.02, 0.24, 0.28, 0.06, C.ivory)
}

// 27. tfSmartBidet (1×1): LEGO 积木风一体无水箱智能马桶（座高 0.96、背面 z>=-0.86）+ 蓝光底灯与侧边控制面板
function tfSmartBidet(k: Kit) {
  // Smooth skirted one-piece tankless body (Z_back = -0.84 >= -0.86).
  k.box(0, 0, -0.32, 0.96, 0.86, 1.04, C.white)
  k.cyl(0, 0, 0.26, 0.48, 0.86, C.white)
  // Vivid blue nightlight strip under front skirt.
  k.box(0, 0.04, 0.72, 0.48, 0.08, 0.08, C.ledBlue)

  // Thick contoured smart lid (top y = 0.96) & raised rear electronic head.
  k.cyl(0, 0.84, 0.26, 0.46, 0.12, C.porcelain)
  k.box(0, 0.84, -0.22, 0.92, 0.10, 0.84, C.porcelain)
  k.box(0, 0.92, -0.60, 0.96, 0.18, 0.50, C.white)
  k.box(0, 1.06, -0.60, 0.88, 0.07, 0.20, C.chromeLight)

  // Chunky right-side bidet control wing with bold tactile LED buttons.
  k.box(0.62, 0.78, -0.22, 0.34, 0.12, 0.64, C.porcelain)
  k.box(0.64, 0.88, -0.22, 0.24, 0.06, 0.52, C.iron)
  k.box(0.64, 0.91, -0.38, 0.10, 0.06, 0.10, C.ledBlue)
  k.box(0.64, 0.91, -0.22, 0.10, 0.06, 0.10, C.terracottaLight)
  k.box(0.64, 0.91, -0.06, 0.10, 0.06, 0.10, C.ledGreen)
}

// 28. tfVintageHighTank (1×1): LEGO 积木风英伦高位挂墙水箱马桶（座高 0.96、高位水箱顶 2.80、背面 z>=-0.86）+ 粗黄铜冲水管拉链
function tfVintageHighTank(k: Kit) {
  // Molded classic porcelain pedestal & bowl.
  k.cyl(0, 0, 0.10, 0.38, 0.16, C.porcelainShade)
  k.cyl(0, 0.14, 0.10, 0.30, 0.34, C.white, 0.36)
  k.cyl(0, 0.44, 0.20, 0.40, 0.40, C.white, 0.46)
  k.box(0, 0.44, -0.16, 0.82, 0.40, 0.56, C.white)

  // Chunky mahogany wood toilet seat & lid (top y = 0.96) with brass hinges.
  k.cyl(0, 0.82, 0.20, 0.46, 0.08, C.mahogany)
  k.box(0, 0.82, -0.10, 0.84, 0.06, 0.44, C.mahogany)
  k.cyl(0, 0.88, 0.20, 0.42, 0.08, C.walnutLight)
  k.box(0, 0.88, -0.08, 0.78, 0.06, 0.40, C.walnutLight)
  k.box(0, 0.88, -0.32, 0.48, 0.10, 0.10, C.brassLight)

  // High wall-mounted Victorian walnut cistern (top y = 2.80, Z_back = -0.86).
  k.box(0, 2.16, -0.56, 1.24, 0.52, 0.60, C.walnut)
  k.box(0, 2.24, -0.24, 1.02, 0.38, 0.08, C.mahogany)
  k.box(0, 2.68, -0.54, 1.36, 0.12, 0.64, C.walnutLight)
  for (const sx of [-0.46, 0.46]) {
    k.box(sx, 1.84, -0.80, 0.12, 0.32, 0.12, C.brass)
    k.box(sx, 2.02, -0.62, 0.10, 0.10, 0.44, C.brass, 0, -0.58)
  }

  // Thick brass flush downpipe & wall pipe clips.
  k.cyl(0, 0.64, -0.60, 0.08, 1.56, C.brassLight)
  k.box(0, 0.60, -0.44, 0.16, 0.16, 0.42, C.brass)
  for (const py of [1.20, 1.72]) {
    k.box(0, py, -0.71, 0.20, 0.10, 0.30, C.brassDark)
  }

  // Chunky brass pull-lever, beaded pull rod & porcelain teardrop pull handle.
  k.box(0.62, 2.40, -0.50, 0.24, 0.08, 0.08, C.brass)
  k.cyl(0.68, 1.44, -0.50, 0.045, 0.98, C.brassLight)
  for (const by of [1.66, 1.94, 2.22]) {
    k.cyl(0.68, by, -0.50, 0.065, 0.06, C.brass)
  }
  k.cyl(0.68, 1.24, -0.50, 0.08, 0.24, C.white, 0.06)
}

// 29. tfWallHung (1×1): LEGO 积木风隐蔽假墙水箱 + 悬空壁挂坐便器（座高 0.96、背面 z>=-0.86）+ 双按银色冲水板
function tfWallHung(k: Kit) {
  // Half-height concealed-cistern false wall (Z_back = -0.86) + oak display ledge.
  k.box(0, 0, -0.58, 1.86, 2.02, 0.56, C.ivory)
  k.box(0, 1.12, -0.29, 1.82, 0.10, 0.06, C.marbleVein)
  k.box(0, 2.02, -0.56, 1.90, 0.14, 0.60, C.oakLight)
  k.cyl(-0.56, 2.16, -0.56, 0.14, 0.26, C.emerald, 0.10)
  k.box(0.42, 2.16, -0.54, 0.50, 0.16, 0.38, C.white)

  // Chunky brushed chrome dual-flush actuator plate.
  k.box(0, 1.44, -0.28, 0.60, 0.36, 0.08, C.chrome)
  k.box(-0.09, 1.51, -0.23, 0.24, 0.22, 0.06, C.chromeLight)
  k.box(0.16, 1.51, -0.23, 0.14, 0.22, 0.06, C.chromeLight)

  // Cantilevered floating wall-hung porcelain bowl (clear floor gap y = 0..0.38, seat top y = 0.96).
  k.box(0, 0.38, -0.02, 0.88, 0.48, 0.60, C.white)
  k.cyl(0, 0.38, 0.30, 0.44, 0.48, C.white)
  k.box(0, 0.84, 0.00, 0.86, 0.10, 0.56, C.porcelain)
  k.cyl(0, 0.84, 0.30, 0.42, 0.12, C.porcelain)
}

// 30. tfCreamRound (1×1): LEGO 积木风奶油杏色圆润胶囊坐便器（座高 0.96、圆拱水箱、背面 z>=-0.86）+ 金色圆冲水钮
function tfCreamRound(k: Kit) {
  // Plump rounded apricot-cream capsule pedestal & bowl.
  k.cyl(0, 0, 0.06, 0.40, 0.40, C.apricotShade, 0.46)
  k.cyl(0, 0.36, 0.18, 0.48, 0.48, C.apricotCream)
  k.box(0, 0.36, -0.18, 0.94, 0.46, 0.58, C.apricotCream)

  // Thick rounded pale-ivory capsule lid (top y = 0.96).
  k.cyl(0, 0.84, 0.18, 0.46, 0.12, C.ivory)
  k.box(0, 0.82, -0.10, 0.88, 0.12, 0.44, C.ivory)

  // Chunky domed pill-shaped cream cistern tank (Z_back = -0.86).
  k.box(0, 0.76, -0.60, 0.72, 0.78, 0.52, C.apricotCream)
  k.cyl(-0.36, 0.76, -0.60, 0.26, 0.80, C.apricotCream)
  k.cyl(0.36, 0.76, -0.60, 0.26, 0.80, C.apricotCream)
  cylX(k, 0, 1.56, -0.60, 0.24, 0.74, C.apricotCream)
  k.cyl(-0.36, 1.52, -0.60, 0.24, 0.16, C.apricotCream, 0.18)
  k.cyl(0.36, 1.52, -0.60, 0.24, 0.16, C.apricotCream, 0.18)
  // Chunky champagne-gold dual-press round button on crest.
  k.cyl(0, 1.78, -0.60, 0.14, 0.08, C.brassLight)
  k.box(0, 1.84, -0.60, 0.06, 0.04, 0.24, C.brassDark)
}

// ============================================================================
// TOILET — STORAGE CABINETS & ORGANIZERS (5)
// ============================================================================

// 31. tsSlimRack (1×1): LEGO 积木风窄缝多层白木滚轮收纳架（总高 2.36）+ 叠放卷纸、清洁瓶与香薰罐
function tsSlimRack(k: Kit) {
  // Four chunky dark caster wheels (r = 0.09, h = 0.14).
  for (const sx of [-0.42, 0.42]) {
    for (const sz of [-0.64, 0.64]) {
      k.cyl(sx, 0, sz, 0.09, 0.14, C.iron)
    }
  }
  // Four chunky white vertical posts (0.14×0.14, y = 0.12..2.36).
  for (const sx of [-0.46, 0.46]) {
    for (const sz of [-0.70, 0.70]) {
      k.box(sx, 0.12, sz, 0.14, 2.24, 0.14, C.white)
    }
  }
  // Four thick honey-oak shelves with chunky white side guard rails.
  for (const sy of [0.16, 0.76, 1.36, 1.96]) {
    k.box(0, sy, 0, 0.94, 0.12, 1.44, C.oakLight)
    for (const sx of [-0.46, 0.46]) {
      k.box(sx, sy + 0.22, 0, 0.09, 0.09, 1.40, C.white)
    }
  }
  k.box(0, 2.26, 0, 1.06, 0.10, 1.54, C.white)

  // Tier 1: chunky cleaner bottles & brush holder.
  k.cyl(-0.16, 0.28, 0.34, 0.13, 0.36, C.slateBlue, 0.09)
  k.box(-0.16, 0.62, 0.38, 0.08, 0.10, 0.12, C.white, 0, 0.30)
  k.cyl(0.18, 0.28, 0.22, 0.12, 0.32, C.tealSoft, 0.09)
  k.cyl(0, 0.28, -0.36, 0.16, 0.30, C.porcelain)
  k.cyl(0, 0.56, -0.36, 0.05, 0.24, C.chrome)

  // Tier 2: stacked chunky toilet paper rolls.
  for (const [rx, ry, rz] of [
    [-0.18, 0.88, -0.30], [0.18, 0.88, -0.30],
    [-0.18, 0.88, 0.28], [0.18, 0.88, 0.28],
    [0, 1.12, 0.00],
  ]) {
    k.cyl(rx, ry, rz, 0.16, 0.24, C.white)
    k.cyl(rx, ry + 0.22, rz, 0.06, 0.05, C.oakDark)
  }

  // Tier 3: woven basket with plump rolled sage & cream towels.
  k.box(0, 1.48, 0, 0.76, 0.32, 1.16, C.linenDark)
  cylX(k, 0, 1.82, -0.24, 0.13, 0.62, C.sageLight)
  cylX(k, 0, 1.82, 0.24, 0.13, 0.62, C.cream)

  // Tier 4: amber diffuser bottle & apothecary jar.
  k.cyl(-0.08, 2.08, 0.26, 0.14, 0.24, C.oakDark, 0.10)
  k.cyl(-0.12, 2.28, 0.24, 0.04, 0.28, C.oakLight, 0.04, 0.20, 0.12)
  k.cyl(-0.02, 2.28, 0.28, 0.04, 0.26, C.oakLight, 0.04, -0.18, -0.14)
  // The jar and its lid (top y = 2.24) stay below the top board (underside y = 2.26).
  k.cyl(0.08, 2.08, -0.34, 0.16, 0.11, C.ivory)
  k.cyl(0.08, 2.17, -0.34, 0.14, 0.07, C.oak)
}

// 32. tsMirrorWallCab (1×1, wall): LEGO 积木风壁挂双门镜面吊柜（挂高 1.76..2.95、背板严格齐平 z>=-0.86）+ 开放格与毛巾杆
function tsMirrorWallCab(k: Kit) {
  // Upper closed cabinet carcass flush at Z_back = -0.86 (z = -0.59, depth = 0.54 -> [-0.86, -0.32]).
  // White carcass, shelf and cubby back fit between the oak cheeks (inner faces at x = ±0.73).
  k.box(0, 2.24, -0.59, 1.46, 0.61, 0.54, C.white)
  // Thick honey-oak top cap & full-height oak side cheeks (all flush at Z_back = -0.86, top y = 2.95).
  k.box(0, 2.85, -0.58, 1.66, 0.10, 0.56, C.oakLight)
  k.box(-0.79, 2.00, -0.59, 0.12, 0.86, 0.54, C.oakLight)
  k.box(0.79, 2.00, -0.59, 0.12, 0.86, 0.54, C.oakLight)

  // Open lower toiletry cubby (y = 2.00..2.24, Z_back = -0.86).
  k.box(0, 2.00, -0.59, 1.46, 0.10, 0.54, C.white)
  k.box(0, 2.10, -0.80, 1.46, 0.14, 0.12, C.ivory)
  k.cyl(-0.40, 2.10, -0.54, 0.09, 0.14, C.tealSoft, 0.08)
  k.cyl(0.36, 2.10, -0.54, 0.10, 0.14, C.ochre)

  // Twin chunky front mirror doors (y = 2.24..2.84, Z: -0.34..-0.22).
  for (const sx of [-0.38, 0.38]) {
    framedMirror(k, sx, 2.24, -0.30, 0.74, 0.60, C.chromeLight, 0.08, 0.08)
  }
  for (const sx of [-0.10, 0.10]) {
    k.box(sx, 2.28, -0.22, 0.12, 0.07, 0.08, C.chrome)
  }

  // Integrated chunky bottom chrome towel bar & bright teal hand towel (y = 1.76..2.00).
  for (const sx of [-0.56, 0.56]) {
    k.cyl(sx, 1.86, -0.54, 0.05, 0.16, C.chrome)
  }
  cylX(k, 0, 1.88, -0.54, 0.05, 1.24, C.chromeLight)
  k.box(0, 1.76, -0.54, 0.68, 0.18, 0.18, C.tealSoft)
  k.box(0, 1.80, -0.44, 0.72, 0.06, 0.04, C.white)
}

// 33. tsLaundryHamper (1×1): LEGO 积木风原木框架布艺脏衣篮柜（台高 1.18、总高 1.30）+ 叠好毛巾与香氛罐
function tsLaundryHamper(k: Kit) {
  // Four chunky oak frame posts (0.16×0.16) & thick horizontal slats.
  for (const sx of [-0.72, 0.72]) {
    for (const sz of [-0.56, 0.56]) {
      k.box(sx, 0, sz, 0.16, 1.08, 0.16, C.oak)
    }
    for (const sy of [0.16, 0.56, 0.94]) {
      k.box(sx, sy, 0, 0.12, 0.12, 1.10, C.oakDark)
    }
  }
  for (const sz of [-0.56, 0.56]) {
    k.box(0, 0.14, sz, 1.44, 0.12, 0.12, C.oakDark)
    k.box(0, 0.94, sz, 1.44, 0.12, 0.12, C.oakDark)
  }

  // Plump woven linen fabric laundry basket inside frame with leather strap pull.
  k.box(0, 0.22, 0.02, 1.26, 0.76, 1.02, C.linen)
  k.box(0, 0.88, 0.02, 1.32, 0.14, 1.08, C.linenDark)
  k.box(0, 0.66, 0.54, 0.40, 0.12, 0.10, C.walnutLight)
  // Peeking colorful clothes tucked under top slab.
  k.box(-0.24, 0.96, 0.04, 0.48, 0.12, 0.58, C.slateBlue, 0.06)
  k.box(0.24, 0.96, -0.06, 0.46, 0.12, 0.52, C.blush, -0.05)

  // Solid honey-oak tabletop (top y = 1.18) + folded towel & jar (total top y = 1.30).
  k.box(0, 1.06, 0, 1.66, 0.12, 1.36, C.oakLight)
  k.box(-0.16, 1.18, -0.02, 0.94, 0.10, 0.76, C.cream)
  k.box(-0.16, 1.25, -0.02, 0.98, 0.05, 0.80, C.sageLight)
  k.cyl(0.56, 1.18, 0.10, 0.14, 0.12, C.white)
}

// 34. tsTowelWarmer (1×1, wall): LEGO 积木风壁挂金色电热毛巾架（挂高 1.76..2.96、背板严格齐平 z>=-0.86）+ 双色厚毛巾
function tsTowelWarmer(k: Kit) {
  // Four chunky brass wall mounting flanges flush at Z_back = -0.86 (z = -0.82, len = 0.08).
  for (const sx of [-0.64, 0.64]) {
    for (const sy of [1.92, 2.78]) {
      cylZ(k, sx, sy, -0.82, 0.11, 0.08, C.brassDark)
      cylZ(k, sx, sy, -0.69, 0.06, 0.26, C.brass)
    }
    // Thick vertical brushed-gold manifold rails at z = -0.56 (top y = 2.95).
    k.cyl(sx, 1.80, -0.56, 0.075, 1.12, C.brassLight)
    k.cyl(sx, 2.89, -0.56, 0.085, 0.06, C.brass)
  }
  // Compact chunky bottom-right thermostat module with glowing indicator pip.
  k.box(0.64, 1.76, -0.56, 0.20, 0.18, 0.18, C.brassDark)
  k.box(0.64, 1.82, -0.46, 0.07, 0.06, 0.06, C.terracottaLight)

  // Five thick heated horizontal crossbars.
  for (let i = 0; i < 5; i++) {
    const ry = 1.96 + i * 0.21
    cylX(k, 0, ry, -0.56, 0.055, 1.28, C.brassLight)
  }

  // Upper vibrant coral-terracotta towel draped over 4th bar (y = 2.18..2.66).
  k.box(-0.18, 2.54, -0.56, 0.72, 0.12, 0.22, C.terracottaLight)
  k.box(-0.18, 2.18, -0.47, 0.72, 0.42, 0.10, C.terracottaLight)
  k.box(-0.18, 2.24, -0.65, 0.68, 0.36, 0.08, C.terracotta)
  k.box(-0.18, 2.26, -0.42, 0.76, 0.08, 0.04, C.cream)

  // Lower vibrant teal towel draped over 2nd bar (y = 1.76..2.24).
  k.box(0.20, 2.12, -0.56, 0.66, 0.12, 0.22, C.tealSoft)
  k.box(0.20, 1.76, -0.47, 0.66, 0.42, 0.10, C.tealSoft)
  k.box(0.20, 1.82, -0.65, 0.62, 0.36, 0.08, C.sageDark)
  k.box(0.20, 1.84, -0.42, 0.70, 0.08, 0.04, C.ivory)
}

// 35. tsCleanCloset (1×1): LEGO 积木风立式百叶清洁工具储物柜（总高 2.82、背面 z>=-0.86）+ 露出的拖把水桶刷具格
function tsCleanCloset(k: Kit) {
  // Chunky stone plinth & thick utility cabinet shell (Z_back = -0.86).
  k.box(0, 0, -0.24, 1.66, 0.18, 1.24, C.stoneDark)
  k.box(0, 0.18, -0.79, 1.68, 2.50, 0.14, C.ivory)
  k.box(-0.77, 0.18, -0.24, 0.14, 2.50, 1.24, C.ivory)
  k.box(0.77, 0.18, -0.24, 0.14, 2.50, 1.24, C.ivory)
  k.box(0.20, 0.18, -0.26, 0.12, 2.50, 1.18, C.creamDark)
  k.box(0, 0.18, -0.24, 1.56, 0.12, 1.20, C.creamDark)
  k.box(0, 2.68, -0.21, 1.78, 0.14, 1.30, C.oakLight)

  // Left chunky louvered door with vertical brass handle.
  k.box(-0.28, 0.28, 0.34, 0.90, 2.36, 0.12, C.white)
  for (let i = 0; i < 8; i++) {
    const ly = 0.46 + i * 0.26
    k.box(-0.28, ly, 0.40, 0.72, 0.14, 0.08, C.cream, 0, 0.24)
  }
  k.box(0.08, 1.36, 0.44, 0.08, 0.38, 0.08, C.brass)

  // Right open cleaning-tool bay with detergent box, sponge, bucket, mop & broom.
  k.box(0.48, 2.20, -0.26, 0.48, 0.10, 1.08, C.oakLight)
  k.box(0.46, 2.30, -0.18, 0.32, 0.32, 0.28, C.royalBlue)
  k.box(0.54, 2.30, 0.14, 0.20, 0.12, 0.20, C.ochre)

  k.cyl(0.48, 0.30, -0.42, 0.20, 0.36, C.slateBlue, 0.23)
  k.cyl(0.48, 0.62, -0.42, 0.24, 0.06, C.chromeLight)
  k.cyl(0.48, 0.30, 0.14, 0.10, 0.28, C.ochre, 0.08)
  k.box(0.48, 0.58, 0.18, 0.08, 0.09, 0.14, C.white)

  k.cyl(0.38, 0.48, -0.02, 0.05, 1.72, C.oak, 0.05, -0.04, 0.03)
  k.cyl(0.36, 0.30, 0.04, 0.16, 0.24, C.cream, 0.10)
  k.box(0.48, 1.66, -0.68, 0.44, 0.10, 0.10, C.oakDark)
  k.cyl(0.60, 0.52, -0.14, 0.045, 1.66, C.tealSoft, 0.045, 0.03, -0.03)
  k.box(0.62, 0.30, -0.16, 0.16, 0.24, 0.34, C.oakDark)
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
