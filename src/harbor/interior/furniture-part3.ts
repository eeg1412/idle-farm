import type { Kit } from '../bricks'

export type PartOptions = {
  /** Never leaves its spot in use, so its shadow stays in the shadow map. */
  parked?: boolean
  /** Soft shadow for a part that travels over a surface: height of the surface and radius of the part. */
  disc?: { y: number; r: number }
}
/**
 * Kit for a piece that can move on its own. Same furniture-local coordinates; (px, py, pz) is its pivot.
 * The first call for a name sets the options.
 */
export type FurniturePart = (name: string, px: number, py: number, pz: number, options?: PartOptions) => Kit
/** `display` takes loose things on show, such as table settings. A placed piece goes without them. */
export type FurnitureBuilder = (k: Kit, lamp: Kit, part: FurniturePart, display: Kit) => void

const PARKED: PartOptions = { parked: true }

const { PI, cos, sin } = Math

// Palette — high-saturation harbor brick-style ABS tones
const oak = 0xe89f50
const oakDark = 0xc47832
const walnut = 0x753522
const mahogany = 0x682419
const mahoganyTrim = 0x8f4824
const beech = 0xf2b563
const ebony = 0x1c2b3d
const charcoal = 0x273447
const slate = 0x47576b
const steel = 0x9098a4
const chrome = 0xd8e2e8
const brass = 0xffcb45
const gold = 0xffc434
const white = 0xfffef4
const cream = 0xfff5dc
const ivory = 0xfffef4
const parchment = 0xf7e4ba
const emerald = 0x009878
const greenFelt = 0x228c64
const sage = 0x55b884
const jade = 0x159586
const leaf = 0x59af29
const terracotta = 0xe06438
const coral = 0xef5943
const red = 0xe63327
const crimson = 0xb72027
const burgundy = 0x8f1f30
const navy = 0x18385a
const royal = 0x1269ce
const sky = 0x389bd8
const cyan = 0x40c8fa
const teal = 0x008f8c
const mint = 0x73d6b1
const mustard = 0xffb114
const yellow = 0xffdc52
const plum = 0x732eac
const lavender = 0xa574f5
const pink = 0xff6b9d
const leather = 0x753522
const tanLeather = 0xb85a25
const warmGlow = 0xfff0b8
const coolGlow = 0x8ee8ff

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
    k.box(x + sx * r * 0.50, 0.12, z + cz * r * 0.50, 0.14, 0.12, r * 0.92, color, 0, 0, a)
    k.cyl(x + sx * r * 0.88, 0, z + cz * r * 0.88, 0.085, 0.14, charcoal)
  }
  k.cyl(x, 0.14, z, 0.15, 0.18, color)
  k.cyl(x, 0.28, z, 0.095, stemH, chrome)
}

function roundStool(k: Kit, x: number, z: number, seatY: number, r: number, legColor: number, seatColor: number, ringY = 0) {
  for (let i = 0; i < 4; i++) {
    const a = (i * PI) / 2 + PI / 4
    const lx = x + cos(a) * r * 0.66
    const lz = z + sin(a) * r * 0.66
    k.cyl(lx, 0, lz, 0.085, seatY, legColor)
  }
  if (ringY > 0) {
    for (let i = 0; i < 8; i++) {
      const a = (i * PI) / 4
      k.box(x + sin(a) * r * 0.64, ringY, z + cos(a) * r * 0.64, r * 0.70, 0.09, 0.09, charcoal, 0, 0, a)
    }
  }
  k.cyl(x, seatY, z, r, 0.16, seatColor)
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
    k.box(cx + w / 2, y, z, w - 0.03, h, depth, c)
    cx += w
  }
}

function succulentPot(k: Kit, x: number, y: number, z: number, potC: number, kind: number) {
  k.cyl(x, y, z, 0.17, 0.24, potC, 0.21)
  k.cyl(x, y + 0.21, z, 0.18, 0.06, walnut)
  const top = y + 0.25
  if (kind === 0) {
    // Chunky rosette echeveria
    for (let i = 0; i < 6; i++) {
      const a = (i * PI) / 3
      k.box(x + cos(a) * 0.11, top, z + sin(a) * 0.11, 0.15, 0.10, 0.12, sage, 0, 0, -a)
    }
    k.cyl(x, top + 0.05, z, 0.10, 0.12, mint, 0.06)
  } else if (kind === 1) {
    // Chunky column cactus with bright blossom
    k.cyl(x, top, z, 0.11, 0.34, jade, 0.10)
    k.cyl(x + 0.12, top + 0.12, z, 0.08, 0.16, jade)
    k.cyl(x, top + 0.34, z, 0.08, 0.08, pink)
  } else if (kind === 2) {
    // Chunky aloe fan
    for (let i = 0; i < 5; i++) {
      const a = (i * PI * 2) / 5
      k.box(x + cos(a) * 0.08, top + 0.02, z + sin(a) * 0.08, 0.09, 0.28, 0.09, leaf, sin(a) * 0.32, cos(a) * 0.32)
    }
    k.cyl(x, top + 0.02, z, 0.08, 0.22, sage, 0.06)
  } else {
    // Chunky trailing jade
    k.cyl(x, top, z, 0.13, 0.14, leaf, 0.15)
    k.cyl(x + 0.08, top - 0.06, z + 0.15, 0.08, 0.16, sage)
    k.cyl(x - 0.07, top - 0.12, z + 0.17, 0.08, 0.20, leaf)
  }
}

// =============================================================================
// Study — Desks (5)
// =============================================================================

function sdOakStudy(k: Kit, lamp: Kit) {
  // Chunky honey-oak tabletop (y=1.54..1.70, h=0.16; z=-0.86..0.22; x=-1.92..1.92)
  k.box(0, 1.54, -0.32, 3.84, 0.16, 1.08, oak)
  k.box(0, 1.40, -0.32, 3.68, 0.14, 0.94, oakDark)
  // Chunky 0.22 left legs + side stretcher + solid back modesty board
  k.box(-1.76, 0, -0.72, 0.22, 1.54, 0.22, oakDark)
  k.box(-1.76, 0, 0.08, 0.22, 1.54, 0.22, oakDark)
  k.box(-1.76, 0.34, -0.32, 0.18, 0.16, 0.72, oak)
  k.box(-0.34, 0.50, -0.76, 2.74, 0.92, 0.14, oakDark)
  // Right chunky 3-drawer pedestal with visible brick seams & thick brass pulls
  k.box(1.32, 0, -0.32, 1.00, 0.14, 0.92, oakDark)
  k.box(1.32, 0.14, -0.36, 1.08, 1.40, 0.92, oak)
  // Dark recessed backing behind drawer fronts so horizontal brick seams read crisply
  k.box(1.32, 0.18, 0.11, 0.98, 1.32, 0.06, walnut)
  for (let i = 0; i < 3; i++) {
    const dy = 0.20 + i * 0.43
    k.box(1.32, dy, 0.16, 0.94, 0.38, 0.12, beech)
    // Chunky bright brass bar handle with standoffs
    k.box(1.32, dy + 0.15, 0.26, 0.36, 0.09, 0.08, brass)
    for (const hx of [1.18, 1.46]) k.box(hx, dy + 0.17, 0.23, 0.07, 0.05, 0.06, gold)
  }
  // Brick-block emerald-shade brass desk lamp (left-back, y >= 1.70)
  k.cyl(-1.42, 1.70, -0.52, 0.24, 0.10, brass, 0.20)
  k.cyl(-1.42, 1.80, -0.52, 0.15, 0.08, gold, 0.13)
  k.cyl(-1.42, 1.88, -0.52, 0.085, 0.48, brass)
  k.box(-1.38, 2.34, -0.48, 0.22, 0.12, 0.24, gold)
  k.box(-1.34, 2.24, -0.44, 0.56, 0.24, 0.38, emerald)
  k.box(-1.34, 2.48, -0.44, 0.40, 0.10, 0.26, greenFelt)
  k.cyl(-1.34, 2.58, -0.44, 0.06, 0.06, gold)
  lamp.box(-1.34, 2.12, -0.44, 0.46, 0.14, 0.28, warmGlow)
  // Chunky open hardcover book (center)
  k.box(-0.26, 1.70, -0.24, 1.06, 0.08, 0.68, burgundy)
  k.box(-0.50, 1.77, -0.24, 0.48, 0.10, 0.60, ivory, 0.07)
  k.box(-0.02, 1.77, -0.24, 0.48, 0.10, 0.60, ivory, -0.07)
  k.box(-0.26, 1.78, -0.20, 0.09, 0.08, 0.60, coral)
  // Chunky pen cup & stacked notebooks (right-back)
  k.cyl(1.48, 1.70, -0.54, 0.18, 0.32, teal)
  k.cyl(1.48, 1.98, -0.54, 0.14, 0.05, navy)
  k.cyl(1.42, 1.94, -0.52, 0.045, 0.26, yellow, 0.045, 0.18)
  k.cyl(1.54, 1.94, -0.56, 0.045, 0.28, coral, 0.045, -0.15)
  k.box(0.88, 1.70, -0.50, 0.64, 0.12, 0.48, navy)
  k.box(0.90, 1.82, -0.48, 0.56, 0.11, 0.38, cream)
  k.box(0.64, 1.82, -0.48, 0.08, 0.13, 0.42, coral)
  // Chunky brick-style wooden study chair (seat top y=1.00, 0.14 legs, sturdy backrest)
  const cx = -0.34
  for (const sx of [-0.36, 0.36]) {
    for (const sz of [0.30, 0.84]) k.box(cx + sx, 0, sz, 0.14, 0.78, 0.14, oakDark)
    k.box(cx + sx, 0.32, 0.57, 0.12, 0.12, 0.50, oakDark)
  }
  k.box(cx, 0.32, 0.84, 0.68, 0.12, 0.12, oakDark)
  k.box(cx, 0.74, 0.57, 0.92, 0.14, 0.72, oak)
  k.box(cx, 0.88, 0.55, 0.80, 0.12, 0.58, cream)
  for (const sx of [-0.36, 0.36]) k.box(cx + sx, 0.86, 0.84, 0.14, 0.98, 0.14, oakDark)
  k.box(cx, 1.56, 0.84, 0.92, 0.32, 0.16, oak)
  k.box(cx, 1.18, 0.84, 0.78, 0.20, 0.10, beech)
  k.box(cx, 0.98, 0.84, 0.24, 0.64, 0.06, oak)
}

function sdDualGaming(k: Kit, lamp: Kit) {
  // Chunky gaming desk (y=1.52..1.68, h=0.16; x=-1.92..1.92, z=-0.86..0.22)
  k.box(0, 1.52, -0.31, 3.84, 0.16, 1.06, charcoal)
  k.box(0, 1.38, -0.32, 3.66, 0.14, 0.94, ebony)
  k.box(0, 1.56, -0.82, 3.76, 0.08, 0.08, coral)
  // Chunky Z-shaped steel legs
  for (const sx of [-1.70, 1.70]) {
    k.box(sx, 0, -0.32, 0.22, 0.16, 1.04, ebony)
    k.box(sx, 0.12, -0.32, 0.20, 1.36, 0.22, charcoal, 0, 0.36)
    k.box(sx, 1.34, -0.32, 0.22, 0.18, 0.98, ebony)
    k.box(sx + (sx < 0 ? -0.10 : 0.10), 0.72, -0.32, 0.08, 0.44, 0.16, red)
  }
  k.box(0, 1.18, -0.74, 3.36, 0.20, 0.16, ebony)
  // Chunky desk mat
  k.box(-0.26, 1.68, -0.14, 2.04, 0.06, 0.68, ebony)
  // Chunky dual monitors on heavy stand (z >= -0.84)
  k.box(-0.26, 1.68, -0.68, 0.72, 0.10, 0.28, slate)
  k.box(-0.26, 1.78, -0.72, 0.20, 0.72, 0.18, charcoal)
  k.box(-0.26, 2.22, -0.66, 1.68, 0.14, 0.14, slate)
  // Left angled monitor + glowing screen
  k.box(-0.92, 1.92, -0.52, 1.20, 0.78, 0.14, ebony, 0, 0, 0.20)
  lamp.box(-0.90, 1.99, -0.45, 1.06, 0.64, 0.08, coolGlow, 0, 0, 0.20)
  // Right angled monitor + glowing screen
  k.box(0.40, 1.92, -0.52, 1.20, 0.78, 0.14, ebony, 0, 0, -0.20)
  lamp.box(0.38, 1.99, -0.45, 1.06, 0.64, 0.08, 0x99dfff, 0, 0, -0.20)
  // Chunky RGB keyboard & gaming mouse
  k.box(-0.36, 1.74, -0.04, 0.98, 0.08, 0.34, charcoal)
  lamp.box(-0.36, 1.80, -0.04, 0.86, 0.06, 0.22, cyan)
  k.box(0.42, 1.74, -0.02, 0.22, 0.09, 0.30, slate)
  k.box(0.42, 1.80, -0.08, 0.08, 0.06, 0.10, coral)
  // Chunky glowing PC tower (right side)
  k.box(1.48, 1.68, -0.36, 0.70, 0.96, 0.90, ebony)
  k.box(1.48, 1.74, 0.09, 0.58, 0.84, 0.08, charcoal)
  lamp.box(1.12, 1.82, -0.36, 0.08, 0.62, 0.66, coolGlow)
  lamp.box(1.48, 1.84, 0.12, 0.12, 0.62, 0.07, coral)
  // Chunky racing gaming chair (seat top y=1.04, z <= 0.94)
  const cx = -0.26
  casterBase(k, cx, 0.55, 0.34, ebony, 0.62)
  k.box(cx, 0.86, 0.54, 0.88, 0.18, 0.68, charcoal)
  for (const sx of [-0.40, 0.40]) {
    k.box(cx + sx, 0.90, 0.54, 0.16, 0.20, 0.64, red)
    k.box(cx + sx, 1.00, 0.54, 0.14, 0.36, 0.14, ebony)
    k.box(cx + sx, 1.34, 0.52, 0.16, 0.10, 0.48, charcoal)
  }
  // High winged backrest
  k.box(cx, 1.00, 0.82, 0.78, 1.22, 0.18, charcoal)
  for (const sx of [-0.38, 0.38]) k.box(cx + sx, 1.08, 0.78, 0.18, 1.02, 0.20, red)
  k.box(cx, 2.00, 0.74, 0.48, 0.20, 0.14, red)
}

function sdExecutiveWood(k: Kit, lamp: Kit) {
  // Grand mahogany desk facing +Z (3x2: x=-2.84..2.84, z=-1.81..1.68; tabletop top y=1.70)
  k.box(0, 0, 0.78, 5.52, 0.18, 1.66, mahogany)
  // Left & right chunky drawer pedestals
  for (const sx of [-2.02, 2.02]) {
    k.box(sx, 0.18, 0.78, 1.40, 1.32, 1.58, mahogany)
    // Carved visitor-side molding (+Z)
    k.box(sx, 0.32, 1.57, 1.12, 1.04, 0.08, mahoganyTrim)
    k.box(sx, 0.44, 1.61, 0.84, 0.80, 0.08, mahogany)
    // Boss-side recessed 3-drawer stack (-Z)
    k.box(sx, 0.22, -0.01, 1.22, 1.22, 0.08, walnut)
    for (let i = 0; i < 3; i++) {
      const dy = 0.26 + i * 0.39
      k.box(sx, dy, -0.05, 1.14, 0.34, 0.10, mahoganyTrim)
      k.box(sx, dy + 0.13, -0.11, 0.36, 0.09, 0.08, brass)
    }
  }
  // Center front modesty panel with triple recessed moldings
  k.box(0, 0.18, 1.34, 2.74, 1.32, 0.30, mahogany)
  for (const px of [-0.88, 0, 0.88]) {
    k.box(px, 0.34, 1.49, 0.74, 0.98, 0.08, mahoganyTrim)
    k.box(px, 0.46, 1.53, 0.52, 0.76, 0.08, mahogany)
  }
  // Massive beveled tabletop (y=1.50..1.70)
  k.box(0, 1.50, 0.78, 5.68, 0.16, 1.80, mahogany)
  k.box(0, 1.62, 0.78, 5.52, 0.08, 1.64, mahoganyTrim)
  // Emerald leather desk blotter with chunky brass corners
  k.box(0, 1.70, 0.68, 2.48, 0.06, 1.12, emerald)
  for (const sx of [-1.16, 1.16]) {
    for (const sz of [0.18, 1.18]) k.box(sx, 1.71, sz, 0.18, 0.07, 0.18, brass)
  }
  // Chunky brick-style brass banker's lamp (left side)
  k.cyl(-1.94, 1.70, 0.96, 0.28, 0.12, brass, 0.22)
  k.cyl(-1.94, 1.82, 0.96, 0.16, 0.08, gold, 0.14)
  k.cyl(-1.94, 1.90, 0.96, 0.09, 0.50, brass)
  k.box(-1.94, 2.30, 0.96, 0.68, 0.26, 0.40, emerald)
  k.box(-1.94, 2.56, 0.96, 0.50, 0.10, 0.26, gold)
  k.cyl(-1.94, 2.66, 0.96, 0.07, 0.08, brass)
  lamp.box(-1.94, 2.18, 0.96, 0.54, 0.14, 0.28, warmGlow)
  // Right desktop accessories: ledgers, brass nameplate, pen stand, desk clock
  k.box(1.88, 1.70, 0.56, 0.90, 0.14, 0.66, burgundy)
  k.box(1.84, 1.84, 0.54, 0.80, 0.12, 0.58, navy)
  k.box(0.92, 1.70, 1.38, 0.74, 0.18, 0.18, brass)
  k.box(1.36, 1.70, 0.96, 0.28, 0.12, 0.24, brass)
  k.cyl(1.36, 1.80, 0.96, 0.045, 0.34, ebony, 0.045, 0.30)
  k.cyl(2.26, 1.70, 1.14, 0.22, 0.34, brass)
  cylZ(k, 2.26, 1.87, 1.34, 0.14, 0.07, ivory)
  // Chunky leather executive swivel chair behind desk (cz=-1.16, seat top y=1.06, min z=-1.81)
  const cz = -1.16
  casterBase(k, 0, cz, 0.52, brass, 0.60)
  k.box(0, 0.82, cz + 0.04, 1.44, 0.18, 1.24, leather)
  k.box(0, 0.98, cz + 0.06, 1.22, 0.08, 1.06, tanLeather)
  for (const sx of [-0.68, 0.68]) {
    k.box(sx, 0.96, cz + 0.08, 0.18, 0.48, 1.00, mahogany)
    k.box(sx, 1.40, cz + 0.08, 0.22, 0.14, 1.04, leather)
  }
  k.box(0, 1.00, cz - 0.52, 1.42, 1.52, 0.26, leather)
  k.box(0, 1.18, cz - 0.39, 1.14, 1.16, 0.12, tanLeather)
  k.box(0, 2.42, cz - 0.48, 1.24, 0.20, 0.26, leather)
}

function sdStandingDesk(k: Kit) {
  // Chunky white motorized T-frame standing desk (top y=2.02; x=-1.92..1.92, z=-0.86..0.22)
  for (const sx of [-1.52, 1.52]) {
    k.box(sx, 0, -0.32, 0.22, 0.14, 1.04, white)
    k.box(sx, 0.14, -0.32, 0.22, 1.00, 0.26, white)
    k.box(sx, 1.14, -0.32, 0.18, 0.72, 0.22, chrome)
    k.box(sx, 1.76, -0.32, 0.20, 0.12, 0.92, white)
  }
  k.box(0, 1.74, -0.58, 2.94, 0.14, 0.16, chrome)
  // Chunky white tabletop with warm birch underside
  k.box(0, 1.88, -0.32, 3.84, 0.14, 1.08, white)
  k.box(0, 1.82, -0.32, 3.76, 0.08, 1.00, beech)
  // Height controller pad on front-right
  k.box(1.50, 1.76, 0.18, 0.32, 0.12, 0.16, charcoal)
  k.box(1.44, 1.79, 0.25, 0.08, 0.06, 0.06, cyan)
  // Chunky monitor arm + widescreen display
  k.cyl(0.26, 2.02, -0.74, 0.10, 0.78, chrome)
  k.box(0.26, 2.58, -0.62, 0.16, 0.14, 0.28, chrome)
  k.box(0.26, 2.26, -0.48, 1.50, 0.84, 0.14, chrome)
  k.box(0.26, 2.32, -0.43, 1.36, 0.72, 0.08, charcoal)
  k.box(0.26, 2.38, -0.40, 1.22, 0.58, 0.06, sky)
  k.box(-0.08, 2.70, -0.38, 0.46, 0.16, 0.06, white)
  k.box(0.48, 2.46, -0.38, 0.54, 0.36, 0.06, mint)
  // Chunky laptop on riser stand (left)
  k.box(-1.16, 2.02, -0.40, 0.72, 0.18, 0.52, chrome)
  k.box(-1.16, 2.18, -0.36, 0.82, 0.08, 0.54, chrome, 0, 0.16)
  k.box(-1.16, 2.22, -0.62, 0.82, 0.56, 0.08, chrome, 0, -0.16)
  k.box(-1.16, 2.28, -0.59, 0.70, 0.44, 0.07, slate, 0, -0.16)
  // Compact white keyboard, mouse & mint mug
  k.box(0.18, 2.02, -0.06, 0.82, 0.07, 0.28, white)
  k.box(0.78, 2.02, -0.04, 0.20, 0.08, 0.26, white)
  k.cyl(1.42, 2.02, -0.24, 0.15, 0.28, mint)
  // Tall ergonomic drafting chair (seat top y=1.22, z <= 0.94)
  const cx = -0.08
  casterBase(k, cx, 0.55, 0.34, chrome, 0.82)
  for (let i = 0; i < 8; i++) {
    const a = (i * PI) / 4
    k.box(cx + sin(a) * 0.28, 0.52, 0.55 + cos(a) * 0.28, 0.24, 0.08, 0.08, chrome, 0, 0, a)
  }
  k.box(cx, 1.06, 0.54, 0.84, 0.16, 0.64, slate)
  k.box(cx, 1.08, 0.84, 0.24, 1.04, 0.14, white)
  k.box(cx, 1.30, 0.80, 0.78, 0.84, 0.12, slate)
  k.box(cx, 2.16, 0.78, 0.50, 0.18, 0.12, slate)
}

function sdDraftingTable(k: Kit, lamp: Kit) {
  // Chunky A-frame trestle legs (x=-1.42 and x=1.00, z=-0.86..0.18)
  for (const sx of [-1.42, 1.00]) {
    k.box(sx, 0, -0.34, 0.20, 0.14, 1.04, oakDark)
    k.box(sx, 0.10, -0.60, 0.16, 1.50, 0.16, beech, 0, 0.20)
    k.box(sx, 0.10, -0.08, 0.16, 1.42, 0.16, beech, 0, -0.20)
  }
  k.box(-0.21, 0.48, -0.34, 2.54, 0.14, 0.68, oak)
  // Chunky rolled blueprint tubes on lower shelf
  cylX(k, -0.34, 0.73, -0.46, 0.11, 1.48, white)
  cylX(k, -0.20, 0.73, -0.20, 0.11, 1.34, royal)
  // Chunky tilted drafting board (center y=1.56..1.70, z=-0.85..0.25)
  const tilt = 0.22
  k.box(-0.21, 1.56, -0.30, 2.86, 0.14, 1.10, beech, 0, tilt)
  // Front pencil ledge
  k.box(-0.21, 1.44, 0.24, 2.82, 0.12, 0.10, oakDark)
  // Blueprint sheet + bold brick-style plan lines + yellow T-square
  k.box(-0.24, 1.66, -0.30, 2.18, 0.07, 0.88, royal, 0, tilt)
  k.box(-0.24, 1.69, -0.30, 1.72, 0.06, 0.08, ivory, 0, tilt)
  k.box(-0.24, 1.71, -0.44, 1.28, 0.06, 0.08, ivory, 0, tilt)
  k.box(-0.62, 1.69, -0.30, 0.08, 0.06, 0.66, ivory, 0, tilt)
  k.box(0.22, 1.69, -0.30, 0.08, 0.06, 0.66, ivory, 0, tilt)
  // Chunky yellow T-square resting across left side
  k.box(-1.14, 1.71, -0.28, 0.18, 0.07, 0.82, yellow, 0, tilt)
  k.box(-0.72, 1.71, -0.26, 0.90, 0.07, 0.12, yellow, 0, tilt)
  // Side supply cabinet & flat tray (right x=1.54)
  k.box(1.54, 0, -0.32, 0.68, 1.48, 0.96, oakDark)
  k.box(1.54, 0.88, 0.15, 0.56, 0.44, 0.08, beech)
  k.box(1.54, 1.07, 0.21, 0.24, 0.08, 0.07, brass)
  k.box(1.54, 1.48, -0.32, 0.74, 0.14, 1.04, oak)
  k.cyl(1.58, 1.62, -0.58, 0.15, 0.28, charcoal)
  k.cyl(1.52, 1.84, -0.58, 0.045, 0.22, coral, 0.045, 0.14)
  k.cyl(1.64, 1.84, -0.56, 0.045, 0.22, cyan, 0.045, -0.14)
  k.box(1.50, 1.62, -0.10, 0.40, 0.10, 0.48, cream)
  // Chunky articulated clamp architect lamp (top-left)
  k.box(-1.52, 1.66, -0.76, 0.22, 0.20, 0.20, charcoal)
  k.box(-1.44, 1.82, -0.68, 0.12, 0.64, 0.12, slate, -0.22)
  k.box(-1.24, 2.38, -0.52, 0.12, 0.50, 0.12, slate, -0.82, 0.40)
  k.cyl(-1.06, 2.48, -0.36, 0.26, 0.22, charcoal, 0.13)
  lamp.box(-1.06, 2.36, -0.36, 0.28, 0.14, 0.28, warmGlow)
  // Drafting high stool (seat top y=1.20, z <= 0.94)
  roundStool(k, -0.20, 0.60, 1.04, 0.34, oakDark, beech, 0.46)
}

// =============================================================================
// Study — Bookshelves & Display Cabinets (5)
// =============================================================================

function sbFiveTierOak(k: Kit) {
  // Chunky 5-tier solid oak bookcase (h=3.24; x=-1.94..1.94, z=-0.86..0.32)
  k.box(0, 0, -0.30, 3.76, 0.18, 1.12, oakDark)
  for (const sx of [-1.79, 1.79]) k.box(sx, 0.18, -0.30, 0.18, 2.90, 1.12, oak)
  k.box(0, 0.18, -0.78, 3.58, 2.90, 0.12, oakDark)
  k.box(0, 3.08, -0.27, 3.88, 0.16, 1.18, oakDark)

  const palettes: ReadonlyArray<ReadonlyArray<readonly [number, number, number]>> = [
    [[0.30, 0.40, navy], [0.28, 0.36, burgundy], [0.32, 0.42, emerald], [0.26, 0.36, mustard], [0.30, 0.40, coral], [0.28, 0.38, cream], [0.34, 0.42, teal], [0.28, 0.36, plum], [0.30, 0.40, royal], [0.32, 0.40, terracotta], [0.30, 0.38, gold]],
    [[0.28, 0.38, coral], [0.32, 0.42, cream], [0.28, 0.36, teal], [0.30, 0.40, navy], [0.26, 0.36, mustard], [0.34, 0.42, plum], [0.28, 0.38, emerald], [0.30, 0.40, terracotta], [0.32, 0.42, royal], [0.28, 0.36, burgundy], [0.32, 0.38, sage]],
    [[0.28, 0.40, emerald], [0.30, 0.38, mustard], [0.26, 0.42, burgundy], [0.32, 0.36, sky], [0.26, 0.40, plum]],
    [[0.32, 0.42, royal], [0.28, 0.36, coral], [0.30, 0.40, sage], [0.26, 0.38, navy], [0.32, 0.42, gold], [0.28, 0.36, burgundy], [0.30, 0.40, teal], [0.28, 0.38, cream], [0.34, 0.42, terracotta], [0.28, 0.36, plum], [0.32, 0.40, emerald]],
    [[0.28, 0.40, plum], [0.30, 0.42, cream], [0.32, 0.44, navy], [0.26, 0.38, terracotta], [0.30, 0.42, teal], [0.28, 0.40, gold], [0.34, 0.44, burgundy], [0.28, 0.38, sage], [0.30, 0.42, royal], [0.32, 0.40, coral], [0.30, 0.42, emerald]],
  ]

  for (let tier = 0; tier < 5; tier++) {
    const sy = 0.18 + tier * 0.58
    if (tier > 0) k.box(0, sy - 0.14, -0.29, 3.44, 0.14, 1.02, oak)
    bookRow(k, -1.66, sy, -0.26, 0.80, palettes[tier])
    if (tier === 2) {
      // Horizontal book stack + chunky brass bookend on middle shelf
      k.box(-0.15, sy, -0.28, 0.14, 0.34, 0.48, brass)
      k.box(0.36, sy, -0.28, 0.72, 0.13, 0.64, navy)
      k.box(0.36, sy + 0.13, -0.28, 0.66, 0.12, 0.58, coral)
      k.box(0.36, sy + 0.25, -0.28, 0.60, 0.12, 0.52, cream)
      bookRow(k, 0.78, sy, -0.26, 0.80, [
        [0.28, 0.40, teal], [0.30, 0.38, gold], [0.28, 0.42, burgundy],
      ])
    }
  }
}

function sbArchFrench(k: Kit) {
  // Chunky cream-white arched French bookcase (h=3.22; x=-1.94..1.94, z=-0.86..0.34)
  for (const sx of [-1.58, 1.58]) {
    for (const sz of [-0.70, 0.12]) k.cyl(sx, 0, sz, 0.14, 0.16, cream)
  }
  // Lower double-door cupboard
  k.box(0, 0.14, -0.30, 3.60, 0.90, 1.12, cream)
  for (const sx of [-0.84, 0.84]) {
    k.box(sx, 0.24, 0.26, 1.52, 0.70, 0.08, ivory)
    k.box(sx, 0.34, 0.29, 1.24, 0.50, 0.07, cream)
    cylZ(k, sx < 0 ? -0.20 : 0.20, 0.60, 0.33, 0.075, 0.08, brass)
  }
  k.box(0, 1.04, -0.28, 3.72, 0.14, 1.16, ivory)
  // Upper open bookcase sides + parchment back
  for (const sx of [-1.66, 1.66]) {
    k.box(sx, 1.18, -0.33, 0.28, 1.76, 1.06, cream)
    k.box(sx, 1.22, 0.20, 0.18, 1.68, 0.08, ivory)
  }
  k.box(0, 1.18, -0.78, 3.32, 1.76, 0.12, parchment)
  // Stepped semicircular French arch framing (y=2.44..2.96)
  const archSteps: ReadonlyArray<readonly [number, number, number]> = [
    [2.44, 0.28, 0.18],
    [2.62, 0.50, 0.18],
    [2.80, 0.96, 0.16],
  ]
  for (const [ay, w, h] of archSteps) {
    k.box(-1.52 + w / 2, ay, 0.12, w, h, 0.20, cream)
    k.box(1.52 - w / 2, ay, 0.12, w, h, 0.20, cream)
  }
  // Carved crown cornice + gold medallion
  k.box(0, 2.94, -0.29, 3.76, 0.16, 1.14, cream)
  k.box(0, 3.10, -0.26, 3.88, 0.12, 1.20, ivory)
  cylZ(k, 0, 3.04, 0.28, 0.16, 0.10, gold)
  // 2 thick interior shelves (y=1.72, 2.30)
  for (const sy of [1.72, 2.30]) k.box(0, sy, -0.34, 3.06, 0.14, 0.94, ivory)
  // Bottom open bay (y=1.18)
  bookRow(k, -1.46, 1.18, -0.32, 0.72, [
    [0.28, 0.44, navy], [0.26, 0.40, gold], [0.30, 0.46, burgundy], [0.26, 0.42, sage],
  ])
  k.box(0.04, 1.18, -0.32, 0.68, 0.14, 0.54, cream)
  k.box(0.04, 1.32, -0.32, 0.58, 0.12, 0.46, pink)
  bookRow(k, 0.44, 1.18, -0.32, 0.72, [
    [0.26, 0.44, royal], [0.28, 0.42, cream], [0.24, 0.46, plum], [0.24, 0.40, gold],
  ])
  // Middle bay (y=1.86): porcelain vase with blooms + books
  k.cyl(0, 1.86, -0.30, 0.20, 0.24, white, 0.24)
  k.cyl(0, 1.94, -0.30, 0.23, 0.10, royal, 0.23)
  k.cyl(0, 2.10, -0.30, 0.12, 0.12, white, 0.15)
  k.cyl(-0.08, 2.20, -0.30, 0.09, 0.10, pink)
  k.cyl(0.08, 2.20, -0.28, 0.09, 0.10, ivory)
  k.cyl(0, 2.22, -0.34, 0.08, 0.09, coral)
  bookRow(k, -1.46, 1.86, -0.32, 0.70, [
    [0.28, 0.40, teal], [0.24, 0.36, cream], [0.30, 0.42, coral], [0.26, 0.38, navy],
  ])
  bookRow(k, 0.40, 1.86, -0.32, 0.70, [
    [0.26, 0.38, sage], [0.28, 0.42, burgundy], [0.26, 0.36, gold], [0.26, 0.40, royal],
  ])
  // Top bay (y=2.44): gold trophy finial + framed art + mini books
  k.cyl(-0.62, 2.44, -0.32, 0.14, 0.32, brass, 0.08)
  k.box(0.02, 2.44, -0.42, 0.50, 0.46, 0.10, gold)
  k.box(0.02, 2.50, -0.37, 0.36, 0.34, 0.07, sky)
  bookRow(k, 0.46, 2.44, -0.34, 0.64, [
    [0.24, 0.36, cream], [0.24, 0.38, plum], [0.22, 0.34, navy],
  ])
}

function sbStepDisplay(k: Kit) {
  // Asymmetric 4-column stair-step cubby display shelf (h=2.88..3.24; x=-1.87..1.87, z=-0.86..0.20)
  const cw = 0.90, ch = 0.68, zc = -0.33, d = 1.06
  const heights = [4, 3, 2, 1]
  // Thick 0.14 horizontal shelves, ends let into the dividers
  for (let col = 0; col < 4; col++) {
    const cx = -1.35 + col * cw
    const levels = heights[col]
    for (let lv = 0; lv <= levels; lv++) {
      k.box(cx, lv * ch, zc, cw - 0.06, 0.14, d - 0.04, oak)
    }
  }
  // Thick 0.14 vertical dividers, 0.02 proud of the shelves in front, behind and on top
  const dividerLevels = [4, 4, 3, 2, 1]
  for (let i = 0; i < 5; i++) {
    const vx = -1.80 + i * cw
    const h = dividerLevels[i] * ch + 0.16
    k.box(vx, 0, zc, 0.14, h, d, oakDark)
  }
  // Col 0, lv 0: woven storage basket
  k.box(-1.35, 0.14, zc + 0.04, 0.72, 0.50, 0.84, beech)
  k.box(-1.35, 0.44, zc + 0.46, 0.28, 0.10, 0.08, oakDark)
  // Col 0, lv 1 & 2: chunky book sets
  bookRow(k, -1.71, 0.82, zc, 0.76, [[0.24, 0.46, navy], [0.24, 0.42, coral], [0.24, 0.48, gold]])
  bookRow(k, -1.71, 1.50, zc, 0.76, [[0.24, 0.44, plum], [0.24, 0.48, cream], [0.24, 0.42, emerald]])
  // Col 0, lv 3: blue ceramic pitcher
  k.cyl(-1.35, 2.18, zc, 0.19, 0.38, royal, 0.13)
  // Col 1, lv 0 & 1: books & potted succulent
  bookRow(k, -0.81, 0.14, zc, 0.76, [[0.24, 0.48, burgundy], [0.24, 0.44, sage], [0.24, 0.46, mustard]])
  succulentPot(k, -0.45, 0.82, zc, terracotta, 0)
  // Col 1, lv 2: stacked chunky art books
  k.box(-0.45, 1.50, zc, 0.64, 0.14, 0.64, sky)
  k.box(-0.45, 1.64, zc, 0.58, 0.14, 0.58, cream)
  // Col 2, lv 0: retro tabletop radio
  k.box(0.45, 0.14, zc, 0.62, 0.38, 0.50, teal)
  cylZ(k, 0.62, 0.32, zc + 0.26, 0.09, 0.07, cream)
  // Col 2, lv 1: chunky books
  bookRow(k, 0.09, 0.82, zc, 0.76, [[0.24, 0.44, coral], [0.24, 0.48, navy], [0.24, 0.42, cream]])
  // Col 3, lv 0: woven basket
  k.box(1.35, 0.14, zc + 0.04, 0.72, 0.50, 0.84, beech)
  k.box(1.35, 0.44, zc + 0.46, 0.28, 0.10, 0.08, oakDark)
  // Top step accents!
  // Top of Col 3 (y=0.82): potted chunky aloe
  succulentPot(k, 1.35, 0.82, zc, cream, 2)
  // Top of Col 2 (y=1.50): chunky brick-style globe on brass stand
  k.cyl(0.45, 1.50, zc, 0.22, 0.09, brass, 0.16)
  k.cyl(0.45, 1.59, zc, 0.08, 0.16, brass)
  k.box(0.64, 1.72, zc, 0.09, 0.54, 0.09, brass, 0.22)
  k.cyl(0.45, 1.74, zc, 0.26, 0.46, royal, 0.26, 0.20)
  k.box(0.38, 1.88, zc + 0.19, 0.18, 0.16, 0.12, leaf, 0.20)
  k.box(0.54, 1.98, zc + 0.15, 0.16, 0.14, 0.12, sage, 0.20)
  // Top of Col 1 (y=2.18): gold urn ornament
  k.cyl(-0.45, 2.18, zc, 0.18, 0.34, gold, 0.13)
  k.cyl(-0.45, 2.52, zc, 0.14, 0.18, gold, 0.09)
  // Top of Col 0 (y=2.86): chunky framed sunset print (top ~3.24)
  k.box(-1.35, 2.86, zc - 0.10, 0.62, 0.38, 0.12, oakDark, 0, -0.14)
  k.box(-1.35, 2.92, zc - 0.05, 0.48, 0.26, 0.08, ivory, 0, -0.14)
  k.cyl(-1.35, 3.05, zc - 0.02, 0.10, 0.06, coral, 0.10, 0, PI / 2 - 0.14)
}

function sbGlassCollector(k: Kit, lamp: Kit) {
  // Chunky black-frame glass collector showcase (h=3.22; x=-1.90..1.90, z=-0.86..0.30)
  // Lower plinth cabinet
  k.box(0, 0, -0.30, 3.72, 0.54, 1.12, ebony)
  for (const sx of [-0.88, 0.88]) {
    k.box(sx, 0.08, 0.25, 1.66, 0.38, 0.08, charcoal)
    k.box(sx < 0 ? -0.20 : 0.20, 0.24, 0.29, 0.24, 0.07, 0.07, chrome)
  }
  // Bright interior back panel + chunky metal corner posts
  k.box(0, 0.54, -0.79, 3.56, 2.52, 0.14, 0xdbe3ec)
  for (const sx of [-1.77, 1.77]) {
    for (const sz of [-0.77, 0.18]) k.box(sx, 0.54, sz, 0.16, 2.54, 0.16, ebony)
  }
  // Center glass-door mullion & chunky chrome pulls
  k.box(0, 0.54, 0.19, 0.14, 2.52, 0.10, ebony)
  for (const sx of [-0.16, 0.16]) k.box(sx, 1.66, 0.25, 0.07, 0.38, 0.07, chrome)
  // Subtle icy-glass trim bars along outer door frames (keeps collectibles clear)
  for (const sx of [-1.64, 1.64]) k.box(sx, 0.60, 0.18, 0.08, 2.40, 0.06, 0xbfe3f5)
  // Top canopy
  k.box(0, 3.06, -0.28, 3.80, 0.16, 1.16, ebony)
  // 2 thick glass-edge display shelves (y=1.36, 2.20)
  for (const sy of [1.36, 2.20]) {
    k.box(0, sy, -0.30, 3.44, 0.12, 0.96, 0xc9e4f2)
    k.box(0, sy - 0.02, 0.16, 3.44, 0.16, 0.08, chrome)
  }
  // Chunky top spotlights & under-shelf warm LED bars
  lamp.box(-0.90, 2.94, -0.30, 0.64, 0.12, 0.24, warmGlow)
  lamp.box(0.90, 2.94, -0.30, 0.64, 0.12, 0.24, warmGlow)
  lamp.box(0, 2.12, -0.40, 2.84, 0.08, 0.14, warmGlow)
  lamp.box(0, 1.28, -0.40, 2.84, 0.08, 0.14, warmGlow)
  // Collectibles — Top bay (y=2.32): Red/gold mecha + space rocket
  k.cyl(-0.92, 2.32, -0.30, 0.34, 0.08, ebony)
  for (const lx of [-1.02, -0.82]) k.box(lx, 2.40, -0.30, 0.15, 0.24, 0.18, red)
  k.box(-0.92, 2.62, -0.30, 0.40, 0.24, 0.24, red)
  k.box(-0.92, 2.68, -0.18, 0.24, 0.14, 0.08, gold)
  k.box(-0.92, 2.86, -0.30, 0.24, 0.18, 0.22, white)
  k.box(-0.92, 2.92, -0.19, 0.18, 0.07, 0.07, cyan)
  for (const ax of [-1.18, -0.66]) k.box(ax, 2.64, -0.28, 0.14, 0.24, 0.14, gold)
  // Mini rocket (right)
  k.cyl(0.92, 2.32, -0.30, 0.30, 0.08, ebony)
  k.cyl(0.92, 2.40, -0.30, 0.17, 0.38, white, 0.15)
  k.cyl(0.92, 2.78, -0.30, 0.15, 0.22, coral, 0.05)
  for (const fx of [0.73, 1.11]) k.box(fx, 2.40, -0.30, 0.12, 0.22, 0.09, coral)
  // Collectibles — Middle bay (y=1.48): brick-style race car + mini castle
  k.box(-0.92, 1.48, -0.30, 1.06, 0.08, 0.56, ebony)
  k.box(-0.92, 1.56, -0.30, 0.92, 0.20, 0.44, cyan)
  k.box(-0.98, 1.76, -0.30, 0.46, 0.18, 0.34, white)
  k.box(-1.34, 1.76, -0.30, 0.10, 0.16, 0.46, yellow)
  for (const wx of [-1.22, -0.64]) {
    for (const wz of [-0.50, -0.10]) cylZ(k, wx, 1.64, wz, 0.11, 0.10, charcoal)
  }
  // Mini castle model (right)
  k.box(0.92, 1.48, -0.30, 0.90, 0.08, 0.56, leaf)
  k.box(0.92, 1.56, -0.30, 0.66, 0.34, 0.38, cream)
  for (const tx of [0.64, 1.20]) {
    k.cyl(tx, 1.56, -0.30, 0.13, 0.46, cream)
    k.cyl(tx, 2.02, -0.30, 0.15, 0.16, royal, 0.04)
  }
  // Collectibles — Bottom bay (y=0.54): Chibi minifigures + gold trophy
  for (const [fx, bodyC, headC] of [[-1.16, pink, ivory], [-0.54, lavender, ivory], [0.54, mint, ivory]] as const) {
    k.cyl(fx, 0.54, -0.30, 0.20, 0.08, ebony)
    k.box(fx, 0.62, -0.30, 0.26, 0.28, 0.20, bodyC)
    k.cyl(fx, 0.90, -0.30, 0.16, 0.24, headC)
    k.cyl(fx, 1.12, -0.30, 0.17, 0.12, bodyC)
  }
  // Gold trophy (bottom-right)
  k.box(1.18, 0.54, -0.30, 0.34, 0.16, 0.34, walnut)
  k.cyl(1.18, 0.70, -0.30, 0.10, 0.20, gold)
  k.cyl(1.18, 0.90, -0.30, 0.14, 0.28, gold, 0.24)
}

function sbVinylMagRack(k: Kit) {
  // Chunky sloped oak vinyl & magazine rack (h=1.58; x=-0.92..0.92, z=-0.83..0.66)
  for (const sx of [-0.84, 0.84]) {
    k.box(sx, 0, 0.56, 0.16, 0.96, 0.18, oakDark)
    k.box(sx, 0, -0.74, 0.16, 1.58, 0.18, oakDark)
    k.box(sx, 0.24, -0.09, 0.14, 0.70, 1.34, oak)
    k.box(sx, 0.92, -0.44, 0.14, 0.62, 0.66, oak)
  }
  // Lower vinyl record crate bin
  k.box(0, 0.28, 0.25, 1.60, 0.14, 0.72, oakDark)
  k.box(0, 0.36, 0.60, 1.60, 0.52, 0.12, oak)
  k.box(0, 0.36, -0.10, 1.60, 0.64, 0.12, oakDark)
  // Chunky colorful vinyl LP sleeves inside bin
  const sleeves = [yellow, coral, royal, mint, plum]
  for (let i = 0; i < sleeves.length; i++) {
    const lz = 0.04 + i * 0.115
    k.box(0, 0.42, lz, 1.42, 0.68, 0.08, sleeves[i])
  }
  // Black vinyl LP peeking out of one sleeve
  cylZ(k, 0.28, 0.94, 0.27, 0.34, 0.06, ebony)
  cylZ(k, 0.28, 0.94, 0.29, 0.13, 0.06, coral)
  // Upper sloped magazine/album showcase ledge
  k.box(0, 0.96, -0.46, 1.60, 0.14, 0.64, oakDark)
  k.box(0, 1.04, -0.64, 1.60, 0.54, 0.12, oak, 0, -0.18)
  k.box(0, 1.12, -0.18, 1.66, 0.09, 0.09, brass)
  // 3 front-facing colorful album covers
  const covers: ReadonlyArray<readonly [number, number, number]> = [
    [-0.50, coral, yellow],
    [0.00, royal, cream],
    [0.50, teal, pink],
  ]
  for (const [cx, bg, accent] of covers) {
    k.box(cx, 1.10, -0.44, 0.44, 0.50, 0.07, bg, 0, -0.18)
    k.box(cx, 1.24, -0.40, 0.26, 0.24, 0.06, accent, 0, -0.18)
  }
}

// =============================================================================
// Hobby — Music & Art (5)
// =============================================================================

function hmUprightPiano(k: Kit, _lamp: Kit, part: FurniturePart) {
  // Chunky polished mahogany upright piano (h=2.54; x=-1.89..1.89, z=-0.86..0.92)
  // Lower case + toe plinth
  k.box(0, 0, -0.50, 3.72, 0.16, 0.72, mahogany)
  k.box(0, 0.16, -0.52, 3.60, 1.12, 0.66, mahogany)
  k.box(0, 0.30, -0.18, 3.12, 0.80, 0.10, mahoganyTrim)
  // 3 chunky brass foot pedals
  for (const px of [-0.26, 0, 0.26]) k.box(px, 0.10, -0.06, 0.12, 0.08, 0.24, brass)
  // Sturdy console support legs under keybed
  for (const sx of [-1.62, 1.62]) {
    k.box(sx, 0, 0.04, 0.22, 1.28, 0.22, mahogany)
    k.cyl(sx, 0.06, 0.04, 0.13, 0.12, brass)
  }
  // Keybed + cheek blocks
  k.box(0, 1.26, -0.18, 3.72, 0.18, 0.80, mahogany)
  for (const sx of [-1.72, 1.72]) k.box(sx, 1.44, -0.02, 0.26, 0.28, 0.42, mahoganyTrim)
  // Chunky white & black piano keys
  k.box(0, 1.44, 0.00, 3.20, 0.10, 0.36, ivory)
  const blackPattern = [1, 1, 0, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1]
  for (let i = 0; i < blackPattern.length; i++) {
    if (!blackPattern[i]) continue
    const kx = -1.46 + i * 0.152
    k.box(kx, 1.52, -0.06, 0.095, 0.08, 0.22, ebony)
  }
  // Tall upper case + lid + music desk (top y=2.54)
  k.box(0, 1.44, -0.52, 3.64, 0.96, 0.68, mahogany)
  k.box(0, 1.58, -0.18, 3.28, 0.70, 0.08, mahoganyTrim)
  k.box(0, 2.40, -0.50, 3.78, 0.14, 0.72, mahoganyTrim)
  // Music rail & chunky open sheet music
  k.box(0, 1.66, -0.10, 1.24, 0.09, 0.14, mahogany)
  k.box(0, 1.72, -0.12, 1.04, 0.56, 0.07, ivory, 0, -0.16)
  k.box(0, 1.74, -0.09, 0.07, 0.52, 0.06, parchment, 0, -0.16)
  for (const ny of [1.86, 2.02]) {
    k.box(-0.26, ny, -0.08, 0.32, 0.06, 0.06, charcoal, 0, -0.16)
    k.box(0.26, ny, -0.08, 0.32, 0.06, 0.06, charcoal, 0, -0.16)
  }
  // Chunky matching piano bench (seat top y=1.00; z=0.40..0.94)
  const bench = part('bench', 0, 0, 0.67, PARKED)
  for (const sx of [-0.70, 0.70]) {
    for (const sz of [0.48, 0.86]) bench.box(sx, 0, sz, 0.16, 0.76, 0.16, mahogany)
  }
  bench.box(0, 0.72, 0.67, 1.64, 0.14, 0.54, mahogany)
  bench.box(0, 0.86, 0.67, 1.58, 0.14, 0.50, burgundy)
}

function hmGrandPiano(k: Kit, _lamp: Kit, part: FurniturePart) {
  // Chunky concert ebony grand piano (3x2: body y=1.75, lid top ~2.70, bench seat y=1.00; z=-1.86..1.84)
  // 3 turned ebony legs with chunky brass casters
  const legs: ReadonlyArray<readonly [number, number]> = [
    [-1.92, 0.42],
    [1.46, 0.42],
    [-0.92, -1.38],
  ]
  for (const [lx, lz] of legs) {
    k.cyl(lx, 0, lz, 0.14, 0.16, brass)
    k.cyl(lx, 0.16, lz, 0.16, 1.08, ebony, 0.22)
  }
  // Chunky pedal lyre & 3 brass pedals
  k.box(-0.22, 0.14, 0.04, 0.72, 0.16, 0.24, ebony)
  for (const sx of [-0.48, 0.04]) k.cyl(sx, 0.28, 0.04, 0.08, 0.96, brass)
  for (const px of [-0.38, -0.22, -0.06]) k.box(px, 0.18, 0.18, 0.11, 0.08, 0.24, brass)

  // Curved S-tail grand piano body rim (y=1.24..1.75)
  k.box(-0.22, 1.24, 0.24, 3.72, 0.51, 0.98, ebony)
  k.box(-0.56, 1.24, -0.44, 3.04, 0.51, 0.96, ebony)
  k.box(-1.02, 1.24, -1.00, 2.12, 0.51, 0.88, ebony)
  k.cyl(-1.06, 1.24, -1.06, 0.80, 0.49, ebony)
  k.cyl(0.46, 1.24, -0.26, 0.74, 0.49, ebony)

  // Golden cast-iron soundboard harp & chunky brass string bars
  k.box(-0.34, 1.72, -0.14, 2.78, 0.08, 1.06, gold)
  k.cyl(-1.06, 1.72, -1.04, 0.72, 0.06, gold)
  k.box(-0.22, 1.76, 0.26, 2.86, 0.08, 0.14, crimson)
  for (let i = 0; i < 6; i++) {
    const sx = -1.36 + i * 0.44
    const len = 1.88 - i * 0.20
    k.box(sx, 1.76, 0.22 - len / 2, 0.06, 0.06, len, brass)
  }

  // Propped open concert lid (top ~2.70)
  const lidTilt = 0.40
  k.box(-0.62, 2.08, -0.10, 2.68, 0.12, 1.48, ebony, lidTilt)
  k.box(-1.10, 1.92, -1.00, 1.88, 0.12, 1.12, ebony, lidTilt)
  // Chunky brass prop stick supporting the open lid
  k.cyl(0.68, 1.72, 0.16, 0.08, 0.90, brass, 0.08, -0.06)

  // Keybed & chunky ivory/ebony keyboard
  k.box(-0.22, 1.26, 0.80, 3.64, 0.16, 0.48, ebony)
  for (const sx of [-1.92, 1.48]) k.box(sx, 1.42, 0.80, 0.24, 0.24, 0.46, ebony)
  k.box(-0.22, 1.42, 0.82, 3.18, 0.10, 0.36, ivory)
  const blackKeys = [1, 1, 0, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1]
  for (let i = 0; i < blackKeys.length; i++) {
    if (!blackKeys[i]) continue
    k.box(-1.68 + i * 0.152, 1.50, 0.76, 0.095, 0.08, 0.22, ebony)
  }
  // Music stand & open score
  k.box(-0.22, 1.78, 0.48, 1.28, 0.50, 0.08, ebony, 0, -0.18)
  k.box(-0.22, 1.82, 0.53, 1.08, 0.42, 0.07, ivory, 0, -0.18)
  // Velvet concert piano bench (seat top y=1.00; z=1.26..1.84)
  const bench = part('bench', -0.22, 0, 1.55, PARKED)
  for (const sx of [-0.96, 0.52]) {
    for (const sz of [1.34, 1.76]) bench.box(sx, 0, sz, 0.16, 0.76, 0.16, ebony)
  }
  bench.box(-0.22, 0.72, 1.55, 1.72, 0.14, 0.58, ebony)
  bench.box(-0.22, 0.86, 1.55, 1.64, 0.14, 0.52, crimson)
}

function hmArtEasel(k: Kit, _lamp: Kit, part: FurniturePart) {
  // Chunky brick-style tripod wood easel (h=2.76; x=-0.84..0.90, z=-0.80..0.84)
  k.box(-0.46, 0, 0.06, 0.14, 2.76, 0.14, beech, -0.17, -0.10)
  k.box(0.10, 0, 0.06, 0.14, 2.76, 0.14, beech, 0.17, -0.10)
  k.box(-0.18, 0, -0.44, 0.14, 2.68, 0.14, oak, 0, 0.22)
  // Chunky canvas ledge & top clamp
  k.box(-0.18, 1.24, 0.14, 1.28, 0.14, 0.26, oak)
  k.box(-0.18, 2.54, -0.06, 0.30, 0.16, 0.20, oakDark)
  // Thick oak frame + vibrant brick-block landscape canvas (tilt=-0.12)
  const tilt = -0.12
  k.box(-0.18, 1.38, 0.04, 1.26, 1.22, 0.14, oakDark, 0, tilt)
  k.box(-0.18, 1.46, 0.09, 1.08, 1.06, 0.08, sky, 0, tilt)
  // Chunky painted landscape blocks
  k.box(-0.18, 1.46, 0.12, 1.04, 0.40, 0.07, leaf, 0, tilt)
  k.box(-0.36, 1.84, 0.09, 0.54, 0.28, 0.07, lavender, 0, tilt)
  k.box(0.14, 1.82, 0.09, 0.46, 0.22, 0.07, slate, 0, tilt)
  k.cyl(0.20, 2.26, 0.05, 0.14, 0.07, yellow, 0.14, 0, PI / 2 + tilt)
  k.box(-0.36, 2.26, 0.05, 0.32, 0.12, 0.07, white, 0, tilt)
  k.box(0.08, 1.62, 0.12, 0.24, 0.20, 0.07, ivory, 0, tilt)
  k.box(0.08, 1.80, 0.10, 0.28, 0.12, 0.07, coral, 0, tilt)
  // Side wooden artist stool (seat top y=0.98) with palette & brush jar
  roundStool(k, 0.60, 0.54, 0.82, 0.30, oakDark, beech, 0.36)
  const palette = part('palette', 0.54, 0.98, 0.56)
  palette.cyl(0.52, 0.98, 0.58, 0.24, 0.07, oak)
  palette.cyl(0.42, 1.04, 0.64, 0.06, 0.06, red)
  palette.cyl(0.54, 1.04, 0.68, 0.06, 0.06, yellow)
  palette.cyl(0.64, 1.04, 0.60, 0.06, 0.06, royal)
  palette.cyl(0.50, 1.04, 0.48, 0.06, 0.06, emerald)
  k.cyl(0.74, 0.98, 0.42, 0.11, 0.22, chrome)
  part('brush', 0.70, 1.14, 0.42).cyl(0.70, 1.14, 0.42, 0.04, 0.24, coral, 0.04, 0.18)
  k.cyl(0.78, 1.14, 0.44, 0.04, 0.26, navy, 0.04, -0.14)
}

function hmGuitarAmp(k: Kit, _lamp: Kit, part: FurniturePart) {
  // Chunky stacked combo guitar amp (h=1.94; x=-0.91..0.86, z=-0.83..0.82)
  for (const fx of [-0.78, 0.14]) {
    for (const fz of [-0.70, -0.18]) k.cyl(fx, 0, fz, 0.09, 0.08, charcoal)
  }
  // Lower speaker cabinet
  k.box(-0.32, 0.08, -0.44, 1.18, 1.20, 0.78, ebony)
  k.box(-0.32, 0.22, -0.04, 1.00, 0.90, 0.08, slate)
  k.box(-0.32, 0.64, 0.00, 0.48, 0.12, 0.07, chrome)
  // Upper amp head + gold control faceplate & chunky knobs
  k.box(-0.32, 1.28, -0.44, 1.14, 0.56, 0.72, ebony)
  k.box(-0.32, 1.44, -0.06, 0.98, 0.26, 0.08, brass)
  for (let i = 0; i < 4; i++) {
    cylZ(k, -0.68 + i * 0.24, 1.57, -0.01, 0.065, 0.08, ebony)
  }
  // Top carry handle (top y=1.95)
  k.box(-0.32, 1.86, -0.44, 0.48, 0.09, 0.12, leather)
  for (const hx of [-0.54, -0.10]) k.box(hx, 1.80, -0.44, 0.10, 0.10, 0.16, chrome)

  // Chunky A-frame guitar stand + cherry-red electric guitar (h=1.95)
  const gx = 0.46, gz = 0.36, gyRot = -0.26
  k.box(gx, 0, gz + 0.08, 0.60, 0.10, 0.58, charcoal, 0, 0, gyRot)
  k.box(gx, 0.08, gz - 0.10, 0.14, 1.06, 0.14, charcoal, 0, 0.16, gyRot)
  // Chunky cherry-red body + double cutaways
  const guitar = part('guitar', gx, 0.55, gz)
  guitar.box(gx, 0.26, gz + 0.02, 0.66, 0.58, 0.18, red, 0, -0.10, gyRot)
  guitar.box(gx - 0.14, 0.72, gz + 0.00, 0.24, 0.34, 0.17, red, 0, -0.10, gyRot)
  guitar.box(gx + 0.16, 0.70, gz + 0.00, 0.20, 0.26, 0.17, red, 0, -0.10, gyRot)
  // Cream pickguard, pickups & chrome bridge
  guitar.box(gx + 0.02, 0.40, gz + 0.11, 0.42, 0.36, 0.07, ivory, 0, -0.10, gyRot)
  guitar.box(gx, 0.44, gz + 0.15, 0.28, 0.08, 0.07, chrome, 0, -0.10, gyRot)
  guitar.box(gx, 0.64, gz + 0.14, 0.26, 0.08, 0.07, ebony, 0, -0.10, gyRot)
  // Chunky maple neck, walnut fretboard & headstock (top y=1.95)
  guitar.box(gx, 0.90, gz - 0.05, 0.16, 0.80, 0.10, beech, 0, -0.10, gyRot)
  guitar.box(gx, 0.90, gz + 0.01, 0.14, 0.78, 0.06, walnut, 0, -0.10, gyRot)
  guitar.box(gx + 0.02, 1.67, gz - 0.12, 0.24, 0.28, 0.10, beech, 0, -0.10, gyRot)
  for (let i = 0; i < 3; i++) {
    cylX(guitar, gx - 0.12, 1.72 + i * 0.09, gz - 0.12, 0.04, 0.08, chrome)
  }
  // Coiled instrument cable on floor
  k.cyl(-0.14, 0, 0.54, 0.28, 0.07, charcoal)
  k.cyl(-0.14, 0.01, 0.54, 0.18, 0.08, ebony)
}

function hmPotteryWheel(k: Kit, _lamp: Kit, part: FurniturePart) {
  // Chunky electric pottery wheel (table height y=1.35; x=-0.76..0.92, z=-0.86..0.92)
  for (let i = 0; i < 3; i++) {
    const a = (i * PI * 2) / 3 + PI / 6
    k.cyl(-0.18 + cos(a) * 0.42, 0, -0.28 + sin(a) * 0.42, 0.09, 1.08, slate)
  }
  // Heavy motor body, teal splash pan & spinning chrome wheelhead (top y=1.35)
  k.box(-0.18, 0.84, -0.28, 0.93, 0.26, 0.88, steel)
  k.cyl(-0.18, 1.08, -0.28, 0.54, 0.24, teal, 0.58)
  const wheel = part('wheel', -0.18, 1.27, -0.28, PARKED)
  wheel.cyl(-0.18, 1.27, -0.28, 0.44, 0.08, chrome)
  // Two off-centre clay smears, so the spin shows
  for (const [a, w] of [[0.6, 0.18], [3.2, 0.11]] as const) {
    wheel.box(-0.18 + sin(a) * 0.30, 1.33, -0.28 + cos(a) * 0.30, w, 0.045, 0.09, terracotta, 0, 0, a)
  }
  // Wet terracotta clay amphora being thrown on wheel
  const clay = part('clay', -0.18, 1.35, -0.28, PARKED)
  clay.cyl(-0.18, 1.35, -0.28, 0.20, 0.18, terracotta, 0.28)
  clay.cyl(-0.18, 1.53, -0.28, 0.28, 0.24, terracotta, 0.16)
  clay.cyl(-0.18, 1.77, -0.28, 0.16, 0.16, terracotta, 0.20)
  clay.cyl(-0.18, 1.93, -0.28, 0.20, 0.07, oakDark, 0.18)
  // Chunky speed foot pedal
  k.box(0.50, 0, 0.12, 0.26, 0.10, 0.36, charcoal)
  k.box(0.50, 0.10, 0.12, 0.22, 0.08, 0.30, slate, 0, 0.22)
  // Slurry water bucket & yellow sponge (back-right)
  k.cyl(0.62, 0, -0.56, 0.26, 0.56, cream, 0.30)
  k.cyl(0.62, 0.50, -0.56, 0.26, 0.08, oakDark)
  k.box(0.78, 0.54, -0.44, 0.16, 0.11, 0.16, yellow)
  // Potter's chunky wooden stool (front, seat top y=0.98)
  roundStool(part('stool', -0.16, 0, 0.60, PARKED), -0.16, 0.60, 0.82, 0.32, oakDark, oak, 0.36)
}

// =============================================================================
// Hobby — Media & Gaming (5)
// =============================================================================

function hgRetroArcade(k: Kit, lamp: Kit, part: FurniturePart) {
  // Chunky upright retro arcade cabinet (h=2.78; x=-0.87..0.87, z=-0.86..0.86)
  k.box(0, 0, -0.14, 1.60, 1.34, 1.40, navy)
  // Bold yellow & coral/cyan side T-molding trims
  for (const sx of [-0.81, 0.81]) {
    k.box(sx, 0.04, -0.14, 0.10, 1.30, 1.44, yellow)
    k.box(sx, 1.34, -0.33, 0.10, 1.42, 1.06, yellow)
    k.box(sx, 0.26, -0.10, 0.12, 0.24, 1.24, coral)
    k.box(sx, 1.66, -0.33, 0.12, 0.24, 0.92, cyan)
  }
  // Coin door on lower front + glowing coin returns
  k.box(0, 0.32, 0.58, 0.78, 0.68, 0.10, ebony)
  for (const cx of [-0.18, 0.18]) lamp.box(cx, 0.64, 0.63, 0.16, 0.18, 0.07, coral)
  // Projecting control deck (z=0.10..0.86)
  k.box(0, 1.34, 0.48, 1.62, 0.24, 0.76, ebony)
  k.box(0, 1.54, 0.50, 1.50, 0.08, 0.64, royal)
  // 2 chunky ball-top joysticks + 6 bright arcade buttons
  for (const [jx, ballC] of [[-0.48, red], [0.14, cyan]] as const) {
    const stick = jx < 0 ? part('stick', jx, 1.62, 0.50) : k
    stick.cyl(jx, 1.62, 0.50, 0.045, 0.16, chrome)
    stick.cyl(jx, 1.76, 0.50, 0.10, 0.16, ballC)
  }
  const btns: ReadonlyArray<readonly [number, number, number]> = [
    [-0.24, 0.48, yellow], [-0.10, 0.58, leaf], [0.02, 0.46, coral],
    [0.36, 0.48, yellow], [0.50, 0.58, pink], [0.60, 0.46, mint],
  ]
  for (const [bx, bz, bc] of btns) k.cyl(bx, 1.62, bz, 0.07, 0.08, bc)
  // Upper cabinet + recessed glowing CRT display
  k.box(0, 1.34, -0.33, 1.60, 1.08, 1.02, navy)
  k.box(0, 1.62, 0.16, 1.42, 0.82, 0.16, ebony, 0, -0.18)
  lamp.box(0, 1.70, 0.22, 1.22, 0.66, 0.10, coolGlow, 0, -0.18)
  // Chunky retro pixel sprites mounted near top of CRT bezel
  k.box(-0.34, 2.18, 0.20, 0.22, 0.10, 0.08, coral, 0, -0.18)
  k.box(0.28, 2.10, 0.22, 0.20, 0.10, 0.08, yellow, 0, -0.18)
  // Top backlit marquee hood (y=2.40..2.78)
  k.box(0, 2.40, -0.17, 1.66, 0.38, 1.34, navy)
  lamp.box(0, 2.46, 0.50, 1.44, 0.26, 0.09, 0xffd56b)
}

function hgPoolTable(k: Kit, _lamp: Kit, part: FurniturePart) {
  // Chunky walnut & green baize pool table (3x2: rail top y=1.68; x=-2.78..2.78, z=-1.66..1.66)
  for (const sx of [-2.22, 2.22]) {
    for (const sz of [-1.18, 1.18]) {
      k.cyl(sx, 0, sz, 0.22, 0.16, brass)
      k.cyl(sx, 0.16, sz, 0.26, 0.98, walnut, 0.30)
    }
  }
  // Heavy apron & thick green felt bed
  k.box(0, 0.96, 0, 5.22, 0.50, 2.96, walnut)
  k.box(0, 1.40, 0, 5.02, 0.14, 2.76, greenFelt)
  // Chunky mahogany cushion rails (top y=1.68)
  for (const sz of [-1.48, 1.48]) {
    k.box(-1.24, 1.48, sz, 2.18, 0.20, 0.36, mahogany)
    k.box(1.24, 1.48, sz, 2.18, 0.20, 0.36, mahogany)
    for (const dx of [-1.78, -1.24, -0.70, 0.70, 1.24, 1.78]) {
      k.box(dx, 1.64, sz, 0.10, 0.06, 0.10, ivory)
    }
  }
  for (const sx of [-2.60, 2.60]) {
    k.box(sx, 1.48, 0, 0.36, 0.20, 2.52, mahogany)
    for (const dz of [-0.66, 0, 0.66]) k.box(sx, 1.64, dz, 0.10, 0.06, 0.10, ivory)
  }
  // 6 chunky leather pockets + drop baskets
  const pockets: ReadonlyArray<readonly [number, number]> = [
    [-2.52, -1.42], [0, -1.46], [2.52, -1.42],
    [-2.52, 1.42], [0, 1.46], [2.52, 1.42],
  ]
  for (const [px, pz] of pockets) {
    k.cyl(px, 1.48, pz, 0.24, 0.22, leather)
    k.cyl(px, 1.52, pz, 0.17, 0.20, ebony)
    k.cyl(px, 1.12, pz, 0.18, 0.36, charcoal)
  }
  // Triangular rack of chunky colorful billiard balls (right side)
  const ballColors = [
    yellow,
    royal, red,
    plum, ebony, coral,
    emerald, burgundy, yellow, royal,
  ]
  // The balls roll on the felt.
  const rolls: PartOptions = { disc: { y: 1.54, r: 0.11 } }
  let idx = 0
  for (let row = 0; row < 4; row++) {
    for (let j = 0; j <= row; j++) {
      const bx = 0.68 + row * 0.24
      const bz = (j - row / 2) * 0.26
      part(`ball${idx}`, bx, 1.54, bz, rolls).cyl(bx, 1.54, bz, 0.11, 0.19, ballColors[idx % ballColors.length])
      idx++
    }
  }
  // White cue ball (left)
  part('cueBall', -1.34, 1.54, 0.08, rolls).cyl(-1.34, 1.54, 0.08, 0.11, 0.19, ivory)
  // Two chunky pool cues resting along rails & blue chalk cube
  const cue = part('cue', -0.10, 1.74, 1.48)
  cylX(cue, -0.10, 1.74, 1.48, 0.055, 3.00, beech, 0.04)
  cylX(cue, -1.96, 1.74, 1.48, 0.065, 0.80, walnut, 0.055)
  cylX(part('cueBack', 0.36, 1.74, -1.48), 0.36, 1.74, -1.48, 0.055, 3.10, beech, 0.04, true)
  k.box(-2.56, 1.68, 0.96, 0.14, 0.12, 0.14, royal)
}

function hgBoardGameTable(k: Kit, _lamp: Kit, part: FurniturePart) {
  // Chunky walnut board-game table (2x2: rim top y=1.68, 4 chairs seat top y=1.04; x,z in [-1.86, 1.86])
  k.cyl(0, 0.14, 0, 0.34, 1.30, walnut, 0.28)
  for (let i = 0; i < 4; i++) {
    const a = (i * PI) / 2 + PI / 4
    k.box(sin(a) * 0.44, 0, cos(a) * 0.44, 0.22, 0.18, 0.96, mahogany, 0, 0, a)
  }
  // Tabletop + raised perimeter rail + sage felt
  k.box(0, 1.42, 0, 2.34, 0.16, 2.34, walnut)
  k.box(0, 1.54, 0, 1.96, 0.08, 1.96, sage)
  for (const s of [-1.08, 1.08]) {
    k.box(0, 1.54, s, 2.38, 0.14, 0.22, mahogany)
    k.box(s, 1.54, 0, 0.22, 0.14, 1.96, mahogany)
  }
  // Chunky game board + 3x3 color tiles + pawns, chips & dice
  k.box(0, 1.62, 0, 1.26, 0.06, 1.26, cream)
  const boardTiles: ReadonlyArray<readonly [number, number, number]> = [
    [-0.42, -0.42, coral], [0, -0.42, yellow], [0.42, -0.42, royal],
    [-0.42, 0, emerald], [0, 0, gold], [0.42, 0, plum],
    [-0.42, 0.42, sky], [0, 0.42, terracotta], [0.42, 0.42, teal],
  ]
  for (const [bx, bz, bc] of boardTiles) k.box(bx, 1.64, bz, 0.34, 0.06, 0.34, bc)
  // Chunky player pawns
  const pawns: ReadonlyArray<readonly [number, number, number]> = [
    [-0.42, 0.42, red], [0.42, -0.42, royal], [-0.42, -0.42, yellow], [0.42, 0.42, emerald],
  ]
  pawns.forEach(([px, pz, pc], i) => {
    const pawn = part(`pawn${i}`, px, 1.70, pz, { disc: { y: 1.70, r: 0.085 } })
    pawn.cyl(px, 1.70, pz, 0.085, 0.18, pc, 0.05)
    pawn.cyl(px, 1.87, pz, 0.075, 0.09, pc)
  })
  // Chip stacks, card decks & chunky white dice
  for (const [cx, cz, cc] of [[-0.76, 0.56, red], [-0.76, 0.32, royal], [0.76, -0.56, yellow], [0.76, -0.32, emerald]] as const) {
    k.cyl(cx, 1.62, cz, 0.11, 0.16, cc)
  }
  k.box(-0.74, 1.62, -0.62, 0.24, 0.10, 0.32, ivory)
  k.box(0.74, 1.62, 0.62, 0.24, 0.10, 0.32, burgundy)
  const tumbles: PartOptions = { disc: { y: 1.70, r: 0.075 } }
  part('die0', 0.10, 1.755, 0.10, tumbles).box(0.10, 1.70, 0.10, 0.11, 0.11, 0.11, white)
  part('die1', -0.10, 1.755, -0.08, tumbles).box(-0.10, 1.70, -0.08, 0.11, 0.11, 0.11, white)
  // 4 chunky chairs around all 4 sides (seat top y=1.04, outer edge +-1.86)
  const seats: ReadonlyArray<readonly [number, number, number]> = [
    [0, 1.48, 0],
    [0, -1.48, PI],
    [1.48, 0, PI / 2],
    [-1.48, 0, -PI / 2],
  ]
  seats.forEach(([sx, sz, rot], i) => {
    const chair = part(`chair${i}`, sx, 0, sz, PARKED)
    const dx = sin(rot), dz = cos(rot)
    const rx = cos(rot), rz = -sin(rot)
    for (const u of [-0.30, 0.30]) {
      for (const v of [-0.26, 0.26]) {
        chair.box(sx + rx * u + dx * v, 0, sz + rz * u + dz * v, 0.14, 0.86, 0.14, walnut, 0, 0, rot)
      }
    }
    chair.box(sx, 0.80, sz, 0.82, 0.14, 0.72, walnut, 0, 0, rot)
    chair.box(sx, 0.94, sz, 0.72, 0.10, 0.62, navy, 0, 0, rot)
    chair.box(sx + dx * 0.30, 0.94, sz + dz * 0.30, 0.82, 0.94, 0.16, walnut, 0, 0, rot)
    chair.box(sx + dx * 0.24, 1.08, sz + dz * 0.24, 0.68, 0.66, 0.10, navy, 0, 0, rot)
  })
}

function hgProjectorScreen(k: Kit, _lamp: Kit, part: FurniturePart) {
  // Wall-mounted chunky home cinema screen (2x1 wall: y=1.65..3.35, STRICT z >= -0.86)
  // Wall mount brackets flush at z=-0.86..-0.76
  for (const bx of [-1.50, 1.50]) k.box(bx, 3.04, -0.81, 0.20, 0.26, 0.10, slate)
  // Top motorized cassette housing (y=3.07..3.35, z=-0.86..-0.48)
  k.box(0, 3.07, -0.67, 3.76, 0.26, 0.34, white)
  for (const sx of [-1.86, 1.86]) k.box(sx, 3.06, -0.67, 0.14, 0.29, 0.38, charcoal)
  // Screen black border backing (y=1.77..3.07, z=-0.85..-0.71)
  k.box(0, 1.77, -0.78, 3.60, 1.30, 0.14, ebony)
  // Weighted bottom tension bar (y=1.65..1.77, z=-0.85..-0.67) + pull tab
  k.box(0, 1.65, -0.76, 3.68, 0.12, 0.18, charcoal)
  k.box(0, 1.65, -0.65, 0.22, 0.08, 0.08, chrome)
  // Matte white projection screen frame (z=-0.75..-0.67)
  k.box(0, 1.85, -0.71, 3.36, 1.14, 0.08, ivory)
  // Bold brick-block projected twilight harbor cinema scene (z=-0.70..-0.59)
  const picture = part('picture', 0, 2.3, -0.67, PARKED)
  const boat = part('boat', -0.78, 2.2, -0.64)
  picture.box(0, 2.44, -0.67, 3.24, 0.50, 0.06, 0x3b5284)
  picture.box(0, 2.16, -0.67, 3.24, 0.28, 0.06, coral)
  picture.box(0, 1.89, -0.67, 3.24, 0.27, 0.06, navy)
  cylZ(picture, 0.96, 2.68, -0.64, 0.18, 0.06, yellow)
  boat.box(-0.78, 2.08, -0.63, 1.12, 0.24, 0.08, ebony)
  picture.box(0.62, 2.04, -0.64, 1.36, 0.20, 0.06, charcoal)
  boat.box(-1.08, 2.28, -0.64, 0.18, 0.34, 0.06, white)
  boat.box(-1.08, 2.58, -0.63, 0.20, 0.12, 0.08, yellow)
}

function hgMiniBar(k: Kit, lamp: Kit, part: FurniturePart) {
  // Back illuminated bottle cabinet (h=2.98; x=-1.92..1.92, z=-0.86..0.94)
  k.box(0, 0, -0.67, 3.60, 2.98, 0.38, walnut)
  k.box(0, 1.72, -0.66, 3.32, 1.12, 0.30, mahogany)
  for (const sy of [1.72, 2.30, 2.86]) k.box(0, sy, -0.64, 3.64, 0.14, 0.44, walnut)
  // Glowing warm amber shelf backlights
  lamp.box(0, 1.88, -0.78, 3.16, 0.14, 0.08, 0xffd27d)
  lamp.box(0, 2.46, -0.78, 3.16, 0.14, 0.08, 0xffd27d)
  // Chunky colorful bottles across both illuminated shelves
  const bottles: ReadonlyArray<readonly [number, number, number]> = [
    [-1.34, 0.34, emerald], [-0.96, 0.40, mustard], [-0.58, 0.36, burgundy],
    [-0.20, 0.42, royal], [0.18, 0.34, coral], [0.56, 0.40, teal],
    [0.94, 0.36, emerald], [1.32, 0.42, gold],
  ]
  for (const [bx, bh, bc] of bottles) {
    k.cyl(bx, 1.86, -0.62, 0.11, bh * 0.72, bc)
    k.cyl(bx, 1.86 + bh * 0.72, -0.62, 0.06, bh * 0.28, gold)
  }
  for (let i = 0; i < 6; i++) {
    const bx = -1.20 + i * 0.48
    k.cyl(bx, 2.44, -0.62, 0.11, 0.28, bottles[i + 1][2])
    k.cyl(bx, 2.72, -0.62, 0.06, 0.10, cream)
  }
  // Front bar counter (top y=1.90; z=-0.41..0.37)
  k.box(0, 0, -0.04, 3.72, 1.76, 0.66, walnut)
  for (let i = -7; i <= 7; i++) {
    k.box(i * 0.24, 0.12, 0.29, 0.14, 1.54, 0.08, mahogany)
  }
  // Chunky brass footrail + brackets
  cylX(k, 0, 0.28, 0.37, 0.06, 3.56, brass)
  for (const bx of [-1.40, 0, 1.40]) k.box(bx, 0.205, 0.32, 0.10, 0.10, 0.14, brass)
  // Glowing under-bar warm accent light strip
  lamp.box(0, 1.66, 0.31, 3.44, 0.09, 0.08, 0xffcf73)
  // Thick cream marble countertop (y=1.76..1.90)
  k.box(0, 1.76, -0.02, 3.84, 0.14, 0.78, ivory)
  // Cocktail shaker, ice bucket & 2 chunky cocktail glasses
  k.cyl(-0.88, 1.90, -0.02, 0.13, 0.34, chrome, 0.09)
  k.cyl(-0.88, 2.24, -0.02, 0.07, 0.09, chrome)
  k.cyl(-0.44, 1.90, -0.06, 0.16, 0.26, steel, 0.18)
  for (const [i, gx, drinkC] of [[0, 0.56, coral], [1, 1.06, mint]] as const) {
    const glass = part(`glass${i}`, gx, 1.90, 0.08)
    glass.cyl(gx, 1.90, 0.08, 0.10, 0.06, chrome)
    glass.cyl(gx, 1.96, 0.08, 0.045, 0.14, chrome)
    glass.cyl(gx, 2.10, 0.08, 0.06, 0.14, drinkC, 0.13)
  }
  // Two chunky high barstools (seat top y=1.22, max z=0.94)
  for (const [i, sx] of [[0, -0.92], [1, 0.92]] as const) {
    const stool = part(`stool${i}`, sx, 0, 0.66, PARKED)
    stool.cyl(sx, 0, 0.66, 0.26, 0.10, brass)
    stool.cyl(sx, 0.10, 0.66, 0.09, 0.96, brass)
    for (let j = 0; j < 6; j++) {
      const a = (j * PI) / 3
      stool.box(sx + sin(a) * 0.21, 0.44, 0.66 + cos(a) * 0.21, 0.22, 0.07, 0.07, chrome, 0, 0, a)
    }
    stool.cyl(sx, 1.06, 0.66, 0.28, 0.16, tanLeather)
    stool.box(sx, 1.20, 0.87, 0.46, 0.24, 0.14, leather)
  }
}

// =============================================================================
// Hobby — Fitness & Crafts (5)
// =============================================================================

function hcTreadmill(k: Kit, _lamp: Kit, part: FurniturePart) {
  // Chunky home treadmill along X (handrail y=2.15; x=-1.86..1.86, z=-0.66..0.66)
  for (const fx of [-1.66, 0.0, 1.54]) {
    for (const fz of [-0.54, 0.54]) k.box(fx, 0, fz, 0.28, 0.14, 0.18, ebony)
  }
  k.box(-0.08, 0.14, 0, 3.48, 0.26, 1.28, charcoal)
  // Sport coral side rails
  for (const sz of [-0.59, 0.59]) k.box(-0.24, 0.38, sz, 3.04, 0.10, 0.14, coral)
  // Charcoal running belt with bold tread bars
  k.box(-0.26, 0.38, 0, 2.94, 0.09, 1.00, ebony)
  for (let i = -3; i <= 2; i++) {
    part(`tread${i + 3}`, i * 0.48, 0.45, 0).box(i * 0.48, 0.42, 0, 0.08, 0.06, 0.86, slate)
  }
  // Front motor hood (+X)
  k.box(1.48, 0.18, 0, 0.76, 0.52, 1.26, slate)
  k.box(1.50, 0.64, 0, 0.66, 0.12, 1.12, charcoal)
  // Upright console posts & side handrails (handrail top y=2.15)
  for (const sz of [-0.56, 0.56]) {
    k.box(1.38, 0.62, sz, 0.18, 1.62, 0.16, charcoal, 0.14)
    k.box(0.84, 2.01, sz, 1.06, 0.14, 0.14, slate, 0.08)
    k.box(0.64, 2.00, sz, 0.38, 0.16, 0.16, chrome, 0.08)
  }
  // Tilted LCD dashboard console + emergency key + water bottle
  k.box(1.26, 2.12, 0, 0.58, 0.24, 1.32, charcoal, 0.42)
  k.box(1.18, 2.24, 0, 0.42, 0.10, 0.78, ebony, 0.42)
  k.box(1.15, 2.28, 0, 0.30, 0.07, 0.64, cyan, 0.42)
  k.box(1.06, 2.10, 0, 0.12, 0.09, 0.14, red)
  k.cyl(1.34, 2.14, 0.48, 0.11, 0.34, sky)
  k.cyl(1.34, 2.48, 0.48, 0.07, 0.09, white)
}

function hcSpinBike(k: Kit, _lamp: Kit, part: FurniturePart) {
  // Chunky indoor cycling spin bike (saddle top y=1.38, handlebar y=1.86; x=-0.82..0.82, z=-0.60..0.60)
  for (const sx of [-0.72, 0.72]) {
    k.box(sx, 0, 0, 0.18, 0.14, 1.08, charcoal)
    for (const sz of [-0.50, 0.50]) k.cyl(sx, 0, sz, 0.10, 0.16, ebony)
  }
  // Floor spine, seat mast & the strut up to the crank axle (-0.10, 1.02)
  k.box(0, 0.14, 0, 1.44, 0.18, 0.20, charcoal)
  k.box(-0.56, 0.28, 0, 0.18, 0.66, 0.16, ebony)
  k.box(-0.30, 0.21, 0, 0.16, 0.86, 0.16, ebony, -0.4845)
  // Brace from the mast to the crank, then the main tube over the flywheel to the fork crown
  k.box(-0.33, 0.88, 0, 0.48, 0.14, 0.08, charcoal, 0.2954)
  k.box(0.13, 1.14, 0, 0.60, 0.14, 0.12, charcoal, 0.6903)
  k.box(0.43, 1.30, 0, 0.38, 0.16, 0.44, charcoal)
  // Fork blades straddling the flywheel: crown to axle, axle to front foot
  for (const sz of [-0.165, 0.165]) {
    k.box(0.445, 0.795, sz, 0.10, 0.63, 0.07, ebony, 0.1756)
    k.box(0.605, 0.065, sz, 0.10, 0.75, 0.07, ebony, 0.2838)
  }
  cylZ(k, 0.50, 0.80, 0, 0.06, 0.44, chrome)
  // Signature crimson-red flywheel (+X) with crossed chrome spokes
  const flywheel = part('flywheel', 0.50, 0.80, 0, PARKED)
  cylZ(flywheel, 0.50, 0.80, 0, 0.40, 0.18, red)
  cylZ(flywheel, 0.50, 0.80, 0, 0.16, 0.26, chrome)
  for (const rz of [-PI / 4, PI / 4]) flywheel.box(0.50, 0.45, 0, 0.07, 0.70, 0.22, chrome, rz)
  // Brake pad under the crown & red resistance dial
  k.box(0.46, 1.22, 0, 0.16, 0.12, 0.16, charcoal)
  k.cyl(0.55, 1.44, 0, 0.06, 0.11, red)
  // Chunky crankset (radius 0.16) & pedals, left (-Z) up and right (+Z) down
  const crank = part('crank', -0.10, 1.02, 0, PARKED)
  cylZ(crank, -0.10, 1.02, 0, 0.18, 0.22, slate)
  cylZ(crank, -0.10, 1.02, 0, 0.05, 0.36, chrome)
  crank.box(-0.10, 0.975, -0.16, 0.07, 0.23, 0.07, chrome)
  crank.box(-0.10, 0.835, 0.16, 0.07, 0.23, 0.07, chrome)
  part('pedalL', -0.10, 1.18, -0.26).box(-0.10, 1.14, -0.26, 0.22, 0.08, 0.16, ebony)
  part('pedalR', -0.10, 0.86, 0.26).box(-0.10, 0.82, 0.26, 0.22, 0.08, 0.16, ebony)
  // Chrome seatpost & racing saddle (-X)
  k.box(-0.56, 0.90, 0, 0.12, 0.32, 0.12, chrome)
  k.box(-0.56, 1.20, 0, 0.48, 0.16, 0.28, ebony)
  k.box(-0.60, 1.30, 0, 0.26, 0.08, 0.20, red)
  // Chrome handlebar post, multi-grip bars & mini monitor
  k.box(0.42, 1.352, 0, 0.14, 0.456, 0.14, chrome, -0.2663)
  k.box(0.50, 1.72, 0, 0.16, 0.14, 0.82, ebony)
  for (const sz of [-0.38, 0.38]) {
    k.box(0.36, 1.74, sz, 0.38, 0.12, 0.12, red, 0.20)
  }
  k.box(0.52, 1.80, 0, 0.18, 0.14, 0.26, slate, 0.34)
  // Water bottle lying along the main tube
  k.cyl(0.00, 1.15, 0, 0.09, 0.30, cyan, 0.09, -0.8805)
}

function hcDumbbellRack(k: Kit, _lamp: Kit, part: FurniturePart) {
  // Chunky 2-tier steel dumbbell rack (h=1.55; x=-1.86..1.90, z=-0.82..0.34)
  for (const sx of [-1.70, 0.78]) {
    k.box(sx, 0, -0.24, 0.20, 0.14, 1.16, ebony)
    k.box(sx, 0.12, -0.56, 0.18, 1.44, 0.18, charcoal, 0, 0.16)
    k.box(sx, 0.12, 0.08, 0.18, 1.32, 0.18, charcoal, 0, -0.16)
  }
  // Heavy slanted upper & lower steel trays
  k.box(-0.46, 0.58, -0.20, 2.62, 0.14, 0.74, slate, 0, 0.14)
  k.box(-0.46, 0.52, 0.16, 2.58, 0.12, 0.10, ebony)
  k.box(-0.46, 1.24, -0.34, 2.62, 0.14, 0.64, slate, 0, 0.14)
  k.box(-0.46, 1.18, -0.02, 2.58, 0.12, 0.10, ebony)

  // Upper tier: 5 graduated colorful fitness dumbbells
  const upper: ReadonlyArray<readonly [number, number, number]> = [
    [-1.44, 0.12, mint],
    [-0.96, 0.135, sky],
    [-0.48, 0.15, coral],
    [0.02, 0.165, lavender],
    [0.52, 0.18, slate],
  ]
  upper.forEach(([dx, r, c], i) => {
    // The second and third can be lifted off the rack.
    const dumbbell = i === 1 || i === 2 ? part(`db${i}`, dx, 1.38 + r, -0.34) : k
    cylZ(dumbbell, dx, 1.38 + r, -0.34, 0.06, 0.48, chrome)
    for (const dz of [-0.52, -0.16]) cylZ(dumbbell, dx, 1.38 + r, dz, r, 0.14, c)
  })
  // Lower tier: 4 heavy gym dumbbells
  const lower: ReadonlyArray<readonly [number, number]> = [
    [-1.36, 0.20],
    [-0.78, 0.22],
    [-0.18, 0.24],
    [0.44, 0.26],
  ]
  for (const [dx, r] of lower) {
    cylZ(k, dx, 0.72 + r, -0.20, 0.07, 0.58, chrome)
    for (const dz of [-0.42, 0.02]) cylZ(k, dx, 0.72 + r, dz, r, 0.16, ebony)
  }
  // Side yoga mat & foam roller storage bin
  k.box(1.46, 0, -0.24, 0.88, 0.84, 0.90, slate)
  k.box(1.46, 0.08, -0.24, 0.72, 0.78, 0.74, charcoal)
  k.cyl(1.26, 0.14, -0.44, 0.14, 1.44, sage, 0.14, 0.08)
  k.cyl(1.64, 0.14, -0.42, 0.14, 1.38, lavender, 0.14, -0.07)
  k.cyl(1.28, 0.14, -0.04, 0.15, 1.48, coral, 0.15, 0.05, 0.06)
  k.cyl(1.64, 0.14, -0.04, 0.14, 1.28, teal, 0.14, -0.05, -0.05)
}

function hcSewingBench(k: Kit, lamp: Kit, part: FurniturePart) {
  // Chunky craft sewing table (top y=1.66, stool top y=1.02; x=-1.92..1.92, z=-0.86..0.92)
  for (const sx of [-1.74, 1.74]) {
    for (const sz of [-0.74, 0.10]) k.box(sx, 0, sz, 0.20, 1.50, 0.20, oakDark)
  }
  // Lower storage shelf + woven sewing basket & folded cloth stack
  k.box(0, 0.36, -0.32, 3.48, 0.14, 0.94, oak)
  k.box(-1.02, 0.50, -0.32, 0.94, 0.42, 0.70, beech)
  k.box(-1.02, 0.84, -0.32, 0.98, 0.10, 0.74, oakDark)
  k.box(0.84, 0.50, -0.32, 0.88, 0.14, 0.64, sky)
  k.box(0.84, 0.64, -0.32, 0.82, 0.14, 0.58, pink)
  k.box(0.84, 0.78, -0.32, 0.76, 0.14, 0.52, yellow)
  // Chunky tabletop + two under-table drawers
  k.box(0, 1.50, -0.32, 3.84, 0.16, 1.08, beech)
  for (const dx of [-0.94, 0.94]) {
    k.box(dx, 1.20, -0.32, 1.52, 0.30, 0.96, oak)
    k.box(dx, 1.23, 0.16, 1.44, 0.24, 0.10, beech)
    cylZ(k, dx, 1.35, 0.23, 0.07, 0.08, brass)
  }
  // Vintage mint-green & chrome sewing machine
  k.box(-0.32, 1.66, -0.30, 1.10, 0.16, 0.56, mint)
  k.box(0.08, 1.82, -0.30, 0.32, 0.56, 0.38, mint)
  k.box(-0.32, 2.20, -0.30, 0.98, 0.24, 0.32, mint)
  k.box(-0.72, 1.94, -0.30, 0.20, 0.38, 0.26, ivory)
  part('needle', -0.72, 1.80, -0.30).cyl(-0.72, 1.80, -0.30, 0.05, 0.16, chrome)
  cylX(k, 0.28, 2.30, -0.30, 0.17, 0.10, chrome)
  // Chunky red thread spool + draped coral fabric swath
  k.cyl(-0.08, 2.44, -0.30, 0.08, 0.16, red)
  part('fabric', -0.78, 1.78, -0.14).box(-0.78, 1.78, -0.14, 0.54, 0.07, 0.64, coral)
  // Colorful fabric bolts & thread rack (right side)
  cylZ(k, 1.30, 1.80, -0.44, 0.14, 0.72, sky)
  cylZ(k, 1.60, 1.80, -0.44, 0.14, 0.72, yellow)
  cylZ(k, 1.45, 2.04, -0.44, 0.14, 0.72, pink)
  k.box(0.72, 1.66, -0.60, 0.58, 0.10, 0.28, oakDark)
  for (const [tx, tc] of [[0.54, coral], [0.66, yellow], [0.78, royal], [0.90, emerald]] as const) {
    k.cyl(tx, 1.76, -0.60, 0.065, 0.18, tc)
  }
  // Chunky articulated warm craft work lamp (left-back)
  k.cyl(-1.46, 1.66, -0.64, 0.22, 0.10, brass, 0.18)
  k.box(-1.42, 1.76, -0.60, 0.11, 0.72, 0.11, brass, -0.22)
  k.box(-1.22, 2.42, -0.46, 0.11, 0.44, 0.11, brass, -0.86, 0.34)
  k.cyl(-1.04, 2.44, -0.36, 0.24, 0.22, cream, 0.12)
  lamp.box(-1.04, 2.32, -0.36, 0.26, 0.14, 0.26, warmGlow)
  // Chunky wooden craft stool (seat top y=1.02)
  roundStool(part('stool', -0.30, 0, 0.60, PARKED), -0.30, 0.60, 0.86, 0.32, oakDark, cream, 0.38)
}

function hcSucculentStand(k: Kit) {
  // Chunky 3-tier A-frame cedar ladder plant stand (h=2.25; x=-0.84..0.84, z=-0.70..0.70)
  for (const sx of [-0.76, 0.76]) {
    k.box(sx, 0, -0.36, 0.14, 2.26, 0.14, oakDark, 0, 0.24)
    k.box(sx, 0, 0.36, 0.14, 2.26, 0.14, oakDark, 0, -0.24)
    k.box(sx, 2.12, 0, 0.16, 0.14, 0.32, oakDark)
  }
  k.box(0, 2.13, 0, 1.54, 0.12, 0.16, oak)
  // 3 thick wooden shelves tapering upward
  k.box(0, 0.34, 0, 1.62, 0.14, 1.18, oak)
  k.box(0, 1.04, 0, 1.58, 0.14, 0.84, oak)
  k.box(0, 1.66, 0, 1.54, 0.14, 0.50, oak)
  // Bottom shelf (y=0.48): 4 chunky succulent pots + copper watering can
  succulentPot(k, -0.50, 0.48, -0.30, terracotta, 1)
  succulentPot(k, 0.04, 0.48, -0.28, cream, 0)
  succulentPot(k, 0.52, 0.48, -0.30, mint, 2)
  succulentPot(k, -0.44, 0.48, 0.28, yellow, 0)
  // Chunky copper watering can (bottom front-right)
  k.cyl(0.34, 0.48, 0.26, 0.18, 0.28, oakDark)
  k.cyl(0.58, 0.60, 0.26, 0.06, 0.24, brass, 0.08, -0.82)
  k.box(0.14, 0.56, 0.26, 0.09, 0.18, 0.09, brass)
  // Middle shelf (y=1.18): 3 pots including trailing jade
  succulentPot(k, -0.48, 1.18, 0.02, pink, 3)
  succulentPot(k, 0.00, 1.18, -0.06, terracotta, 1)
  succulentPot(k, 0.48, 1.18, 0.04, sky, 0)
  // Top shelf (y=1.80): 3 ceramic pots
  succulentPot(k, -0.46, 1.80, 0, cream, 2)
  succulentPot(k, 0.00, 1.80, 0, terracotta, 0)
  succulentPot(k, 0.46, 1.80, 0, yellow, 1)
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
