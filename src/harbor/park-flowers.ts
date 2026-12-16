import type { Kit } from './bricks'

const { sin, cos, PI } = Math
const stem = 0x257645, leaf = 0x62b740, lime = 0xaacd39, pine = 0x125847
const cream = 0xfff4cc, gold = 0xffbd16, clay = 0xc45a35, soil = 0x6c3829
const sides = [-1, 1]

// Point a leaf or petal out from its socket. Bearing zero faces the front.
function blade(k: Kit, x: number, y: number, z: number, bearing: number, lift: number,
               length: number, width: number, color: number, thickness = .08) {
  const reach = .5 * length * cos(lift)
  k.box(x + reach * sin(bearing), y + .5 * length * sin(lift) - thickness / 2,
    z + reach * cos(bearing), width, thickness, length, color, 0, -lift, bearing)
}

function branch(k: Kit, x: number, y: number, z: number, dx: number, dy: number, r: number) {
  const length = Math.hypot(dx, dy)
  k.cyl(x + dx / 2, y + (dy - length) / 2, z, r, length, stem, r, -Math.atan2(dx, dy))
}

function sunflower(k: Kit) {
  // Low wooden planter with brass end pins and two forward-facing seed heads.
  k.tile(0, .4, 0, 3, 1, 0x994627, .25)
  k.tile(0, .65, 0, 3, 1, 0xe89946, .2)
  for (const s of sides) {
    k.gridStud(s, .84, 0, gold)
  }
  const tilt = .82
  for (const [x, y, r] of [[-.58, 3.22, .6], [.58, 2.52, .49]]) {
    k.cyl(x, .83, 0, .083, y - .83, stem)
    for (const s of sides) {
      blade(k, x, 1.14, 0, s * .91, .44, .78, .39, leaf)
      blade(k, x, y - .76, 0, s * 1.77, .54, .63, .29, stem)
    }
    for (let i = 0; i < 10; ++i) {
      const a = i * PI / 5, d = .81 * r * cos(a)
      k.cyl(x + .81 * r * sin(a), y - .08 - d * sin(tilt), d * cos(tilt),
        .34 * r, .16, i % 2 ? gold : 0xffdd22, .34 * r, 0, tilt)
    }
    k.cyl(x, y - .12, 0, .65 * r, .27, 0xed8718, .65 * r, 0, tilt)
    k.cyl(x, y - .03, .1, .53 * r, .23, 0x603221, .53 * r, 0, tilt)
  }
}

function lavender(k: Kit) {
  // Stagger the spikes so both rows show above the silver-green foliage.
  k.tile(0, .4, 0, 3, 1, 0x608b70, .22)
  for (const [x, z, y] of [[-1.19,-.26,1.25],[-.51,-.26,1.46],[.17,-.26,1.58],[.85,-.26,1.32],
    [-.85,.26,.99],[-.17,.26,1.15],[.51,.26,1.08],[1.19,.26,.92]]) {
    k.cyl(x, .6, z, .05, y - .6, pine)
    blade(k, x, .63, z, x * .95, .75, .52, .18, 0x75b887)
    blade(k, x, .63, z, PI - x * .6, .87, .68, .17, 0x368e71)
    k.cyl(x, y, z, .19, .23, 0x6633b2)
    k.cyl(x, y + .22, z, .16, .22, 0x964cdf)
    k.cyl(x, y + .43, z, .12, .19, 0xc891ff)
  }
}

function daisy(k: Kit) {
  for (const [x, z, y] of [[-.68,-.43,1.13],[.39,-.67,1.31],[.77,.34,1.03],[-.31,.63,.93]]) {
    k.cyl(x, .4, z, .52, .16, stem)
    k.cyl(x, .55, z, .055, y - .55, leaf)
    for (let i = 0; i < 3; ++i) blade(k, x, .6, z, x + i * 2 * PI / 3, .32, .57, .25, i ? leaf : lime)
    for (let i = 0; i < 7; ++i) blade(k, x, y, z, i * 2 * PI / 7, .18, .44, .18, 0xfffdf1, .1)
    k.cyl(x, y + .04, z, .18, .15, gold)
  }
}

function poppy(k: Kit) {
  // Tall open cups, one nodding bud and flat pebbles along the verge.
  for (const [x, z, y] of [[-.82,-.32,1.58],[.23,-.67,1.94],[.8,.35,1.47],[-.32,.61,1.17]]) {
    k.cyl(x, .4, z, .055, y - .4, stem)
    for (const s of sides) {
      blade(k, x, .47, z, s * 1.2, .65, .72, .2, leaf)
      blade(k, x, .49, z, s * 2.46, .32, .64, .18, stem)
    }
    for (let i = 0; i < 4; ++i) blade(k, x, y, z, x + i * PI / 2, i % 2 ? .37 : .6,
      .44, .48, i % 2 ? 0xff4424 : 0xe41830, .11)
    k.cyl(x, y + .08, z, .17, .16, 0x321d38)
  }
  branch(k, -1.1, .4, .41, .13, .71, .045)
  branch(k, -.97, 1.11, .41, -.27, .14, .045)
  k.cyl(-1.24, 1.01, .41, .14, .27, 0x94b728)
  k.cyl(.44, .4, 1.07, .3, .15, 0xd9caa9)
  k.cyl(.88, .4, 1.04, .17, .11, 0xa69785)
}

function iris(k: Kit) {
  k.tile(0, .4, 0, 3, 1, 0x718888, .22)
  for (const s of sides) {
    const x = .62 * s, z = -.22 * s, y = 1.88 + s * .17
    k.cyl(x, .6, z, .067, y - .6, pine)
    for (let i = -2; i <= 2; ++i)
      blade(k, x, .65, z, i * .94, .85 + .19 * i, 1.07, .18, i % 2 ? 0x479f77 : pine)
    for (let i = 0; i < 3; ++i) {
      const a = i * PI * 2 / 3
      blade(k, x, y, z, a, -.31, .48, .32, 0x4a36bd, .12)
      blade(k, x, y + .09, z, a, -.31, .32, .11, gold)
      blade(k, x, y, z, a + PI / 3, 1.06, .52, .31, 0xb089ff, .12)
    }
  }
}

function daffodil(k: Kit) {
  // White fluted petals around a projecting orange trumpet.
  const tilt = .62
  for (const [x, z, y] of [[-.71,-.24,1.61],[.5,-.47,1.84],[.16,.6,1.39]]) {
    k.cyl(x, .4, z, .33, .33, clay, .44)
    k.cyl(x, .72, z, .48, .12, 0xf79250)
    k.cyl(x, .83, z, .38, .05, soil)
    k.cyl(x, .87, z, .05, y - .87, stem)
    for (const s of sides) blade(k, x, .89, z, 1.94 * s, .78, .68, .16, leaf)
    for (let i = 0; i < 6; ++i) {
      const a = i * PI / 3
      k.cyl(x + .31 * sin(a), y - .06 - .31 * cos(a) * sin(tilt), z + .31 * cos(a) * cos(tilt),
        .185, .12, cream, .185, 0, tilt)
    }
    k.cyl(x, y - .045, z + .09, .14, .34, gold, .21, 0, tilt)
    k.cyl(x, y + .235, z + .185, .145, .065, 0xe7610e, .145, 0, tilt)
  }
}

function bluebell(k: Kit) {
  // The bells hang below the arch, each with a flared skirt.
  for (const s of sides) {
    const x = .35 * s, z = -.48 * s, y = 1.84 + .14 * s
    k.cyl(x, .4, z, .56, .14, pine)
    k.cyl(x, .53, z, .065, y - .53, stem)
    for (let i = -2; i <= 2; ++i)
      blade(k, x, .57, z, s * i * 1.2, .58 + .16 * i, .92, .22, i % 2 ? leaf : 0x43a475)
    branch(k, x, y, z, .32 * s, .22, .055)
    branch(k, x + .32 * s, y + .22, z, .68 * s, -.36, .05)
    for (const [offset, drop] of [[.27,.18],[.64,.03],[1,-.15]]) {
      const bx = x + offset * s, by = y + drop
      k.cyl(bx, by - .13, z, .04, .18, stem)
      k.cyl(bx, by - .44, z, .16, .36, 0x3248d4, .08)
      k.cyl(bx, by - .5, z, .205, .1, 0x7b96ff)
    }
  }
}

function pampas(k: Kit) {
  // Cream plumes fork from one tussock, above a fan of straw-tipped leaves.
  k.cyl(0, .4, 0, .91, .22, 0x907747)
  k.cyl(0, .61, 0, .75, .22, 0x818635)
  for (let i = 0; i < 11; ++i) {
    const a = i * 2 * PI / 11, lift = i % 2 ? .49 : .68
    blade(k, 0, .78, 0, a, lift, 1.36, .24, i % 2 ? 0xb6af43 : 0x79943b, .14)
    const reach = 1.32 * cos(lift)
    blade(k, reach * sin(a), .78 + 1.32 * sin(lift), reach * cos(a), a, -.38, .52, .22, 0xe5c45d)
  }
  for (const [x, y, z] of [[-.86,2.04,0],[-.45,2.49,-.39],[.09,2.82,0],[.72,2.37,-.29],[.57,1.98,.45]]) {
    branch(k, 0, .78, z, x, y - .78, .065)
    const angle = Math.atan2(x, y - .78)
    k.cyl(x + .18 * sin(angle), y + .18 * cos(angle) - .22, z, .11, .44, 0xf1b765, .22, -angle)
    k.cyl(x + .65 * sin(angle), y + .65 * cos(angle) - .3, z, .22, .6, cream, .11, -angle)
  }
}

function succulent(k: Kit) {
  // Three concentric rosettes share a low gravel tray with stone end caps.
  k.tile(0, .4, 0, 3, 3, 0x93664d, .2)
  k.tile(0, .6, 0, 3, 1, 0xe9bb80, .13)
  for (const s of sides) {
    k.tile(0, .6, s, 3, 1, 0xffdda7, .14)
    k.gridStud(s, .73, 1, 0xffdda7)
  }
  for (const [x,z,r,outer,inner] of [[-.63,-.37,.72,0x137c78,0x61d4ab],
    [.68,-.42,.56,0x6967a4,0xd68bd0],[.06,.67,.61,0x599730,0xcbe450]]) {
    k.cyl(x, .71, z, .25, .33, outer)
    for (let i = 0; i < 7; ++i) blade(k, x, .8, z, i * PI * 2 / 7, .36, r, .5 * r, outer, .17)
    for (let i = 0; i < 5; ++i) blade(k, x, .92, z, .55 + i * PI * 2 / 5, .86, .78 * r, .44 * r, inner, .16)
    k.cyl(x, 1.01, z, .14, .63 * r, inner, .07)
  }
}

function orchid(k: Kit) {
  // Glazed pot, broad basal leaves and a single arch of moth-shaped blooms.
  k.cyl(0, .4, 0, .52, .51, 0x155a79, .65)
  k.cyl(0, .9, 0, .7, .1, 0x48bbc3)
  k.cyl(0, .99, 0, .58, .05, soil)
  for (const s of sides) {
    blade(k, 0, 1.08, 0, s * 1.1, .19, 1.15, .42, pine, .135)
    blade(k, 0, 1.08, 0, s * 2.36, .54, 1.1, .41, stem, .135)
    blade(k, 0, 1.1, 0, s * .41, .48, .89, .36, 0x49a854, .12)
  }
  branch(k, 0, 1.02, 0, -.78, .65, .065)
  branch(k, -.78, 1.67, 0, .69, .56, .06)
  branch(k, -.09, 2.23, 0, .85, -.21, .055)
  branch(k, .76, 2.02, 0, .46, -.44, .05)
  k.cyl(1.22, 1.44, 0, .145, .28, 0xbd368b)
  for (const [x, y] of [[-.78,1.67],[-.09,2.23],[.76,2.02]]) {
    k.cyl(x, y + .09, -.12, .19, .11, 0xf582bb, .19, 0, .84)
    for (const s of sides) {
      k.cyl(x + .235 * s, y - .075, .01, .24, .14, 0xffb6de, .24, 0, .84)
      k.cyl(x + .11 * s, y - .215, .13, .155, .115, 0xf661ae, .155, 0, .84)
    }
    k.cyl(x, y - .065, .16, .14, .26, 0xac176e, .14, 0, .84)
    k.cyl(x, y + .08, .27, .075, .085, gold, .075, 0, .84)
  }
}

export const parkFlowers = { sunflower, lavender, daisy, poppy, iris, daffodil, bluebell, pampas, succulent, orchid }
