import type { Kit } from '../bricks'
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

export const furnitureLighting: Readonly<Record<string, FurnitureBuilder>> = {
  // Kitchen Lighting (7)
  klWarmBarSconce,
  klCopperGooseneck,
  klDiningFloorArc,
  klMasonJarLamp,
  klMarblePillarLamp,
  klFlushPanelCeiling,
  klTrackSpotCeiling,

  // Bedroom Lighting (7)
  blPleatedFloor,
  blMoonNightLamp,
  blBrassWallSconce,
  blPaperLanternTall,
  blCrystalBedside,
  blCloudFlushCeiling,
  blStarryRingCeiling,

  // Living Room Lighting (7)
  llArchMarbleFloor,
  llTripodLinenFloor,
  llTiffanyStandLamp,
  llLinearWallLight,
  llTorchereGold,
  llCrystalFlushCeiling,
  llMolecularCeiling,

  // Bathroom Lighting (7)
  btlMirrorBarLight,
  btlGlobeWallSconce,
  btlTwinBrassSconce,
  btlSpaCandlePillar,
  btlWaterproofTower,
  btlHeaterPanelCeiling,
  btlMistRoundCeiling,

  // Toilet Lighting (7)
  tlSensorNightLight,
  tlCylWallLamp,
  tlWoodBracketLamp,
  tlSlimCornerLamp,
  tlFrostedTubeWall,
  tlMiniDomeCeiling,
  tlWoodSquareCeiling,

  // Study Lighting (7)
  slBankerFloorLamp,
  slArchitectSwing,
  slReadingColumn,
  slPictureGalleryLight,
  slSmartRingFloor,
  slFullSpecCeiling,
  slOakFrameCeiling,

  // Hobby Room Lighting (7)
  hlStudioSoftbox,
  hlNeonWallBar,
  hlRgbCornerPole,
  hlStageSpotlight,
  hlLavaAmbientLamp,
  hlHaloRgbCeiling,
  hlGeoGridCeiling,
}
