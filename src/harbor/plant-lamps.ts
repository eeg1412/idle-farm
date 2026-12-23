import type { Fixture } from './decoration-light'
import { cream } from './line-parts'
import { boardEdge } from './plot-grid'

const sides = [-1, 1]
const milk = 0xfff2d4, honey = 0xffdc99, bronze = 0x67412b, wood = 0x874421

// The original corner studs themselves are the diffusers, including on crop beds.
function cornerLamps(edge: number): Fixture {
  return (_k, glass, _light, halo) => {
    for (const sx of sides) for (const sz of sides) {
      glass.stud(sx * edge, 1.18, sz * edge, cream)
      halo(sx * edge, 1.401, sz * edge, .9)
    }
  }
}

export const plantLamps: Record<string, Fixture> = {
  cherry(k, glass, light) {
    // Follow the two lowest forks in park-trees, below the blossom plates.
    for (const [bx, by, bz] of [[-1.91, 3.48, .65], [1.94, 3.98, .48]]) {
      const t = .61, x = bx * t, z = bz * t
      const joint = by - 1.56 + 1.68 * t, bottom = joint - 1.13
      k.cyl(x, bottom + .61, z, .045, .52, bronze)
      k.cyl(x, bottom, z, .19, .08, wood)
      glass.cyl(x, bottom + .06, z, .28, .52, milk)
      k.cyl(x, bottom + .56, z, .2, .09, wood)
      light(x, bottom - .06, z, 2.65, .55, 0, -1, 0)
    }
  },
  maple(k, glass, light) {
    // Between the flared root and the lowest fork, under a bronze collar.
    k.cyl(0, 1.51, 0, .7, .16, bronze)
    glass.cyl(0, 1.33, 0, .61, .21, honey)
    for (const s of sides)
      light(.5 * s, 1.29, .5 * s, 3.21, .67, 0, -1, 0)
  },
  oak(k, glass, light) {
    // The five lower forks have no diametrically opposite pair. Follow the
    // forward and rear-right forks, including their different heights.
    for (const a of [0, 4 * Math.PI / 5]) {
      const x = 1.77 * Math.sin(a), z = 1.77 * Math.cos(a)
      const branch = 3.4 + .23 * Math.cos(3 * a + .31)
      k.cyl(x, 1.92, z, .055, branch - 1.92, bronze)
      for (const y of [1.04, 1.88]) k.box(x, y, z, .76, .12, .76, wood)
      for (const dx of sides) for (const dz of sides)
        k.box(x + .29 * dx, 1.12, z + .29 * dz, .09, .8, .09, wood)
      glass.box(x, 1.13, z, .57, .77, .57, honey)
      light(x, .98, z, 3.12, .61, 0, -1, 0)
    }
  },
  bonsai(k, glass, _light, halo) {
    for (const s of sides) {
      k.cyl(s * 2, .97, 0, .28, .09, bronze)
      glass.cyl(s * 2, 1.035, 0, .19, .052, milk)
      halo(s * 2, 1.112, 0, .64)
    }
  },
  hedge(_k, glass, light) {
    // A diffuser through each inner lip exposes the same slit on both faces.
    for (const s of sides) {
      glass.box(1.7 * s, .765, 0, .41, .124, 1.23, 0xf8ba73)
      for (const face of sides)
        light(1.7 * s, .82, face * .75, 1.92, .38, 0, -.78, face)
    }
  },
  clipped(_k, glass, light) {
    // A thin slate reveal runs around the raised step below the tread.
    glass.box(0, .75, 0, 3.014, .084, 3.014, 0x607584)
    for (const s of sides) {
      light(1.65 * s, .8, 0, 1.56, .3, s, -.8, 0)
      light(0, .8, 1.65 * s, 1.56, .3, 0, -.8, s)
    }
  },
  topiary(_k, glass, _light, halo) {
    // Soil (r=1.63) masks the centre. The outer terracotta lip stays exposed.
    glass.cyl(0, 2.23, 0, 1.765, .09, 0xffbd7d)
    // Two samples per face of the twelve-sided rim.
    for (let i = 0; i < 24; i++) {
      const a = i * Math.PI / 12, r = i % 2 ? 1.64 : 1.7
      halo(r * Math.sin(a), 2.345, r * Math.cos(a), .45)
    }
  },
  garden: cornerLamps(2),
  cropBed: cornerLamps(boardEdge),
  border(_k, glass, _light, halo) {
    // Follow the inside edge, clear of the two studs on each end tile.
    for (const row of sides) for (const s of sides) {
      const y = row < 0 ? 1.46 : .86, z = .5 + row
      glass.box(1.585 * s, y, z, .105, .064, 1.48, cream)
      for (const dz of [-.49, 0, .49]) halo(1.585 * s, y + .089, z + dz, .45)
    }
  },
  tulips(_k, glass, _light, halo) {
    for (const s of sides) {
      glass.box(0, 1.04, 1.49 * s, 1.24, .145, .25, 0xe3a860)
      for (const x of [-.42, 0, .42]) halo(x, 1.21, 1.49 * s, .45)
    }
  },
  flowerPots(k, glass, light) {
    // Extend the upper band over the lamp, with a reveal under all four edges.
    k.box(1, 1.2, -1, 2.13, .16, 2.13, 0xc98142)
    glass.box(1, 1.07, -1, 2.07, .15, 2.07, 0xffcf8b)
    for (const s of sides)
      light(1 + 1.1 * s, 1.01, -1 - 1.1 * s, 1.54, .36, 0, -1, 0)
  },
  trellis(_k, glass, _light, halo) {
    // Cover the existing oak finials at both ends of the doubled trellis.
    for (const s of sides) {
      glass.cyl(2 * s, 5.79, 0, .225, .24, 0x98552a)
      halo(2 * s, 6.055, 0, .74)
    }
  },
  waterLilies(_k, glass, light) {
    for (const s of sides) {
      glass.box(1.46 * s, 1.01, 0, .26, .18, .98, 0xcdede6)
      light(1.14 * s, 1.14, 0, 2.68, .44, -s, .08, 0)
    }
  },
  sunflower(k, glass, _light, halo) {
    // Seat the slim brass neck on the rear half of the pin to clear the leaf.
    for (const s of sides) {
      k.cyl(s, 1.01, -.12, .125, .29, 0xffbd16)
      glass.cyl(s, 1.28, -.12, .14, .13, honey)
      halo(s, 1.435, -.12, .64)
    }
  },
  daffodil(_k, glass, light) {
    for (const [x, z] of [[-.71, -.24], [.5, -.47], [.16, .6]]) {
      glass.cyl(x, .645, z, .45, .09, 0xffc988)
      for (const s of sides) light(x, .62, z + .49 * s, .84, .25, 0, -1, 0)
    }
  },
  succulent(_k, glass, _light, halo) {
    for (const s of sides) {
      glass.cyl(s, .9, 1, .205, .07, 0xffdda7)
      halo(s, .995, 1, .64)
    }
  },
  orchid(_k, glass, light) {
    glass.cyl(0, .82, 0, .666, .1, 0xb1e0db)
    for (const s of sides) light(0, .78, .73 * s, 1.14, .27, 0, -1, 0)
  },
}
