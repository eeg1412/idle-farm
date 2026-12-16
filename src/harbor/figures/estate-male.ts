import {boot,disc,face,hand,sides,type Figure} from './parts'

export default function build({body,head,arm,leg}:Figure){
 const coat=0x69694e,shade=0x474939,olive=0x808062,gold=0xe7af60,cream=0xffe6c7
 const hair=0x593930,lock=0x795044,dark=0x40282a,leather=0x61413a,linen=0xffefdf
 const emerald=0x208159
 face(head,0xffbf99)

 // Short curls behind the ears and the long forelock falling from the right part.
 head.cyl(0,2.15,-.145,.467,.76,dark,.547)
 head.cyl(0,2.695,0,.577,.315,hair,.51)
 for(const s of sides){
  head.box(s*.299,2.18,-.425,.305,.605,.272,hair,-s*.24,0,-s*.45)
  head.box(s*.505,2.325,-.158,.205,.529,.4,hair,s*.23)
  head.box(s*.49,2.435,.211,.173,.407,.27,hair,-s*.29,0,s*.36)
 }
 head.box(-.233,2.617,.42,.613,.236,.25,hair,.387,0,-.39)
 head.box(-.186,2.746,.476,.522,.164,.202,lock,.388,0,-.32)
 head.box(.094,2.515,.537,.177,.461,.16,lock,-.275)
 head.box(.345,2.599,.391,.233,.453,.253,hair,.543,0,.57)
 head.box(.466,2.697,.245,.196,.392,.231,lock,.86,0,.49)

 // Tilt the entire beret, including its narrow welt, down towards the ribbon.
 head.cyl(-.093,2.831,-.041,.584,.15,shade,.652,.25,-.1)
 head.cyl(-.117,2.949,-.051,.677,.059,gold,.715,.25,-.1)
 head.cyl(-.144,2.99,-.062,.725,.187,coat,.56,.25,-.1)
 head.cyl(-.17,3.138,-.074,.581,.076,olive,.415,.25,-.1)
 head.box(-.729,2.585,.178,.327,.175,.173,cream,.25,0,-.61)
 head.box(-.723,2.156,.159,.132,.551,.086,cream,-.362,.256)
 head.box(-.631,2.275,.281,.133,.405,.083,0xffd59c,-.105,.12)
 disc(head,-.58,2.703,.344,.124,gold,.134)
 disc(head,-.58,2.703,.414,.058,emerald)
 head.flat(-.496,2.713,.497,.045,.321,.064,gold,-.489,.694)
 head.box(-.522,2.812,.502,.073,.161,.066,gold,.063,.694)
 head.box(-.428,2.805,.539,.074,.156,.061,gold,-.987,.694)

 // Open coat over a buff waistcoat, with a cravat pinned at the collar.
 body.box(0,.854,0,1,1.026,.66,coat)
 body.flat(0,.95,.33,.482,.68,.06,0xb48b67)
 body.flat(0,1.506,.335,.478,.361,.073,linen)
 body.flat(0,1.452,.387,.194,.197,.057,0xa94c2a,.785)
 body.box(0,1.565,.385,.185,.25,.073,0xc76131)
 disc(body,0,1.755,.434,.095,gold,.061)
 disc(body,0,1.755,.471,.055,emerald)
 body.box(0,1.033,0,1.031,.139,.713,leather)
 body.flat(0,1.021,.37,.236,.167,.048,gold)
 body.flat(0,1.059,.398,.153,.09,.031,dark)
 body.flat(.352,.655,.331,.178,.39,.063,cream,-.114)
 body.flat(.37,.651,.332,.186,.057,.072,gold,-.114)
 for(const s of sides){
  body.flat(s*.253,1.189,.361,.052,.654,.046,gold,-s*.233)
  body.box(s*.334,1.194,.343,.158,.624,.064,coat,-s*.233)
  body.flat(s*.178,1.742,.385,.178,.155,.057,linen,s*.546)
  for(const y of [1.283,1.489,1.695])
   disc(body,s*(.297+(y-1.283)*.235),y,.388,.042,gold)
  // Split tails behind the thighs keep the front of each leg clear.
  body.box(s*.302,.595,-.366,.547,.474,.128,shade,s*.149,.33)
  body.flat(s*.333,.59,-.436,.553,.062,.138,gold,s*.149,.33)
  body.box(s*.523,.652,-.115,.118,.419,.491,coat,s*.233,.15)
  body.flat(s*.57,.645,-.142,.131,.056,.501,gold,s*.233,.15)

  const a=arm(s),l=leg(s)
  a.box(s*.665,1.36,0,.32,.52,.45,coat)
  a.box(s*.665,1.816,0,.338,.079,.464,gold)
  a.box(s*.665,1.244,0,.35,.218,.478,gold)
  a.box(s*.665,1.288,0,.36,.134,.485,olive)
  a.box(s*.665,1.181,0,.314,.086,.435,linen)
  hand(a,s,leather)
  l.box(s*.25,.23,0,.465,.69,.57,linen)
  if(s===-1){
   l.box(-.25,.746,0,.482,.091,.586,leather)
   l.flat(-.346,.73,.299,.125,.121,.037,gold)
  }
  boot(l,s,leather,0x392529)
  l.box(s*.25,.25,0,.47,.209,.589,leather)
  l.box(s*.25,.386,0,.486,.112,.612,0x805748)
  l.flat(s*.25,.38,0,.489,.032,.619,gold)
  l.flat(s*.31,.291,.299,.097,.088,.033,gold)
 }
}
