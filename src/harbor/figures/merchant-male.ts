import {boot, disc, face, hand, sides, type Figure} from './parts'

export default function build({body,head,arm,leg}:Figure){
 const skin=0xc78364, hair=0x593934, shadow=0x3d2a30, curl=0x795046
 const teal=0x35565e, fold=0x243d4c, gold=0xe5a652, light=0xffcf75
 const linen=0xffe9d6, leather=0x643e34, pants=0x503942
 face(head,skin)

 // 卷发从后颈向头顶收拢，额前留一绺低垂的弯发。
 head.box(0,2.22,-.36,.93,.65,.44,shadow)
 head.cyl(0,2.675,-.015,.614,.39,hair,.51)
 for(const s of sides){
  head.box(s*.39,2.24,-.29,.29,.71,.47,hair,s*.17,0,-s*.4)
  head.box(s*.24,2.14,-.49,.26,.6,.22,hair,-s*.24)
  head.box(s*.505,2.45,.14,.22,.47,.46,hair,-s*.32,0,s*.38)
  head.box(s*.433,2.59,.346,.2,.39,.26,curl,s*.54,0,s*.48)
 }
 head.box(.17,2.93,-.02,.55,.235,.8,hair,-.22)
 head.box(.37,2.78,.21,.27,.39,.4,curl,.73)
 head.box(.565,2.72,.21,.24,.14,.245,hair,-.28)
 head.box(.046,2.975,.34,.21,.225,.43,curl,-.67,-.27)
 head.box(.115,2.72,.47,.22,.38,.24,hair,.36)
 head.box(.065,2.425,.559,.115,.355,.122,hair,-.32)
 head.box(-.19,2.691,.453,.22,.388,.19,hair,-.79)
 head.box(-.324,2.619,.429,.219,.14,.145,curl,.31)

 // 斜裹头巾，脑后打结。两片巾尾从金扣下方分开。
 head.box(-.249,2.937,-.045,.301,.231,.934,teal,-.53)
 head.box(-.443,2.73,-.023,.26,.312,.907,teal,-.6)
 head.box(-.249,2.927,.17,.319,.251,.069,gold,-.53)
 head.box(-.409,2.668,-.422,.35,.313,.31,fold,-.47)
 for(const s of sides){
  const x=-.677+s*.072, z=-.242-s*.119, tilt=-.39+s*.24
  head.box(x,2.278,z,.194,.57,.154,s===1?teal:fold,tilt)
  head.flat(x+.214*Math.sin(tilt),2.305,z,.206,.07,.166,gold,tilt)
  head.box(x+.311*Math.sin(tilt),2.178+.311*(1-Math.cos(tilt)),z,.119,.148,.101,light,tilt)
 }
 disc(head,-.501,2.785,.439,.157,gold,.088)
 disc(head,-.501,2.785,.487,.119,leather)
 for(let i=0;i<4;i++)head.flat(-.501,2.765,.516+i*.003,.20,.04,.018,light,i*Math.PI/4)
 disc(head,-.57,2.303,.112,.074,gold)
 head.box(-.57,2.186,.113,.077,.093,.066,0x27a496,.7)

 // 敞襟外套露出白衬衫与酒红马甲，后摆和侧摆连在躯干上。
 body.box(0,.854,0,1,1.026,.66,teal)
 body.box(0,1.12,.333,.522,.718,.07,0x79383a)
 body.box(0,1.495,.37,.287,.383,.048,linen)
 body.box(0,1.575,.401,.068,.235,.022,leather)
 body.box(0,.482,-.336,1.069,.537,.136,fold)
 body.flat(0,.461,-.336,1.077,.081,.148,gold)
 for(const s of sides){
  body.flat(s*.178,1.418,.397,.054,.391,.047,gold,-s*.56)
  body.box(s*.318,1.518,.357,.175,.33,.103,gold,-s*.429)
  body.box(s*.257,1.766,.278,.211,.178,.273,linen,s*.483)
  body.box(s*.535,.485,-.027,.133,.559,.672,teal,-s*.179)
  body.flat(s*.58,.471,-.027,.153,.085,.688,gold,-s*.179)
  body.flat(s*.544,.59,.313,.083,.083,.026,light,.785)

  const sleeve=arm(s), x=s*.665
  sleeve.box(x,1.275,0,.325,.605,.451,teal)
  sleeve.box(x,1.425,0,.364,.158,.484,fold)
  sleeve.flat(x,1.536,0,.372,.058,.491,gold)
  sleeve.flat(x,1.623,.229,.098,.098,.027,gold,.785)
  sleeve.box(x,1.185,0,.344,.161,.468,linen)
  hand(sleeve,s,skin)

  const trouser=leg(s), foot=s*.25
  trouser.box(foot,.251,0,.465,.669,.57,pants)
  boot(trouser,s,leather,shadow)
  trouser.box(foot,.23,0,.471,.185,.591,leather)
  trouser.box(foot,.356,0,.479,.115,.61,linen)
  trouser.flat(foot,.344,.31,.15,.134,.034,leather)
  trouser.flat(foot,.39,.334,.106,.044,.024,gold)
 }
 for(const y of [1.294,1.429])disc(body,0,y,.375,.04,light)
 body.box(0,1.068,0,1.039,.146,.757,gold,.047)
 body.box(.241,.633,.368,.163,.521,.087,gold,.14)
 body.flat(.269,.675,.372,.171,.059,.098,light,.14)
 body.box(0,.936,0,1.058,.144,.838,leather,-.059)
 body.flat(.024,.916,.433,.248,.182,.057,light,-.059)
 body.flat(.024,.955,.465,.168,.105,.024,leather,-.059)
}
