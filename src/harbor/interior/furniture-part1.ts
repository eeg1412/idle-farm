import * as T from 'three'
import { Kit } from '../bricks'
import type { FurnitureBuilder, FurniturePart, PartOptions } from './furniture-part3'

// Shared brick-style indoor palette harmonized with harbor buildings, park-leisure and line-parts.
const oak = 0xe89f50
const oakLight = 0xf2b563
const oakDark = 0xc47832
const walnut = 0x8f4824
const walnutLight = 0xb56232
const walnutDark = 0x753522
const birch = 0xf7cf86
const cedar = 0x753522

const pureWhite = 0xfffef4
const ivory = 0xfff8e6
const cream = 0xfff5dc
const linen = 0xf5e8cd
const marble = 0xfffdf8
const marbleVein = 0xd0d9e3
const marbleGold = 0xffcb45
const warmGray = 0xb8c0c8
const slate = 0x47576b

const steel = 0xc8d4de
const steelLight = 0xe2eaf0
const steelDark = 0x6f7f91
const chrome = 0xeaf0f5
const iron = 0x263242
const ironDark = 0x1c2b3d
const castIron = 0x303c4d

const brass = 0xffc434
const gold = 0xffcb45
const copper = 0xd96832
const copperLight = 0xf08548

const glass = 0x5cc0f0
const glassDark = 0x2878b5
const mirror = 0xa8e0fa
const glint = 0xf0fbff
const waterBlue = 0x38b6f2
const waterLight = 0x9ce6ff

const brickRed = 0xd45638
const brickLight = 0xe86f4c
const brickDark = 0xa83a24
const mortar = 0xeee5d5

const mint = 0x5cdbc0
const mintDark = 0x28b59a
const sage = 0x009878
const tatami = 0x94c44e
const tatamiRim = 0x227848

const coral = 0xef5943
const coralLight = 0xff7b66
const peach = 0xffc48c
const blush = 0xff9cb8
const champagne = 0xffe08a
const skyBlue = 0x389bd8
const navy = 0x18385a
const burgundy = 0xb5243c
const velvetRose = 0xd94e76

const leaf = 0x59af29
const leafDark = 0x2f8532
const soil = 0x6e4226
const appleRed = 0xe63327
const lemon = 0xffd128
const orange = 0xff7b1c
const bread = 0xe3943c
const breadCrust = 0xb86220
const coffee = 0x59301a
const flour = 0xfffaf0

const lampGlow = 0xfff0b8

// Local frame helper rotated around +Y by ry, matching Kit's Euler(0, ry, 0, 'YXZ').
function frame(k: Kit, ox: number, oy: number, oz: number, ry: number) {
  const cs = Math.cos(ry)
  const sn = Math.sin(ry)
  const px = (x: number, z: number) => ox + x * cs + z * sn
  const pz = (x: number, z: number) => oz - x * sn + z * cs
  return {
    box(x: number, y: number, z: number, w: number, h: number, d: number, c: number, rz = 0, rx = 0, dry = 0) {
      k.box(px(x, z), oy + y, pz(x, z), w, h, d, c, rz, rx, ry + dry)
    },
    flat(x: number, y: number, z: number, w: number, h: number, d: number, c: number, rz = 0, rx = 0, dry = 0) {
      k.flat(px(x, z), oy + y, pz(x, z), w, h, d, c, rz, rx, ry + dry)
    },
    cyl(x: number, y: number, z: number, r: number, h: number, c: number, top = r) {
      k.cyl(px(x, z), oy + y, pz(x, z), r, h, c, top)
    },
  }
}

function flowerVase(k: Kit, x: number, y: number, z: number, pot: number, blossoms: number[]) {
  k.cyl(x, y, z, 0.17, 0.26, pot, 0.13)
  k.cyl(x, y + 0.24, z, 0.14, 0.10, pot, 0.17)
  k.box(x, y + 0.32, z, 0.26, 0.12, 0.26, leafDark, 0, 0, 0.35)
  for (let i = 0; i < blossoms.length; i++) {
    const a = (i / blossoms.length) * Math.PI * 2 + 0.35
    const dx = Math.cos(a) * 0.12
    const dz = Math.sin(a) * 0.12
    const stemH = 0.10 + (i % 2) * 0.06
    k.box(x + dx * 0.55, y + 0.38, z + dz * 0.55, 0.08, stemH, 0.08, leaf)
    k.cyl(x + dx, y + 0.38 + stemH, z + dz, 0.095, 0.10, blossoms[i], 0.095)
    k.cyl(x + dx, y + 0.46 + stemH, z + dz, 0.045, 0.04, gold, 0.045)
  }
}

function fruitBowl(k: Kit, x: number, y: number, z: number, bowl: number, rim: number) {
  k.cyl(x, y, z, 0.18, 0.08, rim, 0.15)
  k.cyl(x, y + 0.06, z, 0.18, 0.16, bowl, 0.34)
  k.cyl(x, y + 0.20, z, 0.34, 0.06, rim, 0.34)
  k.cyl(x - 0.11, y + 0.20, z - 0.06, 0.105, 0.13, appleRed, 0.095)
  k.cyl(x + 0.11, y + 0.20, z - 0.05, 0.10, 0.13, orange, 0.09)
  k.cyl(x - 0.04, y + 0.21, z + 0.11, 0.095, 0.12, lemon, 0.085)
  k.cyl(x + 0.10, y + 0.21, z + 0.10, 0.09, 0.14, leaf, 0.07)
  k.cyl(x, y + 0.29, z, 0.095, 0.12, appleRed, 0.085)
}

// Rim and contents of a covered pot. `y` is the top of the solid pot; the lid hides all of it.
function broth(k: Kit, x: number, y: number, z: number, rim: number, soup: number) {
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6
    k.box(x + Math.sin(a) * 0.24, y - 0.02, z + Math.cos(a) * 0.24, 0.14, 0.06, 0.05, rim, 0, 0, a)
  }
  k.cyl(x, y - 0.03, z, 0.225, 0.05, soup)
  for (const [dx, dz, c] of [[-0.09, 0.05, orange], [0.08, 0.09, leaf], [0.05, -0.09, lemon]] as const) {
    k.cyl(x + dx, y - 0.01, z + dz, 0.045, 0.05, c)
  }
}

function pottedHerb(k: Kit, x: number, y: number, z: number, pot = brickLight) {
  k.cyl(x, y, z, 0.14, 0.24, pot, 0.18)
  k.cyl(x, y + 0.22, z, 0.15, 0.05, soil, 0.15)
  k.box(x, y + 0.26, z, 0.22, 0.14, 0.22, leafDark, 0, 0, 0.4)
  k.box(x - 0.06, y + 0.34, z + 0.05, 0.16, 0.13, 0.16, leaf, 0.16, 0.12)
  k.box(x + 0.06, y + 0.35, z - 0.04, 0.15, 0.13, 0.15, leaf, -0.15, -0.12)
}

function bookStack(k: Kit, x: number, y: number, z: number, c1: number, c2: number) {
  k.box(x, y, z, 0.48, 0.12, 0.36, c1, 0, 0, 0.08)
  k.box(x + 0.055, y + 0.02, z + 0.01, 0.42, 0.08, 0.31, cream, 0, 0, 0.08)
  k.box(x - 0.02, y + 0.12, z - 0.02, 0.42, 0.12, 0.32, c2, 0, 0, -0.18)
  k.box(x, y + 0.14, z - 0.01, 0.36, 0.08, 0.27, ivory, 0, 0, -0.18)
}

function oakChair(k: Kit, x: number, z: number, ry: number, arms = false) {
  // Chunky brick-style oak dining / captain's chair (seat top y = 1.06, back top y = 2.08).
  const f = frame(k, x, 0, z, ry)
  for (const sx of [-0.33, 0.33]) {
    f.box(sx, 0, 0.29, 0.15, 0.86, 0.15, oakDark)
    f.box(sx, 0, -0.30, 0.15, 2.02, 0.15, oakDark)
    f.box(sx, 0.32, 0, 0.11, 0.11, 0.56, oakDark)
  }
  f.box(0, 0.32, -0.30, 0.64, 0.11, 0.11, oakDark)
  f.box(0, 0.80, 0, 0.86, 0.15, 0.80, oak)
  f.box(0, 0.94, 0.02, 0.74, 0.12, 0.68, linen)
  // Chunky ladder-back rails & top cap.
  f.box(0, 1.30, -0.30, 0.66, 0.22, 0.12, oak)
  f.box(0, 1.64, -0.30, 0.66, 0.22, 0.12, oakLight)
  f.box(0, 1.94, -0.30, 0.84, 0.14, 0.16, oak)
  if (arms) {
    for (const sx of [-0.36, 0.36]) {
      f.box(sx, 0.92, 0.26, 0.10, 0.32, 0.14, oakDark)
      f.box(sx, 1.22, -0.02, 0.15, 0.12, 0.72, oak)
    }
  }
}

function frenchChair(k: Kit, x: number, z: number, ry: number, fabric: number) {
  // Chunky brick-style French medallion dining chair (seat top y = 1.06, back top y = 2.12).
  const f = frame(k, x, 0, z, ry)
  for (const sx of [-0.31, 0.31]) {
    for (const sz of [-0.28, 0.28]) {
      f.cyl(sx, 0, sz, 0.085, 0.18, gold, 0.085)
      f.cyl(sx, 0.18, sz, 0.08, 0.66, ivory, 0.09)
    }
  }
  f.box(0, 0.78, 0, 0.82, 0.14, 0.78, ivory)
  f.box(0, 0.92, 0.01, 0.70, 0.14, 0.70, fabric)
  // Chunky medallion-framed backrest.
  for (const sx of [-0.30, 0.30]) {
    f.box(sx, 0.90, -0.29, 0.14, 1.04, 0.14, ivory)
  }
  f.box(0, 1.84, -0.29, 0.74, 0.14, 0.14, ivory)
  f.box(0, 1.98, -0.29, 0.46, 0.14, 0.14, gold)
  f.box(0, 1.12, -0.29, 0.56, 0.74, 0.10, fabric)
  f.box(0, 1.16, -0.24, 0.48, 0.64, 0.06, gold)
  f.box(0, 1.22, -0.22, 0.38, 0.52, 0.06, fabric)
}

function velvetBanquetChair(k: Kit, x: number, z: number, ry: number) {
  // Chunky brick-style royal velvet high-back banquet chair (seat top y = 1.08, back top y = 2.24).
  const f = frame(k, x, 0, z, ry)
  for (const sx of [-0.31, 0.31]) {
    for (const sz of [-0.28, 0.28]) {
      f.cyl(sx, 0, sz, 0.085, 0.86, gold, 0.09)
    }
  }
  f.box(0, 0.78, 0, 0.82, 0.12, 0.78, gold)
  f.box(0, 0.88, 0, 0.78, 0.20, 0.74, burgundy)
  // High velvet tufted backrest with chunky gold frame & crown.
  f.box(0, 1.04, -0.29, 0.74, 1.04, 0.16, burgundy)
  f.box(0, 2.04, -0.29, 0.56, 0.14, 0.14, burgundy)
  for (const sx of [-0.36, 0.36]) {
    f.box(sx, 1.02, -0.29, 0.14, 1.08, 0.18, gold)
  }
  f.box(0, 2.12, -0.29, 0.64, 0.12, 0.16, gold)
  for (const dy of [1.34, 1.74]) {
    for (const sx of [-0.16, 0.16]) {
      f.box(sx, dy, -0.20, 0.08, 0.08, 0.06, gold)
    }
  }
}

function cafeChair(k: Kit, x: number, z: number, ry: number) {
  // Chunky brick-style bistro cafe chair with X-back (seat top y = 1.04, back top y = 1.96).
  const f = frame(k, x, 0, z, ry)
  for (const sx of [-0.26, 0.26]) {
    f.cyl(sx, 0, 0.24, 0.08, 0.86, walnut, 0.085)
    f.cyl(sx, 0, -0.24, 0.08, 0.86, walnut, 0.085)
  }
  f.box(0, 0.32, 0, 0.52, 0.10, 0.10, walnut)
  f.box(0, 0.32, 0, 0.10, 0.10, 0.48, walnut)
  f.cyl(0, 0.84, 0, 0.38, 0.14, birch, 0.38)
  f.cyl(0, 0.96, 0, 0.32, 0.08, oakLight, 0.32)
  // Chunky bistro hoop backrest & X-spindles.
  for (const sx of [-0.28, 0.28]) {
    f.box(sx, 0.92, -0.26, 0.14, 0.92, 0.14, walnut)
  }
  f.box(0, 1.76, -0.26, 0.70, 0.12, 0.14, walnut)
  f.box(0, 1.84, -0.26, 0.46, 0.12, 0.14, walnut)
  f.box(0, 1.04, -0.26, 0.10, 0.76, 0.10, oakDark, 0.48)
  f.box(0, 1.04, -0.26, 0.10, 0.76, 0.10, oakDark, -0.48)
}

function barStool(k: Kit, x: number, z: number) {
  // Chunky brick-style gold & ivory high bar stool (seat top y = 1.18, faces -Z toward island).
  for (const sx of [-0.25, 0.25]) {
    for (const sz of [-0.25, 0.25]) {
      k.cyl(x + sx, 0, z + sz, 0.08, 1.04, gold, 0.08)
    }
  }
  // Sturdy footrest frame.
  k.box(x, 0.38, z - 0.25, 0.52, 0.10, 0.10, gold)
  k.box(x, 0.38, z + 0.25, 0.52, 0.10, 0.10, gold)
  k.box(x - 0.25, 0.38, z, 0.10, 0.10, 0.52, gold)
  k.box(x + 0.25, 0.38, z, 0.10, 0.10, 0.52, gold)
  // Thick gold bezel, plush ivory round cushion & chunky low back pad.
  k.cyl(x, 0.98, z, 0.38, 0.08, gold, 0.38)
  k.cyl(x, 1.04, z, 0.37, 0.14, ivory, 0.37)
  for (const sx of [-0.22, 0.22]) {
    k.box(x + sx, 1.12, z + 0.28, 0.12, 0.32, 0.12, gold)
  }
  k.box(x, 1.32, z + 0.30, 0.64, 0.18, 0.14, ivory)
}

// ============================================================================
// Kitchen — Counters & Stoves (5)
// ============================================================================

function kcGasStove(k: Kit, _lamp: Kit, part: FurniturePart) {
  // brick-style minifigure-scale oak & cream kitchen range (2×1: X ∈ [-1.92, 1.92], Z ∈ [-0.94, 0.88]).
  // Chunky recessed toe-kick plinth & oak lower cabinet body (countertop y = 1.54..1.70).
  k.box(0, 0, -0.10, 3.68, 0.22, 1.46, oakDark)
  k.box(0, 0.22, -0.06, 3.76, 1.32, 1.58, oak)

  // Bold vertical cabinet stiles separating left oven bay and right Shaker doors.
  for (const sx of [-1.82, 0, 1.82]) {
    k.box(sx, 0.22, 0.68, 0.16, 1.32, 0.16, oakDark)
  }

  // Left bay: built-in cream-framed oven + chunky steel burner control strip.
  k.box(-0.90, 0.28, 0.72, 1.58, 0.90, 0.14, cream)
  k.box(-0.90, 0.42, 0.76, 1.20, 0.54, 0.12, ironDark)
  k.box(-0.90, 0.46, 0.80, 1.06, 0.44, 0.08, glassDark)
  k.box(-0.74, 0.56, 0.83, 0.08, 0.26, 0.04, glint, -0.45)
  // Chunky chrome oven bar handle on thick brackets.
  k.box(-0.90, 1.04, 0.85, 1.16, 0.10, 0.10, chrome)
  for (const bx of [-1.36, -0.44]) {
    k.box(bx, 1.06, 0.78, 0.10, 0.06, 0.14, steelDark)
  }
  // Upper steel burner control fascia + 4 chunky rotary knobs.
  k.box(-0.90, 1.24, 0.72, 1.58, 0.24, 0.14, steelLight)
  for (const kx of [-1.42, -1.08, -0.72, -0.38]) {
    k.cyl(kx, 1.36 - 0.06, 0.81, 0.08, 0.12, iron, 0.075, 0, Math.PI / 2)
    k.cyl(kx, 1.36 - 0.02, 0.86, 0.045, 0.04, gold, 0.045, 0, Math.PI / 2)
  }

  // Right bay: chunky utensil drawer + Shaker oak double doors with crisp brick seams.
  k.box(0.90, 1.20, 0.72, 1.58, 0.28, 0.14, oakLight)
  k.box(0.90, 1.30, 0.83, 0.46, 0.09, 0.10, brass)
  for (const dx of [0.50, 1.30]) {
    const inward = dx < 0.90 ? 1 : -1
    k.box(dx, 0.28, 0.72, 0.74, 0.86, 0.14, oakLight)
    k.box(dx, 0.38, 0.75, 0.50, 0.64, 0.12, oak)
    k.box(dx + inward * 0.24, 0.62, 0.83, 0.09, 0.28, 0.10, brass)
  }

  // Thick cream ABS countertop slab (top at y = 1.70).
  k.box(0, 1.54, -0.04, 3.86, 0.16, 1.74, pureWhite)

  // Chunky tiled backsplash wall & oak spice ledge (overall top ~2.56).
  k.box(0, 1.70, -0.84, 3.80, 0.68, 0.18, cream)
  for (let i = -3; i <= 3; i++) {
    for (let r = 0; r < 2; r++) {
      const col = (i + r) % 2 === 0 ? pureWhite : r === 1 && i === 0 ? mint : ivory
      k.box(i * 0.52, 1.74 + r * 0.28, -0.75, 0.46, 0.22, 0.08, col)
    }
  }
  k.box(0, 2.26, -0.76, 3.84, 0.14, 0.30, oakLight)
  // Chunky spice jars on top ledge.
  k.cyl(-0.34, 2.40, -0.74, 0.10, 0.16, coral, 0.095)
  k.cyl(-0.04, 2.40, -0.74, 0.10, 0.15, sage, 0.095)
  k.cyl(0.26, 2.40, -0.74, 0.10, 0.17, gold, 0.095)

  // Left gas hob: thick cast-iron deck, sturdy burner grates, Dutch oven & copper skillet.
  k.box(-0.90, 1.70, -0.02, 1.58, 0.08, 1.12, ironDark)
  for (const bx of [-1.28, -0.52]) {
    k.box(bx, 1.76, -0.02, 0.62, 0.08, 0.10, castIron)
    k.box(bx, 1.76, -0.02, 0.10, 0.08, 0.62, castIron)
    k.cyl(bx, 1.75, -0.02, 0.20, 0.07, iron, 0.18)
  }
  // Chunky cast-iron Dutch oven on left burner.
  k.cyl(-1.28, 1.82, -0.04, 0.31, 0.36, castIron, 0.31)
  broth(k, -1.28, 2.18, -0.04, castIron, breadCrust)
  const lid = part('lid', -1.28, 2.16, -0.04)
  lid.cyl(-1.28, 2.16, -0.04, 0.33, 0.10, iron, 0.25)
  lid.cyl(-1.28, 2.26, -0.04, 0.08, 0.08, gold, 0.07)
  k.box(-1.62, 2.04, -0.04, 0.14, 0.09, 0.14, castIron)
  k.box(-0.94, 2.04, -0.04, 0.14, 0.09, 0.14, castIron)
  // Chunky copper skillet on right burner.
  k.cyl(-0.52, 1.82, 0.06, 0.27, 0.14, copper, 0.30)
  k.cyl(-0.52, 1.85, 0.06, 0.22, 0.12, ironDark, 0.22)
  k.box(-0.30, 1.90, 0.34, 0.10, 0.08, 0.38, brass, 0, 0, 0.46)

  // Right recessed stainless sink + chunky arched gooseneck faucet.
  k.box(0.92, 1.70, 0.00, 1.38, 0.10, 0.96, steelLight)
  k.box(0.92, 1.72, 0.02, 1.12, 0.09, 0.72, steelDark)
  k.cyl(0.92, 1.80, 0.02, 0.10, 0.03, ironDark, 0.10)
  // Chunky chrome gooseneck faucet & twin cross levers.
  k.cyl(0.92, 1.78, -0.56, 0.08, 0.56, chrome, 0.075)
  k.box(0.92, 2.24, -0.40, 0.14, 0.14, 0.38, chrome)
  k.cyl(0.92, 2.08, -0.26, 0.065, 0.18, chrome, 0.06)
  k.box(0.68, 1.80, -0.56, 0.18, 0.09, 0.09, chrome)
  k.box(1.16, 1.80, -0.56, 0.18, 0.09, 0.09, chrome)
  // Chunky mint dish-soap dispenser.
  k.cyl(1.62, 1.70, -0.44, 0.10, 0.22, mint, 0.09)
  k.cyl(1.62, 1.92, -0.44, 0.045, 0.08, pureWhite, 0.045)
}

function kcBrickHearth(k: Kit, _lamp: Kit, part: FurniturePart) {
  // brick-style minifigure-scale red-brick country hearth + wood prep counter (2×1: X ∈ [-1.92, 1.92], Z ∈ [-0.86, 0.84]).
  k.box(0, 0, -0.02, 3.82, 0.22, 1.66, slate)

  // Left masonry hearth body (x ∈ [-1.88, 0.56]) with mortar core & chunky staggered brick courses.
  k.box(-0.66, 0.22, -0.06, 2.38, 1.24, 1.50, mortar)
  for (let row = 0; row < 5; row++) {
    const y = 0.24 + row * 0.24
    const cA = row % 2 ? brickRed : brickLight
    const cB = row % 2 ? brickDark : brickRed
    k.box(-1.60, y, -0.04, 0.56, 0.21, 1.56, cA)
    k.box(0.28, y, -0.04, 0.56, 0.21, 1.56, cB)
    k.box(-0.66, y, -0.70, 1.36, 0.21, 0.26, cA)
  }
  // Chunky upper brick arch lintel over firewood alcove.
  for (let i = 0; i < 4; i++) {
    k.box(-1.14 + i * 0.32, 1.12, 0.56, 0.30, 0.34, 0.28, i % 2 ? brickRed : brickLight)
  }
  // Firewood alcove & chunky stacked split logs.
  k.box(-0.66, 0.24, -0.06, 1.30, 0.88, 1.18, ironDark)
  const logRows: [number, number, number][] = [
    [-1.02, 0.38, walnut], [-0.66, 0.38, oakDark], [-0.30, 0.38, walnutLight],
    [-0.86, 0.62, oak], [-0.46, 0.62, walnut],
    [-0.66, 0.85, oakLight],
  ]
  for (const [lx, ly, lc] of logRows) {
    k.cyl(lx, ly - 0.50, 0.10, 0.125, 1.00, lc, 0.125, 0, Math.PI / 2)
    k.cyl(lx, ly - 0.03, 0.62, 0.10, 0.06, birch, 0.10, 0, Math.PI / 2)
  }
  // Chunky cast-iron ash-box hatch above alcove.
  k.box(-0.66, 1.18, 0.72, 0.72, 0.24, 0.12, castIron)
  k.box(-0.40, 1.26, 0.79, 0.12, 0.08, 0.08, brass)

  // Thick cast-iron hearth plate (top y = 1.62) + burner rings + copper stockpot & iron kettle.
  k.box(-0.68, 1.46, -0.04, 2.44, 0.16, 1.64, castIron)
  for (const rx of [-1.24, -0.08]) {
    k.cyl(rx, 1.60, 0.06, 0.36, 0.06, ironDark, 0.36)
    k.cyl(rx, 1.63, 0.06, 0.22, 0.05, castIron, 0.22)
  }
  // Gleaming chunky copper stockpot on left burner.
  k.cyl(-1.24, 1.66, 0.06, 0.32, 0.40, copper, 0.33)
  broth(k, -1.24, 2.06, 0.06, copper, bread)
  const lid = part('lid', -1.24, 2.04, 0.06)
  lid.cyl(-1.24, 2.04, 0.06, 0.34, 0.10, copperLight, 0.25)
  lid.cyl(-1.24, 2.14, 0.06, 0.085, 0.08, brass, 0.08)
  k.box(-1.60, 1.92, 0.06, 0.14, 0.09, 0.14, brass)
  k.box(-0.88, 1.92, 0.06, 0.14, 0.09, 0.14, brass)
  // Chunky iron kettle on right burner.
  k.cyl(-0.08, 1.66, 0.08, 0.24, 0.28, iron, 0.18)
  k.cyl(-0.08, 1.94, 0.08, 0.12, 0.08, brass, 0.09)
  k.box(-0.08, 2.04, 0.08, 0.40, 0.08, 0.08, iron)
  k.box(0.16, 1.82, 0.08, 0.16, 0.09, 0.09, iron, 0.5)

  // Brick chimney backsplash + oak mantel ledge + stout cylindrical stove flue.
  k.box(-0.66, 1.62, -0.74, 2.42, 0.64, 0.24, brickRed)
  k.box(-0.66, 2.24, -0.70, 2.52, 0.14, 0.34, oakDark)
  k.cyl(-1.24, 2.38, -0.72, 0.20, 0.48, ironDark, 0.20)
  k.cyl(-1.24, 2.38, -0.72, 0.24, 0.09, brass, 0.24)
  k.cyl(-0.18, 2.38, -0.68, 0.11, 0.20, cream, 0.10)
  k.cyl(0.10, 2.38, -0.68, 0.10, 0.18, sage, 0.09)

  // Right side: chunky oak prep counter, Shaker cabinet door & chopping block.
  k.box(1.22, 0.22, -0.04, 1.28, 1.24, 1.50, oak)
  k.box(1.22, 0.32, 0.70, 1.08, 1.04, 0.14, oakLight)
  k.box(1.22, 0.80, 0.79, 0.32, 0.09, 0.10, brass)
  k.box(1.22, 1.46, -0.02, 1.36, 0.16, 1.66, oakLight)
  // Chunky birch chopping board & rustic bread knife.
  k.box(1.20, 1.62, 0.06, 0.82, 0.10, 0.62, birch)
  k.box(1.18, 1.72, 0.14, 0.44, 0.06, 0.10, steelLight, 0, 0, -0.28)
  k.box(1.42, 1.72, 0.08, 0.20, 0.08, 0.09, walnut, 0, 0, -0.28)
}

function kcSteelPrep(k: Kit, _lamp: Kit, part: FurniturePart) {
  // brick-style minifigure-scale industrial stainless chef prep station (2×1: X ∈ [-1.92, 1.92], Z ∈ [-0.86, 0.84]).
  for (const sx of [-1.72, 1.72]) {
    for (const sz of [-0.66, 0.60]) {
      k.cyl(sx, 0, sz, 0.11, 0.10, ironDark, 0.11)
      k.cyl(sx, 0.10, sz, 0.095, 0.22, steelDark, 0.095)
    }
  }

  // Chunky stainless lower cabinet + twin top drawers & double doors.
  k.box(0, 0.32, -0.04, 3.74, 1.16, 1.50, steel)
  for (const dx of [-0.90, 0.90]) {
    k.box(dx, 1.14, 0.70, 1.66, 0.28, 0.14, steelLight)
    k.box(dx, 1.24, 0.79, 0.56, 0.09, 0.10, chrome)
    k.box(dx, 0.38, 0.70, 1.66, 0.70, 0.14, steelLight)
    k.box(dx, 0.46, 0.73, 1.40, 0.52, 0.10, steel)
    k.box(dx + (dx < 0 ? 0.64 : -0.64), 0.58, 0.79, 0.09, 0.32, 0.10, chrome)
  }

  // Thick stainless countertop (top y = 1.64) + chunky rear splash upstand.
  k.box(0, 1.48, -0.02, 3.84, 0.16, 1.66, steelLight)
  k.box(0, 1.64, -0.78, 3.84, 0.26, 0.16, steel)

  // Left: chunky stainless utensil crock with wooden spoons.
  k.cyl(-1.42, 1.64, -0.30, 0.16, 0.34, steelDark, 0.16)
  k.box(-1.46, 1.88, -0.32, 0.08, 0.34, 0.08, oak, 0.14)
  k.box(-1.36, 1.88, -0.28, 0.08, 0.38, 0.08, birch, -0.12)

  // Center-left: thick oak butcher block + chunky chef knife + fresh prep veggies.
  k.box(-0.36, 1.64, 0.10, 1.18, 0.12, 0.84, oak)
  k.box(-0.36, 1.72, 0.10, 1.10, 0.06, 0.16, oakDark)
  const knife = part('knife', 0.08, 1.80, 0.08)
  knife.box(-0.18, 1.76, 0.18, 0.46, 0.06, 0.12, chrome, 0, 0, 0.32)
  knife.box(0.08, 1.76, 0.08, 0.24, 0.08, 0.10, ironDark, 0, 0, 0.32)
  k.cyl(-0.70, 1.76, 0.02, 0.11, 0.12, appleRed, 0.10)
  k.cyl(-0.56, 1.76, -0.16, 0.09, 0.08, leaf, 0.09)
  k.cyl(-0.42, 1.76, -0.10, 0.09, 0.10, leafDark, 0.09)

  // Right: sturdy 2-tier seasoning & spice gantry.
  k.box(1.16, 1.64, -0.34, 1.08, 0.10, 0.46, ironDark)
  for (const rx of [0.70, 1.62]) {
    k.box(rx, 1.72, -0.34, 0.12, 0.64, 0.40, steelDark)
  }
  k.box(1.16, 2.04, -0.34, 0.96, 0.10, 0.36, ironDark)
  // Lower tier: chunky oil & vinegar bottles.
  k.cyl(0.92, 1.74, -0.34, 0.09, 0.26, leafDark, 0.07)
  k.cyl(1.16, 1.74, -0.34, 0.09, 0.24, walnutLight, 0.07)
  k.cyl(1.40, 1.74, -0.34, 0.09, 0.22, cream, 0.085)
  // Upper tier: bright spice jars.
  const spiceColors = [brickRed, lemon, sage, skyBlue]
  for (let i = 0; i < spiceColors.length; i++) {
    const sx = 0.83 + i * 0.22
    k.cyl(sx, 2.14, -0.34, 0.08, 0.18, spiceColors[i], 0.08)
    k.cyl(sx, 2.32, -0.34, 0.075, 0.06, steel, 0.075)
  }
}

function kcMarbleIsland(k: Kit) {
  // brick-style minifigure-scale French white-gold marble island + cantilevered bar + 2 bar stools (2×2: X,Z ∈ [-1.92, 1.92]).
  k.box(0, 0, -0.66, 3.44, 0.22, 1.66, ivory)
  k.box(0, 0.02, -0.66, 3.52, 0.08, 1.74, gold)
  k.box(0, 0.22, -0.66, 3.54, 1.26, 1.74, ivory)

  // Chunky recessed paneling with bold gold trim on -X, +X, and -Z faces.
  for (const sx of [-1, 1]) {
    k.box(sx * 1.76, 0.34, -0.66, 0.12, 1.02, 1.44, cream)
    k.box(sx * 1.80, 0.42, -0.66, 0.08, 0.86, 1.28, gold)
    k.box(sx * 1.82, 0.50, -0.66, 0.06, 0.70, 1.12, ivory)
  }
  for (const bx of [-1.06, 0, 1.06]) {
    k.box(bx, 0.34, -1.52, 0.94, 0.72, 0.12, cream)
    k.box(bx, 0.42, -1.56, 0.78, 0.56, 0.08, gold)
    k.box(bx, 0.50, -1.58, 0.64, 0.40, 0.06, ivory)
    k.box(bx, 1.14, -1.52, 0.94, 0.26, 0.12, cream)
    k.box(bx, 1.22, -1.60, 0.32, 0.09, 0.08, gold)
  }
  // Sturdy sculpted gold-accented corbels supporting +Z cantilevered breakfast bar.
  for (const cx of [-1.42, 1.42]) {
    k.box(cx, 1.00, 0.44, 0.20, 0.48, 0.44, ivory)
    k.box(cx, 1.06, 0.64, 0.24, 0.36, 0.08, gold)
  }

  // Thick white marble slab cantilevering over +Z (top y = 1.66, z ∈ [-1.58, 0.84]).
  k.box(0, 1.48, -0.37, 3.82, 0.18, 2.42, marble)
  k.box(0, 1.49, -0.37, 3.86, 0.07, 2.46, gold)
  // Chunky marble veining inlays flush on top.
  k.box(-0.84, 1.63, -0.66, 1.10, 0.04, 0.09, marbleVein, 0, 0, 0.35)
  k.box(0.76, 1.63, 0.06, 1.26, 0.04, 0.09, marbleGold, 0, 0, -0.28)
  k.box(0.10, 1.63, -0.98, 0.92, 0.04, 0.08, marbleVein, 0, 0, -0.40)

  // Two chunky bar stools tucked along +Z cantilever.
  barStool(k, -0.92, 1.24)
  barStool(k, 0.92, 1.24)

  // Chunky tabletop props: fruit bowl, ceramic pitcher + glass, potted herb.
  fruitBowl(k, 0, 1.66, -0.44, pureWhite, gold)
  k.cyl(-1.14, 1.66, -0.52, 0.16, 0.38, ivory, 0.12)
  k.box(-1.30, 1.78, -0.52, 0.10, 0.22, 0.09, gold)
  k.cyl(-0.86, 1.66, -0.34, 0.08, 0.18, glass, 0.09)
  pottedHerb(k, 1.18, 1.66, -0.52, ivory)
}

function kcBakeryBench(k: Kit, _lamp: Kit, part: FurniturePart) {
  // brick-style minifigure-scale warm-oak bakery workbench (2×1: X ∈ [-1.92, 1.92], Z ∈ [-0.86, 0.84]).
  for (const sx of [-1.72, 1.72]) {
    for (const sz of [-0.68, 0.62]) {
      k.box(sx, 0, sz, 0.20, 1.44, 0.20, oakDark)
    }
  }
  // Thick lower shelf & upper apron with left tool drawer.
  k.box(0, 0.26, -0.03, 3.52, 0.14, 1.38, oak)
  k.box(0, 1.18, -0.03, 3.50, 0.26, 1.40, oak)
  k.box(-0.86, 1.20, 0.66, 1.48, 0.22, 0.14, oakLight)
  k.cyl(-1.26, 1.31 - 0.04, 0.74, 0.065, 0.08, walnut, 0.065, 0, Math.PI / 2)
  k.cyl(-0.46, 1.31 - 0.04, 0.74, 0.065, 0.08, walnut, 0.065, 0, Math.PI / 2)

  // Under-bench right: chunky baking sheet tray rack (x ∈ [0.22, 1.54]).
  for (const rx of [0.26, 1.50]) {
    k.box(rx, 0.40, -0.02, 0.12, 0.78, 1.14, steelDark)
  }
  for (let t = 0; t < 3; t++) {
    const ty = 0.50 + t * 0.22
    k.box(0.88, ty, 0.00, 1.16, 0.08, 1.08, steelLight)
    if (t >= 1) {
      for (const cx of [0.56, 0.88, 1.20]) {
        k.cyl(cx, ty + 0.07, 0.16, 0.105, 0.08, bread, 0.085)
      }
    }
  }

  // Under-bench left: chunky woven baguette basket + baguettes + plump flour sack.
  k.box(-1.12, 0.40, 0.06, 0.88, 0.48, 0.84, oakLight)
  for (let i = 0; i < 3; i++) {
    k.box(-1.12, 0.48 + i * 0.14, 0.48, 0.84, 0.07, 0.06, oakDark)
  }
  k.box(-1.12, 0.84, 0.06, 0.94, 0.10, 0.90, birch)
  for (const [bx, rz] of [[-1.30, 0.16], [-1.12, 0.03], [-0.94, -0.14]] as const) {
    k.cyl(bx, 0.62, 0.06, 0.105, 0.66, bread, 0.095, rz)
    k.box(bx, 1.04, 0.14, 0.12, 0.06, 0.06, breadCrust, rz + 0.35)
  }
  // Plump flour sack beside basket.
  k.box(-0.32, 0.40, 0.04, 0.50, 0.56, 0.50, linen)
  k.cyl(-0.32, 0.96, 0.04, 0.14, 0.12, linen, 0.18)
  k.cyl(-0.32, 0.94, 0.04, 0.16, 0.06, brickRed, 0.16)

  // Thick warm-oak workbench top (top y = 1.60) + inset marble pastry rolling zone.
  k.box(0, 1.44, -0.02, 3.84, 0.16, 1.66, oakLight)
  k.box(-0.38, 1.56, 0.06, 1.64, 0.08, 1.20, marble)
  // Chunky rolled dough + wooden rolling pin resting cleanly atop marble.
  k.cyl(-0.42, 1.62, 0.06, 0.36, 0.06, flour, 0.36)
  const pin = part('pin', -0.36, 1.74, 0.24)
  pin.cyl(-0.36, 1.74 - 0.26, 0.24, 0.08, 0.52, oak, 0.08, Math.PI / 2)
  pin.cyl(-0.70, 1.74 - 0.09, 0.24, 0.055, 0.18, oakDark, 0.055, Math.PI / 2)
  pin.cyl(-0.02, 1.74 - 0.09, 0.24, 0.055, 0.18, oakDark, 0.055, Math.PI / 2)

  // Back-left: chunky flour & sugar canisters.
  k.cyl(-1.48, 1.60, -0.44, 0.17, 0.36, cream, 0.17)
  k.cyl(-1.48, 1.94, -0.44, 0.18, 0.08, oak, 0.18)
  k.cyl(-1.48, 2.02, -0.44, 0.065, 0.07, oakDark, 0.065)
  k.cyl(-1.12, 1.60, -0.52, 0.14, 0.28, ivory, 0.14)
  k.cyl(-1.12, 1.86, -0.52, 0.15, 0.07, oak, 0.15)

  // Right: giant rustic scored artisan loaf on thick birch board.
  k.box(1.18, 1.60, 0.00, 0.94, 0.10, 0.72, birch)
  k.box(1.18, 1.68, 0.00, 0.68, 0.30, 0.44, bread)
  for (const sx of [1.00, 1.18, 1.36]) {
    k.box(sx, 1.96, 0.00, 0.08, 0.05, 0.30, breadCrust, 0, 0, 0.25)
  }
}

// ============================================================================
// Kitchen — Dining Tables & Chairs (5)
// ============================================================================

const PARKED: PartOptions = { parked: true }

// Each chair is a part that turns and slides about its centre on the floor. Names follow kitchen-spots.ts.
function chairKit(part: FurniturePart, index: number, x: number, z: number): Kit {
  return part(`chair${index}`, x, 0, z, PARKED)
}

function brickOakChair(k: Kit, x: number, z: number, ry: number) {
  // Chunky brick-style minifigure-scale oak dining chair (seat top y = 1.00, 0.14 legs, thick backrest).
  const f = frame(k, x, 0, z, ry)
  for (const sx of [-0.32, 0.32]) {
    f.box(sx, 0, 0.28, 0.14, 0.82, 0.14, oakDark)
    f.box(sx, 0, -0.30, 0.14, 1.94, 0.14, oakDark)
    f.box(sx, 0.30, -0.01, 0.10, 0.10, 0.56, oakDark)
  }
  f.box(0, 0.30, -0.30, 0.62, 0.10, 0.10, oakDark)
  // Thick oak seat slab (y = 0.78..0.92) + crisp cream cushion (top y = 1.00).
  f.box(0, 0.78, 0, 0.84, 0.14, 0.78, oak)
  f.box(0, 0.90, 0.02, 0.72, 0.10, 0.66, cream)
  // Thick horizontal ladder-back rails & top cap.
  f.box(0, 1.24, -0.30, 0.64, 0.22, 0.12, oak)
  f.box(0, 1.56, -0.30, 0.64, 0.22, 0.12, oakLight)
  f.box(0, 1.84, -0.30, 0.80, 0.14, 0.16, oak)
}

// What stands on a dining table: all of it on the catalog card, and the middle with one place setting when
// the robot has served it. See createTableSet() in meal-props.ts.
export type PlaceSetting = {
  // In the frame of the setting: its middle on the table top, the diner on the -Z side.
  dish(k: Kit): void
  food: { readonly y: number; readonly w: number; readonly h: number; readonly d: number; readonly color: number } | null
  // `y` is the bottom of the cup and `rim` the radius at its top.
  cup: { readonly x: number; readonly y: number; readonly z: number; readonly h: number; readonly rim: number }
  // Both take the middle of the bottom of the cup.
  drawCup(k: Kit, x: number, y: number, z: number): void
  drawDrink: ((k: Kit, x: number, y: number, z: number) => void) | null
}
export type TableTop = {
  middle(k: Kit): void
  readonly setting: PlaceSetting
  // In the order of the seats in kitchen-spots.ts.
  readonly places: readonly { readonly x: number; readonly y: number; readonly z: number; readonly ry: number }[]
}

function dinnerSetting(
  r: number, h: number, rimColor: number, inner: number, innerH: number, cupX: number, food: PlaceSetting['food'],
): PlaceSetting {
  return {
    dish(k) {
      k.cyl(0, 0, 0, r, h, rimColor, r)
      k.cyl(0, 0.035, 0, inner, innerH, pureWhite, inner)
    },
    food,
    cup: { x: cupX, y: 0, z: -0.18, h: 0.16, rim: 0.085 },
    drawCup: (k, x, y, z) => k.cyl(x, y, z, 0.075, 0.16, glass, 0.085),
    drawDrink: null,
  }
}

const plateSetting = (rimColor: number, food?: number): PlaceSetting =>
  dinnerSetting(0.25, 0.06, rimColor, 0.19, 0.04, 0.29,
    food === undefined ? null : { y: 0.065, w: 0.18, h: 0.055, d: 0.14, color: food })

function onFourSides(y: number, r: number): TableTop['places'] {
  return [
    { x: 0, y, z: r, ry: Math.PI },
    { x: 0, y, z: -r, ry: 0 },
    { x: r, y, z: 0, ry: -Math.PI / 2 },
    { x: -r, y, z: 0, ry: Math.PI / 2 },
  ]
}

function onLongSides(x: number, y: number, z: number): TableTop['places'] {
  return [
    { x: -x, y, z, ry: Math.PI },
    { x, y, z, ry: Math.PI },
    { x: -x, y, z: -z, ry: 0 },
    { x, y, z: -z, ry: 0 },
  ]
}

export const tableTops = {
  kdOakFour: {
    middle(k) {
      // Bright ceramic flower vase + chunky fresh fruit bowl in center.
      k.cyl(-0.18, 1.68, -0.06, 0.17, 0.28, sage, 0.13)
      k.cyl(-0.18, 1.94, -0.06, 0.15, 0.09, mint, 0.17)
      k.box(-0.18, 2.02, -0.06, 0.24, 0.12, 0.24, leaf, 0, 0, 0.4)
      k.cyl(-0.26, 2.12, -0.10, 0.10, 0.10, coral, 0.10)
      k.cyl(-0.10, 2.16, -0.02, 0.10, 0.10, lemon, 0.10)
      k.cyl(-0.18, 2.10, 0.06, 0.09, 0.09, pureWhite, 0.09)
      k.cyl(0.22, 1.68, 0.10, 0.18, 0.12, pureWhite, 0.24)
      k.cyl(0.16, 1.78, 0.06, 0.10, 0.12, appleRed, 0.09)
      k.cyl(0.29, 1.78, 0.12, 0.095, 0.14, orange, 0.09)
      k.cyl(0.20, 1.78, 0.18, 0.09, 0.10, lemon, 0.08)
    },
    // Chunky dinner plates.
    setting: dinnerSetting(0.24, 0.055, skyBlue, 0.18, 0.035, 0.28, { y: 0.065, w: 0.16, h: 0.05, d: 0.14, color: coral }),
    places: onFourSides(1.66, 0.72),
  },
  kdRoundCafe: {
    middle(k) {
      // Chunky tea service: mint teapot, pastry stand.
      k.cyl(0, 1.60, -0.04, 0.21, 0.26, mint, 0.17)
      k.cyl(0, 1.84, -0.04, 0.13, 0.08, mintDark, 0.08)
      k.cyl(0, 1.92, -0.04, 0.055, 0.055, pureWhite, 0.055)
      k.box(0.24, 1.72, -0.04, 0.16, 0.08, 0.08, mint, 0.50)
      k.box(-0.24, 1.68, -0.04, 0.09, 0.18, 0.08, mint)
      k.cyl(0.24, 1.60, 0.28, 0.19, 0.055, pureWhite, 0.19)
      k.box(0.24, 1.65, 0.28, 0.18, 0.11, 0.14, bread, 0, 0, 0.3)
      k.box(0.24, 1.75, 0.28, 0.22, 0.05, 0.18, blush, 0, 0, 0.3)
    },
    // Cup & saucer.
    setting: {
      dish: k => k.cyl(0, 0, 0, 0.14, 0.045, pureWhite, 0.14),
      food: null,
      cup: { x: 0, y: 0.04, z: 0, h: 0.13, rim: 0.10 },
      drawCup: (k, x, y, z) => k.cyl(x, y, z, 0.09, 0.12, ivory, 0.10),
      drawDrink: (k, x, y, z) => k.cyl(x, y + 0.10, z, 0.075, 0.03, coffee, 0.075),
    },
    places: [
      { x: 0.52, y: 1.60, z: 0.52, ry: -Math.PI * 0.75 },
      { x: -0.52, y: 1.60, z: 0.52, ry: Math.PI * 0.75 },
      { x: 0.52, y: 1.60, z: -0.52, ry: -Math.PI * 0.25 },
      { x: -0.52, y: 1.60, z: -0.52, ry: Math.PI * 0.25 },
    ],
  },
  kdLongFarm: {
    middle(k) {
      // Fruit bowl, ceramic pitcher & rustic loaf board.
      fruitBowl(k, 0, 1.64, 0, oakLight, oakDark)
      k.cyl(-1.04, 1.64, 0, 0.16, 0.38, cream, 0.12)
      k.box(-1.22, 1.78, 0, 0.09, 0.20, 0.09, cream)
      k.box(1.04, 1.64, 0, 0.68, 0.08, 0.44, birch)
      k.box(1.04, 1.72, 0, 0.46, 0.22, 0.28, bread)
    },
    setting: plateSetting(cream),
    places: onLongSides(0.96, 1.62, 0.62),
  },
  kdFrenchWhite: {
    middle(k) {
      // Chunky 3-branch brass candelabra in center.
      k.cyl(0, 1.64, 0, 0.20, 0.08, gold, 0.14)
      k.cyl(0, 1.72, 0, 0.08, 0.36, gold, 0.07)
      k.box(0, 1.94, 0, 0.56, 0.08, 0.08, gold)
      for (const cx of [-0.24, 0, 0.24]) {
        const cy = cx === 0 ? 2.06 : 2.00
        k.cyl(cx, cy, 0, 0.08, 0.06, gold, 0.09)
        k.cyl(cx, cy + 0.06, 0, 0.055, 0.26, cream, 0.055)
        k.cyl(cx, cy + 0.32, 0, 0.045, 0.09, lemon, 0.02)
      }
    },
    setting: plateSetting(gold, blush),
    places: onFourSides(1.64, 0.70),
  },
  kdBanquetMarble: {
    middle(k) {
      // Grand floral centerpiece + twin chunky gold candlesticks.
      k.box(0, 1.66, 0, 1.36, 0.12, 0.44, gold)
      k.box(0, 1.76, 0, 1.24, 0.16, 0.36, leafDark)
      for (let i = -2; i <= 2; i++) {
        const fx = i * 0.24
        const fh = 0.18 - Math.abs(i) * 0.025
        k.box(fx, 1.88, (i % 2) * 0.06, 0.22, fh, 0.22, i % 2 ? leaf : leafDark, 0, 0, i * 0.2)
        k.cyl(fx, 1.94 + fh, (i % 2) * 0.05, 0.10, 0.10, i === 0 ? blush : i % 2 ? pureWhite : champagne, 0.095)
      }
      for (const cx of [-0.94, 0.94]) {
        k.cyl(cx, 1.66, 0, 0.12, 0.07, gold, 0.085)
        k.cyl(cx, 1.73, 0, 0.06, 0.26, gold, 0.055)
        k.cyl(cx, 1.99, 0, 0.055, 0.24, cream, 0.05)
        k.cyl(cx, 2.23, 0, 0.045, 0.08, lemon, 0.02)
      }
    },
    setting: plateSetting(gold, champagne),
    places: [
      ...onLongSides(1.04, 1.66, 0.62),
      { x: -1.68, y: 1.66, z: 0, ry: Math.PI / 2 },
      { x: 1.68, y: 1.66, z: 0, ry: -Math.PI / 2 },
    ],
  },
} satisfies Record<string, TableTop>

// Everything on the table, with a setting at every seat.
function layAll(k: Kit, { middle, setting, places }: TableTop) {
  middle(k)
  for (const { x, y, z, ry } of places) {
    const place = new T.Matrix4().makeRotationY(ry).setPosition(x, y, z)
    const own = new Kit()
    setting.dish(own)
    const { food, cup } = setting
    if (food) own.box(0, food.y, 0, food.w, food.h, food.d, food.color)
    setting.drawCup(own, cup.x, cup.y, cup.z)
    setting.drawDrink?.(own, cup.x, cup.y, cup.z)
    for (const [shape, bricks] of own.parts) {
      if (!k.parts.has(shape)) k.parts.set(shape, [])
      for (const { color, matrix } of bricks) k.parts.get(shape)!.push({ color, matrix: matrix.premultiply(place) })
    }
  }
}

function kdOakFour(k: Kit, _lamp: Kit, part: FurniturePart, display: Kit) {
  // brick-style minifigure-scale oak 4-seat dining table + 4 chunky chairs (2×2: X,Z ∈ [-1.92, 1.92]).
  // Four 0.20×0.20 chunky legs & thick apron under a 0.18 slab at top y = 1.66.
  for (const sx of [-0.84, 0.84]) {
    for (const sz of [-0.84, 0.84]) {
      k.box(sx, 0, sz, 0.20, 1.48, 0.20, oakDark)
    }
  }
  k.box(0, 1.28, 0, 1.78, 0.20, 1.78, oakDark)
  k.box(0, 1.48, 0, 2.06, 0.18, 2.06, oak)
  // Chunky cream linen runner with emerald accent stripe.
  k.box(0, 1.65, 0, 0.56, 0.04, 1.92, cream)
  k.box(0, 1.67, 0, 0.16, 0.03, 1.90, sage)

  // Four chunky brick-style oak dining chairs facing the table center.
  brickOakChair(chairKit(part, 0, 0, 1.36), 0, 1.36, Math.PI)
  brickOakChair(chairKit(part, 1, 0, -1.36), 0, -1.36, 0)
  brickOakChair(chairKit(part, 2, 1.36, 0), 1.36, 0, -Math.PI / 2)
  brickOakChair(chairKit(part, 3, -1.36, 0), -1.36, 0, Math.PI / 2)

  layAll(display, tableTops.kdOakFour)
}

function kdRoundCafe(k: Kit, _lamp: Kit, part: FurniturePart, display: Kit) {
  // brick-style minifigure-scale white round cafe pedestal table + tea set + 4 X-back bistro chairs (2×2: X,Z ∈ [-1.92, 1.92]).
  k.box(0, 0, 0, 1.14, 0.16, 0.24, pureWhite)
  k.box(0, 0, 0, 0.24, 0.16, 1.14, pureWhite)
  k.cyl(0, 0.12, 0, 0.38, 0.16, pureWhite, 0.26)
  k.cyl(0, 0.28, 0, 0.20, 1.06, pureWhite, 0.18)
  k.cyl(0, 1.32, 0, 0.34, 0.14, ivory, 0.48)
  k.cyl(0, 1.44, 0, 1.06, 0.16, pureWhite, 1.06)
  k.cyl(0, 1.56, 0, 0.94, 0.05, cream, 0.94)

  // Four chunky bistro chairs at the four diagonals.
  const d = 1.02
  cafeChair(chairKit(part, 0, d, d), d, d, -Math.PI * 0.75)
  cafeChair(chairKit(part, 1, -d, d), -d, d, Math.PI * 0.75)
  cafeChair(chairKit(part, 2, d, -d), d, -d, -Math.PI * 0.25)
  cafeChair(chairKit(part, 3, -d, -d), -d, -d, Math.PI * 0.25)

  layAll(display, tableTops.kdRoundCafe)
}

function kdLongFarm(k: Kit, _lamp: Kit, _part: FurniturePart, display: Kit) {
  // brick-style minifigure-scale long farmhouse trestle table + 2 chunky benches + 2 armchairs (3×2: X ∈ [-2.92, 2.92], Z ∈ [-1.92, 1.92]).
  for (const tx of [-1.42, 1.42]) {
    k.box(tx, 0, 0, 0.24, 0.18, 1.54, walnut)
    k.box(tx, 0.18, -0.44, 0.22, 1.14, 0.22, walnut)
    k.box(tx, 0.18, 0.44, 0.22, 1.14, 0.22, walnut)
    k.box(tx, 1.28, 0, 0.24, 0.18, 1.60, walnut)
  }
  k.box(0, 0.42, 0, 3.16, 0.18, 0.20, walnutDark)

  // Thick planked oak farmhouse top (top y = 1.62).
  k.box(0, 1.46, -0.60, 3.52, 0.16, 0.58, oak)
  k.box(0, 1.46, 0, 3.52, 0.16, 0.58, oakLight)
  k.box(0, 1.46, 0.60, 3.52, 0.16, 0.58, oak)
  for (const ex of [-1.88, 1.88]) {
    k.box(ex, 1.46, 0, 0.24, 0.16, 1.80, oakDark)
  }

  // Two chunky side benches along +Z and -Z (seat top y = 1.00).
  for (const bz of [-1.44, 1.44]) {
    k.box(0, 0.84, bz, 3.44, 0.16, 0.66, oak)
    for (const bx of [-1.32, 1.32]) {
      k.box(bx, 0, bz, 0.20, 0.84, 0.54, oakDark)
    }
    k.box(0, 0.30, bz, 2.74, 0.12, 0.14, walnut)
  }

  // Two chunky captain's armchairs at -X and +X ends.
  oakChair(k, -2.36, 0, Math.PI / 2, true)
  oakChair(k, 2.36, 0, -Math.PI / 2, true)

  // Chunky table runner.
  k.box(0, 1.60, 0, 3.50, 0.05, 0.54, linen)
  k.box(0, 1.63, 0, 3.48, 0.03, 0.14, sage)
  layAll(display, tableTops.kdLongFarm)
}

function kdFrenchWhite(k: Kit, _lamp: Kit, part: FurniturePart, display: Kit) {
  // brick-style minifigure-scale ivory & gold French dining table + 4 blush chairs + golden candelabra (2×2: X,Z ∈ [-1.92, 1.92]).
  for (const sx of [-0.84, 0.84]) {
    for (const sz of [-0.84, 0.84]) {
      k.cyl(sx, 0, sz, 0.10, 0.18, gold, 0.105)
      k.cyl(sx, 0.18, sz, 0.095, 1.12, ivory, 0.11)
      k.cyl(sx, 1.24, sz, 0.12, 0.10, gold, 0.12)
    }
  }
  k.box(0, 1.28, 0, 1.80, 0.20, 1.80, ivory)
  k.box(0, 1.34, 0, 1.86, 0.07, 1.86, gold)
  k.box(0, 1.48, 0, 2.06, 0.16, 2.06, ivory)
  k.box(0, 1.50, 0, 2.10, 0.06, 2.10, gold)

  // Four chunky French medallion chairs.
  frenchChair(chairKit(part, 0, 0, 1.38), 0, 1.38, Math.PI, blush)
  frenchChair(chairKit(part, 1, 0, -1.38), 0, -1.38, 0, blush)
  frenchChair(chairKit(part, 2, 1.38, 0), 1.38, 0, -Math.PI / 2, blush)
  frenchChair(chairKit(part, 3, -1.38, 0), -1.38, 0, Math.PI / 2, blush)

  layAll(display, tableTops.kdFrenchWhite)
}

function kdBanquetMarble(k: Kit, _lamp: Kit, part: FurniturePart, display: Kit) {
  // brick-style minifigure-scale white-gold marble banquet table + 6 burgundy velvet chairs (3×2: X ∈ [-2.92, 2.92], Z ∈ [-1.92, 1.92]).
  for (const px of [-1.22, 1.22]) {
    k.box(px, 0, 0, 0.78, 0.20, 1.24, marble)
    k.box(px, 0.02, 0, 0.84, 0.08, 1.30, gold)
    for (const pz of [-0.32, 0.32]) {
      k.cyl(px, 0.20, pz, 0.16, 0.10, gold, 0.15)
      k.cyl(px, 0.30, pz, 0.14, 1.08, ivory, 0.14)
      k.cyl(px, 1.38, pz, 0.16, 0.10, gold, 0.17)
    }
  }
  k.box(0, 0.36, 0, 2.50, 0.14, 0.18, gold)
  k.box(0, 1.48, 0, 4.04, 0.18, 1.84, marble)
  k.box(0, 1.50, 0, 4.10, 0.07, 1.90, gold)
  // Chunky marble veining accents.
  k.box(-1.08, 1.63, -0.22, 1.34, 0.04, 0.08, marbleGold, 0, 0, 0.22)
  k.box(1.04, 1.63, 0.24, 1.42, 0.04, 0.08, marbleVein, 0, 0, -0.25)

  // Six chunky burgundy velvet high-back banquet chairs.
  velvetBanquetChair(chairKit(part, 0, -1.04, 1.38), -1.04, 1.38, Math.PI)
  velvetBanquetChair(chairKit(part, 1, 1.04, 1.38), 1.04, 1.38, Math.PI)
  velvetBanquetChair(chairKit(part, 2, -1.04, -1.38), -1.04, -1.38, 0)
  velvetBanquetChair(chairKit(part, 3, 1.04, -1.38), 1.04, -1.38, 0)
  velvetBanquetChair(chairKit(part, 4, -2.38, 0), -2.38, 0, Math.PI / 2)
  velvetBanquetChair(chairKit(part, 5, 2.38, 0), 2.38, 0, -Math.PI / 2)

  layAll(display, tableTops.kdBanquetMarble)
}

// ============================================================================
// Kitchen — Refrigerators & Appliances (5)
// ============================================================================

function kaMintFridge(k: Kit) {
  // brick-style minifigure-scale retro rounded mint-green fridge + breadbox (1×1: X ∈ [-0.88, 0.88], Z ∈ [-0.86, 0.88]).
  for (const sx of [-0.62, 0.62]) {
    for (const sz of [-0.64, 0.50]) {
      k.cyl(sx, 0, sz, 0.11, 0.18, chrome, 0.11)
    }
  }
  // Retro rounded mint body + stepped crown (fridge top y = 2.76).
  k.box(0, 0.18, -0.10, 1.64, 2.46, 1.46, mint)
  k.box(0, 2.62, -0.10, 1.50, 0.14, 1.36, mint)
  // Chunky upper freezer door & lower fridge door.
  k.box(0, 1.84, 0.68, 1.50, 0.76, 0.18, mint)
  k.box(0, 0.24, 0.68, 1.50, 1.52, 0.18, mint)
  k.box(0, 1.76, 0.66, 1.46, 0.08, 0.14, ironDark)

  // Bold chrome emblem & chunky vertical chrome handles.
  k.box(0, 2.38, 0.78, 0.48, 0.10, 0.08, chrome)
  for (const [hy, hh] of [[1.96, 0.36], [1.18, 0.48]] as const) {
    k.box(0.50, hy, 0.84, 0.10, hh, 0.09, chrome)
    k.box(0.50, hy + 0.02, 0.78, 0.09, 0.08, 0.12, chrome)
    k.box(0.50, hy + hh - 0.10, 0.78, 0.09, 0.08, 0.12, chrome)
  }
  // Chunky fridge memo note & bright magnets.
  k.box(-0.34, 1.24, 0.77, 0.28, 0.32, 0.06, cream, 0.06)
  k.cyl(-0.34, 1.52 - 0.03, 0.80, 0.055, 0.06, coral, 0.055, 0, Math.PI / 2)
  k.cyl(-0.14, 1.04 - 0.03, 0.80, 0.055, 0.06, lemon, 0.055, 0, Math.PI / 2)

  // Top retro cream breadbox & chunky herb pot (overall top y = 3.18).
  k.box(-0.22, 2.76, 0.14, 0.84, 0.34, 0.56, cream)
  k.box(-0.22, 3.08, 0.14, 0.76, 0.09, 0.48, oakLight)
  k.box(-0.22, 2.90, 0.44, 0.28, 0.08, 0.08, chrome)
  pottedHerb(k, 0.44, 2.76, 0.16, mintDark)
}

function kaDoubleFridge(k: Kit) {
  // brick-style minifigure-scale side-by-side steel double fridge + dispenser + overhead cabinet (2×1: X ∈ [-1.88, 1.88], Z ∈ [-0.86, 0.88]).
  k.box(0, 0, -0.10, 3.58, 0.18, 1.48, ironDark)
  k.box(0, 0.18, -0.10, 3.66, 2.40, 1.48, steelDark)

  // Left & right thick brushed-silver doors.
  k.box(-0.91, 0.20, 0.68, 1.74, 2.36, 0.18, steel)
  k.box(0.91, 0.20, 0.68, 1.74, 2.36, 0.18, steel)
  k.box(-0.91, 0.28, 0.74, 1.56, 2.20, 0.08, steelLight)
  k.box(0.91, 0.28, 0.74, 1.56, 2.20, 0.08, steelLight)

  // Built-in ice & water dispenser alcove on left door.
  k.box(-0.94, 1.16, 0.76, 0.70, 0.76, 0.12, ironDark)
  k.box(-0.94, 1.18, 0.80, 0.56, 0.08, 0.12, steel)
  k.box(-1.06, 1.36, 0.81, 0.16, 0.28, 0.06, steelDark)
  k.box(-0.82, 1.36, 0.81, 0.16, 0.28, 0.06, steelDark)
  k.box(-0.94, 1.74, 0.80, 0.48, 0.14, 0.08, waterBlue)

  // Long chunky vertical chrome bar handles flanking the center seam.
  for (const hx of [-0.16, 0.16]) {
    k.box(hx, 0.78, 0.84, 0.10, 1.38, 0.09, chrome)
    k.box(hx, 0.84, 0.78, 0.09, 0.09, 0.12, chrome)
    k.box(hx, 2.02, 0.78, 0.09, 0.09, 0.12, chrome)
  }

  // Integrated overhead storage cabinet (y = 2.58..3.22).
  k.box(0, 2.58, -0.09, 3.68, 0.64, 1.52, ivory)
  for (const dx of [-0.90, 0.90]) {
    k.box(dx, 2.64, 0.68, 1.70, 0.52, 0.14, cream)
    k.box(dx, 2.74, 0.78, 0.50, 0.08, 0.08, chrome)
  }
}

function kaCoffeeBar(k: Kit) {
  // brick-style minifigure-scale oak coffee bar + copper espresso machine + grinder (1×1: X ∈ [-0.90, 0.90], Z ∈ [-0.86, 0.84]).
  for (const sx of [-0.72, 0.72]) {
    for (const sz of [-0.68, 0.56]) {
      k.box(sx, 0, sz, 0.16, 0.22, 0.16, walnut)
    }
  }
  k.box(0, 0.22, -0.06, 1.72, 1.22, 1.46, oak)
  // Chunky lower double doors + upper pod drawer.
  for (const dx of [-0.41, 0.41]) {
    k.box(dx, 0.28, 0.68, 0.76, 0.76, 0.14, oakLight)
    k.cyl(dx + (dx < 0 ? 0.24 : -0.24), 0.70 - 0.04, 0.76, 0.06, 0.08, brass, 0.06, 0, Math.PI / 2)
  }
  k.box(0, 1.10, 0.68, 1.60, 0.28, 0.14, walnutLight)
  k.box(0, 1.20, 0.78, 0.42, 0.09, 0.09, brass)

  // Thick cream countertop (top y = 1.60) & raised oak mug shelf (overall top y = 2.68).
  k.box(0, 1.44, -0.04, 1.78, 0.16, 1.62, cream)
  k.box(0, 1.60, -0.78, 1.74, 0.86, 0.16, oakDark)
  k.box(0, 2.26, -0.66, 1.72, 0.12, 0.34, oakLight)
  k.cyl(-0.50, 2.38, -0.66, 0.11, 0.22, walnut, 0.11)
  k.cyl(-0.50, 2.58, -0.66, 0.12, 0.06, brass, 0.12)
  k.cyl(0.20, 2.38, -0.66, 0.09, 0.15, pureWhite, 0.095)
  k.cyl(0.50, 2.38, -0.66, 0.09, 0.15, mint, 0.095)

  // Hero piece: chunky copper Italian espresso machine on left-center.
  k.box(-0.34, 1.60, -0.14, 0.76, 0.12, 0.78, steelDark)
  k.box(-0.34, 1.72, -0.28, 0.74, 0.60, 0.48, copper)
  k.box(-0.34, 2.30, -0.275, 0.68, 0.08, 0.43, brass)
  k.box(-0.34, 1.98, 0.02, 0.60, 0.28, 0.28, copperLight)
  // Chunky chrome group head + portafilter + espresso cup.
  k.cyl(-0.34, 1.88, 0.08, 0.11, 0.12, chrome, 0.11)
  k.box(-0.34, 1.90, 0.32, 0.09, 0.08, 0.30, walnutDark)
  k.cyl(-0.34, 1.72, 0.08, 0.085, 0.12, pureWhite, 0.095)
  k.cyl(-0.575, 1.78, 0.08, 0.045, 0.24, chrome, 0.045)

  // Chunky coffee grinder on right-back.
  k.box(0.48, 1.60, -0.26, 0.40, 0.36, 0.40, iron)
  k.cyl(0.48, 1.96, -0.26, 0.12, 0.24, glass, 0.19)
  k.cyl(0.48, 1.98, -0.26, 0.10, 0.12, coffee, 0.14)
  k.cyl(0.48, 2.20, -0.26, 0.20, 0.06, ironDark, 0.20)

  // Stacked chunky white mugs & copper tamper on front counter.
  k.cyl(0.10, 1.60, 0.46, 0.15, 0.05, pureWhite, 0.15)
  k.cyl(0.10, 1.65, 0.46, 0.10, 0.13, pureWhite, 0.11)
  k.cyl(0.10, 1.78, 0.46, 0.13, 0.045, pureWhite, 0.13)
  k.cyl(0.10, 1.82, 0.46, 0.095, 0.12, pureWhite, 0.105)
  k.cyl(-0.56, 1.60, 0.50, 0.085, 0.14, copper, 0.06)
}

function kaOvenTower(k: Kit) {
  // brick-style minifigure-scale tall built-in double-oven cabinet tower (1×1: X ∈ [-0.92, 0.92], Z ∈ [-0.86, 0.88]).
  k.box(0, 0, -0.10, 1.72, 0.20, 1.48, oakDark)
  k.box(0, 0.20, -0.10, 1.76, 2.88, 1.48, ivory)

  // Chunky bottom storage drawer.
  k.box(0, 0.24, 0.68, 1.60, 0.52, 0.14, cream)
  k.box(0, 0.58, 0.78, 0.74, 0.09, 0.09, chrome)

  // Two stacked built-in ovens (lower y = 0.82, upper y = 1.70).
  for (const [oy, foodColor] of [[0.82, copper], [1.70, bread]] as const) {
    k.box(0, oy, 0.68, 1.60, 0.82, 0.14, ironDark)
    // Interior glass window with chunky roast/bread & rack.
    k.box(0, oy + 0.08, 0.73, 1.28, 0.46, 0.10, glassDark)
    k.box(0, oy + 0.22, 0.76, 1.14, 0.06, 0.06, steel)
    k.box(0, oy + 0.26, 0.76, 0.48, 0.16, 0.10, foodColor)
    k.box(0.32, oy + 0.20, 0.78, 0.08, 0.30, 0.04, glint, -0.45)
    // Chunky horizontal chrome bar handle.
    k.box(0, oy + 0.58, 0.84, 1.22, 0.09, 0.09, chrome)
    k.box(-0.50, oy + 0.58, 0.78, 0.09, 0.09, 0.12, chrome)
    k.box(0.50, oy + 0.58, 0.78, 0.09, 0.09, 0.12, chrome)
    // Steel control fascia, rotary knobs & blue digital clock.
    k.box(0, oy + 0.64, 0.72, 1.52, 0.16, 0.10, steelDark)
    for (const kx of [-0.56, -0.34, 0.34, 0.56]) {
      k.cyl(kx, oy + 0.72 - 0.04, 0.79, 0.055, 0.08, chrome, 0.055, 0, Math.PI / 2)
    }
    k.box(0, oy + 0.68, 0.78, 0.32, 0.09, 0.06, waterBlue)
  }

  // Top storage cabinet & stepped ivory crown (top y = 3.22).
  k.box(0, 2.58, 0.68, 1.60, 0.46, 0.14, cream)
  k.box(0, 2.74, 0.78, 0.74, 0.09, 0.09, chrome)
  k.box(0, 3.08, -0.08, 1.84, 0.14, 1.56, ivory)
}

function kaWaterStation(k: Kit) {
  // brick-style minifigure-scale pure-water cooler + bright blue jug + oak cup cabinet (1×1: X ∈ [-0.88, 0.88], Z ∈ [-0.86, 0.88]).
  k.box(0, 0, -0.10, 1.74, 0.18, 1.48, steelDark)

  // Left: white & silver water dispenser tower (x = -0.32).
  k.box(-0.32, 0.18, -0.10, 0.98, 1.56, 1.42, pureWhite)
  k.box(-0.32, 0.24, 0.62, 0.86, 0.86, 0.12, steelLight)
  for (let i = 0; i < 3; i++) {
    k.box(-0.32, 0.36 + i * 0.18, 0.68, 0.66, 0.07, 0.06, steelDark)
  }
  // Recessed spigot alcove, chunky drip tray & hot/cold taps.
  k.box(-0.32, 1.14, 0.60, 0.82, 0.54, 0.16, ironDark)
  k.box(-0.32, 1.10, 0.74, 0.86, 0.12, 0.24, steel)
  k.box(-0.52, 1.50, 0.70, 0.12, 0.12, 0.14, appleRed)
  k.box(-0.12, 1.50, 0.70, 0.12, 0.12, 0.14, waterBlue)
  k.cyl(-0.32, 1.22, 0.74, 0.09, 0.18, glass, 0.10)
  // Chunky collar & bright translucent-blue 5-gallon water jug (top y = 2.76).
  k.cyl(-0.32, 1.74, -0.06, 0.38, 0.12, steel, 0.36)
  k.cyl(-0.32, 1.86, -0.06, 0.35, 0.56, waterBlue, 0.35)
  k.cyl(-0.32, 2.42, -0.06, 0.35, 0.24, waterLight, 0.32)
  k.cyl(-0.32, 2.66, -0.06, 0.30, 0.10, waterLight, 0.22)
  for (const ry of [2.04, 2.30]) {
    k.cyl(-0.32, ry, -0.06, 0.37, 0.06, waterLight, 0.37)
  }
  k.box(-0.14, 2.02, 0.28, 0.08, 0.52, 0.05, glint)

  // Right: attached oak cup-caddy & storage cabinet (x = +0.52).
  k.box(0.52, 0.18, -0.10, 0.68, 1.46, 1.40, oakLight)
  k.box(0.52, 0.24, 0.62, 0.58, 0.84, 0.12, oak)
  k.cyl(0.34, 0.68 - 0.04, 0.70, 0.055, 0.08, chrome, 0.055, 0, Math.PI / 2)
  // Upper open cup cubby & stacked white paper cups.
  k.box(0.52, 1.14, 0.18, 0.54, 0.44, 0.88, cream)
  k.cyl(0.52, 1.18, 0.34, 0.12, 0.34, pureWhite, 0.13)
  // Top glass carafe & mint mug.
  k.cyl(0.48, 1.64, 0.08, 0.12, 0.30, glass, 0.09)
  k.cyl(0.52, 1.64, 0.42, 0.09, 0.16, mint, 0.095)
}

// ============================================================================
// Bedroom — Beds (5)
// ============================================================================

function bbOakSingle(k: Kit) {
  // brick-style minifigure-scale oak single bed + blue gingham plaid quilt (1×2: X ∈ [-0.90, 0.90], Z ∈ [-1.86, 1.86]).
  for (const sx of [-0.80, 0.80]) {
    k.box(sx, 0, -1.76, 0.18, 2.04, 0.18, oakDark)
    k.box(sx, 0, 1.76, 0.18, 1.18, 0.18, oakDark)
    k.box(sx, 2.02, -1.76, 0.22, 0.12, 0.22, oak)
    k.box(sx, 1.16, 1.76, 0.22, 0.10, 0.22, oak)
    k.box(sx, 0.34, 0, 0.14, 0.34, 3.44, oak)
  }
  // Chunky slatted oak headboard (-Z, top y = 2.14) and solid footboard (+Z).
  k.box(0, 1.82, -1.76, 1.56, 0.18, 0.14, oak)
  k.box(0, 0.62, -1.76, 1.56, 0.18, 0.14, oak)
  for (let i = -2; i <= 2; i++) {
    k.box(i * 0.29, 0.80, -1.76, 0.14, 1.02, 0.12, oakLight)
  }
  k.box(0, 0.34, 1.76, 1.56, 0.76, 0.14, oak)

  // Thick mattress (top y = 1.04) & folded white sheet cuff.
  k.box(0, 0.64, 0, 1.56, 0.40, 3.36, pureWhite)
  k.box(0, 1.00, -0.76, 1.62, 0.14, 0.42, pureWhite)

  // Chunky white-and-blue plaid duvet with thick side drapes.
  k.box(0, 0.98, 0.50, 1.64, 0.16, 2.28, pureWhite)
  for (const sx of [-0.80, 0.80]) {
    k.box(sx, 0.72, 0.50, 0.12, 0.38, 2.24, pureWhite)
  }
  // Bold sky-blue & navy gingham blocks flush on top.
  for (const px of [-0.54, -0.18, 0.18, 0.54]) {
    k.box(px, 1.12, 0.50, 0.14, 0.04, 2.22, skyBlue)
  }
  for (const pz of [-0.36, 0.08, 0.52, 0.96, 1.40]) {
    k.box(0, 1.13, pz, 1.58, 0.04, 0.14, skyBlue)
    for (const px of [-0.54, -0.18, 0.18, 0.54]) {
      k.box(px, 1.12, pz, 0.18, 0.06, 0.18, navy)
    }
  }

  // Plump pillow propped against headboard.
  k.box(0, 1.02, -1.28, 1.20, 0.28, 0.64, pureWhite, 0, 0.14)
  k.box(0, 1.06, -0.94, 0.92, 0.20, 0.24, skyBlue, 0, 0.22)
}

function bbCozyDouble(k: Kit) {
  // brick-style minifigure-scale chunky oak double bed (2×2: X,Z ∈ [-1.92, 1.92]).
  // Four stout 0.22×0.22 oak legs & solid bed box frame.
  for (const sx of [-1.72, 1.72]) {
    k.box(sx, 0, 1.74, 0.22, 1.00, 0.22, oakDark)
    k.box(sx, 0, -1.78, 0.24, 2.16, 0.24, oakDark)
    k.box(sx, 2.10, -1.78, 0.28, 0.10, 0.28, oak)
  }
  k.box(0, 0.26, -0.02, 3.74, 0.14, 3.76, oakDark)
  k.box(0, 0.36, -0.02, 3.62, 0.36, 3.66, oak)
  // Chunky footboard beam & raised oak panel at +Z.
  k.box(0, 0.36, 1.74, 3.52, 0.56, 0.18, oak)
  k.box(0, 0.48, 1.78, 2.86, 0.34, 0.14, oakLight)

  // Tall chunky paneled oak headboard (-Z, crown top y = 2.16).
  k.box(0, 0.44, -1.78, 3.52, 1.62, 0.18, oak)
  for (const px of [-1.04, 0, 1.04]) {
    k.box(px, 0.66, -1.69, 0.94, 1.22, 0.14, oakLight)
  }
  k.box(0, 1.98, -1.76, 3.78, 0.18, 0.26, oak)

  // Thick cream mattress (top at y = 1.06).
  k.box(0, 0.66, 0.02, 3.42, 0.40, 3.36, pureWhite)

  // Chunky coral duvet with thick overhang folds, crisp cream cuff & sky-blue throw.
  k.box(0, 1.00, 0.54, 3.56, 0.18, 2.26, coral)
  for (const sx of [-1.76, 1.76]) {
    k.box(sx, 0.72, 0.54, 0.14, 0.42, 2.18, coral)
  }
  k.box(0, 0.72, 1.66, 3.56, 0.42, 0.14, coral)
  k.box(0, 1.04, -0.44, 3.60, 0.18, 0.46, cream)
  k.box(0, 1.12, 1.28, 3.62, 0.12, 0.54, skyBlue)
  k.box(0, 1.14, 1.28, 3.64, 0.12, 0.14, gold)

  // Plump cream pillows + vibrant coral & sky-blue accent pillows.
  for (const px of [-0.74, 0.74]) {
    k.box(px, 1.02, -1.22, 1.14, 0.28, 0.64, pureWhite, 0, 0.16)
  }
  k.box(-0.50, 1.04, -0.84, 0.70, 0.26, 0.34, coralLight, 0, 0.26)
  k.box(0.50, 1.04, -0.84, 0.70, 0.26, 0.34, skyBlue, 0, 0.26)

  // Integrated chunky headboard wing ledges with mini bedside lamp (left) & alarm clock (right).
  for (const sx of [-1.52, 1.52]) {
    k.box(sx, 1.40, -1.56, 0.54, 0.12, 0.34, oakLight)
  }
  // Left mini bedside lamp decor (body kit).
  k.cyl(-1.52, 1.52, -1.56, 0.11, 0.16, skyBlue, 0.08)
  k.cyl(-1.52, 1.66, -1.56, 0.16, 0.20, gold, 0.12)
  // Right mini twin-bell mint alarm clock.
  k.box(1.52, 1.52, -1.56, 0.26, 0.24, 0.16, mint)
  k.box(1.52, 1.56, -1.49, 0.18, 0.16, 0.05, pureWhite)
  k.cyl(1.44, 1.76, -1.56, 0.06, 0.06, gold, 0.05)
  k.cyl(1.60, 1.76, -1.56, 0.06, 0.06, gold, 0.05)
}

function bbFrenchIron(k: Kit) {
  // brick-style minifigure-scale French wrought-iron & brass arched double bed (2×2: X ∈ [-1.90, 1.90], Z ∈ [-1.86, 1.88]).
  for (const sx of [-1.74, 1.74]) {
    k.cyl(sx, 0, -1.75, 0.105, 2.04, iron, 0.105)
    k.cyl(sx, 2.04, -1.75, 0.14, 0.20, brass, 0.12)
    k.cyl(sx, 0, 1.76, 0.105, 1.34, iron, 0.105)
    k.cyl(sx, 1.34, 1.76, 0.13, 0.18, brass, 0.11)
    k.box(sx, 0.44, 0, 0.14, 0.22, 3.44, iron)
  }
  // Chunky arched wrought-iron headboard (-Z, arch top y = 2.24).
  k.box(0, 0.62, -1.75, 3.42, 0.14, 0.14, iron)
  k.box(0, 1.92, -1.75, 3.42, 0.14, 0.14, iron)
  k.box(0, 2.04, -1.75, 2.38, 0.14, 0.14, iron)
  k.box(0, 2.12, -1.75, 1.32, 0.12, 0.14, iron)
  for (let i = -2; i <= 2; i++) {
    const h = i === 0 ? 1.46 : Math.abs(i) === 1 ? 1.40 : 1.30
    k.cyl(i * 0.62, 0.72, -1.75, 0.075, h, iron, 0.075)
    k.cyl(i * 0.62, 1.36, -1.75, 0.10, 0.10, brass, 0.10)
  }
  k.cyl(0, 1.74 - 0.09, -1.75, 0.20, 0.18, brass, 0.20, 0, Math.PI / 2)

  // Chunky arched wrought-iron footboard (+Z).
  k.box(0, 0.50, 1.76, 3.42, 0.14, 0.14, iron)
  k.box(0, 1.24, 1.76, 3.42, 0.14, 0.14, iron)
  k.box(0, 1.34, 1.76, 1.84, 0.12, 0.14, iron)
  for (let i = -2; i <= 2; i++) {
    k.cyl(i * 0.62, 0.60, 1.76, 0.075, 0.68, iron, 0.075)
  }

  // Thick ivory mattress (top y = 1.06) + chunky ruffled white bedskirt.
  k.box(0, 0.64, 0, 3.40, 0.42, 3.36, ivory)
  for (const sx of [-1.68, 1.68]) {
    k.box(sx, 0.24, 0, 0.12, 0.40, 3.34, pureWhite)
  }
  k.box(0, 0.24, 1.66, 3.38, 0.42, 0.12, pureWhite)

  // Chunky cream lace-banded duvet + blush foot throw.
  k.box(0, 1.00, 0.50, 3.48, 0.16, 2.34, cream)
  for (const lz of [-0.50, 0.44, 1.48]) {
    k.box(0, 1.13, lz, 3.42, 0.05, 0.16, pureWhite)
  }
  k.box(0, 1.10, 1.28, 3.52, 0.10, 0.46, blush)

  // Plump cream pillows + chunky cylindrical bolsters.
  for (const px of [-0.80, 0.80]) {
    k.box(px, 1.02, -1.20, 1.20, 0.28, 0.64, pureWhite, 0, 0.14)
  }
  k.cyl(-0.48, 1.18 - 0.29, -0.82, 0.15, 0.58, blush, 0.15, Math.PI / 2)
  k.cyl(0.48, 1.18 - 0.29, -0.82, 0.15, 0.58, champagne, 0.15, Math.PI / 2)
}

function bbCanopyGrand(k: Kit) {
  // brick-style minifigure-scale 4-poster carved walnut canopy bed + foot bench (2×3: X ∈ [-1.92, 1.92], Z ∈ [-2.86, 2.86]).
  const backZ = -2.72
  const frontZ = 1.44
  for (const sx of [-1.74, 1.74]) {
    for (const sz of [backZ, frontZ]) {
      k.box(sx, 0, sz, 0.26, 0.52, 0.26, walnutDark)
      k.cyl(sx, 0.52, sz, 0.115, 2.84, walnut, 0.105)
      k.cyl(sx, 1.64, sz, 0.145, 0.12, gold, 0.145)
      k.box(sx, 3.34, sz, 0.26, 0.22, 0.26, walnutDark)
      k.cyl(sx, 3.56, sz, 0.10, 0.08, gold, 0.05)
    }
  }

  // Thick canopy top beams & chunky champagne valances (crown top y = 3.56, finials y = 3.64).
  k.box(0, 3.36, backZ, 3.66, 0.18, 0.20, walnut)
  k.box(0, 3.36, frontZ, 3.66, 0.18, 0.20, walnut)
  k.box(-1.74, 3.36, (backZ + frontZ) / 2, 0.20, 0.18, 4.30, walnut)
  k.box(1.74, 3.36, (backZ + frontZ) / 2, 0.20, 0.18, 4.30, walnut)
  k.box(0, 3.45, frontZ + 0.08, 3.48, 0.07, 0.08, gold)
  k.box(0, 3.14, frontZ, 3.28, 0.24, 0.14, champagne)
  k.box(0, 3.14, backZ, 3.28, 0.24, 0.14, champagne)
  for (const sx of [-1.74, 1.74]) {
    k.box(sx, 3.14, (backZ + frontZ) / 2, 0.14, 0.24, 3.94, champagne)
  }

  // Chunky tied-back corner drapes hugging all four posts.
  for (const sx of [-1, 1]) {
    for (const sz of [backZ, frontZ]) {
      const dz = sz === backZ ? 0.18 : -0.18
      k.box(sx * 1.58, 1.68, sz + dz, 0.28, 1.54, 0.28, champagne)
      k.box(sx * 1.60, 0.62, sz + dz, 0.26, 1.04, 0.26, cream)
      k.box(sx * 1.58, 1.62, sz + dz, 0.34, 0.12, 0.34, gold)
    }
  }

  // Carved walnut & champagne upholstered headboard with stepped gold crest.
  k.box(0, 0.62, backZ, 3.28, 1.62, 0.18, walnut)
  k.box(0, 0.78, backZ + 0.10, 2.86, 1.32, 0.12, champagne)
  k.box(0, 0.84, backZ + 0.13, 2.66, 1.18, 0.08, gold)
  k.box(0, 0.90, backZ + 0.15, 2.48, 1.06, 0.06, champagne)
  k.box(0, 2.22, backZ, 2.16, 0.16, 0.20, walnutDark)
  k.box(0, 2.34, backZ, 1.14, 0.14, 0.18, gold)

  // Heavy walnut frame, thick ivory mattress (top y = 1.10), royal duvet & layered pillows.
  k.box(0, 0.28, -0.64, 3.44, 0.42, 4.16, walnut)
  k.box(0, 0.68, -0.64, 3.30, 0.42, 3.98, ivory)
  k.box(0, 1.04, 0.00, 3.44, 0.18, 2.74, champagne)
  k.box(0, 1.08, -1.20, 3.48, 0.16, 0.46, ivory)
  k.box(0, 1.16, 0.88, 3.50, 0.12, 0.62, burgundy)
  for (const px of [-0.80, 0.80]) {
    k.box(px, 1.06, -2.08, 1.22, 0.28, 0.64, ivory, 0, 0.16)
    k.box(px * 0.72, 1.08, -1.72, 0.86, 0.26, 0.46, blush, 0, 0.22)
  }
  k.cyl(0, 1.22 - 0.38, -1.44, 0.14, 0.76, burgundy, 0.14, Math.PI / 2)

  // Matching upholstered foot-of-bed bench (z = 2.34, front edge 2.78 <= 2.92).
  for (const bx of [-1.20, 1.20]) {
    for (const bz of [2.04, 2.64]) {
      k.cyl(bx, 0, bz, 0.085, 0.16, gold, 0.085)
      k.cyl(bx, 0.16, bz, 0.085, 0.48, walnut, 0.095)
    }
  }
  k.box(0, 0.60, 2.34, 2.66, 0.14, 0.84, walnut)
  k.box(0, 0.74, 2.34, 2.60, 0.22, 0.80, ivory)
  for (const bx of [-1.155, 1.155]) {
    k.cyl(bx, 1.02 - 0.34, 2.34, 0.14, 0.68, champagne, 0.14, 0, Math.PI / 2)
  }
}

function bbTatamiLow(k: Kit) {
  // brick-style minifigure-scale Japanese low tatami platform bed + woven mats + futon (2×2: X ∈ [-1.92, 1.92], Z ∈ [-1.86, 1.86]).
  k.box(0, 0, -0.02, 3.40, 0.14, 3.36, walnutDark)
  k.box(0, 0.14, -0.02, 3.80, 0.24, 3.70, birch)

  // Minimalist slatted oak headboard (-Z, rear at z = -1.86) + tea & bonsai ledge.
  k.box(0, 0.38, -1.77, 3.74, 1.12, 0.18, oak)
  for (let i = 0; i < 3; i++) {
    k.box(0, 0.56 + i * 0.26, -1.68, 3.54, 0.07, 0.06, oakDark)
  }
  k.box(0, 1.34, -1.68, 3.78, 0.12, 0.32, birch)
  // Chunky ceramic teacup & mini bonsai tree on headboard ledge.
  k.cyl(-1.32, 1.46, -1.66, 0.10, 0.15, sage, 0.11)
  k.box(1.30, 1.46, -1.66, 0.32, 0.12, 0.24, ironDark)
  k.cyl(1.30, 1.58, -1.66, 0.06, 0.16, walnut, 0.05)
  k.box(1.30, 1.70, -1.66, 0.30, 0.16, 0.24, leaf)

  // Vibrant grass-green woven tatami mats with chunky dark green cloth heri borders.
  k.box(0, 0.36, 0.04, 3.40, 0.12, 3.24, tatami)
  for (const bx of [-1.66, 0, 1.66]) {
    k.box(bx, 0.37, 0.04, 0.12, 0.12, 3.22, tatamiRim)
  }

  // Thick off-white futon mattress (top y = 0.66) + quilted cream duvet + sage fold.
  k.box(0, 0.48, 0.08, 2.86, 0.18, 2.92, ivory)
  k.box(0, 0.64, 0.48, 2.94, 0.16, 2.08, cream)
  k.box(0, 0.68, -0.44, 2.98, 0.16, 0.40, sage)

  // Two chunky Japanese wooden-base buckwheat pillows.
  for (const px of [-0.68, 0.68]) {
    k.box(px, 0.66, -1.06, 0.88, 0.10, 0.46, oakLight)
    k.box(px, 0.76, -1.06, 0.82, 0.16, 0.42, linen)
  }
}

// ============================================================================
// Bedroom — Wardrobes & Chests (5)
// ============================================================================

function bwOakDouble(k: Kit) {
  // brick-style minifigure-scale warm-oak two-tier double wardrobe (2×1: X ∈ [-1.90, 1.90], Z ∈ [-0.86, 0.86]).
  k.box(0, 0, -0.12, 3.64, 0.24, 1.48, oakDark)
  k.box(0, 0.24, -0.13, 3.60, 2.70, 1.46, oak)
  k.box(0, 0.24, 0.64, 0.16, 2.70, 0.14, oakDark)

  // Lower double doors (y = 0.30..1.04) & upper tall paneled doors (y = 1.12..2.88).
  for (const dx of [-0.88, 0.88]) {
    const inward = dx < 0 ? 1 : -1
    k.box(dx, 0.30, 0.64, 1.56, 0.74, 0.14, oakLight)
    k.box(dx, 0.42, 0.67, 1.24, 0.50, 0.12, oak)
    k.cyl(dx + inward * 0.56, 0.76 - 0.04, 0.75, 0.065, 0.08, brass, 0.065, 0, Math.PI / 2)

    k.box(dx, 1.12, 0.64, 1.56, 1.76, 0.14, oakLight)
    k.box(dx, 1.24, 0.67, 1.24, 0.68, 0.12, oak)
    k.box(dx, 2.04, 0.67, 1.24, 0.72, 0.12, oak)
    k.box(dx + inward * 0.58, 1.56, 0.76, 0.09, 0.42, 0.10, brass)
  }

  // Stepped oak crown cornice (overall top y = 3.18).
  k.box(0, 2.94, -0.09, 3.72, 0.12, 1.54, oakDark)
  k.box(0, 3.06, -0.05, 3.78, 0.12, 1.62, oak)
}

function bwWhiteLouver(k: Kit) {
  // brick-style minifigure-scale coastal white louvered-door wardrobe + birch base (2×1: X ∈ [-1.90, 1.90], Z ∈ [-0.86, 0.86]).
  for (const sx of [-1.64, 1.64]) {
    for (const sz of [-0.68, 0.50]) {
      k.cyl(sx, 0, sz, 0.095, 0.26, oakLight, 0.115)
    }
  }
  k.box(0, 0.24, -0.12, 3.64, 0.14, 1.48, birch)
  k.box(0, 0.38, -0.14, 3.60, 2.58, 1.44, pureWhite)

  // Twin chunky louvered doors with bold horizontal slats & oak knobs.
  for (const dx of [-0.88, 0.88]) {
    const inward = dx < 0 ? 1 : -1
    k.box(dx, 0.44, 0.62, 1.60, 2.46, 0.14, pureWhite)
    // Lower louver bank (4 chunky slats).
    k.box(dx, 0.56, 0.66, 1.26, 0.90, 0.10, warmGray)
    for (let i = 0; i < 4; i++) {
      k.box(dx, 0.62 + i * 0.20, 0.71, 1.22, 0.11, 0.08, pureWhite, 0, 0.24)
    }
    // Upper louver bank (5 chunky slats).
    k.box(dx, 1.64, 0.66, 1.26, 1.12, 0.10, warmGray)
    for (let i = 0; i < 5; i++) {
      k.box(dx, 1.70 + i * 0.20, 0.71, 1.22, 0.11, 0.08, pureWhite, 0, 0.24)
    }
    // Chunky round oak door knob.
    k.cyl(dx + inward * 0.62, 1.54 - 0.045, 0.76, 0.085, 0.09, oakLight, 0.08, 0, Math.PI / 2)
  }

  // Crisp stepped white & birch crown (overall top y = 3.12).
  k.box(0, 2.96, -0.08, 3.74, 0.16, 1.56, pureWhite)
}

function bwWalnutChest(k: Kit) {
  // brick-style minifigure-scale rich walnut 6-drawer low chest + vase & photo frame (2×1: X ∈ [-1.90, 1.90], Z ∈ [-0.86, 0.86]).
  for (const sx of [-1.64, 1.64]) {
    for (const sz of [-0.68, 0.50]) {
      k.cyl(sx, 0, sz, 0.095, 0.22, walnutDark, 0.115)
    }
  }
  k.box(0, 0.22, -0.14, 3.58, 0.98, 1.44, walnut)

  // Six chunky drawers (3 rows × 2 cols) with twin brass ring pulls.
  for (let row = 0; row < 3; row++) {
    const dy = 0.28 + row * 0.30
    for (const dx of [-0.86, 0.86]) {
      k.box(dx, dy, 0.62, 1.58, 0.26, 0.14, walnutLight)
      for (const px of [-0.36, 0.36]) {
        k.box(dx + px, dy + 0.09, 0.72, 0.14, 0.09, 0.08, brass)
        k.box(dx + px, dy + 0.07, 0.76, 0.08, 0.06, 0.05, gold)
      }
    }
  }

  // Thick beveled walnut top slab (top y = 1.34).
  k.box(0, 1.20, -0.06, 3.74, 0.14, 1.60, walnutDark)

  // Top decorations: ceramic flower vase, leaning gold portrait & perfume tray.
  flowerVase(k, -1.16, 1.34, -0.10, ivory, [skyBlue, pureWhite, lemon])
  // Chunky leaning gold photo frame.
  k.box(0.42, 1.34, -0.22, 0.68, 0.78, 0.12, gold, 0, -0.14)
  k.box(0.42, 1.44, -0.17, 0.50, 0.58, 0.08, cream, 0, -0.14)
  k.box(0.42, 1.52, -0.14, 0.38, 0.20, 0.06, skyBlue, 0, -0.14)
  k.box(0.42, 1.72, -0.14, 0.38, 0.20, 0.06, sage, 0, -0.14)
  k.box(0.42, 1.36, -0.38, 0.16, 0.50, 0.10, walnutDark, 0, 0.28)
  // Trinket tray & blush perfume bottle.
  k.cyl(1.34, 1.34, 0.08, 0.20, 0.06, brass, 0.20)
  k.cyl(1.34, 1.40, 0.08, 0.095, 0.20, blush, 0.08)
  k.cyl(1.34, 1.60, 0.08, 0.055, 0.07, gold, 0.055)
}

function bwGlassDisplay(k: Kit) {
  // brick-style minifigure-scale cedar glass-door showcase wardrobe (2×1: X ∈ [-1.90, 1.90], Z ∈ [-0.86, 0.86]).
  k.box(0, 0, -0.12, 3.68, 0.24, 1.48, cedar)
  // Chunky structural carcass: back panel, warm linen liner, side walls & divider.
  k.box(0, 0.24, -0.78, 3.64, 2.78, 0.16, walnutDark)
  k.box(0, 0.28, -0.68, 3.36, 2.68, 0.10, linen)
  k.box(-1.74, 0.24, -0.12, 0.16, 2.78, 1.48, cedar)
  k.box(1.74, 0.24, -0.12, 0.16, 2.78, 1.48, cedar)
  k.box(0.14, 0.24, -0.14, 0.14, 2.76, 1.38, walnut)

  // Left bay: stout chrome hanging rod + 4 chunky colorful hanging coats + shoe boxes.
  k.cyl(-0.80, 2.68 - 0.86, -0.12, 0.055, 1.72, chrome, 0.055, Math.PI / 2)
  const clothes: [number, number, number][] = [
    [-1.40, 1.24, navy],
    [-1.00, 1.36, coral],
    [-0.60, 1.18, cream],
    [-0.22, 1.30, sage],
  ]
  for (const [cx, ch, cc] of clothes) {
    k.cyl(cx, 2.62, -0.12, 0.045, 0.12, brass, 0.045)
    k.box(cx, 2.62 - ch, -0.12, 0.28, ch, 0.78, cc)
  }
  k.box(-1.24, 0.26, -0.06, 0.68, 0.30, 0.76, cream)
  k.box(-0.44, 0.26, -0.06, 0.68, 0.30, 0.76, peach)

  // Right bay: 3 thick oak shelves loaded with bright folded sweater stacks & woven basket.
  for (const sy of [0.92, 1.60, 2.28]) {
    k.box(0.94, sy, -0.12, 1.46, 0.12, 1.32, oakLight)
  }
  k.box(0.94, 0.26, -0.04, 1.18, 0.50, 0.90, oak)
  const stacks: [number, number, number[]][] = [
    [0.60, 1.04, [blush, pureWhite, coralLight]],
    [1.28, 1.04, [navy, skyBlue]],
    [0.60, 1.72, [mint, cream, sage]],
    [1.28, 1.72, [champagne, oakLight]],
    [0.94, 2.40, [burgundy, cream, peach]],
  ]
  for (const [sx, sy, colors] of stacks) {
    colors.forEach((cc, i) => {
      k.box(sx, sy + i * 0.14, -0.06, 0.58, 0.13, 0.78, cc)
    })
  }

  // Front chunky open-frame cedar glass doors + bold glint accents & brass pulls.
  for (const [dx, w] of [[-0.82, 1.76], [0.94, 1.48]] as const) {
    k.box(dx, 0.26, 0.64, w, 0.16, 0.12, cedar)
    k.box(dx, 2.86, 0.64, w, 0.16, 0.12, cedar)
    k.box(dx - w / 2 + 0.08, 0.26, 0.64, 0.16, 2.76, 0.12, cedar)
    k.box(dx + w / 2 - 0.08, 0.26, 0.64, 0.16, 2.76, 0.12, cedar)
    k.box(dx - 0.16, 1.96, 0.68, 0.08, 0.66, 0.04, glint, -0.50)
    k.box(dx + 0.14, 1.08, 0.68, 0.07, 0.50, 0.04, glint, -0.50)
  }
  k.box(0.00, 1.44, 0.75, 0.09, 0.40, 0.10, brass)
  k.box(0.28, 1.44, 0.75, 0.09, 0.40, 0.10, brass)

  // Thick cedar top crown (overall top y = 3.18).
  k.box(0, 3.02, -0.06, 3.78, 0.16, 1.60, cedar)
}

function bwCarvedArmoire(k: Kit) {
  // brick-style minifigure-scale French carved ivory & gold palace armoire (2×1: X ∈ [-1.90, 1.90], Z ∈ [-0.86, 0.86]).
  for (const sx of [-1.62, 1.62]) {
    for (const sz of [-0.66, 0.52]) {
      k.cyl(sx, 0, sz, 0.13, 0.12, gold, 0.11)
      k.cyl(sx, 0.12, sz, 0.11, 0.22, ivory, 0.14)
    }
  }
  k.box(0, 0.24, -0.12, 3.56, 0.20, 1.46, ivory)
  k.box(0, 0.20, 0.64, 0.74, 0.20, 0.12, gold)

  // Main ivory body & chunky corner pilasters.
  k.box(0, 0.42, -0.12, 3.56, 2.26, 1.46, ivory)
  for (const sx of [-1.70, 1.70]) {
    k.box(sx, 0.42, 0.62, 0.20, 2.26, 0.16, cream)
    k.box(sx, 2.54, 0.64, 0.24, 0.14, 0.18, gold)
  }

  // Twin chunky gold-framed carved doors.
  for (const dx of [-0.80, 0.80]) {
    const inward = dx < 0 ? 1 : -1
    k.box(dx, 0.46, 0.64, 1.48, 2.18, 0.14, cream)
    for (const [py, ph] of [[0.58, 0.68], [1.40, 1.12]] as const) {
      k.box(dx, py, 0.69, 1.20, ph, 0.08, gold)
      k.box(dx, py + 0.08, 0.72, 1.00, ph - 0.16, 0.06, ivory)
    }
    k.box(dx, 2.46, 0.72, 0.60, 0.10, 0.08, gold)
    k.box(dx + inward * 0.56, 1.38, 0.76, 0.10, 0.34, 0.10, gold)
  }

  // Stepped French pediment crown & sculpted gold crest finial (overall top y = 3.24).
  k.box(0, 2.68, -0.06, 3.78, 0.16, 1.60, ivory)
  k.box(0, 2.74, 0.72, 3.74, 0.07, 0.08, gold)
  k.box(0, 2.84, -0.08, 2.38, 0.14, 1.46, ivory)
  k.box(0, 2.98, -0.08, 1.64, 0.14, 1.36, ivory)
  k.box(0, 3.10, -0.08, 0.88, 0.12, 1.22, gold)
  k.cyl(0, 3.14, 0.42, 0.12, 0.10, gold, 0.06)
}

// ============================================================================
// Bedroom — Nightstands, Vanities & Mirror (5)
// ============================================================================

function bvOakNightstand(k: Kit, lamp: Kit) {
  // brick-style minifigure-scale oak 2-drawer nightstand + warm-glow lamp (1×1 LIGHT: X ∈ [-0.86, 0.86], Z ∈ [-0.86, 0.86]).
  for (const sx of [-0.64, 0.64]) {
    for (const sz of [-0.66, 0.50]) {
      k.cyl(sx, 0, sz, 0.09, 0.26, oakDark, 0.105)
    }
  }
  k.box(0, 0.26, -0.12, 1.58, 0.80, 1.42, oak)
  for (const dy of [0.32, 0.70]) {
    k.box(0, dy, 0.62, 1.42, 0.32, 0.14, oakLight)
    k.cyl(0, dy + 0.16 - 0.04, 0.72, 0.07, 0.08, brass, 0.07, 0, Math.PI / 2)
  }
  // Thick oak tabletop (top y = 1.20).
  k.box(0, 1.06, -0.08, 1.70, 0.14, 1.54, oakLight)

  // Warm-glow chunky fabric table lamp on left-back (lamp.box emitter).
  k.cyl(-0.26, 1.20, -0.16, 0.20, 0.12, ivory, 0.21)
  k.cyl(-0.26, 1.32, -0.16, 0.21, 0.24, cream, 0.13)
  k.cyl(-0.26, 1.56, -0.16, 0.08, 0.12, brass, 0.08)
  k.box(-0.26, 1.62, -0.16, 0.64, 0.08, 0.64, linen)
  lamp.box(-0.26, 1.68, -0.16, 0.58, 0.42, 0.58, lampGlow)
  k.box(-0.26, 2.08, -0.16, 0.52, 0.08, 0.52, linen)
  k.cyl(-0.26, 2.16, -0.16, 0.07, 0.08, brass, 0.045)

  // Chunky bedtime books & sage mug on front corners.
  bookStack(k, 0.36, 1.20, 0.24, navy, coral)
  k.cyl(-0.56, 1.20, 0.40, 0.10, 0.16, sage, 0.105)
}

function bvCreamDresser(k: Kit) {
  // brick-style minifigure-scale cream double-pedestal vanity + square mirror + stool (2×1: X ∈ [-1.90, 1.90], Z ∈ [-0.86, 0.90]).
  for (const sx of [-1.62, -0.98, 0.98, 1.62]) {
    for (const sz of [-0.72, 0.12]) {
      k.cyl(sx, 0, sz, 0.085, 0.20, gold, 0.09)
    }
  }
  // Left & right chunky cream drawer pedestals (z ∈ [-0.86, 0.26]).
  for (const px of [-1.30, 1.30]) {
    k.box(px, 0.20, -0.30, 0.90, 1.18, 1.12, cream)
    for (const dy of [0.28, 0.82]) {
      k.box(px, dy, 0.26, 0.78, 0.46, 0.14, ivory)
      k.cyl(px, dy + 0.23 - 0.04, 0.36, 0.065, 0.08, gold, 0.065, 0, Math.PI / 2)
    }
  }
  // Center bridge drawer & thick ivory vanity top (top y = 1.52).
  k.box(0, 1.10, -0.30, 1.72, 0.28, 1.12, cream)
  k.box(0, 1.14, 0.26, 1.58, 0.20, 0.14, ivory)
  k.cyl(0, 1.24 - 0.04, 0.36, 0.06, 0.08, gold, 0.06, 0, Math.PI / 2)
  k.box(0, 1.38, -0.29, 3.74, 0.14, 1.14, ivory)

  // Big chunky square tabletop mirror (top y = 2.64, rear at z = -0.84).
  for (const fx of [-0.48, 0.48]) {
    k.box(fx, 1.52, -0.72, 0.22, 0.12, 0.26, cream)
  }
  k.box(0, 1.60, -0.76, 1.62, 1.04, 0.16, cream)
  k.box(0, 1.68, -0.70, 1.34, 0.88, 0.10, mirror)
  k.box(-0.22, 2.02, -0.64, 0.09, 0.48, 0.04, glint, -0.50)
  k.box(0.24, 1.82, -0.64, 0.07, 0.34, 0.04, glint, -0.50)

  // Chunky peach-cushioned vanity stool tucked in knee space (seat top y = 1.02, front edge 0.90).
  for (const sx of [-0.34, 0.34]) {
    for (const sz of [0.30, 0.78]) {
      k.cyl(sx, 0, sz, 0.08, 0.78, oakLight, 0.085)
    }
  }
  k.box(0, 0.74, 0.56, 0.90, 0.12, 0.68, cream)
  k.box(0, 0.86, 0.56, 0.86, 0.16, 0.66, peach)

  // Chunky cosmetics tray, perfume bottles & brush cup on tabletop.
  k.box(-1.26, 1.52, -0.04, 0.58, 0.06, 0.40, gold)
  k.cyl(-1.40, 1.58, -0.06, 0.085, 0.20, blush, 0.075)
  k.cyl(-1.40, 1.78, -0.06, 0.05, 0.07, gold, 0.05)
  k.cyl(-1.20, 1.58, -0.02, 0.08, 0.24, mint, 0.08)
  k.cyl(-1.04, 1.58, 0.04, 0.055, 0.14, coral, 0.055)
  k.cyl(1.24, 1.52, -0.06, 0.11, 0.20, pureWhite, 0.12)
  k.box(1.20, 1.68, -0.08, 0.06, 0.20, 0.06, peach, 0.18)
  k.box(1.28, 1.68, -0.04, 0.06, 0.22, 0.06, blush, -0.15)
  k.cyl(1.50, 1.52, 0.08, 0.12, 0.08, blush, 0.12)
}

function bvOvalVanity(k: Kit, lamp: Kit) {
  // brick-style minifigure-scale French oval gold vanity + twin glowing lamps + velvet stool (2×1 LIGHT: X ∈ [-1.90, 1.90], Z ∈ [-0.86, 0.90]).
  for (const sx of [-1.64, 1.64]) {
    for (const sz of [-0.72, 0.12]) {
      k.cyl(sx, 0, sz, 0.09, 0.18, gold, 0.09)
      k.cyl(sx, 0.18, sz, 0.085, 0.92, ivory, 0.095)
      k.cyl(sx, 1.06, sz, 0.105, 0.09, gold, 0.105)
    }
  }
  // Chunky 3-drawer ivory apron & marble tabletop (top y = 1.54).
  k.box(0, 1.12, -0.30, 3.58, 0.28, 1.10, ivory)
  for (const dx of [-1.14, 0, 1.14]) {
    k.box(dx, 1.16, 0.24, 1.02, 0.20, 0.14, cream)
    k.box(dx, 1.22, 0.33, 0.26, 0.08, 0.08, gold)
  }
  k.box(0, 1.40, -0.29, 3.74, 0.14, 1.14, marble)
  k.box(0, 1.42, -0.29, 3.78, 0.06, 1.18, gold)

  // Stepped oval gold-framed mirror (crown top y = 2.68, rear at z = -0.84).
  for (const bx of [-0.36, 0.36]) {
    k.box(bx, 1.54, -0.74, 0.14, 0.20, 0.18, gold)
  }
  k.box(0, 1.72, -0.76, 1.28, 0.74, 0.14, gold)
  k.box(0, 1.62, -0.76, 0.96, 0.92, 0.14, gold)
  k.box(0, 1.58, -0.76, 0.62, 1.02, 0.14, gold)
  k.box(0, 1.76, -0.71, 1.08, 0.66, 0.10, mirror)
  k.box(0, 1.66, -0.71, 0.78, 0.84, 0.10, mirror)
  k.box(-0.14, 1.98, -0.65, 0.08, 0.44, 0.04, glint, -0.45)
  k.box(0, 2.56, -0.75, 0.42, 0.12, 0.12, gold)

  // Twin flanking warm-glow column lamps (lamp.box emitters).
  for (const lx of [-1.08, 1.08]) {
    k.cyl(lx, 1.54, -0.68, 0.15, 0.10, gold, 0.11)
    k.cyl(lx, 1.64, -0.68, 0.08, 0.36, gold, 0.08)
    k.cyl(lx, 1.98, -0.68, 0.14, 0.08, gold, 0.17)
    lamp.box(lx, 2.04, -0.68, 0.34, 0.42, 0.34, lampGlow)
    k.box(lx, 2.46, -0.68, 0.30, 0.08, 0.30, gold)
    k.cyl(lx, 2.54, -0.68, 0.065, 0.07, gold, 0.04)
  }

  // Chunky round velvet-rose stool tucked in front (seat top y = 1.02, front edge 0.90).
  for (const sx of [-0.22, 0.22]) {
    for (const sz of [0.32, 0.76]) {
      k.cyl(sx, 0, sz, 0.08, 0.80, gold, 0.08)
    }
  }
  k.cyl(0, 0.30, 0.54, 0.26, 0.08, gold, 0.26)
  k.cyl(0, 0.78, 0.54, 0.37, 0.08, gold, 0.37)
  k.cyl(0, 0.82, 0.54, 0.36, 0.20, velvetRose, 0.36)

  // Chunky open jewelry box & crystal perfume atomizer on tabletop.
  k.box(-1.42, 1.54, 0.02, 0.46, 0.20, 0.36, velvetRose)
  k.box(-1.42, 1.64, 0.20, 0.16, 0.08, 0.06, gold)
  k.box(-1.42, 1.74, -0.06, 0.50, 0.08, 0.30, gold, 0, -0.40)
  k.cyl(1.42, 1.54, 0.04, 0.11, 0.22, glass, 0.085)
  k.cyl(1.42, 1.76, 0.04, 0.065, 0.08, gold, 0.065)
  k.cyl(1.56, 1.76, 0.04, 0.075, 0.08, blush, 0.075)
}

function bvLampSideboard(k: Kit, lamp: Kit) {
  // brick-style minifigure-scale Nordic birch tambour side cabinet + mushroom lamp + clock (1×1 LIGHT: X ∈ [-0.86, 0.86], Z ∈ [-0.86, 0.86]).
  for (const [sx, sz, rz, rx] of [
    [-0.60, -0.60, 0.08, -0.08],
    [0.60, -0.60, -0.08, -0.08],
    [-0.60, 0.48, 0.08, 0.08],
    [0.60, 0.48, -0.08, 0.08],
  ] as const) {
    k.cyl(sx, 0, sz, 0.085, 0.12, gold, 0.085, rz, rx)
    k.cyl(sx, 0.12, sz, 0.085, 0.28, walnut, 0.095, rz, rx)
  }

  // Rounded-corner Nordic birch cabinet + chunky fluted tambour doors.
  k.box(0, 0.36, -0.10, 1.44, 0.72, 1.42, birch)
  for (const sx of [-0.72, 0.72]) {
    k.cyl(sx, 0.36, -0.10, 0.15, 0.72, birch, 0.15)
  }
  for (let i = -4; i <= 4; i++) {
    k.box(i * 0.14, 0.42, 0.62, 0.09, 0.60, 0.08, oakLight)
  }
  k.box(-0.14, 0.64, 0.68, 0.08, 0.18, 0.08, brass)
  k.box(0.14, 0.64, 0.68, 0.08, 0.18, 0.08, brass)
  // Thick oak tabletop (top y = 1.22).
  k.box(0, 1.08, -0.08, 1.70, 0.14, 1.52, oakLight)

  // Iconic warm-glow mushroom glass lamp on left-center (lamp.cyl dome emitter).
  k.cyl(-0.22, 1.22, -0.12, 0.22, 0.22, ivory, 0.14)
  k.cyl(-0.22, 1.44, -0.12, 0.14, 0.20, cream, 0.19)
  k.cyl(-0.22, 1.62, -0.12, 0.20, 0.06, gold, 0.23)
  lamp.cyl(-0.22, 1.66, -0.12, 0.38, 0.24, lampGlow, 0.34)
  lamp.cyl(-0.22, 1.90, -0.12, 0.34, 0.16, lampGlow, 0.16)

  // Chunky vintage twin-bell mint alarm clock on front-right.
  k.cyl(0.36, 1.22, 0.28, 0.05, 0.06, brass, 0.05)
  k.cyl(0.56, 1.22, 0.28, 0.05, 0.06, brass, 0.05)
  k.box(0.46, 1.26, 0.28, 0.34, 0.32, 0.20, mint)
  k.box(0.46, 1.31, 0.37, 0.24, 0.22, 0.06, pureWhite)
  k.box(0.46, 1.40, 0.40, 0.12, 0.04, 0.04, ironDark, 0.4)
  k.box(0.46, 1.40, 0.40, 0.04, 0.12, 0.04, ironDark)
  k.cyl(0.37, 1.58, 0.28, 0.08, 0.07, brass, 0.055)
  k.cyl(0.55, 1.58, 0.28, 0.08, 0.07, brass, 0.055)
}

function bvFullMirror(k: Kit) {
  // brick-style minifigure-scale vintage walnut standing cheval full-length mirror (1×1: X ∈ [-0.86, 0.86], Z ∈ [-0.86, 0.84]).
  for (const sx of [-0.72, 0.72]) {
    k.box(sx, 0, -0.04, 0.18, 0.16, 1.56, walnutDark)
    k.box(sx, 0.16, -0.06, 0.16, 1.52, 0.16, walnut)
    k.cyl(sx, 1.68, -0.06, 0.10, 0.14, gold, 0.065)
    // Chunky brass pivot bolts.
    k.cyl(sx + (sx < 0 ? 0.10 : -0.10), 1.54 - 0.05, -0.06, 0.08, 0.10, gold, 0.08, Math.PI / 2)
  }
  // Rear cross-plinth & sturdy angled rear easel struts.
  k.box(0, 0, -0.48, 1.52, 0.16, 0.68, walnutDark)
  for (const sx of [-0.70, 0.70]) {
    k.box(sx, 0.14, -0.44, 0.14, 1.70, 0.14, walnut, 0, 0.22)
  }

  // Chunky bottom solid-wood accessory tray with scarf & perfume bottle.
  k.box(0, 0.16, 0.14, 1.32, 0.12, 0.76, walnut)
  k.box(0, 0.28, 0.48, 1.32, 0.10, 0.10, walnutLight)
  k.box(0, 0.28, -0.20, 1.32, 0.10, 0.10, walnutLight)
  k.box(-0.30, 0.28, 0.18, 0.48, 0.12, 0.36, coralLight)
  k.cyl(0.32, 0.28, 0.20, 0.16, 0.06, ivory, 0.17)
  k.cyl(0.32, 0.34, 0.20, 0.08, 0.16, blush, 0.065)

  // Gently tilted chunky arched full-length mirror (overall top y = 2.82).
  const tilt = -0.07
  k.box(0, 0.46, -0.02, 1.24, 2.08, 0.14, walnut, 0, tilt)
  k.box(0, 0.56, 0.01, 1.04, 1.88, 0.12, gold, 0, tilt)
  k.box(0, 0.64, 0.03, 0.88, 1.74, 0.10, mirror, 0, tilt)
  // Chunky stepped walnut & gold arch crown.
  k.box(0, 2.50, -0.10, 0.98, 0.14, 0.14, walnut, 0, tilt)
  k.box(0, 2.62, -0.11, 0.66, 0.12, 0.14, walnut, 0, tilt)
  k.box(0, 2.54, -0.06, 0.84, 0.08, 0.10, gold, 0, tilt)
  k.cyl(0, 2.74, -0.12, 0.08, 0.08, gold, 0.04)
  // Chunky diagonal mirror glints.
  k.box(-0.16, 1.86, 0.06, 0.09, 0.62, 0.04, glint, -0.45, tilt)
  k.box(0.18, 1.12, 0.10, 0.07, 0.48, 0.04, glint, -0.45, tilt)
}

export const furniturePart1: Readonly<Record<string, FurnitureBuilder>> = {
  kcGasStove,
  kcBrickHearth,
  kcSteelPrep,
  kcMarbleIsland,
  kcBakeryBench,
  kdOakFour,
  kdRoundCafe,
  kdLongFarm,
  kdFrenchWhite,
  kdBanquetMarble,
  kaMintFridge,
  kaDoubleFridge,
  kaCoffeeBar,
  kaOvenTower,
  kaWaterStation,
  bbOakSingle,
  bbCozyDouble,
  bbFrenchIron,
  bbCanopyGrand,
  bbTatamiLow,
  bwOakDouble,
  bwWhiteLouver,
  bwWalnutChest,
  bwGlassDisplay,
  bwCarvedArmoire,
  bvOakNightstand,
  bvCreamDresser,
  bvOvalVanity,
  bvLampSideboard,
  bvFullMirror,
}
