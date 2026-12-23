import { boot, disc, face, hand, sides, type Figure } from './parts'

export default function build({ body, head, arm, leg }: Figure) {
  const skin = 0xffd1b8
  const navyHair = 0x222c44, navyShade = 0x182034, navyLight = 0x324060
  const teal = 0x32b59a, tealLight = 0x58d4b8
  const white = 0xfffaf2, band = 0xe3dcd2
  const gold = 0xefb948, goldDark = 0xc88d2c, gem = 0x35c9b0
  const cloak = 0xe0a23b, cloakLight = 0xf2bc54, cloakLining = 0x253052
  const charcoal = 0x2a2b35, charcoalDark = 0x1e1f28, shirt = 0xf7f2eb
  const leather = 0x6e3f2c, sole = 0x2d1d1a
  const wood = 0x6f442c, woodLight = 0x8b593c, woodDark = 0x4f2e1d

  face(head, skin)

  // Left-eye white eyepatch with gold four-point star and thin white strap
  // placed on head.features so it remains visible under the rain hood.
  const features = head.features
  disc(features, .202, 2.412, .556, .142, white, .042)
  features.flat(.202, 2.398, .582, .145, .028, .016, gold)
  features.flat(.202, 2.34, .582, .028, .145, .016, gold)
  disc(features, .202, 2.412, .586, .034, goldDark, .014)
  // Strap crossing diagonally across the cheek and around the left temple.
  features.flat(.01, 2.315, .555, .28, .024, .018, band, .42)
  features.flat(-.24, 2.255, .495, .26, .024, .018, band, .22, 0, -.52)
  features.flat(.405, 2.435, .36, .026, .026, .34, band, 0, -.12, -.45)

  // Dark navy bob haircut with fluffy tousled layers and teal-green tips.
  head.cyl(0, 2.66, -.02, .61, .35, navyHair, .49)
  head.box(0, 2.1, -.37, .88, .62, .35, navyShade)
  head.box(0, 2.52, -.42, .86, .34, .28, navyHair, 0, .14)
  // Tousled bangs parting over the right eye and framing the eyepatch.
  head.box(-.2, 2.6, .47, .26, .36, .17, navyHair, .34, -.18, -.28)
  head.box(-.02, 2.56, .515, .2, .36, .15, navyLight, -.14, -.2)
  head.box(.18, 2.62, .47, .24, .34, .165, navyHair, -.36, -.16, .26)
  head.box(.34, 2.52, .4, .18, .34, .16, navyShade, -.48, -.12, .42)
  for (const s of sides) {
    // Tousled ear-length side locks flaring slightly outward.
    head.box(s * .505, 2.34, .18, .21, .48, .28, navyHair, s * .22, -.12, s * .42)
    head.box(s * .55, 2.24, -.12, .23, .54, .38, navyShade, -s * .16)
    head.box(s * .58, 2.42, -.02, .16, .26, .24, navyLight, -s * .42)
    // Teal-green dyed hair tips peeking at the lower bob edge.
    head.box(s * .53, 1.98, .12, .19, .24, .22, teal, -s * .34, 0, s * .32)
    head.box(s * .48, 1.96, -.22, .22, .22, .28, tealLight, -s * .28)
  }
  head.box(0, 1.95, -.38, .72, .19, .24, teal, 0, .18)

  // Signature curved ahoge rising from the crown.
  head.box(.04, 2.94, -.02, .11, .24, .11, navyHair, -.42)
  head.box(.11, 3.12, -.02, .1, .22, .1, navyLight, .58)
  head.box(-.03, 3.24, -.02, .26, .09, .09, navyHair, .26)
  head.box(-.18, 3.16, -.02, .14, .12, .085, navyLight, -.68)

  // Gold set-square & compass hair ornament on the right side (x < 0).
  head.flat(-.44, 2.66, .34, .055, .36, .04, gold, .24, 0, -.42)
  head.flat(-.34, 2.74, .38, .3, .055, .04, gold, .56, 0, -.42)
  head.flat(-.47, 2.58, .32, .28, .05, .038, goldDark, -.48, 0, -.42)
  head.flat(-.56, 2.68, .25, .048, .38, .04, gold, -.26, 0, -.42)
  disc(head, -.49, 2.98, .31, .078, gold, .045)
  disc(head, -.49, 2.98, .338, .04, gem, .022)
  // Small gold diamond earring on the right ear.
  head.flat(-.59, 2.08, .02, .075, .13, .05, gold, .78)

  // Black double-breasted work tunic with white shirt collar and brown crossbody strap.
  body.box(0, .86, 0, .96, 1.0, .64, charcoal)
  body.cyl(0, 1.84, 0, .33, .1, charcoalDark)
  body.flat(0, 1.04, .335, .04, .74, .025, charcoalDark)
  for (const y of [1.06, 1.24, 1.42]) {
    for (const s of sides) disc(body, s * .14, y, .342, .032, gold, .022)
  }
  // Brown leather crossbody strap with gold buckle.
  body.flat(0, 1.18, .348, .86, .1, .038, leather, .68)
  body.flat(.14, 1.32, .372, .14, .12, .032, gold, .68)
  body.flat(.14, 1.32, .388, .08, .07, .018, leather, .68)
  body.box(0, .86, 0, .98, .1, .67, leather)
  body.flat(0, .86, .35, .15, .1, .032, gold)

  // Golden hooded cloak with dark navy lining and star compass brooch at the chest.
  body.box(0, 1.44, -.04, 1.08, .42, .74, cloak)
  body.box(0, 1.72, -.42, .82, .26, .24, cloakLight, 0, .24)
  body.box(0, .92, -.37, 1.06, .62, .12, cloak)
  body.box(0, .94, -.31, 1.0, .58, .06, cloakLining)
  body.flat(0, .92, -.435, 1.06, .06, .028, cloakLight)
  for (const s of sides) {
    body.box(s * .33, 1.4, .34, .34, .44, .1, cloak, -s * .22)
    body.flat(s * .22, 1.4, .388, .07, .42, .03, cloakLining, -s * .22)
    body.flat(s * .32, 1.36, .395, .32, .05, .028, cloakLight, -s * .22)
  }
  // Chest compass-star brooch.
  disc(body, 0, 1.66, .42, .11, gold, .048)
  disc(body, 0, 1.66, .448, .085, goldDark, .024)
  body.flat(0, 1.648, .462, .14, .026, .016, gold)
  body.flat(0, 1.59, .462, .026, .14, .016, gold)
  disc(body, 0, 1.66, .47, .044, gem, .02)

  for (const s of sides) {
    const sleeve = arm(s), trouser = leg(s), x = s * .665
    // Rolled-up puffed white shirt sleeves with gold cuff button.
    sleeve.box(x, 1.46, 0, .38, .42, .5, shirt)
    sleeve.box(x, 1.39, 0, .4, .11, .52, band)
    disc(sleeve, x + s * .205, 1.445, .04, .034, gold, .024)
    sleeve.box(x, 1.2, 0, .28, .22, .38, skin)
    // Left forearm wrapped in white bandages (s === 1).
    if (s === 1) {
      sleeve.box(x, 1.21, 0, .3, .17, .4, white)
      sleeve.flat(x, 1.27, 0, .308, .024, .408, band, .18)
      sleeve.flat(x, 1.33, 0, .308, .024, .408, band, -.18)
    }
    hand(sleeve, s, skin)

    // Charcoal work shorts/trousers and sturdy brown leather boots.
    trouser.box(s * .25, .26, 0, .46, .66, .565, charcoalDark)
    boot(trouser, s, leather, sole)
    trouser.box(s * .25, .23, 0, .475, .12, .585, charcoal)
    trouser.flat(s * .25, .27, .298, .14, .07, .03, gold)
  }

  // Oversized wooden engineering mallet held in the right hand (arm(-1)).
  const rightArm = arm(-1)
  const mx = -.696
  // Mallet handle passing through the right grip, angled forward and up.
  rightArm.cyl(mx, .98, .42, .072, .86, wood, .068, 0, .82)
  rightArm.cyl(mx, .86, .1, .092, .09, gold, .092, 0, .82)
  rightArm.cyl(mx, 1.46, .62, .105, .08, gold, .105, 0, .82)
  // Heavy wooden mallet head with twin gold bands and teal gem emblem.
  rightArm.box(mx, 1.46, .74, .64, .38, .38, wood, 0, .82)
  rightArm.box(mx, 1.48, .75, .66, .34, .34, woodLight, 0, .82)
  for (const s of sides) {
    rightArm.box(mx + s * .2, 1.45, .74, .075, .41, .41, gold, 0, .82)
    rightArm.box(mx + s * .335, 1.5, .74, .035, .3, .3, woodDark, 0, .82)
  }
  // Top gold boss and front star-gem crest on the mallet head.
  rightArm.cyl(mx, 1.76, .89, .085, .055, gold, .085, 0, .82)
  rightArm.flat(mx, 1.55, .94, .18, .055, .035, gold, 0, .82)
  rightArm.flat(mx, 1.49, .94, .055, .18, .035, gold, 0, .82)
  disc(rightArm, mx, 1.58, .965, .052, gem, .028)
}
