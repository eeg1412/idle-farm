import type {Kit} from '../bricks'
import {boot,disc,face,hand,sides,type Figure} from './parts'

const skin=0xffc49e, honey=0xd89355, gold=0xf2b975, shadow=0x9f5c38
const wool=0xffe6c7, navy=0x36395a, cap=0x262842, brass=0xf4b859
const oilskin=0x386260, flap=0x527b74, hide=0x65402f, bootBrown=0x563732

function anchor(kit:Kit,x:number,y:number,z:number,color:number){
 kit.flat(x,y-.068,z,.024,.15,.021,color)
 kit.flat(x,y+.019,z,.107,.023,.02,color)
 for(const s of sides)kit.flat(x+s*.041,y-.063,z,.098,.026,.022,color,s*.52)
}

export default function build({body,head,arm,leg}:Figure){
 face(head,skin)

 // Dark roots at the nape, with alternating curls below the rolled brim.
 head.cyl(0,2.15,-.148,.48,.677,shadow,.555)
 for(const s of sides){
  head.box(.19*s,2.096,-.493,.31,.584,.235,honey,s*.22)
  head.box(.452*s,2.18,-.284,.239,.543,.375,gold,-s*.24)
  head.box(.543*s,2.34,.044,.197,.46,.352,honey,s*.35)
  head.box(.458*s,2.379,.287,.179,.416,.215,gold,-s*.22)
  head.box(.536*s,2.553,.312,.326,.141,.203,honey,s*.39)
 }
 head.box(-.257,2.674,.477,.536,.178,.227,gold,.32)
 head.box(.283,2.651,.477,.39,.211,.211,honey,-.51)
 head.box(.127,2.555,.558,.181,.364,.162,gold,-.46)
 head.box(.02,2.548,.581,.203,.102,.142,gold,.35)

 // The knit crown folds towards the back. The badge sits on the left turn-up.
 head.cyl(-.042,2.893,-.087,.635,.305,navy,.535,.066,-.14)
 head.cyl(-.106,3.135,-.153,.535,.16,cap,.398,.066,-.14)
 head.cyl(0,2.731,-.045,.658,.285,cap,.683,0,-.14)
 for(let i=0;i<12;i++){
  const a=i*Math.PI/6, x=Math.sin(a), z=Math.cos(a)
  head.box(.639*x,2.747+.089*z,.634*z-.045,.214,.265,.072,navy,-.14*x,-.14*z,a)
 }
 disc(head,-.335,2.923,.541,.155,cap,.113)
 anchor(head,-.335,2.923,.605,brass)
 head.box(-.019,2.796,.628,.225,.172,.158,gold,.56)
 head.box(.132,2.853,.639,.19,.095,.128,gold,-.44)
 head.box(.224,2.862,.631,.081,.147,.109,gold,-.34)

 body.box(0,1.094,0,1,.786,.66,wool)
 body.cyl(0,1.815,0,.369,.151,0xe6c39f,.404)
 body.cyl(0,1.885,0,.421,.087,wool)
 for(let i=0;i<3;i++)body.flat(0,1.223+i*.226,0,1.004,.11,.666,navy)
 body.box(0,.854,0,.987,.346,.678,oilskin)
 body.box(0,1.129,.321,.813,.424,.107,oilskin)
 body.box(0,1.127,-.317,.778,.352,.088,oilskin)
 body.box(0,1.173,.388,.451,.304,.054,flap)
 body.flat(0,1.394,.42,.469,.078,.03,oilskin)
 anchor(body,0,1.282,.422,wool)
 body.box(0,1.001,0,1.025,.144,.713,hide)
 body.flat(0,1.003,.371,.237,.14,.044,brass)
 body.flat(0,1.031,.398,.168,.083,.017,bootBrown)
 body.box(-.45,1.016,.354,.186,.14,.132,0xaa493c,.26)
 body.box(-.49,.788,.338,.135,.271,.09,0x913d33,-.32)

 for(const s of sides){
  body.box(.322*s,1.465,0,.125,.429,.762,hide,-.16*s)
  body.flat(.311*s,1.576,.39,.17,.132,.042,brass)
  body.flat(.311*s,1.603,.416,.118,.079,.019,bootBrown)
  disc(body,.298*s,1.493,.393,.045,brass)

  const sleeve=arm(s), x=.665*s
  sleeve.box(x,1.323,0,.32,.557,.45,wool)
  for(const y of [1.451,1.686])sleeve.flat(x,y,0,.326,.113,.458,navy)
  sleeve.box(x,1.301,0,.365,.118,.492,0xe4c29f)
  sleeve.box(x,1.183,0,.389,.143,.518,wool)
  hand(sleeve,s,skin)

  const trouser=leg(s), hip=.25*s
  trouser.box(hip,.387,0,.465,.533,.57,oilskin)
  trouser.box(.481*s,.531,0,.085,.243,.324,flap)
  trouser.flat(.499*s,.706,0,.081,.079,.353,oilskin)
  trouser.flat(.541*s,.72,0,.019,.049,.05,brass)
  trouser.box(hip,.342,0,.475,.118,.585,0xd8b593)
  boot(trouser,s,bootBrown,0x302633)
  trouser.box(hip,.23,0,.416,.136,.508,hide)
  trouser.flat(hip,.254,.267,.134,.091,.045,brass)
 }
}
