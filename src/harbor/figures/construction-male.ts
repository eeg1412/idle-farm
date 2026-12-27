import { boot, disc, face, hand, sides, type Figure } from './parts'

export default function build({ body, head, arm, leg }: Figure) {
  const skin = 0xdd9f78
  const hair = 0x5c3626, hairDark = 0x3f2318, hairLight = 0x7a4b36, whiteStreak = 0xf4eee6
  const pink = 0xd96c82, pinkDark = 0xb54e66, pinkLight = 0xf08fa3
  const shirt = 0xf7efe4, shirtShade = 0xe0d4c4
  const denim = 0x2c435c, denimDark = 0x1f3044, denimLight = 0x3f5b7a
  const gold = 0xf0bd4f, goldDark = 0xc58d2d
  const bunny = 0xfff5e8, bunnyPink = 0xe8809b, bunnyPinkDark = 0xc45e79, bunnyEye = 0x5c3b2e
  const timber = 0x9c6538, timberEnd = 0xd49c62, timberDark = 0x6f4422
  const leather = 0x5d3726, sole = 0x2d1b15

  face(head, skin)

  // Short trimmed beard along the jawline and chin on head.features.
  const features = head.features
  features.flat(0, 2.005, .528, .44, .12, .058, hairDark)
  features.flat(0, 2.09, .542, .28, .05, .042, hair)
  for (const s of sides) {
    features.flat(s * .335, 2.04, .43, .24, .16, .06, hairDark, s * .2, 0, s * .68)
    features.flat(s * .485, 2.13, .22, .12, .22, .24, hairDark, 0, 0, s * .25)
  }

  // Fluffy tousled brown short hair with signature white streak at the right forehead.
  head.cyl(0, 2.71, -.02, .62, .32, hair, .51)
  head.box(0, 2.18, -.38, .86, .64, .38, hairDark)
  head.box(0, 2.86, .04, .76, .24, .76, hairLight, -.08, -.08)
  for (const s of sides) {
    head.box(s * .49, 2.48, -.08, .24, .46, .56, hair, -s * .16)
    head.box(s * .54, 2.66, .06, .2, .28, .42, hairLight, -s * .36, .1)
    head.box(s * .44, 2.42, .28, .16, .34, .2, hairDark, s * .14, 0, s * .44)
  }
  // Spiky crown tufts and parted bangs.
  head.box(-.16, 2.88, .22, .28, .22, .38, hairLight, .34, -.16)
  head.box(.18, 2.88, .18, .3, .22, .42, hair, -.32, -.14)
  head.box(.14, 2.62, .49, .24, .26, .16, hair, -.28, -.12, .22)
  head.box(.32, 2.6, .42, .18, .24, .16, hairLight, -.44, 0, .42)
  // Signature white forelock streak on his right temple (x < 0).
  head.box(-.2, 2.64, .48, .22, .24, .16, whiteStreak, .42, -.14, -.24)
  head.box(-.36, 2.54, .41, .16, .24, .15, whiteStreak, .52, -.08, -.42)

  // Sturdy build: rolled-sleeve white shirt under dark blue denim overalls.
  body.box(0, .86, 0, 1.04, 1.02, .68, shirt)
  body.box(0, .86, 0, 1.05, .44, .7, denim)
  body.box(0, 1.24, .32, .74, .42, .08, denim)
  body.box(0, 1.24, -.32, .84, .56, .08, denimDark)
  // Open shirt collar showing a hint of tanned chest.
  body.flat(0, 1.68, .345, .26, .22, .05, skin)
  for (const s of sides) {
    body.flat(s * .17, 1.78, .36, .24, .12, .055, shirt, s * .34)
    // Denim overall straps with gold buckles.
    body.box(s * .33, 1.54, 0, .15, .36, .74, denimDark)
    body.box(s * .33, 1.62, .365, .18, .13, .05, gold)
    body.flat(s * .33, 1.645, .392, .11, .07, .022, denimDark)
  }
  // Gold compass-star clasp on his right overall strap (x < 0).
  disc(body, -.33, 1.52, .405, .105, gold, .04)
  disc(body, -.33, 1.52, .428, .072, goldDark, .02)
  body.flat(-.33, 1.508, .44, .15, .024, .016, gold)
  body.flat(-.33, 1.445, .44, .024, .15, .016, gold)

  // Pink neckerchief tied around the collar with two triangular tails.
  body.cyl(0, 1.83, 0, .385, .12, pink)
  body.box(0, 1.76, -.12, .78, .12, .56, pinkDark)
  body.box(0, 1.71, .395, .17, .14, .09, pink)
  body.flat(-.1, 1.52, .39, .14, .24, .045, pinkLight, .34)
  body.flat(.11, 1.54, .39, .13, .22, .045, pink, -.32)

  // Denim bib chest pocket with rivets and tiny pink heart stitching.
  body.box(.12, 1.02, .38, .44, .34, .07, denimLight)
  body.flat(.12, 1.334, .42, .45, .032, .022, denimDark)
  disc(body, -.06, 1.32, .425, .024, gold, .02)
  disc(body, .3, 1.32, .425, .024, gold, .02)
  disc(body, .16, 1.12, .425, .036, bunnyPink, .016)

  // Cute white plush bunny peeking out of the chest pocket with a pink bow.
  const bx = .15, bz = .435
  body.box(bx, 1.24, bz, .22, .16, .12, bunny)
  body.box(bx, 1.36, bz + .01, .24, .2, .15, bunny)
  // Tall bunny ears with soft pink inner lining.
  for (const s of sides) {
    body.box(bx + s * .07, 1.54, bz + .01, .075, .21, .065, bunny, -s * .14)
    body.flat(bx + s * .07, 1.56, bz + .046, .04, .14, .016, bunnyPink, -s * .14)
    // Tiny stitched bunny eyes.
    disc(body, bx + s * .055, 1.45, bz + .088, .018, bunnyEye, .014)
  }
  // Bunny's pink neck bow and little paw resting on the pocket rim.
  body.flat(bx - .055, 1.32, bz + .088, .1, .065, .03, bunnyPink, .28)
  body.flat(bx + .055, 1.32, bz + .088, .1, .065, .03, bunnyPink, -.28)
  disc(body, bx, 1.35, bz + .105, .032, bunnyPinkDark, .026)
  body.box(bx + .11, 1.29, bz + .05, .085, .085, .08, bunny)

  // Heavy wooden timber beam carried over his left shoulder (x > 0), angled cleanly clear of the head.
  const tx = .8, ty = 1.9, tz = .04
  body.box(tx, ty, tz, .3, .3, 2.08, timber, 0, -.12, .16)
  body.box(tx, ty + .03, tz, .312, .045, 2.06, timberDark, 0, -.12, .16)
  body.box(tx, ty + .22, tz, .312, .04, 2.06, timberDark, 0, -.12, .16)
  // Bright wood-grain end caps on front and rear of the beam.
  body.flat(tx + .165, ty + .145, tz + 1.02, .26, .26, .03, timberEnd, 0, -.12, .16)
  body.flat(tx - .165, ty - .105, tz - 1.02, .26, .26, .03, timberEnd, 0, -.12, .16)

  for (const s of sides) {
    const sleeve = arm(s), trouser = leg(s), x = s * .69
    // Muscular rolled-up white shirt sleeves and bare tanned forearms.
    sleeve.box(x, 1.5, 0, .38, .4, .52, shirt)
    sleeve.box(x, 1.43, 0, .4, .1, .54, shirtShade)
    sleeve.box(x, 1.18, 0, .31, .28, .42, skin)
    hand(sleeve, s, skin)

    // Dark blue denim overall legs with rolled cuffs and heavy leather work boots.
    trouser.box(s * .25, .26, 0, .475, .66, .58, denim)
    trouser.box(s * .25, .25, 0, .49, .09, .595, denimLight)
    boot(trouser, s, leather, sole)
    trouser.flat(s * .25, .235, .295, .18, .04, .03, gold)
  }
}
