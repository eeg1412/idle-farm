import { boot, disc, face, glasses, hand, sides, type Figure } from './parts'

export default function build({body,head,arm,leg}:Figure){
 const skin=0xffd6c9, gold=0xf1bd68, jewel=0xb559eb
 const hair=0xc5add9, shine=0xe5d0eb, shade=0x937bab
 const plum=0x61325f, velvet=0x452441, bow=0x812f6b
 const ivory=0xffeee1, lace=0xe3c8be, leather=0x704346, dark=0x482b35

 face(head,skin)
 glasses(head,gold,true)

 // 银紫发髻、分开的鬓发和额前斜刘海。
 head.cyl(0,2.64,-.035,.606,.39,hair,.54)
 head.box(0,2.07,-.43,.84,.72,.48,shade)
 for(const s of sides){
  head.cyl(s*.346,2.113,-.342,.217,.653,hair,.284,-s*.16)
  head.box(s*.521,2.324,.105,.204,.476,.429,hair,-s*.15)
  head.box(s*.443,2.449,.353,.183,.401,.219,shine,s*.32,0,s*.52)
  head.box(s*.508,2.128,.274,.126,.32,.152,hair,-s*.26)
  head.box(s*.481,2.034,.303,.104,.151,.121,shine,s*.54)
 }
 head.box(-.267,2.576,.44,.234,.367,.192,hair,.53,0,-.42)
 head.box(-.091,2.607,.498,.204,.366,.196,shine,.34)
 head.box(.089,2.527,.519,.174,.412,.158,hair,.24)
 head.box(.255,2.627,.454,.189,.338,.188,shine,.49,0,.4)

 // 发束由后脑左上绕回发髻底部，在折返处扎蝴蝶结。
 head.cyl(-.558,2.495,-.448,.152,.238,gold,.152,-1.25)
 head.cyl(-.741,2.434,-.452,.176,.269,hair,.144,-.93)
 head.cyl(-.86,2.248,-.47,.13,.29,shine,.17,-.12)
 head.cyl(-.801,2.159,-.521,.105,.227,shade,.142,.74)
 head.cyl(-.623,2.115,-.563,.135,.235,hair,.1,1.29)
 head.cyl(-.457,2.177,-.535,.118,.246,shine,.127,-.66)
 for(const s of sides){
  head.box(-.754+s*.097,2.111,-.469,.165,.101,.13,bow,s*.36)
  head.flat(-.754+s*.059,1.96,-.496,.082,.208,.067,plum,s*.35)
 }
 disc(head,-.754,2.157,-.389,.068,gold,.09)

 // 斜戴的贝雷帽，金色帽带与左侧三条相交的轨道形帽针。
 head.cyl(-.058,2.824,-.046,.631,.137,velvet,.652,.19)
 head.cyl(-.074,2.938,-.046,.66,.055,gold,.672,.19)
 head.cyl(-.108,2.977,-.057,.681,.181,plum,.809,.19)
 head.cyl(-.134,3.139,-.057,.796,.117,plum,.564,.19)
 head.box(-.574,2.732,.361,.358,.262,.196,velvet,.24)
 head.flat(-.626,2.494,.398,.111,.321,.084,plum,.32)
 head.flat(-.521,2.538,.413,.095,.267,.091,bow,-.06)
 for(const angle of [0,Math.PI/3,-Math.PI/3]){
  const dx=Math.cos(angle), dy=Math.sin(angle), z=.47+angle*.005
  for(const s of sides){
   head.flat(-.571-s*.048*dy,2.858+s*.048*dx,z,.298,.021,.025,gold,angle)
   head.flat(-.571+s*.144*dx,2.818+s*.144*dy,z+.002,.022,.102,.026,gold,angle)
  }
 }
 disc(head,-.571,2.869,.497,.074,gold)
 disc(head,-.571,2.869,.526,.052,jewel)

 // 紫外袍敞开，白衬衣领结下方为两道搭扣束腰。
 body.box(0,.854,0,1,1.026,.66,plum)
 body.box(0,1.242,.321,.528,.605,.084,ivory)
 body.box(0,1.807,.007,.676,.129,.605,ivory)
 for(const s of sides){
  body.flat(s*.284,1.281,.364,.038,.593,.041,gold,-s*.24)
  body.box(s*.129,1.681,.403,.225,.142,.099,bow,-s*.19)
  body.flat(s*.085,1.51,.398,.109,.222,.045,plum,s*.36)
 }
 disc(body,0,1.754,.47,.093,gold)
 disc(body,0,1.754,.499,.064,jewel)
 body.box(0,1.084,.341,.571,.334,.113,leather)
 for(const y of [1.131,1.286]){
  body.flat(0,y,.402,.192,.091,.045,gold)
  body.flat(0,y+.02,.429,.139,.051,.021,dark)
 }
 body.flat(0,.966,.364,.996,.106,.077,leather,-.159)
 body.flat(.273,.929,.411,.154,.116,.038,gold,-.159)

 // 前短后长的层叠裙摆，后片留在腿的后方。
 body.box(0,.745,.175,.877,.239,.427,lace)
 body.box(0,.796,.236,.78,.164,.352,ivory)
 body.box(0,.456,-.349,1.051,.524,.163,plum)
 body.flat(0,.49,-.434,1.043,.036,.024,gold)
 for(const s of sides){
  body.box(s*.465,.684,.035,.178,.294,.725,plum,s*.184)
  body.flat(s*.482,.708,.404,.178,.035,.025,gold,s*.184)
  const sleeve=arm(s), x=s*.665
  sleeve.box(x,1.354,0,.32,.526,.45,plum)
  sleeve.box(x,1.706,0,.369,.173,.529,velvet)
  sleeve.flat(x,1.696,0,.374,.036,.537,gold)
  sleeve.box(x,1.277,0,.369,.259,.527,plum)
  sleeve.flat(x,1.299,0,.379,.039,.536,gold)
  sleeve.box(x,1.18,0,.304,.112,.419,ivory)
  hand(sleeve,s,skin)

  const foot=leg(s), lx=s*.25
  foot.box(lx,.642,0,.465,.278,.57,skin)
  foot.box(lx,.23,0,.467,.425,.578,0x55384f)
  foot.flat(lx,.616,0,.471,.025,.582,gold)
  boot(foot,s,leather,dark)
  foot.box(lx,.251,0,.471,.106,.59,leather)
  foot.box(lx,.344,0,.485,.085,.604,ivory)
  disc(foot,lx,.386,.302,.032,gold,.034)
 }
}
