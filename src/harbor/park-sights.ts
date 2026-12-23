import type { Kit } from './bricks'

const sides = [-1, 1]
const ink = 0x253c54, slate = 0x586f81, stone = 0x9fb2bb, marble = 0xdde1ce
const oak = 0x99542f, cedar = 0x67392b, honey = 0xe3a452
const red = 0xe93c34, gold = 0xffbb27, cream = 0xfff4d9, teal = 0x168c89
const water = 0x29bffa, moss = 0x78bc38, pine = 0x26844d

// Discs face the viewer along +Z. Kit rotates a part about its centre.
function disc(k: Kit, x: number, y: number, z: number, r: number, depth: number, color: number) {
  k.cyl(x, y - depth / 2, z, r, depth, color, r, 0, Math.PI / 2)
}

function lighthouse(k: Kit) {
  k.tile(0, .4, 0, 5, 3, slate)
  k.tile(0, .4, 2, 3, 1, stone, .25)
  for (const s of sides) {
    k.tile(s * 2, .8, -1, 1, 1, stone, .52)
    k.gridStud(s * 2, 1.31, -1, stone)
    k.gridStud(s * 2, .79, 1, slate)
    k.gridStud(s, .64, 2, stone)
  }
  k.cyl(0, .8, 0, 1.49, .36, ink)
  k.cyl(0, 1.16, 0, 1.26, 1.24, cream)
  k.box(0, 1.16, 1.23, .78, 1.1, .18, ink)
  disc(k, .19, 1.61, 1.34, .08, .09, gold)
  k.cyl(0, 2.4, 0, 1.22, .64, red)
  k.cyl(0, 3.04, 0, 1.08, .8, cream)
  disc(k, 0, 3.44, 1.06, .32, .14, ink)
  disc(k, 0, 3.44, 1.14, .19, .06, water)
  k.cyl(0, 3.84, 0, 1.06, .5, red)
  k.cyl(0, 4.34, 0, 1.48, .24, ink)
  // The gold lens between the pillars is the lighthouse glass in sight-lamps.
  for (const x of sides) for (const z of sides) k.cyl(x * .59, 4.58, z * .59, .12, .89, ink)
  k.cyl(0, 5.47, 0, 1.14, .24, red)
  k.cyl(0, 5.71, 0, .96, .51, red, .48)
  k.gridStud(0, 6.21, 0, gold)
}

function waterwheel(k: Kit) {
  k.tile(0, .4, 0, 5, 3, slate, .12)
  k.water.tile(0, .52, 0, 5, 3, water, .42)
  for (const s of sides) {
    k.water.gridStud(s * 2, .93, s, water)
    k.water.gridStud(s * 2, .93, -s, water)
    k.tile(0, .4, s * 2, 5, 1, stone, .66)
    k.tile(0, 1.06, s * 2, 3, 1, slate)
    k.tile(0, 1.46, s * 2, 1, 1, cedar, 1.52)
    // The two stone bank studs are also the waterwheel lights.
    disc(k, 0, 2.7, s * 2.57, .24, .16, gold)
  }
  disc(k, 0, 2.7, 0, .3, 5.06, ink)
  disc(k, 0, 2.7, 0, .52, 1.62, honey)
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4, x = Math.cos(a), y = Math.sin(a)
    k.box(x * .95, 2.7 + y * .95 - .14, 0, 1.58, .28, .66, oak, a)
    k.box(x * 1.82, 2.7 + y * 1.82 - .12, 0, .58, .24, 2.14, honey, a)
    const b = a + Math.PI / 8
    for (const s of sides) {
      k.box(1.57 * Math.cos(b), 2.7 + 1.57 * Math.sin(b) - .15, s * .71,
        1.35, .3, .24, cedar, b + Math.PI / 2)
    }
  }
}

function sundial(k: Kit) {
  k.cyl(0, .4, 0, 1, .18, slate)
  k.cyl(0, .58, 0, .76, .18, marble)
  k.cyl(0, .76, 0, .44, .63, stone)
  k.cyl(0, 1.39, 0, .71, .16, marble)
  k.cyl(0, 1.55, 0, 1.23, .18, gold)
  k.cyl(0, 1.73, 0, 1.12, .07, teal)
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6
    k.box(.91 * Math.sin(a), 1.8, .91 * Math.cos(a), .11, .06,
      i % 3 ? .22 : .37, i % 3 ? cream : gold, 0, 0, a)
  }
  k.cyl(0, 1.8, 0, .26, .09, gold)
  // Open triangular gnomon with one edge rising from the dial centre.
  k.box(0, 1.8, -.33, .17, .11, .79, ink)
  k.box(0, 1.87, -.65, .13, .76, .13, ink)
  k.box(0, 1.76, -.32, .14, 1, .13, gold, 0, -.69)
}

function birdbath(k: Kit) {
  k.cyl(0, .4, 0, .79, .14, teal)
  k.cyl(0, .54, 0, .68, .22, cream, .34)
  k.cyl(0, .76, 0, .31, .51, cream)
  k.cyl(0, 1.27, 0, .43, .12, teal)
  k.cyl(0, 1.39, 0, .58, .26, cream, 1.16)
  k.cyl(0, 1.65, 0, 1.2, .12, teal)
  k.water.cyl(0, 1.77, 0, 1.01, .08, water)
  k.water.gridStud(0, 1.84, 0, water)
  for (const s of sides) {
    const x = s, body = s < 0 ? 0x329aea : 0xff7443
    k.box(x, 1.76, 0, .38, .26, .27, body)
    k.box(x + s * .25, 1.9, 0, .26, .08, .16, ink, s * .46)
    k.box(x - s * .14, 1.95, 0, .24, .23, .25, body)
    k.box(x - s * .3, 2, 0, .11, .07, .12, gold)
    for (const t of sides) {
      k.box(x + s * .05, 1.86, t * .13, .27, .13, .07, cream, s * .23)
      disc(k, x - s * .19, 2.09, t * .125, .033, .025, ink)
    }
  }
}

function cascade(k: Kit) {
  k.tile(0, .4, 1.5, 5, 2, slate, .12)
  k.water.tile(0, .52, 2, 5, 1, water, .35)
  k.water.tile(0, .52, 1, 3, 1, water, .35)
  for (const s of sides) {
    k.tile(s * 2, .4, -2, 1, 1, slate, 3.4 + s * .42)
    k.tile(s * 2, 3.8 + s * .42, -2, 1, 1, pine, .29)
    // The moss studs beside the upper pool are fitted in sight-lamps.
    k.tile(s * 2, .4, -.5, 1, 2, stone, 1.61 - s * .55)
    k.gridStud(s * 2, 2 - s * .55, 0, stone)
    k.water.gridStud(s, .86, 2, water)
    k.tile(s * 2, .52, 1, 1, 1, pine, .66)
    // The lower pair uses the same illuminated moss caps as the upper pool.
  }
  // Each thin curtain overlaps the two water surfaces only at their edges.
  for (let i = 0; i < 3; i++) {
    const y = 3.72 - i, z = i - 2
    k.tile(0, .4, z, 3, 1, i === 1 ? stone : slate, y - .4)
    k.water.tile(0, y, z, 3, 1, water, .15)
    k.water.box(0, y - .88, z + .55, 2.91, 1, .18, water)
    for (const s of sides) k.water.gridStud(s, y + .14, z, water)
  }
}

function zenGarden(k: Kit) {
  const sand = 0xedcd98
  k.tile(0, .4, 0, 5, 5, cedar, .28)
  k.tile(0, .68, 0, 5, 5, sand, .16)
  // Concentric rake lines around the standing stone, straight ones opposite.
  for (let i = 0; i < 6; i++) {
    k.cyl(-.77, .84 + i * .043, 0, 1.61 - i * .17, .043, i % 2 ? sand : cream)
  }
  for (let i = 0; i < 4; i++) k.box(1.04 + i * .4, .84, 0, .15, .08, 4.52, cream)
  k.cyl(-.77, 1.09, 0, .74, .17, pine)
  k.box(-.91, 1.19, -.09, .91, 1.42, .96, slate, .18, 0, .27)
  k.box(-.34, 1.21, .37, .69, .65, .69, stone, -.14, 0, -.23)
  k.tile(2, .84, -1, 1, 1, pine, .28)
  k.gridStud(2, 1.11, -1, moss)
  k.box(1.31, .84, -.29, .63, .78, .74, slate, -.25, 0, .12)
}

function stonePagoda(k: Kit) {
  k.tile(0, .4, 0, 5, 5, slate, .24)
  k.tile(0, .64, 0, 3, 3, stone, .32)
  for (const x of sides) for (const z of sides) k.gridStud(2 * x, .63, 2 * z, stone)
  k.tile(0, .96, 0, 3, 3, marble, .35)
  for (let i = 0; i < 3; i++) {
    const y = 1.31 + i * 1.02, radius = 1.12 - i * .3
    k.cyl(0, y, 0, radius, .6, marble)
    k.box(0, y + .07, 0, .34, .46, radius * 2 + .06, ink)
    k.box(0, y + .07, 0, radius * 2 + .06, .46, .34, ink)
    const width = i === 0 ? 5 : 3
    k.tile(0, y + .6, 0, width, width, slate, .2)
    k.cyl(0, y + .8, 0, radius + .62, .22, stone, (radius + .62) / 2)
  }
  k.cyl(0, 4.37, 0, .64, .42, slate, .32)
  k.cyl(0, 4.79, 0, .4, .24, stone)
  // The gold finial doubles as a lens in sight-lamps.
}

function anchor(k: Kit) {
  k.tile(0, .4, 0, 3, 3, slate, .3)
  k.tile(0, .7, 0, 3, 1, stone, .32)
  k.box(0, 1.02, 0, .4, 2.62, .4, ink)
  k.box(0, 2.89, 0, 2.78, .32, .45, honey)
  disc(k, 0, 3.05, .25, .16, .09, gold)
  for (const s of sides) {
    k.gridStud(s, .69, 1, stone)
    k.box(s * 1.35, 2.86, 0, .2, .38, .5, gold)
    k.box(s * .48, 1.09, 0, 1.14, .34, .37, ink, s * .34)
    k.box(s * 1.31, 1.58, 0, 1.12, .34, .37, ink, s * .77)
    k.box(s * 1.64, 1.9, 0, .61, .51, .42, ink, s * .47)
    k.box(s * 1.76, 2.3, 0, .31, .32, .38, ink, s * .47)
  }
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4
    k.box(.44 * Math.cos(a), 3.94 + .44 * Math.sin(a), 0, .4, .21, .27, gold, a + Math.PI / 2)
  }
}

function bellTower(k: Kit) {
  k.tile(0, .4, 0, 5, 5, stone, .28)
  k.tile(0, .68, 0, 5, 3, slate, .24)
  for (const s of sides) {
    k.tile(s * 2, .92, 0, 1, 3, marble, .31)
    k.tile(s * 2, 1.23, 0, 1, 1, red, 2.78)
    for (const t of sides) k.gridStud(s * 2, 1.22, t, marble)
    k.box(s * 1.5, 3.27, 0, 1.64, .36, .69, cedar, -s * .79)
    k.box(s * 1.36, 4.68, 0, 3.1, .36, 4.22, teal, -s * .47)
  }
  k.tile(0, 4.01, 0, 5, 1, cedar, .39)
  k.tile(0, 5.46, 0, 1, 5, ink, .28)
  // The ridge studs double as gold lenses in sight-lamps.
  k.cyl(0, 3.56, 0, .24, .45, ink)
  k.cyl(0, 2.3, 0, 1.1, 1.26, gold, .55)
  k.cyl(0, 2.16, 0, 1.23, .24, honey)
  k.cyl(0, 2.49, 0, 1.05, .13, honey)
  k.cyl(0, 1.94, 0, .24, .22, ink)
  k.cyl(0, 1.67, 0, .33, .29, gold)
}

function sailboat(k: Kit) {
  k.tile(0, .4, 0, 3, 3, cedar, .26)
  for (const s of sides) {
    k.tile(s, .66, 0, 1, 1, honey, .33)
    k.gridStud(s, .65, 1, honey)
  }
  k.tile(0, .99, 0, 3, 1, red, .24)
  k.tile(0, 1.23, 0, 3, 1, ink, .42)
  k.tile(0, 1.65, 0, 5, 1, cream, .14)
  for (const s of sides) {
    k.box(s * 1.68, 1.36, 0, .63, .23, .94, ink, s * .67)
    for (const x of [-1, 0, 1]) disc(k, x, 1.44, s * .51, .14, .08, gold)
  }
  k.cyl(0, 1.79, 0, .11, 2.71, oak)
  k.box(.4, 4.14, 0, .84, .36, .16, red)
  k.cyl(0, 4.49, 0, .15, .14, gold)
  for (let i = 0; i < 5; i++) {
    const width = 1.83 - i * .34
    k.box(-.09 - width / 2, 1.92 + i * .43, 0, width, .42, .26, i === 1 ? red : cream)
    if (i < 4) k.box(.09 + width / 2, 1.92 + i * .37, 0, width, .36, .26, teal)
  }
}

export const parkSights = {
  lighthouse, waterwheel, sundial, birdbath, cascade, zenGarden, stonePagoda, anchor, bellTower, sailboat,
}
