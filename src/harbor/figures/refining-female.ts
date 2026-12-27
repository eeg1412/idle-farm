import {boot, disc, face, hand, sides, type Figure} from './parts'

export default function build({body,head,arm,leg}:Figure){
 const skin=0xffddce, hair=0xab8da9, shade=0x705975, glint=0xc9a9bf
 const coat=0xffeee9, lining=0xb18abe, bow=0x895c9c, apron=0x503c4a
 const leather=0x563a3b, gold=0xe7ac62, glove=0x513b49
 face(head,skin)

 // The curled bob wraps behind both ears. Leave the nape clear of the collar.
 head.cyl(0,2.69,-.025,.644,.33,hair,.55)
 head.cyl(0,3.00,-.025,.56,.14,hair,.31)
 head.cyl(0,2.035,-.295,.36,.79,shade,.39)
 for(const s of sides){
  head.cyl(s*.26,2.06,-.405,.208,.77,0x927492,.237,-s*.11)
  head.cyl(s*.474,2.035,-.198,.216,.805,hair,.179,s*.095)
  head.cyl(s*.537,2.14,.082,.148,.681,0x957995,.159,s*.09)
  head.cyl(s*.461,2.19,.324,.078,.625,hair,.143,-s*.091)
  head.cyl(s*.328,2.56,.447,.104,.329,glint,.165,s*.36)
 }
 head.cyl(-.126,2.596,.501,.114,.28,hair,.179,-.53)
 head.cyl(.048,2.485,.55,.051,.4,glint,.178,-.39)
 head.box(.088,3.087,.01,.081,.218,.094,glint,-.53)
 head.box(.026,3.235,.01,.246,.078,.084,hair,-.17)

 // Brass goggles sit above the fringe with the lenses tilted up.
 head.cyl(0,2.79,-.025,.645,.124,leather,.61)
 head.box(0,2.911,.589,.18,.088,.093,gold)
 for(const s of sides){
  head.cyl(s*.228,2.845,.507,.221,.193,leather,.213,0,1.09)
  head.cyl(s*.228,2.938,.602,.187,.103,gold,.186,0,1.09)
  head.cyl(s*.228,2.989,.647,.146,.048,0xc8acce,.139,0,1.09)
  head.flat(s*.228-.052,3.04,.65,.064,.073,.034,0xffeff6,-.44,-.48)
 }
 // Star clasp and purple ribbon above the left temple.
 head.box(-.672,2.611,.207,.29,.2,.16,bow,.36)
 head.box(-.693,2.335,.227,.139,.389,.103,lining,-.42)
 head.box(-.572,2.374,.321,.124,.302,.094,bow,-.12)
 head.flat(-.586,2.589,.395,.175,.175,.081,gold,.785)
 head.flat(-.586,2.589,.406,.175,.175,.078,gold)
 disc(head,-.586,2.677,.45,.053,bow)

 // Open coat, apron and belt. Only the back and sides extend below the skirt.
 body.box(0,.854,0,1,1.026,.66,coat)
 body.box(0,.813,.315,.72,.859,.112,apron)
 body.box(0,.762,.007,1.067,.092,.737,coat)
 body.flat(0,.84,.373,.71,.055,.031,lining)
 body.box(0,.42,-.33,1.101,.611,.119,coat)
 body.flat(0,.465,-.394,1.09,.085,.024,lining)
 body.flat(0,.43,-.268,1.064,.45,.024,bow)
 for(const s of sides){
  body.box(s*.541,.423,0,.156,.604,.755,coat,s*.145)
  body.flat(s*.528,.477,.379,.161,.077,.03,lining,s*.145)
  body.flat(s*.269,1.561,.351,.106,.338,.055,leather,s*.29)
  body.flat(s*.41,1.38,.356,.142,.464,.055,gold,-s*.279)
  body.flat(s*.421,1.39,.374,.116,.467,.033,coat,-s*.279)
  body.box(s*.098,1.737,.381,.204,.133,.1,bow,s*.244)
 }
 disc(body,0,1.805,.441,.079,gold)
 disc(body,0,1.805,.469,.044,lining)
 body.box(0,1.097,0,1.038,.141,.775,leather)
 body.flat(0,1.085,.402,.216,.166,.059,gold)
 body.flat(0,1.119,.426,.146,.099,.033,leather)
 body.box(0,1.042,-.428,.581,.203,.16,bow)
 body.box(0,1.012,-.49,.141,.253,.11,lining)

 for(const s of sides){
  const a=arm(s), l=leg(s), x=s*.665, foot=s*.25
  a.box(x,1.525,0,.334,.355,.46,coat)
  a.box(x,1.47,0,.344,.101,.47,leather)
  a.flat(x,1.465,.23,.143,.111,.036,gold)
  a.box(x,1.235,0,.323,.247,.441,coat)
  a.flat(x,1.217,0,.306,.054,.42,gold)
  a.box(x,1.18,0,.271,.079,.36,glove)
  hand(a,s,glove)

  l.box(foot,.584,0,.46,.336,.565,skin)
  l.box(foot,.23,0,.465,.418,.57,apron)
  l.flat(foot,.601,0,.47,.031,.576,0xd59a85)
  boot(l,s,0x916253,0x493439)
  l.box(foot,.254,0,.487,.105,.621,coat)
  l.flat(foot,.225,.316,.098,.141,.042,leather)
  l.flat(foot,.275,.341,.064,.064,.026,gold,.785)
 }
}
