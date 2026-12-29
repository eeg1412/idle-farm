import type { Kit } from '../bricks'
import { boot, disc, face, hand, sides, type Figure } from './parts'

type Point = readonly [x: number, y: number, z: number]

// Tapered locks of hair joined end to end. The radii are those at the points.
function lock(k: Kit, points: readonly Point[], radii: readonly number[], color: number) {
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1], b = points[i]
    const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2]
    const length = Math.hypot(dx, dy, dz)
    k.cyl((a[0] + b[0]) / 2, (a[1] + b[1] - length) / 2, (a[2] + b[2]) / 2,
      radii[i - 1], length, color, radii[i], -Math.asin(dx / length), Math.atan2(dz, dy))
  }
}

export default function build({ body, head, arm, leg }: Figure) {
  const skin = 0xfac6a4
  const hair = 0x4a4568, shine = 0x68618a, shade = 0x302b45
  const vest = 0x2b4359, lapel = 0x39566e, seam = 0x1e3042
  const gold = 0xdca650, brightGold = 0xf4c468
  const linen = 0xfbeee2, fold = 0xe2cdbf, tie = 0x9c3640, knot = 0x7f2a35
  const belt = 0x694038, cloth = 0x4d464c, crease = 0x655c63
  const leather = 0x84433f, sole = 0x40282a

  face(head, skin)

  // Rounded crown and a nape that tapers in above the collar.
  head.cyl(0, 2.71, -.02, .608, .22, hair, .588)
  head.cyl(0, 2.92, -.02, .588, .13, hair, .45)
  head.cyl(0, 3.04, -.02, .456, .07, hair, .18)
  head.cyl(0, 2.22, -.085, .51, .54, hair, .566)
  head.cyl(0, 2.05, -.1, .47, .19, shade, .5)
  for (const s of sides) {
    // Ears stay clear below the swept sides.
    head.box(s * .505, 2.462, -.03, .17, .32, .5, hair, -s * .12)
    head.box(s * .47, 2.2, -.25, .18, .4, .26, shade, -s * .06)
    head.box(s * .505, 2.31, .15, .09, .24, .1, shade, s * .05, 0, s * .2)
    // Layered locks: roots inside the crown, ends lying on the nape. Angles are from the back.
    for (const [top, end, y, light] of [[.2, .14, 2.13, s < 0], [.56, .43, 2.18, s > 0], [.92, .74, 2.15, s < 0]] as const) {
      lock(head, [
        [s * .463 * Math.sin(top), 2.72, -.085 - .463 * Math.cos(top)],
        [s * .49 * Math.sin(end), y, -.085 - .49 * Math.cos(end)],
      ], [.075, .045], light ? shine : hair)
    }
  }

  // Parted on his right: a short side combed back and a long side swept across.
  head.box(-.35, 2.92, -.05, .32, .17, .66, hair, .38, .04, .1)
  head.box(.12, 2.96, -.05, .5, .18, .7, hair, -.24, .04, -.1)
  head.box(-.155, 3.05, -.05, .06, .1, .58, shade)
  head.box(.448, 2.76, -.04, .23, .27, .54, hair, -.42)
  lock(head, [[-.16, 2.9, .46], [-.31, 2.86, .44], [-.43, 2.76, .36], [-.52, 2.62, .26]], [.1, .11, .095, .045], shine)
  lock(head, [[-.17, 3, .3], [-.44, 2.88, .17]], [.1, .07], hair)
  lock(head, [[-.12, 2.99, .38], [.13, 2.96, .5], [.4, 2.76, .43], [.5, 2.52, .32]], [.1, .13, .13, .05], hair)
  lock(head, [[-.11, 2.92, .49], [.09, 2.82, .57], [.24, 2.68, .56], [.32, 2.53, .5]], [.09, .11, .09, .022], shine)
  lock(head, [[-.09, 2.86, .53], [-.01, 2.72, .6], [.03, 2.52, .585]], [.07, .07, .02], hair)
  lock(head, [[.44, 2.74, .38], [.51, 2.48, .32], [.47, 2.25, .34]], [.1, .08, .02], shine)

  // White shirt and dark trousers under a double-breasted waistcoat.
  body.box(0, .854, 0, 1, 1.02, .66, linen)
  body.box(0, .84, 0, 1.012, .15, .672, cloth)
  body.box(0, 1, 0, 1.03, .886, .7, vest)
  body.flat(0, .994, 0, 1.042, .024, .712, gold)
  body.flat(0, 1.46, .348, .33, .4, .05, linen)
  body.cyl(0, 1.85, 0, .345, .13, linen)
  for (const s of sides) {
    body.flat(s * .172, 1.375, .385, .16, .47, .07, lapel, -s * .44)
    body.flat(s * .172, 1.3675, .385, .194, .485, .05, gold, -s * .44)
    body.flat(s * .165, 1.81, .375, .24, .1, .12, linen, s * .42)
  }
  body.flat(0, 1.45, .384, .1, .38, .032, tie)
  body.box(0, 1.785, .4, .125, .105, .1, knot)
  body.flat(0, 1.6, .408, .13, .026, .03, brightGold)

  // Overlapping front with two points, six buttons and slim pocket welts.
  body.flat(.02, 1.02, .36, .37, .42, .034, lapel)
  body.flat(-.17, 1.02, .36, .022, .4, .048, gold)
  for (const s of sides) {
    body.flat(s * .165, .932, .36, .196, .196, .048, gold, Math.PI / 4)
    body.flat(s * .165, .95, .366, .168, .168, .048, lapel, Math.PI / 4)
    for (const y of [1.09, 1.215, 1.34]) disc(body, .02 + s * .1, y, .384, .036, brightGold, .036)
    body.flat(s * .325, 1.12, .358, .15, .028, .034, gold)
  }

  // Wheat-like gold vines, tall on his right and shorter on his left.
  const vine = (x: number, y: number, w: number, h: number, turn: number) =>
    body.flat(x, y - h / 2, .354, w, h, .024, gold, turn)
  vine(-.43, 1.08, .018, .14, -.25)
  vine(-.395, 1.215, .018, .16, -.2)
  vine(-.375, 1.355, .018, .14, -.05)
  for (const [x, y, turn] of [
    [-.455, 1.15, .8], [-.36, 1.2, -.8], [-.435, 1.25, .8], [-.335, 1.29, -.8], [-.415, 1.35, .8],
    [-.373, 1.47, 0], [-.425, 1.445, .55], [-.322, 1.445, -.55], [-.45, 1.4, 1], [-.32, 1.38, -1.05],
  ]) vine(x, y, .03, .085, turn)
  vine(.4, 1.34, .018, .22, .12)
  for (const [x, y, turn] of [
    [.375, 1.3, .8], [.44, 1.33, -.8], [.35, 1.385, .8], [.425, 1.41, -.8], [.385, 1.49, .1], [.435, 1.475, -.55],
  ]) vine(x, y, .028, .078, turn)

  // Cinch strap across the back.
  for (const s of sides) body.flat(s * .27, 1.02, -.35, .016, .84, .012, seam)
  body.flat(0, 1.14, -.355, .54, .06, .026, seam)
  body.flat(0, 1.125, -.362, .1, .09, .03, gold)
  body.flat(0, 1.147, -.37, .056, .046, .026, seam)

  // Belt, framed buckle and a ring with two keys at his right hip.
  body.box(0, .88, 0, 1.024, .092, .69, belt)
  for (const s of sides) {
    body.flat(s * .41, .868, .345, .04, .116, .018, cloth)
    body.flat(s * .3, .868, -.345, .04, .116, .018, cloth)
  }
  body.flat(0, .862, .36, .16, .126, .05, gold)
  body.flat(0, .89, .382, .1, .07, .018, belt)
  body.flat(.012, .918, .392, .1, .016, .014, gold)
  const ring = -.31
  body.box(ring, .85, .408, .05, .07, .16, belt)
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4
    body.flat(ring + .058 * Math.cos(a), .802 + .058 * Math.sin(a) - .026, .466, .022, .052, .03, brightGold, a)
  }
  for (const s of sides) {
    // Each key turns about the ring: bow, shaft and bit.
    const z = .466 + s * .008, turn = s * .24
    const at = (along: number, across: number): [number, number] => [
      ring + s * .018 + Math.sin(turn) * along + Math.cos(turn) * across,
      .735 - Math.cos(turn) * along + Math.sin(turn) * across,
    ]
    disc(body, ...at(0, 0), z, .034, brightGold, .028)
    const [sx, sy] = at(.07, 0), [bx, by] = at(.103, s * .022)
    body.flat(sx, sy - .05, z, .022, .1, .024, brightGold, turn)
    body.flat(bx, by - .015, z, .042, .03, .02, brightGold, turn)
  }

  for (const s of sides) {
    // Full shirt sleeve rolled up to the elbow.
    const sleeve = arm(s), x = s * .675
    sleeve.box(x, 1.42, 0, .345, .455, .49, linen)
    sleeve.flat(x, 1.53, 0, .355, .024, .5, fold, s * .1)
    sleeve.box(x, 1.375, 0, .39, .12, .54, linen)
    sleeve.box(x, 1.325, 0, .374, .06, .522, fold)
    sleeve.box(x, 1.17, 0, .28, .2, .37, skin)
    hand(sleeve, s, skin)

    // Creased trousers with turn-ups over laced brogues.
    const trouser = leg(s), t = s * .25
    trouser.box(t, .23, 0, .465, .69, .57, cloth)
    trouser.flat(t, .475, .285, .018, .41, .014, crease)
    trouser.flat(t, .32, .285, .018, .155, .014, crease)
    trouser.box(t, .23, 0, .49, .1, .592, crease)
    boot(trouser, s, leather, sole)
    trouser.box(t, .275, .315, .19, .055, .09, 0x9c5650)
    for (const z of [.312, .342]) trouser.flat(t, .322, z, .15, .018, .014, sole)
    trouser.flat(t, .293, .388, .34, .016, .014, sole)
    trouser.flat(t, .2, .417, .34, .016, .014, sole)
    for (const d of [-1, 0, 1]) disc(trouser, t + d * .08, .25, .417, .012, sole, .014)
  }
}
