import type { Kit } from './bricks'

const sides = [-1, 1]
const pine = 0x186448, leaf = 0x399648, lime = 0x86c941
const bark = 0x81532e, pollen = 0xffc342

// Only the exposed ends of a leaf spray carry studs.
function spray(k: Kit, x: number, y: number, z: number, w: number, d: number, color: number, h = .4) {
  k.tile(x, y, z, w, d, color, h)
  const dx = (w - 1) / 2, dz = (d - 1) / 2
  k.gridStud(x + dx, y + h - .01, z + dz, color)
  if (dx || dz) k.gridStud(x - dx, y + h - .01, z - dz, color)
}

function hydrangea(k: Kit) {
  k.tile(0, .4, 0, 3, 3, pine, .6)
  for (const s of sides) {
    spray(k, s, 1, 0, 1, 3, leaf, .6)
  }
  k.tile(0, 1, -.5, 1, 2, pine, 1)
  k.tile(0, 1, 1, 1, 1, leaf, .5)
  // A raised centre and a ring of florets give each mophead a domed profile.
  for (const [x, y, z, dark, light] of [
    [-1.2, 1.6, 0, 0x527bd8, 0x91c8ff], [1.2, 1.6, 0, 0x7961d5, 0xc3a6ff],
    [0, 2, -1, 0x8265df, 0xe0b6ff], [0, 1.5, 1.15, 0x437fd9, 0x94ddff],
  ]) {
    k.cyl(x, y, z, .56, .38, dark)
    for (let i = 0; i < 6; i++) {
      const a = i * Math.PI / 3
      k.cyl(x + .42*Math.cos(a), y + .22, z + .42*Math.sin(a), .25, .29 + .04*(i % 2), light)
    }
    k.cyl(x, y + .37, z, .3, .29, light)
  }
}

function azalea(k: Kit) {
  k.tile(0, .4, 0, 3, 3, 0x367431, .6)
  k.tile(0, 1, 0, 3, 1, leaf)
  k.tile(0, 1.4, 0, 1, 1, lime, .2)
  for (const z of [-1, 0, 1]) for (const x of [-1, 0, 1]) {
    if (z === 1 && x === 0) continue
    const y = z ? 1 : x ? 1.4 : 1.6
    k.cyl(x, y, z, .17, .35, 0xef3868, .42)
    k.cyl(x, y + .34, z, .42, .11, 0xff827c)
    k.cyl(x, y + .44, z, .17, .06, 0xb51b50)
  }
  k.gridStud(0, .99, 1, lime)
}

function camellia(k: Kit) {
  k.cyl(0, .4, 0, .32, .4, bark)
  k.tile(0, .8, 0, 3, 1, 0x154f39)
  k.tile(0, 1.2, 0, 3, 3, pine, .6)
  k.tile(0, 1.8, -.5, 1, 2, 0x277c47, .5)
  for (const s of sides) k.gridStud(s, 1.79, 1, leaf)
  for (const [x, y, z] of [[-1, 1.8, 0], [1, 1.8, -1], [0, 1.8, 1], [0, 2.3, 0], [0, 2.3, -1]]) {
    k.cyl(x, y, z, .48, .16, 0xaa1937)
    for (const s of sides) {
      k.cyl(x + s*.24, y + .14, z, .25, .2 + s*.02, 0xe72441)
      k.cyl(x, y + .2, z + s*.22, .24, .2 + s*.02, 0xff4a56)
    }
    k.cyl(x, y + .34, z, .14, .15, pollen)
  }
}

function lilac(k: Kit) {
  k.tile(0, .4, 0, 3, 3, pine, .6)
  k.tile(0, 1, 0, 3, 1, leaf)
  for (const s of sides) k.tile(0, 1, s, 3, 1, 0x78b546)
  k.gridStud(0, 1.39, 1, leaf)
  for (const [x, z, height] of [[-1, 0, .32], [1, 0, .5], [0, -1, .66], [-1, 1, .13], [1, 1, .18]]) {
    k.cyl(x, 1.4, z, .1, height, leaf)
    const y = 1.4 + height
    k.cyl(x, y, z, .48, .42, 0x904cb9)
    k.cyl(x, y + .4, z, .4, .39, 0xb578e6)
    k.cyl(x, y + .77, z, .32, .35, 0xe0a2ff)
    k.gridStud(x, y + 1.11, z, 0xf2cdff)
  }
}

function forsythia(k: Kit) {
  spray(k, 0, .4, 0, 3, 1, leaf, .3)
  spray(k, 0, .7, 0, 1, 3, lime, .3)
  // Fan the stems from one root, with blossoms along each stem's axis.
  for (const [x, dy, z] of [[-1.7, 1.1, 0], [1.7, 1.3, 0], [-1, 1.8, -1], [.8, 2, -1.1],
    [0, 2.15, 0], [-.9, 1.05, 1.2], [.9, .8, 1.3]]) {
    const length = Math.hypot(x, dy, z)
    k.cyl(x/2, .94 + (dy - length)/2, z/2, .08, length, bark, .08, -Math.asin(x/length), Math.atan2(z, dy))
    for (const t of [.45, .73, 1]) {
      const y = .94 + dy*t
      k.cyl(x*t, y - .12, z*t, .24, .25, t === 1 ? 0xffed63 : 0xffc414, .32)
      k.cyl(x*t, y + .12, z*t, .1, .07, 0xff941a)
    }
  }
}

function holly(k: Kit) {
  k.tile(0, .4, 0, 3, 3, 0x134e40, .6)
  k.tile(0, 1, 0, 3, 3, pine, .8)
  for (const s of sides) {
    spray(k, s, 1.8, 0, 1, 1, 0x268057)
    k.gridStud(s, 1.79, -s, leaf)
  }
  k.tile(0, 1.8, 0, 1, 3, 0x1b8050, .6)
  for (const [x, y, z] of [[-1, 1.8, -1.1], [1, 1.8, .9], [0, 2.4, 0]]) {
    for (const s of sides) k.cyl(x + .21*s, y, z, .21, .33, 0xd80d32)
    k.cyl(x, y + .09, z + .27, .21, .32, 0xff3f33)
  }
}

function juniper(k: Kit) {
  k.tile(0, .4, 0, 3, 3, 0x1b564c)
  for (const s of sides) {
    k.tile(1.5*s, .8, 0, 2, 1, 0x348976, .3)
    k.gridStud(2*s, 1.09, 0, 0x348976)
    spray(k, -s, .8, s, 1, 1, 0x4aa492, .3)
    spray(k, 1.5*s, .8, s, 2, 1, 0x388e75, .3)
  }
  spray(k, 0, .8, 0, 1, 3, 0x3c9883, .3)
  spray(k, 0, 1.1, 0, 3, 1, 0x73bc9c, .3)
}

function boxSpiral(k: Kit) {
  // Keep a one-stud path between the outer hedge and the rising inner curl.
  for (const [x, z, w, d, h, color] of [
    [-2, 0, 1, 5, .4, leaf], [.5, -2, 4, 1, .5, leaf], [2, .5, 1, 4, .6, 0x66b333],
    [.5, 2, 2, 1, .8, 0x66b333], [0, .5, 1, 2, 1, lime],
  ]) {
    k.tile(x, .4, z, w, d, pine)
    spray(k, x, .8, z, w, d, color, h)
  }
}

function heartHedge(k: Kit) {
  k.tile(0, .4, 0, 1, 3, pine, .6)
  k.tile(0, 1, 0, 3, 1, leaf, .6)
  k.tile(0, 1.6, 0, 5, 1, 0x54a939, .8)
  for (const s of sides) {
    k.tile(1.5*s, 2.4, 0, 2, 1, 0x72bc3a, .6)
    k.gridStud(2*s, 2.99, 0, leaf)
    spray(k, s, 3, 0, 1, 1, lime)
  }
}

function rabbitHedge(k: Kit) {
  k.tile(0, .4, 0, 1, 3, leaf, 1)
  k.cyl(0, .72, -1.6, .4, .44, 0xd3ee86, .4, 0, -Math.PI/2)
  for (const s of sides) {
    spray(k, s, .4, 1, 1, 1, 0x79bc47)
    k.tile(s, .4, -.5, 1, 2, 0x489339, .8)
    k.gridStud(s, 1.19, -1, leaf)
  }
  k.tile(0, 1.4, .5, 3, 2, 0x73bd45, 1)
  for (const s of sides) {
    k.cyl(s*.71, 1.9, 1.53, .14, .1, 0x233933, .14, 0, Math.PI/2)
    spray(k, s, 2.4, 0, 1, 1, 0x64ab36, 1)
    for (const y of [2.57, 2.97]) k.cyl(s, y, .51, .2, .08, 0xc4e976, .2, 0, Math.PI/2)
  }
  k.cyl(0, 1.69, 1.53, .16, .12, 0xff9277, .16, 0, Math.PI/2)
}

export const parkShrubs = {
  hydrangea, azalea, camellia, lilac, forsythia, holly, juniper, boxSpiral, heartHedge, rabbitHedge,
}
