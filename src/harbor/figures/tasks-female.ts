import { boot, disc, face, glasses, hand, sides, type Figure } from './parts'

export default function build({body,head,arm,leg}:Figure){
 const skin=0xffd4bc, hair=0x824f42, curl=0x573434, light=0x9e6551
 const navy=0x343153, ribbon=0x344282, gold=0xedb65e, linen=0xfff4ed
 const leather=0x613a32, sole=0x382331, stockings=0x503747
 face(head,skin)
 glasses(head,0xbf8737,true)

 // Short bob, with turned ends below the ears and a swept fringe.
 head.box(0,2.13,-.366,.96,.65,.51,curl)
 head.cyl(0,2.697,0,.594,.29,hair,.46)
 for(const s of sides){
  head.box(s*.475,2.16,-.21,.31,.63,.53,hair,s*.14,0,-s*.4)
  head.box(s*.546,2.19,.131,.202,.61,.34,hair,s*.09,0,s*.32)
  head.box(s*.52,2.096,.2,.16,.217,.26,light,-s*.47,0,s*.36)
  head.box(s*.363,2.086,-.447,.28,.246,.3,hair,s*.28,0,-s*.44)
  head.box(s*.47,2.44,.344,.155,.47,.19,light,s*.22,0,s*.68)
 }
 head.box(-.223,2.637,.455,.365,.337,.221,hair,.44,0,-.39)
 head.box(.306,2.644,.424,.283,.31,.206,hair,.29,0,.55)
 head.box(.046,2.567,.54,.212,.394,.158,light,-.254,-.22)

 // Beret set back from the hairline, with a gilt band and side bow.
 const tilt=.19
 head.cyl(-.051,2.759,-.128,.575,.113,navy,.622,tilt,.23)
 head.cyl(-.061,2.842,-.117,.625,.037,gold,.637,tilt,.23)
 head.cyl(-.079,2.871,-.091,.649,.167,navy,.583,tilt,.23)
 head.cyl(-.104,3.016,-.059,.592,.104,navy,.416,tilt,.23)
 head.box(-.655,2.659,.153,.29,.161,.132,ribbon,-.21,0,-.59)
 for(const s of sides){
  head.flat(-.657+s*.063,2.389,.235,.102,.312,.072,ribbon,.24+s*.24,0,-.6)
 }
 head.box(-.617,2.62,.298,.151,.151,.105,gold,.785,0,-.6)
 head.flat(-.646,2.665,.342,.06,.06,.039,navy,.785,0,-.6)
 // The little loop of hair projects above the front of the cap.
 head.flat(.021,2.918,.407,.061,.301,.082,hair,.097)
 head.flat(.118,3.174,.407,.238,.063,.084,light,.16)
 head.flat(.238,3.092,.407,.061,.143,.082,hair,.24)
 head.flat(.188,3.074,.407,.105,.049,.074,hair,-.08)

 // Blouse, short mantle and fitted bodice.
 body.box(0,.854,0,.928,.487,.61,leather)
 body.box(0,1.294,0,.982,.551,.651,linen)
 body.box(0,1.617,-.198,1.036,.26,.388,navy)
 body.flat(0,1.594,-.381,1.014,.042,.058,gold)
 body.box(0,1.782,0,.717,.103,.686,linen)
 for(const s of sides){
  body.box(s*.391,1.538,.199,.239,.318,.318,navy,-s*.19)
  body.flat(s*.374,1.542,.359,.242,.04,.043,gold,-s*.19)
  body.flat(s*.136,1.678,.358,.243,.136,.104,ribbon,s*.18)
  body.flat(s*.091,1.477,.361,.097,.259,.076,ribbon,s*.34)
 }
 disc(body,0,1.753,.42,.101,gold)
 disc(body,0,1.753,.447,.073,0x2257a3)
 for(const y of [1.168,1.261])body.flat(0,y,.314,.159,.046,.047,gold)
 body.box(0,1.008,0,.97,.126,.68,0x784635)
 body.flat(0,1,.355,.246,.144,.055,gold)
 body.flat(0,1.032,.384,.16,.08,.029,leather)

 // Pleats and petticoat ride with the hips, leaving the legs free.
 body.box(0,.768,0,1.107,.242,.761,navy)
 body.box(0,.706,0,1.143,.089,.805,linen)
 for(const s of sides){
  body.flat(0,.795,s*.384,1.104,.041,.029,gold)
  body.flat(s*.546,.794,0,.032,.042,.762,gold)
  for(const end of sides){
   body.flat(s*.306,.824,end*.386,.131,.169,.04,0x474368,s*.225)
  }

  const sleeve=arm(s), x=s*.665
  sleeve.box(x,1.219,0,.332,.397,.46,linen)
  sleeve.box(x,1.52,0,.368,.36,.5,navy)
  sleeve.flat(x,1.536,0,.374,.049,.511,gold)
  sleeve.box(x,1.177,0,.289,.121,.399,linen)
  sleeve.flat(x,1.24,0,.301,.039,.41,gold)
  hand(sleeve,s,skin)

  const foot=leg(s), t=s*.25
  foot.box(t,.463,0,.465,.457,.57,skin)
  foot.box(t,.237,0,.467,.327,.573,stockings)
  foot.flat(t,.511,0,.473,.029,.58,gold)
  boot(foot,s,leather,sole)
  foot.box(t,.253,0,.487,.122,.612,linen)
  foot.flat(t,.24,.313,.087,.12,.037,leather)
  foot.flat(t+s*.11,.223,.316,.143,.077,.049,ribbon,s*.31)
  foot.flat(t,.244,.347,.059,.059,.038,gold,.785)
 }
 const strap=leg(-1)
 strap.flat(-.25,.622,0,.477,.065,.583,leather)
 strap.flat(-.35,.615,.301,.094,.083,.043,gold)
}
