import type { Kit } from '../bricks'

export type FurnitureBuilder = (k: Kit, lamp: Kit) => void

const { PI, cos, sin } = Math

// Palette — warm LEGO ABS tones matching harbor interior aesthetics
const oak = 0xd99b56
const oakDark = 0xb57536
const walnut = 0x6b3e26
const mahogany = 0x5c2419
const mahoganyTrim = 0x7c3425
const beech = 0xe7c18a
const ebony = 0x1e222b
const charcoal = 0x2b313d
const slate = 0x4b5563
const steel = 0x8d99a8
const chrome = 0xd3dbe3
const brass = 0xd8a83c
const gold = 0xf0be43
const white = 0xf5f6f7
const cream = 0xf6eedc
const ivory = 0xfffaf0
const parchment = 0xebe0c8
const emerald = 0x1b6b43
const greenFelt = 0x1c7a47
const sage = 0x6ea87a
const jade = 0x3b8f65
const leaf = 0x55a846
const terracotta = 0xc96843
const coral = 0xe65b4f
const red = 0xd62e2e
const crimson = 0x99242c
const burgundy = 0x6f1e29
const navy = 0x274066
const royal = 0x2b6cb0
const sky = 0x69b8e6
const cyan = 0x38bdf8
const teal = 0x2f9e95
const mint = 0x7ad0b8
const mustard = 0xe3a830
const yellow = 0xf4cf45
const plum = 0x7b437d
const lavender = 0xa78bfa
const pink = 0xe87ea1
const leather = 0x4e2b1d
const tanLeather = 0xa66335
const warmGlow = 0xffe7a8
const coolGlow = 0x8be4ff

// Helpers
function cylZ(k: Kit, x: number, cy: number, z: number, r: number, len: number, c: number, top = r) {
  k.cyl(x, cy - len / 2, z, r, len, c, top, 0, PI / 2)
}

function cylX(k: Kit, x: number, cy: number, z: number, r: number, len: number, c: number, top = r, flip = false) {
  k.cyl(x, cy - len / 2, z, r, len, c, top, flip ? -PI / 2 : PI / 2, 0)
}

function casterBase(k: Kit, x: number, z: number, r: number, color: number, stemH: number) {
  for (let i = 0; i < 5; i++) {
    const a = (i * PI * 2) / 5
    const sx = sin(a), cz = cos(a)
    k.box(x + sx * r * 0.52, 0.12, z + cz * r * 0.52, 0.09, 0.08, r * 0.96, color, 0, 0, a)
    k.cyl(x + sx * r * 0.92, 0, z + cz * r * 0.92, 0.065, 0.12, charcoal)
  }
  k.cyl(x, 0.14, z, 0.11, 0.14, color)
  k.cyl(x, 0.24, z, 0.065, stemH, chrome)
}

function roundStool(k: Kit, x: number, z: number, seatY: number, r: number, legColor: number, seatColor: number, ringY = 0) {
  for (let i = 0; i < 4; i++) {
    const a = (i * PI) / 2 + PI / 4
    const lx = x + cos(a) * r * 0.68
    const lz = z + sin(a) * r * 0.68
    k.cyl(lx, 0, lz, 0.055, seatY, legColor)
  }
  if (ringY > 0) {
    for (let i = 0; i < 8; i++) {
      const a = (i * PI) / 4
      k.box(x + sin(a) * r * 0.66, ringY, z + cos(a) * r * 0.66, r * 0.56, 0.05, 0.05, charcoal, 0, 0, a)
    }
  }
  k.cyl(x, seatY, z, r, 0.13, seatColor)
}

function bookRow(
  k: Kit,
  x0: number,
  y: number,
  z: number,
  depth: number,
  books: ReadonlyArray<readonly [number, number, number]>,
) {
  let cx = x0
  for (const [w, h, c] of books) {
    k.box(cx + w / 2, y, z, w - 0.015, h, depth, c)
    cx += w
  }
}

function succulentPot(k: Kit, x: number, y: number, z: number, potC: number, kind: number) {
  k.cyl(x, y, z, 0.12, 0.18, potC, 0.15)
  k.cyl(x, y + 0.17, z, 0.13, 0.04, walnut)
  const top = y + 0.2
  if (kind === 0) {
    // Rosette echeveria
    for (let i = 0; i < 6; i++) {
      const a = (i * PI) / 3
      k.box(x + cos(a) * 0.09, top, z + sin(a) * 0.09, 0.12, 0.07, 0.08, sage, 0, 0, -a)
    }
    k.cyl(x, top + 0.04, z, 0.07, 0.09, mint, 0.04)
  } else if (kind === 1) {
    // Column cactus with tiny blossom
    k.cyl(x, top, z, 0.075, 0.28, jade, 0.07)
    k.cyl(x + 0.08, top + 0.1, z, 0.042, 0.13, jade)
    k.cyl(x, top + 0.28, z, 0.045, 0.05, pink)
  } else if (kind === 2) {
    // Spiky aloe fan
    for (let i = 0; i < 5; i++) {
      const a = (i * PI * 2) / 5
      k.box(x + cos(a) * 0.06, top + 0.02, z + sin(a) * 0.06, 0.05, 0.24, 0.05, leaf, sin(a) * 0.35, cos(a) * 0.35)
    }
  } else {
    // Trailing jade / string of pearls
    k.cyl(x, top, z, 0.09, 0.11, leaf, 0.11)
    k.cyl(x + 0.06, top - 0.06, z + 0.13, 0.04, 0.12, sage)
    k.cyl(x - 0.05, top - 0.12, z + 0.14, 0.038, 0.16, leaf)
  }
}

// =============================================================================
// Study — Desks (5)
// =============================================================================

function sdOakStudy(k: Kit, lamp: Kit) {
  // Tabletop (back z=-0.94..0.24, x=-1.92..1.92)
  k.box(0, 1.38, -0.35, 3.84, 0.14, 1.18, oak)
  k.box(0, 1.32, -0.35, 3.74, 0.06, 1.08, oakDark)
  // Left legs + side rail + modesty back
  k.box(-1.78, 0, -0.82, 0.16, 1.34, 0.16, oakDark)
  k.box(-1.78, 0, 0.12, 0.16, 1.34, 0.16, oakDark)
  k.box(-1.78, 0.36, -0.35, 0.10, 0.12, 0.88, oak)
  k.box(-0.34, 0.52, -0.85, 2.78, 0.82, 0.08, oakDark)
  // Right 3-drawer pedestal
  k.box(1.42, 0.06, -0.35, 0.88, 1.28, 1.06, oak)
  k.box(1.42, 0, -0.35, 0.82, 0.06, 0.98, oakDark)
  for (let i = 0; i < 3; i++) {
    const dy = 0.14 + i * 0.4
    k.box(1.42, dy, 0.19, 0.78, 0.34, 0.06, beech)
    k.box(1.42, dy + 0.14, 0.23, 0.24, 0.06, 0.05, brass)
  }
  // Green-shade desk lamp (left-back)
  k.cyl(-1.42, 1.52, -0.62, 0.20, 0.08, brass, 0.16)
  k.cyl(-1.42, 1.60, -0.64, 0.05, 0.56, brass)
  k.box(-1.36, 2.10, -0.58, 0.16, 0.06, 0.22, brass)
  k.box(-1.32, 2.08, -0.52, 0.44, 0.18, 0.32, emerald)
  k.box(-1.32, 2.24, -0.52, 0.34, 0.08, 0.22, emerald)
  lamp.box(-1.32, 1.98, -0.52, 0.34, 0.11, 0.22, warmGlow)
  // Open hardcover book (center)
  k.box(-0.18, 1.52, -0.26, 0.92, 0.04, 0.62, burgundy)
  k.box(-0.40, 1.56, -0.26, 0.42, 0.05, 0.56, ivory, 0.06)
  k.box(0.04, 1.56, -0.26, 0.42, 0.05, 0.56, ivory, -0.06)
  k.box(-0.18, 1.57, -0.26, 0.04, 0.04, 0.58, coral)
  // Pen cup & stacked notebook (right-back)
  k.cyl(1.46, 1.52, -0.62, 0.13, 0.26, teal)
  k.cyl(1.42, 1.72, -0.60, 0.025, 0.18, yellow, 0.025, 0.16)
  k.cyl(1.50, 1.72, -0.64, 0.025, 0.20, coral, 0.025, -0.14)
  k.box(1.06, 1.52, -0.60, 0.48, 0.08, 0.36, navy)
  k.box(1.08, 1.60, -0.58, 0.44, 0.06, 0.32, cream)
  // Wooden study chair (x=-0.22, z=0.28..0.92)
  const cx = -0.22
  for (const sx of [-0.34, 0.34]) {
    for (const sz of [0.34, 0.86]) k.box(cx + sx, 0, sz, 0.10, 0.78, 0.10, oakDark)
  }
  k.box(cx, 0.76, 0.60, 0.82, 0.10, 0.66, oak)
  k.box(cx, 0.86, 0.58, 0.72, 0.07, 0.56, cream)
  for (const sx of [-0.34, 0.34]) k.box(cx + sx, 0.86, 0.86, 0.10, 0.90, 0.10, oakDark)
  for (const sx of [-0.14, 0.14]) k.box(cx + sx, 0.86, 0.86, 0.07, 0.78, 0.06, oak)
  k.box(cx, 1.64, 0.85, 0.80, 0.18, 0.11, oak)
}

function sdDualGaming(k: Kit, lamp: Kit) {
  // Carbon fiber desk (x=-1.92..1.92, z=-0.94..0.24)
  k.box(0, 1.38, -0.35, 3.84, 0.13, 1.18, charcoal)
  k.box(0, 1.41, -0.94, 3.80, 0.06, 0.04, coral)
  // Z-shaped gaming steel legs
  for (const sx of [-1.72, 1.72]) {
    k.box(sx, 0, -0.35, 0.14, 0.10, 1.12, ebony)
    k.box(sx, 0.08, -0.35, 0.12, 1.38, 0.14, charcoal, 0, 0.42)
    k.box(sx, 1.24, -0.35, 0.14, 0.14, 1.04, ebony)
  }
  k.box(0, 1.24, -0.82, 3.40, 0.12, 0.10, ebony)
  // Desk mat
  k.box(-0.22, 1.51, -0.18, 2.08, 0.03, 0.74, ebony)
  // Dual curved monitors
  k.box(-0.26, 1.51, -0.78, 0.66, 0.06, 0.24, slate)
  k.box(-0.26, 1.56, -0.80, 0.14, 0.68, 0.12, charcoal)
  k.box(-0.26, 2.02, -0.74, 1.56, 0.08, 0.08, slate)
  // Left monitor (angled +ry)
  k.box(-0.90, 1.76, -0.60, 1.18, 0.74, 0.08, ebony, 0, 0, 0.20)
  lamp.box(-0.89, 1.81, -0.56, 1.08, 0.64, 0.04, coolGlow, 0, 0, 0.20)
  // Right monitor (angled -ry)
  k.box(0.38, 1.76, -0.60, 1.18, 0.74, 0.08, ebony, 0, 0, -0.20)
  lamp.box(0.37, 1.81, -0.56, 1.08, 0.64, 0.04, 0xa5d8ff, 0, 0, -0.20)
  // Keyboard & mouse
  k.box(-0.36, 1.54, -0.06, 0.96, 0.06, 0.30, charcoal)
  lamp.box(-0.36, 1.58, -0.06, 0.88, 0.03, 0.22, 0x74f0ff)
  k.box(0.42, 1.54, -0.04, 0.18, 0.07, 0.26, slate)
  // PC Tower (right side)
  k.box(1.54, 1.51, -0.44, 0.58, 0.92, 0.88, ebony)
  k.box(1.54, 1.58, 0.01, 0.48, 0.78, 0.04, charcoal)
  lamp.box(1.24, 1.66, -0.44, 0.04, 0.56, 0.62, coolGlow)
  lamp.box(1.54, 1.68, 0.03, 0.08, 0.58, 0.03, 0xff6b8b)
  // Racing gaming chair (x=-0.26, z=0.30..0.94)
  const cx = -0.26
  casterBase(k, cx, 0.62, 0.38, ebony, 0.48)
  k.box(cx, 0.72, 0.58, 0.84, 0.14, 0.68, charcoal)
  for (const sx of [-0.38, 0.38]) {
    k.box(cx + sx, 0.76, 0.58, 0.12, 0.16, 0.66, red)
    k.box(cx + sx, 0.84, 0.56, 0.08, 0.34, 0.08, ebony)
    k.box(cx + sx, 1.16, 0.54, 0.12, 0.08, 0.44, charcoal)
  }
  // High winged backrest
  k.box(cx, 0.86, 0.84, 0.72, 1.24, 0.14, charcoal)
  for (const sx of [-0.34, 0.34]) k.box(cx + sx, 0.94, 0.80, 0.14, 1.04, 0.16, red)
  k.box(cx, 1.88, 0.78, 0.42, 0.18, 0.12, red)
}

function sdExecutiveWood(k: Kit, lamp: Kit) {
  // Grand mahogany desk facing +Z (visitors see front z=1.66, boss sits behind z=-1.12)
  k.box(0, 0, 0.78, 5.44, 0.16, 1.64, mahogany)
  // Left & right drawer pedestals
  for (const sx of [-2.02, 2.02]) {
    k.box(sx, 0.16, 0.78, 1.32, 1.30, 1.54, mahogany)
    // Carved front panel facing +Z
    k.box(sx, 0.30, 1.55, 1.06, 1.02, 0.06, mahoganyTrim)
    k.box(sx, 0.40, 1.59, 0.82, 0.82, 0.04, mahogany)
    // Drawers on boss side (-Z)
    for (let i = 0; i < 3; i++) {
      const dy = 0.24 + i * 0.38
      k.box(sx, dy, 0.00, 1.12, 0.32, 0.06, mahoganyTrim)
      k.box(sx, dy + 0.13, -0.04, 0.32, 0.06, 0.05, brass)
    }
  }
  // Center front modesty panel with triple recessed moldings
  k.box(0, 0.16, 1.34, 2.74, 1.30, 0.24, mahogany)
  for (const px of [-0.88, 0, 0.88]) {
    k.box(px, 0.32, 1.46, 0.74, 0.98, 0.06, mahoganyTrim)
    k.box(px, 0.42, 1.50, 0.54, 0.78, 0.04, mahogany)
  }
  // Massive beveled tabletop
  k.box(0, 1.46, 0.78, 5.60, 0.18, 1.78, mahogany)
  k.box(0, 1.62, 0.78, 5.48, 0.06, 1.66, mahoganyTrim)
  // Green leather blotter desk pad
  k.box(0, 1.68, 0.68, 2.48, 0.04, 1.12, emerald)
  for (const sx of [-1.18, 1.18]) {
    for (const sz of [0.16, 1.20]) k.box(sx, 1.70, sz, 0.14, 0.03, 0.14, brass)
  }
  // Brass banker's lamp (left side)
  k.cyl(-1.92, 1.68, 0.96, 0.26, 0.10, brass, 0.20)
  k.cyl(-1.92, 1.78, 0.96, 0.06, 0.56, brass)
  k.box(-1.92, 2.26, 0.96, 0.62, 0.22, 0.34, emerald)
  k.box(-1.92, 2.46, 0.96, 0.48, 0.08, 0.22, brass)
  lamp.box(-1.92, 2.15, 0.96, 0.48, 0.13, 0.24, warmGlow)
  // Right desktop accessories: ledger stack, brass nameplate, pen stand, desk clock
  k.box(1.88, 1.68, 0.56, 0.86, 0.12, 0.62, burgundy)
  k.box(1.84, 1.80, 0.54, 0.76, 0.10, 0.54, navy)
  k.box(0.92, 1.68, 1.38, 0.68, 0.16, 0.14, brass)
  k.box(1.36, 1.68, 0.96, 0.24, 0.08, 0.18, brass)
  k.cyl(1.36, 1.74, 0.96, 0.025, 0.30, ebony, 0.025, 0.32)
  k.cyl(2.26, 1.68, 1.16, 0.18, 0.30, brass)
  cylZ(k, 2.26, 1.83, 1.32, 0.12, 0.04, ivory)
  // Leather executive swivel chair behind desk (z=-1.14, facing +Z)
  const cz = -1.14
  casterBase(k, 0, cz, 0.54, brass, 0.54)
  k.box(0, 0.76, cz + 0.04, 1.38, 0.22, 1.24, leather)
  k.box(0, 0.94, cz + 0.06, 1.18, 0.08, 1.06, tanLeather)
  for (const sx of [-0.66, 0.66]) {
    k.box(sx, 0.92, cz + 0.08, 0.14, 0.44, 0.96, mahogany)
    k.box(sx, 1.32, cz + 0.08, 0.18, 0.10, 1.02, leather)
  }
  k.box(0, 0.96, cz - 0.50, 1.36, 1.48, 0.24, leather)
  k.box(0, 1.12, cz - 0.38, 1.10, 1.16, 0.08, tanLeather)
  k.box(0, 2.38, cz - 0.46, 1.18, 0.16, 0.24, leather)
}

function sdStandingDesk(k: Kit) {
  // White motorized T-frame standing desk (y=1.74..1.88, z=-0.94..0.24)
  for (const sx of [-1.52, 1.52]) {
    k.box(sx, 0, -0.35, 0.18, 0.10, 1.06, white)
    k.box(sx, 0.10, -0.35, 0.18, 0.96, 0.22, white)
    k.box(sx, 1.06, -0.35, 0.14, 0.68, 0.18, chrome)
    k.box(sx, 1.66, -0.35, 0.16, 0.08, 0.92, white)
  }
  k.box(0, 1.64, -0.58, 2.94, 0.10, 0.10, chrome)
  // Minimalist white desktop with birch edge
  k.box(0, 1.74, -0.35, 3.80, 0.12, 1.16, white)
  k.box(0, 1.72, -0.35, 3.76, 0.04, 1.12, beech)
  // Height controller pad on front-right
  k.box(1.52, 1.66, 0.20, 0.26, 0.08, 0.12, charcoal)
  // Monitor arm + slim display
  k.cyl(0.24, 1.86, -0.82, 0.08, 0.72, chrome)
  k.box(0.24, 2.38, -0.72, 0.10, 0.10, 0.24, chrome)
  k.box(0.24, 2.08, -0.58, 1.44, 0.80, 0.08, chrome)
  k.box(0.24, 2.12, -0.53, 1.34, 0.70, 0.03, charcoal)
  k.box(0.24, 2.18, -0.51, 1.20, 0.56, 0.02, 0x3b82a6)
  k.box(-0.08, 2.48, -0.50, 0.44, 0.14, 0.02, white)
  k.box(0.46, 2.26, -0.50, 0.52, 0.34, 0.02, 0xcbe8f5)
  // Ultrabook laptop on angled stand (left)
  k.box(-1.14, 1.86, -0.44, 0.66, 0.14, 0.48, chrome)
  k.box(-1.14, 2.00, -0.40, 0.78, 0.04, 0.52, chrome, 0, 0.18)
  k.box(-1.14, 2.04, -0.66, 0.78, 0.52, 0.04, chrome, 0, -0.18)
  k.box(-1.14, 2.08, -0.63, 0.70, 0.44, 0.02, 0x425468, 0, -0.18)
  // Compact white keyboard, mouse & mint mug
  k.box(0.18, 1.86, -0.08, 0.78, 0.04, 0.24, white)
  k.box(0.76, 1.86, -0.06, 0.14, 0.05, 0.22, white)
  k.cyl(1.40, 1.86, -0.26, 0.12, 0.22, mint)
  // Tall ergonomic mesh chair (x=-0.06, z=0.32..0.94)
  const cx = -0.06
  casterBase(k, cx, 0.62, 0.36, chrome, 0.68)
  // Chrome footring
  for (let i = 0; i < 8; i++) {
    const a = (i * PI) / 4
    k.box(cx + sin(a) * 0.28, 0.44, 0.62 + cos(a) * 0.28, 0.22, 0.04, 0.04, chrome, 0, 0, a)
  }
  k.box(cx, 0.92, 0.58, 0.78, 0.12, 0.62, slate)
  k.box(cx, 0.90, 0.86, 0.20, 0.96, 0.08, white)
  k.box(cx, 1.12, 0.82, 0.72, 0.80, 0.08, slate)
  k.box(cx, 1.96, 0.80, 0.44, 0.16, 0.09, slate)
}

function sdDraftingTable(k: Kit, lamp: Kit) {
  // Trestle A-frame legs (x=-1.48 and x=1.08, z=-0.88..0.20)
  for (const sx of [-1.42, 1.02]) {
    k.box(sx, 0, -0.34, 0.14, 0.10, 1.08, oakDark)
    k.box(sx, 0.08, -0.62, 0.12, 1.38, 0.12, beech, 0, 0.22)
    k.box(sx, 0.08, -0.06, 0.12, 1.30, 0.12, beech, 0, -0.22)
  }
  k.box(-0.20, 0.44, -0.34, 2.48, 0.08, 0.62, oak)
  // Rolled blueprint tubes on lower shelf
  cylX(k, -0.34, 0.60, -0.44, 0.08, 1.44, white)
  cylX(k, -0.22, 0.60, -0.24, 0.08, 1.28, royal)
  // Tilted drafting board (centered x=-0.20, z=-0.34, tilted toward +Z)
  const tilt = 0.25
  k.box(-0.20, 1.42, -0.34, 2.86, 0.10, 1.24, beech, 0, tilt)
  // Front pencil ledge
  k.box(-0.20, 1.26, 0.24, 2.86, 0.09, 0.07, oakDark)
  // Blueprint sheet + crisp white architectural plan lines + yellow T-square
  k.box(-0.24, 1.48, -0.34, 2.16, 0.03, 0.96, royal, 0, tilt)
  k.box(-0.24, 1.50, -0.34, 1.72, 0.02, 0.04, ivory, 0, tilt)
  k.box(-0.24, 1.51, -0.46, 1.26, 0.02, 0.04, ivory, 0, tilt)
  k.box(-0.62, 1.50, -0.34, 0.04, 0.02, 0.66, ivory, 0, tilt)
  k.box(0.22, 1.50, -0.34, 0.04, 0.02, 0.66, ivory, 0, tilt)
  // Yellow T-square resting across left side
  k.box(-1.14, 1.52, -0.32, 0.14, 0.04, 0.86, yellow, 0, tilt)
  k.box(-0.74, 1.52, -0.30, 0.86, 0.03, 0.09, yellow, 0, tilt)
  // Side flat supply tray (right x=1.54)
  k.box(1.54, 0, -0.34, 0.66, 1.32, 0.10, oakDark)
  k.box(1.54, 1.30, -0.34, 0.68, 0.10, 1.04, oak)
  k.cyl(1.58, 1.40, -0.62, 0.12, 0.24, charcoal)
  k.cyl(1.54, 1.58, -0.62, 0.025, 0.18, coral, 0.025, 0.12)
  k.cyl(1.62, 1.58, -0.60, 0.025, 0.18, cyan, 0.025, -0.12)
  k.box(1.48, 1.40, -0.14, 0.36, 0.08, 0.44, cream)
  // Articulated clamp architect lamp (top-left)
  k.box(-1.52, 1.54, -0.84, 0.16, 0.16, 0.16, charcoal)
  k.box(-1.46, 1.66, -0.78, 0.07, 0.62, 0.07, slate, -0.22)
  k.box(-1.28, 2.20, -0.64, 0.07, 0.48, 0.07, slate, -0.82, 0.42)
  k.cyl(-1.10, 2.32, -0.48, 0.22, 0.18, charcoal, 0.10)
  lamp.box(-1.10, 2.22, -0.48, 0.24, 0.11, 0.24, warmGlow)
  // Drafting round stool (x=-0.20, z=0.58)
  roundStool(k, -0.20, 0.58, 0.96, 0.34, oakDark, beech, 0.42)
}

// =============================================================================
// Study — Bookshelves & Display Cabinets (5)
// =============================================================================

function sbFiveTierOak(k: Kit) {
  // Tall 5-tier solid oak bookcase (x=-1.88..1.88, z=-0.96..0.22, y=0..3.66)
  k.box(0, 0, -0.37, 3.76, 0.18, 1.16, oakDark)
  for (const sx of [-1.80, 1.80]) k.box(sx, 0.18, -0.37, 0.16, 3.34, 1.16, oak)
  k.box(0, 0.18, -0.90, 3.60, 3.34, 0.10, oakDark)
  k.box(0, 3.52, -0.36, 3.84, 0.14, 1.22, oakDark)

  const palettes: ReadonlyArray<ReadonlyArray<readonly [number, number, number]>> = [
    [[0.22, 0.48, navy], [0.18, 0.44, burgundy], [0.24, 0.50, emerald], [0.16, 0.42, mustard], [0.22, 0.48, coral], [0.20, 0.46, cream], [0.24, 0.50, teal], [0.18, 0.44, plum], [0.22, 0.48, royal], [0.20, 0.46, terracotta], [0.24, 0.48, navy], [0.18, 0.44, gold], [0.22, 0.48, emerald], [0.20, 0.46, burgundy], [0.22, 0.44, slate]],
    [[0.20, 0.46, coral], [0.24, 0.50, cream], [0.18, 0.44, teal], [0.22, 0.48, navy], [0.20, 0.46, mustard], [0.24, 0.48, plum], [0.18, 0.44, emerald], [0.22, 0.48, terracotta], [0.24, 0.50, royal], [0.18, 0.42, burgundy], [0.22, 0.48, sage], [0.20, 0.46, coral], [0.24, 0.48, navy], [0.20, 0.44, gold], [0.22, 0.46, cream]],
    [[0.22, 0.48, emerald], [0.20, 0.46, mustard], [0.24, 0.50, burgundy], [0.18, 0.44, sky], [0.22, 0.48, plum], [0.24, 0.48, cream]],
    [[0.24, 0.50, royal], [0.18, 0.44, coral], [0.22, 0.48, sage], [0.20, 0.46, navy], [0.24, 0.50, gold], [0.18, 0.42, burgundy], [0.22, 0.48, teal], [0.20, 0.46, cream], [0.24, 0.50, terracotta], [0.18, 0.44, plum], [0.22, 0.48, emerald], [0.20, 0.46, mustard], [0.24, 0.48, navy], [0.18, 0.44, coral], [0.22, 0.46, royal]],
    [[0.20, 0.46, plum], [0.22, 0.48, cream], [0.24, 0.50, navy], [0.18, 0.44, terracotta], [0.22, 0.48, teal], [0.20, 0.46, gold], [0.24, 0.48, burgundy], [0.18, 0.42, sage], [0.22, 0.48, royal], [0.20, 0.46, coral], [0.24, 0.50, emerald], [0.18, 0.44, cream], [0.22, 0.48, navy], [0.20, 0.46, mustard], [0.20, 0.44, plum]],
  ]

  for (let tier = 0; tier < 5; tier++) {
    const sy = 0.18 + tier * 0.67
    if (tier > 0) k.box(0, sy - 0.09, -0.36, 3.46, 0.09, 1.06, oak)
    bookRow(k, -1.64, sy, -0.32, 0.84, palettes[tier])
    if (tier === 2) {
      // Horizontal book stack + brass bookend on middle shelf
      k.box(0.16, sy, -0.34, 0.72, 0.12, 0.62, navy)
      k.box(0.18, sy + 0.12, -0.34, 0.66, 0.11, 0.58, coral)
      k.box(0.16, sy + 0.23, -0.34, 0.60, 0.10, 0.54, cream)
      k.box(-0.30, sy, -0.34, 0.08, 0.34, 0.44, brass)
      bookRow(k, 0.64, sy, -0.32, 0.84, [
        [0.22, 0.48, teal], [0.20, 0.46, gold], [0.24, 0.48, burgundy], [0.20, 0.44, royal],
      ])
    }
  }
}

function sbArchFrench(k: Kit) {
  // Cream-white arched French bookcase (x=-1.84..1.84, z=-0.96..0.24, y=0..3.68)
  for (const sx of [-1.62, 1.62]) {
    for (const sz of [-0.82, 0.10]) k.cyl(sx, 0, sz, 0.12, 0.16, cream)
  }
  // Lower double-door cupboard
  k.box(0, 0.14, -0.36, 3.60, 0.98, 1.14, cream)
  for (const sx of [-0.84, 0.84]) {
    k.box(sx, 0.24, 0.21, 1.54, 0.78, 0.06, ivory)
    k.box(sx, 0.34, 0.25, 1.26, 0.58, 0.04, cream)
    cylZ(k, sx < 0 ? -0.18 : 0.18, 0.64, 0.28, 0.055, 0.05, brass)
  }
  k.box(0, 1.12, -0.35, 3.68, 0.10, 1.20, ivory)
  // Upper open bookcase sides + taupe-cream back
  for (const sx of [-1.68, 1.68]) {
    k.box(sx, 1.22, -0.38, 0.26, 2.26, 1.08, cream)
    k.box(sx, 1.26, 0.17, 0.18, 2.18, 0.06, ivory)
  }
  k.box(0, 1.22, -0.90, 3.36, 2.26, 0.10, parchment)
  // Stepped semicircular French arch framing at top (y=2.84..3.48)
  const archSteps: ReadonlyArray<readonly [number, number, number]> = [
    [2.86, 0.24, 0.16],
    [3.02, 0.42, 0.16],
    [3.18, 0.68, 0.16],
    [3.34, 1.12, 0.14],
  ]
  for (const [ay, w, h] of archSteps) {
    k.box(-1.54 + w / 2, ay, 0.12, w, h, 0.16, cream)
    k.box(1.54 - w / 2, ay, 0.12, w, h, 0.16, cream)
  }
  // Ornate carved crown cornice + gold finial medallion
  k.box(0, 3.46, -0.36, 3.74, 0.12, 1.16, cream)
  k.box(0, 3.58, -0.35, 3.84, 0.10, 1.24, ivory)
  cylZ(k, 0, 3.50, 0.22, 0.13, 0.08, gold)
  // 3 shelves with hardcover books & porcelain flower vase
  for (const sy of [1.86, 2.50]) k.box(0, sy, -0.38, 3.12, 0.09, 0.96, ivory)
  // Bottom open shelf (y=1.22)
  bookRow(k, -1.46, 1.22, -0.36, 0.72, [
    [0.20, 0.48, navy], [0.18, 0.44, gold], [0.22, 0.50, burgundy], [0.20, 0.46, sage],
  ])
  k.box(0.08, 1.22, -0.36, 0.68, 0.12, 0.52, cream)
  k.box(0.08, 1.34, -0.36, 0.58, 0.10, 0.44, pink)
  bookRow(k, 0.66, 1.22, -0.36, 0.72, [
    [0.20, 0.48, royal], [0.20, 0.46, cream], [0.22, 0.50, plum], [0.18, 0.44, gold],
  ])
  // Middle shelf (y=1.95): blue-and-white porcelain vase with pink blooms + books
  k.cyl(0, 1.95, -0.32, 0.18, 0.28, white, 0.22)
  k.cyl(0, 2.04, -0.32, 0.21, 0.10, royal, 0.21)
  k.cyl(0, 2.23, -0.32, 0.10, 0.12, white, 0.13)
  k.cyl(-0.07, 2.34, -0.32, 0.08, 0.10, pink)
  k.cyl(0.07, 2.36, -0.30, 0.08, 0.10, ivory)
  k.cyl(0, 2.40, -0.35, 0.07, 0.09, coral)
  bookRow(k, -1.44, 1.95, -0.36, 0.70, [
    [0.20, 0.46, teal], [0.18, 0.42, cream], [0.22, 0.48, coral], [0.20, 0.44, navy],
  ])
  bookRow(k, 0.68, 1.95, -0.36, 0.70, [
    [0.20, 0.44, sage], [0.22, 0.48, burgundy], [0.18, 0.44, gold], [0.20, 0.46, royal],
  ])
  // Top shelf (y=2.59): oval brass frame + mini books
  k.cyl(-0.54, 2.59, -0.34, 0.12, 0.34, brass, 0.06)
  k.box(0.04, 2.62, -0.44, 0.48, 0.56, 0.08, gold)
  k.box(0.04, 2.68, -0.39, 0.36, 0.44, 0.04, sky)
  bookRow(k, 0.56, 2.59, -0.36, 0.66, [
    [0.18, 0.42, cream], [0.20, 0.44, plum], [0.18, 0.40, navy],
  ])
}

function sbStepDisplay(k: Kit) {
  // Asymmetric 4-column stair-step cubby display shelf (x=-1.88..1.88, z=-0.92..0.22)
  const cw = 0.90, ch = 0.76, zc = -0.35, d = 1.08
  const heights = [4, 3, 2, 1]
  // Horizontal shelves for each column
  for (let col = 0; col < 4; col++) {
    const cx = -1.35 + col * cw
    const levels = heights[col]
    for (let lv = 0; lv <= levels; lv++) {
      k.box(cx, lv * ch, zc, cw + 0.10, 0.10, d, oak)
    }
  }
  // Vertical dividers
  const dividerLevels = [4, 4, 3, 2, 1]
  for (let i = 0; i < 5; i++) {
    const vx = -1.80 + i * cw
    const h = dividerLevels[i] * ch + 0.10
    k.box(vx, 0, zc, 0.10, h, d, oakDark)
  }
  // Cubby contents
  // Col 0, lv 0: woven storage basket
  k.box(-1.35, 0.10, zc + 0.04, 0.72, 0.56, 0.84, beech)
  k.box(-1.35, 0.48, zc + 0.47, 0.24, 0.08, 0.04, oakDark)
  // Col 0, lv 1 & 2: colorful book sets
  bookRow(k, -1.70, 0.86, zc, 0.76, [[0.18, 0.48, navy], [0.16, 0.44, coral], [0.20, 0.50, gold], [0.16, 0.46, teal]])
  bookRow(k, -1.70, 1.62, zc, 0.76, [[0.20, 0.46, plum], [0.18, 0.48, cream], [0.18, 0.44, emerald]])
  // Col 0, lv 3: small blue ceramic pitcher
  k.cyl(-1.35, 2.38, zc, 0.16, 0.36, royal, 0.11)
  // Col 1, lv 0 & 1: books & potted succulent
  bookRow(k, -0.80, 0.10, zc, 0.76, [[0.20, 0.50, burgundy], [0.18, 0.46, sage], [0.20, 0.48, mustard]])
  succulentPot(k, -0.45, 0.86, zc, terracotta, 0)
  // Col 1, lv 2: stacked magazines
  k.box(-0.45, 1.62, zc, 0.62, 0.10, 0.62, sky)
  k.box(-0.45, 1.72, zc, 0.58, 0.10, 0.58, cream)
  // Col 2, lv 0: mini radio / box
  k.box(0.45, 0.10, zc, 0.60, 0.38, 0.48, teal)
  cylZ(k, 0.62, 0.26, zc + 0.25, 0.07, 0.04, cream)
  // Col 2, lv 1: books
  bookRow(k, 0.12, 0.86, zc, 0.76, [[0.18, 0.46, coral], [0.20, 0.48, navy], [0.18, 0.44, cream]])
  // Col 3, lv 0: woven basket
  k.box(1.35, 0.10, zc + 0.04, 0.72, 0.56, 0.84, beech)
  // Top step accents!
  // Top of Col 3 (y=0.86): potted leafy plant
  succulentPot(k, 1.35, 0.86, zc, cream, 2)
  // Top of Col 2 (y=1.62): miniature globe on brass stand!
  k.cyl(0.45, 1.62, zc, 0.20, 0.07, brass, 0.14)
  k.cyl(0.45, 1.69, zc, 0.05, 0.16, brass)
  k.box(0.62, 1.82, zc, 0.06, 0.54, 0.06, brass, 0.24)
  k.cyl(0.45, 1.84, zc, 0.24, 0.44, royal, 0.24, 0.22)
  k.box(0.38, 1.98, zc + 0.18, 0.18, 0.16, 0.10, leaf, 0.22)
  k.box(0.54, 2.06, zc + 0.14, 0.14, 0.14, 0.10, sage, 0.22)
  // Top of Col 1 (y=2.38): gold ornament
  k.cyl(-0.45, 2.38, zc, 0.15, 0.34, gold, 0.11)
  k.cyl(-0.45, 2.72, zc, 0.12, 0.16, gold, 0.08)
  // Top of Col 0 (y=3.14): framed art print
  k.box(-1.35, 3.14, zc - 0.10, 0.58, 0.52, 0.08, oakDark, 0, -0.14)
  k.box(-1.35, 3.20, zc - 0.05, 0.46, 0.40, 0.04, ivory, 0, -0.14)
  k.cyl(-1.35, 3.36, zc - 0.02, 0.11, 0.04, coral, 0.11, 0, PI / 2 - 0.14)
}

function sbGlassCollector(k: Kit, lamp: Kit) {
  // Black-frame glass collector showcase (x=-1.84..1.84, z=-0.94..0.26, y=0..3.64)
  // Lower closed matte-black plinth cabinet
  k.box(0, 0, -0.34, 3.68, 0.56, 1.18, ebony)
  for (const sx of [-0.88, 0.88]) {
    k.box(sx, 0.08, 0.25, 1.66, 0.40, 0.05, charcoal)
    k.box(sx < 0 ? -0.18 : 0.18, 0.26, 0.28, 0.18, 0.04, 0.04, chrome)
  }
  // Light interior back panel + slim black metal frame posts
  k.box(0, 0.56, -0.89, 3.56, 2.98, 0.08, 0xdbe3ec)
  for (const sx of [-1.78, 1.78]) {
    for (const sz of [-0.88, 0.20]) k.box(sx, 0.56, sz, 0.10, 3.00, 0.10, ebony)
  }
  // Center glass-door mullion & chrome pulls
  k.box(0, 0.56, 0.22, 0.08, 2.98, 0.06, ebony)
  for (const sx of [-0.14, 0.14]) k.box(sx, 1.88, 0.26, 0.04, 0.34, 0.04, chrome)
  // Subtle icy-glass edge sheen strips along outer door frames (keeps collectibles visible!)
  for (const sx of [-1.68, 1.68]) k.box(sx, 0.62, 0.21, 0.06, 2.86, 0.02, 0xbfe3f5)
  // Top black canopy
  k.box(0, 3.54, -0.34, 3.72, 0.12, 1.22, ebony)
  // 2 interior glass-edge shelves (y=1.52, 2.50)
  for (const sy of [1.52, 2.50]) {
    k.box(0, sy, -0.34, 3.44, 0.06, 1.00, 0xc9e4f2)
    k.box(0, sy, 0.16, 3.44, 0.06, 0.04, chrome)
  }
  // Top spotlights & under-shelf LED light strips
  lamp.box(-0.92, 3.45, -0.34, 0.56, 0.08, 0.18, 0xfff4d4)
  lamp.box(0.92, 3.45, -0.34, 0.56, 0.08, 0.18, 0xfff4d4)
  lamp.box(0, 2.46, -0.44, 2.76, 0.04, 0.09, warmGlow)
  lamp.box(0, 1.48, -0.44, 2.76, 0.04, 0.09, warmGlow)
  // Collectibles — Top tier (y=2.56): Mecha robot + space rocket
  // Red/gold mecha figure (left)
  k.cyl(-0.92, 2.56, -0.34, 0.34, 0.06, ebony)
  for (const lx of [-1.02, -0.82]) k.box(lx, 2.62, -0.34, 0.14, 0.30, 0.16, red)
  k.box(-0.92, 2.90, -0.34, 0.38, 0.30, 0.22, red)
  k.box(-0.92, 2.98, -0.22, 0.22, 0.14, 0.05, gold)
  k.box(-0.92, 3.20, -0.34, 0.22, 0.20, 0.20, white)
  k.box(-0.92, 3.28, -0.23, 0.16, 0.06, 0.04, cyan)
  for (const ax of [-1.18, -0.66]) k.box(ax, 2.92, -0.32, 0.12, 0.28, 0.12, gold)
  // Mini rocket (right)
  k.cyl(0.92, 2.56, -0.34, 0.30, 0.06, ebony)
  k.cyl(0.92, 2.64, -0.34, 0.16, 0.48, white, 0.14)
  k.cyl(0.92, 3.12, -0.34, 0.14, 0.24, coral, 0.03)
  for (const fx of [0.74, 1.10]) k.box(fx, 2.64, -0.34, 0.10, 0.22, 0.06, coral)
  // Collectibles — Middle tier (y=1.58): Race car + castle miniature
  k.box(-0.92, 1.58, -0.34, 1.04, 0.06, 0.56, ebony)
  k.box(-0.92, 1.66, -0.34, 0.90, 0.18, 0.42, cyan)
  k.box(-0.98, 1.84, -0.34, 0.44, 0.16, 0.34, white)
  k.box(-1.34, 1.84, -0.34, 0.08, 0.14, 0.44, yellow)
  for (const wx of [-1.22, -0.64]) {
    for (const wz of [-0.54, -0.14]) cylZ(k, wx, 1.72, wz, 0.10, 0.08, charcoal)
  }
  // Mini castle model (right)
  k.box(0.92, 1.58, -0.34, 0.88, 0.06, 0.56, leaf)
  k.box(0.92, 1.64, -0.34, 0.64, 0.36, 0.38, cream)
  for (const tx of [0.64, 1.20]) {
    k.cyl(tx, 1.64, -0.34, 0.12, 0.54, cream)
    k.cyl(tx, 2.18, -0.34, 0.14, 0.20, royal, 0.02)
  }
  // Collectibles — Bottom tier (y=0.56): Chibi figures + gold trophy
  for (const [fx, bodyC, headC] of [[-1.16, pink, ivory], [-0.54, lavender, ivory], [0.54, mint, ivory]] as const) {
    k.cyl(fx, 0.56, -0.34, 0.20, 0.06, ebony)
    k.box(fx, 0.62, -0.34, 0.24, 0.30, 0.18, bodyC)
    k.cyl(fx, 0.92, -0.34, 0.15, 0.24, headC)
    k.cyl(fx, 1.12, -0.34, 0.16, 0.10, bodyC)
  }
  // Gold trophy (bottom-right)
  k.box(1.18, 0.56, -0.34, 0.32, 0.14, 0.32, walnut)
  k.cyl(1.18, 0.70, -0.34, 0.08, 0.20, gold)
  k.cyl(1.18, 0.90, -0.34, 0.12, 0.28, gold, 0.22)
}

function sbVinylMagRack(k: Kit) {
  // Compact sloped oak vinyl & magazine display rack (x=-0.90..0.90, z=-0.88..0.72, y=0..1.68)
  for (const sx of [-0.84, 0.84]) {
    // Tapered A-frame wood side panels
    k.box(sx, 0, 0.58, 0.10, 0.96, 0.12, oakDark)
    k.box(sx, 0, -0.74, 0.10, 1.56, 0.12, oakDark)
    k.box(sx, 0.26, -0.08, 0.10, 0.72, 1.38, oak)
    k.box(sx, 0.94, -0.44, 0.10, 0.66, 0.68, oak)
  }
  // Lower vinyl record crate bin (z=-0.04..0.64)
  k.box(0, 0.30, 0.28, 1.62, 0.08, 0.72, oakDark)
  k.box(0, 0.36, 0.64, 1.62, 0.54, 0.08, oak)
  k.box(0, 0.36, -0.08, 1.62, 0.66, 0.08, oakDark)
  // Stacked vinyl LP sleeves inside bin
  const sleeves = [yellow, coral, royal, mint, plum, cream, teal]
  for (let i = 0; i < sleeves.length; i++) {
    const lz = 0.02 + i * 0.085
    k.box(0, 0.38, lz, 1.44, 0.74, 0.05, sleeves[i])
  }
  // Black vinyl record peeking out of one sleeve!
  cylZ(k, 0.28, 0.90, 0.30, 0.34, 0.03, ebony)
  cylZ(k, 0.28, 0.90, 0.31, 0.12, 0.04, coral)
  // Upper sloped magazine/album showcase ledge (z=-0.78..-0.14)
  k.box(0, 0.98, -0.46, 1.62, 0.08, 0.64, oakDark)
  k.box(0, 1.04, -0.68, 1.62, 0.62, 0.08, oak, 0, -0.20)
  k.box(0, 1.08, -0.18, 1.66, 0.06, 0.06, brass)
  // 3 front-facing colorful album/magazine covers
  const covers: ReadonlyArray<readonly [number, number, number]> = [
    [-0.50, coral, yellow],
    [0.00, royal, cream],
    [0.50, teal, pink],
  ]
  for (const [cx, bg, accent] of covers) {
    k.box(cx, 1.08, -0.44, 0.44, 0.58, 0.05, bg, 0, -0.22)
    k.box(cx, 1.24, -0.41, 0.28, 0.26, 0.03, accent, 0, -0.22)
  }
}

// =============================================================================
// Hobby — Music & Art (5)
// =============================================================================

function hmUprightPiano(k: Kit) {
  // Deep polished mahogany/rosewood upright piano (x=-1.86..1.86, z=-0.94..0.18)
  // Lower case + toe plinth
  k.box(0, 0, -0.58, 3.68, 0.14, 0.74, mahogany)
  k.box(0, 0.14, -0.60, 3.58, 1.04, 0.64, mahogany)
  k.box(0, 0.26, -0.27, 3.12, 0.78, 0.06, mahoganyTrim)
  // 3 brass foot pedals
  for (const px of [-0.24, 0, 0.24]) k.box(px, 0.10, -0.18, 0.09, 0.06, 0.22, brass)
  // Console support legs under keybed
  for (const sx of [-1.64, 1.64]) {
    k.box(sx, 0, 0.02, 0.18, 1.14, 0.18, mahogany)
    k.cyl(sx, 0.06, 0.02, 0.10, 0.10, brass)
  }
  // Keybed + cheek blocks
  k.box(0, 1.14, -0.22, 3.68, 0.16, 0.80, mahogany)
  for (const sx of [-1.72, 1.72]) k.box(sx, 1.30, -0.02, 0.22, 0.24, 0.38, mahoganyTrim)
  // White & black piano keys
  k.box(0, 1.30, -0.02, 3.22, 0.08, 0.34, ivory)
  const blackPattern = [1, 1, 0, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1]
  for (let i = 0; i < blackPattern.length; i++) {
    if (!blackPattern[i]) continue
    const kx = -1.46 + i * 0.152
    k.box(kx, 1.36, -0.08, 0.085, 0.06, 0.20, ebony)
  }
  // Tall upper case + lid + music desk
  k.box(0, 1.30, -0.60, 3.64, 1.18, 0.66, mahogany)
  k.box(0, 1.44, -0.26, 3.32, 0.90, 0.05, mahoganyTrim)
  k.box(0, 2.48, -0.58, 3.74, 0.08, 0.72, mahoganyTrim)
  // Sheet music resting on music rail
  k.box(0, 1.54, -0.18, 1.16, 0.06, 0.12, mahogany)
  k.box(0, 1.58, -0.20, 0.96, 0.54, 0.04, ivory, 0, -0.16)
  k.box(0, 1.60, -0.17, 0.04, 0.50, 0.03, parchment, 0, -0.16)
  for (const ny of [1.72, 1.84, 1.96]) {
    k.box(-0.24, ny, -0.17, 0.32, 0.03, 0.02, charcoal, 0, -0.16)
    k.box(0.24, ny, -0.17, 0.32, 0.03, 0.02, charcoal, 0, -0.16)
  }
  // Matching piano bench (x=0, z=0.42..0.94)
  for (const sx of [-0.72, 0.72]) {
    for (const sz of [0.46, 0.88]) k.box(sx, 0, sz, 0.12, 0.76, 0.12, mahogany)
  }
  k.box(0, 0.70, 0.67, 1.60, 0.10, 0.54, mahogany)
  k.box(0, 0.80, 0.67, 1.54, 0.12, 0.50, burgundy)
}

function hmGrandPiano(k: Kit) {
  // Concert ebony grand piano (3x2: x=-2.85..2.85, z=-1.85..1.85)
  // Keyboard faces +Z (z=0.58..0.94), grand curved tail sweeps back to z=-1.80
  // 3 turned ebony legs with brass casters
  const legs: ReadonlyArray<readonly [number, number]> = [
    [-1.92, 0.42],
    [1.46, 0.42],
    [-0.92, -1.42],
  ]
  for (const [lx, lz] of legs) {
    k.cyl(lx, 0, lz, 0.10, 0.14, brass)
    k.cyl(lx, 0.14, lz, 0.13, 1.04, ebony, 0.17)
  }
  // Pedal lyre & 3 brass pedals
  k.box(-0.22, 0.14, 0.04, 0.62, 0.12, 0.18, ebony)
  for (const sx of [-0.46, 0.02]) k.cyl(sx, 0.26, 0.04, 0.045, 0.92, brass)
  for (const px of [-0.36, -0.22, -0.08]) k.box(px, 0.16, 0.16, 0.08, 0.05, 0.20, brass)

  // Curved S-tail grand piano body rim (y=1.18..1.68)
  // Layered body slabs creating the iconic grand silhouette
  k.box(-0.22, 1.18, 0.24, 3.68, 0.48, 0.96, ebony)
  k.box(-0.56, 1.18, -0.44, 3.00, 0.48, 0.94, ebony)
  k.box(-1.02, 1.18, -1.04, 2.08, 0.48, 0.86, ebony)
  k.cyl(-1.06, 1.18, -1.16, 0.98, 0.48, ebony)
  k.cyl(0.46, 1.18, -0.26, 0.72, 0.48, ebony)

  // Golden cast-iron soundboard harp & piano strings inside!
  k.box(-0.34, 1.64, -0.14, 2.76, 0.06, 1.06, gold)
  k.cyl(-1.06, 1.64, -1.10, 0.84, 0.06, gold)
  k.box(-0.22, 1.69, 0.26, 2.86, 0.06, 0.12, crimson)
  for (let i = 0; i < 8; i++) {
    const sx = -1.42 + i * 0.34
    const len = 1.96 - i * 0.16
    k.box(sx, 1.70, 0.22 - len / 2, 0.03, 0.03, len, brass)
  }

  // Propped open concert lid (hinged along left spine x=-2.02, rising toward +X)
  const lidTilt = 0.42
  k.box(-0.62, 2.20, -0.10, 3.04, 0.09, 1.48, ebony, lidTilt)
  k.box(-1.12, 1.98, -1.04, 1.96, 0.09, 1.16, ebony, lidTilt)
  // Brass prop stick supporting the open lid
  k.cyl(0.76, 1.66, 0.16, 0.04, 1.16, brass, 0.04, -0.06)

  // Keybed & full ivory/ebony keyboard (z=0.58..0.96)
  k.box(-0.22, 1.18, 0.78, 3.60, 0.14, 0.46, ebony)
  for (const sx of [-1.92, 1.48]) k.box(sx, 1.32, 0.78, 0.20, 0.20, 0.44, ebony)
  k.box(-0.22, 1.32, 0.80, 3.18, 0.08, 0.34, ivory)
  const blackKeys = [1, 1, 0, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1]
  for (let i = 0; i < blackKeys.length; i++) {
    if (!blackKeys[i]) continue
    k.box(-1.68 + i * 0.152, 1.38, 0.74, 0.085, 0.06, 0.20, ebony)
  }
  // Music stand & open score
  k.box(-0.22, 1.68, 0.48, 1.24, 0.48, 0.05, ebony, 0, -0.20)
  k.box(-0.22, 1.72, 0.52, 1.04, 0.42, 0.04, ivory, 0, -0.20)
  // Velvet concert piano bench (z=1.24..1.80)
  for (const sx of [-0.96, 0.52]) {
    for (const sz of [1.28, 1.74]) k.box(sx, 0, sz, 0.12, 0.76, 0.12, ebony)
  }
  k.box(-0.22, 0.72, 1.51, 1.66, 0.10, 0.56, ebony)
  k.box(-0.22, 0.82, 1.51, 1.58, 0.14, 0.52, crimson)
}

function hmArtEasel(k: Kit) {
  // Tripod wood easel (x=-0.16, z=-0.80..0.44, y=0..2.86)
  k.box(-0.44, 0, 0.06, 0.10, 2.86, 0.10, beech, -0.19, -0.12)
  k.box(0.12, 0, 0.06, 0.10, 2.86, 0.10, beech, 0.19, -0.12)
  k.box(-0.16, 0, -0.44, 0.10, 2.80, 0.10, oak, 0, 0.23)
  // Cross brace & canvas ledge
  k.box(-0.16, 1.22, 0.14, 1.24, 0.10, 0.22, oak)
  k.box(-0.16, 2.52, -0.06, 0.24, 0.12, 0.16, oakDark)
  // Stretched oil canvas tilted back slightly (rx=-0.14)
  const tilt = -0.14
  k.box(-0.16, 1.32, 0.04, 1.22, 1.24, 0.08, oakDark, 0, tilt)
  k.box(-0.16, 1.38, 0.08, 1.10, 1.12, 0.04, sky, 0, tilt)
  // Painted landscape oil scene on canvas!
  k.box(-0.16, 1.38, 0.10, 1.08, 0.42, 0.03, leaf, 0, tilt)
  k.box(-0.34, 1.78, 0.07, 0.54, 0.28, 0.03, lavender, 0, tilt)
  k.box(0.14, 1.76, 0.07, 0.46, 0.22, 0.03, slate, 0, tilt)
  k.cyl(0.20, 2.22, 0.02, 0.12, 0.04, yellow, 0.12, 0, PI / 2 + tilt)
  k.box(-0.36, 2.22, 0.02, 0.30, 0.10, 0.03, white, 0, tilt)
  k.box(0.08, 1.56, 0.09, 0.22, 0.18, 0.03, ivory, 0, tilt)
  k.box(0.08, 1.72, 0.08, 0.26, 0.10, 0.03, coral, 0, tilt)
  // Side wooden stool with palette & paint jar (x=0.64, z=0.46)
  roundStool(k, 0.64, 0.46, 0.72, 0.28, oakDark, beech)
  // Painter's palette + paint dabs
  k.cyl(0.56, 0.85, 0.52, 0.22, 0.04, oak)
  k.cyl(0.46, 0.89, 0.58, 0.045, 0.03, red)
  k.cyl(0.58, 0.89, 0.62, 0.045, 0.03, yellow)
  k.cyl(0.68, 0.89, 0.54, 0.045, 0.03, royal)
  k.cyl(0.54, 0.89, 0.44, 0.045, 0.03, emerald)
  // Brush bucket + brushes
  k.cyl(0.76, 0.85, 0.34, 0.10, 0.20, chrome)
  k.cyl(0.74, 1.00, 0.34, 0.02, 0.22, coral, 0.02, 0.18)
  k.cyl(0.78, 1.00, 0.36, 0.02, 0.24, navy, 0.02, -0.14)
}

function hmGuitarAmp(k: Kit) {
  // Classic black combo guitar amp (x=-0.34, z=-0.46, y=0..1.44)
  k.box(-0.34, 0.06, -0.46, 1.18, 1.32, 0.70, ebony)
  for (const fx of [-0.82, 0.14]) {
    for (const fz of [-0.72, -0.20]) k.cyl(fx, 0, fz, 0.07, 0.06, charcoal)
  }
  // Silver woven grille cloth + badge
  k.box(-0.34, 0.18, -0.10, 1.02, 0.90, 0.04, slate)
  k.box(-0.34, 0.66, -0.07, 0.42, 0.10, 0.03, chrome)
  // Top gold control panel & knobs
  k.box(-0.34, 1.12, -0.10, 1.04, 0.20, 0.05, brass)
  for (let i = 0; i < 5; i++) {
    cylZ(k, -0.74 + i * 0.20, 1.22, -0.06, 0.045, 0.05, ebony)
  }
  // Top carry handle
  k.box(-0.34, 1.44, -0.46, 0.42, 0.06, 0.09, leather)
  for (const hx of [-0.52, -0.16]) k.box(hx, 1.38, -0.46, 0.06, 0.08, 0.10, chrome)

  // Metal A-frame guitar stand (x=0.44, z=0.30, angled slightly)
  const gx = 0.44, gz = 0.30, gyRot = -0.28
  k.box(gx, 0, gz + 0.10, 0.56, 0.07, 0.58, charcoal, 0, 0, gyRot)
  k.box(gx, 0.06, gz - 0.08, 0.10, 1.02, 0.08, charcoal, 0, 0.18, gyRot)
  // Vintage cherry-red electric guitar body
  k.box(gx, 0.26, gz + 0.04, 0.64, 0.58, 0.14, red, 0, -0.10, gyRot)
  k.box(gx - 0.14, 0.72, gz + 0.02, 0.22, 0.34, 0.13, red, 0, -0.10, gyRot)
  k.box(gx + 0.16, 0.70, gz + 0.02, 0.18, 0.26, 0.13, red, 0, -0.10, gyRot)
  // Cream pickguard, pickups & chrome bridge
  k.box(gx + 0.02, 0.40, gz + 0.11, 0.42, 0.36, 0.04, ivory, 0, -0.10, gyRot)
  k.box(gx, 0.44, gz + 0.14, 0.26, 0.06, 0.04, chrome, 0, -0.10, gyRot)
  k.box(gx, 0.64, gz + 0.13, 0.24, 0.06, 0.04, ebony, 0, -0.10, gyRot)
  // Maple neck, rosewood fretboard & strings
  k.box(gx, 0.94, gz - 0.04, 0.14, 0.96, 0.08, beech, 0, -0.10, gyRot)
  k.box(gx, 0.94, gz + 0.01, 0.12, 0.94, 0.03, walnut, 0, -0.10, gyRot)
  k.box(gx, 0.94, gz + 0.03, 0.06, 0.92, 0.015, chrome, 0, -0.10, gyRot)
  // Headstock + chrome tuners
  k.box(gx + 0.02, 1.88, gz - 0.13, 0.20, 0.32, 0.07, beech, 0, -0.10, gyRot)
  for (let i = 0; i < 3; i++) {
    cylX(k, gx - 0.10, 1.94 + i * 0.09, gz - 0.13, 0.03, 0.06, chrome)
  }
  // Instrument cable loop on floor
  k.cyl(-0.08, 0, 0.44, 0.26, 0.04, charcoal)
  k.cyl(-0.08, 0.01, 0.44, 0.18, 0.05, ebony)
}

function hmPotteryWheel(k: Kit) {
  // Electric pottery wheel (x=-0.18, z=-0.28, y=0..1.08)
  for (let i = 0; i < 3; i++) {
    const a = (i * PI * 2) / 3 + PI / 6
    k.cyl(-0.18 + cos(a) * 0.40, 0, -0.28 + sin(a) * 0.40, 0.06, 0.84, slate)
  }
  // Motor body & teal splash pan
  k.box(-0.18, 0.64, -0.28, 0.82, 0.22, 0.82, steel)
  k.cyl(-0.18, 0.84, -0.28, 0.52, 0.22, teal, 0.56)
  k.cyl(-0.18, 1.02, -0.28, 0.44, 0.06, chrome)
  // Wet terracotta clay vase being thrown on wheel!
  k.cyl(-0.18, 1.08, -0.28, 0.18, 0.16, terracotta, 0.26)
  k.cyl(-0.18, 1.24, -0.28, 0.26, 0.22, terracotta, 0.14)
  k.cyl(-0.18, 1.46, -0.28, 0.14, 0.16, terracotta, 0.18)
  k.cyl(-0.18, 1.62, -0.28, 0.18, 0.06, oakDark, 0.16)
  // Speed foot pedal
  k.box(0.46, 0, 0.12, 0.22, 0.08, 0.34, charcoal)
  k.box(0.46, 0.08, 0.12, 0.18, 0.06, 0.28, slate, 0, 0.24)
  // Slurry water basin & yellow sponge (back-right)
  k.cyl(0.60, 0, -0.58, 0.24, 0.44, cream, 0.28)
  k.cyl(0.60, 0.40, -0.58, 0.24, 0.05, 0xa88f78)
  k.box(0.78, 0.42, -0.46, 0.12, 0.09, 0.12, yellow)
  // Low potter's wooden stool (front)
  roundStool(k, -0.14, 0.58, 0.68, 0.32, oakDark, oak)
}

// =============================================================================
// Hobby — Media & Gaming (5)
// =============================================================================

function hgRetroArcade(k: Kit, lamp: Kit) {
  // Upright retro arcade cabinet (x=-0.84..0.84, z=-0.90..0.82, y=0..3.14)
  // Main lower cabinet body
  k.box(0, 0, -0.14, 1.62, 1.42, 1.46, navy)
  // Side racing stripe accents (yellow + coral T-molding)
  for (const sx of [-0.82, 0.82]) {
    k.box(sx, 0.04, -0.14, 0.05, 1.38, 1.48, yellow)
    k.box(sx, 1.42, -0.34, 0.05, 1.70, 1.08, yellow)
    k.box(sx, 0.24, -0.10, 0.07, 0.22, 1.24, coral)
    k.box(sx, 1.72, -0.34, 0.07, 0.24, 0.92, cyan)
  }
  // Coin door on lower front
  k.box(0, 0.38, 0.59, 0.72, 0.64, 0.06, ebony)
  for (const cx of [-0.16, 0.16]) lamp.box(cx, 0.68, 0.63, 0.12, 0.14, 0.03, coral)
  // Control deck projecting forward (z=0.14..0.80)
  k.box(0, 1.42, 0.42, 1.62, 0.22, 0.76, ebony)
  k.box(0, 1.62, 0.46, 1.54, 0.05, 0.64, royal)
  // 2 ball-top joysticks + 6 colorful arcade buttons
  for (const [jx, ballC] of [[-0.48, red], [0.14, cyan]] as const) {
    k.cyl(jx, 1.66, 0.46, 0.03, 0.16, chrome)
    k.cyl(jx, 1.80, 0.46, 0.085, 0.14, ballC)
  }
  const btns: ReadonlyArray<readonly [number, number, number]> = [
    [-0.24, 0.44, yellow], [-0.12, 0.52, leaf], [-0.02, 0.42, coral],
    [0.36, 0.44, yellow], [0.48, 0.52, pink], [0.58, 0.42, mint],
  ]
  for (const [bx, bz, bc] of btns) k.cyl(bx, 1.66, bz, 0.055, 0.06, bc)
  // Upper cabinet + recessed CRT display
  k.box(0, 1.42, -0.36, 1.62, 1.32, 1.04, navy)
  k.box(0, 1.66, 0.16, 1.44, 0.96, 0.12, ebony, 0, -0.20)
  lamp.box(0, 1.76, 0.22, 1.24, 0.74, 0.06, coolGlow, 0, -0.20)
  // Tiny retro pixel elements framed on CRT bezel
  k.box(-0.34, 2.26, 0.18, 0.18, 0.08, 0.04, coral, 0, -0.20)
  k.box(0.28, 2.18, 0.20, 0.16, 0.08, 0.04, yellow, 0, -0.20)
  // Top backlit marquee hood (y=2.74..3.14)
  k.box(0, 2.74, -0.18, 1.66, 0.40, 1.38, navy)
  lamp.box(0, 2.80, 0.51, 1.44, 0.28, 0.05, 0xffd56b)
}

function hgPoolTable(k: Kit) {
  // Classic walnut & green baize pool table (3x2: x=-2.78..2.78, z=-1.66..1.66)
  for (const sx of [-2.22, 2.22]) {
    for (const sz of [-1.18, 1.18]) {
      k.cyl(sx, 0, sz, 0.18, 0.14, brass)
      k.cyl(sx, 0.14, sz, 0.22, 0.96, walnut, 0.26)
    }
  }
  // Apron & green felt playing bed
  k.box(0, 0.96, 0, 5.18, 0.46, 2.94, walnut)
  k.box(0, 1.38, 0, 4.98, 0.10, 2.74, greenFelt)
  // Mahogany cushion rails around perimeter
  for (const sz of [-1.48, 1.48]) {
    k.box(-1.24, 1.42, sz, 2.18, 0.18, 0.34, mahogany)
    k.box(1.24, 1.42, sz, 2.18, 0.18, 0.34, mahogany)
    // White aiming diamonds along rails
    for (const dx of [-1.78, -1.24, -0.70, 0.70, 1.24, 1.78]) {
      k.box(dx, 1.59, sz, 0.07, 0.03, 0.07, ivory)
    }
  }
  for (const sx of [-2.60, 2.60]) {
    k.box(sx, 1.42, 0, 0.34, 0.18, 2.52, mahogany)
    for (const dz of [-0.66, 0, 0.66]) k.box(sx, 1.59, dz, 0.07, 0.03, 0.07, ivory)
  }
  // 6 leather pockets + net drop baskets
  const pockets: ReadonlyArray<readonly [number, number]> = [
    [-2.52, -1.42], [0, -1.46], [2.52, -1.42],
    [-2.52, 1.42], [0, 1.46], [2.52, 1.42],
  ]
  for (const [px, pz] of pockets) {
    k.cyl(px, 1.42, pz, 0.21, 0.20, leather)
    k.cyl(px, 1.46, pz, 0.15, 0.17, ebony)
    k.cyl(px, 1.10, pz, 0.15, 0.32, charcoal)
  }
  // Triangular rack of colorful billiard balls (right side)
  const ballColors = [
    yellow,
    royal, red,
    plum, ebony, coral,
    emerald, burgundy, yellow, royal,
  ]
  let idx = 0
  for (let row = 0; row < 4; row++) {
    for (let j = 0; j <= row; j++) {
      const bx = 0.72 + row * 0.22
      const bz = (j - row / 2) * 0.24
      k.cyl(bx, 1.48, bz, 0.095, 0.17, ballColors[idx++ % ballColors.length])
    }
  }
  // White cue ball (left)
  k.cyl(-1.32, 1.48, 0.08, 0.095, 0.17, ivory)
  // Two pool cues resting along the table & blue chalk cube
  cylX(k, -0.10, 1.64, 1.48, 0.038, 3.00, beech, 0.022)
  cylX(k, -1.96, 1.64, 1.48, 0.044, 0.80, walnut, 0.038)
  cylX(k, 0.36, 1.64, -1.48, 0.038, 3.10, beech, 0.022, true)
  k.box(-2.56, 1.60, 0.96, 0.11, 0.10, 0.11, royal)
}

function hgBoardGameTable(k: Kit) {
  // Square/chamfered walnut board-game table (2x2: x=-1.92..1.92, z=-1.92..1.92)
  // Central pedestal + 4 splayed feet
  k.cyl(0, 0.12, 0, 0.28, 1.18, walnut, 0.22)
  for (let i = 0; i < 4; i++) {
    const a = (i * PI) / 2 + PI / 4
    k.box(sin(a) * 0.44, 0, cos(a) * 0.44, 0.18, 0.16, 0.92, mahogany, 0, 0, a)
  }
  // Tabletop + raised perimeter rail + sage game felt
  k.box(0, 1.26, 0, 2.34, 0.14, 2.34, walnut)
  k.box(0, 1.38, 0, 1.94, 0.06, 1.94, sage)
  for (const s of [-1.07, 1.07]) {
    k.box(0, 1.38, s, 2.36, 0.10, 0.20, mahogany)
    k.box(s, 1.38, 0, 0.20, 0.10, 1.96, mahogany)
  }
  // Game board in center + meeples, chips & dice
  k.box(0, 1.44, 0, 1.24, 0.04, 1.24, cream)
  const boardTiles: ReadonlyArray<readonly [number, number, number]> = [
    [-0.42, -0.42, coral], [0, -0.42, yellow], [0.42, -0.42, royal],
    [-0.42, 0, emerald], [0, 0, gold], [0.42, 0, plum],
    [-0.42, 0.42, sky], [0, 0.42, terracotta], [0.42, 0.42, teal],
  ]
  for (const [bx, bz, bc] of boardTiles) k.box(bx, 1.47, bz, 0.34, 0.025, 0.34, bc)
  // Player pawns
  for (const [px, pz, pc] of [[-0.42, 0.42, red], [0.42, -0.42, royal], [-0.42, -0.42, yellow], [0.42, 0.42, emerald]] as const) {
    k.cyl(px, 1.49, pz, 0.065, 0.18, pc, 0.035)
    k.cyl(px, 1.66, pz, 0.055, 0.07, pc)
  }
  // Chip stacks & card decks around edges
  for (const [cx, cz, cc] of [[-0.76, 0.56, red], [-0.76, 0.34, royal], [0.76, -0.56, yellow], [0.76, -0.34, emerald]] as const) {
    k.cyl(cx, 1.44, cz, 0.09, 0.14, cc)
  }
  k.box(-0.74, 1.44, -0.62, 0.22, 0.08, 0.30, ivory)
  k.box(0.74, 1.44, 0.62, 0.22, 0.08, 0.30, burgundy)
  k.box(0.08, 1.49, 0.10, 0.09, 0.09, 0.09, white)
  k.box(-0.10, 1.49, -0.06, 0.09, 0.09, 0.09, white)
  // 4 comfortable chairs around all 4 sides (outer edge at +-1.88)
  const seats: ReadonlyArray<readonly [number, number, number]> = [
    [0, 1.48, 0],
    [0, -1.48, PI],
    [1.48, 0, PI / 2],
    [-1.48, 0, -PI / 2],
  ]
  for (const [sx, sz, rot] of seats) {
    const dx = sin(rot), dz = cos(rot)
    const rx = cos(rot), rz = -sin(rot)
    for (const u of [-0.30, 0.30]) {
      for (const v of [-0.26, 0.26]) {
        k.box(sx + rx * u + dx * v, 0, sz + rz * u + dz * v, 0.10, 0.74, 0.10, walnut, 0, 0, rot)
      }
    }
    k.box(sx, 0.72, sz, 0.76, 0.12, 0.68, walnut, 0, 0, rot)
    k.box(sx, 0.84, sz, 0.68, 0.09, 0.58, navy, 0, 0, rot)
    k.box(sx + dx * 0.30, 0.84, sz + dz * 0.30, 0.76, 0.86, 0.12, walnut, 0, 0, rot)
    k.box(sx + dx * 0.24, 0.98, sz + dz * 0.24, 0.64, 0.62, 0.08, navy, 0, 0, rot)
  }
}

function hgProjectorScreen(k: Kit) {
  // Wall-mounted wide home cinema screen (2x1 wall: y=1.40..3.10, back flush at z=-0.96)
  // Top motorized cassette housing (y=2.90..3.10)
  k.box(0, 2.90, -0.82, 3.76, 0.20, 0.28, white)
  for (const sx of [-1.86, 1.86]) k.box(sx, 2.89, -0.82, 0.08, 0.21, 0.30, charcoal)
  // Wall mount brackets flush at z=-0.96
  for (const bx of [-1.52, 1.52]) k.box(bx, 2.86, -0.94, 0.14, 0.24, 0.04, slate)
  // Screen black border backing (y=1.48..2.90, z=-0.94..-0.86)
  k.box(0, 1.48, -0.90, 3.58, 1.42, 0.08, ebony)
  // Weighted bottom tension bar (y=1.40..1.48)
  k.box(0, 1.40, -0.88, 3.64, 0.08, 0.12, charcoal)
  k.cyl(0, 1.38, -0.82, 0.04, 0.04, chrome)
  // Matte white projection canvas + soft cinematic projected scene detail
  k.box(0, 1.56, -0.85, 3.36, 1.26, 0.03, ivory)
  // Projected twilight cinema scene (soft horizon, indigo sky, moon, silhouette hills)
  k.box(0, 2.24, -0.83, 3.32, 0.56, 0.015, 0x3b5284)
  k.box(0, 1.94, -0.83, 3.32, 0.30, 0.015, 0xe89c74)
  k.box(0, 1.58, -0.83, 3.32, 0.36, 0.015, 0x263859)
  cylZ(k, 0.96, 2.52, -0.82, 0.18, 0.02, 0xfff3c4)
  k.box(-0.78, 1.86, -0.82, 1.12, 0.26, 0.015, 0x1f2d47)
  k.box(0.62, 1.82, -0.82, 1.36, 0.20, 0.015, 0x293b5c)
  k.box(-1.08, 2.08, -0.82, 0.14, 0.36, 0.015, white)
  k.box(-1.08, 2.40, -0.82, 0.16, 0.10, 0.015, yellow)
}

function hgMiniBar(k: Kit, lamp: Kit) {
  // Back illuminated bottle display cabinet (z=-0.94..-0.54, y=0..2.72)
  k.box(0, 0, -0.74, 3.56, 2.72, 0.38, walnut)
  k.box(0, 1.56, -0.72, 3.32, 1.06, 0.30, mahogany)
  for (const sy of [1.58, 2.14, 2.68]) k.box(0, sy, -0.70, 3.48, 0.08, 0.42, walnut)
  // Glowing warm amber shelf backlights
  lamp.box(0, 1.68, -0.84, 3.16, 0.12, 0.05, 0xffd27d)
  lamp.box(0, 2.24, -0.84, 3.16, 0.12, 0.05, 0xffd27d)
  // Liquor bottles across both illuminated shelves
  const bottles: ReadonlyArray<readonly [number, number, number]> = [
    [-1.36, 0.34, emerald], [-1.02, 0.40, mustard], [-0.66, 0.36, burgundy],
    [-0.28, 0.42, royal], [0.10, 0.34, coral], [0.48, 0.40, teal],
    [0.86, 0.36, emerald], [1.24, 0.42, gold],
  ]
  for (const [bx, bh, bc] of bottles) {
    k.cyl(bx, 1.66, -0.68, 0.09, bh * 0.72, bc)
    k.cyl(bx, 1.66 + bh * 0.72, -0.68, 0.045, bh * 0.28, gold)
  }
  for (let i = 0; i < 6; i++) {
    const bx = -1.20 + i * 0.48
    k.cyl(bx, 2.22, -0.68, 0.095, 0.30, bottles[i + 1][2])
    k.cyl(bx, 2.52, -0.68, 0.04, 0.11, cream)
  }
  // Front bar counter (z=-0.42..0.32, y=0..1.74)
  k.box(0, 0, -0.06, 3.72, 1.64, 0.68, walnut)
  // Vertical slatted front trim + brass footrail
  for (let i = -8; i <= 8; i++) {
    k.box(i * 0.21, 0.10, 0.28, 0.10, 1.44, 0.05, mahogany)
  }
  cylX(k, 0, 0.24, 0.34, 0.04, 3.54, brass)
  // Under-bar warm accent light strip
  lamp.box(0, 1.56, 0.31, 3.44, 0.06, 0.04, 0xffcf73)
  // Polished cream marble countertop
  k.box(0, 1.64, -0.04, 3.84, 0.12, 0.80, ivory)
  // Cocktail shaker, ice bucket & 2 cocktail glasses on bar top
  k.cyl(-0.88, 1.76, -0.04, 0.11, 0.32, chrome, 0.07)
  k.cyl(-0.88, 2.08, -0.04, 0.055, 0.08, chrome)
  k.cyl(-0.46, 1.76, -0.08, 0.14, 0.24, steel, 0.16)
  for (const [gx, drinkC] of [[0.56, coral], [1.04, mint]] as const) {
    k.cyl(gx, 1.76, 0.06, 0.08, 0.03, chrome)
    k.cyl(gx, 1.79, 0.06, 0.025, 0.16, chrome)
    k.cyl(gx, 1.95, 0.06, 0.04, 0.12, drinkC, 0.11)
  }
  // Two high barstools (x=-0.90 & +0.90, z=0.64)
  for (const sx of [-0.90, 0.90]) {
    k.cyl(sx, 0, 0.64, 0.24, 0.06, brass)
    k.cyl(sx, 0.06, 0.64, 0.06, 1.06, brass)
    for (let i = 0; i < 6; i++) {
      const a = (i * PI) / 3
      k.box(sx + sin(a) * 0.20, 0.42, 0.64 + cos(a) * 0.20, 0.20, 0.04, 0.04, chrome, 0, 0, a)
    }
    k.cyl(sx, 1.12, 0.64, 0.28, 0.14, tanLeather)
    k.box(sx, 1.24, 0.86, 0.44, 0.22, 0.10, leather)
  }
}

// =============================================================================
// Hobby — Fitness & Crafts (5)
// =============================================================================

function hcTreadmill(k: Kit) {
  // Modern home treadmill along X (rear x=-1.84, front motor/console x=+1.84, z=-0.64..0.64)
  // Rubber feet & deck frame
  for (const fx of [-1.66, 0.0, 1.56]) {
    for (const fz of [-0.52, 0.52]) k.box(fx, 0, fz, 0.24, 0.12, 0.14, ebony)
  }
  k.box(-0.08, 0.12, 0, 3.44, 0.22, 1.22, charcoal)
  // Sport accent side rails
  for (const sz of [-0.57, 0.57]) k.box(-0.24, 0.34, sz, 3.04, 0.06, 0.10, coral)
  // Dark charcoal running belt with subtle tread lines
  k.box(-0.26, 0.34, 0, 2.94, 0.06, 0.98, ebony)
  for (let i = -3; i <= 2; i++) k.box(i * 0.48, 0.39, 0, 0.04, 0.02, 0.86, slate)
  // Front motor hood (+X)
  k.box(1.48, 0.16, 0, 0.72, 0.46, 1.20, slate)
  k.box(1.52, 0.56, 0, 0.62, 0.08, 1.08, charcoal)
  // Upright console columns & side handrails
  for (const sz of [-0.54, 0.54]) {
    k.box(1.38, 0.54, sz, 0.14, 1.56, 0.12, charcoal, 0.16)
    k.box(0.88, 1.66, sz, 0.96, 0.10, 0.10, slate, 0.12)
    k.box(0.68, 1.64, sz, 0.34, 0.12, 0.12, chrome, 0.12)
  }
  // Tilted LCD dashboard console
  k.box(1.24, 1.98, 0, 0.52, 0.22, 1.24, charcoal, 0.46)
  k.box(1.16, 2.08, 0, 0.38, 0.08, 0.74, ebony, 0.46)
  k.box(1.14, 2.12, 0, 0.26, 0.04, 0.62, cyan, 0.46)
  k.box(1.06, 1.96, 0, 0.08, 0.06, 0.12, red)
  // Water bottle in console holder
  k.cyl(1.30, 1.98, 0.46, 0.09, 0.32, sky)
  k.cyl(1.30, 2.30, 0.46, 0.05, 0.07, white)
}

function hcSpinBike(k: Kit) {
  // Indoor cycling spin bike (x=-0.88..0.88, z=-0.56..0.56)
  // Floor stabilizer bars + rubber end caps
  for (const sx of [-0.72, 0.72]) {
    k.box(sx, 0, 0, 0.14, 0.10, 1.04, charcoal)
    for (const sz of [-0.48, 0.48]) k.cyl(sx, 0, sz, 0.07, 0.12, ebony)
  }
  // Main structural matte-black V/X frame
  k.box(0, 0.10, 0, 1.44, 0.14, 0.16, charcoal)
  k.box(-0.24, 0.20, 0, 0.14, 0.92, 0.16, ebony, -0.52)
  k.box(0.24, 0.20, 0, 0.14, 0.96, 0.16, ebony, 0.46)
  k.box(0, 0.86, 0, 0.92, 0.12, 0.14, charcoal)
  // Signature crimson-red flywheel (+X)
  cylZ(k, 0.52, 0.72, 0, 0.40, 0.14, red)
  cylZ(k, 0.52, 0.72, 0, 0.14, 0.18, chrome)
  // Brake caliper & red resistance knob
  k.box(0.46, 1.10, 0, 0.18, 0.12, 0.20, charcoal)
  k.cyl(0.46, 1.22, 0, 0.07, 0.09, red)
  // Crankset, chain guard & pedals
  cylZ(k, -0.10, 0.56, 0, 0.16, 0.18, slate)
  k.box(-0.10, 0.42, 0.20, 0.06, 0.26, 0.05, chrome)
  k.box(-0.10, 0.40, 0.30, 0.22, 0.06, 0.16, ebony)
  k.box(-0.10, 0.58, -0.20, 0.06, 0.26, 0.05, chrome)
  k.box(-0.10, 0.80, -0.30, 0.22, 0.06, 0.16, ebony)
  // Chrome seatpost & racing saddle (-X)
  k.box(-0.48, 0.92, 0, 0.09, 0.58, 0.09, chrome, 0.16)
  k.box(-0.56, 1.46, 0, 0.46, 0.12, 0.24, ebony)
  k.box(-0.62, 1.54, 0, 0.24, 0.06, 0.18, red)
  // Chrome handlebar post, multi-grip curved handlebars & mini monitor
  k.box(0.42, 0.96, 0, 0.09, 0.72, 0.09, chrome, -0.18)
  k.box(0.52, 1.66, 0, 0.12, 0.10, 0.76, ebony)
  for (const sz of [-0.36, 0.36]) {
    k.box(0.38, 1.70, sz, 0.36, 0.08, 0.08, red, 0.26)
  }
  k.box(0.52, 1.74, 0, 0.16, 0.14, 0.24, slate, 0.36)
  // Water bottle on frame
  k.cyl(0.06, 0.98, 0, 0.075, 0.28, cyan, 0.075, -0.45)
}

function hcDumbbellRack(k: Kit) {
  // 2-tier heavy steel dumbbell rack (x=-1.86..0.92, z=-0.86..0.38)
  for (const sx of [-1.72, 0.78]) {
    k.box(sx, 0, -0.24, 0.16, 0.10, 1.14, ebony)
    k.box(sx, 0.08, -0.58, 0.14, 1.38, 0.14, charcoal, 0, 0.18)
    k.box(sx, 0.08, 0.10, 0.14, 1.24, 0.14, charcoal, 0, -0.18)
  }
  // Slanted upper & lower steel trays
  k.box(-0.47, 0.56, -0.20, 2.66, 0.09, 0.72, slate, 0, 0.16)
  k.box(-0.47, 0.50, 0.16, 2.66, 0.10, 0.06, ebony)
  k.box(-0.47, 1.22, -0.34, 2.66, 0.09, 0.62, slate, 0, 0.16)
  k.box(-0.47, 1.16, -0.02, 2.66, 0.10, 0.06, ebony)

  // Upper tier: 5 graduated colorful fitness dumbbells
  const upper: ReadonlyArray<readonly [number, number, number]> = [
    [-1.44, 0.11, mint],
    [-0.96, 0.125, sky],
    [-0.48, 0.14, coral],
    [0.02, 0.155, lavender],
    [0.52, 0.17, slate],
  ]
  for (const [dx, r, c] of upper) {
    cylZ(k, dx, 1.31 + r, -0.34, 0.04, 0.48, chrome)
    for (const dz of [-0.52, -0.16]) cylZ(k, dx, 1.31 + r, dz, r, 0.11, c)
  }
  // Lower tier: 4 heavy gym dumbbells
  const lower: ReadonlyArray<readonly [number, number]> = [
    [-1.36, 0.19],
    [-0.78, 0.21],
    [-0.18, 0.23],
    [0.44, 0.25],
  ]
  for (const [dx, r] of lower) {
    cylZ(k, dx, 0.65 + r, -0.20, 0.05, 0.58, chrome)
    for (const dz of [-0.42, 0.02]) cylZ(k, dx, 0.65 + r, dz, r, 0.14, ebony)
  }
  // Side yoga mat & foam roller bin (x=1.44, z=-0.24)
  k.box(1.44, 0, -0.24, 0.84, 0.80, 0.88, slate)
  k.box(1.44, 0.08, -0.24, 0.72, 0.74, 0.76, charcoal)
  k.cyl(1.24, 0.12, -0.44, 0.14, 1.44, sage, 0.14, 0.08)
  k.cyl(1.62, 0.12, -0.42, 0.14, 1.38, lavender, 0.14, -0.07)
  k.cyl(1.28, 0.12, -0.04, 0.14, 1.48, coral, 0.14, 0.05, 0.06)
  k.cyl(1.62, 0.12, -0.04, 0.13, 1.24, teal, 0.13, -0.05, -0.05)
}

function hcSewingBench(k: Kit, lamp: Kit) {
  // Craft sewing table (x=-1.90..1.90, z=-0.94..0.24)
  for (const sx of [-1.76, 1.76]) {
    for (const sz of [-0.82, 0.12]) k.box(sx, 0, sz, 0.14, 1.36, 0.14, oakDark)
  }
  // Lower storage shelf + sewing basket & folded cloth
  k.box(0, 0.34, -0.35, 3.48, 0.09, 0.94, oak)
  k.box(-1.02, 0.43, -0.35, 0.92, 0.42, 0.68, beech)
  k.box(0.84, 0.43, -0.35, 0.88, 0.14, 0.62, sky)
  k.box(0.84, 0.57, -0.35, 0.82, 0.14, 0.56, pink)
  k.box(0.84, 0.71, -0.35, 0.76, 0.12, 0.50, yellow)
  // Tabletop + two shallow drawers
  k.box(0, 1.36, -0.35, 3.80, 0.13, 1.16, beech)
  for (const dx of [-0.94, 0.94]) {
    k.box(dx, 1.14, -0.35, 1.56, 0.22, 1.02, oak)
    cylZ(k, dx, 1.25, 0.18, 0.05, 0.05, brass)
  }
  // Vintage mint-green & chrome sewing machine (x=-0.34, z=-0.34)
  k.box(-0.34, 1.49, -0.34, 1.06, 0.12, 0.54, mint)
  k.box(0.06, 1.61, -0.34, 0.28, 0.56, 0.34, mint)
  k.box(-0.34, 1.98, -0.34, 0.94, 0.22, 0.28, mint)
  k.box(-0.74, 1.74, -0.34, 0.16, 0.36, 0.22, ivory)
  k.cyl(-0.74, 1.60, -0.34, 0.025, 0.16, chrome)
  cylX(k, 0.24, 2.08, -0.34, 0.15, 0.08, chrome)
  // Red thread spool on top + draped coral fabric swath
  k.cyl(-0.10, 2.20, -0.34, 0.06, 0.14, red)
  k.box(-0.76, 1.59, -0.18, 0.52, 0.04, 0.62, coral)
  // Colorful fabric rolls & thread stand (right side)
  cylZ(k, 1.32, 1.62, -0.46, 0.13, 0.72, sky)
  cylZ(k, 1.60, 1.62, -0.46, 0.13, 0.72, yellow)
  cylZ(k, 1.46, 1.84, -0.46, 0.13, 0.72, pink)
  // Mini wooden thread rack
  k.box(0.74, 1.49, -0.62, 0.56, 0.08, 0.26, oakDark)
  for (const [tx, tc] of [[0.56, coral], [0.68, yellow], [0.80, royal], [0.92, emerald]] as const) {
    k.cyl(tx, 1.57, -0.62, 0.048, 0.16, tc)
  }
  // Articulated warm craft work lamp (left-back)
  k.cyl(-1.48, 1.49, -0.68, 0.18, 0.08, brass)
  k.box(-1.46, 1.56, -0.66, 0.06, 0.78, 0.06, brass, -0.24)
  k.box(-1.26, 2.26, -0.54, 0.06, 0.42, 0.06, brass, -0.92, 0.36)
  k.cyl(-1.08, 2.28, -0.44, 0.20, 0.18, cream, 0.10)
  lamp.box(-1.08, 2.18, -0.44, 0.22, 0.11, 0.22, warmGlow)
  // Wooden craft stool with quilted seat pad (x=-0.30, z=0.58)
  roundStool(k, -0.30, 0.58, 0.76, 0.32, oakDark, cream)
}

function hcSucculentStand(k: Kit) {
  // 3-tier A-frame cedar ladder plant stand (x=-0.88..0.88, z=-0.86..0.84, y=0..2.32)
  for (const sx of [-0.74, 0.74]) {
    k.box(sx, 0, -0.38, 0.10, 2.34, 0.10, oakDark, 0, 0.26)
    k.box(sx, 0, 0.34, 0.10, 2.34, 0.10, oakDark, 0, -0.26)
    k.box(sx, 2.22, -0.02, 0.12, 0.10, 0.26, oakDark)
  }
  // 3 slatted wood shelves tapering upward
  k.box(0, 0.38, -0.02, 1.58, 0.09, 1.18, oak)
  k.box(0, 1.10, -0.02, 1.54, 0.09, 0.84, oak)
  k.box(0, 1.80, -0.02, 1.50, 0.09, 0.50, oak)
  // Bottom shelf (y=0.47): 4 succulent pots + miniature copper watering can
  succulentPot(k, -0.52, 0.47, -0.32, terracotta, 1)
  succulentPot(k, 0.02, 0.47, -0.28, cream, 0)
  succulentPot(k, 0.52, 0.47, -0.30, mint, 2)
  succulentPot(k, -0.44, 0.47, 0.30, yellow, 0)
  // Copper watering can (bottom front-right)
  k.cyl(0.32, 0.47, 0.28, 0.16, 0.24, oakDark)
  k.cyl(0.54, 0.58, 0.28, 0.035, 0.22, brass, 0.05, -0.82)
  k.box(0.14, 0.54, 0.28, 0.06, 0.18, 0.06, brass)
  // Middle shelf (y=1.19): 3 pots including trailing pearls
  succulentPot(k, -0.48, 1.19, 0.02, pink, 3)
  succulentPot(k, 0.00, 1.19, -0.06, terracotta, 1)
  succulentPot(k, 0.48, 1.19, 0.04, sky, 0)
  // Top shelf (y=1.89): 3 mini ceramic pots
  succulentPot(k, -0.46, 1.89, -0.02, cream, 2)
  succulentPot(k, 0.00, 1.89, -0.02, terracotta, 0)
  succulentPot(k, 0.46, 1.89, -0.02, yellow, 1)
}

export const furniturePart3: Readonly<Record<string, FurnitureBuilder>> = {
  // Study — Desks (5)
  sdOakStudy,
  sdDualGaming,
  sdExecutiveWood,
  sdStandingDesk,
  sdDraftingTable,
  // Study — Bookshelves & Display Cabinets (5)
  sbFiveTierOak,
  sbArchFrench,
  sbStepDisplay,
  sbGlassCollector,
  sbVinylMagRack,
  // Hobby — Music & Art (5)
  hmUprightPiano,
  hmGrandPiano,
  hmArtEasel,
  hmGuitarAmp,
  hmPotteryWheel,
  // Hobby — Media & Gaming (5)
  hgRetroArcade,
  hgPoolTable,
  hgBoardGameTable,
  hgProjectorScreen,
  hgMiniBar,
  // Hobby — Fitness & Crafts (5)
  hcTreadmill,
  hcSpinBike,
  hcDumbbellRack,
  hcSewingBench,
  hcSucculentStand,
}
