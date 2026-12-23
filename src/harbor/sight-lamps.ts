import type { Fixture } from './decoration-light'

const sides = [-1, 1]
const ivory = 0xfff2d5, amber = 0xffc56a, slate = 0x586f81

export const sightLamps: Record<string, Fixture> = {
  fountain(k, glass, _light, halo) {
    // The dry plinth starts at the waterline (1.50). Extend its foot under
    // the water, between the four cardinal spills and the diagonal studs.
    k.cyl(0, 1.35, 0, 1.21, .07, ivory)
    k.cyl(0, 1.41, 0, .69, .1, ivory)
    for (const [x, z] of [[.85, .43], [-.43, .85], [-.85, -.43], [.43, -.85]]) {
      glass.cyl(x, 1.41, z, .23, .075, ivory)
      halo(x, 1.5, z, .68)
    }
  },

  pond(k, glass, light) {
    for (const s of sides) {
      // The granite brow shelters the slit on the water side of the bank.
      k.box(s * 1.455, .805, s * 1.9, .22, .055, .62, 0x7f929c)
      glass.box(s * 1.47, .69, s * 1.9, .16, .13, .51, ivory)
      light(s * 1.3, .83, s * 1.9, 3.36, .41, -s * .68, -.16, -s)
    }
  },

  rockery(k, glass, _light, halo) {
    // The slot between the tilted foreground rock and the planted ledge
    // opens onto the slate shelf at 1.383, just in front of the tall ridge.
    k.cyl(-.68, 1.37, 1.23, .157, .3, slate)
    glass.cyl(-.68, 1.65, 1.23, .14, .08, ivory)
    halo(-.68, 1.755, 1.23, .68)
    // On the rear shelf the gap between the two moss studs is one pitch.
    k.cyl(-.5, .64, -2, .18, .13, slate)
    glass.cyl(-.5, .75, -2, .14, .08, ivory)
    halo(-.5, .855, -2, .68)
    // The narrow exposed left shelf returns around the high ridge.
    k.cyl(-2.25, 1.37, -.66, .16, .13, slate)
    glass.cyl(-2.25, 1.48, -.66, .12, .07, ivory)
    halo(-2.25, 1.575, -.66, .68)
  },

  statue(k, glass, _light, halo) {
    for (const s of sides) for (const end of sides) {
      const x = s * 1.36, z = end * 1.38
      k.cyl(x, 1.51, z, .19, .048, 0xe9d4af)
      glass.cyl(x, 1.54, z, .14, .043, ivory)
      halo(x, 1.608, z, .68)
    }
  },

  windmill(_k, glass, light) {
    for (const s of sides) {
      glass.box(1.25 * s, 3.17, 0, .05, .73, .51, 0x99e5fa)
      light(1.49 * s, 3.31, .16, 4.36, .84, s * .37, -1, .42)
    }
  },

  lighthouse(_k, glass, light) {
    glass.cyl(0, 4.58, 0, .81, .89, 0xffbb27)
    // The solid lens would occlude a central source. Emit between the posts.
    for (const s of sides) {
      light(s * .87, 5.025, 0, 1.56, .38, s, -.68, 0)
      light(0, 5.025, s * .87, 1.56, .38, 0, -.68, s)
    }
  },

  waterwheel(_k, glass, _light, halo) {
    // Opposite ends of the fixed banks. The paddles extend to |z| = 1.07.
    for (const s of sides) {
      glass.gridStud(s * 2, 1.05, s * 2, 0x9fb2bb)
      halo(s * 2, 1.271, s * 2, .95)
    }
  },

  cascade(_k, glass, _light, halo) {
    // Both pairs of moss caps share the same lens and clearance.
    for (const s of sides) {
      for (const [y, z] of [[4.08 + s * .42, -2], [1.17, 1]]) {
        glass.gridStud(s * 2, y, z, 0x78bc38)
        halo(s * 2, y + .221, z, .95)
      }
    }
  },

  zenGarden(k, glass, light) {
    // Leave the stone to the left of the beam and skim the straight grooves.
    for (const s of sides) {
      const x = 2 + s * .11
      k.box(x, 1.05, -1 + s * .54, .65, .04, .22, 0x26844d)
      glass.box(x, .94, -1 + s * .52, .57, .13, .15, ivory)
      light(x, 1.19, -1 + s * .76, s > 0 ? 3.45 : 2.35, s > 0 ? .54 : .42, -.55, -.27, s)
    }
  },

  stonePagoda(_k, glass, _light, halo) {
    // The recessed amber panes and the gold finial glow without lighting the roof.
    glass.gridStud(0, 5.02, 0, 0xffbb27)
    halo(0, 5.241, 0, .95)
    for (const s of sides) {
      glass.box(s * 1.18, 1.425, 0, .12, .37, .25, amber)
      glass.box(0, 1.425, s * 1.18, .25, .37, .12, amber)
    }
  },

  anchor(k, glass, _light, halo) {
    for (const s of sides) for (const end of sides) {
      if (end < 0) k.gridStud(s, .69, end, 0x9fb2bb)
      glass.cyl(s, .87, end, .17, .055, ivory)
      halo(s, .95, end, .68)
    }
  },

  bellTower(_k, glass, light, halo) {
    for (const s of sides) {
      glass.gridStud(0, 5.73, s * 2, 0xffbb27)
      halo(0, 5.951, s * 2, .95)
      glass.cyl(s * .65, 3.91, s * .42, .16, .13, ivory)
      light(s * .72, 3.82, s * .63, 3.08, .72, -s * .16, -1, s * .21)
    }
  },

  sailboat(_k, glass, light) {
    // The three close portholes share one pool of light along each side.
    for (const s of sides) {
      for (const x of [-1, 0, 1]) {
        glass.cyl(x, 1.415, s * .55, .087, .05, ivory, .087, 0, Math.PI / 2)
      }
      light(0, 1.44, s * .64, 2.04, .56, 0, -.82, s)
    }
  },
}
