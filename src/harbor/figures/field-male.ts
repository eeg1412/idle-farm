import { boot, disc, face, hand, sides, type Figure } from './parts'

export default function build({body,head,arm,leg}:Figure){
 const skin=0xf8b58d, chestnut=0x744539, locks=0x995c44
 const straw=0xeab269, wheat=0xffcf80, olive=0x646139, leaf=0x888244
 const linen=0xffedda, leather=0x693e32, bronze=0xd79a4c, trousers=0x74504a
 face(head,skin)

 // Tousled hair below the brim, with a lighter plait on the left.
 head.cyl(0,2.61,-.015,.595,.264,chestnut,.55,.155,-.09)
 head.box(0,2.12,-.368,.86,.66,.42,chestnut)
 for(const s of sides){
  head.box(s*.47,2.19,-.21,.224,.57,.45,chestnut,s*.13,0,-s*.45)
  head.box(s*.36,2.075,-.39,.205,.43,.265,locks,s*.33)
  head.box(s*.54,2.425,.075,.185,.35,.36,locks,s*.32)
  head.box(s*.449,2.295,.311,.143,.413,.202,chestnut,s*.29,0,s*.6)
  head.box(s*.365,2.55,.41,.24,.23,.209,locks,s*.53,0,s*.64)
 }
 head.box(-.205,2.62,.531,.34,.161,.166,chestnut,.38)
 head.box(.051,2.493,.549,.161,.32,.146,locks,-.46)
 head.box(.18,2.601,.516,.18,.245,.176,0xac6c4c,.41)
 head.box(-.448,1.948,-.027,.189,.343,.258,locks,-.15,-.52)

 // Tilt the crown and the two layers of the woven brim together.
 const tilt=.155, lift=-.09
 head.cyl(0,2.81,0,.919,.087,0xbc7a41,.925,tilt,lift)
 head.cyl(-.009,2.86,-.005,.919,.085,straw,.641,tilt,lift)
 head.cyl(-.04,2.899,-.022,.613,.346,straw,.484,tilt,lift)
 head.cyl(-.067,3.196,-.039,.504,.104,wheat,.362,tilt,lift)
 head.cyl(-.02,2.909,-.012,.628,.127,olive,.581,tilt,lift)
 head.box(-.771,2.246,.173,.157,.558,.069,olive,-.078,-.19,-.58)
 head.box(-.787,2.524,.251,.118,.326,.081,leaf,-.41,-.28,-.6)
 head.box(-.656,2.808,.327,.349,.097,.128,leaf,-.32)
 head.box(-.499,2.913,.422,.124,.328,.087,olive,-.4)
 for(const s of sides){
  head.box(-.6+s*.064,2.945,.394,.072,.277,.076,wheat,-.52+s*.33)
  const x=-.563+s*.09,y=2.915+s*.048,z=.49+s*.047
  head.flat(x,y-.038,z,.192,.076,.073,0xb39bd9,.38)
  head.flat(x,y-.094,z+.009,.083,.188,.077,0xdacaff,.38)
  disc(head,x,y,z+.058,.039,0xffbd50)
 }

 // Open olive waistcoat, edged lapels and laced shirt.
 body.box(0,.854,0,.971,.239,.63,trousers)
 body.box(0,1.04,0,1,.84,.66,olive)
 body.box(0,1.118,.315,.365,.756,.073,linen)
 for(const s of sides){
  body.flat(s*.205,1.408,.367,.136,.457,.054,bronze,-s*.365)
  body.flat(s*.211,1.432,.38,.121,.441,.054,leaf,-s*.365)
  body.box(s*.214,1.742,.351,.179,.173,.123,linen,-s*.49)
  body.flat(0,1.631,.36,.033,.222,.038,leather,s*1.032)
 }
 body.box(0,1.005,0,1.023,.164,.69,leather)
 body.flat(.088,1.003,.365,.236,.168,.06,bronze)
 body.flat(.088,1.036,.398,.158,.105,.024,leather)

 // The braid below the shoulder rests on the vest when the head turns.
 body.box(-.409,1.797,.151,.17,.15,.56,0xbc7951,0,.052)
 for(let i=0;i<4;i++){
  const sign=i%2===0?-1:1
  body.box(-.398+sign*.025,1.767-i*.093,.417,.132,.184,sign===1?.114:.126,
   sign===1?0xe59c60:0xf2b575,sign*.54)
 }
 body.box(-.397,1.304,.411,.119,.205,.11,straw,-.23)
 for(const s of sides)body.box(-.396+s*.068,1.406,.478,.141,.082,.063,leaf,s*.32)

 for(const s of sides){
  const a=arm(s),l=leg(s),x=s*.665,p=s*.25
  a.box(x,1.41,0,.319,.47,.447,linen)
  a.box(x,1.202,0,.26,.24,.325,skin)
  a.box(x,1.371,0,.353,.149,.478,0xf2d6bc)
  a.flat(s*.829,1.493,0,.031,.181,.097,leather)
  if(s===1)a.box(x,1.189,0,.285,.133,.37,leather)
  hand(a,s,skin)

  l.box(p,.428,0,.465,.492,.57,trousers)
  l.box(p,.431,0,.474,.106,.589,0x906357)
  l.box(p,.3,0,.384,.154,.471,0x53363a)
  boot(l,s,0x855344,0x40292d)
  l.box(p,.251,0,.429,.107,.527,0xecd1b6)
  l.flat(p,.179,.295,.22,.089,.047,bronze)
  l.flat(p,.197,.324,.14,.051,.018,leather)
  if(s===-1){
   l.box(-.485,.608,0,.078,.278,.348,leather)
   l.flat(-.528,.787,0,.033,.102,.36,0xa76e49)
  }else{
   l.box(.373,.597,.307,.211,.353,.081,linen,.091)
   l.flat(.385,.642,.352,.225,.033,.024,olive,.091)
  }
 }
}
