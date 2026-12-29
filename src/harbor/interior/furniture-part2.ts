import type { Kit } from '../bricks'
import type { FurnitureBuilder, FurniturePart } from './furniture-part3'
import {
  COATS, INK, PINK, animalEars, animalFace, animalHead, bone, carrot, discOnFront, onFront, pawOnFront, pawOnTop, sunflowerSeed, yarn,
} from './animal-motifs'
import {
  BLOSSOM, BLOSSOM_HEART, FRUITS, LEAF, LEAF_DARK, PIT, SEED, STEM, blossomOn, leafOn, lemonBall, lemonOn, lemonSliceOn, melonBall, melonRoundOn,
  peachBall, peachOn, rindStripesOn, seedsOn, sprig,
} from './fruit-motifs'

// High-saturation brick-style ABS palette harmonized with harbor buildings, park-leisure & line-parts.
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

// Chunky brick-style framed mirror panel with thick bevel border and crisp glossy glints.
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

// 1. lsCreamLoveseat (2×1): 积木风格米白布艺双人沙发、粗短圆木脚、厚实双座垫、翡翠绿/珊瑚橙抱枕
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

// 2. lsCaramelLeather (3×1): 积木风格焦糖真皮三人沙发、厚实方扶手、拉扣高靠背、粗金属底脚与撞色抱枕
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

// 3. lsSageSectional (3×2): 积木风格鼠尾草绿 L 形转角贵妃沙发（长段靠 -Z，贵妃榻伸向右前 +Z）+ 搭毯与四颗厚抱枕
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

// 4. lsVelvetChaise (2×1): 积木风格法式宝蓝丝绒贵妃躺椅、高卷背、粗黄铜脚滚边与圆柱抱枕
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

// 5. lsGreyArmchair (1×1): 积木风格暖灰厚扶手单人沙发 + 软垫脚踏与明黄抱枕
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

// 6. ltOakCoffee (2×1): 积木风格原木茶几、粗壮桌腿与下层厚置物板、茶壶双杯与鲜亮书本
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
  // Chunky brick-style ceramic teapot.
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

// 7. ltMarbleOval (2×1): 积木风格白大理石胶囊茶几、粗香槟金框架、花束托盘与精装书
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

// Television on a console deck at y = 1.20. The screen matches TV_SCREENS in tv-screen.ts.
function flatTv(k: Kit) {
  // Chunky thick-bezel wide flat-screen TV on solid dual feet (top y = 2.68).
  for (const sx of [-0.92, 0.92]) {
    k.box(sx, 1.20, -0.34, 0.16, 0.18, 0.56, C.iron)
  }
  k.box(0, 1.34, -0.38, 3.24, 1.34, 0.18, C.iron)
  k.box(0, 1.44, -0.30, 2.98, 1.14, 0.06, C.screen)
  k.box(-0.62, 1.72, -0.265, 0.16, 0.72, 0.03, C.screenGlint, -0.42)
  k.box(-0.32, 1.60, -0.265, 0.08, 0.52, 0.03, C.screenGlint, -0.42)
  k.box(1.30, 1.37, -0.28, 0.10, 0.06, 0.04, C.ledBlue)
}

// 8. ltMinimalTv (2×1): 积木风格北欧木白电视柜（台面 1.20）+ 厚框宽屏电视（总高 2.68）+ 条形音箱与机顶盒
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

  flatTv(k)

  // Front deck soundbar, potted succulent & chunky remote.
  k.box(0, 1.20, 0.18, 1.56, 0.14, 0.24, C.iron)
  k.box(0, 1.24, 0.30, 1.36, 0.06, 0.04, C.brass)
  k.cyl(1.52, 1.20, 0.22, 0.16, 0.20, C.terracotta, 0.18)
  k.box(1.52, 1.38, 0.22, 0.26, 0.20, 0.26, C.matcha, 0, 0, 0.40)
  k.box(-1.34, 1.20, 0.24, 0.36, 0.07, 0.14, C.iron, 0, 0, 0.20)
  k.box(-1.22, 1.25, 0.22, 0.06, 0.05, 0.06, C.terracotta, 0, 0, 0.20)
}

// 9. ltFireplaceTv (3×1, lamp): 积木风格石砌壁炉电视柜（壁炉暖火 lamp.box、1.46 高台面、厚框大电视与两侧书架）
function ltFireplaceTv(k: Kit, lamp: Kit) {
  // Chunky stone hearth pedestal & masonry firebox surround (back at z = -0.96).
  k.box(0, 0, -0.14, 3.56, 0.20, 1.62, C.stoneDark)
  k.box(0, 0.18, -0.14, 3.60, 0.10, 1.66, C.stone)
  k.box(0, 0.28, -0.84, 3.44, 1.02, 0.24, C.stone)

  // Staggered brick-style stone masonry piers flanking the open firebox.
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

// Turntable and two speakers on a console deck at y = 1.28. The moving parts are used by owner-use.ts.
function vinylDeck(k: Kit, part: FurniturePart, plinth: number, speaker: number) {
  // Top center chunky retro turntable + translucent propped dust cover.
  k.box(0, 1.28, -0.04, 1.32, 0.18, 1.02, plinth)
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

  // Left & right chunky bookshelf speakers.
  for (const sx of [-1.34, 1.34]) {
    k.box(sx, 1.28, -0.08, 0.76, 0.92, 0.72, speaker)
    k.box(sx, 1.34, 0.28, 0.66, 0.80, 0.10, C.iron)
    const cone = part(sx < 0 ? 'coneL' : 'coneR', sx, 1.58, 0.34)
    cylZ(cone, sx, 1.58, 0.34, 0.22, 0.08, C.chromeDark)
    cylZ(cone, sx, 1.58, 0.36, 0.10, 0.08, C.brass)
    cylZ(k, sx, 1.94, 0.34, 0.12, 0.08, C.chromeDark)
    cylZ(k, sx, 1.94, 0.36, 0.06, 0.08, C.brassLight)
  }
}

// 10. ltVinylConsole (2×1): 积木风格胡桃木黑胶影音柜（台面 1.28）+ 唱机、防尘盖、双音箱与彩色唱片格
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

  vinylDeck(k, part, C.walnutDark, C.walnut)
}

// ============================================================================
// LIVING ROOM — RUGS & PLANTS (5)
// ============================================================================

// 11. ldGeoRug (2×2, floor): 积木风格暖米青蓝几何拼花地毯（y=0..0.066，圆角块面拼花与粗流苏）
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

// 12. ldPersianRug (3×2, floor): 积木风格酒红金蓝波斯长地毯（y=0..0.068，多层几何花砖与粗流苏）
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

// 13. ldRoundPlushRug (2×2, floor): 积木风格暖杏奶白同心圆形绒毛地毯（y=0..0.068，外圈立体绒球）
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

// 14. ldFiddleFig (1×1): 积木风格白色条纹阶梯陶盆 + 粗壮树干 + 大块层叠琴叶榕树冠（总高 2.68）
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

  // Thick brick-style tree trunk splitting into 3 sturdy branches.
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

// 15. ldMonsteraPot (1×1): 积木风格红陶盆配粗木十字脚架 + 粗茎与层叠宽阔龟背竹大叶簇（总高 2.44）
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

// 16. btFreeTub (2×1): 积木风格现代洁白独立浴缸（厚缸壁 0.22、沿高 1.14）、清澈蓝水、小黄鸭与粗银立式龙头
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

// 17. btClawfootTub (2×1): 积木风格法式复古猫脚浴缸（四只粗壮金色狮爪脚）、高靠背卷边、粗黄铜电话花洒与蓝水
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

// 18. btGlassShower (2×2): 积木风格干湿分离玻璃淋浴房（总高 3.18、厚黑框 0.16、粗顶喷花洒与洗浴置物台）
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

// 19. btHinokiTub (2×2): 积木风格日式桧木泡澡桶（沿高 1.24）、粗铜箍、柚子热气水面、木踏凳与木桶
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

// 20. btSpaJacuzzi (2×2): 积木风格大理石嵌入式按摩浴缸（台高 1.10）、宽石阶、瀑布龙头、多气泡水与香薰蜡烛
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

// 21. bnPedestalSink (1×1): 积木风格法式洁白立柱陶瓷洗手盆（台高 1.56、背面齐平 z>=-0.86）、粗鹅颈龙头与皂盒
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

// 22. bnOakMirrorVanity (2×1, lamp): 积木风格原木洗漱柜（台高 1.56）+ 台上盆 + 宽镜柜（顶 3.04）+ 顶暖光灯条（lamp.box）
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

// 23. bnDoubleMarble (2×1, lamp): 积木风格双人大理石洗漱台（台高 1.58）+ 双盆金龙头 + 宽金镜（顶 3.08）+ 双壁灯（lamp.box）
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

// 24. bnCeramicCabinet (1×1): 积木风格紧凑蓝灰漆面洗漱柜（台高 1.56、背面 z>=-0.86）+ 白瓷盆与侧挂毛巾环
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

// 25. bnBrassVintage (2×1, lamp): 积木风格深绿护墙复古黄铜洗漱台（台高 1.58）+ 椭圆金镜（顶 3.12）+ 双灯笼（lamp.box）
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

// 26. tfClassicWhite (1×1): 积木风格白色经典分体水箱坐便器（座高 0.96、背面 z>=-0.86）+ 粗立式纸巾架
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

// 27. tfSmartBidet (1×1): 积木风格一体无水箱智能马桶（座高 0.96、背面 z>=-0.86）+ 蓝光底灯与侧边控制面板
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

// 28. tfVintageHighTank (1×1): 积木风格英伦高位挂墙水箱马桶（座高 0.96、高位水箱顶 2.80、背面 z>=-0.86）+ 粗黄铜冲水管拉链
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

// 29. tfWallHung (1×1): 积木风格隐蔽假墙水箱 + 悬空壁挂坐便器（座高 0.96、背面 z>=-0.86）+ 双按银色冲水板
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

// 30. tfCreamRound (1×1): 积木风格奶油杏色圆润胶囊坐便器（座高 0.96、圆拱水箱、背面 z>=-0.86）+ 金色圆冲水钮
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

// 31. tsSlimRack (1×1): 积木风格窄缝多层白木滚轮收纳架（总高 2.36）+ 叠放卷纸、清洁瓶与香薰罐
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

// 32. tsMirrorWallCab (1×1, wall): 积木风格壁挂双门镜面吊柜（挂高 1.76..2.95、背板严格齐平 z>=-0.86）+ 开放格与毛巾杆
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

// 33. tsLaundryHamper (1×1): 积木风格原木框架布艺脏衣篮柜（台高 1.18、总高 1.30）+ 叠好毛巾与香氛罐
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

// 34. tsTowelWarmer (1×1, wall): 积木风格壁挂金色电热毛巾架（挂高 1.76..2.96、背板严格齐平 z>=-0.86）+ 双色厚毛巾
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

// 35. tsCleanCloset (1×1): 积木风格立式百叶清洁工具储物柜（总高 2.82、背面 z>=-0.86）+ 露出的拖把水桶刷具格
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

// ============================================================================
// ANIMAL FURNITURE — SHARED PARTS
// ============================================================================

const CARROT = 0xff7b1c

// Bone cushion leaning back like the cushion behind it. (x, y, z) is its middle.
function bonePillow(k: Kit, x: number, y: number, z: number) {
  const tilt = -0.22, r = 0.12, depth = 0.20
  k.box(x, y - 0.075, z, 0.32, 0.15, depth - 0.05, COATS.dog.pale, 0, tilt)
  for (const sx of [-0.15, 0.15]) {
    for (const up of [-0.124, 0.124]) {
      k.cyl(x + sx, y + up * Math.cos(tilt) - depth / 2, z + up * Math.sin(tilt), r, depth, COATS.dog.pale, r, 0, Math.PI / 2 + tilt)
    }
  }
}

// Bone lying along X on a surface at y. The knobs end 0.02 above the bar, which is h high.
function boneOnTop(k: Kit, x: number, y: number, z: number, len: number, r: number, h: number) {
  k.box(x, y, z, len - r * 2, h, r * 1.3, COATS.dog.pale)
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) k.cyl(x + sx * (len / 2 - r), y - 0.02, z + sz * r * 0.96, r, h + 0.04, COATS.dog.pale)
  }
}

// Pointed ears of width a on an upright board: `top` is its upper edge, `front` its front face.
// Ears and lining stay 0.06 and 0.03 behind the front face. They reach 0.71 a above the board.
function catBoardEars(k: Kit, dx: number, top: number, front: number, a: number, depth: number) {
  for (const side of [-1, 1]) {
    k.box(side * dx, top - a / 2, front - 0.06 - depth / 2, a, a, depth, COATS.cat.coat, Math.PI / 4)
    k.box(side * dx, top + 0.05 - a * 0.29, front - 0.08, a * 0.58, a * 0.58, 0.10, PINK, Math.PI / 4)
  }
}

type Path = ReadonlyArray<readonly [number, number]>

// Closed path round a box of half size hx × hz with nx and nz steps on the sides. nx + nz has to be even.
function boxPath(cx: number, cz: number, hx: number, hz: number, nx: number, nz: number): Path {
  const path: Array<[number, number]> = []
  for (let i = 0; i < nx; i++) path.push([cx - hx + (i / nx) * hx * 2, cz - hz])
  for (let i = 0; i < nz; i++) path.push([cx + hx, cz - hz + (i / nz) * hz * 2])
  for (let i = 0; i < nx; i++) path.push([cx + hx - (i / nx) * hx * 2, cz + hz])
  for (let i = 0; i < nz; i++) path.push([cx - hx, cz + hz - (i / nz) * hz * 2])
  return path
}

// Closed circle of n points, n a multiple of 4.
function roundPath(cx: number, cz: number, r: number, n: number): Path {
  return Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2
    return [cx + Math.sin(a) * r, cz + Math.cos(a) * r] as const
  })
}

// Upright curls of wool along a path. Neighbours differ in height and radius, so overlapping tops never share a plane.
function woolRow(k: Kit, path: Path, y: number, h: number, r: number, c: number = COATS.sheep.coat) {
  path.forEach(([x, z], i) => k.cyl(x, y, z, i % 2 ? r * 0.84 : r, h + [0, 0.05, 0.025, 0.08][i % 4], c))
}

// Feet, base, seat and backrest of a two-seat sofa, without the armrests.
// Seat (top y = 1.02) and backrest measure the same as on lsCreamLoveseat.
function loveseat(k: Kit, trim: number, deck: number, seat: number, seatTop: number, back: number) {
  for (const sx of [-1.52, 1.52]) {
    for (const sz of [-0.62, 0.58]) k.cyl(sx, 0, sz, 0.14, 0.28, C.walnutDark, 0.14)
  }
  k.box(0, 0.26, -0.01, 3.52, 0.18, 1.54, trim)
  k.box(0, 0.42, -0.005, 3.60, 0.26, 1.59, deck)
  for (const sx of [-0.72, 0.72]) {
    k.box(sx, 0.66, 0.08, 1.40, 0.34, 1.38, seat)
    k.box(sx, 0.94, 0.08, 1.30, 0.08, 1.28, seatTop)
    k.box(sx, 0.96, -0.40, 1.38, 0.88, 0.34, seat, 0, -0.14)
  }
  k.box(0, 0.42, -0.66, 3.44, 1.30, 0.40, back)
  cylX(k, 0, 1.72, -0.66, 0.20, 3.48, back)
}

// Armchair body: seat top y = 1.02 and front edge z = 0.62, inner arm faces x = ±0.56.
// The front of the back cushion passes z = -0.28 at the seat.
function clubChair(k: Kit, base: number, seat: number, seatTop: number, shell: number, backWidth: number) {
  k.box(0, 0.26, -0.07, 1.62, 0.36, 1.18, base)
  k.box(0, 0.60, 0.10, 1.12, 0.36, 1.04, seat)
  k.box(0, 0.94, 0.10, 1.02, 0.08, 0.94, seatTop)
  for (const sx of [-0.74, 0.74]) {
    k.box(sx, 0.44, -0.04, 0.36, 0.72, 1.20, shell)
    cylZ(k, sx, 1.16, -0.04, 0.18, 1.26, shell)
  }
  k.box(0, 0.46, -0.56, backWidth, 1.34, 0.28, shell)
  k.box(0, 0.96, -0.467, 1.10, 0.84, 0.30, seat, 0, -0.10)
}

// Hollow oval tub filled with water: walls from y = 0.26, rim top y = 1.14, water top y = 0.96.
// Reaches 1.70 to both sides of cx and 0.76 to the front and rear.
function tubShell(k: Kit, cx: number, wall: number, rim: number, belly: number) {
  k.box(cx, 0.20, 0, 1.88, 0.14, 1.38, belly)
  for (const end of [-1, 1]) {
    k.cyl(cx + end * 0.92, 0.20, 0, 0.68, 0.12, belly)
    const ex = cx + end * 0.94
    for (let i = -3; i <= 3; i++) {
      const a = (i / 3) * (Math.PI / 2)
      const px = ex + end * Math.cos(a) * 0.62
      const pz = Math.sin(a) * 0.62
      k.box(px, 0.26, pz, 0.22, 0.78, 0.34, wall, 0, 0, -end * a)
      k.box(px, 1.00, pz, 0.28, 0.14, 0.39, rim, 0, 0, -end * a)
    }
    k.water.cyl(cx + end * 0.88, 0.30, 0, 0.54, 0.64, C.waterBlue)
  }
  for (const side of [-1, 1]) {
    k.box(cx, 0.26, side * 0.63, 1.94, 0.78, 0.20, wall)
    k.box(cx, 1.00, side * 0.63, 1.96, 0.14, 0.26, rim)
  }
  k.water.box(cx, 0.30, 0, 1.84, 0.66, 1.06, C.waterBlue)
}

// Pedestal, bowl, seat ring and closed lid (top y = 0.96), centred on x = 0.
function closedToilet(k: Kit, seatC: number, lidC: number) {
  k.cyl(0, 0, 0.02, 0.32, 0.46, C.porcelainShade, 0.38)
  k.cyl(0, 0.40, 0.18, 0.40, 0.44, C.white, 0.46)
  k.box(0, 0.40, -0.18, 0.84, 0.44, 0.62, C.white)
  k.cyl(0, 0.82, 0.18, 0.46, 0.08, seatC)
  k.box(0, 0.82, -0.12, 0.90, 0.06, 0.48, seatC)
  k.cyl(0, 0.88, 0.18, 0.42, 0.08, lidC)
  k.box(0, 0.88, -0.10, 0.84, 0.06, 0.40, lidC)
}

// Upright spare paper roll with a cardboard core.
function paperRoll(k: Kit, x: number, y: number, z: number, r: number, h: number) {
  k.cyl(x, y, z, r, h, C.white)
  k.cyl(x, y + h - 0.02, z, r * 0.4, 0.045, C.oakDark)
}

// ============================================================================
// LIVING ROOM — ANIMAL FURNITURE (15)
// ============================================================================

// 36. ldCatTree (1×1): 三层猫爬架（总高 3.26、背面 z>=-0.86）、剑麻柱、猫脸形洞口的猫窝、蹲在顶层垂着尾巴的橘猫与垂挂毛线球
function ldCatTree(k: Kit) {
  const cat = COATS.cat
  // Oak base with a sky-blue carpet inlay.
  k.box(0, 0, 0.02, 1.80, 0.16, 1.68, C.oakDark)
  k.box(0, 0.14, 0.02, 1.66, 0.08, 1.54, C.oakLight)

  // Sisal posts wound with rope.
  const post = (x: number, z: number, y: number, top: number) => {
    k.cyl(x, y, z, 0.15, top - y, C.linen)
    for (let ry = y + 0.10; ry < top - 0.12; ry += 0.15) k.cyl(x, ry, z, 0.18, 0.08, C.linenDark)
  }
  post(0.54, 0.04, 0.20, 1.52)
  post(-0.42, -0.42, 1.10, 2.08)

  // Cat house. The opening is a cat's head: a round hole with two ears.
  k.box(-0.28, 0.20, -0.08, 1.00, 0.80, 1.12, cat.accent)
  const hx = -0.28, hy = 0.55, hz = 0.48
  discOnFront(k, hx, hy, hz, 0.32, 0.03, cat.pale)
  discOnFront(k, hx, hy - 0.02, hz, 0.24, 0.10, INK)
  for (const side of [-1, 1]) {
    onFront(k, hx + side * 0.21, hy + 0.23, hz, 0.22, 0.22, 0.055, cat.pale, Math.PI / 4)
    onFront(k, hx + side * 0.21, hy + 0.23, hz, 0.11, 0.11, 0.08, INK, Math.PI / 4)
  }

  // Three oak decks with cream plush pads.
  for (const [x, y, z, w, d] of [
    [-0.28, 0.98, -0.08, 1.16, 1.30],
    [0.45, 1.50, 0.10, 0.90, 1.04],
    [-0.20, 2.06, -0.16, 1.12, 1.16],
  ]) {
    k.box(x, y, z, w, 0.12, d, C.oakLight)
    k.box(x, y + 0.10, z, w - 0.14, 0.08, d - 0.14, cat.pale)
  }
  pawOnTop(k, 0.45, 1.68, 0.14, 0.56, PINK)

  // Ball of yarn on a string below the middle deck.
  k.box(0.70, 0.98, 0.46, 0.04, 0.54, 0.04, C.white)
  yarn(k, 0.70, 0.72, 0.46, 0.18, PINK, C.white)

  // Ginger cat sitting on the top deck, its tail over the edge.
  const cx = -0.20, cz = -0.18, seat = 2.22
  k.box(cx, seat, cz - 0.05, 0.46, 0.48, 0.44, cat.coat)
  onFront(k, cx, seat + 0.21, cz + 0.17, 0.28, 0.34, 0.03, cat.pale)
  for (const side of [-1, 1]) {
    cylX(k, cx + side * 0.24, seat + 0.17, cz - 0.05, 0.16, 0.12, cat.coat)
    k.box(cx + side * 0.12, seat, cz + 0.25, 0.17, 0.13, 0.22, cat.pale)
  }
  animalHead(k, 'cat', cx, seat + 0.42, cz, 0.58)
  k.box(0.22, seat + 0.01, cz - 0.10, 0.50, 0.14, 0.14, cat.coat)
  k.box(0.44, 1.86, cz - 0.10, 0.15, 0.51, 0.16, cat.coat)
  k.box(0.44, 2.02, cz - 0.10, 0.19, 0.08, 0.20, cat.dark)
  k.box(0.44, 1.76, cz - 0.10, 0.19, 0.14, 0.20, cat.dark)
}

// 37. lsDogSofa (2×1): 狗狗双人沙发（座高 1.02、总高 2.68）、靠背上方的垂耳狗头、扶手前端肉垫爪子、骨头抱枕与翘尾
function lsDogSofa(k: Kit) {
  const dog = COATS.dog
  loveseat(k, C.walnut, dog.dark, dog.accent, C.terracottaLight, dog.coat)

  // Armrests are the forelegs. The rolls end in cream paws with pink pads.
  for (const sx of [-1.64, 1.64]) {
    k.box(sx, 0.42, -0.005, 0.48, 0.78, 1.63, dog.coat)
    cylZ(k, sx, 1.20, -0.11, 0.24, 1.46, dog.coat)
    cylZ(k, sx, 1.20, 0.74, 0.24, 0.24, dog.pale)
    pawOnFront(k, sx, 1.20, 0.86, 0.40, PINK)
  }
  k.box(1.87, 0.62, 0.16, 0.08, 0.38, 0.56, dog.dark)
  k.box(1.87, 0.78, -0.42, 0.08, 0.26, 0.30, dog.dark)

  // Head on top of the backrest. The face starts above the roll (y = 1.92).
  k.box(0, 1.76, -0.67, 1.06, 0.92, 0.38, dog.coat)
  animalFace(k, 'dog', 0, 2.26, -0.48, 1.04)
  animalEars(k, 'dog', 0, 2.68, -0.67, 1.04)

  // Wagging tail behind the right armrest.
  k.box(1.79, 1.34, -0.66, 0.16, 0.54, 0.17, dog.coat, -0.22)
  k.box(1.848, 1.78, -0.66, 0.11, 0.18, 0.12, dog.pale, -0.22)

  bonePillow(k, -1.11, 1.27, -0.13)
  bonePillow(k, 1.11, 1.27, -0.13)
}

// 38. ltHamsterTable (2×1): 仓鼠茶几（桌面 0.92、总高 1.26）、仓鼠趴着用背托住椭圆桌面并探头扒住桌沿、拉开的瓜子抽屉、茶具与瓜子碟
function ltHamsterTable(k: Kit) {
  const ham = COATS.hamster
  // Plump body on four cream feet.
  for (const sx of [-1.12, 1.12]) {
    for (const sz of [-0.46, 0.14]) k.cyl(sx, 0, sz, 0.21, 0.18, ham.pale)
  }
  k.box(0, 0.12, -0.16, 2.20, 0.66, 1.14, ham.coat)
  for (const sx of [-1.10, 1.10]) k.cyl(sx, 0.12, -0.16, 0.57, 0.63, ham.coat)

  // Oval oak top with a dark under-trim (top y = 0.92). The round ends sit 0.02 lower.
  k.box(0, 0.74, -0.15, 2.30, 0.08, 1.30, C.oakDark)
  k.box(0, 0.80, -0.15, 2.30, 0.12, 1.42, C.oakLight)
  for (const sx of [-1.15, 1.15]) {
    k.cyl(sx, 0.72, -0.15, 0.66, 0.10, C.oakDark)
    k.cyl(sx, 0.80, -0.15, 0.71, 0.10, C.oakLight)
  }

  // Head in front of the top edge, both paws holding on to it.
  for (const sx of [-0.27, 0.27]) k.box(sx, 0, 0.64, 0.34, 0.24, 0.42, ham.pale)
  k.box(0, 0.20, 0.51, 1.00, 0.86, 0.52, ham.coat)
  animalFace(k, 'hamster', 0, 0.65, 0.77, 1.00)
  animalEars(k, 'hamster', 0, 1.06, 0.50, 1.00)
  for (const sx of [-0.65, 0.65]) k.box(sx, 0.70, 0.50, 0.25, 0.32, 0.30, ham.pale)

  // Closed drawer on the left, open drawer full of sunflower seeds on the right.
  onFront(k, -0.88, 0.40, 0.41, 0.58, 0.36, 0.06, ham.accent)
  onFront(k, -0.88, 0.42, 0.47, 0.22, 0.07, 0.06, ham.dark)
  onFront(k, 0.88, 0.40, 0.41, 0.48, 0.32, 0.02, C.walnutDark)
  k.box(0.88, 0.24, 0.62, 0.50, 0.07, 0.44, C.creamDark)
  for (const sx of [0.635, 1.125]) k.box(sx, 0.24, 0.62, 0.07, 0.28, 0.44, C.creamDark)
  k.box(0.88, 0.22, 0.86, 0.60, 0.36, 0.08, ham.accent)
  onFront(k, 0.88, 0.42, 0.90, 0.22, 0.07, 0.06, ham.dark)
  for (const [x, z, h] of [[0.76, 0.72, 0.26], [0.99, 0.74, 0.24], [0.88, 0.58, 0.28], [0.74, 0.50, 0.22], [1.02, 0.52, 0.24]]) {
    sunflowerSeed(k, x, 0.30, z, h)
  }

  // Cream teapot with a seed-yellow lid and two cups on a walnut tray.
  k.box(-0.86, 0.90, -0.34, 1.12, 0.08, 0.78, C.walnut)
  k.cyl(-1.10, 0.97, -0.38, 0.22, 0.27, C.white, 0.18)
  k.cyl(-1.10, 1.22, -0.38, 0.15, 0.07, ham.accent, 0.11)
  k.cyl(-1.10, 1.28, -0.38, 0.06, 0.07, ham.dark)
  k.box(-0.85, 1.09, -0.38, 0.18, 0.09, 0.09, C.white, 0.36)
  k.box(-1.34, 1.05, -0.38, 0.10, 0.18, 0.08, C.white)
  for (const cz of [-0.54, -0.16]) {
    k.cyl(-0.54, 0.97, cz, 0.12, 0.15, C.cream)
    k.cyl(-0.54, 1.10, cz, 0.09, 0.04, C.matcha)
  }

  // Dish of seeds.
  k.cyl(0.92, 0.90, -0.30, 0.26, 0.08, C.white, 0.36)
  k.cyl(0.92, 0.96, -0.30, 0.29, 0.04, ham.accent)
  for (const [x, z, h] of [[0.80, -0.38, 0.20], [1.03, -0.40, 0.22], [0.92, -0.24, 0.24], [0.76, -0.18, 0.18], [1.08, -0.19, 0.19]]) {
    sunflowerSeed(k, x, 0.98, z, h)
  }
}

// 39. ldSheepRug (2×2, floor): 俯视的绵羊地毯（y=0..0.068）、一圈高低羊毛卷、朝 +Z 的羊脸与四蹄
function ldSheepRug(k: Kit) {
  const sheep = COATS.sheep
  // Every part tops out on one of three levels. Overlapping parts never share a level.
  const LOW = 0.024, MID = 0.046, HIGH = 0.068
  const cz = -0.42

  // Legs, then the hooves at the outer edge.
  for (const a of [1.02, 2.28, -1.02, -2.28]) {
    const x = Math.sin(a), z = Math.cos(a)
    k.box(x * 1.50, 0, cz + z * 1.50, 0.34, MID, 0.70, sheep.pale, 0, 0, a)
    k.box(x * 1.88, 0, cz + z * 1.88, 0.40, HIGH, 0.26, INK, 0, 0, a)
  }

  // Fleece: a disc inside a ring of curls that alternate between the low and the high level.
  k.cyl(0, 0, cz, 0.90, MID, sheep.coat)
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2
    const high = i % 2 === 0
    k.cyl(Math.sin(a) * 1.16, 0, cz + Math.cos(a) * 1.16, high ? 0.36 : 0.38, high ? HIGH : LOW, high ? sheep.coat : sheep.dark)
  }
  k.cyl(0, 0, cz, 0.20, HIGH, sheep.dark)
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2
    k.cyl(Math.sin(a) * 0.48, 0, cz + Math.cos(a) * 0.48, 0.17, HIGH, sheep.dark)
  }

  // Head. The foremost curl of the ring is the forelock.
  for (const side of [-1, 1]) {
    k.box(side * 0.88, 0, 1.26, 0.72, LOW, 0.36, sheep.pale, 0, 0, -side * 0.24)
    k.box(side * 0.96, 0, 1.28, 0.36, MID, 0.17, PINK, 0, 0, -side * 0.24)
    k.cyl(side * 0.58, 0, 0.86, 0.20, HIGH, sheep.coat)
  }
  k.cyl(0, 0, 1.16, 0.66, MID, sheep.pale)
  for (const side of [-1, 1]) {
    k.cyl(side * 0.25, 0, 1.30, 0.085, HIGH, INK)
    k.cyl(side * 0.38, 0, 1.46, 0.085, HIGH, PINK)
  }
  k.box(0, 0, 1.47, 0.22, HIGH, 0.10, C.oakDark)
  k.box(0, 0, 1.59, 0.05, HIGH, 0.12, INK)
}

// 40. lsRabbitChair (1×1): 兔兔单人椅（座高 1.02、总高 3.12）、靠背上的兔头与双长耳、圆扶手肉垫、兔脚与背后毛球尾巴
function lsRabbitChair(k: Kit) {
  const bun = COATS.rabbit
  // Oak feet at the rear, two big rabbit feet with pink pads in front.
  for (const sx of [-0.66, 0.66]) k.cyl(sx, 0, -0.52, 0.11, 0.28, C.oakDark)
  for (const sx of [-0.50, 0.50]) {
    k.box(sx, 0, 0.68, 0.46, 0.28, 0.52, bun.coat)
    pawOnFront(k, sx, 0.14, 0.94, 0.30, PINK)
  }

  clubChair(k, bun.dark, bun.accent, C.apricotCream, bun.coat, 1.66)
  cylX(k, 0, 1.80, -0.56, 0.16, 1.70, bun.coat)
  for (const sx of [-0.74, 0.74]) pawOnFront(k, sx, 1.16, 0.59, 0.26, PINK)

  // Head above the backrest. The face starts above the roll.
  k.box(0, 1.76, -0.67, 0.98, 0.80, 0.34, bun.coat)
  animalFace(k, 'rabbit', 0, 2.20, -0.50, 0.92)
  animalEars(k, 'rabbit', 0, 2.56, -0.67, 0.92)

  // Pompom tail on the back.
  cylZ(k, 0, 0.74, -0.74, 0.26, 0.14, bun.pale)
  cylZ(k, 0, 0.74, -0.74, 0.18, 0.22, bun.pale)
}

// Fish cushion leaning back like the cushion behind it. (x, y, z) is its middle, `dir` the side its nose points to.
function fishPillow(k: Kit, x: number, y: number, z: number, dir: -1 | 1) {
  const tilt = -0.22, cos = Math.cos(tilt), sin = Math.sin(tilt)
  k.box(x + dir * 0.06, y - 0.17, z, 0.36, 0.34, 0.20, PINK, 0, tilt)
  k.box(x - dir * 0.13, y - 0.09, z, 0.18, 0.18, 0.15, PINK, Math.PI / 4, tilt)
  k.box(x - dir * 0.01, y - 0.19, z, 0.06, 0.38, 0.25, C.white, 0, tilt)
  k.cyl(x + dir * 0.15, y + 0.06 * cos - 0.05 * sin - 0.05, z + 0.06 * sin + 0.10 * cos, 0.035, 0.10, INK, 0.035, 0, Math.PI / 2 + tilt)
}

// 41. lsCatSofa (2×1): 猫猫双人沙发（座高 1.02、总高 3.06）、整块猫头靠背与双尖耳、虎斑扶手踩着猫爪、右后侧弯钩尾、小鱼抱枕
function lsCatSofa(k: Kit) {
  const cat = COATS.cat
  loveseat(k, cat.dark, cat.pale, cat.accent, C.mirror, cat.coat)

  // Tabby armrests of the same size as on lsCreamLoveseat, each standing on a big paw.
  for (const side of [-1, 1]) {
    const sx = side * 1.64
    k.box(sx, 0.42, -0.005, 0.48, 0.78, 1.63, cat.coat)
    cylZ(k, sx, 1.20, -0.005, 0.24, 1.67, cat.coat)
    for (const z of [-0.42, -0.06, 0.30]) k.box(side * 1.86, 0.62, z, 0.08, 0.56, 0.14, cat.dark)
    k.box(sx, 0, 0.72, 0.54, 0.32, 0.46, cat.pale)
    for (const dx of [-0.09, 0.09]) onFront(k, sx + dx, 0.13, 0.95, 0.045, 0.17, 0.03, cat.dark)
    cylZ(k, sx, 1.20, 0.80, 0.16, 0.12, cat.dark)
  }

  // The wide head rises behind the backrest. The face starts above the roll (y = 1.92).
  k.box(0, 1.76, -0.67, 1.90, 0.90, 0.38, cat.coat)
  animalFace(k, 'cat', 0, 2.26, -0.48, 1.04)
  catBoardEars(k, 0.54, 2.66, -0.48, 0.56, 0.20)

  // Hooked tail behind the right armrest.
  k.box(1.84, 1.10, -0.62, 0.17, 1.04, 0.17, cat.coat)
  k.box(1.70, 1.98, -0.62, 0.42, 0.16, 0.17, cat.coat)
  k.box(1.53, 2.06, -0.62, 0.21, 0.24, 0.21, cat.dark)
  k.box(1.84, 1.54, -0.62, 0.22, 0.10, 0.22, cat.dark)

  fishPillow(k, -1.11, 1.22, -0.13, 1)
  fishPillow(k, 1.11, 1.22, -0.13, -1)
}

// 42. lsHamsterChair (1×1): 仓鼠单人椅（座高 1.02、总高 2.76）、圆滚靠背与圆头圆耳、鼓腮扶手、短脚与正面瓜子
function lsHamsterChair(k: Kit) {
  const ham = COATS.hamster
  for (const sx of [-0.56, 0.56]) {
    k.cyl(sx, 0, -0.44, 0.15, 0.28, ham.dark)
    k.cyl(sx, 0, 0.42, 0.21, 0.29, ham.pale)
  }
  clubChair(k, ham.pale, ham.accent, ham.pale, ham.coat, 1.36)

  // Cheek pouches bulge from the front and the sides of the armrests.
  for (const side of [-1, 1]) {
    cylZ(k, side * 0.77, 0.86, 0.58, 0.20, 0.18, ham.coat)
    cylZ(k, side * 0.77, 0.86, 0.60, 0.12, 0.20, PINK)
    cylX(k, side * 0.92, 0.82, -0.06, 0.27, 0.12, ham.coat)
  }
  sunflowerSeed(k, 0, 0.28, 0.56, 0.32)

  // Round back and round head. The face stays above the back cushion (y = 1.80).
  cylZ(k, 0, 1.24, -0.56, 0.97, 0.10, ham.coat)
  cylZ(k, 0, 2.08, -0.66, 0.62, 0.34, ham.coat)
  animalFace(k, 'hamster', 0, 2.17, -0.49, 1.00)
  animalEars(k, 'hamster', 0, 2.50, -0.66, 1.30)
}

// 43. lsSheepSofa (3×1): 绵羊三人沙发（座高 1.04、总高 2.79）、羊毛卷靠背顶与扶手、右端探出羊头、四蹄沙发脚、左侧毛球尾
function lsSheepSofa(k: Kit) {
  const sheep = COATS.sheep
  // Legs with dark hooves under a mint deck.
  for (const sx of [-2.46, 0, 2.46]) {
    for (const sz of [-0.58, 0.54]) {
      k.box(sx, 0, sz, 0.36, 0.13, 0.38, INK)
      k.box(sx, 0.11, sz, 0.28, 0.22, 0.30, sheep.pale)
    }
  }
  k.box(0, 0.26, -0.02, 5.50, 0.14, 1.56, C.oakDark)
  k.box(0, 0.38, -0.02, 5.58, 0.28, 1.62, sheep.dark)

  // Seat, armrests and backrest measure the same as on lsCaramelLeather (seat top y = 1.04, backrest front z = -0.39).
  for (const sx of [-1.54, 0, 1.54]) {
    k.box(sx, 0.64, 0.08, 1.48, 0.36, 1.38, sheep.accent)
    k.box(sx, 0.96, 0.08, 1.38, 0.08, 1.28, C.sageLight)
  }
  for (const side of [-1, 1]) {
    k.box(side * 2.56, 0.40, -0.02, 0.56, 0.84, 1.66, sheep.coat)
    woolRow(k, [-0.54, -0.18, 0.18, 0.54].map(z => [side * 2.57, z] as const), 1.02, 0.28, 0.27)
    // Wool puffs on the front of the armrest.
    for (const [x, y, r, len] of [[2.44, 0.58, 0.16, 0.12], [2.68, 0.72, 0.15, 0.17], [2.47, 0.92, 0.17, 0.22]]) {
      cylZ(k, side * x, y, 0.80, r, len, sheep.coat)
    }
  }
  k.box(0, 0.44, -0.62, 5.06, 1.40, 0.46, sheep.coat)
  woolRow(k, Array.from({ length: 15 }, (_, i) => [-2.52 + i * 0.36, -0.635] as const), 1.66, 0.34, 0.22)
  for (const y of [1.18, 1.50]) {
    for (const x of [-1.96, -1.18, -0.38, 0.38, 1.18, 1.96]) cylZ(k, x, y, -0.40, 0.07, 0.08, sheep.accent)
  }

  // Head above the right end of the backrest, pompom tail on the left armrest.
  k.box(2.06, 2.00, -0.67, 0.80, 0.68, 0.38, sheep.coat)
  animalFace(k, 'sheep', 2.06, 2.34, -0.48, 0.80)
  animalEars(k, 'sheep', 2.06, 2.68, -0.66, 0.80)
  cylX(k, -2.87, 0.94, -0.40, 0.22, 0.10, sheep.coat)
  cylX(k, -2.88, 0.94, -0.40, 0.15, 0.18, sheep.dark)

  // Pillows in the two corners.
  k.box(-2.02, 1.02, -0.10, 0.54, 0.48, 0.22, PINK, -0.16, -0.20, 0.32)
  k.box(2.02, 1.02, -0.10, 0.54, 0.48, 0.22, C.ochre, 0.16, -0.20, -0.32)
}

// 44. ltCatTv (2×1): 猫猫电视柜（台面 1.20、总高 3.08）、与 ltMinimalTv 相同的电视、顶部双耳与两侧胡须、猫脸柜门与肉垫柜门、柜侧翘尾、毛线球
function ltCatTv(k: Kit) {
  const cat = COATS.cat
  // Cabinet on four paws (deck top y = 1.20).
  for (const sx of [-1.56, 1.56]) {
    for (const sz of [-0.54, 0.40]) k.box(sx, 0, sz, 0.42, 0.28, 0.40, cat.pale)
  }
  k.box(0, 0.26, -0.10, 3.66, 0.16, 1.32, cat.dark)
  k.box(0, 1.06, -0.10, 3.80, 0.14, 1.42, cat.pale)
  k.box(0, 0.40, -0.71, 3.62, 0.68, 0.14, cat.coat)
  for (const sx of [-1.25, 1.25]) {
    k.box(sx, 0.40, -0.09, 1.20, 0.68, 1.26, cat.coat)
    k.box(sx, 0.42, 0.53, 1.12, 0.62, 0.12, sx < 0 ? cat.coat : cat.pale)
  }
  // Cat face on the left door, paw print on the right one, a knob on each.
  animalFace(k, 'cat', -1.31, 0.72, 0.59, 0.84)
  pawOnFront(k, 1.31, 0.73, 0.59, 0.56, PINK)
  for (const side of [-1, 1]) discOnFront(k, side * 0.80, 0.73, 0.59, 0.055, 0.07, cat.dark)

  // Open bay with a player, books and a second ball of yarn.
  k.box(0, 0.42, -0.60, 1.30, 0.64, 0.08, C.iron)
  k.box(0, 0.68, -0.10, 1.32, 0.09, 1.10, C.oakLight)
  k.box(-0.08, 0.42, 0.10, 0.92, 0.18, 0.58, C.screenDark)
  k.box(0.26, 0.48, 0.40, 0.10, 0.06, 0.06, C.ledGreen)
  k.box(-0.24, 0.77, 0.08, 0.62, 0.11, 0.48, cat.accent)
  k.box(-0.24, 0.88, 0.06, 0.54, 0.10, 0.40, C.ivory)
  yarn(k, 0.36, 0.77, 0.16, 0.15, cat.accent, C.white)

  // Television with ears and whiskers.
  flatTv(k)
  k.box(0, 2.64, -0.41, 2.96, 0.11, 0.07, cat.coat)
  catBoardEars(k, 1.12, 2.73, -0.29, 0.50, 0.09)
  for (const side of [-1, 1]) {
    for (const [y, tilt] of [[2.10, 0.14], [1.84, -0.10]]) k.box(side * 1.76, y, -0.38, 0.40, 0.07, 0.09, cat.dark, side * tilt)
  }

  // Tail up on the right side, clear of the screen.
  k.box(1.90, 0.52, -0.62, 0.15, 1.10, 0.17, cat.coat)
  k.box(1.86, 1.56, -0.62, 0.15, 0.36, 0.17, cat.coat, 0.22)
  k.box(1.824, 1.80, -0.62, 0.20, 0.20, 0.22, cat.dark, 0.22)

  // Soundbar, ball of yarn & remote on the deck.
  k.box(0, 1.18, 0.18, 1.56, 0.16, 0.24, C.iron)
  k.box(0, 1.24, 0.30, 1.36, 0.06, 0.05, cat.coat)
  yarn(k, 1.42, 1.20, 0.24, 0.19, PINK, C.white)
  k.box(1.10, 1.18, 0.42, 0.50, 0.045, 0.045, PINK, 0, 0, 0.5)
  k.box(-1.34, 1.18, 0.24, 0.36, 0.09, 0.14, C.iron, 0, 0, 0.20)
  k.box(-1.22, 1.24, 0.22, 0.06, 0.06, 0.06, C.terracotta, 0, 0, 0.20)
}

// 45. ltDogTable (2×1): 狗狗茶几（骨头形桌面 0.92、总高 1.30）、腊肠狗身桌座与四爪桌脚、左端狗头与红项圈、右端尾巴、饼干碗与书
function ltDogTable(k: Kit) {
  const dog = COATS.dog
  // Long body on four legs.
  for (const sx of [-0.84, 1.36]) {
    for (const sz of [-0.36, 0.36]) {
      k.cyl(sx, 0.10, sz, 0.18, 0.30, dog.coat)
      k.box(sx + 0.02, 0, sz * 1.14, 0.42, 0.16, 0.40, dog.pale)
    }
  }
  k.box(0.27, 0.24, 0, 2.94, 0.52, 0.92, dog.coat)
  for (const side of [-1, 1]) {
    k.box(0.78, 0.34, side * 0.45, 0.66, 0.34, 0.07, dog.dark)
    k.box(0.30, 0.52, side * 0.45, 0.34, 0.16, 0.07, dog.dark)
  }

  // Bone-shaped top (y = 0.92). The knobs sit 0.02 lower.
  k.box(0.34, 0.76, 0, 1.98, 0.16, 0.90, dog.pale)
  for (const sx of [-0.64, 1.32]) {
    for (const sz of [-0.42, 0.42]) k.cyl(sx, 0.74, sz, 0.415, 0.16, dog.pale)
  }

  // Neck, red collar with a tag, and the head at the left end.
  k.box(-1.40, 0.24, 0.02, 0.62, 0.40, 0.44, dog.coat)
  k.box(-1.40, 0.56, 0.02, 0.68, 0.13, 0.48, dog.accent)
  cylZ(k, -1.40, 0.58, 0.30, 0.075, 0.09, C.brass)
  animalHead(k, 'dog', -1.40, 0.67, 0.02, 0.75)
  for (const sx of [-1.54, -1.26]) k.box(sx, 0, 0.22, 0.24, 0.15, 0.40, dog.pale)
  k.box(-1.40, 0.10, 0.10, 0.46, 0.20, 0.36, dog.coat)

  // Tail at the right end.
  k.box(1.82, 0.42, -0.10, 0.15, 0.62, 0.16, dog.coat, -0.14)
  k.box(1.866, 0.96, -0.10, 0.10, 0.18, 0.11, dog.pale, -0.14)

  // Red bowl of biscuits, books and a ball on the top.
  k.cyl(1.16, 0.90, -0.24, 0.32, 0.17, dog.accent, 0.27)
  k.cyl(1.16, 1.05, -0.24, 0.22, 0.05, dog.dark)
  boneOnTop(k, 1.13, 1.12, -0.18, 0.32, 0.055, 0.06)
  boneOnTop(k, 1.18, 1.16, -0.33, 0.30, 0.05, 0.06)
  k.box(0.22, 0.91, 0.08, 0.80, 0.11, 0.58, C.royalBlue, 0, 0, 0.10)
  k.box(0.24, 1.02, 0.08, 0.70, 0.10, 0.50, C.cream, 0, 0, -0.06)
  k.box(0.22, 1.12, 0.06, 0.60, 0.09, 0.44, C.tealSoft, 0, 0, 0.16)
  k.cyl(-0.62, 0.88, 0.40, 0.10, 0.06, C.ochre, 0.15)
  k.cyl(-0.62, 0.94, 0.40, 0.16, 0.13, C.ochre)
  k.cyl(-0.62, 1.07, 0.40, 0.15, 0.07, C.ochre, 0.10)
  k.cyl(-0.62, 0.98, 0.40, 0.19, 0.05, C.white)
}

// 46. ltSheepTable (2×1): 绵羊茶几（桌面 0.92、总高 1.28）、桌下一圈羊毛卷、四蹄桌脚、右端羊头、奶瓶奶杯与饼干碟
function ltSheepTable(k: Kit) {
  const sheep = COATS.sheep
  const cx = -0.40, half = 0.74
  for (const sx of [-0.68, 0.68]) {
    for (const sz of [-0.34, 0.34]) {
      k.cyl(cx + sx, 0.10, sz, 0.13, 0.30, sheep.pale)
      k.cyl(cx + sx, 0, sz, 0.17, 0.14, INK)
    }
  }
  // Woolly body: a core inside a closed row of curls that shows below the table edge.
  k.box(cx, 0.36, 0, half * 2, 0.42, 1.16, sheep.coat)
  for (const side of [-1, 1]) k.cyl(cx + side * half, 0.36, 0, 0.58, 0.40, sheep.coat)
  const skirt: Array<[number, number]> = []
  for (let i = 0; i < 5; i++) skirt.push([cx - half + i * half * 0.4, 0.62])
  for (let i = 0; i < 7; i++) skirt.push([cx + half + Math.sin(i * Math.PI / 7) * 0.62, Math.cos(i * Math.PI / 7) * 0.62])
  for (let i = 0; i < 5; i++) skirt.push([cx + half - i * half * 0.4, -0.62])
  for (let i = 0; i < 7; i++) skirt.push([cx - half - Math.sin(i * Math.PI / 7) * 0.62, -Math.cos(i * Math.PI / 7) * 0.62])
  woolRow(k, skirt, 0.32, 0.38, 0.20)

  // Oval mint top with a cream inlay (y = 0.92). The round ends sit 0.04 lower.
  k.box(cx, 0.78, 0, half * 2, 0.12, 1.50, sheep.accent)
  k.box(cx, 0.84, 0, half * 2 - 0.05, 0.08, 1.22, C.ivory)
  for (const side of [-1, 1]) {
    k.cyl(cx + side * half, 0.78, 0, 0.75, 0.08, sheep.accent)
    k.cyl(cx + side * half, 0.82, 0, 0.61, 0.06, C.ivory)
  }

  // Neck and head at the right end.
  k.box(1.12, 0.40, 0.06, 0.62, 0.32, 0.50, sheep.coat)
  animalHead(k, 'sheep', 1.40, 0.56, 0.08, 0.72)

  // Milk bottle, two milk mugs and a plate of biscuits.
  k.cyl(-1.12, 0.87, -0.22, 0.17, 0.37, C.white)
  k.cyl(-1.12, 1.23, -0.22, 0.15, 0.11, C.white, 0.09)
  k.cyl(-1.12, 1.33, -0.22, 0.10, 0.07, sheep.accent)
  k.cyl(-1.12, 1.00, -0.22, 0.195, 0.13, C.slateBlue)
  for (const [x, z, c] of [[-0.68, 0.24, PINK], [-0.40, -0.22, C.ochre]] as const) {
    k.cyl(x, 0.90, z, 0.14, 0.20, c)
    k.cyl(x, 1.08, z, 0.10, 0.04, C.white)
    k.box(x + 0.17, 0.95, z, 0.10, 0.11, 0.06, c)
  }
  k.cyl(0.20, 0.89, 0.16, 0.22, 0.08, C.white, 0.30)
  for (const [x, z, y] of [[0.12, 0.10, 0.95], [0.29, 0.14, 0.95], [0.19, 0.28, 0.975]]) {
    k.cyl(x, y, z, 0.09, 0.06, C.oakLight)
  }
}

// 47. ltRabbitVinyl (2×1): 兔兔唱片柜（台面 1.28、总高 2.69）、奶白柜体与兔脸柜门、胡萝卜把手、兔脚柜脚、两只长耳音箱、与 ltVinylConsole 相同的唱机与音箱
function ltRabbitVinyl(k: Kit, _lamp: Kit, part: FurniturePart) {
  const bun = COATS.rabbit
  // Four long rabbit feet.
  for (const sx of [-1.48, 1.48]) {
    k.box(sx, 0, 0.36, 0.46, 0.22, 0.66, bun.coat)
    pawOnFront(k, sx, 0.11, 0.69, 0.26, PINK)
    k.box(sx, 0, -0.52, 0.40, 0.22, 0.42, bun.coat)
    k.cyl(sx, 0.18, 0.26, 0.15, 0.24, bun.dark)
    k.cyl(sx, 0.18, -0.50, 0.15, 0.24, bun.dark)
  }
  // Cream console with a pink deck (top y = 1.28).
  k.box(0, 0.38, -0.08, 3.68, 0.14, 1.38, bun.accent)
  k.box(0, 1.14, -0.08, 3.76, 0.14, 1.44, bun.accent)
  k.box(0, 0.50, -0.68, 3.58, 0.66, 0.14, bun.dark)
  for (const dx of [-1.74, -0.90, 0.90, 1.74]) k.box(dx, 0.50, -0.08, 0.14, 0.66, 1.28, bun.dark)

  // Doors with a rabbit face and a carrot for a handle.
  for (const side of [-1, 1]) {
    k.box(side * 1.33, 0.54, 0.54, 0.80, 0.58, 0.12, bun.coat)
    animalFace(k, 'rabbit', side * 1.40, 0.85, 0.60, 0.62)
    carrot(k, side * 1.02, 0.60, 0.67, 0.46, 0.065)
  }
  // Records in the open bay.
  k.box(0, 0.50, -0.06, 0.10, 0.66, 1.22, bun.dark)
  const sleeves = [C.blush, C.ochre, C.tealSoft, C.ivory, C.slateBlue, C.terracotta, C.matcha, C.cream]
  sleeves.forEach((c, i) => k.box(i < 4 ? -0.76 + i * 0.19 : 0.19 + (i - 4) * 0.19, 0.51, 0.04, 0.14, 0.56 - (i % 3) * 0.03, 0.94, c))

  // The speakers are two rabbits listening with their ears up.
  vinylDeck(k, part, C.apricotCream, bun.coat)
  for (const sx of [-1.34, 1.34]) animalEars(k, 'rabbit', sx, 2.20, -0.08, 0.78)
}

// 48. ldDogHouse (1×1): 狗狗小屋（总高 2.12、背面 z>=-0.86）、红色坡屋顶、拱门里探头的小狗、骨头门牌、草地与红食碗
function ldDogHouse(k: Kit) {
  const dog = COATS.dog
  // Lawn.
  k.box(0, 0, 0.02, 1.88, 0.12, 1.76, C.leaf)
  k.box(0, 0.10, 0.02, 1.76, 0.05, 1.64, C.leafLight)

  // Cream walls with dark corner posts. The gable is a square standing on its corner.
  k.box(0, 0.12, -0.16, 1.36, 1.06, 1.24, dog.pale)
  k.box(0, 0.70, -0.16, 0.96, 0.96, 1.20, dog.pale, Math.PI / 4)
  for (const sx of [-0.67, 0.67]) {
    for (const sz of [-0.76, 0.44]) k.box(sx, 0.12, sz, 0.16, 1.00, 0.16, dog.dark)
  }
  // Boards on the right-hand and left-hand wall.
  for (const sx of [-0.68, 0.68]) {
    for (const y of [0.40, 0.70]) k.box(sx, y, -0.16, 0.06, 0.07, 1.08, dog.coat)
  }

  // Red roof: two slabs at 45 degrees, three darker battens on each, and a ridge.
  const q = Math.SQRT1_2
  for (const side of [-1, 1]) {
    const mx = 0.46, my = 1.49
    k.box(side * mx, my - 0.07, -0.06, 1.14, 0.14, 1.50, dog.accent, -side * Math.PI / 4)
    for (const t of [-0.30, 0.04, 0.38]) {
      k.box(side * (mx + t * q), my - t * q - 0.10, -0.06, 0.10, 0.20, 1.54, C.burgundy, -side * Math.PI / 4)
    }
  }
  cylZ(k, 0, 1.98, -0.06, 0.14, 1.58, C.burgundy)

  // Arched doorway with the puppy looking out.
  k.box(0, 0.14, 0.44, 0.68, 0.62, 0.10, INK)
  cylZ(k, 0, 0.76, 0.44, 0.36, 0.15, INK)
  animalHead(k, 'dog', 0, 0.40, 0.63, 0.58)
  for (const sx of [-0.15, 0.15]) k.box(sx, 0.12, 0.72, 0.19, 0.15, 0.36, dog.pale)
  k.box(0, 0.14, 0.62, 0.42, 0.30, 0.24, dog.coat)

  // Bone name plate on the gable.
  k.box(0, 1.24, 0.42, 0.74, 0.30, 0.12, dog.dark)
  bone(k, 0, 1.39, 0.48, 0.60, 0.075, 0.09)

  // Red food bowl.
  k.cyl(0.68, 0.13, 0.66, 0.22, 0.14, dog.accent, 0.18)
  k.cyl(0.68, 0.25, 0.66, 0.15, 0.05, dog.dark)
}

// 49. ldHamsterPark (1×1): 仓鼠乐园（总高 2.70）、黄托盘与圆耳笼顶、三面透明板、下层木跑轮里的仓鼠、透明滑管、上层瓜子堆旁的仓鼠
function ldHamsterPark(k: Kit) {
  const ham = COATS.hamster
  // Tray filled with shavings.
  k.box(0, 0, 0, 1.80, 0.26, 1.68, ham.accent)
  k.box(0, 0.24, 0, 1.54, 0.08, 1.44, C.oakLight)

  // Four posts, a middle deck and a roof with two round ears.
  for (const sx of [-0.80, 0.80]) {
    for (const sz of [-0.74, 0.74]) k.cyl(sx, 0.24, sz, 0.08, 2.08, ham.dark)
  }
  k.box(0, 1.42, 0, 1.68, 0.12, 1.56, C.oakLight)
  k.box(0, 2.28, 0, 1.80, 0.14, 1.68, ham.coat)
  k.box(0, 2.40, 0, 0.70, 0.08, 0.24, ham.dark)
  animalEars(k, 'hamster', 0, 2.40, 0.62, 1.50)
  // Clear panels on three sides and a low one in front.
  k.water.box(0, 0.30, -0.74, 1.50, 2.00, 0.04, C.glassTint)
  for (const sx of [-0.80, 0.80]) k.water.box(sx, 0.30, 0, 0.04, 2.00, 1.38, C.glassTint)
  k.water.box(0, 0.30, 0.74, 1.50, 0.22, 0.04, C.glassTint)

  // Wooden running wheel on a stand: a disc, twelve rungs and a hamster in the middle.
  const wx = -0.28, wy = 0.86
  k.box(wx, 0.30, -0.56, 0.18, 0.60, 0.12, ham.dark)
  cylZ(k, wx, wy, -0.42, 0.50, 0.12, C.hinoki)
  cylZ(k, wx, wy, -0.385, 0.40, 0.10, C.hinokiAlt)
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2
    k.box(wx + Math.sin(a) * 0.45, wy + Math.cos(a) * 0.45 - 0.04, -0.14, 0.14, 0.08, 0.48, i % 2 ? C.terracotta : C.hinoki, -a)
  }
  k.box(wx, 0.45, -0.13, 0.36, 0.23, 0.30, ham.pale)
  animalHead(k, 'hamster', wx, 0.62, -0.12, 0.50)

  // Clear tube with coloured collars from the tray through the deck.
  const tx = 0.50, tz = 0.18
  k.water.cyl(tx, 0.32, tz, 0.23, 1.32, C.slateBlue)
  for (const [y, c] of [[0.30, C.terracotta], [0.86, C.tealSoft], [1.38, C.terracotta], [1.60, C.tealSoft]] as const) k.cyl(tx, y, tz, 0.27, 0.10, c)
  k.cyl(tx, 1.68, tz, 0.19, 0.045, INK)

  // Second hamster on the upper deck beside a pile of seeds.
  k.box(-0.34, 1.52, 0.02, 0.44, 0.24, 0.42, ham.coat)
  for (const sx of [-0.46, -0.22]) k.box(sx, 1.52, 0.26, 0.14, 0.09, 0.18, ham.pale)
  animalHead(k, 'hamster', -0.34, 1.62, 0.08, 0.52)
  for (const [x, z, h] of [[0.12, 0.50, 0.26], [0.30, 0.56, 0.22], [0.02, 0.60, 0.20], [0.20, -0.42, 0.24]]) sunflowerSeed(k, x, 1.53, z, h)

  // Water bottle on the right-hand panel.
  k.water.cyl(0.90, 1.72, 0.30, 0.085, 0.36, C.waterBlue)
  k.cyl(0.90, 1.64, 0.30, 0.055, 0.10, C.terracotta)
}

// 50. ldRabbitRug (2×2, floor): 俯视的兔兔地毯（y=0..0.068）、朝 +Z 的圆脸、伸向 -Z 的双长耳、粉色滚边
function ldRabbitRug(k: Kit) {
  const bun = COATS.rabbit
  // Three levels, 0.022 apart. Overlapping parts never share a level.
  const LOW = 0.024, MID = 0.046, HIGH = 0.068
  const cz = 0.56

  for (const side of [-1, 1]) {
    // Ear: pink border, white ear, pink lining. The shorter, wider block of each pair rounds the tip.
    k.box(side * 0.54, 0, -1.29, 0.76, LOW, 1.10, bun.accent)
    k.box(side * 0.54, 0, -1.33, 0.56, LOW, 1.18, bun.accent)
    k.box(side * 0.54, 0, -1.17, 0.56, MID, 1.12, bun.coat)
    k.box(side * 0.54, 0, -1.22, 0.38, MID, 1.20, bun.coat)
    k.box(side * 0.68, 0, -0.56, 0.22, MID, 0.14, bun.coat)
    k.box(side * 0.54, 0, -1.12, 0.28, HIGH, 0.82, PINK)
    k.box(side * 0.54, 0, -1.14, 0.18, HIGH, 0.96, PINK)
  }

  // Head with a pink border.
  k.cyl(0, 0, cz, 1.32, LOW, bun.accent)
  k.cyl(0, 0, cz, 1.18, MID, bun.coat)
  for (const side of [-1, 1]) {
    k.cyl(side * 0.46, 0, 0.44, 0.12, HIGH, INK)
    k.cyl(side * 0.72, 0, 0.82, 0.15, HIGH, PINK)
    for (const [z, tilt] of [[1.06, 0.10], [1.22, -0.16]]) k.box(side * 0.46, 0, z, 0.40, HIGH, 0.045, bun.dark, 0, 0, side * tilt)
  }
  k.box(0, 0, 0.74, 0.26, HIGH, 0.16, PINK)
  k.box(0, 0, 0.91, 0.06, HIGH, 0.16, INK)
  for (const sx of [-0.075, 0.075]) k.box(sx, 0, 1.10, 0.13, HIGH, 0.18, C.trayRim)
}

// ============================================================================
// BATHROOM — ANIMAL FURNITURE (10)
// ============================================================================

// 51. bnCatVanity (2×1, lamp): 猫猫洗手台（台高 1.56、总高 3.62）、猫耳镜框与环形灯边（lamp.box，下缘灯条 y=1.86..1.99）、鱼形龙头、肉垫柜门
function bnCatVanity(k: Kit, lamp: Kit) {
  const cat = COATS.cat
  // Ginger cabinet on four cream paws (Z_back = -0.82).
  for (const sx of [-1.48, 1.48]) {
    for (const sz of [-0.58, 0.36]) k.box(sx, 0, sz, 0.44, 0.22, 0.42, cat.pale)
  }
  k.box(0, 0.18, -0.155, 3.56, 1.26, 1.33, cat.coat)
  // Two doors with a paw print and a handle each.
  for (const side of [-1, 1]) {
    onFront(k, side * 0.88, 0.80, 0.51, 1.60, 1.04, 0.05, cat.pale)
    pawOnFront(k, side * 0.96, 0.80, 0.56, 0.86, PINK, 0.04)
    onFront(k, side * 0.24, 0.80, 0.56, 0.10, 0.40, 0.07, cat.dark)
  }
  // Tabby stripes on both sides.
  for (const sx of [-1.78, 1.78]) {
    for (const [y, d] of [[0.42, 0.62], [0.74, 0.80], [1.06, 0.62]]) k.box(sx, y, -0.40, 0.08, 0.13, d, cat.dark)
  }

  // White countertop (top y = 1.56) & round vessel basin full of water.
  k.box(0, 1.42, -0.16, 3.68, 0.14, 1.40, C.white)
  const bx = 0.06, bz = 0
  k.cyl(bx, 1.55, bz, 0.42, 0.28, C.white, 0.52)
  k.water.cyl(bx, 1.76, bz, 0.43, 0.09, C.waterBlue)

  // Fish tap: the fish lies on a chrome post and spouts into the basin.
  k.cyl(-0.66, 1.55, bz, 0.14, 0.08, C.chrome)
  k.cyl(-0.66, 1.60, bz, 0.08, 0.38, C.chromeLight)
  k.box(-0.52, 1.92, bz, 0.52, 0.28, 0.22, cat.accent)
  k.box(-0.86, 1.95, bz, 0.22, 0.22, 0.12, cat.accent, Math.PI / 4)
  k.box(-0.54, 2.14, bz, 0.26, 0.12, 0.10, C.slateBlueDark)
  k.box(-0.24, 1.97, bz, 0.12, 0.13, 0.16, C.chromeLight)
  discOnFront(k, -0.38, 2.11, bz + 0.11, 0.045, 0.03, INK)
  k.water.cyl(-0.24, 1.82, bz, 0.045, 0.18, C.waterBlue)

  // Toothbrush cup and soap bottle on the right.
  k.cyl(1.04, 1.55, 0.02, 0.13, 0.25, cat.accent)
  k.box(0.99, 1.74, 0.02, 0.06, 0.26, 0.06, C.white, 0.16)
  k.box(1.09, 1.74, 0.04, 0.06, 0.24, 0.06, PINK, -0.14)
  k.cyl(1.44, 1.55, -0.06, 0.15, 0.28, cat.coat, 0.12)
  k.cyl(1.44, 1.82, -0.06, 0.05, 0.12, C.chrome)
  k.box(1.44, 1.92, 0.00, 0.13, 0.06, 0.18, C.chrome)

  // Cat-head mirror board with ears, forehead stripes and whiskers (Z_back = -0.86).
  const top = 3.18
  k.box(0, 1.54, -0.77, 1.30, 0.30, 0.14, cat.dark)
  k.box(0, 1.80, -0.76, 2.10, top - 1.80, 0.20, cat.coat)
  catBoardEars(k, 0.60, top, -0.66, 0.62, 0.12)
  for (const side of [-1, 1]) {
    for (const [y, tilt] of [[2.44, 0.14], [2.20, -0.10]]) {
      k.box(side * 1.24, y, -0.76, 0.62, 0.07, 0.09, cat.dark, side * tilt)
    }
  }
  for (const [x, h] of [[-0.17, 0.11], [0, 0.16], [0.17, 0.11]]) onFront(k, x, top - 0.03 - h / 2, -0.66, 0.09, h, 0.03, cat.dark)

  // Mirror inside a glowing frame.
  k.box(0, 1.96, -0.64, 1.66, 0.90, 0.06, C.mirror)
  k.box(0.34, 2.22, -0.60, 0.10, 0.44, 0.03, C.mirrorGlint, -0.45)
  k.box(0.56, 2.16, -0.60, 0.06, 0.32, 0.03, C.mirrorGlint, -0.45)
  for (const y of [1.86, 2.83]) lamp.box(0, y, -0.63, 1.86, 0.13, 0.14, C.lampWarm)
  for (const sx of [-0.865, 0.865]) lamp.box(sx, 1.97, -0.63, 0.13, 0.88, 0.14, C.lampWarm)
  onFront(k, 0, 1.95, -0.56, 0.20, 0.13, 0.04, PINK)
}

// 52. btDogTub (2×1): 狗狗浴缸（沿高 1.14、总高 2.05）、狗身缸体与四爪缸脚、左端垂耳狗头与红项圈、右端翘尾、水面骨头玩具
function btDogTub(k: Kit) {
  const dog = COATS.dog
  const cx = 0.14
  // Four legs with cream paws.
  for (const sx of [-0.86, 0.86]) {
    for (const side of [-1, 1]) {
      k.cyl(cx + sx, 0.12, side * 0.46, 0.21, 0.24, dog.coat)
      k.box(cx + sx, 0, side * 0.565, 0.48, 0.20, 0.52, dog.pale)
      for (const dx of [-0.09, 0.09]) k.box(cx + sx + dx, 0.04, side * 0.81, 0.04, 0.11, 0.08, dog.dark)
    }
  }

  // Hollow body: cream belly, golden walls and a cream rim (top y = 1.14).
  tubShell(k, cx, dog.coat, dog.pale, dog.pale)
  for (const side of [-1, 1]) {
    // Coat patches.
    k.box(cx + 0.62, 0.46, side * 0.73, 0.62, 0.40, 0.06, dog.dark)
    k.box(cx + 0.20, 0.72, side * 0.73, 0.30, 0.20, 0.06, dog.dark)
  }

  // Foam and a floating toy bone.
  for (const [x, y, z, r] of [[-0.38, 0.92, 0.28, 0.19], [-0.20, 0.945, 0.36, 0.13], [-0.46, 0.92, -0.26, 0.17], [1.28, 0.92, 0.16, 0.16], [1.12, 0.945, 0.30, 0.11]]) {
    k.cyl(x, y, z, r, 0.09, C.white)
  }
  boneOnTop(k, 0.50, 0.93, 0.12, 0.73, 0.115, 0.11)

  // Chrome tap on the rear rim.
  k.cyl(0.56, 1.12, -0.63, 0.12, 0.08, C.chrome)
  k.cyl(0.56, 1.16, -0.63, 0.075, 0.42, C.chromeLight)
  k.box(0.56, 1.50, -0.46, 0.18, 0.12, 0.46, C.chromeLight)
  k.cyl(0.56, 1.40, -0.30, 0.055, 0.14, C.chrome)
  for (const sx of [0.30, 0.82]) {
    k.cyl(sx, 1.12, -0.63, 0.07, 0.16, C.chrome)
    k.box(sx, 1.26, -0.63, 0.20, 0.06, 0.07, C.chromeLight)
  }

  // Head on the left end, facing the front, with a red collar and a brass tag.
  k.box(-1.22, 0.98, 0.06, 0.82, 0.18, 0.62, dog.coat)
  k.box(-1.22, 1.12, 0.06, 0.88, 0.14, 0.66, dog.accent)
  cylZ(k, -1.22, 1.17, 0.42, 0.09, 0.10, C.brass)
  animalHead(k, 'dog', -1.22, 1.24, 0.06, 0.96)

  // Tail up on the right end.
  k.box(1.80, 0.96, 0, 0.18, 0.56, 0.19, dog.coat, -0.24)
  k.box(1.868, 1.42, 0, 0.13, 0.20, 0.14, dog.pale, -0.24)
}

// 53. bnHamsterSink (1×1): 仓鼠洗手台（盆沿 1.52、总高 2.48、背面 z>=-0.86）、站立仓鼠双爪托住圆盆、头在盆后上方、右侧小圆镜与毛巾
function bnHamsterSink(k: Kit) {
  const ham = COATS.hamster
  // Oak plinth with two seeds on it.
  k.box(0, 0, 0.02, 1.80, 0.14, 1.72, C.oakDark)
  sunflowerSeed(k, -0.68, 0.14, 0.56, 0.34)
  sunflowerSeed(k, -0.46, 0.14, 0.70, 0.26)

  // Standing hamster: body, cream belly, feet and head.
  k.box(0, 0.12, -0.43, 1.00, 1.46, 0.74, ham.coat)
  onFront(k, 0, 0.72, -0.06, 0.70, 0.94, 0.04, ham.pale)
  for (const sx of [-0.28, 0.28]) k.box(sx, 0.12, 0.06, 0.34, 0.18, 0.52, ham.pale)
  animalHead(k, 'hamster', 0, 1.54, -0.43, 0.90)

  // Arms round the basin.
  for (const sx of [-0.55, 0.55]) {
    k.box(sx, 1.10, 0.06, 0.20, 0.24, 0.72, ham.coat, 0, -0.06)
    k.box(sx, 1.12, 0.50, 0.26, 0.28, 0.24, ham.pale)
  }

  // Round porcelain basin full of water (rim top y = 1.52) with a chrome drain pipe.
  k.cyl(0, 0.12, 0.40, 0.16, 0.08, C.chromeDark)
  k.cyl(0, 0.18, 0.40, 0.09, 1.00, C.chrome)
  k.cyl(0, 1.10, 0.40, 0.28, 0.36, C.porcelain, 0.46)
  k.cyl(0, 1.40, 0.40, 0.50, 0.12, C.white)
  k.water.cyl(0, 1.44, 0.40, 0.41, 0.105, C.waterBlue)

  // Low chrome tap on the left of the rim.
  k.cyl(-0.42, 1.50, 0.26, 0.055, 0.22, C.chromeLight)
  k.box(-0.28, 1.66, 0.29, 0.32, 0.08, 0.09, C.chromeLight)
  k.cyl(-0.19, 1.60, 0.29, 0.045, 0.09, C.chrome)

  // Round mirror on a post, with a towel over its bar.
  k.cyl(0.76, 0.12, -0.52, 0.055, 1.92, C.chromeLight)
  cylZ(k, 0.73, 2.18, -0.52, 0.25, 0.10, ham.dark)
  cylZ(k, 0.73, 2.18, -0.47, 0.19, 0.08, C.mirror)
  k.box(0.68, 2.10, -0.42, 0.05, 0.17, 0.03, C.mirrorGlint, -0.45)
  cylZ(k, 0.76, 1.06, -0.26, 0.08, 0.62, C.chrome)
  k.box(0.76, 0.58, -0.26, 0.20, 0.58, 0.44, ham.accent)
  k.box(0.76, 0.66, -0.26, 0.24, 0.09, 0.48, ham.pale)
}

// 54. btSheepTub (2×2): 绵羊泡泡浴缸（沿高 1.14..1.22、总高 2.13、背面 z>=-1.86）、羊毛卷缸沿、后缘正中的羊头、四蹄与满池泡沫
function btSheepTub(k: Kit) {
  const sheep = COATS.sheep
  const cz = -0.02
  // Legs with dark hooves at the four corners.
  for (const sx of [-1.40, 1.40]) {
    for (const sz of [-1.40, 1.40]) {
      k.box(sx, 0, cz + sz, 0.50, 0.14, 0.50, INK)
      k.box(sx, 0.12, cz + sz, 0.44, 0.16, 0.44, sheep.pale)
    }
  }

  // Square mint shell.
  k.box(0, 0.22, cz, 3.10, 0.14, 3.10, sheep.dark)
  for (const side of [-1, 1]) {
    k.box(0, 0.24, cz + side * 1.48, 3.32, 0.68, 0.36, sheep.accent)
    k.box(side * 1.48, 0.24, cz, 0.36, 0.68, 2.80, sheep.accent)
    // Wool puffs on the outside.
    for (let i = -2; i <= 2; i++) {
      const y = i % 2 ? 0.50 : 0.62
      const r = i % 2 ? 0.17 : 0.21
      cylZ(k, i * 0.60, y, cz + side * 1.64, r, 0.14, sheep.coat)
      cylX(k, side * 1.64, y, cz + i * 0.60, r, 0.14, sheep.coat)
    }
  }

  // Curls all the way round the rim.
  woolRow(k, boxPath(0, cz, 1.5, 1.5, 6, 6), 0.80, 0.34, 0.32)

  // Water almost hidden under foam. Neighbouring puffs differ in height and radius.
  k.water.box(0, 0.34, cz, 2.60, 0.62, 2.60, C.waterBlue)
  for (let i = 0; i < 5; i++) {
    for (let j = 0; j < 5; j++) {
      if ((i === 3 && j === 3) || (i === 1 && j === 4)) continue
      const level = (i % 2) + 2 * (j % 2)
      k.cyl(i * 0.5 - 1, 0.90, cz + j * 0.5 - 1, j % 2 ? 0.32 : 0.28, 0.09 + level * 0.025, level === 1 ? C.trayRim : C.white)
    }
  }
  for (const [x, z, r, top] of [[-0.74, 0.28, 0.24, 1.18], [-0.46, 0.44, 0.17, 1.24], [0.70, -0.32, 0.23, 1.20], [0.92, -0.12, 0.15, 1.15]]) {
    k.cyl(x, 0.98, cz + z, r, top - 0.98, C.white)
  }
  // Rubber duck on the foam.
  k.box(0.18, 1.02, 0.34, 0.32, 0.20, 0.24, C.ochre, 0, 0, -0.3)
  k.box(0.26, 1.18, 0.38, 0.20, 0.18, 0.20, C.ochre, 0, 0, -0.3)
  k.box(0.37, 1.22, 0.42, 0.10, 0.07, 0.11, C.terracotta, 0, 0, -0.3)

  // Chrome tap on the right rim.
  k.cyl(1.50, 1.08, 0.48, 0.15, 0.18, C.chrome)
  k.cyl(1.50, 1.20, 0.48, 0.09, 0.50, C.chromeLight)
  k.box(1.24, 1.60, 0.48, 0.62, 0.13, 0.14, C.chromeLight)
  k.cyl(1.03, 1.48, 0.48, 0.06, 0.16, C.chrome)

  // Head in the middle of the rear rim.
  animalHead(k, 'sheep', 0, 1.10, -1.44, 1.05)
}

// 55. btCatShower (2×2): 猫猫淋浴房（总高 3.62、背面 z=-1.86）、门楣猫脸与双尖耳、虎斑瓷砖、玻璃隔断、猫头花洒、肉垫踏垫与翘尾
function btCatShower(k: Kit) {
  const cat = COATS.cat
  // Tray with a raised kerb and a blue mat with a big paw print.
  k.box(0, 0, 0, 3.64, 0.24, 3.64, cat.dark)
  for (const sz of [-1.74, 1.74]) k.box(0, 0.18, sz, 3.68, 0.14, 0.20, cat.pale)
  for (const sx of [-1.74, 1.74]) k.box(sx, 0.18, 0, 0.20, 0.14, 3.68, cat.pale)
  k.box(0.02, 0.22, 0.16, 2.70, 0.07, 2.50, cat.accent)
  pawOnTop(k, 0.10, 0.29, 0.40, 1.60, PINK)

  // Cream tiled walls at the rear and on the left with tabby stripes.
  k.box(0, 0.26, -1.745, 3.50, 2.86, 0.19, C.cream)
  k.box(-1.745, 0.26, 0.02, 0.19, 2.86, 3.46, C.cream)
  for (const [y, len] of [[0.80, 1.10], [1.40, 1.50], [2.00, 1.10]]) {
    k.box(1.68 - len / 2, y, -1.665, len, 0.16, 0.07, cat.coat)
    k.box(-1.665, y, 1.66 - len / 2, 0.07, 0.16, len, cat.coat)
  }

  // Ginger frame with glass at the front and on the right.
  for (const [x, z] of [[1.77, 1.77], [1.77, -1.77], [-1.77, 1.77]]) k.box(x, 0.26, z, 0.18, 2.90, 0.18, cat.coat)
  k.box(-0.08, 0.30, 1.77, 0.13, 2.30, 0.18, cat.coat)
  k.box(1.77, 3.00, 0, 0.15, 0.18, 3.50, cat.coat)
  k.box(-1.77, 3.12, 0, 0.18, 0.08, 3.50, cat.coat)
  k.box(0, 3.12, -1.77, 3.50, 0.08, 0.18, cat.coat)
  k.water.box(0.02, 0.30, 1.77, 3.42, 2.36, 0.07, C.glassTint)
  k.water.box(1.77, 0.30, 0.02, 0.07, 2.74, 3.42, C.glassTint)

  // The lintel is the cat's forehead: face, whiskers beside it and two pointed ears.
  k.box(0, 2.60, 1.77, 3.72, 0.60, 0.21, cat.coat)
  animalFace(k, 'cat', 0, 2.85, 1.875, 0.84)
  catBoardEars(k, 1.16, 3.20, 1.875, 0.60, 0.11)

  // Fish for a door handle.
  k.box(0.52, 1.52, 1.86, 0.11, 0.30, 0.15, C.slateBlueDark)
  k.box(0.52, 1.60, 1.93, 0.19, 0.50, 0.11, cat.accent)
  k.box(0.52, 1.42, 1.93, 0.17, 0.17, 0.07, cat.accent, Math.PI / 4)

  // Shower column on the rear wall. The rose hangs under a cat's head.
  k.box(0, 1.24, -1.57, 0.64, 0.18, 0.18, C.chromeLight)
  for (const sx of [-0.22, 0.22]) cylZ(k, sx, 1.33, -1.45, 0.08, 0.12, C.chrome)
  k.cyl(0, 1.40, -1.57, 0.08, 1.26, C.chromeLight)
  k.box(0, 2.50, -1.12, 0.20, 0.14, 1.06, C.chromeLight)
  animalHead(k, 'cat', 0, 1.96, -0.56, 0.78)
  k.cyl(0, 1.80, -0.56, 0.38, 0.12, C.chrome)
  k.cyl(0, 1.88, -0.56, 0.30, 0.10, C.chromeLight)
  for (const [x, z, h] of [[-0.20, -0.42, 0.44], [0.18, -0.46, 0.60], [0.02, -0.70, 0.52], [-0.05, -0.36, 0.30]]) {
    k.water.cyl(x, 1.80 - h, z, 0.035, h, C.waterBlue)
  }

  // Bottles on a wall shelf at the left.
  k.box(-1.46, 1.02, -0.72, 0.46, 0.11, 1.12, cat.dark)
  k.cyl(-1.46, 1.12, -1.04, 0.12, 0.34, cat.accent, 0.10)
  k.cyl(-1.46, 1.45, -1.04, 0.055, 0.10, C.white)
  k.cyl(-1.46, 1.12, -0.72, 0.12, 0.26, PINK, 0.10)
  k.cyl(-1.46, 1.37, -0.72, 0.055, 0.09, C.white)
  yarn(k, -1.46, 1.12, -0.38, 0.13, C.ochre, C.white)

  // Tail up from the right-hand rail, its tip hooked forward.
  k.box(1.77, 3.10, -1.28, 0.17, 0.42, 0.19, cat.coat, 0, 0.10)
  k.box(1.77, 3.40, -1.16, 0.21, 0.20, 0.34, cat.dark, 0, 0.10)
}

// 56. btHamsterTub (2×1): 仓鼠浴缸（沿高 1.14、龙头顶 1.53）、椭圆缸体正面一整张鼓腮脸、缸沿圆耳与扒沿的爪子、漂浮瓜子、瓜子架
function btHamsterTub(k: Kit) {
  const ham = COATS.hamster
  const cx = -0.20
  // Stubby feet.
  for (const sx of [-0.92, 0.92]) {
    k.cyl(cx + sx, 0, -0.42, 0.22, 0.24, ham.dark)
    k.cyl(cx + sx, 0, 0.46, 0.27, 0.24, ham.pale)
  }
  tubShell(k, cx, ham.coat, ham.pale, ham.pale)

  // Face across the front wall with puffed cheeks. The ears stand on the rim.
  animalFace(k, 'hamster', cx, 0.78, 0.73, 1.16)
  for (const side of [-1, 1]) {
    cylZ(k, cx + side * 0.70, 0.60, 0.68, 0.25, 0.20, ham.coat)
    cylZ(k, cx + side * 0.74, 0.62, 0.70, 0.10, 0.20, PINK)
    k.box(cx + side * 1.02, 0.94, 0.68, 0.30, 0.26, 0.32, ham.coat)
  }
  animalEars(k, 'hamster', cx, 1.12, 0.63, 1.36)

  // Foam and floating sunflower seeds.
  for (const [x, y, z, r] of [[-0.86, 0.92, -0.20, 0.20], [-0.62, 0.945, -0.30, 0.14], [0.36, 0.92, 0.18, 0.18], [0.60, 0.945, 0.10, 0.12]]) {
    k.cyl(cx + x, y, z, r, 0.09, C.white)
  }
  for (const [x, z, h] of [[-0.22, 0.06, 0.34], [0.08, -0.18, 0.28], [0.92, -0.12, 0.30]]) sunflowerSeed(k, cx + x, 0.90, z, h)

  // Brass tap standing on the floor at the right.
  k.cyl(1.72, 0, -0.30, 0.20, 0.10, C.brassDark)
  k.cyl(1.72, 0.08, -0.30, 0.09, 1.42, C.brass)
  k.box(1.44, 1.40, -0.30, 0.66, 0.13, 0.22, C.brassLight)
  k.cyl(1.19, 1.28, -0.30, 0.065, 0.16, C.brass)
  k.box(1.72, 1.02, -0.18, 0.10, 0.10, 0.26, C.brassDark)
  // Jar of seeds in front of it.
  k.cyl(1.70, 0, 0.44, 0.22, 0.30, C.white)
  k.cyl(1.70, 0.28, 0.44, 0.17, 0.05, C.walnutDark)
  for (const [x, z, h] of [[1.64, 0.40, 0.24], [1.78, 0.44, 0.22], [1.69, 0.54, 0.20]]) sunflowerSeed(k, x, 0.32, z, h)
}

// 57. btRabbitTub (2×1): 兔兔浴缸（沿高 1.14、总高 2.45）、左端长耳兔头、右侧圆大腿与长兔脚、毛球尾、横跨缸沿的木架与胡萝卜浴刷
function btRabbitTub(k: Kit) {
  const bun = COATS.rabbit
  const cx = 0.14
  // Long hind feet and short front feet.
  for (const side of [-1, 1]) {
    k.box(0.98, 0, side * 0.60, 0.92, 0.22, 0.38, bun.pale)
    k.box(1.47, 0.05, side * 0.60, 0.05, 0.13, 0.24, PINK)
    k.box(-0.72, 0, side * 0.56, 0.36, 0.24, 0.44, bun.pale)
    // Round thigh with a pink outline.
    cylZ(k, 0.86, 0.60, side * 0.72, 0.42, 0.10, bun.accent)
    cylZ(k, 0.86, 0.60, side * 0.76, 0.37, 0.14, bun.pale)
  }
  tubShell(k, cx, bun.coat, bun.accent, bun.dark)

  // Head at the left end with a pink bow under the chin.
  k.box(-1.22, 0.96, 0.02, 0.78, 0.24, 0.56, bun.coat)
  animalHead(k, 'rabbit', -1.22, 1.14, 0.02, 0.90)
  for (const side of [-1, 1]) k.box(-1.22 + side * 0.15, 1.00, 0.40, 0.24, 0.17, 0.10, bun.accent, side * 0.25)
  k.box(-1.22, 1.05, 0.40, 0.12, 0.12, 0.15, C.terracottaLight)

  // Pompom tail on the right end.
  cylX(k, 1.86, 0.84, 0, 0.23, 0.12, bun.pale)
  cylX(k, 1.88, 0.84, 0, 0.16, 0.18, bun.dark)

  // Oak tray across the rim with soap and a carrot-handled bath brush.
  k.box(0.82, 1.13, 0, 0.52, 0.09, 1.68, C.oakLight)
  k.box(0.72, 1.21, -0.40, 0.24, 0.10, 0.32, bun.accent)
  k.cyl(0.88, 1.06, 0.30, 0.045, 0.52, CARROT, 0.09, Math.PI / 2)
  for (const [dz, tilt] of [[-0.05, -0.3], [0.06, 0.3]]) k.box(0.56, 1.29, 0.30 + dz, 0.22, 0.06, 0.07, C.matcha, 0, 0, tilt)
  k.box(1.22, 1.28, 0.30, 0.26, 0.09, 0.16, C.oakDark)
  k.box(1.22, 1.22, 0.30, 0.22, 0.08, 0.12, C.white)

  // Foam.
  for (const [x, y, z, r] of [[-0.30, 0.92, 0.24, 0.20], [-0.06, 0.945, 0.32, 0.14], [0.20, 0.92, -0.22, 0.17], [1.30, 0.92, -0.16, 0.15]]) {
    k.cyl(x, y, z, r, 0.09, C.white)
  }

  // Brass tap on the rear rim.
  k.cyl(0.10, 1.12, -0.63, 0.13, 0.08, C.brassDark)
  k.cyl(0.10, 1.16, -0.63, 0.075, 0.44, C.brass)
  k.box(0.10, 1.52, -0.46, 0.18, 0.12, 0.46, C.brassLight)
  k.cyl(0.10, 1.42, -0.30, 0.055, 0.14, C.brass)
}

// 58. bnDogVanity (2×1): 狗狗洗手台（台高 1.56、镜顶 3.14、背面 z>=-0.86）、双门合成一张狗脸与两侧垂耳、舌头形毛巾、狗碗台盆、骨头镜框
function bnDogVanity(k: Kit) {
  const dog = COATS.dog
  // Dark cabinet on four paws with two golden doors.
  for (const sx of [-1.46, 1.46]) {
    for (const sz of [-0.56, 0.36]) k.box(sx, 0, sz, 0.46, 0.22, 0.42, dog.pale)
  }
  k.box(0, 0.18, -0.155, 3.54, 1.26, 1.32, dog.dark)
  for (const side of [-1, 1]) k.box(side * 0.86, 0.24, 0.50, 1.64, 1.14, 0.12, dog.coat)
  k.box(0, 0.26, 0.49, 0.12, 1.09, 0.08, dog.dark)

  // One face across both doors. The ears hang down at its sides, the towel is the end of the tongue.
  animalFace(k, 'dog', 0, 0.96, 0.56, 1.30)
  for (const side of [-1, 1]) k.box(side * 1.12, 0.42, 0.60, 0.40, 0.90, 0.18, dog.dark, side * 0.16)
  k.box(0, 0.26, 0.62, 0.30, 0.42, 0.20, C.terracottaLight)
  k.box(0, 0.30, 0.68, 0.05, 0.30, 0.13, dog.accent)

  // White countertop (top y = 1.56) and a red dog bowl for a basin.
  k.box(0, 1.42, -0.16, 3.68, 0.14, 1.40, C.white)
  k.cyl(-0.10, 1.55, -0.02, 0.58, 0.27, dog.accent, 0.46)
  k.cyl(-0.10, 1.78, -0.02, 0.50, 0.08, C.white)
  k.water.cyl(-0.10, 1.80, -0.02, 0.42, 0.085, C.waterBlue)
  k.cyl(-0.10, 1.55, -0.68, 0.075, 0.56, C.chromeLight)
  k.box(-0.10, 2.04, -0.50, 0.18, 0.12, 0.44, C.chromeLight)
  k.cyl(-0.10, 1.95, -0.34, 0.055, 0.13, C.chrome)

  // Brush cup, soap bone and a folded towel.
  k.cyl(-1.30, 1.55, -0.10, 0.14, 0.26, C.tealSoft)
  k.box(-1.35, 1.75, -0.10, 0.06, 0.26, 0.06, C.white, 0.16)
  k.box(-1.25, 1.75, -0.08, 0.06, 0.24, 0.06, C.terracotta, -0.14)
  k.box(1.10, 1.55, -0.10, 0.80, 0.13, 0.52, C.royalBlueLight)
  k.box(1.10, 1.67, -0.10, 0.74, 0.12, 0.46, C.ivory)
  boneOnTop(k, 1.10, 1.79, -0.08, 0.46, 0.075, 0.08)

  // Bone-shaped mirror (Z_back = -0.86): a bar with four round knobs.
  k.box(0, 2.08, -0.77, 2.70, 0.86, 0.14, dog.pale)
  for (const sx of [-1.38, 1.38]) for (const y of [2.18, 2.82]) cylZ(k, sx, y, -0.77, 0.32, 0.18, dog.pale)
  k.box(0, 2.18, -0.68, 2.36, 0.66, 0.08, C.mirror)
  k.box(0.52, 2.30, -0.64, 0.10, 0.38, 0.04, C.mirrorGlint, -0.45)
  k.box(0.76, 2.26, -0.64, 0.06, 0.28, 0.04, C.mirrorGlint, -0.45)
}

// 59. bnSheepSink (1×1): 绵羊洗手台（盆沿 1.58、龙头顶 1.98、背面 z>=-0.86）、羊毛桶身与羊毛卷盆沿、盆前羊头、四蹄底座
function bnSheepSink(k: Kit) {
  const sheep = COATS.sheep
  const cz = -0.10
  // Grass mat and four legs with dark hooves.
  k.cyl(0, 0, cz + 0.10, 0.84, 0.07, C.leafLight)
  for (const sx of [-0.30, 0.30]) {
    for (const sz of [-0.28, 0.28]) {
      k.cyl(sx, 0.05, cz + sz, 0.16, 0.15, INK)
      k.cyl(sx, 0.18, cz + sz, 0.12, 0.40, sheep.pale)
    }
  }
  // Woolly body in two rows of curls.
  k.cyl(0, 0.50, cz, 0.46, 0.84, sheep.coat, 0.52)
  woolRow(k, roundPath(0, cz, 0.46, 12), 0.46, 0.34, 0.17)
  woolRow(k, roundPath(0, cz, 0.52, 12), 0.84, 0.32, 0.18, sheep.dark)

  // White basin full of water inside a rim of curls.
  k.cyl(0, 1.24, cz, 0.56, 0.20, C.white, 0.60)
  k.water.cyl(0, 1.30, cz, 0.50, 0.17, C.waterBlue)
  woolRow(k, roundPath(0, cz, 0.58, 16), 1.22, 0.28, 0.17)

  // Chrome tap on the rear rim.
  k.cyl(0, 1.40, cz - 0.56, 0.12, 0.205, C.chrome)
  k.cyl(0, 1.52, cz - 0.56, 0.07, 0.40, C.chromeLight)
  k.box(0, 1.86, cz - 0.38, 0.18, 0.12, 0.46, C.chromeLight)
  k.cyl(0, 1.75, cz - 0.22, 0.055, 0.14, C.chrome)

  // Head in front, below the rim.
  k.box(0, 0.86, 0.42, 0.40, 0.34, 0.24, sheep.coat)
  animalHead(k, 'sheep', 0, 0.80, 0.60, 0.62)
}

// 60. bnRabbitVanity (2×1, lamp): 兔兔洗手台（台高 1.56、总高 3.82）、粉框圆镜与环形灯边（lamp.cyl，y=1.70..3.02）、双长耳、胡萝卜龙头、兔脸柜门与长兔脚
function bnRabbitVanity(k: Kit, lamp: Kit) {
  const bun = COATS.rabbit
  // Pink cabinet on long rabbit feet.
  for (const sx of [-1.40, 1.40]) {
    k.box(sx, 0, 0.26, 0.48, 0.22, 0.80, bun.pale)
    pawOnFront(k, sx, 0.11, 0.66, 0.26, PINK)
    k.box(sx, 0, -0.56, 0.42, 0.22, 0.40, bun.pale)
  }
  k.box(0, 0.18, -0.155, 3.54, 1.26, 1.32, bun.accent)
  // Doors with a rabbit face, carrots for handles and a drawer strip between them.
  for (const side of [-1, 1]) {
    k.box(side * 1.02, 0.28, 0.50, 1.36, 1.04, 0.12, bun.coat)
    animalFace(k, 'rabbit', side * 1.10, 0.82, 0.56, 1.02)
    carrot(k, side * 0.48, 0.52, 0.63, 0.58, 0.075)
  }
  for (const y of [0.30, 0.65, 1.00]) {
    k.box(0, y, 0.50, 0.58, 0.31, 0.10, C.apricotCream)
    discOnFront(k, 0, y + 0.155, 0.55, 0.05, 0.07, PINK)
  }

  // White countertop (top y = 1.56) and a round basin full of water.
  k.box(0, 1.42, -0.16, 3.68, 0.14, 1.40, C.white)
  k.cyl(0, 1.55, 0.04, 0.42, 0.24, C.porcelain, 0.52)
  k.water.cyl(0, 1.72, 0.04, 0.42, 0.09, C.waterBlue)

  // Carrot tap: a leafy carrot on the counter with a brass spout.
  k.cyl(-0.74, 1.55, 0.04, 0.17, 0.07, C.brass)
  k.cyl(-0.74, 1.60, 0.04, 0.075, 0.50, CARROT, 0.14)
  for (const [dx, tilt, h] of [[-0.06, 0.35, 0.24], [0, 0, 0.32], [0.06, -0.35, 0.24]]) {
    k.box(-0.74 + dx, 2.05, 0.04, 0.08, h, dx ? 0.08 : 0.12, C.matcha, tilt)
  }
  k.box(-0.47, 1.90, 0.04, 0.52, 0.11, 0.16, C.brassLight)
  k.cyl(-0.28, 1.80, 0.04, 0.05, 0.13, C.brass)

  // Cup, soap and a cotton-tail puff.
  k.cyl(0.92, 1.55, -0.06, 0.13, 0.25, bun.accent)
  k.box(0.87, 1.74, -0.06, 0.06, 0.26, 0.06, C.white, 0.16)
  k.box(0.97, 1.74, -0.04, 0.06, 0.24, 0.06, C.tealSoft, -0.14)
  k.cyl(1.36, 1.55, 0.04, 0.25, 0.06, C.brassLight)
  k.cyl(1.36, 1.60, 0.04, 0.15, 0.07, bun.pale, 0.19)
  k.cyl(1.36, 1.67, 0.04, 0.19, 0.09, bun.pale, 0.13)

  // Round mirror (Z_back = -0.86): pink frame, glowing ring, glass. Two long ears grow out of the frame.
  const my = 2.36
  for (const side of [-1, 1]) {
    k.box(side * 0.36, 2.86, -0.78, 0.36, 0.94, 0.10, bun.coat, -side * 0.12)
    k.box(side * 0.36, 2.96, -0.74, 0.17, 0.72, 0.08, PINK, -side * 0.12)
  }
  k.box(0, 1.54, -0.78, 0.90, 0.30, 0.12, bun.accent)
  cylZ(k, 0, my, -0.76, 0.78, 0.20, bun.accent)
  lamp.cyl(0, my - 0.10, -0.68, 0.66, 0.20, C.lampWarm, 0.66, 0, Math.PI / 2)
  cylZ(k, 0, my, -0.64, 0.54, 0.20, C.mirror)
  k.box(0.12, 2.32, -0.53, 0.10, 0.34, 0.04, C.mirrorGlint, -0.45)
  k.box(0.32, 2.26, -0.53, 0.06, 0.26, 0.04, C.mirrorGlint, -0.45)
}

// ============================================================================
// TOILET — ANIMAL FURNITURE (10)
// ============================================================================

// 61. tfCatToilet (1×1): 猫猫马桶（座高 0.96、总高 2.09、背面 z>=-0.86）、猫脸双耳水箱、肉垫马桶盖、套着纸卷的翘尾
function tfCatToilet(k: Kit) {
  const cat = COATS.cat
  closedToilet(k, cat.pale, cat.coat)
  pawOnTop(k, 0, 0.96, 0.20, 0.52, cat.pale)
  // Front paws.
  for (const sx of [-0.21, 0.21]) {
    k.box(sx, 0, 0.44, 0.30, 0.18, 0.44, cat.coat)
    for (const dx of [-0.055, 0.055]) onFront(k, sx + dx, 0.08, 0.66, 0.035, 0.10, 0.025, cat.dark)
  }

  // Cistern as the head (Z_back = -0.86), a chrome push button on top.
  k.box(0, 0.80, -0.62, 1.04, 1.06, 0.48, cat.coat)
  animalFace(k, 'cat', 0, 1.40, -0.38, 1.00)
  animalEars(k, 'cat', 0, 1.86, -0.62, 1.00)
  k.cyl(0, 1.84, -0.62, 0.11, 0.07, C.chromeLight)
  for (const sx of [-0.52, 0.52]) {
    for (const [y, d] of [[1.12, 0.26], [1.34, 0.34], [1.56, 0.26]]) k.box(sx, y, -0.66, 0.07, 0.10, d, cat.dark)
  }

  // Tail up on the right with a paper roll threaded on it.
  k.box(0.56, 0.30, -0.34, 0.42, 0.16, 0.17, cat.coat)
  k.box(0.72, 0.28, -0.34, 0.16, 1.02, 0.16, cat.coat)
  k.box(0.765, 1.22, -0.34, 0.15, 0.32, 0.15, cat.coat, -0.26)
  k.box(0.805, 1.44, -0.34, 0.20, 0.18, 0.20, cat.dark, -0.26)
  for (const y of [0.46, 1.10]) k.box(0.72, y, -0.34, 0.21, 0.08, 0.21, cat.dark)
  k.cyl(0.72, 0.68, -0.34, 0.20, 0.30, C.white)
  k.box(0.72, 0.50, -0.15, 0.24, 0.34, 0.05, C.ivory)
}

// 62. tsDogRack (1×1): 狗狗纸巾架（总高 1.74）、坐姿小狗嘴衔骨头横杆挂纸卷、红项圈、旁边叠放三卷备用纸
function tsDogRack(k: Kit) {
  const dog = COATS.dog
  const x = -0.22
  k.box(0, 0, 0, 1.80, 0.12, 1.60, C.oakDark)
  k.box(0, 0.10, 0, 1.64, 0.06, 1.44, C.oakLight)

  // Sitting dog: body, cream chest, forelegs, haunches and tail.
  k.box(x, 0.14, -0.28, 0.70, 0.94, 0.62, dog.coat)
  onFront(k, x, 0.62, 0.03, 0.34, 0.60, 0.04, dog.pale)
  for (const side of [-1, 1]) {
    k.box(x + side * 0.23, 0.14, 0.12, 0.19, 0.62, 0.22, dog.coat)
    k.box(x + side * 0.23, 0.14, 0.24, 0.25, 0.14, 0.38, dog.pale)
    cylX(k, x + side * 0.35, 0.40, -0.30, 0.25, 0.16, dog.coat)
    k.box(x + side * 0.39, 0.14, -0.10, 0.16, 0.12, 0.42, dog.pale)
  }
  k.box(-0.68, 0.36, -0.42, 0.15, 0.56, 0.15, dog.coat, 0.40)
  k.box(-0.786, 0.80, -0.42, 0.11, 0.18, 0.11, dog.pale, 0.40)
  // Collar with a brass tag.
  k.box(x, 0.93, -0.28, 0.76, 0.12, 0.68, dog.accent)
  cylZ(k, x, 0.92, 0.08, 0.08, 0.10, C.brass)
  animalHead(k, 'dog', x, 1.02, -0.22, 0.86)

  // Bone across the mouth, with a paper roll threaded on its right end.
  bone(k, 0.10, 1.15, 0.21, 1.44, 0.09, 0.10)
  cylX(k, 0.44, 1.15, 0.21, 0.22, 0.32, C.white)
  cylX(k, 0.44, 1.15, 0.21, 0.10, 0.36, C.oakDark)
  k.box(0.44, 0.78, 0.415, 0.28, 0.38, 0.05, C.ivory)

  // Three spare rolls.
  for (const y of [0.16, 0.42]) k.cyl(0.54, y, -0.38, 0.23, 0.26, C.white)
  paperRoll(k, 0.54, 0.68, -0.38, 0.23, 0.26)
}

// 63. tsHamsterCloset (1×1): 仓鼠收纳柜（总高 2.46、背面 z>=-0.86）、树桩形窄柜、圆洞里探头的仓鼠、下方两层放毛巾与纸卷
function tsHamsterCloset(k: Kit) {
  const ham = COATS.hamster
  const cz = -0.14
  // Spreading foot with roots.
  k.cyl(0, 0, cz, 0.71, 0.24, C.walnutDark, 0.66)
  for (const [x, z] of [[-0.56, 0.30], [0.56, 0.30], [0.12, 0.52]]) k.cyl(x, 0, z, 0.21, 0.18, C.bark, 0.11)

  // Open storage: back, sides, rounded front posts and two oak shelves.
  k.box(0, 0.18, -0.68, 1.12, 1.18, 0.16, C.walnutDark)
  for (const sx of [-0.56, 0.56]) {
    k.box(sx, 0.18, -0.16, 0.17, 1.18, 1.00, C.bark)
    k.cyl(sx, 0.18, 0.34, 0.13, 1.18, C.walnutLight)
  }
  for (const y of [0.22, 0.78]) k.box(0, y, -0.15, 1.04, 0.10, 0.96, C.oakLight)
  k.box(0, 1.32, -0.15, 1.42, 0.12, 1.26, C.walnutLight)

  // Paper rolls below, folded towels above.
  for (const sx of [-0.23, 0.23]) {
    paperRoll(k, sx, 0.32, 0.12, 0.19, 0.28)
    paperRoll(k, sx, 0.32, -0.32, 0.19, 0.28)
  }
  k.box(0, 0.88, -0.10, 0.82, 0.14, 0.74, ham.accent)
  k.box(0, 1.01, -0.10, 0.76, 0.13, 0.68, ham.pale)
  k.box(0, 1.13, -0.10, 0.70, 0.12, 0.62, PINK)

  // Trunk with bark ridges and a cut top showing its rings.
  k.cyl(0, 1.42, cz, 0.66, 0.90, C.bark)
  for (const [a, y, h] of [[1.05, 1.60, 0.56], [1.57, 1.50, 0.44], [2.20, 1.62, 0.54], [-1.05, 1.52, 0.50], [-1.57, 1.68, 0.48], [-2.20, 1.52, 0.52]]) {
    k.cyl(Math.sin(a) * 0.65, y, cz + Math.cos(a) * 0.65, 0.07, h, C.walnutDark)
  }
  k.cyl(0, 2.28, cz, 0.70, 0.12, C.hinoki)
  for (const [r, top, c] of [[0.52, 2.42, C.hinokiDark], [0.44, 2.44, C.hinoki], [0.20, 2.46, C.hinokiDark]]) {
    k.cyl(0, 2.34, cz, r, top - 2.34, c)
  }

  // Leafy twig on the right.
  k.cyl(0.74, 1.90, cz, 0.06, 0.34, C.bark, 0.05, -0.95)
  k.box(0.84, 2.12, cz, 0.13, 0.24, 0.20, C.leafLight, -0.35)
  k.box(0.74, 2.10, cz + 0.14, 0.12, 0.18, 0.16, C.leaf, 0.30)

  // Round hole with a wooden rim. The hamster looks out and holds on to the edge.
  const hy = 1.85
  cylZ(k, 0, hy, 0.44, 0.43, 0.28, C.hinoki)
  cylZ(k, 0, hy, 0.46, 0.35, 0.29, INK)
  animalHead(k, 'hamster', 0, hy - 0.25, 0.68, 0.54)
  for (const sx of [-0.17, 0.17]) k.box(sx, hy - 0.40, 0.66, 0.16, 0.16, 0.20, ham.pale)
}

// 64. tfSheepToilet (1×1): 绵羊马桶（座高 0.96、总高 1.95、背面 z>=-0.86）、羊毛卷包边座圈与水箱、水箱正面羊脸、牧羊杖纸巾架
function tfSheepToilet(k: Kit) {
  const sheep = COATS.sheep
  closedToilet(k, C.porcelain, sheep.accent)
  // Front hooves.
  for (const sx of [-0.20, 0.20]) {
    k.box(sx, 0.10, 0.42, 0.22, 0.20, 0.30, sheep.pale)
    k.box(sx, 0, 0.44, 0.27, 0.13, 0.38, INK)
  }
  // Curls round the seat. Neighbours differ in height and radius, all below the lid.
  for (let i = -5; i <= 5; i++) {
    const a = i * 0.385
    k.cyl(Math.sin(a) * 0.46, 0.68, 0.18 + Math.cos(a) * 0.46, i % 2 ? 0.115 : 0.145, i % 2 ? 0.135 : 0.24, sheep.coat)
  }

  // Woolly cistern as the head (Z_back = -0.84), a chrome push button on the forelock.
  k.box(0, 0.80, -0.60, 0.96, 0.98, 0.44, sheep.coat)
  for (const side of [-1, 1]) {
    for (const [dx, y, r, len] of [[0.46, 0.90, 0.19, 0.50], [0.50, 1.15, 0.16, 0.40], [0.45, 1.68, 0.17, 0.40]]) {
      cylZ(k, side * dx, y, -0.60, r, len, sheep.coat)
    }
  }
  animalFace(k, 'sheep', 0, 1.36, -0.38, 0.98)
  animalEars(k, 'sheep', 0, 1.78, -0.60, 0.98)
  k.cyl(0, 1.88, -0.60, 0.10, 0.07, C.chromeLight)

  // Paper roll on a shepherd's crook.
  k.cyl(0.78, 0, 0.02, 0.19, 0.10, C.leafLight)
  k.cyl(0.78, 0.08, 0.02, 0.055, 1.22, C.oakDark)
  k.box(0.735, 1.26, 0.02, 0.25, 0.10, 0.09, C.oak)
  k.box(0.63, 1.12, 0.02, 0.10, 0.20, 0.13, C.oakDark)
  cylX(k, 0.78, 0.96, 0.02, 0.17, 0.26, C.white)
  cylX(k, 0.78, 0.96, 0.02, 0.09, 0.30, C.oakDark)
  k.box(0.78, 0.68, 0.17, 0.22, 0.29, 0.05, C.ivory)
}

// 65. tfDogToilet (1×1): 狗狗马桶（座高 0.96、总高 1.85、背面 z>=-0.86）、垂耳狗头水箱与红项圈、红马桶盖上的骨头、狗爪、消防栓纸巾架
function tfDogToilet(k: Kit) {
  const dog = COATS.dog
  closedToilet(k, dog.pale, dog.accent)
  boneOnTop(k, 0, 0.96, 0.20, 0.56, 0.09, 0.07)
  for (const sx of [-0.23, 0.23]) {
    k.box(sx, 0, 0.42, 0.30, 0.19, 0.48, dog.coat)
    for (const dx of [-0.055, 0.055]) onFront(k, sx + dx, 0.085, 0.66, 0.035, 0.10, 0.025, dog.dark)
  }

  // Cistern as the head (Z_back = -0.86) above a red collar.
  k.box(0, 0.80, -0.62, 0.92, 1.00, 0.48, dog.coat)
  k.box(0, 0.96, -0.595, 0.98, 0.12, 0.49, dog.accent)
  cylZ(k, 0, 1.01, -0.33, 0.07, 0.08, C.brass)
  animalFace(k, 'dog', 0, 1.40, -0.38, 0.92)
  animalEars(k, 'dog', 0, 1.80, -0.62, 0.92)
  k.cyl(0, 1.78, -0.62, 0.11, 0.07, C.chromeLight)

  // Tail wagging on the right.
  k.box(0.60, 0.42, -0.36, 0.15, 0.56, 0.16, dog.coat, -0.50)
  k.box(0.755, 0.86, -0.36, 0.10, 0.18, 0.11, dog.pale, -0.50)

  // Fire hydrant on the left with a paper roll on its top.
  k.cyl(-0.74, 0, 0.16, 0.22, 0.09, C.burgundy)
  k.cyl(-0.74, 0.07, 0.16, 0.16, 0.50, dog.accent)
  k.cyl(-0.74, 0.50, 0.16, 0.22, 0.08, C.burgundy)
  cylZ(k, -0.74, 0.32, 0.31, 0.09, 0.12, C.brass)
  cylX(k, -0.74, 0.32, 0.16, 0.07, 0.42, C.brass)
  k.cyl(-0.74, 0.56, 0.16, 0.19, 0.27, C.white)
  k.cyl(-0.74, 0.80, 0.16, 0.08, 0.10, C.burgundy)
}

// 66. tfHamsterToilet (1×1): 仓鼠马桶（座高 0.96、总高 2.12、背面 z>=-0.86）、圆滚桶身与肚皮、圆形仓鼠头水箱、瓜子冲水钮、备用纸卷
function tfHamsterToilet(k: Kit) {
  const ham = COATS.hamster
  // Barrel body with a cream belly, short arms and feet.
  k.cyl(0, 0.06, 0.12, 0.48, 0.78, ham.coat, 0.52)
  k.box(0, 0.06, -0.34, 0.84, 0.76, 0.56, ham.coat)
  onFront(k, 0, 0.42, 0.57, 0.52, 0.50, 0.07, ham.pale, 0, 0.20)
  for (const side of [-1, 1]) {
    k.box(side * 0.24, 0, 0.54, 0.30, 0.16, 0.44, ham.pale)
    k.box(side * 0.40, 0.44, 0.46, 0.16, 0.16, 0.34, ham.coat, 0, 0, -side * 0.55)
  }
  // Seat ring and lid (top y = 0.96) with a seed pattern.
  k.cyl(0, 0.82, 0.12, 0.56, 0.08, ham.pale)
  k.cyl(0, 0.88, 0.12, 0.50, 0.08, ham.accent)
  k.box(0, 0.86, -0.34, 0.60, 0.08, 0.14, C.chrome)
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2
    k.box(Math.sin(a) * 0.26, 0.94, 0.12 + Math.cos(a) * 0.26, 0.09, 0.045, 0.20, INK, 0, 0, a)
  }
  k.cyl(0, 0.94, 0.12, 0.10, 0.05, C.walnutLight)

  // Round cistern as the head (Z_back = -0.86), a seed for a flush button.
  cylZ(k, 0, 1.40, -0.62, 0.56, 0.46, ham.coat)
  k.box(0, 0.80, -0.62, 0.70, 0.30, 0.42, ham.coat)
  animalFace(k, 'hamster', 0, 1.46, -0.39, 1.00)
  animalEars(k, 'hamster', 0, 1.78, -0.62, 1.20)
  sunflowerSeed(k, 0, 1.92, -0.62, 0.20)

  // Two spare rolls on the right.
  k.cyl(0.76, 0, 0.06, 0.21, 0.07, C.oakLight)
  k.cyl(0.76, 0.06, 0.06, 0.18, 0.25, C.white)
  paperRoll(k, 0.76, 0.31, 0.06, 0.18, 0.25)
}

// 67. tfRabbitToilet (1×1): 兔兔马桶（座高 0.96、总高 2.40、背面 z>=-0.86）、兔脸水箱与箱盖上的双长耳、马桶盖嵌胡萝卜、胡萝卜冲水杆、圆大腿与长兔脚、胡萝卜刷筒
function tfRabbitToilet(k: Kit) {
  const bun = COATS.rabbit
  closedToilet(k, bun.accent, bun.coat)
  // Carrot inlay on the lid, its tip towards the front.
  k.box(0, 0.93, 0.16, 0.19, 0.065, 0.20, CARROT)
  k.box(0, 0.93, 0.27, 0.14, 0.065, 0.20, CARROT)
  k.box(0, 0.93, 0.37, 0.08, 0.065, 0.16, CARROT)
  for (const side of [-1, 1]) k.box(side * 0.06, 0.93, 0.00, 0.07, 0.09, 0.18, C.matcha, 0, 0, side * 0.45)
  // Haunches and long feet.
  for (const side of [-1, 1]) {
    cylX(k, side * 0.44, 0.42, -0.06, 0.32, 0.16, bun.coat)
    k.box(side * 0.36, 0, 0.30, 0.28, 0.19, 0.76, bun.coat)
    pawOnFront(k, side * 0.36, 0.095, 0.68, 0.22, PINK)
  }

  // Cistern as the head (Z_back = -0.86). The ears stand on its pink lid.
  k.box(0, 0.80, -0.61, 0.94, 0.96, 0.46, bun.coat)
  k.box(0, 1.72, -0.61, 1.00, 0.11, 0.50, bun.accent)
  animalFace(k, 'rabbit', 0, 1.36, -0.38, 0.96)
  animalEars(k, 'rabbit', 0, 1.81, -0.61, 0.94)

  // Carrot for a flush lever on the left.
  k.cyl(-0.60, 1.38, -0.40, 0.04, 0.36, CARROT, 0.085, Math.PI / 2)
  for (const [dy, tilt] of [[-0.05, 0.3], [0.05, -0.3]]) k.box(-0.83, 1.53 + dy, -0.40, 0.18, 0.06, 0.08, C.matcha, tilt)

  // Paper stand and a brush pot with a carrot-topped brush on the right.
  k.cyl(0.76, 0, -0.44, 0.18, 0.09, bun.accent)
  k.cyl(0.76, 0.08, -0.44, 0.055, 0.98, C.chromeLight)
  cylX(k, 0.76, 1.02, -0.44, 0.17, 0.28, C.white)
  cylX(k, 0.76, 1.02, -0.44, 0.09, 0.32, bun.accent)
  k.box(0.76, 0.74, -0.28, 0.24, 0.29, 0.05, C.ivory)
  k.cyl(0.78, 0, 0.32, 0.14, 0.32, C.white, 0.16)
  carrot(k, 0.78, 0.24, 0.32, 0.74, 0.10)
}

// 68. tsCatCabinet (1×1, wall): 猫猫吊柜（挂高 1.56..3.28、背面 z>=-0.86）、猫头形柜身与双尖耳、两面圆镜作眼睛、口鼻与胡须、弯尾挂毛巾
function tsCatCabinet(k: Kit) {
  const cat = COATS.cat
  // Head-shaped carcass with two doors.
  k.box(0, 2.06, -0.61, 1.56, 0.92, 0.50, cat.dark)
  for (const side of [-1, 1]) k.box(side * 0.385, 2.10, -0.34, 0.75, 0.84, 0.10, cat.coat)
  catBoardEars(k, 0.47, 2.97, -0.36, 0.42, 0.30)

  // Round mirrors for eyes with a slit of light, muzzle, whiskers and forehead stripes.
  for (const side of [-1, 1]) {
    cylZ(k, side * 0.37, 2.60, -0.29, 0.27, 0.08, INK)
    cylZ(k, side * 0.37, 2.60, -0.27, 0.22, 0.10, C.mirror)
    k.box(side * 0.37 + 0.05, 2.54, -0.22, 0.06, 0.20, 0.05, C.mirrorGlint, -0.45)
    for (const [y, tilt] of [[2.30, 0.10], [2.18, -0.10]]) k.box(side * 0.62, y, -0.28, 0.44, 0.05, 0.07, cat.dark, side * tilt)
  }
  onFront(k, 0, 2.26, -0.29, 0.44, 0.26, 0.07, cat.pale)
  onFront(k, 0, 2.32, -0.22, 0.14, 0.09, 0.05, PINK)
  onFront(k, 0, 2.22, -0.22, 0.04, 0.10, 0.025, INK)
  for (const [x, h] of [[-0.11, 0.10], [0, 0.16], [0.11, 0.10]]) k.box(x, 2.92 - h, -0.29, 0.07, h, 0.06, cat.dark)

  // Tail bent under the cabinet for a towel rail.
  k.box(0.68, 1.80, -0.58, 0.14, 0.34, 0.14, cat.coat)
  k.box(0.02, 1.80, -0.58, 1.42, 0.13, 0.14, cat.coat)
  k.box(-0.73, 1.78, -0.58, 0.18, 0.22, 0.19, cat.dark)
  k.box(0.02, 1.84, -0.58, 0.80, 0.13, 0.24, cat.accent)
  k.box(0.02, 1.56, -0.48, 0.80, 0.36, 0.10, cat.accent)
  k.box(0.02, 1.62, -0.45, 0.84, 0.08, 0.09, C.white)
  k.box(0.02, 1.62, -0.68, 0.76, 0.30, 0.08, C.slateBlueDark)
}

// 69. tsSheepHamper (1×1): 绵羊洗衣篮（总高 1.62、背面 z>=-0.86）、三圈羊毛卷篮身、正面羊头、四蹄、敞口露出衣物与毛巾
function tsSheepHamper(k: Kit) {
  const sheep = COATS.sheep
  const cz = -0.16
  for (const sx of [-0.42, 0.42]) {
    for (const sz of [-0.34, 0.34]) {
      k.box(sx, 0, cz + sz, 0.28, 0.13, 0.28, INK)
      k.box(sx, 0.11, cz + sz, 0.21, 0.20, 0.21, sheep.pale)
    }
  }
  // Basket: a core wrapped in three rows of curls.
  k.box(0, 0.26, cz, 1.24, 0.92, 1.04, sheep.dark)
  woolRow(k, boxPath(0, cz, 0.62, 0.50, 5, 5), 0.24, 0.26, 0.18)
  woolRow(k, boxPath(0, cz, 0.62, 0.50, 5, 5), 0.60, 0.24, 0.19, sheep.dark)
  woolRow(k, boxPath(0, cz, 0.62, 0.50, 5, 5), 0.92, 0.28, 0.20)

  // Laundry above the rim.
  k.box(0, 1.10, cz, 1.00, 0.205, 0.78, C.slateBlue)
  k.box(-0.20, 1.18, cz - 0.10, 0.54, 0.22, 0.46, PINK, 0.12, 0, 0.20)
  k.box(0.24, 1.18, cz + 0.02, 0.46, 0.20, 0.50, C.ochre, -0.14, 0, -0.16)
  cylZ(k, -0.24, 1.45, cz - 0.08, 0.16, 0.54, C.white)
  cylZ(k, 0.10, 1.44, cz - 0.10, 0.15, 0.50, sheep.accent)
  k.box(0.40, 0.98, cz + 0.72, 0.30, 0.34, 0.09, C.ochre)

  // Head on the front.
  k.box(0, 0.44, 0.42, 0.42, 0.36, 0.24, sheep.coat)
  animalHead(k, 'sheep', 0, 0.44, 0.60, 0.62)
}

// 70. tsRabbitRack (1×1): 兔兔置物架（总高 3.02、背面 z>=-0.86）、坐着的兔子举爪托住底层、双长耳作立柱穿过三层板并高出架顶、纸卷毛巾瓶罐、胡萝卜刷筒
function tsRabbitRack(k: Kit) {
  const bun = COATS.rabbit
  // Pink base.
  k.box(0, 0, -0.02, 1.70, 0.12, 1.60, bun.accent)

  // Sitting rabbit: body, belly, long feet, raised arms and head.
  k.box(0, 0.10, -0.28, 0.74, 0.62, 0.60, bun.coat)
  onFront(k, 0, 0.36, 0.02, 0.42, 0.40, 0.05, bun.accent)
  for (const side of [-1, 1]) {
    k.box(side * 0.26, 0.10, 0.22, 0.26, 0.17, 0.54, bun.pale)
    pawOnFront(k, side * 0.26, 0.185, 0.49, 0.20, PINK)
    k.box(side * 0.55, 0.56, -0.20, 0.18, 0.72, 0.20, bun.coat, -side * 0.16)
    k.box(side * 0.57, 1.20, -0.18, 0.24, 0.16, 0.28, bun.pale)
  }
  k.box(0, 0.62, -0.16, 0.86, 0.70, 0.60, bun.coat)
  animalFace(k, 'rabbit', 0, 0.95, 0.14, 0.86)

  // The ears are the uprights of the rack.
  for (const side of [-1, 1]) {
    k.box(side * 0.24, 1.26, -0.46, 0.28, 1.66, 0.17, bun.coat)
    k.box(side * 0.24, 2.88, -0.46, 0.18, 0.14, 0.17, bun.coat)
    k.box(side * 0.24, 1.40, -0.40, 0.14, 1.46, 0.10, PINK)
  }
  // Three shelves with a low lip.
  for (const y of [1.34, 1.88, 2.42]) {
    k.box(0, y, -0.20, 1.44, 0.10, 0.96, C.oakLight)
    k.box(0, y + 0.02, 0.27, 1.48, 0.14, 0.08, C.white)
    for (const sx of [-0.72, 0.72]) k.box(sx, y + 0.03, -0.21, 0.08, 0.15, 0.90, C.white)
  }

  // Paper rolls, towels and jars.
  for (const x of [-0.44, 0, 0.44]) paperRoll(k, x, 1.44, 0.02, 0.18, 0.28)
  k.box(-0.26, 1.98, -0.02, 0.62, 0.13, 0.42, bun.accent)
  k.box(-0.26, 2.10, -0.02, 0.56, 0.12, 0.36, C.white)
  k.cyl(0.38, 1.98, 0.00, 0.14, 0.26, C.tealSoft, 0.11)
  k.cyl(0.38, 2.23, 0.00, 0.06, 0.09, C.white)
  k.cyl(-0.42, 2.52, 0.00, 0.17, 0.22, C.apricotCream)
  k.cyl(-0.42, 2.72, 0.00, 0.20, 0.07, bun.accent)
  k.cyl(0.02, 2.52, 0.00, 0.13, 0.28, C.slateBlue, 0.10)
  k.cyl(0.02, 2.79, 0.00, 0.055, 0.09, C.white)
  k.box(0.44, 2.52, -0.02, 0.28, 0.16, 0.28, C.ochre)

  // Brush pot with a carrot-topped brush.
  k.cyl(0.66, 0.10, 0.52, 0.14, 0.30, C.white, 0.16)
  carrot(k, 0.66, 0.32, 0.52, 0.66, 0.095)
}

// ============================================================================
// FRUIT FURNITURE — SHARED PARTS
// ============================================================================

const PEACH = FRUITS.peach, LEMON = FRUITS.lemon, MELON = FRUITS.melon

// Wide disc facing +Z. The slight taper selects the 16-sided shape instead of the 12-sided one.
function wideDisc(k: Kit, x: number, y: number, z: number, r: number, len: number, c: number) {
  k.cyl(x, y - len / 2, z, r, len, c, r * 0.98, 0, Math.PI / 2)
}

// Box in the plane of a cushion that leans back by `tilt` round its middle (x, y, z):
// (u, v) across and up from the middle, `out` towards the front.
function lean(
  k: Kit, x: number, y: number, z: number, tilt: number,
  u: number, v: number, out: number, w: number, h: number, d: number, c: number, turn = 0,
) {
  const cos = Math.cos(tilt), sin = Math.sin(tilt)
  k.box(x + u, y + v * cos - out * sin - h / 2, z + v * sin + out * cos, w, h, d, c, turn, tilt)
}

// Lemon cushion leaning back like the cushion behind it. (x, y, z) is its middle.
function lemonPillow(k: Kit, x: number, y: number, z: number) {
  const tilt = -0.22
  const disc = (u: number, r: number, depth: number, c: number) =>
    k.cyl(x + u, y - depth / 2, z, r, depth, c, r, 0, Math.PI / 2 + tilt)
  disc(0, 0.22, 0.22, LEMON.skin)
  for (const side of [-1, 1]) {
    disc(side * 0.15, 0.11, 0.17, LEMON.skin)
    disc(side * 0.245, 0.04, 0.11, LEMON.dark)
  }
  lean(k, x, y, z, tilt, 0.10, 0.17, 0.10, 0.20, 0.09, 0.08, LEAF, 0.4)
}

// Solid wedge of watermelon, w wide and 0.88 w long, d thick at the rind. The rind starts at y,
// `up` tells which way the point looks.
function solidWedge(k: Kit, x: number, y: number, z: number, w: number, d: number, up: -1 | 1) {
  const row = (from: number, to: number, width: number, depth: number, c: number) =>
    k.box(x, up > 0 ? y + from * w : y - to * w, z, width * w, (to - from) * w, depth, c)
  row(0, 0.16, 1, d, MELON.skin)
  row(0.14, 0.25, 0.90, d - 0.04, MELON.pale)
  for (const [from, to, width] of [[0.23, 0.42, 0.76], [0.40, 0.58, 0.56], [0.56, 0.74, 0.36], [0.72, 0.88, 0.18]]) {
    row(from, to, width, d - 0.08, MELON.flesh)
  }
  for (const [u, v] of [[-0.20, 0.33], [0.20, 0.33], [0, 0.50]]) {
    k.box(x + u * w, y + up * v * w - w * 0.06, z + d / 2 - 0.045, w * 0.07, w * 0.12, 0.07, SEED)
  }
}

// ============================================================================
// LIVING ROOM — FRUIT FURNITURE (9)
// ============================================================================

// 71. lsPeachChair (1×1): peach armchair (seat 1.02, height 3.00), whole peach with leaves on the backrest, arm rolls cut open to the stone
function lsPeachChair(k: Kit) {
  for (const sx of [-0.62, 0.62]) {
    for (const sz of [-0.50, 0.38]) k.cyl(sx, 0, sz, 0.13, 0.28, STEM)
  }
  clubChair(k, PEACH.dark, PEACH.accent, PEACH.pale, PEACH.skin, 1.66)
  cylX(k, 0, 1.80, -0.56, 0.16, 1.70, PEACH.skin)

  // Peach above the backrest: two lobes, crease, blush and glint.
  wideDisc(k, -0.25, 2.16, -0.67, 0.54, 0.36, PEACH.skin)
  wideDisc(k, 0.25, 2.16, -0.67, 0.54, 0.32, PEACH.skin)
  k.box(0.01, 2.42, -0.505, 0.07, 0.26, 0.09, PEACH.dark, -0.16)
  k.box(0.03, 2.20, -0.505, 0.07, 0.26, 0.09, PEACH.dark)
  k.box(0.01, 1.98, -0.505, 0.07, 0.26, 0.09, PEACH.dark, 0.18)
  cylZ(k, -0.44, 2.12, -0.495, 0.15, 0.07, PEACH.dark)
  k.box(-0.42, 2.40, -0.495, 0.20, 0.09, 0.07, PEACH.pale, 0.6)
  k.box(0, 2.58, -0.67, 0.13, 0.34, 0.13, STEM)
  k.box(0.38, 2.74, -0.64, 0.66, 0.13, 0.34, LEAF, 0.42)
  k.box(-0.34, 2.72, -0.645, 0.56, 0.13, 0.22, LEAF_DARK, -0.45)

  // The arm rolls end in halved peaches. Crease and leaf on the outside.
  for (const side of [-1, 1]) {
    cylZ(k, side * 0.74, 1.16, 0.59, 0.135, 0.07, PEACH.flesh)
    cylZ(k, side * 0.74, 1.16, 0.62, 0.07, 0.07, PIT)
    k.box(side * 0.92, 0.76, -0.03, 0.06, 0.32, 0.08, PEACH.dark, 0, 0.18)
    k.box(side * 0.92, 0.50, -0.03, 0.06, 0.32, 0.08, PEACH.dark, 0, -0.18)
    leafOn(k, side > 0 ? 'right' : 'left', side * 0.92, 0.86, 0.28, 0.38, 0.17, 0.5)
  }
  // Blossom between two leaves on the front of the base.
  leafOn(k, 'front', 0.26, 0.44, 0.52, 0.38, 0.16, 0.25)
  leafOn(k, 'front', -0.26, 0.44, 0.52, 0.38, 0.16, -0.25, LEAF_DARK)
  cylZ(k, 0, 0.44, 0.53, 0.12, 0.08, BLOSSOM)
  cylZ(k, 0, 0.44, 0.56, 0.05, 0.07, BLOSSOM_HEART)
}

// 72. lsLemonSofa (2×1): lemon loveseat (seat 1.02, height 2.29), slices on the arm rolls and the right side, a lemon with leaves on the backrest, lemon cushions
function lsLemonSofa(k: Kit) {
  loveseat(k, STEM, LEMON.dark, LEMON.flesh, LEMON.pale, LEMON.skin)
  // The rolls stop where the slices begin. Roll and slice are nearly equally wide.
  for (const sx of [-1.64, 1.64]) {
    k.box(sx, 0.42, -0.005, 0.48, 0.78, 1.63, LEMON.skin)
    cylZ(k, sx, 1.20, -0.025, 0.24, 1.63, LEMON.skin)
    lemonSliceOn(k, 'front', sx, 1.20, 0.83, 0.5)
  }
  lemonSliceOn(k, 'right', 1.88, 0.80, 0, 0.66)

  // Garland on the backrest.
  lemonBall(k, 0, 1.89, -0.65, 0.20)
  for (const [x, tilt, c] of [[-0.98, 0.28, LEAF_DARK], [-0.54, -0.32, LEAF], [0.54, 0.32, LEAF_DARK], [0.98, -0.28, LEAF]]) {
    k.box(x, 1.90, c === LEAF ? -0.64 : -0.66, 0.52, 0.11, 0.28, c, tilt)
  }
  lemonPillow(k, -1.11, 1.25, -0.13)
  lemonPillow(k, 1.11, 1.25, -0.13)
}

// 73. lsMelonSofa (3×1): watermelon sofa (seat 1.04, height 2.87): the back is one long slice with an arched rind, red seat, striped arms cut open at the front
function lsMelonSofa(k: Kit) {
  for (const sx of [-2.54, 0, 2.54]) {
    for (const sz of [-0.62, 0.58]) k.cyl(sx, 0, sz, 0.11, 0.28, MELON.dark)
  }
  k.box(0, 0.24, -0.01, 5.44, 0.14, 1.53, MELON.dark)
  k.box(0, 0.36, -0.01, 5.58, 0.28, 1.58, MELON.pale)
  for (const sx of [-1.54, 0, 1.54]) {
    k.box(sx, 0.64, 0.08, 1.48, 0.36, 1.38, MELON.flesh)
    k.box(sx, 0.96, 0.08, 1.38, 0.08, 1.28, MELON.flesh)
    seedsOn(k, 'front', sx, 0.80, 0.77, 1.30, 0.20, 2)
  }

  // Arms: striped rind outside, the cut face in front.
  for (const side of [-1, 1]) {
    k.box(side * 2.56, 0.36, -0.02, 0.54, 0.90, 1.64, MELON.skin)
    k.box(side * 2.56, 1.22, -0.02, 0.58, 0.16, 1.68, MELON.dark)
    for (const [z, h] of [[-0.56, 0.72], [-0.04, 0.60], [0.48, 0.74]]) k.box(side * 2.83, 0.44, z, 0.08, h, 0.22, MELON.dark)
    k.box(side * 2.56, 0.42, 0.80, 0.46, 0.76, 0.08, MELON.pale)
    k.box(side * 2.56, 0.49, 0.83, 0.32, 0.62, 0.08, MELON.flesh)
    k.box(side * 2.56 - 0.07, 0.86, 0.86, 0.07, 0.12, 0.06, SEED)
    k.box(side * 2.56 + 0.07, 0.62, 0.86, 0.07, 0.12, 0.06, SEED)
  }

  // Back. The slice goes on above the red roll: pith, then rind, both stepped to an arch behind shoulder height.
  k.box(0, 0.44, -0.605, 5.06, 1.40, 0.43, MELON.flesh)
  cylX(k, 0, 1.84, -0.62, 0.22, 5.10, MELON.flesh)
  for (const x of [-1.54, 0, 1.54]) seedsOn(k, 'front', x, 1.38, -0.39, 1.30, 0.50, 3, 0.14)
  k.box(0, 1.80, -0.68, 4.60, 0.50, 0.32, MELON.skin)
  k.box(0, 1.80, -0.67, 3.50, 0.72, 0.34, MELON.skin)
  k.box(0, 1.90, -0.56, 4.36, 0.30, 0.18, MELON.pale)
  k.box(0, 1.90, -0.56, 3.26, 0.50, 0.18, MELON.pale)
  k.box(0, 1.90, -0.54, 3.04, 0.38, 0.19, MELON.flesh)
  for (const x of [-1.10, -0.37, 0.37, 1.10]) k.box(x, 2.11, -0.45, 0.08, 0.13, 0.07, SEED)
  for (const x of [-1.30, -0.45, 0.45, 1.30]) k.box(x, 2.42, -0.67, 0.24, 0.12, 0.38, MELON.dark)
  sprig(k, 0, 2.50, -0.67, 0.80)

  // Round slice and a striped rind cushion in the corners.
  const tilt = -0.22
  for (const [r, depth, c] of [[0.27, 0.16, MELON.skin], [0.235, 0.20, MELON.pale], [0.20, 0.24, MELON.flesh]]) {
    k.cyl(-1.98, 1.30 - depth / 2, -0.10, r, depth, c, r, 0, Math.PI / 2 + tilt)
  }
  for (const [u, v] of [[-0.08, -0.03], [0.08, -0.03], [0, 0.09]]) lean(k, -1.98, 1.30, -0.10, tilt, u, v, 0.12, 0.045, 0.08, 0.06, SEED)
  lean(k, 1.98, 1.28, -0.10, tilt, 0, 0, 0, 0.54, 0.48, 0.20, MELON.skin)
  for (const u of [-0.15, 0.13]) lean(k, 1.98, 1.28, -0.10, tilt, u, 0, 0, 0.11, 0.53, 0.24, MELON.dark)
}

// 74. ltPeachTable (2×1): coffee table (top 0.92) that is a halved peach: skin rim, yellow flesh, red halo and stone, twig legs, peach teapot and a plate of peaches
function ltPeachTable(k: Kit) {
  // Twig legs and stretchers with leaves.
  for (const sx of [-1.20, 1.20]) {
    for (const sz of [-0.48, 0.48]) k.cyl(sx, 0, sz, 0.13, 0.70, STEM, 0.10)
    cylZ(k, sx, 0.28, 0, 0.07, 0.96, STEM)
  }
  cylX(k, 0, 0.28, 0, 0.09, 2.40, STEM)
  k.box(1.42, 0.40, 0.50, 0.36, 0.08, 0.20, LEAF, 0.5)
  k.box(-0.98, 0.42, 0.50, 0.34, 0.08, 0.20, LEAF_DARK, 0.5)

  // Capsule top. Round ends sit 0.02 below the slabs so their lids never share a plane.
  k.box(0, 0.62, 0, 2.16, 0.10, 1.50, PEACH.dark)
  for (const end of [-1, 1]) {
    k.cyl(end * 1.08, 0.62, 0, 0.75, 0.10, PEACH.dark)
    k.cyl(end * 1.12, 0.68, 0, 0.83, 0.18, PEACH.skin)
    k.cyl(end * 1.10, 0.76, 0, 0.73, 0.14, PEACH.flesh)
  }
  k.box(0, 0.68, 0, 2.24, 0.20, 1.66, PEACH.skin)
  k.box(0, 0.76, 0, 2.20, 0.16, 1.46, PEACH.flesh)

  // Stone in its red halo.
  k.cyl(0, 0.88, 0, 0.42, 0.065, PEACH.dark)
  for (let i = 0; i < 8; i++) {
    const a = ((i + 0.5) * Math.PI) / 4
    k.box(Math.cos(a) * 0.51, 0.88, Math.sin(a) * 0.51, 0.24, 0.088, 0.07, PEACH.dark, 0, 0, -a)
  }
  k.cyl(0, 0.92, 0, 0.28, 0.12, PIT, 0.20)
  k.box(0, 1.00, 0, 0.28, 0.06, 0.05, STEM, 0, 0, 0.5)
  k.box(0.02, 1.00, 0.10, 0.18, 0.06, 0.05, STEM, 0, 0, 0.5)

  // Leaves on the rim at the left end.
  k.box(-1.60, 0.85, -0.46, 0.60, 0.13, 0.28, LEAF, 0, 0, 0.6)
  k.box(-1.70, 0.85, -0.10, 0.44, 0.11, 0.24, LEAF_DARK, 0, 0, 1.3)

  // Peach teapot on a tray and two cups.
  k.cyl(-1.02, 0.90, -0.12, 0.40, 0.07, PEACH.pale)
  k.cyl(-1.02, 0.96, -0.12, 0.17, 0.12, PEACH.skin, 0.25)
  k.cyl(-1.02, 1.07, -0.12, 0.26, 0.13, PEACH.skin)
  k.cyl(-1.02, 1.19, -0.12, 0.24, 0.10, PEACH.dark, 0.14)
  k.box(-1.02, 1.27, -0.12, 0.08, 0.10, 0.08, STEM)
  k.box(-0.92, 1.32, -0.12, 0.24, 0.06, 0.13, LEAF, 0.35)
  k.box(-0.72, 1.08, -0.12, 0.24, 0.09, 0.10, PEACH.skin, 0.6)
  k.box(-1.31, 1.02, -0.12, 0.08, 0.22, 0.10, STEM)
  for (const [x, z] of [[-1.26, 0.42], [-0.86, 0.46]]) {
    k.cyl(x, 0.90, z, 0.10, 0.17, PEACH.pale, 0.13)
    k.cyl(x, 1.04, z, 0.10, 0.05, C.ochre)
  }
  // Plate of peaches.
  k.cyl(1.10, 0.90, 0.02, 0.44, 0.08, C.white)
  peachBall(k, 0.98, 0.97, -0.08, 0.23)
  peachBall(k, 1.30, 0.97, 0.20, 0.17, false)
}

// 75. ltLemonVinyl (2×1): lemon record console (deck 1.28, height 2.52), slices on the doors, turntable and speakers as on ltVinylConsole, leaves on the speakers
function ltLemonVinyl(k: Kit, _lamp: Kit, part: FurniturePart) {
  for (const sx of [-1.54, 1.54]) {
    for (const sz of [-0.58, 0.42]) k.cyl(sx, 0, sz, 0.13, 0.40, STEM, 0.11)
  }
  k.box(0, 0.38, -0.08, 3.72, 0.14, 1.38, LEAF)
  k.box(0, 1.14, -0.08, 3.76, 0.14, 1.44, LEMON.pale)
  k.box(0, 0.52, -0.70, 3.60, 0.64, 0.14, LEMON.dark)
  for (const dx of [-1.76, -0.90, 0.90, 1.76]) k.box(dx, 0.50, -0.08, 0.14, 0.66, 1.32, LEMON.skin)

  // Doors with a slice and a stalk for a handle.
  for (const side of [-1, 1]) {
    k.box(side * 1.33, 0.54, 0.56, 0.78, 0.59, 0.12, LEMON.pale)
    lemonSliceOn(k, 'front', side * 1.42, 0.83, 0.62, 0.54)
    k.box(side * 1.03, 0.66, 0.64, 0.09, 0.34, 0.09, LEAF_DARK)
  }
  // Records in the open bay.
  k.box(0, 0.50, -0.06, 0.10, 0.66, 1.22, LEMON.skin)
  const sleeves = [LEAF, C.white, LEMON.dark, C.tealSoft, LEMON.flesh, C.terracotta]
  sleeves.forEach((c, i) => k.box((i < 3 ? -0.71 : 0.23) + (i % 3) * 0.24, 0.51, 0.04, 0.17, 0.57 - (i % 3) * 0.03, 0.94, c))

  leafOn(k, 'right', 1.83, 0.90, -0.22, 0.44, 0.20, 0.45)
  leafOn(k, 'right', 1.83, 0.76, 0.26, 0.38, 0.18, -0.45, LEAF_DARK)

  vinylDeck(k, part, LEMON.dark, LEMON.skin)
  for (const sx of [-1.34, 1.34]) sprig(k, sx, 2.20, -0.08, 0.70)
}

// 76. ltMelonTv (2×1): watermelon TV console (deck 1.20, height 3.32), the television of ltMinimalTv under a vine with a wedge, slices on the doors, striped rind body
function ltMelonTv(k: Kit) {
  for (const sx of [-1.56, 1.56]) {
    for (const sz of [-0.54, 0.38]) k.cyl(sx, 0, sz, 0.15, 0.28, MELON.dark)
  }
  k.box(0, 0.26, -0.10, 3.66, 0.16, 1.32, MELON.dark)
  // Deck with stripes that wrap round its front edge.
  k.box(0, 1.06, -0.10, 3.80, 0.14, 1.42, MELON.skin)
  for (const x of [-1.30, -0.44, 0.44, 1.30]) k.box(x, 1.04, -0.10, 0.24, 0.18, 1.46, MELON.dark)
  k.box(0, 0.40, -0.71, 3.62, 0.68, 0.14, MELON.skin)
  for (const side of [-1, 1]) {
    k.box(side * 1.25, 0.40, -0.09, 1.20, 0.68, 1.26, MELON.skin)
    k.box(side * 1.25, 0.43, 0.53, 1.12, 0.60, 0.12, MELON.pale)
    melonRoundOn(k, 'front', side * 1.33, 0.73, 0.59, 0.56)
    cylZ(k, side * 0.82, 0.73, 0.61, 0.065, 0.08, MELON.dark)
    rindStripesOn(k, side > 0 ? 'right' : 'left', side * 1.85, 0.74, -0.09, 1.10, 0.60, 2)
  }
  // Open bay with a player and books.
  k.box(0, 0.42, -0.60, 1.30, 0.64, 0.08, C.iron)
  k.box(0, 0.68, -0.10, 1.32, 0.09, 1.10, MELON.pale)
  k.box(-0.08, 0.42, 0.10, 0.92, 0.18, 0.58, C.screenDark)
  k.box(-0.20, 0.77, 0.08, 0.64, 0.13, 0.48, MELON.flesh)

  // Everything on the television stays above its frame or beside it.
  flatTv(k)
  cylX(k, 0, 2.71, -0.40, 0.055, 3.20, LEAF_DARK)
  solidWedge(k, 0, 2.70, -0.38, 0.70, 0.24, 1)
  k.box(-0.86, 2.74, -0.35, 0.48, 0.11, 0.20, LEAF, 0.4)
  k.box(0.90, 2.74, -0.35, 0.48, 0.11, 0.20, LEAF, -0.4)
  k.box(-1.72, 2.52, -0.38, 0.22, 0.42, 0.10, LEAF, -0.35)
  k.box(1.72, 2.52, -0.38, 0.22, 0.42, 0.10, LEAF, 0.35)

  k.box(0, 1.18, 0.18, 1.56, 0.16, 0.24, C.iron)
  k.box(0, 1.24, 0.30, 1.36, 0.06, 0.05, MELON.flesh)
  k.box(-1.66, 1.18, 0.24, 0.16, 0.09, 0.36, C.iron, 0, 0, 0.20)
}

// 77. ldPeachTree (1×1): potted peach tree (height 2.74), trunk and lowest leaves as on ldFiddleFig, five peaches, blossoms on the crown and on the pot
function ldPeachTree(k: Kit) {
  k.cyl(0, 0, 0, 0.56, 0.12, PEACH.skin)
  k.cyl(0, 0.10, 0, 0.46, 0.72, PEACH.pale, 0.54)
  k.box(0, 0.16, 0.43, 0.56, 0.58, 0.16, PEACH.pale)
  blossomOn(k, 'front', 0, 0.45, 0.51, 0.54)
  k.cyl(0, 0.78, 0, 0.60, 0.14, PEACH.skin)
  k.cyl(0, 0.84, 0, 0.48, 0.12, C.soil)

  // Trunk and three branches.
  k.cyl(0, 0.90, 0, 0.14, 0.84, C.bark, 0.11)
  k.cyl(-0.14, 1.56, 0.08, 0.09, 0.60, C.bark, 0.08, 0.22, 0.10)
  k.cyl(0.16, 1.62, -0.08, 0.09, 0.62, C.bark, 0.08, -0.20, -0.12)

  // Crown. potted-light.ts lights the undersides of the first three leaves.
  const crown = [
    [-0.42, 1.56, 0.24, 0.62, 0.18, 0.44, LEAF_DARK, 0.35],
    [0.42, 1.64, 0.24, 0.60, 0.18, 0.44, LEAF, -0.40],
    [0.04, 1.70, -0.40, 0.64, 0.18, 0.46, LEAF_DARK, 0.15],
    [-0.40, 1.89, -0.24, 0.66, 0.19, 0.48, LEAF, 0.60],
    [0.42, 1.95, -0.22, 0.64, 0.19, 0.48, C.leafLight, -0.55],
    [-0.10, 2.02, 0.32, 0.66, 0.19, 0.46, LEAF, 0.20],
    [-0.26, 2.24, -0.04, 0.60, 0.19, 0.46, C.leafLight, 0.45],
    [0.26, 2.33, -0.08, 0.58, 0.19, 0.46, LEAF, -0.35],
    [0.00, 2.48, 0.02, 0.52, 0.19, 0.42, C.leafLight, 0.30],
  ]
  for (const [x, y, z, w, h, d, c, yaw] of crown) k.box(x, y, z, w, h, d, c, 0, 0, yaw)

  // Peaches at the edge of the crown, each on a short twig.
  for (const [x, y, z, r] of [[0.10, 1.58, 0.62, 0.20], [0.70, 1.84, 0.12, 0.20], [-0.66, 1.74, 0.36, 0.20], [0.42, 2.12, 0.34, 0.18], [-0.56, 2.08, 0.10, 0.17]]) {
    peachBall(k, x, y, z, r, false)
    k.box(x * 0.90, y + r * 1.55, z * 0.90, 0.06, 0.16, 0.06, STEM, x * 0.4)
  }
  // Blossoms on the leaves.
  for (const [x, y, z] of [[-0.18, 2.20, 0.42], [0.60, 2.13, -0.26], [0.08, 2.66, 0.08], [-0.36, 2.42, -0.12], [0.40, 1.81, 0.40]]) {
    k.cyl(x, y - 0.03, z, 0.11, 0.08, BLOSSOM)
    k.cyl(x, y + 0.02, z, 0.045, 0.06, BLOSSOM_HEART)
  }
}

// 78. ldLemonStand (1×1): lemonade stand (counter 1.32, height 3.40, back at z >= -0.86) under a striped awning, slice for a sign, lemonade barrel, cups and a crate of lemons
function ldLemonStand(k: Kit) {
  k.box(0, 0, 0.02, 1.84, 0.10, 1.72, C.oakLight)
  // Counter with a lemon on the front and slats on the right.
  k.box(0, 0.08, 0.10, 1.60, 1.14, 0.80, LEMON.pale)
  k.box(0, 1.20, 0.12, 1.80, 0.12, 1.00, LEMON.skin)
  lemonOn(k, 'front', 0, 0.62, 0.50, 0.96)
  for (const z of [-0.16, 0.08, 0.32]) k.box(0.79, 0.14, z, 0.08, 1.00, 0.13, LEMON.accent)

  for (const sx of [-0.76, 0.76]) {
    k.box(sx, 0.08, 0.52, 0.14, 2.18, 0.14, STEM)
    k.box(sx, 0.08, -0.68, 0.14, 2.58, 0.14, STEM)
  }
  // Awning falling to the front, each stripe with its own scallop.
  for (let i = -3; i <= 3; i++) {
    const c = i % 2 ? LEMON.skin : C.white
    k.box(i * 0.26, 2.39, 0.05, 0.26, 0.12, 1.64, c, 0, 0.32)
    cylZ(k, i * 0.26, 2.11, 0.81, 0.125, 0.12, c)
  }
  // Sign on two short posts.
  for (const sx of [-0.20, 0.20]) k.box(sx, 2.48, -0.30, 0.10, 0.34, 0.10, STEM)
  wideDisc(k, 0, 2.98, -0.30, 0.42, 0.14, LEMON.dark)
  lemonSliceOn(k, 'front', 0, 2.98, -0.23, 0.76)

  // Barrel with a tap, two cups of lemonade.
  k.cyl(-0.44, 1.30, 0.02, 0.29, 0.10, STEM)
  k.water.cyl(-0.44, 1.38, 0.02, 0.25, 0.46, LEMON.skin)
  k.cyl(-0.44, 1.82, 0.02, 0.29, 0.09, LEAF)
  k.box(-0.44, 1.46, 0.30, 0.10, 0.10, 0.14, C.brass)
  for (const [x, z] of [[-0.08, 0.40], [0.14, 0.26]]) {
    k.cyl(x, 1.30, z, 0.09, 0.22, C.white, 0.11)
    k.cyl(x, 1.49, z, 0.085, 0.05, LEMON.flesh)
  }
  // Crate of lemons.
  k.box(0.52, 1.30, 0.10, 0.56, 0.16, 0.50, C.oak)
  lemonBall(k, 0.50, 1.42, 0.22, 0.16)
  lemonBall(k, 0.54, 1.42, -0.06, 0.17, false)
}

// 79. ldMelonRug (2×2, floor): round watermelon slice (y = 0..0.068), rim of light and dark rind, pith, flesh and seeds
function ldMelonRug(k: Kit) {
  // Every part tops out on one of three levels. Overlapping parts never share a level.
  const LOW = 0.024, MID = 0.046, HIGH = 0.068
  k.cyl(0, 0, 0, 1.70, LOW, MELON.pale, 1.666)
  k.cyl(0, 0, 0, 1.47, MID, MELON.flesh, 1.44)
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2
    k.box(Math.sin(a) * 1.76, 0, Math.cos(a) * 1.76, i % 2 ? 0.40 : 0.54, i % 2 ? HIGH : MID, 0.28, i % 2 ? MELON.dark : MELON.skin, 0, 0, a)
  }
  for (const [n, r, turn] of [[12, 1.12, 0], [7, 0.70, 0.3]]) {
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + turn
      k.box(Math.sin(a) * r, 0, Math.cos(a) * r, 0.11, HIGH, 0.21, SEED, 0, 0, a)
    }
  }
  k.cyl(0, 0, 0, 0.34, HIGH, MELON.accent)
}

// ============================================================================
// BATHROOM — FRUIT FURNITURE (6)
// ============================================================================

// 80. btPeachTub (2×1): peach bathtub (rim 1.14, height 1.70), crease between two blossoms on the outside, stem and leaves at the left end, blossom on the water
function btPeachTub(k: Kit) {
  const cx = -0.22
  k.box(cx, 0, 0, 2.60, 0.22, 1.06, PEACH.dark)
  tubShell(k, cx, PEACH.skin, PEACH.pale, PEACH.accent)

  k.box(cx + 0.02, 0.74, 0.72, 0.09, 0.26, 0.09, PEACH.dark, -0.16)
  k.box(cx + 0.04, 0.52, 0.72, 0.09, 0.26, 0.09, PEACH.dark)
  k.box(cx + 0.02, 0.30, 0.72, 0.09, 0.26, 0.09, PEACH.dark, 0.18)
  blossomOn(k, 'front', cx - 0.56, 0.64, 0.73, 0.60)
  blossomOn(k, 'front', cx + 0.60, 0.64, 0.73, 0.60)

  // Stem and leaves on the left end of the rim.
  k.box(cx - 1.54, 1.10, 0, 0.17, 0.46, 0.17, STEM, 0.12)
  k.box(cx - 1.22, 1.42, 0.02, 0.74, 0.13, 0.36, LEAF, 0.42)
  k.box(cx - 1.54, 1.38, -0.34, 0.32, 0.13, 0.62, LEAF_DARK, 0, 0.42)
  k.box(cx - 1.54, 1.36, 0.36, 0.32, 0.13, 0.62, LEAF_DARK, 0, -0.40)

  blossomOn(k, 'top', cx - 0.10, 0.96, 0.14, 0.56)
  k.cyl(cx + 0.57, 0.93, -0.16, 0.11, 0.06, BLOSSOM)
  k.cyl(cx + 0.72, 0.93, 0.14, 0.08, 0.055, BLOSSOM)

  // Floor-mounted tap at the right end, a leaf for a lever.
  k.cyl(1.68, 0, -0.34, 0.20, 0.10, C.brassDark)
  k.cyl(1.68, 0.08, -0.34, 0.09, 1.46, C.brass)
  k.box(1.44, 1.42, -0.34, 0.52, 0.13, 0.13, C.brassLight)
  k.cyl(1.20, 1.32, -0.34, 0.055, 0.14, C.brass)
  k.box(1.70, 1.56, -0.22, 0.20, 0.08, 0.40, LEAF, 0, -0.30)
}

// 81. btLemonShower (2×2): shower cabin (height 3.18, leaves to 3.58, back at z >= -1.86), yellow frame, slice on the tray, the rear wall and the shower rose
function btLemonShower(k: Kit) {
  // Tray with a slice for a mat, cut into eight segments.
  k.box(0, 0, 0, 3.66, 0.26, 3.66, LEMON.dark)
  for (const sz of [-1.75, 1.75]) k.box(0, 0.20, sz, 3.70, 0.12, 0.20, LEMON.pale)
  for (const sx of [-1.75, 1.75]) k.box(sx, 0.20, 0, 0.20, 0.12, 3.70, LEMON.pale)
  k.cyl(0.04, 0.22, 0.10, 1.40, 0.07, LEMON.skin, 1.372)
  k.cyl(0.04, 0.24, 0.10, 1.25, 0.074, LEMON.pale, 1.225)
  for (let i = 0; i < 8; i++) {
    const a = ((i + 0.5) * Math.PI) / 4
    k.box(0.04 + Math.cos(a) * 0.74, 0.26, 0.10 + Math.sin(a) * 0.74, 0.62, 0.078, 0.34, i % 2 ? LEMON.dark : LEMON.skin, 0, 0, -a)
  }

  // Cream walls at the rear and on the left with a green waist stripe.
  k.box(0, 0.26, -1.745, 3.60, 2.90, 0.15, LEMON.pale)
  k.box(-1.745, 0.26, 0.04, 0.15, 2.90, 3.50, LEMON.pale)
  k.box(0.06, 1.10, -1.655, 3.44, 0.18, 0.09, LEMON.accent)
  k.box(-1.655, 1.10, 0.06, 0.09, 0.18, 3.44, LEMON.accent)
  lemonSliceOn(k, 'front', 1.00, 2.05, -1.67, 1.05)

  // Yellow frame with glass at the front and on the right.
  k.box(1.79, 0.26, 1.79, 0.18, 2.86, 0.18, LEMON.skin)
  k.box(1.79, 0.26, -1.72, 0.18, 2.86, 0.16, LEMON.skin)
  k.box(-1.72, 0.26, 1.79, 0.16, 2.86, 0.18, LEMON.skin)
  k.box(-0.08, 0.32, 1.78, 0.14, 2.80, 0.14, LEMON.skin)
  k.box(0, 3.00, 1.79, 3.72, 0.18, 0.22, LEMON.skin)
  k.box(1.79, 3.00, 0, 0.22, 0.18, 3.70, LEMON.skin)
  k.water.box(0.02, 0.30, 1.78, 3.44, 2.74, 0.08, C.glassTint)
  k.water.box(1.78, 0.30, 0.02, 0.08, 2.74, 3.44, C.glassTint)
  for (const y of [1.48, 1.90]) k.box(0.68, y, 1.84, 0.09, 0.09, 0.14, LEAF_DARK)
  k.box(0.68, 1.36, 1.91, 0.13, 0.72, 0.10, LEAF)

  // Leaves on the corner of the frame and along the front rail.
  sprig(k, 1.28, 3.17, 1.78, 0.90)
  sprig(k, -1.20, 3.17, 1.78, 0.80)
  k.box(1.78, 3.22, 0.90, 0.30, 0.11, 0.60, LEAF_DARK, 0, 0.35)

  // Shower column. The rose is a slice seen from above.
  k.box(0, 1.40, -1.58, 0.64, 0.18, 0.18, C.chromeLight)
  for (const sx of [-0.22, 0.22]) cylZ(k, sx, 1.49, -1.46, 0.08, 0.10, C.chrome)
  k.cyl(0, 1.54, -1.58, 0.08, 1.48, C.chromeLight)
  k.box(0, 2.90, -1.18, 0.19, 0.15, 0.94, C.chromeLight)
  k.cyl(0, 2.74, -0.45, 0.42, 0.14, LEMON.dark)
  k.cyl(0, 2.70, -0.45, 0.32, 0.08, C.chrome)
  lemonSliceOn(k, 'top', 0, 2.88, -0.45, 0.74)

  // Bottles on a wall shelf at the left.
  k.box(-1.46, 1.36, -0.72, 0.44, 0.12, 1.12, LEMON.skin)
  k.cyl(-1.46, 1.46, -1.04, 0.12, 0.36, LEAF, 0.10)
  k.cyl(-1.46, 1.80, -1.04, 0.055, 0.11, C.white)
  k.cyl(-1.46, 1.46, -0.72, 0.12, 0.30, LEMON.dark, 0.10)
  k.cyl(-1.46, 1.74, -0.72, 0.055, 0.11, C.white)
}

// 82. btMelonTub (2×2): round tub (rim 1.14, height 1.72) that is half a watermelon: striped rind, pith rim, red lining with seeds, rubber duck
function btMelonTub(k: Kit) {
  const n = 12
  // `r` is the middle of the wall, `t` its thickness. The segments are wide enough to close the outer corner.
  const ring = (r: number, t: number, y: number, h: number, c: number) => {
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2
      k.box(Math.sin(a) * r, y, Math.cos(a) * r, (r + t / 2) * 2 * Math.tan(Math.PI / n), h, t, c, 0, 0, a)
    }
  }
  k.cyl(0, 0, 0, 1.30, 0.32, MELON.dark, 1.62)
  ring(1.66, 0.26, 0.26, 0.84, MELON.skin)
  ring(1.52, 0.34, 1.00, 0.14, MELON.pale)
  ring(1.36, 0.16, 0.28, 0.80, MELON.flesh)
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2
    k.box(Math.sin(a) * 1.70, i % 2 ? 0.34 : 0.29, Math.cos(a) * 1.70, i % 2 ? 0.26 : 0.40, i % 2 ? 0.60 : 0.77, 0.24, MELON.dark, 0, 0, a)
  }

  // Red floor with seeds under the water, more seeds on the lining above it.
  k.cyl(0, 0.28, 0, 1.44, 0.12, MELON.flesh)
  seedsOn(k, 'top', 0, 0.40, 0, 2.20, 2.20, 5, 0.26)
  k.water.cyl(0, 0.38, 0, 1.40, 0.40, C.waterSpa)
  for (let i = 0; i < 8; i++) {
    const a = Math.PI + (i - 3.5) * 0.36
    k.box(Math.sin(a) * 1.25, i % 2 ? 0.82 : 0.90, Math.cos(a) * 1.25, 0.08, 0.14, 0.12, SEED, 0, 0, a)
  }

  // Rubber duck.
  k.box(0.32, 0.75, 0.34, 0.40, 0.20, 0.30, C.ochre, 0, 0, 0.4)
  k.box(0.42, 0.91, 0.30, 0.23, 0.21, 0.23, C.ochre, 0, 0, 0.4)
  k.box(0.55, 0.95, 0.245, 0.13, 0.08, 0.13, C.terracotta, 0, 0, 0.4)

  // Tap on the rear rim: a vine stalk with leaves for levers.
  k.cyl(0, 1.12, -1.52, 0.15, 0.08, MELON.dark)
  k.cyl(0, 1.18, -1.52, 0.08, 0.46, C.chromeLight)
  k.box(0, 1.60, -1.32, 0.18, 0.12, 0.56, C.chromeLight)
  k.cyl(0, 1.50, -1.12, 0.06, 0.14, C.chrome)
  k.box(0.26, 1.36, -1.52, 0.44, 0.10, 0.22, LEAF, 0.4)
  k.box(-0.26, 1.36, -1.52, 0.44, 0.10, 0.22, LEAF, -0.4)
}

// 83. bnPeachVanity (2×1, lamp): vanity (counter 1.56, height 3.64), peach-shaped mirror frame with leaves and a glowing ring (lamp.cyl, y = 1.76..3.00), peaches on the doors, peach basin
function bnPeachVanity(k: Kit, lamp: Kit) {
  for (const sx of [-1.50, 1.50]) {
    for (const sz of [-0.60, 0.32]) k.cyl(sx, 0, sz, 0.14, 0.22, STEM)
  }
  k.box(0, 0.18, -0.155, 3.54, 1.26, 1.32, PEACH.accent)
  // Doors with a peach and a twig for a handle, a drawer strip between them.
  for (const side of [-1, 1]) {
    k.box(side * 1.02, 0.28, 0.50, 1.36, 1.04, 0.12, PEACH.pale)
    peachOn(k, 'front', side * 1.10, 0.76, 0.56, 0.74)
    k.box(side * 0.47, 0.60, 0.60, 0.09, 0.42, 0.10, STEM)
  }
  for (const y of [0.30, 0.65, 1.00]) {
    k.box(0, y, 0.50, 0.58, 0.31, 0.10, PEACH.skin)
    cylZ(k, 0, y + 0.155, 0.57, 0.06, 0.08, BLOSSOM_HEART)
  }
  leafOn(k, 'right', 1.77, 0.94, -0.36, 0.52, 0.24, 0.45)
  leafOn(k, 'right', 1.77, 0.76, 0.21, 0.44, 0.20, -0.45, LEAF_DARK)

  // White countertop (top y = 1.56), peach basin full of water and a tap with two leaves.
  k.box(0, 1.42, -0.16, 3.68, 0.14, 1.40, C.white)
  k.cyl(0, 1.55, 0.06, 0.40, 0.24, PEACH.skin, 0.52)
  k.water.cyl(0, 1.72, 0.06, 0.42, 0.09, C.waterBlue)
  k.box(0, 1.58, 0.53, 0.08, 0.20, 0.07, PEACH.dark, 0, 0.45)
  k.cyl(0, 1.55, -0.48, 0.13, 0.08, C.brassDark)
  k.cyl(0, 1.60, -0.48, 0.07, 0.48, C.brass)
  k.box(0, 2.04, -0.32, 0.17, 0.12, 0.48, C.brassLight)
  k.cyl(0, 1.93, -0.14, 0.055, 0.14, C.brass)
  k.box(0.22, 1.82, -0.46, 0.38, 0.09, 0.18, LEAF, 0.4)
  k.box(-0.22, 1.82, -0.46, 0.38, 0.09, 0.18, LEAF, -0.4)

  // Towels, a brush cup and a peach.
  k.box(-1.22, 1.55, 0.02, 0.70, 0.13, 0.50, PEACH.skin)
  k.box(-1.22, 1.67, 0.02, 0.64, 0.12, 0.44, PEACH.pale)
  k.cyl(0.92, 1.55, -0.12, 0.13, 0.25, PEACH.accent)
  k.box(0.87, 1.74, -0.12, 0.06, 0.26, 0.06, C.white, 0.16)
  k.box(0.97, 1.74, -0.10, 0.06, 0.24, 0.06, C.tealSoft, -0.14)
  peachBall(k, 1.38, 1.55, 0.10, 0.21)

  // Mirror (Z_back = -0.86): two lobes and a tip, glowing ring, glass.
  const my = 2.38
  wideDisc(k, -0.26, 2.52, -0.76, 0.80, 0.20, PEACH.skin)
  wideDisc(k, 0.26, 2.52, -0.74, 0.80, 0.20, PEACH.skin)
  k.box(0, 1.74, -0.75, 0.80, 0.80, 0.14, PEACH.skin, Math.PI / 4)
  k.box(0.02, 3.02, -0.65, 0.08, 0.26, 0.10, PEACH.dark, -0.12)
  lamp.cyl(0, my - 0.10, -0.68, 0.62, 0.20, C.lampWarm, 0.62, 0, Math.PI / 2)
  cylZ(k, 0, my, -0.64, 0.51, 0.20, C.mirror)
  k.box(0.10, 2.36, -0.53, 0.10, 0.34, 0.04, C.mirrorGlint, -0.45)
  k.box(0.29, 2.30, -0.53, 0.06, 0.26, 0.04, C.mirrorGlint, -0.45)
  k.box(0, 3.22, -0.75, 0.14, 0.32, 0.14, STEM)
  k.box(0.40, 3.38, -0.73, 0.70, 0.13, 0.24, LEAF, 0.40)
  k.box(-0.36, 3.36, -0.71, 0.60, 0.13, 0.24, LEAF_DARK, -0.42)
}

// 84. bnLemonSink (1×1): washbasin (rim 1.56, height 3.33, back at z >= -0.86): half a lemon on a trunk with leafy branches, slice-shaped mirror
function bnLemonSink(k: Kit) {
  const cz = -0.10
  // Trunk on a patch of grass with two leafy branches.
  k.cyl(0, 0, cz, 0.50, 0.12, LEAF)
  k.cyl(0, 0.10, cz, 0.32, 0.12, STEM, 0.24)
  k.cyl(0, 0.18, cz, 0.23, 0.98, STEM, 0.19)
  k.box(0.30, 0.52, 0.02, 0.44, 0.13, 0.13, STEM, 0.6)
  k.box(0.56, 0.74, 0.04, 0.46, 0.11, 0.25, LEAF, 0.35)
  k.box(-0.28, 0.36, 0.04, 0.40, 0.12, 0.12, STEM, -0.6)
  k.box(-0.52, 0.56, 0.06, 0.44, 0.11, 0.24, LEAF_DARK, -0.35)

  // Half a lemon, cut face up, its ends to the left and right.
  k.cyl(0, 1.06, cz, 0.32, 0.30, LEMON.dark, 0.60)
  k.cyl(0, 1.32, cz, 0.62, 0.24, LEMON.skin, 0.74)
  for (const side of [-1, 1]) cylX(k, side * 0.76, 1.42, cz, 0.17, 0.24, LEMON.dark)
  k.cyl(0, 1.48, cz, 0.66, 0.105, LEMON.pale)
  for (let i = 0; i < 8; i++) {
    const a = ((i + 0.5) * Math.PI) / 4
    k.box(Math.cos(a) * 0.46, 1.53, cz + Math.sin(a) * 0.46, 0.28, 0.082, 0.23, i % 2 ? LEMON.dark : LEMON.skin, 0, 0, -a)
  }
  k.cyl(0, 1.53, cz, 0.36, 0.105, C.white)
  k.water.cyl(0, 1.56, cz, 0.30, 0.10, C.waterBlue)

  // Tap on the rear edge with leaves for levers.
  k.cyl(0, 1.56, -0.71, 0.075, 0.42, C.brass)
  k.box(0, 1.92, -0.54, 0.17, 0.12, 0.50, C.brassLight)
  k.cyl(0, 1.80, -0.34, 0.055, 0.14, C.brass)
  k.box(0.20, 1.72, -0.69, 0.34, 0.08, 0.16, LEAF, 0.4)
  k.box(-0.20, 1.72, -0.69, 0.34, 0.08, 0.16, LEAF, -0.4)

  // Mirror (Z_back = -0.86) in the middle of a slice.
  k.box(0, 1.50, -0.785, 0.24, 0.58, 0.11, STEM)
  wideDisc(k, 0, 2.56, -0.81, 0.52, 0.10, LEMON.dark)
  lemonSliceOn(k, 'front', 0, 2.56, -0.76, 0.94)
  cylZ(k, 0, 2.56, -0.69, 0.27, 0.12, C.mirror)
  k.box(0.02, 2.44, -0.625, 0.07, 0.22, 0.04, C.mirrorGlint, -0.45)
  sprig(k, 0, 3.05, -0.76, 0.62)
}

// 85. bnMelonVanity (2×1): vanity (counter 1.56, height 3.16, back at z >= -0.86), striped rind body with red doors, the mirror stands on the counter as half a slice, towel with seeds
function bnMelonVanity(k: Kit) {
  for (const sx of [-1.50, 1.50]) {
    for (const sz of [-0.60, 0.32]) k.cyl(sx, 0, sz, 0.14, 0.22, MELON.dark)
  }
  k.box(0, 0.18, -0.155, 3.54, 1.26, 1.32, MELON.skin)
  k.box(0, 0.24, 0.49, 0.18, 1.12, 0.07, MELON.dark)
  for (const side of [-1, 1]) {
    k.box(side * 0.92, 0.27, 0.50, 1.44, 1.08, 0.12, MELON.pale)
    k.box(side * 0.96, 0.39, 0.53, 1.18, 0.84, 0.12, MELON.flesh)
    seedsOn(k, 'front', side * 0.96, 0.81, 0.59, 1.10, 0.76, 6, 0.14)
    k.box(side * 0.28, 0.62, 0.59, 0.08, 0.38, 0.09, MELON.dark)
    rindStripesOn(k, side > 0 ? 'right' : 'left', side * 1.77, 0.81, -0.155, 1.20, 1.10, 3)
  }

  // Pith-coloured countertop (top y = 1.56) and half a melon for a basin.
  k.box(0, 1.42, -0.14, 3.68, 0.14, 1.40, MELON.pale)
  k.cyl(0, 1.55, 0.06, 0.38, 0.27, MELON.skin, 0.54)
  k.cyl(0, 1.74, 0.06, 0.48, 0.105, MELON.pale)
  k.cyl(0, 1.76, 0.06, 0.42, 0.11, MELON.flesh)
  k.water.cyl(0, 1.78, 0.06, 0.35, 0.115, C.waterBlue)
  k.cyl(0, 1.55, -0.53, 0.075, 0.60, C.chromeLight)
  k.box(0, 2.11, -0.37, 0.17, 0.12, 0.48, C.chromeLight)
  k.cyl(0, 2.00, -0.20, 0.055, 0.14, C.chrome)

  // Brush cup and a folded towel with seeds.
  k.cyl(-1.28, 1.55, 0.00, 0.14, 0.26, MELON.skin)
  k.box(-1.33, 1.75, 0.00, 0.06, 0.26, 0.06, C.white, 0.16)
  k.box(-1.23, 1.75, 0.02, 0.06, 0.24, 0.06, MELON.flesh, -0.14)
  k.box(1.20, 1.55, 0.02, 0.78, 0.13, 0.56, MELON.pale)
  k.box(1.20, 1.67, 0.02, 0.72, 0.12, 0.50, MELON.flesh)
  seedsOn(k, 'top', 1.20, 1.79, 0.02, 0.66, 0.42, 3, 0.10)

  // Mirror (Z_back = -0.86): discs round a point on the counter. Their lower halves are inside the cabinet.
  const my = 1.60
  wideDisc(k, 0, my, -0.81, 1.30, 0.10, MELON.skin)
  wideDisc(k, 0, my, -0.77, 1.18, 0.10, MELON.pale)
  wideDisc(k, 0, my, -0.74, 1.08, 0.10, MELON.flesh)
  wideDisc(k, 0, my, -0.70, 0.76, 0.10, C.mirror)
  k.box(0.30, 1.76, -0.65, 0.10, 0.40, 0.05, C.mirrorGlint, -0.45)
  k.box(0.52, 1.74, -0.65, 0.06, 0.28, 0.05, C.mirrorGlint, -0.45)
  for (let i = 0; i < 7; i++) {
    const a = (i - 3) * 0.42
    k.box(Math.sin(a) * 1.265, my + Math.cos(a) * 1.265 - 0.06, -0.79, 0.22, 0.12, 0.10, MELON.dark, -a)
    k.box(Math.sin(a) * 0.92, my + Math.cos(a) * 0.92 - 0.075, -0.69, 0.08, 0.15, 0.06, SEED, -a)
  }
  sprig(k, 0, 2.91, -0.75, 0.55)
}

// ============================================================================
// TOILET — FRUIT FURNITURE (6)
// ============================================================================

// 86. tfPeachToilet (1×1): toilet (seat 0.96, height 2.19, back at z >= -0.86) with a peach for a cistern, blossom on the lid, paper stand and brush pot
function tfPeachToilet(k: Kit) {
  closedToilet(k, PEACH.skin, PEACH.pale)
  blossomOn(k, 'top', 0, 0.96, 0.18, 0.64)

  // Cistern: two lobes on a block, crease, blush, glint, stem and leaves.
  k.box(0, 0.80, -0.62, 0.76, 0.42, 0.40, PEACH.dark)
  wideDisc(k, -0.20, 1.44, -0.62, 0.48, 0.48, PEACH.skin)
  wideDisc(k, 0.20, 1.44, -0.62, 0.48, 0.44, PEACH.skin)
  k.box(0.01, 1.64, -0.39, 0.07, 0.24, 0.09, PEACH.dark, -0.16)
  k.box(0.03, 1.44, -0.39, 0.07, 0.24, 0.09, PEACH.dark)
  k.box(0.01, 1.24, -0.39, 0.07, 0.24, 0.09, PEACH.dark, 0.18)
  cylZ(k, -0.38, 1.34, -0.385, 0.13, 0.08, PEACH.dark)
  k.box(-0.36, 1.62, -0.385, 0.18, 0.09, 0.08, PEACH.pale, 0.6)
  k.box(0, 1.84, -0.62, 0.13, 0.28, 0.13, STEM)
  k.box(0.32, 1.96, -0.60, 0.56, 0.12, 0.30, LEAF, 0.42)
  k.box(-0.30, 1.94, -0.58, 0.48, 0.12, 0.26, LEAF_DARK, -0.45)
  // Flush lever.
  k.box(0.70, 1.54, -0.47, 0.20, 0.08, 0.09, C.brass)

  // Paper on a twig stand at the right, brush pot at the left.
  k.cyl(0.76, 0, 0.10, 0.19, 0.09, PEACH.dark)
  k.cyl(0.76, 0.08, 0.10, 0.06, 1.02, STEM)
  cylX(k, 0.76, 1.02, 0.10, 0.17, 0.28, C.white)
  cylX(k, 0.76, 1.02, 0.10, 0.08, 0.33, PEACH.dark)
  k.box(0.76, 0.72, 0.26, 0.24, 0.31, 0.05, C.ivory)
  k.cyl(-0.72, 0, -0.14, 0.15, 0.32, PEACH.accent, 0.17)
  k.cyl(-0.72, 0.30, -0.14, 0.045, 0.42, C.white)
  k.box(-0.66, 0.70, -0.14, 0.22, 0.07, 0.13, LEAF, 0.4)
}

// 87. tfLemonToilet (1×1): toilet (seat 0.96, height 2.26, back at z >= -0.86) with a cut lemon for a cistern, yellow lid, leaf for a flush lever, a column of spare rolls under a lemon
function tfLemonToilet(k: Kit) {
  closedToilet(k, LEMON.pale, LEMON.skin)
  leafOn(k, 'top', 0.19, 0.96, 0.20, 0.33, 0.17, 0.5)
  leafOn(k, 'top', -0.18, 0.96, 0.22, 0.31, 0.15, -0.5, LEAF_DARK)
  k.box(-0.14, 0.93, 0.44, 0.22, 0.056, 0.08, LEMON.pale, 0, 0, 0.35)

  // Cistern: a lemon seen from its cut end, tips at both sides.
  k.box(0, 0.80, -0.62, 0.74, 0.34, 0.40, LEMON.dark)
  wideDisc(k, 0, 1.46, -0.62, 0.54, 0.48, LEMON.skin)
  lemonSliceOn(k, 'front', 0, 1.46, -0.38, 0.96)
  for (const side of [-1, 1]) cylX(k, side * 0.56, 1.46, -0.62, 0.16, 0.24, LEMON.dark)
  sprig(k, 0, 1.98, -0.62, 0.62)
  // Lever.
  k.box(-0.52, 1.82, -0.46, 0.26, 0.07, 0.07, STEM)
  k.box(-0.74, 1.76, -0.46, 0.34, 0.09, 0.20, LEAF, 0.35)

  // Spare rolls on a post with a lemon on top.
  k.cyl(0.71, 0, 0.06, 0.22, 0.10, LEMON.dark)
  for (const y of [0.09, 0.40, 0.71]) paperRoll(k, 0.71, y, 0.06, 0.18, 0.28)
  k.cyl(0.71, 0.96, 0.06, 0.045, 0.12, STEM)
  lemonBall(k, 0.71, 1.05, 0.06, 0.16)

  // Brush pot at the left.
  k.cyl(-0.70, 0, -0.10, 0.15, 0.32, LEMON.skin, 0.17)
  k.cyl(-0.70, 0.30, -0.10, 0.045, 0.44, C.white)
  k.cyl(-0.70, 0.72, -0.10, 0.07, 0.10, LEAF)
}

// 88. tfMelonToilet (1×1): toilet (seat 0.95, height 2.15, back at z >= -0.86) with a striped rind bowl and cistern, slice for a lid, small melon on a vine for a flush button
function tfMelonToilet(k: Kit) {
  // Striped bowl.
  k.cyl(0, 0, 0.06, 0.40, 0.40, MELON.dark, 0.46)
  k.cyl(0, 0.36, 0.18, 0.48, 0.46, MELON.skin)
  k.box(0, 0.36, -0.18, 0.94, 0.44, 0.58, MELON.skin)
  for (let i = -2; i <= 2; i++) {
    const a = i * 0.62
    k.box(Math.sin(a) * 0.46, i % 2 ? 0.46 : 0.40, 0.18 + Math.cos(a) * 0.46, 0.15, i % 2 ? 0.28 : 0.38, 0.12, MELON.dark, 0, 0, a)
  }
  for (const side of [-1, 1]) k.box(side * 0.46, 0.41, -0.22, 0.08, 0.34, 0.18, MELON.dark)

  // Pith-coloured seat and a slice for the lid.
  k.cyl(0, 0.80, 0.18, 0.53, 0.06, MELON.pale)
  k.box(0, 0.78, -0.12, 0.876, 0.06, 0.46, MELON.pale)
  melonRoundOn(k, 'top', 0, 0.86, 0.18, 0.92)
  k.box(0, 0.82, -0.32, 0.50, 0.12, 0.07, MELON.dark)

  // Rounded cistern with stripes.
  k.box(0, 0.76, -0.60, 0.72, 0.78, 0.52, MELON.skin)
  for (const sx of [-0.36, 0.36]) {
    k.cyl(sx, 0.76, -0.60, 0.26, 0.80, MELON.skin)
    k.cyl(sx, 1.52, -0.60, 0.24, 0.16, MELON.skin, 0.18)
    k.box(sx * 1.66, 0.84, -0.60, 0.08, 0.64, 0.16, MELON.dark)
  }
  cylX(k, 0, 1.56, -0.60, 0.24, 0.74, MELON.skin)
  rindStripesOn(k, 'front', 0, 1.16, -0.34, 0.66, 0.70, 3)

  // Vine across the top with leaves, a small melon for the flush button.
  cylX(k, 0, 1.79, -0.48, 0.045, 1.00, LEAF_DARK)
  k.box(-0.34, 1.80, -0.44, 0.40, 0.10, 0.24, LEAF, 0.35)
  k.box(0.46, 1.74, -0.42, 0.32, 0.10, 0.22, LEAF, -0.5)
  k.box(-0.54, 1.50, -0.42, 0.20, 0.34, 0.09, LEAF, -0.25)
  melonBall(k, 0.12, 1.77, -0.62, 0.18, 6)

  // Spare rolls beside the bowl.
  paperRoll(k, 0.74, 0, 0.12, 0.20, 0.30)
  paperRoll(k, 0.74, 0.30, 0.12, 0.20, 0.30)
}

// 89. tsPeachHamper (1×1): plump peach laundry basket (rim 1.16, height 2.08, back at z >= -0.86), crease and blush, twig handle with leaves, towels in the opening
function tsPeachHamper(k: Kit) {
  // Body in three stages.
  k.cyl(0, 0, 0, 0.52, 0.30, PEACH.skin, 0.78)
  k.cyl(0, 0.28, 0, 0.82, 0.48, PEACH.skin)
  k.cyl(0, 0.75, 0, 0.80, 0.34, PEACH.dark, 0.64)
  k.cyl(0, 1.05, 0, 0.68, 0.11, PEACH.pale)
  k.box(0.02, 0.76, 0.72, 0.09, 0.36, 0.10, PEACH.dark, -0.10, -0.42)
  k.box(0.04, 0.30, 0.80, 0.09, 0.43, 0.09, PEACH.dark)
  k.box(0.02, 0.06, 0.68, 0.09, 0.30, 0.10, PEACH.dark, 0.10, 0.70)
  // Glint, blossoms and leaves on the front.
  k.box(-0.36, 0.56, 0.72, 0.20, 0.10, 0.08, PEACH.pale, 0.5, 0, -0.45)
  for (const [x, y] of [[0.34, 0.60], [0.50, 0.42], [0.66, 0.62]]) {
    const z = Math.sqrt(0.80 * 0.80 - x * x), yaw = Math.atan2(x, z)
    k.box(x, y - 0.09, z, 0.18, 0.18, 0.10, BLOSSOM, 0, 0, yaw)
    k.box(x, y - 0.09, z, 0.18, 0.18, 0.06, BLOSSOM, Math.PI / 4, 0, yaw)
    k.box(x, y - 0.035, z, 0.07, 0.07, 0.16, BLOSSOM_HEART, 0, 0, yaw)
  }

  // Laundry.
  k.box(0, 1.10, 0, 0.88, 0.12, 0.84, C.slateBlue)
  k.box(-0.18, 1.17, -0.12, 0.52, 0.20, 0.48, C.white, 0.10, 0, 0.20)
  k.box(0.20, 1.17, 0.10, 0.46, 0.18, 0.46, BLOSSOM, -0.12, 0, -0.16)
  cylZ(k, -0.18, 1.45, 0.02, 0.15, 0.56, C.ochre)
  cylZ(k, 0.14, 1.42, -0.06, 0.14, 0.52, C.tealSoft)
  // A towel hangs over the rim on the right.
  k.box(0.60, 1.16, 0.06, 0.34, 0.08, 0.40, C.white)
  k.box(0.80, 0.72, 0.06, 0.09, 0.48, 0.40, C.white)
  k.box(0.80, 0.80, 0.06, 0.13, 0.08, 0.44, BLOSSOM)

  // Twig handle over the opening, leaves to both sides of its middle.
  for (const side of [-1, 1]) {
    k.box(side * 0.60, 1.04, -0.30, 0.12, 0.62, 0.12, STEM, side * 0.12)
    k.box(side * 0.30, 1.68, -0.30, 0.58, 0.12, 0.13, STEM, -side * 0.18)
  }
  k.box(0.30, 1.86, -0.28, 0.58, 0.12, 0.30, LEAF, 0.35)
  k.box(-0.28, 1.84, -0.26, 0.50, 0.12, 0.28, LEAF_DARK, -0.38)
}

// 90. tsLemonRack (1×1): rolling rack (top board 2.20, height 3.44) with three yellow shelves, slice for a sign, paper rolls, towels and a lemon diffuser
function tsLemonRack(k: Kit) {
  for (const sx of [-0.56, 0.56]) {
    for (const sz of [-0.62, 0.62]) {
      k.cyl(sx, 0, sz, 0.11, 0.14, C.iron)
      k.box(sx, 0.12, sz, 0.14, 2.00, 0.14, LEMON.pale)
    }
  }
  for (const sy of [0.16, 0.80, 1.44]) {
    k.box(0, sy, 0, 1.08, 0.12, 1.30, LEMON.skin)
    for (const sx of [-0.56, 0.56]) k.box(sx, sy + 0.24, 0, 0.09, 0.09, 1.20, LEAF)
  }
  k.box(0, 2.08, 0, 1.30, 0.12, 1.42, LEMON.skin)

  // Sign on the top board.
  k.box(0, 2.18, 0.36, 0.56, 0.14, 0.26, STEM)
  wideDisc(k, 0, 2.70, 0.36, 0.48, 0.14, LEMON.dark)
  lemonSliceOn(k, 'front', 0, 2.70, 0.43, 0.86)
  sprig(k, 0, 3.16, 0.36, 0.60)

  // Bottom shelf: paper rolls.
  for (const x of [-0.24, 0.24]) {
    for (const z of [-0.30, 0.34]) paperRoll(k, x, 0.27, z, 0.20, 0.32)
  }
  // Middle shelf: folded and rolled towels.
  k.box(-0.22, 0.91, 0.04, 0.46, 0.14, 0.96, LEAF)
  k.box(-0.22, 1.04, 0.04, 0.42, 0.13, 0.90, C.white)
  k.box(-0.22, 1.16, 0.04, 0.38, 0.12, 0.84, LEMON.flesh)
  cylZ(k, 0.24, 1.06, 0.06, 0.15, 0.92, LEMON.accent)
  cylZ(k, 0.24, 1.28, 0.06, 0.11, 0.86, C.white)
  // Upper shelf: diffuser with two sticks and a bowl with a lemon.
  k.cyl(-0.26, 1.55, 0.28, 0.15, 0.20, LEMON.dark, 0.10)
  k.cyl(-0.30, 1.72, 0.28, 0.035, 0.28, C.oakLight, 0.035, 0.22)
  k.cyl(-0.22, 1.72, 0.30, 0.035, 0.28, C.oakLight, 0.035, -0.22)
  k.cyl(0.20, 1.55, 0.26, 0.18, 0.10, C.white, 0.25)
  lemonBall(k, 0.20, 1.62, 0.26, 0.16)
  k.cyl(0, 1.55, -0.32, 0.18, 0.28, C.tealSoft)
}

// 91. tsMelonCabinet (1×1, wall): mirror cabinet (y = 1.56..3.58, Z_back = -0.86) in a striped rind frame, three wedges along the lower edge, towel bar, vine on top
function tsMelonCabinet(k: Kit) {
  k.box(0, 2.34, -0.59, 1.64, 0.90, 0.54, MELON.skin)
  k.box(0, 3.20, -0.59, 1.30, 0.12, 0.46, MELON.skin)
  // Stripes run over the top edge and mark the lower border.
  for (const x of [-0.62, -0.21, 0.21, 0.62]) {
    k.box(x, 3.15, -0.57, 0.17, 0.12, 0.54, MELON.dark)
    k.box(x, 2.32, -0.57, 0.17, 0.11, 0.54, MELON.dark)
  }
  for (const side of ['right', 'left'] as const) rindStripesOn(k, side, side === 'right' ? 0.82 : -0.82, 2.79, -0.59, 0.46, 0.68, 2)

  // Twin mirror doors in a pith-coloured panel.
  k.box(0, 2.44, -0.33, 1.42, 0.70, 0.10, MELON.pale)
  for (const side of [-1, 1]) {
    k.box(side * 0.345, 2.51, -0.30, 0.62, 0.56, 0.10, C.mirror)
    k.box(side * 0.345 - 0.08, 2.64, -0.245, 0.09, 0.32, 0.04, C.mirrorGlint, -0.45)
    k.box(side * 0.345 + 0.10, 2.62, -0.245, 0.05, 0.24, 0.04, C.mirrorGlint, -0.45)
    k.box(side * 0.09, 2.70, -0.24, 0.07, 0.16, 0.09, SEED)
  }

  for (const x of [-0.52, 0, 0.52]) solidWedge(k, x, 2.37, -0.42, 0.46, 0.18, -1)

  // Towel bar behind the wedges.
  for (const sx of [-0.68, 0.68]) k.box(sx, 1.78, -0.70, 0.11, 0.60, 0.11, MELON.dark)
  cylX(k, 0, 1.84, -0.70, 0.05, 1.36, C.chromeLight)
  k.box(0.10, 1.56, -0.70, 0.62, 0.36, 0.17, MELON.flesh)
  k.box(0.10, 1.62, -0.70, 0.66, 0.08, 0.21, MELON.pale)

  sprig(k, 0.26, 3.30, -0.60, 0.62)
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

  // Living — Animal Furniture (15)
  ldCatTree,
  lsDogSofa,
  ltHamsterTable,
  ldSheepRug,
  lsRabbitChair,
  lsCatSofa,
  lsHamsterChair,
  lsSheepSofa,
  ltCatTv,
  ltDogTable,
  ltSheepTable,
  ltRabbitVinyl,
  ldDogHouse,
  ldHamsterPark,
  ldRabbitRug,

  // Bathroom — Animal Furniture (10)
  bnCatVanity,
  btDogTub,
  bnHamsterSink,
  btSheepTub,
  btCatShower,
  btHamsterTub,
  btRabbitTub,
  bnDogVanity,
  bnSheepSink,
  bnRabbitVanity,

  // Toilet — Animal Furniture (10)
  tfCatToilet,
  tsDogRack,
  tsHamsterCloset,
  tfSheepToilet,
  tfDogToilet,
  tfHamsterToilet,
  tfRabbitToilet,
  tsCatCabinet,
  tsSheepHamper,
  tsRabbitRack,

  // Living — Fruit Furniture (9)
  lsPeachChair,
  lsLemonSofa,
  lsMelonSofa,
  ltPeachTable,
  ltLemonVinyl,
  ltMelonTv,
  ldPeachTree,
  ldLemonStand,
  ldMelonRug,

  // Bathroom — Fruit Furniture (6)
  btPeachTub,
  btLemonShower,
  btMelonTub,
  bnPeachVanity,
  bnLemonSink,
  bnMelonVanity,

  // Toilet — Fruit Furniture (6)
  tfPeachToilet,
  tfLemonToilet,
  tfMelonToilet,
  tsPeachHamper,
  tsLemonRack,
  tsMelonCabinet,
}
