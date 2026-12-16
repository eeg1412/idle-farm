import { boot, disc, face, hand, sides, type Figure } from './parts'

export default function build({body,head,arm,leg}:Figure){
 const skin=0xffc39f, chestnut=0x934d34, curl=0xb66740, shade=0x67382d
 const leather=0x74402f, brass=0xf4b961, fleece=0xffdbac, linen=0xffedda, scarf=0xc54c2c
 face(head,skin)

 // 松卷从帽檐下翻出，鬓发在耳前，后颈留出转头的空间。
 head.cyl(0,2.65,-.025,.59,.24,chestnut,.62)
 head.box(0,2.17,-.435,.76,.59,.33,shade)
 for(const s of sides){
  head.box(s*.34,2.12,-.4,.29,.62,.3,chestnut,-s*.19)
  head.box(s*.5,2.24,-.2,.26,.52,.35,shade,s*.21)
  head.box(s*.55,2.39,.015,.22,.39,.43,chestnut,-s*.33)
  head.box(s*.58,2.47,.16,.27,.16,.31,curl,s*.39)
  head.box(s*.439,2.34,.313,.16,.41,.21,chestnut,s*.31,0,s*.5)
  head.box(s*.349,2.588,.406,.31,.207,.218,curl,s*.43,0,s*.51)
 }
 head.box(-.167,2.625,.478,.342,.202,.215,chestnut,.52)
 head.box(.145,2.646,.472,.289,.206,.23,curl,-.52)
 head.box(.022,2.493,.534,.138,.305,.125,chestnut,-.27)

 // 宽檐牧帽，斜戴的金边、皮帽带与方扣。
 const tilt=.112
 head.cyl(0,2.805,0,.902,.078,shade,.902,tilt,-.05)
 head.cyl(0,2.865,0,.919,.046,0xe4ac72,.919,tilt,-.05)
 head.cyl(0,2.89,0,.884,.056,0x995a3d,.875,tilt,-.05)
 head.cyl(-.024,2.907,0,.604,.423,0xa86847,.405,tilt,-.05)
 head.cyl(-.012,2.925,0,.612,.126,0x66372b,.557,tilt,-.05)
 head.flat(-.163,2.914,.565,.187,.134,.036,brass,tilt,0,-.26)
 head.flat(-.169,2.94,.584,.131,.083,.032,leather,tilt,0,-.26)

 // 帽带左侧的麦穗、绿叶和白花。
 head.box(-.618,2.945,.305,.335,.101,.157,0x79823a,-.26,0,.44)
 head.box(-.544,3.001,.377,.099,.315,.105,0xf4bd65,.29)
 head.box(-.648,2.964,.358,.1,.308,.116,0xd89544,.89)
 for(const s of sides){
  head.flat(-.493,2.897,.438+s*.007,.098,.218,.114,linen,s*.76)
 }
 disc(head,-.493,3.006,.516,.056,brass)

 // 羊羔绒背心敞襟，红巾在胸前打结。
 body.box(0,1.001,0,.97,.876,.653,0x975537)
 body.box(0,.987,0,.997,.11,.69,fleece)
 body.flat(0,1.047,.323,.332,.814,.054,linen)
 body.box(0,1.753,-.303,.96,.145,.139,fleece)
 body.box(0,1.768,-.156,.814,.142,.442,scarf)
 for(const s of sides){
  body.box(s*.347,1.672,.29,.313,.208,.208,fleece,-s*.2)
  body.box(s*.207,1.061,.349,.092,.674,.087,fleece,-s*.14)
  body.box(s*.217,1.735,.327,.454,.153,.214,scarf,s*.34)
  for(const y of [1.165,1.378]){
   body.flat(s*.334,y,.352,.261,.081,.046,leather)
   body.flat(s*.301,y-.012,.38,.148,.105,.036,brass)
   body.flat(s*.301,y+.01,.398,.092,.063,.024,leather)
  }
 }
 body.box(.071,1.365,.41,.134,.353,.073,scarf,.35)
 body.box(-.071,1.462,.418,.118,.243,.085,0xe16739,-.39)
 body.box(0,1.636,.434,.177,.158,.131,0xa73924,.13)
 body.box(0,.854,0,.982,.157,.668,0x57322a)
 body.flat(.036,.859,.343,.223,.15,.06,brass)
 body.flat(.036,.891,.376,.156,.086,.029,leather)

 for(const s of sides){
  const a=arm(s), l=leg(s), x=s*.25
  a.box(s*.665,1.26,0,.323,.61,.449,linen)
  a.box(s*.665,1.224,0,.369,.17,.493,0xe5c7b9)
  a.box(s*.665,1.333,0,.373,.074,.498,linen)
  hand(a,s,skin)

  l.box(x,.23,0,.465,.69,.57,0x624339)
  l.flat(x,.462,.286,.315,.159,.024,0x825141)
  if(s<0){
   l.box(x-.033,.634,.288,.33,.224,.105,0x835340)
   l.flat(x-.033,.768,.348,.347,.094,.042,leather)
   disc(l,x-.033,.806,.376,.033,brass)
  }else{
   l.flat(x,.698,0,.476,.096,.59,leather)
   l.flat(x,.687,.302,.161,.118,.038,brass)
   l.flat(x,.71,.321,.104,.07,.023,leather)
  }
  boot(l,s,0x914e36,0x432b26)
  l.box(x,.225,0,.456,.187,.588,leather)
  l.box(x,.366,0,.482,.092,.612,fleece)
  l.flat(x,.269,.297,.222,.052,.025,0xe0a259,s*.28)
 }
}
