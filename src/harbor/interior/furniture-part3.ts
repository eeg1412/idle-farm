import type { Kit } from '../bricks'
import {
  animalEars, animalFace, animalHead, bone, carrot, COATS, discOnFront, fishOnFront, INK, onFront, pawOnFront, pawOnTop,
  PINK, sunflowerSeed, yarn,
} from './animal-motifs'
import {
  BLOSSOM, BLOSSOM_HEART, blossomOn, FRUITS, LEAF, LEAF_DARK, leafOn, lemonBall, lemonSliceOn, melonBall, melonDrum,
  melonRoundOn, peachBall, peachOn, rindStripesOn, SEED, seedsOn, sprig, STEM,
} from './fruit-motifs'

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

function stoolLegs(k: Kit, x: number, z: number, seatY: number, r: number, legColor: number, ringY: number) {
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
}

function roundStool(k: Kit, x: number, z: number, seatY: number, r: number, legColor: number, seatColor: number, ringY = 0) {
  stoolLegs(k, x, z, seatY, r, legColor, ringY)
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

// Flat pieces on a panel that is tilted backwards. (cx, cy, cz) is the middle of the panel and `front` the distance
// to its surface. (u, v) counts from the middle, `t` is how far a piece stands out, `turn` its angle on the panel.
function tiltedPixels(k: Kit, cx: number, cy: number, cz: number, front: number, tilt: number) {
  return (u: number, v: number, w: number, h: number, t: number, c: number, turn = 0) => {
    const out = front + (t - 0.03) / 2
    k.box(
      cx + u, cy + v * cos(tilt) - out * sin(tilt) - h / 2, cz + v * sin(tilt) + out * cos(tilt),
      w, h, t + 0.03, c, turn, tilt,
    )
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

function pianoKeys(k: Kit) {
  // Chunky white & black piano keys
  k.box(0, 1.44, 0.00, 3.20, 0.10, 0.36, ivory)
  const blackPattern = [1, 1, 0, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1]
  for (let i = 0; i < blackPattern.length; i++) {
    if (!blackPattern[i]) continue
    const kx = -1.46 + i * 0.152
    k.box(kx, 1.52, -0.06, 0.095, 0.08, 0.22, ebony)
  }
}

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
  pianoKeys(k)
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

function grandKeys(k: Kit) {
  k.box(-0.22, 1.42, 0.82, 3.18, 0.10, 0.36, ivory)
  const blackKeys = [1, 1, 0, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1]
  for (let i = 0; i < blackKeys.length; i++) {
    if (!blackKeys[i]) continue
    k.box(-1.68 + i * 0.152, 1.50, 0.76, 0.095, 0.08, 0.22, ebony)
  }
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
  grandKeys(k)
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

// Palette, brushes and their jar on a stool at (0.60, 0.54) with its top at y=0.98.
function easelTools(k: Kit, part: FurniturePart) {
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
  easelTools(k, part)
}

function guitarOnStand(k: Kit, part: FurniturePart) {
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

  guitarOnStand(k, part)
  // Coiled instrument cable on floor
  k.cyl(-0.14, 0, 0.54, 0.28, 0.07, charcoal)
  k.cyl(-0.14, 0.01, 0.54, 0.18, 0.08, ebony)
}

function potteryTurntable(part: FurniturePart) {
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
  potteryTurntable(part)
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

// Backwards tilt of the screens.
const SCREEN_TILT = -0.18

function arcadeControls(k: Kit, part: FurniturePart) {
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
}

const arcadePixels = (k: Kit) => tiltedPixels(k, 0, 2.03, 0.22, 0.05, SCREEN_TILT)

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
  arcadeControls(k, part)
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

// Balls on a bed at y=1.54 and cues on rails at y=1.68.
function poolSet(part: FurniturePart) {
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
  // Two chunky pool cues resting along rails
  const cue = part('cue', -0.10, 1.74, 1.48)
  cylX(cue, -0.10, 1.74, 1.48, 0.055, 3.00, beech, 0.04)
  cylX(cue, -1.96, 1.74, 1.48, 0.065, 0.80, walnut, 0.055)
  cylX(part('cueBack', 0.36, 1.74, -1.48), 0.36, 1.74, -1.48, 0.055, 3.10, beech, 0.04, true)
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
  // Rack, cue ball and two cues resting along the rails, then the blue chalk cube
  poolSet(part)
  k.box(-2.56, 1.68, 0.96, 0.14, 0.12, 0.14, royal)
}

function boardGamePieces(k: Kit, part: FurniturePart) {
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
  boardGamePieces(k, part)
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

function barGlasses(part: FurniturePart) {
  for (const [i, gx, drinkC] of [[0, 0.56, coral], [1, 1.06, mint]] as const) {
    const glass = part(`glass${i}`, gx, 1.90, 0.08)
    glass.cyl(gx, 1.90, 0.08, 0.10, 0.06, chrome)
    glass.cyl(gx, 1.96, 0.08, 0.045, 0.14, chrome)
    glass.cyl(gx, 2.10, 0.08, 0.06, 0.14, drinkC, 0.13)
  }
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
  barGlasses(part)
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

function treadBars(part: FurniturePart, c = slate) {
  for (let i = -3; i <= 2; i++) {
    part(`tread${i + 3}`, i * 0.48, 0.45, 0).box(i * 0.48, 0.42, 0, 0.08, 0.06, 0.86, c)
  }
}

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
  treadBars(part)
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

// Moving parts of a spin bike: flywheel, crank and pedals.
function spinDrive(part: FurniturePart, wheel: number) {
  // Flywheel (+X) with crossed chrome spokes
  const flywheel = part('flywheel', 0.50, 0.80, 0, PARKED)
  cylZ(flywheel, 0.50, 0.80, 0, 0.40, 0.18, wheel)
  cylZ(flywheel, 0.50, 0.80, 0, 0.16, 0.26, chrome)
  for (const rz of [-PI / 4, PI / 4]) flywheel.box(0.50, 0.45, 0, 0.07, 0.70, 0.22, chrome, rz)
  // Chunky crankset (radius 0.16) & pedals, left (-Z) up and right (+Z) down
  const crank = part('crank', -0.10, 1.02, 0, PARKED)
  cylZ(crank, -0.10, 1.02, 0, 0.18, 0.22, slate)
  cylZ(crank, -0.10, 1.02, 0, 0.05, 0.36, chrome)
  crank.box(-0.10, 0.975, -0.16, 0.07, 0.23, 0.07, chrome)
  crank.box(-0.10, 0.835, 0.16, 0.07, 0.23, 0.07, chrome)
  part('pedalL', -0.10, 1.18, -0.26).box(-0.10, 1.14, -0.26, 0.22, 0.08, 0.16, ebony)
  part('pedalR', -0.10, 0.86, 0.26).box(-0.10, 0.82, 0.26, 0.22, 0.08, 0.16, ebony)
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
  spinDrive(part, red)
  // Brake pad under the crown & red resistance dial
  k.box(0.46, 1.22, 0, 0.16, 0.12, 0.16, charcoal)
  k.cyl(0.55, 1.44, 0, 0.06, 0.11, red)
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

function rackDumbbells(k: Kit, part: FurniturePart) {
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

  rackDumbbells(k, part)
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

// =============================================================================
// Animal theme — shared pieces
// =============================================================================

const carrotSkin = 0xff7b1c

// Paw that stands on a surface at y, with two gaps between its toes.
function pawFoot(k: Kit, x: number, y: number, z: number, w: number, h: number, d: number, c: number, gap = INK) {
  k.box(x, y, z, w, h, d, c)
  for (const side of [-1, 1]) onFront(k, x + side * w * 0.17, y + h * 0.44, z + d / 2, 0.034, h * 0.52, 0.024, gap)
}

// Ring of n bars around an axis along Z, the first one at the bottom. r is the middle of the bars, t their
// thickness and w their width along the ring.
function barRing(
  k: Kit, cx: number, cy: number, z: number, n: number, r: number, w: number, t: number, d: number,
  c: (i: number) => number,
) {
  for (let i = 0; i < n; i++) {
    const a = (i * PI * 2) / n
    k.box(cx + sin(a) * r, cy - cos(a) * r - t / 2, z, w, t, d, c(i), a)
  }
}

// Tail that stands on a surface at y and curls over to one side.
function curledTail(k: Kit, x: number, y: number, z: number, h: number, side: number, c: number, tip: number) {
  k.box(x, y, z, 0.20, h, 0.20, c)
  k.box(x + side * 0.17, y + h - 0.12, z, 0.40, 0.20, 0.17, c)
  k.box(x + side * 0.30, y + h - 0.02, z, 0.23, 0.24, 0.23, tip)
}

// =============================================================================
// Animal theme — Study
// =============================================================================

function sbCatShelf(k: Kit) {
  // Chunky 3-tier cat bookcase (h=3.89; x=-1.94..1.94, z=-0.86..0.50)
  const { coat, dark, pale, accent } = COATS.cat
  k.box(0, 0, -0.28, 3.60, 0.18, 1.08, dark)
  for (const sx of [-1.50, 1.50]) pawFoot(k, sx, 0, 0.26, 0.56, 0.22, 0.40, pale)
  // Orange sides with tabby stripes, dark back
  for (const side of [-1, 1]) {
    k.box(side * 1.80, 0.16, -0.28, 0.20, 2.46, 1.12, coat)
    for (const [y, len] of [[0.72, 0.52], [1.20, 0.74], [1.68, 0.52], [2.14, 0.36]]) {
      k.box(side * 1.86, y, -0.28, 0.16, 0.13, len, dark)
    }
  }
  k.box(0, 0.16, -0.75, 3.50, 2.44, 0.10, dark)
  // Three shelves (tops at y=0.30, 1.10 and 1.90, 0.66 clear each)
  for (const top of [0.30, 1.10, 1.90]) k.box(0, top - 0.14, -0.27, 3.50, 0.14, 1.02, cream)
  // Crossbeam with the cat's head, its paws on the edge and its tail
  k.box(0, 2.56, -0.27, 3.84, 0.26, 1.18, coat)
  animalHead(k, 'cat', 0, 2.74, -0.04, 1.06)
  for (const sx of [-0.84, 0.84]) pawFoot(k, sx, 2.72, 0.24, 0.40, 0.22, 0.38, pale)
  curledTail(k, 1.40, 2.78, -0.46, 0.78, 1, coat, dark)
  for (const y of [2.98, 3.22]) k.box(1.40, y, -0.46, 0.245, 0.09, 0.245, dark)
  k.box(-1.36, 2.82, -0.34, 0.76, 0.13, 0.60, royal)
  k.box(-1.34, 2.95, -0.34, 0.68, 0.12, 0.52, yellow)
  yarn(k, -1.36, 3.07, -0.34, 0.24, pink, cream)
  // Bottom tier: books and two balls of yarn
  bookRow(k, -1.64, 0.30, -0.32, 0.72, [
    [0.28, 0.50, royal], [0.26, 0.44, yellow], [0.30, 0.54, coral], [0.26, 0.46, teal], [0.28, 0.52, cream],
    [0.26, 0.44, plum], [0.30, 0.50, leaf],
  ])
  yarn(k, 0.72, 0.30, -0.14, 0.24, accent, cream)
  yarn(k, 1.36, 0.30, -0.14, 0.27, coral, yellow)
  // Middle tier: cat asleep on a cushion between two rows of books
  for (const sx of [-0.68, 0.68]) k.box(sx, 1.08, -0.32, 0.12, 0.72, 0.88, coat)
  bookRow(k, -1.64, 1.10, -0.32, 0.72, [[0.28, 0.52, mint], [0.30, 0.46, burgundy], [0.28, 0.54, mustard]])
  bookRow(k, 0.80, 1.10, -0.32, 0.72, [[0.28, 0.46, sky], [0.28, 0.54, pink], [0.28, 0.50, emerald]])
  k.box(0, 1.08, -0.24, 1.18, 0.12, 0.88, accent)
  k.cyl(0.18, 1.20, -0.32, 0.36, 0.30, coat, 0.28)
  k.box(0.20, 1.24, -0.32, 0.12, 0.29, 0.50, dark)
  k.box(-0.22, 1.20, 0.00, 0.50, 0.40, 0.36, coat)
  animalEars(k, 'cat', -0.22, 1.60, 0.00, 0.50)
  // Closed eyes, muzzle and nose of the sleeping cat
  for (const side of [-1, 1]) onFront(k, -0.22 + side * 0.13, 1.42, 0.18, 0.12, 0.034, 0.026, INK, side * 0.22)
  onFront(k, -0.22, 1.33, 0.18, 0.19, 0.12, 0.052, pale)
  onFront(k, -0.22, 1.39, 0.18, 0.06, 0.04, 0.08, PINK)
  k.box(0.27, 1.20, 0.10, 0.42, 0.14, 0.15, coat)
  k.box(0.09, 1.20, 0.105, 0.14, 0.17, 0.21, dark)
  // Top tier: books around a framed fish
  bookRow(k, -1.64, 1.90, -0.32, 0.72, [
    [0.30, 0.48, terracotta], [0.28, 0.54, navy], [0.26, 0.44, gold], [0.30, 0.52, sage],
  ])
  k.box(0, 1.90, -0.26, 0.86, 0.56, 0.12, dark)
  k.box(0, 1.96, -0.21, 0.72, 0.44, 0.08, cream)
  fishOnFront(k, 0, 2.18, -0.17, 0.52, accent)
  bookRow(k, 0.54, 1.90, -0.32, 0.72, [
    [0.28, 0.52, coral], [0.30, 0.46, lavender], [0.26, 0.54, yellow], [0.28, 0.48, teal],
  ])
}

function sdDogDesk(k: Kit, lamp: Kit) {
  // Chunky dog desk (top y=1.70, lamp top y=2.64; x=-1.92..1.92, z=-0.86..0.99)
  const { coat, dark, pale, accent } = COATS.dog
  k.box(0, 1.54, -0.32, 3.84, 0.16, 1.08, coat)
  k.box(0, 1.40, -0.31, 3.68, 0.16, 1.02, dark)
  k.box(-0.50, 0.50, -0.72, 2.46, 0.92, 0.12, dark)
  // Right pedestal: dog's head with a drawer above, drooping ears and front paws
  k.box(1.16, 0, -0.34, 0.94, 0.18, 0.80, dark)
  k.box(1.16, 0.14, -0.32, 1.06, 1.30, 0.96, coat)
  k.box(1.16, 1.13, 0.14, 0.94, 0.24, 0.12, pale)
  bone(k, 1.16, 1.25, 0.23, 0.54, 0.055, 0.07)
  animalFace(k, 'dog', 1.16, 0.68, 0.16, 0.96)
  animalEars(k, 'dog', 1.16, 1.26, -0.12, 1.00)
  for (const sx of [0.90, 1.42]) pawFoot(k, sx, 0, 0.20, 0.38, 0.20, 0.38, pale)
  // Left side panel with an ear hanging down either face, on a paw
  k.box(-1.70, 0.10, -0.32, 0.18, 1.34, 0.96, coat)
  for (const side of [-1, 1]) k.box(-1.70 + side * 0.11, 0.56, -0.26, 0.13, 0.80, 0.46, dark, side * 0.05)
  pawFoot(k, -1.70, 0, 0.02, 0.40, 0.20, 0.52, pale)
  k.box(-1.70, 0, -0.58, 0.34, 0.20, 0.34, pale)
  // Lamp with a glowing dog's head
  k.cyl(-1.38, 1.70, -0.46, 0.27, 0.10, dark, 0.23)
  k.cyl(-1.38, 1.78, -0.46, 0.08, 0.34, brass)
  k.cyl(-1.38, 2.01, -0.44, 0.22, 0.10, accent)
  lamp.box(-1.38, 2.08, -0.44, 0.62, 0.52, 0.46, warmGlow)
  animalFace(k, 'dog', -1.38, 2.35, -0.21, 0.62)
  animalEars(k, 'dog', -1.38, 2.60, -0.44, 0.62)
  k.box(-1.38, 2.57, -0.44, 0.50, 0.07, 0.34, coat)
  // Open notebook with a paw print
  k.box(-0.42, 1.70, -0.18, 1.02, 0.06, 0.64, accent)
  for (const sx of [-0.66, -0.18]) k.box(sx, 1.73, -0.18, 0.46, 0.08, 0.56, ivory)
  pawOnTop(k, -0.18, 1.81, -0.18, 0.34, dark)
  for (const z of [-0.32, -0.20, -0.08]) k.box(-0.66, 1.79, z, 0.32, 0.045, 0.045, coat)
  // Bone pencil cup, books and a ball
  k.cyl(1.44, 1.70, -0.46, 0.19, 0.36, accent)
  bone(k, 1.44, 1.87, -0.25, 0.34, 0.055, 0.07)
  k.cyl(1.37, 1.98, -0.44, 0.04, 0.32, yellow, 0.04, 0.16)
  k.cyl(1.52, 1.98, -0.54, 0.04, 0.28, sky, 0.04, -0.16)
  k.cyl(1.46, 1.98, -0.42, 0.032, 0.30, pale)
  for (const sx of [1.415, 1.505]) k.cyl(sx, 2.25, -0.42, 0.055, sx < 1.46 ? 0.11 : 0.13, pale)
  k.box(0.72, 1.70, -0.52, 0.66, 0.13, 0.48, teal)
  k.box(0.74, 1.83, -0.52, 0.58, 0.12, 0.40, cream)
  k.cyl(0.74, 1.95, -0.52, 0.10, 0.08, leaf, 0.15)
  k.cyl(0.74, 2.03, -0.52, 0.15, 0.09, leaf, 0.10)
  // Chair (seat top y=1.00) whose back is a dog's head seen from behind, with a bone on it
  const cx = -0.46
  for (const sx of [-0.36, 0.36]) {
    for (const sz of [0.30, 0.82]) k.box(cx + sx, 0, sz, 0.15, 0.78, 0.15, dark)
    k.box(cx + sx, 0.32, 0.56, 0.11, 0.12, 0.50, coat)
    k.box(cx + sx, 0.84, 0.82, 0.12, 0.34, 0.11, dark)
  }
  k.box(cx, 0.74, 0.57, 0.92, 0.14, 0.76, coat)
  k.box(cx, 0.86, 0.53, 0.80, 0.14, 0.56, accent)
  k.box(cx, 1.12, 0.82, 0.80, 0.68, 0.17, coat)
  for (const side of [-1, 1]) k.box(cx + side * 0.45, 1.26, 0.82, 0.15, 0.48, 0.23, dark, side * 0.12)
  bone(k, cx, 1.46, 0.93, 0.56, 0.085, 0.06)
}

function sbHamsterShelf(k: Kit) {
  // Chunky hamster house bookshelf (h=3.60; x=-0.99..0.99, z=-0.86..0.72)
  const { coat, dark, pale, accent } = COATS.hamster
  k.box(0, 0, -0.16, 1.72, 0.18, 1.30, dark)
  for (const sx of [-0.80, 0.80]) k.box(sx, 0.16, -0.16, 0.16, 2.22, 1.36, coat)
  k.box(0, 0.16, -0.76, 1.50, 2.20, 0.10, dark)
  for (const top of [0.30, 1.02, 2.06]) k.box(0, top - 0.14, -0.17, 1.50, 0.14, 1.24, beech)
  // Bottom tier: books held by two sunflower seeds
  for (const sx of [-0.55, 0.55]) sunflowerSeed(k, sx, 0.30, 0.06, 0.52)
  bookRow(k, -0.38, 0.30, -0.24, 0.70, [[0.19, 0.46, coral], [0.18, 0.40, teal], [0.20, 0.48, royal], [0.18, 0.42, pink]])
  // Middle tier: small running wheel on its stand, seeds beside it
  k.box(0, 1.02, -0.32, 0.72, 0.08, 0.40, dark)
  k.box(0, 1.08, -0.46, 0.14, 0.42, 0.10, dark)
  barRing(k, 0, 1.49, 0.03, 12, 0.36, 0.215, 0.08, 0.07, () => accent)
  barRing(k, 0, 1.49, -0.31, 12, 0.36, 0.215, 0.08, 0.07, () => accent)
  barRing(k, 0, 1.49, -0.14, 12, 0.36, 0.09, 0.035, 0.36, () => oakDark)
  for (let i = 0; i < 3; i++) k.box(0, 1.14, -0.36, 0.06, 0.70, 0.06, accent, (i * PI) / 3)
  cylZ(k, 0, 1.49, -0.38, 0.105, 0.16, coral)
  sunflowerSeed(k, 0.56, 1.02, 0.20, 0.34)
  sunflowerSeed(k, -0.56, 1.02, 0.20, 0.30)
  // Loft: gable with a round hole and the hamster looking out
  k.box(0, 2.03, 0.40, 1.62, 0.37, 0.15, pale)
  k.box(0, 2.36, 0.40, 1.10, 0.28, 0.15, pale)
  k.box(0, 2.60, 0.40, 0.68, 0.30, 0.15, pale)
  discOnFront(k, 0, 2.47, 0.47, 0.47, 0.026, dark)
  discOnFront(k, 0, 2.47, 0.47, 0.41, 0.052, INK, 0.02)
  animalHead(k, 'hamster', 0, 2.18, 0.40, 0.64)
  for (const sx of [-0.20, 0.20]) pawFoot(k, sx, 2.09, 0.60, 0.18, 0.13, 0.20, coat)
  // Pitched roof with a yellow ridge and a seed on top
  for (const side of [-1, 1]) k.box(side * 0.47, 2.67, -0.13, 1.28, 0.14, 1.46, dark, -side * 0.733)
  k.box(0, 3.08, -0.13, 0.36, 0.14, 1.40, accent)
  sunflowerSeed(k, 0, 3.20, -0.10, 0.40)
}

function sdRabbitDesk(k: Kit) {
  // Chunky cream rabbit desk (top y=1.70, ears y=3.36; x=-1.92..1.92, z=-0.86..0.99)
  const { coat, dark, pale, accent } = COATS.rabbit
  k.box(0, 1.54, -0.32, 3.84, 0.16, 1.08, coat)
  k.box(0, 1.40, -0.33, 3.70, 0.16, 1.00, accent)
  // Legs on long rabbit feet
  for (const sx of [-1.68, 1.68]) {
    for (const sz of [-0.70, 0.02]) k.box(sx, 0.10, sz, 0.24, 1.34, 0.22, coat)
    pawFoot(k, sx, 0, 0.12, 0.40, 0.18, 0.62, pale, PINK)
    k.box(sx, 0, -0.66, 0.36, 0.18, 0.36, pale)
  }
  k.box(0, 0.58, -0.73, 3.30, 0.84, 0.12, dark)
  // Two drawers with carrot handles
  for (const sy of [0.66, 1.05]) {
    k.box(1.06, sy, 0.10, 0.88, 0.33, 0.12, accent)
    cylX(k, 1.04, sy + 0.17, 0.21, 0.065, 0.34, carrotSkin, 0.03)
    k.box(1.28, sy + 0.12, 0.21, 0.16, 0.10, 0.09, leaf)
  }
  k.box(1.06, 0.60, -0.35, 1.00, 0.84, 0.92, coat)
  // Back panel with the rabbit's head, long ears and paws
  k.box(0, 1.66, -0.76, 3.70, 0.40, 0.16, accent)
  k.box(0, 1.64, -0.64, 1.14, 1.00, 0.34, coat)
  animalFace(k, 'rabbit', 0, 2.16, -0.47, 1.14)
  animalEars(k, 'rabbit', 0, 2.64, -0.65, 1.14)
  for (const sx of [-0.40, 0.40]) pawFoot(k, sx, 1.68, -0.34, 0.30, 0.17, 0.32, pale, PINK)
  // Mint cup of carrot pencils
  k.cyl(1.36, 1.70, -0.36, 0.22, 0.34, mint)
  k.cyl(1.36, 1.98, -0.36, 0.245, 0.08, teal)
  carrot(k, 1.27, 1.80, -0.40, 0.70, 0.095)
  carrot(k, 1.46, 1.80, -0.34, 0.62, 0.090)
  // Carrot-shaped pencil lying in front of a notebook
  k.box(-0.66, 1.70, 0.04, 0.92, 0.10, 0.38, mint)
  k.box(-0.66, 1.78, 0.04, 0.84, 0.06, 0.30, ivory)
  k.box(-0.66, 1.82, 0.04, 0.10, 0.045, 0.42, accent)
  cylX(k, 0.36, 1.79, 0.04, 0.09, 0.56, carrotSkin)
  cylX(k, 0.01, 1.79, 0.04, 0.09, 0.18, beech, 0.03)
  cylX(k, -0.09, 1.79, 0.04, 0.032, 0.08, INK, 0.01)
  for (const [dy, tilt] of [[0, 0.3], [0.05, -0.3]]) k.box(0.70, 1.73 + dy, 0.04, 0.20, 0.07, dy ? 0.11 : 0.15, leaf, tilt)
  succulentPot(k, -1.42, 1.70, -0.40, accent, 0)
  // Chair (seat top y=1.00) with short ears and a pompom tail
  const cx = -0.20
  for (const sx of [-0.36, 0.36]) {
    for (const sz of [0.30, 0.78]) k.box(cx + sx, 0, sz, 0.15, 0.78, 0.15, coat)
    k.box(cx + sx, 0.32, 0.54, 0.11, 0.12, 0.46, dark)
    k.box(cx + sx, 0.84, 0.78, 0.12, 0.34, 0.10, coat)
  }
  k.box(cx, 0.74, 0.54, 0.92, 0.14, 0.66, coat)
  k.box(cx, 0.86, 0.50, 0.80, 0.14, 0.52, accent)
  k.box(cx, 1.12, 0.78, 0.82, 0.56, 0.16, coat)
  for (const side of [-1, 1]) {
    k.box(cx + side * 0.20, 1.60, 0.78, 0.20, 0.42, 0.13, coat, -side * 0.1)
    k.box(cx + side * 0.20, 1.66, 0.85, 0.10, 0.28, 0.06, PINK, -side * 0.1)
  }
  cylZ(k, cx, 1.28, 0.89, 0.19, 0.12, pale)
  cylZ(k, cx, 1.28, 0.93, 0.125, 0.12, dark)
}

// =============================================================================
// Animal theme — Hobby
// =============================================================================

function hmCatPiano(k: Kit, _lamp: Kit, part: FurniturePart) {
  // Chunky tabby upright piano (h=3.77; x=-1.89..1.89, z=-0.86..0.96), played like hmUprightPiano
  const { coat, dark, pale, accent } = COATS.cat
  k.box(0, 0, -0.50, 3.72, 0.16, 0.72, dark)
  k.box(0, 0.16, -0.52, 3.60, 1.12, 0.66, coat)
  // Pale belly with a paw print either side of the pedals
  k.box(0, 0.30, -0.18, 3.12, 0.80, 0.10, pale)
  for (const sx of [-1.00, 1.00]) pawOnFront(k, sx, 0.72, -0.13, 0.52, PINK)
  for (const px of [-0.26, 0, 0.26]) k.box(px, 0.10, -0.06, 0.12, 0.08, 0.24, brass)
  // Front legs ending in paws
  for (const sx of [-1.62, 1.62]) {
    k.box(sx, 0.10, 0.04, 0.22, 1.18, 0.22, coat)
    pawFoot(k, sx, 0, 0.08, 0.38, 0.20, 0.42, pale)
  }
  // Keybed + cheek blocks
  k.box(0, 1.26, -0.18, 3.72, 0.18, 0.80, dark)
  for (const sx of [-1.72, 1.72]) k.box(sx, 1.44, -0.02, 0.26, 0.28, 0.44, pale)
  pianoKeys(k)
  // Upper case with tabby stripes on its sides, and the lid
  k.box(0, 1.44, -0.52, 3.64, 0.96, 0.68, coat)
  for (const side of [-1, 1]) {
    for (const [y, len] of [[1.74, 0.30], [1.94, 0.46], [2.14, 0.30]]) {
      k.box(side * 1.78, y, -0.52, 0.14, 0.09, len, dark)
    }
  }
  k.box(0, 1.58, -0.18, 3.28, 0.70, 0.08, dark)
  for (const sx of [-1.12, 1.12]) pawOnFront(k, sx, 1.94, -0.14, 0.42, pale)
  k.box(0, 2.40, -0.50, 3.78, 0.14, 0.72, dark)
  // Music rail & open sheet music with a fish on each page
  k.box(0, 1.66, -0.10, 1.24, 0.09, 0.14, coat)
  for (const side of [-1, 1]) {
    k.box(side * 0.265, 1.73, -0.12, 0.51, 0.58, 0.09, ivory)
    fishOnFront(k, side * 0.265, side < 0 ? 2.06 : 1.96, -0.075, 0.36, side < 0 ? accent : coral, 0.026)
    k.box(side * 0.265, side < 0 ? 1.82 : 2.15, -0.075, 0.34, 0.045, 0.05, charcoal)
  }
  // The cat looks over the lid, which leaves room for the player's head
  k.box(0, 2.50, -0.69, 1.20, 0.98, 0.30, coat)
  animalFace(k, 'cat', 0, 3.00, -0.54, 1.20)
  animalEars(k, 'cat', 0, 3.48, -0.66, 1.20)
  for (const sx of [-0.86, 0.86]) pawFoot(k, sx, 2.50, -0.29, 0.36, 0.22, 0.36, pale)
  curledTail(k, 1.38, 2.50, -0.58, 0.72, 1, coat, dark)
  yarn(k, -1.42, 2.54, -0.46, 0.24, accent, pale)
  // Bench with pink paw pads (seat top y=1.00; z=0.40..0.94)
  const bench = part('bench', 0, 0, 0.67, PARKED)
  for (const sx of [-0.70, 0.70]) {
    for (const sz of [0.48, 0.86]) bench.box(sx, 0, sz, 0.16, 0.76, 0.16, dark)
  }
  bench.box(0, 0.72, 0.67, 1.64, 0.14, 0.58, coat)
  bench.box(0, 0.84, 0.67, 1.58, 0.13, 0.50, pale)
  for (const sx of [-0.50, 0, 0.50]) pawOnTop(bench, sx, 0.97, 0.67, 0.42, PINK)
}

function hgDogArcade(k: Kit, lamp: Kit, part: FurniturePart) {
  // Chunky dog arcade cabinet (h=3.50; x=-0.88..0.99, z=-0.86..0.86), played like hgRetroArcade
  const { coat, dark, pale, accent } = COATS.dog
  k.box(0, 0, -0.14, 1.60, 1.34, 1.40, coat)
  for (const sx of [-0.81, 0.81]) {
    k.box(sx, 0.04, -0.14, 0.10, 1.30, 1.44, dark)
    k.box(sx, 1.34, -0.33, 0.10, 1.10, 1.06, dark)
    k.box(sx, 0.62, -0.14, 0.14, 0.20, 1.24, accent)
  }
  // Pale belly with a bone and glowing coin returns, on two paws
  k.box(0, 0.24, 0.57, 0.94, 0.96, 0.10, pale)
  bone(k, 0, 0.50, 0.65, 0.60, 0.085, 0.09)
  for (const cx of [-0.18, 0.18]) lamp.box(cx, 0.80, 0.63, 0.18, 0.20, 0.07, coral)
  for (const sx of [-0.48, 0.48]) pawFoot(k, sx, 0, 0.66, 0.44, 0.20, 0.36, pale)
  // Projecting control deck (z=0.10..0.86)
  k.box(0, 1.34, 0.48, 1.62, 0.24, 0.76, dark)
  k.box(0, 1.54, 0.50, 1.50, 0.08, 0.64, accent)
  arcadeControls(k, part)
  // Upper cabinet + glowing screen
  k.box(0, 1.34, -0.33, 1.60, 1.08, 1.02, coat)
  k.box(0, 1.62, 0.16, 1.42, 0.82, 0.16, INK, 0, SCREEN_TILT)
  lamp.box(0, 1.70, 0.22, 1.22, 0.66, 0.10, 0xffe2a8, 0, SCREEN_TILT)
  // A dog runs after two bones
  const pixel = arcadePixels(k)
  pixel(0, -0.27, 1.10, 0.06, 0.03, leaf)
  pixel(-0.26, -0.06, 0.34, 0.15, 0.03, coat)
  pixel(-0.05, 0.06, 0.18, 0.19, 0.055, coat)
  pixel(-0.125, 0.095, 0.07, 0.17, 0.085, dark)
  pixel(-0.02, 0.10, 0.045, 0.05, 0.085, INK)
  pixel(0.04, 0.03, 0.06, 0.07, 0.085, INK)
  pixel(-0.37, -0.16, 0.07, 0.10, 0.055, dark)
  pixel(-0.15, -0.16, 0.07, 0.10, 0.055, dark)
  pixel(-0.45, 0.05, 0.06, 0.15, 0.055, dark)
  for (const [u, v] of [[0.24, 0.02], [0.47, 0.14]]) {
    pixel(u, v, 0.13, 0.05, 0.03, pale)
    for (const side of [-1, 1]) pixel(u + side * 0.065, v, 0.055, 0.11, 0.055, pale)
  }
  // Marquee hood with a light strip. The dog leans over it, set back from the player's head.
  k.box(0, 2.40, -0.17, 1.68, 0.24, 1.38, dark)
  lamp.box(0, 2.46, 0.50, 1.36, 0.13, 0.09, 0xffd56b)
  k.box(0, 2.58, -0.36, 1.10, 0.92, 0.76, coat)
  k.box(0, 2.62, -0.36, 1.15, 0.10, 0.81, accent)
  animalFace(k, 'dog', 0, 3.05, 0.02, 1.10)
  animalEars(k, 'dog', 0, 3.50, -0.26, 1.10)
  for (const sx of [-0.52, 0.52]) pawFoot(k, sx, 2.60, 0.34, 0.34, 0.19, 0.42, pale)
  // Tail on the right side
  k.box(0.88, 1.10, -0.58, 0.13, 0.50, 0.17, coat, -0.06)
  k.box(0.905, 1.52, -0.58, 0.16, 0.20, 0.21, pale)
}

function hcHamsterWheel(k: Kit, _lamp: Kit, part: FurniturePart) {
  // Walk-in wooden running wheel (2x2, h=3.89; x=-1.94..1.92, z=-1.70..1.96; running floor y=0.24)
  const { coat, dark, pale, accent } = COATS.hamster
  const cy = 1.98
  // Wheel on an axis along Z, open to +Z. Planks alternate, so it looks the same every eighth of a turn.
  const wheel = part('wheel', 0, cy, 0, PARKED)
  barRing(wheel, 0, cy, 0, 16, 1.80, 0.62, 0.12, 1.60, i => (i % 2 ? beech : oak))
  for (const z of [-0.86, 0.86]) barRing(wheel, 0, cy, z, 16, 1.80, 0.76, 0.22, 0.20, () => dark)
  for (let i = 0; i < 8; i++) {
    const a = (i * PI) / 4
    wheel.box(sin(a) * 1.00, cy - cos(a) * 1.00 - 0.85, -0.98, 0.17, 1.70, 0.10, oak, a)
    cylZ(wheel, sin(a) * 1.80, cy - cos(a) * 1.80, 0.96, 0.075, 0.07, accent)
  }
  cylZ(wheel, 0, cy, -1.01, 0.32, 0.22, dark)
  cylZ(wheel, 0, cy, -0.89, 0.20, 0.10, accent)
  // Skids, cross sills and rollers under the rims
  for (const side of [-1, 1]) {
    k.box(side * 1.50, 0, 0, 0.48, 0.17, 3.40, oakDark)
    for (const z of [-0.86, 0.86]) {
      k.box(side * 1.35, 0.13, z, 0.20, 0.20, 0.24, dark)
      cylZ(k, side * 1.26, 0.365, z, 0.10, 0.34, charcoal)
    }
  }
  k.box(0, 0, -1.50, 2.70, 0.21, 0.30, oakDark)
  k.box(0, 0, 1.44, 2.70, 0.12, 0.26, oakDark)
  // A-frame with the bearing behind the wheel
  for (const side of [-1, 1]) k.box(side * 0.65, -0.10, -1.50, 0.24, 2.28, 0.18, oakDark, side * 0.605)
  k.box(0, 0.86, -1.50, 1.60, 0.18, 0.12, oak)
  cylZ(k, 0, cy, -1.50, 0.34, 0.36, dark)
  cylZ(k, 0, cy, -1.22, 0.13, 0.30, chrome)
  // Right post: hamster holding a seed
  k.box(1.46, 0.14, 1.46, 0.82, 0.66, 0.62, coat)
  onFront(k, 1.46, 0.46, 1.77, 0.56, 0.52, 0.03, pale)
  animalHead(k, 'hamster', 1.46, 0.76, 1.46, 0.92)
  sunflowerSeed(k, 1.46, 0.34, 1.84, 0.38)
  for (const side of [-1, 1]) {
    k.box(1.46 + side * 0.17, 0.44, 1.84, 0.16, 0.14, 0.18, coat)
    pawFoot(k, 1.46 + side * 0.24, 0, 1.78, 0.28, 0.16, 0.32, pale)
  }
  // Left post: bowl of sunflower seeds
  k.box(-1.46, 0.14, 1.44, 0.60, 0.52, 0.56, dark)
  k.box(-1.46, 0.30, 1.44, 0.65, 0.12, 0.61, accent)
  k.cyl(-1.46, 0.62, 1.44, 0.34, 0.32, coral, 0.46)
  k.cyl(-1.46, 0.88, 1.44, 0.485, 0.09, accent)
  for (const [dx, dy, dz, h] of [[-0.20, 0.86, 0.12, 0.44], [0.20, 0.88, 0.14, 0.48], [0.00, 0.90, -0.16, 0.56]]) {
    sunflowerSeed(k, -1.46 + dx, dy, 1.44 + dz, h)
  }
}

function hcSheepLoom(k: Kit, _lamp: Kit, part: FurniturePart) {
  // Chunky floor loom with a half-woven wool blanket (h=3.94, stool top y=1.02; x=-1.94..1.97, z=-0.86..0.96)
  const { coat, dark, accent } = COATS.sheep
  // Side frames
  for (const sx of [-1.06, 1.06]) {
    k.box(sx, 0, -0.28, 0.26, 0.16, 1.08, oakDark)
    k.box(sx, 0.12, 0.16, 0.18, 1.50, 0.16, oak)
    k.box(sx, 0.12, -0.58, 0.20, 2.88, 0.20, oak)
    k.box(sx, 1.22, -0.21, 0.13, 0.18, 0.68, oakDark)
  }
  // Lower stretcher that carries the beater, and the breast beam in front of the weaver
  k.box(0, 0.24, -0.10, 2.00, 0.14, 0.16, oakDark)
  k.box(0, 1.42, 0.175, 2.22, 0.18, 0.09, oak)
  // Woven blanket: striped web over the beam, hanging down in front with a fringe
  k.box(0, 1.57, 0.11, 0.92, 0.07, 0.29, coat)
  for (const [z, c] of [[0.02, accent], [0.10, pink], [0.18, sky]]) k.box(0, 1.60, z, 0.88, 0.064, 0.05, c)
  k.box(0, 1.10, 0.255, 0.96, 0.52, 0.06, coat)
  for (const [y, c] of [[1.54, accent], [1.18, accent], [1.44, pink], [1.27, pink]]) onFront(k, 0, y, 0.285, 0.92, 0.045, 0.024, c)
  for (let i = -2; i <= 2; i++) onFront(k, i * 0.19, 1.355, 0.285, 0.08, 0.08, 0.024, sky, PI / 4)
  for (let i = 0; i < 6; i++) k.box(-0.40 + i * 0.16, 1.00, 0.255, 0.07, 0.13, 0.018, dark)
  // Warp: level through the beater and the heddles, then up to its roller
  const warp = [coral, coat, mint, coat, yellow, coat, mint, coat, coral]
  for (let i = 0; i < warp.length; i++) {
    const x = (i - 4) * 0.10
    k.box(x, 1.59, -0.27, 0.05, 0.03, 0.52, warp[i])
    k.box(x, 1.56, -0.53, 0.05, 1.16, 0.03, warp[i])
  }
  cylX(k, 0, 2.72, -0.58, 0.16, 2.00, coat)
  for (const sx of [-0.66, 0.66]) cylX(k, sx, 2.72, -0.58, 0.21, 0.08, oakDark)
  // Two heddle frames hanging from the crossbeam
  for (const [z, y, c] of [[-0.385, 1.34, pink], [-0.465, 1.42, accent]]) {
    k.box(0, y, z, 1.16, 0.09, 0.07, c)
    k.box(0, y + 0.76, z, 1.16, 0.10, 0.07, c)
    for (const sx of [-0.52, 0.52]) {
      k.box(sx, y + 0.05, z, 0.07, 0.75, 0.03, c)
      k.box(sx, y + 0.80, z, 0.04, 2.94 - y - 0.80, 0.03, dark)
    }
    for (let i = 0; i < 8; i++) k.box(-0.35 + i * 0.10, y + 0.05, z, 0.025, 0.75, 0.025, dark)
  }
  // Beater hinged on the lower stretcher: two swords, the reed and a handle bar
  const beater = part('beater', 0, 0.31, -0.10, PARKED)
  for (const sx of [-0.55, 0.55]) beater.box(sx, 0.27, -0.10, 0.10, 1.66, 0.10, walnut)
  beater.box(0, 1.44, -0.10, 1.04, 0.09, 0.07, walnut)
  for (let i = 0; i < 8; i++) beater.box(-0.35 + i * 0.10, 1.50, -0.10, 0.03, 0.40, 0.03, chrome)
  beater.box(0, 1.86, -0.10, 1.26, 0.13, 0.15, oakDark)
  // Boards the shuttle rests on, either side of the web
  for (const sx of [-0.87, 0.87]) k.box(sx, 1.58, 0.03, 0.50, 0.10, 0.18, beech)
  const shuttle = part('shuttle', -0.83, 1.69, 0.03, { disc: { y: 1.68, r: 0.13 } })
  shuttle.box(-0.83, 1.69, 0.03, 0.22, 0.10, 0.11, walnut)
  cylX(shuttle, -0.97, 1.74, 0.03, 0.045, 0.09, walnut, 0.015)
  cylX(shuttle, -0.69, 1.74, 0.03, 0.045, 0.09, walnut, 0.015, true)
  shuttle.box(-0.83, 1.75, 0.03, 0.13, 0.075, 0.07, coral)
  // Crossbeam with fleece and the sheep's head, which is flat enough to clear the weaver's hat
  k.box(0, 2.92, -0.60, 2.44, 0.16, 0.52, oakDark)
  for (const side of [-1, 1]) {
    k.cyl(side * 0.86, 3.05, -0.60, 0.21, 0.19, coat)
    k.cyl(side * 1.05, 3.05, -0.64, 0.17, 0.14, coat)
  }
  k.box(0, 3.04, -0.60, 0.92, 0.77, 0.45, coat)
  animalFace(k, 'sheep', 0, 3.43, -0.375, 0.92)
  animalEars(k, 'sheep', 0, 3.81, -0.61, 0.92)
  // Basket of yarn on the right
  k.cyl(1.54, 0, 0.06, 0.35, 0.38, beech, 0.40)
  k.cyl(1.54, 0.33, 0.06, 0.43, 0.08, oakDark)
  yarn(k, 1.54, 0.36, 0.285, 0.165, pink, coat)
  yarn(k, 1.345, 0.38, -0.052, 0.165, sky, coat)
  yarn(k, 1.735, 0.40, -0.052, 0.165, accent, coat)
  // Rolled finished blankets on the left
  for (const [x, y, c] of [[-1.74, 0.20, accent], [-1.38, 0.20, pink], [-1.56, 0.49, coat]]) {
    cylZ(k, x, y, -0.14, 0.17, 0.96, c)
    for (const z of [-0.42, 0.10]) cylZ(k, x, y, c === coat ? z + 0.04 : z, 0.196, 0.09, c === coat ? sky : coat)
  }
  // Woolly stool (seat top y=1.02)
  woolStool(part('stool', 0, 0, 0.60, PARKED), 0, 0.60, 0.86, 0.32)
}

// Wooden stool with a fleece around its seat. The seat is 0.16 thick on legs of height y.
function woolStool(k: Kit, x: number, z: number, y: number, r: number) {
  const { coat } = COATS.sheep
  roundStool(k, x, z, y, r, oakDark, coat, 0.38)
  for (let i = 0; i < 8; i++) {
    const a = ((i + 0.5) * PI) / 4
    k.cyl(x + sin(a) * (r - 0.03), y - 0.06 + (i % 2) * 0.02, z + cos(a) * (r - 0.03), 0.09, 0.16, coat)
  }
}

// Wool curls through a list of points: upright cylinders from y, h high. Neighbours differ in size, so that no
// two faces share a plane.
function curls(k: Kit, points: ReadonlyArray<readonly [number, number]>, y: number, h: number, r: number, c: number) {
  points.forEach(([x, z], i) => k.cyl(x, y, z, r - (i % 2) * 0.026, h - (i % 2) * 0.022, c))
}

// The same on a surface that faces +Z, standing out by t.
function curlsOnFront(
  k: Kit, points: ReadonlyArray<readonly [number, number]>, front: number, t: number, r: number, c: number,
) {
  points.forEach(([x, y], i) => discOnFront(k, x, y, front, r - (i % 2) * 0.026, t - (i % 2) * 0.022, c))
}

// Study chair facing the desk, without its back: seat top y=1.00, back posts at x=cx-0.36 and cx+0.36, z=0.82.
function chairSeat(k: Kit, cx: number, legs: number, seat: number, cushion: number) {
  for (const sx of [-0.36, 0.36]) {
    for (const sz of [0.30, 0.82]) k.box(cx + sx, 0, sz, 0.15, 0.78, 0.15, legs)
    k.box(cx + sx, 0.32, 0.56, 0.11, 0.12, 0.50, seat)
    k.box(cx + sx, 0.84, 0.82, 0.12, 0.34, 0.10, legs)
  }
  k.box(cx, 0.74, 0.57, 0.92, 0.14, 0.76, seat)
  k.box(cx, 0.86, 0.53, 0.80, 0.14, 0.56, cushion)
}

// The same with a plain back from y=1.12, its outer side at z=0.89.
function studyChair(k: Kit, cx: number, legs: number, seat: number, cushion: number, backH: number) {
  chairSeat(k, cx, legs, seat, cushion)
  k.box(cx, 1.12, 0.82, 0.80, backH, 0.14, seat)
}

function sdCatDesk(k: Kit, lamp: Kit) {
  // Chunky cat desk (top y=1.70, ears y=2.77; x=-1.92..1.92, z=-0.86..0.95)
  const { coat, dark, pale, accent } = COATS.cat
  k.box(0, 1.54, -0.32, 3.84, 0.16, 1.08, pale)
  k.box(0, 1.40, -0.31, 3.68, 0.16, 1.02, coat)
  k.box(0.52, 0.60, -0.73, 2.40, 0.82, 0.10, dark)
  // Left pedestal: three drawers with a paw pad each
  k.box(-1.20, 0, -0.34, 0.94, 0.18, 0.84, dark)
  k.box(-1.20, 0.14, -0.32, 1.06, 1.30, 0.96, coat)
  for (const y of [0.22, 0.61, 1.00]) {
    k.box(-1.20, y, 0.14, 0.92, 0.35, 0.12, pale)
    pawOnFront(k, -1.20, y + 0.18, 0.20, 0.28, PINK)
  }
  // Right front leg: a striped tail that swings from side to side
  for (let i = 0; i < 7; i++) {
    const w = i % 2 ? 0.27 : 0.22
    k.box(1.62 + 0.09 * sin(i * 1.05), i * 0.205, 0.04, w, 0.23, w, i % 2 ? dark : coat)
  }
  k.box(1.40, 0, 0.04, 0.40, 0.17, 0.17, dark)
  k.box(1.66, 0, -0.70, 0.20, 1.44, 0.20, coat)
  // Hutch with the cat's ears and forehead stripes, and notes pinned on it
  k.box(0, 1.66, -0.68, 1.50, 0.80, 0.30, coat)
  animalEars(k, 'cat', 0, 2.46, -0.66, 1.30)
  for (const [x, h] of [[-0.17, 0.17], [0, 0.24], [0.17, 0.17]]) onFront(k, x, 2.44 - h / 2, -0.53, 0.09, h, 0.05, dark)
  onFront(k, -0.44, 2.00, -0.53, 0.50, 0.40, 0.03, ivory, 0.06)
  fishOnFront(k, -0.44, 2.00, -0.50, 0.38, accent, 0.026)
  onFront(k, 0.44, 1.98, -0.53, 0.42, 0.44, 0.03, yellow, -0.06)
  pawOnFront(k, 0.44, 1.98, -0.50, 0.28, dark, 0.03)
  // Lamp: a seated cat with a glowing head
  k.cyl(1.38, 1.70, -0.42, 0.30, 0.09, accent, 0.27)
  k.box(1.38, 1.76, -0.44, 0.38, 0.38, 0.30, coat)
  onFront(k, 1.38, 1.92, -0.29, 0.20, 0.24, 0.03, pale)
  for (const side of [-1, 1]) k.box(1.38 + side * 0.10, 1.77, -0.24, 0.13, 0.12, 0.20, pale)
  k.box(1.64, 1.77, -0.46, 0.13, 0.36, 0.13, dark, -0.14)
  k.box(1.38, 2.10, -0.44, 0.44, 0.08, 0.34, coral)
  lamp.box(1.38, 2.14, -0.42, 0.58, 0.48, 0.42, warmGlow)
  animalFace(k, 'cat', 1.38, 2.38, -0.21, 0.58)
  animalEars(k, 'cat', 1.38, 2.62, -0.42, 0.58)
  // Yarn, mug of pencils and an open book
  yarn(k, -1.42, 1.70, -0.42, 0.24, pink, cream)
  k.cyl(-0.98, 1.70, -0.52, 0.16, 0.32, mint)
  k.cyl(-1.02, 1.94, -0.54, 0.042, 0.32, coral, 0.042, 0.14)
  k.cyl(-0.92, 1.94, -0.50, 0.042, 0.36, yellow, 0.042, -0.12)
  k.box(0.26, 1.70, -0.12, 0.98, 0.06, 0.58, royal)
  for (const sx of [0.03, 0.49]) k.box(sx, 1.73, -0.12, 0.44, 0.08, 0.50, ivory)
  pawOnTop(k, 0.49, 1.81, -0.12, 0.30, coat)
  for (const z of [-0.26, -0.14, -0.02]) k.box(0.03, 1.79, z, 0.30, 0.045, 0.045, charcoal)
  // Chair with cat ears and stripes on its back
  const cx = 0.22
  studyChair(k, cx, dark, coat, accent, 0.60)
  animalEars(k, 'cat', cx, 1.72, 0.84, 0.56)
  for (const [x, h] of [[-0.18, 0.22], [0, 0.32], [0.18, 0.22]]) onFront(k, cx + x, 1.68 - h / 2, 0.89, 0.09, h, 0.05, dark)
}

function sdHamsterDesk(k: Kit) {
  // Chunky hamster desk (top y=1.70, screen ears y=2.98; x=-1.92..1.92, z=-0.86..0.95)
  const { coat, dark, pale, accent } = COATS.hamster
  k.box(0, 1.58, -0.32, 3.84, 0.12, 1.08, pale)
  k.box(0, 1.48, -0.32, 3.72, 0.12, 0.98, dark)
  // Big hamster cabinet with bulging cheeks and round ears under the tabletop
  k.box(-0.98, 0, -0.32, 1.30, 0.18, 0.80, dark)
  k.box(-0.98, 0.12, -0.32, 1.46, 1.38, 0.90, coat)
  for (const side of [-1, 1]) k.cyl(-0.98 + side * 0.72, 0.34, -0.16, 0.22, 0.46, coat)
  animalFace(k, 'hamster', -0.98, 0.74, 0.13, 1.20)
  animalEars(k, 'hamster', -0.98, 1.20, 0.08, 1.20)
  for (const sx of [-1.30, -0.66]) pawFoot(k, sx, 0, 0.12, 0.34, 0.15, 0.34, pale)
  // Two log legs on a foot bar
  k.box(1.62, 0, -0.32, 0.30, 0.15, 1.02, dark)
  for (const z of [-0.66, 0.02]) {
    k.cyl(1.62, 0.13, z, 0.13, 1.38, oak)
    for (const y of [0.42, 0.98]) k.cyl(1.62, y, z, 0.157, 0.10, oakDark)
  }
  k.box(0.68, 0.72, -0.74, 1.94, 0.66, 0.12, oak)
  // Monitor with round ears: a sunflower on the screen
  k.box(0.52, 1.70, -0.52, 0.62, 0.08, 0.42, dark)
  k.box(0.52, 1.76, -0.62, 0.18, 0.40, 0.12, dark)
  for (const side of [-1, 1]) {
    cylZ(k, 0.52 + side * 0.48, 2.78, -0.54, 0.20, 0.12, coat)
    cylZ(k, 0.52 + side * 0.48, 2.78, -0.45, 0.12, 0.08, PINK)
  }
  k.box(0.52, 1.98, -0.54, 1.42, 0.84, 0.16, coat)
  k.box(0.52, 2.06, -0.48, 1.26, 0.68, 0.09, sky)
  k.box(0.52, 2.06, -0.45, 1.21, 0.16, 0.08, leaf)
  k.box(0.34, 2.18, -0.43, 0.06, 0.16, 0.09, sage)
  for (let i = 0; i < 8; i++) {
    const a = (i * PI) / 4
    onFront(k, 0.34 + sin(a) * 0.14, 2.48 + cos(a) * 0.14, -0.435, 0.10, 0.13, 0.026, accent, -a)
  }
  discOnFront(k, 0.34, 2.48, -0.435, 0.11, 0.052, walnut)
  k.box(0.84, 2.50, -0.45, 0.32, 0.11, 0.08, white)
  // Keyboard, sunflower mouse pad, giant seed pencil holder and a dish of seeds
  k.box(0.40, 1.70, -0.04, 0.84, 0.08, 0.30, ivory)
  for (const z of [-0.10, 0.02]) k.box(0.40, 1.75, z, 0.72, 0.055, 0.08, coat)
  k.cyl(1.06, 1.70, -0.04, 0.20, 0.035, accent)
  k.box(1.06, 1.72, -0.04, 0.15, 0.09, 0.22, dark)
  k.cyl(1.58, 1.70, -0.48, 0.15, 0.42, INK, 0.22)
  for (const dx of [-0.08, 0.08]) k.box(1.58 + dx, 1.76, -0.29, 0.05, 0.30, 0.08, pale, dx * 1.2)
  k.cyl(1.51, 2.02, -0.50, 0.042, 0.34, coral, 0.042, 0.16)
  k.cyl(1.65, 2.02, -0.46, 0.042, 0.30, teal, 0.042, -0.16)
  k.cyl(-1.42, 1.70, -0.34, 0.24, 0.10, coral, 0.31)
  for (const [x, z, h] of [[-1.54, -0.32, 0.26], [-1.34, -0.40, 0.30], [-1.38, -0.22, 0.24]]) sunflowerSeed(k, x, 1.78, z, h)
  k.box(-0.74, 1.70, -0.52, 0.62, 0.13, 0.46, teal)
  k.box(-0.72, 1.83, -0.52, 0.54, 0.12, 0.40, yellow)
  // Chair with round ears
  const cx = 0.46
  studyChair(k, cx, dark, coat, accent, 0.62)
  animalEars(k, 'hamster', cx, 1.74, 0.845, 0.86)
  sunflowerOnFront(k, cx, 1.42, 0.89)
}

// Sunflower with a dark middle on a surface that faces +Z.
function sunflowerOnFront(k: Kit, x: number, y: number, front: number) {
  const { accent, dark } = COATS.hamster
  for (let i = 0; i < 8; i++) {
    const a = (i * PI) / 4
    onFront(k, x + sin(a) * 0.15, y + cos(a) * 0.15, front, 0.10, 0.14, 0.026, accent, -a)
  }
  discOnFront(k, x, y, front, 0.12, 0.052, dark)
}

function sdSheepDesk(k: Kit, lamp: Kit) {
  // Chunky sheep drafting desk (top y=1.70, lamp y=2.68; x=-1.93..1.93, z=-0.84..0.95)
  const { coat, pale, accent } = COATS.sheep
  k.box(0, 1.54, -0.34, 3.72, 0.16, 1.00, oak)
  k.box(0, 1.40, -0.34, 3.52, 0.16, 0.82, oakDark)
  // Wool along the front and both ends of the tabletop
  const front: [number, number][] = []
  for (let i = 0; i < 17; i++) front.push([-1.76 + i * 0.22, 0.12])
  curls(k, front, 1.47, 0.21, 0.145, coat)
  for (const side of [-1, 1]) curls(k, [[side * 1.78, -0.12], [side * 1.78, -0.36], [side * 1.78, -0.60]], 1.47, 0.17, 0.15, coat)
  // Right pedestal: woolly body with two drawers on four hooves
  for (const sx of [0.80, 1.50]) {
    for (const sz of [-0.66, 0.00]) {
      k.box(sx, 0, sz, 0.24, 0.16, 0.26, INK)
      k.box(sx, 0.14, sz, 0.20, 0.30, 0.15, pale)
    }
  }
  k.box(1.15, 0.36, -0.34, 1.00, 1.08, 0.88, coat)
  for (const y of [0.50, 0.90]) {
    k.box(1.15, y, 0.07, 0.66, 0.33, 0.10, accent)
    k.box(1.15, y + 0.14, 0.15, 0.26, 0.08, 0.08, pale)
  }
  curlsOnFront(k, [
    [0.72, 0.46], [0.70, 0.68], [0.72, 0.90], [0.70, 1.12], [0.72, 1.30], [0.94, 1.32], [1.15, 1.31], [1.36, 1.32],
    [1.58, 1.30], [1.60, 1.12], [1.58, 0.90], [1.60, 0.68], [1.58, 0.46], [1.36, 0.44], [1.15, 0.43], [0.94, 0.44],
  ], 0.10, 0.07, 0.14, coat)
  // Left trestle
  for (const sz of [-0.70, -0.02]) k.box(-1.56, 0, sz, 0.22, 1.44, 0.22, oakDark)
  k.box(-1.56, 0.34, -0.36, 0.16, 0.16, 0.62, oak)
  k.box(-0.46, 0.50, -0.70, 2.24, 0.16, 0.12, oak)
  // Tilted drafting board with a sheep on the drawing
  const tilt = 0.42
  k.box(-0.66, 1.68, -0.62, 1.40, 0.34, 0.12, oakDark)
  k.box(-0.66, 1.84, -0.38, 1.76, 0.09, 0.86, beech, 0, tilt)
  k.box(-0.66, 1.70, 0.01, 1.70, 0.12, 0.09, oakDark)
  const sheet = (u: number, v: number, w: number, d: number, n: number, c: number) => {
    const out = 0.045 + n * 0.026 - 0.03
    k.box(-0.66 + u, 1.885 + out * cos(tilt) - v * sin(tilt) - 0.03, -0.38 + out * sin(tilt) + v * cos(tilt), w, 0.06, d, c, 0, tilt)
  }
  sheet(0, 0, 1.44, 0.68, 1, royal)
  sheet(0, 0.22, 1.20, 0.05, 2, ivory)
  sheet(-0.06, -0.02, 0.56, 0.30, 2, ivory)
  sheet(0.28, -0.12, 0.22, 0.20, 3, pale)
  sheet(-0.22, 0.15, 0.08, 0.12, 2, ivory)
  sheet(0.12, 0.15, 0.08, 0.12, 2, ivory)
  sheet(-0.56, -0.20, 0.16, 0.16, 2, yellow)
  // Lamp with a glowing sheep's head on a fleece
  curls(k, [[1.24, -0.46], [1.40, -0.54], [1.54, -0.44], [1.38, -0.34]], 1.70, 0.13, 0.14, coat)
  k.cyl(1.39, 1.78, -0.45, 0.07, 0.40, oakDark)
  lamp.box(1.39, 2.10, -0.45, 0.58, 0.50, 0.42, warmGlow)
  animalFace(k, 'sheep', 1.39, 2.34, -0.24, 0.58)
  animalEars(k, 'sheep', 1.39, 2.60, -0.45, 0.58)
  k.cyl(0.72, 1.70, -0.56, 0.16, 0.30, accent)
  k.cyl(0.67, 1.92, -0.58, 0.042, 0.32, coral, 0.042, 0.14)
  k.cyl(0.77, 1.92, -0.54, 0.042, 0.28, royal, 0.042, -0.14)
  // Chair with a woolly back
  const cx = -0.40
  studyChair(k, cx, oakDark, oak, accent, 0.52)
  curlsOnFront(k, [
    [cx - 0.33, 1.28], [cx - 0.36, 1.48], [cx - 0.30, 1.66], [cx - 0.10, 1.70], [cx + 0.10, 1.69], [cx + 0.275, 1.66],
    [cx + 0.36, 1.48], [cx + 0.33, 1.28], [cx + 0.11, 1.24], [cx - 0.11, 1.25],
  ], 0.89, 0.055, 0.145, coat)
  curls(k, [[cx - 0.27, 0.82], [cx - 0.09, 0.82], [cx + 0.09, 0.82], [cx + 0.27, 0.82]], 1.60, 0.20, 0.12, coat)
}

function sbDogBookcase(k: Kit) {
  // Chunky doghouse bookcase (h=3.54; x=-1.92..1.92, z=-0.86..0.76)
  const { coat, dark, pale, accent } = COATS.dog
  k.box(0, 0, -0.26, 3.24, 0.18, 1.02, dark)
  for (const sx of [-1.32, 1.32]) pawFoot(k, sx, 0, 0.24, 0.52, 0.21, 0.38, pale)
  // Plank walls, back and three tiers (tops at y=0.30, 0.96 and 1.62, 0.52 clear each)
  for (const side of [-1, 1]) {
    k.box(side * 1.62, 0.16, -0.28, 0.18, 2.44, 1.10, coat)
    for (const y of [0.62, 1.16, 1.70]) k.box(side * 1.66, y, -0.28, 0.14, 0.06, 1.06, dark)
  }
  k.box(0, 0.16, -0.74, 3.14, 2.40, 0.10, dark)
  for (const top of [0.30, 0.96, 1.62]) k.box(0, top - 0.14, -0.27, 3.14, 0.14, 0.96, cream)
  // Front beam with a bone for a name plate
  k.box(0, 2.14, -0.21, 3.10, 0.20, 1.04, coat)
  bone(k, 0, 2.23, 0.37, 0.92, 0.12, 0.09)
  // Gable, red roof and the dog looking out with its ears down
  for (const [w, y, h] of [[3.02, 2.30, 0.32], [2.10, 2.58, 0.30], [1.08, 2.84, 0.28]]) k.box(0, y, 0.20, w, h, 0.18, pale)
  for (const side of [-1, 1]) {
    k.box(side * 0.95, 2.87, -0.17, 2.12, 0.16, 1.28, accent, -side * 0.50)
    for (const z of [-0.62, -0.18, 0.26]) k.box(side * 0.95, 2.88, z, 2.01, 0.185, 0.08, crimson, -side * 0.50)
  }
  k.box(0, 3.32, -0.18, 0.40, 0.17, 1.36, crimson)
  animalHead(k, 'dog', 0, 2.42, 0.30, 0.90)
  // Books, a bowl and a ball
  bookRow(k, -1.46, 0.30, -0.32, 0.72, [
    [0.28, 0.44, royal], [0.30, 0.48, yellow], [0.26, 0.40, teal], [0.30, 0.46, coral], [0.28, 0.42, cream],
  ])
  k.cyl(0.36, 0.30, -0.18, 0.26, 0.16, accent, 0.21)
  k.cyl(0.36, 0.42, -0.18, 0.17, 0.06, walnut)
  bone(k, 0.36, 0.40, 0.09, 0.26, 0.05, 0.05)
  bookRow(k, 0.72, 0.30, -0.32, 0.72, [[0.26, 0.42, plum], [0.28, 0.48, sage], [0.26, 0.44, navy]])
  bookRow(k, -1.46, 0.96, -0.32, 0.72, [[0.30, 0.46, emerald], [0.28, 0.40, mustard], [0.28, 0.48, burgundy]])
  k.cyl(-0.32, 0.96, -0.16, 0.13, 0.10, leaf, 0.20)
  k.cyl(-0.32, 1.06, -0.16, 0.21, 0.16, leaf)
  k.cyl(-0.32, 1.22, -0.16, 0.20, 0.10, leaf, 0.13)
  k.cyl(-0.32, 1.11, -0.16, 0.236, 0.05, ivory)
  bookRow(k, 0.06, 0.96, -0.32, 0.72, [
    [0.28, 0.44, sky], [0.26, 0.48, coral], [0.30, 0.40, cream], [0.28, 0.46, royal], [0.28, 0.42, gold],
  ])
  bookRow(k, -1.46, 1.62, -0.32, 0.72, [
    [0.28, 0.42, terracotta], [0.26, 0.46, mint], [0.30, 0.40, navy], [0.28, 0.44, yellow], [0.28, 0.46, lavender],
  ])
  k.box(0.40, 1.62, -0.30, 0.66, 0.12, 0.50, royal)
  k.box(0.40, 1.74, -0.30, 0.58, 0.11, 0.44, cream)
  bone(k, 0.40, 1.93, -0.28, 0.44, 0.07, 0.10)
  bookRow(k, 0.82, 1.62, -0.32, 0.72, [[0.28, 0.46, emerald], [0.28, 0.42, coral]])
}

function sbSheepBookcase(k: Kit) {
  // Chunky bookcase in the shape of a sheep (h=2.58; x=-1.96..1.91, z=-0.82..0.55)
  const { coat, pale, accent } = COATS.sheep
  // Four hooved legs
  for (const sx of [-1.36, 0.84]) {
    for (const sz of [-0.58, 0.06]) {
      k.box(sx, 0, sz, 0.32, 0.18, 0.34, INK)
      k.box(sx, 0.16, sz, 0.27, 0.36, 0.29, pale)
    }
  }
  // Body: three columns of cubbies, open to the front (tops at y=0.60 and 1.32, 0.58 clear each)
  k.box(-0.26, 0.46, -0.27, 2.92, 0.14, 1.04, coat)
  k.box(-0.26, 1.18, -0.28, 2.70, 0.14, 0.98, beech)
  k.box(-0.26, 1.90, -0.27, 2.92, 0.16, 1.04, coat)
  k.box(-0.26, 0.50, -0.70, 2.80, 1.48, 0.10, accent)
  for (const x of [-1.66, 1.14]) k.box(x, 0.44, -0.27, 0.16, 1.62, 1.10, coat)
  for (const x of [-0.72, 0.22]) k.box(x, 0.54, -0.26, 0.12, 1.42, 0.92, beech)
  // Fleece over the back and down both ends
  const along: [number, number][] = [], behind: [number, number][] = []
  for (let i = 0; i < 9; i++) {
    if (i < 8) along.push([-1.62 + i * 0.34, 0.06])
    behind.push([-1.62 + i * 0.34, -0.56])
  }
  curls(k, along, 1.94, 0.34, 0.25, coat)
  curls(k, behind, 1.94, 0.38, 0.25, coat)
  curls(k, [[-1.26, -0.26], [-0.86, -0.24], [-0.46, -0.27], [-0.06, -0.24], [0.34, -0.27], [0.74, -0.25]], 2.10, 0.48, 0.30, coat)
  for (const [y, h] of [[0.52, 0.42], [1.00, 0.46], [1.52, 0.44]]) {
    curls(k, [[-1.72, 0.12], [-1.77, -0.22], [-1.72, -0.56]], y, h, 0.22, coat)
  }
  // Head on the right, turned to the room, and a tail on the left
  curls(k, [[1.18, -0.44], [1.39, -0.31]], 0.80, 1.20, 0.24, coat)
  k.cyl(1.18, 0.80, -0.20, 0.23, 1.14, coat)
  animalHead(k, 'sheep', 1.30, 1.31, 0.17, 0.80)
  k.cyl(1.30, 1.22, 0.08, 0.31, 0.12, accent)
  k.cyl(1.30, 1.10, 0.40, 0.11, 0.14, gold, 0.08)
  // Books, yarn and a milk can
  bookRow(k, -1.54, 0.60, -0.34, 0.68, [[0.25, 0.50, royal], [0.24, 0.44, yellow], [0.25, 0.48, coral]])
  yarn(k, -0.25, 0.60, -0.10, 0.28, pink, coat)
  bookRow(k, 0.31, 0.60, -0.34, 0.68, [[0.25, 0.48, teal], [0.24, 0.42, cream], [0.25, 0.50, plum]])
  k.cyl(-1.18, 1.32, -0.14, 0.23, 0.30, chrome)
  k.cyl(-1.18, 1.62, -0.14, 0.23, 0.12, chrome, 0.13)
  k.cyl(-1.18, 1.73, -0.14, 0.17, 0.08, steel)
  bookRow(k, -0.62, 1.32, -0.34, 0.68, [[0.25, 0.46, emerald], [0.24, 0.52, mustard], [0.25, 0.44, burgundy]])
  bookRow(k, 0.31, 1.32, -0.34, 0.68, [[0.25, 0.50, sky], [0.24, 0.46, terracotta]])
}

function sbRabbitShelf(k: Kit) {
  // Chunky rabbit shelf (h=3.71; x=-0.90..0.98, z=-0.86..0.66)
  const { coat, dark, pale, accent } = COATS.rabbit
  k.box(0, 0, -0.195, 1.72, 0.16, 1.13, dark)
  for (const sx of [-0.52, 0.52]) pawFoot(k, sx, 0, 0.34, 0.44, 0.19, 0.60, pale, PINK)
  for (const side of [-1, 1]) {
    k.box(side * 0.80, 0.14, -0.22, 0.16, 2.20, 1.24, coat)
    k.box(side * 0.84, 0.50, -0.22, 0.13, 1.50, 0.62, accent)
  }
  k.box(0, 0.14, -0.74, 1.50, 2.18, 0.10, accent)
  for (const top of [0.28, 0.94, 1.60]) k.box(0, top - 0.14, -0.19, 1.50, 0.14, 1.06, pale)
  // Head for a top board, with long ears, and a pompom tail on the side
  k.box(0, 2.22, -0.21, 1.76, 0.18, 1.30, coat)
  animalHead(k, 'rabbit', 0, 2.36, -0.10, 0.92)
  for (const sx of [-0.66, 0.66]) pawFoot(k, sx, 2.36, 0.26, 0.30, 0.16, 0.40, pale, PINK)
  cylX(k, 0.92, 0.36, -0.34, 0.17, 0.12, pale)
  // Bottom tier: magazines facing the room
  for (const [x, c, badge] of [[-0.36, coral, cream], [0.02, mint, yellow], [0.40, royal, pink]] as const) {
    k.box(x, 0.28, 0.08, 0.34, 0.46, 0.08, c)
    onFront(k, x, 0.56, 0.12, 0.22, 0.20, 0.03, badge)
  }
  k.box(0, 0.28, 0.22, 1.46, 0.14, 0.08, coat)
  // Middle and top tiers: books between carrots
  carrot(k, -0.60, 0.94, 0.02, 0.50, 0.11)
  bookRow(k, -0.44, 0.94, -0.28, 0.68, [[0.22, 0.44, yellow], [0.20, 0.48, teal], [0.22, 0.42, coral], [0.20, 0.46, lavender]])
  carrot(k, 0.57, 0.94, 0.02, 0.50, 0.11)
  bookRow(k, -0.70, 1.60, -0.28, 0.68, [[0.22, 0.46, plum], [0.20, 0.42, leaf], [0.22, 0.50, sky]])
  carrot(k, 0.08, 1.60, 0.02, 0.52, 0.12)
  succulentPot(k, 0.46, 1.60, 0.02, accent, 0)
}

// =============================================================================
// Animal theme — Hobby
// =============================================================================

function hmDogGuitar(k: Kit, _lamp: Kit, part: FurniturePart) {
  // Chunky dog guitar amp (h=2.16; x=-0.95..0.82, z=-0.85..0.80), guitar and stand as hmGuitarAmp
  const { coat, dark, pale, accent } = COATS.dog
  const x = -0.29
  // Speaker cabinet for a body, on two paws
  k.box(x, 0.10, -0.46, 0.96, 0.88, 0.70, coat)
  for (const sx of [-0.27, 0.27]) {
    pawFoot(k, x + sx, 0, -0.06, 0.32, 0.18, 0.32, pale)
    k.box(x + sx, 0, -0.66, 0.26, 0.14, 0.26, dark)
  }
  discOnFront(k, x, 0.56, -0.11, 0.35, 0.05, dark)
  discOnFront(k, x, 0.56, -0.11, 0.28, 0.08, INK)
  pawOnFront(k, x, 0.56, -0.03, 0.34, accent, 0.03)
  // Collar for the control panel: three knobs and a round tag
  k.box(x, 0.96, -0.46, 1.04, 0.16, 0.78, accent)
  for (const dx of [-0.36, -0.20, 0.36]) discOnFront(k, x + dx, 1.04, -0.07, 0.055, 0.06, gold)
  discOnFront(k, x + 0.08, 1.01, -0.07, 0.10, 0.05, brass)
  // Head with floppy ears and a bone for a handle
  animalHead(k, 'dog', x, 1.10, -0.46, 0.98)
  for (const dx of [-0.15, 0.15]) k.box(x + dx, 1.90, -0.50, 0.09, 0.11, 0.17, dark)
  bone(k, x, 2.02, -0.50, 0.74, 0.07, 0.13)
  // Bone foot pedal and its cable
  k.box(-0.52, 0, 0.50, 0.46, 0.09, 0.18, pale)
  for (const [i, dx] of [-0.24, 0.24].entries()) {
    for (const dz of [-0.09, 0.09]) k.cyl(-0.52 + dx, 0, 0.50 + dz, 0.105 - i * 0.004, 0.115, pale)
  }
  k.cyl(-0.52, 0.08, 0.50, 0.075, 0.07, accent)
  k.box(-0.40, 0, 0.27, 0.06, 0.05, 0.36, INK, 0, 0, -0.5)
  guitarOnStand(k, part)
}

function hmHamsterPottery(k: Kit, _lamp: Kit, part: FurniturePart) {
  // Chunky hamster pottery wheel (clay top y=2.00; x=-0.97..0.93, z=-0.86..0.92), worked like hmPotteryWheel
  const { coat, dark, pale, accent } = COATS.hamster
  const x = -0.18, z = -0.28
  // Hamster for a base, with the splash pan on its head
  k.box(x, 0, z, 0.84, 0.12, 0.80, dark)
  k.box(x, 0.10, z, 0.96, 0.92, 0.84, coat)
  for (const side of [-1, 1]) {
    cylX(k, x + side * 0.47, 0.42, z + 0.10, 0.24, 0.14, coat, 0.18, side > 0)
    cylZ(k, x + side * 0.46, 1.05, 0.09, 0.17, 0.14, coat)
    cylZ(k, x + side * 0.46, 1.05, 0.145, 0.10, 0.08, PINK)
    k.box(x + side * 0.26, 0, 0.12, 0.28, 0.13, 0.22, pale)
  }
  animalFace(k, 'hamster', x, 0.64, z + 0.42, 0.80)
  k.box(x, 0.98, z, 0.72, 0.12, 0.70, dark)
  k.cyl(x, 1.08, z, 0.54, 0.24, accent, 0.58)
  potteryTurntable(part)
  // Speed pedal
  k.box(0.50, 0, 0.12, 0.26, 0.10, 0.36, dark)
  k.box(0.50, 0.10, 0.12, 0.22, 0.08, 0.30, accent, 0, 0.22)
  // Slip bin: a small hamster that holds a sponge
  k.box(0.62, 0, -0.56, 0.52, 0.10, 0.50, dark)
  k.box(0.62, 0.08, -0.56, 0.60, 0.50, 0.54, coat)
  onFront(k, 0.62, 0.30, -0.29, 0.38, 0.40, 0.03, pale)
  animalHead(k, 'hamster', 0.62, 0.56, -0.55, 0.62)
  k.box(0.62, 0.32, -0.20, 0.26, 0.12, 0.14, yellow)
  for (const side of [-1, 1]) k.box(0.62 + side * 0.18, 0.34, -0.22, 0.13, 0.13, 0.22, coat)
  // Fired pots in the shape of sunflower seeds
  sunflowerSeed(k, -0.80, 0, -0.62, 0.60)
  sunflowerSeed(k, -0.83, 0, -0.24, 0.42)
  // Potter's stool with round ears at the sides of its seat (seat top y=0.98)
  const stool = part('stool', -0.16, 0, 0.60, PARKED)
  roundStool(stool, -0.16, 0.60, 0.82, 0.32, dark, coat, 0.36)
  for (const side of [-1, 1]) {
    stool.cyl(-0.16 + side * 0.25, 0.79, 0.78, 0.12, 0.13, coat)
    stool.cyl(-0.16 + side * 0.25, 0.86, 0.78, 0.07, 0.09, PINK)
  }
}

function hmSheepEasel(k: Kit, _lamp: Kit, part: FurniturePart) {
  // Chunky sheep easel (h=3.15; x=-0.89..0.94, z=-0.82..0.88), canvas and stool as hmArtEasel
  const { coat, pale, accent } = COATS.sheep
  // Legs with dark hooves on a ring of wool
  for (const side of [-1, 1]) {
    k.box(-0.18 + side * 0.28, 0, 0.06, 0.16, 2.70, 0.16, pale, side * 0.17, -0.10)
    k.box(-0.18 + side * 0.50, 0, 0.18, 0.24, 0.24, 0.24, INK)
  }
  k.box(-0.18, 0, -0.46, 0.15, 2.62, 0.15, oakDark, 0, 0.22)
  curls(k, [
    [-0.72, -0.08], [-0.74, -0.32], [-0.58, -0.52], [-0.36, -0.60], [-0.15, -0.58], [0.12, -0.60], [0.32, -0.46],
    [0.40, -0.24], [0.36, -0.02], [0.10, 0.02], [-0.17, 0.00], [-0.46, 0.02],
  ], 0, 0.20, 0.17, coat)
  // Ledge in wool, clamp and canvas (tilt=-0.12)
  const tilt = -0.12
  k.box(-0.18, 1.24, 0.14, 1.28, 0.14, 0.26, oak)
  curls(k, [[-0.75, 0.23], [-0.50, 0.25], [-0.28, 0.23], [-0.06, 0.25], [0.16, 0.23], [0.42, 0.25]], 1.20, 0.15, 0.11, coat)
  k.box(-0.18, 1.38, 0.04, 1.26, 1.22, 0.14, accent, 0, tilt)
  k.box(-0.18, 1.46, 0.09, 1.08, 1.06, 0.08, sky, 0, tilt)
  // A little sheep on a meadow. It stays on the right, clear of the brush strokes.
  const paint = tiltedPixels(k, -0.18, 1.99, 0.09, 0.04, tilt)
  paint(0, -0.34, 1.02, 0.34, 0.03, leaf)
  paint(-0.28, -0.11, 0.40, 0.12, 0.03, sage)
  paint(0.29, -0.10, 0.36, 0.26, 0.055, coat)
  for (const [u, v] of [[0.21, 0.04], [0.33, 0.05]]) paint(u, v, 0.15, 0.13, 0.08, coat)
  for (const u of [0.18, 0.38]) paint(u, -0.26, 0.07, 0.12, 0.08, INK)
  paint(0.42, -0.02, 0.17, 0.21, 0.106, pale)
  paint(0.42, 0.10, 0.13, 0.09, 0.132, coat)
  paint(0.45, -0.01, 0.045, 0.05, 0.132, INK)
  paint(0.34, 0.36, 0.20, 0.20, 0.03, yellow)
  paint(-0.28, 0.36, 0.34, 0.11, 0.03, white)
  for (const [u, v, c] of [[-0.40, -0.40, pink], [0.06, -0.40, yellow], [-0.14, -0.34, coral]]) paint(u, v, 0.07, 0.07, 0.055, c)
  // The sheep looks over the canvas, hooves on its edge
  animalHead(k, 'sheep', -0.18, 2.50, -0.16, 0.66)
  for (const side of [-1, 1]) {
    k.box(-0.18 + side * 0.465, 2.50, -0.05, 0.28, 0.20, 0.32, coat)
    k.box(-0.18 + side * 0.49, 2.45, 0.09, 0.14, 0.18, 0.14, INK)
  }
  // Woolly stool (seat top y=0.98) with palette and brushes
  woolStool(k, 0.60, 0.54, 0.82, 0.30)
  easelTools(k, part)
}

function hmRabbitGrand(k: Kit, _lamp: Kit, part: FurniturePart) {
  // Chunky rabbit grand piano (3x2, h=3.39; body top y=1.75, bench seat y=1.00), played like hmGrandPiano
  const { coat, dark, pale, accent } = COATS.rabbit
  // Three legs on paws
  for (const [lx, lz] of [[-1.92, 0.42], [1.46, 0.42], [-0.92, -1.38]] as const) {
    k.cyl(lx, 0.14, lz, 0.17, 1.12, coat, 0.23)
    k.cyl(lx, 0.30, lz, 0.215, 0.10, accent)
    pawFoot(k, lx, 0, lz + 0.05, 0.42, 0.22, 0.52, pale, PINK)
  }
  // Pedal lyre with a carrot between its rods
  k.box(-0.22, 0.14, 0.04, 0.72, 0.16, 0.24, accent)
  for (const sx of [-0.48, 0.04]) k.cyl(sx, 0.28, 0.04, 0.08, 0.96, brass)
  for (const px of [-0.38, -0.22, -0.06]) k.box(px, 0.18, 0.18, 0.11, 0.08, 0.24, brass)
  carrot(k, -0.22, 0.32, 0.06, 0.78, 0.13)
  // Curved body with a pink band
  k.box(-0.22, 1.24, 0.24, 3.72, 0.51, 0.98, coat)
  k.box(-0.56, 1.24, -0.44, 3.04, 0.51, 0.96, coat)
  k.box(-1.02, 1.24, -1.00, 2.12, 0.51, 0.88, coat)
  k.cyl(-1.06, 1.24, -1.06, 0.775, 0.49, coat)
  k.cyl(0.46, 1.24, -0.26, 0.74, 0.49, coat)
  k.box(-0.22, 1.34, 0.24, 3.78, 0.13, 0.92, accent)
  k.box(-0.56, 1.34, -0.44, 3.10, 0.13, 0.90, accent)
  k.cyl(-1.06, 1.34, -1.06, 0.80, 0.13, accent)
  // Harp and strings
  k.box(-0.34, 1.72, -0.14, 2.78, 0.08, 1.06, gold)
  k.cyl(-1.06, 1.72, -1.04, 0.72, 0.06, gold)
  k.box(-0.22, 1.76, 0.26, 2.86, 0.08, 0.14, coral)
  for (let i = 0; i < 6; i++) {
    const len = 1.88 - i * 0.19
    k.box(-1.38 + i * 0.44, 1.76, 0.22 - len / 2, 0.06, 0.06, len, brass)
  }
  // Keybed and keys
  k.box(-0.22, 1.26, 0.80, 3.64, 0.16, 0.48, dark)
  for (const sx of [-1.92, 1.48]) k.box(sx, 1.42, 0.80, 0.24, 0.24, 0.46, accent)
  grandKeys(k)
  // Chest, front legs and head on the right
  k.box(2.14, 0.72, -0.14, 0.86, 0.92, 0.70, coat)
  for (const sx of [1.92, 2.36]) {
    k.box(sx, 0.14, 0.02, 0.28, 0.72, 0.30, coat)
    pawFoot(k, sx, 0, 0.10, 0.34, 0.22, 0.56, pale, PINK)
  }
  k.box(2.14, 1.52, -0.14, 0.92, 0.14, 0.75, accent)
  k.box(2.14, 1.62, -0.14, 1.04, 0.90, 0.80, coat)
  animalFace(k, 'rabbit', 2.14, 2.05, 0.26, 1.04)
  carrot(k, 2.50, 0.98, 0.32, 0.62, 0.11)
  k.box(2.40, 1.12, 0.26, 0.30, 0.15, 0.24, pale)
  // Lid: its two long ears, laid back over the strings and propped open on the left
  for (const [ez, len] of [[-0.08, 3.30], [-0.76, 3.02]]) {
    const at = (u: number, out: number) => [1.86 - u * cos(0.30) + out * sin(0.30), 2.36 + u * sin(0.30) + out * cos(0.30)] as const
    const slab = (u: number, w: number, d: number, out: number, t: number, c: number) => {
      const [sx, sy] = at(u, out)
      k.box(sx, sy - t / 2, ez, w, t, d, c, -0.30)
    }
    slab(len / 2, len - 0.30, 0.64, 0, 0.14, coat)
    slab(len - 0.12, 0.24, 0.44, 0, 0.115, coat)
    slab(len / 2 + 0.10, len - 0.90, 0.32, 0.05, 0.10, PINK)
  }
  k.cyl(-1.16, 1.72, -0.08, 0.07, 1.50, brass)
  // Music stand and open score
  k.box(-0.22, 1.78, 0.48, 1.28, 0.50, 0.08, accent, 0, -0.18)
  k.box(-0.22, 1.82, 0.53, 1.08, 0.42, 0.07, ivory, 0, -0.18)
  // Pompom tail at the other end
  cylX(k, -2.12, 1.50, 0.02, 0.24, 0.20, pale)
  cylX(k, -2.24, 1.50, 0.02, 0.33, 0.20, pale)
  cylX(k, -2.38, 1.50, 0.02, 0.24, 0.16, pale)
  // Concert bench with a carrot on its edge (seat top y=1.00; z=1.26..1.84)
  const bench = part('bench', -0.22, 0, 1.55, PARKED)
  for (const sx of [-0.96, 0.52]) {
    for (const sz of [1.36, 1.74]) bench.box(sx, 0, sz, 0.16, 0.76, 0.16, dark)
  }
  bench.box(-0.22, 0.72, 1.55, 1.72, 0.14, 0.58, coat)
  bench.box(-0.22, 0.86, 1.55, 1.64, 0.14, 0.52, accent)
  carrotOnFront(bench, -0.22, 0.79, 1.84, 0.40)
}

// Carrot lying along X with its leaves at +X, on a surface that faces +Z. w is the full length.
function carrotOnFront(k: Kit, x: number, y: number, front: number, w: number) {
  onFront(k, x - w * 0.02, y, front, w * 0.44, w * 0.24, 0.05, carrotSkin)
  onFront(k, x - w * 0.32, y, front, w * 0.30, w * 0.14, 0.026, carrotSkin)
  for (const [dy, a] of [[0.07, 0.4], [-0.07, -0.4]]) onFront(k, x + w * 0.32, y + dy * w, front, w * 0.30, w * 0.10, 0.026, leaf, a)
}

function hgCatScreen(k: Kit, _lamp: Kit, part: FurniturePart) {
  // Wall-mounted cat cinema screen (2x1 wall: y=1.60..3.93, z >= -0.86), watched like hgProjectorScreen
  const { coat, dark, pale, accent } = COATS.cat
  // Housing: the cat lies along the top, head in the middle, paws over the edge
  k.box(0, 3.07, -0.67, 3.72, 0.28, 0.34, coat)
  for (const x of [-1.30, -1.00, 1.00, 1.30]) k.box(x, 3.05, -0.645, 0.14, 0.325, 0.35, dark)
  k.box(0, 3.02, -0.62, 0.96, 0.68, 0.38, coat)
  animalFace(k, 'cat', 0, 3.34, -0.43, 0.94)
  animalEars(k, 'cat', 0, 3.70, -0.60, 0.94)
  for (const sx of [-0.66, 0.66]) pawFoot(k, sx, 2.98, -0.54, 0.36, 0.26, 0.40, pale)
  // Border, projection surface and the tail for a bottom bar, curling up on the right
  k.box(0, 1.77, -0.78, 3.60, 1.30, 0.14, INK)
  k.box(0, 1.85, -0.71, 3.36, 1.14, 0.08, ivory)
  for (let i = 0; i < 9; i++) {
    const w = i % 2 ? 0.21 : 0.17
    k.box(-1.55 + i * 0.40, 1.73 - w / 2, -0.715, 0.42, w, w, i % 2 ? dark : coat)
  }
  k.box(1.77, 1.60, -0.71, 0.22, 0.45, 0.21, coat)
  k.box(1.78, 1.99, -0.71, 0.14, 0.30, 0.14, dark)
  k.box(1.76, 2.23, -0.71, 0.23, 0.26, 0.23, pale)
  // Picture: a fish boat sails past the cat islands
  const picture = part('picture', 0, 2.3, -0.67, PARKED)
  const boat = part('boat', -0.78, 2.2, -0.64)
  picture.box(0, 2.44, -0.67, 3.24, 0.50, 0.06, 0x3b5284)
  picture.box(0, 2.16, -0.67, 3.24, 0.28, 0.06, 0xff9a6a)
  picture.box(0, 1.89, -0.67, 3.24, 0.27, 0.06, 0x1f6f9e)
  cylZ(picture, 0.14, 2.72, -0.645, 0.15, 0.06, yellow)
  for (const [x, w] of [[0.62, 0.62], [1.20, 0.72]]) {
    picture.box(x, 2.04, w < 0.7 ? -0.61 : -0.635, w, w < 0.7 ? 0.26 : 0.30, 0.09, w < 0.7 ? charcoal : 0x41618f)
    for (const side of [-1, 1]) {
      picture.box(x + side * w * 0.28, 2.34 - w * 0.13, w < 0.7 ? -0.605 : -0.635, w * 0.26, w * 0.26, 0.07, w < 0.7 ? charcoal : 0x41618f, PI / 4)
    }
  }
  boat.box(-0.78, 2.04, -0.63, 0.98, 0.20, 0.06, crimson)
  boat.box(-0.78, 2.12, -0.63, 1.16, 0.10, 0.11, cream)
  boat.box(-0.90, 2.20, -0.65, 0.06, 0.50, 0.06, walnut)
  boat.box(-0.70, 2.36, -0.61, 0.52, 0.27, 0.07, accent)
  boat.box(-1.05, 2.40, -0.635, 0.18, 0.18, 0.07, accent, PI / 4)
  boat.box(-0.55, 2.52, -0.60, 0.05, 0.05, 0.10, INK)
}

function hgHamsterBar(k: Kit, lamp: Kit, part: FurniturePart) {
  // Chunky hamster bar (h=3.42; x=-1.92..1.92, z=-0.86..0.94), used like hgMiniBar
  const { coat, dark, pale, accent } = COATS.hamster
  // Back cabinet with round ears, two lit shelves
  k.box(0, 0, -0.67, 3.60, 2.98, 0.38, coat)
  k.box(0, 1.72, -0.66, 3.28, 1.12, 0.32, dark)
  for (const sy of [1.72, 2.30, 2.86]) k.box(0, sy, -0.63, 3.64, 0.14, 0.44, coat)
  for (const side of [-1, 1]) {
    cylZ(k, side * 1.24, 3.04, -0.605, 0.38, 0.30, coat)
    cylZ(k, side * 1.24, 3.04, -0.48, 0.23, 0.10, PINK)
  }
  for (const y of [1.88, 2.46]) lamp.box(0, y, -0.78, 3.12, 0.14, 0.08, 0xffd27d)
  // Bottles between jars of seeds
  const bottles: ReadonlyArray<readonly [number, number]> = [
    [-1.02, emerald], [-0.68, royal], [-0.34, coral], [0.34, plum], [0.68, teal], [1.02, crimson],
  ]
  bottles.forEach(([bx, bc], i) => {
    const h = 0.26 + (i % 3) * 0.03
    k.cyl(bx, 1.86, -0.62, 0.115, h, bc)
    k.cyl(bx, 1.86 + h, -0.62, 0.06, 0.11, gold)
    k.cyl(bx, 2.44, -0.62, 0.11, 0.24, bottles[(i + 2) % 6][1])
    k.cyl(bx, 2.68, -0.62, 0.06, 0.11, pale)
  })
  for (const [x, y] of [[-1.40, 1.86], [0, 1.86], [1.40, 1.86], [-1.40, 2.44], [0, 2.44], [1.40, 2.44]]) {
    sunflowerSeed(k, x, y, -0.565, 0.40)
  }
  // Counter (top y=1.90) with a wide hamster face and full cheeks between the stools
  k.box(0, 0, -0.04, 3.72, 1.76, 0.66, dark)
  for (const side of [-1, 1]) {
    for (let i = 0; i < 4; i++) k.box(side * (0.90 + i * 0.27), 0.12, 0.28, 0.17, 1.50, 0.08, coat)
  }
  k.box(0, 0.42, 0.24, 1.26, 1.10, 0.28, coat)
  for (const side of [-1, 1]) cylZ(k, side * 0.56, 0.76, 0.24, 0.22, 0.20, coat)
  animalFace(k, 'hamster', 0, 0.98, 0.38, 1.16)
  for (const side of [-1, 1]) {
    cylZ(k, side * 0.44, 1.50, 0.29, 0.19, 0.22, coat)
    cylZ(k, side * 0.44, 1.50, 0.38, 0.11, 0.09, PINK)
  }
  // Footrail and light strips under the counter top
  cylX(k, 0, 0.28, 0.37, 0.06, 3.56, brass)
  for (const bx of [-1.44, 0, 1.44]) k.box(bx, 0.205, 0.32, 0.10, 0.10, 0.14, brass)
  for (const side of [-1, 1]) lamp.box(side * 1.22, 1.66, 0.31, 1.06, 0.09, 0.08, 0xffcf73)
  k.box(0, 1.76, -0.02, 3.84, 0.14, 0.78, pale)
  // Shaker, a big jar of seeds, a dish of seeds and two glasses
  k.cyl(-0.88, 1.90, -0.02, 0.13, 0.34, chrome, 0.09)
  k.cyl(-0.88, 2.24, -0.02, 0.07, 0.09, chrome)
  k.cyl(-0.42, 1.90, -0.12, 0.17, 0.26, accent)
  k.cyl(-0.42, 1.95, -0.12, 0.196, 0.14, INK)
  k.cyl(-0.42, 2.15, -0.12, 0.14, 0.07, coral)
  k.cyl(1.56, 1.90, -0.08, 0.14, 0.09, coral, 0.19)
  for (const [dx, dz] of [[-0.06, 0.02], [0.06, -0.03]]) sunflowerSeed(k, 1.56 + dx, 1.97, dz - 0.08, 0.20)
  barGlasses(part)
  // Two high stools with round ears on the back (seat top y=1.22)
  for (const [i, sx] of [[0, -0.92], [1, 0.92]] as const) {
    const stool = part(`stool${i}`, sx, 0, 0.66, PARKED)
    stool.cyl(sx, 0, 0.66, 0.26, 0.10, dark)
    stool.cyl(sx, 0.10, 0.66, 0.09, 0.96, dark)
    for (let j = 0; j < 6; j++) {
      const a = (j * PI) / 3
      stool.box(sx + sin(a) * 0.21, 0.44, 0.66 + cos(a) * 0.21, 0.22, 0.07, 0.07, brass, 0, 0, a)
    }
    stool.cyl(sx, 1.06, 0.66, 0.28, 0.16, accent)
    stool.box(sx, 1.20, 0.87, 0.46, 0.24, 0.13, coat)
    for (const side of [-1, 1]) {
      cylZ(stool, sx + side * 0.16, 1.52, 0.87, 0.115, 0.09, coat)
      cylZ(stool, sx + side * 0.16, 1.52, 0.90, 0.065, 0.08, PINK)
    }
  }
}

function hgSheepBoard(k: Kit, _lamp: Kit, part: FurniturePart) {
  // Chunky sheep board-game table (2x2: rim top y=1.68, 4 chairs seat top y=1.04), played like hgBoardGameTable
  const { coat, dark, pale, accent } = COATS.sheep
  // Woolly foot on four hooves
  k.cyl(0, 0.30, 0, 0.34, 1.14, pale, 0.28)
  for (let i = 0; i < 4; i++) {
    const a = (i * PI) / 2 + PI / 4
    k.box(sin(a) * 0.40, 0.16, cos(a) * 0.40, 0.24, 0.18, 0.90, pale, 0, 0, a)
    k.box(sin(a) * 0.76, 0, cos(a) * 0.76, 0.29, 0.20, 0.30, INK, 0, 0, a)
  }
  curls(k, [[0.24, 0], [0.12, 0.21], [-0.12, 0.21], [-0.24, 0], [-0.12, -0.21], [0.12, -0.21]], 0.32, 0.26, 0.18, coat)
  // Tabletop, felt and a rim of wool
  k.box(0, 1.42, 0, 2.20, 0.14, 2.20, oak)
  k.box(0, 1.54, 0, 1.96, 0.08, 1.96, accent)
  const rim: [number, number][] = []
  for (const s of [-1, 1]) {
    for (let i = 0; i < 9; i++) rim.push([s * (-1.04 + i * 0.26), s * 1.07])
    for (let i = 1; i < 8; i++) rim.push([s * 1.07, s * (1.04 - i * 0.26)])
  }
  curls(k, rim, 1.46, 0.22, 0.16, coat)
  // Meadow board: fields, a pond, flowers and a fence round it
  k.box(0, 1.62, 0, 1.26, 0.06, 1.26, oakDark)
  for (let i = 0; i < 9; i++) {
    k.box(((i % 3) - 1) * 0.40, 1.64, (((i / 3) | 0) - 1) * 0.40, 0.385, 0.06, 0.385, i === 5 ? sky : i % 2 ? leaf : 0x8fd05a)
  }
  for (const [x, z, c] of [[-0.14, 0.46, pink], [0.12, -0.50, yellow], [-0.52, 0.06, white], [0.52, 0.22, coral]]) {
    k.box(x, 1.67, z, 0.08, 0.055, 0.08, c)
  }
  boardGamePieces(k, part)
  // Four sheep chairs: woolly backs with ears and a face on the outside
  const seats: ReadonlyArray<readonly [number, number, number]> = [
    [0, 1.48, 0], [0, -1.48, PI], [1.48, 0, PI / 2], [-1.48, 0, -PI / 2],
  ]
  seats.forEach(([sx, sz, rot], i) => {
    const chair = part(`chair${i}`, sx, 0, sz, PARKED)
    // u runs along the back of the chair, v away from the table.
    const put = (u: number, y: number, v: number, w: number, h: number, d: number, c: number, rz = 0) =>
      chair.box(sx + cos(rot) * u + sin(rot) * v, y, sz - sin(rot) * u + cos(rot) * v, w, h, d, c, rz, 0, rot)
    const wool = (u: number, y: number, v: number, r: number, h: number) =>
      chair.cyl(sx + cos(rot) * u + sin(rot) * v, y, sz - sin(rot) * u + cos(rot) * v, r, h, coat)
    for (const u of [-0.28, 0.28]) {
      for (const v of [-0.24, 0.24]) {
        put(u, 0, v, 0.17, 0.14, 0.17, INK)
        put(u, 0.12, v, 0.13, 0.72, 0.13, pale)
      }
    }
    put(0, 0.80, 0, 0.82, 0.14, 0.70, coat)
    put(0, 0.94, -0.04, 0.72, 0.10, 0.56, accent)
    put(0, 0.92, 0.255, 0.78, 0.80, 0.12, coat)
    for (const [u, r] of [[-0.315, 0.12], [0, 0.145], [0.315, 0.12]]) wool(u, 1.64, 0.235, r, 0.12 + r)
    for (const side of [-1, 1]) put(side * 0.43, 1.42, 0.25, 0.24, 0.12, 0.07, dark, -side * 0.32)
    put(0, 1.20, 0.31, 0.42, 0.38, 0.09, pale)
    for (const side of [-1, 1]) put(side * 0.11, 1.41, 0.34, 0.06, 0.08, 0.08, INK)
    put(0, 1.27, 0.34, 0.10, 0.06, 0.08, oakDark)
  })
}

function hgRabbitArcade(k: Kit, lamp: Kit, part: FurniturePart) {
  // Chunky rabbit arcade cabinet (h=3.77; x=-0.89..0.96, z=-0.86..0.86), played like hgRetroArcade
  const { coat, dark, pale, accent } = COATS.rabbit
  k.box(0, 0, -0.14, 1.56, 1.34, 1.40, coat)
  for (const sx of [-0.81, 0.81]) {
    k.box(sx, 0.04, -0.14, 0.12, 1.30, 1.44, accent)
    k.box(sx, 1.34, -0.33, 0.12, 1.42, 1.06, accent)
    k.box(sx, 0.40, -0.14, 0.17, 0.16, 1.20, dark)
  }
  // Belly pocket with a carrot, coin returns and two long feet
  k.box(0, 0.26, 0.57, 0.90, 0.56, 0.12, accent)
  k.box(0, 0.32, 0.60, 0.78, 0.44, 0.12, pale)
  carrotOnFront(k, 0, 0.54, 0.66, 0.58)
  for (const cx of [-0.18, 0.18]) lamp.box(cx, 0.94, 0.55, 0.18, 0.22, 0.09, 0xff9cb8)
  for (const sx of [-0.48, 0.48]) pawFoot(k, sx, 0, 0.60, 0.40, 0.21, 0.48, pale, PINK)
  // Control deck
  k.box(0, 1.34, 0.48, 1.62, 0.24, 0.76, dark)
  k.box(0, 1.54, 0.50, 1.50, 0.08, 0.64, accent)
  arcadeControls(k, part)
  // Upper cabinet and screen: a rabbit collects carrots in the field
  k.box(0, 1.34, -0.33, 1.56, 1.08, 1.02, coat)
  k.box(0, 1.62, 0.16, 1.42, 0.82, 0.16, INK, 0, SCREEN_TILT)
  lamp.box(0, 1.70, 0.22, 1.22, 0.66, 0.10, 0xaee8ff, 0, SCREEN_TILT)
  const pixel = arcadePixels(k)
  pixel(0, -0.25, 1.16, 0.10, 0.03, walnut)
  for (const u of [-0.02, 0.24, 0.48]) {
    pixel(u, -0.13, 0.11, 0.17, 0.055, carrotSkin)
    pixel(u, 0.00, 0.13, 0.09, 0.03, leaf)
  }
  pixel(-0.36, -0.10, 0.24, 0.20, 0.055, white)
  pixel(-0.32, 0.07, 0.22, 0.17, 0.08, white)
  for (const u of [-0.38, -0.26]) pixel(u, 0.20, 0.06, 0.15, 0.055, PINK)
  pixel(-0.27, 0.09, 0.045, 0.05, 0.106, INK)
  pixel(-0.50, -0.10, 0.08, 0.09, 0.08, PINK)
  pixel(0.36, 0.23, 0.30, 0.07, 0.03, white)
  // Marquee light, and the rabbit on top, set back from the player's head
  k.box(0, 2.40, -0.17, 1.68, 0.24, 1.38, accent)
  lamp.box(0, 2.46, 0.50, 1.36, 0.13, 0.09, 0xffd56b)
  k.box(0, 2.60, -0.40, 0.98, 0.62, 0.64, coat)
  animalFace(k, 'rabbit', 0, 2.88, -0.08, 0.96)
  animalEars(k, 'rabbit', 0, 3.22, -0.38, 0.88)
  for (const sx of [-0.60, 0.60]) pawFoot(k, sx, 2.60, 0.24, 0.32, 0.18, 0.46, pale, PINK)
  // Pompom tail on the right
  cylX(k, 0.90, 0.92, -0.52, 0.19, 0.12, pale)
}

function hcCatTreadmill(k: Kit, _lamp: Kit, part: FurniturePart) {
  // Chunky cat treadmill along X (ears y=2.97; x=-1.90..1.86, z=-0.69..0.80), used like hcTreadmill
  const { coat, dark, pale, accent } = COATS.cat
  for (const fx of [-1.50, 1.42]) {
    for (const side of [-1, 1]) k.box(fx, 0, side * 0.50, 0.44, 0.18, 0.34, pale)
    for (const dx of [-0.08, 0.08]) onFront(k, fx + dx, 0.09, 0.67, 0.034, 0.10, 0.024, INK)
  }
  k.box(-0.08, 0.14, 0, 3.48, 0.26, 1.28, coat)
  // Striped side rails, belt and tread bars
  for (const sz of [-0.59, 0.59]) {
    k.box(-0.24, 0.38, sz, 3.04, 0.10, 0.14, coat)
    for (let i = 0; i < 6; i++) k.box(-1.44 + i * 0.44, 0.36, sz, 0.16, 0.145, 0.19, dark)
  }
  k.box(-0.26, 0.38, 0, 2.94, 0.09, 1.00, ebony)
  treadBars(part)
  // Chest at the front end
  k.box(1.48, 0.18, 0, 0.76, 0.52, 1.24, coat)
  k.box(1.50, 0.64, 0, 0.62, 0.12, 1.08, pale)
  // Posts, handrails and grips
  for (const sz of [-0.56, 0.56]) {
    k.box(1.38, 0.62, sz, 0.18, 1.58, 0.22, coat, 0.14)
    for (const y of [1.00, 1.36]) k.box(1.38 - (y - 1.35) * 0.141, y, sz, 0.225, 0.12, 0.26, dark, 0.14)
    k.box(0.84, 2.01, sz, 1.06, 0.14, 0.14, dark, 0.08)
    k.box(0.64, 2.00, sz, 0.38, 0.16, 0.18, pale, 0.08)
  }
  // Console: the cat's head turned to the room, with the display towards the runner
  k.box(1.40, 2.10, 0, 0.80, 0.68, 1.38, coat)
  animalFace(k, 'cat', 1.40, 2.45, 0.69, 0.80)
  animalEars(k, 'cat', 1.40, 2.78, 0.51, 0.80)
  k.box(1.40, 2.74, -0.02, 0.09, 0.08, 0.60, dark)
  k.box(1.06, 2.20, 0, 0.16, 0.44, 0.92, INK, 0.12)
  k.box(1.02, 2.27, 0, 0.14, 0.30, 0.76, cyan, 0.12)
  k.box(0.985, 2.36, -0.12, 0.12, 0.11, 0.38, yellow, 0.12)
  // Fish charm on the near handrail
  k.box(1.02, 1.80, 0.64, 0.05, 0.28, 0.03, brass)
  fishOnFront(k, 1.02, 1.74, 0.64, 0.42, accent)
  // Tail over the rear end, clear of the runner
  k.box(-1.72, 0.30, -0.42, 0.20, 0.50, 0.20, coat, 0.18)
  k.box(-1.78, 0.72, -0.42, 0.24, 0.24, 0.24, dark)
  k.box(-1.78, 0.90, -0.42, 0.20, 0.32, 0.20, coat)
  k.box(-1.76, 1.16, -0.42, 0.24, 0.20, 0.24, dark, -0.16)
  k.box(-1.70, 1.32, -0.42, 0.20, 0.30, 0.20, pale, -0.30)
}

function hcDogDumbbell(k: Kit, _lamp: Kit, part: FurniturePart) {
  // Chunky dog dumbbell rack (h=2.07; x=-1.93..1.95, z=-0.76..0.66), dumbbells as hcDumbbellRack
  const { coat, dark, pale, accent } = COATS.dog
  // Four legs on paws carry the trays
  for (const sx of [-1.70, 0.78]) {
    k.box(sx, 0.10, -0.60, 0.24, 1.42, 0.22, coat)
    k.box(sx, 0.10, 0.04, 0.24, 0.72, 0.22, coat)
    k.box(sx, 0.66, -0.28, 0.18, 0.18, 0.72, dark)
    for (const sz of [-0.58, 0.13]) pawFoot(k, sx, 0, sz, 0.32, 0.18, 0.36, pale)
  }
  k.box(-0.46, 0.58, -0.20, 2.62, 0.14, 0.74, dark, 0, 0.14)
  k.box(-0.46, 0.50, 0.17, 2.52, 0.17, 0.12, coat)
  k.box(-0.46, 1.24, -0.34, 2.62, 0.14, 0.64, dark, 0, 0.14)
  k.box(-0.46, 1.16, -0.02, 2.52, 0.17, 0.12, coat)
  for (const x of [-1.24, -0.46, 0.32]) bone(k, x, 0.585, 0.25, 0.42, 0.055, 0.06)
  for (const x of [-0.85, -0.07]) bone(k, x, 1.245, 0.07, 0.42, 0.055, 0.06)
  rackDumbbells(k, part)
  // Chest, collar and head on the right
  k.box(1.36, 0.14, -0.30, 0.82, 0.96, 0.78, coat)
  onFront(k, 1.36, 0.60, 0.09, 0.44, 0.72, 0.05, pale)
  for (const sx of [-0.22, 0.22]) pawFoot(k, 1.36 + sx, 0, 0.20, 0.34, 0.22, 0.46, pale)
  k.box(1.36, 1.06, -0.30, 0.74, 0.18, 0.74, accent)
  discOnFront(k, 1.36, 1.08, 0.07, 0.11, 0.07, gold)
  animalHead(k, 'dog', 1.34, 1.22, -0.24, 0.90)
  // Tail wagging on the left
  k.box(-1.74, 1.40, -0.60, 0.17, 0.44, 0.17, coat, 0.22)
  k.box(-1.79, 1.76, -0.60, 0.21, 0.28, 0.21, pale, 0.30)
  // Ball to fetch
  k.cyl(0.32, 0, 0.42, 0.13, 0.08, crimson, 0.19)
  k.cyl(0.32, 0.08, 0.42, 0.21, 0.18, crimson)
  k.cyl(0.32, 0.26, 0.42, 0.19, 0.08, crimson, 0.13)
  k.cyl(0.32, 0.14, 0.42, 0.236, 0.06, ivory)
}

function hcRabbitGarden(k: Kit) {
  // Chunky 3-tier planter with a rabbit holding on to a post (h=2.62; x=-0.95..0.95, z=-0.68..0.69)
  const { coat, dark, pale, accent } = COATS.rabbit
  // Four posts, front rail with a carrot sign
  for (const sx of [-0.82, 0.82]) {
    k.box(sx, 0, -0.60, 0.16, 2.60, 0.16, oakDark)
    k.box(sx, 0, 0.50, 0.16, 2.60, 0.16, oakDark)
    k.box(sx, 2.34, -0.05, 0.12, 0.14, 1.00, oak)
  }
  k.box(0, 2.32, 0.50, 1.90, 0.18, 0.12, oak)
  k.box(0, 2.36, -0.60, 1.52, 0.14, 0.12, oak)
  k.box(-0.10, 2.20, 0.54, 0.84, 0.42, 0.12, pale)
  carrotOnFront(k, -0.10, 2.41, 0.60, 0.62)
  // Shelves (tops at y=0.48, 1.18 and 1.80)
  k.box(0, 0.34, -0.04, 1.60, 0.14, 1.18, oak)
  k.box(0, 1.04, -0.30, 1.56, 0.14, 0.72, oak)
  k.box(0, 1.66, -0.42, 1.52, 0.14, 0.48, oak)
  // Raised bed with carrots
  const bed = (x: number, y: number, z: number, w: number, d: number, c: number) => {
    k.box(x, y, z, w, 0.26, d, c)
    k.box(x, y + 0.20, z, w - 0.12, 0.09, d - 0.12, walnut)
  }
  bed(-0.28, 0.48, 0.24, 0.84, 0.42, accent)
  for (const dx of [-0.26, 0, 0.26]) carrot(k, -0.28 + dx, 0.55, 0.24, 0.46, 0.10)
  bed(0.32, 1.18, -0.24, 0.78, 0.42, mint)
  for (const dx of [-0.22, 0.04, 0.26]) carrot(k, 0.32 + dx, 1.20, -0.24, 0.42, 0.09)
  // Succulents
  succulentPot(k, -0.50, 0.48, -0.34, terracotta, 0)
  succulentPot(k, 0.02, 0.48, -0.36, cream, 3)
  succulentPot(k, -0.46, 1.18, -0.24, pink, 0)
  succulentPot(k, -0.46, 1.80, -0.40, yellow, 2)
  succulentPot(k, 0.02, 1.80, -0.40, accent, 0)
  succulentPot(k, 0.48, 1.80, -0.40, sky, 1)
  // Rabbit sitting on the bottom shelf with its arms round the right post
  k.box(0.42, 0.48, 0.34, 0.46, 0.66, 0.36, coat)
  onFront(k, 0.42, 0.78, 0.52, 0.28, 0.42, 0.03, pale)
  for (const dx of [-0.12, 0.12]) k.box(0.42 + dx, 0.48, 0.50, 0.18, 0.13, 0.30, pale)
  animalHead(k, 'rabbit', 0.38, 1.12, 0.36, 0.58)
  k.box(0.74, 0.86, 0.60, 0.42, 0.15, 0.17, coat)
  k.box(0.72, 0.66, 0.38, 0.30, 0.15, 0.15, coat)
  k.cyl(0.42, 0.52, 0.12, 0.13, 0.22, dark)
}
// =============================================================================
// Fruit theme — shared pieces
// =============================================================================

// Upright wedge of watermelon standing on a surface at y: w wide, 0.9 w high and d deep, its cut side to +Z.
function melonWedge(k: Kit, x: number, y: number, z: number, w: number, d: number) {
  const { skin, flesh, pale } = FRUITS.melon
  k.box(x, y, z, w, w * 0.15, d, skin)
  k.box(x, y + w * 0.13, z, w * 0.90, w * 0.12, d - 0.05, pale)
  for (const [v, share, h] of [[0.24, 0.76, 0.18], [0.42, 0.56, 0.18], [0.60, 0.36, 0.18], [0.78, 0.18, 0.12]]) {
    k.box(x, y + w * v, z, w * share, w * h, d - 0.10, flesh)
  }
  for (const [u, v] of [[-0.24, 0.33], [0, 0.36], [0.24, 0.33], [-0.12, 0.53], [0.12, 0.53]]) {
    onFront(k, x + w * u, y + w * v, z + d / 2 - 0.05, w * 0.065, w * 0.11, 0.026, SEED)
  }
}

// roundStool with a slice of fruit for a seat. Its top stays at seatY + 0.16.
function sliceStool(k: Kit, x: number, z: number, seatY: number, r: number, legs: number, fruit: 'lemon' | 'melon', ringY: number) {
  stoolLegs(k, x, z, seatY, r, legs, ringY)
  const top = seatY + 0.16 - (fruit === 'lemon' ? 0.078 : 0.104)
  k.cyl(x, seatY, z, r, top - seatY, FRUITS[fruit].dark)
  if (fruit === 'lemon') lemonSliceOn(k, 'top', x, top, z, (r - 0.04) * 2)
  else melonRoundOn(k, 'top', x, top, z, (r - 0.04) * 2)
}

// Peach blossom on a cushion with its top at y, 0.04 proud and r across the petals' middles.
function cushionBlossom(k: Kit, x: number, y: number, z: number, r: number) {
  for (let i = 0; i < 5; i++) {
    const a = (i * PI * 2) / 5
    k.cyl(x + sin(a) * r, y - 0.03, z - cos(a) * r, r * 0.57, 0.05, BLOSSOM)
  }
  k.cyl(x, y - 0.03, z, r * 0.52, 0.07, BLOSSOM_HEART)
}

// Upright peach board: a round back with a stalk that carries the leaves, d deep, its front at z.
function peachBoard(k: Kit, x: number, y: number, z: number, s: number, d: number) {
  cylZ(k, x, y, z - d / 2, s * 0.5 + 0.03, d, FRUITS.peach.dark)
  k.box(x, y + s * 0.40, z - d / 2, s * 0.14, s * 0.30, d - 0.04, STEM)
  peachOn(k, 'front', x, y, z, s)
}

// Rail between the back posts of chairSeat, for a back in the shape of a fruit.
function chairRail(k: Kit, cx: number, c: number) {
  k.box(cx, 1.00, 0.82, 0.70, 0.16, 0.06, c)
}

// =============================================================================
// Fruit theme — Study
// =============================================================================

function sdPeachDesk(k: Kit, lamp: Kit) {
  // Chunky peach desk with a lower lamp cabinet (top y=1.70, frame y=2.48; x=-1.92..1.94, z=-0.86..0.98)
  const { skin, dark, pale, accent } = FRUITS.peach
  k.box(-0.47, 1.54, -0.32, 2.90, 0.16, 1.08, skin)
  k.box(-0.47, 1.40, -0.31, 2.76, 0.16, 1.02, dark)
  k.box(-0.42, 0.62, -0.73, 2.60, 0.84, 0.10, accent)
  for (const sz of [-0.64, 0.02]) {
    k.box(-1.68, 0.12, sz, 0.24, 1.32, 0.24, pale)
    k.box(-1.68, 0, sz, 0.32, 0.16, 0.32, dark)
  }
  // Cabinet on the right: two drawers with a blossom for a knob
  k.box(0.92, 0, -0.32, 0.16, 1.44, 0.92, accent)
  k.box(1.44, 0, -0.34, 0.84, 0.16, 0.84, dark)
  k.box(1.44, 0.14, -0.32, 0.94, 1.08, 0.96, skin)
  for (const y of [0.18, 0.70]) {
    k.box(1.44, y, 0.17, 0.78, 0.49, 0.10, pale)
    blossomOn(k, 'front', 1.44, y + 0.245, 0.22, 0.5)
  }
  k.box(1.44, 1.20, -0.32, 1.00, 0.12, 1.04, pale)
  // Lamp: a glowing peach in a cup of leaves, its crease and sprig unlit
  k.cyl(1.44, 1.32, -0.34, 0.27, 0.08, STEM, 0.23)
  k.cyl(1.44, 1.38, -0.34, 0.16, 0.14, LEAF_DARK, 0.29)
  for (const side of [-1, 1]) k.box(1.44 + side * 0.29, 1.47, -0.30, 0.28, 0.08, 0.24, LEAF, side * 0.5)
  peachBall(lamp, 1.44, 1.46, -0.34, 0.36, false)
  k.box(1.44, 1.58, 0.01, 0.08, 0.335, 0.10, dark)
  sprig(k, 1.44, 2.04, -0.34, 0.44)
  // Pin board with a big peach between two notes
  k.box(-0.46, 1.66, -0.76, 1.92, 0.76, 0.12, accent)
  k.box(-0.46, 2.38, -0.75, 2.02, 0.10, 0.18, dark)
  peachOn(k, 'front', -0.46, 1.98, -0.70, 0.56)
  onFront(k, -1.10, 2.04, -0.70, 0.36, 0.42, 0.03, ivory, 0.06)
  for (const y of [1.96, 2.08]) onFront(k, -1.10, y, -0.67, 0.22, 0.045, 0.026, dark, 0.06)
  onFront(k, 0.18, 2.03, -0.70, 0.36, 0.36, 0.03, yellow, -0.06)
  onFront(k, 0.18, 2.03, -0.67, 0.16, 0.16, 0.026, LEAF, PI / 4)
  // Open book with a peach on its page, cup of pencils, two books under a peach
  k.box(-0.30, 1.70, -0.14, 1.02, 0.06, 0.60, LEAF_DARK)
  for (const sx of [-0.54, -0.06]) k.box(sx, 1.73, -0.14, 0.46, 0.08, 0.52, ivory)
  for (const z of [-0.28, -0.16, -0.04]) k.box(-0.54, 1.79, z, 0.30, 0.045, 0.045, dark)
  k.cyl(-0.06, 1.78, -0.12, 0.12, 0.056, skin)
  k.box(0.02, 1.78, -0.26, 0.18, 0.08, 0.08, LEAF)
  k.cyl(0.62, 1.70, -0.48, 0.17, 0.32, dark)
  k.cyl(0.57, 1.94, -0.50, 0.042, 0.32, LEAF, 0.042, 0.14)
  k.cyl(0.68, 1.94, -0.46, 0.042, 0.36, yellow, 0.042, -0.12)
  k.box(-1.50, 1.70, -0.34, 0.66, 0.13, 0.50, LEAF)
  k.box(-1.48, 1.83, -0.34, 0.58, 0.12, 0.42, cream)
  peachBall(k, -1.48, 1.95, -0.34, 0.22)
  // Chair with a peach for a back
  const cx = -0.42
  chairSeat(k, cx, STEM, skin, pale)
  chairRail(k, cx, skin)
  peachBoard(k, cx, 1.50, 0.89, 0.78, 0.15)
}

function sdLemonDesk(k: Kit, lamp: Kit) {
  // Chunky lemon desk (top y=1.70, lamp leaves y=2.74; x=-1.94..1.94, z=-0.86..0.97)
  const { skin, dark, pale, accent } = FRUITS.lemon
  k.box(0, 1.58, -0.33, 3.80, 0.12, 1.06, pale)
  k.box(0, 1.44, -0.30, 3.88, 0.16, 1.08, skin)
  k.box(0.46, 0.62, -0.72, 2.40, 0.84, 0.10, accent)
  // Left cabinet: each drawer is a slice with its knob in the middle
  k.box(-1.18, 0, -0.34, 0.98, 0.16, 0.80, dark)
  k.box(-1.18, 0.14, -0.32, 1.12, 1.34, 0.94, skin)
  for (const y of [0.22, 0.82]) {
    k.box(-1.18, y, 0.18, 0.94, 0.56, 0.10, accent)
    lemonSliceOn(k, 'front', -1.18, y + 0.28, 0.23, 0.52)
    cylZ(k, -1.18, y + 0.28, 0.33, 0.055, 0.10, STEM)
  }
  // Two branches with leaves for legs
  k.box(1.62, 0, -0.32, 0.32, 0.15, 1.00, dark)
  for (const sz of [-0.66, 0.02]) k.cyl(1.62, 0.12, sz, 0.13, 1.36, STEM)
  k.box(1.78, 0.98, 0.04, 0.34, 0.09, 0.22, LEAF, 0.45)
  k.box(1.45, 0.64, 0.04, 0.34, 0.09, 0.22, LEAF_DARK, -0.45)
  // Lamp: a glowing slice held between two leaves, its segments unlit
  k.box(1.36, 1.70, -0.42, 0.72, 0.09, 0.46, STEM)
  cylZ(lamp, 1.36, 2.11, -0.42, 0.42, 0.16, skin)
  cylZ(lamp, 1.36, 2.11, -0.42, 0.36, 0.22, warmGlow)
  for (let i = 0; i < 8; i++) {
    const a = (i * PI) / 4 + PI / 8
    onFront(k, 1.36 + cos(a) * 0.21, 2.11 + sin(a) * 0.21, -0.31, 0.19, 0.09, 0.03, i % 2 ? dark : skin, a)
  }
  for (const side of [-1, 1]) k.box(1.36 + side * 0.17, 1.77, -0.25, 0.32, 0.10, side < 0 ? 0.08 : 0.16, side < 0 ? LEAF : LEAF_DARK, side * 0.35)
  sprig(k, 1.36, 2.52, -0.42, 0.42)
  // Open notebook, pencil cup and a glass of lemonade
  k.box(0.12, 1.70, -0.14, 1.02, 0.06, 0.60, LEAF_DARK)
  for (const sx of [-0.12, 0.36]) k.box(sx, 1.73, -0.14, 0.46, 0.08, 0.52, ivory)
  for (const z of [-0.28, -0.16, -0.04]) k.box(-0.12, 1.79, z, 0.30, 0.045, 0.045, slate)
  k.cyl(0.36, 1.78, -0.14, 0.15, 0.056, skin)
  k.cyl(0.36, 1.78, -0.14, 0.11, 0.078, pale)
  k.cyl(-0.62, 1.70, -0.50, 0.17, 0.34, accent)
  k.cyl(-0.67, 1.94, -0.52, 0.042, 0.34, coral, 0.042, 0.14)
  k.cyl(-0.56, 1.94, -0.48, 0.042, 0.38, sky, 0.042, -0.12)
  k.cyl(0.78, 1.70, -0.56, 0.12, 0.32, FRUITS.lemon.flesh, 0.15)
  k.cyl(0.74, 1.90, -0.56, 0.035, 0.32, coral, 0.035, 0.18)
  cylZ(k, 0.90, 2.04, -0.56, 0.12, 0.06, dark)
  cylZ(k, 0.90, 2.04, -0.56, 0.085, 0.11, pale)
  // Books under a lemon
  k.box(-1.38, 1.70, -0.42, 0.70, 0.13, 0.52, LEAF_DARK)
  k.box(-1.36, 1.83, -0.42, 0.62, 0.12, 0.44, cream)
  lemonBall(k, -1.36, 1.95, -0.42, 0.20)
  // Chair with a slice for a back
  const cx = 0.20
  chairSeat(k, cx, STEM, skin, accent)
  chairRail(k, cx, dark)
  cylZ(k, cx, 1.50, 0.815, 0.44, 0.15, dark)
  lemonSliceOn(k, 'front', cx, 1.50, 0.89, 0.82)
  for (const side of [-1, 1]) k.box(cx + side * 0.17, 1.985, 0.81, 0.36, 0.10, side < 0 ? 0.20 : 0.24, side < 0 ? LEAF_DARK : LEAF, side * 0.4)
}

function sdMelonDesk(k: Kit) {
  // Chunky watermelon desk (top y=1.70, books y=2.20; x=-1.94..1.94, z=-0.86..0.96)
  const { skin, dark, flesh, pale } = FRUITS.melon
  k.box(0, 1.58, -0.33, 3.80, 0.12, 1.06, pale)
  k.box(0, 1.44, -0.30, 3.88, 0.16, 1.08, skin)
  for (let i = -4; i <= 4; i++) onFront(k, i * 0.42, 1.52, 0.24, 0.20, 0.12, 0.026, dark)
  // Side panels of striped rind
  for (const side of [-1, 1]) {
    k.box(side * 1.76, 0, -0.32, 0.20, 1.46, 0.98, skin)
    rindStripesOn(k, side < 0 ? 'left' : 'right', side * 1.86, 0.73, -0.32, 0.92, 1.28, 3)
  }
  k.box(0, 0.62, -0.72, 3.36, 0.84, 0.10, dark)
  // Two drawers of red flesh
  k.box(1.12, 0.74, -0.34, 1.10, 0.72, 0.90, pale)
  for (const y of [0.79, 1.12]) {
    k.box(1.12, y, 0.14, 0.96, 0.29, 0.10, flesh)
    k.box(1.12, y + 0.10, 0.22, 0.32, 0.09, 0.10, skin)
    for (const u of [-0.38, -0.25, 0.25, 0.38]) onFront(k, 1.12 + u, y + (u * u > 0.1 ? 0.18 : 0.11), 0.19, 0.055, 0.10, 0.026, SEED)
  }
  // Desk mat: half a slice with its cut edge towards the chair. Every layer is made of strips.
  const mx = -0.10
  const layers: ReadonlyArray<readonly [number, number]> = [[0.64, skin], [0.57, pale], [0.49, flesh]]
  layers.forEach(([r, c], n) => {
    for (let i = 0; i < 5; i++) {
      const u = (i + 0.5) / 5
      k.box(mx, 1.68, 0.14 - n * 0.02 - u * r, 2 * r * Math.sqrt(1 - u * u), 0.042 + n * 0.022, r / 5, c)
    }
  })
  for (const [x, z, a] of [[-0.32, -0.04, 0.5], [-0.12, -0.02, 0.1], [0.12, -0.03, -0.3], [0.32, -0.05, -0.6], [-0.18, -0.20, 0.3], [0.16, -0.21, -0.4], [0, -0.30, 0]]) {
    k.box(mx + x, 1.74, z, 0.055, 0.05, 0.11, SEED, 0, 0, a)
  }
  // Books between two wedges
  melonWedge(k, -1.60, 1.70, -0.68, 0.48, 0.28)
  bookRow(k, -1.36, 1.70, -0.67, 0.32, [[0.17, 0.46, royal], [0.16, 0.40, yellow], [0.18, 0.50, coral], [0.16, 0.44, teal]])
  melonWedge(k, -0.44, 1.70, -0.68, 0.48, 0.28)
  // Watermelon, pencil cup and a notebook
  melonBall(k, 1.46, 1.70, -0.44, 0.28)
  k.cyl(0.84, 1.70, -0.60, 0.16, 0.34, flesh)
  k.cyl(0.84, 1.68, -0.60, 0.185, 0.12, skin)
  k.cyl(0.79, 1.94, -0.62, 0.042, 0.34, yellow, 0.042, 0.14)
  k.cyl(0.90, 1.94, -0.58, 0.042, 0.30, sky, 0.042, -0.14)
  k.box(1.00, 1.70, -0.06, 0.60, 0.08, 0.42, dark)
  k.box(1.02, 1.76, -0.06, 0.52, 0.06, 0.34, ivory)
  cylX(k, 1.02, 1.85, -0.06, 0.04, 0.44, coral)
  // Chair with a wedge for a back and a seat of flesh
  const cx = -0.10
  chairSeat(k, cx, dark, skin, flesh)
  for (const [x, z] of [[-0.24, 0.40], [0.02, 0.36], [0.25, 0.44], [-0.12, 0.58], [0.14, 0.60]]) k.box(cx + x, 0.97, z, 0.06, 0.06, 0.11, SEED)
  melonWedge(k, cx, 1.065, 0.80, 0.92, 0.23)
}

function sbPeachShelf(k: Kit) {
  // Chunky peach bookshelf (h=3.77; x=-0.99..0.99, z=-0.84..0.57)
  const { skin, dark, pale, accent } = FRUITS.peach
  k.box(0, 0, -0.14, 1.68, 0.18, 1.26, dark)
  for (const side of [-1, 1]) {
    k.box(side * 0.80, 0.16, -0.15, 0.16, 2.22, 1.36, skin)
    peachOn(k, side < 0 ? 'left' : 'right', side * 0.88, 1.26, -0.15, 0.72)
  }
  k.box(0, 0.16, -0.75, 1.50, 2.20, 0.10, accent)
  for (const top of [0.30, 0.98, 1.66]) k.box(0, top - 0.14, -0.16, 1.50, 0.14, 1.24, pale)
  // Books held by peaches
  bookRow(k, -0.69, 0.30, -0.22, 0.70, [[0.22, 0.46, royal], [0.20, 0.40, yellow], [0.22, 0.48, teal], [0.20, 0.42, coral]])
  peachBall(k, 0.44, 0.30, 0.02, 0.22)
  peachBall(k, -0.45, 0.98, 0.02, 0.22)
  bookRow(k, -0.18, 0.98, -0.22, 0.70, [[0.21, 0.44, LEAF_DARK], [0.22, 0.50, cream], [0.20, 0.42, plum], [0.21, 0.48, coral]])
  bookRow(k, -0.69, 1.66, -0.22, 0.70, [[0.22, 0.48, mustard], [0.20, 0.44, sky], [0.22, 0.52, burgundy], [0.20, 0.46, mint]])
  // Vase with a blossoming twig
  k.cyl(0.44, 1.66, 0.02, 0.13, 0.20, white, 0.17)
  k.box(0.44, 1.84, 0.02, 0.06, 0.36, 0.06, STEM, -0.12)
  for (const [x, y, z] of [[0.36, 1.98, 0.045], [0.52, 2.02, 0.02], [0.46, 2.12, -0.005]]) k.box(x, y, z, 0.15, 0.13, 0.15, BLOSSOM)
  // Big peach on the top board, with leaves at the corners
  k.box(0, 2.32, -0.13, 1.80, 0.16, 1.44, dark)
  peachBoard(k, 0, 3.02, 0.09, 1.12, 0.38)
  for (const side of [-1, 1]) k.box(side * 0.62, 2.50, 0.34, 0.46, 0.11, 0.28, side < 0 ? LEAF_DARK : LEAF, side * 0.26)
}

function sbLemonBookcase(k: Kit) {
  // Chunky 3-tier lemon bookcase (h=3.80; x=-1.98..1.98, z=-0.86..0.39)
  const { skin, dark, pale, accent } = FRUITS.lemon
  k.box(0, 0, -0.28, 3.60, 0.18, 1.08, dark)
  for (const side of [-1, 1]) {
    k.box(side * 1.80, 0.16, -0.28, 0.20, 2.46, 1.12, skin)
    for (const y of [0.80, 1.86]) lemonSliceOn(k, side < 0 ? 'left' : 'right', side * 1.90, y, -0.28, 0.80)
  }
  k.box(0, 0.16, -0.75, 3.50, 2.44, 0.10, accent)
  // Three shelves (tops at y=0.30, 1.10 and 1.90, 0.66 clear each)
  for (const top of [0.30, 1.10, 1.90]) k.box(0, top - 0.14, -0.27, 3.50, 0.14, 1.02, pale)
  // Crossbeam with a cornice of leaves
  k.box(0, 2.56, -0.27, 3.86, 0.24, 1.18, skin)
  for (let i = 0; i < 9; i++) {
    onFront(k, -1.60 + i * 0.40, 2.68, 0.32, 0.48, 0.19, i % 2 ? 0.065 : 0.035, i % 2 ? LEAF_DARK : LEAF, i % 2 ? -0.42 : 0.42)
  }
  // Big slice on top between two lemons and their leaves
  cylZ(k, 0, 3.26, -0.22, 0.54, 0.30, dark)
  lemonSliceOn(k, 'front', 0, 3.26, -0.07, 1.02)
  for (const side of [-1, 1]) {
    k.box(side * 0.68, 2.90, -0.20, 0.52, 0.12, 0.30, side < 0 ? LEAF : LEAF_DARK, side * 0.42)
    lemonBall(k, side * 1.36, 2.80, -0.20, 0.25)
  }
  // Bottom tier: books and a basket of lemons
  bookRow(k, -1.64, 0.30, -0.32, 0.72, [
    [0.28, 0.50, royal], [0.26, 0.44, coral], [0.30, 0.54, LEAF_DARK], [0.26, 0.46, cream], [0.28, 0.52, teal],
  ])
  k.box(0.42, 0.30, -0.14, 1.02, 0.24, 0.64, beech)
  k.box(0.42, 0.40, -0.14, 1.06, 0.08, 0.68, oakDark)
  lemonBall(k, 0.18, 0.48, -0.02, 0.17)
  lemonBall(k, 0.66, 0.48, -0.10, 0.17)
  lemonBall(k, 0.42, 0.52, -0.30, 0.17, false)
  bookRow(k, 1.08, 0.30, -0.32, 0.72, [[0.28, 0.50, plum], [0.28, 0.44, mustard]])
  // Middle tier: a lemon on a stand between two rows of books
  bookRow(k, -1.64, 1.10, -0.32, 0.72, [[0.28, 0.52, teal], [0.30, 0.46, burgundy], [0.28, 0.54, navy]])
  k.cyl(-0.32, 1.10, -0.16, 0.26, 0.08, STEM, 0.20)
  lemonBall(k, -0.32, 1.18, -0.16, 0.22)
  bookRow(k, 0.10, 1.10, -0.32, 0.72, [
    [0.28, 0.46, sky], [0.30, 0.54, coral], [0.28, 0.50, emerald], [0.30, 0.44, cream], [0.32, 0.52, royal],
  ])
  // Top tier: books around a framed slice
  bookRow(k, -1.64, 1.90, -0.32, 0.72, [[0.30, 0.48, terracotta], [0.28, 0.54, LEAF], [0.26, 0.44, navy], [0.30, 0.52, sage]])
  k.box(0, 1.90, -0.30, 0.74, 0.62, 0.12, STEM)
  k.box(0, 1.95, -0.26, 0.62, 0.52, 0.10, white)
  lemonSliceOn(k, 'front', 0, 2.21, -0.21, 0.5)
  bookRow(k, 0.50, 1.90, -0.32, 0.72, [[0.28, 0.52, coral], [0.30, 0.46, lavender], [0.26, 0.54, teal], [0.28, 0.48, burgundy]])
}

function sbMelonBookcase(k: Kit) {
  // Chunky bookcase in the shape of a wedge of watermelon (h=3.28; x=-1.86..1.86, z=-0.81..0.34)
  const { skin, flesh, pale } = FRUITS.melon
  // Rind and pith for a base
  k.box(0, 0, -0.26, 3.60, 0.30, 1.08, skin)
  rindStripesOn(k, 'front', 0, 0.15, 0.28, 3.50, 0.28, 8)
  for (const side of [-1, 1]) rindStripesOn(k, side < 0 ? 'left' : 'right', side * 1.80, 0.15, -0.26, 1.02, 0.28, 3)
  k.box(0, 0.28, -0.26, 3.52, 0.10, 1.04, pale)
  // Sides, back and stepped top of red flesh
  for (const side of [-1, 1]) {
    k.box(side * 1.62, 0.34, -0.26, 0.18, 1.86, 1.00, flesh)
    seedsOn(k, side < 0 ? 'left' : 'right', side * 1.71, 1.26, -0.26, 0.90, 1.70, 6, 0.15)
  }
  k.box(0, 0.34, -0.69, 3.14, 1.86, 0.10, flesh)
  for (const [w, y, h, d] of [[3.48, 2.16, 0.30, 1.10], [2.62, 2.44, 0.30, 1.05], [1.72, 2.72, 0.30, 1.00], [0.84, 3.00, 0.28, 0.95]]) {
    k.box(0, y, -0.26, w, h, d, flesh)
  }
  for (const [x, y, front] of [
    [-1.40, 2.31, 0.29], [-0.70, 2.33, 0.29], [0, 2.31, 0.29], [0.70, 2.33, 0.29], [1.40, 2.31, 0.29],
    [-0.95, 2.60, 0.265], [-0.32, 2.62, 0.265], [0.32, 2.62, 0.265], [0.95, 2.60, 0.265], [-0.46, 2.87, 0.24], [0.46, 2.87, 0.24], [0, 3.10, 0.215],
  ]) onFront(k, x, y, front, 0.09, 0.16, 0.03, SEED)
  // Two shelves (tiers from y=0.38, 1.00 and 1.62)
  for (const top of [1.00, 1.62]) k.box(0, top - 0.14, -0.25, 3.14, 0.14, 0.94, pale)
  // Seeds on the back where the books leave it open
  for (const [x, y] of [[0.10, 0.70], [0.32, 0.58], [0.54, 0.72], [-0.78, 1.32], [-0.56, 1.22], [0.30, 2.00], [0.52, 1.90], [0.74, 2.02]]) {
    onFront(k, x, y, -0.64, 0.08, 0.14, 0.03, SEED)
  }
  bookRow(k, -1.46, 0.38, -0.26, 0.68, [
    [0.28, 0.42, royal], [0.30, 0.46, yellow], [0.26, 0.38, teal], [0.30, 0.44, cream], [0.26, 0.40, LEAF_DARK],
  ])
  k.box(0.36, 0.38, -0.24, 0.62, 0.11, 0.48, navy)
  bookRow(k, 0.74, 0.38, -0.26, 0.68, [[0.24, 0.40, plum], [0.26, 0.46, mint], [0.24, 0.42, mustard]])
  // A wedge, and a watermelon on the top tier
  bookRow(k, -1.46, 1.00, -0.26, 0.68, [[0.26, 0.42, emerald], [0.26, 0.46, cream]])
  melonWedge(k, -0.36, 1.00, -0.06, 0.48, 0.30)
  bookRow(k, 0.06, 1.00, -0.26, 0.68, [
    [0.28, 0.42, sky], [0.26, 0.46, yellow], [0.30, 0.38, cream], [0.28, 0.44, royal], [0.28, 0.40, teal],
  ])
  bookRow(k, -1.46, 1.62, -0.26, 0.68, [
    [0.28, 0.42, yellow], [0.26, 0.46, mint], [0.30, 0.40, navy], [0.28, 0.44, cream], [0.28, 0.46, lavender],
  ])
  melonBall(k, 0.52, 1.62, -0.14, 0.22)
  bookRow(k, 0.92, 1.62, -0.26, 0.68, [[0.28, 0.46, LEAF_DARK], [0.28, 0.42, sky]])
  // Vine on the steps
  sprig(k, 0, 3.28, -0.26, 0.62)
  melonBall(k, 1.52, 2.46, -0.20, 0.20)
  for (const [x, y, side] of [[-1.52, 2.50, 1], [-1.08, 2.78, 1], [1.08, 2.78, -1]]) {
    k.box(x, y, -0.06, 0.40, 0.11, 0.26, side > 0 ? LEAF : LEAF_DARK, side * 0.3)
  }
}

// =============================================================================
// Fruit theme — Hobby
// =============================================================================

function hmPeachPiano(k: Kit, _lamp: Kit, part: FurniturePart) {
  // Chunky peach upright piano (h=3.67; x=-1.93..1.93, z=-0.86..0.96), played like hmUprightPiano
  const { skin, dark, pale, accent } = FRUITS.peach
  k.box(0, 0, -0.50, 3.72, 0.16, 0.72, dark)
  k.box(0, 0.16, -0.52, 3.60, 1.12, 0.66, skin)
  // Pale lower panel with a blossom either side of the pedals
  k.box(0, 0.30, -0.18, 3.12, 0.80, 0.10, pale)
  for (const sx of [-1.00, 1.00]) blossomOn(k, 'front', sx, 0.70, -0.13, 0.62)
  for (const px of [-0.26, 0, 0.26]) k.box(px, 0.10, -0.06, 0.12, 0.08, 0.24, brass)
  for (const sx of [-1.62, 1.62]) {
    k.box(sx, 0.10, 0.04, 0.22, 1.18, 0.22, skin)
    k.cyl(sx, 0, 0.04, 0.17, 0.15, STEM)
  }
  // Keybed + cheek blocks
  k.box(0, 1.26, -0.18, 3.72, 0.18, 0.80, dark)
  for (const sx of [-1.72, 1.72]) k.box(sx, 1.44, -0.02, 0.26, 0.28, 0.44, pale)
  pianoKeys(k)
  // Upper case with a peach on either side, panel with blossoms, and the lid
  k.box(0, 1.44, -0.52, 3.64, 0.96, 0.68, skin)
  for (const side of [-1, 1]) peachOn(k, side < 0 ? 'left' : 'right', side * 1.82, 1.90, -0.52, 0.62)
  k.box(0, 1.58, -0.18, 3.28, 0.70, 0.08, accent)
  for (const sx of [-1.28, 1.28]) blossomOn(k, 'front', sx, 1.93, -0.14, 0.56)
  k.box(0, 2.40, -0.50, 3.78, 0.14, 0.72, dark)
  // Music rail & open sheet music
  k.box(0, 1.66, -0.10, 1.24, 0.09, 0.14, STEM)
  for (const side of [-1, 1]) {
    k.box(side * 0.265, 1.73, -0.12, 0.51, 0.58, 0.09, ivory)
    for (const y of [1.90, 2.04, 2.18]) onFront(k, side * 0.265, y, -0.075, 0.34, 0.045, 0.026, y === 2.04 ? dark : charcoal)
  }
  // Big peach behind the lid, which leaves room for the player's head
  peachBoard(k, 0, 3.02, -0.56, 1.0, 0.28)
  for (const side of [-1, 1]) k.box(side * 0.66, 2.62, -0.56, 0.50, 0.11, 0.30, side < 0 ? LEAF_DARK : LEAF, side * 0.36)
  // Peach on the right, blossoming twig in a vase on the left
  peachBall(k, 1.38, 2.54, -0.48, 0.24)
  k.cyl(-1.40, 2.54, -0.48, 0.13, 0.24, white, 0.19)
  k.box(-1.40, 2.74, -0.48, 0.07, 0.56, 0.07, STEM, 0.12)
  k.box(-1.30, 2.94, -0.48, 0.06, 0.32, 0.06, STEM, -0.7)
  for (const [x, y, z] of [[-1.44, 3.26, -0.48], [-1.51, 3.02, -0.45], [-1.18, 3.10, -0.50], [-1.34, 2.90, -0.40]]) {
    k.box(x, y, z, 0.17, 0.15, 0.17, BLOSSOM)
  }
  // Bench with blossoms on its cushion (seat top y=1.00; z=0.40..0.94)
  const bench = part('bench', 0, 0, 0.67, PARKED)
  for (const sx of [-0.70, 0.70]) {
    for (const sz of [0.48, 0.86]) bench.box(sx, 0, sz, 0.16, 0.76, 0.16, skin)
  }
  bench.box(0, 0.72, 0.67, 1.64, 0.14, 0.54, skin)
  bench.box(0, 0.84, 0.67, 1.58, 0.13, 0.50, pale)
  for (const sx of [-0.50, 0, 0.50]) cushionBlossom(bench, sx, 0.97, 0.67, 0.125)
}

function hmLemonEasel(k: Kit, _lamp: Kit, part: FurniturePart) {
  // Chunky lemon easel (h=3.24; x=-0.90..0.92, z=-0.82..0.84), canvas and stool as hmArtEasel
  const { skin, dark, pale, accent } = FRUITS.lemon
  // Branches for legs, with leaves
  for (const side of [-1, 1]) {
    k.box(-0.18 + side * 0.28, 0, 0.06, 0.16, 2.70, 0.16, STEM, side * 0.17, -0.10)
    k.box(-0.18 + side * 0.60, 0.62, 0.16, 0.32, 0.09, 0.20, side < 0 ? LEAF : LEAF_DARK, side * 0.45)
  }
  k.box(-0.18, 0, -0.46, 0.15, 2.62, 0.15, STEM, 0, 0.22)
  k.box(-0.18, 0.56, 0.10, 0.92, 0.13, 0.12, dark)
  // Ledge and canvas (tilt=-0.12)
  const tilt = -0.12
  k.box(-0.18, 1.24, 0.14, 1.28, 0.14, 0.26, dark)
  k.box(-0.18, 1.38, 0.04, 1.26, 1.22, 0.14, skin, 0, tilt)
  k.box(-0.18, 1.46, 0.09, 1.08, 1.06, 0.08, mint, 0, tilt)
  // Still life: a jug of lemonade, a lemon and a slice on a blue cloth. The thick paint stays on the right, clear of
  // the brush strokes.
  const paint = tiltedPixels(k, -0.18, 1.99, 0.09, 0.04, tilt)
  paint(0, -0.38, 1.04, 0.28, 0.03, royal)
  paint(-0.26, -0.03, 0.28, 0.42, 0.03, white)
  paint(-0.26, 0.24, 0.20, 0.10, 0.03, sky)
  paint(-0.05, -0.02, 0.10, 0.26, 0.03, sky)
  paint(0.29, -0.11, 0.42, 0.10, 0.03, dark)
  paint(0.29, -0.11, 0.33, 0.21, 0.055, skin)
  paint(0.29, -0.11, 0.22, 0.27, 0.08, skin)
  paint(0.25, -0.04, 0.09, 0.05, 0.106, pale)
  paint(0.35, 0.10, 0.20, 0.09, 0.03, leaf, 0.5)
  for (const a of [0, PI / 4]) paint(0.30, -0.39, 0.215, 0.215, a ? 0.08 : 0.055, skin, a)
  for (const a of [0, PI / 4]) paint(0.30, -0.39, 0.15, 0.15, a ? 0.132 : 0.106, pale, a)
  paint(0.30, -0.39, 0.10, 0.10, 0.158, skin, PI / 4)
  paint(0.36, 0.38, 0.20, 0.20, 0.03, yellow)
  // Clamp with a slice and two leaves on top of the canvas
  k.box(-0.18, 2.54, -0.02, 0.30, 0.16, 0.26, STEM)
  cylZ(k, -0.18, 2.90, -0.10, 0.34, 0.16, dark)
  lemonSliceOn(k, 'front', -0.18, 2.90, -0.02, 0.62)
  for (const side of [-1, 1]) k.box(-0.18 + side * 0.42, 2.66, -0.08, 0.44, 0.11, 0.24, side < 0 ? LEAF_DARK : LEAF, side * 0.40)
  // Two lemons at the foot
  lemonBall(k, -0.58, 0, 0.50, 0.20)
  lemonBall(k, -0.24, 0, 0.16, 0.17, false)
  // Stool (seat top y=0.98) with palette and brushes
  roundStool(k, 0.60, 0.54, 0.82, 0.30, STEM, accent, 0.36)
  easelTools(k, part)
}

function hmMelonPottery(k: Kit, _lamp: Kit, part: FurniturePart) {
  // Chunky watermelon pottery wheel (clay top y=2.00; x=-0.76..0.97, z=-0.86..0.92), worked like hmPotteryWheel
  const { skin, dark, flesh, pale } = FRUITS.melon
  const x = -0.18, z = -0.28
  // Half a watermelon, narrow at the foot to leave room for the potter's feet, its cut side up
  k.cyl(x, 0, z, 0.36, 0.12, STEM, 0.32)
  k.cyl(x, 0.08, z, 0.26, 0.58, skin, 0.42)
  for (let i = 0; i < 5; i++) {
    const a = ((i + 0.5) * PI * 2) / 5
    k.box(x + sin(a) * 0.32, 0.12, z + cos(a) * 0.32, 0.15, 0.50, 0.10, dark, 0, 0.29, a)
  }
  k.cyl(x, 0.64, z, 0.42, 0.20, skin, 0.54)
  melonDrum(k, x, 0.82, z, 0.545, 0.26)
  k.cyl(x, 1.05, z, 0.575, 0.18, pale)
  k.cyl(x, 1.10, z, 0.51, 0.155, flesh)
  for (let i = 0; i < 9; i++) {
    const a = (i * PI * 2) / 9
    k.box(x + sin(a) * 0.47, 1.22, z + cos(a) * 0.47, 0.055, 0.06, 0.11, SEED, 0, 0, a)
  }
  potteryTurntable(part)
  // Speed pedal
  k.box(0.50, 0, 0.12, 0.26, 0.10, 0.36, dark)
  k.box(0.50, 0.10, 0.12, 0.22, 0.08, 0.30, flesh, 0, 0.22)
  // Fired jar with the stripes of a watermelon
  const jx = 0.69, jz = -0.55
  k.cyl(jx, 0, jz, 0.17, 0.14, skin, 0.23)
  melonDrum(k, jx, 0.12, jz, 0.24, 0.38, 7)
  k.cyl(jx, 0.49, jz, 0.23, 0.13, skin, 0.15)
  k.cyl(jx, 0.60, jz, 0.14, 0.12, pale)
  k.cyl(jx, 0.70, jz, 0.18, 0.08, dark)
  // Half-melon bowl of slip with a sponge
  k.cyl(0.80, 0, -0.10, 0.11, 0.18, skin, 0.17)
  k.cyl(0.80, 0.16, -0.10, 0.165, 0.05, pale)
  k.box(0.80, 0.19, -0.10, 0.17, 0.12, 0.15, yellow, 0, 0, 0.4)
  // Potter's stool with a slice for a seat (seat top y=0.98)
  sliceStool(part('stool', -0.16, 0, 0.60, PARKED), -0.16, 0.60, 0.82, 0.32, STEM, 'melon', 0.36)
}

function hgPeachArcade(k: Kit, lamp: Kit, part: FurniturePart) {
  // Chunky peach arcade cabinet (h=3.74; x=-0.98..0.98, z=-0.86..0.86), played like hgRetroArcade
  const { skin, dark, pale, accent } = FRUITS.peach
  k.box(0, 0, -0.14, 1.56, 1.34, 1.40, skin)
  for (const side of [-1, 1]) {
    k.box(side * 0.81, 0.04, -0.14, 0.12, 1.30, 1.44, accent)
    k.box(side * 0.81, 1.34, -0.33, 0.12, 1.04, 1.06, accent)
    peachOn(k, side < 0 ? 'left' : 'right', side * 0.87, 0.64, -0.14, 0.82)
    k.box(side * 0.81, 1.72, -0.33, 0.165, 0.20, 0.96, dark)
  }
  // Coin door with a blossom and glowing coin returns
  k.box(0, 0.16, 0.57, 0.94, 0.74, 0.12, dark)
  k.box(0, 0.22, 0.60, 0.82, 0.62, 0.12, pale)
  blossomOn(k, 'front', 0, 0.53, 0.66, 0.58)
  for (const cx of [-0.18, 0.18]) lamp.box(cx, 0.98, 0.55, 0.18, 0.22, 0.09, 0xffb39a)
  k.box(0, 0, 0.30, 1.40, 0.12, 0.96, STEM)
  // Control deck
  k.box(0, 1.34, 0.48, 1.62, 0.24, 0.76, dark)
  k.box(0, 1.54, 0.50, 1.50, 0.08, 0.64, pale)
  arcadeControls(k, part)
  // Upper cabinet and screen: a peach falls towards a basket
  k.box(0, 1.34, -0.33, 1.56, 1.08, 1.02, skin)
  k.box(0, 1.62, 0.16, 1.42, 0.82, 0.16, INK, 0, SCREEN_TILT)
  lamp.box(0, 1.70, 0.22, 1.22, 0.66, 0.10, 0xaee8ff, 0, SCREEN_TILT)
  const pixel = arcadePixels(k)
  pixel(0, -0.27, 1.16, 0.08, 0.03, leaf)
  pixel(-0.08, 0.05, 0.36, 0.24, 0.03, skin)
  pixel(-0.08, 0.05, 0.26, 0.33, 0.055, skin)
  pixel(-0.06, 0.06, 0.04, 0.22, 0.08, dark)
  pixel(-0.155, -0.02, 0.07, 0.07, 0.08, dark)
  pixel(0.02, 0.25, 0.20, 0.08, 0.03, LEAF_DARK, 0.3)
  pixel(0.36, -0.14, 0.32, 0.16, 0.055, STEM)
  pixel(0.36, -0.05, 0.36, 0.05, 0.08, brass)
  for (const [u, v] of [[-0.44, 0.17], [-0.46, -0.12], [0.40, 0.15]]) {
    pixel(u, v, 0.13, 0.13, 0.03, skin)
    pixel(u + 0.03, v + 0.09, 0.09, 0.05, 0.055, LEAF_DARK)
  }
  // Marquee light, and the peach on top, set back from the player's head
  k.box(0, 2.40, -0.17, 1.68, 0.24, 1.38, dark)
  lamp.box(0, 2.46, 0.50, 1.36, 0.13, 0.09, 0xffd56b)
  peachBoard(k, 0, 3.11, -0.17, 0.96, 0.42)
  for (const side of [-1, 1]) {
    k.box(side * 0.56, 2.70, -0.20, 0.42, 0.11, 0.28, side < 0 ? LEAF_DARK : LEAF, side * 0.36)
    peachBall(k, side * 0.60, 2.64, 0.24, 0.18)
  }
}

function hgLemonBar(k: Kit, lamp: Kit, part: FurniturePart) {
  // Chunky lemon bar (h=3.80; x=-1.94..1.94, z=-0.86..0.94), used like hgMiniBar
  const { skin, dark, pale, flesh } = FRUITS.lemon
  // Back cabinet with two lit shelves
  k.box(0, 0, -0.66, 3.60, 1.76, 0.38, skin)
  k.box(0, 1.74, -0.76, 3.50, 1.20, 0.12, LEAF_DARK)
  for (const side of [-1, 1]) k.box(side * 1.73, 1.74, -0.65, 0.14, 1.20, 0.42, skin)
  for (const sy of [1.72, 2.30, 2.86]) k.box(0, sy, -0.63, 3.64, 0.14, 0.45, skin)
  for (const y of [1.90, 2.48]) lamp.box(0, y, -0.72, 3.12, 0.14, 0.08, 0xffd27d)
  // Sign: a big slice with leaves
  cylZ(k, 0, 3.32, -0.54, 0.48, 0.32, dark)
  lemonSliceOn(k, 'front', 0, 3.32, -0.38, 0.90)
  for (const side of [-1, 1]) {
    k.box(side * 0.66, 3.14, -0.60, 0.54, 0.12, 0.28, side < 0 ? LEAF_DARK : LEAF, side * 0.42)
    k.box(side * 1.08, 3.02, -0.60, 0.44, 0.11, 0.26, side < 0 ? LEAF : LEAF_DARK, side * 0.24)
  }
  // Bottles between lemons
  const bottles: ReadonlyArray<readonly [number, number]> = [
    [-0.94, emerald], [-0.50, sky], [0.50, coral], [0.94, royal],
  ]
  bottles.forEach(([bx, bc], i) => {
    const h = 0.26 + (i % 2) * 0.05
    k.cyl(bx, 1.86, -0.55, 0.115, h, bc)
    k.cyl(bx, 1.86 + h, -0.55, 0.06, 0.09, gold)
    k.cyl(bx, 2.44, -0.55, 0.11, 0.24, bottles[(i + 2) % 4][1])
    k.cyl(bx, 2.68, -0.55, 0.06, 0.11, white)
  })
  for (const [x, y] of [[-1.40, 1.86], [0, 1.86], [1.40, 1.86], [-1.40, 2.44], [0, 2.44], [1.40, 2.44]]) lemonBall(k, x, y, -0.56, 0.16, false)
  // Counter (top y=1.90) with three slices, the big one between the stools
  k.box(0, 0, -0.04, 3.72, 1.76, 0.66, skin)
  k.box(0, 0.10, 0.26, 3.44, 1.50, 0.10, pale)
  lemonSliceOn(k, 'front', 0, 0.98, 0.31, 1.12)
  for (const side of [-1, 1]) {
    lemonSliceOn(k, 'front', side * 1.34, 0.98, 0.31, 0.62)
    leafOn(k, 'front', side * 0.72, 1.36, 0.31, 0.40, 0.17, side * 0.6, side < 0 ? LEAF_DARK : LEAF)
  }
  // Footrail and light strip under the counter top
  cylX(k, 0, 0.28, 0.37, 0.06, 3.56, brass)
  for (const bx of [-1.44, 0, 1.44]) k.box(bx, 0.205, 0.34, 0.10, 0.10, 0.14, brass)
  lamp.box(0, 1.66, 0.31, 3.44, 0.09, 0.08, 0xffcf73)
  k.box(0, 1.76, -0.02, 3.84, 0.14, 0.78, white)
  k.box(0, 1.79, 0, 3.88, 0.08, 0.78, dark)
  // Lemonade dispenser with a lemon on its lid, shaker, bowl of lemons and two glasses
  k.cyl(-0.34, 1.90, -0.12, 0.20, 0.10, STEM)
  k.cyl(-0.34, 2.00, -0.12, 0.205, 0.34, flesh)
  k.water.cyl(-0.34, 1.98, -0.12, 0.24, 0.48, 0xfff6c8)
  for (const [dx, y] of [[-0.09, 2.12], [0.09, 2.24]]) cylZ(k, -0.34 + dx, y, 0.06, 0.07, 0.06, dark)
  cylZ(k, -0.34, 2.03, 0.15, 0.04, 0.12, chrome)
  k.cyl(-0.34, 2.44, -0.12, 0.265, 0.08, LEAF)
  lemonBall(k, -0.34, 2.51, -0.12, 0.16)
  k.cyl(-0.88, 1.90, -0.02, 0.13, 0.34, chrome, 0.09)
  k.cyl(-0.88, 2.24, -0.02, 0.07, 0.09, chrome)
  k.cyl(1.56, 1.90, -0.10, 0.13, 0.12, LEAF, 0.23)
  lemonBall(k, 1.56, 1.98, -0.08, 0.16)
  barGlasses(part)
  // Two high stools with slices for backs (seat top y=1.22)
  for (const [i, sx] of [[0, -0.92], [1, 0.92]] as const) {
    const stool = part(`stool${i}`, sx, 0, 0.66, PARKED)
    stool.cyl(sx, 0, 0.66, 0.26, 0.10, dark)
    stool.cyl(sx, 0.10, 0.66, 0.09, 0.96, STEM)
    for (let j = 0; j < 6; j++) {
      const a = (j * PI) / 3
      stool.box(sx + sin(a) * 0.21, 0.44, 0.66 + cos(a) * 0.21, 0.22, 0.07, 0.07, brass, 0, 0, a)
    }
    stool.cyl(sx, 1.05, 0.66, 0.28, 0.14, dark)
    stool.cyl(sx, 1.10, 0.66, 0.25, 0.12, pale)
    cylZ(stool, sx, 1.42, 0.835, 0.28, 0.07, dark)
    lemonSliceOn(stool, 'front', sx, 1.42, 0.87, 0.5)
  }
}

function hgMelonPool(k: Kit, _lamp: Kit, part: FurniturePart) {
  // Chunky watermelon pool table (3x2: rail top y=1.68; x=-2.80..2.80, z=-1.70..1.70), played like hgPoolTable
  const { skin, dark, flesh, pale } = FRUITS.melon
  // Striped legs. Two crossing slabs make four stripes.
  for (const sx of [-2.22, 2.22]) {
    for (const sz of [-1.18, 1.18]) {
      k.cyl(sx, 0, sz, 0.24, 0.18, dark)
      k.cyl(sx, 0.16, sz, 0.27, 0.98, skin)
      k.box(sx, 0.24, sz, 0.15, 0.71, 0.60, dark)
      k.box(sx, 0.24, sz, 0.60, 0.71, 0.15, dark)
    }
  }
  // Rind apron, its stripes running right through, and the bed of red flesh
  k.box(0, 0.96, 0, 5.22, 0.50, 2.96, skin)
  for (let i = -4; i <= 4; i++) {
    k.box(i * 0.56, i % 2 ? 1.06 : 0.99, 0, 0.26, i % 2 ? 0.38 : 0.45, 3.02, dark)
    k.box(i * 0.56 + 0.10, i % 2 ? 1.10 : 1.20, 0, 0.18, 0.16, 3.07, dark)
  }
  for (const sz of [-1.04, -0.52, 0, 0.52, 1.04]) k.box(0, 1.02, sz, 5.28, 0.42, 0.24, dark)
  k.box(0, 1.40, 0, 5.02, 0.14, 2.76, flesh)
  // Cushion rails of pith (top y=1.68) with an edge of rind and seeds for sights
  for (const side of [-1, 1]) {
    for (const sx of [-1.24, 1.24]) {
      k.box(sx, 1.48, side * 1.48, 2.18, 0.20, 0.36, pale)
      k.box(sx, 1.50, side * 1.655, 2.14, 0.13, 0.07, skin)
    }
    for (const dx of [-1.78, -1.24, -0.70, 0.70, 1.24, 1.78]) k.box(dx, 1.64, side * 1.48, 0.08, 0.06, 0.13, SEED)
    k.box(side * 2.60, 1.48, 0, 0.36, 0.20, 2.52, pale)
    k.box(side * 2.775, 1.50, 0, 0.07, 0.13, 2.48, skin)
    for (const dz of [-0.66, 0, 0.66]) k.box(side * 2.60, 1.64, dz, 0.13, 0.06, 0.08, SEED)
  }
  // Pockets + drop baskets
  for (const [px, pz] of [[-2.52, -1.42], [0, -1.46], [2.52, -1.42], [-2.52, 1.42], [0, 1.46], [2.52, 1.42]]) {
    k.cyl(px, 1.48, pz, 0.24, 0.22, dark)
    k.cyl(px, 1.52, pz, 0.17, 0.20, SEED)
    k.cyl(px, 1.12, pz, 0.18, 0.36, charcoal)
  }
  poolSet(part)
  k.box(-2.56, 1.68, 0.96, 0.14, 0.12, 0.14, royal)
}

function hcPeachBike(k: Kit, _lamp: Kit, part: FurniturePart) {
  // Chunky peach spin bike (h=1.98; x=-0.82..0.96, z=-0.64..0.64), ridden like hcSpinBike
  const { skin, dark, pale, accent } = FRUITS.peach
  for (const sx of [-0.72, 0.72]) {
    k.box(sx, 0, 0, 0.18, 0.14, 1.08, dark)
    for (const sz of [-0.50, 0.50]) k.cyl(sx, 0, sz, 0.13, 0.165, STEM)
  }
  // Frame as on hcSpinBike: spine, seat mast, strut, brace, main tube, fork crown and blades
  k.box(0, 0.14, 0, 1.44, 0.18, 0.20, skin)
  k.box(-0.56, 0.28, 0, 0.18, 0.66, 0.16, dark)
  k.box(-0.30, 0.21, 0, 0.16, 0.86, 0.16, dark, -0.4845)
  k.box(-0.33, 0.88, 0, 0.48, 0.14, 0.08, skin, 0.2954)
  k.box(0.13, 1.14, 0, 0.60, 0.14, 0.12, skin, 0.6903)
  k.box(0.43, 1.30, 0, 0.38, 0.16, 0.44, skin)
  for (const sz of [-0.165, 0.165]) {
    k.box(0.445, 0.795, sz, 0.10, 0.63, 0.07, dark, 0.1756)
    k.box(0.605, 0.065, sz, 0.10, 0.75, 0.07, dark, 0.2838)
  }
  cylZ(k, 0.50, 0.80, 0, 0.06, 0.44, chrome)
  spinDrive(part, accent)
  // Peach-shaped guards outside the fork, set forward to clear the rider's toes
  peachBoard(k, 0.59, 0.73, 0.28, 0.68, 0.10)
  cylZ(k, 0.59, 0.73, -0.24, 0.37, 0.08, dark)
  cylZ(k, 0.59, 0.73, -0.27, 0.34, 0.07, skin)
  // Brake pad and resistance dial
  k.box(0.46, 1.22, 0, 0.16, 0.12, 0.16, STEM)
  k.cyl(0.55, 1.44, 0, 0.05, 0.11, LEAF)
  // Seatpost & saddle
  k.box(-0.56, 0.90, 0, 0.12, 0.32, 0.12, chrome)
  k.box(-0.56, 1.20, 0, 0.48, 0.16, 0.28, dark)
  k.box(-0.60, 1.30, 0, 0.26, 0.08, 0.20, pale)
  // Handlebar post, bars & monitor, with leaves growing forward
  k.box(0.42, 1.352, 0, 0.14, 0.456, 0.14, chrome, -0.2663)
  k.box(0.50, 1.72, 0, 0.16, 0.14, 0.82, skin)
  for (const sz of [-0.38, 0.38]) k.box(0.36, 1.74, sz, 0.38, 0.12, 0.12, dark, 0.20)
  k.box(0.52, 1.80, 0, 0.18, 0.14, 0.26, slate, 0.34)
  k.box(0.62, 1.74, 0, 0.18, 0.08, 0.10, STEM)
  for (const side of [-1, 1]) k.box(0.74, 1.74, side * 0.17, 0.38, 0.09, 0.22, side < 0 ? LEAF_DARK : LEAF, 0.36, 0, -side * 0.35)
  // Bottle of peach juice along the main tube
  k.cyl(0.00, 1.15, 0, 0.09, 0.30, FRUITS.peach.flesh, 0.09, -0.8805)
}

function hcLemonSewing(k: Kit, lamp: Kit, part: FurniturePart) {
  // Chunky lemon sewing table with a lower lamp cabinet (top y=1.66; x=-1.91..1.92, z=-0.86..0.92), used like
  // hcSewingBench
  const { skin, dark, pale, accent } = FRUITS.lemon
  k.box(0.28, 1.50, -0.32, 3.28, 0.16, 1.08, skin)
  k.box(-0.36, 1.36, -0.33, 1.90, 0.16, 0.98, dark)
  // Right cabinet: a slice on either drawer
  k.box(1.22, 0, -0.34, 1.12, 0.16, 0.82, dark)
  k.box(1.22, 0.14, -0.32, 1.26, 1.38, 0.94, skin)
  for (const y of [0.22, 0.84]) {
    k.box(1.22, y, 0.18, 1.06, 0.58, 0.10, accent)
    lemonSliceOn(k, 'front', 1.22, y + 0.29, 0.23, 0.54)
    cylZ(k, 1.22, y + 0.29, 0.33, 0.055, 0.10, STEM)
  }
  // Shelf with folded cloth behind the sewer's feet
  k.box(-0.38, 0.36, -0.50, 2.00, 0.14, 0.52, pale)
  k.box(-0.80, 0.50, -0.50, 0.80, 0.14, 0.46, sky)
  k.box(-0.80, 0.64, -0.50, 0.74, 0.14, 0.41, accent)
  k.box(-0.80, 0.78, -0.50, 0.68, 0.14, 0.36, coral)
  // Left cabinet, a step lower, with a glowing lemon between leaves
  k.box(-1.63, 0, -0.32, 0.48, 1.16, 0.88, skin)
  k.box(-1.63, 1.14, -0.32, 0.56, 0.12, 0.96, pale)
  k.box(-1.63, 0.18, 0.13, 0.36, 0.84, 0.08, accent)
  k.box(-1.63, 0.56, 0.18, 0.09, 0.26, 0.10, STEM)
  k.cyl(-1.64, 1.26, -0.34, 0.24, 0.08, STEM, 0.20)
  k.cyl(-1.64, 1.33, -0.34, 0.11, 0.11, LEAF_DARK, 0.22)
  for (const side of [-1, 1]) k.box(-1.64 + side * 0.16, 1.44, -0.20, 0.24, 0.07, 0.18, LEAF, side * 0.55)
  lamp.cyl(-1.64, 1.42, -0.34, 0.15, 0.56, 0xffe88a)
  lamp.cyl(-1.64, 1.50, -0.34, 0.215, 0.40, 0xffe88a)
  lamp.cyl(-1.64, 1.57, -0.34, 0.25, 0.26, 0xffe88a)
  k.cyl(-1.64, 1.96, -0.34, 0.085, 0.08, dark)
  sprig(k, -1.64, 2.03, -0.34, 0.40)
  // Yellow sewing machine on a pale base, with a leaf-green handwheel
  k.box(-0.32, 1.66, -0.30, 1.10, 0.16, 0.56, pale)
  k.box(0.08, 1.82, -0.30, 0.32, 0.56, 0.38, skin)
  k.box(-0.32, 2.20, -0.30, 0.94, 0.24, 0.32, skin)
  k.box(-0.72, 1.94, -0.30, 0.20, 0.38, 0.26, white)
  part('needle', -0.72, 1.80, -0.30).cyl(-0.72, 1.80, -0.30, 0.05, 0.16, chrome)
  cylX(k, 0.28, 2.30, -0.30, 0.17, 0.10, LEAF)
  for (const [x, c] of [[-0.52, dark], [-0.36, pale], [-0.20, dark]]) onFront(k, x, 2.32, -0.14, 0.09, 0.09, 0.026, c, PI / 4)
  k.cyl(-0.08, 2.44, -0.30, 0.08, 0.16, coral)
  // Cloth with a print of lemons, flat enough to pass under the needle
  const fabric = part('fabric', -0.78, 1.78, -0.14)
  fabric.box(-0.78, 1.78, -0.14, 0.54, 0.07, 0.64, sky)
  for (const [x, z] of [[-0.92, 0.10], [-0.66, 0.06], [-0.80, -0.08]]) {
    fabric.box(x, 1.80, z, 0.17, 0.072, 0.07, dark)
    fabric.cyl(x, 1.80, z, 0.062, 0.094, skin)
  }
  // Pincushion lemon with pins
  k.cyl(0.62, 1.66, -0.04, 0.20, 0.05, LEAF_DARK)
  lemonBall(k, 0.62, 1.69, -0.04, 0.18)
  for (const [x, z, c] of [[0.50, 0.02, coral], [0.58, -0.08, royal], [0.64, 0.05, white]]) {
    k.cyl(x, 2.00, z, 0.022, 0.14, chrome)
    k.cyl(x, 2.12, z, 0.045, 0.07, c)
  }
  // Fabric bolts & thread rack
  cylZ(k, 1.30, 1.80, -0.44, 0.14, 0.72, sky)
  cylZ(k, 1.60, 1.80, -0.44, 0.14, 0.72, accent)
  cylZ(k, 1.45, 2.04, -0.44, 0.14, 0.72, coral)
  for (const [x, y] of [[1.30, 1.80], [1.60, 1.80], [1.45, 2.04]]) cylZ(k, x, y, -0.44, 0.06, 0.78, pale)
  k.box(0.72, 1.66, -0.60, 0.58, 0.10, 0.28, STEM)
  for (const [tx, tc] of [[0.54, coral], [0.72, royal], [0.90, emerald]] as const) k.cyl(tx, 1.76, -0.60, 0.075, 0.18, tc)
  // Stool with a slice for a seat (seat top y=1.02)
  sliceStool(part('stool', -0.30, 0, 0.60, PARKED), -0.30, 0.60, 0.86, 0.32, STEM, 'lemon', 0.38)
}

function hcMelonTreadmill(k: Kit, _lamp: Kit, part: FurniturePart) {
  // Chunky watermelon treadmill along X (h=2.90; x=-1.82..1.88, z=-0.69..0.69), used like hcTreadmill
  const { skin, dark, flesh, pale } = FRUITS.melon
  for (const fx of [-1.60, 0, 1.46]) {
    for (const fz of [-0.51, 0.51]) k.box(fx, 0, fz, 0.32, 0.16, 0.22, dark)
  }
  k.box(-0.08, 0.14, 0, 3.48, 0.26, 1.28, skin)
  // Striped side rails, then a dark belt with red edges
  for (const sz of [-0.59, 0.59]) {
    k.box(-0.24, 0.38, sz, 3.04, 0.10, 0.14, skin)
    for (let i = 0; i < 7; i++) k.box(-1.56 + i * 0.42, i % 2 ? 0.30 : 0.22, sz, 0.18, i % 2 ? 0.215 : 0.285, 0.19, dark)
  }
  k.box(-0.26, 0.36, 0, 2.94, 0.075, 1.00, flesh)
  k.box(-0.26, 0.36, 0, 2.90, 0.10, 0.80, SEED)
  treadBars(part, FRUITS.melon.accent)
  // Motor hood: half a watermelon, cut side up
  k.box(1.48, 0.18, 0, 0.76, 0.42, 1.24, skin)
  for (const z of [-0.45, -0.15, 0.15, 0.45]) k.box(1.48, 0.22, z, 0.80, 0.34, 0.14, dark)
  for (const x of [1.38, 1.72]) k.box(x, 0.24, 0, 0.16, 0.32, 1.32, dark)
  k.box(1.49, 0.58, 0, 0.68, 0.09, 1.20, pale)
  k.box(1.50, 0.64, 0, 0.58, 0.10, 1.00, flesh)
  for (const [x, z] of [[1.34, 0.34], [1.62, 0.20], [1.36, 0.02], [1.64, -0.14], [1.36, -0.30]]) k.box(x, 0.71, z, 0.12, 0.055, 0.07, SEED)
  // Posts, handrails and grips
  for (const sz of [-0.56, 0.56]) {
    k.box(1.38, 0.62, sz, 0.18, 1.58, 0.20, skin, 0.14)
    for (const y of [0.98, 1.34, 1.70]) k.box(1.38 - (y - 1.35) * 0.141, y, sz, 0.225, 0.14, 0.25, dark, 0.14)
    k.box(0.84, 2.01, sz, 1.06, 0.14, 0.14, dark, 0.08)
    k.box(0.64, 2.00, sz, 0.38, 0.16, 0.18, flesh, 0.08)
  }
  // Console: a wedge with its cut side to the room, the display towards the runner
  melonWedge(k, 1.40, 2.08, 0, 0.92, 1.38)
  k.box(1.10, 2.32, 0, 0.12, 0.52, 0.94, dark, -0.5)
  k.box(1.07, 2.38, 0, 0.12, 0.40, 0.80, cyan, -0.5)
  k.box(1.04, 2.52, 0.12, 0.12, 0.12, 0.40, yellow, -0.5)
  sprig(k, 1.40, 2.90, 0, 0.42)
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
  // Animal theme
  sbCatShelf,
  sdDogDesk,
  sbHamsterShelf,
  sdRabbitDesk,
  hmCatPiano,
  hgDogArcade,
  hcHamsterWheel,
  hcSheepLoom,
  sdCatDesk,
  sdHamsterDesk,
  sdSheepDesk,
  sbDogBookcase,
  sbSheepBookcase,
  sbRabbitShelf,
  hmDogGuitar,
  hmHamsterPottery,
  hmSheepEasel,
  hmRabbitGrand,
  hgCatScreen,
  hgHamsterBar,
  hgSheepBoard,
  hgRabbitArcade,
  hcCatTreadmill,
  hcDogDumbbell,
  hcRabbitGarden,
  // Fruit theme (15)
  sdPeachDesk,
  sdLemonDesk,
  sdMelonDesk,
  sbPeachShelf,
  sbLemonBookcase,
  sbMelonBookcase,
  hmPeachPiano,
  hmLemonEasel,
  hmMelonPottery,
  hgPeachArcade,
  hgLemonBar,
  hgMelonPool,
  hcPeachBike,
  hcLemonSewing,
  hcMelonTreadmill,
}
