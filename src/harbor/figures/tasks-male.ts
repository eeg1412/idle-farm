import {boot,disc,face,glasses,hand,sides,type Figure} from './parts'

export default function build({body,head,arm,leg}:Figure){
 const skin=0xffd2bf,ink=0x282540,hair=0x393457,light=0x534f76
 const coat=0x373255,lapel=0x48436b,gold=0xe2ab60,linen=0xffecd7
 const leather=0x67433e,trousers=0x533d4b
 face(head,skin)
 glasses(head,0xc38a3c,false)

 // 偏分发根靠右，发束从额上掠向左后方。
 head.cyl(0,2.747,-.018,.591,.33,hair,.54)
 head.cyl(0,3.03,-.02,.55,.154,hair,.32)
 head.box(0,2.185,-.378,.818,.73,.435,ink)
 head.cyl(-.058,2.762,-.055,.17,.594,light,.233,-1.19,.16)
 head.cyl(-.19,2.59,.24,.075,.836,hair,.212,-1.2,.14)
 head.cyl(-.231,2.49,.365,.055,.75,light,.166,-1.235,.16)
 head.cyl(-.357,2.39,.291,.034,.653,hair,.131,-1.14,.31)
 head.cyl(.36,2.63,.286,.19,.51,hair,.062,-1.79,-.42)
 head.cyl(.468,2.43,.338,.047,.499,light,.143,.31,.05)
 head.cyl(.025,2.742,.459,.115,.326,light,.099,-.76,-.27)
 head.cyl(-.037,2.561,.556,.026,.32,hair,.108,.17,-.09)

 // 白衬衫、双排金扣外套和斜束的腰带。
 body.box(0,.854,0,1,1.026,.66,coat)
 body.flat(0,.902,.333,.618,.857,.049,0xa6543d)
 body.flat(0,1.51,.361,.303,.366,.037,linen)
 body.flat(0,.917,.35,.977,.115,.056,leather,-.107)
 body.flat(.095,.904,.388,.202,.122,.03,gold,-.107)
 body.flat(.095,.93,.406,.134,.07,.019,leather,-.107)
 body.cyl(0,1.845,0,.353,.122,linen,.335)
 for(const s of sides){
  head.box(s*.453,2.307,-.189,.19,.556,.426,hair,-s*.13)
  head.cyl(s*.36,2.075,-.413,.043,.758,hair,.204,-s*.115,-.04)
  head.cyl(s*.554,2.317,-.063,.045,.538,ink,.123,s*.15,.36)
  head.flat(s*.436,2.382,.463,.029,.031,.216,gold,0,0,-s*.24)
  head.flat(s*.444,2.069,.371,.027,.34,.029,gold,-s*.09,.056)

  body.flat(s*.32,1.011,.359,.046,.438,.043,gold,-s*.108)
  body.flat(s*.38,1.017,.357,.132,.452,.04,coat,-s*.1)
  for(const y of [1.12,1.293])disc(body,s*.385,y,.389,.037,gold,.036)
  body.flat(s*.246,1.412,.388,.2,.44,.041,gold,-s*.455)
  body.flat(s*.263,1.435,.411,.168,.422,.025,lapel,-s*.455)
  body.flat(s*.127,1.733,.394,.144,.162,.052,linen,s*.51)

  // 后摆左右分开，金边沿外侧折到下摆。
  body.box(s*.294,.502,-.353,.496,.552,.132,coat,s*.233)
  body.flat(s*.54,.552,-.352,.033,.469,.142,gold,s*.233)
  body.flat(s*.35,.506,-.353,.486,.039,.145,gold,s*.233)

  const sleeve=arm(s)
  sleeve.box(s*.665,1.18,0,.32,.7,.45,coat)
  sleeve.box(s*.665,1.573,0,.353,.29,.484,lapel)
  sleeve.flat(s*.665,1.564,0,.356,.04,.487,gold)
  sleeve.box(s*.665,1.163,0,.342,.084,.473,linen)
  disc(sleeve,s*.685,1.323,.229,.033,gold)
  hand(sleeve,s,skin)

  const lower=leg(s)
  lower.box(s*.25,.23,0,.465,.69,.57,trousers)
  if(s===-1){
   lower.flat(-.25,.658,0,.48,.085,.579,leather)
   lower.flat(-.253,.648,.295,.125,.105,.026,gold)
   lower.flat(-.253,.671,.311,.077,.059,.018,leather)
  }
  boot(lower,s,leather,0x302331)
  lower.box(s*.25,.262,0,.47,.123,.577,leather)
  lower.box(s*.25,.342,0,.481,.088,.593,linen)
  lower.flat(s*.25,.367,.296,.43,.063,.027,coat)
  lower.flat(s*.25,.35,.316,.086,.084,.024,gold)
 }
 body.flat(0,1.564,.425,.158,.207,.054,lapel,.206)
 body.flat(-.308,1.668,.435,.094,.094,.026,gold,.785)
 disc(body,0,1.807,.45,.098,gold,.07)
 disc(body,0,1.807,.49,.069,0x3155a9,.045)

}
