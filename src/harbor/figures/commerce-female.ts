import { boot, disc, face, hand, sides, type Figure } from './parts'

export default function build({ body, head, arm, leg }: Figure) {
  const skin = 0xffceb0
  const sakura = 0xf08aa4, petal = 0xffb3c8, berry = 0xc95e7b
  const emerald = 0x10946e, jade = 0x1fb889
  const crimson = 0xb52436, wine = 0x821828, gold = 0xf4c44e
  const cream = 0xfff8eb, navy = 0x263854, leather = 0x6b3a2e, sole = 0x3b221d
  face(head, skin)

  // Wavy sakura-pink hair with soft side curls and sweeping bangs.
  head.cyl(0, 2.68, -.01, .605, .36, sakura, .475)
  head.cyl(0, 2.12, -.265, .44, .76, berry, .545)
  head.box(0, 2.02, -.39, .86, .58, .32, sakura, 0, .09)
  head.box(-.19, 2.64, .46, .27, .38, .185, sakura, -.44, -.24, -.32)
  head.box(.18, 2.66, .45, .25, .35, .18, petal, .42, -.22, .34)
  head.box(.01, 2.58, .51, .19, .38, .16, petal, -.18, -.2)
  for (const s of sides) {
    head.box(s * .485, 2.34, .265, .2, .56, .24, sakura, s * .17, -.19, s * .52)
    head.box(s * .535, 2.28, -.07, .22, .58, .39, berry, -s * .11)
    // Soft wavy locks cascading past the shoulders.
    head.cyl(s * .56, 2.18, -.16, .155, .36, sakura, .145, s * .22, .25)
    head.cyl(s * .58, 1.92, -.22, .16, .34, petal, .135, -s * .28, .35)
    head.cyl(s * .46, 1.88, -.35, .15, .32, berry, .125, s * .18, .28)
  }

  // Emerald hair bow perched neatly on the left crown with gold knot.
  head.flat(-.34, 2.94, .28, .26, .15, .09, emerald, .35, -.18, -.42)
  head.flat(-.14, 2.98, .32, .25, .14, .09, jade, -.28, -.16, -.36)
  disc(head, -.24, 2.96, .345, .068, gold, .055)
  head.flat(-.39, 2.79, .27, .085, .24, .05, emerald, .38, -.1, -.45)
  head.flat(-.26, 2.78, .31, .08, .21, .05, jade, -.12, -.12, -.38)

  // Crisp white blouse under crimson & gold short capelet merchant uniform.
  body.box(0, 1.24, 0, .96, .654, .64, cream)
  body.cyl(0, 1.84, 0, .34, .095, cream)
  body.cyl(0, 1.895, 0, .345, .048, emerald)
  // Short crimson shoulder capelet with gold hem and twin clasp buttons.
  body.box(0, 1.54, -.04, 1.08, .36, .74, crimson)
  body.flat(0, 1.49, -.04, 1.11, .065, .765, gold)
  body.box(0, 1.43, -.344, 1.02, .24, .12, wine)
  for (const s of sides) {
    body.box(s * .29, 1.54, .345, .34, .34, .085, crimson, s * .14)
    body.flat(s * .28, 1.49, .395, .35, .055, .035, gold, s * .14)
    disc(body, s * .18, 1.69, .41, .048, gold, .032)
  }
  // Emerald collar bow and gold crest brooch at the neckline.
  body.flat(0, 1.72, .385, .28, .09, .05, emerald)
  disc(body, 0, 1.73, .42, .065, gold, .036)
  disc(body, 0, 1.73, .445, .038, emerald, .022)

  // Waist belt, pleated merchant skirt hem and gold coin pouch.
  body.box(0, 1.13, 0, .99, .1, .68, wine)
  body.flat(0, 1.13, .355, .17, .12, .04, gold)
  body.flat(0, 1.15, .38, .1, .07, .024, wine)
  body.box(0, .86, 0, 1.04, .28, .72, crimson)
  body.flat(0, .845, 0, 1.055, .045, .735, gold)
  body.box(.31, .92, .365, .24, .18, .08, leather, .06)
  body.flat(.31, 1.03, .41, .255, .04, .025, gold, .06)

  for (const s of sides) {
    const sleeve = arm(s), trouser = leg(s), x = s * .665
    // Crisp white blouse sleeves with crimson & gold cuffs.
    sleeve.box(x, 1.54, 0, .355, .35, .48, cream)
    sleeve.box(x, 1.24, 0, .335, .31, .455, cream)
    sleeve.box(x, 1.18, 0, .345, .095, .47, crimson)
    sleeve.flat(x, 1.255, 0, .352, .032, .476, gold)
    hand(sleeve, s, skin)

    // Navy stockings/trousers and warm leather ankle boots with gold buckles.
    trouser.box(s * .25, .28, 0, .455, .64, .56, navy)
    boot(trouser, s, leather, sole)
    trouser.box(s * .25, .235, 0, .465, .11, .57, wine)
    trouser.flat(s * .25, .265, .29, .12, .085, .035, gold)
  }
}
