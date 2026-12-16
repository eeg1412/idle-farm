import { boot, disc, face, hand, sides, type Figure } from './parts'

export default function build({body,head,arm,leg}:Figure){
 const skin=0xffc5a0, hair=0xa64e38, copper=0xc56846, braid=0x793729
 const green=0x334839, olive=0x495438, cream=0xfff1dc, wine=0x93343c
 const gold=0xf7bb55, blue=0x344870, leather=0x754737, dark=0x492c27
 face(head,skin)

 // The hair sweeps forward from under the beret, parting over the right brow.
 head.cyl(0,2.11,-.255,.42,.74,braid,.535)
 head.cyl(0,2.67,0,.607,.37,hair,.475)
 head.box(.015,2.53,.514,.206,.47,.173,copper,-.29,-.23)
 head.box(-.21,2.63,.452,.256,.39,.187,hair,-.48,-.26,-.34)
 head.box(.269,2.65,.422,.208,.34,.175,hair,.48,-.24,.39)
 for(const s of sides){
  head.box(s*.47,2.35,.285,.19,.55,.233,hair,s*.18,-.21,s*.56)
  head.box(s*.526,2.33,-.052,.208,.526,.383,braid,-s*.12)
  // Looped plaits return behind the ears and meet the blue ribbon ends.
  head.cyl(s*.548,2.53,.131,.14,.31,copper,.115,s*.43,.32)
  head.cyl(s*.633,2.348,.042,.142,.275,hair,.133,-s*.23,.49)
  head.cyl(s*.635,2.193,-.099,.131,.254,copper,.14,s*.25,.86)
  head.cyl(s*.519,2.142,-.288,.132,.275,hair,.143,-s*.63,1.07)
  head.flat(s*.618,1.998,-.249,.109,.248,.102,blue,s*.45)
  head.flat(s*.481,2.025,-.314,.095,.204,.098,blue,-s*.31)
 }
 head.flat(-.376,2.685,.451,.047,.236,.069,gold,-.6,0,-.59)
 head.flat(-.376,2.685,.461,.047,.236,.069,gold,.6,0,-.59)

 // Tilt both layers together, with the enamelled compass on the low side.
 head.cyl(-.126,2.912,-.097,.535,.17,green,.602,.248,-.092)
 head.cyl(-.15,3.003,-.106,.601,.04,gold,.597,.248,-.092)
 head.cyl(-.169,3.032,-.113,.602,.138,0x405440,.464,.248,-.092)
 disc(head,-.499,2.949,.398,.136,gold,.084)
 disc(head,-.499,2.949,.446,.102,cream,.026)
 head.flat(-.499,2.868,.466,.041,.162,.022,leather)
 head.flat(-.499,2.929,.468,.162,.041,.022,leather)
 head.flat(-.499,2.916,.481,.066,.066,.023,gold,Math.PI/4)
 head.box(.251,3.001,.325,.079,.248,.102,copper,-.66)
 head.box(.394,3.138,.323,.209,.065,.097,copper,-.3)

 body.box(0,1.38,0,1,.5,.66,cream)
 body.box(0,1.066,0,.966,.355,.677,green)
 body.cyl(0,1.843,0,.339,.095,cream)
 body.cyl(0,1.899,0,.342,.045,wine)
 for(const s of sides){
  body.flat(s*.337,1.399,0,.105,.496,.683,leather,-s*.109)
  body.box(s*.114,1.713,.365,.196,.126,.084,wine,s*.28)
  body.flat(s*.079,1.585,.361,.098,.16,.044,wine,s*.39)
 }
 disc(body,0,1.778,.423,.081,gold)
 disc(body,0,1.778,.454,.051,0xb22d3a,.03)
 disc(body,0,1.34,.346,.037,gold)
 body.box(0,1.147,0,.995,.089,.694,0x253628)
 body.flat(.07,1.134,.36,.162,.115,.039,gold)
 body.flat(.07,1.156,.385,.099,.071,.022,leather)

 // Short split apron, offset opening and patch pocket over the cargo trousers.
 body.box(0,.854,0,1.018,.258,.71,wine)
 body.box(0,1.042,0,1.054,.105,.735,0xb24748)
 body.flat(0,.841,-.009,1.029,.04,.718,gold)
 body.flat(-.168,.832,.365,.139,.214,.046,olive,-.14)
 body.box(.261,.88,.374,.282,.178,.056,leather,.084)
 body.flat(.254,1.014,.411,.288,.038,.026,dark,.084)

 for(const s of sides){
  const sleeve=arm(s), trouser=leg(s), x=s*.665
  sleeve.box(x,1.52,0,.343,.36,.472,cream)
  sleeve.box(x,1.445,0,.319,.11,.452,leather)
  sleeve.flat(x,1.443,.236,.121,.111,.035,gold)
  sleeve.flat(x,1.465,.26,.075,.065,.018,dark)
  sleeve.box(x,1.251,0,.33,.203,.45,cream)
  sleeve.box(x,1.18,0,.306,.102,.459,0xf1ddce)
  hand(sleeve,s,skin)

  trouser.box(s*.25,.431,0,.465,.489,.57,olive)
  trouser.box(s*.25,.388,0,.45,.098,.576,0x85805e)
  trouser.flat(s*.468,.588,0,.077,.215,.39,green)
  trouser.flat(s*.482,.738,0,.078,.071,.401,olive)
  boot(trouser,s,leather,dark)
  trouser.box(s*.25,.237,0,.422,.154,.546,cream)
  trouser.flat(s*.25,.285,0,.438,.07,.557,leather)
  trouser.flat(s*.25,.27,.29,.124,.1,.036,gold)
  trouser.flat(s*.448,.182,.125,.082,.146,.129,blue,s*.46)
 }
}
