import { boot, face, hand, sides, type Figure } from './parts'

export default function build({body,head,arm,leg}:Figure){
 const skin=0xffcbb1, copper=0xd9703d, light=0xea8b4e, auburn=0xa24729
 const linen=0xffe7d2, fold=0xe9c5af, leather=0x8b563d, dark=0x593629
 const gold=0xffc660, red=0xae3f34
 face(head,skin)

 // 蓬起的短卷发，两鬓向内收，耳后的发梢向外翘。
 head.cyl(0,2.01,-.24,.49,.79,auburn,.57)
 head.cyl(0,2.72,.01,.64,.37,copper,.39)
 for(const s of sides){
  head.cyl(.53*s,2.24,.02,.164,.6,copper,.12,.18*s)
  head.cyl(.49*s,2.21,.32,.078,.53,light,.144,-.22*s)
  head.cyl(.39*s,2.53,.42,.1,.5,copper,.15,.46*s)
  head.cyl(.57*s,2.06,-.21,.092,.48,copper,.172,.42*s)
  head.cyl(.4*s,2.01,-.45,.105,.44,0xbf572d,.17,.31*s)
 }
 head.cyl(-.19,2.61,.505,.106,.45,light,.165,-.36)
 head.cyl(.077,2.55,.538,.052,.51,light,.17,.21)
 for(const a of [-.53,.53])head.flat(-.405,2.725,.538+a*.008,.222,.037,.059,gold,a,0,-.59)

 // 米色头巾向后倾，在后脑系深色结，额前留出一绺回卷的头发。
 head.cyl(0,2.47,-.277,.617,.58,linen,.423,0,.44)
 head.cyl(0,2.46,-.381,.624,.09,fold,.61,0,.44)
 head.box(0,2.19,-.787,.19,.18,.16,dark)
 for(const s of sides)head.box(.155*s,2.002,-.803,.14,.351,.1,0x704334,.94*s)
 head.box(-.061,3.015,.251,.073,.28,.095,copper,.43)
 head.box(.025,3.249,.25,.303,.076,.09,light,-.03)
 head.box(.163,3.136,.25,.068,.155,.086,copper,.24)

 body.box(0,.854,0,1,.697,.66,leather)
 body.box(0,1.513,0,.99,.367,.651,linen)
 body.box(0,1.44,.326,.63,.247,.075,leather)
 for(const s of sides){
  body.box(.32*s,1.529,0,.124,.36,.699,dark,-.25*s)
  body.box(.134*s,1.761,0,.356,.149,.748,red,.342*s)
  body.flat(.09*s,1.511,-.369,.141,.33,.064,0x8b322b,.42*s)
 }
 body.box(0,1.694,.377,.182,.156,.117,0xc8523c)
 body.box(0,1.037,0,1.025,.147,.697,dark)
 body.flat(0,1.026,.358,.217,.174,.048,gold)
 body.flat(0,1.063,.385,.141,.103,.02,leather)
 // 腰侧红条布巾。
 body.box(.398,.856,.36,.168,.336,.064,linen,.14)
 body.flat(.411,.927,.396,.167,.04,.018,0xdf8070,.14)

 for(const s of sides){
  const sleeve=arm(s), x=.665*s
  sleeve.box(x,1.33,0,.32,.55,.45,linen)
  sleeve.box(x,1.607,0,.34,.102,.463,leather)
  sleeve.flat(x,1.597,.24,.124,.127,.036,gold)
  sleeve.flat(x,1.627,.262,.068,.066,.015,dark)
  sleeve.box(x,1.25,0,.347,.148,.47,fold)
  sleeve.box(x,1.18,0,.282,.098,.343,skin)
  hand(sleeve,s,dark)

  const limb=leg(s), hip=.25*s
  limb.box(hip,.703,0,.465,.217,.57,leather)
  limb.box(hip,.633,0,.472,.092,.582,fold)
  if(s===-1)for(const a of [-.69,.69])limb.flat(-.345,.79,.296+a*.005,.137,.031,.025,linen,a)
  limb.box(hip,.468,0,.366,.19,.449,skin)
  limb.box(hip,.398,0,.39,.102,.48,linen)
  boot(limb,s,leather,0x392d2c)
  limb.box(hip,.23,0,.425,.186,.528,leather)
  limb.box(hip,.377,0,.461,.081,.561,fold)
  for(const a of [-.55,.55])limb.flat(hip,.316,.27+a*.006,.166,.033,.028,0xf3bd83,a)
 }
}
