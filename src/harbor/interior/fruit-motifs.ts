import type { Kit } from '../bricks'

// Shared look of the fruit furniture and finishes: one skin, one flesh and one set of emblems per fruit.
// Emblems need s >= 0.5 and whole fruits r >= 0.16, or neighbouring layers get closer than 0.02.

export type Fruit = 'peach' | 'lemon' | 'melon'

export type FruitCoat = {
  readonly skin: number
  // Blush of the peach, shaded side of the lemon, stripes of the melon.
  readonly dark: number
  readonly flesh: number
  // Pith, cream panels and trim.
  readonly pale: number
  // Main colour of cushions and panels that go with the skin.
  readonly accent: number
}

export const FRUITS: Readonly<Record<Fruit, FruitCoat>> = Object.freeze({
  peach: { skin: 0xffa384, dark: 0xf2686b, flesh: 0xffd08a, pale: 0xfff3df, accent: 0xffc2ae },
  lemon: { skin: 0xffd62e, dark: 0xf2a516, flesh: 0xfff07a, pale: 0xfffdec, accent: 0xa8dc45 },
  melon: { skin: 0x37a94f, dark: 0x17673a, flesh: 0xff4d5e, pale: 0xf1ffd6, accent: 0xff8a92 },
})

export const SEED = 0x35202b
export const PIT = 0x93482a
export const STEM = 0x8a5226
export const LEAF = 0x59af29
export const LEAF_DARK = 0x2f8532
export const BLOSSOM = 0xffb3c6
export const BLOSSOM_HEART = 0xffd24a

const { PI, cos, max, sin, sqrt } = Math
// How far a feature reaches back into the surface that carries it.
const ROOT = 0.04
// The same for a detail on top of another feature: it only touches, so their sides never run alongside.
const TOUCH = 0.004

// Depth of one layer of an emblem in front of the surface.
const layer = (s: number) => max(0.026, 0.032 * s)

/**
 * The way a surface looks: 'front' +Z, 'right' +X, 'left' -X, 'top' +Y.
 * Emblems are drawn as seen by someone looking straight at it. On 'top' their upper edge points to -Z.
 */
export type Side = 'front' | 'right' | 'left' | 'top'

type Pen = {
  // (u, v) is the middle, right and up from the origin. Covers the depths `from` to `to`; `turn` is counterclockwise.
  box(u: number, v: number, w: number, h: number, from: number, to: number, c: number, turn?: number): void
  disc(u: number, v: number, r: number, from: number, to: number, c: number): void
}

function pen(k: Kit, side: Side, x: number, y: number, z: number): Pen {
  if (side === 'top') {
    return {
      box: (u, v, w, h, from, to, c, turn = 0) => k.box(x + u, y + from, z - v, w, to - from, h, c, 0, 0, turn),
      disc: (u, v, r, from, to, c) => k.cyl(x + u, y + from, z - v, r, to - from, c),
    }
  }
  if (side === 'front') {
    return {
      box: (u, v, w, h, from, to, c, turn = 0) => k.box(x + u, y + v - h / 2, z + (from + to) / 2, w, h, to - from, c, turn),
      disc: (u, v, r, from, to, c) => k.cyl(x + u, y + v - (to - from) / 2, z + (from + to) / 2, r, to - from, c, r, 0, PI / 2),
    }
  }
  const out = side === 'right' ? 1 : -1
  return {
    box: (u, v, w, h, from, to, c, turn = 0) =>
      k.box(x + out * (from + to) / 2, y + v - h / 2, z - out * u, to - from, h, w, c, 0, out * turn),
    disc: (u, v, r, from, to, c) =>
      k.cyl(x + out * (from + to) / 2, y + v - (to - from) / 2, z - out * u, r, to - from, c, r, PI / 2),
  }
}

// Draws in shares of `s` and in layers. `on` is the layer that carries the feature, 0 the surface itself.
function sketch(k: Kit, side: Side, x: number, y: number, z: number, s: number) {
  const p = pen(k, side, x, y, z)
  const l = layer(s)
  const root = (on: number) => (on ? on * l - TOUCH : -ROOT)
  return {
    put: (u: number, v: number, w: number, h: number, n: number, c: number, turn = 0, on = 0) =>
      p.box(u * s, v * s, w * s, h * s, root(on), n * l, c, turn),
    dot: (u: number, v: number, r: number, n: number, c: number, on = 0) =>
      p.disc(u * s, v * s, r * s, root(on), n * l, c),
  }
}

/** Whole peach with leaves, s wide and about 1.2 s high, 4 layers. (x, y, z) is a point of the surface: the middle of the fruit. */
export function peachOn(k: Kit, side: Side, x: number, y: number, z: number, s: number) {
  const { skin, dark, pale } = FRUITS.peach
  const { put, dot } = sketch(k, side, x, y, z, s)
  // Pointed at the lower end.
  put(0, -0.23, 0.42, 0.42, 1, skin, PI / 4)
  dot(0, 0, 0.5, 2, skin)
  // Crease in three straight pieces, blush and glint.
  put(0.055, 0.27, 0.05, 0.2, 3, dark, -0.18, 2)
  put(0.085, 0.07, 0.05, 0.2, 3, dark, 0, 2)
  put(0.05, -0.13, 0.05, 0.2, 3, dark, 0.3, 2)
  dot(-0.24, -0.12, 0.13, 3, dark, 2)
  put(-0.23, 0.22, 0.15, 0.08, 3, pale, 0.6, 2)
  put(0, 0.53, 0.08, 0.2, 1, STEM)
  put(0.2, 0.55, 0.34, 0.16, 3, LEAF, 0.42)
  put(-0.17, 0.54, 0.28, 0.14, 4, LEAF_DARK, -0.42)
}

/** Whole lemon lying level with one leaf, s wide and about 0.75 s high, 4 layers. */
export function lemonOn(k: Kit, side: Side, x: number, y: number, z: number, s: number) {
  const { skin, dark, pale } = FRUITS.lemon
  const { put, dot } = sketch(k, side, x, y, z, s)
  put(0, 0, 1, 0.2, 1, dark)
  for (const u of [-0.2, 0.2]) dot(u, 0, 0.25, 2, skin)
  dot(0, 0, 0.31, 3, skin)
  put(-0.12, 0.14, 0.18, 0.07, 4, pale, 0.4, 3)
  for (const [u, v] of [[0.1, -0.12], [0.18, 0.02], [-0.04, -0.2]]) put(u, v, 0.04, 0.04, 4, dark, 0, 3)
  put(0.3, 0.29, 0.3, 0.14, 1, LEAF, 0.45)
}

/** Round slice of lemon, s across, 3 layers. */
export function lemonSliceOn(k: Kit, side: Side, x: number, y: number, z: number, s: number) {
  const { skin, dark, pale } = FRUITS.lemon
  const { put, dot } = sketch(k, side, x, y, z, s)
  dot(0, 0, 0.5, 1, skin)
  dot(0, 0, 0.43, 2, pale, 1)
  for (let i = 0; i < 8; i++) {
    const a = (i * PI) / 4 + PI / 8
    put(cos(a) * 0.27, sin(a) * 0.27, 0.24, 0.11, 3, i % 2 ? dark : skin, a, 2)
  }
}

/** Watermelon cut across, s in diameter, 4 layers. */
export function melonRoundOn(k: Kit, side: Side, x: number, y: number, z: number, s: number) {
  const { skin, flesh, pale } = FRUITS.melon
  const { put, dot } = sketch(k, side, x, y, z, s)
  dot(0, 0, 0.5, 1, skin)
  dot(0, 0, 0.44, 2, pale, 1)
  dot(0, 0, 0.39, 3, flesh, 2)
  for (let i = 0; i < 7; i++) {
    const a = (i * 2 * PI) / 7 + PI / 2
    put(cos(a) * 0.24, sin(a) * 0.24, 0.1, 0.055, 4, SEED, a, 3)
  }
}

/** Wedge of watermelon, point up, s wide and 0.9 s high, 3 layers. */
export function melonWedgeOn(k: Kit, side: Side, x: number, y: number, z: number, s: number) {
  const { skin, flesh, pale } = FRUITS.melon
  const { put } = sketch(k, side, x, y, z, s)
  put(0, -0.375, 1, 0.15, 1, skin)
  put(0, -0.255, 0.9, 0.09, 2, pale)
  for (const [v, w] of [[-0.12, 0.76], [0.06, 0.56], [0.24, 0.36], [0.39, 0.18]]) put(0, v, w, v > 0.3 ? 0.12 : 0.18, 1, flesh)
  for (const [u, v] of [[-0.24, -0.13], [0, -0.1], [0.24, -0.13], [-0.12, 0.07], [0.12, 0.07]]) put(u, v, 0.055, 0.1, 2, SEED, 0, 1)
}

/** Peach blossom with five petals, s across, 5 layers. */
export function blossomOn(k: Kit, side: Side, x: number, y: number, z: number, s: number, petal = BLOSSOM) {
  const { put, dot } = sketch(k, side, x, y, z, s)
  for (let i = 0; i < 5; i++) {
    const a = (i * 2 * PI) / 5 + PI / 2
    dot(cos(a) * 0.29, sin(a) * 0.29, 0.2, i === 4 ? 3 : 1 + (i % 2), petal)
  }
  dot(0, 0, 0.16, 4, BLOSSOM_HEART)
  put(0, 0, 0.1, 0.1, 5, FRUITS.peach.dark, PI / 4, 4)
}

/** One leaf blade, w long and h broad, 1 layer. `turn` is counterclockwise from level. */
export function leafOn(k: Kit, side: Side, x: number, y: number, z: number, w: number, h: number, turn: number, c = LEAF) {
  pen(k, side, x, y, z).box(0, 0, w, h, -ROOT, layer(w), c, turn)
}

/** Stem with two leaves on a level surface at y, about 0.6 s high and 1.1 s wide. */
export function sprig(k: Kit, x: number, y: number, z: number, s: number) {
  k.box(x, y - 0.03, z, 0.13 * s, 0.4 * s + 0.03, 0.13 * s, STEM)
  k.box(x + 0.3 * s, y + 0.2 * s, z, 0.52 * s, 0.1 * s, 0.26 * s, LEAF, 0.45)
  k.box(x - 0.26 * s, y + 0.26 * s, z + 0.03 * s, 0.44 * s, 0.1 * s, 0.24 * s, LEAF_DARK, -0.5)
}

/** Peach standing on a surface at y: r in radius, 1.75 r high plus the sprig. Its crease looks to +Z. */
export function peachBall(k: Kit, x: number, y: number, z: number, r: number, leaves = true) {
  const { skin, dark } = FRUITS.peach
  k.cyl(x, y, z, r * 0.55, r * 0.5, skin, r * 0.94)
  k.cyl(x, y + r * 0.46, z, r, r * 0.74, skin)
  k.cyl(x, y + r * 1.16, z, r * 0.94, r * 0.46, dark, r * 0.6)
  k.box(x, y + r * 0.4, z + r * 0.97, r * 0.09, r * 0.7, r * 0.16, dark)
  if (leaves) sprig(k, x, y + r * 1.6, z, r)
}

/** Lemon lying along X on a surface at y: r in radius, 3 r long. */
export function lemonBall(k: Kit, x: number, y: number, z: number, r: number, leaf = true) {
  const { skin, dark } = FRUITS.lemon
  const barrel = (cx: number, radius: number, len: number, c: number) =>
    k.cyl(cx, y + r - len / 2, z, radius, len, c, radius, PI / 2)
  barrel(x, r, r * 1.1, skin)
  barrel(x, r * 0.78, r * 1.86, skin)
  barrel(x, r * 0.42, r * 2.5, skin)
  barrel(x, r * 0.24, r * 3, dark)
  if (leaf) k.box(x + r * 0.62, y + r * 1.62, z, r * 0.8, r * 0.14, r * 0.42, LEAF, 0.3)
}

/** Upright striped drum of watermelon rind standing at y. `stripes` run up its side and stand out 0.03. */
export function melonDrum(k: Kit, x: number, y: number, z: number, r: number, h: number, stripes = 10) {
  const { skin, dark } = FRUITS.melon
  k.cyl(x, y, z, r, h, skin)
  for (let i = 0; i < stripes; i++) {
    const a = ((i + 0.5) * 2 * PI) / stripes
    k.box(x + sin(a) * (r - 0.03), y + 0.03, z + cos(a) * (r - 0.03), (2 * r) / stripes, h - 0.06, 0.12, dark, 0, 0, a)
  }
}

/** Whole watermelon on a surface at y: r in radius, 1.8 r high plus the stalk. */
export function melonBall(k: Kit, x: number, y: number, z: number, r: number, stripes = 8) {
  const { skin, dark } = FRUITS.melon
  k.cyl(x, y, z, r * 0.6, r * 0.46, skin, r * 0.94)
  melonDrum(k, x, y + r * 0.42, z, r, r * 0.92, stripes)
  k.cyl(x, y + r * 1.3, z, r * 0.94, r * 0.5, skin, r * 0.56)
  k.cyl(x, y + r * 1.76, z, r * 0.24, r * 0.04 + 0.025, dark)
  k.box(x, y + r * 1.8, z, r * 0.12, r * 0.24, r * 0.12, STEM, 0.3)
}

/**
 * Upright stripes of a melon on a flat panel w × h, up to 0.052 proud. (x, y, z) is the middle of the panel.
 */
export function rindStripesOn(k: Kit, side: Side, x: number, y: number, z: number, w: number, h: number, count: number, c = FRUITS.melon.dark) {
  const p = pen(k, side, x, y, z)
  const step = w / count
  for (let i = 0; i < count; i++) {
    const u = (i + 0.5) * step - w / 2
    p.box(u, i % 2 ? h * 0.06 : 0, step * 0.46, i % 2 ? h * 0.76 : h * 0.92, -ROOT, 0.028, c)
    p.box(u + step * 0.2, i % 2 ? -h * 0.12 : h * 0.16, step * 0.3, h * 0.24, -ROOT, 0.052, c)
  }
}

/** Watermelon seeds spread over an area w × h, `count` of them on a sunflower spiral, 0.03 proud. */
export function seedsOn(k: Kit, side: Side, x: number, y: number, z: number, w: number, h: number, count: number, size = 0.12) {
  const p = pen(k, side, x, y, z)
  for (let i = 0; i < count; i++) {
    const a = i * 2.39996
    const r = sqrt((i + 0.5) / count) * 0.42
    p.box(cos(a) * r * w, sin(a) * r * h, size, size * 0.56, -ROOT, 0.03, SEED, a)
  }
}
