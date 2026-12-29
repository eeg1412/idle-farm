import * as T from 'three'
import { Kit } from '../bricks'
import {
  animalEars, animalFace, animalHead, bone, carrot, COATS, discOnFront, fishOnFront, INK, onFront, pawOnFront, pawOnTop, PINK, sunflowerSeed, yarn,
  type Animal,
} from './animal-motifs'
import {
  BLOSSOM, BLOSSOM_HEART, blossomOn, FRUITS, LEAF, LEAF_DARK, leafOn, lemonBall, lemonOn, lemonSliceOn, melonBall, melonDrum, melonRoundOn,
  peachBall, peachOn, PIT, rindStripesOn, SEED, seedsOn, sprig, STEM,
} from './fruit-motifs'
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

// Draws in a frame of its own and adds the parts to `k`.
function drawAt(k: Kit, frameOf: T.Matrix4, draw: (own: Kit) => void) {
  const own = new Kit()
  draw(own)
  for (const [shape, bricks] of own.parts) {
    if (!k.parts.has(shape)) k.parts.set(shape, [])
    for (const { color, matrix } of bricks) k.parts.get(shape)!.push({ color, matrix: matrix.premultiply(frameOf) })
  }
}

// Cylinders lying along X and Z. (x, y, z) is the centre.
function cylX(k: Kit, x: number, y: number, z: number, r: number, len: number, c: number) {
  k.cyl(x, y - len / 2, z, r, len, c, r, Math.PI / 2)
}
function cylZ(k: Kit, x: number, y: number, z: number, r: number, len: number, c: number) {
  k.cyl(x, y - len / 2, z, r, len, c, r, 0, Math.PI / 2)
}

// Tail standing up beside a body, 1.4 high: x and z are the middle of its root.
function raisedTail(k: Kit, x: number, y: number, z: number, c: number, tip: number) {
  k.box(x, y, z, 0.18, 0.86, 0.20, c)
  k.box(x, y + 0.36, z, 0.22, 0.13, 0.24, tip)
  k.box(x, y + 0.74, z + 0.10, 0.14, 0.50, 0.19, c, 0, 0.5)
  k.box(x, y + 1.06, z + 0.24, 0.22, 0.34, 0.22, tip, 0, 0.2)
}

// Rabbit's tail on a side that faces +X. (x, y, z) is the middle of its larger puff.
function puffTail(k: Kit, x: number, y: number, z: number) {
  cylX(k, x, y, z, 0.21, 0.16, COATS.rabbit.coat)
  cylX(k, x + 0.03, y, z, 0.14, 0.16, COATS.rabbit.pale)
}

// Row of wool curls facing +Z or +X. Neighbours stand out by different amounts.
function curlsZ(k: Kit, x: number, y: number, z: number, step: number, count: number, r: number, len: number) {
  for (let i = 0; i < count; i++) cylZ(k, x + i * step, y, z, r, i % 2 ? len : len + 0.05, COATS.sheep.coat)
}
function curlsX(k: Kit, x: number, y: number, z: number, step: number, count: number, r: number, len: number, odd = 0) {
  for (let i = 0; i < count; i++) cylX(k, x, y, z + i * step, r, (i + odd) % 2 ? len : len + 0.05, COATS.sheep.coat)
}

// Sheep's leg with its hoof on the floor.
function hoofLeg(k: Kit, x: number, z: number, h: number, w = 0.26) {
  k.box(x, 0, z, w, h, w, COATS.sheep.pale)
  k.box(x, 0, z, w + 0.05, 0.14, w + 0.05, walnut)
}

function milkBottle(k: Kit, x: number, y: number, z: number) {
  k.cyl(x, y, z, 0.10, 0.26, pureWhite)
  k.cyl(x, y + 0.24, z, 0.10, 0.10, pureWhite, 0.055)
  k.cyl(x, y + 0.32, z, 0.07, 0.06, skyBlue)
}

// Animal foot on the floor with two toe lines on its +Z end.
function pawFoot(k: Kit, x: number, z: number, w: number, h: number, d: number, c: number, line: number) {
  k.box(x, 0, z, w, h, d, c)
  for (const side of [-1, 1]) onFront(k, x + side * w * 0.17, h * 0.42, z + d / 2, 0.045, h * 0.5, 0.025, line)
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

// Upright board in the outline of a peach with two leaves, its disc s wide and d deep. (x, y, z) is the middle of the disc.
// Reaches from 0.59 s below it to about 0.7 s above.
// The right leaf is d + 0.045 deep, everything else stays within d.
function peachBoard(k: Kit, x: number, y: number, z: number, s: number, d: number) {
  const { skin } = FRUITS.peach
  k.box(x, y - 0.49 * s, z, 0.48 * s, 0.48 * s, d - 0.045, skin, Math.PI / 4)
  cylZ(k, x, y, z, s / 2, d, skin)
  k.box(x, y + 0.42 * s, z, 0.09 * s, 0.24 * s, d - 0.09, STEM)
  k.box(x + 0.22 * s, y + 0.47 * s, z, 0.42 * s, 0.17 * s, d + 0.045, LEAF, 0.42)
  k.box(x - 0.20 * s, y + 0.47 * s, z, 0.36 * s, 0.15 * s, d - 0.045, LEAF_DARK, -0.42)
}

// Crease, blush and glint on the front of a peach board, 0.03 proud.
function peachCheek(k: Kit, x: number, y: number, front: number, s: number) {
  const { dark, pale } = FRUITS.peach
  for (const [u, v, turn] of [[0.055, 0.28, -0.18], [0.085, 0.08, 0], [0.05, -0.12, 0.3]]) {
    onFront(k, x + u * s, y + v * s, front, 0.055 * s, 0.21 * s, 0.03, dark, turn)
  }
  discOnFront(k, x - 0.23 * s, y - 0.13 * s, front, 0.13 * s, 0.03, dark)
  onFront(k, x - 0.23 * s, y + 0.21 * s, front, 0.16 * s, 0.08 * s, 0.03, pale, 0.6)
}

// Upright wedge of watermelon standing at y, point up: s wide, 0.9 s high. The flesh is d deep, the rind d + 0.1.
function melonWedge(k: Kit, x: number, y: number, z: number, s: number, d: number, bothSides = false) {
  const { skin, flesh, pale } = FRUITS.melon
  k.box(x, y, z, s, 0.15 * s, d + 0.10, skin)
  k.box(x, y + 0.14 * s, z, 0.9 * s, 0.10 * s, d + 0.05, pale)
  for (const [v, w, h] of [[0.23, 0.56, 0.19], [0.40, 0.38, 0.20], [0.58, 0.22, 0.17]]) k.box(x, y + v * s, z, w * s, h * s, d, flesh)
  // Slanted edges over the steps.
  for (const side of [-1, 1]) k.box(x + side * 0.16 * s, y + 0.158 * s, z, 0.14 * s, 0.73 * s, d, flesh, side * 0.513)
  const seeds = (own: Kit, cx: number, front: number) => {
    for (const [u, v] of [[-0.17, 0.36], [0, 0.40], [0.17, 0.36], [-0.09, 0.60], [0.09, 0.60]]) {
      onFront(own, cx + u * s, y + v * s, front, Math.max(0.035, 0.05 * s), Math.max(0.06, 0.10 * s), 0.03, SEED)
    }
  }
  seeds(k, x, z + d / 2)
  if (bothSides) drawAt(k, new T.Matrix4().makeRotationY(Math.PI).setPosition(x, 0, z), own => seeds(own, 0, d / 2))
}

// Slab with round ends: a straight middle 2 × half long, r the radius of the ends.
// Slabs in layers need a `half` of their own, or the ends of their boxes meet in one plane.
function roundEnded(k: Kit, x: number, y: number, z: number, half: number, r: number, h: number, c: number) {
  k.box(x, y, z, half * 2, h, r * 2, c)
  for (const side of [-1, 1]) k.cyl(x + side * half, y, z, r, h - 0.022, c)
}

// The same as striped rind. Stripes stand out 0.03: five round each end, and front and back at the offsets `xs`.
function rindBand(k: Kit, x: number, y: number, z: number, half: number, r: number, h: number, xs: number[] = []) {
  const { skin, dark } = FRUITS.melon
  roundEnded(k, x, y, z, half, r, h, skin)
  for (const side of [-1, 1]) {
    for (let i = 0; i < 5; i++) {
      const a = ((i + 0.5) * Math.PI) / 5
      k.box(x + side * (half + Math.sin(a) * (r - 0.03)), y + 0.025, z + Math.cos(a) * (r - 0.03), 0.3 * r, h - 0.07, 0.12, dark, 0, 0, side * a)
    }
    for (const dx of xs) k.box(x + dx, y + 0.025, z + side * (r - 0.03), 0.22, h - 0.07, 0.12, dark)
  }
}

// Peach blossom let into a level surface at y, s across. Reaches 0.02 above it.
function blossomInlay(k: Kit, x: number, y: number, z: number, s: number, c: number) {
  for (let i = 0; i < 5; i++) {
    const a = (i * 2 * Math.PI) / 5
    k.cyl(x + Math.sin(a) * 0.325 * s, y - 0.04, z - Math.cos(a) * 0.325 * s, 0.175 * s, 0.06, c)
  }
  k.cyl(x, y - 0.04, z, 0.13 * s, 0.06, BLOSSOM_HEART)
}

// Pair of leaves let into a level surface at y, s long. Reaches 0.02 above it.
function leafInlay(k: Kit, x: number, y: number, z: number, s: number, ry: number) {
  inlayAt(k, x, y, z, ry, own => {
    own.box(-0.26 * s, -0.04, 0, 0.46 * s, 0.06, 0.24 * s, LEAF, 0, 0, 0.35)
    own.box(0.26 * s, -0.04, 0, 0.46 * s, 0.06, 0.24 * s, LEAF_DARK, 0, 0, -0.35)
  })
}

// ============================================================================
// Kitchen — Counters & Stoves (13)
// ============================================================================

// The pot, its lid and the burner are where COOKING, FIRE and LID_ASIDE expect them.
function gasHob(k: Kit, part: FurniturePart, pot = castIron, cover = iron) {
  // Left gas hob: thick cast-iron deck & sturdy burner grates.
  k.box(-0.90, 1.70, -0.02, 1.58, 0.08, 1.12, ironDark)
  for (const bx of [-1.28, -0.52]) {
    k.box(bx, 1.76, -0.02, 0.62, 0.08, 0.10, castIron)
    k.box(bx, 1.76, -0.02, 0.10, 0.08, 0.62, castIron)
    k.cyl(bx, 1.75, -0.02, 0.20, 0.07, iron, 0.18)
  }
  // Chunky cast-iron Dutch oven on left burner.
  k.cyl(-1.28, 1.82, -0.04, 0.31, 0.36, pot, 0.31)
  broth(k, -1.28, 2.18, -0.04, pot, breadCrust)
  const lid = part('lid', -1.28, 2.16, -0.04)
  lid.cyl(-1.28, 2.16, -0.04, 0.33, 0.10, cover, 0.25)
  lid.cyl(-1.28, 2.26, -0.04, 0.08, 0.08, gold, 0.07)
  k.box(-1.62, 2.04, -0.04, 0.14, 0.09, 0.14, pot)
  k.box(-0.94, 2.04, -0.04, 0.14, 0.09, 0.14, pot)
}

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

  gasHob(k, part)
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

// Burner rings and the covered pot on the left one, where COOKING, FIRE and LID_ASIDE expect them.
function hearthPot(k: Kit, part: FurniturePart, pot: number, cover: number) {
  for (const rx of [-1.24, -0.08]) {
    k.cyl(rx, 1.60, 0.06, 0.36, 0.06, ironDark, 0.36)
    k.cyl(rx, 1.63, 0.06, 0.22, 0.05, castIron, 0.22)
  }
  k.cyl(-1.24, 1.66, 0.06, 0.32, 0.40, pot, 0.33)
  broth(k, -1.24, 2.06, 0.06, pot, bread)
  const lid = part('lid', -1.24, 2.04, 0.06)
  lid.cyl(-1.24, 2.04, 0.06, 0.34, 0.10, cover, 0.25)
  lid.cyl(-1.24, 2.14, 0.06, 0.085, 0.08, brass, 0.08)
  k.box(-1.60, 1.92, 0.06, 0.14, 0.09, 0.14, brass)
  k.box(-0.88, 1.92, 0.06, 0.14, 0.09, 0.14, brass)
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
  hearthPot(k, part, copper, copperLight)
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

// Lies on a board whose top is at y = 1.76. The robot takes it up while it chops.
function chefKnife(part: FurniturePart, grip = 0.10) {
  const knife = part('knife', 0.08, 1.80, 0.08)
  knife.box(-0.18, 1.76, 0.18, 0.46, 0.06, 0.12, chrome, 0, 0, 0.32)
  knife.box(0.08, 1.76, 0.08, 0.24, 0.08, grip, ironDark, 0, 0, 0.32)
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
  chefKnife(part)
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

// Marble slab, dough and rolling pin on a worktop at y = 1.60, where COOKING and DOUGH expect them.
function pastryZone(k: Kit, part: FurniturePart, dough = 0.36) {
  k.box(-0.38, 1.56, 0.06, 1.64, 0.08, 1.20, marble)
  // Chunky rolled dough + wooden rolling pin resting cleanly atop marble.
  k.cyl(-0.42, 1.62, 0.06, dough, 0.06, flour, dough)
  const pin = part('pin', -0.36, 1.74, 0.24)
  pin.cyl(-0.36, 1.74 - 0.26, 0.24, 0.08, 0.52, oak, 0.08, Math.PI / 2)
  pin.cyl(-0.70, 1.74 - 0.09, 0.24, 0.055, 0.18, oakDark, 0.055, Math.PI / 2)
  pin.cyl(-0.02, 1.74 - 0.09, 0.24, 0.055, 0.18, oakDark, 0.055, Math.PI / 2)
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
  pastryZone(k, part)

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

function kcHamsterStove(k: Kit, _lamp: Kit, part: FurniturePart) {
  // Hamster range: face on the middle door, ears on the splashback right above it (2×1: X ∈ [-1.93, 1.93], Z ∈ [-0.86, 0.92]).
  const { coat, dark, pale, accent } = COATS.hamster
  k.box(0, 0, -0.10, 3.60, 0.22, 1.42, dark)
  k.box(0, 0.22, -0.08, 3.72, 1.32, 1.50, coat)
  for (const sx of [-0.42, 0.42]) pawFoot(k, sx, 0.72, 0.42, 0.16, 0.28, PINK, dark)

  // Middle door: the whole face with its stuffed cheeks.
  k.box(0, 0.25, 0.67, 1.64, 0.98, 0.14, dark)
  k.box(0, 0.28, 0.69, 1.56, 0.92, 0.14, coat)
  animalFace(k, 'hamster', 0, 0.84, 0.76, 1.5)

  // Left bay: oven with a brass bar handle.
  k.box(-1.30, 0.28, 0.68, 0.92, 0.90, 0.14, pale)
  k.box(-1.30, 0.40, 0.71, 0.72, 0.50, 0.12, ironDark)
  k.box(-1.30, 0.46, 0.74, 0.58, 0.38, 0.10, glassDark)
  k.box(-1.18, 0.54, 0.79, 0.07, 0.22, 0.05, glint, -0.45)
  k.box(-1.30, 1.00, 0.86, 0.72, 0.09, 0.09, brass)
  for (const bx of [-1.56, -1.04]) k.box(bx, 1.02, 0.79, 0.09, 0.05, 0.12, dark)

  // Right bay: two drawers with sunflower-seed handles.
  for (const dy of [0.28, 0.75]) {
    k.box(1.30, dy, 0.68, 0.92, 0.43, 0.14, pale)
    sunflowerSeed(k, 1.30, dy + 0.08, 0.80, 0.27)
  }

  // Control strip: four knobs over the oven, a clock over the drawers.
  k.box(0, 1.25, 0.68, 3.64, 0.24, 0.14, accent)
  for (const kx of [-1.63, -1.41, -1.19, -0.97]) {
    cylZ(k, kx, 1.37, 0.80, 0.075, 0.12, iron)
    cylZ(k, kx, 1.37, 0.87, 0.035, 0.04, pale)
  }
  k.box(1.30, 1.29, 0.75, 0.44, 0.16, 0.06, ironDark)
  k.box(1.30, 1.33, 0.78, 0.30, 0.08, 0.05, waterBlue)

  // Countertop (top y = 1.70), tiled splashback and the hamster's head behind it (ears top ~2.87).
  k.box(0, 1.54, -0.01, 3.86, 0.16, 1.70, pale)
  k.box(0, 1.70, -0.75, 3.80, 0.62, 0.14, pale)
  for (const [i, tx] of [-1.56, -1.04, 1.04, 1.56].entries()) {
    for (let r = 0; r < 2; r++) k.box(tx, 1.76 + r * 0.27, -0.68, 0.46, 0.22, 0.07, (i + r) % 2 ? accent : peach)
  }
  k.box(0, 2.30, -0.74, 3.84, 0.10, 0.20, coat)
  k.box(0, 1.70, -0.74, 1.50, 0.87, 0.24, coat)
  onFront(k, 0, 2.33, -0.62, 0.16, 0.44, 0.04, dark)
  for (const sx of [-0.17, 0.17]) onFront(k, sx, 2.41, -0.62, 0.10, 0.28, 0.04, dark)
  animalEars(k, 'hamster', 0, 2.57, -0.715, 1.5)

  gasHob(k, part, coral, coralLight)
  // Fried egg in a copper pan on the right burner.
  k.cyl(-0.52, 1.82, 0.06, 0.27, 0.12, copper, 0.30)
  k.cyl(-0.52, 1.84, 0.06, 0.235, 0.12, ironDark)
  k.cyl(-0.53, 1.90, 0.07, 0.16, 0.08, pureWhite)
  k.cyl(-0.51, 1.94, 0.06, 0.075, 0.07, lemon)
  k.box(-0.30, 1.84, 0.34, 0.10, 0.07, 0.38, brass, 0, 0, 0.46)

  // Steel sink with a swan-neck tap.
  k.box(0.84, 1.70, 0.02, 1.14, 0.08, 0.90, steelLight)
  k.box(0.84, 1.72, 0.04, 0.90, 0.09, 0.66, steelDark)
  k.cyl(0.84, 1.79, 0.04, 0.10, 0.05, ironDark)
  k.cyl(0.84, 1.70, -0.50, 0.08, 0.60, chrome, 0.075)
  k.box(0.84, 2.22, -0.32, 0.14, 0.12, 0.46, chrome)
  k.cyl(0.84, 2.06, -0.16, 0.055, 0.20, chrome)
  for (const sx of [-0.20, 0.20]) k.box(0.84 + sx, 1.70, -0.50, 0.12, 0.18, 0.12, brass)

  // Open jar of sunflower seeds.
  k.cyl(1.68, 1.70, -0.42, 0.16, 0.34, accent, 0.17)
  k.cyl(1.68, 1.80, -0.42, 0.195, 0.10, coat)
  sunflowerSeed(k, 1.61, 1.97, -0.47, 0.27)
  sunflowerSeed(k, 1.76, 1.98, -0.42, 0.25)
  sunflowerSeed(k, 1.66, 1.98, -0.32, 0.23)
}

function kcCatPrep(k: Kit, _lamp: Kit, part: FurniturePart) {
  // Ginger cat as a chef's counter: face on the left door, tail at the right end (2×1: X ∈ [-1.80, 1.94], Z ∈ [-0.86, 0.92]).
  const { coat, dark, pale, accent } = COATS.cat
  k.box(0, 0, -0.10, 3.36, 0.24, 1.40, dark)
  for (const fx of [-1.42, -0.62, 1.42]) pawFoot(k, fx, 0.58, 0.44, 0.20, 0.50, pale, dark)
  k.box(0, 0.22, -0.10, 3.50, 1.26, 1.50, coat)

  // Face door with ears on the raised splashback above it.
  k.box(-1.02, 0.26, 0.64, 1.42, 1.16, 0.12, dark)
  k.box(-1.02, 0.30, 0.66, 1.34, 1.08, 0.14, coat)
  animalFace(k, 'cat', -1.02, 0.82, 0.73, 1.3)
  k.box(0, 1.64, -0.77, 3.56, 0.26, 0.14, coat)
  k.box(-1.02, 1.64, -0.74, 1.30, 0.74, 0.19, coat)
  animalEars(k, 'cat', -1.02, 2.38, -0.74, 1.3)
  for (const [sx, h] of [[-0.15, 0.26], [0, 0.38], [0.15, 0.26]]) onFront(k, -1.02 + sx, 2.30 - h / 2, -0.645, 0.08, h, 0.05, dark)

  // Two bays: drawer with a fish for a handle, door with a paw print.
  for (const dx of [0.22, 1.20]) {
    k.box(dx, 1.08, 0.66, 0.94, 0.32, 0.14, pale)
    onFront(k, dx + 0.05, 1.24, 0.73, 0.14, 0.10, 0.06, dark)
    fishOnFront(k, dx, 1.24, 0.80, 0.54, accent)
    k.box(dx, 0.30, 0.66, 0.94, 0.72, 0.14, pale)
    pawOnFront(k, dx, 0.64, 0.73, 0.52, PINK, 0.03)
  }
  for (const [sy, len] of [[1.24, 0.80], [0.94, 0.60], [0.64, 0.80]]) k.box(1.74, sy, 0.55 - len / 2, 0.06, 0.13, len, dark)
  raisedTail(k, 1.83, 0.34, -0.54, coat, dark)

  // Countertop (top y = 1.64), fish-shaped chopping board (top y = 1.76) and knife.
  k.box(0, 1.48, -0.02, 3.60, 0.16, 1.66, pale)
  k.box(-0.30, 1.64, 0.10, 1.06, 0.12, 0.80, oakLight)
  k.box(0.18, 1.64, 0.10, 0.44, 0.10, 0.44, oakLight, 0, 0, Math.PI / 4)
  k.box(-0.93, 1.64, 0.10, 0.34, 0.10, 0.34, oakLight, 0, 0, Math.PI / 4)
  k.cyl(0.10, 1.72, -0.15, 0.05, 0.07, INK)
  chefKnife(part, 0.05)
  k.box(-0.52, 1.74, -0.14, 0.32, 0.12, 0.15, accent)
  k.box(-0.71, 1.74, -0.14, 0.11, 0.09, 0.11, accent, 0, 0, Math.PI / 4)

  // Crock with spoons, tins of fish and milk.
  k.cyl(-1.50, 1.64, -0.28, 0.16, 0.34, accent)
  k.box(-1.54, 1.88, -0.30, 0.08, 0.34, 0.08, oak, 0.14)
  k.box(-1.44, 1.88, -0.26, 0.08, 0.38, 0.08, birch, -0.12)
  k.cyl(0.98, 1.64, -0.34, 0.22, 0.18, steelLight)
  k.cyl(0.98, 1.68, -0.34, 0.245, 0.10, coral)
  k.cyl(0.98, 1.82, -0.34, 0.19, 0.17, steelLight)
  k.cyl(0.98, 1.86, -0.34, 0.215, 0.09, accent)
  milkBottle(k, 1.36, 1.64, -0.40)
  milkBottle(k, 1.58, 1.64, -0.22)
}

function kcDogRange(k: Kit, _lamp: Kit, part: FurniturePart) {
  // Dog range: the oven door is the face, with an ear on each side (2×1: X ∈ [-1.82, 1.94], Z ∈ [-0.86, 0.92]).
  const { coat, dark, pale, accent } = COATS.dog
  k.box(0, 0, -0.10, 3.36, 0.24, 1.40, dark)
  for (const fx of [-1.36, 0, 1.36]) pawFoot(k, fx, 0.56, 0.54, 0.22, 0.56, pale, dark)
  k.box(0, 0.22, -0.10, 3.50, 1.24, 1.50, coat)

  k.box(-0.68, 0.26, 0.64, 1.62, 1.16, 0.12, dark)
  k.box(-0.68, 0.30, 0.66, 1.54, 1.08, 0.14, coat)
  animalFace(k, 'dog', -0.68, 0.76, 0.73, 1.35)
  for (const side of [-1, 1]) k.box(-0.68 + side * 0.92, 0.50, 0.72, 0.22, 0.80, 0.18, dark, side * 0.12)
  for (const sx of [-0.26, 0.26]) onFront(k, -0.68 + sx, 1.24, 0.73, 0.08, 0.04, 0.10, dark)
  bone(k, -0.68, 1.24, 0.85, 1.0, 0.075, 0.08)

  // Right bay: drawer with a bone, door with a paw print.
  k.box(1.15, 1.08, 0.66, 1.08, 0.30, 0.14, accent)
  for (const sx of [-0.12, 0.12]) onFront(k, 1.15 + sx, 1.23, 0.73, 0.07, 0.025, 0.08, dark)
  bone(k, 1.15, 1.23, 0.83, 0.56, 0.055, 0.07)
  k.box(1.15, 0.30, 0.66, 1.08, 0.72, 0.14, pale)
  pawOnFront(k, 1.15, 0.65, 0.73, 0.54, dark, 0.03)
  raisedTail(k, 1.83, 0.34, -0.54, coat, pale)

  // Cast-iron plate (top y = 1.62) with pot and kettle, cream worktop beside it.
  k.box(-0.68, 1.46, -0.02, 2.28, 0.16, 1.64, castIron)
  k.box(1.135, 1.46, -0.02, 1.33, 0.16, 1.66, pale)
  hearthPot(k, part, accent, coralLight)
  k.cyl(-0.08, 1.66, 0.06, 0.25, 0.28, skyBlue, 0.19)
  k.cyl(-0.08, 1.92, 0.06, 0.13, 0.09, gold, 0.09)
  for (const sx of [-0.17, 0.17]) k.box(-0.08 + sx, 1.86, 0.06, 0.06, 0.30, 0.05, iron)
  k.box(-0.08, 2.12, 0.06, 0.44, 0.08, 0.10, iron)
  k.box(0.17, 1.80, 0.06, 0.20, 0.09, 0.09, skyBlue, 0.5)

  // Red splashback with a bone plaque, ledge with biscuit jars, flue.
  k.box(0, 1.62, -0.76, 3.52, 0.66, 0.16, accent)
  bone(k, 0.86, 1.98, -0.66, 0.96, 0.12, 0.08)
  k.box(0, 2.26, -0.73, 3.60, 0.12, 0.26, dark)
  k.cyl(-1.24, 2.36, -0.70, 0.12, 0.56, castIron)
  k.cyl(-1.24, 2.38, -0.70, 0.155, 0.09, gold)
  k.cyl(-1.24, 2.88, -0.70, 0.155, 0.10, castIron, 0.10)
  for (const [jx, c] of [[-0.30, pale], [0.02, coat]]) {
    k.cyl(jx, 2.38, -0.72, 0.13, 0.24, c)
    k.cyl(jx, 2.60, -0.72, 0.105, 0.07, accent)
  }

  // Loaf on a board and a bowl of biscuits.
  k.box(0.98, 1.62, 0.10, 0.72, 0.10, 0.56, birch)
  k.box(0.98, 1.70, 0.10, 0.50, 0.24, 0.28, bread)
  for (const sx of [-0.14, 0, 0.14]) k.box(0.98 + sx, 1.91, 0.10, 0.05, 0.06, 0.20, flour, 0, 0, 0.3)
  k.cyl(1.56, 1.62, -0.22, 0.15, 0.15, accent, 0.19)
  k.cyl(1.56, 1.74, -0.22, 0.155, 0.06, breadCrust)
  k.box(1.52, 1.78, -0.20, 0.16, 0.07, 0.07, bread, 0, 0, 0.6)
}

function kcSheepBench(k: Kit, _lamp: Kit, part: FurniturePart) {
  // Woolly pastry bench with the sheep's head in the middle of its front (2×1: X ∈ [-1.92, 1.92], Z ∈ [-0.86, 0.91]).
  const { coat, accent } = COATS.sheep
  for (const sx of [-1.46, 1.46]) for (const sz of [-0.56, 0.42]) hoofLeg(k, sx, sz, 0.40, 0.30)
  k.box(0, 0.30, -0.10, 3.40, 1.14, 1.46, coat)

  // Wool round the front and the ends.
  for (const cy of [0.48, 1.26]) {
    curlsZ(k, -1.56, cy, 0.60, 0.39, 9, 0.20, 0.24)
    for (const sx of [-1.68, 1.68]) curlsX(k, sx, cy, -0.62, 0.39, 4, 0.20, 0.16)
  }
  for (const sx of [-1.56, 1.56]) cylZ(k, sx, 0.87, 0.60, 0.20, 0.24, coat)
  for (const sx of [-1.68, 1.68]) curlsX(k, sx, 0.87, -0.42, 0.39, 3, 0.20, 0.16, 1)

  // Head between two mint drawers.
  k.box(0, 0.42, 0.63, 1.00, 0.84, 0.34, coat)
  animalFace(k, 'sheep', 0, 0.80, 0.80, 1.0)
  animalEars(k, 'sheep', 0, 1.26, 0.64, 1.0)
  for (const sx of [-1.06, 1.06]) {
    k.box(sx, 0.70, 0.60, 0.50, 0.34, 0.14, accent)
    cylZ(k, sx, 0.87, 0.70, 0.065, 0.10, gold)
  }

  // Oak worktop (top y = 1.60) with a low gallery of wool at the back.
  k.box(0, 1.44, -0.02, 3.84, 0.16, 1.66, oakLight)
  curlsZ(k, -1.70, 1.66, -0.74, 0.34, 11, 0.18, 0.12)
  pastryZone(k, part, 0.40)

  // Flour sack, canister and loaf.
  k.box(1.42, 1.60, -0.36, 0.52, 0.52, 0.44, linen)
  onFront(k, 1.42, 1.85, -0.14, 0.32, 0.26, 0.03, accent)
  k.cyl(1.42, 2.10, -0.36, 0.13, 0.14, linen, 0.19)
  k.cyl(1.42, 2.11, -0.36, 0.175, 0.06, coral)
  k.cyl(-1.52, 1.60, -0.38, 0.17, 0.36, cream)
  k.cyl(-1.52, 1.94, -0.38, 0.195, 0.08, accent)
  k.cyl(-1.52, 2.00, -0.38, 0.065, 0.08, gold)
  k.box(1.20, 1.60, 0.36, 0.84, 0.08, 0.54, birch)
  k.box(1.20, 1.66, 0.36, 0.60, 0.26, 0.32, bread)
  for (const sx of [-0.17, 0, 0.17]) k.box(1.20 + sx, 1.89, 0.36, 0.06, 0.06, 0.24, flour, 0, 0, 0.25)
}

function kcRabbitPrep(k: Kit, _lamp: Kit, part: FurniturePart) {
  // White rabbit looking over the counter it leans on (2×1: X ∈ [-1.83, 1.91], Z ∈ [-0.86, 0.90]).
  const { coat, dark, pale, accent } = COATS.rabbit
  k.box(0, 0, -0.10, 3.36, 0.24, 1.40, dark)
  for (const fx of [0.72, 1.32]) pawFoot(k, fx, 0.56, 0.46, 0.22, 0.62, pale, PINK)
  k.box(0, 0.22, -0.10, 3.50, 1.26, 1.50, coat)

  // Three doors with carrot handles.
  for (const dx of [-1.14, 0, 1.14]) {
    k.box(dx, 0.30, 0.66, 1.06, 1.08, 0.14, accent)
    onFront(k, dx, 0.84, 0.73, 0.86, 0.88, 0.03, pale)
    onFront(k, dx + 0.26, 0.88, 0.76, 0.07, 0.16, 0.05, accent)
    carrot(k, dx + 0.26, 0.60, 0.83, 0.56, 0.08)
  }
  puffTail(k, 1.80, 0.80, -0.40)

  // Countertop (top y = 1.64), low splashback, head and forepaws.
  k.box(0, 1.48, -0.02, 3.66, 0.16, 1.66, accent)
  k.box(0, 1.62, -0.75, 3.54, 0.28, 0.14, pale)
  k.box(1.02, 1.64, -0.70, 1.10, 0.92, 0.30, coat)
  animalFace(k, 'rabbit', 1.02, 2.12, -0.55, 1.1)
  animalEars(k, 'rabbit', 1.02, 2.56, -0.72, 1.1)
  for (const sx of [-0.36, 0.36]) {
    k.box(1.02 + sx, 1.64, -0.40, 0.26, 0.17, 0.36, coat)
    for (const tx of [-0.045, 0.045]) onFront(k, 1.02 + sx + tx, 1.70, -0.22, 0.035, 0.08, 0.025, PINK)
  }

  // Chopping board (top y = 1.76) with knife, a carrot and greens.
  k.box(-0.36, 1.64, 0.10, 1.18, 0.12, 0.84, oakLight)
  chefKnife(part, 0.05)
  drawAt(k, new T.Matrix4().makeRotationZ(-Math.PI / 2).setPosition(-0.84, 1.83, -0.13), own => carrot(own, 0, 0, 0, 0.58, 0.08))
  k.cyl(-0.06, 1.74, -0.18, 0.12, 0.12, leaf, 0.09)

  // Basket of carrots.
  k.cyl(-1.40, 1.64, -0.12, 0.25, 0.24, oakLight, 0.30)
  k.cyl(-1.40, 1.83, -0.12, 0.33, 0.08, oak)
  for (const [cx, cz, up] of [[-0.14, -0.08, 0], [0.13, -0.12, 0.05], [-0.04, 0.13, 0.02], [0.16, 0.10, 0.07]]) {
    carrot(k, -1.40 + cx, 1.76 + up, -0.12 + cz, 0.52, 0.09)
  }
  // Salad bowl.
  k.cyl(1.36, 1.64, 0.28, 0.16, 0.16, pale, 0.25)
  k.box(1.32, 1.76, 0.28, 0.26, 0.12, 0.24, leaf, 0, 0, 0.4)
  k.cyl(1.44, 1.80, 0.32, 0.07, 0.10, appleRed)
}

function kcPeachStove(k: Kit, _lamp: Kit, part: FurniturePart) {
  // Peach range: two doors with whole peaches beside the oven, a large one rises behind the worktop
  // (2×1: X ∈ [-1.93, 1.93], Z ∈ [-0.86, 0.92]).
  const { skin, dark, flesh, pale, accent } = FRUITS.peach
  k.box(0, 0, -0.10, 3.60, 0.22, 1.42, dark)
  k.box(0, 0.20, -0.08, 3.72, 1.34, 1.50, accent)

  // Left bay: oven with a twig for a handle.
  k.box(-0.92, 0.28, 0.68, 1.66, 0.92, 0.14, pale)
  k.box(-0.92, 0.38, 0.71, 1.26, 0.58, 0.12, ironDark)
  k.box(-0.92, 0.45, 0.74, 1.10, 0.44, 0.10, glassDark)
  k.box(-0.70, 0.54, 0.79, 0.08, 0.26, 0.05, glint, -0.45)
  for (const bx of [-1.38, -0.46]) k.box(bx, 1.03, 0.79, 0.09, 0.07, 0.12, dark)
  cylX(k, -0.92, 1.08, 0.865, 0.05, 1.24, STEM)
  k.box(-0.28, 1.09, 0.86, 0.28, 0.08, 0.13, LEAF, 0.5)

  // Right bay: a peach on each door.
  for (const dx of [0.52, 1.34]) {
    const inward = dx < 0.93 ? 1 : -1
    k.box(dx, 0.28, 0.68, 0.78, 0.92, 0.14, pale)
    peachOn(k, 'front', dx, 0.68, 0.75, 0.62)
    k.box(dx + inward * 0.34, 0.54, 0.80, 0.055, 0.34, 0.12, STEM)
  }

  // Control strip: four knobs over the oven, leaves over the doors.
  k.box(0, 1.25, 0.68, 3.64, 0.25, 0.14, skin)
  for (const kx of [-1.42, -1.08, -0.76, -0.42]) {
    cylZ(k, kx, 1.375, 0.80, 0.075, 0.12, dark)
    cylZ(k, kx, 1.375, 0.87, 0.035, 0.04, pale)
  }
  leafOn(k, 'front', 0.75, 1.375, 0.75, 0.33, 0.14, 0.35)
  leafOn(k, 'front', 1.11, 1.375, 0.75, 0.33, 0.14, -0.35, LEAF_DARK)

  // Worktop (top y = 1.70), tiled splashback and the peach (top y = 3.03, leaves ~3.33).
  k.box(0, 1.54, -0.01, 3.86, 0.16, 1.70, pale)
  k.box(0, 1.68, -0.73, 3.80, 0.56, 0.14, skin)
  for (const [i, tx] of [-1.56, -1.04, 1.04, 1.56].entries()) {
    for (let r = 0; r < 2; r++) k.box(tx, 1.74 + r * 0.25, -0.66, 0.46, 0.20, 0.07, (i + r) % 2 ? accent : pale)
  }
  k.box(0, 2.22, -0.71, 3.84, 0.10, 0.14, dark)
  peachBoard(k, 0, 2.35, -0.715, 1.36, 0.24)
  peachCheek(k, 0, 2.35, -0.595, 1.36)

  gasHob(k, part, dark, skin)
  // Peach halves in a copper pan on the right burner.
  k.cyl(-0.52, 1.82, 0.06, 0.27, 0.12, copper, 0.30)
  k.cyl(-0.52, 1.84, 0.06, 0.235, 0.12, ironDark)
  for (let i = 0; i < 3; i++) {
    const a = (i * 2 * Math.PI) / 3
    k.cyl(-0.52 + Math.sin(a) * 0.12, 1.90, 0.06 + Math.cos(a) * 0.12, 0.09, 0.10, flesh)
    k.cyl(-0.52 + Math.sin(a) * 0.12, 1.96, 0.06 + Math.cos(a) * 0.12, 0.04, 0.07, PIT)
  }
  k.box(-0.30, 1.84, 0.34, 0.10, 0.07, 0.38, brass, 0, 0, 0.46)

  // Steel sink with a swan-neck tap.
  k.box(0.84, 1.70, 0.02, 1.14, 0.08, 0.90, steelLight)
  k.box(0.84, 1.72, 0.04, 0.90, 0.09, 0.66, steelDark)
  k.cyl(0.84, 1.79, 0.04, 0.10, 0.05, ironDark)
  k.cyl(0.84, 1.70, -0.46, 0.08, 0.60, chrome, 0.075)
  k.box(0.84, 2.22, -0.28, 0.14, 0.12, 0.46, chrome)
  k.cyl(0.84, 2.06, -0.12, 0.055, 0.20, chrome)
  for (const sx of [-0.20, 0.20]) k.box(0.84 + sx, 1.70, -0.46, 0.12, 0.18, 0.12, brass)

  // Two jars of peach jam and a peach.
  for (const jz of [-0.42, 0.02]) {
    k.cyl(1.66, 1.70, jz, 0.17, 0.32, orange)
    k.box(1.66, 1.77, jz + 0.10, 0.20, 0.16, 0.17, pale)
    k.cyl(1.66, 2.00, jz, 0.195, 0.09, skin)
    k.box(1.66, 2.08, jz, 0.20, 0.06, 0.11, LEAF, 0.25)
  }
  peachBall(k, 1.65, 1.70, 0.46, 0.20)
}

function kcLemonBench(k: Kit, _lamp: Kit, part: FurniturePart) {
  // Yellow pastry bench: two doors are slices of lemon, open shelves with lemons on the right
  // (2×1: X ∈ [-1.94, 1.97], Z ∈ [-0.85, 0.83]).
  const { skin, dark, flesh, pale } = FRUITS.lemon
  k.box(0, 0, -0.06, 3.44, 0.20, 1.36, LEAF_DARK)
  k.box(-0.66, 0.18, -0.06, 2.36, 1.28, 1.46, skin)
  for (const dx of [-1.25, -0.07]) {
    k.box(dx, 0.28, 0.62, 1.12, 1.06, 0.14, pale)
    lemonSliceOn(k, 'front', dx, 0.81, 0.69, 0.88)
    k.box(dx + (dx < -0.66 ? 0.50 : -0.50), 0.62, 0.74, 0.07, 0.38, 0.12, LEAF_DARK)
  }
  lemonSliceOn(k, 'left', -1.84, 0.82, -0.06, 0.90)

  // Open bay: a crate of lemons below, juice and a flour sack above.
  k.box(1.16, 0.18, -0.06, 1.36, 0.16, 1.42, skin)
  k.box(1.10, 0.30, -0.66, 1.24, 1.16, 0.12, pale)
  k.box(1.79, 0.30, -0.06, 0.14, 1.16, 1.42, skin)
  lemonOn(k, 'right', 1.86, 0.84, -0.06, 0.80)
  k.box(1.13, 0.82, -0.05, 1.26, 0.10, 1.26, pale)
  k.box(1.12, 0.32, 0.06, 1.04, 0.24, 0.92, oakLight)
  k.box(1.12, 0.39, 0.49, 1.10, 0.10, 0.12, oak)
  for (const [lx, lz] of [[0.86, 0.32], [1.37, 0.28]]) lemonBall(k, lx, 0.47, lz, 0.16, false)
  k.cyl(0.84, 0.92, 0.22, 0.17, 0.32, flesh)
  k.cyl(0.84, 1.22, 0.22, 0.195, 0.09, LEAF)
  k.box(1.36, 0.92, 0.12, 0.52, 0.36, 0.48, linen)
  onFront(k, 1.36, 1.09, 0.36, 0.28, 0.18, 0.03, skin)
  k.cyl(1.36, 1.26, 0.12, 0.12, 0.14, linen, 0.18)
  k.cyl(1.36, 1.28, 0.12, 0.165, 0.05, LEAF)

  // Worktop (top y = 1.60) in a yellow band, leaves along the low gallery at the back.
  k.box(0, 1.44, -0.01, 3.84, 0.16, 1.64, pale)
  k.box(0, 1.47, -0.01, 3.88, 0.08, 1.68, skin)
  k.box(0, 1.58, -0.74, 3.60, 0.34, 0.14, skin)
  for (let i = 0; i < 7; i++) leafOn(k, 'front', -1.50 + i * 0.50, 1.77, -0.67, 0.42, 0.16, i % 2 ? 0.35 : -0.35, i % 2 ? LEAF_DARK : LEAF)
  pastryZone(k, part, 0.40)

  // Canister and a lemon on the left.
  k.cyl(-1.54, 1.60, -0.36, 0.18, 0.36, pale)
  k.cyl(-1.54, 1.94, -0.36, 0.205, 0.08, dark)
  k.cyl(-1.54, 2.00, -0.36, 0.065, 0.08, LEAF_DARK)
  lemonBall(k, -1.56, 1.60, 0.32, 0.17)
  // Lemon tart, a spare lemon and the juicer with half a lemon on its cone.
  k.cyl(1.02, 1.60, 0.24, 0.33, 0.15, bread, 0.39)
  k.cyl(1.02, 1.68, 0.24, 0.33, 0.09, flesh)
  lemonSliceOn(k, 'top', 1.02, 1.77, 0.24, 0.52)
  lemonBall(k, 0.92, 1.60, -0.36, 0.18)
  k.cyl(1.56, 1.60, -0.26, 0.18, 0.18, LEAF, 0.27)
  k.cyl(1.56, 1.74, -0.26, 0.22, 0.06, flesh)
  k.box(1.83, 1.68, -0.26, 0.12, 0.07, 0.10, LEAF_DARK)
  k.cyl(1.56, 1.78, -0.26, 0.14, 0.12, pale, 0.08)
  k.cyl(1.56, 1.86, -0.26, 0.16, 0.16, skin, 0.08)
  k.cyl(1.56, 2.00, -0.26, 0.055, 0.06, dark)
}

// Bar stool with a slice of watermelon for a seat (seat top y = 1.18), facing -Z, a rind back on its +Z side.
function melonStool(k: Kit, x: number, z: number) {
  const { skin, dark, flesh } = FRUITS.melon
  for (const sx of [-0.25, 0.25]) for (const sz of [-0.25, 0.25]) k.cyl(x + sx, 0, z + sz, 0.08, 1.00, dark)
  for (const side of [-0.25, 0.25]) {
    k.box(x, 0.38, z + side, 0.52, 0.10, 0.10, skin)
    k.box(x + side, 0.40, z, 0.09, 0.10, 0.52, skin)
  }
  k.cyl(x, 0.96, z, 0.40, 0.12, skin)
  melonRoundOn(k, 'top', x, 1.08, z, 0.74)
  for (const sx of [-0.22, 0.22]) k.box(x + sx, 1.02, z + 0.30, 0.11, 0.34, 0.09, dark)
  k.box(x, 1.30, z + 0.30, 0.66, 0.20, 0.14, skin)
  k.box(x, 1.32, z + 0.23, 0.58, 0.16, 0.06, flesh)
  for (const dx of [-0.20, 0, 0.20]) k.box(x + dx, 1.32, z + 0.36, 0.10, 0.16, 0.07, dark)
}

function kcMelonIsland(k: Kit) {
  // Island as half a watermelon with a bar top and two slice stools (2×2: X ∈ [-1.94, 1.94], Z ∈ [-1.61, 1.64]).
  const { skin, dark, pale, flesh } = FRUITS.melon
  roundEnded(k, 0, 0, -0.66, 0.80, 0.78, 0.24, dark)
  rindBand(k, 0, 0.20, -0.66, 0.80, 0.87, 1.24)
  rindStripesOn(k, 'front', 0, 0.82, 0.21, 1.60, 1.24, 4)
  drawAt(k, new T.Matrix4().makeRotationY(Math.PI).setPosition(0, 0, -0.66), own => rindStripesOn(own, 'front', 0, 0.82, 0.87, 1.60, 1.24, 4))
  for (const cx of [-1.00, 1.00]) k.box(cx, 0.98, 0.34, 0.20, 0.46, 0.50, dark)

  // Bar top: striped rind round a pale worktop (top y = 1.66). Keep it clear behind the props: CHOPPING puts a board there.
  rindBand(k, 0, 1.42, -0.37, 0.70, 1.21, 0.17, [-0.48, 0, 0.48])
  roundEnded(k, 0, 1.50, -0.37, 0.724, 1.12, 0.16, pale)

  melonStool(k, -0.92, 1.24)
  melonStool(k, 0.92, 1.24)

  // Half a melon on the right end, slices on a plate on the left, a jug of juice between them.
  k.cyl(1.22, 1.63, -0.42, 0.21, 0.37, skin, 0.40)
  melonRoundOn(k, 'top', 1.22, 2.00, -0.42, 0.76)
  k.cyl(-1.16, 1.63, -0.40, 0.44, 0.07, pureWhite)
  melonWedge(k, -1.26, 1.69, -0.54, 0.48, 0.08)
  melonWedge(k, -1.06, 1.69, -0.26, 0.48, 0.08)
  k.cyl(0.08, 1.66, -0.14, 0.17, 0.36, flesh, 0.14)
  k.cyl(0.08, 2.00, -0.14, 0.16, 0.07, pale)
  k.box(0.29, 1.74, -0.14, 0.12, 0.24, 0.09, skin)
  k.cyl(-0.32, 1.66, 0.12, 0.085, 0.18, flesh, 0.10)
}

// ============================================================================
// Kitchen — Dining Tables & Chairs (13)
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

// Cup & saucer.
const teaSetting = (saucer: number, cup: number, drink: number, fill = 0.03): PlaceSetting => ({
  dish: k => k.cyl(0, 0, 0, 0.14, 0.045, saucer, 0.14),
  food: null,
  cup: { x: 0, y: 0.04, z: 0, h: 0.13, rim: 0.10 },
  drawCup: (k, x, y, z) => k.cyl(x, y, z, 0.09, 0.12, cup, 0.10),
  drawDrink: (k, x, y, z) => k.cyl(x, y + 0.10, z, 0.075, fill, drink, 0.075),
})

function onDiagonals(y: number, r: number): TableTop['places'] {
  return [
    { x: r, y, z: r, ry: -Math.PI * 0.75 },
    { x: -r, y, z: r, ry: Math.PI * 0.75 },
    { x: r, y, z: -r, ry: -Math.PI * 0.25 },
    { x: -r, y, z: -r, ry: Math.PI * 0.25 },
  ]
}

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
    setting: teaSetting(pureWhite, ivory, coffee),
    places: onDiagonals(1.60, 0.52),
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
  kdDogTable: {
    middle(k) {
      // Red bowl of biscuits and a milk bottle, both on the bone of the table top.
      k.cyl(-0.12, 1.69, 0, 0.19, 0.16, coral, 0.23)
      k.cyl(-0.12, 1.82, 0, 0.25, 0.06, cream)
      k.cyl(-0.12, 1.84, 0, 0.20, 0.06, breadCrust)
      k.box(-0.18, 1.87, 0.05, 0.20, 0.08, 0.08, bread, 0, 0, 0.5)
      k.box(-0.05, 1.86, -0.06, 0.18, 0.13, 0.08, peach, 0, 0, -0.6)
      k.cyl(0.27, 1.69, 0, 0.085, 0.24, pureWhite)
      k.cyl(0.27, 1.91, 0, 0.085, 0.08, pureWhite, 0.055)
      k.cyl(0.27, 1.98, 0, 0.065, 0.06, skyBlue)
    },
    setting: dinnerSetting(0.25, 0.055, coral, 0.19, 0.04, 0.29, { y: 0.065, w: 0.18, h: 0.055, d: 0.14, color: breadCrust }),
    places: onFourSides(1.68, 0.72),
  },
  kdCatTable: {
    middle(k) {
      // Ball of yarn, milk jug and an open tin of fish.
      yarn(k, -0.15, 1.67, -0.08, 0.17, PINK, velvetRose)
      k.cyl(0.18, 1.67, -0.10, 0.11, 0.24, pureWhite, 0.085)
      k.cyl(0.18, 1.89, -0.10, 0.085, 0.09, pureWhite, 0.11)
      k.box(0.31, 1.74, -0.10, 0.08, 0.16, 0.06, skyBlue)
      k.cyl(0.06, 1.67, 0.17, 0.15, 0.11, skyBlue)
      k.cyl(0.06, 1.71, 0.17, 0.12, 0.09, steelLight)
      k.box(0.06, 1.77, 0.17, 0.15, 0.06, 0.06, coralLight, 0, 0, 0.4)
    },
    setting: dinnerSetting(0.25, 0.055, skyBlue, 0.19, 0.04, 0.29, { y: 0.065, w: 0.20, h: 0.055, d: 0.10, color: coralLight }),
    places: onFourSides(1.66, 0.72),
  },
  kdHamsterTable: {
    middle(k) {
      // Honey pot and a bowl with sunflower seeds.
      k.cyl(-0.12, 1.60, -0.10, 0.15, 0.24, gold, 0.17)
      k.cyl(-0.12, 1.82, -0.10, 0.19, 0.07, walnut)
      k.cyl(-0.12, 1.87, -0.10, 0.06, 0.07, leaf)
      k.cyl(0.13, 1.60, 0.10, 0.14, 0.12, cream, 0.20)
      k.cyl(0.13, 1.69, 0.10, 0.165, 0.05, walnutLight)
      sunflowerSeed(k, 0.08, 1.72, 0.08, 0.22)
      sunflowerSeed(k, 0.20, 1.72, 0.14, 0.19)
    },
    setting: teaSetting(lemon, pureWhite, bread, 0.04),
    places: onDiagonals(1.60, 0.52),
  },
  kdSheepTable: {
    middle(k) {
      // Two bottles of milk and a wheel of cheese.
      milkBottle(k, -0.20, 1.66, -0.12)
      milkBottle(k, 0.04, 1.66, -0.20)
      k.cyl(0.08, 1.66, 0.10, 0.20, 0.05, oak)
      k.cyl(0.08, 1.69, 0.10, 0.16, 0.15, lemon)
      k.box(0.17, 1.79, 0.15, 0.12, 0.10, 0.12, pureWhite, 0, 0, 0.6)
    },
    setting: dinnerSetting(0.25, 0.055, mintDark, 0.19, 0.04, 0.29, { y: 0.065, w: 0.18, h: 0.055, d: 0.14, color: bread }),
    places: onFourSides(1.66, 0.72),
  },
  kdRabbitTable: {
    middle(k) {
      // Pink planter with three carrots.
      k.cyl(0, 1.64, 0, 0.20, 0.18, blush, 0.27)
      k.cyl(0, 1.79, 0, 0.29, 0.07, pureWhite)
      k.cyl(0, 1.82, 0, 0.24, 0.06, soil)
      carrot(k, -0.11, 1.74, 0.06, 0.48, 0.09)
      carrot(k, 0.12, 1.78, 0.08, 0.48, 0.09)
      carrot(k, 0.01, 1.80, -0.12, 0.52, 0.09)
    },
    setting: dinnerSetting(0.25, 0.055, blush, 0.19, 0.04, 0.29, { y: 0.065, w: 0.18, h: 0.055, d: 0.14, color: orange }),
    places: onFourSides(1.64, 0.70),
  },
  kdPeachTable: {
    middle(k) {
      // Basket of peaches.
      k.cyl(0, 1.64, 0, 0.22, 0.14, oakLight, 0.28)
      k.cyl(0, 1.75, 0, 0.31, 0.06, oak)
      for (let i = 0; i < 3; i++) {
        const a = (i * 2 * Math.PI) / 3
        peachBall(k, Math.sin(a) * 0.19, 1.77, Math.cos(a) * 0.19, 0.16)
      }
    },
    setting: dinnerSetting(0.25, 0.055, FRUITS.peach.dark, 0.19, 0.04, 0.29, { y: 0.065, w: 0.18, h: 0.055, d: 0.14, color: FRUITS.peach.flesh }),
    places: onFourSides(1.64, 0.70),
  },
  kdLemonTable: {
    middle(k) {
      // Jug of lemonade and a lemon.
      k.cyl(-0.12, 1.60, -0.12, 0.15, 0.34, FRUITS.lemon.flesh, 0.12)
      k.cyl(-0.12, 1.92, -0.12, 0.145, 0.07, LEAF)
      k.box(-0.30, 1.68, -0.12, 0.10, 0.22, 0.09, LEAF_DARK)
      lemonBall(k, 0.10, 1.60, 0.17, 0.16)
    },
    setting: teaSetting(LEAF, pureWhite, FRUITS.lemon.skin, 0.04),
    places: onDiagonals(1.60, 0.52),
  },
  kdMelonTable: {
    middle(k) {
      // Half a melon, a jug of juice and a board with two slices.
      const { skin, flesh, pale } = FRUITS.melon
      k.cyl(0, 1.62, 0, 0.16, 0.22, skin, 0.28)
      melonRoundOn(k, 'top', 0, 1.84, 0, 0.52)
      k.cyl(-1.04, 1.60, 0, 0.16, 0.36, flesh, 0.13)
      k.cyl(-1.04, 1.94, 0, 0.155, 0.07, pale)
      k.box(-1.23, 1.70, 0, 0.10, 0.22, 0.09, skin)
      k.box(1.04, 1.60, 0, 0.70, 0.08, 0.48, birch)
      melonWedge(k, 0.92, 1.68, -0.11, 0.42, 0.06)
      melonWedge(k, 1.16, 1.68, 0.11, 0.42, 0.06)
    },
    setting: dinnerSetting(0.25, 0.055, FRUITS.melon.skin, 0.19, 0.04, 0.29, { y: 0.065, w: 0.18, h: 0.055, d: 0.14, color: FRUITS.melon.flesh }),
    places: onLongSides(0.96, 1.62, 0.62),
  },
} satisfies Record<string, TableTop>

// Everything on the table, with a setting at every seat.
function layAll(k: Kit, { middle, setting, places }: TableTop) {
  middle(k)
  for (const { x, y, z, ry } of places) {
    const place = new T.Matrix4().makeRotationY(ry).setPosition(x, y, z)
    drawAt(k, place, own => {
      setting.dish(own)
      const { food, cup } = setting
      if (food) own.box(0, food.y, 0, food.w, food.h, food.d, food.color)
      setting.drawCup(own, cup.x, cup.y, cup.z)
      setting.drawDrink?.(own, cup.x, cup.y, cup.z)
    })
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

// Backrest shaped as an animal's head with a face on both sides. `y` is its underside, z the middle of its depth d.
function headrest(k: Kit, kind: Animal, y: number, z: number, s: number, d: number, earZ = z) {
  k.box(0, y, z, s, 0.84 * s, d, COATS[kind].coat)
  animalFace(k, kind, 0, y + 0.42 * s, z + d / 2, s)
  animalEars(k, kind, 0, y + 0.84 * s, earZ, s)
  drawAt(k, new T.Matrix4().makeRotationY(Math.PI).setPosition(0, 0, z), own => animalFace(own, kind, 0, y + 0.42 * s, d / 2, s))
}

// The animal chairs face +Z and stand on their own centre.

// Seat top y = 1.02, back top y = 1.94.
function dogChair(k: Kit) {
  const { coat, dark, pale, accent } = COATS.dog
  for (const sx of [-0.30, 0.30]) {
    k.box(sx, 0, 0.28, 0.14, 0.84, 0.14, dark)
    pawFoot(k, sx, 0.29, 0.22, 0.12, 0.24, pale, dark)
    k.box(sx, 0, -0.40, 0.12, 1.40, 0.12, dark)
    k.box(sx, 0.32, -0.06, 0.09, 0.10, 0.60, dark)
  }
  k.box(0, 0.80, 0, 0.84, 0.14, 0.78, coat)
  k.box(0, 0.90, 0.03, 0.72, 0.12, 0.66, accent)
  // Collar, tag and head.
  k.box(0, 1.17, -0.40, 0.68, 0.16, 0.20, accent)
  headrest(k, 'dog', 1.30, -0.40, 0.76, 0.16)
  drawAt(k, new T.Matrix4().makeRotationY(Math.PI).setPosition(0, 0, -0.40), own => discOnFront(own, 0, 1.22, 0.10, 0.07, 0.03, gold))
}

// Seat top y = 1.00, ears up to 2.05, tail hanging behind.
function catChair(k: Kit) {
  const { coat, dark, pale, accent } = COATS.cat
  for (const sx of [-0.30, 0.30]) {
    k.box(sx, 0, 0.28, 0.15, 0.82, 0.15, coat)
    k.box(sx, 0.46, 0.28, 0.19, 0.12, 0.19, dark)
    pawFoot(k, sx, 0.29, 0.23, 0.12, 0.24, pale, dark)
    k.box(sx, 0, -0.44, 0.12, 1.34, 0.12, dark)
    k.box(sx, 0.30, -0.08, 0.09, 0.10, 0.64, dark)
  }
  k.box(0, 0.78, -0.02, 0.84, 0.14, 0.78, coat)
  k.box(0, 0.88, 0.02, 0.72, 0.12, 0.66, accent)
  headrest(k, 'cat', 1.24, -0.44, 0.76, 0.204, -0.4508)
  k.box(0, 0.80, -0.44, 0.10, 0.10, 0.18, coat)
  k.box(0, 0.42, -0.53, 0.13, 0.52, 0.13, coat)
  k.box(0.11, 0.32, -0.53, 0.30, 0.14, 0.17, dark)
}

// Seat top y = 1.04, round seat, ears up to 2.03.
function hamsterChair(k: Kit) {
  const { coat, dark, accent } = COATS.hamster
  for (const sx of [-0.25, 0.25]) {
    for (const sz of [-0.22, 0.24]) {
      k.cyl(sx, 0, sz, 0.08, 0.88, dark)
      k.box(sx, 0, sz + 0.03, 0.21, 0.10, 0.23, PINK)
    }
    k.box(sx, 0.80, -0.43, 0.12, 0.54, 0.12, dark)
  }
  k.cyl(0, 0.84, 0, 0.40, 0.14, coat)
  k.cyl(0, 0.95, 0, 0.35, 0.09, accent)
  k.box(0, 0.86, -0.38, 0.66, 0.10, 0.16, coat)
  headrest(k, 'hamster', 1.26, -0.43, 0.74, 0.22)
}

// Seat top y = 1.00, wool round the seat, curls up to 1.97.
function sheepChair(k: Kit) {
  const { coat, dark, pale, accent } = COATS.sheep
  for (const sx of [-0.28, 0.28]) {
    hoofLeg(k, sx, 0.24, 0.84, 0.14)
    hoofLeg(k, sx, -0.30, 0.84, 0.14)
    k.box(sx, 0.80, -0.41, 0.11, 0.52, 0.10, pale)
  }
  k.box(0, 0.80, -0.03, 0.74, 0.12, 0.72, dark)
  for (const [x, len] of [[-0.23, 0.12], [0, 0.17], [0.23, 0.12]]) cylZ(k, x, 0.85, 0.32, 0.13, len, coat)
  for (const side of [-1, 1]) curlsX(k, side * 0.36, 0.85, -0.28, 0.24, 3, 0.13, 0.10)
  k.box(0, 0.88, 0, 0.66, 0.12, 0.62, accent)
  headrest(k, 'sheep', 1.26, -0.41, 0.72, 0.14, -0.45)
}

// Seat top y = 1.06, ears up to 2.16, fluffy tail behind.
function rabbitChair(k: Kit) {
  const { coat, dark, pale, accent } = COATS.rabbit
  for (const sx of [-0.30, 0.30]) {
    k.box(sx, 0, 0.27, 0.14, 0.84, 0.14, coat)
    pawFoot(k, sx, 0.28, 0.21, 0.13, 0.30, pale, PINK)
    k.box(sx * 0.8, 0, -0.41, 0.16, 0.12, 0.15, dark)
    k.box(sx * 0.8, 0, -0.41, 0.12, 1.28, 0.10, coat)
  }
  k.box(0, 0.80, -0.01, 0.84, 0.14, 0.78, coat)
  k.box(0, 0.92, 0.01, 0.72, 0.14, 0.68, accent)
  headrest(k, 'rabbit', 1.20, -0.41, 0.66, 0.14)
  cylZ(k, 0, 0.94, -0.48, 0.17, 0.14, coat)
  cylZ(k, 0, 0.94, -0.51, 0.11, 0.16, dark)
}

// Chairs on the four sides of a table, in the order +Z, -Z, +X, -X.
function chairsOnSides(part: FurniturePart, r: number, draw: (own: Kit) => void) {
  for (const [i, [x, z, ry]] of ([[0, r, Math.PI], [0, -r, 0], [r, 0, -Math.PI / 2], [-r, 0, Math.PI / 2]] as const).entries()) {
    drawAt(chairKit(part, i, x, z), new T.Matrix4().makeRotationY(ry).setPosition(x, 0, z), draw)
  }
}

// Square top with rounded corners, 2.06 wide.
function roundedSlab(k: Kit, y: number, h: number, c: number) {
  k.box(0, y, 0, 2.06, h, 1.62, c)
  k.box(0, y, 0, 1.62, h, 2.06, c)
  for (const sx of [-0.81, 0.81]) for (const sz of [-0.81, 0.81]) k.cyl(sx, y, sz, 0.22, h - 0.02, c)
}

// Repeats a drawing on the four sides of a square table.
function onEachSide(k: Kit, draw: (own: Kit) => void) {
  for (let i = 0; i < 4; i++) drawAt(k, new T.Matrix4().makeRotationY(i * Math.PI / 2), draw)
}

// Flat inlay in a corner of a table top or on a quilt, its length along the turned X axis.
function inlayAt(k: Kit, x: number, y: number, z: number, ry: number, draw: (own: Kit) => void) {
  drawAt(k, new T.Matrix4().makeRotationY(ry).setPosition(x, y, z), draw)
}

// Bone lying along X, r the radius of a knob. Reaches 0.04 above y.
function boneInlay(k: Kit, x: number, y: number, z: number, len: number, r: number, c: number) {
  k.box(x, y - 0.06, z, len - r * 2, 0.08, r * 1.34, c)
  for (const side of [-1, 1]) for (const sz of [-1, 1]) k.cyl(x + side * (len / 2 - r), y - 0.06, z + sz * r * 0.96, r, 0.10, c)
}

// Fish seen from the side, 0.52 long. Reaches 0.02 above its origin, the eye 0.04.
function fishInlay(k: Kit) {
  const { accent } = COATS.cat
  k.box(0.02, -0.04, 0, 0.26, 0.06, 0.15, accent)
  k.box(0.15, -0.04, 0, 0.106, 0.06, 0.106, accent, 0, 0, Math.PI / 4)
  k.box(-0.17, -0.04, 0, 0.12, 0.06, 0.12, accent, 0, 0, Math.PI / 4)
  k.box(0.13, -0.02, -0.02, 0.035, 0.06, 0.035, INK)
}

// Carrot of length len, its leaves at the +X end. Reaches 0.02 above its origin.
function carrotInlay(k: Kit, len: number) {
  k.box(0.08 * len, -0.04, 0, 0.42 * len, 0.06, 0.30 * len, orange)
  k.box(-0.24 * len, -0.04, 0, 0.26 * len, 0.06, 0.18 * len, orange)
  k.box(-0.42 * len, -0.04, 0, 0.14 * len, 0.06, 0.08 * len, orange)
  for (const side of [-1, 1]) k.box(0.44 * len, -0.04, side * 0.07 * len, 0.26 * len, 0.06, 0.08 * len, leaf, 0, 0, -side * 0.4)
}

function kdDogTable(k: Kit, _lamp: Kit, part: FurniturePart, display: Kit) {
  // Rounded square table on four paws, with a bone and paw prints let into its top (2×2: X,Z ∈ [-1.93, 1.93]).
  const { coat, dark, pale, accent } = COATS.dog
  for (const sx of [-0.76, 0.76]) {
    for (const sz of [-0.76, 0.76]) {
      k.box(sx, 0, sz, 0.22, 1.40, 0.22, coat)
      pawFoot(k, sx, sz + 0.03, 0.38, 0.18, 0.42, pale, dark)
    }
  }
  // Apron as a red collar with a gold tag on each side.
  k.box(0, 1.28, 0, 1.78, 0.22, 1.78, accent)
  onEachSide(k, own => discOnFront(own, 0, 1.37, 0.89, 0.08, 0.03, gold))
  // Slab with rounded corners (top y = 1.66) and a cream field (top y = 1.68).
  roundedSlab(k, 1.48, 0.18, coat)
  k.box(0, 1.60, 0, 1.76, 0.08, 1.76, pale)
  // Inlays, clear of the plates and trays: bone (top y = 1.72) and paw prints (top y = 1.70).
  boneInlay(k, 0, 1.68, 0, 0.81, 0.135, dark)
  for (const sx of [-0.66, 0.66]) for (const sz of [-0.66, 0.66]) pawOnTop(k, sx, 1.68, sz, 0.34, dark, 0.02)

  chairsOnSides(part, 1.34, dogChair)

  layAll(display, tableTops.kdDogTable)
}

function kdCatTable(k: Kit, _lamp: Kit, part: FurniturePart, display: Kit) {
  // Tabby table on four paws with fish and paw prints in its top, four cat chairs (2×2: X,Z ∈ [-1.97, 1.97]).
  const { coat, dark, pale, accent } = COATS.cat
  for (const sx of [-0.76, 0.76]) {
    for (const sz of [-0.76, 0.76]) {
      k.box(sx, 0, sz, 0.22, 1.40, 0.22, coat)
      for (const sy of [0.52, 0.86]) k.box(sx, sy, sz, 0.26, 0.13, 0.26, dark)
      pawFoot(k, sx, sz + 0.03, 0.38, 0.18, 0.42, pale, dark)
    }
  }
  k.box(0, 1.28, 0, 1.78, 0.22, 1.78, accent)
  // Slab (top y = 1.64) with stripes over its edge, cream field (top y = 1.66).
  roundedSlab(k, 1.48, 0.16, coat)
  onEachSide(k, own => {
    for (const sx of [-0.60, -0.20, 0.20, 0.60]) own.box(sx, 1.53, 0.97, 0.13, 0.13, 0.16, dark)
  })
  k.box(0, 1.58, 0, 1.76, 0.08, 1.76, pale)
  // Inlays clear of the plates and trays (top y = 1.68, eyes 1.70).
  k.cyl(0, 1.60, 0, 0.40, 0.08, accent)
  for (const side of [-1, 1]) {
    pawOnTop(k, side * 0.66, 1.66, -side * 0.66, 0.36, PINK, 0.02)
    inlayAt(k, side * 0.67, 1.66, side * 0.67, Math.PI / 4, fishInlay)
  }
  chairsOnSides(part, 1.32, catChair)

  layAll(display, tableTops.kdCatTable)
}

function kdHamsterTable(k: Kit, _lamp: Kit, part: FurniturePart, display: Kit) {
  // Sunflower on its stem as a round table, four hamster chairs on the diagonals (2×2: X,Z ∈ [-1.67, 1.67]).
  const { coat, dark, accent } = COATS.hamster
  k.cyl(0, 0, 0, 0.58, 0.12, tatamiRim)
  k.cyl(0, 0.10, 0, 0.44, 0.10, tatami)
  k.cyl(0, 0.16, 0, 0.17, 1.20, leafDark)
  for (const side of [-1, 1]) {
    k.box(side * 0.30, 0.56, side * 0.06, 0.44, 0.09, 0.26, leaf, side * 0.5)
    k.box(side * 0.06, 0.88, -side * 0.28, 0.24, 0.09, 0.40, leaf, 0, side * 0.5)
  }
  k.cyl(0, 1.30, 0, 0.30, 0.16, leaf, 0.46)
  // Two rings of petals round the seed head (top y = 1.60).
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI) / 8
    k.box(Math.sin(a) * 0.95, 1.47, Math.cos(a) * 0.95, 0.27, i % 2 ? 0.05 : 0.09, 0.32, i % 2 ? orange : accent, 0, 0, a)
  }
  k.cyl(0, 1.44, 0, 0.94, 0.16, walnut)
  // Seeds let into the free quarters between the trays (top y = 1.62).
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2
    for (const [r, off] of [[0.72, 0], [0.60, 0.10], [0.60, -0.10]]) {
      k.box(Math.sin(a) * r + Math.cos(a) * off, 1.56, Math.cos(a) * r - Math.sin(a) * off, 0.07, 0.06, 0.13, coat, 0, 0, a)
    }
  }
  k.cyl(0, 1.56, 0, 0.34, 0.06, dark)

  const d = 1.02
  for (const [i, [sx, sz, turn]] of ([[1, 1, -0.75], [-1, 1, 0.75], [1, -1, -0.25], [-1, -1, 0.25]] as const).entries()) {
    const x = sx * d
    const z = sz * d
    drawAt(chairKit(part, i, x, z), new T.Matrix4().makeRotationY(turn * Math.PI).setPosition(x, 0, z), hamsterChair)
  }

  layAll(display, tableTops.kdHamsterTable)
}

function kdSheepTable(k: Kit, _lamp: Kit, part: FurniturePart, display: Kit) {
  // Meadow on a woolly table, four sheep chairs (2×2: X,Z ∈ [-1.97, 1.97]).
  const { coat, dark, pale, accent } = COATS.sheep
  for (const sx of [-0.74, 0.74]) for (const sz of [-0.74, 0.74]) hoofLeg(k, sx, sz, 1.40, 0.22)
  k.box(0, 1.24, 0, 1.70, 0.26, 1.70, pale)
  // Skirt of wool under the slab.
  onEachSide(k, own => curlsZ(own, -0.72, 1.36, 0.85, 0.36, 5, 0.19, 0.16))
  // White slab (top y = 1.64), green field (top y = 1.66).
  roundedSlab(k, 1.48, 0.16, coat)
  k.box(0, 1.58, 0, 1.76, 0.08, 1.76, accent)
  // Clouds and flowers clear of the plates and trays (top y = 1.70).
  for (const sx of [-1, 1]) {
    k.cyl(sx * 0.66, 1.60, sx * 0.66, 0.12, 0.10, coat)
    for (const side of [-1, 1]) k.cyl(sx * 0.66 + side * 0.11, 1.60, sx * 0.66 - side * 0.11, 0.08, 0.08, coat)
    for (const [dx, dz] of [[0, 0], [0.13, -0.14], [-0.13, 0.10]]) {
      const x = sx * 0.66 + dx, z = -sx * 0.66 + dz
      k.box(x, 1.60, z, 0.10, 0.08, 0.10, pureWhite, 0, 0, 0.5)
      k.cyl(x, 1.62, z, 0.028, 0.08, gold)
    }
  }
  k.cyl(0, 1.60, 0, 0.40, 0.08, dark)
  chairsOnSides(part, 1.34, sheepChair)

  layAll(display, tableTops.kdSheepTable)
}

function kdRabbitTable(k: Kit, _lamp: Kit, part: FurniturePart, display: Kit) {
  // Cream table on rabbit's feet with carrots let into its corners, four rabbit chairs (2×2: X,Z ∈ [-1.98, 1.98]).
  const { coat, dark, pale, accent } = COATS.rabbit
  for (const sx of [-0.76, 0.76]) {
    for (const sz of [-0.74, 0.74]) {
      k.box(sx, 0, sz, 0.22, 1.40, 0.22, coat)
      k.box(sx, 0.92, sz, 0.26, 0.12, 0.26, accent)
      pawFoot(k, sx, sz + 0.04, 0.36, 0.19, 0.46, pale, PINK)
    }
  }
  k.box(0, 1.28, 0, 1.78, 0.22, 1.78, accent)
  // Pink slab (top y = 1.62), cream field (top y = 1.64).
  roundedSlab(k, 1.48, 0.14, accent)
  k.box(0, 1.56, 0, 1.76, 0.08, 1.76, ivory)
  // Inlays clear of the plates and trays (top y = 1.66).
  k.cyl(0, 1.58, 0, 0.36, 0.08, dark)
  for (const [sx, sz, ry] of [[1, 1, -0.25], [-1, 1, -0.75], [1, -1, 0.25], [-1, -1, 0.75]]) {
    inlayAt(k, sx * 0.655, 1.64, sz * 0.655, ry * Math.PI, own => carrotInlay(own, 0.44))
  }
  chairsOnSides(part, 1.38, rabbitChair)

  layAll(display, tableTops.kdRabbitTable)
}

// The fruit chairs face +Z and stand on their own centre.

// Seat top y = 1.06, back top y = 1.91, leaves up to 2.05.
function peachChair(k: Kit) {
  const { skin, dark, pale } = FRUITS.peach
  for (const sx of [-0.30, 0.30]) {
    k.box(sx, 0, 0.27, 0.14, 0.84, 0.14, STEM)
    k.box(sx, 0, 0.27, 0.19, 0.12, 0.19, dark)
    k.box(sx * 0.8, 0, -0.375, 0.13, 1.38, 0.18, STEM)
  }
  k.box(0, 0.80, -0.01, 0.84, 0.14, 0.78, skin)
  k.box(0, 0.92, 0.01, 0.72, 0.14, 0.68, pale)
  peachBoard(k, 0, 1.56, -0.375, 0.70, 0.13)
  peachCheek(k, 0, 1.56, -0.31, 0.70)
  drawAt(k, new T.Matrix4().makeRotationY(Math.PI).setPosition(0, 0, -0.375), own => peachCheek(own, 0, 1.56, 0.065, 0.70))
}

// Seat top y = 1.04, round seat, slice up to 2.00, leaves above it.
function lemonChair(k: Kit) {
  const { skin, dark, accent } = FRUITS.lemon
  for (const sx of [-0.25, 0.25]) {
    for (const sz of [-0.22, 0.24]) k.cyl(sx, 0, sz, 0.08, 0.88, LEAF_DARK)
    k.box(sx, 0.86, -0.41, 0.12, 0.56, 0.08, LEAF_DARK)
  }
  k.cyl(0, 0.84, 0, 0.40, 0.14, skin)
  k.cyl(0, 0.95, 0, 0.35, 0.09, accent)
  k.box(0, 0.86, -0.37, 0.66, 0.10, 0.18, LEAF_DARK)
  cylZ(k, 0, 1.62, -0.41, 0.35, 0.10, dark)
  lemonSliceOn(k, 'front', 0, 1.62, -0.36, 0.76)
  drawAt(k, new T.Matrix4().makeRotationY(Math.PI).setPosition(0, 0, -0.41), own => lemonSliceOn(own, 'front', 0, 1.62, 0.05, 0.76))
  k.box(0.15, 1.97, -0.41, 0.32, 0.13, 0.11, LEAF, 0.4)
  k.box(-0.13, 1.96, -0.41, 0.28, 0.12, 0.07, LEAF_DARK, -0.4)
}

// Armchair, seat top y = 1.06, its back a wedge up to 1.87.
function melonChair(k: Kit) {
  const { skin, dark, accent } = FRUITS.melon
  for (const sx of [-0.33, 0.33]) {
    for (const sz of [-0.29, 0.29]) k.box(sx, 0, sz, 0.15, 0.84, 0.15, dark)
    k.box(sx * 1.09, 0.90, 0.26, 0.10, 0.35, 0.14, skin)
    k.box(sx * 1.09, 1.23, 0.06, 0.15, 0.12, 0.60, dark)
  }
  k.box(0, 0.80, 0, 0.86, 0.15, 0.80, skin)
  k.box(0, 0.94, 0.06, 0.74, 0.12, 0.62, accent)
  melonWedge(k, 0, 0.96, -0.31, 0.90, 0.11, true)
}

function kdPeachTable(k: Kit, _lamp: Kit, part: FurniturePart, display: Kit) {
  // Cream table with peach blossoms let into its top, four peach chairs (2×2: X,Z ∈ [-1.86, 1.86]).
  const { skin, dark, accent } = FRUITS.peach
  for (const sx of [-0.76, 0.76]) {
    for (const sz of [-0.76, 0.76]) {
      k.box(sx, 0.16, sz, 0.20, 1.24, 0.20, STEM)
      k.cyl(sx, 0, sz, 0.15, 0.12, skin, 0.20)
      k.cyl(sx, 0.11, sz, 0.21, 0.14, skin)
      k.box(sx + 0.15, 1.02, sz, 0.32, 0.09, 0.25, LEAF, 0.45)
      k.box(sx - 0.15, 0.92, sz, 0.28, 0.09, 0.15, LEAF_DARK, -0.45)
    }
  }
  k.box(0, 1.28, 0, 1.78, 0.22, 1.78, skin)
  // Peach slab (top y = 1.62), cream field (top y = 1.64).
  roundedSlab(k, 1.48, 0.14, accent)
  k.box(0, 1.56, 0, 1.76, 0.08, 1.76, ivory)
  // Inlays clear of the plates and trays (top y = 1.66).
  blossomInlay(k, 0, 1.64, 0, 0.72, BLOSSOM)
  for (const side of [-1, 1]) {
    blossomInlay(k, side * 0.64, 1.64, side * 0.64, 0.42, dark)
    blossomInlay(k, side * 0.64, 1.64, -side * 0.64, 0.42, BLOSSOM)
  }
  chairsOnSides(part, 1.38, peachChair)

  layAll(display, tableTops.kdPeachTable)
}

function kdLemonTable(k: Kit, _lamp: Kit, part: FurniturePart, display: Kit) {
  // Slice of lemon on a green trunk as a round table, four slice chairs on the diagonals (2×2: X,Z ∈ [-1.70, 1.70]).
  const { skin, dark, flesh, pale } = FRUITS.lemon
  k.cyl(0, 0, 0, 0.56, 0.12, LEAF_DARK)
  k.cyl(0, 0.10, 0, 0.42, 0.10, LEAF)
  k.cyl(0, 0.16, 0, 0.17, 1.22, LEAF_DARK)
  // Four boughs carry the top.
  for (const side of [-1, 1]) {
    k.box(side * 0.38, 0.47, 0, 0.13, 1.10, 0.15, LEAF_DARK, -side * 0.6)
    k.box(0, 0.47, side * 0.38, 0.15, 1.10, 0.13, LEAF_DARK, 0, side * 0.6)
    k.box(side * 0.52, 0.86, side * 0.10, 0.38, 0.08, 0.22, LEAF, side * 0.4)
    k.box(side * 0.10, 0.90, -side * 0.54, 0.22, 0.08, 0.36, LEAF, 0, side * 0.4)
  }
  lemonBall(k, 0.30, 0.54, 0.26, 0.16)
  lemonBall(k, -0.30, 0.70, -0.26, 0.16)
  k.cyl(0, 1.32, 0, 0.34, 0.14, LEAF, 0.54)
  // Peel, pith and eight segments (top y = 1.62).
  k.cyl(0, 1.44, 0, 1.06, 0.13, skin)
  k.cyl(0, 1.47, 0, 1.085, 0.05, dark)
  k.cyl(0, 1.50, 0, 0.97, 0.10, pale)
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4
    const c = i % 2 ? flesh : skin
    k.box(Math.sin(a) * 0.70, 1.56, Math.cos(a) * 0.70, 0.38, 0.06, 0.36, c, 0, 0, a)
    k.box(Math.sin(a) * 0.43, 1.56, Math.cos(a) * 0.43, 0.20, 0.06, 0.26, c, 0, 0, a)
  }

  const d = 1.02
  for (const [i, [sx, sz, turn]] of ([[1, 1, -0.75], [-1, 1, 0.75], [1, -1, -0.25], [-1, -1, 0.25]] as const).entries()) {
    const x = sx * d
    const z = sz * d
    drawAt(chairKit(part, i, x, z), new T.Matrix4().makeRotationY(turn * Math.PI).setPosition(x, 0, z), lemonChair)
  }

  layAll(display, tableTops.kdLemonTable)
}

function kdMelonTable(k: Kit, _lamp: Kit, _part: FurniturePart, display: Kit) {
  // Long table as a watermelon cut lengthwise, wedge benches and two armchairs (3×2: X ∈ [-2.80, 2.80], Z ∈ [-1.80, 1.80]).
  const { skin, dark, pale, flesh } = FRUITS.melon
  for (const tx of [-1.05, 1.05]) {
    k.cyl(tx, 0, 0, 0.48, 0.12, dark)
    melonDrum(k, tx, 0.10, 0, 0.35, 1.34, 8)
  }
  k.box(0, 0.42, 0, 1.60, 0.16, 0.18, dark)

  // Rind, pith and flesh (top y = 1.62). Seeds lie between the trays, up to 1.65.
  rindBand(k, 0, 1.42, 0, 1.06, 0.92, 0.152, [-0.88, -0.44, 0, 0.44, 0.88])
  roundEnded(k, 0, 1.46, 0, 1.084, 0.85, 0.136, pale)
  roundEnded(k, 0, 1.50, 0, 1.108, 0.79, 0.12, flesh)
  for (const [sx, sz, ry] of [
    [-1.62, 0.26, 0.5], [-1.60, -0.20, -0.4], [-0.66, 0.16, 0.3], [-0.62, -0.18, -0.6], [-0.18, 0.54, 0.2], [0.16, -0.56, -0.3],
    [0.62, 0.18, 0.6], [0.66, -0.16, -0.2], [1.62, 0.22, -0.5], [1.58, -0.26, 0.4], [0.20, 0.44, -0.8], [-0.22, -0.42, 0.9],
  ]) k.box(sx, 1.57, sz, 0.15, 0.08, 0.08, SEED, 0, 0, ry)

  // Benches as cut slabs (seat top y = 1.00). Stripes and seeds run through from front to back.
  for (const bz of [-1.44, 1.44]) {
    for (const bx of [-1.32, 1.32]) k.box(bx, 0, bz, 0.26, 0.70, 0.50, dark)
    k.box(0, 0.30, bz, 2.60, 0.12, 0.14, LEAF_DARK)
    k.box(0, 0.66, bz, 3.44, 0.14, 0.66, skin)
    for (const dx of [-1.45, -0.87, -0.29, 0.29, 0.87, 1.45]) k.box(dx, 0.68, bz, 0.24, 0.10, 0.71, dark)
    k.box(0, 0.78, bz, 3.38, 0.08, 0.61, pale)
    k.box(0, 0.84, bz, 3.32, 0.16, 0.56, flesh)
    for (const dx of [-1.30, -0.78, -0.26, 0.26, 0.78, 1.30]) k.box(dx, 0.89, bz, 0.06, 0.08, 0.62, SEED)
  }

  // Too narrow to sit in between the armrests, like those of kdLongFarm.
  for (const side of [-1, 1]) {
    drawAt(k, new T.Matrix4().makeRotationY(-side * Math.PI / 2).setPosition(side * 2.36, 0, 0), melonChair)
  }

  layAll(display, tableTops.kdMelonTable)
}

// ============================================================================
// Kitchen — Refrigerators & Appliances (13)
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

function kaCatFridge(k: Kit) {
  // Ginger cat fridge: the upper door is the face, the lower one the belly (1×1: X ∈ [-0.82, 0.96], Z ∈ [-0.85, 0.90]).
  const { coat, dark, pale, accent } = COATS.cat
  k.box(0, 0, -0.14, 1.40, 0.20, 1.30, dark)
  for (const sx of [-0.44, 0.44]) pawFoot(k, sx, 0.56, 0.48, 0.22, 0.56, pale, dark)
  k.box(0, 0.18, -0.12, 1.60, 2.46, 1.46, coat)
  k.box(0, 2.62, -0.13, 1.50, 0.16, 1.36, coat)

  k.box(0, 0.26, 0.60, 1.50, 1.20, 0.18, coat)
  k.box(0, 1.42, 0.58, 1.46, 0.16, 0.16, INK)
  k.box(0, 1.54, 0.60, 1.50, 1.10, 0.18, coat)
  animalFace(k, 'cat', 0, 2.10, 0.69, 1.45)
  animalEars(k, 'cat', 0, 2.78, -0.10, 1.45)

  // Belly with a pink paw print.
  onFront(k, 0, 0.74, 0.69, 1.20, 0.80, 0.03, pale)
  pawOnFront(k, 0, 0.72, 0.72, 0.66, PINK, 0.03)
  // A fish on two mounts for each door handle.
  for (const [fx, fy, w] of [[0, 1.29, 0.72], [0.40, 1.68, 0.50]] as const) {
    for (const side of [-1, 1]) onFront(k, fx + (0.1 + side * 0.18) * w, fy, 0.69, 0.10, 0.08, 0.07, INK)
    fishOnFront(k, fx, fy, 0.78, w, accent)
  }

  // Tabby stripes on both sides.
  for (const side of [-1, 1]) {
    for (const [sy, len] of [[2.26, 0.86], [1.93, 0.64], [1.60, 0.86], [1.00, 0.64], [0.67, 0.86]]) {
      k.box(side * 0.79, sy, 0.50 - len / 2, 0.06, 0.13, len, dark)
    }
  }
  // Tail raised along the right side, with a dark band and tip.
  raisedTail(k, 0.85, 0.36, -0.60, coat, dark)
}

function kaRabbitOven(k: Kit) {
  // White rabbit standing upright, two ovens in its body (1×1: X ∈ [-0.87, 0.97], Z ∈ [-0.85, 0.88]).
  const { coat, dark, pale, accent } = COATS.rabbit
  k.box(0, 0, -0.14, 1.44, 0.20, 1.32, dark)
  for (const sx of [-0.42, 0.42]) pawFoot(k, sx, 0.56, 0.52, 0.24, 0.58, pale, PINK)
  k.box(0, 0.18, -0.13, 1.60, 1.92, 1.44, coat)

  // Head (top y = 3.00) and ears (top ~3.80), on a pink collar that carries the timer knobs.
  k.box(0, 2.08, -0.11, 1.68, 0.92, 1.48, coat)
  animalFace(k, 'rabbit', 0, 2.58, 0.63, 1.3)
  animalEars(k, 'rabbit', 0, 3.00, -0.05, 1.28)
  k.box(0, 2.02, -0.09, 1.74, 0.14, 1.48, accent)
  for (const kx of [-0.40, 0, 0.40]) cylZ(k, kx, 2.09, 0.69, 0.055, 0.10, gold)

  // Two ovens with carrot handles: a loaf below, buns above.
  for (const oy of [0.30, 1.18]) {
    k.box(0, oy, 0.58, 1.44, 0.80, 0.14, accent)
    k.box(0, oy + 0.08, 0.62, 1.14, 0.48, 0.10, ironDark)
    k.box(0, oy + 0.13, 0.65, 1.00, 0.38, 0.08, glassDark)
    k.box(0, oy + 0.17, 0.68, 0.94, 0.05, 0.06, steel)
    if (oy < 1) {
      k.box(-0.08, oy + 0.21, 0.70, 0.54, 0.18, 0.10, bread)
      for (const dx of [-0.16, 0, 0.16]) k.box(dx - 0.08, oy + 0.24, 0.74, 0.05, 0.13, 0.06, flour, 0.5)
    } else {
      for (const dx of [-0.28, 0.06]) {
        k.cyl(dx, oy + 0.21, 0.66, 0.14, 0.15, bread, 0.09)
        k.cyl(dx, oy + 0.34, 0.66, 0.05, 0.05, appleRed)
      }
    }
    k.box(0.38, oy + 0.20, 0.70, 0.07, 0.26, 0.07, glint, -0.45)
    for (const bx of [-0.26, 0.20]) k.box(bx, oy + 0.64, 0.69, 0.08, 0.07, 0.16, pale)
    drawAt(k, new T.Matrix4().makeRotationZ(-Math.PI / 2).setPosition(-0.54, oy + 0.675, 0.79),
      own => carrot(own, 0, 0, 0, 1.08, 0.085))
  }

  // Fluffy tail on the right side.
  puffTail(k, 0.86, 0.62, -0.48)
}

function kaDogWater(k: Kit) {
  // Sitting dog with a water jug on its head, the tongue is the spout (1×1: X ∈ [-0.80, 0.96], Z ∈ [-0.84, 0.90]).
  const { coat, dark, pale, accent } = COATS.dog
  k.box(0, 0, -0.19, 1.16, 0.12, 1.26, dark)
  k.box(0, 0.10, -0.26, 1.40, 1.36, 1.16, coat)
  for (const sx of [-0.62, 0.62]) k.box(sx, 0.10, -0.12, 0.36, 0.60, 0.92, coat)
  onFront(k, 0, 0.90, 0.32, 0.56, 0.96, 0.03, pale)
  for (const sx of [-0.46, 0.46]) {
    k.box(sx, 0.10, 0.42, 0.30, 1.16, 0.30, coat)
    pawFoot(k, sx, 0.52, 0.36, 0.20, 0.52, pale, dark)
  }
  raisedTail(k, 0.85, 0.24, -0.60, coat, pale)

  // Collar with a cold and a hot button.
  k.box(0, 1.42, -0.10, 1.24, 0.14, 1.16, accent)
  discOnFront(k, -0.36, 1.49, 0.48, 0.06, 0.05, waterBlue)
  discOnFront(k, 0.36, 1.49, 0.48, 0.06, 0.05, gold)
  // Head, with the tongue let down over the bowl.
  k.box(0, 1.50, -0.10, 1.16, 0.97, 1.10, coat)
  animalFace(k, 'dog', 0, 2.00, 0.45, 1.16)
  animalEars(k, 'dog', 0, 2.47, -0.10, 1.16)
  k.box(0, 1.34, 0.53, 0.19, 0.34, 0.14, coral)
  k.cyl(0, 1.22, 0.53, 0.05, 0.13, waterBlue, 0.02)
  // Water bowl with a bone on its front.
  k.cyl(0, 0, 0.56, 0.22, 0.20, accent, 0.26)
  k.cyl(0, 0.17, 0.56, 0.28, 0.06, pale)
  k.cyl(0, 0.19, 0.56, 0.22, 0.06, waterBlue)
  bone(k, 0, 0.09, 0.85, 0.28, 0.036, 0.04)

  // Jug (top y = 3.13).
  k.cyl(0, 2.46, -0.12, 0.38, 0.10, steel)
  k.cyl(0, 2.54, -0.12, 0.34, 0.42, waterBlue)
  k.cyl(0, 2.70, -0.12, 0.365, 0.07, waterLight)
  k.cyl(0, 2.94, -0.12, 0.34, 0.12, waterLight, 0.26)
  k.cyl(0, 3.05, -0.12, 0.20, 0.08, skyBlue)
}

function kaHamsterPantry(k: Kit) {
  // Hamster larder: two glass jars of seeds are the stuffed cheeks, drawers in the belly (1×1: X ∈ [-0.85, 0.85], Z ∈ [-0.85, 0.88]).
  const { coat, dark, pale } = COATS.hamster
  k.box(0, 0, -0.14, 1.40, 0.18, 1.30, dark)
  for (const sx of [-0.40, 0.40]) pawFoot(k, sx, 0.54, 0.44, 0.18, 0.56, PINK, dark)
  k.box(0, 0.16, -0.14, 1.60, 1.40, 1.42, coat)
  for (const dy of [0.24, 0.86]) {
    k.box(0, dy, 0.58, 1.42, 0.56, 0.14, pale)
    sunflowerSeed(k, 0, dy + 0.11, 0.73, 0.34)
    for (const sx of [-0.46, 0.46]) discOnFront(k, sx, dy + 0.28, 0.65, 0.06, 0.03, dark)
  }

  // Head (top y = 2.76, ears ~3.08).
  k.box(0, 1.50, -0.12, 1.66, 1.26, 1.46, coat)
  animalFace(k, 'hamster', 0, 2.26, 0.61, 1.5)
  animalEars(k, 'hamster', 0, 2.76, -0.10, 1.6)
  // Jars on a ledge, held by two hands.
  k.box(0, 1.52, 0.59, 1.70, 0.10, 0.56, pale)
  for (const sx of [-0.59, 0.59]) {
    k.box(sx * 1.05, 1.36, 0.70, 0.26, 0.18, 0.24, PINK)
    k.cyl(sx, 1.60, 0.62, 0.175, 0.36, walnut)
    for (const [dx, dy] of [[-0.05, 0.04], [0.06, 0.12], [-0.03, 0.21], [0.05, 0.28]]) k.box(sx + dx, 1.60 + dy, 0.78, 0.03, 0.08, 0.05, cream, dx * 6)
    k.water.cyl(sx, 1.60, 0.62, 0.21, 0.48, glint)
    k.cyl(sx, 2.06, 0.62, 0.236, 0.10, coral)
    k.cyl(sx, 2.14, 0.64, 0.08, 0.08, gold)
  }
}

function kaSheepMilk(k: Kit) {
  // Milk bar: a sheep stands on the counter as the milk machine (1×1: X ∈ [-0.89, 0.89], Z ∈ [-0.85, 0.82]).
  const { coat, dark, pale, accent } = COATS.sheep
  for (const sx of [-0.60, 0.60]) for (const sz of [-0.60, 0.44]) hoofLeg(k, sx, sz, 0.34, 0.24)
  k.box(0, 0.26, -0.10, 1.64, 1.20, 1.46, accent)
  for (const side of [-1, 1]) {
    k.box(side * 0.40, 0.34, 0.62, 0.74, 0.72, 0.14, cream)
    k.cyl(side * 0.40, 0.48, 0.70, 0.12, 0.26, accent)
    k.cyl(side * 0.40, 0.72, 0.70, 0.12, 0.10, accent, 0.06)
    cylZ(k, side * 0.11, 0.70, 0.72, 0.05, 0.10, gold)
  }
  curlsZ(k, -0.64, 1.27, 0.60, 0.32, 5, 0.18, 0.16)
  k.box(0, 1.46, -0.04, 1.78, 0.14, 1.62, cream)

  // Sheep: legs, body, fleece in rolls and head (top ~2.90).
  for (const sx of [-0.46, 0.22]) for (const sz of [-0.58, 0.02]) k.box(sx, 1.58, sz, 0.17, 0.34, 0.17, pale)
  k.box(-0.12, 1.86, -0.28, 0.96, 0.78, 0.84, coat)
  for (const [x, y, r, len] of [
    [-0.60, 2.08, 0.22, 0.90], [-0.58, 2.44, 0.23, 0.96], [-0.30, 2.66, 0.23, 0.90],
    [0.06, 2.66, 0.23, 0.96], [0.34, 2.44, 0.23, 0.90], [0.36, 2.08, 0.22, 0.96],
  ]) cylZ(k, x, y, -0.28, r, len, coat)
  animalHead(k, 'sheep', -0.12, 2.02, 0.24, 0.64)
  // Tap under the chin, over a cup.
  k.cyl(-0.12, 1.88, 0.32, 0.07, 0.18, chrome)
  k.box(-0.12, 1.94, 0.44, 0.09, 0.07, 0.16, coral)
  k.cyl(-0.12, 1.58, 0.32, 0.17, 0.05, steelDark)
  k.cyl(-0.12, 1.62, 0.32, 0.10, 0.15, pureWhite, 0.115)
  // Bottles and cups.
  milkBottle(k, 0.74, 1.60, -0.50)
  milkBottle(k, 0.72, 1.60, -0.20)
  k.cyl(0.56, 1.60, 0.30, 0.10, 0.15, skyBlue, 0.115)
  k.cyl(0.56, 1.73, 0.30, 0.09, 0.15, pureWhite, 0.105)
  k.cyl(-0.62, 1.60, 0.48, 0.10, 0.15, dark, 0.115)
}

function kaPeachFridge(k: Kit) {
  // Fridge with a whole peach on the upper door and blossoms below (1×1: X ∈ [-0.94, 0.94], Z ∈ [-0.85, 0.83]).
  const { skin, dark, pale } = FRUITS.peach
  k.box(0, 0, -0.14, 1.40, 0.20, 1.30, dark)
  k.box(0, 0.16, -0.12, 1.62, 2.42, 1.46, skin)
  k.box(0, 2.54, -0.13, 1.42, 0.16, 1.28, skin)
  k.box(0, 0.24, 0.60, 1.50, 1.14, 0.18, pale)
  k.box(0, 1.36, 0.58, 1.44, 0.14, 0.16, dark)
  k.box(0, 1.46, 0.60, 1.50, 1.08, 0.18, pale)
  peachOn(k, 'front', 0.10, 1.95, 0.69, 0.88)

  // Twigs for door handles.
  for (const hy of [1.70, 2.16]) k.box(-0.58, hy, 0.72, 0.05, 0.07, 0.10, dark)
  k.box(-0.58, 1.62, 0.78, 0.09, 0.70, 0.09, STEM)
  k.box(-0.51, 2.20, 0.78, 0.22, 0.08, 0.13, LEAF, 0.6)
  for (const hx of [-0.26, 0.26]) k.box(hx, 1.22, 0.72, 0.07, 0.06, 0.10, dark)
  cylX(k, 0, 1.265, 0.78, 0.045, 0.80, STEM)
  k.box(0.42, 1.27, 0.78, 0.22, 0.08, 0.13, LEAF, 0.5)

  // Blossoms on the lower door and down both sides.
  blossomOn(k, 'front', 0.34, 0.86, 0.69, 0.54)
  blossomOn(k, 'front', -0.32, 0.58, 0.69, 0.56)
  leafOn(k, 'front', -0.30, 1.00, 0.69, 0.34, 0.15, 0.5)
  leafOn(k, 'front', 0.28, 0.44, 0.69, 0.34, 0.15, -0.4, LEAF_DARK)
  for (const side of ['right', 'left'] as const) {
    const x = side === 'right' ? 0.81 : -0.81
    blossomOn(k, side, x, 1.98, -0.08, 0.72)
    blossomOn(k, side, x, 0.76, -0.24, 0.58)
    leafOn(k, side, x, 1.40, 0.10, 0.50, 0.20, 0.6)
    leafOn(k, side, x, 1.22, -0.34, 0.46, 0.18, -0.5, LEAF_DARK)
  }
  sprig(k, 0, 2.70, -0.12, 1.15)
}

function kaLemonJuicer(k: Kit) {
  // Juicer with a hopper of lemons on a yellow cabinet, a basket beside it (1×1: X ∈ [-0.91, 0.95], Z ∈ [-0.85, 0.83]).
  const { skin, dark, pale } = FRUITS.lemon
  k.box(0, 0, -0.12, 1.50, 0.18, 1.28, LEAF_DARK)
  k.box(0, 0.16, -0.08, 1.66, 1.30, 1.50, skin)
  k.box(0, 0.24, 0.66, 1.50, 1.14, 0.14, pale)
  lemonSliceOn(k, 'front', -0.10, 0.81, 0.73, 1.02)
  k.box(0.58, 0.60, 0.77, 0.08, 0.42, 0.12, LEAF_DARK)
  lemonOn(k, 'right', 0.83, 0.78, -0.08, 0.92)
  lemonSliceOn(k, 'left', -0.83, 0.80, -0.08, 0.80)
  k.box(0, 1.44, -0.04, 1.78, 0.16, 1.62, pale)

  // Juicer: slice on the head, spout over a glass of juice.
  const x = -0.30
  k.box(x, 1.60, -0.10, 0.84, 0.12, 0.92, LEAF_DARK)
  k.box(x, 1.70, -0.35, 0.68, 0.50, 0.34, skin)
  k.box(x, 2.16, -0.17, 0.76, 0.56, 0.76, skin)
  lemonSliceOn(k, 'front', x, 2.44, 0.21, 0.52)
  k.cyl(x, 2.05, 0.06, 0.08, 0.13, steelDark)
  k.cyl(x, 1.70, 0.06, 0.10, 0.22, FRUITS.lemon.flesh)
  k.water.cyl(x, 1.70, 0.06, 0.13, 0.30, glint)
  cylX(k, x + 0.42, 2.46, -0.17, 0.10, 0.12, dark)
  k.box(x + 0.48, 2.40, -0.17, 0.08, 0.38, 0.12, LEAF_DARK)
  // Hopper (top y = 3.12).
  k.cyl(x, 2.70, -0.17, 0.33, 0.08, LEAF)
  k.water.cyl(x, 2.77, -0.17, 0.27, 0.35, glint, 0.40)
  lemonBall(k, x, 2.78, -0.17, 0.16, false)
  lemonBall(k, x - 0.02, 2.98, -0.30, 0.16)
  lemonBall(k, x + 0.04, 2.95, 0.00, 0.16, false)

  // Basket of lemons, two clean glasses behind it.
  k.cyl(0.52, 1.60, 0.30, 0.24, 0.20, oakLight, 0.30)
  k.cyl(0.52, 1.76, 0.30, 0.32, 0.07, oak)
  lemonBall(k, 0.52, 1.80, 0.13, 0.16, false)
  lemonBall(k, 0.54, 1.80, 0.46, 0.16)
  lemonBall(k, 0.50, 2.02, 0.28, 0.16)
  for (const gx of [0.38, 0.68]) k.cyl(gx, 1.60, -0.46, 0.10, 0.22, glass, 0.12)
}

function kaMelonIce(k: Kit) {
  // Slush machine as a standing watermelon with a tank of red ice (1×1: X ∈ [-0.77, 0.77], Z ∈ [-0.85, 0.90]).
  const { skin, dark, flesh, pale, accent } = FRUITS.melon
  k.cyl(0, 0, -0.08, 0.66, 0.12, dark)
  melonDrum(k, 0, 0.08, -0.08, 0.74, 1.48, 12)
  // Door with a slice, tap with a cup on the tray.
  k.box(0, 0.12, 0.54, 0.90, 0.76, 0.40, pale)
  melonRoundOn(k, 'front', 0, 0.50, 0.74, 0.64)
  k.box(0, 0.94, 0.51, 0.90, 0.56, 0.42, ironDark)
  k.box(0, 0.86, 0.72, 0.84, 0.10, 0.36, dark)
  k.box(0, 1.34, 0.76, 0.18, 0.14, 0.16, steelLight)
  k.cyl(0, 1.24, 0.78, 0.055, 0.12, steelDark)
  k.cyl(0, 0.96, 0.78, 0.085, 0.16, pale, 0.11)
  k.cyl(0, 1.08, 0.78, 0.095, 0.12, flesh, 0.04)
  cylZ(k, -0.28, 1.38, 0.74, 0.065, 0.10, flesh)
  cylZ(k, 0.28, 1.38, 0.74, 0.065, 0.10, skin)

  // Tank: ice with seeds behind the clear wall.
  k.cyl(0, 1.54, -0.08, 0.70, 0.10, pale)
  k.cyl(0, 1.62, -0.08, 0.50, 0.46, flesh)
  k.cyl(0, 2.06, -0.08, 0.47, 0.22, accent, 0.16)
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI) / 5
    k.box(Math.sin(a) * 0.47, i % 2 ? 1.70 : 1.88, -0.08 + Math.cos(a) * 0.47, 0.07, 0.12, 0.12, SEED, 0, 0, a)
  }
  k.water.cyl(0, 1.62, -0.08, 0.60, 0.74, glint)
  // Lid with a wedge on it (top ~3.28).
  k.cyl(0, 2.34, -0.08, 0.66, 0.12, skin)
  k.cyl(0, 2.44, -0.08, 0.56, 0.06, dark)
  melonWedge(k, 0, 2.48, -0.08, 0.90, 0.16, true)
}

// ============================================================================
// Bedroom — Beds (13)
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

// Mattress (top y = 1.06) and quilt (top y = 1.15, cuff 1.17) of the animal double beds.
function doubleBedding(k: Kit, quilt: number, cuff: number) {
  k.box(0, 0.66, -0.02, 3.44, 0.40, 3.32, pureWhite)
  for (const px of [-0.80, 0.80]) k.box(px, 1.02, -1.16, 1.20, 0.26, 0.64, pureWhite, 0, 0.14)
  k.box(0, 0.98, 0.58, 3.56, 0.17, 2.16, quilt)
  k.box(0, 0.70, 1.60, 3.50, 0.42, 0.14, quilt)
  for (const sx of [-1.77, 1.77]) k.box(sx, 0.70, 0.58, 0.14, 0.42, 2.10, quilt)
  k.box(0, 1.00, -0.50, 3.60, 0.17, 0.44, cuff)
}

// Mattress (top y = 1.06) and quilt (top y = 1.14, cuff 1.16) of the animal single beds.
function singleBedding(k: Kit, quilt: number, cuff: number) {
  k.box(0, 0.66, -0.01, 1.54, 0.40, 3.30, pureWhite)
  k.box(0, 0.98, 0.54, 1.64, 0.16, 2.20, quilt)
  k.box(0, 0.80, 1.61, 1.58, 0.30, 0.12, quilt)
  for (const sx of [-0.79, 0.79]) k.box(sx, 0.80, 0.54, 0.12, 0.30, 2.16, quilt)
  k.box(0, 1.00, -0.56, 1.76, 0.16, 0.40, cuff)
}

function bbCatDouble(k: Kit) {
  // Double bed between a cat's head and its tail (2×2: X ∈ [-1.86, 1.86], Z ∈ [-1.84, 1.94]).
  const { coat, dark, pale, accent } = COATS.cat
  k.box(0, 0.26, -0.02, 3.60, 0.42, 3.62, coat)
  for (const sx of [-1, 1]) {
    k.box(sx * 1.60, 0, -1.60, 0.30, 0.30, 0.30, dark)
    pawFoot(k, sx * 1.48, 1.62, 0.56, 0.28, 0.56, pale, dark)
    for (const sz of [-1.30, -0.82, -0.34, 0.14, 0.62, 1.10]) k.box(sx * 1.79, 0.32, sz, 0.07, 0.32, 0.17, dark)
  }

  // Footboard with the tail hanging over it.
  k.box(0, 0.30, 1.76, 3.50, 0.66, 0.16, coat)
  k.box(0.95, 0.90, 1.77, 0.24, 0.16, 0.24, coat)
  k.box(0.95, 0.40, 1.85, 0.20, 0.62, 0.14, coat)
  for (const ty of [0.56, 0.76]) k.box(0.95, ty, 1.85, 0.24, 0.09, 0.18, dark)
  k.box(0.87, 0.30, 1.85, 0.42, 0.20, 0.18, dark)

  // Headboard: broad cat's head (top y = 2.80, ears 3.37). Face and whiskers are above and between the sleepers.
  k.box(0, 0.36, -1.74, 3.52, 1.10, 0.12, dark)
  k.box(0, 1.00, -1.74, 3.10, 1.80, 0.20, coat)
  for (const side of [-1, 1]) {
    // The ears of animalEars() are deeper than this board.
    k.box(side * 0.95, 2.40, -1.74, 0.80, 0.80, 0.16, coat, Math.PI / 4)
    k.box(side * 0.95, 2.61, -1.66, 0.46, 0.46, 0.10, PINK, Math.PI / 4)
    for (const [sy, len] of [[2.46, 0.30], [2.24, 0.40]]) onFront(k, side * (1.53 - len / 2), sy, -1.64, len, 0.11, 0.04, dark)
  }
  animalFace(k, 'cat', 0, 2.18, -1.64, 1.6)

  // Blue duvet with stripes and paw prints. Nothing on it is higher than y = 1.18.
  doubleBedding(k, accent, pale)
  for (const sz of [1.10, 1.40]) {
    k.box(0, 1.03, sz, 3.60, 0.14, 0.15, coat)
    for (const sx of [-1.77, 1.77]) k.box(sx, 0.74, sz, 0.18, 0.34, 0.15, coat)
  }
  pawOnTop(k, 0, 1.15, 0.36, 0.90, pale)
  for (const sx of [-1.22, 1.22]) pawOnTop(k, sx, 1.15, 0.52, 0.56, pale)
}

function bbSheepSingle(k: Kit) {
  // Single bed wrapped in wool, the sheep's head in the middle of the headboard (1×2: X ∈ [-0.93, 0.93], Z ∈ [-1.86, 1.93]).
  const { coat, dark, pale, accent } = COATS.sheep
  for (const sx of [-0.60, 0.60]) {
    for (const sz of [-1.46, 1.46]) {
      k.box(sx, 0, sz, 0.26, 0.40, 0.26, pale)
      k.box(sx, 0, sz, 0.31, 0.14, 0.31, walnut)
    }
  }
  k.box(0, 0.32, 0, 1.56, 0.36, 3.52, pale)

  // Wool skirt. Neighbouring curls stand out by different amounts.
  for (let i = 0; i < 8; i++) {
    for (const sx of [-0.80, 0.80]) cylX(k, sx, 0.60, -1.42 + i * 0.405, 0.25, i % 2 ? 0.20 : 0.25, coat)
  }
  for (let i = 0; i < 4; i++) cylZ(k, -0.60 + i * 0.40, 0.60, 1.76, 0.25, i % 2 ? 0.20 : 0.25, coat)
  cylZ(k, 0, 0.74, 1.85, 0.17, 0.16, dark)

  // Headboard of curls and the sheep's head above the pillow (top ~3.02).
  k.box(0, 0.32, -1.74, 1.50, 1.74, 0.16, dark)
  for (const [cx, cy, r, deep] of [[0.68, 1.04, 0.24, 0.24], [0.66, 1.44, 0.25, 0.20], [0.64, 1.84, 0.25, 0.24], [0.42, 2.16, 0.24, 0.20]]) {
    for (const side of [-1, 1]) cylZ(k, side * cx, cy, -1.74, r, deep, coat)
  }
  k.box(0, 2.08, -1.685, 0.96, 0.80, 0.27, coat)
  animalFace(k, 'sheep', 0, 2.46, -1.55, 0.96)
  animalEars(k, 'sheep', 0, 2.88, -1.62, 0.96)

  // Pillow and mint quilt with small clouds. Nothing on it is higher than y = 1.18.
  k.box(0, 1.02, -1.16, 1.24, 0.26, 0.62, pureWhite, 0, 0.14)
  singleBedding(k, accent, coat)
  for (const [cx, cz] of [[-0.46, 0.02], [0.40, 0.20], [-0.20, 0.58], [0.48, 0.88], [-0.44, 1.18], [0.20, 1.42]]) {
    k.cyl(cx, 1.08, cz, 0.12, 0.10, coat)
    for (const side of [-1, 1]) k.cyl(cx + side * 0.13, 1.08, cz + 0.02, 0.085, 0.08, coat)
  }
}

function bbDogSingle(k: Kit) {
  // Spotted dog as a single bed: head over the headboard, forepaws over the foot (1×2: X ∈ [-0.88, 0.88], Z ∈ [-1.86, 1.96]).
  const { coat, dark, pale, accent } = COATS.dog
  for (const sx of [-0.62, 0.62]) for (const sz of [-1.50, 1.46]) k.box(sx, 0, sz, 0.30, 0.34, 0.30, dark)
  k.box(0, 0.28, 0, 1.64, 0.40, 3.54, coat)
  for (const [sz, len] of [[-1.10, 0.56], [0.02, 0.40], [0.94, 0.66]]) {
    for (const sx of [-0.81, 0.81]) k.box(sx, 0.34, sz, 0.07, 0.28, len, dark)
  }
  // Foot with two paws hanging over it.
  k.box(0, 0.28, 1.76, 1.68, 0.66, 0.16, coat)
  for (const sx of [-0.42, 0.42]) {
    k.box(sx, 0.56, 1.81, 0.42, 0.46, 0.22, pale)
    for (const tx of [-0.08, 0.08]) onFront(k, sx + tx, 0.68, 1.92, 0.045, 0.18, 0.025, dark)
  }

  // Headboard, collar with a tag, head above the pillow (top y = 2.90).
  k.box(0, 0.30, -1.73, 1.70, 1.72, 0.13, dark)
  k.box(0, 1.88, -1.73, 1.24, 0.16, 0.17, accent)
  k.box(0, 2.02, -1.6975, 1.05, 0.88, 0.275, coat)
  animalFace(k, 'dog', 0, 2.47, -1.56, 1.05)
  animalEars(k, 'dog', 0, 2.90, -1.69, 1.05)

  // Pillow shaped as a bone, red quilt with a bone and paw prints. Nothing on it is higher than y = 1.18.
  singleBedding(k, accent, pale)
  k.box(0, 1.02, -1.16, 0.90, 0.22, 0.42, pale)
  for (const sx of [-0.45, 0.45]) for (const sz of [-0.17, 0.17]) k.cyl(sx, 1.00, -1.16 + sz, 0.19, 0.26, pale)
  boneInlay(k, 0, 1.14, 0.52, 0.96, 0.14, pale)
  for (const [px, pz] of [[-0.44, 0.02], [0.42, 1.06], [-0.40, 1.28]]) pawOnTop(k, px, 1.14, pz, 0.36, pale, 0.02)
}

function bbHamsterNest(k: Kit) {
  // Low nest of wood shavings round a double mattress, the hamster watches over it (2×2: X ∈ [-1.95, 1.95], Z ∈ [-1.84, 1.95]).
  const { coat, dark, accent } = COATS.hamster
  k.box(0, 0, 0, 3.44, 0.14, 3.38, dark)
  k.box(0, 0.12, 0, 3.52, 0.32, 3.44, oak)
  // Rim with rounded front corners and loose shavings on it.
  for (const side of [-1, 1]) {
    k.box(side * 1.68, 0.08, -0.06, 0.32, 0.50, 3.10, oakLight)
    k.cyl(side * 1.605, 0.08, 1.58, 0.30, 0.46, oakLight)
  }
  k.box(0, 0.08, 1.68, 3.10, 0.42, 0.32, oakLight)
  const shavings = [birch, bread, cream, oak]
  for (let i = 0; i < 11; i++) {
    for (const side of [-1, 1]) {
      k.box(side * (1.69 + (i % 3) * 0.03), 0.50 + (i % 2) * 0.05, -1.44 + i * 0.28, 0.36, 0.09, 0.15, shavings[(i + side + 1) % 4],
        side * (0.16 + (i % 3) * 0.12), (i % 2 ? 0.3 : -0.24) + i * 0.013, side * (i - 5) * 0.17)
    }
  }
  for (let i = 0; i < 9; i++) {
    k.box(-1.20 + i * 0.30, 0.42 + (i % 2) * 0.05, 1.70 + (i % 3) * 0.02, 0.17, 0.09, 0.34, shavings[i % 4],
      (i % 2 ? 0.26 : -0.2) + i * 0.011, 0.14 + (i % 3) * 0.1, (i - 4) * 0.19)
  }
  for (const sx of [-0.46, 0.46]) pawFoot(k, sx, 1.74, 0.42, 0.24, 0.36, PINK, dark)

  // Hamster as the headboard (top y = 2.56, ears 2.97).
  k.box(0, 0.12, -1.74, 2.70, 2.44, 0.20, coat)
  for (const side of [-1, 1]) {
    cylZ(k, side * 1.32, 1.22, -1.74, 0.44, 0.15, coat)
    cylZ(k, side * 0.86, 2.62, -1.74, 0.35, 0.15, coat)
    cylZ(k, side * 0.86, 2.62, -1.65, 0.20, 0.09, PINK)
  }
  animalFace(k, 'hamster', 0, 2.16, -1.64, 1.4)

  // Mattress (top y = 0.66), pillows and yellow quilt with seeds (top y = 0.80).
  k.box(0, 0.42, 0.02, 2.98, 0.24, 3.04, pureWhite)
  for (const px of [-0.68, 0.68]) k.box(px, 0.64, -1.10, 1.06, 0.22, 0.60, pureWhite, 0, 0.12)
  k.box(0, 0.62, 0.52, 3.04, 0.16, 2.08, accent)
  k.box(0, 0.64, -0.50, 3.08, 0.16, 0.40, cream)
  for (const [sx, sz, ry] of [[-1.16, 0.08, 0.4], [-0.36, 0.30, -0.5], [0.44, 0.02, 0.7], [1.14, 0.36, -0.3], [-0.90, 0.86, -0.7], [0, 1.06, 0.3], [0.86, 0.96, 0.9], [-0.40, 1.36, 0.6], [1.24, 1.32, -0.6]]) {
    k.box(sx, 0.70, sz, 0.13, 0.10, 0.25, INK, 0, 0, ry)
    k.box(sx, 0.72, sz, 0.035, 0.10, 0.18, cream, 0, 0, ry)
  }
  // Seed cushions in the corners behind the pillows.
  for (const sx of [-1.30, 1.30]) sunflowerSeed(k, sx, 0.64, -1.36, 0.60)
}

function bbRabbitDouble(k: Kit) {
  // White rabbit bed with a pink quilt, the tail on its foot (2×2: X ∈ [-1.86, 1.86], Z ∈ [-1.85, 1.95]).
  const { coat, dark, pale, accent } = COATS.rabbit
  k.box(0, 0.26, -0.02, 3.60, 0.42, 3.62, coat)
  for (const sx of [-1, 1]) {
    k.box(sx * 1.60, 0, -1.60, 0.30, 0.30, 0.30, dark)
    pawFoot(k, sx * 1.42, 1.52, 0.60, 0.28, 0.80, pale, PINK)
    k.box(sx * 1.79, 0.42, -0.02, 0.07, 0.12, 3.40, accent)
  }
  k.box(0, 0.30, 1.76, 3.50, 0.70, 0.16, coat)
  cylZ(k, 0, 0.70, 1.84, 0.32, 0.14, dark)
  cylZ(k, 0, 0.70, 1.86, 0.22, 0.17, pale)

  // Headboard: pink board and the rabbit's head (top y = 2.78, ears 3.68).
  k.box(0, 0.36, -1.74, 3.52, 1.28, 0.12, accent)
  k.box(0, 1.00, -1.74, 2.20, 1.78, 0.22, coat)
  animalFace(k, 'rabbit', 0, 2.36, -1.63, 1.45)
  animalEars(k, 'rabbit', 0, 2.78, -1.71, 1.45)

  // Quilt with carrots. Nothing on it is higher than y = 1.18.
  doubleBedding(k, accent, pale)
  for (const [cx, cz, ry] of [[-1.22, 0.10, 0.6], [0, 0.22, 2.2], [1.20, 0.06, -0.5], [-0.62, 0.72, 2.6], [0.62, 0.78, 0.8], [-1.20, 1.26, -0.6], [0.04, 1.28, 0.4], [1.22, 1.24, 2.4]]) {
    inlayAt(k, cx, 1.15, cz, ry, own => carrotInlay(own, 0.52))
  }
  for (const sx of [-1.72, 1.72]) for (const sz of [-0.10, 0.52, 1.14]) k.box(sx, 0.74, sz, 0.28, 0.30, 0.12, pale)
}

function bbPeachDouble(k: Kit) {
  // Double bed under a large peach, blossoms on the quilt (2×2: X ∈ [-1.85, 1.85], Z ∈ [-1.86, 1.97]).
  const { skin, dark, pale, accent } = FRUITS.peach
  k.box(0, 0.26, -0.02, 3.60, 0.42, 3.62, accent)
  for (const sx of [-1, 1]) {
    peachBall(k, sx * 1.48, 0, 1.56, 0.29, false)
    k.box(sx * 1.79, 0.42, -0.02, 0.07, 0.12, 3.40, dark)
    // Posts with a peach on top.
    k.cyl(sx * 1.67, 0, -1.67, 0.11, 1.78, STEM)
    peachBall(k, sx * 1.66, 1.75, -1.66, 0.18)
  }
  k.box(0, 0.30, 1.75, 3.50, 0.70, 0.14, skin)
  k.box(0, 0.36, 1.785, 3.28, 0.62, 0.13, pale)
  peachOn(k, 'front', 0, 0.63, 1.85, 0.50)
  for (const sx of [-1.02, 1.02]) blossomOn(k, 'front', sx, 0.66, 1.85, 0.50)

  // Headboard and the peach (top y = 3.01, leaves ~3.30).
  k.box(0, 0.36, -1.74, 3.40, 1.30, 0.08, accent)
  k.box(0, 1.62, -1.74, 3.46, 0.12, 0.13, skin)
  peachBoard(k, 0, 2.06, -1.735, 1.90, 0.20)
  peachCheek(k, 0, 2.06, -1.635, 1.90)
  for (const sx of [-1.20, 1.20]) blossomOn(k, 'front', sx, 1.36, -1.70, 0.50)

  // Quilt with blossoms and leaves. Nothing on it is higher than y = 1.18.
  doubleBedding(k, skin, pale)
  for (const [cx, cz, s] of [[-1.18, 0.14, 0.52], [0.16, 0.24, 0.56], [1.24, 0.62, 0.50], [-0.62, 0.90, 0.56], [0.60, 1.20, 0.52]]) {
    blossomInlay(k, cx, 1.15, cz, s, BLOSSOM)
  }
  for (const [cx, cz, ry] of [[-0.52, 0.28, 0.6], [0.78, 0.12, -0.5], [1.26, 1.26, 0.4], [-1.24, 1.28, -0.4]]) {
    leafInlay(k, cx, 1.15, cz, 0.36, ry)
  }
  for (const sx of [-1.72, 1.72]) for (const sz of [-0.10, 0.52, 1.14]) k.box(sx, 0.74, sz, 0.28, 0.30, 0.12, pale)
}

function bbLemonSingle(k: Kit) {
  // Single bed under a slice of lemon, the pillow is a whole lemon (1×2: X ∈ [-0.88, 0.88], Z ∈ [-1.84, 1.93]).
  const { skin, dark, pale } = FRUITS.lemon
  for (const sx of [-0.62, 0.62]) for (const sz of [-1.50, 1.46]) k.box(sx, 0, sz, 0.30, 0.34, 0.30, LEAF_DARK)
  k.box(0, 0.28, 0, 1.64, 0.40, 3.54, skin)
  for (const sx of [-0.81, 0.81]) {
    for (const [i, sz] of [-1.20, -0.60, 0.00, 0.60, 1.20].entries()) k.box(sx, 0.40, sz, 0.08, 0.17, 0.48, i % 2 ? LEAF_DARK : LEAF, 0, i % 2 ? 0.3 : -0.3)
  }
  k.box(0, 0.28, 1.76, 1.68, 0.70, 0.16, skin)
  lemonSliceOn(k, 'front', 0, 0.63, 1.84, 0.58)
  leafOn(k, 'front', 0.54, 0.64, 1.84, 0.40, 0.18, 0.4)
  leafOn(k, 'front', -0.54, 0.64, 1.84, 0.40, 0.18, -0.4, LEAF_DARK)

  // Headboard: the slice (top y = 2.80) and two leaves.
  k.box(0, 0.30, -1.73, 1.70, 1.34, 0.13, skin)
  k.box(0, 1.60, -1.73, 1.74, 0.12, 0.17, dark)
  cylZ(k, 0, 2.05, -1.6975, 0.71, 0.275, dark)
  lemonSliceOn(k, 'front', 0, 2.05, -1.56, 1.50)
  k.box(0.28, 2.76, -1.70, 0.62, 0.26, 0.20, LEAF, 0.45)
  k.box(-0.24, 2.75, -1.70, 0.52, 0.24, 0.15, LEAF_DARK, -0.45)

  // Lemon pillow. Slices and leaves on the quilt, nothing higher than y = 1.18.
  singleBedding(k, skin, pale)
  k.cyl(0, 1.00, -1.16, 0.35, 0.26, skin)
  for (const side of [-1, 1]) {
    k.cyl(side * 0.27, 1.00, -1.16, 0.29, 0.235, skin)
    k.box(side * 0.59, 1.02, -1.16, 0.20, 0.17, 0.20, dark)
  }
  for (const [cx, cz] of [[-0.40, 0.06], [0.36, 0.62], [-0.34, 1.24]]) {
    k.cyl(cx, 1.10, cz, 0.29, 0.06, pale)
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3
      k.box(cx + Math.sin(a) * 0.17, 1.10, cz + Math.cos(a) * 0.17, 0.11, 0.08, 0.16, dark, 0, 0, a)
    }
  }
  for (const [cx, cz, ry] of [[0.40, 0.04, 0.5], [-0.42, 0.66, -0.4], [0.42, 1.26, 0.7]]) leafInlay(k, cx, 1.14, cz, 0.40, ry)
}

function bbMelonNest(k: Kit) {
  // Low bed as an open watermelon: striped rind, pith, red quilt, a wedge at the head (2×2: X ∈ [-1.88, 1.88], Z ∈ [-1.84, 1.88]).
  const { skin, dark, pale, flesh } = FRUITS.melon
  k.box(0, 0, 0, 3.40, 0.14, 3.34, dark)
  k.box(0, 0.12, 0, 3.44, 0.32, 3.38, skin)
  // Rim: rind outside, pith inside.
  k.box(0, 0.08, 1.71, 3.14, 0.50, 0.28, skin)
  k.box(0, 0.10, 1.55, 3.09, 0.535, 0.16, pale)
  for (const side of [-1, 1]) {
    k.box(side * 1.71, 0.08, -0.06, 0.28, 0.50, 3.26, skin)
    k.box(side * 1.55, 0.10, -0.08, 0.16, 0.535, 3.14, pale)
    k.cyl(side * 1.57, 0.08, 1.57, 0.28, 0.478, skin)
    for (let i = 0; i < 6; i++) k.box(side * 1.775, 0.10, -1.42 + i * 0.52, 0.21, 0.502, 0.24, dark)
    k.box(side * 1.72, 0.10, 1.72, 0.24, 0.48, 0.18, dark, 0, 0, side * Math.PI / 4)
  }
  for (let i = 0; i < 6; i++) k.box(-1.25 + i * 0.50, 0.10, 1.775, 0.24, 0.502, 0.21, dark)

  // Wedge as the headboard (top ~2.90).
  k.box(0, 0.10, -1.74, 3.20, 0.62, 0.16, dark)
  melonWedge(k, 0, 0.50, -1.73, 2.70, 0.12)

  // Mattress (top y = 0.66), pillows and red quilt with seeds (top y = 0.80).
  k.box(0, 0.42, 0.02, 2.98, 0.24, 3.04, pureWhite)
  for (const px of [-0.68, 0.68]) k.box(px, 0.64, -1.10, 1.06, 0.22, 0.60, pureWhite, 0, 0.12)
  k.box(0, 0.62, 0.52, 3.04, 0.16, 2.08, flesh)
  k.box(0, 0.64, -0.50, 3.08, 0.16, 0.40, pale)
  for (const [sx, sz, ry] of [
    [-1.16, 0.08, 0.4], [-0.36, 0.30, -0.5], [0.44, 0.02, 0.7], [1.14, 0.36, -0.3], [-0.96, 0.82, -0.7], [0, 0.96, 0.3],
    [0.80, 0.92, 0.9], [-0.44, 1.32, 0.6], [1.24, 1.28, -0.6], [0.48, 1.40, 0.2], [-1.24, 1.38, -0.2],
  ]) k.box(sx, 0.70, sz, 0.13, 0.10, 0.25, SEED, 0, 0, ry)
  // Two small melons in the corners behind the pillows.
  for (const sx of [-1.36, 1.36]) melonBall(k, sx, 0.64, -1.36, 0.19)
}

// ============================================================================
// Bedroom — Wardrobes & Chests (13)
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

function bwDogWardrobe(k: Kit) {
  // Sitting dog whose face is shared by the two doors (2×1: X ∈ [-1.77, 1.87], Z ∈ [-0.86, 0.94]).
  const { coat, dark, pale, accent } = COATS.dog
  k.box(0, 0, -0.20, 2.50, 0.26, 1.24, dark)
  for (const sx of [-0.84, 0.84]) pawFoot(k, sx, 0.44, 0.76, 0.28, 0.76, pale, dark)
  k.box(0, 0.24, -0.14, 2.70, 2.72, 1.44, coat)
  k.box(0, 2.92, -0.13, 2.54, 0.16, 1.32, coat)
  animalEars(k, 'dog', 0, 2.96, -0.14, 2.6)

  // Dark frame that shows as the seam between the doors.
  k.box(0, 0.30, 0.565, 2.66, 2.62, 0.15, dark)
  for (const side of [-1, 1]) {
    k.box(side * 0.66, 0.34, 0.60, 1.28, 2.54, 0.14, coat)
    onFront(k, side * 0.66, 1.36, 0.67, 1.22, 0.16, 0.03, accent)
    onFront(k, side * 0.80, 0.78, 0.67, 0.86, 0.72, 0.03, pale)
    pawOnFront(k, side * 0.84, 0.78, 0.70, 0.50, dark, 0.03)
    // Upright bone for a handle.
    k.box(side * 0.22, 0.70, 0.70, 0.07, 0.16, 0.10, dark)
    drawAt(k, new T.Matrix4().makeRotationZ(Math.PI / 2).setPosition(side * 0.22, 0.78, 0.79), own => bone(own, 0, 0, 0, 0.66, 0.08, 0.08))
  }
  animalFace(k, 'dog', 0, 2.08, 0.67, 1.9)
  discOnFront(k, 0, 1.27, 0.70, 0.13, 0.05, gold)

  // Tail wagging on the right.
  k.box(1.52, 0.80, -0.50, 0.20, 0.62, 0.20, coat, -0.6)
  k.box(1.706, 1.282, -0.50, 0.25, 0.20, 0.25, pale, -0.6)
}

function bwCatWardrobe(k: Kit) {
  // Tabby wardrobe, the cat's face across its doors (2×1: X ∈ [-1.72, 1.88], Z ∈ [-0.86, 0.95]).
  const { coat, dark, pale, accent } = COATS.cat
  k.box(0, 0, -0.18, 3.10, 0.26, 1.28, dark)
  for (const sx of [-1.10, 1.10]) pawFoot(k, sx, 0.44, 0.76, 0.26, 0.76, pale, dark)
  k.box(0, 0.24, -0.13, 3.36, 2.50, 1.46, coat)
  animalEars(k, 'cat', 0, 2.74, -0.13, 2.3)
  k.box(0, 0.30, 0.58, 3.30, 2.38, 0.16, dark)
  for (const side of [-1, 1]) {
    k.box(side * 0.81, 0.90, 0.62, 1.56, 1.74, 0.14, coat)
    // Fish handles nose to nose at the seam.
    onFront(k, side * 0.42, 1.10, 0.69, 0.12, 0.10, 0.06, dark)
    drawAt(k, new T.Matrix4().makeTranslation(side * 0.42, 1.10, 0.76), own => {
      // Mirrored by hand: fishOnFront() only looks towards +X.
      onFront(own, 0.20 * side, 0, 0, 0.13, 0.13, 0.05, accent, Math.PI / 4)
      onFront(own, -0.05 * side, 0, 0, 0.42, 0.21, 0.076, accent)
      discOnFront(own, -0.17 * side, 0.03, 0.076, 0.027, 0.026, INK, 0.004)
    })
    // Drawer with a paw print.
    k.box(side * 0.81, 0.34, 0.62, 1.56, 0.50, 0.14, pale)
    pawOnFront(k, side * 0.81, 0.58, 0.69, 0.44, PINK, 0.03)
    for (const [sy, len] of [[2.36, 0.90], [2.02, 0.66], [1.68, 0.90], [1.34, 0.66], [1.00, 0.90]]) {
      k.box(side * 1.68, sy, 0.50 - len / 2, 0.08, 0.15, len, dark)
    }
  }
  animalFace(k, 'cat', 0, 1.92, 0.69, 1.8)
  raisedTail(k, 1.77, 0.40, -0.60, coat, dark)
}

function bwHamsterWardrobe(k: Kit) {
  // Round hamster wardrobe with bulging cheeks, seed drawers below (2×1: X ∈ [-1.81, 1.81], Z ∈ [-0.86, 0.90]).
  const { coat, dark, pale } = COATS.hamster
  k.box(0, 0, -0.18, 2.70, 0.22, 1.28, dark)
  for (const sx of [-0.80, 0.80]) pawFoot(k, sx, 0.44, 0.66, 0.20, 0.72, PINK, dark)
  k.box(0, 0.20, -0.14, 2.90, 2.46, 1.44, coat)
  k.box(0, 2.62, -0.16, 2.50, 0.16, 1.30, coat)
  for (const side of [-1, 1]) {
    k.box(side * 1.46, 1.06, -0.12, 0.50, 0.90, 1.12, coat)
    k.box(side * 1.62, 1.22, -0.12, 0.38, 0.58, 0.82, coat)
  }
  animalEars(k, 'hamster', 0, 2.72, -0.26, 2.3)

  // Doors, each with a stuffed cheek.
  k.box(0, 1.00, 0.54, 2.70, 1.60, 0.16, dark)
  for (const side of [-1, 1]) {
    k.box(side * 0.67, 1.04, 0.58, 1.30, 1.52, 0.14, coat)
    cylZ(k, side * 0.92, 1.58, 0.68, 0.32, 0.18, coat)
  }
  animalFace(k, 'hamster', 0, 1.88, 0.65, 2.0)
  // Both hands on a seed at the seam.
  sunflowerSeed(k, 0, 1.06, 0.78, 0.36)
  for (const sx of [-0.17, 0.17]) k.box(sx, 1.12, 0.74, 0.17, 0.17, 0.24, PINK)

  // Two rows of drawers with seeds for handles.
  for (const dy of [0.26, 0.63]) {
    for (const sx of [-0.68, 0.68]) {
      k.box(sx, dy, 0.57, 1.28, 0.33, 0.14, pale)
      sunflowerSeed(k, sx, dy + 0.03, 0.71, 0.27)
    }
  }
}

function bwSheepWardrobe(k: Kit) {
  // Fleecy wardrobe on four hooves, the sheep's face across its mint doors (2×1: X ∈ [-1.75, 1.75], Z ∈ [-0.86, 0.85]).
  const { coat, dark, pale, accent } = COATS.sheep
  for (const sx of [-1.24, 1.24]) for (const sz of [-0.50, 0.30]) hoofLeg(k, sx, sz, 0.46, 0.34)
  k.box(0, 0.36, -0.14, 3.20, 2.24, 1.40, coat)
  k.box(0, 0.44, 0.52, 2.92, 1.96, 0.16, dark)
  for (const side of [-1, 1]) {
    k.box(side * 0.72, 0.48, 0.56, 1.40, 1.88, 0.14, accent)
    onFront(k, side * 0.76, 0.84, 0.63, 1.04, 0.52, 0.03, coat)
    onFront(k, side * 0.76, 0.84, 0.66, 0.84, 0.34, 0.03, accent)
    k.box(side * 0.12, 0.86, 0.70, 0.08, 0.34, 0.12, gold)
    // Half of the head on each door, with its ear.
    k.box(side * 0.355, 1.28, 0.62, 0.62, 1.04, 0.18, coat)
    k.box(side * 0.84, 1.72, 0.66, 0.38, 0.20, 0.15, pale, -side * 0.32)
  }
  // Closes the seam behind the face.
  k.box(0, 1.30, 0.62, 0.10, 0.84, 0.14, dark)
  animalFace(k, 'sheep', 0, 1.77, 0.71, 1.26)

  // Fleece: rolls on the top in two layers, curls down both ends (top ~3.24).
  for (let i = 0; i < 6; i++) cylZ(k, -1.38 + i * 0.552, 2.70, -0.12, 0.30, i % 2 ? 1.40 : 1.48, coat)
  for (let i = 0; i < 5; i++) cylZ(k, -1.104 + i * 0.552, 2.96, -0.12, 0.28, i % 2 ? 1.24 : 1.32, coat)
  for (const sx of [-1.62, 1.62]) {
    for (let j = 0; j < 5; j++) curlsX(k, sx, 0.62 + j * 0.42, -0.62, 0.42, 3, 0.225, 0.20, j)
  }
}

function bwRabbitWardrobe(k: Kit) {
  // Cream louvred wardrobe, a rabbit looks over its cornice (2×1: X ∈ [-1.72, 1.81], Z ∈ [-0.86, 0.88]).
  const { coat, dark, pale, accent } = COATS.rabbit
  k.box(0, 0, -0.18, 3.10, 0.28, 1.28, dark)
  for (const sx of [-0.92, 0.92]) pawFoot(k, sx, 0.42, 0.72, 0.28, 0.86, pale, PINK)
  k.box(0, 0.26, -0.13, 3.30, 2.04, 1.46, ivory)
  k.box(0, 0.32, 0.57, 3.12, 1.92, 0.18, accent)
  for (const side of [-1, 1]) {
    k.box(side * 0.76, 0.36, 0.62, 1.46, 1.84, 0.14, ivory)
    onFront(k, side * 0.86, 1.28, 0.69, 1.04, 1.56, 0.025, accent)
    for (let i = 0; i < 7; i++) k.box(side * 0.86, 0.57 + i * 0.205, 0.735, 0.98, 0.15, 0.08, pureWhite, 0, 0.24)
    // Upright carrot for a handle.
    onFront(k, side * 0.18, 1.28, 0.69, 0.08, 0.22, 0.07, accent)
    carrot(k, side * 0.18, 0.94, 0.80, 0.68, 0.095)
  }
  puffTail(k, 1.70, 0.86, -0.42)

  // Cornice, head and forepaws (head top y = 3.16, ears ~3.85).
  k.box(0, 2.30, -0.10, 3.44, 0.14, 1.50, accent)
  k.box(0, 2.42, -0.14, 1.30, 0.76, 1.00, coat)
  animalFace(k, 'rabbit', 0, 2.82, 0.36, 1.1)
  animalEars(k, 'rabbit', 0, 3.18, -0.10, 1.1)
  for (const sx of [-0.92, 0.92]) {
    k.box(sx, 2.42, 0.42, 0.36, 0.22, 0.50, coat)
    for (const tx of [-0.06, 0.06]) onFront(k, sx + tx, 2.52, 0.67, 0.04, 0.11, 0.025, PINK)
  }
}

function bwPeachWardrobe(k: Kit) {
  // Wardrobe whose doors make up one peach, the seam is its crease (2×1: X ∈ [-1.78, 1.78], Z ∈ [-0.86, 0.86]).
  const { skin, dark, pale, accent } = FRUITS.peach
  k.box(0, 0, -0.18, 3.00, 0.24, 1.28, dark)
  for (const sx of [-1.28, 1.28]) k.cyl(sx, 0, 0.40, 0.20, 0.24, skin, 0.27)
  k.box(0, 0.22, -0.13, 3.30, 2.28, 1.46, accent)
  k.box(0, 0.30, 0.57, 3.12, 2.12, 0.18, dark)
  for (const side of [-1, 1]) {
    k.box(side * 0.76, 0.34, 0.62, 1.46, 2.04, 0.14, pale)
    blossomOn(k, 'front', side * 1.20, 0.62, 0.69, 0.50)
    leafOn(k, 'front', side * 1.20, 2.12, 0.69, 0.42, 0.18, side * 0.7, side > 0 ? LEAF : LEAF_DARK)
  }
  // The peach, 1.80 wide.
  onFront(k, 0, 0.93, 0.69, 0.80, 0.80, 0.03, skin, Math.PI / 4)
  discOnFront(k, 0, 1.36, 0.69, 0.90, 0.06, skin)
  onFront(k, 0, 1.33, 0.75, 0.07, 1.76, 0.03, dark)
  discOnFront(k, -0.48, 1.06, 0.75, 0.23, 0.03, dark)
  onFront(k, -0.44, 1.84, 0.75, 0.30, 0.14, 0.03, pale, 0.6)
  // Leaves for handles.
  for (const side of [-1, 1]) k.box(side * 0.20, 1.24, 0.79, 0.16, 0.46, 0.12, side > 0 ? LEAF : LEAF_DARK, -side * 0.3)

  // Cornice (top y = 2.64) with leaves and two peaches.
  k.box(0, 2.50, -0.10, 3.44, 0.14, 1.50, skin)
  sprig(k, 0, 2.64, -0.14, 1.60)
  peachBall(k, 1.24, 2.64, -0.08, 0.28)
  peachBall(k, -1.28, 2.64, -0.12, 0.24)
  for (const side of ['right', 'left'] as const) {
    const x = side === 'right' ? 1.65 : -1.65
    blossomOn(k, side, x, 1.78, -0.04, 0.80)
    blossomOn(k, side, x, 0.76, -0.30, 0.62)
    leafOn(k, side, x, 1.17, 0.24, 0.42, 0.18, 0.6)
    leafOn(k, side, x, 1.25, -0.42, 0.40, 0.16, -0.5, LEAF_DARK)
  }
}

function bwLemonWardrobe(k: Kit) {
  // Lemon lying on its side as a wardrobe, slices on the doors, leaves for a cornice (2×1: X ∈ [-1.91, 1.91], Z ∈ [-0.86, 0.82]).
  const { skin, dark, pale } = FRUITS.lemon
  k.box(0, 0, -0.16, 2.90, 0.20, 1.30, LEAF_DARK)
  k.box(0, 0.18, -0.13, 3.10, 2.40, 1.46, skin)
  // Both tips of the lemon.
  for (const side of [-1, 1]) {
    k.box(side * 1.56, 0.62, -0.13, 0.28, 1.54, 1.10, skin)
    cylX(k, side * 1.72, 1.39, -0.13, 0.38, 0.22, skin)
    cylX(k, side * 1.84, 1.39, -0.13, 0.22, 0.14, dark)
  }
  k.box(0, 0.98, 0.53, 2.90, 1.54, 0.18, LEAF_DARK)
  for (const side of [-1, 1]) {
    k.box(side * 0.72, 1.02, 0.59, 1.38, 1.46, 0.14, pale)
    lemonSliceOn(k, 'front', side * 0.77, 1.73, 0.66, 1.16)
    k.box(side * 0.11, 1.50, 0.71, 0.08, 0.46, 0.14, LEAF_DARK)
    // Drawer with a whole lemon.
    k.box(side * 0.72, 0.26, 0.57, 1.38, 0.66, 0.14, pale)
    lemonOn(k, 'front', side * 0.72, 0.56, 0.64, 0.70)
  }

  // Cornice (top y = 2.70): leaves hang over the front and the ends, two lemons lie on it.
  k.box(0, 2.58, -0.10, 3.24, 0.12, 1.50, LEAF_DARK)
  for (let i = 0; i < 9; i++) {
    k.box(-1.44 + i * 0.36, 2.51, 0.66, 0.42, 0.19, i % 2 ? 0.10 : 0.15, i % 2 ? LEAF : LEAF_DARK, i % 2 ? 0.45 : -0.45)
  }
  for (const side of [-1, 1]) {
    for (let i = 0; i < 4; i++) k.box(side * 1.63, 2.51, -0.62 + i * 0.36, i % 2 ? 0.10 : 0.15, 0.19, 0.40, i % 2 ? LEAF : LEAF_DARK, 0, i % 2 ? 0.45 : -0.45)
  }
  lemonBall(k, 0.44, 2.70, 0.06, 0.30)
  lemonBall(k, -0.56, 2.70, -0.06, 0.25)
  sprig(k, -0.06, 2.70, -0.46, 1.10)
}

function bwMelonWardrobe(k: Kit) {
  // Arched wardrobe as half a watermelon: striped rind, pith round the doors, red doors with seeds
  // (2×1: X ∈ [-1.71, 1.71], Z ∈ [-0.86, 0.77]).
  const { skin, dark, pale, flesh } = FRUITS.melon
  for (const sx of [-1.20, 1.20]) k.box(sx, 0, -0.10, 0.60, 0.20, 1.20, dark)
  // Each layer is a box up to y = 1.76 or a little more and an arch above it.
  k.box(0, 0.16, -0.15, 3.30, 1.60, 1.42, skin)
  cylZ(k, 0, 1.75, -0.15, 1.65, 1.38, skin)
  k.box(0, 0.28, 0.46, 3.02, 1.502, 0.28, pale)
  cylZ(k, 0, 1.75, 0.44, 1.50, 0.28, pale)
  k.box(0, 0.40, 0.52, 2.78, 1.404, 0.24, flesh)
  cylZ(k, 0, 1.75, 0.50, 1.38, 0.24, flesh)
  // Seam, handles and seeds.
  k.box(0, 0.40, 0.66, 0.07, 2.70, 0.08, pale)
  for (const side of [-1, 1]) {
    k.box(side * 0.17, 1.36, 0.70, 0.09, 0.60, 0.16, dark)
    seedsOn(k, 'front', side * 0.72, 1.52, 0.64, 1.10, 2.10, 10, 0.17)
    rindStripesOn(k, side > 0 ? 'right' : 'left', side * 1.65, 0.97, -0.15, 1.34, 1.44, 3)
  }
  // Stripes over the arch, one on each of its flats.
  for (let i = 0; i < 6; i++) {
    const a = ((i - 2.5) * Math.PI) / 6
    k.box(Math.sin(a) * 1.585, 1.70 + Math.cos(a) * 1.585, -0.15, 0.40, 0.10, 1.30, dark, -a)
  }
  sprig(k, 0, 3.36, -0.15, 0.80)
}

// ============================================================================
// Bedroom — Nightstands, Vanities & Mirror (13)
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

function bvHamsterStand(k: Kit, lamp: Kit) {
  // Hamster's head whose mouth is the drawer, with an acorn lamp (1×1 LIGHT: X ∈ [-0.82, 0.82], Z ∈ [-0.86, 0.74]).
  const { coat, dark, pale } = COATS.hamster
  k.box(0, 0, -0.20, 1.14, 0.14, 1.10, dark)
  for (const sx of [-0.40, 0.40]) pawFoot(k, sx, 0.50, 0.40, 0.16, 0.42, PINK, dark)
  k.box(0, 0.12, -0.12, 1.56, 0.92, 1.44, coat)
  // Gap around the drawer front, which is the muzzle.
  onFront(k, 0, 0.464, 0.60, 0.97, 0.54, 0.022, dark)
  animalFace(k, 'hamster', 0, 0.68, 0.60, 1.35)
  // Table top (top y = 1.10) with the ears at its back edge.
  k.box(0, 1.02, -0.11, 1.64, 0.08, 1.50, pale)
  animalEars(k, 'hamster', 0, 1.10, -0.56, 1.35)

  // Acorn lamp: glowing nut, tip down, under a wooden cap.
  const x = -0.26
  const z = 0.02
  k.cyl(x, 1.10, z, 0.22, 0.06, walnut, 0.20)
  k.cyl(x, 1.14, z, 0.09, 0.10, walnut)
  lamp.cyl(x, 1.22, z, 0.15, 0.44, lampGlow, 0.29)
  k.cyl(x, 1.62, z, 0.34, 0.14, dark, 0.27)
  k.cyl(x, 1.74, z, 0.25, 0.10, dark, 0.12)
  k.box(x, 1.82, z, 0.09, 0.14, 0.09, walnut, -0.2)

  // Bedtime snack.
  sunflowerSeed(k, 0.36, 1.10, 0.12, 0.36)
  sunflowerSeed(k, 0.60, 1.10, 0.28, 0.29)
}

function bvCatVanity(k: Kit, lamp: Kit) {
  // Cat-eared mirror in a frame of light, paw-print drawers, yarn stool (2×1 LIGHT: X ∈ [-1.86, 1.94], Z ∈ [-0.86, 0.91]).
  const { coat, dark, pale, accent } = COATS.cat
  for (const side of [-1, 1]) {
    k.box(side * 1.30, 0, -0.30, 0.76, 0.24, 0.96, dark)
    pawFoot(k, side * 1.30, 0.12, 0.62, 0.20, 0.40, pale, dark)
    k.box(side * 1.30, 0.22, -0.285, 0.92, 1.18, 1.07, coat)
    for (const dy of [0.28, 0.83]) {
      k.box(side * 1.30, dy, 0.26, 0.80, 0.50, 0.14, pale)
      pawOnFront(k, side * 1.30, dy + 0.24, 0.33, 0.38, PINK, 0.05)
    }
    for (const [sy, len] of [[1.12, 0.70], [0.84, 0.50], [0.56, 0.70]]) k.box(side * 1.75, sy, 0.16 - len / 2, 0.06, 0.12, len, dark)
  }
  k.box(0, 1.10, -0.32, 1.80, 0.28, 1.04, coat)
  fishOnFront(k, 0, 1.24, 0.20, 0.52, accent)
  k.box(0, 1.38, -0.28, 3.72, 0.16, 1.14, pale)
  raisedTail(k, 1.83, 0.30, -0.56, coat, dark)

  // Mirror (top y = 2.60, ears 2.93) with four bars of light.
  k.box(0, 1.52, -0.75, 1.40, 1.08, 0.16, coat)
  animalEars(k, 'cat', 0, 2.60, -0.735, 1.36)
  for (const [sx, h] of [[-0.12, 0.18], [0, 0.25], [0.12, 0.18]]) onFront(k, sx, 2.57 - h / 2, -0.67, 0.07, h, 0.09, dark)
  k.box(0, 1.58, -0.66, 1.06, 0.66, 0.08, mirror)
  k.box(-0.24, 1.70, -0.61, 0.07, 0.40, 0.05, glint, -0.45)
  k.box(-0.06, 1.68, -0.61, 0.05, 0.30, 0.05, glint, -0.45)
  for (const ly of [1.54, 2.20]) lamp.box(0, ly, -0.64, 1.22, 0.09, 0.12, lampGlow)
  for (const lx of [-0.565, 0.565]) lamp.box(lx, 1.63, -0.64, 0.09, 0.57, 0.12, lampGlow)

  // Stool: ball of yarn under a cushion (seat top y = 1.00).
  yarn(k, 0, 0, 0.46, 0.40, blush, velvetRose)
  k.cyl(0, 0.62, 0.46, 0.33, 0.16, coat)
  k.cyl(0, 0.76, 0.46, 0.37, 0.24, accent)

  // Perfume, powder and a small ball of yarn.
  k.cyl(-1.44, 1.54, -0.20, 0.11, 0.22, blush, 0.085)
  k.cyl(-1.44, 1.75, -0.20, 0.06, 0.09, gold)
  k.cyl(-1.12, 1.54, 0.00, 0.14, 0.10, accent)
  k.cyl(-1.12, 1.62, 0.00, 0.11, 0.05, pureWhite)
  yarn(k, 1.22, 1.54, -0.30, 0.17, accent, skyBlue)
  k.cyl(1.02, 1.54, 0.06, 0.05, 0.18, coral)
}

function bvDogStand(k: Kit) {
  // Dog's head as a nightstand: the mouth is the drawer and the tongue its pull (1×1: X ∈ [-0.87, 0.87], Z ∈ [-0.86, 0.76]).
  const { coat, dark, pale } = COATS.dog
  k.box(0, 0, -0.20, 1.06, 0.16, 1.08, dark)
  for (const sx of [-0.36, 0.36]) pawFoot(k, sx, 0.46, 0.44, 0.18, 0.50, pale, dark)
  k.box(0, 0.14, -0.14, 1.30, 0.94, 1.40, coat)
  // Gap around the drawer front, which is the muzzle.
  onFront(k, 0, 0.43, 0.56, 0.92, 0.50, 0.022, dark)
  animalFace(k, 'dog', 0, 0.66, 0.56, 1.3)
  k.box(0, 0.22, 0.64, 0.19, 0.20, 0.24, coral)
  k.box(0, 1.06, -0.11, 1.44, 0.10, 1.50, dark)
  animalEars(k, 'dog', 0, 1.10, -0.12, 1.28)

  // Bone on a red mat, books and a mug (top y = 1.16).
  k.box(-0.28, 1.12, 0.26, 0.62, 0.07, 0.44, coral)
  k.box(-0.28, 1.17, 0.26, 0.34, 0.10, 0.13, pale)
  for (const sx of [-0.17, 0.17]) for (const sz of [-0.075, 0.075]) k.cyl(-0.28 + sx, 1.16, 0.26 + sz, 0.08, 0.14, pale)
  k.box(0.30, 1.14, -0.30, 0.56, 0.13, 0.42, navy, 0, 0, 0.08)
  k.box(0.34, 1.165, -0.26, 0.54, 0.08, 0.41, cream, 0, 0, 0.08)
  k.box(0.28, 1.27, -0.32, 0.48, 0.13, 0.36, sage, 0, 0, -0.18)
  k.box(0.32, 1.295, -0.28, 0.46, 0.08, 0.35, cream, 0, 0, -0.18)
  k.cyl(-0.40, 1.15, -0.40, 0.12, 0.20, skyBlue, 0.13)
  k.box(-0.24, 1.20, -0.40, 0.10, 0.11, 0.06, skyBlue)
}

function bvSheepDresser(k: Kit) {
  // Standing sheep whose fleece is a chest of drawers, its head at the right end (2×1: X ∈ [-1.84, 1.87], Z ∈ [-0.84, 0.58]).
  const { coat, dark, pale, accent } = COATS.sheep
  for (const sx of [-1.40, 0.82]) for (const sz of [-0.58, 0.16]) hoofLeg(k, sx, sz, 0.44, 0.30)
  k.box(-0.30, 0.38, -0.22, 2.80, 1.02, 1.20, coat)
  for (const dy of [0.45, 0.93]) {
    for (const dx of [-1.20, -0.30, 0.60]) {
      k.box(dx, dy, 0.38, 0.82, 0.42, 0.14, accent)
      onFront(k, dx, dy + 0.21, 0.45, 0.62, 0.26, 0.025, pale)
      cylZ(k, dx, dy + 0.21, 0.51, 0.065, 0.10, gold)
    }
  }
  // Wool at the left end, along the belly and as a gallery on the top.
  for (let j = 0; j < 3; j++) curlsX(k, -1.73, 0.56 + j * 0.34, -0.62, 0.36, 3, 0.19, 0.16, j)
  curlsZ(k, -1.53, 0.42, 0.30, 0.335, 8, 0.13, 0.20)
  k.box(-0.30, 1.38, -0.18, 2.98, 0.14, 1.32, cream)
  curlsZ(k, -1.66, 1.58, -0.73, 0.34, 9, 0.18, 0.12)

  // Neck and head.
  k.box(1.22, 0.70, -0.10, 0.52, 0.76, 0.76, coat)
  curlsX(k, 1.46, 0.96, -0.32, 0.40, 2, 0.22, 0.14)
  animalHead(k, 'sheep', 1.28, 1.22, 0.10, 0.78)

  // Round mirror on a stand, tray with bottles, clover in a pot (top y = 1.52).
  k.cyl(-0.95, 1.52, -0.34, 0.20, 0.08, gold)
  k.cyl(-0.95, 1.58, -0.34, 0.06, 0.16, gold)
  cylZ(k, -0.95, 2.06, -0.34, 0.40, 0.10, gold)
  cylZ(k, -0.95, 2.06, -0.30, 0.33, 0.12, mirror)
  k.box(-0.10, 1.52, 0.10, 0.60, 0.06, 0.36, pureWhite)
  k.cyl(-0.26, 1.56, 0.10, 0.085, 0.22, blush, 0.07)
  k.cyl(-0.26, 1.76, 0.10, 0.05, 0.07, gold)
  k.cyl(-0.04, 1.56, 0.12, 0.08, 0.16, accent)
  k.cyl(-0.04, 1.71, 0.12, 0.055, 0.06, gold)
  k.cyl(0.12, 1.56, 0.08, 0.05, 0.13, coral)
  k.cyl(0.34, 1.52, -0.34, 0.14, 0.22, dark, 0.18)
  for (const [dx, dz, h] of [[0, 0, 0.34], [-0.11, 0.07, 0.26], [0.11, 0.05, 0.28], [0.02, -0.12, 0.30]]) {
    k.box(0.34 + dx, 1.66, -0.34 + dz, 0.05, h, 0.05, leafDark)
    k.cyl(0.34 + dx, 1.64 + h, -0.34 + dz, 0.095, 0.08, leaf)
  }
}

function bvRabbitMirror(k: Kit) {
  // Standing rabbit whose belly is a full-length mirror (1×1: X ∈ [-0.80, 0.86], Z ∈ [-0.85, 0.74]).
  const { coat, dark, pale, accent } = COATS.rabbit
  k.box(0, 0, -0.34, 1.26, 0.14, 1.00, accent)
  for (const sx of [-0.42, 0.42]) pawFoot(k, sx, 0.28, 0.46, 0.24, 0.84, pale, PINK)
  for (const sx of [-0.44, 0.44]) k.box(sx, 0.08, -0.64, 0.14, 1.40, 0.12, dark, 0, 0.13)

  // Body and head as one board (top y = 2.80, ears 3.48).
  k.box(0, 0.12, -0.44, 1.40, 1.72, 0.18, coat)
  k.box(0, 1.72, -0.44, 1.56, 1.08, 0.22, coat)
  animalFace(k, 'rabbit', 0, 2.46, -0.33, 1.0)
  animalEars(k, 'rabbit', 0, 2.80, -0.44, 1.1)
  // Mirror in a pink frame, held by both paws.
  k.box(0, 0.34, -0.34, 1.10, 1.78, 0.10, accent)
  k.box(0, 0.42, -0.31, 0.94, 1.62, 0.08, mirror)
  k.box(-0.18, 1.30, -0.26, 0.09, 0.52, 0.05, glint, -0.45)
  k.box(0.14, 0.72, -0.26, 0.07, 0.40, 0.05, glint, -0.45)
  for (const sx of [-1, 1]) {
    k.box(sx * 0.62, 1.02, -0.28, 0.32, 0.24, 0.20, pale, sx * 0.12)
    for (const ty of [1.10, 1.18]) k.box(sx * 0.56, ty, -0.18, 0.12, 0.035, 0.05, PINK, sx * 0.12)
  }
  puffTail(k, 0.75, 0.50, -0.44)
  // Carrot leaning on the frame.
  drawAt(k, new T.Matrix4().makeRotationZ(0.3).setPosition(0.12, 0.14, 0.02), own => carrot(own, 0, 0, 0, 0.62, 0.10))
}

function bvPeachVanity(k: Kit, lamp: Kit) {
  // Peach-shaped mirror with a ring of light, blossom drawers, peach stool (2×1 LIGHT: X ∈ [-1.89, 1.89], Z ∈ [-0.85, 0.89]).
  const { skin, dark, pale, accent } = FRUITS.peach
  for (const side of [-1, 1]) {
    k.box(side * 1.30, 0, -0.30, 0.76, 0.24, 0.96, dark)
    k.box(side * 1.30, 0.22, -0.285, 0.92, 1.18, 1.07, skin)
    for (const dy of [0.26, 0.83]) {
      k.box(side * 1.30, dy, 0.26, 0.80, 0.54, 0.14, pale)
      blossomOn(k, 'front', side * 1.30, dy + 0.26, 0.33, 0.50)
    }
    blossomOn(k, side > 0 ? 'right' : 'left', side * 1.76, 0.86, -0.28, 0.70)
    leafOn(k, 'front', side * 0.22, 1.24, 0.20, 0.38, 0.15, side * 0.35, side > 0 ? LEAF : LEAF_DARK)
  }
  k.box(0, 1.10, -0.32, 1.80, 0.28, 1.04, accent)
  k.box(0, 1.38, -0.28, 3.72, 0.16, 1.14, pale)

  // Mirror (top y = 2.96, leaves ~3.15).
  peachBoard(k, 0, 2.20, -0.74, 1.52, 0.18)
  onFront(k, 0, 2.86, -0.65, 0.07, 0.16, 0.03, dark)
  cylZ(lamp, 0, 2.17, -0.64, 0.61, 0.10, lampGlow)
  cylZ(k, 0, 2.17, -0.62, 0.52, 0.10, mirror)
  k.box(-0.18, 2.02, -0.565, 0.08, 0.50, 0.05, glint, -0.45)
  k.box(0.04, 1.96, -0.565, 0.05, 0.36, 0.05, glint, -0.45)

  // Peach stool (seat top y = 1.00).
  peachBall(k, 0, 0, 0.44, 0.42, false)
  k.cyl(0, 0.70, 0.44, 0.33, 0.14, pale)
  k.cyl(0, 0.80, 0.44, 0.37, 0.20, dark)

  // Perfume, powder, lipstick and a peach.
  k.cyl(-1.46, 1.54, -0.20, 0.11, 0.22, BLOSSOM, 0.085)
  k.cyl(-1.46, 1.75, -0.20, 0.06, 0.09, gold)
  k.cyl(-1.12, 1.54, 0.00, 0.15, 0.10, skin)
  k.cyl(-1.12, 1.62, 0.00, 0.12, 0.05, pureWhite)
  peachBall(k, 1.30, 1.54, -0.28, 0.18)
  k.cyl(1.02, 1.54, 0.06, 0.05, 0.18, coral)
}

function bvLemonStand(k: Kit, lamp: Kit) {
  // Lemon on green legs with a drawer in its middle, a slice for a top, a glowing lemon on it
  // (1×1 LIGHT: X ∈ [-0.89, 0.89], Z ∈ [-0.79, 0.58]).
  const { skin, dark, flesh, pale } = FRUITS.lemon
  for (const sx of [-1, 1]) for (const sz of [-0.38, 0.14]) k.box(sx * 0.42, 0.012, sz, 0.17, 0.36, 0.17, LEAF_DARK, sx * 0.12)
  cylX(k, 0, 0.58, -0.12, 0.48, 1.04, skin)
  cylX(k, 0, 0.58, -0.12, 0.38, 1.38, skin)
  cylX(k, 0, 0.58, -0.12, 0.24, 1.60, skin)
  cylX(k, 0, 0.58, -0.12, 0.13, 1.78, dark)
  k.box(0, 0.32, 0.28, 0.94, 0.52, 0.26, dark)
  k.box(0, 0.37, 0.34, 0.82, 0.42, 0.22, pale)
  // Lemon leaves for a handle.
  k.box(0.13, 0.55, 0.48, 0.28, 0.12, 0.10, LEAF, 0.35)
  k.box(-0.12, 0.54, 0.47, 0.25, 0.11, 0.07, LEAF_DARK, -0.35)

  // Top (pith at y = 1.13, segments 1.17).
  k.cyl(0, 0.98, -0.10, 0.71, 0.06, dark)
  lemonSliceOn(k, 'top', 0, 1.04, -0.10, 1.36)

  // Lamp: glowing lemon on a leafy foot.
  const x = -0.22
  const z = -0.16
  k.cyl(x, 1.10, z, 0.22, 0.10, LEAF_DARK, 0.18)
  k.cyl(x, 1.18, z, 0.08, 0.14, STEM)
  lemonBall(lamp, x, 1.30, z, 0.24, false)
  k.box(x + 0.14, 1.74, z, 0.32, 0.08, 0.17, LEAF, 0.35)
  k.box(x - 0.12, 1.74, z, 0.28, 0.08, 0.13, LEAF_DARK, -0.35)
  k.box(x, 1.72, z, 0.07, 0.20, 0.07, STEM)

  // Glass of lemonade.
  k.cyl(0.38, 1.12, 0.12, 0.09, 0.24, flesh, 0.115)
  k.cyl(0.38, 1.34, 0.12, 0.09, 0.05, pureWhite)
  k.box(0.42, 1.30, 0.12, 0.045, 0.26, 0.045, coral, -0.25)
}

function bvMelonDresser(k: Kit) {
  // Chest of drawers with striped rind ends and red fronts, a melon and a slice mirror on it (2×1: X ∈ [-1.83, 1.83], Z ∈ [-0.85, 0.58]).
  const { skin, dark, pale, flesh } = FRUITS.melon
  roundEnded(k, 0, 0, -0.22, 1.16, 0.50, 0.24, dark)
  rindBand(k, 0, 0.22, -0.22, 1.16, 0.60, 1.12)
  k.box(0, 0.28, 0.35, 2.27, 1.02, 0.14, pale)
  for (const dx of [-0.57, 0.57]) {
    for (const dy of [0.33, 0.82]) {
      k.box(dx, dy, 0.39, 1.06, 0.44, 0.13, flesh)
      seedsOn(k, 'front', dx, dy + 0.17, 0.455, 1.00, 0.28, 6, 0.10)
      k.box(dx, dy + 0.32, 0.50, 0.36, 0.08, 0.14, dark)
    }
  }
  // Top (y = 1.52, its ends 1.50).
  rindBand(k, 0, 1.34, -0.20, 1.18, 0.62, 0.13)
  roundEnded(k, 0, 1.38, -0.20, 1.204, 0.55, 0.14, pale)

  // Slice of watermelon as a mirror on a stand.
  k.cyl(-0.10, 1.52, -0.36, 0.24, 0.08, dark)
  k.cyl(-0.10, 1.58, -0.36, 0.07, 0.14, dark)
  cylZ(k, -0.10, 2.12, -0.36, 0.47, 0.10, skin)
  cylZ(k, -0.10, 2.12, -0.335, 0.42, 0.11, pale)
  cylZ(k, -0.10, 2.12, -0.31, 0.38, 0.12, flesh)
  cylZ(k, -0.10, 2.12, -0.285, 0.29, 0.13, mirror)
  k.box(-0.14, 1.95, -0.21, 0.07, 0.34, 0.05, glint, -0.45)

  melonBall(k, -1.22, 1.50, -0.22, 0.32)
  // Tray with bottles, slice of melon.
  k.box(0.62, 1.52, 0.02, 0.54, 0.06, 0.38, pureWhite)
  k.cyl(0.48, 1.56, 0.00, 0.085, 0.22, flesh, 0.07)
  k.cyl(0.48, 1.76, 0.00, 0.05, 0.07, gold)
  k.cyl(0.70, 1.56, 0.04, 0.09, 0.15, skin)
  k.cyl(0.70, 1.69, 0.04, 0.06, 0.07, pale)
  melonWedge(k, 1.24, 1.50, -0.20, 0.60, 0.14)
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
  kcHamsterStove,
  kcCatPrep,
  kcDogRange,
  kcSheepBench,
  kcRabbitPrep,
  kcPeachStove,
  kcLemonBench,
  kcMelonIsland,
  kdDogTable,
  kdCatTable,
  kdHamsterTable,
  kdSheepTable,
  kdRabbitTable,
  kdPeachTable,
  kdLemonTable,
  kdMelonTable,
  kaCatFridge,
  kaRabbitOven,
  kaDogWater,
  kaHamsterPantry,
  kaSheepMilk,
  kaPeachFridge,
  kaLemonJuicer,
  kaMelonIce,
  bbCatDouble,
  bbSheepSingle,
  bbDogSingle,
  bbHamsterNest,
  bbRabbitDouble,
  bbPeachDouble,
  bbLemonSingle,
  bbMelonNest,
  bwDogWardrobe,
  bwCatWardrobe,
  bwHamsterWardrobe,
  bwSheepWardrobe,
  bwRabbitWardrobe,
  bwPeachWardrobe,
  bwLemonWardrobe,
  bwMelonWardrobe,
  bvHamsterStand,
  bvCatVanity,
  bvDogStand,
  bvSheepDresser,
  bvRabbitMirror,
  bvPeachVanity,
  bvLemonStand,
  bvMelonDresser,
}
