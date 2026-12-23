import type { Kit } from './bricks'

const fern = 0x238451, leaf = 0x66bb3b, moss = 0xa5d846
const slate = 0x586d7d, granite = 0x7f929c, stone = 0xb2c2be
const sand = 0xf0c787, water = 0x219fd9
const pink = 0xff6394, gold = 0xffbd27, ivory = 0xfff2d5
const sides = [-1, 1]

function sprig(k: Kit, x: number, y: number, z: number, color: number, lit: boolean) {
  k.cyl(x, y, z, .31, .2, fern)
  for (const s of sides) k.box(x + s * .23, y + .18, z, .64, .17, .32, leaf, s * .65)
  k.cyl(x, y + .18, z, .13, .39, fern)
  for (const s of sides) {
    k.cyl(x + s * .19, y + .5, z, .2, .17, color)
    k.cyl(x, y + .5, z + s * .19, .2, .17, color)
  }
  // Road flowers have this same centre in the light batch.
  if (!lit) k.cyl(x, y + .64, z, .15, .15, gold)
}

function path(k: Kit, crossing: boolean) {
  // Stagger the joints, keeping all four exits flush with the next plot.
  for (let z = -3; z <= 3; z++) {
    const side = z % 2 ? -1 : 1
    k.tile(side, .4, z, 1, 1, sand, .16)
    k.tile(-side * .5, .4, z, 2, 1, sand, .16)
  }
  for (const s of sides) {
    if (crossing) {
      k.tile(s * 2, .4, -.5, 1, 2, sand, .16)
      k.tile(s * 2, .4, 1, 1, 1, sand, .16)
      k.tile(s * 3, .4, -1, 1, 1, sand, .16)
      k.tile(s * 3, .4, .5, 1, 2, sand, .16)
    }
    for (const t of sides) sprig(k, s * 2, .4, t * 2, s === t ? pink : ivory, true)
  }
}

function lotus(k: Kit, x: number, z: number, size: number) {
  k.cyl(x, .65, z, .82 * size, .12, fern)
  k.cyl(x, .77, z, .75 * size, .07, leaf)
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 3
    k.box(x + .32 * size * Math.sin(a), .98, z + .32 * size * Math.cos(a),
      .37 * size, .22, .63 * size, i % 2 ? 0xffaac9 : pink, 0, -.61, a)
  }
  k.cyl(x, .84, z, .24 * size, .35, gold)
}

// Fit the stone bed and clear tiles below the existing waterline.
function pool(k: Kit, z: number, width: number, depth: number, height: number) {
  k.tile(0, .4, z, width, depth, slate, .06)
  for (let row = 0; row < depth; row++) for (let col = 0; col < width; col++) {
    k.water.tile(col - (width - 1) / 2, .46, z + row - (depth - 1) / 2, 1, 1, water, height - .06)
  }
}

function pond(k: Kit) {
  pool(k, 0, 5, 3, .26)
  for (const s of sides) {
    pool(k, 2 * s, 3, 1, .26)
    k.water.gridStud(2 * s, .65, 0, water)
    k.water.gridStud(s, .65, 2 * s, water)
    k.tile(2 * s, .4, 2 * s, 1, 1, granite, .48)
    k.gridStud(2 * s, .87, 2 * s, stone)
    k.tile(2 * s, .4, -2 * s, 1, 1, fern, .34)
    for (const t of sides) {
      const x = 2 * s + t * .21, h = .94 + .23 * t
      k.cyl(x, .74, -2 * s, .075, h, leaf)
      k.cyl(x, .74 + h, -2 * s, .14, .43, 0xa45330)
      k.box(x + t * .15, .74, -2 * s, .17, .76, .25, moss, -t * .44)
    }
    k.cyl(-s * .26, .65, s * 1.86, .43, .11, leaf)
  }
  lotus(k, -.96, .71, 1.08)
  lotus(k, .91, -.64, .86)
}

function bridge(k: Kit) {
  const crimson = 0xb52526, red = 0xf44429, ink = 0x25394a
  pool(k, 0, 5, 3, .22)
  for (const s of sides) {
    k.tile(0, .4, 3 * s, 3, 1, sand, .16)
    k.tile(0, .4, 2 * s, 5, 1, slate, .29)
    k.water.gridStud(2 * s, .61, 0, water)
  }
  // The planks, side beams and handrails follow the same five chords.
  for (let z = -2; z <= 2; z++) {
    const y = 1.54 - .14 * z * z
    const angle = Math.atan(.28 * z), length = 1 / Math.cos(angle)
    k.box(0, y - .14, z, 3, .28, length - .025, red, 0, angle)
    for (const s of sides) {
      const x = s * 2
      k.box(x, y - .32, z, .974, .46, length + .02, crimson, 0, angle)
      k.box(x, y + .87, z, .32, .24, length + .02, red, 0, angle)
      if (z % 2 === 0) {
        k.box(x, y, z, .45, 1.17, .45, crimson)
        k.tile(x, y + 1.17, z, 1, 1, ink, .16)
        // All six gold studs are supplied by the bridge light batch.
      } else {
        k.box(x, y, z, .22, .96, .23, red)
      }
    }
  }
}

function rockery(k: Kit) {
  k.tile(0, .4, 0, 5, 3, fern)
  for (const s of sides) {
    k.tile(0, .4, s * 2, 3, 1, leaf, .26)
    sprig(k, 2 * s, .4, 2 * s, s < 0 ? ivory : pink, false)
  }
  // A tall back ridge, a split middle ledge and low foreground stones.
  k.tile(0, .8, 0, 5, 3, slate, .59)
  k.box(-.65, 1.39, -.38, 2.47, 1.82, 2.06, granite, .12, 0, -.13)
  k.box(-.45, 3.05, -.52, 1.98, .83, 1.53, stone, -.12, 0, .14)
  k.tile(-1, 3.8, -1, 1, 1, leaf, .28)
  k.stud(-1, 4.07, -1, moss)
  k.box(1.26, 1.39, -.34, 1.86, 1.09, 1.94, slate, -.1, 0, .24)
  k.box(1.42, 2.35, -.57, 1.4, .69, 1.52, granite, .16, 0, .16)
  k.tile(1, 2.96, -1, 1, 1, leaf, .27)
  k.stud(1, 3.22, -1, moss)
  k.box(-1.56, 1.36, .86, 1.42, .86, 1.37, stone, .19, 0, -.2)
  k.tile(.5, 1.39, 1, 2, 1, granite, .57)
  k.plate(.5, 1.96, 1, 2, 1, fern, .23)
  for (const s of sides) {
    k.tile(s, .66, s * 2, 1, 1, stone, .5)
    k.studs(-s * .5, .65, s * 2, 2, 1, moss)
  }
}

function statue(k: Kit) {
  const shade = 0xe9d4af, cream = 0xfffaeb, rose = 0xf4ae9d, eyes = 0x493734
  k.tile(0, .4, 0, 3, 3, slate, .32)
  k.tile(0, .72, 0, 3, 3, stone, .56)
  k.box(0, .84, 1.49, 1.21, .32, .09, gold)
  k.box(0, 1.28, 0, 3.27, .25, 3.27, shade)
  k.box(0, 1.53, -.19, 1.64, 1.52, 1.57, ivory)
  k.box(0, 1.81, -1.11, .76, .76, .72, cream, .25)
  k.box(0, 2.83, .24, 2.13, 1.34, 1.65, ivory)
  for (const s of sides) {
    k.box(s * .84, 1.53, -.28, .82, 1.05, 1.47, shade)
    k.box(s * .82, 1.53, .65, .72, .43, 1.16, ivory)
    k.box(s * .41, 1.65, .63, .51, 1.21, .58, cream, -.12 * s)
    k.box(s * .58, 4.01, .07, .58, 1.43, .55, ivory, -.24 * s)
    k.box(s * .61, 4.32, .34, .29, .93, .08, rose, -.24 * s)
    k.cyl(s * .57, 3.46, 1.08, .16, .12, eyes, .16, 0, Math.PI / 2)
    k.box(s * .2, 3, 1.12, .42, .38, .29, cream)
  }
  k.box(0, 3.28, 1.26, .24, .18, .14, rose)
}

export function parkLandscape(k: Kit, kind: string): void {
  switch (kind) {
    case 'pond': pond(k); break
    case 'bridge': bridge(k); break
    case 'rockery': rockery(k); break
    case 'statue': statue(k); break
    case 'path': path(k, false); break
    case 'crossroads': path(k, true); break
  }
}
