import type { Kit } from '../bricks'

// Shared look of the animal furniture and finishes: one coat, one face and one pair of ears per species.
// Everything faces +Z. `s` is the width of the head, at least 0.45, or neighbouring layers get closer than 0.02.

export type Animal = 'cat' | 'dog' | 'hamster' | 'sheep' | 'rabbit'

export type AnimalCoat = {
  readonly coat: number
  readonly dark: number
  // Muzzle, belly and trim.
  readonly pale: number
  // Main colour of cushions and panels that go with the coat.
  readonly accent: number
}

export const COATS: Readonly<Record<Animal, AnimalCoat>> = Object.freeze({
  cat: { coat: 0xf79a3c, dark: 0xd5681f, pale: 0xfff5dc, accent: 0x5cc0f0 },
  dog: { coat: 0xe0a04e, dark: 0x8f4f26, pale: 0xfff5dc, accent: 0xef5943 },
  hamster: { coat: 0xf4b560, dark: 0xc47832, pale: 0xfffaf0, accent: 0xffdc52 },
  sheep: { coat: 0xfffaf0, dark: 0xe3d5c4, pale: 0xf6cda8, accent: 0x73d6b1 },
  rabbit: { coat: 0xfffaf4, dark: 0xe6d6d4, pale: 0xffffff, accent: 0xff9cb8 },
})

export const INK = 0x263242
export const PINK = 0xff8fa8
export const TONGUE = 0xef5943
export const BONE = 0xfff5dc
export const CARROT = 0xff7b1c
export const LEAF = 0x59af29

const { PI, max } = Math
const SIDES = [-1, 1] as const
// How far a feature reaches back into the surface that carries it.
const ROOT = 0.04
// The same for a detail on top of another feature: it only touches, so their sides never run alongside.
const TOUCH = 0.004

// Depth of one layer of face features in front of the surface.
const layer = (s: number) => max(0.026, 0.035 * s)

/** Box on a surface that faces +Z: (x, y) is its centre, `t` how far it stands out from `front`. */
export function onFront(k: Kit, x: number, y: number, front: number, w: number, h: number, t: number, c: number, rz = 0, root = ROOT) {
  k.box(x, y - h / 2, front + (t - root) / 2, w, h, t + root, c, rz)
}

/** Round button on a surface that faces +Z. */
export function discOnFront(k: Kit, x: number, y: number, front: number, r: number, t: number, c: number, root = ROOT) {
  k.cyl(x, y - (t + root) / 2, front + (t - root) / 2, r, t + root, c, r, 0, PI / 2)
}

/** Eyes, nose and markings on a flat front, such as a door. (x, y) is the middle of the face. Stands out 4 layers. */
export function animalFace(k: Kit, kind: Animal, x: number, y: number, front: number, s: number) {
  const { coat, dark, pale } = COATS[kind]
  const l = layer(s)
  // Stands out to layer n. `on` is the layer of the feature that carries it.
  const root = (on: number) => (on ? TOUCH : ROOT)
  const put = (dx: number, dy: number, w: number, h: number, n: number, c: number, rz = 0, on = 0) =>
    onFront(k, x + dx * s, y + dy * s, front + on * l, w * s, h * s, (n - on) * l, c, rz, root(on))
  const dot = (dx: number, dy: number, r: number, n: number, c: number, on = 0) =>
    discOnFront(k, x + dx * s, y + dy * s, front + on * l, r * s, (n - on) * l, c, root(on))
  const eyes = (dx: number, dy: number, r: number) => {
    for (const side of SIDES) {
      dot(side * dx, dy, r, 2, INK)
      dot(side * dx + 0.016, dy + 0.018, r * 0.36, 3, 0xffffff, 2)
    }
  }
  if (kind === 'cat') {
    for (const [dx, h] of [[-0.13, 0.13], [0, 0.18], [0.13, 0.13]]) put(dx, 0.35 - h / 2, 0.065, h, 1, dark)
    eyes(0.22, 0.08, 0.06)
    put(0, -0.11, 0.34, 0.2, 2, pale)
    put(0, -0.07, 0.1, 0.065, 4, PINK, 0, 2)
    put(0, -0.14, 0.03, 0.07, 3, INK, 0, 2)
    for (const side of SIDES) {
      put(side * 0.34, -0.08, 0.2, 0.022, 1, dark, side * 0.12)
      put(side * 0.34, -0.17, 0.2, 0.022, 1, dark, -side * 0.12)
    }
  } else if (kind === 'dog') {
    put(0.22, 0.1, 0.25, 0.28, 1, dark)
    eyes(0.22, 0.08, 0.06)
    put(0, -0.13, 0.42, 0.26, 2, pale)
    put(0, -0.09, 0.16, 0.1, 4, INK, 0, 2)
    put(0, -0.14, 0.03, 0.06, 3, INK, 0, 2)
    put(0, -0.23, 0.11, 0.11, 3, TONGUE)
  } else if (kind === 'hamster') {
    put(0, -0.16, 0.66, 0.34, 1, pale)
    eyes(0.2, 0.09, 0.062)
    for (const side of SIDES) {
      dot(side * 0.275, -0.13, 0.13, 2, coat)
      dot(side * 0.29, -0.12, 0.06, 3, PINK, 2)
    }
    put(0, -0.06, 0.09, 0.06, 3, PINK, 0, 1)
    put(0, -0.17, 0.09, 0.09, 2, 0xffffff)
  } else if (kind === 'sheep') {
    put(0, -0.03, 0.6, 0.62, 1, pale)
    for (const side of SIDES) dot(side * 0.235, 0.27, 0.13, 2, coat)
    dot(0, 0.29, 0.14, 3, coat)
    eyes(0.17, 0.02, 0.052)
    for (const side of SIDES) dot(side * 0.21, -0.12, 0.052, 2, PINK)
    put(0, -0.13, 0.12, 0.06, 2, 0xc47832)
    put(0, -0.2, 0.03, 0.07, 2, INK)
  } else {
    eyes(0.21, 0.08, 0.06)
    put(0, -0.1, 0.3, 0.18, 2, pale)
    put(0, -0.07, 0.09, 0.06, 4, PINK, 0, 2)
    put(0, -0.21, 0.09, 0.09, 3, 0xffffff)
    for (const side of SIDES) dot(side * 0.32, -0.08, 0.075, 1, PINK)
  }
}

/**
 * Ears on a block whose top is at `top`, `s` wide and centred on x.
 * The block has to be deeper than 0.24 s and taller than 0.28 s, since cat and sheep ears start inside it.
 * Reach above `top`: cat 0.23 s, dog 0, hamster 0.2 s, sheep 0.14 s, rabbit 0.62 s.
 * Reach beyond the sides: dog 0.2 s, sheep 0.24 s, the others none.
 */
export function animalEars(k: Kit, kind: Animal, x: number, top: number, z: number, s: number) {
  const { coat, dark, pale } = COATS[kind]
  const lip = max(0.024, 0.03 * s)
  for (const side of SIDES) {
    if (kind === 'cat') {
      // A square on its corner, half sunk into the head.
      const a = 0.34 * s, b = 0.2 * s, ex = x + side * 0.25 * s
      k.box(ex, top - a / 2, z, a, a, 0.18 * s, coat, PI / 4)
      k.box(ex, top - b / 2 + 0.015 * s, z + 0.09 * s, b, b, lip * 2, PINK, PI / 4)
    } else if (kind === 'dog') {
      k.box(x + side * 0.56 * s, top - 0.52 * s, z, 0.17 * s, 0.5 * s, 0.32 * s, dark, side * 0.14)
    } else if (kind === 'hamster') {
      const ex = x + side * 0.31 * s, cy = top + 0.05 * s
      k.cyl(ex, cy - 0.08 * s, z, 0.15 * s, 0.16 * s, coat, 0.15 * s, 0, PI / 2)
      k.cyl(ex, cy - lip, z + 0.08 * s, 0.085 * s, lip * 2, PINK, 0.085 * s, 0, PI / 2)
    } else if (kind === 'sheep') {
      k.box(x + side * 0.6 * s, top - 0.42 * s, z, 0.28 * s, 0.15 * s, 0.2 * s, pale, -side * 0.32)
    } else {
      const ex = x + side * 0.21 * s
      k.box(ex, top - 0.05 * s, z, 0.22 * s, 0.67 * s, 0.16 * s, coat, -side * 0.1)
      k.box(ex, top + 0.05 * s, z + 0.08 * s, 0.11 * s, 0.46 * s, lip * 2, PINK, -side * 0.1)
    }
  }
  if (kind === 'sheep') {
    // Three curls of different height.
    k.cyl(x - 0.27 * s, top - 0.06 * s, z, 0.19 * s, 0.13 * s, coat)
    k.cyl(x + 0.27 * s, top - 0.06 * s, z, 0.19 * s, 0.13 * s, coat)
    k.cyl(x, top - 0.06 * s, z, 0.24 * s, 0.2 * s, coat)
  }
}

/** Whole head on a base at `y`: s wide, 0.84 s high, 0.74 s deep, plus the ears and 4 layers of face. */
export function animalHead(k: Kit, kind: Animal, x: number, y: number, z: number, s: number) {
  k.box(x, y, z, s, 0.84 * s, 0.74 * s, COATS[kind].coat)
  animalFace(k, kind, x, y + 0.42 * s, z + 0.37 * s, s)
  animalEars(k, kind, x, y + 0.84 * s, z, s)
}

/** Paw print of width s, toes up, on a surface that faces +Z. (x, y) is its middle. */
export function pawOnFront(k: Kit, x: number, y: number, front: number, s: number, c: number, t = 0.035) {
  onFront(k, x, y - 0.16 * s, front, 0.5 * s, 0.38 * s, t, c)
  for (const [dx, dy] of [[-0.37, 0.14], [-0.14, 0.34], [0.14, 0.34], [0.37, 0.14]]) {
    discOnFront(k, x + dx * s, y + dy * s, front, 0.115 * s, t, c)
  }
}

/** Paw print on a level surface at height y, toes towards -Z. */
export function pawOnTop(k: Kit, x: number, y: number, z: number, s: number, c: number, t = 0.03) {
  k.box(x, y - ROOT, z + 0.16 * s, 0.5 * s, t + ROOT, 0.38 * s, c)
  for (const [dx, dz] of [[-0.37, -0.14], [-0.14, -0.34], [0.14, -0.34], [0.37, -0.14]]) {
    k.cyl(x + dx * s, y - ROOT, z + dz * s, 0.115 * s, t + ROOT, c)
  }
}

/** Bone along X, seen from the front. (x, y, z) is its middle, r the radius of a knob, d the depth of the bar. */
export function bone(k: Kit, x: number, y: number, z: number, len: number, r: number, d: number, c = BONE) {
  k.box(x, y - r * 0.6, z, len - r * 2, r * 1.2, d, c)
  const deep = d + 0.05
  for (const side of SIDES) {
    for (const up of SIDES) {
      k.cyl(x + side * (len / 2 - r), y + up * r * 1.03 - deep / 2, z, r, deep, c, r, 0, PI / 2)
    }
  }
}

/** Upright carrot, point down, from y to y + h including the leaves. */
export function carrot(k: Kit, x: number, y: number, z: number, h: number, r: number) {
  k.cyl(x, y, z, r * 0.3, h * 0.7, CARROT, r)
  for (const [dx, tilt] of [[-0.35, 0.3], [0, 0], [0.35, -0.3]]) {
    k.box(x + dx * r, y + h * 0.66, z, r * 0.42, h * (dx ? 0.28 : 0.34), r * (dx ? 0.42 : 0.6), LEAF, tilt)
  }
}

/** Ball of yarn on a surface at y: 1.64 r high, with two bands of a second colour. */
export function yarn(k: Kit, x: number, y: number, z: number, r: number, c: number, band: number) {
  k.cyl(x, y, z, r * 0.62, r * 0.42, c, r * 0.95)
  k.cyl(x, y + r * 0.4, z, r, r * 0.84, c)
  k.cyl(x, y + r * 1.22, z, r * 0.95, r * 0.42, c, r * 0.62)
  k.cyl(x, y + r * 0.56, z, r + 0.03, r * 0.16, band)
  k.cyl(x, y + r * 0.92, z, r + 0.03, r * 0.16, band)
}

/** Sunflower seed standing on its blunt end, h high and about 0.56 h across. */
export function sunflowerSeed(k: Kit, x: number, y: number, z: number, h: number) {
  k.cyl(x, y, z, h * 0.2, h * 0.36, INK, h * 0.28)
  k.cyl(x, y + h * 0.35, z, h * 0.28, h * 0.65, INK, h * 0.06)
  for (const dx of [-0.11, 0.11]) k.box(x + dx * h, y + h * 0.12, z + h * 0.2, h * 0.07, h * 0.42, h * 0.16, BONE)
}

/** Fish along X with its nose at +X, on a surface that faces +Z. w is the full length. */
export function fishOnFront(k: Kit, x: number, y: number, front: number, w: number, c: number, t = 0.05) {
  onFront(k, x - w * 0.36, y, front, w * 0.22, w * 0.22, t, c, PI / 4)
  onFront(k, x + w * 0.1, y, front, w * 0.72, w * 0.36, t + 0.026, c)
  discOnFront(k, x + w * 0.3, y + w * 0.05, front + t + 0.026, w * 0.045, 0.026, INK, TOUCH)
}
