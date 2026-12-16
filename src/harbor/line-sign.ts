import { Kit } from './bricks'
import { signLamp } from './line-light'
import { type Line, cream, gold, ink, leaf, oak, red, wood } from './line-parts'

export function lineSign(line: Line, kind: 'C' | 'L' | 'F' | 'M' | 'I' | 'P',
  x: number, y: number, z: number, paint?: number) {
  const k = line.base
  const upright = kind === 'M' || kind === 'I' || kind === 'P'
  const tilt = upright ? 0 : -.28
  const sin = Math.sin(tilt), cos = Math.cos(tilt)
  const frame = { C: wood, L: red, F: 0x207890, M: 0x677281, I: paint, P: paint }[kind]
  if (frame === undefined) throw new Error('Missing machine sign paint')

  // The 2×1 shoe holds the lower edge of the board. Measure trim
  // from the board centre along its local up and outward axes.
  k.tile(x, y, z, 2, 1, kind === 'C' || kind === 'L' ? wood : ink, .26)
  const cy = y + 1.09
  function trim(dx: number, up: number, out: number,
    w: number, h: number, d: number, color: number, roll = 0, target = k) {
    target.box(x + dx, cy + up * cos - out * sin - h / 2, z + up * sin + out * cos,
      w, h, d, color, roll, tilt)
  }
  trim(0, 0, 0, 1.84, 1.82, .26, frame)

  // Mirror the complete fittings around the crest. Both lenses batch together.
  const face = new Kit(), glass = new Kit()
  const socket = { C: wood, L: cream, F: cream, M: ink, I: ink, P: ink }[kind]
  const shade = kind === 'C' ? leaf : kind === 'M' ? gold : frame
  // Keep the lenses above the print in the elevated view of upright signs.
  const inset = upright ? .04 : 0
  for (const dx of [-.62, .62]) {
    trim(dx, .95, .16, .2, .24, .2, socket)
    trim(dx, 1.1, .24 - inset, .44, .09, .34, shade)
    trim(dx, 1, .32 - inset, .33, .15, .16, 0xffebbc, 0, glass)
  }
  trim(0, 0, .15, 1.56, 1.56, .06, cream, 0, face)
  signLamp(line.root, face, glass)
  // The cream inset ends at .18. Lift the print along the same normal.
  line.signIcon(x, cy - .2 * sin, z + .2 * cos, 1.52, tilt)

  if (kind === 'C') {
    for (const s of [-1, 1]) trim(s * .86, 0, .08, .14, 1.7, .19, oak)
    trim(0, .91, 0, 1.96, .2, .4, leaf)
  } else if (kind === 'L') {
    trim(0, .93, 0, 1.12, .22, .24, red)
    for (const s of [-1, 1]) {
      trim(s * .86, 0, .11, .11, 1.72, .12, cream)
      trim(s * .47, .985, 0, .98, .14, .36, cream, -s * .2)
    }
  } else if (kind === 'F') {
    for (const s of [-1, 1]) {
      trim(s * .87, 0, 0, .17, 1.68, .34, cream)
      for (const t of [-1, 1]) trim(s * .87, t * .49, 0, .21, .34, .38, 0xff691a)
    }
  } else if (kind === 'M') {
    trim(0, .91, 0, 1.96, .24, .34, gold)
    for (let i = -2; i <= 2; i++) trim(i * .36, .91, .17, .16, .2, .05, ink, -.32)
  } else if (kind === 'I') {
    // Six teeth and a steel axle, parallel to the face of the mill.
    for (let i = 0; i < 3; i++) trim(0, .99, 0, .38, .1, .32, gold, i * Math.PI / 3)
    k.cyl(x, cy + .99 * cos - .17 * sin - .04, z + .99 * sin + .17 * cos,
      .105, .08, ink, .105, 0, Math.PI / 2 + tilt)
  } else {
    for (const s of [-1, 1]) trim(s * .88, 0, 0, .14, 1.78, .32, 0xd0e4ea)
    trim(0, .9, 0, 1.96, .21, .36, frame)
    trim(0, .94, .08, .53, .27, .26, gold)
  }
}
