import { boot, disc, face, hand, sides, type Figure } from './parts'

export default function build({ body, head, arm, leg }: Figure) {
  const skin = 0xf5ceb0
  const hairBase = 0xb8c0c8, hair = 0xdbe0e4, hairLight = 0xeef2f5
  const streak = 0x1f7a4f
  const cream = 0xf7efe0, creamShade = 0xe5d8c2
  const burgundy = 0x6b1824, burgundyDark = 0x4c1019
  const vest = 0x165a3d, vestDark = 0x0f402b
  const gold = 0xe8b948, bronze = 0xc8963e
  const dark = 0x26252b, darkDeep = 0x1a191e, glove = 0x2d2a2e
  const leather = 0x2b2424, sole = 0x181518
  face(head, skin)

  // Gold monocle on the right eye (x < 0) with delicate draping chain.
  const monocleX = -.202
  for (let i = 0; i < 10; i++) {
    const t = i * 2 * Math.PI / 10
    head.features.flat(
      monocleX + .158 * Math.cos(t),
      2.391 + .148 * Math.sin(t),
      .574,
      .106,
      .028,
      .034,
      gold,
      t + Math.PI / 2,
    )
  }
  head.features.flat(-.355, 2.35, .55, .036, .036, .036, gold)
  head.features.flat(-.352, 2.18, .515, .024, .31, .024, gold, .08)
  // Small emerald stud earring on the right ear.
  disc(head.features, -.58, 2.18, .04, .034, streak, .026)

  // Platinum-silver parted short hair with emerald highlight streak and gold hairclip.
  head.box(0, 2.15, -.365, .8, .66, .43, hairBase)
  head.cyl(0, 2.74, -.015, .605, .29, hair, .495)
  for (const s of sides) {
    head.box(s * .37, 2.29, -.275, .36, .62, .46, hair, s * .15, .14, s * .44)
    head.box(s * .518, 2.48, .015, .215, .42, .56, hairBase, -s * .21, .28)
    head.box(s * .498, 2.64, -.02, .265, .26, .72, hair, -s * .22, .24, -s * .15)
    head.box(s * .472, 2.38, .25, .12, .34, .16, hairBase, -s * .18, .18, s * .38)
  }
  head.box(-.11, 2.86, .09, .54, .27, .88, hairLight, .2, -.08, .22)
  head.box(-.36, 2.71, .34, .44, .24, .44, hair, .42, -.04, -.46)
  head.box(.27, 2.83, .14, .4, .23, .8, hair, -.3, -.1, -.16)
  head.box(.36, 2.66, .39, .24, .34, .25, hairLight, .36, .06, .36)
  // Emerald-green highlight lock sweeping down the right forehead bang.
  head.flat(-.18, 2.77, .43, .085, .38, .12, streak, .32, -.12, -.18)
  head.flat(-.26, 2.57, .47, .072, .26, .09, streak, .16, -.16, -.12)
  // Small gold hairclip pinned on the left temple.
  head.flat(.36, 2.68, .48, .16, .036, .042, gold, .34, -.08, .28)

  // Deep burgundy cape-style swallowtail coat over dark emerald vest and cream cravat shirt.
  body.box(0, .86, 0, .96, 1.02, .64, burgundy)
  body.box(0, 1.08, -.03, 1.02, .79, .69, burgundy)
  // Rear swallowtail coat panel with gold lower trim.
  body.box(0, .74, -.29, 1.0, .46, .18, burgundyDark)
  body.flat(0, .72, -.385, 1.02, .055, .03, gold)
  // High upturned burgundy collar with gold trim framing the neck.
  body.box(0, 1.82, -.22, .78, .26, .28, burgundy)
  body.flat(0, 1.94, -.22, .81, .042, .305, gold)
  body.cyl(0, 1.855, 0, .335, .125, cream)

  // Dark emerald waistcoat front panel with V-neck and cream ruffled cravat.
  body.flat(0, 1.02, .315, .64, .82, .085, vest)
  body.flat(0, 1.56, .322, .34, .326, .085, cream)
  // Layered cream cravat/jabot at center chest.
  body.flat(0, 1.72, .388, .17, .12, .062, cream)
  body.flat(0, 1.56, .395, .21, .22, .068, cream)
  body.flat(0, 1.48, .418, .14, .18, .034, creamShade)

  // Open burgundy coat fronts with gold trim, frog clasps, and shoulder epaulets.
  for (const s of sides) {
    body.flat(s * .14, 1.795, .365, .22, .09, .058, cream, s * .34)
    body.flat(s * .23, 1.61, .35625, .125, .31, .0525, vestDark, -s * .28)
    // Coat front lapel & gold vertical border.
    body.flat(s * .355, 1.04, .346, .16, .86, .062, burgundy)
    body.flat(s * .285, 1.04, .372, .038, .86, .032, gold)
    // Gold coat buttons / clasps.
    for (const y of [1.22, 1.38, 1.54]) {
      body.flat(s * .39, y, .382, .11, .032, .026, gold)
    }
    // Gold epaulets with fringe on both shoulders.
    body.box(s * .51, 1.74, -.01, .26, .085, .44, gold, -s * .14)
    body.flat(s * .59, 1.66, -.01, .075, .14, .42, bronze, -s * .1)
  }

  // Gold vest buttons, pocket-watch chain across lower-left vest, and dark waist belt.
  for (const y of [1.0, 1.15, 1.3]) disc(body, 0, y, .382, .032, gold, .03)
  body.flat(.18, 1.06, .388, .26, .028, .024, gold, -.24)
  body.box(0, .86, 0, .98, .105, .685, darkDeep)
  body.flat(0, .86, .355, .13, .088, .034, gold)

  for (const s of sides) {
    const sleeve = arm(s), trouser = leg(s), x = s * .665
    // Burgundy draped cape shoulder cap over cream shirt sleeves and dark gloves.
    sleeve.box(x, 1.58, -.03, .355, .24, .48, burgundy)
    sleeve.flat(x, 1.46, -.03, .362, .038, .488, gold)
    sleeve.box(x, 1.255, 0, .325, .48, .45, cream)
    sleeve.box(x, 1.175, 0, .335, .095, .465, creamShade)
    disc(sleeve, x + s * .17, 1.215, .06, .032, gold, .026)
    hand(sleeve, s, glove)

    // Dark charcoal trousers and polished dark leather boots.
    trouser.box(s * .25, .269, 0, .465, .651, .57, dark)
    boot(trouser, s, leather, sole)
    trouser.flat(s * .25, .25, .292, .16, .032, .03, sole)
  }

  // Antique bronze-gold pocket watch held in the left hand (s = +1).
  const leftArm = arm(1)
  disc(leftArm, .71, 1.07, .355, .132, bronze, .048)
  disc(leftArm, .71, 1.07, .382, .102, cream, .016)
  leftArm.flat(.71, 1.095, .395, .018, .065, .014, darkDeep)
  leftArm.flat(.735, 1.07, .395, .055, .018, .014, darkDeep)
  // Open hinged pocket-watch lid and top crown loop.
  disc(leftArm, .71, 1.245, .34, .112, gold, .026)
  leftArm.flat(.71, 1.195, .358, .042, .042, .03, bronze)
}
