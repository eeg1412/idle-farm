import type { Kit } from '../bricks'
import { boot, disc, face, hand, sides, type Figure } from './parts'

type Point = readonly [x: number, y: number, z: number]

// A tapered lock of hair between two points, r wide at the root and tip at the end.
function lock(k: Kit, a: Point, b: Point, r: number, tip: number, color: number) {
  const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2]
  const length = Math.hypot(dx, dy, dz)
  k.cyl((a[0] + b[0]) / 2, (a[1] + b[1] - length) / 2, (a[2] + b[2]) / 2,
    r, length, color, tip, -Math.asin(dx / length), Math.atan2(dz, dy))
}

// Locks joined end to end. The radii are those at the points.
function curl(k: Kit, points: readonly Point[], radii: readonly number[], color: number) {
  for (let i = 1; i < points.length; i++) lock(k, points[i - 1], points[i], radii[i - 1], radii[i], color)
}

// Ribbon with a gold edge on all sides, placed by its centre.
function ribbon(k: Kit, [x, y, z]: Point, w: number, h: number, d: number, color: number, gold: number,
  rz = 0, rx = 0, ry = 0, edge = .02) {
  k.flat(x, y - h / 2, z, w, h, d, color, rz, rx, ry)
  k.flat(x, y - h / 2 - edge, z, w + edge * 2, h + edge * 2, d - .024, gold, rz, rx, ry)
}

// Gold leaves [across, up, turn] on a surface that faces ry.
function leaves(k: Kit, [x, y, z]: Point, ry: number, w: number, h: number, color: number,
  list: readonly Point[]) {
  for (const [u, v, turn] of list) {
    k.flat(x + u * Math.cos(ry), y + v - h / 2, z - u * Math.sin(ry), w, h, .024, color, turn, 0, ry)
  }
}

export default function build({ body, head, arm, leg }: Figure) {
  const skin = 0xffd6c6
  const hair = 0xb23a5b, shine = 0xcf5a78, shade = 0x822d49
  const wine = 0x742a42, corset = 0x86334c, frill = 0x64233a, bow = 0xa63a54
  const gold = 0xe8b45c, brightGold = 0xffd278, oldGold = 0xb8803a
  const ivory = 0xfff3e8, lace = 0xeed8ca, black = 0x352a3e, ink = 0x252433
  const tights = 0x5d3c56, leather = 0x93304e, sole = 0x4c2c40

  face(head, skin)
  // Little fang at the corner of the smile.
  head.features.flat(-.05, 2.154, .553, .028, .037, .026, 0xffffff)

  // Rounded crown and nape, combed up to the ponytail.
  head.cyl(0, 2.61, -.01, .612, .3, hair, .588)
  head.cyl(0, 2.9, -.01, .588, .14, hair, .47)
  head.cyl(0, 3.03, -.01, .476, .08, hair, .19)
  head.cyl(0, 2.1, -.1, .515, .58, hair, .56)
  head.cyl(0, 1.99, -.1, .485, .16, shade, .502)
  for (const s of sides) {
    head.box(.05 + s * .2, 2.96, -.04, .4, .165, .68, s < 0 ? shine : hair, -s * .33, .04, -s * .1)
    head.box(s * .43, 2.72, -.05, .2, .27, .46, hair, -s * .42, 0, -s * .08)
    // Combed back over the ears, which stay clear.
    head.box(s * .5, 2.462, -.03, .16, .3, .5, hair, -s * .1)
  }
  // Combed strands wrap the back of the head. They rise out of the hair and end inside the ponytail.
  // Angles are in radians from the back, towards her right.
  const back = (angle: number, y: number, r: number): Point => [-r * Math.sin(angle), y, -.1 - r * Math.cos(angle)]
  curl(head, [back(-.74, 2.3, .46), back(-.37, 2.42, .505), back(0, 2.55, .533), back(.37, 2.7, .545), back(.74, 2.9, .57)],
    [.02, .045, .068, .08, .09], shine)
  lock(head, back(.09, 2.15, .47), back(.7, 2.8, .58), .03, .09, shade)
  lock(head, back(1.26, 2.25, .47), back(.9, 2.9, .56), .03, .085, shine)

  // Parted fringe. Two strands cross below the parting and end between the eyes.
  head.box(-.21, 2.63, .485, .32, .39, .18, shine, -.46, -.22, -.32)
  head.box(.22, 2.64, .475, .29, .38, .175, hair, .44, -.22, .34)
  curl(head, [[.1, 2.96, .53], [.03, 2.7, .625], [-.045, 2.44, .6]], [.08, .085, .022], hair)
  curl(head, [[-.06, 2.94, .52], [.02, 2.74, .585], [.1, 2.53, .585]], [.06, .06, .022], shine)
  for (const s of sides) {
    head.box(s * .493, 2.46, .3, .22, .37, .26, hair, s * .06, 0, s * .55)
    curl(head, [[s * .27, 2.88, .43], [s * .4, 2.66, .44], [s * .375, 2.5, .43]], [.08, .075, .025], s < 0 ? hair : shine)
    // Long sidelocks frame the cheeks and turn out above the collar.
    curl(head, [[s * .47, 2.68, .37], [s * .505, 2.42, .35], [s * .455, 2.16, .37], [s * .52, 1.95, .38]],
      [.1, .11, .08, .025], s < 0 ? shine : hair)
    // Loose wisps behind the ears.
    curl(head, [[s * .47, 2.24, -.22], [s * .52, 2.06, -.25], [s * .44, 1.94, -.3]], [.09, .07, .025], shade)
  }

  // Gold leaves pinned over her right temple.
  const temple: Point = [-.543, 2.63, .447]
  leaves(head, temple, -.55, .026, .2, gold, [[-.012, 0, -.18]])
  leaves(head, temple, -.55, .046, .095, gold, [
    [.025, .125, -.3], [-.055, .085, .75], [.06, .04, -.95], [-.065, -.015, .85], [.03, -.055, -.9],
  ])

  // High ponytail on her right, falling in wide curls behind the shoulder.
  curl(head, [
    [-.32, 2.96, -.34], [-.5, 3.09, -.5], [-.69, 3.04, -.57], [-.83, 2.8, -.58], [-.77, 2.52, -.62],
    [-.9, 2.25, -.61], [-.76, 1.98, -.66], [-.83, 1.74, -.67], [-.66, 1.56, -.68],
  ], [.14, .19, .22, .21, .2, .19, .17, .12, .035], hair)
  curl(head, [
    [-.42, 3.1, -.42], [-.62, 3.16, -.5], [-.86, 3, -.5], [-.93, 2.72, -.49], [-.82, 2.44, -.49],
    [-.97, 2.18, -.53], [-.89, 1.95, -.56], [-.98, 1.82, -.6],
  ], [.08, .12, .13, .12, .13, .12, .09, .025], shine)
  curl(head, [
    [-.44, 2.96, -.52], [-.58, 2.7, -.69], [-.63, 2.38, -.74], [-.75, 2.08, -.76], [-.63, 1.82, -.75],
    [-.72, 1.62, -.74],
  ], [.12, .17, .16, .15, .11, .03], shade)
  // Turned-out ends along the outer side.
  curl(head, [[-.9, 2.84, -.58], [-1.04, 2.64, -.6], [-1.08, 2.76, -.6]], [.12, .075, .025], hair)
  curl(head, [[-.92, 2.28, -.6], [-1.06, 2.08, -.62], [-1.1, 2.2, -.62]], [.12, .075, .025], hair)

  // Black bow with gold edges at the root of the ponytail.
  ribbon(head, [-.3, 3.17, -.2], .32, .17, .11, black, gold, .36, 0, -.2)
  ribbon(head, [-.71, 3.02, -.2], .34, .21, .11, black, gold, .22, 0, -.35)
  ribbon(head, [-.79, 2.76, -.21], .13, .36, .07, black, gold, -.62, 0, -.35)
  ribbon(head, [-.65, 2.71, -.13], .12, .38, .07, black, gold, -.2, 0, -.35)
  head.box(-.5, 2.99, -.2, .14, .19, .2, black, .3, 0, -.3)

  // Wine bodice open over a pleated blouse with a tall frilled collar.
  body.box(0, .854, 0, 1, 1.026, .66, wine)
  body.box(0, 1.34, .29, .5, .5, .12, ivory)
  for (const s of sides) {
    for (const x of [.08, .165]) body.flat(s * x, 1.36, .35, .022, .46, .014, lace)
    body.flat(s * .255, 1.35, .341, .03, .5, .042, gold, -s * .07)
    body.flat(s * .335, 1.68, .335, .27, .17, .07, corset, s * .12)
    body.flat(s * .33, 1.64, .335, .3, .2, .05, gold, s * .12)
  }
  for (const y of [1.415, 1.49, 1.565]) disc(body, 0, y, .358, .022, gold, .03)
  body.cyl(0, 1.84, 0, .34, .12, ivory)
  body.cyl(0, 1.885, 0, .358, .038, black)
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6
    body.cyl(.335 * Math.sin(a), 1.926, .335 * Math.cos(a), .068, .06, i % 2 ? lace : ivory, .078)
  }

  // Collar bow with an oval keyhole locket.
  for (const s of sides) {
    body.box(s * .155, 1.665, .42, .23, .17, .09, bow, -s * .17)
    body.flat(s * .105, 1.44, .397, .13, .24, .05, corset, s * .36)
    body.flat(s * .147, 1.436, .397, .142, .025, .064, gold, s * .36)
    disc(body, 0, 1.752 + s * .022, .478, .092, gold, .06)
    disc(body, 0, 1.752 + s * .018, .492, .066, brightGold, .05)
  }
  disc(body, 0, 1.772, .505, .031, ink, .044)
  body.flat(0, 1.694, .505, .03, .075, .044, ink)

  // Corset with a double-breasted front that ends in two points.
  body.box(0, 1, 0, 1.02, .38, .69, corset)
  body.flat(0, 1.358, 0, 1.034, .028, .716, gold)
  body.flat(0, 1, 0, 1.034, .028, .706, gold)
  body.flat(0, 1.005, .37, .47, .372, .06, gold)
  body.flat(0, 1.005, .375, .43, .352, .07, wine)
  for (const s of sides) {
    body.flat(s * .114, .914, .37, .184, .184, .06, gold, Math.PI / 4)
    body.flat(s * .108, .934, .375, .156, .156, .07, wine, Math.PI / 4)
    for (const y of [1.05, 1.17, 1.29]) disc(body, s * .115, y, .418, .034, gold, .04)
  }
  for (const y of [1.05, 1.17, 1.29]) body.flat(0, y - .007, .41, .2, .014, .014, oldGold)

  // Layered skirt over a scalloped lace petticoat.
  body.box(0, .79, 0, 1.08, .215, .765, wine)
  body.flat(0, .806, 0, 1.094, .024, .779, gold)
  body.box(0, .735, 0, 1.112, .066, .796, frill)
  body.box(0, .69, 0, 1.132, .072, .816, lace)
  for (const end of sides) for (let i = 0; i < 6; i++) {
    const x = (i - 2.5) * .184
    disc(body, x, .722, end * .41, .054, ivory, .03)
    disc(body, x, .714, end * .427, .018, bow, .014)
  }
  for (const s of sides) body.flat(s * .225, .812, .386, .024, .19, .026, gold, s * .2)
  // Vines climb both skirt panels. The key hangs over the outer half of the right one.
  leaves(body, [.38, .9, .386], 0, .018, .1, gold, [[-.06, -.035, -1.1], [.03, .012, -.95], [.085, .055, -.3]])
  leaves(body, [.38, .9, .386], 0, .03, .062, gold, [
    [-.085, .002, .2], [-.03, -.062, -2], [-.01, .032, .25], [.045, -.03, -2], [.05, .066, .5], [.115, .02, -1.3],
  ])
  leaves(body, [-.285, .9, .386], 0, .018, .13, gold, [[0, 0, .08]])
  leaves(body, [-.285, .9, .386], 0, .028, .056, gold, [[-.028, -.03, .8], [.028, .005, -.8], [-.028, .045, .8], [.008, .08, -.2]])

  // Her large gold key on a short chain, in front of the right hip.
  const key = -.41
  body.box(key, .99, .395, .045, .055, .1, oldGold)
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4
    body.flat(key + .066 * Math.cos(a), .915 + .066 * Math.sin(a) - .029, .435, .032, .058, .04, brightGold, a)
  }
  body.flat(key, .828, .435, .08, .024, .05, brightGold)
  body.flat(key, .672, .435, .036, .19, .036, brightGold)
  body.flat(key + .042, .68, .435, .06, .032, .03, brightGold)
  body.flat(key + .035, .735, .435, .046, .028, .03, brightGold)

  // Waist bow and two long gold-edged tails, held clear of the legs.
  for (const s of sides) {
    ribbon(body, [s * .25, 1.1, -.45], .36, .23, .13, corset, gold, s * .2, 0, s * .12)
    body.flat(s * .2, 1.045, -.52, .2, .03, .022, frill, s * .2)
  }
  body.box(0, .985, -.45, .15, .22, .22, bow)
  ribbon(body, [-.2, .72, -.51], .2, .54, .05, corset, gold, -.34, .22)
  ribbon(body, [.15, .76, -.495], .19, .46, .05, wine, gold, .26, .2)

  for (const s of sides) {
    // Short puffed sleeve gathered into a frilled cuff.
    const sleeve = arm(s), x = s * .68
    sleeve.box(x, 1.7, 0, .36, .178, .5, ivory)
    sleeve.box(x, 1.46, 0, .42, .33, .59, ivory)
    sleeve.box(x, 1.4, 0, .35, .085, .49, lace)
    sleeve.box(x, 1.335, 0, .4, .08, .55, ivory)
    disc(sleeve, x, 1.43, .262, .03, gold, .04)
    sleeve.box(x, 1.17, 0, .26, .22, .352, skin)
    hand(sleeve, s, skin)

    // Violet tights in glossy strapped shoes. The instep stays open below the strap.
    const foot = leg(s), t = s * .25
    foot.box(t, .296, 0, .465, .624, .57, tights)
    boot(foot, s, leather, sole)
    foot.box(t, .24, .27, .3, .085, .15, tights)
    foot.box(t, .28, -.2, .499, .085, .2, leather)
    foot.flat(t, .35, 0, .485, .055, .592, leather)
    foot.flat(t + s * .1, .335, .3, .09, .085, .03, gold)
    foot.flat(t + s * .1, .36, .309, .046, .036, .026, leather)
    foot.flat(t - s * .09, .292, .385, .1, .016, .03, 0xc4627c)
  }
}
