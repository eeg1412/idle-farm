import { boot, disc, face, hand, sides, type Figure } from './parts'

type Part = Figure['body']

// 沿 X 轴朝向角色左右外侧的圆盘（s = -1 朝 -X 右侧，s = 1 朝 +X 左侧）。
function sideDisc(k: Part, x: number, y: number, z: number, r: number, color: number, depth = .05, s = 1) {
 k.cyl(x, y - depth / 2, z, r, depth, color, r, -s * Math.PI / 2, 0)
}

export default function build({ body, head, arm, leg }: Figure) {
 const skin = 0xffd2b8, ivory = 0xf4e7d8
 const darkMetal = 0x363b42, gunmetal = 0x4c535c, brass = 0xd99c38, teal = 0x3ae2c0
 const hair = 0xd1c6cf, hairLight = 0xebe3e4, hairShadow = 0xa397a4
 const blouse = 0xf7ecdb, blouseShade = 0xe8d8c0
 const olive = 0x627042, oliveDark = 0x4a5630, hemStripe = 0xefe4d0
 const apron = 0xe4cfb2, apronShade = 0xcbb292
 const belt = 0x8c5b3e, bootUpper = 0x8b5637, bootSole = 0x4f3020, bootCuff = 0xa9724e, lace = 0xe3b14d

 // 肉色头部 + 深枪灰机械颈柱（不生成肉色方耳）。
 face(head, skin, darkMetal, false)
 const feat = head.features

 // 机械颈环纹、黄铜筋条、两侧青绿指示灯块与后颈机械块（保留在 head.features 下）。
 feat.cyl(0, 1.895, 0, .326, .035, gunmetal)
 feat.cyl(0, 1.952, 0, .326, .035, gunmetal)
 feat.flat(0, 1.918, -.338, .12, .052, .042, gunmetal)
 for (const s of sides) {
  feat.flat(s * .145, 1.886, .305, .038, .108, .042, brass, 0, 0, s * .42)
  feat.flat(s * .225, 1.918, .275, .054, .044, .044, teal, 0, 0, s * .68)
  // 双侧黄铜 + 青绿核心圆形耳部传感器挂在 head，室外穿雨帽时随头发一同收起避免穿出雨帽侧壁。
  sideDisc(head, s * .555, 2.31, .02, .165, ivory, .09, s)
  sideDisc(head, s * .595, 2.31, .02, .148, darkMetal, .07, s)
  sideDisc(head, s * .628, 2.31, .02, .124, brass, .054, s)
  sideDisc(head, s * .650, 2.31, .02, .084, darkMetal, .05, s)
  sideDisc(head, s * .672, 2.31, .02, .058, teal, .048, s)
 }

 // 暖银灰微卷中短发、头顶弯向 +X 的开放式弧形呆毛与圆润后脑波浪层次。
 head.cyl(0, 2.63, -.02, .615, .31, hair, .49)
 head.cyl(0, 2.91, -.03, .48, .125, hairLight, .28)
 head.box(-.24, 2.74, .12, .52, .25, .64, hairLight, .24, -.08, -.16)
 head.box(.26, 2.73, .10, .46, .24, .60, hair, -.26, -.08, .18)

 // 标志性开放式细弧呆毛，自头顶向画面右侧（+X）轻扬微卷，末端悬空不闭合，总高约 3.26。
 head.box(.06, 2.99, .08, .062, .185, .068, hair, -.34)
 head.box(.192, 3.168, .08, .195, .062, .066, hairLight, .14)
 head.box(.352, 3.176, .08, .15, .056, .062, hairLight, -.38)
 head.box(.435, 3.112, .08, .048, .09, .056, hair, .26)

 // 额前分股微卷刘海（避开眼睛 y ≈ 2.35..2.55 区域）与双侧鬓发。
 head.box(-.235, 2.605, .475, .36, .215, .175, hairLight, .36, -.10, -.28)
 head.box(.24, 2.615, .465, .34, .205, .17, hair, -.38, -.10, .30)
 head.box(.01, 2.525, .53, .13, .275, .115, hairLight, -.16, -.16)
 // 右侧（-X）太阳穴过渡发与前鬓发自然包住额角发际线，底边高于右耳麦顶部（2.475）保持耳麦完整外露。
 head.box(-.53, 2.53, .05, .19, .28, .42, hair, .18, 0, -.12)
 head.box(-.44, 2.62, .30, .17, .20, .22, hairLight, .34, -.06, -.36)
 head.box(-.45, 2.48, .355, .165, .325, .185, hair, .30, 0, -.52)
 head.box(-.46, 2.22, .35, .12, .265, .14, hairLight, -.26, 0, -.58)
 // 左侧（+X）鬓发与外卷短发环绕左耳麦前后上下，自然半遮且无穿模。
 head.box(.46, 2.47, .35, .175, .335, .19, hairLight, -.28, 0, .52)
 head.box(.48, 2.17, .33, .14, .295, .165, hair, .22, 0, .55)
 head.box(.54, 2.54, .06, .18, .255, .34, hair, -.18, 0, .12)
 head.box(.54, 2.08, -.29, .22, .56, .24, hair, -.16, 0, -.28)
 head.box(.55, 1.98, .06, .15, .13, .22, hairLight, .32)

 // 圆润收颈的后脑发量与环抱波浪发束，顺势向右侧（-X）耳后聚拢进入麻花辫根部。
 head.cyl(0, 2.30, -.10, .55, .42, hair, .50)
 head.cyl(0, 2.04, -.16, .42, .30, hairShadow, .53)
 head.box(.08, 2.44, -.54, .46, .24, .20, hairLight, .20, .08, -.16)
 head.box(-.10, 2.24, -.56, .48, .24, .20, hair, .24, .10, .18)
 head.box(.14, 2.04, -.48, .34, .22, .18, hairShadow, -.20, -.16, -.28)
 head.box(.38, 2.18, -.43, .26, .42, .20, hair, -.18, .08, -.58)
 head.box(-.46, 2.34, -.35, .26, .38, .22, hair, .24, .06, .45)
 head.box(-.56, 2.14, -.30, .22, .28, .20, hairLight, .38, .04, .34)
 // 麻花辫耳后过渡段挂在 head，避免转头时与躯干穿模。
 head.box(-.48, 1.94, -.18, .24, .30, .23, hair, .22, -.28)
 head.box(-.47, 1.88, -.03, .20, .19, .21, hairLight, -.25, -.42)

 // 奶白色翻领衬衫与橄榄绿背带连衣裙上身。
 body.box(0, 1.505, 0, 1, .375, .66, blouse)
 body.box(0, 1.04, 0, 1, .465, .66, olive)
 body.cyl(0, 1.81, 0, .37, .08, blouseShade, .36)
 body.flat(.03, 1.505, .342, .11, .305, .036, blouseShade)
 disc(body, .03, 1.70, .372, .034, brass, .032)
 disc(body, .03, 1.59, .372, .034, brass, .032)

 // 背带兜、双肩带、黄铜日字扣与背面交叉背带。
 body.box(0, 1.24, .345, .66, .355, .072, olive)
 body.flat(0, 1.555, .394, .24, .036, .026, oliveDark)
 body.box(0, 1.24, -.345, .68, .31, .068, olive)
 for (const s of sides) {
  body.box(s * .115, 1.745, .335, .145, .12, .078, blouse, -s * .36)
  body.flat(s * .235, 1.555, .372, .122, .325, .068, olive, -s * .20)
  body.box(s * .315, 1.855, 0, .125, .042, .74, olive)
  // 矩形黄铜日字扣与下方黄铜铆扣。
  body.flat(s * .195, 1.565, .416, .142, .09, .036, brass)
  body.flat(s * .195, 1.585, .445, .08, .05, .022, oliveDark)
  disc(body, s * .195, 1.505, .405, .04, brass, .034)
  // 背面交叉背带（前后错开 0.024 避免交叉处共面）。
  body.flat(s * .13, 1.515, -.366 + s * .012, .118, .42, .044, oliveDark, s * .48)
 }
 disc(body, 0, 1.67, -.412, .044, brass, .03)

 // 右胸前（-X）粗银麻花辫主体、双道黄铜发圈与垂散发梢（挂 body 防止转头穿模）。
 body.box(-.37, 1.79, .15, .19, .155, .52, hair, .08, .08)
 for (let i = 0; i < 5; i++) {
  const sign = i % 2 === 0 ? -1 : 1
  const bx = -.365 + (i / 4) * .045
  body.box(bx + sign * .032, 1.69 - i * .082, .432 + (i % 2) * .022, .142, .13, .11,
   i % 2 === 0 ? hairLight : hair, sign * .50)
 }
 body.cyl(-.32, 1.29, .44, .062, .10, hairShadow)
 body.cyl(-.32, 1.30, .44, .086, .03, brass)
 body.cyl(-.32, 1.346, .44, .088, .03, brass)
 body.box(-.315, 1.195, .442, .135, .115, .105, hairLight, -.18)
 body.box(-.30, 1.155, .448, .088, .085, .082, hair, .28)

 // 橄榄绿宽腰带 + 暖棕皮腰带与正面黄铜带扣。
 body.box(0, 1.02, 0, 1.06, .12, .73, oliveDark)
 body.flat(.03, 1.045, .38, .082, .098, .026, olive)
 body.box(0, .925, 0, 1.12, .115, .79, belt)
 body.flat(-.02, .915, .412, .175, .135, .042, brass)
 body.flat(-.02, .942, .444, .095, .08, .024, belt)
 body.flat(-.26, .92, .408, .068, .125, .036, bootSole)

 // 橄榄绿分层外扩百褶短裙（下摆至 y = 0.60，留出膝关节与迈步活动空间）+ 下摆浅米白横条纹。
 body.box(0, .78, 0, 1.08, .17, .75, olive)
 for (const f of sides) {
  body.box(0, .60, f * .38, 1.24, .34, .08, olive, 0, -f * .22)
  for (let i = -2; i <= 2; i++) {
   body.flat(i * .22, .605, f * .414, .10, .33, .056, i % 2 === 0 ? oliveDark : olive, 0, -f * .22)
  }
  body.flat(0, .645, f * .476, 1.30, .042, .028, hemStripe, 0, -f * .22)
 }
 for (const s of sides) {
  body.box(s * .565, .60, 0, .08, .34, .86, olive, s * .22)
  for (let i = -1; i <= 1; i++) {
   body.flat(s * .599, .605, i * .24, .056, .33, .11, i === 0 ? oliveDark : olive, s * .22)
  }
  body.flat(s * .661, .645, 0, .028, .042, .92, hemStripe, s * .22)
 }

 // 前左侧（+X）浅米卡其半身围裙 + 带黄铜扣翻盖口袋。
 body.box(.31, .692, .474, .56, .265, .044, apron, 0, -.22)
 body.flat(.055, .698, .508, .042, .255, .024, apronShade, 0, -.22)
 body.box(.648, .692, .16, .042, .255, .40, apron, .22)
 body.box(.32, .725, .518, .24, .13, .042, apronShade, 0, -.22)
 body.flat(.32, .825, .536, .255, .056, .034, apron, 0, -.22)
 disc(body, .32, .848, .568, .034, brass, .03)

 // 右胯（-X）挂绳米色小种子袋 + 正面橄榄绿双叶嫩芽标志。
 body.flat(-.34, .875, .432, .072, .095, .042, belt, .12, -.16)
 disc(body, -.34, .865, .465, .046, brass, .034)
 body.box(-.34, .805, .478, .155, .058, .095, apronShade, 0, -.16)
 body.box(-.34, .785, .486, .145, .032, .115, belt, 0, -.16)
 body.box(-.34, .655, .505, .22, .142, .125, apron, 0, -.16)
 body.flat(-.34, .69, .58, .024, .048, .022, oliveDark, 0, -.16)
 body.flat(-.376, .728, .584, .06, .028, .022, olive, .52, -.16)
 body.flat(-.304, .728, .584, .06, .028, .022, olive, -.52, -.16)

 for (const s of sides) {
  // 机械手臂：奶白泡泡短袖 + 黄铜袖扣 + 肘关节 + 象牙白前臂 + 机械腕环 + 空手夹爪。
  const a = arm(s), ax = s * .656
  a.box(ax, 1.56, 0, .326, .32, .475, blouse)
  a.box(ax, 1.50, 0, .29, .068, .445, blouseShade)
  sideDisc(a, s * .807, 1.534, .04, .042, brass, .032, s)

  a.box(s * .665, 1.448, 0, .215, .062, .265, ivory)
  // 肘部深金属轴 + 侧面与正面黄铜环 + 青绿核心。
  sideDisc(a, s * .665, 1.412, 0, .058, darkMetal, .215, s)
  sideDisc(a, s * .782, 1.412, 0, .052, brass, .034, s)
  sideDisc(a, s * .804, 1.412, 0, .031, teal, .034, s)
  disc(a, s * .665, 1.412, .105, .056, darkMetal, .048)
  disc(a, s * .665, 1.412, .135, .047, brass, .034)
  disc(a, s * .665, 1.412, .158, .028, teal, .03)

  // 象牙白陶瓷前臂 + 铆扣/青绿传感点/细暗缝。
  a.box(s * .668, 1.242, .025, .218, .148, .258, ivory)
  sideDisc(a, s * .782, 1.345, .035, .026, brass, .032, s)
  a.flat(s * .788, 1.285, .035, .024, .04, .036, teal)
  a.flat(s * .668, 1.28, .165, .03, .085, .024, darkMetal)

  // 腕部深金属 + 黄铜环 + 青绿点，接象牙白空手。
  a.cyl(s * .685, 1.195, .055, .135, .054, darkMetal)
  a.cyl(s * .685, 1.21, .055, .156, .024, brass)
  disc(a, s * .685, 1.222, .218, .03, teal, .034)
  hand(a, s, ivory)

  // 机械双腿与棕色系带皮革工装靴。
  const l = leg(s), p = s * .25
  l.box(p, .605, 0, .42, .315, .49, ivory)
  l.flat(p + s * .218, .66, 0, .024, .18, .052, darkMetal)

  // 膝关节深金属核心 + 正面黄铜圆盘与青绿核心 + 侧面铰接扣。
  l.box(p, .488, 0, .34, .125, .41, darkMetal)
  disc(l, p, .548, .218, .104, darkMetal, .048)
  disc(l, p, .548, .248, .086, brass, .036)
  disc(l, p, .548, .273, .052, teal, .032)
  disc(l, p, .548, -.216, .072, gunmetal, .036)
  sideDisc(l, p + s * .182, .548, 0, .058, brass, .042, s)
  sideDisc(l, p + s * .206, .548, 0, .03, darkMetal, .036, s)

  // 象牙白小腿 + 前外侧青绿条状状态指示块。
  l.box(p, .325, 0, .395, .178, .455, ivory)
  l.flat(p + s * .115, .398, .236, .062, .082, .03, darkMetal)
  l.flat(p + s * .115, .408, .258, .038, .062, .028, teal)

  // 工装短靴、靴筒、浅棕翻折靴口与正面金黄色交叉鞋带（前后错层防共面）。
  boot(l, s, bootUpper, bootSole)
  l.box(p, .24, 0, .426, .095, .515, bootUpper)
  l.box(p, .312, 0, .468, .048, .562, bootCuff)
  for (const d of sides) {
   l.flat(p, .105, .442 + d * .011, .026, .115, .024, lace, d * .82)
   l.flat(p, .185, .442 + d * .011, .026, .115, .024, lace, d * .82)
   l.flat(p + d * .058, .312, .298, .095, .036, .028, lace, -d * .38)
  }
  l.flat(p, .316, .322, .048, .038, .026, lace)
 }
}
