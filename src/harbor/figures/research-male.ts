import {boot,disc,face,glasses,hand,sides,type Figure} from './parts'

export default function build({body,head,arm,leg}:Figure){
 const skin=0xffd4bf, pearl=0xf7f6e9, silver=0xd6dfd2, sage=0xa4b7ad
 const coat=0x453861, lapel=0x605080, gold=0xeab570, shirt=0xffefe8
 const leather=0x684743, trousers=0x423443
 face(head,skin)
 glasses(head,0xd59b51,true)

 // 银绿短发。前额偏分，发束从右上向左侧叠出，头顶留一绺回弯。
 head.cyl(0,2.72,-.025,.612,.31,silver,.47)
 head.box(0,2.19,-.367,.88,.65,.39,sage)
 for(const s of sides){
  head.box(s*.467,2.4,-.125,.24,.47,.55,silver,-s*.18)
  head.cyl(s*.495,2.49,.255,.045,.415,silver,.147,s*.34,.22)
  head.cyl(s*.533,2.57,-.12,.035,.46,pearl,.153,s*.94,.25)
  head.cyl(s*.46,2.26,-.328,.037,.51,sage,.176,s*.51,.41)
  head.cyl(s*.246,2.34,-.471,.054,.55,silver,.169,s*.3,.19)
  head.box(s*.225,2.94,-.06,.29,.15,.79,pearl,-s*.35,.09,-s*.25)
 }
 head.cyl(-.22,2.5,.427,.041,.69,pearl,.186,-.93,-.24)
 head.cyl(-.3,2.61,.285,.031,.74,silver,.146,-1.18,.18)
 head.cyl(.361,2.55,.368,.037,.528,pearl,.14,.625,-.35)
 head.cyl(.067,2.53,.529,.026,.506,silver,.116,-.23,-.27)
 head.box(.146,3.014,.078,.138,.229,.171,silver,-.26)
 head.box(.005,3.172,.064,.369,.111,.155,pearl,-.08)
 head.cyl(-.213,3.029,.057,.022,.242,pearl,.071,-.858)

 // 后脑低束发，蝴蝶结及发尾随头转动，止于肩线之上。
 head.cyl(0,1.96,-.614,.125,.318,silver,.078,0,.28)
 for(const s of sides)head.box(s*.128,2.166,-.632,.221,.133,.112,lapel,s*.31)
 head.box(0,2.174,-.665,.124,.137,.117,coat)

 body.box(0,.854,0,1,1.026,.66,coat)
 body.flat(0,1.005,.335,.55,.626,.047,0xc48a4d)
 body.flat(0,1.439,.359,.312,.312,.046,shirt,Math.PI/4)
 body.flat(0,.911,.342,.969,.117,.053,leather)
 body.flat(-.048,.909,.377,.186,.125,.036,gold)
 body.flat(-.048,.932,.399,.114,.078,.024,leather)
 for(const y of [1.141,1.298])disc(body,-.044,y,.365,.032,gold,.036)

 for(const s of sides){
  // 外翻金边领、白色领尖和深紫领结。
  body.flat(s*.332,1.227,.358,.181,.631,.063,lapel,-s*.324)
  body.flat(s*.246,1.206,.394,.037,.647,.025,gold,-s*.324)
  body.flat(s*.139,1.685,.394,.144,.196,.049,shirt,-s*.464)
  body.flat(s*.067,1.474,.408,.09,.23,.055,coat,-s*.386)
  body.flat(s*.111,1.651,.419,.15,.105,.063,coat,s*.231)
  // 分开的后衣摆沿两侧外扩，正面留出迈步空间。
  body.box(s*.311,.386,-.339,.529,.699,.141,coat,s*.197)
  body.flat(s*.366,.376,-.414,.538,.048,.027,gold,s*.197)
  body.box(s*.509,.428,-.143,.115,.591,.393,lapel,s*.192)
  body.flat(s*.51,.42,.052,.041,.607,.039,gold,s*.192)

  const sleeve=arm(s), thigh=leg(s)
  sleeve.box(s*.665,1.203,0,.32,.677,.45,coat)
  sleeve.box(s*.665,1.252,0,.357,.193,.479,lapel)
  sleeve.flat(s*.665,1.245,0,.365,.048,.49,gold)
  sleeve.box(s*.665,1.178,0,.295,.092,.371,shirt)
  hand(sleeve,s,skin)
  thigh.box(s*.25,.23,0,.465,.69,.57,trousers)
  boot(thigh,s,leather,0x332532)
  thigh.box(s*.25,.254,0,.469,.182,.576,leather)
  thigh.flat(s*.25,.391,0,.48,.074,.588,shirt)
  thigh.flat(s*.25,.373,0,.482,.029,.592,gold)
 }
 disc(body,0,1.709,.455,.095,gold)
 disc(body,0,1.709,.485,.065,0x2465b3)
 body.flat(.354,1.531,.409,.119,.119,.033,gold,Math.PI/4)
 disc(body,.354,1.59,.435,.037,pearl,.025)
}
