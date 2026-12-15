import type { Kit } from './bricks'
import { cream, gold, oak, red, wood } from './line-parts'

const sides = [-1, 1]
const { PI, sin, cos } = Math
const fern = 0x238451, leaf = 0x65b735, bark = 0x753d2c
const stone = 0xb2c2be, slate = 0x607584, sand = 0xf0c787

function walkway(k: Kit) {
  for (let z = -3; z <= 3; z++) k.box(0, .4, z, 2.974, .16, .974, sand)
}

// The rim and rolled centre face outwards on both sides of the arch.
function rose(k: Kit, x: number, y: number, side: number) {
  k.cyl(x, y - .14, 1.37 * side, .43, .3, 0xc91739, .43, 0, side * 1.04)
  k.cyl(x, y + .01, 1.54 * side, .27, .22, 0xff4d53, .27, 0, side * 1.04)
}

function roseArch(k: Kit) {
  walkway(k)
  for (const s of sides) {
    const x = s * 2
    k.box(x, 3.22, 0, .73, .42, 2.88, oak)
    for (const t of sides) {
      k.tile(x, .4, t, 1, 1, stone, .54)
      k.box(x, .94, t, .58, 2.59, .58, wood)
      k.box(x + .14 * s, 1.35, t, 1, .52, .86, fern, s * .51)
      k.box(x + .23 * s, 2.09, t, 1.14, .46, .88, leaf, -s * .65)
      rose(k, x, 1.98, t)
      k.box(x, 1.94, 0, .28, .29, 2.76, t < 0 ? wood : fern, 0, t * .78)
    }
  }
  // Two parallel half hoops, joined across the crown by short rafters.
  for (let i = -2; i <= 2; i++) {
    const a = i * PI / 5, x = 2 * sin(a), y = 3.45 + 2 * cos(a)
    if (Math.abs(i) < 2) k.box(x, y - .16, 0, .48, .32, 2.55, oak, -a)
    for (const s of sides) {
      k.box(x, y - .21, s, 1.41, .42, .64, wood, -a)
      k.box(2.28 * sin(a), y - .18 + .28 * cos(a), s, 1.54, .43, .94,
        i % 2 ? fern : leaf, -a)
      if (i % 2 === 0 || i === s) rose(k, x, y + .15, s)
    }
  }
}

function gazebo(k: Kit) {
  const white = 0xfff8e8, teal = 0x15988c, pine = 0x115949
  k.cyl(0, .4, 0, 2.49, .31, stone)
  k.cyl(0, .71, 0, 2.49, .22, cream)
  const columns = [[-2, 1], [-2, -1], [-1, -2], [1, -2], [2, -1], [2, 1]]
  for (const [i, [x, z]] of columns.entries()) {
    k.cyl(x, .93, z, .37, .33, white)
    k.cyl(x, 1.26, z, .24, 2.17, white)
    k.cyl(x, 3.43, z, .38, .22, cream)
    if (!i) continue
    const [u, v] = columns[i - 1]
    const angle = Math.atan2(v - z, x - u)
    for (const y of [1.11, 1.78]) {
      k.box((x + u) / 2, y, (z + v) / 2, Math.hypot(x - u, z - v),
        .18, .21, y > 1.5 ? teal : white, 0, 0, angle)
    }
    for (const f of [.35, .65]) k.cyl(u + f * (x - u), 1.28, v + f * (z - v), .088, .51, white)
  }
  k.cyl(0, 3.65, 0, 2.88, .24, white)
  k.cyl(0, 3.89, 0, 3.23, .19, pine)
  k.cyl(0, 4.08, 0, 3.16, .77, teal, 1.58)
  k.cyl(0, 4.85, 0, 1.77, .18, pine)
  k.cyl(0, 5.03, 0, 1.76, .81, 0x27b6a1, .44)
  k.cyl(0, 5.84, 0, .43, .17, gold)
  k.stud(0, 6, 0, gold)
}

function pergola(k: Kit) {
  walkway(k)
  for (const s of sides) {
    const x = 2 * s
    for (const t of sides) {
      k.tile(x, .4, t * 2, 1, 1, bark, .45)
      k.box(x, .85, t * 2, .62, 3.26, .62, wood)
      k.box(x, 3.39, t * 1.45, .31, .32, 1.64, oak, 0, t * .76)
    }
    k.box(x, 4.1, 0, .7, .41, 6.29, bark)
    k.box(x, 4.94, 0, .92, .34, 5.68, fern)
    for (let z = -2; z <= 2; z++) {
      const long = (z + s) % 3 === 0
      const h = long ? .99 : .63
      k.box(x + s * .39, 4.8, z, 1.34, .42, .77, z % 2 ? fern : leaf, -.32 * s)
      k.cyl(s * 2.81, 4.64 - h, z, .21, h, long ? 0x8950c7 : 0xa56ade, .42)
      k.cyl(s * 2.81, 4.31 - h, z, .14, .38, 0xe1abff, .28)
    }
  }
  for (let z = -2; z <= 2; z++) {
    k.box(0, 4.51, z, 6.49, .44, .56, oak)
    k.stud(0, 4.94, z, oak)
  }
  for (const s of sides) k.box(s, 4.95, s, .69, .29, 3.12, leaf, 0, 0, s * .22)
}

function swing(k: Kit) {
  const rope = 0xf4ce86
  for (const s of sides) {
    const x = s * 2
    for (const t of sides) {
      k.tile(x, .4, t * 2, 1, 1, slate, .41)
      // The long legs pivot about their centres in the YZ plane.
      k.box(x, 2.8 - 2.28, t, .52, 4.56, .51, wood, 0, -t * .46)
    }
    k.box(x, 2.04, 0, .64, .32, 3.47, oak)
    k.box(x, 4.55, 0, .88, .68, .93, bark)
    k.stud(x, 5.22, 0, gold)
    k.cyl(s * 2.84, 4.79 - .14, 0, .37, .28, red, .37, -s * PI / 2)
    k.box(s, 4.49, 0, .34, .63, .72, slate)
    for (const t of sides) k.cyl(s, 1.24, t * .24, .079, 3.38, rope, .079, 0, -t * .14)
    k.box(s, 1.16, 0, .31, .19, 1.52, bark)
    k.box(s, 1.36, -.57, .23, 1.09, .23, wood, 0, -.13)
    k.box(s, 1.87, 0, .27, .21, 1.11, red)
  }
  k.box(0, 4.55, 0, 5.69, .48, .5, oak)
  for (let i = -1; i <= 1; i++) k.box(0, 1.35, i * .44, 2.77, .19, .42, i ? oak : wood)
  k.box(0, 2.03, -.73, 2.77, .45, .23, red, 0, -.13)
}

function picnic(k: Kit) {
  for (const s of sides) {
    for (const t of sides) k.box(2 * s, .36, t * .71, .44, 1.59, .39, wood, 0, -t * .39)
    k.box(s * 2, .92, 0, .42, .34, 4.76, bark)
    k.tile(0, 1.26, s * 2, 5, 1, oak, .29)
    for (const t of sides) k.stud(t * 2, 1.54, s * 2, oak)
  }
  k.box(0, 1.85, 0, 4.88, .29, 2.71, wood)
  for (let z = -1; z <= 1; z++) {
    for (let x = -2; x <= 2; x++) k.box(x, 2.14, z * .92, 1, .11, .92, (x + z) % 2 ? cream : red)
    for (const s of sides) k.box(2.49 * s, 1.49, z * .92, .1, .66, .92, z ? red : cream)
  }
  // Woven basket, arched handle and two apples.
  k.box(1, 2.25, 0, 1.49, .54, 1.12, oak)
  k.box(1, 2.76, 0, 1.63, .16, 1.23, wood)
  for (const s of sides) {
    k.box(1 + s * .64, 2.91, 0, .15, .82, .19, oak, s * .31)
    k.cyl(1 + s * .29, 2.91, s * .16, .27, .34, s < 0 ? red : leaf)
  }
  k.box(1, 3.68, 0, 1.16, .16, .2, oak)
  k.cyl(-1.22, 2.25, .24, .68, .12, cream)
  k.cyl(-1.22, 2.37, .24, .47, .18, gold)
  k.cyl(-.48, 2.25, -.68, .21, .64, 0x15988c)
  k.cyl(-.48, 2.89, -.68, .22, .12, cream)
}

function well(k: Kit) {
  // Stagger the stone joints and leave the centre open to the water.
  k.cyl(0, .4, 0, 1.48, .13, slate)
  k.water.cyl(0, .53, 0, 1.48, .4, 0x197ca4)
  // The adjacent whole studs would intersect the inner stone wall.
  k.water.gridStud(0, .92, 0, 0x3db7ce)
  for (let row = 0; row < 3; row++) {
    for (let i = 0; i < 10; i++) {
      const a = (i + row * .5) * PI / 5
      const color = row === 2 ? cream : (row + i) % 3 ? stone : 0x93a5ab
      k.box(1.43 * sin(a), .4 + row * .48, 1.43 * cos(a), row === 2 ? 1.16 : 1.08,
        row === 2 ? .32 : .47, row === 2 ? .83 : .62, color, 0, 0, a)
    }
  }
  for (const s of sides) {
    k.box(s * 2, .4, 0, .55, 4.12, .54, wood)
    k.box(s * 2, 4.31, 0, .48, .31, 4.19, oak)
    for (const t of sides) k.box(s * 2, 4.91, t, .35, .28, 2.37, bark, 0, t * .51)
    for (let i = 0; i < 3; i++) {
      k.box(0, 5.57 - i * .51, s * (.45 + i * .9), 5.67, .31, 1.09,
        i % 2 ? 0xc73128 : red, 0, s * .51)
    }
  }
  k.plate(0, 5.91, 0, 5, 1, 0xb82a2c, .24)
  // Horizontal axle, cord drum, crank and suspended pail.
  k.cyl(0, 3.63 - 2.53, 0, .14, 5.06, bark, .14, PI / 2)
  k.cyl(0, 3.63 - .41, 0, .27, .82, sand, .27, PI / 2)
  k.box(2.52, 2.88, 0, .19, .87, .23, slate)
  k.cyl(2.84, 3 - .33, 0, .14, .66, oak, .14, PI / 2)
  k.cyl(0, 2.99, .22, .065, .64, sand)
  k.cyl(0, 1.85, .22, .39, .71, oak, .52)
  k.cyl(0, 2.45, .22, .55, .14, slate)
  k.water.cyl(0, 2.59, .22, .42, .04, 0x3db7ce)
  for (const s of sides) k.box(s * .23, 2.46, .22, .09, .72, .1, slate, s * .72)
}

export function parkStructure(k: Kit, kind: string): void {
  switch (kind) {
    case 'roseArch': roseArch(k); break
    case 'gazebo': gazebo(k); break
    case 'pergola': pergola(k); break
    case 'swing': swing(k); break
    case 'picnic': picnic(k); break
    case 'well': well(k); break
  }
}
