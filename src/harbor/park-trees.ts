import type { Kit } from './bricks'

const { sin, cos, PI } = Math
const bark = 0x834125, dark = 0x582c22

function trunk(k: Kit, height: number, color = bark) {
  k.cyl(0, .4, 0, .84, .85, dark, .42)
  k.cyl(0, 1.25, 0, .42, height - 1.25, color)
}

function branch(k: Kit, y: number, x: number, top: number, z: number, color = bark) {
  const r = Math.hypot(x, z), rise = top - y
  k.box(x / 2, (top + y) / 2 - .19, z / 2, .39, .38, Math.hypot(r, rise),
    color, 0, -Math.atan2(rise, r), Math.atan2(x, z))
}

function cherry(k: Kit) {
  trunk(k, 5.52, dark)
  const rose = 0xff75a5, blush = 0xffa5c8, pale = 0xffd3e1
  // Broad, staggered sprays with a raised blossom at the end of each fork.
  for (const [x, y, z, color] of [
    [-1.91, 3.48, .65, rose], [1.94, 3.98, .48, blush],
    [-.9, 4.31, -1.78, blush], [1.1, 4.82, -1.49, rose],
    [.12, 4.66, 1.71, blush], [-.27, 5.5, -.05, pale],
  ]) {
    if (y < 5.5) branch(k, y - 1.56, x, y + .12, z, dark)
    k.cyl(x, y, z, 1.19, .47, color === rose ? 0xe34b81 : rose)
    for (let i = 0; i < 4; i++) {
      const a = i * PI / 2 + z
      k.cyl(x + .73 * sin(a), y + .46 + .06 * (i % 2), z + .73 * cos(a), .76, .53, color)
    }
    k.cyl(x, y + .97, z, .65, .28, pale)
    k.stud(x, y + 1.24, z, 0xffb938)
  }
}

function maple(k: Kit) {
  trunk(k, 6.12)
  const red = 0xc32c19, flame = 0xf64b16, amber = 0xff9514
  // Forked leaf plates open outwards, with an offset second whorl.
  for (let i = 0; i < 8; i++) {
    const high = i >= 5, a = high ? (i - 5) * 2 * PI / 3 + .44 : i * 2 * PI / 5
    const y = (high ? 5.3 : 3.68) + .23 * sin(2 * a), r = high ? 1.28 : 1.98
    const x = r * sin(a), z = r * cos(a), color = high ? amber : i % 2 ? flame : red
    branch(k, y - 1.64, x, y, z)
    k.box(x, y - .2, z, 1.24, .49, 2.5, color, 0, -.32, a)
    for (const side of [-1, 1]) {
      k.box(x + side * .69 * cos(a), y + .04, z - side * .69 * sin(a),
        .72, .41, 1.53, high ? flame : color, 0, -.41, a + side * .56)
    }
    k.stud(x, y + .26, z, high ? 0xffc22a : amber)
  }
  k.cyl(0, 5.75, 0, 1.26, .5, flame, .63)
  k.tile(0, 6.25, 0, 1, 1, amber, .61)
  k.stud(0, 6.85, 0, amber)
}

function willow(k: Kit) {
  trunk(k, 5.83)
  k.cyl(0, 5.52, 0, 1.58, 1.04, 0x81b52a, .79)
  k.stud(0, 6.55, 0, 0xa9d637)
  for (let i = 0; i < 8; i++) {
    const a = i * PI / 4, x = sin(a), z = cos(a)
    const leaf = i % 2 ? 0x82ba2d : 0x45a641
    const end = 1.34 + (i * 5 % 7) * .31
    k.box(1.5 * x, 5.4, 1.5 * z, 1.26, .56, 2.31, leaf, 0, .38, a)
    k.stud(1.72 * x, 5.86, 1.72 * z, leaf)
    k.box(2.54 * x, 3.99, 2.54 * z, 1.07, 1.48, .57, leaf, 0, -.23, a)
    k.box(2.7 * x, end + .45, 2.7 * z, .81, 3.56 - end, .46, 0x87c835, 0, 0, a)
    k.box(2.7 * x, end, 2.7 * z, .49, .46, .43, 0xc1df43, 0, 0, a)
  }
}

function oak(k: Kit) {
  trunk(k, 5.96)
  for (let i = 0; i < 9; i++) {
    const upper = i >= 5, a = upper ? (i - 5) * PI / 2 + .53 : i * 2 * PI / 5
    const r = upper ? 1.14 : 1.82, x = r * sin(a), z = r * cos(a)
    const y = (upper ? 4.72 : 3.24) + .23 * cos(3 * a + .31)
    const leaf = upper ? 0x55b841 : 0x24954c
    if (!upper) branch(k, 2.04, x, y + .16, z)
    k.cyl(x, y, z, 1.4, .87, upper ? 0x24954c : 0x127348)
    k.cyl(x, y + .86, z, 1.4, .89, leaf, .7)
    k.stud(x, y + 1.74, z, leaf)
  }
  k.cyl(0, 5.93, 0, 1.37, 1.14, 0x8fca38, .685)
  k.stud(0, 7.06, 0, 0x8fca38)
}

function cypress(k: Kit) {
  const grove = [[-2, 0, 5.9], [0, -1, 7.68], [2, 1, 5.12]]
  for (const [x, z, height] of grove) {
    k.cyl(x, .4, z, .38, .98, bark)
    const h = (height - 1.38) / 4
    for (let i = 0; i < 4; i++) {
      const y = 1.38 + i * h, r = 1.07 - .15 * i
      const color = [0x075947, 0x087454, 0x12815c, 0x279663][i]
      k.cyl(x, y, z, r, h, color, r / 2)
      if (i < 3) {
        const a = i * 2.4 + x
        k.box(x + .74 * r * sin(a), y + .13, z + .74 * r * cos(a),
          .56, .77 * h, .37, color, 0, -.27, a)
      }
    }
    k.stud(x, height - .01, z, 0x279663)
  }
}

function topiary(k: Kit) {
  k.cyl(0, .4, 0, 1.49, .26, 0xa54a2a)
  k.cyl(0, .66, 0, 1.38, 1.23, 0xe57238, 1.84)
  k.cyl(0, 1.89, 0, 1.97, .38, 0xff9752)
  k.cyl(0, 2.27, 0, 1.63, .09, dark)
  k.cyl(0, 2.36, 0, .34, 4.89, bark)
  // Two turns of increasingly small tangential bricks around the stem.
  for (let i = 0; i <= 20; i++) {
    const a = i * PI / 5, y = 2.89 + .203 * i, r = 1.12 - .036 * i
    const x = r * sin(a), z = r * cos(a)
    const color = i < 8 ? 0x12815c : i < 15 ? 0x38ad44 : 0x80c935
    k.box(x, y, z, .76 * r + .41, .83, 1.42 * r + .37, color, .18, 0, a)
    k.stud(x, y + .82, z, color)
  }
}

export function parkTree(k: Kit, kind: string): void {
  switch (kind) {
    case 'cherry': cherry(k); break
    case 'maple': maple(k); break
    case 'willow': willow(k); break
    case 'oak': oak(k); break
    case 'cypress': cypress(k); break
    case 'topiary': topiary(k); break
  }
}
