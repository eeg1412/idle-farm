import {boot,disc,face,hand,sides,type Figure} from './parts'

export default function build({body,head,arm,leg}:Figure){
 const skin=0xefbb98,roots=0x39212a,chestnut=0x593135,wave=0x74403c
 const coat=0xc68739,trim=0x703e2d,brass=0xf0bc59,linen=0xffebcf,indigo=0x383454
 face(head,skin)

 // Short nape and swept layers running from the part over the crown.
 head.box(0,2.15,-.374,.81,.68,.45,roots)
 head.cyl(0,2.75,-.018,.612,.28,chestnut,.49)
 for(const s of sides){
  head.box(s*.375,2.29,-.285,.38,.63,.48,chestnut,s*.17,.15,s*.48)
  head.box(s*.524,2.48,.015,.222,.425,.581,roots,-s*.23,.31)
  head.box(s*.504,2.639,-.025,.277,.27,.745,chestnut,-s*.25,.26,-s*.17)
  head.box(s*.48,2.371,.265,.127,.365,.176,chestnut,-s*.21,.2,s*.42)
  head.box(s*.264,2.75,-.113,.405,.292,.919,chestnut,-s*.29,.23,s*.25)
 }
 // Longer left wave, loose strand over the brow and a shorter right curl.
 head.box(-.119,2.875,.105,.546,.297,.927,wave,.23,-.095,.273)
 head.box(-.379,2.697,.335,.478,.276,.481,chestnut,.49,-.035,-.54)
 head.box(-.18,2.833,.488,.425,.214,.278,wave,.46,0,-.21)
 head.box(-.112,2.585,.551,.103,.314,.122,chestnut,.245)
 head.box(.31,2.839,.166,.382,.24,.817,chestnut,-.35,-.112,-.19)
 head.box(.397,2.633,.395,.247,.412,.274,wave,.46,.085,.43)

 // Lined, two-tier jacket framing the waistcoat and tied cravat.
 body.box(0,.854,0,.947,1.026,.64,coat)
 body.box(0,1.091,0,1,.786,.677,coat)
 body.flat(0,1.117,-.337,.993,.053,.027,trim)
 body.flat(0,.867,.313,.525,.951,.09,indigo)
 body.cyl(0,1.787,0,.364,.164,trim)
 body.cyl(0,1.844,0,.335,.13,linen)
 for(const s of sides){
  body.flat(s*.267,.919,.348,.05,.926,.044,trim)
  body.flat(s*.393,1.117,.34,.212,.053,.028,trim)
  body.flat(s*.131,.913,.346,.271,.05,.04,linen,s*.267)
  body.flat(s*.077,1.564,.363,.166,.304,.045,linen,s*-.474)
  body.flat(s*.155,1.802,.363,.339,.101,.11,linen,s*.326)
  for(const y of [1.239,1.492,1.74]){
   body.flat(s*.319,y-.018,.369,.144,.036,.035,brass)
   disc(body,s*.37,y,.389,.042,brass,.034)
  }

  const sleeve=arm(s),trouser=leg(s)
  sleeve.box(s*.665,1.257,0,.32,.623,.45,coat)
  sleeve.flat(s*.665,1.304,0,.334,.056,.467,trim)
  sleeve.box(s*.665,1.184,0,.303,.092,.409,linen)
  hand(sleeve,s,skin)
  trouser.box(s*.25,.269,0,.465,.651,.57,indigo)
  boot(trouser,s,0x834237,0x482b26)
  trouser.box(s*.25,.233,0,.487,.127,.59,0x73392e)
  for(const y of [.192,.27])trouser.flat(s*.25,y,.294,.18,.032,.035,0x492826,s*.16)
 }
 for(const y of [1.048,1.226,1.54])disc(body,0,y,.37,.037,brass,.036)
 body.flat(.098,1.611,.427,.113,.244,.067,linen,.735)
 disc(body,0,1.813,.437,.105,0xfff0d9,.12)

 // Leather shoulder strap and framed buckle.
 const leather=0x65332c
 body.flat(0,.839,.367,.129,1.206,.112,leather,.753)
 body.flat(0,.839,-.331,.129,1.206,.073,leather,.753)
 body.flat(-.409,1.841,.024,.132,.068,.773,leather)
 body.flat(-.185,1.548,.437,.189,.182,.034,brass,.753)
 body.flat(-.185,1.575,.455,.124,.128,.024,leather,.753)
}
