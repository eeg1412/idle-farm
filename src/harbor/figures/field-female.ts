import { boot, disc, face, hand, sides, type Figure } from './parts'

export default function build({body,head,arm,leg}:Figure){
 const skin=0xffd6bd, cream=0xffebd7, white=0xfff9ed
 const hair=0xe3a667, light=0xffcf88, shadow=0xb9794d
 const olive=0x83843e, leaf=0x515e2b, gold=0xe3aa51, leather=0x835034
 face(head,skin)

 // 金发从偏分的刘海绕到耳边，较长的卷束收在肩后。
 head.cyl(0,2.69,0,.598,.2,hair,.55)
 head.box(0,1.93,-.345,.94,.826,.5,shadow)
 head.box(-.124,2.605,.504,.31,.246,.149,light,-.49)
 head.box(.18,2.64,.487,.251,.216,.142,hair,.42)
 for(const s of sides){
  head.box(s*.379,2.51,.405,.21,.31,.195,light,s*.45,0,s*.65)
  head.box(s*.504,2.28,.28,.19,.47,.258,hair,s*.19)
  head.box(s*.491,2.084,.329,.152,.26,.185,light,-s*.38)
  head.box(s*.49,1.947,.345,.144,.21,.158,hair,s*.44)
  head.box(s*.456,1.958,-.193,.29,.82,.563,hair,-s*.088)
  head.box(s*.33,1.893,-.491,.31,.717,.31,light,s*.22)
  head.box(s*.284,1.64,-.537,.29,.393,.239,hair,-s*.52)
  head.box(s*.263,1.475,-.564,.199,.247,.192,light,s*.57)
 }
 for(const s of sides)head.flat(-.492,2.218,.435,.073,.194,.059,white,s*.785)
 disc(head,-.492,2.315,.47,.038,gold)

 // 斜草帽的帽带和帽冠沿同一倾角上移，左侧系带垂到鬓后。
 const tilt=.108
 head.cyl(0,2.817,0,.92,.098,0xffd591,.865,tilt,-.05)
 head.cyl(-.018,2.872,-.009,.572,.35,0xf3bc78,.456,tilt,-.05)
 head.cyl(-.042,3.175,-.02,.468,.124,0xffd79a,.324,tilt,-.05)
 head.cyl(-.011,2.897,-.005,.584,.123,leaf,.541,tilt,-.05)
 head.flat(-.655,2.386,-.069,.081,.448,.065,leaf,-.247)
 head.flat(-.627,2.467,.03,.088,.385,.067,olive,-.119)
 head.box(-.555,2.859,.328,.151,.44,.13,leaf,.92)
 head.box(-.455,2.919,.286,.134,.377,.147,olive,.26)
 head.box(-.302,2.931,.412,.139,.301,.112,leaf,-.82)
 for(let i=0;i<6;i++){
  const a=i*Math.PI/3
  head.box(-.431-.109*Math.sin(a),2.946+.109*Math.cos(a),.44,.098,.188,.094,white,a)
 }
 disc(head,-.431,3.04,.495,.075,gold,.079)

 // 白裙外的绿围裙、皮带和领口宝石。
 body.box(0,.854,0,1,1.026,.66,cream)
 body.box(0,.752,0,1.188,.202,.793,white)
 body.box(0,.91,0,1.099,.337,.743,cream)
 body.box(0,.86,.39,.86,.465,.078,olive)
 body.flat(0,.929,.43,.867,.032,.023,0xf1d29b)
 body.flat(-.229,1.002,.442,.238,.218,.037,leaf)
 body.box(0,1.269,.334,.659,.381,.082,olive)
 body.box(0,1.232,0,1.049,.155,.801,leather)
 body.flat(.07,1.235,.421,.213,.148,.052,gold)
 body.flat(.07,1.267,.45,.137,.084,.021,leather)
 for(const s of sides){
  body.flat(s*.337,1.538,.339,.132,.369,.065,leaf,-s*.29)
  body.flat(s*.309,1.579,.384,.127,.07,.035,gold)
  body.flat(s*.345,1.318,-.335,.148,.58,.066,olive,-s*.139)
  body.flat(s*.103,1.683,.378,.167,.147,.085,leaf,s*.361)

  const sleeve=arm(s), x=s*.665
  sleeve.box(x,1.423,0,.358,.457,.478,cream)
  sleeve.box(x,1.377,0,.331,.096,.44,leaf)
  sleeve.box(x,1.293,0,.35,.104,.465,white)
  sleeve.box(x,1.181,0,.259,.15,.324,skin)
  hand(sleeve,s,skin)

  const limb=leg(s), foot=s*.25
  limb.box(foot,.23,0,.465,.69,.57,skin)
  boot(limb,s,leather,0x482e27)
  limb.box(foot,.232,0,.482,.215,.595,leather)
  limb.box(foot,.441,0,.476,.112,.59,white)
  limb.flat(foot,.478,0,.482,.047,.599,olive)
  for(const d of sides)limb.flat(foot,.268,.304,.039,.18,.027,gold,d*.796)
 }
 disc(body,0,1.762,.431,.099,gold)
 disc(body,0,1.762,.457,.072,0x506b30)
}
