import type { Group } from 'three'
import { Kit } from './bricks'
import { lawnLamp, type LampView } from './line-light'
import { cream, gold, oak, red, wood } from './line-parts'

const sides = [-1, 1]
const { PI, sin, cos } = Math
const navy = 0x254461, sky = 0x389bd8, jade = 0x159586, mint = 0x73d6b1
const coral = 0xef5943, bark = 0x733d2b, brass = 0xe9a641

// Kit rotates a cylinder about its midpoint, first around Z and then X.
type Point = [number, number, number]
function pole(k: Kit, [x, y, z]: Point, [u, v, w]: Point, r: number, color: number) {
  const length = Math.hypot(u - x, v - y, w - z)
  k.cyl((x + u) / 2, (y + v - length) / 2, (z + w) / 2, r, length, color, r,
    Math.atan2(x - u, Math.hypot(v - y, w - z)), Math.atan2(w - z, v - y))
}

function hammock(k: Kit) {
  for (const s of sides) {
    const x = 3 * s
    k.tile(x, .4, 0, 1, 3, bark, .35)
    k.box(x, .75, 0, .52, 2.18, .52, wood)
    k.tile(x, 2.93, 0, 1, 1, oak, .23)
    k.gridStud(x, 3.15, 0, oak)
    k.cyl(x, 2.5, 0, .38, .25, brass)
    pole(k, [1.8 * s, 1.87, -1.09], [1.8 * s, 1.87, 1.09], .1, oak)
    for (const z of [-.86, 0, .86]) pole(k, [1.8 * s, 1.87, z], [x, 2.63, 0], .06, cream)
  }
  // The fabric dips in the middle. The end panels meet the two spreader bars.
  for (let i = -2; i <= 2; i++) {
    const color = i === 0 ? mint : i % 2 ? cream : jade
    k.box(0, 1.24, i * .39, 1.42, .16, .39, color)
    for (const s of sides) k.box(s * 1.25, 1.515, i * .39, 1.27, .16, .39, color, s * .46)
  }
  k.box(-1.15, 1.63, 0, .64, .27, 1.3, coral, -.46)
}

function sunLounger(k: Kit) {
  for (const s of sides) {
    for (const z of [0, 1.62]) k.box(1 + s, .4, z, .33, .62, .34, wood)
    k.box(1 + s, .91, .82, .24, .26, 2.36, oak)
    k.box(1 + s, 1.43, -.96, .24, .26, 1.62, oak, 0, .71)
  }
  for (let i = -2; i <= 2; i++) {
    const color = i % 2 ? cream : sky
    k.box(1 + i * .36, 1.04, .82, .36, .21, 2.36, color)
    k.box(1 + i * .36, 1.56, -.96, .36, .21, 1.62, color, 0, .71)
  }
  k.box(1, 2.01, -1.16, 1.3, .25, .58, cream, 0, .71)
  k.cyl(-1, .4, -1, .62, .33, navy, .39)
  k.cyl(-1, .73, -1, .12, 3.69, cream)
  k.cyl(-1, 3.77, -1, 1.98, .28, coral)
  k.cyl(-1, 4.05, -1, 1.98, .37, cream, 1.21)
  k.cyl(-1, 4.42, -1, 1.21, .44, coral, .34)
  // The original gold cap is part of the sunLounger light batch.
}

// The seats and tabletops follow the neighbouring picnic set, 1.15 and 1.85 above ground.
function teaTable(k: Kit) {
  for (const s of sides) {
    k.cyl(s * 2, .4, 0, .54, .2, navy)
    k.cyl(s * 2, .6, 0, .17, .68, navy)
    k.cyl(s * 2, 1.28, 0, .76, .27, oak)
    for (const t of sides) pole(k, [s * 2.54, 1.37, t * .44], [s * 2.67, 2.35, t * .44], .09, navy)
    for (const y of [1.84, 2.16]) k.box(s * 2.64, y, 0, .21, .23, 1.44, oak)
  }
  k.cyl(0, .4, 0, .68, .23, navy, .49)
  k.cyl(0, .63, 0, .22, 1.31, navy)
  k.cyl(0, 1.94, 0, 1.25, .16, navy)
  k.cyl(0, 2.1, 0, 1.22, .15, oak)
  // Centre pole through the round table and a scalloped canvas canopy.
  k.cyl(0, 2.25, 0, .11, 1.81, navy)
  k.cyl(0, 3.91, 0, 1.87, .69, jade, .36)
  for (let i = 0; i < 12; i++) {
    const a = i * PI / 6
    k.box(1.78 * sin(a), 3.69, 1.78 * cos(a), .96, .26, .19, i % 2 ? mint : jade, 0, 0, a)
  }
  // The original brass cap is part of the teaTable light batch.
}

function chessTable(k: Kit) {
  const stone = 0xb5c6c7
  for (const s of sides) {
    k.tile(2 * s, .4, 0, 1, 1, stone, .85)
    k.tile(2 * s, 1.25, 0, 1, 3, sky, .3)
    for (const t of sides) k.gridStud(2 * s, 1.54, t, sky)
  }
  k.tile(0, .4, 0, 1, 1, stone, 1.42)
  k.tile(0, 1.82, 0, 3, 3, navy, .33)
  k.box(0, 2.15, 0, 2.52, .1, 2.52, cream)
  // The squares are printed on a smooth board; the pieces occupy square centres.
  const pitch = .31
  for (let i = 0; i < 8; i++) {
    for (let j = i % 2; j < 8; j += 2) {
      k.flat((i - 3.5) * pitch, 2.25, (j - 3.5) * pitch, pitch, .012, pitch, jade)
    }
  }
  for (const s of sides) {
    const color = s > 0 ? cream : navy
    for (const [x, z] of [[2.5, -1.5], [.5, -2.5], [1.5, 2.5]]) {
      k.cyl(x * pitch * s, 2.25, z * pitch * s, .14, .22, color, .08)
      k.cyl(x * pitch * s, 2.47, z * pitch * s, .12, .15, color)
    }
    const x = s * 3.5 * pitch, z = s * .5 * pitch
    k.cyl(x, 2.25, z, .15, .39, color, .09)
    k.cyl(x, 2.64, z, .15, .12, gold)
    k.box(x, 2.76, z, .09, .28, .09, color)
    k.box(x, 2.86, z, .25, .09, .09, color)
  }
}

function slide(k: Kit) {
  for (const s of sides) {
    k.tile(s, .4, -1, 1, 1, navy, .31)
    k.box(s, .71, -1, .45, 2.09, .45, jade)
    pole(k, [s, .5, -2.8], [s, 2.99, -1.45], .17, jade)
    k.box(s * 1.13, 3.04, -1, .49, .81, 1.21, coral)
    k.box(s * 1.05, 1.72, .95, .31, .56, 3.66, coral, 0, .65)
    k.box(s * 1.05, .69, 2.71, .31, .47, .76, coral)
  }
  for (let i = 0; i < 4; i++) k.box(0, .73 + i * .52, -2.6 + i * .28, 2.06, .18, .46, gold)
  k.tile(0, 2.76, -1, 3, 1, gold, .28)
  k.box(0, 1.64, .95, 2.11, .28, 3.66, gold, 0, .65)
  k.box(0, .53, 2.71, 2.11, .28, .76, gold)
}

function seesaw(k: Kit) {
  k.tile(0, .4, 0, 3, 3, navy, .24)
  const pivot = 1.2, angle = .2
  for (const s of sides) {
    k.box(0, .64, s, 1.04, .83, .6, jade)
    pole(k, [0, pivot, s], [0, pivot, 1.44 * s], .27, gold)
    for (const t of sides) k.gridStud(t, .63, s, navy)
  }
  pole(k, [0, pivot, -1], [0, pivot, 1], .24, navy)
  k.box(0, pivot - .15, 0, 5.64, .3, .96, oak, angle)
  for (const s of sides) {
    const color = s > 0 ? sky : coral
    const x = s * 2.22 * cos(angle), y = pivot + s * 2.22 * sin(angle)
    k.box(x - .05, y + .13, 0, 1.2, .22, 1.66, color, angle)
    k.box(x + s * .48 - .09, y + .2 + s * .1, 0, .23, .6, 1.55, color, angle)
    const gripY = pivot + s * 1.37 * sin(angle)
    const gripX = s * 1.37 * cos(angle)
    pole(k, [gripX, gripY, 0], [gripX - .19, gripY + .94, 0], .1, navy)
    pole(k, [gripX - .19, gripY + .94, -.71], [gripX - .19, gripY + .94, .71], .14, color)
  }
}

function sandbox(k: Kit) {
  const sand = 0xffdd91, castle = 0xe7aa54
  k.tile(0, .4, 0, 3, 3, sand, .29)
  for (const s of sides) {
    k.tile(0, .4, 2 * s, 3, 1, oak, .58)
    k.tile(2 * s, .4, 0, 1, 3, wood, .58)
    for (const t of sides) {
      const color = s === t ? sky : coral
      k.tile(2 * s, .4, 2 * t, 1, 1, color, .69)
      k.gridStud(2 * s, 1.08, 2 * t, color)
    }
  }
  for (const [x, z] of [[-1, 1], [0, 1], [1, -1]]) k.gridStud(x, .68, z, sand)
  k.tile(0, .69, 0, 1, 1, castle, .48)
  for (const x of [-.5, .5]) {
    for (const z of [-.5, .5]) {
      k.cyl(x, .69, z, .26, .64, castle, .22)
      k.cyl(x, 1.33, z, .25, .13, sand)
    }
  }
  k.cyl(0, 1.17, 0, .31, .47, sand, .24)
  k.cyl(0, 1.64, 0, .048, .77, bark)
  k.box(.34, 1.97, 0, .7, .41, .11, coral)
  k.cyl(1.03, .69, .95, .25, .51, sky, .34)
  k.cyl(1.03, 1.2, .95, .27, .04, navy)
  for (const s of sides) k.box(1.03 + s * .29, .99, .95, .07, .52, .08, gold, s * .29)
  k.box(1.03, 1.47, .95, .48, .08, .08, gold)
}

const lanternX = 2, lanternZ = 3

function tent(k: Kit) {
  k.tile(0, .4, 0, 5, 5, bark, .24)
  // Low ridge over a single sleeping mat, with the door tied back on both sides.
  for (const s of sides) {
    k.box(s * 1.32, 1.74, 0, 3.75, .24, 5.05, gold, -s * .77)
    for (const t of sides) {
      pole(k, [s * 2.67, .57, 2.5 * t], [0, 3.16, 2.5 * t], .14, coral)
      k.tile(s * 3, .4, 2 * t, 1, 1, jade, .23)
      k.gridStud(s * 3, .62, 2 * t, jade)
    }
    k.box(s * 1.13, .91, 2.34, .74, 2.25, .21, cream, s * .83)
    k.box(s * 1.51, 1.58, 2.34, .81, .2, .29, jade, s * .83)
  }
  pole(k, [0, 3.16, -2.68], [0, 3.16, 2.68], .18, coral)
  k.box(0, .64, -.23, 1.89, .23, 3.71, jade)
  k.box(0, .87, -1.62, 1.28, .27, .69, cream)
  pole(k, [-.93, 1.02, 1.36], [.93, 1.02, 1.36], .23, mint)
  k.tile(lanternX, .4, lanternZ, 1, 1, navy, .16)
  k.cyl(lanternX, .98, lanternZ, .29, .2, navy, .13)
}

export function tentLight(model: Group, view: LampView) {
  const glass = new Kit()
  glass.cyl(lanternX, .56, lanternZ, .23, .42, 0xffdf76)
  return lawnLamp(model, glass, view)
}

function bikeRack(k: Kit) {
  const steel = 0xbacdda, rubber = 0x1e2738, enamel = 0xff441d, leather = 0x8f4827
  // A pair of low rails cradles the rear tyre, leaving both triangles clear.
  for (const s of sides) {
    k.box(-1.28, .4, .19 * s, 1.14, .14, .16, steel)
    pole(k, [-1.72, .49, .19 * s], [-1.48, .76, .19 * s], .08, steel)
    pole(k, [-1.48, .76, .19 * s], [-1.16, .49, .19 * s], .08, steel)
  }
  k.box(-1.77, .4, 0, .16, .14, .69, navy)
  const axleY = 1.05
  for (const x of [-1.15, 1.15]) {
    // Both rings are concentric with the axle. The lower tread touches y=.4.
    for (let i = 0; i < 16; i++) {
      const a = i * PI / 8
      k.box(x + .58 * sin(a), axleY + .58 * cos(a) - .07, 0, .25, .14, .17, rubber, -a)
      k.box(x + .48 * sin(a), axleY + .48 * cos(a) - .04, 0, .21, .08, .14, cream, -a)
    }
    for (let i = 0; i < 3; i++) {
      const dx = .47 * sin(i * PI / 3), dy = .47 * cos(i * PI / 3)
      pole(k, [x - dx, axleY - dy, 0], [x + dx, axleY + dy, 0], .033, steel)
    }
    pole(k, [x, axleY, -.2], [x, axleY, .2], .11, brass)
  }

  const rear: Point = [-1.15, axleY, .15], crank: Point = [-.1, .96, .15]
  const seat: Point = [-.4, 1.76, .15], head: Point = [.63, 1.8, .15]
  const crown: Point = [.75, 1.51, .15]
  pole(k, rear, seat, .079, enamel)
  pole(k, rear, crank, .079, enamel)
  pole(k, seat, crank, .091, enamel)
  pole(k, seat, head, .092, enamel)
  pole(k, crank, crown, .093, enamel)
  pole(k, crown, head, .11, enamel)
  for (const s of sides) pole(k, [.75, 1.51, .15 * s], [1.15, axleY, .15 * s], .065, jade)
  pole(k, [.75, 1.51, -.15], crown, .09, jade)

  pole(k, seat, [-.47, 1.91, .15], .062, steel)
  k.box(-.57, 1.86, .15, .42, .15, .46, leather)
  k.box(-.28, 1.87, .15, .32, .12, .26, leather)
  pole(k, head, [.59, 2.08, .15], .062, steel)
  for (const s of sides) {
    const z = .15 + s * .65
    pole(k, [.59, 2.08, .15], [.59, 2.08, z], .067, steel)
    pole(k, [.59, 2.08, z], [.23, 2.14, z], .092, leather)
  }
  pole(k, [-.1, .96, -.06], [-.1, .96, .28], .2, navy)
  pole(k, [-.1, .96, .28], [-.1, .96, .32], .13, brass)
  pole(k, [-.1, .96, .32], [.13, .71, .32], .049, steel)
  k.box(.13, .66, .39, .24, .1, .27, rubber)
}

function telescope(k: Kit) {
  // The centre of the eyepiece is 2.41 above the ground.
  const angle = .39, axisY = .4 + 2.41 + 1.5 * sin(angle)
  const headY = axisY - .62
  const hub: Point = [0, headY, 0]
  for (const [x, z] of [[-1, -1], [1, -1], [0, 1]]) {
    k.cyl(x, .4, z, .25, .21, navy, .19)
    const joint: Point = [.59 * x, .56 + .41 * (headY - .56), .59 * z]
    pole(k, [x, .56, z], joint, .112, 0xbacdda)
    pole(k, joint, hub, .159, jade)
    pole(k, [.64 * x, joint[1] - .11, .64 * z], joint, .176, navy)
    pole(k, joint, [0, 1.28, 0], .065, brass)
  }
  k.cyl(0, 1.2, 0, .17, .16, navy)
  k.cyl(0, headY - .16, 0, .42, .25, navy)
  k.cyl(0, headY + .09, 0, .48, .16, brass)
  for (const s of sides) {
    k.box(0, axisY - .39, s * .43, .46, .54, .16, navy)
    pole(k, [0, axisY, s * .32], [0, axisY, s * .57], .15, brass)
  }
  function tube(start: number, end: number, radius: number, color: number) {
    const mid = (start + end) / 2, length = end - start
    k.cyl(mid * cos(angle), axisY + mid * sin(angle) - length / 2, 0,
      radius, length, color, radius, angle - PI / 2)
  }
  tube(-1.5, -1.34, .19, navy)
  tube(-1.34, -.94, .13, brass)
  tube(-.94, -.76, .26, navy)
  tube(-.76, .96, .32, cream)
  tube(-.18, .18, .39, navy)
  tube(.96, 1.13, .37, brass)
  tube(1.13, 1.55, .43, navy)
  tube(1.55, 1.58, .34, sky)
}

export const parkLeisure = {
  hammock, sunLounger, teaTable, chessTable, slide, seesaw, sandbox, tent, bikeRack, telescope,
}
