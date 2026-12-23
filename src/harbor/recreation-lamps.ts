import type { Fixture } from './decoration-light'
import { gold as parasolGold } from './line-parts'

const sides = [-1, 1]
const milk = 0xfff3d4, honey = 0xffde90
const brass = 0xe9a641, navy = 0x254461, wood = 0x99542f
const gold = 0xffbd27

// Both road layouts share the same four exposed, upward-facing centres.
const pathFlowers: Fixture = (_k, glass, _light, halo) => {
  for (const s of sides) for (const t of sides) {
    const x = 2 * s, z = 2 * t, y = .4 + .64
    glass.cyl(x, y, z, .15, .15, gold)
    halo(x, y + .15 + .025, z, .75)
  }
}

export const recreationLamps: Record<string, Fixture> = {
  path: pathFlowers,
  crossroads: pathFlowers,

  bridge(_k, glass, _light, halo) {
    // The middle pair sits at the crest of the same arch as the end posts.
    for (const s of sides) for (const z of [-2, 0, 2]) {
      const x = s * 2, y = 1.54 - .14 * z * z + 1.32
      glass.gridStud(x, y, z, gold)
      halo(x, y + .196 + .025, z, .98)
    }
  },

  roseArch(k, glass, light) {
    // The crown crosspiece spans the gap between the two flower faces.
    k.cyl(0, 4.27, 0, .23, 1.04, wood)
    k.cyl(0, 4.22, 0, .28, .09, brass)
    glass.cyl(0, 4.05, 0, .23, .2, milk)
    light(0, 3.95, 0, 4.45, 1.7, 0, -1, 0)
  },

  pergola(_k, glass, light) {
    for (const s of sides) {
      glass.box(s * 1.84, 4.02, 0, .23, .11, 1.28, wood)
      light(s * 1.84, 3.94, 0, 4.38, 1.44, -.44 * s, -1, 0)
    }
  },

  bench(_k, glass, light) {
    for (const s of sides) {
      glass.box(s * 2, 1.18, .5, .65, .16, 1.74, 0x344558)
      light(s * 1.72, 1.1, 1.16, 1.96, .41, -.75 * s, -1, .32)
    }
  },

  picnic(_k, glass, light) {
    // Recess the small lens into the underside of the intact wooden grip.
    glass.cyl(1, 3.55, 0, .15, .15, honey)
    light(1, 3.48, 0, 2.05, .48, 0, -1, 0)
  },

  swing(_k, glass, light) {
    for (const s of sides) {
      glass.box(s * 2, 4.35, 0, .83, .23, .87, wood)
      light(s * 1.48, 4.23, 0, 4.44, .74, -.28 * s, -1, 0)
    }
  },

  gazebo(k, glass, light) {
    k.cyl(0, 3.55, 0, .55, .13, brass)
    glass.cyl(0, 3.4, 0, .47, .18, milk)
    light(0, 3.32, 0, 3.85, .78, 0, -1, 0)
  },

  well(k, glass, light) {
    // Opposite eave ends leave the central crank and pail clear.
    for (const side of sides) {
      const x = -2 * side, z = 1.96 * side
      k.cyl(x, 3.62, z, .07, .72, brass)
      k.box(x, 3.53, z, .76, .12, .76, wood)
      k.box(x, 2.79, z, .72, .1, .72, wood)
      for (const s of sides) for (const t of sides) {
        k.box(x + .3 * s, 2.87, z + .3 * t, .07, .68, .07, wood)
      }
      glass.box(x, 2.86, z, .54, .7, .54, honey)
      light(x + .34 * side, 3.16, z, 3.42, .68, 1.2 * side, -1.5, -side)
    }
  },

  hammock(_k, glass, light) {
    for (const s of sides) {
      // Continue the existing brass collar up to the wooden cap.
      glass.cyl(s * 3, 2.74, 0, .39, .21, brass)
      light(s * 3.43, 2.79, 0, 3.34, .56, 0, -1, 0)
    }
  },

  sunLounger(k, glass, light, halo) {
    // Half of a six-sided ring around the parasol pole. The solid half
    // shields the pillow on the +X side. Light both ends of the arc.
    glass.gridStud(-1, 4.85, -1, parasolGold)
    halo(-1, 4.85 + .196 + .025, -1, .98)
    k.cyl(-1, 3.64, -1, .43, .16, navy)
    k.box(-.74, 3.43, -1, .24, .24, .64, navy)
    for (const i of [-1, 0, 1]) {
      const a = i * Math.PI / 3
      glass.box(-1 - .27 * Math.cos(a), 3.49, -1 + .27 * Math.sin(a),
        .18, .18, .2, milk, 0, 0, a)
    }
    light(-1.16, 3.39, -.68, 4.15, .78, .38, -1, .58)
    light(-1.16, 3.39, -1.32, 4.15, .62, -.26, -1, -.38)
  },

  teaTable(k, glass, light, halo) {
    // The existing pole passes through the centre of the diffuser.
    glass.gridStud(0, 4.59, 0, brass)
    halo(0, 4.59 + .196 + .025, 0, .98)
    k.cyl(0, 3.8, 0, .68, .14, navy)
    glass.cyl(0, 3.64, 0, .6, .19, milk)
    for (const s of sides) light(.54 * s, 3.53, 0, 3.32, .54, .45 * s, -1, 0)
  },

  chessTable(_k, glass, light) {
    for (const s of sides) {
      glass.box(s * 1.29, 1.61, 0, .42, .25, 3.02, navy)
      light(s * 1.29, 1.53, 0, 2, .46, 0, -1, 0)
    }
  },

  slide(_k, glass, _light, halo) {
    for (const s of sides) {
      // Wrap over the ladder end of each guard, preserving the coral top
      // by day. The tread-facing window remains clear of the chute.
      glass.box(s * 1.13, 3.24, -1.39, .42, .63, .47, 0xef5943)
      halo(s * 1.13, 3.24 + .63 + .025, -1.39, .9)
    }
  },

  seesaw(_k, glass, light) {
    for (const s of sides) {
      glass.box(0, .71, s * 1.3, .64, .15, .09, 0x159586)
      light(0, .78, s * 1.39, 1.12, .32, 0, -1, .25 * s)
    }
  },

  sandbox(k, glass, light) {
    for (const s of sides) for (const t of sides) {
      const angle = Math.atan2(s, t)
      k.box(2.47 * s, .88, 2.47 * t, .67, .09, .26, wood, 0, 0, angle)
      glass.box(2.45 * s, .62, 2.45 * t, .51, .24, .16,
        s === t ? 0x389bd8 : 0xef5943, 0, 0, angle)
      light(2.57 * s, .73, 2.57 * t, 1.48, .35, .71 * s, -.6, .71 * t)
    }
  },

  bikeRack(k, glass, light) {
    // Cylinders turn about their centre. Face forward along the bike's +X.
    const turn = -Math.PI / 2
    k.cyl(.77, 2.08 - .16, .15, .29, .32, 0xbacdda, .29, turn)
    glass.cyl(1.05, 2.08 - .15, .15, .23, .3, milk, .23, turn)
    light(1.28, 2.08, .15, 3.28, .68, 1, -.83, 0)
  },
}
