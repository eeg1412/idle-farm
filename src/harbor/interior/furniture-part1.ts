import type { Kit } from '../bricks'

export type FurnitureBuilder = (k: Kit, lamp: Kit) => void

// Shared LEGO-brick indoor palette harmonized with harbor villa and line parts.
const oak = 0xd99b52
const oakLight = 0xe8b674
const oakDark = 0xb57636
const walnut = 0x7c4526
const walnutLight = 0x9b5a34
const walnutDark = 0x572d17
const birch = 0xebd1a4
const cedar = 0x6b3622

const pureWhite = 0xf7f7f4
const ivory = 0xfaf3e3
const cream = 0xfff8e8
const linen = 0xede3cf
const marble = 0xf3f1ec
const marbleVein = 0xd7d3c8
const marbleGold = 0xdcb963
const warmGray = 0xbcb5a8
const slate = 0x5c6670

const steel = 0xc2ccd4
const steelLight = 0xdce3e8
const steelDark = 0x7d8994
const chrome = 0xe2e8ed
const iron = 0x343b45
const ironDark = 0x22272f
const castIron = 0x3b4048

const brass = 0xe8b53a
const gold = 0xf2c54b
const copper = 0xc96b3b
const copperLight = 0xdf8752

const glass = 0x7cc0e0
const glassDark = 0x4b89ab
const mirror = 0xbadce8
const glint = 0xeaf8ff
const waterBlue = 0x6ec3e8
const waterLight = 0xa8e0f7

const brickRed = 0xb84a35
const brickLight = 0xce5f47
const brickDark = 0x8f3524
const mortar = 0xd9cfc0

const mint = 0x8ad6c0
const mintDark = 0x64b59f
const sage = 0x6a9c78
const tatami = 0x99b368
const tatamiRim = 0x45633a

const coral = 0xe67a69
const coralLight = 0xf09b8c
const peach = 0xf0cba8
const blush = 0xebbfd0
const champagne = 0xf4dfa8
const skyBlue = 0x5a9bd4
const navy = 0x2f4b70
const burgundy = 0x8c2d3e
const velvetRose = 0xb85b74

const leaf = 0x55a846
const leafDark = 0x3b7d32
const soil = 0x5a3e2b
const appleRed = 0xd94336
const lemon = 0xf2cb3d
const orange = 0xea852d
const bread = 0xd18a40
const breadCrust = 0xa96224
const coffee = 0x4a2c1c
const flour = 0xf5efe2

const lampGlow = 0xfff0c2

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
  k.cyl(x, y, z, 0.14, 0.24, pot, 0.11)
  k.cyl(x, y + 0.24, z, 0.11, 0.08, pot, 0.14)
  k.cyl(x, y + 0.30, z, 0.09, 0.06, leafDark, 0.12)
  for (let i = 0; i < blossoms.length; i++) {
    const a = (i / blossoms.length) * Math.PI * 2 + 0.3
    const dx = Math.cos(a) * 0.10
    const dz = Math.sin(a) * 0.10
    const stemH = 0.12 + (i % 2) * 0.05
    k.box(x + dx * 0.5, y + 0.32, z + dz * 0.5, 0.04, stemH, 0.04, leaf)
    k.cyl(x + dx, y + 0.32 + stemH, z + dz, 0.075, 0.07, blossoms[i], 0.075)
    k.cyl(x + dx, y + 0.38 + stemH, z + dz, 0.032, 0.025, gold, 0.032)
  }
}

function fruitBowl(k: Kit, x: number, y: number, z: number, bowl: number, rim: number) {
  k.cyl(x, y, z, 0.16, 0.06, rim, 0.12)
  k.cyl(x, y + 0.06, z, 0.14, 0.14, bowl, 0.30)
  k.cyl(x, y + 0.19, z, 0.30, 0.03, rim, 0.30)
  k.cyl(x - 0.10, y + 0.16, z - 0.06, 0.09, 0.11, appleRed, 0.08)
  k.cyl(x + 0.10, y + 0.16, z - 0.05, 0.085, 0.11, orange, 0.08)
  k.cyl(x - 0.04, y + 0.17, z + 0.10, 0.08, 0.10, lemon, 0.07)
  k.cyl(x + 0.09, y + 0.17, z + 0.09, 0.075, 0.12, leaf, 0.055)
  k.cyl(x, y + 0.24, z, 0.08, 0.10, appleRed, 0.07)
}

function plateSetting(k: Kit, x: number, y: number, z: number, ry: number, rimColor = pureWhite, napkin?: number) {
  const f = frame(k, x, y, z, ry)
  f.cyl(0, 0, 0, 0.22, 0.025, rimColor, 0.22)
  f.cyl(0, 0.02, 0, 0.17, 0.015, pureWhite, 0.17)
  if (napkin !== undefined) {
    f.box(0, 0.032, 0, 0.16, 0.022, 0.12, napkin)
  }
  f.flat(-0.27, 0.008, 0, 0.028, 0.014, 0.24, chrome)
  f.flat(0.27, 0.008, 0, 0.028, 0.014, 0.26, chrome)
  f.cyl(0.26, 0, -0.20, 0.055, 0.11, glass, 0.065)
}

function pottedHerb(k: Kit, x: number, y: number, z: number, pot = brickLight) {
  k.cyl(x, y, z, 0.12, 0.20, pot, 0.15)
  k.cyl(x, y + 0.19, z, 0.13, 0.03, soil, 0.13)
  k.box(x, y + 0.22, z, 0.18, 0.12, 0.18, leafDark, 0, 0, 0.4)
  k.box(x - 0.05, y + 0.28, z + 0.04, 0.13, 0.10, 0.13, leaf, 0.18, 0.12)
  k.box(x + 0.06, y + 0.29, z - 0.03, 0.12, 0.11, 0.12, leaf, -0.15, -0.12)
}

function bookStack(k: Kit, x: number, y: number, z: number, c1: number, c2: number) {
  k.box(x, y, z, 0.44, 0.09, 0.32, c1, 0, 0, 0.08)
  k.flat(x + 0.02, y + 0.015, z + 0.01, 0.39, 0.06, 0.28, cream, 0, 0, 0.08)
  k.box(x - 0.02, y + 0.09, z - 0.02, 0.38, 0.08, 0.28, c2, 0, 0, -0.18)
  k.flat(x, y + 0.102, z - 0.01, 0.34, 0.055, 0.24, ivory, 0, 0, -0.18)
}

function oakChair(k: Kit, x: number, z: number, ry: number, arms = false) {
  const f = frame(k, x, 0, z, ry)
  for (const sx of [-0.30, 0.30]) {
    f.box(sx, 0, 0.28, 0.085, 0.78, 0.085, oakDark)
    f.box(sx, 0, -0.28, 0.085, 1.72, 0.085, oakDark)
    f.box(sx, 0.24, 0, 0.055, 0.06, 0.52, oakDark)
  }
  f.box(0, 0.24, -0.28, 0.56, 0.06, 0.055, oakDark)
  f.box(0, 0.76, 0, 0.72, 0.08, 0.68, oak)
  f.box(0, 0.84, 0.02, 0.62, 0.06, 0.58, linen)
  // Ladder-back horizontal rails.
  for (const ryY of [1.06, 1.32, 1.56]) {
    f.box(0, ryY, -0.28, 0.56, 0.11, 0.06, oak)
  }
  if (arms) {
    for (const sx of [-0.32, 0.32]) {
      f.box(sx, 0.84, 0.24, 0.065, 0.28, 0.065, oakDark)
      f.box(sx, 1.10, -0.02, 0.09, 0.07, 0.60, oak)
    }
  }
}

function frenchChair(k: Kit, x: number, z: number, ry: number, fabric: number) {
  const f = frame(k, x, 0, z, ry)
  for (const sx of [-0.28, 0.28]) {
    for (const sz of [-0.26, 0.26]) {
      f.cyl(sx, 0, sz, 0.036, 0.12, gold, 0.04)
      f.cyl(sx, 0.12, sz, 0.04, 0.66, ivory, 0.048)
    }
  }
  f.box(0, 0.72, 0, 0.66, 0.08, 0.62, ivory)
  f.box(0, 0.78, 0.01, 0.60, 0.10, 0.56, fabric)
  // Medallion framed back.
  for (const sx of [-0.26, 0.26]) {
    f.box(sx, 0.80, -0.26, 0.065, 0.84, 0.065, ivory)
  }
  f.box(0, 1.62, -0.26, 0.54, 0.09, 0.07, ivory)
  f.box(0, 1.70, -0.26, 0.34, 0.07, 0.07, gold)
  f.box(0, 1.02, -0.26, 0.46, 0.58, 0.08, fabric)
  f.flat(0, 1.04, -0.215, 0.42, 0.54, 0.018, gold)
  f.flat(0, 1.06, -0.205, 0.36, 0.48, 0.018, fabric)
}

function velvetBanquetChair(k: Kit, x: number, z: number, ry: number) {
  const f = frame(k, x, 0, z, ry)
  for (const sx of [-0.28, 0.28]) {
    for (const sz of [-0.26, 0.26]) {
      f.cyl(sx, 0, sz, 0.034, 0.78, gold, 0.044)
    }
  }
  f.box(0, 0.76, 0, 0.68, 0.14, 0.64, burgundy)
  f.flat(0, 0.75, 0, 0.70, 0.03, 0.66, gold)
  // High velvet tufted backrest with gold surround.
  f.box(0, 0.88, -0.27, 0.64, 1.06, 0.11, burgundy)
  f.box(0, 1.92, -0.27, 0.52, 0.08, 0.10, burgundy)
  for (const sx of [-0.32, 0.32]) {
    f.box(sx, 0.88, -0.27, 0.045, 1.04, 0.12, gold)
  }
  f.box(0, 1.96, -0.27, 0.54, 0.045, 0.12, gold)
  for (const dy of [1.18, 1.56]) {
    for (const sx of [-0.14, 0.14]) {
      f.cyl(sx, dy, -0.21, 0.025, 0.02, gold, 0.025)
    }
  }
}

function cafeChair(k: Kit, x: number, z: number, ry: number) {
  const f = frame(k, x, 0, z, ry)
  for (const sx of [-0.24, 0.24]) {
    f.cyl(sx, 0, 0.24, 0.034, 0.78, walnut, 0.038)
    f.cyl(sx, 0, -0.24, 0.034, 0.78, walnut, 0.038)
  }
  f.cyl(0, 0.26, 0, 0.22, 0.035, walnut, 0.22)
  f.cyl(0, 0.76, 0, 0.34, 0.07, birch, 0.34)
  f.cyl(0, 0.82, 0, 0.30, 0.03, oakLight, 0.30)
  // Curved bistro hoop backrest.
  for (const sx of [-0.26, 0.26]) {
    f.box(sx, 0.80, -0.22, 0.055, 0.72, 0.055, walnut)
  }
  f.box(0, 1.50, -0.24, 0.52, 0.07, 0.06, walnut)
  f.box(0, 1.56, -0.24, 0.36, 0.06, 0.06, walnut)
  // Cross-back X spindles.
  f.box(0, 0.90, -0.24, 0.045, 0.62, 0.045, oakDark, 0.55)
  f.box(0, 0.90, -0.24, 0.045, 0.62, 0.045, oakDark, -0.55)
}

function barStool(k: Kit, x: number, z: number) {
  for (const sx of [-0.24, 0.24]) {
    for (const sz of [-0.24, 0.24]) {
      k.cyl(x + sx, 0, z + sz, 0.032, 0.94, gold, 0.032)
    }
  }
  // Footrest ring.
  k.box(x, 0.34, z - 0.24, 0.48, 0.04, 0.04, gold)
  k.box(x, 0.34, z + 0.24, 0.48, 0.04, 0.04, gold)
  k.box(x - 0.24, 0.34, z, 0.04, 0.04, 0.48, gold)
  k.box(x + 0.24, 0.34, z, 0.04, 0.04, 0.48, gold)
  // Plush ivory cushion & low curved back rail (stool faces -Z toward island).
  k.cyl(x, 0.92, z, 0.34, 0.14, ivory, 0.34)
  k.cyl(x, 0.90, z, 0.35, 0.03, gold, 0.35)
  for (const sx of [-0.22, 0.22]) {
    k.box(x + sx, 1.02, z + 0.26, 0.045, 0.26, 0.045, gold)
  }
  k.box(x, 1.24, z + 0.28, 0.56, 0.12, 0.08, ivory)
}

// ============================================================================
// Kitchen — Counters & Stoves (5)
// ============================================================================

function kcGasStove(k: Kit) {
  // Base plinth and oak lower cabinet (2×1: X ∈ [-1.92, 1.92], Z ∈ [-0.94, 0.78]).
  k.box(0, 0, -0.14, 3.68, 0.18, 1.48, oakDark)
  k.box(0, 0.18, -0.09, 3.76, 1.08, 1.62, oak)

  // Left side: built-in oven door + burner control strip.
  k.box(-0.92, 0.26, 0.73, 1.62, 0.78, 0.06, ivory)
  k.box(-0.92, 0.38, 0.76, 1.28, 0.50, 0.04, ironDark)
  k.box(-0.92, 0.42, 0.78, 1.16, 0.42, 0.03, glassDark)
  k.flat(-0.76, 0.50, 0.80, 0.06, 0.26, 0.01, glint, -0.45)
  k.box(-0.92, 0.95, 0.81, 1.12, 0.05, 0.05, chrome)
  k.box(-0.92, 1.08, 0.73, 1.62, 0.14, 0.05, steelLight)
  for (const kx of [-1.48, -1.16, -0.68, -0.36]) {
    k.cyl(kx, 1.15 - 0.03, 0.78, 0.045, 0.06, iron, 0.045, 0, Math.PI / 2)
  }

  // Right side: Shaker oak double doors + utensil drawer.
  k.box(0.92, 1.02, 0.73, 1.64, 0.20, 0.05, oakLight)
  k.box(0.92, 1.10, 0.78, 0.36, 0.04, 0.04, brass)
  for (const dx of [0.50, 1.34]) {
    k.box(dx, 0.24, 0.73, 0.78, 0.74, 0.05, oakLight)
    k.box(dx, 0.32, 0.75, 0.60, 0.58, 0.03, oak)
    k.box(dx + (dx < 0.92 ? 0.28 : -0.28), 0.52, 0.78, 0.04, 0.20, 0.04, brass)
  }

  // Cream countertop + tiled backsplash with spice ledge.
  k.box(0, 1.26, -0.09, 3.86, 0.12, 1.72, cream)
  k.box(0, 1.38, -0.88, 3.84, 0.68, 0.12, ivory)
  for (let i = -3; i <= 3; i++) {
    for (let r = 0; r < 2; r++) {
      k.flat(i * 0.52, 1.44 + r * 0.26, -0.815, 0.46, 0.22, 0.015, (i + r) % 2 ? cream : linen)
    }
  }
  k.box(0, 1.98, -0.78, 3.82, 0.08, 0.22, oakLight)
  k.cyl(-0.30, 2.06, -0.76, 0.065, 0.16, brickLight, 0.065)
  k.cyl(-0.12, 2.06, -0.76, 0.065, 0.14, sage, 0.065)
  k.cyl(0.06, 2.06, -0.76, 0.065, 0.15, gold, 0.065)

  // Left double gas stove burners + cast-iron pot + skillet.
  k.box(-0.92, 1.38, -0.10, 1.56, 0.04, 0.94, ironDark)
  for (const bx of [-1.28, -0.56]) {
    k.box(bx, 1.42, -0.10, 0.56, 0.04, 0.05, castIron)
    k.box(bx, 1.42, -0.10, 0.05, 0.04, 0.56, castIron)
    k.cyl(bx, 1.41, -0.10, 0.17, 0.04, iron, 0.15)
  }
  // Cast-iron Dutch oven on left burner.
  k.cyl(-1.28, 1.45, -0.10, 0.27, 0.30, castIron, 0.27)
  k.cyl(-1.28, 1.74, -0.10, 0.28, 0.06, iron, 0.24)
  k.cyl(-1.28, 1.80, -0.10, 0.055, 0.05, brass, 0.055)
  k.box(-1.58, 1.66, -0.10, 0.09, 0.05, 0.10, castIron)
  k.box(-0.98, 1.66, -0.10, 0.09, 0.05, 0.10, castIron)
  // Copper skillet on right burner.
  k.cyl(-0.54, 1.45, -0.02, 0.23, 0.10, copper, 0.25)
  k.cyl(-0.54, 1.46, -0.02, 0.20, 0.095, ironDark, 0.20)
  k.box(-0.32, 1.50, 0.24, 0.06, 0.04, 0.32, brass, 0, 0, 0.55)

  // Right recessed stainless sink + arched gooseneck faucet.
  k.box(0.95, 1.38, -0.08, 1.32, 0.04, 0.88, steelLight)
  k.box(0.95, 1.39, -0.06, 1.12, 0.035, 0.70, steelDark)
  k.cyl(0.95, 1.42, -0.06, 0.08, 0.015, ironDark, 0.08)
  // Gooseneck faucet.
  k.cyl(0.95, 1.42, -0.56, 0.05, 0.48, chrome, 0.045)
  k.box(0.95, 1.88, -0.44, 0.08, 0.08, 0.30, chrome)
  k.cyl(0.95, 1.74, -0.32, 0.04, 0.16, chrome, 0.04)
  k.box(0.76, 1.42, -0.56, 0.12, 0.05, 0.05, chrome)
  k.box(1.14, 1.42, -0.56, 0.12, 0.05, 0.05, chrome)
  k.cyl(1.60, 1.38, -0.48, 0.07, 0.20, mint, 0.06)
  k.cyl(1.60, 1.58, -0.48, 0.025, 0.06, pureWhite, 0.025)
}

function kcBrickHearth(k: Kit) {
  // Country red-brick hearth range (2×1: X ∈ [-1.92, 1.92], Z ∈ [-0.95, 0.82]).
  k.box(0, 0, -0.07, 3.84, 0.16, 1.74, slate)

  // Left masonry hearth body (x ∈ [-1.88, 0.56]) with mortar core and staggered bricks.
  k.box(-0.66, 0.16, -0.10, 2.40, 1.14, 1.60, mortar)
  // Left & right brick piers flanking firewood alcove.
  for (let row = 0; row < 5; row++) {
    const y = 0.18 + row * 0.22
    const cA = row % 2 ? brickRed : brickLight
    const cB = row % 2 ? brickDark : brickRed
    k.box(-1.60, y, -0.08, 0.54, 0.19, 1.64, cA)
    k.box(0.28, y, -0.08, 0.54, 0.19, 1.64, cB)
    k.box(-0.66, y, -0.78, 1.36, 0.19, 0.24, cA)
  }
  // Upper brick lintel over alcove.
  for (let i = 0; i < 4; i++) {
    k.box(-1.14 + i * 0.32, 0.94, 0.62, 0.29, 0.34, 0.24, i % 2 ? brickRed : brickLight)
  }
  // Firewood niche dark backing + stacked split logs.
  k.box(-0.66, 0.18, -0.06, 1.30, 0.74, 1.24, ironDark)
  const logRows: [number, number, number][] = [
    [-1.02, 0.29, walnut], [-0.66, 0.29, oakDark], [-0.30, 0.29, walnutLight],
    [-0.86, 0.49, oak], [-0.46, 0.49, walnut],
    [-0.66, 0.68, oakLight],
  ]
  for (const [lx, ly, lc] of logRows) {
    k.cyl(lx, ly - 0.52, 0.12, 0.11, 1.04, lc, 0.11, 0, Math.PI / 2)
    k.cyl(lx, ly - 0.02, 0.65, 0.09, 0.04, birch, 0.09, 0, Math.PI / 2)
  }
  // Iron ash-box hatch above firewood niche.
  k.box(-0.66, 1.00, 0.74, 0.64, 0.22, 0.05, castIron)
  k.box(-0.42, 1.08, 0.78, 0.08, 0.05, 0.04, brass)

  // Cast-iron hearth top plate + burner rings + copper stockpot & kettle.
  k.box(-0.66, 1.30, -0.08, 2.48, 0.10, 1.68, castIron)
  for (const rx of [-1.24, -0.08]) {
    k.cyl(rx, 1.40, 0.02, 0.36, 0.025, ironDark, 0.36)
    k.cyl(rx, 1.41, 0.02, 0.22, 0.025, castIron, 0.22)
  }
  // Gleaming copper pot on left burner.
  k.cyl(-1.24, 1.42, 0.02, 0.30, 0.38, copper, 0.31)
  k.cyl(-1.24, 1.79, 0.02, 0.31, 0.07, copperLight, 0.24)
  k.cyl(-1.24, 1.86, 0.02, 0.06, 0.05, brass, 0.06)
  k.box(-1.58, 1.70, 0.02, 0.09, 0.05, 0.10, brass)
  k.box(-0.90, 1.70, 0.02, 0.09, 0.05, 0.10, brass)
  // Iron kettle on right burner.
  k.cyl(-0.08, 1.42, 0.04, 0.22, 0.24, iron, 0.16)
  k.cyl(-0.08, 1.66, 0.04, 0.10, 0.05, brass, 0.08)
  k.box(-0.08, 1.74, 0.04, 0.34, 0.04, 0.04, iron)
  k.box(0.14, 1.56, 0.04, 0.12, 0.05, 0.05, iron, 0.5)

  // Low brick chimney back + flue + mantle ledge.
  k.box(-0.66, 1.40, -0.82, 2.42, 0.72, 0.24, brickRed)
  k.box(-0.66, 2.08, -0.78, 2.52, 0.10, 0.34, oakDark)
  k.cyl(-1.24, 2.18, -0.80, 0.18, 0.42, ironDark, 0.18)
  k.cyl(-1.24, 2.18, -0.80, 0.22, 0.06, brass, 0.22)
  k.cyl(-0.18, 2.18, -0.76, 0.09, 0.18, cream, 0.08)
  k.cyl(0.10, 2.18, -0.76, 0.08, 0.15, sage, 0.07)

  // Right side: wooden prep counter & lower shelf.
  k.box(1.22, 0.16, -0.08, 1.28, 1.14, 1.56, oak)
  k.box(1.22, 0.24, 0.71, 1.14, 0.96, 0.05, oakLight)
  k.box(1.22, 0.70, 0.76, 0.26, 0.04, 0.04, brass)
  k.box(1.22, 1.28, -0.06, 1.36, 0.14, 1.72, oakLight)
  // Wooden chopping block & bread knife on wood side.
  k.box(1.18, 1.42, 0.04, 0.76, 0.06, 0.56, birch)
  k.box(1.22, 1.48, 0.12, 0.42, 0.025, 0.07, steelLight, 0, 0, -0.3)
  k.box(1.44, 1.48, 0.06, 0.16, 0.04, 0.05, walnut, 0, 0, -0.3)
}

function kcSteelPrep(k: Kit) {
  // Brushed stainless modern prep station (2×1: X ∈ [-1.92, 1.92], Z ∈ [-0.94, 0.78]).
  for (const sx of [-1.72, 1.72]) {
    for (const sz of [-0.74, 0.58]) {
      k.cyl(sx, 0, sz, 0.07, 0.06, ironDark, 0.07)
      k.cyl(sx, 0.06, sz, 0.055, 0.18, steelDark, 0.055)
    }
  }

  // Brushed stainless double-door cabinet + twin top drawers.
  k.box(0, 0.24, -0.08, 3.74, 1.06, 1.58, steel)
  for (const dx of [-0.90, 0.90]) {
    k.box(dx, 1.04, 0.72, 1.72, 0.22, 0.05, steelLight)
    k.box(dx, 1.13, 0.77, 0.52, 0.04, 0.05, chrome)
    k.box(dx, 0.28, 0.72, 1.72, 0.72, 0.05, steelLight)
    k.flat(dx, 0.34, 0.75, 1.58, 0.60, 0.012, steel)
    k.box(dx + (dx < 0 ? 0.68 : -0.68), 0.52, 0.77, 0.04, 0.30, 0.05, chrome)
  }

  // Thick stainless countertop + hygienic rear upstand.
  k.box(0, 1.30, -0.08, 3.84, 0.12, 1.72, steelLight)
  k.box(0, 1.42, -0.88, 3.84, 0.20, 0.10, steel)

  // Left: steel utensil crock with wooden spoons.
  k.cyl(-1.42, 1.42, -0.34, 0.14, 0.30, steelDark, 0.14)
  k.box(-1.46, 1.66, -0.36, 0.05, 0.28, 0.05, oak, 0.14)
  k.box(-1.36, 1.66, -0.32, 0.05, 0.32, 0.05, birch, -0.12)

  // Center-left: thick wood cutting board + chef knife + fresh prep veggies.
  k.box(-0.36, 1.42, 0.08, 1.14, 0.07, 0.78, oak)
  k.flat(-0.36, 1.485, 0.08, 1.06, 0.01, 0.12, oakDark)
  k.flat(-0.18, 1.495, 0.16, 0.44, 0.018, 0.10, chrome, 0, 0, 0.35)
  k.box(0.08, 1.49, 0.06, 0.22, 0.045, 0.06, ironDark, 0, 0, 0.35)
  k.cyl(-0.68, 1.49, 0.00, 0.09, 0.09, appleRed, 0.08)
  k.cyl(-0.56, 1.49, -0.14, 0.07, 0.04, leaf, 0.07)
  k.cyl(-0.44, 1.49, -0.10, 0.07, 0.04, leafDark, 0.07)

  // Right: two-tier seasoning & spice jar rack.
  k.box(1.16, 1.42, -0.36, 0.96, 0.05, 0.42, ironDark)
  for (const rx of [0.72, 1.60]) {
    k.box(rx, 1.46, -0.36, 0.05, 0.56, 0.36, steelDark)
  }
  k.box(1.16, 1.76, -0.36, 0.92, 0.04, 0.36, ironDark)
  // Bottom tier: oil & vinegar bottles.
  k.cyl(0.92, 1.47, -0.36, 0.07, 0.24, leafDark, 0.05)
  k.cyl(1.14, 1.47, -0.36, 0.07, 0.22, walnutLight, 0.05)
  k.cyl(1.38, 1.47, -0.36, 0.075, 0.19, cream, 0.07)
  // Upper tier: colorful spice jars.
  const spiceColors = [brickRed, lemon, sage, pureWhite]
  for (let i = 0; i < spiceColors.length; i++) {
    const sx = 0.84 + i * 0.21
    k.cyl(sx, 1.80, -0.36, 0.065, 0.16, spiceColors[i], 0.065)
    k.cyl(sx, 1.96, -0.36, 0.06, 0.04, steel, 0.06)
  }
}

function kcMarbleIsland(k: Kit) {
  // French white-gold marble island + cantilevered bar + 2 bar stools (2×2: X,Z ∈ [-1.92, 1.92]).
  // Base plinth & ivory cabinet core (z ∈ [-1.52, 0.26]).
  k.box(0, 0, -0.63, 3.44, 0.16, 1.70, ivory)
  k.flat(0, 0.02, -0.63, 3.48, 0.04, 1.74, gold)
  k.box(0, 0.16, -0.63, 3.52, 1.18, 1.76, ivory)

  // Recessed molded paneling with gold trim on -X, +X, and -Z faces.
  for (const sx of [-1, 1]) {
    k.box(sx * 1.77, 0.28, -0.63, 0.04, 0.94, 1.42, cream)
    k.flat(sx * 1.795, 0.34, -0.63, 0.015, 0.82, 1.30, gold)
    k.flat(sx * 1.802, 0.38, -0.63, 0.014, 0.74, 1.20, ivory)
  }
  for (const bx of [-1.06, 0, 1.06]) {
    k.box(bx, 0.28, -1.52, 0.92, 0.68, 0.04, cream)
    k.flat(bx, 0.34, -1.545, 0.80, 0.56, 0.015, gold)
    k.flat(bx, 0.38, -1.552, 0.72, 0.48, 0.014, ivory)
    k.box(bx, 1.02, -1.52, 0.92, 0.22, 0.04, cream)
    k.box(bx, 1.11, -1.56, 0.24, 0.04, 0.04, gold)
  }
  // Decorative gold corbels supporting +Z cantilevered breakfast bar.
  for (const cx of [-1.42, 1.42]) {
    k.box(cx, 0.92, 0.46, 0.12, 0.42, 0.42, ivory)
    k.flat(cx, 0.98, 0.675, 0.14, 0.30, 0.02, gold)
  }

  // Thick white marble slab cantilevering over +Z (z ∈ [-1.54, 0.86]).
  k.box(0, 1.34, -0.34, 3.80, 0.14, 2.40, marble)
  k.flat(0, 1.345, -0.34, 3.82, 0.03, 2.42, gold)
  // Subtle marble veining strips.
  k.flat(-0.82, 1.478, -0.62, 1.10, 0.008, 0.04, marbleVein, 0, 0, 0.35)
  k.flat(0.74, 1.478, 0.08, 1.30, 0.008, 0.035, marbleGold, 0, 0, -0.28)
  k.flat(0.10, 1.478, -0.96, 0.90, 0.008, 0.03, marbleVein, 0, 0, -0.4)

  // Two high bar stools tucked along +Z cantilever.
  barStool(k, -0.92, 1.18)
  barStool(k, 0.92, 1.18)

  // Tabletop props: fruit bowl, ceramic pitcher + glasses, potted herb.
  fruitBowl(k, 0, 1.48, -0.44, pureWhite, gold)
  k.cyl(-1.14, 1.48, -0.50, 0.13, 0.34, ivory, 0.10)
  k.box(-1.28, 1.60, -0.50, 0.06, 0.18, 0.05, gold)
  k.cyl(-0.88, 1.48, -0.34, 0.06, 0.14, glass, 0.07)
  pottedHerb(k, 1.16, 1.48, -0.52, ivory)
}

function kcBakeryBench(k: Kit) {
  // Warm-wood bakery bench (2×1: X ∈ [-1.92, 1.92], Z ∈ [-0.94, 0.80]).
  for (const sx of [-1.74, 1.74]) {
    for (const sz of [-0.76, 0.62]) {
      k.box(sx, 0, sz, 0.16, 1.28, 0.16, oakDark)
    }
  }
  // Lower slatted shelf.
  k.box(0, 0.24, -0.07, 3.52, 0.08, 1.42, oak)
  // Upper apron & tool drawer on left.
  k.box(0, 1.08, -0.07, 3.50, 0.20, 1.44, oak)
  k.box(-0.86, 1.10, 0.66, 1.46, 0.16, 0.05, oakLight)
  k.cyl(-1.26, 1.18 - 0.025, 0.70, 0.04, 0.05, walnut, 0.04, 0, Math.PI / 2)
  k.cyl(-0.46, 1.18 - 0.025, 0.70, 0.04, 0.05, walnut, 0.04, 0, Math.PI / 2)

  // Under-bench right: baking sheet tray rack (x ∈ [0.20, 1.56]).
  for (const rx of [0.24, 1.52]) {
    k.box(rx, 0.32, -0.06, 0.06, 0.76, 1.18, steelDark)
  }
  for (let t = 0; t < 4; t++) {
    const ty = 0.42 + t * 0.17
    k.box(0.88, ty, -0.04, 1.20, 0.035, 1.12, steelLight)
    if (t >= 2) {
      for (const cx of [0.56, 0.88, 1.20]) {
        k.cyl(cx, ty + 0.035, 0.14, 0.09, 0.045, bread, 0.07)
      }
    }
  }

  // Under-bench left: woven baguette basket + baguettes + flour sack.
  k.box(-1.12, 0.32, 0.06, 0.84, 0.44, 0.84, oakLight)
  for (let i = 0; i < 3; i++) {
    k.flat(-1.12, 0.40 + i * 0.12, 0.485, 0.80, 0.05, 0.015, oakDark)
  }
  k.box(-1.12, 0.74, 0.06, 0.90, 0.06, 0.90, birch)
  for (const [bx, rz] of [[-1.30, 0.18], [-1.12, 0.04], [-0.94, -0.16]] as const) {
    k.cyl(bx, 0.56, 0.06, 0.09, 0.58, bread, 0.08, rz)
    k.flat(bx, 0.94, 0.14, 0.08, 0.025, 0.02, breadCrust, rz + 0.4)
  }
  // Flour sack beside basket.
  k.box(-0.34, 0.32, 0.02, 0.46, 0.52, 0.48, linen)
  k.cyl(-0.34, 0.84, 0.02, 0.12, 0.10, linen, 0.16)
  k.cyl(-0.34, 0.82, 0.02, 0.13, 0.03, brickRed, 0.13)

  // Warm wood workbench top + inset marble dough-rolling zone.
  k.box(0, 1.28, -0.07, 3.84, 0.12, 1.70, oakLight)
  k.box(-0.38, 1.40, 0.04, 1.66, 0.04, 1.24, marble)
  // Rolled dough + wooden rolling pin resting cleanly atop dough.
  k.cyl(-0.42, 1.44, 0.06, 0.34, 0.02, flour, 0.34)
  k.cyl(-0.36, 1.515 - 0.24, 0.22, 0.055, 0.48, oak, 0.055, Math.PI / 2)
  k.cyl(-0.68, 1.515 - 0.08, 0.22, 0.032, 0.16, oakDark, 0.032, Math.PI / 2)
  k.cyl(-0.04, 1.515 - 0.08, 0.22, 0.032, 0.16, oakDark, 0.032, Math.PI / 2)

  // Left back: flour & sugar canisters.
  k.cyl(-1.48, 1.40, -0.46, 0.15, 0.32, cream, 0.15)
  k.cyl(-1.48, 1.72, -0.46, 0.16, 0.05, oak, 0.16)
  k.cyl(-1.48, 1.77, -0.46, 0.045, 0.04, oakDark, 0.045)
  k.cyl(-1.14, 1.40, -0.56, 0.12, 0.24, ivory, 0.12)
  k.cyl(-1.14, 1.64, -0.56, 0.13, 0.04, oak, 0.13)

  // Right: rustic loaf on cutting board.
  k.box(1.18, 1.40, -0.02, 0.92, 0.05, 0.68, birch)
  k.box(1.18, 1.45, -0.02, 0.62, 0.24, 0.38, bread)
  for (const sx of [1.02, 1.18, 1.34]) {
    k.flat(sx, 1.69, -0.02, 0.04, 0.015, 0.26, breadCrust, 0, 0, 0.25)
  }
}

// ============================================================================
// Kitchen — Dining Tables & Chairs (5)
// ============================================================================

function kdOakFour(k: Kit) {
  // Warm oak 4-seat square dining table + 4 chairs (2×2: X,Z ∈ [-1.92, 1.92]).
  for (const sx of [-0.84, 0.84]) {
    for (const sz of [-0.84, 0.84]) {
      k.box(sx, 0, sz, 0.14, 1.24, 0.14, oakDark)
    }
  }
  k.box(0, 1.10, 0, 1.76, 0.14, 1.76, oakDark)
  k.box(0, 1.24, 0, 2.02, 0.11, 2.02, oak)
  k.flat(0, 1.35, 0, 0.52, 0.012, 1.84, linen)

  // Four surrounding oak chairs facing the table center.
  oakChair(k, 0, 1.30, Math.PI)
  oakChair(k, 0, -1.30, 0)
  oakChair(k, 1.30, 0, -Math.PI / 2)
  oakChair(k, -1.30, 0, Math.PI / 2)

  // Center flower vase & 4 dinner place settings.
  flowerVase(k, 0, 1.36, 0, sage, [coralLight, lemon, pureWhite])
  plateSetting(k, 0, 1.36, 0.66, Math.PI, ivory)
  plateSetting(k, 0, 1.36, -0.66, 0, ivory)
  plateSetting(k, 0.66, 1.36, 0, -Math.PI / 2, ivory)
  plateSetting(k, -0.66, 1.36, 0, Math.PI / 2, ivory)
}

function kdRoundCafe(k: Kit) {
  // White round cafe table + tea service + 4 curved bistro chairs (2×2).
  k.box(0, 0, 0, 1.02, 0.10, 0.16, pureWhite)
  k.box(0, 0, 0, 0.16, 0.10, 1.02, pureWhite)
  k.cyl(0, 0.08, 0, 0.34, 0.12, pureWhite, 0.22)
  k.cyl(0, 0.20, 0, 0.15, 0.98, pureWhite, 0.13)
  k.cyl(0, 1.16, 0, 0.32, 0.08, ivory, 0.42)
  k.cyl(0, 1.24, 0, 1.08, 0.10, pureWhite, 1.08)
  k.cyl(0, 1.33, 0, 1.00, 0.018, cream, 1.00)

  // 4 bistro chairs placed neatly at the four diagonals.
  const d = 0.94
  cafeChair(k, d, d, -Math.PI * 0.75)
  cafeChair(k, -d, d, Math.PI * 0.75)
  cafeChair(k, d, -d, -Math.PI * 0.25)
  cafeChair(k, -d, -d, Math.PI * 0.25)

  // Tea service: mint teapot, sugar pot, pastry dish, 4 cups & saucers.
  k.cyl(0, 1.35, -0.04, 0.18, 0.22, mint, 0.14)
  k.cyl(0, 1.56, -0.04, 0.10, 0.05, mintDark, 0.06)
  k.cyl(0, 1.61, -0.04, 0.035, 0.035, pureWhite, 0.035)
  k.box(0.20, 1.44, -0.04, 0.12, 0.05, 0.05, mint, 0.55)
  k.box(-0.20, 1.42, -0.04, 0.06, 0.14, 0.05, mint)
  // Small cake/pastry plate.
  k.cyl(0.24, 1.35, 0.28, 0.16, 0.025, pureWhite, 0.16)
  k.box(0.24, 1.375, 0.28, 0.14, 0.09, 0.10, bread, 0, 0, 0.3)

  for (const [cx, cz] of [[0.50, 0.50], [-0.50, 0.50], [0.50, -0.50], [-0.50, -0.50]] as const) {
    k.cyl(cx, 1.35, cz, 0.12, 0.02, pureWhite, 0.12)
    k.cyl(cx, 1.37, cz, 0.07, 0.09, ivory, 0.08)
    k.cyl(cx, 1.45, cz, 0.06, 0.015, coffee, 0.06)
  }
}

function kdLongFarm(k: Kit) {
  // Long rustic farmhouse dining table + 2 benches + 2 end armchairs (3×2: X ∈ [-2.94, 2.94], Z ∈ [-1.94, 1.94]).
  // Trestle legs & stretcher beam.
  for (const tx of [-1.46, 1.46]) {
    k.box(tx, 0, 0, 0.20, 0.14, 1.48, walnut)
    k.box(tx, 0.14, -0.44, 0.18, 1.10, 0.18, walnut)
    k.box(tx, 0.14, 0.44, 0.18, 1.10, 0.18, walnut)
    k.box(tx, 1.10, 0, 0.20, 0.14, 1.54, walnut)
  }
  k.box(0, 0.36, 0, 3.24, 0.12, 0.14, walnutDark)

  // Planked oak farmhouse top.
  k.box(0, 1.24, -0.60, 3.74, 0.12, 0.58, oak)
  k.box(0, 1.24, 0, 3.74, 0.12, 0.58, oakLight)
  k.box(0, 1.24, 0.60, 3.74, 0.12, 0.58, oak)
  for (const ex of [-1.97, 1.97]) {
    k.box(ex, 1.24, 0, 0.22, 0.12, 1.82, oakDark)
  }

  // Two long side benches along +Z and -Z.
  for (const bz of [-1.36, 1.36]) {
    k.box(0, 0.72, bz, 3.48, 0.09, 0.58, oak)
    for (const bx of [-1.34, 1.34]) {
      k.box(bx, 0, bz, 0.14, 0.72, 0.48, oakDark)
    }
    k.box(0, 0.24, bz, 2.74, 0.07, 0.10, walnut)
  }

  // Two captain's armchairs at -X and +X ends.
  oakChair(k, -2.30, 0, Math.PI / 2, true)
  oakChair(k, 2.30, 0, -Math.PI / 2, true)

  // Table runner, wicker fruit basket, pitcher & bread board.
  k.flat(0, 1.36, 0, 3.56, 0.018, 0.52, linen)
  k.flat(0, 1.372, 0, 3.56, 0.008, 0.10, sage)
  fruitBowl(k, 0, 1.37, 0, oakLight, oakDark)
  k.cyl(-1.05, 1.37, 0, 0.13, 0.34, cream, 0.10)
  k.box(-1.20, 1.50, 0, 0.05, 0.16, 0.05, cream)
  k.box(1.06, 1.37, 0, 0.64, 0.04, 0.40, birch)
  k.box(1.06, 1.41, 0, 0.42, 0.18, 0.24, bread)

  for (const px of [-0.95, 0.95]) {
    plateSetting(k, px, 1.36, 0.62, Math.PI, cream)
    plateSetting(k, px, 1.36, -0.62, 0, cream)
  }
}

function kdFrenchWhite(k: Kit) {
  // Ivory-white carved French dining table + gold-trimmed legs + 4 French chairs + candelabra (2×2).
  for (const sx of [-0.84, 0.84]) {
    for (const sz of [-0.84, 0.84]) {
      k.cyl(sx, 0, sz, 0.05, 0.12, gold, 0.055)
      k.cyl(sx, 0.12, sz, 0.06, 1.00, ivory, 0.075)
      k.cyl(sx, 1.04, sz, 0.085, 0.06, gold, 0.085)
    }
  }
  k.box(0, 1.08, 0, 1.76, 0.16, 1.76, ivory)
  k.flat(0, 1.14, 0, 1.80, 0.035, 1.80, gold)
  k.box(0, 1.24, 0, 2.04, 0.11, 2.04, ivory)
  k.flat(0, 1.245, 0, 2.07, 0.03, 2.07, gold)

  // Four French upholstered chairs.
  frenchChair(k, 0, 1.28, Math.PI, blush)
  frenchChair(k, 0, -1.28, 0, blush)
  frenchChair(k, 1.28, 0, -Math.PI / 2, blush)
  frenchChair(k, -1.28, 0, Math.PI / 2, blush)

  // Ornate 3-branch brass candelabra in center.
  k.cyl(0, 1.35, 0, 0.16, 0.05, gold, 0.11)
  k.cyl(0, 1.40, 0, 0.045, 0.34, gold, 0.04)
  k.box(0, 1.62, 0, 0.44, 0.04, 0.04, gold)
  for (const cx of [-0.20, 0, 0.20]) {
    const cy = cx === 0 ? 1.74 : 1.66
    k.cyl(cx, cy, 0, 0.055, 0.03, gold, 0.065)
    k.cyl(cx, cy + 0.03, 0, 0.032, 0.24, cream, 0.03)
    k.cyl(cx, cy + 0.27, 0, 0.028, 0.06, lemon, 0.01)
  }

  plateSetting(k, 0, 1.35, 0.68, Math.PI, gold, blush)
  plateSetting(k, 0, 1.35, -0.68, 0, gold, blush)
  plateSetting(k, 0.68, 1.35, 0, -Math.PI / 2, gold, blush)
  plateSetting(k, -0.68, 1.35, 0, Math.PI / 2, gold, blush)
}

function kdBanquetMarble(k: Kit) {
  // Rectangular white-gold marble banquet table + 6 velvet high-back chairs (3×2: X ∈ [-2.94, 2.94], Z ∈ [-1.94, 1.94]).
  for (const px of [-1.26, 1.26]) {
    k.box(px, 0, 0, 0.72, 0.14, 1.18, marble)
    k.flat(px, 0.02, 0, 0.75, 0.035, 1.21, gold)
    for (const pz of [-0.30, 0.30]) {
      k.cyl(px, 0.14, pz, 0.13, 0.06, gold, 0.12)
      k.cyl(px, 0.20, pz, 0.11, 0.96, ivory, 0.11)
      k.cyl(px, 1.16, pz, 0.13, 0.06, gold, 0.14)
    }
  }
  k.box(0, 0.24, 0, 2.52, 0.08, 0.12, gold)
  k.box(0, 1.22, 0, 4.14, 0.14, 1.86, marble)
  k.flat(0, 1.225, 0, 4.18, 0.035, 1.90, gold)
  // Marble veining accents.
  k.flat(-1.10, 1.358, -0.22, 1.40, 0.008, 0.035, marbleGold, 0, 0, 0.22)
  k.flat(1.05, 1.358, 0.24, 1.50, 0.008, 0.035, marbleVein, 0, 0, -0.25)

  // Six burgundy velvet high-back banquet chairs.
  velvetBanquetChair(k, -1.04, 1.28, Math.PI)
  velvetBanquetChair(k, 1.04, 1.28, Math.PI)
  velvetBanquetChair(k, -1.04, -1.28, 0)
  velvetBanquetChair(k, 1.04, -1.28, 0)
  velvetBanquetChair(k, -2.30, 0, Math.PI / 2)
  velvetBanquetChair(k, 2.30, 0, -Math.PI / 2)

  // Grand floral centerpiece + twin gold candlesticks.
  k.box(0, 1.36, 0, 1.32, 0.08, 0.40, gold)
  k.box(0, 1.42, 0, 1.20, 0.14, 0.34, leafDark)
  for (let i = -2; i <= 2; i++) {
    const fx = i * 0.24
    const fh = 0.16 - Math.abs(i) * 0.025
    k.box(fx, 1.50, (i % 2) * 0.06, 0.20, fh, 0.20, i % 2 ? leaf : leafDark, 0, 0, i * 0.2)
    k.cyl(fx, 1.54 + fh, (i % 2) * 0.05, 0.085, 0.08, i === 0 ? blush : i % 2 ? pureWhite : champagne, 0.08)
  }
  for (const cx of [-0.94, 0.94]) {
    k.cyl(cx, 1.36, 0, 0.09, 0.04, gold, 0.06)
    k.cyl(cx, 1.40, 0, 0.032, 0.24, gold, 0.03)
    k.cyl(cx, 1.64, 0, 0.035, 0.22, cream, 0.032)
    k.cyl(cx, 1.86, 0, 0.026, 0.05, lemon, 0.01)
  }

  for (const px of [-1.04, 1.04]) {
    plateSetting(k, px, 1.36, 0.62, Math.PI, gold, champagne)
    plateSetting(k, px, 1.36, -0.62, 0, gold, champagne)
  }
  plateSetting(k, -1.68, 1.36, 0, Math.PI / 2, gold, champagne)
  plateSetting(k, 1.68, 1.36, 0, -Math.PI / 2, gold, champagne)
}

// ============================================================================
// Kitchen — Refrigerators & Appliances (5)
// ============================================================================

function kaMintFridge(k: Kit) {
  // Retro rounded mint-green refrigerator + chrome handles + breadbox (1×1: X,Z ∈ [-0.92, 0.92]).
  for (const sx of [-0.62, 0.62]) {
    for (const sz of [-0.66, 0.48]) {
      k.cyl(sx, 0, sz, 0.08, 0.12, chrome, 0.09)
    }
  }
  // Retro rounded body.
  k.box(0, 0.12, -0.10, 1.62, 2.74, 1.52, mint)
  k.box(0, 2.84, -0.10, 1.56, 0.12, 1.48, mint)
  // Upper freezer door & lower fridge door.
  k.box(0, 1.94, 0.68, 1.50, 0.86, 0.14, mint)
  k.box(0, 0.20, 0.68, 1.50, 1.68, 0.14, mint)
  k.flat(0, 1.89, 0.66, 1.48, 0.04, 0.12, ironDark)

  // Chrome retro emblem & curved chrome handles.
  k.box(0, 2.54, 0.76, 0.44, 0.07, 0.03, chrome)
  for (const [hy, hh] of [[2.06, 0.34], [1.34, 0.44]] as const) {
    k.box(0.50, hy, 0.84, 0.07, hh, 0.06, chrome)
    k.box(0.50, hy + 0.02, 0.78, 0.06, 0.05, 0.10, chrome)
    k.box(0.50, hy + hh - 0.07, 0.78, 0.06, 0.05, 0.10, chrome)
  }
  // Cute fridge memo note & colorful magnets.
  k.flat(-0.34, 1.38, 0.755, 0.24, 0.28, 0.012, cream, 0.06)
  k.cyl(-0.34, 1.63 - 0.01, 0.765, 0.035, 0.02, coral, 0.035, 0, Math.PI / 2)
  k.cyl(-0.14, 1.18 - 0.01, 0.765, 0.035, 0.02, lemon, 0.035, 0, Math.PI / 2)

  // Top decorative retro breadbox & mini succulent (clear of rear studs at z = -0.5).
  k.box(-0.22, 2.96, 0.16, 0.82, 0.36, 0.54, cream)
  k.box(-0.22, 3.28, 0.16, 0.74, 0.08, 0.46, oakLight)
  k.box(-0.22, 3.08, 0.44, 0.26, 0.04, 0.04, chrome)
  pottedHerb(k, 0.44, 2.96, 0.18, mintDark)
}

function kaDoubleFridge(k: Kit) {
  // Side-by-side silver-gray double fridge + ice dispenser + overhead cabinet (2×1: X ∈ [-1.90, 1.90], Z ∈ [-0.94, 0.84]).
  k.box(0, 0, -0.10, 3.56, 0.14, 1.54, ironDark)
  k.box(0, 0.14, -0.10, 3.64, 2.64, 1.54, steelDark)

  // Left & right brushed silver doors.
  k.box(-0.91, 0.16, 0.69, 1.74, 2.58, 0.14, steel)
  k.box(0.91, 0.16, 0.69, 1.74, 2.58, 0.14, steel)
  k.flat(-0.91, 0.22, 0.762, 1.62, 2.46, 0.012, steelLight)
  k.flat(0.91, 0.22, 0.762, 1.62, 2.46, 0.012, steelLight)

  // Built-in ice & water dispenser panel on left door.
  k.box(-0.94, 1.28, 0.75, 0.64, 0.76, 0.06, ironDark)
  k.box(-0.94, 1.32, 0.78, 0.52, 0.04, 0.08, steel)
  k.box(-1.05, 1.46, 0.78, 0.14, 0.28, 0.03, steelDark)
  k.box(-0.83, 1.46, 0.78, 0.14, 0.28, 0.03, steelDark)
  k.flat(-0.94, 1.88, 0.785, 0.44, 0.10, 0.015, waterBlue)

  // Long vertical chrome bar handles flanking the center seam.
  for (const hx of [-0.14, 0.14]) {
    k.box(hx, 0.84, 0.84, 0.06, 1.44, 0.05, chrome)
    k.box(hx, 0.90, 0.78, 0.05, 0.06, 0.10, chrome)
    k.box(hx, 2.16, 0.78, 0.05, 0.06, 0.10, chrome)
  }

  // Integrated overhead storage top cabinet (y = 2.80..3.46).
  k.box(0, 2.80, -0.09, 3.66, 0.66, 1.60, ivory)
  for (const dx of [-0.90, 0.90]) {
    k.box(dx, 2.84, 0.72, 1.72, 0.56, 0.05, cream)
    k.box(dx, 2.94, 0.77, 0.44, 0.04, 0.04, chrome)
  }
}

function kaCoffeeBar(k: Kit) {
  // Warm-wood coffee bar + copper espresso machine + grinder + stacked cups (1×1).
  for (const sx of [-0.76, 0.76]) {
    for (const sz of [-0.74, 0.58]) {
      k.box(sx, 0, sz, 0.12, 0.18, 0.12, walnut)
    }
  }
  k.box(0, 0.18, -0.08, 1.78, 1.08, 1.58, oak)
  // Lower double doors + upper pod drawer.
  for (const dx of [-0.42, 0.42]) {
    k.box(dx, 0.24, 0.72, 0.78, 0.70, 0.05, oakLight)
    k.cyl(dx + (dx < 0 ? 0.26 : -0.26), 0.62 - 0.025, 0.77, 0.038, 0.05, brass, 0.038, 0, Math.PI / 2)
  }
  k.box(0, 0.98, 0.72, 1.64, 0.22, 0.05, walnutLight)
  k.box(0, 1.07, 0.77, 0.34, 0.04, 0.04, brass)

  // Countertop & raised wooden back shelf.
  k.box(0, 1.26, -0.05, 1.86, 0.10, 1.74, cream)
  k.box(0, 1.36, -0.84, 1.80, 0.84, 0.12, oakDark)
  k.box(0, 1.98, -0.68, 1.76, 0.07, 0.26, oakLight)
  k.cyl(-0.52, 2.05, -0.68, 0.09, 0.18, walnut, 0.09)
  k.cyl(-0.52, 2.23, -0.68, 0.095, 0.04, brass, 0.095)
  k.cyl(0.24, 2.05, -0.68, 0.07, 0.11, pureWhite, 0.075)
  k.cyl(0.50, 2.05, -0.68, 0.07, 0.11, mint, 0.075)

  // Copper Italian espresso machine on left-center.
  k.box(-0.34, 1.36, -0.18, 0.72, 0.08, 0.76, steelDark)
  k.box(-0.34, 1.44, -0.32, 0.70, 0.64, 0.46, copper)
  k.box(-0.34, 2.08, -0.32, 0.66, 0.06, 0.42, brass)
  k.box(-0.34, 1.74, -0.02, 0.56, 0.28, 0.24, copperLight)
  // Chrome group head + portafilter handle + tiny cup.
  k.cyl(-0.34, 1.66, 0.04, 0.10, 0.10, chrome, 0.10)
  k.box(-0.34, 1.67, 0.26, 0.055, 0.05, 0.28, walnutDark)
  k.cyl(-0.34, 1.44, 0.04, 0.065, 0.10, pureWhite, 0.075)
  k.cyl(-0.58, 1.54, 0.04, 0.022, 0.22, chrome, 0.022)

  // Coffee grinder on right-back.
  k.box(0.46, 1.36, -0.30, 0.36, 0.34, 0.36, iron)
  k.cyl(0.46, 1.70, -0.30, 0.10, 0.22, glass, 0.18)
  k.cyl(0.46, 1.72, -0.30, 0.09, 0.10, coffee, 0.12)
  k.cyl(0.46, 1.92, -0.30, 0.19, 0.04, ironDark, 0.19)

  // Stacked white porcelain cups & saucers on front-center + tamper on front-left.
  k.cyl(0.06, 1.36, 0.44, 0.13, 0.025, pureWhite, 0.13)
  k.cyl(0.06, 1.385, 0.44, 0.08, 0.11, pureWhite, 0.09)
  k.cyl(0.06, 1.495, 0.44, 0.115, 0.02, pureWhite, 0.115)
  k.cyl(0.06, 1.515, 0.44, 0.075, 0.10, pureWhite, 0.085)
  k.cyl(-0.56, 1.36, 0.48, 0.065, 0.11, copper, 0.045)
}

function kaOvenTower(k: Kit) {
  // Tall built-in double-oven cabinet tower (1×1: X,Z ∈ [-0.92, 0.92]).
  k.box(0, 0, -0.10, 1.76, 0.16, 1.52, oakDark)
  k.box(0, 0.16, -0.09, 1.82, 3.16, 1.60, ivory)

  // Bottom storage drawer.
  k.box(0, 0.20, 0.72, 1.66, 0.60, 0.05, cream)
  k.box(0, 0.62, 0.77, 0.72, 0.04, 0.05, chrome)

  // Two stacked built-in ovens (lower y=0.86, upper y=1.78).
  for (const [oy, foodColor] of [[0.86, copper], [1.78, bread]] as const) {
    k.box(0, oy, 0.71, 1.64, 0.84, 0.06, ironDark)
    // Interior oven cavity glimpsed through glass door.
    k.box(0, oy + 0.10, 0.74, 1.34, 0.50, 0.04, glassDark)
    k.flat(0, oy + 0.24, 0.762, 1.24, 0.02, 0.01, steel)
    k.flat(0, oy + 0.26, 0.762, 0.46, 0.14, 0.012, foodColor)
    k.flat(0.28, oy + 0.22, 0.768, 0.07, 0.34, 0.01, glint, -0.45)
    // Horizontal chrome oven handle.
    k.box(0, oy + 0.63, 0.82, 1.24, 0.045, 0.045, chrome)
    k.box(-0.52, oy + 0.63, 0.77, 0.04, 0.04, 0.08, chrome)
    k.box(0.52, oy + 0.63, 0.77, 0.04, 0.04, 0.08, chrome)
    // Metallic rotary control knobs + digital clock on upper oven.
    k.box(0, oy + 0.71, 0.74, 1.56, 0.12, 0.03, steelDark)
    for (const kx of [-0.56, -0.34, 0.34, 0.56]) {
      k.cyl(kx, oy + 0.77 - 0.025, 0.78, 0.04, 0.05, chrome, 0.04, 0, Math.PI / 2)
    }
    k.flat(0, oy + 0.74, 0.765, 0.30, 0.06, 0.012, waterBlue)
  }

  // Top storage cabinet & crown trim.
  k.box(0, 2.70, 0.72, 1.66, 0.56, 0.05, cream)
  k.box(0, 2.82, 0.77, 0.72, 0.04, 0.05, chrome)
  k.box(0, 3.32, -0.07, 1.88, 0.08, 1.68, ivory)
}

function kaWaterStation(k: Kit) {
  // Pure-water dispenser + translucent blue jug + drip tray + side cup cabinet (1×1).
  k.box(0, 0, -0.08, 1.76, 0.12, 1.54, steelDark)

  // Left: white & silver water dispenser column (x = -0.34).
  k.box(-0.34, 0.12, -0.08, 0.98, 1.76, 1.48, pureWhite)
  k.box(-0.34, 0.16, 0.67, 0.88, 0.96, 0.04, steelLight)
  for (let i = 0; i < 4; i++) {
    k.flat(-0.34, 0.30 + i * 0.10, 0.695, 0.66, 0.03, 0.012, steelDark)
  }
  // Recessed spigot alcove & drip tray.
  k.box(-0.34, 1.18, 0.64, 0.80, 0.56, 0.12, ironDark)
  k.box(-0.34, 1.16, 0.74, 0.80, 0.07, 0.20, steel)
  k.box(-0.52, 1.58, 0.70, 0.09, 0.09, 0.10, appleRed)
  k.box(-0.16, 1.58, 0.70, 0.09, 0.09, 0.10, waterBlue)
  k.cyl(-0.34, 1.23, 0.74, 0.075, 0.16, glass, 0.09)
  // Top collar & clear-blue 5-gallon water jug.
  k.cyl(-0.34, 1.88, -0.06, 0.36, 0.08, steel, 0.34)
  k.cyl(-0.34, 1.96, -0.06, 0.34, 0.56, waterBlue, 0.34)
  k.cyl(-0.34, 2.52, -0.06, 0.34, 0.24, waterLight, 0.32)
  k.cyl(-0.34, 2.76, -0.06, 0.30, 0.06, waterLight, 0.24)
  for (const ry of [2.14, 2.38]) {
    k.cyl(-0.34, ry, -0.06, 0.355, 0.03, waterLight, 0.355)
  }
  k.flat(-0.16, 2.08, 0.285, 0.05, 0.54, 0.014, glint)

  // Right: side cup-holder & storage cabinet (x = +0.50).
  k.box(0.50, 0.12, -0.08, 0.66, 1.60, 1.46, oakLight)
  k.box(0.50, 0.18, 0.66, 0.56, 0.92, 0.04, oak)
  k.cyl(0.32, 0.66 - 0.02, 0.70, 0.035, 0.04, chrome, 0.035, 0, Math.PI / 2)
  // Upper open cup cubby & stacked paper cups.
  k.box(0.50, 1.18, 0.16, 0.54, 0.44, 0.98, cream)
  k.cyl(0.50, 1.20, 0.32, 0.11, 0.34, pureWhite, 0.12)
  // Top carafe & tumblers (placed forward so rear stud at (0.5, -0.5) stays clear).
  k.cyl(0.48, 1.72, 0.08, 0.11, 0.28, glass, 0.08)
  k.cyl(0.52, 1.72, 0.42, 0.07, 0.14, mint, 0.08)
}

// ============================================================================
// Bedroom — Beds (5)
// ============================================================================

function bbOakSingle(k: Kit) {
  // Oak single bed with headboard at -Z, white/blue plaid quilt & pillow (1×2: X ∈ [-0.94, 0.94], Z ∈ [-1.95, 1.88]).
  for (const sx of [-0.82, 0.82]) {
    k.box(sx, 0, -1.84, 0.14, 1.88, 0.14, oakDark)
    k.box(sx, 0, 1.76, 0.14, 1.08, 0.14, oakDark)
    k.cyl(sx, 1.88, -1.84, 0.08, 0.08, oak, 0.06)
    k.cyl(sx, 1.08, 1.76, 0.08, 0.07, oak, 0.06)
    k.box(sx, 0.30, -0.04, 0.10, 0.28, 3.52, oak)
  }
  // Slatted headboard (-Z) and footboard (+Z).
  k.box(0, 1.62, -1.84, 1.62, 0.14, 0.10, oak)
  k.box(0, 0.52, -1.84, 1.62, 0.14, 0.10, oak)
  for (let i = -2; i <= 2; i++) {
    k.box(i * 0.30, 0.66, -1.84, 0.12, 0.96, 0.07, oakLight)
  }
  k.box(0, 0.30, 1.76, 1.62, 0.66, 0.10, oak)

  // Mattress & white sheet fold.
  k.box(0, 0.52, -0.04, 1.56, 0.36, 3.46, pureWhite)
  k.box(0, 0.88, -0.80, 1.58, 0.05, 0.38, pureWhite)

  // White-and-blue plaid duvet draped slightly over sides.
  k.box(0, 0.88, 0.52, 1.62, 0.08, 2.34, pureWhite)
  k.box(-0.80, 0.64, 0.52, 0.06, 0.30, 2.32, pureWhite)
  k.box(0.80, 0.64, 0.52, 0.06, 0.30, 2.32, pureWhite)
  // Blue gingham plaid pattern on top.
  for (const px of [-0.56, -0.18, 0.18, 0.56]) {
    k.flat(px, 0.962, 0.52, 0.14, 0.01, 2.30, skyBlue)
  }
  for (const pz of [-0.40, 0.06, 0.52, 0.98, 1.44]) {
    k.flat(0, 0.966, pz, 1.58, 0.01, 0.14, skyBlue)
    for (const px of [-0.56, -0.18, 0.18, 0.56]) {
      k.flat(px, 0.972, pz, 0.14, 0.01, 0.14, navy)
    }
  }

  // Fluffy pillow propped against headboard.
  k.box(0, 0.88, -1.36, 1.18, 0.24, 0.62, pureWhite, 0, 0.12)
  k.flat(0, 1.00, -1.36, 1.20, 0.03, 0.64, skyBlue, 0, 0.12)
}

function bbCozyDouble(k: Kit) {
  // Warm natural-wood double bed + apricot upholstered headboard + twin pillows + coral duvet (2×2).
  for (const sx of [-1.72, 1.72]) {
    for (const sz of [-1.78, 1.72]) {
      k.cyl(sx, 0, sz, 0.08, 0.22, oakDark, 0.10)
    }
  }
  k.box(0, 0.22, -0.02, 3.68, 0.34, 3.74, oak)

  // Warm-apricot padded headboard framed in natural oak (-Z).
  k.box(0, 0.56, -1.82, 3.68, 1.48, 0.20, oak)
  for (const px of [-1.14, 0, 1.14]) {
    k.box(px, 0.64, -1.72, 1.08, 1.30, 0.14, peach)
    k.cyl(px, 1.30 - 0.01, -1.64, 0.04, 0.02, cream, 0.04, 0, Math.PI / 2)
  }

  // Thick cream mattress.
  k.box(0, 0.54, 0.06, 3.44, 0.38, 3.44, cream)

  // Coral-pink duvet with turned-back cream top cuff and knit throw blanket.
  k.box(0, 0.92, 0.56, 3.62, 0.12, 2.46, coral)
  for (const sx of [-1.78, 1.78]) {
    k.box(sx, 0.62, 0.56, 0.08, 0.40, 2.42, coral)
  }
  k.box(0, 0.62, 1.78, 3.60, 0.40, 0.08, coral)
  // Turned-back cream cuff.
  k.box(0, 0.96, -0.52, 3.64, 0.12, 0.38, cream)
  // Cozy woven throw folded across foot.
  k.box(0, 1.04, 1.40, 3.64, 0.06, 0.56, linen)

  // Twin plump white pillows + coral accent pillow.
  for (const px of [-0.82, 0.82]) {
    k.box(px, 0.92, -1.24, 1.24, 0.26, 0.64, pureWhite, 0, 0.14)
  }
  k.box(0, 0.94, -0.92, 0.72, 0.22, 0.32, coralLight, 0, 0.22)
}

function bbFrenchIron(k: Kit) {
  // French ornate dark wrought-iron double bed + arched head/footboard + cream lace bedding (2×2).
  // Corner iron posts & brass ball finials.
  for (const sx of [-1.76, 1.76]) {
    k.cyl(sx, 0, -1.82, 0.075, 2.24, iron, 0.075)
    k.cyl(sx, 2.24, -1.82, 0.11, 0.16, brass, 0.10)
    k.cyl(sx, 0, 1.78, 0.075, 1.38, iron, 0.075)
    k.cyl(sx, 1.38, 1.78, 0.10, 0.14, brass, 0.09)
    k.box(sx, 0.36, -0.02, 0.09, 0.14, 3.56, iron)
  }
  // Arched iron headboard (-Z).
  k.box(0, 0.56, -1.82, 3.48, 0.08, 0.08, iron)
  k.box(0, 2.12, -1.82, 3.48, 0.08, 0.08, iron)
  k.box(0, 2.22, -1.82, 2.40, 0.09, 0.08, iron)
  k.box(0, 2.32, -1.82, 1.28, 0.09, 0.08, iron)
  for (let i = -3; i <= 3; i++) {
    const h = i === 0 ? 1.74 : Math.abs(i) === 1 ? 1.68 : 1.56
    k.cyl(i * 0.44, 0.60, -1.82, 0.032, h, iron, 0.032)
    k.cyl(i * 0.44, 1.50, -1.82, 0.055, 0.06, brass, 0.055)
  }
  k.cyl(0, 1.88, -1.82, 0.16, 0.06, brass, 0.16, 0, Math.PI / 2)

  // Arched iron footboard (+Z).
  k.box(0, 0.44, 1.78, 3.48, 0.08, 0.08, iron)
  k.box(0, 1.30, 1.78, 3.48, 0.08, 0.08, iron)
  k.box(0, 1.40, 1.78, 1.80, 0.08, 0.08, iron)
  for (let i = -3; i <= 3; i++) {
    k.cyl(i * 0.44, 0.48, 1.78, 0.03, 0.84, iron, 0.03)
  }

  // Mattress + ruffled cream lace bedskirt.
  k.box(0, 0.48, -0.02, 3.38, 0.42, 3.44, ivory)
  for (const sx of [-1.70, 1.70]) {
    k.box(sx, 0.16, -0.02, 0.05, 0.34, 3.42, pureWhite)
  }
  k.box(0, 0.16, 1.68, 3.38, 0.34, 0.05, pureWhite)

  // Creamy-white lace duvet + delicate lace bands + blush accent throw.
  k.box(0, 0.90, 0.52, 3.44, 0.12, 2.38, cream)
  for (const lz of [-0.52, 0.46, 1.52]) {
    k.flat(0, 1.022, lz, 3.40, 0.015, 0.12, pureWhite)
  }
  k.box(0, 1.02, 1.32, 3.44, 0.05, 0.42, blush)

  // Lace-trimmed pillows + round decorative bolsters resting on mattress top (y = 0.90).
  for (const px of [-0.80, 0.80]) {
    k.box(px, 0.90, -1.26, 1.20, 0.25, 0.62, pureWhite, 0, 0.14)
    k.flat(px, 1.03, -1.26, 1.24, 0.025, 0.66, cream, 0, 0.14)
  }
  k.cyl(-0.46, 1.04 - 0.27, -0.88, 0.14, 0.54, blush, 0.14, Math.PI / 2)
  k.cyl(0.46, 1.04 - 0.27, -0.88, 0.14, 0.54, champagne, 0.14, Math.PI / 2)
}

function bbCanopyGrand(k: Kit) {
  // Grand 4-poster carved wood canopy bed + sheer light-gold drapes + foot bench (2×3: X ∈ [-1.92, 1.92], Z ∈ [-2.94, 2.90]).
  // Bed spans z ∈ [-2.88, 1.56]; foot bench sits at z = 2.36.
  const backZ = -2.76
  const frontZ = 1.44
  for (const sx of [-1.76, 1.76]) {
    for (const sz of [backZ, frontZ]) {
      k.box(sx, 0, sz, 0.22, 0.46, 0.22, walnutDark)
      k.cyl(sx, 0.46, sz, 0.095, 3.08, walnut, 0.085)
      k.cyl(sx, 1.56, sz, 0.12, 0.08, gold, 0.12)
      k.box(sx, 3.52, sz, 0.24, 0.26, 0.24, walnutDark)
      k.cyl(sx, 3.78, sz, 0.09, 0.12, gold, 0.04)
    }
  }

  // Canopy top beams & swagged sheer champagne valances.
  k.box(0, 3.54, backZ, 3.68, 0.18, 0.18, walnut)
  k.box(0, 3.54, frontZ, 3.68, 0.18, 0.18, walnut)
  k.box(-1.76, 3.54, (backZ + frontZ) / 2, 0.18, 0.18, 4.32, walnut)
  k.box(1.76, 3.54, (backZ + frontZ) / 2, 0.18, 0.18, 4.32, walnut)
  k.flat(0, 3.66, frontZ + 0.095, 3.56, 0.04, 0.02, gold)
  k.box(0, 3.34, frontZ, 3.36, 0.20, 0.10, champagne)
  k.box(0, 3.34, backZ, 3.36, 0.20, 0.10, champagne)
  for (const sx of [-1.76, 1.76]) {
    k.box(sx, 3.34, (backZ + frontZ) / 2, 0.10, 0.20, 4.00, champagne)
  }

  // Tied-back corner sheer drapes hugging all four posts.
  for (const sx of [-1, 1]) {
    for (const sz of [backZ, frontZ]) {
      const dz = sz === backZ ? 0.16 : -0.16
      k.box(sx * 1.62, 1.72, sz + dz, 0.26, 1.66, 0.26, champagne)
      k.box(sx * 1.64, 0.56, sz + dz, 0.24, 1.12, 0.24, cream)
      k.box(sx * 1.62, 1.66, sz + dz, 0.30, 0.08, 0.30, gold)
    }
  }

  // Carved walnut headboard + gold arch molding.
  k.box(0, 0.56, backZ, 3.36, 1.74, 0.16, walnut)
  k.box(0, 0.72, backZ + 0.09, 2.96, 1.44, 0.05, champagne)
  k.flat(0, 0.78, backZ + 0.12, 2.80, 1.32, 0.015, gold)
  k.box(0, 2.30, backZ, 2.20, 0.18, 0.18, walnutDark)
  k.box(0, 2.46, backZ, 1.10, 0.14, 0.16, gold)

  // Bed box frame, plush mattress, royal duvet & layered pillows.
  k.box(0, 0.26, -0.66, 3.44, 0.36, 4.18, walnut)
  k.box(0, 0.58, -0.66, 3.32, 0.44, 4.02, ivory)
  k.box(0, 1.02, -0.02, 3.40, 0.14, 2.74, champagne)
  k.box(0, 1.06, -1.24, 3.42, 0.12, 0.44, ivory)
  k.box(0, 1.14, 0.88, 3.42, 0.06, 0.62, burgundy)
  for (const px of [-0.82, 0.82]) {
    k.box(px, 1.02, -2.14, 1.24, 0.28, 0.62, ivory, 0, 0.16)
    k.box(px * 0.72, 1.04, -1.78, 0.86, 0.24, 0.44, blush, 0, 0.22)
  }
  k.cyl(0, 1.14 - 0.38, -1.52, 0.12, 0.76, burgundy, 0.12, Math.PI / 2)

  // Upholstered foot-of-bed bench (z = 2.34, safely inside +2.90).
  for (const bx of [-1.22, 1.22]) {
    for (const bz of [2.02, 2.66]) {
      k.cyl(bx, 0, bz, 0.045, 0.12, gold, 0.05)
      k.cyl(bx, 0.12, bz, 0.055, 0.52, walnut, 0.065)
    }
  }
  k.box(0, 0.58, 2.34, 2.66, 0.10, 0.82, walnut)
  k.box(0, 0.68, 2.34, 2.60, 0.18, 0.78, ivory)
  for (const bx of [-1.20, 1.20]) {
    k.cyl(bx, 0.92 - 0.34, 2.34, 0.11, 0.68, champagne, 0.11, 0, Math.PI / 2)
  }
}

function bbTatamiLow(k: Kit) {
  // Japanese low tatami bed platform + grass-green woven mats + off-white futon + low wooden pillows (2×2).
  // Floating dark recessed plinth.
  k.box(0, 0, -0.03, 3.36, 0.10, 3.36, walnutDark)
  // Natural timber platform surround.
  k.box(0, 0.10, -0.03, 3.78, 0.24, 3.76, birch)
  // Minimalist slatted headboard (-Z) with small tea ledge.
  k.box(0, 0.34, -1.84, 3.74, 0.96, 0.14, oak)
  for (let i = 0; i < 4; i++) {
    k.flat(0, 0.44 + i * 0.22, -1.765, 3.58, 0.03, 0.015, oakDark)
  }
  k.box(0, 1.18, -1.72, 3.74, 0.08, 0.24, birch)
  // Tiny ceramic teacup & bonsai accent on headboard ledge.
  k.cyl(-1.32, 1.26, -1.72, 0.075, 0.11, sage, 0.085)
  k.box(1.30, 1.26, -1.72, 0.26, 0.10, 0.18, ironDark)
  k.cyl(1.30, 1.36, -1.72, 0.04, 0.14, walnut, 0.03)
  k.box(1.30, 1.46, -1.72, 0.24, 0.12, 0.18, leaf)

  // Woven grass-green tatami mats with dark cloth heri borders.
  k.box(0, 0.32, 0.04, 3.36, 0.12, 3.26, tatami)
  k.flat(0, 0.442, 0.04, 0.08, 0.01, 3.24, tatamiRim)
  k.flat(-1.64, 0.442, 0.04, 0.08, 0.01, 3.24, tatamiRim)
  k.flat(1.64, 0.442, 0.04, 0.08, 0.01, 3.24, tatamiRim)
  for (let i = -5; i <= 5; i++) {
    k.flat(0, 0.44, 0.04 + i * 0.28, 3.16, 0.008, 0.025, 0x8aa35b)
  }

  // Thick off-white futon mattress + soft quilted duvet.
  k.box(0, 0.44, 0.08, 2.86, 0.20, 2.98, ivory)
  k.box(0, 0.64, 0.48, 2.92, 0.14, 2.12, cream)
  k.box(0, 0.68, -0.46, 2.94, 0.12, 0.34, sage)

  // Two low Japanese wooden-base buckwheat pillows.
  for (const px of [-0.68, 0.68]) {
    k.box(px, 0.64, -1.10, 0.84, 0.07, 0.42, oakLight)
    k.box(px, 0.71, -1.10, 0.78, 0.13, 0.38, linen)
  }
}

// ============================================================================
// Bedroom — Wardrobes & Chests (5)
// ============================================================================

function bwOakDouble(k: Kit) {
  // Warm oak double-door wardrobe with two-tier doors, brass pulls & crown (2×1: X ∈ [-1.90, 1.90], Z ∈ [-0.94, 0.80]).
  k.box(0, 0, -0.09, 3.64, 0.22, 1.56, oakDark)
  k.box(0, 0.22, -0.09, 3.60, 2.96, 1.54, oak)

  // Lower tier double doors (y = 0.28..1.04) & upper tall doors (y = 1.10..3.10).
  for (const dx of [-0.86, 0.86]) {
    const inward = dx < 0 ? 1 : -1
    // Lower door.
    k.box(dx, 0.28, 0.69, 1.62, 0.76, 0.06, oakLight)
    k.box(dx, 0.38, 0.72, 1.36, 0.56, 0.03, oak)
    k.cyl(dx + inward * 0.60, 0.82 - 0.025, 0.76, 0.045, 0.05, brass, 0.045, 0, Math.PI / 2)
    // Upper tall door with two recessed panels.
    k.box(dx, 1.10, 0.69, 1.62, 2.00, 0.06, oakLight)
    k.box(dx, 1.22, 0.72, 1.36, 0.78, 0.03, oak)
    k.box(dx, 2.12, 0.72, 1.36, 0.84, 0.03, oak)
    k.box(dx + inward * 0.62, 1.64, 0.76, 0.05, 0.40, 0.05, brass)
  }

  // Stepped oak crown cornice.
  k.box(0, 3.18, -0.07, 3.74, 0.12, 1.68, oakDark)
  k.box(0, 3.30, -0.06, 3.80, 0.08, 1.74, oak)
}

function bwWhiteLouver(k: Kit) {
  // White-lacquered louvered-door wardrobe + light-wood base & round knobs (2×1).
  for (const sx of [-1.68, 1.68]) {
    for (const sz of [-0.74, 0.54]) {
      k.cyl(sx, 0, sz, 0.065, 0.22, oakLight, 0.085)
    }
  }
  k.box(0, 0.20, -0.10, 3.64, 0.10, 1.54, birch)
  k.box(0, 0.30, -0.10, 3.60, 2.92, 1.52, pureWhite)

  // Twin louvered doors with crisp horizontal louver slats.
  for (const dx of [-0.86, 0.86]) {
    const inward = dx < 0 ? 1 : -1
    k.box(dx, 0.36, 0.67, 1.62, 2.78, 0.05, pureWhite)
    // Lower louver bank.
    k.box(dx, 0.50, 0.70, 1.34, 1.04, 0.03, warmGray)
    for (let i = 0; i < 6; i++) {
      k.flat(dx, 0.56 + i * 0.16, 0.72, 1.30, 0.08, 0.025, pureWhite, 0, 0.25)
    }
    // Upper louver bank.
    k.box(dx, 1.76, 0.70, 1.34, 1.24, 0.03, warmGray)
    for (let i = 0; i < 7; i++) {
      k.flat(dx, 1.82 + i * 0.16, 0.72, 1.30, 0.08, 0.025, pureWhite, 0, 0.25)
    }
    // Round wooden door knob.
    k.cyl(dx + inward * 0.64, 1.64 - 0.03, 0.75, 0.06, 0.06, oakLight, 0.055, 0, Math.PI / 2)
  }

  k.box(0, 3.22, -0.08, 3.72, 0.12, 1.64, pureWhite)
}

function bwWalnutChest(k: Kit) {
  // Rich walnut 6-drawer chest (3 rows × 2 cols) + brass ring pulls + vase & frame on top (2×1).
  for (const sx of [-1.68, 1.68]) {
    for (const sz of [-0.74, 0.54]) {
      k.cyl(sx, 0, sz, 0.06, 0.22, walnutDark, 0.085)
    }
  }
  k.box(0, 0.22, -0.09, 3.60, 1.54, 1.54, walnut)

  // Six drawers (3 rows × 2 columns) with twin brass ring pulls.
  for (let row = 0; row < 3; row++) {
    const dy = 0.30 + row * 0.47
    for (const dx of [-0.86, 0.86]) {
      k.box(dx, dy, 0.69, 1.60, 0.41, 0.06, walnutLight)
      k.flat(dx, dy + 0.04, 0.722, 1.48, 0.33, 0.012, walnut)
      for (const px of [-0.36, 0.36]) {
        k.cyl(dx + px, dy + 0.21 - 0.015, 0.74, 0.05, 0.03, brass, 0.05, 0, Math.PI / 2)
        k.box(dx + px, dy + 0.14, 0.76, 0.09, 0.06, 0.025, gold)
      }
    }
  }

  // Beveled walnut top slab.
  k.box(0, 1.76, -0.06, 3.74, 0.10, 1.74, walnutDark)

  // Top decorations: ceramic flower vase, leaning gold photo frame & perfume bottle.
  flowerVase(k, -1.16, 1.86, -0.10, ivory, [skyBlue, pureWhite, lemon])
  // Leaning photo frame.
  k.box(0.46, 1.86, -0.22, 0.62, 0.74, 0.07, gold, 0, -0.14)
  k.box(0.46, 1.94, -0.18, 0.48, 0.58, 0.03, cream, 0, -0.14)
  k.flat(0.46, 2.02, -0.16, 0.36, 0.20, 0.012, skyBlue, 0, -0.14)
  k.flat(0.46, 2.22, -0.16, 0.36, 0.20, 0.012, sage, 0, -0.14)
  k.box(0.46, 1.88, -0.36, 0.12, 0.48, 0.05, walnutDark, 0, 0.28)
  // Small trinket tray & bottle.
  k.cyl(1.34, 1.86, 0.08, 0.18, 0.03, brass, 0.18)
  k.cyl(1.34, 1.89, 0.08, 0.075, 0.18, blush, 0.06)
  k.cyl(1.34, 2.07, 0.08, 0.04, 0.05, gold, 0.04)
}

function bwGlassDisplay(k: Kit) {
  // Deep-wood glass-door wardrobe showcase with visible hanging clothes & folded stacks (2×1).
  k.box(0, 0, -0.09, 3.68, 0.22, 1.56, cedar)
  // Structural carcass: rear panel, warm interior liner, side walls, center divider, top.
  k.box(0, 0.22, -0.82, 3.64, 3.04, 0.12, walnutDark)
  k.box(0, 0.26, -0.74, 3.44, 2.94, 0.06, linen)
  k.box(-1.76, 0.22, -0.09, 0.12, 3.04, 1.54, cedar)
  k.box(1.76, 0.22, -0.09, 0.12, 3.04, 1.54, cedar)
  k.box(0.16, 0.22, -0.12, 0.10, 3.00, 1.44, walnut)

  // Left bay: chrome hanging rod + colorful hanging garments + bottom shoe boxes.
  k.cyl(-0.80, 2.86 - 0.88, -0.12, 0.035, 1.76, chrome, 0.035, Math.PI / 2)
  const clothes: [number, number, number][] = [
    [-1.44, 1.24, navy],
    [-1.14, 1.38, coral],
    [-0.84, 1.16, cream],
    [-0.54, 1.32, sage],
    [-0.24, 1.22, skyBlue],
  ]
  for (const [cx, ch, cc] of clothes) {
    k.cyl(cx, 2.82, -0.12, 0.025, 0.08, brass, 0.025)
    k.box(cx, 2.80 - ch, -0.12, 0.22, ch, 0.78, cc)
  }
  k.box(-1.26, 0.24, -0.08, 0.68, 0.28, 0.74, cream)
  k.box(-0.46, 0.24, -0.08, 0.68, 0.28, 0.74, peach)

  // Right bay: 4 oak shelves loaded with neatly folded colorful stacks & woven basket.
  const shelfY = [0.88, 1.50, 2.12, 2.72]
  for (const sy of shelfY) {
    k.box(0.96, sy, -0.12, 1.48, 0.07, 1.36, oakLight)
  }
  // Bottom woven storage basket.
  k.box(0.96, 0.24, -0.04, 1.18, 0.48, 0.92, oak)
  // Folded clothing stacks on shelves.
  const stacks: [number, number, number[]][] = [
    [0.62, 0.95, [blush, pureWhite, coralLight]],
    [1.30, 0.95, [navy, skyBlue]],
    [0.62, 1.57, [mint, cream, sage]],
    [1.30, 1.57, [champagne, oakLight, ivory]],
    [0.96, 2.19, [burgundy, cream, peach]],
    [0.96, 2.79, [linen, ivory]],
  ]
  for (const [sx, sy, colors] of stacks) {
    colors.forEach((cc, i) => {
      k.box(sx, sy + i * 0.11, -0.06, 0.56, 0.10, 0.78, cc)
    })
  }

  // Front open-frame glass doors (hollow centers so interior garments stay visible + subtle diagonal glass glints).
  for (const [dx, w] of [[-0.82, 1.76], [0.96, 1.50]] as const) {
    k.box(dx, 0.24, 0.67, w, 0.12, 0.06, cedar)
    k.box(dx, 3.12, 0.67, w, 0.12, 0.06, cedar)
    k.box(dx - w / 2 + 0.06, 0.24, 0.67, 0.12, 3.00, 0.06, cedar)
    k.box(dx + w / 2 - 0.06, 0.24, 0.67, 0.12, 3.00, 0.06, cedar)
    // Subtle diagonal glass reflections.
    k.flat(dx - 0.16, 2.10, 0.695, 0.05, 0.68, 0.01, glint, -0.52)
    k.flat(dx + 0.14, 1.12, 0.695, 0.04, 0.52, 0.01, glint, -0.52)
  }
  k.box(0.02, 1.56, 0.74, 0.05, 0.38, 0.05, brass)
  k.box(0.28, 1.56, 0.74, 0.05, 0.38, 0.05, brass)

  // Top crown.
  k.box(0, 3.26, -0.07, 3.76, 0.14, 1.68, cedar)
}

function bwCarvedArmoire(k: Kit) {
  // French vintage carved grand armoire + curved pediment crown + gold door trim + claw feet (2×1).
  // Sculpted claw-foot base & scalloped apron.
  for (const sx of [-1.66, 1.66]) {
    for (const sz of [-0.72, 0.56]) {
      k.cyl(sx, 0, sz, 0.11, 0.10, gold, 0.09)
      k.cyl(sx, 0.10, sz, 0.09, 0.26, ivory, 0.12)
    }
  }
  k.box(0, 0.24, -0.09, 3.56, 0.18, 1.50, ivory)
  k.box(0, 0.18, 0.65, 0.68, 0.18, 0.06, gold)

  // Main ivory body & fluted corner pilasters.
  k.box(0, 0.40, -0.09, 3.56, 2.66, 1.52, ivory)
  for (const sx of [-1.72, 1.72]) {
    k.box(sx, 0.42, 0.66, 0.16, 2.62, 0.10, cream)
    k.box(sx, 2.94, 0.67, 0.20, 0.12, 0.12, gold)
  }

  // Twin gold-framed carved doors.
  for (const dx of [-0.80, 0.80]) {
    const inward = dx < 0 ? 1 : -1
    k.box(dx, 0.48, 0.68, 1.50, 2.50, 0.06, cream)
    // Lower & upper gold-outlined molded panels.
    for (const [py, ph] of [[0.62, 0.78], [1.56, 1.24]] as const) {
      k.flat(dx, py, 0.715, 1.24, ph, 0.015, gold)
      k.flat(dx, py + 0.05, 0.722, 1.12, ph - 0.10, 0.015, ivory)
    }
    // Arched gold flourish at top of upper panel & ornate brass keyhole pull.
    k.box(dx, 2.74, 0.72, 0.56, 0.08, 0.025, gold)
    k.box(dx + inward * 0.58, 1.52, 0.74, 0.08, 0.28, 0.04, gold)
  }

  // Curved French pediment crown & sculpted gold crest finial.
  k.box(0, 3.06, -0.06, 3.76, 0.14, 1.68, ivory)
  k.flat(0, 3.12, 0.785, 3.74, 0.04, 0.015, gold)
  k.box(0, 3.20, -0.04, 2.34, 0.14, 1.48, ivory)
  k.box(0, 3.34, -0.04, 1.62, 0.14, 1.38, ivory)
  k.box(0, 3.48, -0.04, 0.84, 0.10, 1.24, gold)
  k.cyl(0, 3.58, 0.42, 0.10, 0.12, gold, 0.04)
}

// ============================================================================
// Bedroom — Nightstands, Vanities & Mirror (5)
// ============================================================================

function bvOakNightstand(k: Kit, lamp: Kit) {
  // Warm oak 2-drawer nightstand + warm-glow fabric lamp (lamp.box) + bedtime books (1×1).
  for (const sx of [-0.66, 0.66]) {
    for (const sz of [-0.68, 0.52]) {
      k.cyl(sx, 0, sz, 0.055, 0.22, oakDark, 0.075)
    }
  }
  k.box(0, 0.22, -0.08, 1.56, 0.78, 1.44, oak)
  for (const dy of [0.28, 0.64]) {
    k.box(0, dy, 0.65, 1.42, 0.30, 0.05, oakLight)
    k.cyl(0, dy + 0.15 - 0.025, 0.70, 0.045, 0.05, brass, 0.045, 0, Math.PI / 2)
  }
  k.box(0, 1.00, -0.08, 1.66, 0.08, 1.54, oakLight)

  // Warm-glow fabric table lamp on left-back (lamp uses box only!).
  k.cyl(-0.28, 1.08, -0.18, 0.16, 0.10, ivory, 0.18)
  k.cyl(-0.28, 1.18, -0.18, 0.18, 0.24, cream, 0.10)
  k.cyl(-0.28, 1.42, -0.18, 0.05, 0.12, brass, 0.05)
  k.box(-0.28, 1.52, -0.18, 0.58, 0.04, 0.58, linen)
  lamp.box(-0.28, 1.56, -0.18, 0.52, 0.38, 0.52, lampGlow)
  k.box(-0.28, 1.94, -0.18, 0.46, 0.04, 0.46, linen)
  k.cyl(-0.28, 1.98, -0.18, 0.045, 0.06, brass, 0.03)

  // Bedtime books & tiny mug on front corners (rear right stud at (0.5, -0.5) stays clear).
  bookStack(k, 0.36, 1.08, 0.24, navy, coral)
  k.cyl(-0.56, 1.08, 0.42, 0.08, 0.12, sage, 0.085)
}

function bvCreamDresser(k: Kit) {
  // Cream-style vanity dresser + square tabletop mirror + cushioned stool + cosmetics (2×1).
  // Table occupies rear z ∈ [-0.92, 0.28]; stool sits tucked at z = 0.50.
  for (const sx of [-1.66, -0.96, 0.96, 1.66]) {
    for (const sz of [-0.78, 0.14]) {
      k.cyl(sx, 0, sz, 0.045, 0.16, gold, 0.055)
    }
  }
  // Left & right cream drawer pedestals.
  for (const px of [-1.31, 1.31]) {
    k.box(px, 0.16, -0.32, 0.88, 1.08, 1.12, cream)
    for (const dy of [0.24, 0.74]) {
      k.box(px, dy, 0.25, 0.76, 0.42, 0.05, ivory)
      k.cyl(px, dy + 0.21 - 0.02, 0.30, 0.045, 0.04, gold, 0.045, 0, Math.PI / 2)
    }
  }
  // Center bridge drawer & tabletop.
  k.box(0, 1.00, -0.32, 1.76, 0.24, 1.12, cream)
  k.box(0, 1.04, 0.25, 1.64, 0.16, 0.05, ivory)
  k.cyl(0, 1.12 - 0.02, 0.30, 0.04, 0.04, gold, 0.04, 0, Math.PI / 2)
  k.box(0, 1.24, -0.32, 3.72, 0.10, 1.22, ivory)

  // Square tabletop mirror with rounded cream frame & diagonal glass glints.
  for (const fx of [-0.46, 0.46]) {
    k.box(fx, 1.34, -0.74, 0.16, 0.08, 0.24, cream)
  }
  k.box(0, 1.42, -0.76, 1.56, 1.32, 0.10, cream)
  k.box(0, 1.50, -0.70, 1.36, 1.16, 0.04, mirror)
  k.flat(-0.22, 2.02, -0.675, 0.07, 0.56, 0.01, glint, -0.52)
  k.flat(0.24, 1.76, -0.675, 0.045, 0.40, 0.01, glint, -0.52)

  // Cushioned vanity stool tucked in front knee space (front edge at z = 0.86).
  for (const sx of [-0.34, 0.34]) {
    for (const sz of [0.24, 0.76]) {
      k.cyl(sx, 0, sz, 0.04, 0.68, oakLight, 0.05)
    }
  }
  k.box(0, 0.64, 0.50, 0.86, 0.08, 0.68, cream)
  k.box(0, 0.72, 0.50, 0.84, 0.14, 0.66, peach)

  // Cosmetic bottles, tray & makeup brush cup.
  k.box(-1.26, 1.34, -0.06, 0.54, 0.03, 0.36, gold)
  k.cyl(-1.40, 1.37, -0.08, 0.07, 0.18, blush, 0.06)
  k.cyl(-1.40, 1.55, -0.08, 0.035, 0.05, gold, 0.035)
  k.cyl(-1.20, 1.37, -0.04, 0.065, 0.22, mint, 0.065)
  k.cyl(-1.06, 1.37, 0.02, 0.035, 0.12, coral, 0.035)
  k.cyl(1.24, 1.34, -0.08, 0.09, 0.18, pureWhite, 0.10)
  k.box(1.20, 1.48, -0.10, 0.03, 0.18, 0.03, peach, 0.18)
  k.box(1.28, 1.48, -0.06, 0.03, 0.20, 0.03, blush, -0.15)
  k.cyl(1.48, 1.34, 0.06, 0.10, 0.05, blush, 0.10)
}

function bvOvalVanity(k: Kit, lamp: Kit) {
  // French oval gold-framed vanity + flanking warm-glow lamp columns (lamp.box) + velvet round stool + jewelry box (2×1).
  for (const sx of [-1.68, 1.68]) {
    for (const sz of [-0.78, 0.14]) {
      k.cyl(sx, 0, sz, 0.04, 0.14, gold, 0.045)
      k.cyl(sx, 0.14, sz, 0.055, 0.90, ivory, 0.07)
      k.cyl(sx, 0.98, sz, 0.075, 0.05, gold, 0.075)
    }
  }
  // Scalloped 3-drawer apron & marble top.
  k.box(0, 1.00, -0.32, 3.58, 0.24, 1.10, ivory)
  for (const dx of [-1.14, 0, 1.14]) {
    k.box(dx, 1.04, 0.24, 1.04, 0.16, 0.05, cream)
    k.box(dx, 1.10, 0.28, 0.20, 0.04, 0.03, gold)
  }
  k.box(0, 1.24, -0.32, 3.72, 0.10, 1.22, marble)
  k.flat(0, 1.245, -0.32, 3.75, 0.03, 1.25, gold)

  // French oval gold-framed mirror (stepped oval silhouette with crown bow).
  for (const bx of [-0.36, 0.36]) {
    k.box(bx, 1.34, -0.74, 0.08, 0.22, 0.14, gold)
  }
  k.box(0, 1.54, -0.76, 1.26, 1.02, 0.09, gold)
  k.box(0, 1.44, -0.76, 0.92, 1.24, 0.09, gold)
  k.box(0, 1.38, -0.76, 0.56, 1.36, 0.09, gold)
  k.box(0, 1.58, -0.70, 1.08, 0.94, 0.04, mirror)
  k.box(0, 1.48, -0.70, 0.76, 1.14, 0.04, mirror)
  k.flat(-0.14, 2.02, -0.675, 0.06, 0.54, 0.01, glint, -0.48)
  k.box(0, 2.74, -0.75, 0.36, 0.12, 0.08, gold)

  // Flanking warm-glow wall-sconce lamp columns (glow uses lamp.box only!).
  for (const lx of [-1.04, 1.04]) {
    k.cyl(lx, 1.34, -0.70, 0.12, 0.06, gold, 0.09)
    k.cyl(lx, 1.40, -0.70, 0.045, 0.62, gold, 0.045)
    k.cyl(lx, 2.00, -0.70, 0.12, 0.06, gold, 0.14)
    lamp.box(lx, 2.06, -0.70, 0.28, 0.38, 0.28, lampGlow)
    k.box(lx, 2.44, -0.70, 0.24, 0.04, 0.24, gold)
    k.cyl(lx, 2.48, -0.70, 0.04, 0.06, gold, 0.02)
  }

  // Round velvet stool tucked in front (front edge at z = 0.88).
  for (const sx of [-0.22, 0.22]) {
    for (const sz of [0.30, 0.74]) {
      k.cyl(sx, 0, sz, 0.032, 0.68, gold, 0.035)
    }
  }
  k.cyl(0, 0.24, 0.52, 0.24, 0.03, gold, 0.24)
  k.cyl(0, 0.66, 0.52, 0.36, 0.18, velvetRose, 0.36)
  k.cyl(0, 0.65, 0.52, 0.37, 0.03, gold, 0.37)

  // Jewelry box on left & crystal perfume atomizer on right (forward so rear studs stay clear).
  k.box(-1.40, 1.34, 0.02, 0.44, 0.18, 0.32, velvetRose)
  k.flat(-1.40, 1.44, 0.185, 0.12, 0.05, 0.015, gold)
  k.box(-1.40, 1.52, -0.06, 0.44, 0.04, 0.28, gold, 0, -0.42)
  k.cyl(-1.46, 1.51, 0.06, 0.035, 0.03, pureWhite, 0.035)
  k.cyl(-1.34, 1.51, 0.06, 0.035, 0.03, skyBlue, 0.035)
  k.cyl(1.40, 1.34, 0.04, 0.09, 0.20, glass, 0.07)
  k.cyl(1.40, 1.54, 0.04, 0.045, 0.06, gold, 0.045)
  k.cyl(1.52, 1.54, 0.04, 0.05, 0.06, blush, 0.05)
}

function bvLampSideboard(k: Kit, lamp: Kit) {
  // Slender-legged rounded side cabinet + mushroom warm-glow glass lamp (lamp.box) + alarm clock (1×1).
  for (const [sx, sz, rz, rx] of [
    [-0.64, -0.62, 0.10, -0.10],
    [0.64, -0.62, -0.10, -0.10],
    [-0.64, 0.48, 0.10, 0.10],
    [0.64, 0.48, -0.10, 0.10],
  ] as const) {
    k.cyl(sx, 0, sz, 0.042, 0.08, gold, 0.045, rz, rx)
    k.cyl(sx, 0.08, sz, 0.045, 0.28, walnut, 0.06, rz, rx)
  }

  // Rounded-corner Nordic birch cabinet with fluted tambour front doors.
  k.box(0, 0.34, -0.08, 1.48, 0.68, 1.44, birch)
  for (const sx of [-0.74, 0.74]) {
    k.cyl(sx, 0.34, -0.08, 0.12, 0.68, birch, 0.12)
  }
  // Fluted sliding doors & brass pill pulls.
  for (let i = -5; i <= 5; i++) {
    k.flat(i * 0.12, 0.40, 0.645, 0.065, 0.56, 0.02, oakLight)
  }
  k.box(-0.14, 0.62, 0.67, 0.04, 0.14, 0.035, brass)
  k.box(0.14, 0.62, 0.67, 0.04, 0.14, 0.035, brass)
  k.box(0, 1.02, -0.08, 1.66, 0.06, 1.50, oakLight)

  // Mushroom warm-glow glass table lamp on left-center (glow uses lamp.box only!).
  k.cyl(-0.22, 1.08, -0.10, 0.19, 0.22, ivory, 0.11)
  k.cyl(-0.22, 1.30, -0.10, 0.11, 0.26, cream, 0.17)
  k.cyl(-0.22, 1.54, -0.10, 0.18, 0.04, gold, 0.20)
  lamp.box(-0.22, 1.58, -0.10, 0.64, 0.24, 0.64, lampGlow)
  lamp.box(-0.22, 1.82, -0.10, 0.44, 0.12, 0.44, lampGlow)

  // Cute vintage twin-bell alarm clock on front-right.
  k.cyl(0.36, 1.08, 0.28, 0.03, 0.04, brass, 0.03)
  k.cyl(0.54, 1.08, 0.28, 0.03, 0.04, brass, 0.03)
  k.box(0.45, 1.11, 0.28, 0.28, 0.28, 0.16, mint)
  k.flat(0.45, 1.15, 0.365, 0.20, 0.20, 0.015, pureWhite)
  k.flat(0.45, 1.24, 0.378, 0.09, 0.02, 0.01, ironDark, 0.4)
  k.flat(0.45, 1.24, 0.378, 0.02, 0.09, 0.01, ironDark)
  k.cyl(0.37, 1.39, 0.28, 0.06, 0.05, brass, 0.04)
  k.cyl(0.53, 1.39, 0.28, 0.06, 0.05, brass, 0.04)
}

function bvFullMirror(k: Kit) {
  // Vintage solid-wood standing full-length cheval mirror + tilted frame + gold arch + bottom tray (1×1).
  // Twin sled feet & side support posts.
  for (const sx of [-0.74, 0.74]) {
    k.box(sx, 0, -0.04, 0.14, 0.12, 1.56, walnutDark)
    k.box(sx, 0.12, -0.06, 0.12, 1.64, 0.14, walnut)
    k.cyl(sx, 1.76, -0.06, 0.075, 0.09, gold, 0.05)
    // Brass pivot hardware.
    k.cyl(sx + (sx < 0 ? 0.08 : -0.08), 1.62 - 0.04, -0.06, 0.055, 0.08, gold, 0.055, Math.PI / 2)
  }
  // Rear plinth cross-beam & tilted rear easel brace anchored to outer sled feet.
  k.box(0, 0, -0.49, 1.56, 0.12, 0.66, walnutDark)
  for (const sx of [-0.72, 0.72]) {
    k.box(sx, 0.09, -0.44, 0.08, 1.88, 0.08, walnut, 0, 0.24)
  }

  // Bottom solid-wood accessory tray with scarf & jewelry dish.
  k.box(0, 0.14, 0.12, 1.36, 0.08, 0.76, walnut)
  k.box(0, 0.22, 0.48, 1.36, 0.07, 0.05, walnutLight)
  k.box(0, 0.22, -0.24, 1.36, 0.07, 0.05, walnutLight)
  k.box(-0.32, 0.22, 0.18, 0.46, 0.08, 0.34, coralLight)
  k.cyl(0.32, 0.22, 0.20, 0.14, 0.04, ivory, 0.15)
  k.cyl(0.32, 0.26, 0.20, 0.055, 0.14, blush, 0.045)

  // Gently tilted full-length arched mirror with gold inner border (center y=1.74, rx=-0.08).
  const tilt = -0.08
  k.box(0, 0.46, -0.02, 1.24, 2.48, 0.10, walnut, 0, tilt)
  k.box(0, 0.54, 0.01, 1.10, 2.32, 0.06, gold, 0, tilt)
  k.box(0, 0.60, 0.03, 0.98, 2.20, 0.04, mirror, 0, tilt)
  // Arched stepped crown top with gold trim.
  k.box(0, 2.88, -0.12, 0.98, 0.14, 0.10, walnut, 0, tilt)
  k.box(0, 3.00, -0.13, 0.64, 0.12, 0.10, walnut, 0, tilt)
  k.box(0, 2.94, -0.10, 0.84, 0.06, 0.07, gold, 0, tilt)
  k.cyl(0, 3.12, -0.14, 0.06, 0.08, gold, 0.025)
  // Crisp diagonal mirror glints.
  k.flat(-0.16, 2.10, 0.02, 0.08, 0.72, 0.01, glint, -0.45, tilt)
  k.flat(0.18, 1.22, 0.09, 0.05, 0.56, 0.01, glint, -0.45, tilt)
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
