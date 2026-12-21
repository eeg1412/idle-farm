import type { Kit } from '../bricks'
import type { FurnitureBuilder } from './furniture-part3'

const { PI, cos, sin, atan2, hypot } = Math

// Palette harmonized with interior furniture-part1/2/3.ts
const oak = 0xd99b56
const oakLight = 0xe8b674
const oakDark = 0xb57536
const walnut = 0x6b3e26
const walnutDark = 0x4c2918
const beech = 0xe7c18a
const hinoki = 0xecc992
const hinokiDark = 0xc99f62
const cedar = 0x8f5633

const ebony = 0x1e222b
const charcoal = 0x2b313d
const slate = 0x4b5563
const steel = 0x8d99a8
const nickel = 0xb8c2cc
const chrome = 0xdce3ea
const silver = 0xe4e9ee

const brass = 0xd8a83c
const brassDark = 0xa97f26
const gold = 0xf0be43
const copper = 0xc96b3b
const copperLight = 0xe08955
const bronze = 0x4f3b2a
const bronzeDark = 0x35271c

const white = 0xf6f7f8
const ivory = 0xfaf4e6
const cream = 0xf7eedc
const marble = 0xf2f0eb
const marbleVein = 0xd4d0c7
const porcelain = 0xf4f3ef
const pebbleDark = 0x525962
const pebbleMid = 0x7b848e
const rope = 0xc8a46e
const glassTint = 0xcbe8f5

const enamelGreen = 0x236446
const emerald = 0x1d7a4c
const sage = 0x6a9c78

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
// Geometry Helpers (no LEGO studs!)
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

// 1. klWarmBarSconce (1×1, wall): 现代暖木背板+哑光黑金属支架+横向乳白磨砂玻璃灯罩壁灯
function klWarmBarSconce(k: Kit, lamp: Kit) {
  // Warm oak backplate flush at z = -0.96
  k.box(0, 1.84, -0.92, 1.46, 0.44, 0.08, oak)
  k.box(0, 1.88, -0.875, 1.36, 0.36, 0.02, oakLight)
  k.flat(0, 1.84, -0.878, 1.46, 0.03, 0.015, walnut)
  k.flat(0, 2.25, -0.878, 1.46, 0.03, 0.015, walnut)

  // Matte black metal support brackets + collar rings
  for (const sx of [-0.48, 0.48]) {
    k.box(sx, 1.99, -0.88, 0.10, 0.14, 0.06, charcoal)
    k.box(sx, 2.02, -0.78, 0.06, 0.07, 0.22, ebony)
    cylX(k, sx, 2.06, -0.66, 0.105, 0.07, charcoal)
  }

  // Horizontal frosted milk-white glowing glass bar + black end caps
  cylX(lamp, 0, 2.06, -0.66, 0.088, 1.18, warmMilk)
  cylX(k, -0.61, 2.06, -0.66, 0.095, 0.06, ebony)
  cylX(k, 0.61, 2.06, -0.66, 0.095, 0.06, ebony)
}

// 2. klCopperGooseneck (1×1, wall): 复古红铜弯管鹅颈壁灯+宽口珐琅绿/铜碗灯罩+下露暖光灯泡
function klCopperGooseneck(k: Kit, lamp: Kit) {
  // Vintage copper circular wall plate (back at z = -0.96)
  cylZ(k, 0, 2.14, -0.935, 0.22, 0.05, copper)
  cylZ(k, 0, 2.14, -0.90, 0.14, 0.04, copperLight)
  for (const [sx, sy] of [[-0.14, 2.14], [0.14, 2.14]]) {
    cylZ(k, sx, sy, -0.905, 0.022, 0.02, brass)
  }

  // Curved copper gooseneck arm
  polyline(
    k,
    [
      [0, 2.14, -0.90],
      [0, 2.38, -0.82],
      [0, 2.54, -0.66],
      [0, 2.58, -0.48],
      [0, 2.48, -0.34],
      [0, 2.30, -0.30],
    ],
    0.055,
    copper,
  )

  // Copper socket cap + wide enamel-green barn dome shade with copper rim
  k.cyl(0, 2.18, -0.30, 0.08, 0.14, copperLight, 0.065)
  k.cyl(0, 2.06, -0.30, 0.24, 0.14, enamelGreen, 0.10)
  k.cyl(0, 1.92, -0.30, 0.40, 0.15, enamelGreen, 0.24)
  k.cyl(0, 1.90, -0.30, 0.415, 0.03, copper, 0.40)

  // Glowing inner reflector & exposed warm Edison bulb beneath shade
  lamp.cyl(0, 1.93, -0.30, 0.34, 0.035, warmGlow, 0.26)
  sphere(lamp, 0, 1.84, -0.30, 0.105, warmBulb)
}

// 3. klDiningFloorArc (1×1, solid): 餐边黑色金属细弯弧落地灯+大理石圆底座+垂挂暖白锥形灯罩
function klDiningFloorArc(k: Kit, lamp: Kit) {
  // Heavy round white marble base offset slightly back-left
  const bx = -0.26
  const bz = -0.22
  k.cyl(bx, 0, bz, 0.36, 0.15, marble, 0.35)
  k.cyl(bx, 0.15, bz, 0.12, 0.05, brass, 0.09)
  k.flat(bx, 0.152, bz, 0.44, 0.008, 0.03, marbleVein, 0, 0, 0.4)

  // Slender black metal vertical post curving smoothly into an overhead dining arc
  k.cyl(bx, 0.19, bz, 0.038, 1.72, ebony)
  polyline(
    k,
    [
      [bx, 1.88, bz],
      [-0.22, 2.26, -0.16],
      [-0.08, 2.52, -0.04],
      [0.12, 2.62, 0.10],
      [0.28, 2.54, 0.20],
      [0.32, 2.34, 0.24],
    ],
    0.052,
    ebony,
  )

  // Hanging warm-white conical shade with brass top fitting
  const sx = 0.32
  const sz = 0.24
  k.cyl(sx, 2.24, sz, 0.055, 0.12, brass, 0.045)
  k.cyl(sx, 2.20, sz, 0.15, 0.05, ebony, 0.12)
  lamp.cyl(sx, 1.82, sz, 0.35, 0.39, warmShade, 0.145)
  k.cyl(sx, 1.80, sz, 0.36, 0.025, ebony, 0.355)
  sphere(lamp, sx, 1.82, sz, 0.09, warmBulb)
}

// 4. klMasonJarLamp (1×1, solid): 暖橡木窄高小边几+田园麻绳提手梅森玻璃罐灯（内含暖黄发光灯丝核心）
function klMasonJarLamp(k: Kit, lamp: Kit) {
  // Slender tall warm-oak side table (y = 0..1.04)
  for (const sx of [-0.36, 0.36]) {
    for (const sz of [-0.36, 0.36]) {
      k.box(sx, 0, sz, 0.085, 0.96, 0.085, oakDark)
    }
  }
  k.box(0, 0.26, 0, 0.72, 0.06, 0.72, oak)
  k.box(0, 0.32, 0.04, 0.42, 0.06, 0.34, cream)
  k.box(0, 0.88, 0, 0.76, 0.08, 0.76, oakDark)
  k.box(0, 0.96, 0, 0.92, 0.08, 0.92, oakLight)

  // Wooden coaster + mason jar glowing body with vertical glass corner ribs
  k.cyl(0, 1.04, 0, 0.25, 0.035, walnut)
  lamp.cyl(0, 1.075, 0, 0.185, 0.37, amberJar, 0.175)
  lamp.cyl(0, 1.15, 0, 0.075, 0.22, warmFilament, 0.06)
  for (let i = 0; i < 4; i++) {
    const a = (i * PI) / 2 + PI / 4
    k.box(cos(a) * 0.185, 1.08, sin(a) * 0.185, 0.03, 0.35, 0.03, glassTint, 0, 0, -a)
  }

  // Threaded metal mason lid & rustic arched hemp rope handle
  k.cyl(0, 1.44, 0, 0.175, 0.05, steel, 0.15)
  k.cyl(0, 1.49, 0, 0.155, 0.055, brassDark, 0.155)
  polyline(
    k,
    [
      [-0.17, 1.50, 0],
      [-0.19, 1.62, 0],
      [-0.10, 1.70, 0],
      [0.10, 1.70, 0],
      [0.19, 1.62, 0],
      [0.17, 1.50, 0],
    ],
    0.032,
    rope,
  )
}

// 5. klMarblePillarLamp (1×1, solid): 奶白大理石方柱台座+黄铜腰环+温润米白圆柱亚麻灯罩
function klMarblePillarLamp(k: Kit, lamp: Kit) {
  // Stepped cream-white marble square pillar pedestal
  k.box(0, 0, 0, 0.74, 0.09, 0.74, marble)
  k.box(0, 0.09, 0, 0.56, 0.86, 0.56, ivory)
  // Subtle stone veins on front and right faces
  k.flat(-0.08, 0.32, 0.285, 0.36, 0.025, 0.01, marbleVein, 0.35)
  k.flat(0.285, 0.50, 0.04, 0.01, 0.025, 0.34, marbleVein, 0, 0.3)

  // Brushed-brass waist band collar & top plinth trim
  k.box(0, 0.66, 0, 0.60, 0.08, 0.60, brass)
  k.box(0, 0.95, 0, 0.60, 0.06, 0.60, brass)
  k.cyl(0, 1.01, 0, 0.065, 0.11, brassDark)

  // Warm cream cylindrical linen drum shade with delicate brass edge piping
  k.cyl(0, 1.09, 0, 0.39, 0.025, brass)
  lamp.cyl(0, 1.115, 0, 0.38, 0.50, linenWarm, 0.365)
  k.cyl(0, 1.615, 0, 0.37, 0.025, brass)
  k.cyl(0, 1.64, 0, 0.045, 0.06, gold, 0.02)
}

// =============================================================================
// 2) Bedroom Lighting (5)
// =============================================================================

// 6. blPleatedFloor (1×1, solid): 复古胡桃木车旋立柱+经典奶油百褶扇形灯罩落地灯（立体折痕环片）
function blPleatedFloor(k: Kit, lamp: Kit) {
  // Turned vintage walnut base & baluster column
  k.cyl(0, 0, 0, 0.40, 0.08, walnutDark, 0.36)
  k.cyl(0, 0.08, 0, 0.28, 0.08, walnut, 0.16)
  k.cyl(0, 0.16, 0, 0.075, 0.40, walnut, 0.06)
  k.cyl(0, 0.56, 0, 0.06, 0.12, walnut, 0.12)
  k.cyl(0, 0.68, 0, 0.12, 0.12, walnutDark, 0.06)
  k.cyl(0, 0.80, 0, 0.065, 0.64, walnut, 0.055)
  k.cyl(0, 1.44, 0, 0.055, 0.10, walnut, 0.105)
  k.cyl(0, 1.54, 0, 0.105, 0.10, walnutDark, 0.055)
  k.cyl(0, 1.64, 0, 0.05, 0.22, brass)

  // Classic cream pleated flared shade: glowing cone + 16 radial 3D pleat fins
  lamp.cyl(0, 1.82, 0, 0.50, 0.54, warmShade, 0.23)
  const pleats = 16
  for (let i = 0; i < pleats; i++) {
    const a = (i * PI * 2) / pleats
    const rBot = 0.52
    const rTop = 0.245
    seg(
      lamp,
      cos(a) * rBot,
      1.82,
      sin(a) * rBot,
      cos(a) * rTop,
      2.36,
      sin(a) * rTop,
      0.042,
      i % 2 === 0 ? cream : warmMilk,
      0.058,
    )
  }
  k.cyl(0, 2.36, 0, 0.24, 0.04, brass, 0.14)
  k.cyl(0, 2.40, 0, 0.04, 0.09, walnut, 0.02)
}

// 7. blMoonNightLamp (1×1, solid): 简约原木圆几+木质十字支架+大颗温润乳白发光圆月球灯
function blMoonNightLamp(k: Kit, lamp: Kit) {
  // Minimalist round natural-oak side table with 3 splayed legs
  for (let i = 0; i < 3; i++) {
    const a = (i * PI * 2) / 3 + PI / 6
    seg(k, cos(a) * 0.44, 0, sin(a) * 0.44, cos(a) * 0.28, 0.78, sin(a) * 0.28, 0.065, oakDark)
  }
  k.cyl(0, 0.24, 0, 0.30, 0.04, oak)
  k.cyl(0, 0.78, 0, 0.50, 0.07, oakLight)

  // Interlocking wooden X-cradle stand supporting the moon sphere
  for (let i = 0; i < 4; i++) {
    const a = (i * PI) / 2 + PI / 4
    seg(k, cos(a) * 0.22, 0.85, sin(a) * 0.22, cos(a) * 0.26, 1.14, sin(a) * 0.26, 0.05, walnut)
    seg(k, 0, 0.94, 0, cos(a) * 0.24, 1.06, sin(a) * 0.24, 0.045, oak)
  }

  // Large warm milk-white glowing moon orb
  sphere(lamp, 0, 1.30, 0, 0.34, moonWhite)
  // Subtle lunar surface crater dimples in warm cream
  cylZ(lamp, -0.10, 1.40, 0.30, 0.075, 0.025, warmShade)
  cylZ(lamp, 0.14, 1.24, 0.30, 0.055, 0.025, warmShade)
  cylX(lamp, 0.30, 1.36, 0.08, 0.06, 0.025, warmShade)
}

// 8. blBrassWallSconce (1×1, wall): 黄铜圆形墙座+纤细竖杆+奶白玻璃郁金香灯罩床头壁灯
function blBrassWallSconce(k: Kit, lamp: Kit) {
  // Brushed brass circular wall backplate flush at z = -0.96
  cylZ(k, 0, 1.98, -0.935, 0.17, 0.05, brass)
  cylZ(k, 0, 1.98, -0.90, 0.10, 0.03, gold)
  // Horizontal arm + slender vertical stem with bottom finial
  cylZ(k, 0, 1.98, -0.80, 0.032, 0.24, brass)
  k.cyl(0, 1.62, -0.68, 0.03, 0.46, brass)
  k.cyl(0, 1.54, -0.68, 0.02, 0.08, gold, 0.045)
  k.cyl(0, 2.04, -0.68, 0.07, 0.06, gold, 0.11)

  // Upward-opening milk-white glass tulip shade with scalloped petal ribs
  lamp.cyl(0, 2.09, -0.68, 0.10, 0.15, warmMilk, 0.19)
  lamp.cyl(0, 2.24, -0.68, 0.19, 0.18, warmMilk, 0.25)
  for (let i = 0; i < 6; i++) {
    const a = (i * PI) / 3
    seg(
      lamp,
      cos(a) * 0.12,
      2.12,
      -0.68 + sin(a) * 0.12,
      cos(a) * 0.255,
      2.42,
      -0.68 + sin(a) * 0.255,
      0.045,
      ivory,
    )
  }
  sphere(lamp, 0, 2.26, -0.68, 0.08, warmBulb)
}

// 9. blPaperLanternTall (1×1, solid): 日式细木框立式宣纸灯笼（竹骨横格+通体柔和发光米白纸灯身）
function blPaperLanternTall(k: Kit, lamp: Kit) {
  // Four short Japanese wooden feet & lower square frame
  for (const sx of [-0.34, 0.34]) {
    for (const sz of [-0.34, 0.34]) {
      k.box(sx, 0, sz, 0.08, 0.12, 0.08, walnut)
      // Slender vertical corner posts rising full height
      k.box(sx, 0.12, sz, 0.065, 2.02, 0.065, cedar)
    }
  }
  // Bottom and top frame rails
  for (const fy of [0.12, 2.10]) {
    k.box(0, fy, -0.34, 0.74, 0.06, 0.065, cedar)
    k.box(0, fy, 0.34, 0.74, 0.06, 0.065, cedar)
    k.box(-0.34, fy, 0, 0.065, 0.06, 0.74, cedar)
    k.box(0.34, fy, 0, 0.065, 0.06, 0.74, cedar)
  }

  // Full-height softly glowing rice-paper column core
  lamp.box(0, 0.16, 0, 0.62, 1.94, 0.62, ricePaper)

  // Horizontal fine bamboo lattice crossbars on all 4 sides
  for (const by of [0.46, 0.80, 1.14, 1.48, 1.82]) {
    k.box(0, by, 0.33, 0.68, 0.032, 0.032, oak)
    k.box(0, by, -0.33, 0.68, 0.032, 0.032, oak)
    k.box(-0.33, by, 0, 0.032, 0.032, 0.68, oak)
    k.box(0.33, by, 0, 0.032, 0.032, 0.68, oak)
  }
}

// 10. blCrystalBedside (1×1, solid): 法式鎏金细柱边台+垂坠阶梯式水晶多面灯罩台灯
function blCrystalBedside(k: Kit, lamp: Kit) {
  // French gilded slender pedestal bedside table (y = 0..0.88)
  for (let i = 0; i < 3; i++) {
    const a = (i * PI * 2) / 3 + PI / 6
    const lx = cos(a) * 0.34
    const lz = sin(a) * 0.34
    k.cyl(lx, 0, lz, 0.035, 0.82, gold, 0.04)
    k.cyl(lx, 0, lz, 0.055, 0.05, brass)
  }
  k.cyl(0, 0.22, 0, 0.34, 0.035, brass)
  k.cyl(0, 0.80, 0, 0.45, 0.04, gold)
  k.cyl(0, 0.84, 0, 0.43, 0.05, marble)

  // Ornate gilded lamp base & fluted stem
  k.cyl(0, 0.89, 0, 0.17, 0.05, gold, 0.12)
  k.cyl(0, 0.94, 0, 0.04, 0.34, gold, 0.035)
  k.cyl(0, 1.24, 0, 0.09, 0.05, brass, 0.12)

  // Glowing inner core & tiered faceted crystal chandelier shade
  lamp.cyl(0, 1.28, 0, 0.15, 0.32, warmCrystal, 0.12)
  // Upper & lower gilded chandelier rings
  k.cyl(0, 1.57, 0, 0.24, 0.03, gold)
  k.cyl(0, 1.38, 0, 0.31, 0.03, gold)
  // Upper tier of 10 faceted crystal prisms
  for (let i = 0; i < 10; i++) {
    const a = (i * PI * 2) / 10
    lamp.box(cos(a) * 0.22, 1.39, sin(a) * 0.22, 0.055, 0.18, 0.055, i % 2 ? crystalIce : warmCrystal, 0, 0, a)
  }
  // Lower stepped tier of 12 cascading crystal prisms
  for (let i = 0; i < 12; i++) {
    const a = (i * PI * 2) / 12 + PI / 12
    const h = i % 2 === 0 ? 0.20 : 0.15
    lamp.box(cos(a) * 0.29, 1.38 - h, sin(a) * 0.29, 0.052, h, 0.052, i % 2 ? warmCrystal : crystalIce, 0, 0, a)
  }
  k.cyl(0, 1.60, 0, 0.12, 0.05, gold, 0.04)
  k.cyl(0, 1.65, 0, 0.035, 0.06, gold, 0.015)
}

// =============================================================================
// 3) Living Room Lighting (5)
// =============================================================================

// 11. llArchMarbleFloor (1×1, solid): 经典意式大抛物线钓鱼落地灯（厚重白大理石底座+大跨度银色弧杆+金属穹顶灯罩）
function llArchMarbleFloor(k: Kit, lamp: Kit) {
  // Iconic heavy white Carrara marble rectangular block base
  const bx = -0.50
  const bz = -0.14
  k.box(bx, 0, bz, 0.48, 0.56, 0.48, marble)
  k.box(bx, 0.54, bz, 0.44, 0.05, 0.44, ivory)
  k.flat(bx, 0.28, bz + 0.245, 0.34, 0.025, 0.01, marbleVein, 0.42)
  k.flat(bx + 0.245, 0.24, bz, 0.01, 0.025, 0.34, marbleVein, 0, -0.38)
  // Signature circular transport hole accent on side
  cylZ(k, bx, 0.36, bz, 0.075, 0.49, marbleVein)

  // Wide sweeping Italian parabolic chrome arch rod
  polyline(
    k,
    [
      [bx, 0.56, bz],
      [-0.48, 1.38, -0.12],
      [-0.36, 2.08, -0.06],
      [-0.12, 2.58, 0.04],
      [0.20, 2.80, 0.12],
      [0.48, 2.74, 0.18],
      [0.62, 2.50, 0.22],
    ],
    0.055,
    chrome,
  )

  // Polished metallic dome reflector shade + downward warm glowing lens
  const sx = 0.62
  const sz = 0.22
  k.cyl(sx, 2.40, sz, 0.12, 0.11, silver, 0.06)
  k.cyl(sx, 2.24, sz, 0.31, 0.17, chrome, 0.14)
  k.cyl(sx, 2.16, sz, 0.32, 0.08, silver, 0.31)
  lamp.cyl(sx, 2.12, sz, 0.27, 0.06, warmGlow, 0.28)
  sphere(lamp, sx, 2.10, sz, 0.095, warmBulb)
}

// 12. llTripodLinenFloor (1×1, solid): 北欧三脚原木斜撑支架+宽口浅米色亚麻鼓形大灯罩落地灯
function llTripodLinenFloor(k: Kit, lamp: Kit) {
  // Three tall splayed Nordic natural oak tripod legs
  for (let i = 0; i < 3; i++) {
    const a = (i * PI * 2) / 3 + PI / 6
    const fx = cos(a) * 0.64
    const fz = sin(a) * 0.64
    const tx = cos(a) * 0.11
    const tz = sin(a) * 0.11
    seg(k, fx, 0.05, fz, tx, 1.88, tz, 0.085, oak)
    k.cyl(fx, 0, fz, 0.05, 0.06, brass)
  }
  // Subtle triangular oak bracing ring + brushed brass top hub
  for (let i = 0; i < 3; i++) {
    const a1 = (i * PI * 2) / 3 + PI / 6
    const a2 = ((i + 1) * PI * 2) / 3 + PI / 6
    seg(k, cos(a1) * 0.44, 0.66, sin(a1) * 0.44, cos(a2) * 0.44, 0.66, sin(a2) * 0.44, 0.045, oakDark)
  }
  k.cyl(0, 1.78, 0, 0.14, 0.12, brass, 0.11)

  // Wide Scandinavian cream-linen drum shade
  k.cyl(0, 1.88, 0, 0.59, 0.03, oakLight)
  lamp.cyl(0, 1.91, 0, 0.58, 0.60, linenWarm, 0.54)
  k.cyl(0, 2.51, 0, 0.55, 0.03, oakLight)
  k.cyl(0, 2.53, 0, 0.05, 0.04, brass)
}

// 13. llTiffanyStandLamp (1×1, solid): 深青铜复古雕花灯杆+蒂芙尼彩色拼花玻璃圆顶灯罩（琥珀/翠绿/钴蓝/暖红格片）
function llTiffanyStandLamp(k: Kit, lamp: Kit) {
  // Ornate deep-bronze lotus base & carved vintage floor stem
  k.cyl(0, 0, 0, 0.42, 0.08, bronzeDark, 0.36)
  k.cyl(0, 0.08, 0, 0.30, 0.10, bronze, 0.14)
  for (let i = 0; i < 6; i++) {
    const a = (i * PI) / 3
    k.box(cos(a) * 0.24, 0.08, sin(a) * 0.24, 0.07, 0.08, 0.18, bronzeDark, 0, 0, -a)
  }
  k.cyl(0, 0.18, 0, 0.07, 1.74, bronze, 0.055)
  for (const ry of [0.68, 1.24, 1.76]) {
    k.cyl(0, ry, 0, 0.095, 0.07, bronzeDark, 0.095)
  }
  // Twin delicate brass pull-chains hanging beneath shade
  for (const sx of [-0.14, 0.14]) {
    k.cyl(sx, 1.62, 0, 0.015, 0.24, brass)
    k.cyl(sx, 1.58, 0, 0.032, 0.04, gold)
  }

  // Domed Tiffany stained-glass shade: warm core + dark bronze ribs + vibrant mosaic tiles
  lamp.cyl(0, 1.84, 0, 0.44, 0.24, tiffanyAmber, 0.34)
  lamp.cyl(0, 2.08, 0, 0.34, 0.20, warmGlow, 0.15)
  const mosaic = [tiffanyAmber, tiffanyEmerald, tiffanyCobalt, tiffanyRuby]
  const panels = 12
  for (let i = 0; i < panels; i++) {
    const a = (i * PI * 2) / panels
    const c1 = mosaic[i % mosaic.length]
    const c2 = mosaic[(i + 2) % mosaic.length]
    // Lower skirt stained-glass tiles
    seg(lamp, cos(a) * 0.54, 1.82, sin(a) * 0.54, cos(a) * 0.42, 2.08, sin(a) * 0.42, 0.21, c1, 0.05)
    // Upper dome stained-glass tiles
    seg(lamp, cos(a) * 0.41, 2.08, sin(a) * 0.41, cos(a) * 0.18, 2.30, sin(a) * 0.18, 0.15, c2, 0.05)
    // Dark bronze lead caming ribs between panels
    const ra = a + PI / panels
    seg(k, cos(ra) * 0.55, 1.81, sin(ra) * 0.55, cos(ra) * 0.43, 2.08, sin(ra) * 0.43, 0.028, bronzeDark, 0.035)
    seg(k, cos(ra) * 0.43, 2.08, sin(ra) * 0.43, cos(ra) * 0.17, 2.31, sin(ra) * 0.17, 0.028, bronzeDark, 0.035)
  }
  k.cyl(0, 1.80, 0, 0.555, 0.03, bronzeDark)
  k.cyl(0, 2.30, 0, 0.18, 0.06, bronze, 0.08)
  k.cyl(0, 2.36, 0, 0.04, 0.12, bronzeDark, 0.015)
}

// 14. llLinearWallLight (2×1, wall): 宽幅极简香槟金长条线性洗墙壁灯（双段金属横条+柔和上下发光带）
function llLinearWallLight(k: Kit, lamp: Kit) {
  // Slim concealed mounting spine flush at z = -0.96
  k.box(0, 2.08, -0.935, 2.86, 0.16, 0.05, brassDark)
  for (const sx of [-1.05, 0, 1.05]) {
    k.box(sx, 2.11, -0.84, 0.08, 0.08, 0.16, brassDark)
  }

  // Twin staggered minimalist champagne-gold linear bars with upper & lower glow strips
  // Upper-left bar
  k.box(-0.22, 2.22, -0.76, 2.88, 0.09, 0.11, gold)
  lamp.box(-0.22, 2.31, -0.80, 2.78, 0.045, 0.07, warmGlow)
  lamp.box(-0.22, 2.175, -0.80, 2.78, 0.045, 0.07, warmGlow)

  // Lower-right bar
  k.box(0.22, 1.94, -0.74, 2.88, 0.09, 0.11, brass)
  lamp.box(0.22, 2.03, -0.78, 2.78, 0.045, 0.07, warmGlow)
  lamp.box(0.22, 1.895, -0.78, 2.78, 0.045, 0.07, warmGlow)
}

// 15. llTorchereGold (1×1, solid): 欧式宫廷鎏金柱身+大理石方基+向上开口的乳白玻璃火炬碗形立灯
function llTorchereGold(k: Kit, lamp: Kit) {
  // Classical stepped white-marble square plinth with gold trim
  k.box(0, 0, 0, 0.68, 0.13, 0.68, marble)
  k.box(0, 0.13, 0, 0.52, 0.11, 0.52, ivory)
  k.box(0, 0.24, 0, 0.44, 0.04, 0.44, gold)

  // Fluted imperial gilded column shaft with ornamental capital rings
  k.cyl(0, 0.28, 0, 0.15, 0.10, gold, 0.09)
  k.cyl(0, 0.38, 0, 0.08, 1.72, gold, 0.068)
  for (const ry of [0.92, 1.54, 2.04]) {
    k.cyl(0, ry, 0, 0.11, 0.06, brass, 0.11)
  }

  // Upward-opening alabaster milk-glass torchere bowl cradled by 4 gilded brackets
  lamp.cyl(0, 2.10, 0, 0.15, 0.18, alabaster, 0.34)
  lamp.cyl(0, 2.28, 0, 0.34, 0.24, alabaster, 0.48)
  lamp.cyl(0, 2.50, 0, 0.44, 0.05, warmGlow, 0.40)
  for (let i = 0; i < 4; i++) {
    const a = (i * PI) / 2 + PI / 4
    seg(k, cos(a) * 0.10, 2.06, sin(a) * 0.10, cos(a) * 0.36, 2.30, sin(a) * 0.36, 0.04, gold)
  }
  k.cyl(0, 2.52, 0, 0.49, 0.03, gold, 0.49)
}

// =============================================================================
// 4) Bathroom Lighting (5)
// =============================================================================

// 16. btlMirrorBarLight (2×1, wall): 宽幅拉丝银防雾镜前灯条（长条亚克力乳白发光罩+两端镀铬端盖）
function btlMirrorBarLight(k: Kit, lamp: Kit) {
  // Brushed silver wall mounting bar flush at z = -0.96
  k.box(0, 2.12, -0.93, 3.16, 0.20, 0.06, nickel)
  for (const sx of [-1.20, 1.20]) {
    k.box(sx, 2.16, -0.84, 0.12, 0.12, 0.14, steel)
  }
  // Upper brushed-silver splash guard visor
  k.box(0, 2.30, -0.77, 3.24, 0.045, 0.24, silver)

  // Long frosted acrylic glowing mirror bar
  lamp.box(0, 2.11, -0.76, 3.04, 0.19, 0.19, pureBathLight)

  // Polished chrome end caps on both ends
  for (const sx of [-1.59, 1.59]) {
    k.box(sx, 2.09, -0.76, 0.14, 0.24, 0.24, chrome)
    k.box(sx + (sx < 0 ? -0.075 : 0.075), 2.12, -0.76, 0.03, 0.18, 0.18, silver)
  }
}

// 17. btlGlobeWallSconce (1×1, wall): 哑光黑/镀铬圆形背板+奶白磨砂玻璃球壁灯
function btlGlobeWallSconce(k: Kit, lamp: Kit) {
  // Matte black round backplate with polished chrome bezel flush at z = -0.96
  cylZ(k, 0, 2.06, -0.935, 0.22, 0.05, charcoal)
  cylZ(k, 0, 2.06, -0.90, 0.15, 0.03, chrome)
  // Chrome L-arm & globe cup holder
  cylZ(k, 0, 2.06, -0.78, 0.036, 0.24, chrome)
  k.cyl(0, 1.86, -0.66, 0.036, 0.22, charcoal)
  k.cyl(0, 1.92, -0.66, 0.11, 0.07, chrome, 0.13)

  // Frosted milk-white glowing glass globe
  sphere(lamp, 0, 2.18, -0.66, 0.23, warmMilk)
}

// 18. btlTwinBrassSconce (1×1, wall): 复古拉丝黄铜横杆+左右对称双头乳白玻璃钟形浴灯
function btlTwinBrassSconce(k: Kit, lamp: Kit) {
  // Vintage brushed-brass central backplate flush at z = -0.96
  k.box(0, 2.06, -0.935, 0.44, 0.26, 0.05, brass)
  cylZ(k, -0.22, 2.19, -0.935, 0.13, 0.05, brass)
  cylZ(k, 0.22, 2.19, -0.935, 0.13, 0.05, brass)
  // Projecting stem & symmetrical horizontal brass crossbar
  cylZ(k, 0, 2.19, -0.82, 0.04, 0.22, brassDark)
  cylX(k, 0, 2.19, -0.70, 0.036, 1.18, brass)
  for (const sx of [-0.62, 0.62]) {
    cylX(k, sx, 2.19, -0.70, 0.055, 0.06, gold)
  }

  // Symmetrical left & right milk-white bell shades with glowing bulbs
  for (const sx of [-0.46, 0.46]) {
    k.cyl(sx, 2.06, -0.70, 0.075, 0.14, brass, 0.05)
    lamp.cyl(sx, 1.80, -0.70, 0.22, 0.27, warmMilk, 0.10)
    k.cyl(sx, 2.05, -0.70, 0.105, 0.03, gold)
    sphere(lamp, sx, 1.80, -0.70, 0.075, warmBulb)
  }
}

// 19. btlSpaCandlePillar (1×1, solid): 桧木阶梯底座+高低错落 3 根发光暖光香薰蜡烛柱+鹅卵石点缀
function btlSpaCandlePillar(k: Kit, lamp: Kit) {
  // Tiered Japanese hinoki cypress wooden spa base
  k.box(0, 0, 0, 1.18, 0.14, 1.08, hinoki)
  k.flat(0, 0.06, 0.545, 1.14, 0.03, 0.012, hinokiDark)
  k.box(-0.08, 0.14, -0.10, 0.88, 0.14, 0.78, hinokiDark)
  k.box(-0.22, 0.28, -0.18, 0.50, 0.16, 0.50, hinoki)

  // Three staggered warm glowing aromatherapy pillar candles
  const candles: ReadonlyArray<readonly [number, number, number, number, number]> = [
    [-0.22, 0.44, -0.18, 0.17, 0.94],
    [0.26, 0.28, -0.08, 0.155, 0.76],
    [0.08, 0.14, 0.28, 0.145, 0.56],
  ]
  for (const [cx, cy, cz, r, h] of candles) {
    // Solid lower wax body + glowing upper translucent wax + bright flame
    k.cyl(cx, cy, cz, r, h * 0.52, cream)
    lamp.cyl(cx, cy + h * 0.50, cz, r * 0.98, h * 0.50, warmShade)
    k.cyl(cx, cy + h, cz, 0.016, 0.04, ebony)
    lamp.cyl(cx, cy + h + 0.02, cz, 0.048, 0.12, warmBulb, 0.012)
  }

  // Smooth river pebbles & tiny spa foliage accent on lower deck
  k.cyl(-0.38, 0.14, 0.34, 0.13, 0.07, pebbleDark, 0.10)
  k.cyl(-0.20, 0.14, 0.40, 0.09, 0.055, pebbleMid, 0.07)
  k.cyl(0.42, 0.14, 0.34, 0.11, 0.06, pebbleMid, 0.08)
  k.box(0.42, 0.16, -0.34, 0.24, 0.05, 0.14, sage, 0.12, 0, 0.5)
}

// 20. btlWaterproofTower (1×1, solid): 现代极简白铝外框+通长竖向磨砂柔光防水立柱灯
function btlWaterproofTower(k: Kit, lamp: Kit) {
  // Minimalist weighted waterproof matte-white aluminum base
  k.box(0, 0, 0, 0.70, 0.10, 0.70, white)
  k.box(0, 0.10, 0, 0.52, 0.06, 0.52, chrome)

  // Four slim vertical white-aluminum structural corner rails
  for (const sx of [-0.23, 0.23]) {
    for (const sz of [-0.23, 0.23]) {
      k.box(sx, 0.14, sz, 0.06, 2.12, 0.06, white)
    }
  }
  // Waterproof top cap & moisture-seal chrome gasket rings
  k.box(0, 2.22, 0, 0.52, 0.05, 0.52, chrome)
  k.box(0, 2.27, 0, 0.56, 0.08, 0.56, white)

  // Full-height frosted vertical glowing diffuser column
  lamp.box(0, 0.16, 0, 0.38, 2.06, 0.38, coolSpaWhite)
}

// =============================================================================
// 5) Toilet Lighting (5)
// =============================================================================

// 21. tlSensorNightLight (1×1, wall): 低位贴墙圆润白色感应小夜灯（y=0.55~1.05，带下方柔光扩散口）
function tlSensorNightLight(k: Kit, lamp: Kit) {
  // Low-mounted rounded pebble-white sensor body (y = 0.55..1.05, flush at z = -0.96)
  k.box(0, 0.66, -0.87, 0.42, 0.36, 0.18, white)
  cylZ(k, -0.21, 0.84, -0.87, 0.18, 0.18, white)
  cylZ(k, 0.21, 0.84, -0.87, 0.18, 0.18, white)

  // Recessed PIR motion sensor dome & subtle blue standby indicator dot
  cylZ(k, 0, 0.86, -0.775, 0.085, 0.03, silver)
  cylZ(k, 0, 0.86, -0.76, 0.055, 0.02, slate)
  k.flat(0.14, 0.90, -0.775, 0.03, 0.03, 0.01, rgbBlue)

  // Soft downward glowing diffuser outlet (y = 0.55..0.67)
  lamp.box(0, 0.56, -0.86, 0.44, 0.11, 0.15, softAmberNight)
  cylZ(lamp, -0.20, 0.62, -0.86, 0.06, 0.15, softAmberNight)
  cylZ(lamp, 0.20, 0.62, -0.86, 0.06, 0.15, softAmberNight)
}

// 22. tlCylWallLamp (1×1, wall): 哑光灰金属双头上下发光圆柱筒形壁灯（上下两端各露暖光环）
function tlCylWallLamp(k: Kit, lamp: Kit) {
  // Matte-grey wall mount block flush at z = -0.96
  k.box(0, 1.92, -0.90, 0.18, 0.28, 0.12, charcoal)
  k.box(0, 1.98, -0.80, 0.12, 0.16, 0.12, slate)

  // Vertical matte-grey metallic cylinder body
  k.cyl(0, 1.76, -0.70, 0.155, 0.60, slate)
  k.cyl(0, 1.90, -0.70, 0.162, 0.025, charcoal)
  k.cyl(0, 2.20, -0.70, 0.162, 0.025, charcoal)

  // Dual top & bottom warm glowing light rings/cones
  lamp.cyl(0, 2.36, -0.70, 0.14, 0.085, warmGlow, 0.16)
  lamp.cyl(0, 1.675, -0.70, 0.16, 0.085, warmGlow, 0.14)
}

// 23. tlWoodBracketLamp (1×1, wall): 日式原木方形外框+嵌入式米白发光灯面壁灯
function tlWoodBracketLamp(k: Kit, lamp: Kit) {
  // Recessed glowing cream-white shoji light face (back close to z = -0.94)
  lamp.box(0, 1.82, -0.80, 0.56, 0.56, 0.16, ricePaper)

  // Crisp Japanese natural-oak square outer box frame flush at z = -0.96
  k.box(0, 1.74, -0.82, 0.72, 0.08, 0.28, oak)
  k.box(0, 2.38, -0.82, 0.72, 0.08, 0.28, oak)
  k.box(-0.32, 1.82, -0.82, 0.08, 0.56, 0.28, oakDark)
  k.box(0.32, 1.82, -0.82, 0.08, 0.56, 0.28, oakDark)

  // Delicate Japanese shoji wooden cross mullions across front face
  k.box(0, 2.085, -0.705, 0.56, 0.032, 0.03, oakLight)
  k.box(0, 1.82, -0.705, 0.032, 0.56, 0.03, oakLight)
}

// 24. tlSlimCornerLamp (1×1, solid): 占地紧凑的浅木与白瓷窄缝转角细立柱灯（顶部暖光灯笼头）
function tlSlimCornerLamp(k: Kit, lamp: Kit) {
  // Ultra-compact white porcelain pedestal base + pale-beech slender shaft
  k.cyl(0, 0, 0, 0.24, 0.08, oakLight, 0.22)
  k.cyl(0, 0.08, 0, 0.21, 0.36, porcelain, 0.15)
  k.cyl(0, 0.44, 0, 0.15, 0.05, oak, 0.09)
  k.cyl(0, 0.49, 0, 0.06, 1.02, beech)
  k.cyl(0, 1.02, 0, 0.085, 0.045, oakLight)

  // Compact warm lantern head on top
  k.box(0, 1.51, 0, 0.42, 0.05, 0.42, oak)
  lamp.cyl(0, 1.56, 0, 0.165, 0.40, warmShade)
  for (const sx of [-0.18, 0.18]) {
    for (const sz of [-0.18, 0.18]) {
      k.box(sx, 1.56, sz, 0.04, 0.40, 0.04, oakDark)
    }
  }
  k.box(0, 1.96, 0, 0.44, 0.05, 0.44, oak)
  k.cyl(0, 2.01, 0, 0.045, 0.05, porcelain, 0.03)
}

// 25. tlFrostedTubeWall (1×1, wall): 竖向拉丝镍夹扣+修长磨砂发光玻璃灯管壁灯
function tlFrostedTubeWall(k: Kit, lamp: Kit) {
  // Twin brushed-nickel circular wall mounts & gripping clamps flush at z = -0.96
  for (const my of [1.74, 2.46]) {
    cylZ(k, 0, my, -0.935, 0.12, 0.05, nickel)
    cylZ(k, 0, my, -0.84, 0.038, 0.18, steel)
    k.cyl(0, my - 0.045, -0.74, 0.108, 0.09, nickel)
  }

  // Slender vertical frosted glowing glass LED tube + brushed-nickel end caps
  k.cyl(0, 1.46, -0.74, 0.095, 0.06, nickel)
  lamp.cyl(0, 1.52, -0.74, 0.085, 1.16, coolBathWhite)
  k.cyl(0, 2.68, -0.74, 0.095, 0.06, nickel)
}

// =============================================================================
// 6) Study Lighting (5)
// =============================================================================

// 26. slBankerFloorLamp (1×1, solid): 经典复古黄铜立柱+标志性祖母绿长方形银行家玻璃灯罩立灯
function slBankerFloorLamp(k: Kit, lamp: Kit) {
  // Heavy stepped antique brass round base & vintage turned pole
  k.cyl(0, 0, 0, 0.38, 0.08, brassDark, 0.34)
  k.cyl(0, 0.08, 0, 0.24, 0.08, brass, 0.12)
  k.cyl(0, 0.16, 0, 0.062, 1.66, brass, 0.055)
  k.cyl(0, 1.06, 0, 0.09, 0.07, brassDark)
  k.cyl(0, 1.82, 0, 0.085, 0.07, gold)

  // Brass fork arms & dangling bead pull-chain
  k.box(0, 1.87, -0.02, 0.84, 0.05, 0.05, brass)
  for (const sx of [-0.40, 0.40]) {
    k.box(sx, 1.87, 0.02, 0.05, 0.16, 0.06, brassDark)
    cylX(k, sx, 1.98, 0.04, 0.045, 0.06, gold)
  }
  k.cyl(0.18, 1.60, 0.06, 0.015, 0.26, brass)
  k.cyl(0.18, 1.56, 0.06, 0.032, 0.04, gold)

  // Signature emerald-green rectangular cased-glass banker's shade tilted slightly forward
  const tilt = 0.22
  k.box(0, 1.94, 0.02, 0.76, 0.18, 0.34, emerald, 0, tilt)
  k.box(0, 2.09, -0.01, 0.74, 0.09, 0.22, enamelGreen, 0, tilt)
  // Glowing cased-white underside & luminous emerald front glass edge
  lamp.box(0, 1.84, 0.06, 0.68, 0.12, 0.28, warmGlow, 0, tilt)
  lamp.box(0, 1.94, 0.17, 0.72, 0.15, 0.055, emeraldGlow, 0, tilt)
}

// 27. slArchitectSwing (1×1, wall): 哑光炭黑双段折叠机械长臂壁灯+工业锥形护眼灯头
function slArchitectSwing(k: Kit, lamp: Kit) {
  // Matte charcoal wall bracket flush at z = -0.96
  k.box(0, 1.82, -0.93, 0.22, 0.42, 0.06, charcoal)
  k.box(0, 1.98, -0.86, 0.10, 0.12, 0.10, ebony)

  // Twin-rail lower articulated arm + brass elbow knuckle
  seg(k, -0.045, 2.00, -0.86, -0.045, 2.54, -0.56, 0.036, charcoal)
  seg(k, 0.045, 2.00, -0.86, 0.045, 2.54, -0.56, 0.036, charcoal)
  cylX(k, 0, 2.54, -0.56, 0.06, 0.15, brass)

  // Upper folding arm + swivel knuckle
  seg(k, 0, 2.54, -0.56, 0, 2.26, -0.26, 0.048, ebony)
  cylX(k, 0, 2.26, -0.26, 0.05, 0.11, brass)

  // Industrial spun-metal conical task lamp head & glowing eye-care diffuser
  k.cyl(0, 2.16, -0.26, 0.09, 0.12, charcoal, 0.07)
  k.cyl(0, 1.94, -0.26, 0.26, 0.24, ebony, 0.10)
  lamp.cyl(0, 1.89, -0.26, 0.22, 0.065, taskWhite, 0.18)
  sphere(lamp, 0, 1.91, -0.26, 0.075, warmBulb)
}

// 28. slReadingColumn (1×1, solid): 现代深灰双光源阅读落地灯（顶部向上大盘灯+中部侧伸可调小阅读灯）
function slReadingColumn(k: Kit, lamp: Kit) {
  // Modern dark-grey weighted disc base & sleek main column
  k.cyl(0, 0, 0, 0.38, 0.08, ebony, 0.36)
  k.cyl(0, 0.08, 0, 0.052, 2.36, charcoal)

  // Upper wide saucer torchiere dish shining upward
  k.cyl(0, 2.42, 0, 0.16, 0.12, slate, 0.46)
  k.cyl(0, 2.54, 0, 0.47, 0.03, charcoal, 0.47)
  lamp.cyl(0, 2.54, 0, 0.42, 0.065, warmGlow, 0.38)

  // Mid-height articulated side reading arm + secondary adjustable task head
  k.cyl(0, 1.48, 0, 0.08, 0.08, steel)
  polyline(
    k,
    [
      [0.04, 1.52, 0],
      [0.28, 1.66, 0.10],
      [0.48, 1.62, 0.18],
    ],
    0.038,
    slate,
  )
  k.cyl(0.48, 1.48, 0.18, 0.145, 0.15, charcoal, 0.065)
  lamp.cyl(0.48, 1.43, 0.18, 0.12, 0.055, taskWhite, 0.10)
}

// 29. slPictureGalleryLight (2×1, wall): 宽幅黄铜画廊射灯条（双弯臂+细长金属灯筒向下打光）
function slPictureGalleryLight(k: Kit, lamp: Kit) {
  // Twin antique-brass wall backplates flush at z = -0.96
  for (const sx of [-0.88, 0.88]) {
    k.box(sx, 2.18, -0.935, 0.24, 0.30, 0.05, brass)
    k.box(sx, 2.22, -0.90, 0.16, 0.22, 0.03, gold)
    // Graceful arched projecting brass arms
    polyline(
      k,
      [
        [sx, 2.32, -0.90],
        [sx, 2.48, -0.74],
        [sx, 2.46, -0.56],
        [sx, 2.36, -0.50],
      ],
      0.045,
      brass,
    )
  }

  // Slender wide cylindrical brass gallery light bar casting warm downward glow
  cylX(k, 0, 2.34, -0.50, 0.095, 2.96, brass)
  cylX(k, -1.50, 2.34, -0.50, 0.102, 0.06, gold)
  cylX(k, 1.50, 2.34, -0.50, 0.102, 0.06, gold)
  lamp.box(0, 2.21, -0.50, 2.82, 0.08, 0.12, galleryWarm)
}

// 30. slSmartRingFloor (1×1, solid): 现代极简银白大圆环悬浮感立式护眼灯（八边形/多段积木拼接发光灯环）
function slSmartRingFloor(k: Kit, lamp: Kit) {
  // Minimalist matte-silver round base & slim stem with subtle touch dimmer indicator
  k.cyl(0, 0, 0, 0.38, 0.07, silver, 0.36)
  k.cyl(0, 0.07, 0, 0.048, 1.32, silver)
  k.box(0, 1.14, 0.048, 0.055, 0.12, 0.02, white)
  lamp.flat(0, 1.18, 0.062, 0.032, 0.04, 0.01, coolSpaWhite)
  k.box(0, 1.35, 0, 0.14, 0.07, 0.09, chrome)

  // Large floating halo eye-care ring built from 12 mitered outer aluminum + inner LED segments
  const cy = 1.96
  const rOut = 0.58
  const rIn = 0.515
  const segs = 12
  for (let i = 0; i < segs; i++) {
    const a1 = (i * PI * 2) / segs
    const a2 = ((i + 1) * PI * 2) / segs
    // Outer silver-white aluminum halo ring
    seg(k, cos(a1) * rOut, cy + sin(a1) * rOut, 0, cos(a2) * rOut, cy + sin(a2) * rOut, 0, 0.065, white, 0.09, 0.035)
    // Inner glowing smart eye-care LED ring
    seg(lamp, cos(a1) * rIn, cy + sin(a1) * rIn, 0, cos(a2) * rIn, cy + sin(a2) * rIn, 0, 0.055, taskWhite, 0.075, 0.03)
  }
}

// =============================================================================
// 7) Hobby Room Lighting (5)
// =============================================================================

// 31. hlStudioSoftbox (1×1, solid): 黑色三脚灯架+倾斜角度大方形摄影柔光箱（黑色外罩+明亮正白发光柔光面）
function hlStudioSoftbox(k: Kit, lamp: Kit) {
  // Matte-black aluminum studio tripod stand
  for (let i = 0; i < 3; i++) {
    const a = (i * PI * 2) / 3 + PI / 6
    const fx = cos(a) * 0.62
    const fz = sin(a) * 0.62
    seg(k, fx, 0, fz, 0, 0.64, 0, 0.055, ebony)
    seg(k, fx * 0.52, 0.30, fz * 0.52, 0, 0.26, 0, 0.036, charcoal)
  }
  k.cyl(0, 0.22, 0, 0.075, 0.10, charcoal)
  k.cyl(0, 0.58, 0, 0.08, 0.10, charcoal)
  k.cyl(0, 0.28, 0, 0.048, 1.68, ebony)
  k.cyl(0, 1.28, 0, 0.07, 0.07, slate)

  // Tilted large square photography softbox hood + bright pure-white glowing diffuser face
  const tilt = 0.22
  k.box(0, 1.94, -0.22, 0.34, 0.34, 0.24, charcoal, 0, tilt)
  k.box(0, 1.75, -0.04, 0.64, 0.64, 0.24, ebony, 0, tilt)
  k.box(0, 1.56, 0.14, 0.94, 0.94, 0.16, ebony, 0, tilt)
  // Bright pure-white studio softbox front diffuser
  lamp.box(0, 1.59, 0.22, 0.84, 0.84, 0.06, studioWhite, 0, tilt)
}

// 32. hlNeonWallBar (2×1, wall): 深色亚克力背板+酷炫青蓝与洋红双色交错霓虹灯管壁灯
function hlNeonWallBar(k: Kit, lamp: Kit) {
  // Dark acrylic wall backing flush at z = -0.96 with 4 chrome corner standoffs
  k.box(0, 1.68, -0.93, 3.36, 0.86, 0.06, ebony)
  k.flat(0, 1.72, -0.896, 3.24, 0.78, 0.01, charcoal)
  for (const sx of [-1.54, 1.54]) {
    for (const sy of [1.80, 2.42]) {
      cylZ(k, sx, sy, -0.88, 0.045, 0.06, chrome)
    }
  }

  // Intertwined cyberpunk electric-cyan & hot-magenta neon tubes in front of acrylic
  // Electric cyan track: upper-left -> diagonal wave -> lower-right
  polyline(
    lamp,
    [
      [-1.44, 2.34, -0.81],
      [-0.44, 2.34, -0.81],
      [0.14, 1.88, -0.81],
      [1.44, 1.88, -0.81],
    ],
    0.075,
    neonCyan,
  )
  // Hot magenta track: lower-left -> counter diagonal wave -> upper-right
  polyline(
    lamp,
    [
      [-1.44, 1.88, -0.77],
      [-0.22, 1.88, -0.77],
      [0.36, 2.34, -0.77],
      [1.44, 2.34, -0.77],
    ],
    0.075,
    neonMagenta,
  )

  // Tiny dark mounting clips holding neon tubes off the acrylic board
  for (const [cx, cy] of [[-1.12, 2.34], [1.12, 1.88], [-1.12, 1.88], [1.12, 2.34]]) {
    k.box(cx, cy - 0.02, -0.86, 0.05, 0.05, 0.08, slate)
  }
}

// 33. hlRgbCornerPole (1×1, solid): 黑色三角稳固底座+竖直炫彩三段（洋红/电光蓝/青绿）发光氛围灯柱
function hlRgbCornerPole(k: Kit, lamp: Kit) {
  // Stable matte-black 3-point triangular base
  k.cyl(0, 0, 0, 0.14, 0.09, ebony)
  for (let i = 0; i < 3; i++) {
    const a = (i * PI * 2) / 3 + PI / 2
    k.box(cos(a) * 0.26, 0, sin(a) * 0.26, 0.11, 0.075, 0.52, ebony, 0, 0, -a + PI / 2)
  }

  // Slender matte-black rear aluminum housing spine + top cap
  k.box(0, 0.08, -0.05, 0.12, 2.58, 0.08, charcoal)
  k.box(0, 2.64, 0, 0.15, 0.06, 0.18, ebony)

  // Three vibrant stacked RGB ambient LED sections (magenta / electric blue / cyan-teal)
  lamp.box(0, 0.12, 0.035, 0.11, 0.80, 0.10, rgbMagenta)
  k.box(0, 0.92, 0.01, 0.13, 0.03, 0.14, ebony)
  lamp.box(0, 0.95, 0.035, 0.11, 0.81, 0.10, rgbBlue)
  k.box(0, 1.76, 0.01, 0.13, 0.03, 0.14, ebony)
  lamp.box(0, 1.79, 0.035, 0.11, 0.84, 0.10, rgbTeal)
}

// 34. hlStageSpotlight (1×1, solid): 金属可调三脚架+经典舞台桶形聚光灯头+遮光四叶挡板+亮眼发光透镜
function hlStageSpotlight(k: Kit, lamp: Kit) {
  // Rugged metallic adjustable studio tripod
  for (let i = 0; i < 3; i++) {
    const a = (i * PI * 2) / 3 + PI / 6
    const fx = cos(a) * 0.58
    const fz = sin(a) * 0.58
    seg(k, fx, 0.04, fz, 0, 0.60, 0, 0.055, steel)
    k.cyl(fx, 0, fz, 0.045, 0.05, ebony)
  }
  k.cyl(0, 0.54, 0, 0.085, 0.10, charcoal)
  k.cyl(0, 0.60, 0, 0.05, 0.66, charcoal)
  k.cyl(0, 1.24, 0, 0.07, 0.07, ebony)
  k.cyl(0, 1.30, 0, 0.038, 0.54, chrome)

  // U-shaped yoke bracket + classic cylindrical matte-black stage spotlight barrel
  k.box(0, 1.82, 0, 0.62, 0.06, 0.08, charcoal)
  for (const sx of [-0.29, 0.29]) {
    k.box(sx, 1.82, 0, 0.06, 0.34, 0.08, charcoal)
    cylX(k, sx + (sx < 0 ? -0.05 : 0.05), 2.12, 0, 0.05, 0.06, chrome)
  }
  // Barrel centered at (0, 2.12, 0.02) oriented toward +Z
  cylZ(k, 0, 2.12, -0.02, 0.23, 0.64, ebony)
  // Rear cooling vent fins & silver rim bezel
  for (let i = -2; i <= 2; i++) {
    k.box(i * 0.08, 1.98, -0.35, 0.03, 0.28, 0.05, slate)
  }
  cylZ(k, 0, 2.12, 0.30, 0.245, 0.05, steel)

  // Bright glowing Fresnel spotlight lens
  cylZ(lamp, 0, 2.12, 0.33, 0.20, 0.05, warmBulb)

  // Four iconic flared black barn-door light-shaping flaps around front lens
  k.box(0, 2.34, 0.44, 0.40, 0.04, 0.28, charcoal, 0, -0.48)
  k.box(0, 1.86, 0.44, 0.40, 0.04, 0.28, charcoal, 0, 0.48)
  k.box(-0.28, 1.92, 0.44, 0.04, 0.40, 0.28, charcoal, 0, 0, -0.48)
  k.box(0.28, 1.92, 0.44, 0.04, 0.40, 0.28, charcoal, 0, 0, 0.48)
}

// 35. hlLavaAmbientLamp (1×1, solid): 复古圆台底座+流线锥形金属底座与顶盖+暖橙洋红发光熔岩玻璃柱
function hlLavaAmbientLamp(k: Kit, lamp: Kit) {
  // Retro round pedestal side table (y = 0..0.74)
  k.cyl(0, 0, 0, 0.34, 0.06, chrome, 0.26)
  k.cyl(0, 0.06, 0, 0.08, 0.62, chrome, 0.06)
  k.cyl(0, 0.68, 0, 0.44, 0.07, walnut)
  k.cyl(0, 0.74, 0, 0.41, 0.02, oakLight)

  // Streamlined hourglass conical metallic lava-lamp base (y = 0.76..1.04)
  k.cyl(0, 0.76, 0, 0.22, 0.16, chrome, 0.12)
  k.cyl(0, 0.92, 0, 0.12, 0.12, silver, 0.19)

  // Tapered glowing lava glass column with warm-orange & magenta floating lava blobs
  lamp.cyl(0, 1.04, 0, 0.185, 0.24, lavaPink, 0.16)
  lamp.cyl(0, 1.28, 0, 0.16, 0.26, lavaOrange, 0.12)
  // Vivid bulbous lava globules slightly proud for clear visual pop
  sphere(lamp, -0.04, 1.14, 0.05, 0.115, lavaOrange)
  sphere(lamp, 0.05, 1.34, 0.04, 0.095, lavaPink)
  sphere(lamp, -0.02, 1.46, 0.03, 0.07, lavaOrange)

  // Streamlined tapered chrome rocket top cap (y = 1.54..1.74)
  k.cyl(0, 1.54, 0, 0.125, 0.16, chrome, 0.065)
  k.cyl(0, 1.70, 0, 0.065, 0.04, silver, 0.03)
}

// =============================================================================
// 8) Ceiling Flush Lights (14 — 2 per room category, y in [3.32, 4.02])
// =============================================================================

// 36. klFlushPanelCeiling (2×1, ceiling): 厨房银白铝框超薄防油平板吸顶灯（宽幅嵌入式洁白发光板面+精致倒角银框）
function klFlushPanelCeiling(k: Kit, lamp: Kit) {
  // Compact ceiling mounting brackets & slim central junction pad (y = 3.94..4.02)
  k.box(0, 3.94, 0, 0.56, 0.08, 0.36, steel)
  for (const sx of [-1.06, 1.06]) {
    k.box(sx, 3.95, 0, 0.16, 0.07, 1.08, nickel)
  }

  // Wide oil-resistant pure-white LED glowing diffuser panel (y = 3.70..3.94)
  lamp.box(0, 3.71, 0, 3.16, 0.22, 1.24, coolPanelWhite)
  lamp.flat(0, 3.695, 0, 2.98, 0.02, 1.06, studioWhite)

  // Sleek beveled silver-white aluminum perimeter frame
  k.box(0, 3.75, -0.68, 3.44, 0.20, 0.14, silver)
  k.box(0, 3.75, 0.68, 3.44, 0.20, 0.14, silver)
  k.box(-1.65, 3.75, 0, 0.14, 0.20, 1.24, silver)
  k.box(1.65, 3.75, 0, 0.14, 0.20, 1.24, silver)

  // Chamfered bright chrome inner trim & subtle corner reinforcement clips
  k.box(0, 3.73, -0.61, 3.24, 0.05, 0.05, chrome)
  k.box(0, 3.73, 0.61, 3.24, 0.05, 0.05, chrome)
  k.box(-1.58, 3.73, 0, 0.05, 0.05, 1.18, chrome)
  k.box(1.58, 3.73, 0, 0.05, 0.05, 1.18, chrome)
  for (const sx of [-1.66, 1.66]) {
    for (const sz of [-0.69, 0.69]) {
      k.box(sx, 3.74, sz, 0.16, 0.22, 0.16, nickel)
    }
  }
}

// 37. klTrackSpotCeiling (2×1, ceiling): 厨房哑光黑长条导轨吸顶灯（4 个略微错角可调圆柱筒形射灯头，各带发光暖白灯口）
function klTrackSpotCeiling(k: Kit, lamp: Kit) {
  // Ceiling canopy pad & full-length matte-black H-track bar (y = 3.88..4.02)
  k.box(0, 3.96, 0, 0.66, 0.06, 0.34, ebony)
  k.box(0, 3.88, 0, 3.42, 0.11, 0.18, ebony)
  k.box(0, 3.87, 0, 3.34, 0.03, 0.08, slate)
  k.box(0, 3.92, -0.095, 3.36, 0.025, 0.015, brass)
  k.box(0, 3.92, 0.095, 3.36, 0.025, 0.015, brass)
  for (const ex of [-1.73, 1.73]) {
    k.box(ex, 3.88, 0, 0.06, 0.12, 0.20, charcoal)
  }

  // Four staggered adjustable cylindrical spotlight heads with warm-white glowing lenses
  const spots: ReadonlyArray<readonly [number, number, number]> = [
    [-1.24, -0.34, 0.16],
    [-0.42, 0.32, -0.10],
    [0.42, -0.32, 0.10],
    [1.24, 0.34, -0.16],
  ]
  for (const [sx, rx, rz] of spots) {
    // Track adapter block & brass swivel knuckle
    k.box(sx, 3.78, 0, 0.14, 0.10, 0.14, charcoal)
    k.cyl(sx, 3.70, 0, 0.032, 0.10, brass)
    k.cyl(sx, 3.68, 0, 0.048, 0.045, gold)

    // Tilted cylindrical barrel centered at (sx, 3.56, 0)
    const cy = 3.56
    const h = 0.32
    // Local -Y mouth axis after Rx(rx) * Rz(rz)
    const ax = sin(rz)
    const ay = -cos(rz) * cos(rx)
    const az = -cos(rz) * sin(rx)

    k.cyl(sx, cy - h / 2, 0, 0.145, h, ebony, 0.135, rz, rx)
    // Rear cooling vent collar on upper end of barrel
    const tx = sx - ax * 0.15
    const ty = cy - ay * 0.15
    const tz = -az * 0.15
    k.cyl(tx, ty - 0.02, tz, 0.125, 0.04, charcoal, 0.115, rz, rx)
    // Brass front bezel ring at mouth
    const bx = sx + ax * 0.155
    const by = cy + ay * 0.155
    const bz = az * 0.155
    k.cyl(bx, by - 0.02, bz, 0.152, 0.04, brass, 0.148, rz, rx)
    // Glowing warm-white lens & soft recessed bulb glow
    const lx = sx + ax * 0.175
    const ly = cy + ay * 0.175
    const lz = az * 0.175
    lamp.cyl(lx, ly - 0.025, lz, 0.125, 0.05, warmMilk, 0.12, rz, rx)
    sphere(lamp, sx + ax * 0.19, cy + ay * 0.19, az * 0.19, 0.075, warmBulb)
  }
}

// 38. blCloudFlushCeiling (2×2, ceiling): 卧室童趣温馨云朵吸顶灯（多圆片叠加奶油白云朵轮廓灯体+柔暖发光云层底面+金边点缀）
function blCloudFlushCeiling(k: Kit, lamp: Kit) {
  // Compact ceiling mount hub flush at y = 3.94..4.02
  k.cyl(0, 3.94, 0, 0.56, 0.08, cream, 0.52)

  // Overlapping puffy cloud lobes: [x, z, radius]
  const lobes: ReadonlyArray<readonly [number, number, number]> = [
    [0.0, 0.04, 0.86],
    [-0.80, 0.14, 0.66],
    [0.82, 0.12, 0.64],
    [-0.44, -0.50, 0.60],
    [0.46, -0.46, 0.62],
    [0.02, 0.54, 0.54],
  ]
  for (const [lx, lz, r] of lobes) {
    // Cream-ivory contoured outer cloud housing shell
    k.cyl(lx, 3.82, lz, r + 0.075, 0.12, ivory, r + 0.045)
    // Delicate brushed-gold perimeter rim tracing the cloud silhouette
    k.cyl(lx, 3.79, lz, r + 0.09, 0.035, gold, r + 0.09)
    // Soft warm glowing cloud diffuser body (visible from underside & softly luminous on top)
    lamp.cyl(lx, 3.64, lz, r * 0.93, 0.24, cloudCream, r * 0.99)
    lamp.cyl(lx, 3.88, lz, r * 0.86, 0.06, warmMilk, r * 0.80)
  }

  // Playful golden 4-point star charms inlaid on the cloud rim
  for (const [sx, sz, s] of [
    [-0.64, 0.42, 0.18],
    [0.58, -0.28, 0.16],
    [0.14, 0.12, 0.22],
  ]) {
    k.box(sx, 3.625, sz, s, 0.025, s * 0.28, gold)
    k.box(sx, 3.625, sz, s * 0.28, 0.025, s, gold)
    k.box(sx, 3.935, sz, s, 0.02, s * 0.26, gold)
    k.box(sx, 3.935, sz, s * 0.26, 0.02, s, gold)
  }
}

// 39. blStarryRingCeiling (2×2, ceiling): 卧室梦幻双环星空吸顶灯（大外环+偏心小内环香槟金圈+环内明亮发光带+中心星点装饰）
function blStarryRingCeiling(k: Kit, lamp: Kit) {
  // Champagne-gold circular ceiling canopy flush at y = 3.92..4.02
  k.cyl(0, 3.92, 0, 0.44, 0.10, champagne, 0.42)
  k.cyl(0, 3.90, 0, 0.46, 0.03, gold, 0.46)
  // Glowing central starlight medallion beneath canopy
  lamp.cyl(0, 3.84, 0, 0.26, 0.06, warmMilk, 0.24)
  k.box(0, 3.825, 0, 0.28, 0.02, 0.055, gold)
  k.box(0, 3.825, 0, 0.055, 0.02, 0.28, gold)

  // Slender brass suspension rods linking canopy to the twin floating rings
  const outerCx = -0.14
  const outerCz = -0.06
  for (let i = 0; i < 3; i++) {
    const a = (i * PI * 2) / 3 + PI / 4
    seg(k, cos(a) * 0.30, 3.92, sin(a) * 0.30, outerCx + cos(a) * 1.38, 3.74, outerCz + sin(a) * 1.38, 0.032, brass)
  }
  const innerCx = 0.42
  const innerCz = 0.34
  for (const a of [0.2, 2.3, 4.4]) {
    seg(k, 0.16, 3.92, 0.12, innerCx + cos(a) * 0.78, 3.60, innerCz + sin(a) * 0.78, 0.028, brass)
  }

  // Large outer champagne-gold ring + bright inner glowing LED ribbon
  ring(k, outerCx, 3.71, outerCz, 1.40, 24, 0.09, 0.14, champagne)
  ring(k, outerCx, 3.78, outerCz, 1.40, 24, 0.05, 0.03, gold)
  ring(lamp, outerCx, 3.67, outerCz, 1.32, 24, 0.11, 0.13, warmMilk)

  // Eccentric smaller inner gold ring + warm glowing inner ribbon
  ring(k, innerCx, 3.59, innerCz, 0.80, 20, 0.085, 0.12, gold)
  ring(lamp, innerCx, 3.55, innerCz, 0.72, 20, 0.10, 0.11, warmGlow)

  // Dreamy starry-sky constellation dot charms twinkling inside the rings
  const stars: ReadonlyArray<readonly [number, number, number, number]> = [
    [-0.74, 3.64, -0.44, 0.085],
    [-0.48, 3.58, 0.62, 0.07],
    [0.54, 3.66, -0.74, 0.075],
    [0.42, 3.52, 0.34, 0.095],
    [-0.96, 3.72, 0.18, 0.065],
  ]
  for (const [sx, sy, sz, sr] of stars) {
    k.cyl(sx, sy + sr, sz, 0.014, 3.92 - (sy + sr), brass)
    sphere(lamp, sx, sy, sz, sr, warmBulb)
  }
}

// 40. llCrystalFlushCeiling (2×2, ceiling): 客厅轻奢三层阶梯水晶吸顶灯（鎏金圆盘底座+同心错落晶莹透明感浅白/冰蓝水晶棱柱圈+璀璨发光芯）
function llCrystalFlushCeiling(k: Kit, lamp: Kit) {
  // Gilded circular ceiling crown rim, central medallion & radiating spokes (y = 3.86..4.02)
  k.cyl(0, 3.92, 0, 0.46, 0.10, gold, 0.42)
  ring(k, 0, 3.94, 0, 1.42, 24, 0.14, 0.14, gold)
  ring(k, 0, 3.93, 0, 0.94, 20, 0.08, 0.10, champagne)
  for (let i = 0; i < 6; i++) {
    const a = (i * PI) / 3
    seg(k, cos(a) * 0.42, 3.94, sin(a) * 0.42, cos(a) * 1.40, 3.94, sin(a) * 1.40, 0.055, brass)
  }
  // Upper radiant crystal halo rings visible from overhead view
  ring(lamp, 0, 3.91, 0, 1.20, 24, 0.16, 0.08, crystalIce)
  ring(lamp, 0, 3.90, 0, 0.72, 20, 0.14, 0.08, warmCrystal)

  // Brilliant tiered glowing crystal core
  lamp.cyl(0, 3.68, 0, 1.02, 0.20, warmCrystal, 1.12)
  lamp.cyl(0, 3.52, 0, 0.66, 0.18, crystalIce, 0.78)
  lamp.cyl(0, 3.40, 0, 0.32, 0.14, warmCrystal, 0.42)

  // Tier 1 (outer): gilded ring + 24 alternating ice-blue / warm-white crystal prisms
  ring(k, 0, 3.84, 0, 1.30, 24, 0.05, 0.045, gold)
  for (let i = 0; i < 24; i++) {
    const a = (i * PI * 2) / 24
    const h = i % 2 === 0 ? 0.22 : 0.18
    lamp.box(cos(a) * 1.28, 3.86 - h, sin(a) * 1.28, 0.085, h, 0.085, i % 2 === 0 ? crystalIce : warmCrystal, 0, 0, a + PI / 4)
  }

  // Tier 2 (middle): gilded ring + 18 cascading crystal prisms
  ring(k, 0, 3.70, 0, 0.90, 20, 0.048, 0.04, gold)
  for (let i = 0; i < 18; i++) {
    const a = (i * PI * 2) / 18 + PI / 18
    const h = i % 2 === 0 ? 0.24 : 0.19
    lamp.box(cos(a) * 0.88, 3.72 - h, sin(a) * 0.88, 0.085, h, 0.085, i % 2 === 0 ? warmCrystal : crystalIce, 0, 0, a + PI / 4)
  }

  // Tier 3 (inner): gilded ring + 12 deep crystal prisms + sparkling center drop finial
  ring(k, 0, 3.56, 0, 0.50, 16, 0.045, 0.04, gold)
  for (let i = 0; i < 12; i++) {
    const a = (i * PI * 2) / 12
    const h = i % 2 === 0 ? 0.21 : 0.17
    lamp.box(cos(a) * 0.48, 3.58 - h, sin(a) * 0.48, 0.08, h, 0.08, i % 2 === 0 ? crystalIce : warmCrystal, 0, 0, a + PI / 4)
  }
  k.cyl(0, 3.46, 0, 0.09, 0.04, gold, 0.05)
  sphere(lamp, 0, 3.425, 0, 0.09, crystalIce)
}

// 41. llMolecularCeiling (2×2, ceiling): 客厅北欧轻奢魔豆分子吸顶灯（中心黑金圆盘+辐射 6 根精致黄铜细支臂+末端 6 颗奶白发光玻璃球泡）
function llMolecularCeiling(k: Kit, lamp: Kit) {
  // Matte-black & gold stepped ceiling disc flush at y = 3.92..4.02
  k.cyl(0, 3.93, 0, 0.46, 0.09, ebony, 0.44)
  k.cyl(0, 3.89, 0, 0.36, 0.04, gold, 0.38)

  // Central slender stem & sculpted matte-black molecular hub
  k.cyl(0, 3.66, 0, 0.055, 0.24, brass)
  sphere(k, 0, 3.65, 0, 0.145, ebony)
  k.cyl(0, 3.75, 0, 0.08, 0.03, gold)
  k.cyl(0, 3.52, 0, 0.075, 0.03, gold)

  // 6 radiating slender brushed-brass arms with milk-white glowing glass globe bulbs
  for (let i = 0; i < 6; i++) {
    const a = (i * PI) / 3 + PI / 6
    const even = i % 2 === 0
    const len = even ? 1.32 : 1.06
    const tipY = even ? 3.64 : 3.73
    const gx = cos(a) * len
    const gz = sin(a) * len

    // Slender brass branch arm + decorative mid-arm matte-black sleeve joint
    seg(k, cos(a) * 0.11, 3.65, sin(a) * 0.11, gx, tipY, gz, 0.044, brass)
    const mx = cos(a) * (len * 0.52)
    const mz = sin(a) * (len * 0.52)
    const my = 3.65 + (tipY - 3.65) * 0.52
    sphere(k, mx, my, mz, 0.062, ebony)

    // Gold bulb socket cup & large glowing milk-glass globe
    const sx = cos(a) * (len - 0.18)
    const sz = sin(a) * (len - 0.18)
    sphere(k, sx, tipY, sz, 0.085, gold)
    sphere(lamp, gx, tipY, gz, 0.265, warmMilk)
  }
}

// 42. btlHeaterPanelCeiling (2×1, ceiling): 浴室多功能集成暖风浴霸吸顶灯（白铝方框+一侧大型洁白 LED 照明面+另一侧细栅暖风出风口与温控指示条）
function btlHeaterPanelCeiling(k: Kit, lamp: Kit) {
  // Recessed perimeter ceiling flange flush at y = 3.95..4.02
  k.box(0, 3.95, -0.70, 3.38, 0.07, 0.12, nickel)
  k.box(0, 3.95, 0.70, 3.38, 0.07, 0.12, nickel)
  k.box(-1.63, 3.95, 0, 0.12, 0.07, 1.28, nickel)
  k.box(1.63, 3.95, 0, 0.12, 0.07, 1.28, nickel)
  k.box(0.42, 3.95, 0, 0.10, 0.07, 1.28, steel)

  // Outer matte-white aluminum integrated perimeter frame (y = 3.75..3.98)
  k.box(0, 3.75, -0.71, 3.46, 0.23, 0.14, white)
  k.box(0, 3.75, 0.71, 3.46, 0.23, 0.14, white)
  k.box(-1.66, 3.75, 0, 0.14, 0.23, 1.28, white)
  k.box(1.66, 3.75, 0, 0.14, 0.23, 1.28, white)
  // Metallic partition bar between lighting panel & warm-air heater module
  k.box(0.42, 3.74, 0, 0.10, 0.24, 1.32, silver)

  // Left side: large pure-white waterproof LED lighting panel
  lamp.box(-0.61, 3.72, 0, 1.94, 0.22, 1.28, pureBathLight)
  lamp.flat(-0.61, 3.705, 0, 1.82, 0.02, 1.16, studioWhite)

  // Right side: warm-air exhaust louver grille & digital temperature indicator strip
  k.box(1.04, 3.78, 0.14, 1.06, 0.16, 0.96, charcoal)
  // Warm amber PTC heater element glow subtly visible behind louvers
  lamp.box(1.04, 3.81, 0.14, 0.86, 0.10, 0.76, heaterAmber)
  // Fine parallel white louver slats on lower & upper faces
  for (let i = -3; i <= 3; i++) {
    const lz = 0.14 + i * 0.125
    k.box(1.04, 3.74, lz, 1.04, 0.04, 0.045, white)
    k.box(1.04, 3.93, lz, 1.04, 0.04, 0.045, white)
  }
  // Sleek dark temperature-control display bar along front/side edge
  k.box(1.04, 3.74, -0.50, 1.04, 0.23, 0.22, ebony)
  lamp.box(0.80, 3.725, -0.50, 0.28, 0.26, 0.08, neonCyan)
  lamp.box(1.26, 3.725, -0.50, 0.28, 0.26, 0.08, heaterAmber)
}

// 43. btlMistRoundCeiling (1×1, ceiling): 浴室简约防雾圆盘吸顶灯（拉丝银防水密封环+圆润微拱乳白发光圆罩）
function btlMistRoundCeiling(k: Kit, lamp: Kit) {
  // Waterproof ceiling mounting gasket ring flush at y = 3.95..4.02
  ring(k, 0, 3.98, 0, 0.73, 22, 0.10, 0.07, steel)

  // Brushed-silver waterproof perimeter sealing collar
  ring(k, 0, 3.88, 0, 0.78, 22, 0.11, 0.16, nickel)
  ring(k, 0, 3.95, 0, 0.77, 22, 0.08, 0.045, chrome)
  ring(k, 0, 3.79, 0, 0.79, 22, 0.07, 0.045, silver)

  // Smooth gently arched frosted milk-white glowing circular diffuser
  lamp.cyl(0, 3.74, 0, 0.73, 0.23, coolBathWhite, 0.70)
  lamp.cyl(0, 3.67, 0, 0.63, 0.08, pureBathLight, 0.73)
  lamp.cyl(0, 3.63, 0, 0.42, 0.05, pureBathLight, 0.61)
}

// 44. tlMiniDomeCeiling (1×1, ceiling): 厕所极简小圆顶吸顶灯（紧凑哑白圆座+柔润半球形发光灯罩）
function tlMiniDomeCeiling(k: Kit, lamp: Kit) {
  // Compact matte-white circular ceiling base flush at y = 3.90..4.02
  ring(k, 0, 3.95, 0, 0.54, 18, 0.13, 0.13, white)
  k.cyl(0, 3.87, 0, 0.56, 0.04, silver, 0.58)

  // Soft glowing crown inset visible from overhead angle
  lamp.cyl(0, 3.92, 0, 0.48, 0.07, warmMilk, 0.44)

  // Smooth hemispherical glowing dome extending gracefully downward (y = 3.49..3.88)
  lamp.cyl(0, 3.80, 0, 0.52, 0.09, warmMilk, 0.54)
  lamp.cyl(0, 3.71, 0, 0.48, 0.10, warmMilk, 0.52)
  lamp.cyl(0, 3.62, 0, 0.40, 0.10, warmGlow, 0.48)
  lamp.cyl(0, 3.54, 0, 0.27, 0.09, warmGlow, 0.40)
  lamp.cyl(0, 3.49, 0, 0.12, 0.06, warmMilk, 0.27)
}

// 45. tlWoodSquareCeiling (1×1, ceiling): 厕所日式原木方框吸顶灯（暖橡木边框+内嵌纯白亚克力发光方板）
function tlWoodSquareCeiling(k: Kit, lamp: Kit) {
  // Compact recessed ceiling mount pad flush at y = 3.95..4.02
  k.box(0, 3.95, 0, 0.36, 0.07, 0.36, oakDark)

  // Warm Japanese natural-oak square outer box frame (1.44×1.44, y = 3.74..3.98)
  k.box(0, 3.74, -0.64, 1.44, 0.24, 0.16, oak)
  k.box(0, 3.74, 0.64, 1.44, 0.24, 0.16, oak)
  k.box(-0.64, 3.74, 0, 0.16, 0.24, 1.12, oak)
  k.box(0.64, 3.74, 0, 0.16, 0.24, 1.12, oak)

  // Crisp top & bottom light-oak bevel trim + dark-oak joinery corners
  k.box(0, 3.96, -0.64, 1.40, 0.03, 0.12, oakLight)
  k.box(0, 3.96, 0.64, 1.40, 0.03, 0.12, oakLight)
  k.box(-0.64, 3.96, 0, 0.12, 0.03, 1.16, oakLight)
  k.box(0.64, 3.96, 0, 0.12, 0.03, 1.16, oakLight)
  for (const sx of [-0.65, 0.65]) {
    for (const sz of [-0.65, 0.65]) {
      k.box(sx, 3.73, sz, 0.17, 0.26, 0.17, oakDark)
    }
  }

  // Recessed pure-white acrylic glowing square diffuser panel
  lamp.box(0, 3.70, 0, 1.14, 0.24, 1.14, warmMilk)
  lamp.flat(0, 3.685, 0, 1.04, 0.02, 1.04, studioWhite)
}

// 46. slFullSpecCeiling (2×1, ceiling): 书房大面板全光谱护眼吸顶灯（香槟银窄边长方形灯框+双区柔光扩散发光面板+金属导热背板）
function slFullSpecCeiling(k: Kit, lamp: Kit) {
  // Metallic finned heat-sink ceiling spine backplate flush at y = 3.93..4.02
  k.box(0, 3.93, 0, 2.94, 0.07, 0.44, steel)
  for (let i = -3; i <= 3; i++) {
    k.box(i * 0.42, 3.96, 0, 0.08, 0.06, 0.56, nickel)
  }

  // Narrow champagne-silver rectangular outer bezel frame (3.52×1.60, y = 3.72..3.94)
  k.box(0, 3.72, -0.745, 3.52, 0.22, 0.11, champagneSilver)
  k.box(0, 3.72, 0.745, 3.52, 0.22, 0.11, champagneSilver)
  k.box(-1.705, 3.72, 0, 0.11, 0.22, 1.38, champagneSilver)
  k.box(1.705, 3.72, 0, 0.11, 0.22, 1.38, champagneSilver)

  // Slim center divider rail splitting dual full-spectrum diffuser zones
  k.box(0, 3.705, 0, 0.11, 0.24, 1.46, champagneSilver)
  k.box(0, 3.695, 0, 0.04, 0.26, 1.44, champagne)

  // Dual-zone soft diffused full-spectrum eye-care glowing panels
  for (const sx of [-0.85, 0.85]) {
    lamp.box(sx, 3.68, 0, 1.56, 0.23, 1.38, fullSpecWhite)
    lamp.flat(sx, 3.665, 0, 1.46, 0.02, 1.28, taskWhite)
  }
}

// 47. slOakFrameCeiling (2×2, ceiling): 书房新中式/北欧实木井字格吸顶灯（胡桃橡木外框与精致十字格栅+柔和宣纸质感发光底面）
function slOakFrameCeiling(k: Kit, lamp: Kit) {
  // Compact recessed ceiling mount collar centered within inner lattice cell (y = 3.94..4.02)
  k.box(0, 3.94, 0, 0.54, 0.08, 0.54, walnutDark)

  // Sculpted walnut & oak square outer frame (3.24×3.24, y = 3.70..3.96)
  k.box(0, 3.70, -1.53, 3.24, 0.26, 0.18, walnut)
  k.box(0, 3.70, 1.53, 3.24, 0.26, 0.18, walnut)
  k.box(-1.53, 3.70, 0, 0.18, 0.26, 2.88, walnut)
  k.box(1.53, 3.70, 0, 0.18, 0.26, 2.88, walnut)
  for (const sx of [-1.54, 1.54]) {
    for (const sz of [-1.54, 1.54]) {
      k.box(sx, 3.69, sz, 0.20, 0.28, 0.20, walnutDark)
    }
  }

  // Soft warm rice-paper textured glowing panel filling the wooden frame
  lamp.box(0, 3.68, 0, 2.90, 0.22, 2.90, ricePaper)
  lamp.flat(0, 3.665, 0, 2.80, 0.02, 2.80, warmShade)

  // Refined 井-grid wooden mullions on both lower diffuser face & upper architectural face
  for (const gy of [3.645, 3.895]) {
    for (const offset of [-0.50, 0.50]) {
      k.box(0, gy, offset, 2.92, 0.045, 0.085, oak)
      k.box(offset, gy, 0, 0.085, 0.045, 2.92, oak)
    }
    // Delicate brushed-brass intersection inlays
    for (const ix of [-0.50, 0.50]) {
      for (const iz of [-0.50, 0.50]) {
        k.box(ix, gy - 0.005, iz, 0.095, 0.055, 0.095, gold)
      }
    }
  }
}

// 48. hlHaloRgbCeiling (2×2, ceiling): 兴趣房电竞幻彩星环吸顶灯（哑光黑八角底座+悬浮感宽幅青蓝/洋红双色炫彩发光星环）
function hlHaloRgbCeiling(k: Kit, lamp: Kit) {
  // Matte-black octagonal gaming ceiling base hub (y = 3.86..4.02)
  k.cyl(0, 3.92, 0, 0.72, 0.10, ebony, 0.68)
  ring(k, 0, 3.92, 0, 0.78, 8, 0.14, 0.14, charcoal, PI / 8)
  // Glowing cyan center power core emblem
  lamp.cyl(0, 3.82, 0, 0.26, 0.06, neonCyan, 0.22)
  ring(lamp, 0, 3.85, 0, 0.42, 8, 0.05, 0.04, rgbViolet, PI / 8)

  // 4 diagonal dark-metal suspension struts holding the floating halo ring
  for (let i = 0; i < 4; i++) {
    const a = (i * PI) / 2 + PI / 4
    seg(k, cos(a) * 0.56, 3.88, sin(a) * 0.56, cos(a) * 1.48, 3.62, sin(a) * 1.48, 0.065, charcoal)
    // Glowing violet node clasps at the 4 diagonal ring junctions
    k.box(cos(a) * 1.50, 3.54, sin(a) * 1.50, 0.16, 0.15, 0.16, ebony, 0, 0, -a)
    lamp.box(cos(a) * 1.36, 3.51, sin(a) * 1.36, 0.11, 0.09, 0.11, rgbViolet, 0, 0, -a)
  }

  // Outer matte-black floating armor shroud
  ring(k, 0, 3.62, 0, 1.56, 16, 0.10, 0.14, ebony)
  // Wide floating dual-tone cyan & hot-magenta RGB glowing star-rings
  ring(lamp, 0, 3.58, 0, 1.44, 16, 0.13, 0.12, neonCyan)
  ring(lamp, 0, 3.51, 0, 1.24, 16, 0.12, 0.10, neonMagenta)
}

// 49. hlGeoGridCeiling (2×2, ceiling): 兴趣房科技感六边几何拼接吸顶灯（黑金属连接节点+3 个交错拼接的发光几何灯框）
function hlGeoGridCeiling(k: Kit, lamp: Kit) {
  const R = 0.84
  const dz = 0.20
  const sqrt3Over2 = 0.8660254

  // Central matte-black ceiling mounting canopy at the shared 3-way vertex (0, dz)
  k.cyl(0, 3.92, dz, 0.30, 0.10, ebony, 0.28)

  // 3 edge-sharing interlocking hexagonal light frames meeting cleanly at (0, dz)
  const hexes: ReadonlyArray<readonly [number, number, number]> = [
    [R * sqrt3Over2, dz + R * 0.5, neonCyan],
    [-R * sqrt3Over2, dz + R * 0.5, coolSpaWhite],
    [0, dz - R, rgbBlue],
  ]

  for (const [cx, cz, glowColor] of hexes) {
    // Sleek dark-metal mounting spider arm & upper hexagonal channel
    seg(k, 0, 3.94, dz, cx, 3.94, cz, 0.055, charcoal)
    k.cyl(cx, 3.93, cz, 0.12, 0.09, ebony)
    // Short standoffs from ceiling level down to the hex frame
    for (let i = 0; i < 3; i++) {
      const a = PI / 6 + (i * PI * 2) / 3
      seg(k, cx, 3.94, cz, cx + cos(a) * (R * 0.94), 3.74, cz + sin(a) * (R * 0.94), 0.036, charcoal)
    }

    // Outer dark-metal hexagonal frame housing
    ring(k, cx, 3.74, cz, R, 6, 0.078, 0.12, ebony, PI / 6)
    // Luminous geometric LED diffuser frame visible along inner & lower edges
    ring(lamp, cx, 3.64, cz, R * 0.91, 6, 0.115, 0.11, glowColor, PI / 6)

    // Black metallic hexagonal corner connector nodes at all 6 vertices
    for (let v = 0; v < 6; v++) {
      const va = PI / 6 + (v * PI) / 3
      const vx = cx + cos(va) * R
      const vz = cz + sin(va) * R
      k.cyl(vx, 3.60, vz, 0.072, 0.23, charcoal)
      lamp.cyl(vx, 3.575, vz, 0.042, 0.03, glowColor)
    }
  }

  // Prominent central 3-way black metallic hub node at the shared vertex
  k.cyl(0, 3.58, dz, 0.115, 0.36, ebony)
  lamp.cyl(0, 3.555, dz, 0.068, 0.035, neonCyan)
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
