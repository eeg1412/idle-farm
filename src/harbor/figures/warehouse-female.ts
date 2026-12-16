import {boot,disc,face,glasses,hand,sides,type Figure} from './parts'

export default function build({body,head,arm,leg}:Figure){
 const skin=0xffc3a4, hair=0x593739, chestnut=0x744740, shadow=0x402730
 const ivory=0xffeddb, gold=0xe9af57, wine=0x8a213e, vest=0xa73e38
 const leather=0x6a4036, trousers=0x484359

 face(head,skin)
 glasses(head,gold,true)

 // Gather the back hair up into the off-centre bun. The parting is on the right.
 head.cyl(0,2.16,-.235,.402,.66,shadow,.493)
 head.cyl(0,2.72,-.03,.609,.296,hair,.47)
 head.cyl(.015,2.97,-.04,.462,.105,chestnut,.305)
 for(const s of sides){
  head.box(s*.43,2.33,-.246,.255,.565,.414,hair,-s*.17,.29)
  head.box(s*.506,2.36,.115,.175,.493,.3,hair,s*.18)
  head.box(s*.485,2.21,.304,.108,.427,.137,chestnut,s*.21,0,s*.36)
  head.box(s*.502,2.058,.31,.097,.211,.119,hair,-s*.55)
  disc(head,s*.519,2.182,.368,.05,gold,.084)
 }
 head.box(-.17,2.681,.416,.259,.497,.238,chestnut,-.86,.095,-.24)
 head.box(-.364,2.436,.365,.172,.487,.186,hair,-.775,.1,-.58)
 head.box(.076,2.615,.488,.134,.334,.164,hair,-.215,-.21)
 head.box(.315,2.555,.355,.204,.492,.227,chestnut,.69,-.03,.57)

 head.cyl(-.324,2.901,-.269,.34,.105,gold,.344,.41)
 head.cyl(-.387,2.928,-.316,.33,.29,hair,.36,.4)
 head.cyl(-.463,3.158,-.339,.33,.16,chestnut,.222,.35)
 head.box(-.569,2.966,-.194,.23,.322,.29,hair,-.49)
 // Burgundy ribbon and the gold star pin at the temple.
 head.box(-.687,2.576,.18,.324,.176,.18,wine,.32,0,-.58)
 head.box(-.72,2.296,.163,.147,.395,.104,wine,-.49,0,-.61)
 head.box(-.605,2.344,.274,.137,.317,.096,wine,-.095,0,-.53)
 for(const y of [2.706,2.777])head.flat(-.476,y,.393,.272,.028,.036,gold,-.14,0,-.65)
 disc(head,-.592,2.764,.326,.131,gold,.128)
 disc(head,-.592,2.764,.393,.101,ivory,.027)
 for(const tilt of [0,Math.PI/4])head.flat(-.592,2.747,.411,.175,.034,.019,0xc68939,tilt)
 head.flat(-.592,2.673,.412,.036,.182,.022,0xad6937)

 // Fitted double-breasted waistcoat, shirt, belt and a folded cloth at the hip.
 body.box(0,.854,0,.995,.157,.661,leather)
 body.flat(0,.891,.339,.231,.109,.048,gold)
 body.flat(0,.914,.365,.148,.063,.018,leather)
 body.box(0,.991,0,.982,.889,.654,vest)
 body.box(0,1.414,0,1,.465,.64,ivory)
 body.flat(0,1.395,.33,.26,.47,.041,ivory)
 body.box(.44,.716,.249,.211,.348,.199,ivory,.195)
 body.flat(.466,.762,.353,.213,.042,.031,vest,.195)
 for(const s of sides){
  body.flat(s*.253,1.378,.351,.192,.496,.06,0x862d31,-s*.52)
  body.flat(s*.157,1.37,.383,.03,.485,.031,gold,-s*.52)
  body.box(s*.149,1.748,.328,.241,.134,.123,ivory,-s*.41)
  body.box(s*.077,1.509,.43,.112,.289,.079,wine,s*.424)
  for(const y of [1.153,1.337])disc(body,s*.145,y,.34,.044,gold)

  const sleeve=arm(s), x=s*.665
  sleeve.box(x,1.186,0,.32,.69,.45,ivory)
  sleeve.box(x,1.518,0,.354,.301,.479,0xf9dfcf)
  sleeve.box(x,1.265,0,.338,.102,.467,leather)
  sleeve.flat(x,1.275,.237,.113,.082,.025,gold)
  sleeve.box(x,1.172,0,.349,.096,.481,ivory)
  hand(sleeve,s,skin)

  const limb=leg(s), hip=s*.25
  limb.box(hip,.23,0,.366,.365,.464,0x664753)
  limb.box(hip,.477,0,.465,.443,.57,trousers)
  limb.flat(hip,.511,0,.471,.039,.579,gold)
  limb.box(s*.48,.622,0,.081,.205,.291,0x544e66)
  limb.flat(s*.517,.737,0,.031,.038,.306,gold)
  boot(limb,s,leather,0x402933)
  limb.box(hip,.248,0,.405,.101,.493,ivory)
  limb.flat(hip,.265,.251,.239,.062,.031,leather)
  limb.flat(hip,.261,.27,.094,.07,.022,gold)
  limb.box(s*.456,.142,-.102,.094,.137,.237,wine,0,s*.52)
 }
 disc(body,0,1.77,.482,.084,gold)
 disc(body,0,1.77,.51,.055,wine,.028)
}
