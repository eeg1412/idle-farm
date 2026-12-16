import {boot,disc,face,hand,sides,type Figure} from './parts'

export default function build({body,head,arm,leg}:Figure){
 const skin=0xffd4bc,hair=0xc28a60,light=0xe1aa75,shade=0x965e41
 const olive=0x646443,edge=0x898059,stripe=0x505744,cream=0xf6e2cd
 const leather=0x744838,dark=0x4f322c,brass=0xeab66b
 face(head,skin)

 // Layered nape, swept fringe and outward flicks under the cap.
 head.cyl(0,2.61,-.01,.58,.3,hair,.6)
 head.box(0,2.16,-.39,.89,.65,.4,shade)
 for(const s of sides){
  head.cyl(s*.31,2.07,-.47,.035,.54,hair,.195,s*.27)
  head.cyl(s*.53,2.15,-.23,.055,.6,hair,.19,s*.16)
  head.cyl(s*.615,2.34,-.04,.025,.4,shade,.16,s*.56)
  head.cyl(s*.5,2.28,.26,.045,.52,hair,.16,s*.12)
  head.cyl(s*.55,2.52,.24,.025,.4,light,.14,s*.76)
 }
 head.cyl(-.3,2.57,.47,.035,.38,light,.16,-.83)
 head.cyl(.36,2.5,.44,.04,.38,hair,.16,.37)
 head.cyl(.075,2.39,.556,.016,.52,hair,.157,-.46)
 head.cyl(-.014,2.58,.603,.018,.34,light,.11,-.75)

 // Soft cap leaning to the left with a leather band, piped bill and brass snap.
 head.cyl(0,2.815,-.01,.627,.145,leather,.65,.1)
 head.cyl(-.055,2.93,-.045,.66,.18,olive,.735,.1)
 head.cyl(-.07,3.09,-.045,.735,.175,olive,.43,.1)
 head.cyl(-.08,3.245,-.045,.097,.065,edge,.082,.1)
 head.box(.065,2.833,.526,.94,.075,.43,edge,.1,.14)
 head.box(.064,2.86,.522,.946,.074,.43,olive,.1,.14)
 disc(head,-.46,2.855,.453,.104,dark,.085)
 disc(head,-.46,2.855,.497,.08,brass)
 head.cyl(.205,2.934,.604,.036,.33,hair,.047,-.39)
 head.cyl(.346,3.14,.604,.046,.176,hair,.015,-1.92)

 // Open utility vest over the striped roll-neck.
 body.box(0,.854,0,1,1.026,.66,olive)
 body.flat(0,1.045,.326,.413,.836,.055,cream)
 for(const y of [1.37,1.604,1.746])body.flat(0,y,.355,.416,.067,.02,stripe)
 body.cyl(0,1.827,0,.37,.144,cream,.391)
 body.box(0,.913,0,1.013,.111,.7,dark)
 body.flat(0,.899,.36,.225,.139,.052,brass)
 body.flat(0,.926,.387,.165,.085,.019,leather)
 for(const s of sides){
  const x=s*.35
  body.flat(s*.212,1.026,.345,.036,.85,.06,edge)
  body.box(x,1.647,0,.131,.244,.707,leather)
  body.flat(x,1.711,.357,.166,.118,.033,brass)
  body.flat(x,1.734,.376,.118,.072,.018,leather)
  for(const y of [1.065,1.381]){
   body.box(x,y,.37,.267,.25,.12,olive)
   body.flat(x,y+.167,.43,.273,.087,.04,edge)
   body.flat(x,y+.14,.452,.055,.064,.023,brass)
  }

  const a=arm(s),ax=s*.665
  a.box(ax,1.177,0,.298,.24,.397,skin)
  a.box(ax,1.316,0,.32,.564,.45,cream)
  for(const y of [1.482,1.613])a.flat(ax,y,0,.335,.065,.464,stripe)
  a.box(ax,1.281,0,.368,.152,.494,0xe5c8b0)
  a.box(ax,1.354,0,.378,.086,.504,cream)
  a.box(ax,1.17,0,.312,.08,.418,dark)
  hand(a,s,0x654038)

  const l=leg(s),lx=s*.25
  l.box(lx,.23,0,.373,.24,.482,cream)
  l.box(lx,.426,0,.465,.494,.57,0x815b4a)
  l.box(lx,.389,0,.479,.09,.586,0xc3997c)
  l.box(lx,.502,.283,.276,.2,.044,0x684437)
  if(s<0){
   l.box(-.472,.62,.043,.152,.259,.371,leather)
   l.flat(-.548,.786,.043,.04,.089,.38,0x946550)
   l.flat(-.569,.768,.043,.024,.057,.063,brass)
  }else{
   l.flat(lx,.756,0,.481,.078,.586,dark)
   l.flat(lx,.744,.293,.121,.104,.039,brass)
   l.flat(lx,.766,.318,.074,.06,.018,leather)
  }
  boot(l,s,leather,0x402d2b)
  l.box(lx,.226,0,.428,.119,.528,dark)
  for(const tilt of [-.42,.42])l.flat(lx,.267,.266,.211,.029,.027,brass,tilt)
 }
}
