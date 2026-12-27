import {boot, disc, face, hand, sides, type Figure} from './parts'

export default function build({body,head,arm,leg}:Figure){
 const skin=0xe6a381, hair=0x692f43, shade=0x4d2439, braid=0x8d4255
 const coat=0x653f74, plum=0x45274f, silk=0x865487, gold=0xedbc72, ivory=0xffebdb
 const leather=0x54353c, cuff=0x794950

 face(head,skin)
 // The crown braid descends behind the ears into a low, coiled bun.
 head.box(0,2.13,-.275,1.12,.72,.62,shade)
 head.cyl(0,2.68,-.025,.615,.34,hair,.46)
 head.cyl(0,2.98,-.035,.478,.116,braid,.285)
 disc(head,0,2.49,-.46,.492,hair,.44)
 disc(head,0,2.37,-.65,.344,shade,.235)
 disc(head,0,2.37,-.74,.238,hair,.12)
 for(let i=-5;i<=5;i++){
  const a=i*.344, x=Math.sin(a), y=Math.cos(a)
  head.box(.594*x,2.374+.634*y,.095-.26*x*x,.328,.245,.34,
   i%2?hair:braid,-a,i%2?.34:-.34)
 }
 // Off-centre part, swept fringe and two loose curls.
 head.box(-.151,2.683,.442,.656,.236,.28,braid,.49,0,-.31)
 head.box(.335,2.659,.424,.417,.231,.257,hair,-.79,0,.48)
 for(const s of sides){
  head.box(s*.49,2.35,.307,.179,.39,.235,hair,s*.14,0,s*.45)
  head.box(s*.46,2.217,.357,.11,.204,.135,braid,-s*.48)
  head.box(s*.465,2.085,.366,.084,.176,.107,hair,s*.58)
  disc(head,s*.563,2.344,.103,.057,gold,.166)
  head.cyl(s*.577,2.166,.153,.061,.15,gold,.022)
 }
 // Left ribbon with ivory streamers and a gold leaf comb.
 head.box(-.701,2.057,-.199,.176,.44,.093,coat,-.26)
 head.flat(-.699,2.105,-.145,.058,.39,.04,ivory,-.26)
 head.box(-.758,2.436,-.155,.268,.184,.173,silk,-.39)
 head.box(-.629,2.449,-.336,.16,.168,.259,coat,.24)
 head.box(-.677,2.53,-.088,.092,.28,.101,gold,.285)
 head.box(-.727,2.512,-.069,.071,.175,.088,gold,.9)
 disc(head,-.643,2.507,-.035,.081,plum,.12)
 disc(head,-.643,2.507,.031,.042,gold)

 body.box(0,.854,0,1,1.026,.66,coat)
 body.flat(0,1.156,.33,.35,.572,.04,plum)
 body.cyl(0,1.794,0,.391,.136,plum,.37)
 for(const s of sides){
  body.flat(s*.285,1.278,.348,.195,.566,.058,silk,-s*.43)
  body.flat(s*.206,1.243,.384,.036,.55,.031,gold,-s*.43)
  body.box(s*.151,1.735,.395,.241,.119,.131,coat,-s*.36)
 }
 for(const y of [1.292,1.41])body.flat(0,y,.36,.197,.041,.034,gold)
 body.box(0,1.489,.388,.274,.144,.099,ivory)
 body.box(0,1.579,.428,.389,.138,.106,ivory)
 disc(body,0,1.796,.462,.108,gold,.083)
 disc(body,0,1.796,.51,.075,0xa74396)

 // Short front hem and longer back panels clear the moving legs.
 body.box(0,.822,.008,1.073,.296,.753,coat)
 body.box(0,.779,.02,1.063,.077,.71,ivory)
 body.flat(0,.848,.39,1.046,.039,.032,gold)
 body.box(0,.521,-.378,1.174,.562,.193,plum)
 body.flat(0,.532,-.472,1.156,.042,.025,gold)
 body.box(0,1.079,0,1.027,.134,.709,leather)
 body.flat(0,1.081,.389,1.02,.122,.048,leather,-.112)
 body.flat(-.105,1.065,.422,.238,.179,.05,gold,-.112)
 body.flat(-.105,1.101,.45,.164,.107,.025,leather,-.112)
 for(const s of sides){
  body.box(s*.537,.624,-.003,.166,.473,.78,coat,s*.158)
  body.flat(s*.47,.633,.387,.04,.453,.04,gold,s*.158)
  body.box(s*.579,.577,-.006,.164,.088,.761,ivory,s*.158)

  const sleeve=arm(s), x=s*.665
  sleeve.box(x,1.211,0,.304,.604,.417,plum)
  sleeve.box(x,1.583,0,.355,.297,.483,coat)
  sleeve.flat(x,1.566,0,.367,.043,.495,gold)
  sleeve.box(x,1.255,0,.349,.178,.461,coat)
  sleeve.flat(x,1.256,0,.355,.039,.468,gold)
  sleeve.box(x,1.18,0,.338,.093,.449,ivory)
  hand(sleeve,s,skin)

  const foot=leg(s), bx=s*.25
  foot.box(bx,.23,0,.465,.69,.57,ivory)
  foot.box(bx,.238,0,.473,.326,.595,leather)
  foot.box(bx,.497,0,.485,.112,.617,cuff)
  foot.flat(bx,.493,0,.495,.032,.628,gold)
  foot.flat(bx,.307,.302,.145,.175,.027,cuff)
  foot.flat(bx,.333,.317,.168,.026,.019,gold,.71)
  foot.flat(bx,.425,.32,.168,.026,.019,gold,-.71)
  foot.flat(bx,.255,.31,.156,.081,.039,gold)
  boot(foot,s,leather,0x342331)
 }
}
