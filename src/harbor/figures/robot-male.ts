import { boot, disc, face, hand, sides, type Figure } from './parts'

export default function build({ body, head, arm, leg }: Figure) {
 const skin = 0xffd0b6, ivory = 0xf4e7d8
 const hairLight = 0xebe3e4, hairMain = 0xcfc5cc, hairDark = 0x9c929e
 const gunDark = 0x2c3239, darkNeck = 0x3b424a, teal = 0x3ae2c0
 const brass = 0xd99c38, brassBright = 0xdfa33a
 const shirt = 0xf2e3d3, shirtDark = 0xdecab7
 const suspender = 0x7d4b32, suspDark = 0x5c3522, belt = 0x6c412c
 const pouch = 0xcda072, pouchDark = 0xa3774c, shearGreen = 0x497d54
 const olive = 0x697548, olivePocket = 0x73804f, oliveLight = 0x84915d, oliveDark = 0x505b35
 const bootUpper = 0x8b5637, bootSole = 0x4f3020, bootCuff = 0xa46b46, lace = 0xe7b64c

 // 肉色头＋深枪灰机械颈柱（不生成肉色方耳，改由下方分别塑造右人耳与左耳麦）。
 face(head, skin, darkNeck, false)

 // 头部机械细节挂在 head.features，切换雨帽时依然可见。
 const feat = head.features
 // 机械喉部：3 道枪灰横肋与正面青绿指示光条。
 for (const y of [1.880, 1.924, 1.968]) {
  feat.box(0, y, .302, .220, .022, .048, gunDark)
  feat.flat(0, y + .003, .334, .130, .016, .032, teal)
 }
 // 右颈侧（-X）肉色护板与 3 颗竖排青绿状态灯点。
 feat.box(-.302, 1.872, .045, .052, .132, .145, skin)
 for (const y of [1.886, 1.926, 1.966]) {
  feat.flat(-.338, y, .055, .028, .022, .026, teal)
 }
 // 右耳（-X）保留自然人耳；左耳（+X）圆形黄铜青绿耳麦挂在 head，穿雨帽时随头发收起。
 feat.box(-.536, 2.24, -.005, .113, .208, .162, skin)
 head.cyl(.555, 2.24, .04, .145, .080, gunDark, .145, -Math.PI / 2)
 head.cyl(.598, 2.252, .04, .132, .056, brass, .122, -Math.PI / 2)
 head.cyl(.628, 2.258, .04, .088, .044, gunDark, .088, -Math.PI / 2)
 head.cyl(.652, 2.258, .04, .062, .044, teal, .054, -Math.PI / 2)
 // 左脸颊（+X）青绿指示圆点，切向贴合头面并避开五官印刷。
 feat.box(.323, 2.212, .453, .056, .056, .048, teal, 0, 0, .62)

 // 蓬松分束银灰短发：贴合发际线、开放式月牙顶发、顺势微扬侧发簇与露眉偏分刘海。
 head.cyl(0, 2.655, -.015, .612, .370, hairMain, .480)
 head.cyl(.010, 2.940, -.020, .460, .145, hairLight, .290)
 head.box(0, 2.140, -.375, .900, .680, .390, hairDark)
 head.box(0, 2.400, -.435, .840, .440, .300, hairMain)
 head.cyl(0, 2.040, -.545, .056, .320, hairDark, .158, 0, .30)
 for (const s of sides) {
  head.box(s * .475, 2.500, -.085, .245, .360, .530, hairMain, -s * .16)
  head.box(s * .285, 2.635, .410, .280, .170, .195, hairMain, -s * .22, -.12, s * .42)
  head.cyl(s * .495, 2.670, -.035, .155, .285, hairLight, .058, -s * .72, .08)
  head.cyl(s * .505, 2.515, -.165, .152, .270, hairMain, .056, -s * .86, -.22)
  head.cyl(s * .485, 2.230, -.260, .052, .340, hairDark, .148, s * .38, .28)
  head.cyl(s * .480, 2.460, .250, .048, .355, hairMain, .135, s * .24, .14)
  head.cyl(s * .255, 2.055, -.505, .052, .335, hairMain, .152, s * .28, .26)
  head.cyl(s * .355, 2.360, -.475, .054, .375, hairLight, .165, s * .44, .32)
  head.cyl(s * .210, 2.665, -.440, .054, .350, hairMain, .155, s * .30, .36)
  head.cyl(s * .355, 2.590, .390, .046, .365, hairMain, .135, s * .52, -.24)
 }
 // 额前偏分刘海（严封两侧发际线并保持在眉眼上方，中分细绺落于双眉之间）。
 head.cyl(-.190, 2.615, .455, .048, .405, hairLight, .150, -.92, -.22)
 head.cyl(.215, 2.615, .445, .048, .395, hairLight, .145, .88, -.22)
 head.cyl(.022, 2.575, .512, .034, .355, hairMain, .112, -.16, -.24)
 head.box(-.080, 2.855, .160, .350, .175, .520, hairLight, .24, .14, .18)
 head.box(.140, 2.850, .130, .330, .170, .500, hairMain, -.26, .12, -.18)
 // 头顶开放式月牙形前扬翘发与两侧软顶簇（无闭合环，总高约 3.31）。
 head.box(.055, 2.990, .020, .240, .185, .240, hairMain, .26, .10)
 head.cyl(-.070, 3.050, .065, .125, .250, hairLight, .058, .92, .16)
 head.cyl(-.215, 3.165, .090, .062, .195, hairLight, .024, 1.32, .14)
 head.cyl(.220, 2.950, -.055, .135, .210, hairLight, .052, -.72, -.14)
 head.cyl(-.245, 2.930, -.065, .135, .200, hairMain, .052, .74, -.12)

 // 躯干：橄榄绿高腰段＋米白工装衬衫。
 body.box(0, .854, 0, .990, .191, .650, olive)
 body.box(0, 1.045, 0, 1.000, .835, .660, shirt)
 // 敞开领口内露机械锁骨与微光点；立领翻折与后领围完整成环。
 body.box(0, 1.715, .340, .140, .165, .028, gunDark)
 body.flat(0, 1.765, .364, .032, .032, .024, teal)
 body.box(0, 1.855, -.295, .620, .075, .115, shirt)
 for (const s of sides) {
  body.box(s * .185, 1.720, .358, .185, .155, .072, shirt, -s * .42)
  body.box(s * .295, 1.855, -.020, .070, .075, .560, shirt)
 }
 // 正面门襟、3 颗黄铜纽扣与左胸（+X）贴袋。
 body.box(0, 1.045, .342, .105, .670, .028, shirtDark)
 for (const y of [1.60, 1.39, 1.18]) disc(body, 0, y, .368, .028, brassBright, .026)
 body.box(.142, 1.385, .342, .128, .145, .026, shirtDark)
 body.box(.142, 1.530, .346, .132, .036, .034, shirt)
 disc(body, .142, 1.546, .374, .019, brassBright, .024)

 // 暖棕皮背带：正面双条＋镂空黄铜调节扣＋Y 字双夹扣；背面 Y 型背带汇合至后腰。
 for (const s of sides) {
  const sx = s * .270
  body.box(sx, 1.115, .346, .096, .753, .040, suspender)
  body.box(sx, 1.868, 0, .100, .042, .732, suspender)
  // 黄铜矩形调节扣（四边实框避免与背带共面）。
  body.flat(sx, 1.622, .378, .136, .026, .030, brassBright)
  body.flat(sx, 1.540, .378, .136, .026, .030, brassBright)
  for (const d of sides) body.flat(sx + d * .056, 1.566, .378, .024, .056, .030, brassBright)
  // 下端黄铜 Y 字双夹扣固定于裤腰。
  body.flat(sx, 1.105, .386, .102, .032, .032, brassBright)
  for (const d of sides) {
   body.flat(sx + d * .034, 1.045, .372, .024, .060, .020, brassBright, d * .34)
   disc(body, sx + d * .048, 1.052, .404, .022, brassBright, .024)
  }
  // 背面 Y 字斜肩带。
  body.box(s * .145, 1.430, -.346, .095, .455, .036, suspender, -s * .48)
 }
 body.box(0, 1.045, -.346, .105, .375, .036, suspender)
 body.box(0, 1.380, -.372, .140, .110, .032, suspDark)
 disc(body, 0, 1.435, -.398, .024, brassBright, .024)
 body.flat(0, 1.045, -.376, .115, .052, .028, brassBright)

 // 深棕皮腰带、橄榄绿带袢与中央偏左（+X）镂空黄铜方扣。
 body.box(0, .920, 0, 1.045, .110, .705, belt)
 for (const x of [-.36, -.14, .36]) body.flat(x, .909, .366, .054, .132, .032, oliveDark)
 for (const x of [-.28, .28]) body.flat(x, .909, -.366, .054, .132, .032, oliveDark)
 body.flat(.075, 1.016, .377, .175, .026, .030, brassBright)
 body.flat(.075, .908, .377, .175, .026, .030, brassBright)
 for (const d of sides) body.flat(.075 + d * .074, .934, .377, .027, .082, .030, brassBright)
 body.flat(.048, .964, .377, .067, .022, .028, brassBright)

 // 左胯（+X）驼棕皮工具袋与露出的两只深绿园艺剪指环（贴合腰胯，避让摆臂与抬腿）。
 const px = .510, pz = .345
 body.box(px, .950, .358, .110, .085, .056, pouchDark)
 body.box(px, .745, pz, .185, .205, .084, pouch)
 body.box(px, .740, .406, .155, .105, .042, pouchDark)
 disc(body, px, .818, .439, .022, brassBright, .024)
 for (const d of sides) {
  const rx = px + d * .042
  body.box(rx, .939, .402, .068, .020, .030, shearGreen)
  body.box(rx, .851, .402, .068, .020, .030, shearGreen)
  for (const e of sides) body.box(rx + e * .024, .871, .402, .020, .068, .030, shearGreen)
 }

 // 双臂（对称空手）：卷起衬衫袖＋上翻袖扣袢、机械肘关节、象牙白前臂、机械腕与空手夹爪。
 for (const s of sides) {
  const a = arm(s)
  a.box(s * .635, 1.540, 0, .254, .340, .418, shirt)
  a.box(s * .645, 1.465, 0, .278, .075, .460, shirtDark)
  a.box(s * .791, 1.488, 0, .026, .165, .090, shirt)
  a.cyl(s * .814, 1.604, 0, .024, .022, brassBright, .024, Math.PI / 2)

  // 机械肘关节：深枪灰轴＋外侧黄铜环＋青绿核心。
  a.cyl(s * .665, 1.3125, 0, .064, .205, gunDark, .064, Math.PI / 2)
  a.cyl(s * .778, 1.399, 0, .056, .032, brass, .052, -s * Math.PI / 2)
  a.cyl(s * .803, 1.400, 0, .026, .030, teal, .024, -s * Math.PI / 2)

  // 象牙白陶瓷机械前臂＋外侧/正面青绿微点。
  a.box(s * .678, 1.242, .025, .215, .143, .255, ivory)
  a.box(s * .798, 1.320, .045, .024, .032, .032, teal)
  a.box(s * .678, 1.262, .165, .046, .022, .024, teal)

  // 机械腕环接空手（总半宽严控 <= 0.825）。
  a.cyl(s * .686, 1.236, .052, .124, .022, brass)
  a.cyl(s * .692, 1.196, .062, .133, .040, gunDark)
  disc(a, s * .692, 1.216, .198, .020, brass, .022)
  hand(a, s, ivory)
 }

 // 双腿：橄榄绿工装裤（右腿 -X 正面贴袋）、厚卷裤脚、机械踝关节与棕色系带工装靴。
 for (const s of sides) {
  const l = leg(s), p = s * .25
  l.box(p, .464, 0, .465, .456, .570, olive)
  if (s === -1) {
   l.box(p, .585, .298, .255, .200, .030, olivePocket)
   l.box(p, .785, .308, .265, .036, .032, oliveLight)
  }
  // 卷起厚裤脚翻边。
  l.box(p, .392, 0, .488, .072, .612, oliveDark)

  // 细收机械踝关节：枪灰柱＋象牙白前后护片＋外侧黄铜轴与正面青绿点。
  l.cyl(p, .310, .015, .135, .092, gunDark)
  l.box(p, .326, .145, .155, .068, .050, ivory)
  l.box(p, .326, -.122, .140, .068, .044, ivory)
  l.box(p, .348, .182, .036, .030, .024, teal)
  l.cyl(p + s * .146, .344, .015, .030, .028, brass, .030, Math.PI / 2)

  // 棕色皮革短靴、翻口靴筒与正面/靴面金黄交叉鞋带。
  boot(l, s, bootUpper, bootSole)
  l.box(p, .265, .015, .415, .058, .485, bootCuff)
  for (const y of [.162, .216]) {
   for (const d of sides) l.flat(p + d * .046, y, .429, .086, .022, .024, lace, d * .42)
  }
  for (const d of sides) l.flat(p + d * .058, .268, .429, .080, .026, .024, lace, -d * .36)
  l.flat(p, .262, .449, .036, .036, .024, lace)
  for (const z of [.305, .355]) l.flat(p, .300, z, .190, .022, .026, lace)
 }
}
