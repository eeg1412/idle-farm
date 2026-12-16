import { boot, face, hand, sides, type Figure } from './parts'

export default function build({ body, head, arm, leg }: Figure) {
  const skin = 0xffcfb0, chestnut = 0x864e39, shade = 0x54312c, copper = 0xaf704d
  const vest = 0x323d5c, shirt = 0xefe1d6, canvas = 0xf5d9b7, blue = 0x566283
  const leather = 0x764635, dark = 0x452e2b, brass = 0xe4a456
  face(head, skin)

  // 蓬松的栗色短发，后颈收短，分缝两边的发束向外翻。
  head.cyl(0, 2.68, -.02, .627, .35, chestnut, .552)
  head.cyl(0, 2.99, -.04, .559, .16, chestnut, .32)
  head.box(0, 2.13, -.474, .68, .67, .26, shade)
  for (const s of sides) {
    head.box(s * .388, 2.225, -.379, .437, .65, .259, shade, s * .12, 0, -s * .78)
    head.box(s * .531, 2.46, -.065, .193, .52, .543, chestnut, -s * .27, .17)
    head.box(s * .476, 2.405, .252, .145, .47, .243, shade, -s * .17, .25, s * .48)
    head.box(s * .426, 2.775, -.286, .325, .207, .708, chestnut, -s * .34, .37, -s * .44)
    head.box(s * .548, 2.708, .105, .355, .137, .395, chestnut, s * .32, .19)
  }
  head.box(-.193, 3.008, .012, .625, .203, .631, chestnut, .235, .085, .24)
  head.box(-.349, 2.882, .373, .627, .182, .346, chestnut, .37, 0, .38)
  head.box(-.307, 2.823, .467, .45, .095, .192, copper, .46, 0, .37)
  head.box(-.543, 2.822, .304, .333, .105, .216, chestnut, -.24, 0, .43)
  head.box(.19, 3.027, .164, .342, .212, .611, chestnut, -.36, -.16, -.39)
  head.box(.396, 2.729, .393, .239, .519, .317, chestnut, .55, -.18, .48)
  head.box(.168, 2.664, .513, .205, .506, .201, chestnut, -.16, -.23)
  head.box(.091, 2.513, .574, .115, .293, .139, chestnut, -.56)
  head.box(.224, 2.901, .571, .078, .286, .103, copper, .32, -.29)

  // 深蓝工装马甲、翻领和黄铜扣皮背带。
  body.box(0, .854, 0, 1, .383, .65, 0x56403a)
  body.box(0, 1.205, 0, 1, .675, .66, vest)
  body.flat(0, 1.531, .331, .24, .341, .03, shirt)
  for (const s of sides) {
    body.box(s * .15, 1.696, .344, .135, .22, .064, shirt, -s * .57)
    body.box(s * .247, 1.718, .357, .11, .185, .058, blue, -s * .66)
    body.flat(s * .321, 1.44, .34, .094, .455, .055, leather, -s * .19)
    body.box(s * .36, 1.835, 0, .094, .063, .714, leather)
    body.flat(s * .31, 1.205, -.339, .095, .656, .041, leather, -s * .15)
    body.flat(s * .315, 1.588, .376, .149, .107, .036, brass, -s * .19)
    body.flat(s * .315, 1.611, .397, .086, .06, .018, dark, -s * .19)

    const sleeve = arm(s)
    sleeve.box(s * .665, 1.417, 0, .32, .463, .45, shirt)
    sleeve.box(s * .665, 1.203, 0, .277, .253, .379, skin)
    sleeve.box(s * .665, 1.364, 0, .366, .149, .496, 0xdbc1af)
    sleeve.box(s * .665, 1.442, 0, .374, .082, .502, shirt, s * .117)
    if (s === -1) sleeve.box(-.665, 1.222, 0, .302, .096, .41, leather)
    hand(sleeve, s, skin)

    const trouser = leg(s)
    trouser.box(s * .25, .307, 0, .465, .613, .57, 0x58403b)
    trouser.box(s * .25, .237, 0, .422, .176, .536, dark)
    trouser.box(s * .25, .361, 0, .48, .119, .612, 0xd8bfad)
    trouser.box(s * .25, .272, 0, .441, .071, .556, leather)
    trouser.flat(s * .363, .265, .288, .087, .087, .034, brass)
    boot(trouser, s, leather, 0x332324)
  }

  // 米色围裙，胸兜留空，右腰系结，下摆织入双蓝边。
  body.box(0, 1.179, .373, .57, .396, .092, canvas)
  body.flat(0, 1.291, .425, .317, .166, .035, 0xe3bf9d)
  body.flat(0, 1.421, .448, .332, .041, .022, leather)
  body.box(0, .698, .383, .942, .523, .105, canvas, 0, -.107)
  body.flat(0, .761, .461, .944, .042, .023, blue)
  body.flat(0, .723, .465, .944, .018, .023, blue)
  body.flat(-.146, .876, .447, .341, .233, .034, 0xe6c3a2, 0, -.107)
  body.box(0, 1.15, .052, 1.024, .113, .81, leather)
  body.flat(.032, 1.135, .467, .205, .146, .041, brass)
  body.flat(.032, 1.163, .491, .134, .089, .021, dark)
  body.box(.401, .947, .461, .119, .264, .095, canvas, -.39)
  body.box(.388, 1.15, .469, .14, .116, .125, 0xe6c3a2, .39)
}
