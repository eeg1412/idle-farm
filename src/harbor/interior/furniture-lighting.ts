import type { Kit } from '../bricks'
import {
  COATS, INK, PINK, animalEars, animalFace, animalHead, bone, carrot, discOnFront, fishOnFront, onFront, pawOnFront,
  sunflowerSeed, yarn,
} from './animal-motifs'
import type { Animal } from './animal-motifs'
import {
  BLOSSOM, BLOSSOM_HEART, FRUITS, LEAF, LEAF_DARK, PIT, SEED, STEM, blossomOn, leafOn, lemonBall, lemonSliceOn, melonBall,
  melonDrum, melonRoundOn, melonWedgeOn, peachBall, sprig,
} from './fruit-motifs'
import type { FurnitureBuilder } from './furniture-part3'

const { PI, cos, sin, atan2, hypot } = Math

// Palette — high-saturation harbor brick-style ABS tones harmonized with interior furniture
const oak = 0xe89f50
const oakLight = 0xf2b563
const oakDark = 0xc47832
const walnut = 0x753522
const walnutDark = 0x572617
const beech = 0xf2b563
const hinoki = 0xf5cc84
const hinokiDark = 0xd99b4e
const cedar = 0x8f4824

const ebony = 0x1c2b3d
const charcoal = 0x273447
const navy = 0x18385a
const slate = 0x47576b
const steel = 0x9098a4
const nickel = 0xbac4cf
const chrome = 0xdce6ed
const silver = 0xe8eff5

const brass = 0xffcb45
const brassDark = 0xd99c26
const gold = 0xffc434
const copper = 0xdc6230
const copperLight = 0xf28249
const bronze = 0x6b4528
const bronzeDark = 0x452b18

const white = 0xfffef4
const ivory = 0xfffef4
const cream = 0xfff5dc
const marble = 0xfffaf0
const marbleVein = 0xd8d2c5
const porcelain = 0xfffef6
const pebbleDark = 0x47576b
const pebbleMid = 0x7a8899
const rope = 0xdba95e
const glassTint = 0xa8e0fa

const enamelGreen = 0x007a60
const emerald = 0x009878
const sage = 0x55b884

// Lamp emissive-diffuse colors (paired with furniture.ts LAMP_EMISSIVE_COLOR)
const warmMilk = 0xfff6e2
const warmGlow = 0xffe9b0
const warmBulb = 0xfff0b8
const warmShade = 0xfdf1d6
const linenWarm = 0xf8ebd0
const ricePaper = 0xfcf2dc
const alabaster = 0xfff5df
const moonWhite = 0xfff8e8
const amberJar = 0xffcf78
const warmFilament = 0xffe484
const softAmberNight = 0xffe09a
const galleryWarm = 0xffeec2
const taskWhite = 0xfdf9ee
const pureBathLight = 0xf8fbff
const coolSpaWhite = 0xf2f9ff
const coolBathWhite = 0xf4f9ff
const studioWhite = 0xffffff
const warmCrystal = 0xfff5db
const crystalIce = 0xf2f7ff
const emeraldGlow = 0x38c97a
const tiffanyAmber = 0xffb83c
const tiffanyEmerald = 0x2ec474
const tiffanyCobalt = 0x3a84f0
const tiffanyRuby = 0xeb4c4c
const neonCyan = 0x22e8ff
const neonMagenta = 0xff3ab8
const rgbMagenta = 0xff3b9a
const rgbBlue = 0x3898ff
const rgbTeal = 0x22f0b8
const lavaOrange = 0xff8828
const lavaPink = 0xff3e88

const champagne = 0xdfcaa0
const champagneSilver = 0xd9dce0
const cloudCream = 0xfff8ec
const coolPanelWhite = 0xf4faff
const fullSpecWhite = 0xfafcff
const heaterAmber = 0xff9a44
const rgbViolet = 0x9b5cff

// =============================================================================
// Geometry Helpers (no brick-style studs!)
// =============================================================================

function cylZ(k: Kit, x: number, cy: number, z: number, r: number, len: number, c: number, top = r) {
  k.cyl(x, cy - len / 2, z, r, len, c, top, 0, PI / 2)
}

function cylX(k: Kit, x: number, cy: number, z: number, r: number, len: number, c: number, top = r, flip = false) {
  k.cyl(x, cy - len / 2, z, r, len, c, top, flip ? -PI / 2 : PI / 2, 0)
}

// 3D line-segment beam connecting (x1, y1, z1) to (x2, y2, z2) using exact YXZ Euler alignment.
function seg(
  k: Kit,
  x1: number,
  y1: number,
  z1: number,
  x2: number,
  y2: number,
  z2: number,
  t: number,
  c: number,
  d = t,
  pad = 0,
) {
  const dx = x2 - x1
  const dy = y2 - y1
  const dz = z2 - z1
  const len = hypot(dx, dy, dz)
  if (len < 1e-5) return
  const horiz = hypot(dx, dz)
  const rx = atan2(horiz, dy)
  const ry = horiz > 1e-5 ? atan2(dx, dz) : 0
  const full = len + pad
  k.box((x1 + x2) / 2, (y1 + y2) / 2 - full / 2, (z1 + z2) / 2, t, full, d, c, 0, rx, ry)
}

// Smooth 6-band lathe sphere centered at (x, cy, z) with radius r.
function sphere(k: Kit, x: number, cy: number, z: number, r: number, c: number) {
  const bands: ReadonlyArray<readonly [number, number, number, number]> = [
    [-1.0, -0.866, 0.20, 0.50],
    [-0.866, -0.50, 0.50, 0.866],
    [-0.50, 0.0, 0.866, 1.0],
    [0.0, 0.50, 1.0, 0.866],
    [0.50, 0.866, 0.866, 0.50],
    [0.866, 1.0, 0.50, 0.20],
  ]
  for (const [s0, s1, r0, r1] of bands) {
    const y0 = cy + s0 * r
    const h = (s1 - s0) * r * 1.04
    k.cyl(x, y0, z, r * r0, h, c, r * r1)
  }
}

// Chunky 3-tier brick-style stepped orb centered at (x, cy, z) with radius r (replaces realistic 6-band sphere).
function brickOrb(k: Kit, x: number, cy: number, z: number, r: number, c: number) {
  k.cyl(x, cy - r, z, r * 0.58, r * 0.56, c, r * 0.96)
  k.cyl(x, cy - r * 0.46, z, r, r * 0.92, c, r)
  k.cyl(x, cy + r * 0.44, z, r * 0.96, r * 0.56, c, r * 0.58)
}

// Polyline tube made of seamlessly joined segments.
function polyline(k: Kit, pts: ReadonlyArray<readonly [number, number, number]>, t: number, c: number) {
  for (let i = 0; i < pts.length - 1; i++) {
    const [x1, y1, z1] = pts[i]
    const [x2, y2, z2] = pts[i + 1]
    seg(k, x1, y1, z1, x2, y2, z2, t, c, t, t * 0.45)
  }
}

// Horizontal polygonal ring centered at (cx, cy, cz) with radius r.
function ring(
  k: Kit,
  cx: number,
  cy: number,
  cz: number,
  r: number,
  segs: number,
  radialW: number,
  heightH: number,
  c: number,
  phase = 0,
) {
  const pad = radialW * Math.tan(PI / segs) * 1.15
  for (let i = 0; i < segs; i++) {
    const a1 = phase + (i * PI * 2) / segs
    const a2 = phase + ((i + 1) * PI * 2) / segs
    seg(
      k,
      cx + cos(a1) * r,
      cy,
      cz + sin(a1) * r,
      cx + cos(a2) * r,
      cy,
      cz + sin(a2) * r,
      radialW,
      c,
      heightH,
      pad,
    )
  }
}

// =============================================================================
// 1) Kitchen Lighting (5)
// =============================================================================

// 1. klWarmBarSconce (1×1, wall): 现代暖木背板+深海军金属支架+横向乳白发光灯条壁灯
function klWarmBarSconce(k: Kit, lamp: Kit) {
  // Chunky honey-oak rounded backplate flush at z = -0.86 (1.56 × 0.48 × 0.16, centered at y = 2.25)
  k.box(0, 2.01, -0.78, 1.56, 0.48, 0.16, oak)
  k.box(0, 2.08, -0.69, 1.40, 0.34, 0.08, oakLight)

  // Sturdy deep-navy metal brackets (0.16 wide) & clamping collars
  for (const sx of [-0.46, 0.46]) {
    k.box(sx, 2.13, -0.66, 0.16, 0.24, 0.12, navy)
    k.box(sx, 2.18, -0.52, 0.16, 0.14, 0.28, navy)
    cylX(k, sx, 2.25, -0.44, 0.175, 0.20, navy)
  }

  // Thick frosted milk-white glowing bar (r = 0.14) + brass collar & navy end caps
  cylX(lamp, 0, 2.25, -0.44, 0.14, 1.24, warmMilk)
  cylX(k, -0.63, 2.25, -0.44, 0.155, 0.06, brass)
  cylX(k, 0.63, 2.25, -0.44, 0.155, 0.06, brass)
  cylX(k, -0.70, 2.25, -0.44, 0.16, 0.12, navy, 0.135, false)
  cylX(k, 0.70, 2.25, -0.44, 0.16, 0.12, navy, 0.135, true)
}

// 2. klCopperGooseneck (1×1, wall): 复古红铜粗弯管鹅颈壁灯+宽口珐琅绿/铜碗灯罩+下露暖光积木灯泡
function klCopperGooseneck(k: Kit, lamp: Kit) {
  // Chunky vintage copper circular wall plate flush at z = -0.86
  cylZ(k, 0, 2.38, -0.78, 0.30, 0.16, copper)
  cylZ(k, 0, 2.38, -0.68, 0.20, 0.10, copperLight)
  for (const sx of [-0.21, 0.21]) {
    cylZ(k, sx, 2.38, -0.68, 0.055, 0.06, brass)
  }

  // Sturdy brick-style scale copper gooseneck arm (0.13 thick)
  polyline(
    k,
    [
      [0, 2.38, -0.66],
      [0, 2.74, -0.58],
      [0, 2.86, -0.36],
      [0, 2.76, -0.16],
      [0, 2.52, -0.14],
    ],
    0.13,
    copper,
  )
  cylX(k, 0, 2.84, -0.36, 0.085, 0.16, copperLight)

  // Chunky copper socket cap + wide stepped enamel-green barn dome shade with copper rim
  k.cyl(0, 2.36, -0.14, 0.15, 0.18, copperLight, 0.12)
  k.cyl(0, 2.18, -0.14, 0.36, 0.19, enamelGreen, 0.18)
  k.cyl(0, 1.98, -0.14, 0.52, 0.21, enamelGreen, 0.36)
  k.cyl(0, 1.92, -0.14, 0.54, 0.07, copper, 0.52)

  // Plump glowing inner reflector & exposed chunky warm Edison bulb beneath shade
  lamp.cyl(0, 1.94, -0.14, 0.44, 0.08, warmGlow, 0.36)
  brickOrb(lamp, 0, 1.84, -0.14, 0.17, warmBulb)
}

// 3. klDiningFloorArc (1×1, solid): 餐边黑色金属粗弯弧落地灯+厚大理石圆底座+垂挂暖白锥形灯罩
function klDiningFloorArc(k: Kit, lamp: Kit) {
  // Heavy stepped round white marble base offset back-left (y = 0..0.42)
  const bx = -0.30
  const bz = -0.24
  k.cyl(bx, 0, bz, 0.48, 0.22, marble, 0.46)
  k.cyl(bx, 0.22, bz, 0.38, 0.10, ivory, 0.34)
  k.cyl(bx, 0.32, bz, 0.20, 0.10, brass, 0.16)
  k.box(bx, 0.28, bz + 0.16, 0.44, 0.05, 0.06, marbleVein, 0, 0, 0.35)

  // Stout black metal vertical post (r = 0.10) curving into a chunky overhead dining arc (top y = 2.97)
  k.cyl(bx, 0.40, bz, 0.10, 1.66, ebony)
  k.cyl(bx, 1.24, bz, 0.135, 0.14, brassDark)
  polyline(
    k,
    [
      [bx, 2.02, bz],
      [-0.26, 2.48, -0.18],
      [-0.08, 2.80, -0.04],
      [0.16, 2.90, 0.12],
      [0.34, 2.80, 0.24],
      [0.34, 2.56, 0.24],
    ],
    0.14,
    ebony,
  )

  // Hanging chunky warm-white conical shade with brass fitting
  const sx = 0.34
  const sz = 0.24
  k.cyl(sx, 2.42, sz, 0.11, 0.16, brass, 0.09)
  k.cyl(sx, 2.34, sz, 0.22, 0.10, ebony, 0.16)
  lamp.cyl(sx, 1.88, sz, 0.46, 0.48, warmShade, 0.22)
  k.cyl(sx, 1.82, sz, 0.48, 0.07, ebony, 0.46)
  brickOrb(lamp, sx, 1.84, sz, 0.15, warmBulb)
}

// 4. klMasonJarLamp (1×1, solid): 暖橡木厚实小边几+田园麻绳提手梅森玻璃罐灯（内含暖黄发光灯丝核心）
function klMasonJarLamp(k: Kit, lamp: Kit) {
  // Chunky warm-oak side table (y = 0..1.12, legs 0.16, top 0.14)
  for (const sx of [-0.46, 0.46]) {
    for (const sz of [-0.46, 0.46]) {
      k.box(sx, 0, sz, 0.16, 0.98, 0.16, oakDark)
    }
  }
  k.box(0, 0.32, 0, 0.92, 0.12, 0.92, oak)
  k.box(0, 0.44, 0.04, 0.48, 0.12, 0.38, cream)
  k.box(0, 0.86, 0, 0.94, 0.12, 0.94, oakDark)
  k.box(0, 0.98, 0, 1.24, 0.14, 1.24, oakLight)

  // Thick walnut coaster + plump glowing mason jar with chunky glass corner ribs (top y = 2.19)
  k.cyl(0, 1.12, 0, 0.36, 0.08, walnut)
  lamp.cyl(0, 1.20, 0, 0.28, 0.56, amberJar, 0.26)
  lamp.cyl(0, 1.32, 0, 0.14, 0.34, warmFilament, 0.12)
  for (let i = 0; i < 4; i++) {
    const a = (i * PI) / 2 + PI / 4
    k.box(cos(a) * 0.27, 1.23, sin(a) * 0.27, 0.08, 0.50, 0.08, glassTint, 0, 0, -a)
  }

  // Thick threaded metal mason lid & chunky arched hemp rope handle
  k.cyl(0, 1.76, 0, 0.26, 0.10, steel, 0.22)
  k.cyl(0, 1.86, 0, 0.23, 0.10, brassDark, 0.23)
  polyline(
    k,
    [
      [-0.25, 1.88, 0],
      [-0.28, 2.04, 0],
      [-0.14, 2.14, 0],
      [0.14, 2.14, 0],
      [0.28, 2.04, 0],
      [0.25, 1.88, 0],
    ],
    0.10,
    rope,
  )
}

// 5. klMarblePillarLamp (1×1, solid): 奶白大理石厚方柱台座+黄铜腰环+温润米白圆柱亚麻灯罩
function klMarblePillarLamp(k: Kit, lamp: Kit) {
  // Chunky stepped cream-white marble square pillar pedestal (y = 0..1.18)
  k.box(0, 0, 0, 0.96, 0.18, 0.96, marble)
  k.box(0, 0.18, 0, 0.72, 0.88, 0.72, ivory)
  // Chunky marble vein accents on front and right faces
  k.box(-0.08, 0.34, 0.36, 0.44, 0.06, 0.04, marbleVein, 0.28)
  k.box(0.36, 0.48, 0.04, 0.04, 0.06, 0.42, marbleVein, 0, 0.28)

  // Chunky brushed-brass waist band collar & top plinth trim
  k.box(0, 0.62, 0, 0.78, 0.14, 0.78, brass)
  k.box(0, 1.06, 0, 0.80, 0.12, 0.80, brass)
  k.cyl(0, 1.18, 0, 0.14, 0.16, brassDark)

  // Plump warm-cream cylindrical linen drum shade with chunky brass trim rings (top y = 2.24)
  k.cyl(0, 1.30, 0, 0.54, 0.08, brass)
  lamp.cyl(0, 1.38, 0, 0.52, 0.68, linenWarm, 0.50)
  k.cyl(0, 2.06, 0, 0.52, 0.08, brass)
  k.cyl(0, 2.14, 0, 0.12, 0.10, gold, 0.06)
}

// =============================================================================
// 2) Bedroom Lighting (5)
// =============================================================================

// 6. blPleatedFloor (1×1, solid): 复古胡桃木粗车旋立柱+经典奶油百褶扇形灯罩落地灯（立体折痕积木环片）
function blPleatedFloor(k: Kit, lamp: Kit) {
  // Chunky turned vintage walnut base & stout baluster column (y = 0..2.16)
  k.cyl(0, 0, 0, 0.50, 0.16, walnutDark, 0.46)
  k.cyl(0, 0.16, 0, 0.36, 0.14, walnut, 0.22)
  k.cyl(0, 0.30, 0, 0.12, 0.48, walnut, 0.105)
  k.cyl(0, 0.78, 0, 0.12, 0.16, walnut, 0.20)
  k.cyl(0, 0.94, 0, 0.20, 0.16, walnutDark, 0.11)
  k.cyl(0, 1.10, 0, 0.11, 0.62, walnut, 0.10)
  k.cyl(0, 1.72, 0, 0.11, 0.14, walnut, 0.18)
  k.cyl(0, 1.86, 0, 0.18, 0.12, walnutDark, 0.10)
  k.cyl(0, 1.98, 0, 0.10, 0.18, brass)

  // Classic cream pleated flared shade: plump glowing cone + 12 chunky radial 3D pleat fins (top y = 2.92)
  lamp.cyl(0, 2.08, 0, 0.64, 0.64, warmShade, 0.30)
  const pleats = 12
  for (let i = 0; i < pleats; i++) {
    const a = (i * PI * 2) / pleats
    const rBot = 0.66
    const rTop = 0.32
    seg(
      lamp,
      cos(a) * rBot,
      2.08,
      sin(a) * rBot,
      cos(a) * rTop,
      2.72,
      sin(a) * rTop,
      0.085,
      i % 2 === 0 ? cream : warmMilk,
      0.095,
    )
  }
  k.cyl(0, 2.72, 0, 0.32, 0.08, brass, 0.20)
  k.cyl(0, 2.80, 0, 0.09, 0.12, walnut, 0.05)
}

// 7. blMoonNightLamp (1×1, solid): 简约原木圆几+厚木质十字支架+大颗温润乳白发光积木月球灯
function blMoonNightLamp(k: Kit, lamp: Kit) {
  // Chunky round natural-oak side table with 3 stout splayed legs (y = 0..1.12)
  for (let i = 0; i < 3; i++) {
    const a = (i * PI * 2) / 3 + PI / 6
    seg(k, cos(a) * 0.56, 0, sin(a) * 0.56, cos(a) * 0.36, 0.98, sin(a) * 0.36, 0.15, oakDark, 0.15, 0.04)
  }
  k.cyl(0, 0.34, 0, 0.40, 0.10, oak)
  k.cyl(0, 0.98, 0, 0.66, 0.14, oakLight)

  // Chunky interlocking wooden X-cradle stand supporting the moon orb
  for (let i = 0; i < 4; i++) {
    const a = (i * PI) / 2 + PI / 4
    seg(k, cos(a) * 0.30, 1.10, sin(a) * 0.30, cos(a) * 0.36, 1.50, sin(a) * 0.36, 0.11, walnut, 0.11, 0.04)
    seg(k, 0, 1.20, 0, cos(a) * 0.32, 1.38, sin(a) * 0.32, 0.10, oak, 0.10, 0.04)
  }

  // Large warm milk-white chunky brick-style glowing moon orb (top y = 2.10)
  brickOrb(lamp, 0, 1.66, 0, 0.44, moonWhite)
  // Chunky lunar crater dimples in warm cream
  cylZ(lamp, -0.14, 1.76, 0.40, 0.10, 0.06, warmShade)
  cylZ(lamp, 0.18, 1.58, 0.40, 0.08, 0.06, warmShade)
  cylX(lamp, 0.40, 1.70, 0.10, 0.09, 0.06, warmShade)
}

// 8. blBrassWallSconce (1×1, wall): 黄铜圆形墙座+粗竖杆+奶白玻璃郁金香灯罩床头壁灯
function blBrassWallSconce(k: Kit, lamp: Kit) {
  // Chunky brushed-brass circular wall backplate flush at z = -0.86
  cylZ(k, 0, 2.18, -0.79, 0.26, 0.14, brass)
  cylZ(k, 0, 2.18, -0.70, 0.17, 0.08, gold)
  // Sturdy horizontal arm + stout vertical stem with bottom finial
  cylZ(k, 0, 2.18, -0.56, 0.05, 0.34, brass)
  k.cyl(0, 1.76, -0.40, 0.075, 0.56, brass)
  k.cyl(0, 1.64, -0.40, 0.055, 0.14, gold, 0.10)
  k.cyl(0, 2.26, -0.40, 0.14, 0.12, gold, 0.20)

  // Upward-opening chunky milk-white glass tulip shade with bold scalloped petal ribs
  lamp.cyl(0, 2.34, -0.40, 0.16, 0.20, warmMilk, 0.28)
  lamp.cyl(0, 2.54, -0.40, 0.28, 0.24, warmMilk, 0.36)
  for (let i = 0; i < 6; i++) {
    const a = (i * PI) / 3
    seg(
      lamp,
      cos(a) * 0.18,
      2.36,
      -0.40 + sin(a) * 0.18,
      cos(a) * 0.36,
      2.78,
      -0.40 + sin(a) * 0.36,
      0.085,
      ivory,
    )
  }
  brickOrb(lamp, 0, 2.62, -0.40, 0.13, warmBulb)
}

// 9. blPaperLanternTall (1×1, solid): 日式厚木框立式宣纸灯笼（竹骨横格+通体柔和发光米白纸灯身）
function blPaperLanternTall(k: Kit, lamp: Kit) {
  // Four chunky Japanese wooden feet & stout corner posts rising full height (top y = 2.74)
  for (const sx of [-0.44, 0.44]) {
    for (const sz of [-0.44, 0.44]) {
      k.box(sx, 0, sz, 0.18, 0.24, 0.18, walnut)
      k.box(sx, 0.24, sz, 0.14, 2.40, 0.14, cedar)
      k.box(sx, 2.64, sz, 0.16, 0.10, 0.16, walnut)
    }
  }
  // Thick bottom and top frame rails
  for (const fy of [0.22, 2.56]) {
    k.box(0, fy, -0.44, 1.02, 0.14, 0.14, cedar)
    k.box(0, fy, 0.44, 1.02, 0.14, 0.14, cedar)
    k.box(-0.44, fy, 0, 0.14, 0.14, 1.02, cedar)
    k.box(0.44, fy, 0, 0.14, 0.14, 1.02, cedar)
  }

  // Plump full-height softly glowing rice-paper column core
  lamp.box(0, 0.30, 0, 0.80, 2.30, 0.80, ricePaper)

  // Chunky horizontal bamboo lattice crossbars on all 4 sides
  for (const by of [0.68, 1.08, 1.48, 1.88, 2.28]) {
    k.box(0, by, 0.43, 0.90, 0.08, 0.08, oak)
    k.box(0, by, -0.43, 0.90, 0.08, 0.08, oak)
    k.box(-0.43, by, 0, 0.08, 0.08, 0.90, oak)
    k.box(0.43, by, 0, 0.08, 0.08, 0.90, oak)
  }
}

// 10. blCrystalBedside (1×1, solid): 法式鎏金粗柱边台+垂坠阶梯式水晶多面灯罩台灯
function blCrystalBedside(k: Kit, lamp: Kit) {
  // Chunky French gilded pedestal bedside table (y = 0..1.10)
  for (let i = 0; i < 3; i++) {
    const a = (i * PI * 2) / 3 + PI / 6
    const lx = cos(a) * 0.42
    const lz = sin(a) * 0.42
    k.cyl(lx, 0.08, lz, 0.075, 0.88, gold, 0.08)
    k.cyl(lx, 0, lz, 0.11, 0.12, brass)
  }
  k.cyl(0, 0.32, 0, 0.44, 0.08, brass)
  k.cyl(0, 0.94, 0, 0.58, 0.08, gold)
  k.cyl(0, 1.02, 0, 0.55, 0.08, marble)

  // Ornate gilded lamp base & stout fluted stem
  k.cyl(0, 1.10, 0, 0.26, 0.10, gold, 0.18)
  k.cyl(0, 1.20, 0, 0.10, 0.34, gold, 0.09)
  k.cyl(0, 1.50, 0, 0.16, 0.10, brass, 0.20)

  // Plump glowing inner core & tiered chunky faceted crystal chandelier shade (top y = 2.22)
  lamp.cyl(0, 1.56, 0, 0.24, 0.44, warmCrystal, 0.18)
  // Upper & lower chunky gilded chandelier rings
  k.cyl(0, 1.96, 0, 0.36, 0.08, gold)
  k.cyl(0, 1.72, 0, 0.45, 0.08, gold)
  // Upper tier of 8 chunky faceted crystal prisms
  for (let i = 0; i < 8; i++) {
    const a = (i * PI * 2) / 8
    lamp.box(cos(a) * 0.33, 1.76, sin(a) * 0.33, 0.10, 0.24, 0.10, i % 2 ? crystalIce : warmCrystal, 0, 0, a)
  }
  // Lower stepped tier of 10 chunky cascading crystal prisms
  for (let i = 0; i < 10; i++) {
    const a = (i * PI * 2) / 10 + PI / 10
    const h = i % 2 === 0 ? 0.26 : 0.20
    lamp.box(cos(a) * 0.42, 1.74 - h, sin(a) * 0.42, 0.10, h, 0.10, i % 2 ? warmCrystal : crystalIce, 0, 0, a)
  }
  k.cyl(0, 2.04, 0, 0.22, 0.08, gold, 0.10)
  k.cyl(0, 2.12, 0, 0.075, 0.10, gold, 0.04)
}

// =============================================================================
// 3) Living Room Lighting (5)
// =============================================================================

// 11. llArchMarbleFloor (1×1, solid): 经典意式大抛物线钓鱼落地灯（厚重白大理石底座+粗银色弧杆+金属穹顶灯罩）
function llArchMarbleFloor(k: Kit, lamp: Kit) {
  // Iconic heavy white Carrara marble rectangular block base (y = 0..0.74)
  const bx = -0.44
  const bz = -0.16
  k.box(bx, 0, bz, 0.62, 0.68, 0.62, marble)
  k.box(bx, 0.66, bz, 0.54, 0.08, 0.54, ivory)
  k.box(bx, 0.28, bz + 0.30, 0.42, 0.06, 0.04, marbleVein, 0.36)
  k.box(bx + 0.30, 0.24, bz, 0.04, 0.06, 0.42, marbleVein, 0, -0.34)
  // Signature circular transport hole accent on side + chrome socket collar
  cylZ(k, bx, 0.42, bz, 0.11, 0.68, marbleVein)
  k.cyl(bx, 0.72, bz, 0.15, 0.12, chrome)

  // Wide sweeping Italian parabolic chunky chrome arch rod (0.13 thick, top y = 3.01)
  polyline(
    k,
    [
      [bx, 0.78, bz],
      [-0.42, 1.56, -0.14],
      [-0.30, 2.24, -0.06],
      [-0.04, 2.74, 0.06],
      [0.26, 2.94, 0.16],
      [0.46, 2.86, 0.22],
      [0.50, 2.60, 0.24],
    ],
    0.13,
    chrome,
  )

  // Chunky metallic dome reflector shade + downward warm glowing lens
  const sx = 0.50
  const sz = 0.24
  k.cyl(sx, 2.48, sz, 0.16, 0.16, silver, 0.10)
  k.cyl(sx, 2.26, sz, 0.38, 0.22, chrome, 0.18)
  k.cyl(sx, 2.16, sz, 0.40, 0.11, silver, 0.38)
  lamp.cyl(sx, 2.08, sz, 0.34, 0.12, warmGlow, 0.36)
  brickOrb(lamp, sx, 2.04, sz, 0.14, warmBulb)
}

// 12. llTripodLinenFloor (1×1, solid): 北欧三脚原木粗斜撑支架+宽口浅米色亚麻鼓形大灯罩落地灯
function llTripodLinenFloor(k: Kit, lamp: Kit) {
  // Three tall stout splayed Nordic natural-oak tripod legs (0.16 thick)
  for (let i = 0; i < 3; i++) {
    const a = (i * PI * 2) / 3 + PI / 6
    const fx = cos(a) * 0.72
    const fz = sin(a) * 0.72
    const tx = cos(a) * 0.16
    const tz = sin(a) * 0.16
    seg(k, fx, 0.08, fz, tx, 2.08, tz, 0.16, oak, 0.16, 0.05)
    k.cyl(fx, 0, fz, 0.10, 0.12, brass)
  }
  // Sturdy triangular oak bracing ring + chunky brushed-brass top hub
  for (let i = 0; i < 3; i++) {
    const a1 = (i * PI * 2) / 3 + PI / 6
    const a2 = ((i + 1) * PI * 2) / 3 + PI / 6
    seg(k, cos(a1) * 0.50, 0.78, sin(a1) * 0.50, cos(a2) * 0.50, 0.78, sin(a2) * 0.50, 0.11, oakDark, 0.11, 0.04)
  }
  k.cyl(0, 1.96, 0, 0.24, 0.18, brass, 0.20)

  // Wide plump Scandinavian cream-linen drum shade (top y = 2.98)
  k.cyl(0, 2.08, 0, 0.72, 0.08, oakLight)
  lamp.cyl(0, 2.16, 0, 0.70, 0.68, linenWarm, 0.66)
  k.cyl(0, 2.84, 0, 0.68, 0.08, oakLight)
  k.cyl(0, 2.92, 0, 0.12, 0.06, brass)
}

// 13. llTiffanyStandLamp (1×1, solid): 深青铜复古雕花粗灯杆+蒂芙尼彩色拼花玻璃圆顶灯罩（琥珀/翠绿/钴蓝/暖红格片）
function llTiffanyStandLamp(k: Kit, lamp: Kit) {
  // Chunky ornate deep-bronze lotus base & carved vintage floor stem (y = 0..2.12)
  k.cyl(0, 0, 0, 0.52, 0.16, bronzeDark, 0.46)
  k.cyl(0, 0.16, 0, 0.38, 0.16, bronze, 0.20)
  for (let i = 0; i < 6; i++) {
    const a = (i * PI) / 3
    k.box(cos(a) * 0.30, 0.14, sin(a) * 0.30, 0.12, 0.14, 0.24, bronzeDark, 0, 0, -a)
  }
  k.cyl(0, 0.30, 0, 0.11, 1.82, bronze, 0.10)
  for (const ry of [0.84, 1.42, 1.98]) {
    k.cyl(0, ry, 0, 0.155, 0.12, bronzeDark, 0.155)
  }
  // Chunky twin brass pull-handles beneath shade
  for (const sx of [-0.20, 0.20]) {
    k.cyl(sx, 1.82, 0, 0.04, 0.28, brass)
    k.cyl(sx, 1.74, 0, 0.07, 0.09, gold)
  }

  // Domed Tiffany stained-glass shade: plump core + bold bronze ribs + vibrant mosaic tiles (top y = 2.90)
  lamp.cyl(0, 2.10, 0, 0.54, 0.30, tiffanyAmber, 0.42)
  lamp.cyl(0, 2.40, 0, 0.42, 0.24, warmGlow, 0.20)
  const mosaic = [tiffanyAmber, tiffanyEmerald, tiffanyCobalt, tiffanyRuby]
  const panels = 8
  for (let i = 0; i < panels; i++) {
    const a = (i * PI * 2) / panels
    const c1 = mosaic[i % mosaic.length]
    const c2 = mosaic[(i + 2) % mosaic.length]
    // Lower skirt stained-glass tiles
    seg(lamp, cos(a) * 0.65, 2.08, sin(a) * 0.65, cos(a) * 0.50, 2.40, sin(a) * 0.50, 0.32, c1, 0.10)
    // Upper dome stained-glass tiles
    seg(lamp, cos(a) * 0.49, 2.40, sin(a) * 0.49, cos(a) * 0.22, 2.66, sin(a) * 0.22, 0.24, c2, 0.10)
    // Bold dark bronze lead caming ribs between panels
    const ra = a + PI / panels
    seg(k, cos(ra) * 0.66, 2.06, sin(ra) * 0.66, cos(ra) * 0.51, 2.40, sin(ra) * 0.51, 0.075, bronzeDark, 0.08)
    seg(k, cos(ra) * 0.51, 2.40, sin(ra) * 0.51, cos(ra) * 0.22, 2.68, sin(ra) * 0.22, 0.075, bronzeDark, 0.08)
  }
  k.cyl(0, 2.02, 0, 0.68, 0.08, bronzeDark)
  k.cyl(0, 2.64, 0, 0.26, 0.12, bronze, 0.14)
  k.cyl(0, 2.76, 0, 0.09, 0.14, bronzeDark, 0.05)
}

// 14. llLinearWallLight (2×1, wall): 宽幅极简香槟金长条线性洗墙壁灯（双段厚实金属横条+饱满上下发光带）
function llLinearWallLight(k: Kit, lamp: Kit) {
  // Chunky concealed mounting spine flush at z = -0.86
  k.box(0, 2.18, -0.79, 3.04, 0.36, 0.14, brassDark)
  for (const sx of [-1.14, 0, 1.14]) {
    k.box(sx, 2.26, -0.64, 0.18, 0.22, 0.18, brassDark)
  }

  // Twin staggered chunky champagne-gold linear bars with plump upper & lower glow strips
  // Upper-left bar
  k.box(-0.22, 2.46, -0.54, 3.12, 0.16, 0.18, gold)
  lamp.box(-0.22, 2.62, -0.58, 3.00, 0.10, 0.14, warmGlow)
  lamp.box(-0.22, 2.36, -0.58, 3.00, 0.10, 0.14, warmGlow)

  // Lower-right bar
  k.box(0.22, 2.06, -0.50, 3.12, 0.16, 0.18, brass)
  lamp.box(0.22, 2.22, -0.54, 3.00, 0.10, 0.14, warmGlow)
  lamp.box(0.22, 1.96, -0.54, 3.00, 0.10, 0.14, warmGlow)
}

// 15. llTorchereGold (1×1, solid): 欧式宫廷鎏金柱身+厚实大理石方基+向上开口的厚实乳白火炬碗形立灯
function llTorchereGold(k: Kit, lamp: Kit) {
  // Chunky stepped white-marble & gold plinth base (y = 0..0.54)
  k.box(0, 0, 0, 0.88, 0.16, 0.88, marble)
  k.box(0, 0.16, 0, 0.66, 0.14, 0.66, ivory)
  k.box(0, 0.30, 0, 0.50, 0.10, 0.50, gold)
  k.cyl(0, 0.40, 0, 0.22, 0.14, brass, 0.16)

  // Stout gilded brick-style column shaft with stepped ornamental collars (y = 0.54..2.30)
  k.cyl(0, 0.54, 0, 0.125, 0.70, gold, 0.115)
  k.cyl(0, 1.22, 0, 0.18, 0.14, brassDark, 0.18)
  k.cyl(0, 1.36, 0, 0.15, 0.08, brass, 0.13)
  k.cyl(0, 1.44, 0, 0.115, 0.72, gold, 0.11)
  k.cyl(0, 2.16, 0, 0.18, 0.14, brass, 0.24)

  // Four sturdy gilded cradle brackets supporting the torchere bowl
  for (let i = 0; i < 4; i++) {
    const a = (i * PI) / 2 + PI / 4
    seg(k, cos(a) * 0.18, 2.22, sin(a) * 0.18, cos(a) * 0.48, 2.58, sin(a) * 0.48, 0.11, brass, 0.11, 0.06)
  }

  // Thick stepped alabaster milk-glass torchere bowl & octagonal gold crown rim (top y = 2.88)
  lamp.cyl(0, 2.30, 0, 0.24, 0.24, alabaster, 0.44)
  lamp.cyl(0, 2.54, 0, 0.44, 0.26, warmMilk, 0.58)
  ring(k, 0, 2.80, 0, 0.56, 8, 0.10, 0.10, gold)

  // Radiant glowing inner torchere light core & bulb
  lamp.cyl(0, 2.74, 0, 0.46, 0.10, warmGlow, 0.42)
  sphere(lamp, 0, 2.74, 0, 0.14, warmBulb)
}

// =============================================================================
// 4) Bathroom Lighting (5)
// =============================================================================

// 16. btlMirrorBarLight (2×1, wall): 宽幅拉丝银防雾镜前灯条（厚实亚克力乳白发光罩+两端镀铬端盖）
function btlMirrorBarLight(k: Kit, lamp: Kit) {
  // Chunky brushed-silver wall mounting bar flush at z = -0.86
  k.box(0, 2.26, -0.79, 3.30, 0.34, 0.14, nickel)
  for (const sx of [-1.24, 1.24]) {
    k.box(sx, 2.30, -0.64, 0.22, 0.24, 0.20, steel)
  }
  // Thick brushed-silver splash guard visor
  k.box(0, 2.54, -0.58, 3.38, 0.10, 0.34, silver)

  // Plump frosted acrylic glowing mirror bar
  lamp.box(0, 2.26, -0.56, 3.12, 0.28, 0.28, pureBathLight)

  // Chunky polished chrome end caps on both ends
  for (const sx of [-1.64, 1.64]) {
    k.box(sx, 2.22, -0.56, 0.22, 0.34, 0.34, chrome)
    k.box(sx + (sx < 0 ? -0.10 : 0.10), 2.26, -0.56, 0.06, 0.26, 0.26, silver)
  }
}

// 17. btlGlobeWallSconce (1×1, wall): 哑光黑/镀铬厚圆背板+奶白磨砂积木玻璃球壁灯
function btlGlobeWallSconce(k: Kit, lamp: Kit) {
  // Chunky matte-black round backplate with polished chrome bezel flush at z = -0.86
  cylZ(k, 0, 2.30, -0.79, 0.28, 0.14, charcoal)
  cylZ(k, 0, 2.30, -0.70, 0.20, 0.08, chrome)
  // Sturdy chrome L-arm & globe cup holder
  cylZ(k, 0, 2.30, -0.56, 0.075, 0.32, chrome)
  k.cyl(0, 2.02, -0.42, 0.08, 0.34, charcoal)
  k.cyl(0, 2.16, -0.42, 0.17, 0.12, chrome, 0.20)

  // Plump frosted milk-white glowing brick-style glass globe
  brickOrb(lamp, 0, 2.52, -0.42, 0.29, warmMilk)
}

// 18. btlTwinBrassSconce (1×1, wall): 复古拉丝黄铜粗横杆+左右对称双头乳白玻璃钟形浴灯
function btlTwinBrassSconce(k: Kit, lamp: Kit) {
  // Vintage chunky brushed-brass central backplate flush at z = -0.86
  k.box(0, 2.26, -0.79, 0.62, 0.36, 0.14, brass)
  cylZ(k, -0.31, 2.44, -0.79, 0.18, 0.10, brass)
  cylZ(k, 0.31, 2.44, -0.79, 0.18, 0.10, brass)
  // Sturdy projecting stem & symmetrical horizontal brass crossbar
  cylZ(k, 0, 2.44, -0.66, 0.08, 0.30, brassDark)
  cylX(k, 0, 2.44, -0.54, 0.075, 1.32, brass)
  for (const sx of [-0.68, 0.68]) {
    cylX(k, sx, 2.44, -0.54, 0.11, 0.10, gold)
  }

  // Symmetrical left & right chunky milk-white bell shades with glowing bulbs
  for (const sx of [-0.48, 0.48]) {
    k.cyl(sx, 2.22, -0.54, 0.13, 0.22, brass, 0.09)
    k.cyl(sx, 2.20, -0.54, 0.17, 0.07, gold)
    lamp.cyl(sx, 1.88, -0.54, 0.29, 0.34, warmMilk, 0.15)
    brickOrb(lamp, sx, 1.88, -0.54, 0.12, warmBulb)
  }
}

// 19. btlSpaCandlePillar (1×1, solid): 桧木厚实边台底座+高低错落 3 根发光暖光香薰蜡烛柱+鹅卵石点缀
function btlSpaCandlePillar(k: Kit, lamp: Kit) {
  // Chunky Japanese hinoki cypress spa side-table stand (y = 0..1.08, legs 0.16, tray top 0.14)
  for (const sx of [-0.50, 0.50]) {
    for (const sz of [-0.46, 0.46]) {
      k.box(sx, 0, sz, 0.16, 0.94, 0.16, hinokiDark)
    }
  }
  k.box(0, 0.30, 0, 1.00, 0.12, 0.92, hinoki)
  k.box(0, 0.42, 0.04, 0.62, 0.14, 0.46, cream)
  k.box(0, 0.94, 0, 1.32, 0.14, 1.24, hinoki)

  // Tiered hinoki candle plinth risers on top deck
  k.box(-0.24, 1.08, -0.20, 0.56, 0.18, 0.56, hinokiDark)
  k.box(0.28, 1.08, -0.06, 0.46, 0.10, 0.46, hinokiDark)

  // Three staggered plump warm glowing aromatherapy pillar candles (top y = 2.20)
  const candles: ReadonlyArray<readonly [number, number, number, number, number]> = [
    [-0.24, 1.26, -0.20, 0.21, 0.78],
    [0.28, 1.18, -0.06, 0.19, 0.62],
    [0.06, 1.08, 0.32, 0.18, 0.48],
  ]
  for (const [cx, cy, cz, r, h] of candles) {
    // Solid lower wax base + plump glowing upper translucent wax + chunky bright flame
    k.cyl(cx, cy, cz, r, h * 0.36, cream)
    lamp.cyl(cx, cy + h * 0.34, cz, r * 0.98, h * 0.66, warmShade)
    k.cyl(cx, cy + h, cz, 0.04, 0.05, ebony)
    lamp.cyl(cx, cy + h + 0.03, cz, 0.085, 0.16, warmBulb, 0.03)
  }

  // Chunky river pebbles & spa foliage accent on tray deck
  k.cyl(-0.42, 1.08, 0.34, 0.14, 0.09, pebbleDark, 0.11)
  k.cyl(-0.22, 1.08, 0.42, 0.11, 0.08, pebbleMid, 0.08)
  k.cyl(0.44, 1.08, 0.36, 0.12, 0.08, pebbleMid, 0.09)
  k.box(0.42, 1.10, -0.40, 0.28, 0.08, 0.16, sage, 0.12, 0, 0.45)
}

// 20. btlWaterproofTower (1×1, solid): 现代极简白铝厚外框+通长竖向磨砂柔光防水立柱灯
function btlWaterproofTower(k: Kit, lamp: Kit) {
  // Chunky weighted waterproof matte-white aluminum base (y = 0..0.28)
  k.box(0, 0, 0, 0.88, 0.16, 0.88, white)
  k.box(0, 0.16, 0, 0.68, 0.12, 0.68, chrome)

  // Four stout vertical white-aluminum structural corner rails (0.14 square)
  for (const sx of [-0.28, 0.28]) {
    for (const sz of [-0.28, 0.28]) {
      k.box(sx, 0.26, sz, 0.14, 2.34, 0.14, white)
    }
  }
  // Mid moisture-seal belt + chunky waterproof top cap (top y = 2.78)
  k.box(0, 1.38, 0, 0.74, 0.10, 0.74, chrome)
  k.box(0, 2.58, 0, 0.68, 0.08, 0.68, chrome)
  k.box(0, 2.66, 0, 0.74, 0.12, 0.74, white)

  // Plump full-height frosted vertical glowing diffuser column
  lamp.box(0, 0.28, 0, 0.48, 2.30, 0.48, coolSpaWhite)
}

// =============================================================================
// 5) Toilet Lighting (5)
// =============================================================================

// 21. tlSensorNightLight (1×1, wall): 低位贴墙圆润白色感应小夜灯（y=0.34~0.86，背板齐平 z=-0.86，带下方柔光扩散口）
function tlSensorNightLight(k: Kit, lamp: Kit) {
  // Low-mounted chunky rounded pebble-white sensor body flush at z = -0.86
  k.box(0, 0.48, -0.75, 0.56, 0.38, 0.22, white)
  cylZ(k, -0.28, 0.67, -0.75, 0.19, 0.18, white)
  cylZ(k, 0.28, 0.67, -0.75, 0.19, 0.18, white)

  // Chunky PIR motion sensor dome & blue standby indicator block
  cylZ(k, 0, 0.68, -0.63, 0.11, 0.06, silver)
  cylZ(k, 0, 0.68, -0.60, 0.07, 0.04, slate)
  k.box(0.20, 0.70, -0.63, 0.07, 0.07, 0.04, rgbBlue)

  // Plump downward glowing diffuser outlet (box y = 0.34..0.48, flush under the body)
  lamp.box(0, 0.34, -0.74, 0.54, 0.14, 0.18, softAmberNight)
  cylZ(lamp, -0.26, 0.42, -0.74, 0.08, 0.12, softAmberNight)
  cylZ(lamp, 0.26, 0.42, -0.74, 0.08, 0.12, softAmberNight)
}

// 22. tlCylWallLamp (1×1, wall): 哑光灰金属双头上下发光粗圆柱筒形壁灯（上下两端各露饱满暖光环）
function tlCylWallLamp(k: Kit, lamp: Kit) {
  // Chunky matte-grey wall mount block flush at z = -0.86
  k.box(0, 2.18, -0.79, 0.34, 0.44, 0.14, charcoal)
  k.box(0, 2.26, -0.66, 0.22, 0.28, 0.18, slate)

  // Stout vertical matte-grey metallic cylinder body
  k.cyl(0, 2.03, -0.50, 0.22, 0.74, slate)
  k.cyl(0, 2.16, -0.50, 0.235, 0.07, charcoal)
  k.cyl(0, 2.57, -0.50, 0.235, 0.07, charcoal)

  // Plump top & bottom warm glowing light cones
  lamp.cyl(0, 2.77, -0.50, 0.20, 0.16, warmGlow, 0.23)
  lamp.cyl(0, 1.87, -0.50, 0.23, 0.16, warmGlow, 0.20)
}

// 23. tlWoodBracketLamp (1×1, wall): 日式原木厚方形外框+嵌入式米白发光灯面壁灯
function tlWoodBracketLamp(k: Kit, lamp: Kit) {
  // Plump recessed glowing cream-white shoji light core
  lamp.box(0, 2.05, -0.68, 0.72, 0.70, 0.26, ricePaper)

  // Crisp chunky Japanese natural-oak square outer box frame flush at z = -0.86
  k.box(0, 1.92, -0.69, 0.96, 0.14, 0.34, oak)
  k.box(0, 2.74, -0.69, 0.96, 0.14, 0.34, oak)
  k.box(-0.41, 2.06, -0.69, 0.14, 0.68, 0.34, oakDark)
  k.box(0.41, 2.06, -0.69, 0.14, 0.68, 0.34, oakDark)

  // Chunky Japanese shoji wooden cross mullions across front face
  k.box(0, 2.36, -0.54, 0.72, 0.08, 0.06, oakLight)
  k.box(0, 2.06, -0.54, 0.08, 0.68, 0.06, oakLight)
}

// 24. tlSlimCornerLamp (1×1, solid): 占地紧凑的浅木与白瓷转角粗立柱灯（顶部暖光灯笼头）
function tlSlimCornerLamp(k: Kit, lamp: Kit) {
  // Compact chunky white porcelain pedestal base + stout pale-beech shaft (y = 0..1.94)
  k.cyl(0, 0, 0, 0.38, 0.14, oakLight, 0.36)
  k.cyl(0, 0.14, 0, 0.32, 0.48, porcelain, 0.24)
  k.cyl(0, 0.62, 0, 0.24, 0.10, oak, 0.16)
  k.cyl(0, 0.72, 0, 0.10, 1.22, beech)
  k.cyl(0, 1.32, 0, 0.14, 0.10, oakLight)

  // Compact chunky warm lantern head on top (top y = 2.78)
  k.box(0, 1.94, 0, 0.62, 0.10, 0.62, oak)
  lamp.cyl(0, 2.04, 0, 0.24, 0.54, warmShade)
  for (const sx of [-0.25, 0.25]) {
    for (const sz of [-0.25, 0.25]) {
      k.box(sx, 2.04, sz, 0.09, 0.54, 0.09, oakDark)
    }
  }
  k.box(0, 2.58, 0, 0.66, 0.10, 0.66, oak)
  k.cyl(0, 2.68, 0, 0.10, 0.10, porcelain, 0.06)
}

// 25. tlFrostedTubeWall (1×1, wall): 竖向拉丝镍厚夹扣+饱满磨砂发光玻璃灯管壁灯
function tlFrostedTubeWall(k: Kit, lamp: Kit) {
  // Twin chunky brushed-nickel circular wall mounts & gripping clamps flush at z = -0.86
  for (const my of [2.06, 2.66]) {
    cylZ(k, 0, my, -0.79, 0.20, 0.14, nickel)
    cylZ(k, 0, my, -0.66, 0.075, 0.20, steel)
    k.cyl(0, my - 0.08, -0.52, 0.165, 0.16, nickel)
  }

  // Plump vertical frosted glowing glass LED tube + chunky brushed-nickel end caps
  k.cyl(0, 1.72, -0.52, 0.155, 0.12, nickel)
  lamp.cyl(0, 1.84, -0.52, 0.14, 1.04, coolBathWhite)
  k.cyl(0, 2.88, -0.52, 0.155, 0.12, nickel)
}

// =============================================================================
// 6) Study Lighting (5)
// =============================================================================

// 26. slBankerFloorLamp (1×1, solid): 经典复古黄铜粗立柱+标志性祖母绿长方形银行家玻璃灯罩立灯
function slBankerFloorLamp(k: Kit, lamp: Kit) {
  // Heavy stepped antique brass round base & stout turned pole (y = 0..2.22)
  k.cyl(0, 0, 0, 0.48, 0.16, brassDark, 0.44)
  k.cyl(0, 0.16, 0, 0.34, 0.14, brass, 0.20)
  k.cyl(0, 0.30, 0, 0.105, 1.92, brass, 0.095)
  k.cyl(0, 1.24, 0, 0.145, 0.12, brassDark)
  k.cyl(0, 2.16, 0, 0.14, 0.12, gold)

  // Sturdy brass fork arms & chunky gold pull-handle
  k.box(0, 2.24, -0.02, 1.06, 0.12, 0.12, brass)
  for (const sx of [-0.48, 0.48]) {
    k.box(sx, 2.24, 0.02, 0.12, 0.28, 0.12, brassDark)
    cylX(k, sx + (sx < 0 ? -0.05 : 0.05), 2.44, 0.04, 0.09, 0.10, gold)
  }
  k.cyl(0.22, 1.94, 0.08, 0.04, 0.32, brass)
  k.cyl(0.22, 1.86, 0.08, 0.075, 0.09, gold)

  // Signature emerald-green rectangular cased-glass banker's shade tilted forward (top y ≈ 2.78)
  const tilt = 0.20
  k.box(0, 2.34, 0.02, 0.96, 0.28, 0.46, emerald, 0, tilt)
  k.box(0, 2.58, -0.02, 0.88, 0.14, 0.32, enamelGreen, 0, tilt)
  // Plump glowing cased-white underside & luminous emerald front glass face
  lamp.box(0, 2.20, 0.08, 0.84, 0.18, 0.36, warmGlow, 0, tilt)
  lamp.box(0, 2.34, 0.22, 0.88, 0.22, 0.10, emeraldGlow, 0, tilt)
}

// 27. slArchitectSwing (1×1, wall): 哑光炭黑双段折叠机械粗长臂壁灯+工业锥形护眼灯头
function slArchitectSwing(k: Kit, lamp: Kit) {
  // Chunky matte-charcoal wall bracket flush at z = -0.86
  k.box(0, 2.02, -0.78, 0.34, 0.56, 0.16, charcoal)
  k.box(0, 2.20, -0.64, 0.22, 0.24, 0.18, ebony)

  // Chunky twin-rail lower articulated arm (0.10 thick) + brass elbow drum
  seg(k, -0.08, 2.32, -0.62, -0.08, 2.86, -0.34, 0.10, charcoal, 0.10, 0.04)
  seg(k, 0.08, 2.32, -0.62, 0.08, 2.86, -0.34, 0.10, charcoal, 0.10, 0.04)
  cylX(k, 0, 2.86, -0.34, 0.10, 0.28, brass)

  // Sturdy upper folding arm (0.12 thick) + brass swivel joint
  seg(k, 0, 2.86, -0.34, 0, 2.56, -0.04, 0.12, ebony, 0.12, 0.05)
  cylX(k, 0, 2.56, -0.04, 0.09, 0.22, brass)

  // Chunky industrial conical task lamp head & plump glowing eye-care diffuser
  k.cyl(0, 2.40, -0.04, 0.15, 0.18, charcoal, 0.12)
  k.cyl(0, 2.12, -0.04, 0.36, 0.30, ebony, 0.16)
  lamp.cyl(0, 2.04, -0.04, 0.31, 0.11, taskWhite, 0.26)
  brickOrb(lamp, 0, 2.04, -0.04, 0.13, warmBulb)
}

// 28. slReadingColumn (1×1, solid): 现代深灰双光源阅读落地灯（顶部向上大盘灯+中部侧伸可调小阅读灯）
function slReadingColumn(k: Kit, lamp: Kit) {
  // Chunky dark-grey stepped disc base & stout main column (y = 0..2.58)
  k.cyl(0, 0, 0, 0.50, 0.16, ebony, 0.48)
  k.cyl(0, 0.16, 0, 0.32, 0.12, charcoal, 0.24)
  k.cyl(0, 0.26, 0, 0.10, 2.32, charcoal)

  // Upper wide chunky saucer torchiere dish shining upward (top y = 2.92)
  k.cyl(0, 2.56, 0, 0.22, 0.20, slate, 0.60)
  k.cyl(0, 2.76, 0, 0.62, 0.08, charcoal, 0.62)
  lamp.cyl(0, 2.78, 0, 0.54, 0.14, warmGlow, 0.48)

  // Mid-height chunky articulated side reading arm + secondary adjustable task head
  k.cyl(0, 1.66, 0, 0.145, 0.16, steel)
  polyline(
    k,
    [
      [0.08, 1.74, 0],
      [0.34, 1.92, 0.12],
      [0.58, 1.88, 0.22],
    ],
    0.10,
    slate,
  )
  k.cyl(0.58, 1.66, 0.22, 0.22, 0.22, charcoal, 0.12)
  lamp.cyl(0.58, 1.56, 0.22, 0.19, 0.12, taskWhite, 0.17)
}

// 29. slPictureGalleryLight (2×1, wall): 宽幅黄铜画廊射灯条（双粗弯臂+厚实金属灯筒向下打光）
function slPictureGalleryLight(k: Kit, lamp: Kit) {
  // Twin chunky antique-brass wall backplates flush at z = -0.86 (high gallery mount y = 2.52..2.98)
  for (const sx of [-0.92, 0.92]) {
    k.box(sx, 2.52, -0.79, 0.34, 0.40, 0.14, brass)
    k.box(sx, 2.58, -0.70, 0.22, 0.28, 0.08, gold)
    // Sturdy arched projecting brass arms (0.11 thick)
    polyline(
      k,
      [
        [sx, 2.76, -0.70],
        [sx, 2.94, -0.54],
        [sx, 2.92, -0.34],
        [sx, 2.80, -0.28],
      ],
      0.11,
      brass,
    )
  }

  // Stout wide cylindrical brass gallery light bar casting plump downward warm glow
  cylX(k, 0, 2.76, -0.28, 0.14, 3.10, brass)
  cylX(k, -1.58, 2.76, -0.28, 0.155, 0.12, gold)
  cylX(k, 1.58, 2.76, -0.28, 0.155, 0.12, gold)
  lamp.box(0, 2.54, -0.28, 2.94, 0.16, 0.20, galleryWarm)
}

// 30. slSmartRingFloor (1×1, solid): 现代极简银白大圆环悬浮感立式护眼灯（厚实多段积木拼接发光灯环）
function slSmartRingFloor(k: Kit, lamp: Kit) {
  // Chunky matte-silver stepped round base & stout stem with touch dimmer block (y = 0..1.58)
  k.cyl(0, 0, 0, 0.50, 0.16, silver, 0.46)
  k.cyl(0, 0.16, 0, 0.34, 0.12, chrome, 0.24)
  k.cyl(0, 0.26, 0, 0.10, 1.32, silver)
  k.box(0, 1.18, 0.09, 0.14, 0.24, 0.08, white)
  lamp.box(0, 1.24, 0.12, 0.08, 0.10, 0.04, coolSpaWhite)
  k.box(0, 1.50, 0, 0.30, 0.14, 0.18, chrome)

  // Large chunky floating halo eye-care ring built from 12 thick mitered segments (top y = 2.94)
  const cy = 2.22
  const rOut = 0.66
  const rIn = 0.54
  const segs = 12
  for (let i = 0; i < segs; i++) {
    const a1 = (i * PI * 2) / segs
    const a2 = ((i + 1) * PI * 2) / segs
    // Outer chunky white aluminum halo ring
    seg(k, cos(a1) * rOut, cy + sin(a1) * rOut, 0, cos(a2) * rOut, cy + sin(a2) * rOut, 0, 0.12, white, 0.16, 0.06)
    // Inner plump glowing smart eye-care LED ring
    seg(lamp, cos(a1) * rIn, cy + sin(a1) * rIn, 0, cos(a2) * rIn, cy + sin(a2) * rIn, 0, 0.11, taskWhite, 0.14, 0.06)
  }
}

// =============================================================================
// 7) Hobby Room Lighting (5)
// =============================================================================

// 31. hlStudioSoftbox (1×1, solid): 黑色粗三脚灯架+倾斜大方形摄影柔光箱（黑色外罩+明亮正白发光柔光面）
function hlStudioSoftbox(k: Kit, lamp: Kit) {
  // Sturdy matte-black aluminum studio tripod stand (legs 0.12 thick, column r = 0.10)
  for (let i = 0; i < 3; i++) {
    const a = (i * PI * 2) / 3 + PI / 6
    const fx = cos(a) * 0.68
    const fz = sin(a) * 0.68
    seg(k, fx, 0, fz, 0, 0.82, 0, 0.12, ebony, 0.12, 0.04)
    seg(k, fx * 0.52, 0.38, fz * 0.52, 0, 0.34, 0, 0.085, charcoal, 0.085, 0.03)
  }
  k.cyl(0, 0.28, 0, 0.14, 0.14, charcoal)
  k.cyl(0, 0.74, 0, 0.15, 0.16, charcoal)
  k.cyl(0, 0.36, 0, 0.10, 1.76, ebony)
  k.cyl(0, 1.48, 0, 0.145, 0.14, slate)

  // Chunky tilted large square photography softbox hood + bright pure-white glowing diffuser face (top y ≈ 2.94)
  const tilt = 0.20
  k.box(0, 2.18, -0.24, 0.48, 0.48, 0.28, charcoal, 0, tilt)
  k.box(0, 1.98, -0.02, 0.80, 0.80, 0.28, ebony, 0, tilt)
  k.box(0, 1.78, 0.18, 1.14, 1.14, 0.20, ebony, 0, tilt)
  // Plump bright pure-white studio softbox front diffuser
  lamp.box(0, 1.84, 0.28, 1.00, 1.00, 0.12, studioWhite, 0, tilt)
}

// 32. hlNeonWallBar (2×1, wall): 深色亚克力厚背板+酷炫青蓝与洋红双色交错粗霓虹灯管壁灯
function hlNeonWallBar(k: Kit, lamp: Kit) {
  // Chunky dark acrylic wall backing flush at z = -0.86 with 4 stout chrome corner standoffs
  k.box(0, 1.90, -0.79, 3.44, 0.98, 0.14, ebony)
  k.box(0, 1.98, -0.71, 3.24, 0.82, 0.06, charcoal)
  for (const sx of [-1.54, 1.54]) {
    for (const sy of [2.06, 2.72]) {
      cylZ(k, sx, sy, -0.68, 0.08, 0.14, chrome)
    }
  }

  // Bold intertwined cyberpunk electric-cyan & hot-magenta neon tubes (0.13 thick)
  // Electric cyan track: upper-left -> diagonal wave -> lower-right
  polyline(
    lamp,
    [
      [-1.46, 2.66, -0.60],
      [-0.44, 2.66, -0.60],
      [0.16, 2.12, -0.60],
      [1.46, 2.12, -0.60],
    ],
    0.13,
    neonCyan,
  )
  // Hot magenta track: lower-left -> counter diagonal wave -> upper-right
  polyline(
    lamp,
    [
      [-1.46, 2.12, -0.52],
      [-0.20, 2.12, -0.52],
      [0.40, 2.66, -0.52],
      [1.46, 2.66, -0.52],
    ],
    0.13,
    neonMagenta,
  )

  // Chunky dark mounting clips holding neon tubes off the acrylic board
  for (const [cx, cy] of [[-1.12, 2.66], [1.12, 2.12], [-1.12, 2.12], [1.12, 2.66]]) {
    k.box(cx, cy - 0.05, -0.66, 0.11, 0.11, 0.14, slate)
  }
}

// 33. hlRgbCornerPole (1×1, solid): 黑色厚三角稳固底座+竖直炫彩三段（洋红/电光蓝/青绿）发光氛围灯柱
function hlRgbCornerPole(k: Kit, lamp: Kit) {
  // Chunky matte-black 3-point triangular base (y = 0..0.22)
  k.cyl(0, 0, 0, 0.24, 0.22, ebony)
  for (let i = 0; i < 3; i++) {
    const a = (i * PI * 2) / 3 + PI / 2
    k.box(cos(a) * 0.30, 0, sin(a) * 0.30, 0.18, 0.18, 0.62, ebony, 0, 0, -a + PI / 2)
  }

  // Stout matte-black rear aluminum housing spine + chunky top cap (top y = 2.90)
  k.box(0, 0.20, -0.08, 0.22, 2.62, 0.16, charcoal)
  k.box(0, 2.78, 0, 0.26, 0.12, 0.30, ebony)

  // Three bold vibrant stacked RGB ambient LED blocks (magenta / electric blue / cyan-teal)
  lamp.box(0, 0.24, 0.05, 0.20, 0.78, 0.18, rgbMagenta)
  k.box(0, 1.02, 0.01, 0.24, 0.08, 0.24, ebony)
  lamp.box(0, 1.10, 0.05, 0.20, 0.78, 0.18, rgbBlue)
  k.box(0, 1.88, 0.01, 0.24, 0.08, 0.24, ebony)
  lamp.box(0, 1.96, 0.05, 0.20, 0.82, 0.18, rgbTeal)
}

// 34. hlStageSpotlight (1×1, solid): 金属可调粗三脚架+经典舞台桶形聚光灯头+遮光四叶挡板+亮眼发光透镜
function hlStageSpotlight(k: Kit, lamp: Kit) {
  // Rugged chunky metallic adjustable studio tripod (legs 0.12 thick, column r = 0.10)
  for (let i = 0; i < 3; i++) {
    const a = (i * PI * 2) / 3 + PI / 6
    const fx = cos(a) * 0.66
    const fz = sin(a) * 0.66
    seg(k, fx, 0.08, fz, 0, 0.80, 0, 0.12, steel, 0.12, 0.04)
    k.cyl(fx, 0, fz, 0.09, 0.10, ebony)
  }
  k.cyl(0, 0.72, 0, 0.16, 0.16, charcoal)
  k.cyl(0, 0.80, 0, 0.105, 0.70, charcoal)
  k.cyl(0, 1.44, 0, 0.145, 0.14, ebony)
  k.cyl(0, 1.54, 0, 0.095, 0.54, chrome)

  // Chunky U-shaped yoke bracket + classic cylindrical matte-black stage spotlight barrel
  k.box(0, 2.06, 0, 0.84, 0.12, 0.14, charcoal)
  for (const sx of [-0.38, 0.38]) {
    k.box(sx, 2.06, 0, 0.12, 0.44, 0.14, charcoal)
    cylX(k, sx + (sx < 0 ? -0.07 : 0.07), 2.46, 0, 0.09, 0.10, chrome)
  }
  // Barrel centered at (0, 2.46, -0.04) oriented toward +Z
  cylZ(k, 0, 2.46, -0.04, 0.30, 0.76, ebony)
  // Rear chunky cooling vent fins & steel bezel ring
  for (const fx of [-0.14, 0, 0.14]) {
    k.box(fx, 2.28, -0.44, 0.07, 0.36, 0.10, slate)
  }
  cylZ(k, 0, 2.46, 0.34, 0.32, 0.10, steel)

  // Plump bright glowing Fresnel spotlight lens
  cylZ(lamp, 0, 2.46, 0.39, 0.26, 0.10, warmBulb)

  // Four bold flared black barn-door light-shaping flaps around front lens (top y ≈ 2.88)
  k.box(0, 2.74, 0.50, 0.50, 0.08, 0.32, charcoal, 0, -0.44)
  k.box(0, 2.10, 0.50, 0.50, 0.08, 0.32, charcoal, 0, 0.44)
  k.box(-0.34, 2.22, 0.50, 0.08, 0.48, 0.32, charcoal, 0, 0, -0.44)
  k.box(0.34, 2.22, 0.50, 0.08, 0.48, 0.32, charcoal, 0, 0, 0.44)
}

// 35. hlLavaAmbientLamp (1×1, solid): 复古圆台边几+流线锥形金属底座与顶盖+暖橙洋红发光熔岩玻璃柱
function hlLavaAmbientLamp(k: Kit, lamp: Kit) {
  // Chunky retro round pedestal side table (y = 0..1.10)
  k.cyl(0, 0, 0, 0.48, 0.14, chrome, 0.38)
  k.cyl(0, 0.14, 0, 0.14, 0.80, chrome, 0.12)
  k.cyl(0, 0.94, 0, 0.58, 0.12, walnut)
  k.cyl(0, 1.06, 0, 0.54, 0.04, oakLight)

  // Chunky hourglass conical metallic lava-lamp base (y = 1.10..1.42)
  k.cyl(0, 1.10, 0, 0.30, 0.18, chrome, 0.18)
  k.cyl(0, 1.28, 0, 0.18, 0.14, silver, 0.26)

  // Plump tapered glowing lava glass column with chunky warm-orange & magenta brick-style lava blobs
  lamp.cyl(0, 1.42, 0, 0.25, 0.28, lavaPink, 0.22)
  lamp.cyl(0, 1.70, 0, 0.22, 0.28, lavaOrange, 0.17)
  brickOrb(lamp, -0.06, 1.54, 0.08, 0.15, lavaOrange)
  brickOrb(lamp, 0.07, 1.76, 0.06, 0.13, lavaPink)
  brickOrb(lamp, -0.02, 1.90, 0.05, 0.10, lavaOrange)

  // Chunky tapered chrome rocket top cap (y = 1.98..2.24)
  k.cyl(0, 1.98, 0, 0.18, 0.18, chrome, 0.10)
  k.cyl(0, 2.16, 0, 0.10, 0.08, silver, 0.06)
}

// =============================================================================
// 8) Ceiling Flush Lights (14 — 2 per room category, flush at y = 4.20)
// =============================================================================

// 36. klFlushPanelCeiling (2×1, ceiling): 厨房银白厚铝框平板吸顶灯（宽幅嵌入式洁白发光板面+倒角厚银框）
function klFlushPanelCeiling(k: Kit, lamp: Kit) {
  // Chunky ceiling mounting pad & side rails flush at y = 4.20
  k.box(0, 4.06, 0, 1.10, 0.14, 0.64, steel)
  for (const sx of [-1.16, 1.16]) {
    k.box(sx, 4.08, 0, 0.24, 0.12, 1.24, nickel)
  }

  // Plump oil-resistant pure-white LED glowing diffuser panel (y = 3.72..4.06)
  lamp.box(0, 3.78, 0, 3.16, 0.28, 1.24, coolPanelWhite)
  lamp.box(0, 3.72, 0, 2.94, 0.10, 1.04, studioWhite)

  // Chunky beveled silver-white aluminum perimeter frame
  k.box(0, 3.84, -0.72, 3.56, 0.28, 0.20, silver)
  k.box(0, 3.84, 0.72, 3.56, 0.28, 0.20, silver)
  k.box(-1.68, 3.84, 0, 0.20, 0.28, 1.24, silver)
  k.box(1.68, 3.84, 0, 0.20, 0.28, 1.24, silver)

  // Bright chrome inner trim & chunky corner reinforcement blocks
  k.box(0, 3.82, -0.62, 3.24, 0.10, 0.08, chrome)
  k.box(0, 3.82, 0.62, 3.24, 0.10, 0.08, chrome)
  k.box(-1.58, 3.82, 0, 0.08, 0.10, 1.18, chrome)
  k.box(1.58, 3.82, 0, 0.08, 0.10, 1.18, chrome)
  for (const sx of [-1.68, 1.68]) {
    for (const sz of [-0.72, 0.72]) {
      k.box(sx, 3.82, sz, 0.24, 0.32, 0.24, nickel)
    }
  }
}

// 37. klTrackSpotCeiling (2×1, ceiling): 厨房哑光黑粗导轨吸顶灯（4 个略微错角可调粗圆柱射灯头，各带饱满发光暖白灯口）
function klTrackSpotCeiling(k: Kit, lamp: Kit) {
  // Chunky ceiling canopy pad & stout matte-black H-track beam flush at y = 4.20
  k.box(0, 4.06, 0, 1.12, 0.14, 0.56, ebony)
  k.box(0, 3.92, 0, 3.56, 0.20, 0.28, ebony)
  k.box(0, 3.98, -0.14, 3.44, 0.07, 0.06, brass)
  k.box(0, 3.98, 0.14, 3.44, 0.07, 0.06, brass)
  for (const ex of [-1.78, 1.78]) {
    k.box(ex, 3.90, 0, 0.14, 0.24, 0.32, charcoal)
  }

  // Four staggered adjustable chunky cylindrical spotlight heads with warm-white glowing lenses
  const spots: ReadonlyArray<readonly [number, number, number]> = [
    [-1.24, -0.32, 0.14],
    [-0.42, 0.30, -0.10],
    [0.42, -0.30, 0.10],
    [1.24, 0.32, -0.14],
  ]
  for (const [sx, rx, rz] of spots) {
    // Chunky track adapter block & stout brass swivel stem
    k.box(sx, 3.84, 0, 0.22, 0.12, 0.22, charcoal)
    k.cyl(sx, 3.75, 0, 0.08, 0.12, brass)

    // Tilted chunky cylindrical barrel centered at (sx, 3.71, 0)
    const cy = 3.71
    const h = 0.30
    const ax = sin(rz)
    const ay = -cos(rz) * cos(rx)
    const az = -cos(rz) * sin(rx)

    k.cyl(sx, cy - h / 2, 0, 0.20, h, ebony, 0.185, rz, rx)
    // Rear cooling collar on upper end of barrel
    const tx = sx - ax * 0.14
    const ty = cy - ay * 0.14
    const tz = -az * 0.14
    k.cyl(tx, ty - 0.04, tz, 0.17, 0.08, charcoal, 0.15, rz, rx)
    // Chunky brass front bezel ring at mouth
    const bx = sx + ax * 0.13
    const by = cy + ay * 0.13
    const bz = az * 0.13
    k.cyl(bx, by - 0.04, bz, 0.215, 0.08, brass, 0.205, rz, rx)
    // Plump glowing warm-white lens & chunky brick-style bulb core (bottom y ≈ 3.45)
    const lx = sx + ax * 0.16
    const ly = cy + ay * 0.16
    const lz = az * 0.16
    lamp.cyl(lx, ly - 0.04, lz, 0.18, 0.08, warmMilk, 0.17, rz, rx)
    brickOrb(lamp, sx + ax * 0.17, cy + ay * 0.17, az * 0.17, 0.10, warmBulb)
  }
}

// 38. blCloudFlushCeiling (2×2, ceiling): 卧室童趣温馨云朵吸顶灯（厚实多圆块叠加奶油白云朵轮廓灯体+柔暖发光云层+金边点缀）
function blCloudFlushCeiling(k: Kit, lamp: Kit) {
  // Chunky ceiling mount hub flush at y = 4.20
  k.cyl(0, 4.06, 0, 0.72, 0.14, cream, 0.68)

  // Overlapping puffy chunky cloud lobes: [x, z, radius, housing height]
  // Overlapping housings differ by 0.02 in height, so their tops never share a plane
  const lobes: ReadonlyArray<readonly [number, number, number, number]> = [
    [0.0, 0.04, 0.90, 0.22],
    [-0.82, 0.14, 0.70, 0.20],
    [0.84, 0.12, 0.68, 0.20],
    [-0.46, -0.52, 0.64, 0.18],
    [0.48, -0.48, 0.66, 0.16],
    [0.02, 0.56, 0.58, 0.18],
  ]
  for (const [lx, lz, r, h] of lobes) {
    // Chunky cream-ivory contoured outer cloud housing shell (y = 3.96..4.18 at the middle lobe)
    k.cyl(lx, 3.96, lz, r + 0.08, h, ivory, r + 0.04)
    // Bold brushed-gold perimeter rim tracing the cloud silhouette
    k.cyl(lx, 3.88, lz, r + 0.10, 0.10, gold, r + 0.10)
    // Plump warm glowing cloud diffuser body (y = 3.68..3.96)
    lamp.cyl(lx, 3.68, lz, r * 0.94, 0.28, cloudCream, r)
  }

  // Chunky golden 4-point star charms inlaid beneath the cloud
  for (const [sx, sz, s] of [
    [-0.64, 0.42, 0.26],
    [0.58, -0.28, 0.24],
    [0.14, 0.12, 0.30],
  ]) {
    k.box(sx, 3.62, sz, s, 0.08, s * 0.34, gold)
    k.box(sx, 3.62, sz, s * 0.34, 0.08, s, gold)
  }
}

// 39. blStarryRingCeiling (2×2, ceiling): 卧室积木风格双环星空吸顶灯（粗壮吸顶盘与吊柱+圆角积木拼搭亮金双环+饱满发光乳白环体）
function blStarryRingCeiling(k: Kit, lamp: Kit) {
  // Chunky stepped brick-style gold ceiling canopy flush at y = 4.20
  k.cyl(0, 4.08, 0, 0.56, 0.12, gold, 0.58)
  k.cyl(0, 3.96, 0, 0.44, 0.12, brass, 0.48)
  lamp.cyl(0, 3.84, 0, 0.28, 0.12, warmMilk, 0.30)
  // Chunky 4-point gold star emblem beneath canopy
  k.box(0, 3.78, 0, 0.36, 0.08, 0.10, gold)
  k.box(0, 3.78, 0, 0.10, 0.08, 0.36, gold)

  // Sturdy horizontal ceiling beams & thick vertical drop pillars for the outer ring
  const outerCx = -0.14
  const outerCz = -0.06
  const outerR = 1.38
  for (let i = 0; i < 3; i++) {
    const a = (i * PI * 2) / 3 + PI / 4
    const ax = outerCx + cos(a) * outerR
    const az = outerCz + sin(a) * outerR
    seg(k, 0, 4.10, 0, ax, 4.10, az, 0.14, brass, 0.12, 0.06)
    k.cyl(ax, 4.12, az, 0.12, 0.08, brass)
    k.cyl(ax, 3.84, az, 0.09, 0.30, gold)
    // Bright starlight orb seated below each outer drop pillar
    sphere(lamp, ax, 3.64, az, 0.12, warmBulb)
  }

  // Sturdy horizontal ceiling beams & thick vertical drop pillars for the eccentric inner ring
  const innerCx = 0.46
  const innerCz = 0.36
  const innerR = 0.78
  for (const a of [0.25, 2.35, 4.45]) {
    const px = innerCx + cos(a) * innerR
    const pz = innerCz + sin(a) * innerR
    seg(k, 0, 4.08, 0, px, 4.08, pz, 0.12, brassDark, 0.10, 0.04)
    k.cyl(px, 4.12, pz, 0.11, 0.06, gold)
    k.cyl(px, 3.64, pz, 0.085, 0.48, brass)
  }
  // Central constellation pendant orb inside inner ring on a thick gold stem
  seg(k, 0, 4.10, 0, innerCx, 4.10, innerCz, 0.12, brass, 0.10, 0.04)
  k.cyl(innerCx, 4.10, innerCz, 0.11, 0.08, brass)
  k.cyl(innerCx, 3.64, innerCz, 0.075, 0.48, gold)
  sphere(lamp, innerCx, 3.54, innerCz, 0.14, warmBulb)

  // Large outer ring built from 12 chunky rounded brick-style gold blocks + plump glowing inner ring
  const outerSegs = 12
  for (let i = 0; i < outerSegs; i++) {
    const a = (i * PI * 2) / outerSegs
    const ry = PI / 2 - a
    // Brass bricks sit 0.02 above the gold ones so the overlapping corners never share a plane
    const isGold = i % 2 === 0
    k.box(outerCx + cos(a) * outerR, isGold ? 3.74 : 3.76, outerCz + sin(a) * outerR, 0.72, 0.20, 0.18, isGold ? gold : brass, 0, 0, ry)
    lamp.box(outerCx + cos(a) * 1.24, 3.68, outerCz + sin(a) * 1.24, 0.66, 0.20, 0.18, warmMilk, 0, 0, ry)
  }

  // Eccentric inner ring built from 8 chunky rounded brick-style gold blocks + plump glowing inner ring
  const innerSegs = 8
  for (let i = 0; i < innerSegs; i++) {
    const a = (i * PI * 2) / innerSegs + PI / 8
    const ry = PI / 2 - a
    k.box(innerCx + cos(a) * innerR, 3.56, innerCz + sin(a) * innerR, 0.62, 0.18, 0.16, gold, 0, 0, ry)
    lamp.box(innerCx + cos(a) * 0.66, 3.50, innerCz + sin(a) * 0.66, 0.54, 0.18, 0.16, warmGlow, 0, 0, ry)
  }
}

// 40. llCrystalFlushCeiling (2×2, ceiling): 客厅轻奢三层阶梯水晶吸顶灯（鎏金厚圆盘底座+同心错落积木水晶棱柱圈+璀璨发光芯）
function llCrystalFlushCeiling(k: Kit, lamp: Kit) {
  // Chunky gilded circular ceiling canopy & brick-built crown frame flush at y = 4.20
  k.cyl(0, 4.04, 0, 0.68, 0.16, gold, 0.64)
  for (let i = 0; i < 6; i++) {
    const a = (i * PI) / 3
    seg(k, cos(a) * 0.56, 4.10, sin(a) * 0.56, cos(a) * 1.44, 4.10, sin(a) * 1.44, 0.14, brass, 0.12, 0.04)
  }
  const crownSegs = 12
  for (let i = 0; i < crownSegs; i++) {
    const a = (i * PI * 2) / crownSegs
    const ry = PI / 2 - a
    k.box(cos(a) * 1.44, 4.02, sin(a) * 1.44, 0.74, 0.18, 0.18, i % 2 === 0 ? gold : brass, 0, 0, ry)
  }

  // Brilliant tiered plump glowing crystal core
  lamp.cyl(0, 3.88, 0, 1.12, 0.20, warmCrystal, 1.24)
  lamp.cyl(0, 3.72, 0, 0.74, 0.18, crystalIce, 0.86)
  lamp.cyl(0, 3.58, 0, 0.38, 0.16, warmCrystal, 0.48)

  // Tier 1 (outer): chunky gold ring + 16 alternating ice-blue / warm-white brick-style crystal prisms
  ring(k, 0, 4.00, 0, 1.32, 12, 0.10, 0.10, gold)
  for (let i = 0; i < 16; i++) {
    const a = (i * PI * 2) / 16
    const h = i % 2 === 0 ? 0.26 : 0.22
    lamp.box(cos(a) * 1.30, 4.02 - h, sin(a) * 1.30, 0.15, h, 0.15, i % 2 === 0 ? crystalIce : warmCrystal, 0, 0, a + PI / 4)
  }

  // Tier 2 (middle): chunky gold ring + 12 cascading crystal prisms
  ring(k, 0, 3.86, 0, 0.90, 12, 0.10, 0.09, gold)
  for (let i = 0; i < 12; i++) {
    const a = (i * PI * 2) / 12 + PI / 12
    const h = i % 2 === 0 ? 0.26 : 0.22
    lamp.box(cos(a) * 0.88, 3.88 - h, sin(a) * 0.88, 0.15, h, 0.15, i % 2 === 0 ? warmCrystal : crystalIce, 0, 0, a + PI / 4)
  }

  // Tier 3 (inner): chunky gold ring + 8 deep crystal prisms + sparkling center drop finial (bottom y = 3.46)
  ring(k, 0, 3.72, 0, 0.50, 8, 0.10, 0.09, gold)
  for (let i = 0; i < 8; i++) {
    const a = (i * PI * 2) / 8
    const h = i % 2 === 0 ? 0.24 : 0.20
    lamp.box(cos(a) * 0.48, 3.74 - h, sin(a) * 0.48, 0.14, h, 0.14, i % 2 === 0 ? crystalIce : warmCrystal, 0, 0, a + PI / 4)
  }
  k.cyl(0, 3.60, 0, 0.14, 0.08, gold, 0.10)
  brickOrb(lamp, 0, 3.56, 0, 0.11, crystalIce)
}

// 41. llMolecularCeiling (2×2, ceiling): 客厅北欧轻奢魔豆分子吸顶灯（中心黑金厚圆盘+辐射 6 根粗壮黄铜支臂+末端 6 颗奶白积木发光球泡）
function llMolecularCeiling(k: Kit, lamp: Kit) {
  // Chunky matte-black & gold stepped ceiling disc flush at y = 4.20
  k.cyl(0, 4.04, 0, 0.56, 0.16, ebony, 0.54)
  k.cyl(0, 3.94, 0, 0.44, 0.10, gold, 0.46)

  // Stout central brass drop pillar & chunky matte-black molecular hub
  k.cyl(0, 3.74, 0, 0.11, 0.24, brass)
  brickOrb(k, 0, 3.74, 0, 0.22, ebony)
  k.cyl(0, 3.90, 0, 0.14, 0.06, gold)
  k.cyl(0, 3.52, 0, 0.13, 0.06, gold)

  // 6 radiating sturdy brushed-brass arms (0.11 thick) with plump milk-white brick-style glass globe bulbs
  for (let i = 0; i < 6; i++) {
    const a = (i * PI) / 3 + PI / 6
    const even = i % 2 === 0
    const len = even ? 1.28 : 1.04
    const tipY = even ? 3.74 : 3.82
    const gx = cos(a) * len
    const gz = sin(a) * len

    // Sturdy brass branch arm + decorative mid-arm matte-black collar
    seg(k, cos(a) * 0.16, 3.74, sin(a) * 0.16, gx, tipY, gz, 0.11, brass, 0.11, 0.04)
    const mx = cos(a) * (len * 0.52)
    const mz = sin(a) * (len * 0.52)
    const my = 3.74 + (tipY - 3.74) * 0.52
    k.cyl(mx, my - 0.08, mz, 0.11, 0.16, ebony)

    // Chunky gold bulb socket cup & plump glowing milk-glass brick-style orb (bottom y = 3.46)
    const sx = cos(a) * (len - 0.22)
    const sz = sin(a) * (len - 0.22)
    k.cyl(sx, tipY - 0.09, sz, 0.13, 0.18, gold)
    brickOrb(lamp, gx, tipY, gz, 0.28, warmMilk)
  }
}

// 42. btlHeaterPanelCeiling (2×1, ceiling): 浴室多功能集成暖风浴霸吸顶灯（厚白铝方框+大型洁白 LED 照明面+暖风出风口与温控指示条）
function btlHeaterPanelCeiling(k: Kit, lamp: Kit) {
  // Chunky recessed ceiling flange flush at y = 4.20
  k.box(0, 4.08, -0.71, 3.48, 0.12, 0.18, nickel)
  k.box(0, 4.08, 0.71, 3.48, 0.12, 0.18, nickel)
  k.box(-1.66, 4.08, 0, 0.18, 0.12, 1.26, nickel)
  k.box(1.66, 4.08, 0, 0.18, 0.12, 1.26, nickel)
  k.box(0.44, 4.08, 0, 0.12, 0.12, 1.24, steel)

  // Chunky matte-white aluminum integrated outer perimeter frame (y = 3.86..4.14)
  k.box(0, 3.86, -0.72, 3.56, 0.28, 0.18, white)
  k.box(0, 3.86, 0.72, 3.56, 0.28, 0.18, white)
  k.box(-1.69, 3.86, 0, 0.18, 0.28, 1.26, white)
  k.box(1.69, 3.86, 0, 0.18, 0.28, 1.26, white)
  // Sturdy metallic partition bar between lighting panel & warm-air heater module
  k.box(0.44, 3.82, 0, 0.16, 0.30, 1.32, silver)

  // Left side: huge plump pure-white waterproof LED lighting panel
  lamp.box(-0.62, 3.80, 0, 1.98, 0.28, 1.28, pureBathLight)
  lamp.box(-0.62, 3.74, 0, 1.84, 0.08, 1.14, studioWhite)

  // Right side: warm-air exhaust louver grille & digital temperature indicator bar
  k.box(1.06, 3.88, 0.14, 1.06, 0.22, 0.94, charcoal)
  // Warm amber PTC heater element glow visible behind chunky louvers
  lamp.box(1.06, 3.88, 0.14, 0.88, 0.16, 0.76, heaterAmber)
  // Parallel chunky white louver slats
  for (let i = -2; i <= 2; i++) {
    const lz = 0.14 + i * 0.18
    k.box(1.06, 3.82, lz, 1.04, 0.08, 0.08, white)
  }
  // Bold dark temperature-control display bar with dual-color glowing indicators
  k.box(1.06, 3.84, -0.50, 1.06, 0.26, 0.24, ebony)
  lamp.box(0.80, 3.80, -0.50, 0.30, 0.28, 0.12, neonCyan)
  lamp.box(1.28, 3.80, -0.50, 0.30, 0.28, 0.12, heaterAmber)
}

// 43. btlMistRoundCeiling (1×1, ceiling): 浴室简约防雾圆盘吸顶灯（拉丝银防水厚密封环+饱满微拱乳白发光圆罩）
function btlMistRoundCeiling(k: Kit, lamp: Kit) {
  // Chunky waterproof ceiling mounting gasket cylinder flush at y = 4.20
  k.cyl(0, 4.08, 0, 0.72, 0.12, steel, 0.70)

  // Chunky 12-brick brushed-silver waterproof perimeter sealing collar
  const segs = 12
  for (let i = 0; i < segs; i++) {
    const a = (i * PI * 2) / segs
    const ry = PI / 2 - a
    // Silver bricks sit 0.02 above the nickel ones so the overlapping corners never share a plane
    const isNickel = i % 2 === 0
    k.box(cos(a) * 0.76, isNickel ? 3.92 : 3.94, sin(a) * 0.76, 0.42, 0.20, 0.14, isNickel ? nickel : silver, 0, 0, ry)
  }
  k.cyl(0, 3.90, 0, 0.78, 0.06, chrome, 0.78)

  // Plump stepped arched frosted milk-white glowing circular diffuser (y = 3.66..4.08)
  lamp.cyl(0, 3.82, 0, 0.72, 0.26, coolBathWhite, 0.70)
  lamp.cyl(0, 3.72, 0, 0.60, 0.12, pureBathLight, 0.72)
  lamp.cyl(0, 3.66, 0, 0.40, 0.08, pureBathLight, 0.60)
}

// 44. tlMiniDomeCeiling (1×1, ceiling): 厕所极简小圆顶吸顶灯（紧凑哑白厚圆座+饱满阶梯半球发光灯罩）
function tlMiniDomeCeiling(k: Kit, lamp: Kit) {
  // Compact chunky matte-white circular ceiling base flush at y = 4.20
  k.cyl(0, 4.04, 0, 0.68, 0.16, white, 0.66)
  k.cyl(0, 3.96, 0, 0.70, 0.09, silver, 0.70)

  // Plump stepped brick-style hemispherical glowing dome extending downward (y = 3.58..3.98)
  lamp.cyl(0, 3.84, 0, 0.62, 0.14, warmMilk, 0.66)
  lamp.cyl(0, 3.70, 0, 0.50, 0.16, warmGlow, 0.62)
  lamp.cyl(0, 3.58, 0, 0.28, 0.14, warmMilk, 0.50)
}

// 45. tlWoodSquareCeiling (1×1, ceiling): 厕所日式原木厚方框吸顶灯（暖橡木厚边框+内嵌饱满纯白亚克力发光方板）
function tlWoodSquareCeiling(k: Kit, lamp: Kit) {
  // Chunky recessed ceiling mount pad flush at y = 4.20
  k.box(0, 4.08, 0, 0.56, 0.12, 0.56, oakDark)

  // Warm Japanese natural-oak chunky square outer box frame (1.56×1.56, y = 3.86..4.16)
  k.box(0, 3.86, -0.68, 1.56, 0.30, 0.20, oak)
  k.box(0, 3.86, 0.68, 1.56, 0.30, 0.20, oak)
  k.box(-0.68, 3.86, 0, 0.20, 0.30, 1.16, oak)
  k.box(0.68, 3.86, 0, 0.20, 0.30, 1.16, oak)

  // Dark-oak joinery corner blocks & top light-oak bevel trim
  for (const sx of [-0.69, 0.69]) {
    for (const sz of [-0.69, 0.69]) {
      k.box(sx, 3.84, sz, 0.22, 0.30, 0.22, oakDark)
    }
  }
  k.box(0, 4.12, -0.68, 1.48, 0.06, 0.14, oakLight)
  k.box(0, 4.12, 0.68, 1.48, 0.06, 0.14, oakLight)

  // Plump recessed pure-white acrylic glowing square diffuser panel (y = 3.74..4.08)
  lamp.box(0, 3.80, 0, 1.20, 0.28, 1.20, warmMilk)
  lamp.box(0, 3.74, 0, 1.06, 0.08, 1.06, studioWhite)
}

// 46. slFullSpecCeiling (2×1, ceiling): 书房大面板全光谱护眼吸顶灯（香槟银厚长方形灯框+双区柔光扩散发光面板+金属导热背板）
function slFullSpecCeiling(k: Kit, lamp: Kit) {
  // Chunky metallic finned heat-sink ceiling spine backplate flush at y = 4.20
  k.box(0, 4.06, 0, 3.12, 0.14, 0.58, steel)
  for (let i = -3; i <= 3; i++) {
    k.box(i * 0.44, 4.10, 0, 0.14, 0.08, 0.72, nickel)
  }

  // Chunky champagne-silver rectangular outer bezel frame (3.60×1.66, y = 3.84..4.10)
  k.box(0, 3.84, -0.75, 3.60, 0.26, 0.16, champagneSilver)
  k.box(0, 3.84, 0.75, 3.60, 0.26, 0.16, champagneSilver)
  k.box(-1.72, 3.84, 0, 0.16, 0.26, 1.34, champagneSilver)
  k.box(1.72, 3.84, 0, 0.16, 0.26, 1.34, champagneSilver)

  // Sturdy center divider rail splitting dual full-spectrum diffuser zones
  k.box(0, 3.80, 0, 0.16, 0.28, 1.48, champagneSilver)
  k.box(0, 3.76, 0, 0.08, 0.30, 1.44, champagne)

  // Dual plump full-spectrum eye-care glowing panels (y = 3.72..4.04)
  for (const sx of [-0.86, 0.86]) {
    lamp.box(sx, 3.78, 0, 1.56, 0.26, 1.34, fullSpecWhite)
    lamp.box(sx, 3.72, 0, 1.44, 0.08, 1.22, taskWhite)
  }
}

// 47. slOakFrameCeiling (2×2, ceiling): 书房新中式/北欧实木井字格吸顶灯（胡桃橡木厚外框与井字格栅+饱满宣纸质感发光底面）
function slOakFrameCeiling(k: Kit, lamp: Kit) {
  // Chunky recessed ceiling mount collar flush at y = 4.20
  k.box(0, 4.06, 0, 0.72, 0.14, 0.72, walnutDark)

  // Sculpted chunky walnut square outer frame (3.32×3.32, y = 3.82..4.12)
  k.box(0, 3.82, -1.55, 3.32, 0.30, 0.22, walnut)
  k.box(0, 3.82, 1.55, 3.32, 0.30, 0.22, walnut)
  k.box(-1.55, 3.82, 0, 0.22, 0.30, 2.88, walnut)
  k.box(1.55, 3.82, 0, 0.22, 0.30, 2.88, walnut)
  for (const sx of [-1.56, 1.56]) {
    for (const sz of [-1.56, 1.56]) {
      k.box(sx, 3.80, sz, 0.26, 0.34, 0.26, walnutDark)
    }
  }

  // Plump warm rice-paper textured glowing panel filling the wooden frame
  lamp.box(0, 3.78, 0, 2.92, 0.26, 2.92, ricePaper)
  lamp.box(0, 3.72, 0, 2.80, 0.08, 2.80, warmShade)

  // Chunky 井-grid wooden mullions on lower diffuser face & upper face with gold brass inlays
  for (const gy of [3.68, 4.02]) {
    for (const offset of [-0.52, 0.52]) {
      k.box(0, gy, offset, 2.96, 0.08, 0.12, oak)
      k.box(offset, gy, 0, 0.12, 0.08, 2.96, oak)
    }
    for (const ix of [-0.52, 0.52]) {
      for (const iz of [-0.52, 0.52]) {
        k.box(ix, gy - 0.01, iz, 0.15, 0.10, 0.15, gold)
      }
    }
  }
}

// 48. hlHaloRgbCeiling (2×2, ceiling): 兴趣房电竞幻彩星环吸顶灯（哑光黑厚八角底座+悬浮感宽幅青蓝/洋红双色炫彩积木发光星环）
function hlHaloRgbCeiling(k: Kit, lamp: Kit) {
  // Chunky matte-black octagonal gaming ceiling base hub flush at y = 4.20
  k.cyl(0, 4.04, 0, 0.78, 0.16, ebony, 0.74)
  for (let i = 0; i < 8; i++) {
    const a = (i * PI) / 4 + PI / 8
    const ry = PI / 2 - a
    k.box(cos(a) * 0.76, 4.00, sin(a) * 0.76, 0.62, 0.16, 0.16, charcoal, 0, 0, ry)
  }
  // Glowing cyan center power core & violet octagonal ring accents
  lamp.cyl(0, 3.92, 0, 0.34, 0.12, neonCyan, 0.30)
  for (let i = 0; i < 8; i++) {
    const a = (i * PI) / 4 + PI / 8
    const ry = PI / 2 - a
    lamp.box(cos(a) * 0.46, 3.92, sin(a) * 0.46, 0.32, 0.10, 0.09, rgbViolet, 0, 0, ry)
  }

  // 4 sturdy diagonal dark-metal suspension struts holding the floating halo ring
  for (let i = 0; i < 4; i++) {
    const a = (i * PI) / 2 + PI / 4
    seg(k, cos(a) * 0.62, 4.06, sin(a) * 0.62, cos(a) * 1.50, 3.74, sin(a) * 1.50, 0.14, charcoal, 0.12, 0.05)
    // Chunky armor clasps & glowing violet junction blocks at the 4 diagonal junctions
    k.box(cos(a) * 1.54, 3.66, sin(a) * 1.54, 0.22, 0.22, 0.22, ebony, 0, 0, -a)
    lamp.box(cos(a) * 1.38, 3.60, sin(a) * 1.38, 0.16, 0.14, 0.16, rgbViolet, 0, 0, -a)
  }

  // Outer matte-black armor ring & wide dual-tone cyan/magenta RGB glowing star-rings (12 chunky brick-style blocks each)
  const segs = 12
  for (let i = 0; i < segs; i++) {
    const a = (i * PI * 2) / segs
    const ry = PI / 2 - a
    k.box(cos(a) * 1.56, 3.68, sin(a) * 1.56, 0.80, 0.20, 0.16, ebony, 0, 0, ry)
    lamp.box(cos(a) * 1.40, 3.62, sin(a) * 1.40, 0.72, 0.20, 0.18, neonCyan, 0, 0, ry)
    lamp.box(cos(a) * 1.18, 3.54, sin(a) * 1.18, 0.60, 0.18, 0.16, neonMagenta, 0, 0, ry)
  }
}

// 49. hlGeoGridCeiling (2×2, ceiling): 兴趣房科技感六边几何拼接吸顶灯（黑金属粗连接节点+3 个交错拼接的厚实发光几何灯框）
function hlGeoGridCeiling(k: Kit, lamp: Kit) {
  const R = 0.84
  const dz = 0.20
  const sqrt3Over2 = 0.8660254

  // Chunky matte-black ceiling mounting canopy at the shared 3-way vertex flush at y = 4.20
  k.cyl(0, 4.04, dz, 0.42, 0.16, ebony, 0.40)

  // 3 edge-sharing interlocking hexagonal light frames meeting cleanly at (0, dz)
  // Neighbours share vertices: the last two values step the bulb radius and length there into nested tiers
  const hexes: ReadonlyArray<readonly [number, number, number, number, number]> = [
    [R * sqrt3Over2, dz + R * 0.5, neonCyan, 0.05, 0.08],
    [-R * sqrt3Over2, dz + R * 0.5, coolSpaWhite, 0.075, 0.06],
    [0, dz - R, rgbBlue, 0.10, 0.04],
  ]

  for (const [cx, cz, glowColor, bulbR, bulbH] of hexes) {
    // Stout dark-metal ceiling spider beam & hex hub
    seg(k, 0, 4.12, dz, cx, 4.12, cz, 0.13, charcoal, 0.12, 0.04)
    k.cyl(cx, 4.06, cz, 0.20, 0.14, ebony)
    // Sturdy angled drop struts from ceiling hub down to the hex frame
    for (let i = 0; i < 3; i++) {
      const a = PI / 6 + (i * PI * 2) / 3
      seg(k, cx, 4.08, cz, cx + cos(a) * (R * 0.92), 3.84, cz + sin(a) * (R * 0.92), 0.10, charcoal, 0.10, 0.04)
    }

    // Chunky dark-metal hexagonal outer frame housing
    ring(k, cx, 3.84, cz, R, 6, 0.13, 0.16, ebony, PI / 6)
    // Plump luminous geometric LED diffuser frame visible along inner & lower edges
    ring(lamp, cx, 3.70, cz, R * 0.90, 6, 0.16, 0.16, glowColor, PI / 6)

    // Chunky black metallic hexagonal corner connector cylinders at all 6 vertices
    for (let v = 0; v < 6; v++) {
      const va = PI / 6 + (v * PI) / 3
      const vx = cx + cos(va) * R
      const vz = cz + sin(va) * R
      k.cyl(vx, 3.64, vz, 0.11, 0.30, charcoal)
      lamp.cyl(vx, 3.64 - bulbH, vz, bulbR, bulbH, glowColor)
    }
  }

  // Prominent chunky central 3-way black metallic hub node at the shared vertex
  k.cyl(0, 3.62, dz, 0.17, 0.44, ebony)
  lamp.cyl(0, 3.56, dz, 0.125, 0.08, neonCyan)
}

// =============================================================================
// 9) Animal Lamps (35 — coats, faces and ears from animal-motifs.ts)
// =============================================================================

// Carrot colours, as in carrot() of animal-motifs.ts
const carrotOrange = 0xff7b1c
const carrotGroove = 0xd5681f
const leafGreen = 0x59af29
const grassDark = 0x2f8a34

// Crescent moon in the XY plane, centred at (cx, cy, z) with outer radius r. It runs from angle a0 to a1
// and tapers from `thick` in the middle to `horn` of that at the ends.
function crescent(
  k: Kit,
  cx: number,
  cy: number,
  z: number,
  r: number,
  a0: number,
  a1: number,
  segs: number,
  thick: number,
  depth: number,
  c: number,
  horn = 0.28,
) {
  const step = (a1 - a0) / segs
  const len = 2 * r * Math.tan(step / 2) * 1.03
  for (let i = 0; i < segs; i++) {
    const a = a0 + (i + 0.5) * step
    const t = thick * (horn + (1 - horn) * sin((PI * (i + 0.5)) / segs))
    const m = r - t / 2
    k.box(cx + cos(a) * m, cy + sin(a) * m - len / 2, z, t, len, depth, c, a)
  }
}

// Eight-pointed star centred at (x, cy, z): two squares, the turned one 0.04 deeper.
function star(k: Kit, x: number, cy: number, z: number, s: number, d: number) {
  k.box(x, cy - s / 2, z, s, s, d, gold)
  k.box(x, cy - s / 2, z, s, s, d + 0.04, gold, PI / 4)
}

// One curl of glowing fleece on a ceiling lamp: white wool above y = 3.84, a glowing body from `low` up to it.
function fleece(k: Kit, lamp: Kit, x: number, z: number, r: number, top: number, low: number, c: number) {
  k.cyl(x, 3.84, z, r, top - 3.84, COATS.sheep.coat, r * 0.86)
  lamp.cyl(x, low, z, r * 0.86, 3.88 - low, c, r * 0.94)
}

// Head of animalHead() as a lampshade: a glowing block with the usual unlit face and ears.
function glowHead(k: Kit, lamp: Kit, kind: Animal, x: number, y: number, z: number, s: number, shade: number) {
  lamp.box(x, y, z, s, 0.84 * s, 0.74 * s, shade)
  animalFace(k, kind, x, y + 0.42 * s, z + 0.37 * s, s)
  animalEars(k, kind, x, y + 0.84 * s, z, s)
}

const pawColor = (kind: Animal) => (kind === 'hamster' ? PINK : COATS[kind].pale)

// Animal sitting on its haunches at height y, s the width of the head. Head base at y + 0.9 s, feet to z + 0.63 s.
// Without `frontLegs` the front paws are left to the caller, see arm().
function sitting(k: Kit, kind: Animal, x: number, y: number, z: number, s: number, frontLegs = true) {
  const { coat, pale } = COATS[kind]
  const paw = pawColor(kind)
  k.box(x, y, z, 0.80 * s, s, 0.64 * s, coat)
  onFront(k, x, y + 0.5 * s, z + 0.32 * s, 0.36 * s, 0.60 * s, 0.026, pale)
  for (const side of [-1, 1]) {
    k.box(x + side * 0.36 * s, y, z + 0.06 * s, 0.32 * s, 0.42 * s, 0.70 * s, coat)
    k.box(x + side * 0.36 * s, y, z + 0.46 * s, 0.24 * s, 0.17 * s, 0.34 * s, paw)
    if (!frontLegs) continue
    k.box(x + side * 0.16 * s, y, z + 0.41 * s, 0.16 * s, 0.66 * s, 0.20 * s, coat)
    k.box(x + side * 0.16 * s, y, z + 0.47 * s, 0.24 * s, 0.13 * s, 0.32 * s, paw)
  }
  animalHead(k, kind, x, y + 0.9 * s, z + 0.08 * s, s)
}

// Collar with a gold tag for sitting(), same x, y, z and s.
function sittingCollar(k: Kit, x: number, y: number, z: number, s: number, c: number) {
  k.box(x, y + 0.81 * s, z, 0.88 * s, 0.13 * s, 0.82 * s, c)
  cylZ(k, x, y + 0.80 * s, z + 0.43 * s, 0.09 * s, 0.06, gold)
}

// Front leg reaching from a shoulder to something held, with a paw at its end.
function arm(k: Kit, kind: Animal, x1: number, y1: number, z1: number, x2: number, y2: number, z2: number, t: number) {
  seg(k, x1, y1, z1, x2, y2, z2, t, COATS[kind].coat)
  k.box(x2, y2 - t * 0.62, z2, t * 1.24, t * 1.24, t * 1.24, pawColor(kind))
}

// Animal lying along X with its belly at height y, head at the `dir` end and facing +Z. `len` is the body without the head.
function lounging(k: Kit, kind: Animal, x: number, y: number, z: number, len: number, s: number, dir: number) {
  const { coat, dark } = COATS[kind]
  const back = x - (dir * len) / 2
  k.box(x, y, z, len, 0.62 * s, 0.70 * s, coat)
  cylZ(k, back, y + 0.36 * s, z, 0.38 * s, 0.70 * s + 0.05, coat)
  k.box(back + dir * 0.12 * s, y - 0.03, z + 0.42 * s, 0.52 * s, 0.24 * s, 0.30 * s, pawColor(kind))
  if (kind === 'cat') {
    for (const at of [-0.42, -0.12, 0.18]) {
      k.box(x + dir * at * s, y + 0.40 * s, z, 0.13 * s, 0.22 * s + 0.024, 0.70 * s + 0.048, dark)
    }
  }
  animalHead(k, kind, x + (dir * len) / 2, y + 0.08 * s, z + 0.28 * s, s)
}

// Tail along the given points; every second length is a dark ring, 0.022 proud of the coat.
function ringedTail(k: Kit, pts: ReadonlyArray<readonly [number, number, number]>, t: number) {
  const { coat, dark } = COATS.cat
  for (let i = 0; i < pts.length - 1; i++) {
    const ring = (pts.length - i) % 2 === 0
    const w = ring ? t + 0.044 : t
    seg(k, ...pts[i], ...pts[i + 1], w, ring ? dark : coat, w, t * (ring ? 0.1 : 0.5))
  }
}

// Right half of an outline from the top centre to the bottom centre, closed with its mirror image about x = cx.
function mirrored(cx: number, z: number, half: ReadonlyArray<readonly [number, number]>) {
  const outline: [number, number, number][] = half.map(([dx, y]) => [cx + dx, y, z])
  for (const [dx, y] of [...half].reverse()) outline.push([cx - dx, y, z])
  outline.push(outline[0])
  return outline
}

// 50. klSheepCeiling (2×1, ceiling): 绵羊吸顶灯（羊毛卷身体下半发光，右端羊脸朝前，四只短蹄与圆尾巴，薄荷色吸顶座）
function klSheepCeiling(k: Kit, lamp: Kit) {
  const { coat, pale, accent } = COATS.sheep
  // Rounded mint ceiling plate flush at y = 4.20, like a blanket on the back
  k.box(-0.20, 4.08, 0, 1.24, 0.12, 0.60, accent)
  for (const sx of [-0.82, 0.42]) k.cyl(sx, 4.06, 0, 0.29, 0.12, accent)

  // Fleece made of round curls: [x, z, radius, top]. Overlapping curls differ by at least 0.02 in height.
  const curls: ReadonlyArray<readonly [number, number, number, number]> = [
    [-0.20, 0, 0.74, 4.10],
    [-1.25, 0.24, 0.52, 3.98],
    [-1.22, -0.36, 0.50, 4.02],
    [-0.56, 0.32, 0.54, 4.04],
    [-0.50, -0.32, 0.54, 4.00],
    [0.18, 0.34, 0.52, 3.96],
    [0.24, -0.32, 0.54, 4.06],
    [0.94, -0.32, 0.54, 3.98],
    [1.40, -0.26, 0.46, 3.94],
    [1.26, 0.10, 0.42, 4.02],
  ]
  curls.forEach(([cx, cz, r, top], i) => {
    // White wool on the back, glowing wool below it (y = 3.60..3.88, the belly from 3.50)
    fleece(k, lamp, cx, cz, r, top, i ? 3.60 : 3.50, i % 2 ? warmMilk : cloudCream)
  })
  // Round tail at the left end
  k.cyl(-1.66, 3.72, 0.02, 0.17, 0.20, coat, 0.20)

  // Four short legs with brown hooves (bottom y = 3.45)
  for (const [lx, lz] of [[-1.16, 0.46], [0.12, 0.50], [-1.16, -0.50], [0.30, -0.52]]) {
    k.box(lx, 3.51, lz, 0.20, 0.17, 0.20, pale)
    k.box(lx, 3.45, lz, 0.24, 0.09, 0.24, cedar)
  }

  // Head at the right end, in front of the fleece (y = 3.46..4.15, face up to z = 0.85)
  animalHead(k, 'sheep', 1.33, 3.46, 0.49, 0.70)
}

// 51. blRabbitMoon (1×1, solid): 兔兔月亮灯（白兔坐在粉色圆垫上，双臂搂着立起的发光弯月，月尖挂金星，旁边立一根胡萝卜）
function blRabbitMoon(k: Kit, lamp: Kit) {
  const { coat, accent } = COATS.rabbit
  // Two-tier round base: oak disc and pink cushion (top y = 0.34)
  k.cyl(0, 0, 0, 0.86, 0.16, oakLight, 0.84)
  k.cyl(0, 0.14, 0, 0.80, 0.20, accent, 0.78)

  // Sitting body, scarf, round tail and long feet with pink pads
  k.box(-0.28, 0.32, -0.10, 0.66, 0.88, 0.60, coat)
  k.box(-0.28, 1.06, -0.08, 0.80, 0.17, 0.68, accent)
  k.cyl(-0.28, 0.44, -0.48, 0.17, 0.28, coat, 0.14)
  for (const side of [-1, 1]) {
    k.box(-0.28 + side * 0.19, 0.32, 0.28, 0.26, 0.22, 0.50, coat)
    pawOnFront(k, -0.28 + side * 0.19, 0.42, 0.53, 0.20, PINK, 0.03)
  }
  animalHead(k, 'rabbit', -0.28, 1.16, -0.06, 0.74)

  // Glowing crescent around the right side of the rabbit (y = 0.66..2.50, middle at 1.60) on a gold post
  crescent(lamp, -0.10, 1.60, 0.37, 0.94, (-125 * PI) / 180, (70 * PI) / 180, 14, 0.36, 0.28, moonWhite)
  for (const [mx, my, r] of [[0.59, 1.25, 0.09], [0.69, 1.74, 0.06], [0.33, 0.93, 0.055]]) {
    cylZ(lamp, mx, my, 0.50, r, 0.08, softAmberNight)
  }
  k.cyl(0.12, 0.30, 0.37, 0.08, 0.42, gold)

  // Arms over the inner edge of the moon, paws on its front
  seg(k, -0.56, 1.00, 0, -0.47, 1.05, 0.52, 0.19, coat)
  seg(k, 0, 1.00, 0, 0.12, 1.08, 0.52, 0.19, coat)
  for (const px of [-0.47, 0.12]) k.box(px, 0.82, 0.57, 0.23, 0.33, 0.15, coat)

  // Gold star hanging from the upper horn, carrot standing on the cushion
  k.box(0.34, 1.98, 0.37, 0.04, 0.34, 0.04, gold)
  star(k, 0.34, 1.92, 0.37, 0.20, 0.10)
  carrot(k, 0.54, 0.30, 0.42, 0.50, 0.13)
}

// 52. btlRabbitSconce (1×1, wall): 兔兔壁灯（兔头形乳白发光灯罩+发光双长耳，粉色圆背板，胡萝卜支架与金铃铛）
function btlRabbitSconce(k: Kit, lamp: Kit) {
  const { coat, accent } = COATS.rabbit
  const s = 0.90, z = -0.33, base = 1.62, top = base + 0.84 * s
  // Pink round backplate flush at z = -0.86, cream inner disc and chrome neck
  cylZ(k, 0, 2.04, -0.80, 0.64, 0.12, accent)
  cylZ(k, 0, 2.04, -0.73, 0.54, 0.06, cream)
  cylZ(k, 0, 2.00, -0.68, 0.30, 0.12, chrome)

  // Glowing head with full cheeks (y = 1.62..2.38, middle at 2.00); proportions of animalHead()
  lamp.box(0, base, z, s, 0.84 * s, 0.74 * s, coat)
  lamp.box(0, 1.70, z, s + 0.09, 0.38, 0.52, coat)
  animalFace(k, 'rabbit', 0, 2.00, z + 0.37 * s, s)
  // Glowing long ears with pink inner ears (top y = 2.93); proportions of animalEars()
  for (const side of [-1, 1]) {
    const ex = side * 0.21 * s
    lamp.box(ex, top - 0.05 * s, z, 0.22 * s, 0.67 * s, 0.16 * s, coat, -side * 0.1)
    k.box(ex, top + 0.05 * s, z + 0.08 * s, 0.11 * s, 0.46 * s, 0.06 * s, PINK, -side * 0.1)
  }

  // Pink collar with a gold bell
  k.cyl(0, 1.52, z, 0.30, 0.13, accent, 0.35)
  brickOrb(k, 0, 1.50, 0.02, 0.10, gold)

  // Carrot bracket under the head, held by a gold arm on its own wall disc
  carrot(k, 0, 0.72, z, 0.86, 0.20)
  k.box(-0.05, 1.18, -0.17, 0.15, 0.04, 0.08, carrotGroove)
  k.box(0.04, 1.00, -0.21, 0.12, 0.04, 0.08, carrotGroove)
  cylZ(k, 0, 1.08, -0.80, 0.20, 0.12, accent)
  k.box(0, 1.04, -0.80, 0.20, 0.50, 0.08, accent)
  cylZ(k, 0, 1.08, -0.60, 0.08, 0.32, gold)
}

// 53. tlRabbitNight (1×1, wall): 兔兔小夜灯（白兔趴在发光弯月上，前爪搭在月亮前面，夜空蓝圆背板与金星）
function tlRabbitNight(k: Kit, lamp: Kit) {
  const { coat } = COATS.rabbit
  // Round night-sky backplate flush at z = -0.86, with gold stars
  cylZ(k, 0, 2.32, -0.81, 0.80, 0.10, navy)
  cylZ(k, 0, 2.32, -0.75, 0.71, 0.06, rgbBlue)
  for (const [sx, sy, s] of [[-0.40, 2.72, 0.13], [-0.10, 2.86, 0.09], [0.12, 2.93, 0.06]]) {
    k.box(sx, sy - s / 2, -0.71, s, s, 0.06, gold, PI / 4)
  }

  // Glowing crescent lying on its back (thickest part y = 1.70..2.04) on two gold wall mounts
  for (const sx of [-0.40, 0.40]) cylZ(k, sx, 1.97, -0.68, 0.08, 0.10, gold)
  crescent(lamp, 0, 2.62, -0.50, 0.92, (-200 * PI) / 180, (-5 * PI) / 180, 15, 0.34, 0.30, moonWhite)
  for (const [mx, my, r] of [[-0.62, 2.17, 0.06], [0.60, 2.13, 0.075], [0.02, 1.80, 0.05]]) {
    cylZ(lamp, mx, my, -0.36, r, 0.07, softAmberNight)
  }

  // Rabbit lying on its belly along the moon: body, round rump, tail and a hind foot
  k.box(-0.14, 2.00, -0.42, 0.66, 0.38, 0.38, coat)
  cylZ(k, -0.30, 2.26, -0.42, 0.25, 0.42, coat)
  brickOrb(k, -0.60, 2.38, -0.30, 0.12, COATS.rabbit.pale)
  k.box(-0.33, 1.91, -0.24, 0.32, 0.15, 0.24, coat)
  // Chin on the moon, both front paws over its front face
  animalHead(k, 'rabbit', 0.24, 2.04, -0.26, 0.52)
  for (const px of [0.11, 0.37]) {
    k.box(px, 1.84, -0.25, 0.14, 0.26, 0.22, coat)
    cylZ(k, px, 1.91, -0.14, 0.04, 0.06, PINK)
  }

  // Gold star hanging below the moon
  k.box(0.52, 1.60, -0.50, 0.04, 0.28, 0.04, gold)
  star(k, 0.52, 1.55, -0.50, 0.15, 0.09)
}

// 54. slSheepFloor (1×1, solid): 绵羊落地灯（牧羊杖灯杆挂着羊毛卷球形灯罩，羊脸朝前，四只小蹄，青草底座）
function slSheepFloor(k: Kit, lamp: Kit) {
  const { coat, pale } = COATS.sheep
  const cx = 0.12
  // Two-tier meadow base with grass tufts and daisies (top y = 0.24)
  k.cyl(0, 0, 0, 0.86, 0.14, grassDark, 0.84)
  k.cyl(0, 0.12, 0, 0.78, 0.12, leafGreen, 0.76)
  for (const [gx, gz] of [[-0.36, 0.44], [0.50, 0.24], [0.34, -0.46], [-0.34, -0.46]]) {
    for (const [dx, h, tilt] of [[-0.07, 0.24, 0.35], [0, 0.34, 0], [0.07, 0.27, -0.35]]) {
      k.box(gx + dx, 0.20, gz, 0.10, h, 0.10, grassDark, tilt)
    }
  }
  for (const [fx, fz] of [[0.06, 0.56], [0.58, -0.10], [-0.42, 0.06]]) {
    k.cyl(fx, 0.20, fz, 0.11, 0.09, white)
    k.cyl(fx, 0.25, fz, 0.05, 0.08, gold)
  }

  // Oak shepherd's crook with a wrapped grip; the hook ends above the shade (top y = 3.46)
  const hook: [number, number, number][] = [[-0.72, 0.06, 0]]
  for (let i = 0; i <= 8; i++) {
    const a = PI - (i * PI) / 8
    hook.push([-0.30 + cos(a) * 0.42, 2.97 + sin(a) * 0.42, 0])
  }
  polyline(k, hook, 0.14, oak)
  k.box(-0.72, 1.24, 0, 0.19, 0.42, 0.19, walnut)
  for (const by of [1.18, 1.62]) k.box(-0.72, by, 0, 0.23, 0.09, 0.23, gold)
  k.cyl(cx, 2.93, 0, 0.15, 0.13, gold, 0.11)

  // Ball of wool, glowing up to y = 2.64 (middle at 2.45), with white wool on the back
  brickOrb(lamp, cx, 2.45, 0, 0.46, warmMilk)
  for (let i = 0; i < 8; i++) {
    const a = (i * PI) / 4
    const even = i % 2 === 0
    lamp.cyl(cx + cos(a) * 0.40, 2.28, sin(a) * 0.40, 0.19, even ? 0.36 : 0.32, even ? warmMilk : cloudCream, 0.21)
  }
  for (let i = 0; i < 6; i++) {
    const a = (i * PI) / 3 + PI / 6
    const lx = cx + cos(a) * 0.26, lz = sin(a) * 0.26
    lamp.cyl(lx, 2.00, lz, 0.17, 0.32, cloudCream, 0.21)
    k.cyl(lx, 2.56, lz, 0.22, i % 2 ? 0.28 : 0.31, coat, 0.18)
  }
  k.cyl(cx, 2.74, 0, 0.25, 0.22, coat, 0.20)
  // Tail, legs and hooves are lamp parts, which cast no shadow on the floor below
  lamp.cyl(cx, 2.36, -0.64, 0.12, 0.20, cloudCream, 0.14)
  for (const sx of [-0.19, 0.19]) {
    for (const lz of [-0.15, 0.15]) {
      lamp.box(cx + sx, 1.78, lz, 0.14, 0.28, 0.14, pale)
      lamp.box(cx + sx, 1.72, lz, 0.18, 0.10, 0.18, cedar)
    }
  }

  // Head in front of the wool (y = 2.20..2.81, face up to z = 0.86) with a gold bell
  animalHead(k, 'sheep', cx, 2.20, 0.52, 0.62)
  k.cyl(cx, 2.11, 0.66, 0.08, 0.12, gold, 0.05)
}

// 55. hlRabbitNeon (2×1, wall): 兔兔霓虹灯（带双耳轮廓的深色背板+粉色兔头轮廓灯管+胡萝卜灯管）
function hlRabbitNeon(k: Kit, lamp: Kit) {
  const cx = -0.78
  const neonPink = 0xff5ca8, softPink = 0xffc4dc
  // Dark acrylic backing flush at z = -0.86, with two ears rising from its top edge
  k.box(0, 1.10, -0.79, 3.50, 1.24, 0.14, ebony)
  k.box(0, 1.20, -0.71, 3.30, 1.04, 0.06, charcoal)
  for (const side of [-1, 1]) {
    k.box(cx + side * 0.27, 2.14, -0.79, 0.50, 0.88, 0.14, ebony, -side * 0.06)
    k.box(cx + side * 0.27, 2.16, -0.71, 0.34, 0.76, 0.06, charcoal, -side * 0.06)
  }
  for (const sx of [-1.62, 1.62]) {
    for (const sy of [1.24, 2.20]) cylZ(k, sx, sy, -0.67, 0.08, 0.12, chrome)
  }

  // Outline of the rabbit head in one closed pink tube (y = 1.24..2.91): right half, then its mirror image
  const half: ReadonlyArray<readonly [number, number]> = [
    [0.10, 2.06], [0.13, 2.62], [0.20, 2.80], [0.32, 2.83], [0.40, 2.68], [0.40, 2.10],
    [0.56, 1.92], [0.62, 1.66], [0.52, 1.42], [0.30, 1.30],
  ]
  polyline(lamp, mirrored(cx, -0.58, half), 0.12, neonPink)

  // Inner ears, eyes, nose, mouth and cheeks
  for (const side of [-1, 1]) {
    lamp.box(cx + side * 0.26, 2.24, -0.62, 0.08, 0.40, 0.12, softPink, -side * 0.06)
    cylZ(lamp, cx + side * 0.23, 1.74, -0.62, 0.085, 0.14, studioWhite)
    cylZ(lamp, cx + side * 0.40, 1.56, -0.62, 0.065, 0.12, rgbMagenta)
    lamp.box(cx + side * 0.065, 1.41, -0.63, 0.15, 0.06, 0.12, softPink, side * 0.5)
  }
  lamp.box(cx, 1.52, -0.61, 0.15, 0.10, 0.14, neonPink)

  // Carrot lying at a slant, tip to the lower left. Points are given along its axis and across it.
  const tilt = 0.52
  const at = (along: number, across: number): [number, number, number] => [
    0.22 + cos(tilt) * along - sin(tilt) * across,
    1.38 + sin(tilt) * along + cos(tilt) * across,
    -0.58,
  ]
  const bar = (to: Kit, along: number, across: number, len: number, w: number, z: number, d: number, c: number, turn = 0) => {
    const [x, y] = at(along, across)
    to.box(x, y - w / 2, z, len, w, d, c, tilt + turn)
  }
  // Solid orange body behind the tube, in three steps towards the tip
  bar(k, 0.76, 0, 0.36, 0.34, -0.66, 0.10, carrotOrange)
  bar(k, 0.46, 0, 0.34, 0.24, -0.66, 0.10, carrotOrange)
  bar(k, 0.20, 0, 0.26, 0.14, -0.66, 0.10, carrotOrange)
  polyline(lamp, [at(0, 0.05), at(0.90, 0.22), at(1.00, 0.11), at(1.00, -0.11), at(0.90, -0.22), at(0, -0.05), at(0, 0.05)], 0.12, carrotOrange)
  bar(lamp, 0.70, 0.08, 0.06, 0.13, -0.61, 0.12, amberJar)
  bar(lamp, 0.46, -0.05, 0.06, 0.13, -0.61, 0.12, amberJar)
  // Three leaves: green blades with a glowing tube along each
  for (const [turn, len] of [[-0.55, 0.32], [0, 0.42], [0.55, 0.32]]) {
    const along = 1.02 + cos(turn) * len / 2, across = sin(turn) * len / 2
    bar(k, along, across, len + 0.06, 0.17, -0.67, 0.08, leafGreen, turn)
    bar(lamp, along, across, len, 0.09, -0.60, 0.10, rgbTeal, turn)
  }

  // Dark clips under the tubes
  for (const [px, py] of [[cx - 0.62, 1.66], [cx + 0.62, 1.66], [cx, 2.06], [cx, 1.30]]) {
    k.box(px, py - 0.09, -0.67, 0.18, 0.18, 0.10, slate)
  }
}

// 56. klCatSconce (1×1, wall): 猫猫壁灯（发光猫头与外伸胡须，环纹尾巴从墙座弯出托住猫头，蓝项圈金铃）
function klCatSconce(k: Kit, lamp: Kit) {
  const { accent } = COATS.cat
  const s = 0.84, y = 1.68, z = -0.30
  // Blue wall discs flush at z = -0.86: one behind the head, one for the tail
  cylZ(k, 0, 2.06, -0.80, 0.54, 0.12, accent)
  cylZ(k, 0, 2.04, -0.69, 0.24, 0.20, chrome)
  cylZ(k, 0, 1.26, -0.80, 0.24, 0.12, accent)

  // Glowing head (y = 1.68..2.39, middle at 2.03) with whiskers beyond its sides
  glowHead(k, lamp, 'cat', 0, y, z, s, 0xffd9a0)
  for (const side of [-1, 1]) {
    k.box(side * 0.52, y + 0.28, -0.05, 0.30, 0.04, 0.05, cedar, side * 0.14)
    k.box(side * 0.52, y + 0.18, -0.05, 0.30, 0.04, 0.05, cedar, -side * 0.14)
  }

  // Ringed tail curving out of the lower disc and up under the collar
  ringedTail(
    k,
    [
      [0, 1.26, -0.76],
      [0, 1.20, -0.50],
      [0.20, 1.13, -0.32],
      [0.42, 1.21, -0.28],
      [0.47, 1.42, -0.28],
      [0.30, 1.58, -0.28],
      [0.02, 1.64, -0.28],
    ],
    0.15,
  )
  k.cyl(0, 1.58, z, 0.28, 0.13, accent, 0.32)
  brickOrb(k, 0, 1.58, 0.02, 0.09, gold)
}

// 57. klDogFloor (1×1, solid): 狗狗落地灯（坐姿小狗横叼海军蓝灯杆，灯杆绕到头顶上方，红边灯罩两侧垂下狗耳）
function klDogFloor(k: Kit, lamp: Kit) {
  const { dark, accent } = COATS.dog
  k.cyl(0, 0, 0, 0.86, 0.12, oakDark, 0.84)
  k.cyl(0, 0.10, 0, 0.78, 0.08, cream, 0.76)

  // Sitting dog, tail up on the right
  sitting(k, 'dog', -0.14, 0.18, -0.14, 0.72)
  sittingCollar(k, -0.14, 0.18, -0.14, 0.72, accent)
  seg(k, 0.06, 0.40, -0.36, 0.36, 0.78, -0.50, 0.15, dark)

  // Lamp pole held across the mouth, then up the right side and over (top y = 2.88)
  polyline(
    k,
    [
      [-0.68, 0.97, 0.30],
      [0.62, 0.97, 0.30],
      [0.77, 1.14, 0.26],
      [0.80, 2.30, 0.06],
      [0.70, 2.64, 0],
      [0.44, 2.82, 0],
      [0.06, 2.82, 0],
      [0.06, 2.58, 0],
    ],
    0.12,
    navy,
  )
  k.box(-0.68, 0.89, 0.30, 0.10, 0.16, 0.16, gold)

  // Warm shade (y = 2.10..2.56) with red trims and two hanging ears
  lamp.cyl(0.06, 2.10, 0, 0.46, 0.46, warmShade, 0.24)
  k.cyl(0.06, 2.05, 0, 0.49, 0.08, accent)
  k.cyl(0.06, 2.52, 0, 0.28, 0.13, accent, 0.16)
  brickOrb(lamp, 0.06, 2.06, 0, 0.15, warmBulb)
  for (const side of [-1, 1]) k.box(0.06 + side * 0.43, 2.12, 0, 0.14, 0.44, 0.32, dark, side * 0.36)
}

// 58. klHamsterJar (1×1, solid): 仓鼠罐灯（橡木粮桶上坐着仓鼠，双爪抱住发光瓜子罐，桶身葵花徽章）
function klHamsterJar(k: Kit, lamp: Kit) {
  const { coat } = COATS.hamster
  // Seed barrel (top y = 1.10) with brass hoops and a sunflower badge
  k.cyl(0, 0, 0, 0.56, 0.50, oak, 0.64)
  k.cyl(0, 0.50, 0, 0.64, 0.50, oak, 0.56)
  for (const hy of [0.14, 0.78]) k.cyl(0, hy, 0, 0.655, 0.10, brassDark)
  k.cyl(0, 0.98, 0, 0.76, 0.12, oakLight)
  for (let i = 0; i < 8; i++) {
    const a = (i * PI) / 4
    k.box(cos(a) * 0.17, 0.51 + sin(a) * 0.17 - 0.05, 0.64, 0.16, 0.10, 0.08, gold, a)
  }
  cylZ(k, 0, 0.51, 0.64, 0.12, 0.14, walnut)

  // Hamster sitting behind the jar (ears to y = 2.39)
  k.box(0, 1.10, -0.14, 0.70, 0.62, 0.52, coat)
  for (const side of [-1, 1]) {
    k.box(side * 0.36, 1.10, 0, 0.22, 0.30, 0.52, coat)
    k.box(side * 0.36, 1.10, 0.32, 0.16, 0.13, 0.34, PINK)
    arm(k, 'hamster', side * 0.36, 1.50, 0.02, side * 0.21, 1.36, 0.51, 0.13)
  }
  animalHead(k, 'hamster', 0, 1.62, -0.08, 0.74)

  // Glowing seed jar (y = 1.10..1.56) with an oak lid and seeds behind the glass
  lamp.cyl(0, 1.10, 0.36, 0.24, 0.46, amberJar, 0.25)
  k.cyl(0, 1.53, 0.36, 0.27, 0.09, oakDark)
  for (const [sx, sy, tilt] of [[-0.06, 1.17, 0.4], [0.06, 1.22, -0.5], [-0.01, 1.35, 0.2]]) {
    k.box(sx, sy, 0.60, 0.06, 0.12, 0.05, INK, tilt)
  }
  sunflowerSeed(k, 0.56, 1.10, 0.34, 0.20)
  sunflowerSeed(k, -0.58, 1.10, 0.28, 0.17)
}

// 59. klRabbitCeiling (2×1, ceiling): 兔兔吸顶灯（发光兔头厚板，粉色耳芯的双长耳向两侧平伸，粉色吸顶座与圆尾）
function klRabbitCeiling(k: Kit, lamp: Kit) {
  const { coat, accent } = COATS.rabbit
  // Pink ceiling plate flush at y = 4.20
  k.box(0, 4.06, -0.04, 1.00, 0.14, 1.10, accent)

  // Glowing head (y = 3.46..4.08) with full cheeks; the face looks to the front
  lamp.box(0, 3.46, -0.02, 1.14, 0.62, 1.50, coat)
  lamp.box(0, 3.53, 0, 1.28, 0.42, 1.18, coat)
  animalFace(k, 'rabbit', 0, 3.77, 0.73, 0.80)

  // Glowing ears lying flat along X, pink inner ears above and below
  for (const side of [-1, 1]) {
    lamp.box(side * 1.08, 3.70, -0.10, 1.12, 0.20, 0.52, coat)
    lamp.cyl(side * 1.59, 3.72, -0.10, 0.27, 0.16, coat)
    k.box(side * 1.11, 3.66, -0.10, 0.84, 0.28, 0.22, PINK)
    k.cyl(side * 1.48, 3.68, -0.10, 0.12, 0.24, PINK)
  }
  brickOrb(k, 0, 3.78, -0.72, 0.14, COATS.rabbit.pale)
}

// 60. blCatFloor (1×1, solid): 猫猫落地灯（顶上双猫耳的橘边灯罩，猫坐在蓝垫上，环纹尾巴绕着灯杆盘旋向上）
function blCatFloor(k: Kit, lamp: Kit) {
  const { coat, accent } = COATS.cat
  const px = -0.24, pz = -0.24
  k.cyl(0, 0, 0, 0.86, 0.12, walnut, 0.84)
  k.cyl(0, 0.10, 0, 0.78, 0.10, accent, 0.74)
  k.cyl(px, 0.10, pz, 0.085, 1.92, oakLight)

  // Sitting cat, its tail wound twice around the pole (up to y = 1.52)
  sitting(k, 'cat', 0.22, 0.20, 0.04, 0.56)
  const wound: [number, number, number][] = [[0.22, 0.34, -0.12]]
  for (let i = 0; i <= 11; i++) {
    const a = -(i * PI) / 3
    wound.push([px + cos(a) * 0.17, 0.42 + i * 0.10, pz + sin(a) * 0.17])
  }
  ringedTail(k, wound, 0.10)

  // Warm shade (y = 2.04..2.66) with orange trims and two ears on top (y = 2.95)
  lamp.cyl(px, 2.04, pz, 0.58, 0.62, warmShade, 0.42)
  k.cyl(px, 1.98, pz, 0.61, 0.09, coat)
  k.cyl(px, 2.62, pz, 0.45, 0.12, coat, 0.41)
  for (const side of [-1, 1]) {
    k.box(px + side * 0.24, 2.59, pz, 0.30, 0.30, 0.16, coat, PI / 4)
    k.box(px + side * 0.24, 2.67, pz + 0.08, 0.17, 0.17, 0.06, PINK, PI / 4)
  }
}

// 61. blDogBedside (1×1, solid): 狗狗台灯（小狗坐在红色软垫上，头顶一只宽口暖光灯罩，身前放骨头）
function blDogBedside(k: Kit, lamp: Kit) {
  const { dark, accent } = COATS.dog
  // Red cushion with cream piping (top y = 0.16)
  k.box(0, 0, 0, 1.50, 0.16, 1.40, accent)
  k.box(0, 0.05, 0, 1.56, 0.06, 1.46, cream)
  sitting(k, 'dog', 0, 0.16, -0.10, 0.62)
  sittingCollar(k, 0, 0.16, -0.10, 0.62, 0x5cc0f0)
  seg(k, 0.12, 0.34, -0.30, 0.42, 0.68, -0.44, 0.14, dark)
  bone(k, 0, 0.31, 0.52, 0.56, 0.075, 0.08)

  // Shade balanced on the head (y = 1.28..1.68, middle at 1.48)
  k.cyl(0, 1.23, -0.05, 0.54, 0.07, accent)
  lamp.cyl(0, 1.28, -0.05, 0.51, 0.40, warmShade, 0.34)
  k.cyl(0, 1.66, -0.05, 0.37, 0.08, accent, 0.35)
  k.cyl(0, 1.72, -0.05, 0.08, 0.10, gold, 0.05)
}

// 62. blHamsterNut (1×1, solid): 仓鼠橡果灯（树桩上仓鼠搂着与自己一样高的发光橡果，果帽带两片绿叶）
function blHamsterNut(k: Kit, lamp: Kit) {
  // Tree stump with roots and bark ribs (top y = 1.04)
  k.cyl(0, 0, 0, 0.86, 0.18, walnutDark, 0.74)
  k.cyl(0, 0.12, 0, 0.72, 0.84, walnut, 0.74)
  for (let i = 0; i < 8; i++) {
    const a = (i * PI) / 4 + PI / 8
    k.box(cos(a) * 0.71, 0.14, sin(a) * 0.71, 0.12, i % 2 ? 0.52 : 0.68, 0.14, walnutDark, 0, 0, -a)
  }
  k.cyl(0, 0.94, 0, 0.82, 0.10, oakLight)

  sitting(k, 'hamster', -0.34, 1.04, -0.06, 0.62, false)

  // Glowing acorn (y = 1.04..1.54) under a walnut cap
  const ax = 0.38, az = 0.10
  lamp.cyl(ax, 1.04, az, 0.16, 0.20, amberJar, 0.34)
  lamp.cyl(ax, 1.24, az, 0.34, 0.30, warmFilament, 0.36)
  k.cyl(ax, 1.50, az, 0.42, 0.14, walnut)
  k.cyl(ax, 1.62, az, 0.42, 0.18, walnut, 0.18)
  k.cyl(ax, 1.76, az, 0.06, 0.18, oakDark)
  k.box(ax + 0.17, 1.80, az, 0.30, 0.06, 0.17, leafGreen, 0.35)
  k.box(ax - 0.15, 1.84, az + 0.04, 0.26, 0.06, 0.15, leafGreen, -0.35)

  // Both arms around the acorn
  arm(k, 'hamster', -0.14, 1.48, 0.12, 0.24, 1.40, 0.47, 0.13)
  arm(k, 'hamster', -0.50, 1.40, 0.14, 0.07, 1.20, 0.38, 0.13)
  sunflowerSeed(k, -0.46, 1.04, 0.52, 0.17)
}

// 63. blSheepCeiling (2×2, ceiling): 绵羊云顶灯（正面朝前的云朵羊，四蹄向四角伸开，圆尾在后，肩侧两颗金星）
function blSheepCeiling(k: Kit, lamp: Kit) {
  const { coat, pale, accent } = COATS.sheep
  k.cyl(0, 4.06, 0, 0.62, 0.14, accent, 0.58)

  // Round fleece: a middle curl and eight around it (glow y = 3.50..3.84)
  fleece(k, lamp, 0, 0, 0.80, 4.10, 3.50, cloudCream)
  for (let i = 0; i < 8; i++) {
    const a = (i * PI) / 4 + PI / 8
    fleece(k, lamp, cos(a) * 0.92, sin(a) * 0.92, 0.54, i % 2 ? 4.02 : 3.98, 3.60, i % 2 ? warmMilk : cloudCream)
  }
  k.cyl(0, 3.70, -1.52, 0.19, 0.24, coat, 0.24)

  // Legs stretched towards the four corners
  for (const deg of [32, 148, 212, 328]) {
    const a = (deg * PI) / 180
    k.box(cos(a) * 1.50, 3.62, sin(a) * 1.50, 0.62, 0.20, 0.24, pale, 0, 0, -a)
    k.box(cos(a) * 1.80, 3.58, sin(a) * 1.80, 0.20, 0.28, 0.30, cedar, 0, 0, -a)
  }
  animalHead(k, 'sheep', 0, 3.46, 1.30, 0.74)
  for (const sx of [-0.90, 0.90]) star(k, sx, 3.72, 0.92, 0.20, 0.08)
}

// 64. llCatFloor (1×1, solid): 猫猫毛线灯（站立的猫双臂举过头顶托住发光毛线球，蓝毛线垂到脚边的小线团）
function llCatFloor(k: Kit, lamp: Kit) {
  const { coat, pale, accent } = COATS.cat
  const cx = -0.06, z = -0.04
  k.cyl(0, 0, 0, 0.86, 0.10, accent, 0.84)
  k.cyl(0, 0.08, 0, 0.78, 0.08, cream, 0.76)

  // Cat standing on its hind legs (ears to y = 1.87), arms up beside the head
  for (const side of [-1, 1]) {
    k.box(cx + side * 0.16, 0.16, z, 0.20, 0.46, 0.28, coat)
    k.box(cx + side * 0.17, 0.16, z + 0.10, 0.28, 0.13, 0.42, pale)
    seg(k, cx + side * 0.27, 1.10, z, cx + side * 0.45, 1.62, z + 0.02, 0.16, coat, 0.16, 0.08)
    arm(k, 'cat', cx + side * 0.45, 1.60, z + 0.02, cx + side * 0.36, 2.12, 0, 0.16)
  }
  k.box(cx, 0.54, z, 0.54, 0.70, 0.42, coat)
  onFront(k, cx, 0.86, z + 0.21, 0.32, 0.48, 0.03, pale)
  animalHead(k, 'cat', cx, 1.16, z + 0.02, 0.66)
  ringedTail(
    k,
    [
      [-0.12, 0.64, -0.20],
      [-0.44, 0.60, -0.40],
      [-0.66, 0.84, -0.44],
      [-0.71, 1.18, -0.42],
      [-0.60, 1.46, -0.42],
    ],
    0.13,
  )

  // Glowing ball of yarn (y = 2.04..2.86, middle at 2.45) with three blue strands wound around it
  yarn(lamp, cx, 2.04, 0, 0.50, warmMilk, warmGlow)
  k.cyl(cx, 2.41, 0, 0.555, 0.08, accent, 0.555, 0.66)
  k.cyl(cx, 2.41, 0, 0.555, 0.08, accent, 0.555, -0.66)
  k.cyl(cx, 2.41, 0, 0.555, 0.08, accent, 0.555, 0, 0.62)

  // Loose end running down to a small ball on the base
  polyline(
    k,
    [
      [0.44, 2.30, 0],
      [0.66, 1.90, 0.08],
      [0.72, 1.20, 0.20],
      [0.62, 0.56, 0.34],
      [0.54, 0.36, 0.38],
    ],
    0.065,
    accent,
  )
  yarn(k, 0.50, 0.16, 0.38, 0.19, accent, cream)
}

// 65. llDogArc (1×1, solid): 狗狗弧形灯（小狗趴在红垫上，长尾巴向上弯成大弧形灯臂，末端挂着垂耳狗头灯罩）
function llDogArc(k: Kit, lamp: Kit) {
  const { coat, dark, accent } = COATS.dog
  k.box(0, 0, 0, 1.72, 0.14, 1.30, accent)
  k.box(0, 0.10, 0, 1.62, 0.08, 1.12, cream)

  // Lying dog, head at the left, front paws forward
  lounging(k, 'dog', 0.10, 0.20, -0.12, 0.96, 0.58, -1)
  for (const px of [-0.52, -0.24]) k.box(px, 0.18, 0.30, 0.16, 0.13, 0.36, COATS.dog.pale)
  bone(k, 0.40, 0.33, 0.40, 0.50, 0.075, 0.08)

  // The tail is the arm (top y = 3.00), dark towards its end
  polyline(
    k,
    [
      [0.60, 0.44, -0.14],
      [0.76, 1.00, -0.14],
      [0.79, 1.70, -0.10],
      [0.72, 2.30, -0.05],
      [0.52, 2.74, 0],
    ],
    0.14,
    coat,
  )
  polyline(
    k,
    [
      [0.54, 2.72, 0],
      [0.18, 2.92, 0],
      [-0.14, 2.90, 0],
      [-0.14, 2.70, 0],
    ],
    0.185,
    dark,
  )
  k.cyl(-0.14, 2.64, 0, 0.20, 0.12, gold, 0.15)

  // Glowing dog's head as the shade (y = 2.08..2.68, middle at 2.38)
  glowHead(k, lamp, 'dog', -0.14, 2.08, 0, 0.72, 0xffe2b0)
}

// 66. llHamsterSun (1×1, solid): 仓鼠葵花灯（陶盆里长出发光向日葵，仓鼠踩着大叶子抱住花茎）
function llHamsterSun(k: Kit, lamp: Kit) {
  const fx = -0.04, fy = 2.45
  // Terracotta pot with soil (top y = 0.48)
  k.cyl(0, 0, 0, 0.44, 0.36, copper, 0.56)
  k.cyl(0, 0.34, 0, 0.63, 0.12, copperLight)
  k.cyl(0, 0.40, 0, 0.54, 0.09, walnutDark)

  // Stem, a wide leaf that carries the hamster and a second leaf on the left
  k.cyl(fx, 0.40, -0.10, 0.09, 1.90, grassDark)
  k.box(0.26, 0.60, 0, 0.84, 0.10, 0.58, leafGreen, 0.05)
  k.box(-0.36, 1.28, -0.10, 0.58, 0.09, 0.32, leafGreen, -0.38)

  // Hamster hugging the stem (ears to y = 1.68)
  sitting(k, 'hamster', 0.33, 0.70, 0.02, 0.52, false)
  arm(k, 'hamster', 0.16, 1.08, 0.12, fx, 1.14, 0.04, 0.12)
  arm(k, 'hamster', 0.16, 0.92, 0.14, fx, 0.86, 0.04, 0.12)

  // Flower facing the front: two layers of glowing petals (y = 1.60..3.30) around a seed disc
  cylZ(k, fx, fy, -0.06, 0.40, 0.12, grassDark)
  for (let i = 0; i < 14; i++) {
    const a = (i * PI) / 7
    const front = i % 2 === 1
    const c = front ? 0xffd23c : 0xffb52e
    const pz = front ? 0.11 : 0.04
    lamp.box(fx + cos(a) * 0.52, fy + sin(a) * 0.52 - 0.11, pz, 0.40, 0.22, 0.08, c, a)
    lamp.box(fx + cos(a) * 0.71, fy + sin(a) * 0.71 - 0.078, pz, 0.156, 0.156, 0.08, c, a + PI / 4)
  }
  cylZ(lamp, fx, fy, 0.10, 0.38, 0.16, amberJar)
  cylZ(k, fx, fy, 0.15, 0.29, 0.12, walnut)
  for (let i = 0; i < 9; i++) {
    const a = (i * PI) / 4
    const r = i < 8 ? 0.19 : 0
    cylZ(k, fx + cos(a) * r, fy + sin(a) * r, 0.21, i < 8 ? 0.04 : 0.08, 0.06, i % 2 ? gold : INK)
  }
  sunflowerSeed(k, -0.22, 0.47, 0.34, 0.17)
}

// 67. llSheepCeiling (2×2, ceiling): 绵羊云朵灯（五团发光羊毛卷由金色支臂围成一圈，中间一只四蹄俱全的小羊朝前探头）
function llSheepCeiling(k: Kit, lamp: Kit) {
  const { pale, accent } = COATS.sheep
  k.cyl(0, 4.08, 0, 0.64, 0.12, accent, 0.62)

  // Clusters of three curls around the sheep, open at the front (glow y = 3.42..3.84)
  for (const deg of [30, 150, 210, 270, 330]) {
    const a = (deg * PI) / 180
    const mx = cos(a) * 1.26, mz = sin(a) * 1.26
    seg(k, cos(a) * 0.30, 4.12, sin(a) * 0.30, mx, 3.98, mz, 0.11, gold)
    for (let i = 0; i < 3; i++) {
      const b = a + (i * PI * 2) / 3
      fleece(k, lamp, mx + cos(b) * 0.24, mz + sin(b) * 0.24, 0.36 - i * 0.02, 3.96 + i * 0.03, 3.42 + i * 0.03, i ? cloudCream : warmMilk)
    }
  }

  // Sheep in the middle
  const body: ReadonlyArray<readonly [number, number, number, number]> = [
    [0, -0.12, 0.48, 4.10],
    [-0.36, 0.10, 0.32, 4.00],
    [0.36, 0.10, 0.32, 4.02],
    [-0.30, -0.42, 0.32, 3.96],
    [0.30, -0.42, 0.32, 3.98],
  ]
  for (const [x, z, r, top] of body) fleece(k, lamp, x, z, r, top, 3.62, warmMilk)
  for (const sx of [-0.42, 0.42]) {
    for (const lz of [0.20, -0.46]) {
      k.box(sx, 3.50, lz, 0.17, 0.18, 0.17, pale)
      k.box(sx, 3.44, lz, 0.21, 0.09, 0.21, cedar)
    }
  }
  animalHead(k, 'sheep', 0, 3.46, 0.56, 0.68)
}

// 68. llRabbitWall (2×1, wall): 兔兔月影灯（夜空背板与木台，两只侧身白兔隔着发光圆月相望）
function llRabbitWall(k: Kit, lamp: Kit) {
  const { coat, pale } = COATS.rabbit
  // Night-sky backboard flush at z = -0.86 with a round top, stars and an oak ledge (top y = 1.38)
  k.box(0, 1.28, -0.80, 3.40, 1.20, 0.12, navy)
  cylZ(k, 0, 2.10, -0.77, 0.84, 0.10, navy)
  for (const [sx, sy, s] of [[-1.52, 2.26, 0.10], [1.50, 2.20, 0.13], [-0.52, 2.62, 0.09], [0.46, 2.62, 0.12], [0.06, 2.80, 0.07]]) {
    k.box(sx, sy - s / 2, -0.72, s, s, 0.08, gold, PI / 4)
  }
  k.box(0, 1.24, -0.53, 3.56, 0.14, 0.62, oakLight)

  // Full moon (middle at y = 2.10) with craters
  cylZ(lamp, 0, 2.10, -0.63, 0.56, 0.22, moonWhite)
  for (const [mx, my, r] of [[-0.20, 2.28, 0.10], [0.22, 2.04, 0.13], [-0.12, 1.84, 0.07]]) {
    cylZ(lamp, mx, my, -0.52, r, 0.06, softAmberNight)
  }

  // Two rabbits in profile; `d` points from the rabbit to the moon
  const z = -0.46
  for (const d of [-1, 1]) {
    const x = -d * 1.12
    k.box(x - d * 0.08, 1.38, z, 0.50, 0.58, 0.40, coat)
    cylZ(k, x - d * 0.20, 1.59, z, 0.21, 0.46, coat)
    brickOrb(k, x - d * 0.44, 1.58, z, 0.13, pale)
    k.box(x - d * 0.02, 1.38, z, 0.46, 0.11, 0.52, pale)
    k.box(x + d * 0.20, 1.38, z, 0.13, 0.46, 0.34, coat)
    k.box(x + d * 0.12, 1.90, z, 0.48, 0.42, 0.42, coat)
    k.box(x + d * 0.38, 1.93, z, 0.12, 0.20, 0.30, pale)
    k.box(x + d * 0.44, 2.04, z, 0.07, 0.12, 0.13, PINK)
    discOnFront(k, x + d * 0.18, 2.16, z + 0.21, 0.045, 0.03, INK)
    discOnFront(k, x + d * 0.24, 2.00, z + 0.21, 0.05, 0.026, PINK)
    // Ears laid back, one behind the other
    for (const [dx, dz] of [[-0.02, 0.11], [-0.13, -0.11]]) {
      k.box(x + d * dx, 2.24, z + dz, 0.16, 0.54, 0.13, coat, d * 0.22)
    }
    k.box(x - d * 0.03, 2.33, z + 0.17, 0.08, 0.36, 0.06, PINK, d * 0.22)
  }
}

// 69. btlCatSconce (1×1, wall): 猫猫浴室灯（发光猫头把下巴和两只前爪搭在蓝色大鱼托座上）
function btlCatSconce(k: Kit, lamp: Kit) {
  const { coat, pale, accent } = COATS.cat
  // Chrome mounts flush at z = -0.86
  cylZ(k, 0, 1.46, -0.80, 0.32, 0.12, chrome)
  cylZ(k, 0, 2.06, -0.78, 0.50, 0.12, cream)
  cylZ(k, 0, 2.04, -0.68, 0.22, 0.16, chrome)

  // Fish bracket with a back fin (1.36 long, y = 1.20..1.68)
  fishOnFront(k, 0, 1.44, -0.78, 1.36, accent, 0.52)
  for (const sx of [0.02, 0.17]) k.box(sx, 1.34, -0.24, 0.06, 0.20, 0.08, cream, 0.2)

  // Glowing head resting on the fish (y = 1.66..2.43, middle at 2.05), paws over its front
  glowHead(k, lamp, 'cat', 0, 1.66, -0.36, 0.92, 0xfff0d8)
  for (const side of [-1, 1]) {
    k.box(side * 0.30, 1.46, -0.11, 0.20, 0.27, 0.24, coat)
    k.box(side * 0.30, 1.41, -0.08, 0.25, 0.13, 0.25, pale)
  }
}

// 70. btlDogMirror (2×1, wall): 狗狗镜前灯（整根发光大骨头灯管，中央小狗双爪扒在骨头上，两侧镀铬卡箍）
function btlDogMirror(k: Kit, lamp: Kit) {
  const { coat, pale, accent } = COATS.dog
  // Silver wall bar and red disc flush at the wall
  k.box(0, 1.98, -0.80, 2.90, 0.24, 0.12, silver)
  cylZ(k, 0, 2.44, -0.77, 0.50, 0.14, accent)
  cylZ(k, 0, 2.44, -0.67, 0.20, 0.10, chrome)
  for (const sx of [-0.98, 0.98]) {
    k.box(sx, 2.00, -0.68, 0.22, 0.20, 0.18, chrome)
    k.box(sx, 1.93, -0.50, 0.15, 0.34, 0.34, chrome)
  }

  // Glowing bone (3.50 long, middle at y = 2.10)
  bone(lamp, 0, 2.10, -0.50, 3.50, 0.21, 0.26, coolBathWhite)

  // Dog looking over the bone (y = 2.18..2.84)
  animalHead(k, 'dog', 0, 2.18, -0.38, 0.78)
  for (const side of [-1, 1]) {
    k.box(side * 0.27, 1.98, -0.28, 0.20, 0.30, 0.26, coat)
    k.box(side * 0.27, 1.93, -0.26, 0.25, 0.14, 0.27, pale)
  }
}

// 71. btlHamsterDuo (1×1, wall): 仓鼠双头灯（横枝上并排坐着两只仓鼠，各抱一颗发光瓜子）
function btlHamsterDuo(k: Kit, lamp: Kit) {
  const { coat, accent } = COATS.hamster
  // Yellow wall mount flush at z = -0.86 and a branch with pale cut ends (top y = 1.82)
  cylZ(k, 0, 1.72, -0.80, 0.26, 0.12, accent)
  cylZ(k, 0, 1.72, -0.66, 0.10, 0.20, walnutDark)
  cylX(k, 0, 1.72, -0.50, 0.11, 1.70, walnut)
  for (const side of [-1, 1]) cylX(k, side * 0.88, 1.72, -0.50, 0.08, 0.10, oakLight)
  k.box(0.06, 1.80, -0.50, 0.24, 0.06, 0.14, leafGreen, 0.5)
  k.box(-0.08, 1.80, -0.48, 0.22, 0.06, 0.13, leafGreen, -0.5)

  for (const hx of [-0.47, 0.47]) {
    k.box(hx, 1.78, -0.56, 0.42, 0.52, 0.34, coat)
    for (const side of [-1, 1]) {
      k.box(hx + side * 0.16, 1.78, -0.32, 0.15, 0.10, 0.22, PINK)
      arm(k, 'hamster', hx + side * 0.20, 2.14, -0.46, hx + side * 0.15, 2.00, -0.20, 0.10)
    }
    animalHead(k, 'hamster', hx, 2.24, -0.50, 0.50)

    // Glowing seed held in front (y = 1.82..2.26, middle at 2.04) with two dark stripes
    lamp.cyl(hx, 1.82, -0.22, 0.10, 0.12, warmMilk, 0.16)
    lamp.cyl(hx, 1.93, -0.22, 0.16, 0.33, warmMilk, 0.05)
    for (const side of [-1, 1]) k.box(hx + side * 0.05, 1.90, -0.10, 0.035, 0.20, 0.06, walnutDark, side * 0.12, -0.25)
  }
}

// 72. btlSheepBubble (1×1, ceiling): 绵羊泡泡灯（圆盘羊毛卷，羊头戴浴帽探在前缘，四周粘着大小泡泡）
function btlSheepBubble(k: Kit, lamp: Kit) {
  k.cyl(0, 4.08, 0, 0.50, 0.12, COATS.sheep.accent, 0.48)
  fleece(k, lamp, 0, 0, 0.46, 4.10, 3.50, coolBathWhite)
  for (let i = 0; i < 8; i++) {
    const a = (i * PI) / 4 + PI / 8
    fleece(k, lamp, cos(a) * 0.52, sin(a) * 0.52, 0.34, i % 2 ? 4.04 : 4.00, 3.58, i % 2 ? coolSpaWhite : pureBathLight)
  }

  // Head with a blue shower cap (y = 3.46..4.14, face up to z = 0.86)
  const z = 0.545
  animalHead(k, 'sheep', 0, 3.46, z, 0.56)
  k.cyl(0, 3.88, z, 0.37, 0.07, white)
  k.cyl(0, 3.93, z, 0.33, 0.14, 0x5cc0f0, 0.35)
  k.cyl(0, 4.02, z, 0.35, 0.12, 0x5cc0f0, 0.20)

  // Soap bubbles on the fleece: glowing ones and blue glass ones
  for (const [bx, by, bz, r] of [[-0.64, 3.60, 0.56, 0.12], [0.72, 3.56, 0.48, 0.10], [-0.78, 3.74, 0.16, 0.08]]) {
    brickOrb(lamp, bx, by, bz, r, coolSpaWhite)
  }
  for (const [bx, by, bz, r] of [[0.60, 3.74, 0.64, 0.09], [0.76, 3.66, 0.20, 0.10], [-0.78, 3.58, 0.36, 0.07]]) {
    brickOrb(k, bx, by, bz, r, glassTint)
  }
}

// 73. tlCatNight (1×1, wall): 猫猫小夜灯（猫趴在发光圆窗的窗檐上，环纹尾巴垂在窗前）
function tlCatNight(k: Kit, lamp: Kit) {
  const { coat, pale } = COATS.cat
  // Round window flush at z = -0.86 with crossed bars (middle at y = 1.85) and a shelf on top
  cylZ(k, 0, 1.85, -0.77, 0.58, 0.18, walnut)
  cylZ(lamp, 0, 1.85, -0.66, 0.47, 0.12, softAmberNight)
  k.box(0, 1.41, -0.60, 0.08, 0.88, 0.08, walnut)
  k.box(0, 1.81, -0.60, 0.88, 0.08, 0.08, walnut)
  k.box(0, 2.30, -0.63, 1.30, 0.09, 0.40, oakLight)

  // Lying cat, head at the right, one paw hanging over the edge
  lounging(k, 'cat', -0.04, 2.38, -0.50, 0.80, 0.48, 1)
  k.box(0.50, 2.22, -0.33, 0.14, 0.26, 0.18, coat)
  k.box(0.50, 2.17, -0.29, 0.19, 0.12, 0.21, pale)
  k.box(0.24, 2.36, -0.24, 0.17, 0.10, 0.28, pale)
  ringedTail(
    k,
    [
      [-0.52, 2.52, -0.48],
      [-0.70, 2.44, -0.38],
      [-0.72, 2.14, -0.36],
      [-0.62, 1.84, -0.38],
      [-0.42, 1.68, -0.42],
      [-0.22, 1.72, -0.44],
    ],
    0.12,
  )
}

// 74. tlDogLantern (1×1, solid): 狗狗提灯（系红围巾的小狗直立站着，嘴里横叼木棍，棍头挂着发光提灯）
function tlDogLantern(k: Kit, lamp: Kit) {
  const { coat, dark, pale, accent } = COATS.dog
  const dx = -0.20, z = -0.10
  k.cyl(0, 0, 0, 0.86, 0.12, oakLight, 0.84)

  // Dog upright on its hind legs (y = 0.12..2.03)
  for (const side of [-1, 1]) {
    k.box(dx + side * 0.17, 0.12, z, 0.22, 0.48, 0.30, coat)
    k.box(dx + side * 0.18, 0.12, z + 0.11, 0.30, 0.14, 0.46, pale)
    arm(k, 'dog', dx + side * 0.30, 1.28, z, dx + side * 0.38, 0.88, z + 0.08, 0.16)
  }
  k.box(dx, 0.52, z, 0.56, 0.98, 0.44, coat)
  onFront(k, dx, 0.94, z + 0.22, 0.34, 0.70, 0.03, pale)
  seg(k, dx - 0.10, 0.64, z - 0.18, dx - 0.40, 0.98, z - 0.30, 0.14, dark)
  k.box(dx, 1.35, z, 0.64, 0.14, 0.52, accent)
  k.box(dx - 0.17, 1.04, z + 0.28, 0.15, 0.36, 0.08, accent, -0.08)
  animalHead(k, 'dog', dx, 1.46, z + 0.04, 0.68)

  // Stick across the mouth, rising to the hook at the right
  polyline(
    k,
    [
      [dx - 0.36, 1.57, 0.30],
      [dx + 0.50, 1.60, 0.30],
      [0.54, 1.96, 0.27],
      [0.62, 2.14, 0.26],
    ],
    0.10,
    walnut,
  )

  // Lantern (glow y = 1.50..1.90) hanging from the stick
  const lx = 0.62, lz = 0.26
  k.box(lx, 1.98, lz, 0.05, 0.14, 0.05, gold)
  k.cyl(lx, 1.88, lz, 0.23, 0.13, navy, 0.09)
  lamp.cyl(lx, 1.49, lz, 0.16, 0.42, warmGlow)
  for (let i = 0; i < 4; i++) {
    const a = (i * PI) / 2 + PI / 4
    k.box(lx + cos(a) * 0.17, 1.46, lz + sin(a) * 0.17, 0.05, 0.46, 0.05, navy)
  }
  k.cyl(lx, 1.41, lz, 0.22, 0.09, navy)
}

// 75. tlHamsterTube (1×1, wall): 仓鼠管道灯（黄色弯头接出发光竖管，蓝色管环，仓鼠从管口探头，双爪扒住管沿）
function tlHamsterTube(k: Kit, lamp: Kit) {
  const { accent } = COATS.hamster
  const z = -0.42, ringBlue = 0x5cc0f0
  // Yellow elbow out of the wall and an upper wall clamp, both flush at z = -0.86
  cylZ(k, 0, 1.34, -0.80, 0.32, 0.12, ringBlue)
  cylZ(k, 0, 1.34, -0.62, 0.22, 0.36, accent)
  k.cyl(0, 1.10, z, 0.17, 0.14, accent, 0.27)
  k.cyl(0, 1.23, z, 0.27, 0.30, accent)
  cylZ(k, 0, 2.02, -0.80, 0.24, 0.12, ringBlue)
  k.box(0, 1.95, -0.66, 0.14, 0.14, 0.24, accent)

  // Glowing upright tube (y = 1.56..2.32, middle at 1.94) with blue rings
  lamp.cyl(0, 1.56, z, 0.25, 0.76, warmMilk)
  k.cyl(0, 1.48, z, 0.32, 0.12, ringBlue)
  k.cyl(0, 1.90, z, 0.29, 0.08, ringBlue)
  k.cyl(0, 2.28, z, 0.36, 0.13, ringBlue)
  // Seeds on their way up
  for (const [sx, sy, tilt] of [[-0.05, 1.68, 0.3], [0.06, 2.06, -0.4]]) k.box(sx, sy, -0.18, 0.07, 0.14, 0.06, INK, tilt)

  // Hamster peeping out of the top (ears to y = 2.94)
  animalHead(k, 'hamster', 0, 2.38, z + 0.02, 0.54)
  for (const side of [-1, 1]) k.box(side * 0.16, 2.30, -0.08, 0.13, 0.17, 0.12, PINK)
}

// 76. tlSheepCeiling (1×1, ceiling): 绵羊顶灯（光滑发光圆罩外圈一环白羊毛卷，前缘羊脸与两只前蹄，后面小圆尾）
function tlSheepCeiling(k: Kit, lamp: Kit) {
  const { coat, pale, accent } = COATS.sheep
  k.cyl(0, 4.08, 0, 0.44, 0.12, accent, 0.42)
  k.cyl(0, 3.86, 0, 0.60, 0.24, coat, 0.48)

  // Smooth glowing dome (y = 3.48..3.90)
  lamp.cyl(0, 3.48, 0, 0.40, 0.16, cloudCream, 0.54)
  lamp.cyl(0, 3.63, 0, 0.54, 0.27, warmMilk, 0.56)

  // Ring of white curls
  for (let i = 0; i < 10; i++) {
    const a = (i * PI) / 5
    k.cyl(cos(a) * 0.58, 3.72, sin(a) * 0.58, 0.22, i % 2 ? 0.30 : 0.34, coat, 0.19)
  }
  k.cyl(0, 3.66, -0.77, 0.08, 0.16, coat, 0.09)
  for (const sx of [-0.52, 0.52]) {
    k.box(sx, 3.52, 0.38, 0.15, 0.24, 0.15, pale)
    k.box(sx, 3.46, 0.38, 0.19, 0.09, 0.19, cedar)
  }
  animalHead(k, 'sheep', 0, 3.46, 0.55, 0.54)
}

// 77. slCatWall (2×1, wall): 猫猫画灯（橡木金边的猫咪肖像，上方黄铜灯条，一只猫趴在灯条上翘着环纹尾巴）
function slCatWall(k: Kit, lamp: Kit) {
  const { coat, pale, accent } = COATS.cat
  // Portrait flush at z = -0.86 (y = 1.02..2.08)
  k.box(0, 1.02, -0.80, 1.76, 1.06, 0.12, oakDark)
  k.box(0, 1.09, -0.74, 1.60, 0.92, 0.08, gold)
  k.box(0, 1.16, -0.70, 1.44, 0.78, 0.06, accent)
  onFront(k, 0, 1.23, -0.67, 0.76, 0.14, 0.026, coat)
  for (const side of [-1, 1]) onFront(k, side * 0.16, 1.71, -0.67, 0.20, 0.20, 0.05, coat, PI / 4)
  onFront(k, 0, 1.50, -0.67, 0.64, 0.46, 0.05, coat)
  animalFace(k, 'cat', 0, 1.49, -0.62, 0.62)

  // Brass gallery bar on two wall arms, glowing strip below it (y = 2.24..2.38)
  for (const sx of [-1.02, 1.02]) {
    k.box(sx, 2.30, -0.80, 0.28, 0.32, 0.12, brass)
    cylZ(k, sx, 2.46, -0.60, 0.07, 0.34, brassDark)
  }
  cylX(k, 0, 2.46, -0.42, 0.11, 2.70, brass)
  for (const sx of [-1.38, 1.38]) cylX(k, sx, 2.46, -0.42, 0.14, 0.12, gold)
  lamp.box(0, 2.24, -0.42, 2.50, 0.16, 0.20, galleryWarm)

  // Cat lying on the bar, head at the left, legs hanging down in front
  lounging(k, 'cat', 0.02, 2.55, -0.42, 0.92, 0.50, -1)
  for (const px of [-0.62, -0.24]) {
    k.box(px, 2.40, -0.18, 0.13, 0.26, 0.16, coat)
    k.box(px, 2.34, -0.13, 0.18, 0.12, 0.19, pale)
  }
  ringedTail(
    k,
    [
      [0.50, 2.74, -0.42],
      [0.76, 2.72, -0.42],
      [0.94, 2.90, -0.42],
      [0.94, 3.12, -0.42],
      [0.78, 3.26, -0.42],
    ],
    0.13,
  )
}

// 78. slDogReading (1×1, solid): 狗狗阅读灯（小狗坐在底座上捧读红皮书，身后灯杆顶着戴学士帽的发光狗头灯罩）
function slDogReading(k: Kit, lamp: Kit) {
  const { accent } = COATS.dog
  k.cyl(0, 0, 0, 0.86, 0.14, enamelGreen, 0.84)
  k.cyl(0, 0.12, 0, 0.78, 0.06, gold)
  k.cyl(0, 0.10, -0.40, 0.09, 2.10, brass)
  for (const by of [0.18, 1.44]) k.cyl(0, by, -0.40, 0.14, 0.11, brassDark)

  // Dog reading: open book tilted up towards its face
  sitting(k, 'dog', 0, 0.18, 0.06, 0.58, false)
  sittingCollar(k, 0, 0.18, 0.06, 0.58, emerald)
  for (const side of [-1, 1]) {
    arm(k, 'dog', side * 0.26, 0.60, 0.16, side * 0.30, 0.50, 0.56, 0.13)
    k.box(side * 0.15, 0.50, 0.62, 0.30, 0.05, 0.36, accent, side * 0.12, -0.35)
    k.box(side * 0.15, 0.547, 0.603, 0.26, 0.05, 0.32, white, side * 0.12, -0.35)
  }

  // Glowing dog's head (y = 2.12..2.89, middle at 2.50) with a navy scholar's cap (top y = 3.12)
  const z = -0.12
  glowHead(k, lamp, 'dog', 0, 2.12, z, 0.92, 0xffe6bc)
  k.box(0, 2.87, z, 0.66, 0.12, 0.54, navy)
  k.box(0, 2.98, z, 1.04, 0.07, 0.86, navy)
  k.cyl(0, 3.03, z, 0.07, 0.07, gold)
  k.box(0.27, 3.03, z + 0.12, 0.60, 0.04, 0.05, gold, 0, 0, -0.42)
  k.box(0.56, 2.74, z + 0.24, 0.06, 0.35, 0.06, gold)
  k.box(0.56, 2.64, z + 0.24, 0.12, 0.14, 0.12, gold)
}

// 79. slHamsterDesk (1×1, solid): 仓鼠蘑菇灯（草地上的发光大蘑菇，仓鼠坐在伞下，一手扶着大铅笔）
function slHamsterDesk(k: Kit, lamp: Kit) {
  const mx = -0.06, mz = -0.06
  k.cyl(0, 0, 0, 0.86, 0.14, grassDark, 0.84)
  k.cyl(0, 0.12, 0, 0.80, 0.10, leafGreen, 0.77)

  // Mushroom stem with a skirt, glowing cap with cream dots (y = 1.64..2.32, middle at 1.98)
  k.cyl(mx, 0.18, mz, 0.30, 0.44, cream, 0.21)
  k.cyl(mx, 0.60, mz, 0.21, 1.02, cream, 0.19)
  k.cyl(mx, 1.38, mz, 0.33, 0.09, cream, 0.23)
  k.cyl(mx, 1.59, mz, 0.62, 0.08, 0xffe3b8, 0.68)
  lamp.cyl(mx, 1.64, mz, 0.73, 0.20, 0xff9a6a, 0.80)
  lamp.cyl(mx, 1.83, mz, 0.80, 0.27, 0xff9a6a, 0.61)
  lamp.cyl(mx, 2.09, mz, 0.61, 0.23, 0xff9a6a, 0.26)
  for (let i = 0; i < 9; i++) {
    const low = i < 6
    const a = low ? (i * PI) / 3 + PI / 6 : ((i - 6) * PI * 2) / 3 + PI / 2
    const r = low ? 0.65 : 0.37
    k.cyl(mx + cos(a) * r, low ? 1.98 : 2.20, mz + sin(a) * r, 0.12, 0.10, cream, 0.09)
  }

  // Hamster sitting under the cap with a pencil and a seed
  const hx = 0.26, hz = 0.28
  sitting(k, 'hamster', hx, 0.22, hz, 0.56, false)
  k.cyl(0.62, 0.22, 0.44, 0.09, 0.10, PINK)
  k.cyl(0.62, 0.30, 0.44, 0.065, 0.56, gold)
  k.cyl(0.62, 0.86, 0.44, 0.065, 0.12, cream, 0.03)
  k.cyl(0.62, 0.96, 0.44, 0.03, 0.06, INK, 0.012)
  arm(k, 'hamster', hx + 0.20, 0.64, hz + 0.06, 0.56, 0.62, 0.48, 0.12)
  arm(k, 'hamster', hx - 0.20, 0.64, hz + 0.06, hx - 0.06, 0.48, hz + 0.28, 0.12)
  sunflowerSeed(k, hx - 0.04, 0.52, hz + 0.33, 0.19)

  // Small red mushroom and grass at the left
  k.cyl(-0.48, 0.18, 0.38, 0.08, 0.22, cream)
  k.cyl(-0.48, 0.36, 0.38, 0.19, 0.14, 0xef5943, 0.08)
  for (const [dx, h, tilt] of [[-0.08, 0.20, 0.35], [0, 0.29, 0], [0.08, 0.23, -0.35]]) {
    k.box(-0.18 + dx, 0.18, 0.62, 0.09, h, 0.09, grassDark, tilt)
  }
}

// 80. slRabbitCeiling (2×2, ceiling): 兔兔顶灯（圆形发光板，前缘白兔头，双长耳贴着灯面向两侧外伸，十根胡萝卜放射围边）
function slRabbitCeiling(k: Kit, lamp: Kit) {
  const { coat } = COATS.rabbit
  // Oak ceiling plate flush at y = 4.20 and an oak ring on the panel
  k.cyl(0, 4.06, 0, 0.88, 0.14, oakLight, 0.86)
  k.cyl(0, 3.90, 0, 1.14, 0.18, oak, 1.02)

  // Round glowing panel (y = 3.56..3.94)
  lamp.cyl(0, 3.56, 0, 1.14, 0.18, warmMilk, 1.30)
  lamp.cyl(0, 3.72, 0, 1.30, 0.22, cloudCream, 1.27)

  // Carrots around the rim, tips outwards, leaving the front to the head
  for (let i = 0; i < 10; i++) {
    const a = ((126 + i * 32) * PI) / 180
    const len = 0.56, r = 0.16
    k.cyl(cos(a) * 1.52, 3.79 - len / 2, sin(a) * 1.52, r, len, carrotOrange, r * 0.3, a - PI / 2, PI / 2)
    k.box(cos(a) * 1.46, 3.90, sin(a) * 1.46, 0.05, 0.05, 0.18, carrotGroove, 0, 0, -a)
    for (const turn of [-0.4, 0, 0.4]) {
      k.box(cos(a) * 1.18, 3.80, sin(a) * 1.18, 0.34, 0.17, 0.10, leafGreen, 0, 0, -a + turn)
    }
  }

  // Head at the front edge (y = 3.46..4.12, face up to z = 1.69)
  const s = 0.78, z = 1.30
  k.box(0, 3.46, z, s, 0.84 * s, 0.74 * s, coat)
  animalFace(k, 'rabbit', 0, 3.46 + 0.42 * s, z + 0.37 * s, s)
  // Long ears lying outwards, pink on top
  for (const side of [-1, 1]) {
    const turn = side * 0.30
    k.box(side * 0.82, 3.97, 1.12, 1.00, 0.14, 0.28, coat, 0, 0, turn)
    k.box(side * 0.84, 4.00, 1.12, 0.76, 0.135, 0.13, PINK, 0, 0, turn)
  }
}

// 81. hlCatNeon (2×1, wall): 猫猫霓虹灯（带尖耳轮廓的深色背板+冰蓝猫头轮廓灯管与外伸胡须+橙色小鱼灯管）
function hlCatNeon(k: Kit, lamp: Kit) {
  const cx = 0.74
  const iceBlue = 0x4cc4ff, paleBlue = 0xd2f0ff
  // Dark acrylic backing flush at z = -0.86, with two pointed ears on its top edge
  k.box(0, 1.10, -0.79, 3.50, 1.16, 0.14, ebony)
  k.box(0, 1.20, -0.71, 3.30, 0.96, 0.06, charcoal)
  for (const side of [-1, 1]) {
    k.box(cx + side * 0.42, 1.96, -0.79, 0.68, 0.68, 0.14, ebony, PI / 4)
    k.box(cx + side * 0.42, 2.04, -0.71, 0.52, 0.52, 0.06, charcoal, PI / 4)
  }
  for (const sx of [-1.62, 1.62]) {
    for (const sy of [1.24, 2.12]) cylZ(k, sx, sy, -0.67, 0.08, 0.12, chrome)
  }

  // Outline of the cat's head in one closed tube (y = 1.24..2.68)
  polyline(
    lamp,
    mirrored(cx, -0.58, [
      [0.14, 2.14], [0.42, 2.60], [0.60, 2.08], [0.64, 1.76], [0.56, 1.46], [0.34, 1.30],
    ]),
    0.12,
    iceBlue,
  )
  for (const side of [-1, 1]) {
    // Slit eyes, whiskers and mouth
    cylZ(lamp, cx + side * 0.25, 1.82, -0.62, 0.10, 0.14, rgbTeal)
    k.box(cx + side * 0.25, 1.75, -0.55, 0.035, 0.14, 0.06, INK)
    lamp.box(cx + side * 0.62, 1.63, -0.55, 0.40, 0.05, 0.10, paleBlue, side * 0.14)
    lamp.box(cx + side * 0.62, 1.50, -0.55, 0.40, 0.05, 0.10, paleBlue, -side * 0.10)
    lamp.box(cx + side * 0.065, 1.46, -0.63, 0.15, 0.06, 0.12, paleBlue, side * 0.5)
  }
  lamp.box(cx, 1.58, -0.61, 0.15, 0.10, 0.14, rgbMagenta)
  for (const [dx, h] of [[-0.12, 0.13], [0, 0.18], [0.12, 0.13]]) lamp.box(cx + dx, 2.08 - h, -0.62, 0.06, h, 0.12, lavaOrange)

  // Fish swimming towards the cat: tube outline over a solid orange body
  const fx = -0.94, fy = 1.62
  const half: ReadonlyArray<readonly [number, number]> = [
    [0.44, 0], [0.28, 0.19], [0.02, 0.26], [-0.22, 0.16], [-0.34, 0.05], [-0.56, 0.24],
  ]
  const fish: [number, number, number][] = half.map(([dx, dy]) => [fx + dx, fy + dy, -0.58])
  for (const [dx, dy] of [...half].reverse().slice(0, -1)) fish.push([fx + dx, fy - dy, -0.58])
  fish.push(fish[0])
  polyline(lamp, fish, 0.11, lavaOrange)
  k.box(fx + 0.04, fy - 0.17, -0.66, 0.62, 0.34, 0.10, COATS.cat.coat)
  k.box(fx - 0.45, fy - 0.13, -0.66, 0.18, 0.26, 0.10, COATS.cat.coat)
  cylZ(lamp, fx + 0.24, fy + 0.04, -0.60, 0.05, 0.14, studioWhite)
  lamp.box(fx - 0.02, fy - 0.12, -0.61, 0.06, 0.24, 0.12, amberJar, 0.2)
  // Bubbles above the fish
  for (const [bx, by, r] of [[-0.42, 1.96, 0.06], [-0.26, 2.08, 0.045], [-0.52, 2.10, 0.035]]) cylZ(lamp, bx, by, -0.63, r, 0.12, paleBlue)

  for (const [px, py] of [[cx - 0.64, 1.76], [cx + 0.64, 1.76], [cx, 2.14], [cx, 1.30]]) {
    k.box(px, py - 0.09, -0.67, 0.18, 0.18, 0.10, slate)
  }
}

// 82. hlDogSpot (1×1, solid): 狗狗聚光灯（三只大爪子撑起的三脚架，小狗坐在红色圆台上，头顶舞台聚光灯筒）
function hlDogSpot(k: Kit, lamp: Kit) {
  const { coat, dark, pale, accent } = COATS.dog
  // Tripod on three dog's paws
  for (let i = 0; i < 3; i++) {
    const a = PI / 2 + (i * PI * 2) / 3
    seg(k, cos(a) * 0.64, 0.14, sin(a) * 0.64, 0, 0.92, 0, 0.14, ebony, 0.14, 0.04)
    k.box(cos(a) * 0.66, 0, sin(a) * 0.66, 0.42, 0.20, 0.28, coat, 0, 0, -a)
    for (const turn of [-0.14, 0, 0.14]) {
      k.box(cos(a + turn) * 0.84, 0, sin(a + turn) * 0.84, 0.14, 0.12, 0.10, pale, 0, 0, -a)
    }
  }
  k.cyl(0, 0.78, 0, 0.17, 0.22, charcoal)
  k.cyl(0, 0.97, 0, 0.58, 0.12, accent)
  k.cyl(0, 1.00, 0, 0.61, 0.05, gold)

  sitting(k, 'dog', 0, 1.09, -0.10, 0.56)
  sittingCollar(k, 0, 1.09, -0.10, 0.56, 0x5cc0f0)
  seg(k, 0.08, 1.26, -0.28, 0.36, 1.56, -0.40, 0.13, dark)

  // Spotlight on the head: yoke, barrel along Z and flaps (middle at y = 2.46)
  k.cyl(0, 2.05, -0.06, 0.22, 0.09, charcoal)
  k.box(0, 2.12, -0.06, 0.80, 0.09, 0.16, charcoal)
  for (const side of [-1, 1]) {
    k.box(side * 0.36, 2.14, -0.06, 0.10, 0.42, 0.20, charcoal)
    cylX(k, side * 0.43, 2.46, -0.06, 0.09, 0.10, gold)
  }
  cylZ(k, 0, 2.47, -0.10, 0.28, 0.66, ebony)
  for (const fx of [-0.13, 0, 0.13]) k.box(fx, 2.30, -0.45, 0.07, 0.34, 0.10, slate)
  cylZ(k, 0, 2.47, 0.24, 0.31, 0.10, gold)
  cylZ(lamp, 0, 2.47, 0.29, 0.26, 0.09, warmBulb)
  k.box(0, 2.74, 0.38, 0.50, 0.08, 0.30, charcoal, 0, -0.44)
  for (const side of [-1, 1]) k.box(side * 0.34, 2.24, 0.38, 0.08, 0.46, 0.30, charcoal, 0, 0, side * 0.44)
}

// 83. hlHamsterLava (1×1, solid): 仓鼠熔岩灯（戴洋红耳机的仓鼠搂着发光熔岩瓶，瓶盖是带圆耳的仓鼠头顶）
function hlHamsterLava(k: Kit, lamp: Kit) {
  const { coat } = COATS.hamster
  // Round pedestal table with a violet stem and a glowing rim (top y = 0.92)
  k.cyl(0, 0, 0, 0.72, 0.14, ebony, 0.66)
  k.cyl(0, 0.14, 0, 0.34, 0.66, rgbViolet, 0.24)
  k.cyl(0, 0.76, 0, 0.78, 0.07, ebony)
  lamp.cyl(0, 0.81, 0, 0.82, 0.05, rgbMagenta)
  k.cyl(0, 0.84, 0, 0.78, 0.08, ebony)

  // Lava bottle (glow y = 1.06..1.78) with blobs, its cap shaped like the top of a hamster's head
  const bx = -0.30
  k.cyl(bx, 0.92, 0, 0.32, 0.16, chrome, 0.24)
  lamp.cyl(bx, 1.06, 0, 0.24, 0.24, lavaPink, 0.31)
  lamp.cyl(bx, 1.30, 0, 0.31, 0.48, lavaOrange, 0.20)
  for (const [ox, by, oz, r] of [[-0.10, 1.24, 0.19, 0.13], [0.04, 1.46, 0.17, 0.10], [-0.07, 1.62, 0.13, 0.08]]) {
    brickOrb(lamp, bx + ox, by, oz, r, amberJar)
  }
  k.cyl(bx, 1.75, 0, 0.25, 0.14, coat, 0.26)
  k.cyl(bx, 1.88, 0, 0.26, 0.12, coat, 0.13)
  for (const side of [-1, 1]) {
    cylZ(k, bx + side * 0.19, 2.00, 0, 0.12, 0.12, coat)
    cylZ(k, bx + side * 0.19, 2.00, 0.05, 0.07, 0.07, PINK)
  }

  // Hamster hugging the bottle from the right, with headphones
  const hx = 0.38, hz = 0.02, s = 0.60
  sitting(k, 'hamster', hx, 0.92, hz, s, false)
  arm(k, 'hamster', hx - 0.20, 1.36, hz + 0.12, bx + 0.12, 1.39, 0.32, 0.13)
  arm(k, 'hamster', hx - 0.10, 1.20, hz + 0.22, bx + 0.08, 1.14, 0.31, 0.13)
  for (const side of [-1, 1]) {
    cylX(k, hx + side * 0.33, 1.72, hz + 0.04, 0.14, 0.12, rgbMagenta)
    k.box(hx + side * 0.33, 1.76, hz + 0.04, 0.06, 0.40, 0.10, ebony)
  }
  k.box(hx, 2.12, hz + 0.04, 0.78, 0.07, 0.13, ebony)
}

// 84. hlSheepCeiling (2×2, ceiling): 绵羊光环灯（冷白与紫色双层发光圆环外包一圈白羊毛卷，前缘羊头与两只前蹄）
function hlSheepCeiling(k: Kit, lamp: Kit) {
  const { coat, pale } = COATS.sheep
  // Dark hub flush at y = 4.20 with four struts to the ring
  k.cyl(0, 4.04, 0, 0.50, 0.16, ebony, 0.48)
  lamp.cyl(0, 3.94, 0, 0.30, 0.12, rgbViolet, 0.34)
  for (let i = 0; i < 4; i++) {
    const a = (i * PI) / 2 + PI / 4
    seg(k, cos(a) * 0.36, 4.11, sin(a) * 0.36, cos(a) * 1.36, 3.92, sin(a) * 1.36, 0.13, charcoal)
  }

  // Two glowing rings (y = 3.52..3.80)
  ring(lamp, 0, 3.66, 0, 1.16, 16, 0.24, 0.28, 0xe2ecff)
  ring(lamp, 0, 3.72, 0, 0.96, 16, 0.10, 0.12, rgbViolet)

  // Fleece around the ring, a round tail at the back
  for (let i = 0; i < 16; i++) {
    const a = (i * PI) / 8
    k.cyl(cos(a) * 1.47, 3.62, sin(a) * 1.47, 0.34, i % 2 ? 0.38 : 0.43, coat, 0.30)
  }
  k.cyl(0, 3.66, -1.74, 0.10, 0.20, coat, 0.12)

  for (const sx of [-0.66, 0.66]) {
    k.box(sx, 3.52, 1.50, 0.20, 0.30, 0.22, pale)
    k.box(sx, 3.45, 1.50, 0.25, 0.11, 0.27, cedar)
  }
  animalHead(k, 'sheep', 0, 3.46, 1.48, 0.74)
}

// =============================================================================
// 10) Fruit Lamps (21 — skins, leaves and emblems from fruit-motifs.ts)
// =============================================================================

// Lamp colours of the fruits. A custom lamp colour replaces all of them, so everything that tells the fruit apart
// (crease, pith, seeds, rind, leaves) is drawn in k on top of the glowing parts.
const peachGlow = 0xffc2a0
const peachBlush = 0xff9c7c
const lemonGlow = 0xffee7a
const melonGlow = 0xff737c
const melonGlowDeep = 0xff5a66

const veinColor = (leaf: number) => (leaf === LEAF ? LEAF_DARK : LEAF)

// Leaf lying flat, 0.08 thick, with a pointed tip. It grows from (x, y, z), the middle of its thickness, towards
// (cos a, sin a) in XZ and sinks by `droop`. `veins` counts pairs of side veins; -1 leaves out the midrib too.
function blade(
  k: Kit,
  x: number,
  y: number,
  z: number,
  a: number,
  len: number,
  w: number,
  c = LEAF,
  droop = 0,
  veins = 0,
) {
  const s = -sin(droop), co = cos(droop)
  // A box around (along, up, across) in the leaf, turned by q in its plane
  const put = (u: number, v: number, q: number, l: number, h: number, b: number, color: number, turn = 0) => {
    const along = u * co - v * s
    k.box(
      x + cos(a) * along - sin(a) * q,
      y + u * s + v * co - h / 2,
      z + sin(a) * along + cos(a) * q,
      l,
      h,
      b,
      color,
      atan2(s * cos(turn), co),
      Math.asin(-s * sin(turn)),
      atan2(co * sin(turn), cos(turn)) - a,
    )
  }
  const body = len - w / 2
  put(body / 2, 0, 0, body, 0.08, w, c)
  put(body, 0, 0, w * 0.707, 0.08, w * 0.707, c, PI / 4)
  if (veins < 0) return
  const dark = veinColor(c)
  put(len * 0.45, 0.04, 0, len * 0.8, 0.05, Math.max(0.045, w * 0.12), dark)
  for (let i = 0; i < veins; i++) {
    for (const side of [-1, 1]) put(len * (0.32 + 0.24 * i), 0.04, side * w * 0.2, w * 0.42, 0.05, 0.045, dark, -side * 0.75)
  }
}

// The same leaf standing upright and facing +Z, growing from (x, y, z) at angle a in the XY plane.
function leafUp(k: Kit, x: number, y: number, z: number, a: number, len: number, w: number, c = LEAF) {
  const body = len - w / 2
  const put = (u: number, dz: number, l: number, h: number, d: number, color: number, turn = 0) =>
    k.box(x + cos(a) * u, y + sin(a) * u - h / 2, z + dz, l, h, d, color, a + turn)
  put(body / 2, 0, body, w, 0.08, c)
  put(body, 0, w * 0.707, w * 0.707, 0.08, c, PI / 4)
  put(len * 0.45, 0.04, len * 0.8, Math.max(0.045, w * 0.12), 0.05, veinColor(c))
}

// Band over the side of a round body standing at (x, z), at angle a from +Z towards +X. `profile` lists [radius, y].
function meridian(
  k: Kit,
  x: number,
  z: number,
  a: number,
  profile: ReadonlyArray<readonly [number, number]>,
  w: number,
  c: number,
  d = 0.08,
) {
  for (let i = 0; i < profile.length - 1; i++) {
    const [r1, y1] = profile[i]
    const [r2, y2] = profile[i + 1]
    const m = (r1 + r2) / 2
    const len = hypot(r2 - r1, y2 - y1) + d * 0.3
    k.box(x + sin(a) * m, (y1 + y2) / 2 - len / 2, z + cos(a) * m, w, len, d, c, 0, atan2(r2 - r1, y2 - y1), a)
  }
}

// Seed on the side of a round body, middle at height cy.
function sideSeed(k: Kit, x: number, cy: number, z: number, r: number, a: number, s = 0.07) {
  k.box(x + sin(a) * r, cy - s * 0.85, z + cos(a) * r, s, s * 1.7, 0.08, SEED, 0, 0, a)
}

// Peach blossom on a branch: blossomOn() facing +Z with a pink disc behind the petals.
function bloom(k: Kit, x: number, y: number, z: number, s: number) {
  cylZ(k, x, y, z - 0.04, s * 0.35, 0.07, BLOSSOM)
  blossomOn(k, 'front', x, y, z, s)
}

// Glowing peach on a surface at y, 1.75 r high: the body of peachBall() with an unlit crease at angle `a`.
function glowPeach(k: Kit, lamp: Kit, x: number, y: number, z: number, r: number, a = 0.2, leaves = true) {
  lamp.cyl(x, y, z, r * 0.55, r * 0.5, peachBlush, r * 0.94)
  lamp.cyl(x, y + r * 0.46, z, r, r * 0.74, peachGlow)
  lamp.cyl(x, y + r * 1.16, z, r * 0.94, r * 0.46, peachBlush, r * 0.6)
  meridian(
    k,
    x,
    z,
    a,
    [[0.60, 0.06], [0.96, 0.48], [0.98, 1.18], [0.58, 1.62]].map(([pr, py]) => [pr * r, y + py * r] as const),
    Math.max(0.05, r * 0.11),
    FRUITS.peach.dark,
    Math.max(0.08, r * 0.18),
  )
  if (leaves) sprig(k, x, y + r * 1.58, z, r)
}

// Glowing lemon lying along X, middle at (x, cy, z), 3 r long, turned by `tilt` in the XY plane. Its tips and pores are unlit.
function glowLemon(k: Kit, lamp: Kit, x: number, cy: number, z: number, r: number, tilt = 0) {
  const { skin, dark } = FRUITS.lemon
  const barrel = (to: Kit, u: number, r0: number, len: number, c: number, r1 = r0) => {
    const end = u < 0 ? 1 : -1
    to.cyl(x + cos(tilt) * u * r, cy + sin(tilt) * u * r - (len * r) / 2, z, r0 * r, len * r, c, r1 * r, (end * PI) / 2 + tilt)
  }
  barrel(lamp, 0, 1, 1.0, lemonGlow)
  for (const side of [-1, 1]) {
    barrel(lamp, side * 0.78, 1, 0.62, lemonGlow, 0.54)
    barrel(k, side * 1.22, 0.36, 0.40, skin, 0.24)
    barrel(k, side * 1.44, 0.17, 0.20, dark, 0.13)
  }
  // Pores: [along the axis, angle from +Z upwards]
  for (const [u, b] of [[-0.34, 0.26], [0.30, 0.52], [0.02, 0.06], [0.36, -0.20], [-0.30, 0.84], [0.08, 1.05]]) {
    const v = sin(b) * 0.96
    const s = Math.max(0.045, r * 0.11)
    k.box(
      x + (cos(tilt) * u - sin(tilt) * v) * r,
      cy + (sin(tilt) * u + cos(tilt) * v) * r - s / 2,
      z + cos(b) * 0.96 * r,
      s,
      s,
      0.08,
      dark,
      0,
      -b,
    )
  }
}

// Glowing slice of lemon facing +Z, r in radius. The rind runs from z to z + depth, the pith on the segments to depth + 0.135.
function glowSlice(k: Kit, lamp: Kit, x: number, cy: number, z: number, r: number, depth: number) {
  const { skin, pale, dark } = FRUITS.lemon
  const front = z + depth
  cylZ(k, x, cy, z + depth / 2, r, depth, skin)
  cylZ(k, x, cy, front - 0.035, r * 0.90, 0.13, pale)
  cylZ(lamp, x, cy, front + 0.03, r * 0.81, 0.10, lemonGlow)
  for (let i = 0; i < 4; i++) k.box(x, cy - r * 0.045, front + 0.065, r * 1.68, r * 0.09, 0.09, pale, (i * PI) / 4 + PI / 8)
  cylZ(k, x, cy, front + 0.085, r * 0.17, 0.10, pale)
  for (const a of [0, 2.36, 4.71]) {
    k.box(x + cos(a) * r * 0.46, cy + sin(a) * r * 0.46 - 0.025, front + 0.085, 0.10, 0.05, 0.05, dark, a)
  }
}

// Slice of lemon under the ceiling, r in radius: a glowing drum below from y = low, h high, the cut face on top up to low + h + 0.19.
function ceilingSlice(k: Kit, lamp: Kit, x: number, z: number, r: number, low: number, h: number, bars: number, phase: number) {
  const { skin, pale } = FRUITS.lemon
  const top = low + h
  lamp.cyl(x, low, z, r * 0.86, h, lemonGlow, r * 0.95)
  k.cyl(x, top - 0.02, z, r, 0.13, skin)
  k.cyl(x, top, z, r * 0.90, 0.135, pale)
  lamp.cyl(x, top + 0.02, z, r * 0.81, 0.14, lemonGlow)
  for (let i = 0; i < bars; i++) {
    k.box(x, top + 0.09, z, r * 1.66, 0.095, Math.max(0.06, r * 0.075), pale, 0, 0, (i * PI) / bars + phase)
  }
  k.cyl(x, top + 0.09, z, r * 0.17, 0.12, pale)
}

// 85. klPeachCeiling (2×1, ceiling): 桃子吸顶灯（俯看为桃形的发光灯罩，桃尖朝前、果沟贯穿顶面，枝条两端大叶片平伸）
function klPeachCeiling(k: Kit, lamp: Kit) {
  const { dark, pale } = FRUITS.peach
  // Two cheeks and a pointed tip make the outline of a peach seen from above (glow y = 3.40..3.95)
  for (const side of [-1, 1]) {
    const x = side * 0.25, up = side > 0 ? 0.025 : 0
    lamp.cyl(x, 3.40, -0.10, 0.50, 0.16, peachBlush, 0.64)
    lamp.cyl(x, 3.54, -0.10, 0.66, 0.26 + up, peachGlow)
    lamp.cyl(x, 3.78, -0.10, 0.64, 0.15 + up, peachGlow, 0.48)
  }
  lamp.box(0, 3.42, 0.34, 0.54, 0.30, 0.54, peachBlush, 0, 0, PI / 4)
  lamp.box(0, 3.50, 0.40, 0.64, 0.36, 0.64, peachGlow, 0, 0, PI / 4)
  // Crease over the top and down the tip
  polyline(k, [[0, 3.95, -0.46], [0, 3.95, 0.30], [0, 3.86, 0.47], [0, 3.86, 0.83], [0, 3.46, 0.84]], 0.09, dark)

  // Ceiling plate flush at y = 4.20 and the twig that carries the leaves
  k.cyl(0, 4.06, -0.34, 0.42, 0.14, pale, 0.40)
  k.cyl(0, 3.90, -0.34, 0.24, 0.18, LEAF_DARK)
  cylX(k, 0, 4.00, -0.34, 0.07, 1.50, STEM)
  for (const side of [-1, 1]) {
    const flip = (a: number) => (side > 0 ? a : PI - a)
    blade(k, side * 0.70, 3.95, -0.24, flip(0.16), 1.18, 0.60, LEAF, 0.10, 2)
    blade(k, side * 0.60, 4.00, -0.42, flip(-0.35), 0.86, 0.36, LEAF_DARK, 0.04)
  }
  blossomOn(k, 'top', 1.02, 3.965, -0.18, 0.5)
}

// 86. klLemonSconce (1×1, wall): 柠檬壁灯（半颗柠檬切面朝前发光，枝条从墙座弯上来托住，挂一颗小柠檬与绿叶）
function klLemonSconce(k: Kit, lamp: Kit) {
  const cy = 2.05
  // Wooden discs flush at z = -0.86: one behind the lemon, one for the branch
  cylZ(k, 0, cy, -0.80, 0.42, 0.12, oakLight)
  cylZ(k, 0, 1.12, -0.80, 0.24, 0.12, oakLight)

  // Half a lemon, cut face to the front (y = 1.37..2.73)
  cylZ(k, 0, cy, -0.62, 0.34, 0.28, FRUITS.lemon.dark, 0.60)
  glowSlice(k, lamp, 0, cy, -0.50, 0.68, 0.16)

  // Branch up to the rind, a twig with a small lemon at the right
  polyline(k, [[0, 1.12, -0.76], [0, 1.02, -0.54], [-0.08, 1.06, -0.36], [-0.12, 1.24, -0.34], [0, 1.42, -0.42]], 0.13, STEM)
  polyline(k, [[-0.08, 1.06, -0.36], [0.28, 1.18, -0.36], [0.42, 1.00, -0.36]], 0.09, STEM)
  lemonBall(k, 0.42, 0.66, -0.36, 0.17, false)
  leafUp(k, -0.12, 1.16, -0.26, 2.62, 0.62, 0.30)
  leafUp(k, 0.22, 1.18, -0.28, 0.42, 0.62, 0.30, LEAF_DARK)
  k.box(0, 2.68, -0.42, 0.12, 0.20, 0.12, STEM)
  leafUp(k, 0.03, 2.80, -0.36, 0.42, 0.64, 0.30)
  leafUp(k, -0.03, 2.82, -0.46, 2.75, 0.52, 0.25, LEAF_DARK)
}

// 87. klMelonFloor (1×1, solid): 西瓜落地灯（整颗西瓜压着圆底座，瓜藤弯成灯杆，末端倒挂半个西瓜，红瓤朝下发光）
function klMelonFloor(k: Kit, lamp: Kit) {
  const { skin, dark, pale } = FRUITS.melon
  const x = 0.10
  k.cyl(0, 0, 0, 0.86, 0.09, skin, 0.84)
  k.cyl(0, 0.06, 0, 0.78, 0.07, pale)
  melonBall(k, 0.10, 0.13, 0.10, 0.60, 9)

  // Vine as the pole (top y = 3.12) with leaves and a tendril
  polyline(
    k,
    [
      [-0.62, 0.10, -0.42],
      [-0.72, 0.80, -0.42],
      [-0.62, 1.50, -0.34],
      [-0.72, 2.20, -0.24],
      [-0.56, 2.80, -0.10],
      [-0.22, 3.05, 0],
      [0.06, 3.00, 0],
      [x, 2.84, 0],
    ],
    0.13,
    LEAF_DARK,
  )
  blade(k, -0.64, 1.44, -0.32, 1.0, 0.62, 0.36, LEAF, 0.30, 1)
  blade(k, -0.70, 2.12, -0.22, 1.45, 0.58, 0.34, LEAF, 0.30, 1)
  blade(k, -0.24, 3.12, 0.02, 2.55, 0.52, 0.30, LEAF, 0.30)
  polyline(k, [[-0.66, 1.74, -0.28], [-0.48, 1.86, -0.12], [-0.38, 1.74, -0.08], [-0.46, 1.64, -0.08]], 0.05, LEAF)

  // Half a melon upside down: glowing flesh (y = 2.06..2.46) with seeds, white and striped rind above it
  lamp.cyl(x, 2.06, 0, 0.42, 0.16, melonGlowDeep, 0.54)
  lamp.cyl(x, 2.20, 0, 0.55, 0.26, melonGlow)
  k.cyl(x, 2.42, 0, 0.60, 0.10, pale)
  k.cyl(x, 2.50, 0, 0.66, 0.16, skin, 0.62)
  k.cyl(x, 2.64, 0, 0.62, 0.20, skin, 0.34)
  k.cyl(x, 2.78, 0, 0.16, 0.12, dark, 0.12)
  for (let i = 0; i < 8; i++) meridian(k, x, 0, (i * PI) / 4 + PI / 8, [[0.66, 2.52], [0.62, 2.66], [0.33, 2.85]], 0.13, dark)
  for (let i = 0; i < 9; i++) sideSeed(k, x, i % 2 ? 2.27 : 2.36, 0, 0.545, (i * 2 * PI) / 9 + 0.1)
}

// 88. blPeachNight (1×1, solid): 桃子小夜灯（桃粉圆矮桌上五片绿叶托着一颗发光桃子，桌脚上落着一朵桃花）
function blPeachNight(k: Kit, lamp: Kit) {
  const { accent, pale } = FRUITS.peach
  // Round pedestal table (top y = 0.93)
  k.cyl(0, 0, 0, 0.72, 0.12, accent, 0.70)
  k.cyl(0, 0.10, 0, 0.65, 0.07, pale)
  k.cyl(0, 0.12, 0, 0.26, 0.54, STEM, 0.22)
  k.cyl(0, 0.60, 0, 0.24, 0.16, STEM, 0.56)
  k.cyl(0, 0.74, 0, 0.82, 0.16, accent)
  k.cyl(0, 0.78, 0, 0.845, 0.07, pale)
  k.cyl(0, 0.86, 0, 0.74, 0.07, pale)
  blossomOn(k, 'top', 0.13, 0.17, 0.33, 0.52)

  // Cup of leaves and fallen petals between them
  for (let i = 0; i < 5; i++) {
    const a = PI / 2 + ((i + 0.5) * PI * 2) / 5
    blade(k, cos(a) * 0.16, 0.98, sin(a) * 0.16, a, 0.62, 0.34, i % 2 ? LEAF_DARK : LEAF, -0.14)
    if (i % 2 === 0) k.cyl(cos(a + 0.63) * 0.54, 0.91, sin(a + 0.63) * 0.54, 0.09, 0.05, BLOSSOM)
  }

  // Glowing peach (y = 0.96..1.80)
  glowPeach(k, lamp, 0, 0.96, 0, 0.48)
}

// 89. blLemonFloor (1×1, solid): 柠檬落地灯（柠檬切片底座长出树枝灯杆，顶端横着一颗发光大柠檬，枝上挂小柠檬）
function blLemonFloor(k: Kit, lamp: Kit) {
  // Base with a slice on top (y = 0.284) and the roots of the branch
  k.cyl(0, 0, 0, 0.86, 0.14, FRUITS.lemon.dark, 0.84)
  lemonSliceOn(k, 'top', 0, 0.14, 0, 1.56)
  k.cyl(0, 0.22, 0, 0.22, 0.22, STEM, 0.10)
  polyline(k, [[0, 0.30, 0], [-0.10, 0.86, -0.04], [0.06, 1.46, 0], [0, 1.98, 0]], 0.13, STEM)
  blade(k, -0.10, 0.36, 0.06, 2.35, 0.62, 0.30, LEAF, 0.05)

  // Two twigs with leaves, a small lemon under the right one
  seg(k, -0.08, 0.80, -0.04, -0.36, 1.06, 0.08, 0.08, STEM)
  blade(k, -0.32, 1.05, 0.08, 2.65, 0.52, 0.28, LEAF, 0.20)
  seg(k, 0.02, 1.30, 0, 0.36, 1.50, 0.12, 0.08, STEM)
  blade(k, 0.30, 1.50, 0.12, 0.15, 0.54, 0.28, LEAF_DARK, 0.20)
  seg(k, 0.36, 1.50, 0.12, 0.40, 1.24, 0.14, 0.06, STEM)
  lemonBall(k, 0.40, 0.92, 0.14, 0.17, false)

  // Glowing lemon (y = 1.90..2.82) in a calyx, a sprig on top
  k.cyl(0, 1.84, 0, 0.10, 0.14, LEAF_DARK, 0.26)
  glowLemon(k, lamp, 0, 2.36, 0, 0.46, 0.14)
  sprig(k, 0.04, 2.80, 0, 0.66)
}

// 90. blMelonCeiling (2×2, ceiling): 西瓜吸顶灯（横切的大圆西瓜，上下两面红瓤发光，瓜皮外圈竖条纹，四角各一簇瓜叶）
function blMelonCeiling(k: Kit, lamp: Kit) {
  const { skin, pale } = FRUITS.melon
  // Glowing flesh below the rind (y = 3.44..3.78) with seeds around its side
  lamp.cyl(0, 3.44, 0, 1.06, 0.14, melonGlowDeep, 1.20)
  lamp.cyl(0, 3.56, 0, 1.20, 0.22, melonGlow)
  for (let i = 0; i < 9; i++) sideSeed(k, 0, 3.645, 0, 1.18, (i * 2 * PI) / 9 + 0.2, 0.09)

  // White and striped rind, the cut face again on top
  k.cyl(0, 3.73, 0, 1.28, 0.09, pale)
  melonDrum(k, 0, 3.80, 0, 1.36, 0.20, 14)
  k.cyl(0, 3.92, 0, 1.27, 0.105, pale)
  lamp.cyl(0, 3.94, 0, 1.16, 0.11, melonGlow)
  for (let i = 0; i < 10; i++) {
    const a = (i * PI) / 5 + 0.15
    const r = i % 2 ? 0.62 : 0.92
    k.box(cos(a) * r, 4.02, sin(a) * r, 0.17, 0.06, 0.10, SEED, 0, 0, -a)
  }
  // Ceiling mount flush at y = 4.20
  k.cyl(0, 4.02, 0, 0.34, 0.18, skin, 0.32)

  // A cluster of three leaves towards each corner
  for (let i = 0; i < 4; i++) {
    const a = PI / 4 + (i * PI) / 2
    blade(k, cos(a) * 1.28, 3.92, sin(a) * 1.28, a, 0.86, 0.46, LEAF, 0.05)
    for (const side of [-1, 1]) {
      const b = a + side * 0.24
      blade(k, cos(b) * 1.28, 3.84, sin(b) * 1.28, a + side * 0.42, 0.62, 0.32, LEAF_DARK, 0.05, -1)
    }
  }
}

// 91. llPeachBranch (1×1, solid): 桃枝落地灯（弯曲桃枝作灯杆，一高一低挂两颗发光桃子，枝上桃花与叶片，脚边落一颗桃子）
function llPeachBranch(k: Kit, lamp: Kit) {
  const { accent, pale } = FRUITS.peach
  k.cyl(0, 0, 0, 0.86, 0.12, accent, 0.84)
  k.cyl(0, 0.10, 0, 0.74, 0.07, pale)

  // Trunk with an arm to each side (top y = 3.2)
  k.cyl(-0.15, 0.14, -0.15, 0.26, 0.26, STEM, 0.12)
  polyline(k, [[-0.15, 0.20, -0.15], [-0.28, 0.95, -0.18], [-0.12, 1.65, -0.18], [-0.28, 2.35, -0.14], [-0.12, 2.95, -0.08]], 0.17, STEM)
  polyline(k, [[-0.12, 2.95, -0.08], [0.20, 3.13, 0], [0.42, 3.03, 0.08], [0.42, 2.84, 0.08]], 0.17, STEM)
  polyline(k, [[-0.26, 2.28, -0.14], [-0.52, 2.34, 0.08], [-0.50, 1.90, 0.22]], 0.11, STEM)

  // Two glowing peaches (y = 2.06..2.80 and y = 1.28..1.84)
  glowPeach(k, lamp, 0.42, 2.06, 0.08, 0.42)
  glowPeach(k, lamp, -0.50, 1.28, 0.22, 0.32)

  // Blossoms on the branch, leaves, and a peach that has dropped
  bloom(k, -0.25, 2.56, -0.04, 0.52)
  bloom(k, 0.14, 3.12, 0.06, 0.5)
  bloom(k, -0.26, 0.86, -0.09, 0.5)
  blade(k, -0.14, 3.00, -0.06, 2.75, 0.62, 0.30, LEAF, 0.22)
  blade(k, -0.10, 1.66, -0.12, 0.35, 0.66, 0.32, LEAF, 0.22)
  peachBall(k, 0.36, 0.17, 0.30, 0.20)
}

// 92. llLemonCeiling (2×2, ceiling): 柠檬吸顶灯（五片发光柠檬切片由枝条托成一圈，中央叶簇下垂一颗发光小柠檬）
function llLemonCeiling(k: Kit, lamp: Kit) {
  // Hub flush at y = 4.20 with a rosette of leaves
  k.cyl(0, 4.06, 0, 0.44, 0.14, LEAF_DARK, 0.42)
  for (let i = 0; i < 5; i++) {
    const a = PI / 2 + (i * PI * 2) / 5
    const c = cos(a), s = sin(a), low = i % 2 ? 3.41 : 3.35
    ceilingSlice(k, lamp, c * 1.22, s * 1.22, 0.65, low, 0.25, 3, i * 0.4)
    seg(k, c * 0.30, 4.12, s * 0.30, c * 1.18, low + 0.45, s * 1.18, 0.11, STEM)
    const b = a + PI / 5
    blade(k, cos(b) * 0.22, 4.03, sin(b) * 0.22, b, 0.74, 0.44, LEAF, 0.10)
  }

  // Small glowing lemon in the middle (y = 3.38..3.86)
  k.cyl(0, 3.82, 0, 0.08, 0.26, STEM)
  glowLemon(k, lamp, 0, 3.62, 0, 0.24)
}

// 93. llMelonWall (2×1, wall): 西瓜壁灯（半圆形厚切西瓜，红瓤发光，瓜皮弧边在下，瓜藤从上方垂到两侧）
function llMelonWall(k: Kit, lamp: Kit) {
  const { skin, dark, pale } = FRUITS.melon
  const cy = 2.62
  // Striped rind and white from left to right around the lower half (outer radius 1.31, y down to 1.31)
  crescent(k, 0, cy, -0.58, 1.28, PI, 2 * PI, 12, 0.13, 0.56, skin, 1)
  for (let i = 0; i < 7; i++) {
    const a = PI + ((i + 0.5) * PI) / 7
    k.box(cos(a) * 1.26, cy + sin(a) * 1.26 - 0.09, -0.55, 0.10, 0.18, 0.54, dark, a)
  }
  crescent(k, 0, cy, -0.51, 1.17, PI, 2 * PI, 10, 0.15, 0.56, pale, 1)

  // Glowing flesh in seven rows (y = 1.535..2.62); the steps at their ends lie behind the white
  const row = 0.155
  for (let i = 0; i < 7; i++) {
    const down = (i + 0.5) * row
    lamp.box(0, cy - (i + 1) * row, -0.51, 2 * Math.sqrt(1.09 * 1.09 - down * down), row, 0.48, i < 5 ? melonGlow : melonGlowDeep)
  }
  for (const [deg, r] of [[196, 0.80], [226, 0.80], [255, 0.78], [285, 0.78], [314, 0.80], [344, 0.80], [212, 0.42], [270, 0.42], [328, 0.42]]) {
    const a = (deg * PI) / 180
    k.box(cos(a) * r, cy + sin(a) * r - 0.045, -0.26, 0.17, 0.09, 0.08, SEED, a)
  }

  // Vine over the slice, leaves at both ends and a pair in the middle
  polyline(
    k,
    [
      [-1.68, 2.02, -0.62],
      [-1.60, 2.46, -0.62],
      [-1.24, 2.80, -0.62],
      [0, 2.88, -0.62],
      [1.24, 2.80, -0.62],
      [1.60, 2.46, -0.62],
      [1.68, 2.02, -0.62],
    ],
    0.12,
    LEAF_DARK,
  )
  for (const side of [-1, 1]) {
    const flip = (a: number) => (side > 0 ? a : PI - a)
    k.box(side * 0.70, 2.56, -0.62, 0.12, 0.28, 0.17, STEM)
    leafUp(k, side * 1.32, 2.78, -0.50, flip(0.62), 0.66, 0.36)
    leafUp(k, side * 1.66, 2.36, -0.50, flip(-1.75), 0.72, 0.38)
    leafUp(k, side * 0.02, 2.88, side > 0 ? -0.50 : -0.54, flip(0.42), 0.56, 0.30, side > 0 ? LEAF : LEAF_DARK)
  }
}

// 94. btlPeachCeiling (1×1, ceiling): 桃子浴室灯（贴顶的发光圆桃，果沟朝前，果蒂萼片外两片大叶向两侧垂下）
function btlPeachCeiling(k: Kit, lamp: Kit) {
  // Glowing peach (y = 3.38..3.98)
  lamp.cyl(0, 3.38, 0, 0.18, 0.10, peachBlush, 0.40)
  lamp.cyl(0, 3.45, 0, 0.44, 0.18, peachBlush, 0.64)
  lamp.cyl(0, 3.61, 0, 0.68, 0.23, peachGlow)
  lamp.cyl(0, 3.82, 0, 0.65, 0.16, peachGlow, 0.42)
  meridian(k, 0, 0, 0.16, [[0.46, 3.46], [0.66, 3.62], [0.67, 3.84], [0.38, 4.00]], 0.08, FRUITS.peach.dark, 0.12)

  // Mount flush at y = 4.20, sepals and leaves
  k.cyl(0, 3.96, 0, 0.17, 0.12, STEM)
  k.cyl(0, 4.06, 0, 0.28, 0.14, LEAF_DARK, 0.26)
  for (let i = 0; i < 5; i++) {
    const a = PI / 2 + 0.5 + (i * PI * 2) / 5
    blade(k, cos(a) * 0.08, 4.02, sin(a) * 0.08, a, 0.42, 0.20, LEAF_DARK, 0.10, -1)
  }
  blade(k, 0.14, 4.11, 0.06, 0.30, 0.84, 0.44, LEAF, 0.20, 2)
  blade(k, -0.14, 4.11, 0.06, PI - 0.45, 0.80, 0.40, LEAF, 0.20, 2)
}

// 95. btlLemonMirror (2×1, wall): 柠檬镜前灯（横枝上并排三片发光柠檬切片，中间一片最大，枝叶在切片之间伸出）
function btlLemonMirror(k: Kit, lamp: Kit) {
  // Silver wall bar flush at z = -0.86 and the branch in front of it
  k.box(0, 2.03, -0.80, 2.90, 0.24, 0.12, silver)
  cylX(k, 0, 2.15, -0.62, 0.10, 3.60, STEM)
  for (const side of [-1, 1]) cylX(k, side * 1.80, 2.15, -0.62, 0.07, 0.08, oakLight)

  // Three half lemons, cut faces to the front (glow y = 1.72..2.72)
  for (const [x, cy, r] of [[-1.19, 2.13, 0.51], [0, 2.22, 0.62], [1.19, 2.13, 0.51]]) {
    cylZ(k, x, cy, -0.60, r * 0.54, 0.26, FRUITS.lemon.dark, r * 0.88)
    glowSlice(k, lamp, x, cy, -0.50, r, 0.15)
  }

  for (const side of [-1, 1]) {
    const flip = (a: number) => (side > 0 ? a : PI - a)
    leafUp(k, side * 0.66, 2.20, -0.44, flip(1.42), 0.68, 0.30)
    leafUp(k, side * 0.68, 2.10, -0.44, flip(-1.40), 0.58, 0.28, LEAF_DARK)
    leafUp(k, side * 1.64, 2.18, -0.48, flip(1.15), 0.56, 0.26)
  }
}

// 96. btlMelonSconce (1×1, wall): 西瓜浴室灯（尖端朝上的发光西瓜角，瓜皮弧边朝下，瓜藤托座带卷须与叶片）
function btlMelonSconce(k: Kit, lamp: Kit) {
  const { skin, dark, pale } = FRUITS.melon
  // Green discs flush at z = -0.86: one behind the wedge, one for the vine
  cylZ(k, 0, 2.05, -0.80, 0.34, 0.12, LEAF_DARK)
  cylZ(k, 0, 2.05, -0.68, 0.18, 0.16, LEAF)
  cylZ(k, 0, 1.06, -0.80, 0.24, 0.12, LEAF_DARK)

  // Wedge with its point at (0, 2.72), half angle `h`: rows of flesh between two straight edges (glow y = 1.74..2.72)
  const tip = 2.72, h = 0.52, row = 0.14, z = -0.415, depth = 0.41
  for (let i = 0; i < 7; i++) {
    lamp.box(0, tip - (i + 1) * row, z, 2 * (i + 0.5) * row * Math.tan(h), row, depth, melonGlow)
  }
  for (const side of [-1, 1]) {
    const x = side * (sin(h) * 0.53 - cos(h) * 0.06), y = tip - cos(h) * 0.53 - sin(h) * 0.06
    lamp.box(x, y - 0.48, z, 0.12, 0.96, depth, melonGlow, side * h)
  }
  crescent(k, 0, tip, -0.45, 1.25, -PI / 2 - h - 0.02, -PI / 2 + h + 0.02, 5, 0.14, 0.42, skin, 1)
  crescent(k, 0, tip, -0.405, 1.13, -PI / 2 - h, -PI / 2 + h, 5, 0.15, 0.47, pale, 1)
  for (let i = 0; i < 5; i++) {
    const a = -PI / 2 + (i - 2) * 0.22
    k.box(cos(a) * 1.22, tip + sin(a) * 1.22 - 0.05, -0.4475, 0.09, 0.10, 0.465, dark, a)
  }
  for (const [sx, sy, a] of [[-0.24, 1.98, 0.32], [0, 1.90, 0], [0.24, 1.98, -0.32], [-0.11, 2.20, 0.2], [0.12, 2.20, -0.2]]) {
    k.box(sx, sy - 0.07, -0.20, 0.08, 0.14, 0.08, SEED, -a)
  }

  // Vine from the lower disc up to the rind, a curled tendril at the left
  polyline(k, [[0, 1.06, -0.76], [0.02, 0.98, -0.52], [0.24, 1.04, -0.40], [0.32, 1.26, -0.40], [0.22, 1.50, -0.42]], 0.12, LEAF_DARK)
  polyline(k, [[0.02, 0.98, -0.50], [-0.28, 1.04, -0.36], [-0.42, 1.24, -0.34], [-0.30, 1.36, -0.34], [-0.20, 1.26, -0.34]], 0.07, LEAF_DARK)
  leafUp(k, 0.28, 1.12, -0.30, 0.12, 0.60, 0.34)
  leafUp(k, -0.30, 1.06, -0.28, PI + 0.18, 0.54, 0.30)
  leafUp(k, 0.02, 1.00, -0.42, -1.45, 0.50, 0.30)
}

// 97. tlPeachNight (1×1, wall): 桃子壁灯（桃枝从墙座斜伸，挂一颗带两片叶的发光桃子，枝上两朵桃花）
function tlPeachNight(k: Kit, lamp: Kit) {
  const { accent, pale } = FRUITS.peach
  // Round backplate flush at z = -0.86
  cylZ(k, 0, 1.86, -0.80, 0.70, 0.12, accent)
  cylZ(k, 0, 1.86, -0.73, 0.60, 0.07, pale)

  // Branch from its own mount, the peach hangs from the bend
  cylZ(k, -0.54, 2.62, -0.80, 0.19, 0.12, accent)
  polyline(k, [[-0.54, 2.62, -0.78], [-0.52, 2.66, -0.46], [-0.18, 2.76, -0.30], [0, 2.62, -0.26], [0, 2.28, -0.26]], 0.12, STEM)
  polyline(k, [[-0.18, 2.76, -0.32], [0.34, 2.86, -0.36], [0.66, 2.78, -0.38]], 0.10, STEM)
  leafUp(k, 0.60, 2.80, -0.30, -0.75, 0.42, 0.24)
  leafUp(k, 0.52, 2.84, -0.34, 0.60, 0.46, 0.25, LEAF_DARK)

  // Glowing peach (y = 1.48..2.21)
  glowPeach(k, lamp, 0, 1.48, -0.26, 0.42)
  bloom(k, -0.24, 2.76, -0.205, 0.54)
  bloom(k, 0.28, 2.88, -0.275, 0.5)
}

// 98. tlLemonLantern (1×1, solid): 柠檬提灯（细灯杆弯钩上挂一只竖立的发光柠檬提灯，柠檬切片底座上放一颗柠檬）
function tlLemonLantern(k: Kit, lamp: Kit) {
  const { skin, dark } = FRUITS.lemon
  const px = -0.46, pz = -0.26
  k.cyl(0, 0, 0, 0.86, 0.16, dark, 0.84)
  lemonSliceOn(k, 'top', 0, 0.16, 0, 1.56)
  lemonBall(k, 0.30, 0.29, 0.42, 0.17)

  // Slim green pole with a hook (top y = 2.83)
  k.cyl(px, 0.26, pz, 0.15, 0.14, LEAF_DARK, 0.10)
  polyline(k, [[px, 0.30, pz], [px, 2.34, pz], [-0.36, 2.64, -0.18], [-0.06, 2.78, -0.02], [0.18, 2.68, 0.08], [0.24, 2.46, 0.10]], 0.10, LEAF_DARK)
  blade(k, px, 1.16, pz + 0.02, 1.15, 0.54, 0.28, LEAF, 0.28)
  blade(k, px, 1.72, pz + 0.02, 1.90, 0.52, 0.28, LEAF, 0.28)

  // Upright lemon (glow y = 1.28..2.10): pointed tip below, four seams, cap and handle
  const x = 0.24, z = 0.10
  lamp.cyl(x, 1.28, z, 0.17, 0.18, lemonGlow, 0.35)
  lamp.cyl(x, 1.44, z, 0.38, 0.50, lemonGlow)
  lamp.cyl(x, 1.92, z, 0.36, 0.18, lemonGlow, 0.17)
  k.cyl(x, 1.13, z, 0.06, 0.17, skin, 0.14)
  for (let i = 0; i < 6; i++) meridian(k, x, z, (i * PI) / 3 + 0.12, [[0.16, 1.28], [0.36, 1.45], [0.375, 1.94], [0.18, 2.10]], 0.05, dark, 0.09)
  k.cyl(x, 2.06, z, 0.23, 0.11, LEAF_DARK, 0.13)
  polyline(k, [[x - 0.13, 2.12, z], [x - 0.13, 2.34, z], [x, 2.43, z], [x + 0.13, 2.34, z], [x + 0.13, 2.12, z]], 0.05, STEM)
  blade(k, x + 0.10, 2.17, z, 0.45, 0.46, 0.25, LEAF, 0.30)
}

// 99. tlMelonCeiling (1×1, ceiling): 西瓜顶灯（半个西瓜切面朝下扣在顶上，条纹瓜皮在上，露出一圈带瓜子的发光红瓤）
function tlMelonCeiling(k: Kit, lamp: Kit) {
  const { skin, dark, pale } = FRUITS.melon
  // Glowing flesh (y = 3.40..3.72) with seeds
  lamp.cyl(0, 3.40, 0, 0.56, 0.12, melonGlowDeep, 0.70)
  lamp.cyl(0, 3.50, 0, 0.71, 0.22, melonGlow)
  for (let i = 0; i < 9; i++) sideSeed(k, 0, i % 2 ? 3.56 : 3.62, 0, 0.70, (i * 2 * PI) / 9 + 0.1)

  // White, striped rind and the mount flush at y = 4.20
  k.cyl(0, 3.69, 0, 0.78, 0.09, pale)
  k.cyl(0, 3.76, 0, 0.85, 0.16, skin)
  k.cyl(0, 3.90, 0, 0.83, 0.18, skin, 0.46)
  for (let i = 0; i < 9; i++) meridian(k, 0, 0, ((i + 0.5) * 2 * PI) / 9, [[0.85, 3.78], [0.84, 3.92], [0.44, 4.09]], 0.16, dark)
  k.cyl(0, 4.06, 0, 0.30, 0.14, dark, 0.28)
  blade(k, 0.24, 4.13, 0.10, 0.32, 0.56, 0.32, LEAF, 0.36)
  blade(k, -0.20, 4.13, 0.16, 2.30, 0.50, 0.28, LEAF, 0.36)
}

// 100. slPeachReading (1×1, solid): 桃子阅读灯（桃枝弯成灯臂，挂半颗切面朝前的发光桃子，果核居中，底座书本上放一颗桃子）
function slPeachReading(k: Kit, lamp: Kit) {
  const { skin, dark, accent, pale } = FRUITS.peach
  const x = 0.16, cy = 2.50
  k.cyl(0, 0, 0, 0.86, 0.14, accent, 0.84)
  k.cyl(0, 0.11, 0, 0.76, 0.07, pale)

  // Book and a whole peach on the base
  k.box(0.18, 0.17, 0.18, 0.88, 0.06, 0.62, emerald, 0, 0, 0.15)
  k.box(0.19, 0.21, 0.18, 0.80, 0.14, 0.55, white, 0, 0, 0.15)
  k.box(0.18, 0.33, 0.18, 0.88, 0.06, 0.62, emerald, 0, 0, 0.15)
  peachBall(k, 0.18, 0.39, 0.18, 0.28)

  // Branch bent into the arm (top y = 3.36)
  polyline(
    k,
    [
      [-0.46, 0.14, -0.34],
      [-0.58, 0.90, -0.40],
      [-0.46, 1.70, -0.42],
      [-0.58, 2.50, -0.40],
      [-0.38, 3.06, -0.26],
      [0, 3.28, -0.08],
      [x, 3.02, -0.02],
    ],
    0.14,
    STEM,
  )
  blade(k, -0.52, 1.28, -0.36, 0.95, 0.60, 0.30, LEAF, 0.28)
  blade(k, -0.54, 2.06, -0.36, 1.40, 0.56, 0.30, LEAF_DARK, 0.28)

  // Half a peach: skin behind, glowing cut face (y = 1.80..3.00) to the front, pointed below
  cylZ(k, x, cy, -0.24, 0.28, 0.24, skin, 0.55)
  cylZ(k, x, cy, -0.02, 0.58, 0.24, skin)
  k.box(x, cy - 0.65, -0.01, 0.56, 0.56, 0.18, skin, PI / 4)
  cylZ(lamp, x, cy, 0.08, 0.50, 0.16, peachGlow)
  lamp.box(x, cy - 0.60, 0.06, 0.47, 0.47, 0.15, peachGlow, PI / 4)
  // Red fibres around the stone
  cylZ(k, x, cy, 0.15, 0.25, 0.07, dark)
  for (let i = 0; i < 8; i++) {
    const a = (i * PI) / 4 + 0.2
    k.box(x + cos(a) * 0.29, cy + sin(a) * 0.29 - 0.025, 0.15, 0.16, 0.05, 0.07, dark, a)
  }
  cylZ(k, x, cy, 0.17, 0.19, 0.10, PIT)
  cylZ(k, x, cy, 0.21, 0.13, 0.10, PIT)
  for (const [dx, len] of [[-0.05, 0.16], [0.05, 0.13]]) k.box(x + dx, cy - len / 2, 0.265, 0.035, len, 0.04, STEM, 0.12)

  leafUp(k, x + 0.02, 3.08, 0.08, 0.45, 0.66, 0.32)
  leafUp(k, x - 0.02, 3.08, 0.02, 2.72, 0.50, 0.26, LEAF_DARK)
}

// 101. slLemonCeiling (2×2, ceiling): 柠檬顶灯（一片铺满灯面的发光大柠檬切片，八瓣果肉由白筋分开，八对绿叶围边）
function slLemonCeiling(k: Kit, lamp: Kit) {
  const { pale } = FRUITS.lemon
  const R = 1.48, low = 3.38, h = 0.38
  ceilingSlice(k, lamp, 0, 0, R, low, h, 4, PI / 8)
  // The membranes run down the glowing side, which narrows from 0.95 R to 0.86 R
  for (let i = 0; i < 8; i++) meridian(k, 0, 0, (i * PI) / 4 + PI / 8, [[R * 0.86, low + 0.03], [R * 0.94, low + h - 0.03]], 0.10, pale, 0.12)
  // Mount flush at y = 4.20
  k.cyl(0, 3.90, 0, 0.32, 0.30, LEAF_DARK, 0.30)

  // Pairs of leaves between the axes; the gaps leave the glowing side in view
  for (let i = 0; i < 8; i++) {
    const a = (i * PI) / 4 + PI / 8
    const b = a + 0.16
    blade(k, cos(a) * 1.38, 3.86, sin(a) * 1.38, a, 0.72, 0.36, LEAF, 0.04)
    blade(k, cos(b) * 1.38, 3.79, sin(b) * 1.38, b + 0.16, 0.48, 0.24, LEAF_DARK, 0.04, -1)
  }
}

// 102. slMelonWall (2×1, wall): 西瓜画灯（木框西瓜静物画，上方长条西瓜灯罩，两端为切面，下缘发光灯条带瓜子）
function slMelonWall(k: Kit, lamp: Kit) {
  const { skin, dark, flesh, pale } = FRUITS.melon
  // Still life flush at z = -0.86 (y = 0.92..2.12): a cut melon and a wedge on a table
  k.box(0, 0.92, -0.80, 2.10, 1.20, 0.12, walnut)
  k.box(0, 0.99, -0.75, 1.92, 1.06, 0.10, gold)
  k.box(0, 1.06, -0.72, 1.71, 0.92, 0.12, 0x9fdcf2)
  k.box(0, 1.03, -0.70, 1.76, 0.24, 0.14, oakLight)
  melonRoundOn(k, 'front', -0.38, 1.55, -0.63, 0.72)
  melonWedgeOn(k, 'front', 0.44, 1.47, -0.63, 0.60)
  leafOn(k, 'front', 0.02, 1.86, -0.65, 0.34, 0.17, 0.35)
  leafOn(k, 'front', 0.70, 1.86, -0.65, 0.26, 0.13, -0.4, LEAF_DARK)

  // Melon as the lampshade (middle at y = 2.58) on two wall arms; both ends show the cut
  const cy = 2.58, z = -0.42
  for (const sx of [-1.0, 1.0]) {
    k.box(sx, 2.42, -0.80, 0.28, 0.34, 0.12, LEAF_DARK)
    cylZ(k, sx, cy, -0.68, 0.09, 0.24, LEAF_DARK)
  }
  cylX(k, 0, cy, z, 0.21, 2.80, skin)
  for (let i = 0; i < 7; i++) cylX(k, (i - 3) * 0.40, cy, z, 0.235, 0.17, dark)
  cylX(k, 0, cy, z, 0.175, 2.86, pale)
  cylX(k, 0, cy, z, 0.135, 2.92, flesh)

  // Glowing strip (y = 2.18..2.44) with seeds on its front
  lamp.box(0, 2.18, z, 2.66, 0.26, 0.26, 0xffd9c0)
  for (let i = 0; i < 6; i++) k.box((i - 2.5) * 0.42, 2.215, -0.29, 0.07, 0.12, 0.06, SEED, i % 2 ? 0.25 : -0.25)

  // Stalk, leaves and a tendril on top
  k.box(0, 2.76, z, 0.13, 0.20, 0.12, STEM)
  leafUp(k, 0.02, 2.88, z + 0.04, 0.32, 0.62, 0.32)
  leafUp(k, -0.02, 2.88, z - 0.04, 2.85, 0.54, 0.28, LEAF_DARK)
  polyline(k, [[-0.02, 2.90, z - 0.09], [-0.10, 3.10, z - 0.09], [0.04, 3.18, z - 0.09], [0.10, 3.08, z - 0.09]], 0.05, LEAF)
}

// 103. hlPeachCeiling (2×2, ceiling): 桃花光环灯（五片发光桃花瓣围成大桃花，花蕊环绕中央一颗发光桃子）
function hlPeachCeiling(k: Kit, lamp: Kit) {
  const { dark } = FRUITS.peach
  // Petals (glow y = 3.36..3.85) with a pink rim; neighbours differ by 0.045 in height
  for (let i = 0; i < 5; i++) {
    const a = PI / 2 + (i * PI * 2) / 5
    const c = cos(a), s = sin(a)
    const top = 3.74 + [0, 0.045, 0, 0.045, 0.09][i]
    lamp.cyl(c * 1.10, 3.36, s * 1.10, 0.60, top - 3.64, 0xffc8d8, 0.69)
    lamp.cyl(c * 1.10, top - 0.30, s * 1.10, 0.69, 0.26, 0xffc8d8)
    k.cyl(c * 1.10, top - 0.10, s * 1.10, 0.75, 0.10, BLOSSOM)
    lamp.cyl(c * 1.10, top - 0.04, s * 1.10, 0.62, 0.0625, 0xffd6e2)
    // Veins
    for (const turn of [-0.32, 0, 0.32]) {
      const r = turn ? 1.12 : 1.18, b = a + turn * 0.75
      k.box(cos(b) * r, top - 0.02, sin(b) * r, turn ? 0.50 : 0.80, 0.07, 0.06, 0xff7fa3, 0, 0, -a - turn)
    }
  }

  // Glowing peach in the middle (y = 3.40..4.14) hanging from the mount at y = 4.20
  glowPeach(k, lamp, 0, 3.40, 0, 0.42, 0.2, false)
  k.cyl(0, 4.08, 0, 0.13, 0.12, STEM)
  for (const [a, len, c] of [[0.35, 0.62, LEAF], [PI - 0.5, 0.58, LEAF], [-1.4, 0.50, LEAF_DARK]]) {
    blade(k, cos(a) * 0.06, 4.15, sin(a) * 0.06, a, len, 0.28, c, 0.14, -1)
  }

  // Stamens around it
  for (let i = 0; i < 10; i++) {
    const a = (i * PI) / 5 + PI / 10
    const r = i % 2 ? 0.74 : 0.64
    seg(k, cos(a) * 0.38, 3.86, sin(a) * 0.38, cos(a) * r, 3.94, sin(a) * r, 0.05, BLOSSOM_HEART)
    k.cyl(cos(a) * r, 3.91, sin(a) * r, 0.07, 0.08, dark)
  }
}

// 104. hlLemonNeon (2×1, wall): 柠檬霓虹灯（带圆形切片轮廓的深色背板，明黄切片灯管与两片绿叶灯管）
function hlLemonNeon(k: Kit, lamp: Kit) {
  const cx = -0.64, cy = 2.02
  const neonLemon = 0xffe04a, paleLemon = 0xfff8b8, neonLeaf = 0x5cf06a
  // Dark acrylic backing flush at z = -0.86, a round part behind the slice
  k.box(0, 1.14, -0.79, 3.50, 1.16, 0.14, ebony)
  k.box(0, 1.24, -0.71, 3.30, 0.96, 0.06, charcoal)
  cylZ(k, cx, cy, -0.79, 0.98, 0.09, ebony)
  cylZ(k, cx, cy, -0.73, 0.87, 0.15, charcoal)
  cylZ(k, cx, cy, -0.65, 0.69, 0.06, FRUITS.lemon.dark)
  for (const sx of [-1.63, 1.63]) {
    for (const sy of [1.27, 2.17]) cylZ(k, sx, sy, -0.67, 0.08, 0.12, chrome)
  }

  // Slice: rind, pith and eight membranes (y = 1.22..2.82)
  const circle = (r: number, n: number) =>
    Array.from({ length: n + 1 }, (_, i): [number, number, number] => {
      const a = (i * 2 * PI) / n
      return [cx + cos(a) * r, cy + sin(a) * r, -0.57]
    })
  polyline(lamp, circle(0.75, 16), 0.12, neonLemon)
  polyline(lamp, circle(0.58, 10), 0.06, paleLemon)
  for (let i = 0; i < 8; i++) {
    const a = (i * PI) / 4 + PI / 8
    lamp.box(cx + cos(a) * 0.33, cy + sin(a) * 0.33 - 0.04, -0.60, 0.40, 0.08, 0.17, paleLemon, a)
  }
  cylZ(lamp, cx, cy, -0.60, 0.09, 0.21, paleLemon)

  // Two leaves on a twig: outline and midrib over solid green blades
  const bx = 0.36
  for (const [by, turn, len, half] of [[1.72, 0.38, 1.26, 0.21], [1.46, -0.10, 1.16, 0.17]]) {
    const at = (u: number, v: number): [number, number, number] => [
      bx + cos(turn) * u * len - sin(turn) * v * half,
      by + sin(turn) * u * len + cos(turn) * v * half,
      turn > 0 ? -0.55 : -0.60,
    ]
    polyline(lamp, [at(0.04, 0), at(0.32, 1), at(0.66, 0.86), at(1, 0), at(0.66, -0.86), at(0.32, -1), at(0.04, 0)], 0.09, neonLeaf)
    const [mx, my, mz] = at(0.46, 0)
    lamp.box(mx, my - 0.03, mz, len * 0.62, 0.06, 0.09, neonLeaf, turn)
    const [sx, sy] = at(0.50, 0)
    k.box(sx, sy - half * 0.8, turn > 0 ? -0.66 : -0.685, len * 0.56, half * 1.6, 0.08, LEAF_DARK, turn)
  }
  polyline(lamp, [[0.15, 1.90, -0.60], [0.23, 1.64, -0.60], [0.40, 1.46, -0.60]], 0.14, amberJar)
  seg(lamp, 0.23, 1.68, -0.60, 0.42, 1.74, -0.60, 0.14, amberJar)

  // Dark clips under the tubes
  for (const [px, py] of [[cx, cy + 0.75], [cx - 0.75, cy], [cx, cy - 0.75], [cx + 0.75, cy]]) {
    k.box(px, py - 0.09, -0.65, 0.18, 0.18, 0.12, slate)
  }
}

// 105. hlMelonLava (1×1, solid): 西瓜熔岩灯（切面朝上的半个西瓜作底座，瓶内红色熔岩与瓜子，瓶盖为带瓜蒂的瓜皮）
function hlMelonLava(k: Kit, lamp: Kit) {
  const { skin, dark, flesh, pale } = FRUITS.melon
  // Half a melon, cut face up (top y = 0.74)
  k.cyl(0, 0, 0, 0.50, 0.32, skin, 0.80)
  melonDrum(k, 0, 0.30, 0, 0.82, 0.38, 12)
  k.cyl(0, 0.60, 0, 0.75, 0.11, pale)
  k.cyl(0, 0.62, 0, 0.67, 0.12, flesh)
  for (let i = 0; i < 9; i++) {
    const a = (i * 2 * PI) / 9 + 0.15
    k.box(cos(a) * 0.54, 0.70, sin(a) * 0.54, 0.14, 0.07, 0.08, SEED, 0, 0, -a)
  }

  // Lava bottle (glow y = 0.84..1.82) in a white collar
  k.cyl(0, 0.72, 0, 0.40, 0.15, pale, 0.34)
  lamp.cyl(0, 0.84, 0, 0.30, 0.28, melonGlowDeep, 0.38)
  lamp.cyl(0, 1.10, 0, 0.38, 0.72, melonGlow, 0.27)
  for (const [bx, by, bz, r] of [[-0.14, 1.12, 0.26, 0.14], [0.22, 1.28, 0.20, 0.12], [0.02, 1.48, 0.26, 0.11], [-0.16, 1.64, 0.18, 0.09], [0.24, 1.00, -0.10, 0.13]]) {
    brickOrb(lamp, bx, by, bz, r, 0xff9a90)
  }
  for (const [a, sy, r] of [[0.75, 1.52, 0.33], [-0.72, 1.40, 0.345], [0.12, 1.26, 0.365], [1.45, 1.36, 0.35], [0.40, 1.72, 0.29], [-0.30, 0.98, 0.345], [2.4, 1.50, 0.33], [-1.7, 1.24, 0.365]]) {
    sideSeed(k, 0, sy, 0, r, a, 0.065)
  }

  // Cap of striped rind with a curly stalk (top y = 2.2)
  k.cyl(0, 1.78, 0, 0.34, 0.15, skin)
  k.cyl(0, 1.91, 0, 0.33, 0.13, skin, 0.17)
  for (let i = 0; i < 6; i++) meridian(k, 0, 0, ((i + 0.5) * PI) / 3, [[0.34, 1.80], [0.335, 1.93], [0.17, 2.05]], 0.12, dark, 0.07)
  polyline(k, [[0, 2.00, 0], [0.02, 2.16, 0], [0.14, 2.20, 0.04]], 0.08, STEM)
  blade(k, 0.02, 2.10, 0.02, 2.70, 0.40, 0.22, LEAF, 0.20)
}

export const furnitureLighting: Readonly<Record<string, FurnitureBuilder>> = {
  // Kitchen Lighting (15)
  klWarmBarSconce,
  klCopperGooseneck,
  klDiningFloorArc,
  klMasonJarLamp,
  klMarblePillarLamp,
  klFlushPanelCeiling,
  klTrackSpotCeiling,
  klSheepCeiling,
  klCatSconce,
  klDogFloor,
  klHamsterJar,
  klRabbitCeiling,
  klPeachCeiling,
  klLemonSconce,
  klMelonFloor,

  // Bedroom Lighting (15)
  blPleatedFloor,
  blMoonNightLamp,
  blBrassWallSconce,
  blPaperLanternTall,
  blCrystalBedside,
  blCloudFlushCeiling,
  blStarryRingCeiling,
  blRabbitMoon,
  blCatFloor,
  blDogBedside,
  blHamsterNut,
  blSheepCeiling,
  blPeachNight,
  blLemonFloor,
  blMelonCeiling,

  // Living Room Lighting (15)
  llArchMarbleFloor,
  llTripodLinenFloor,
  llTiffanyStandLamp,
  llLinearWallLight,
  llTorchereGold,
  llCrystalFlushCeiling,
  llMolecularCeiling,
  llCatFloor,
  llDogArc,
  llHamsterSun,
  llSheepCeiling,
  llRabbitWall,
  llPeachBranch,
  llLemonCeiling,
  llMelonWall,

  // Bathroom Lighting (15)
  btlMirrorBarLight,
  btlGlobeWallSconce,
  btlTwinBrassSconce,
  btlSpaCandlePillar,
  btlWaterproofTower,
  btlHeaterPanelCeiling,
  btlMistRoundCeiling,
  btlRabbitSconce,
  btlCatSconce,
  btlDogMirror,
  btlHamsterDuo,
  btlSheepBubble,
  btlPeachCeiling,
  btlLemonMirror,
  btlMelonSconce,

  // Toilet Lighting (15)
  tlSensorNightLight,
  tlCylWallLamp,
  tlWoodBracketLamp,
  tlSlimCornerLamp,
  tlFrostedTubeWall,
  tlMiniDomeCeiling,
  tlWoodSquareCeiling,
  tlRabbitNight,
  tlCatNight,
  tlDogLantern,
  tlHamsterTube,
  tlSheepCeiling,
  tlPeachNight,
  tlLemonLantern,
  tlMelonCeiling,

  // Study Lighting (15)
  slBankerFloorLamp,
  slArchitectSwing,
  slReadingColumn,
  slPictureGalleryLight,
  slSmartRingFloor,
  slFullSpecCeiling,
  slOakFrameCeiling,
  slSheepFloor,
  slCatWall,
  slDogReading,
  slHamsterDesk,
  slRabbitCeiling,
  slPeachReading,
  slLemonCeiling,
  slMelonWall,

  // Hobby Room Lighting (15)
  hlStudioSoftbox,
  hlNeonWallBar,
  hlRgbCornerPole,
  hlStageSpotlight,
  hlLavaAmbientLamp,
  hlHaloRgbCeiling,
  hlGeoGridCeiling,
  hlRabbitNeon,
  hlCatNeon,
  hlDogSpot,
  hlHamsterLava,
  hlSheepCeiling,
  hlPeachCeiling,
  hlLemonNeon,
  hlMelonLava,
}
