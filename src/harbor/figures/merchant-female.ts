import { boot, disc, face, hand, sides, type Figure } from './parts'

const skin=0xffd2bb, hair=0xc27372, curl=0x8e474f, shine=0xe69382
const leather=0x663931, hat=0x542c2d, gold=0xf1b85e, ivory=0xffecda
const velvet=0xa1203b, lining=0x651b35, ruby=0xdc1647

export default function build({body,head,arm,leg}:Figure){
 face(head,skin)

 // A low bun of loose waves behind the ears and a parted fringe.
 head.cyl(0,2.12,-.175,.49,.77,curl,.565)
 head.cyl(0,2.66,0,.594,.285,hair,.55)
 for(const s of sides){
  head.box(s*.455,2.18,-.185,.29,.6,.495,hair,s*.21)
  head.box(s*.385,2.065,-.31,.32,.29,.36,curl,-s*.38)
  head.box(s*.497,2.40,.238,.185,.45,.27,hair,s*.25)
  head.box(s*.44,2.32,.294,.148,.24,.195,shine,-s*.41)
 }
 head.box(-.195,2.66,.46,.6,.192,.235,hair,.39)
 head.box(-.13,2.735,.55,.41,.075,.078,shine,.39)
 head.box(.121,2.555,.517,.2,.385,.169,hair,-.4)
 head.box(.355,2.57,.389,.19,.386,.23,shine,.33)
 head.box(.492,2.035,.02,.239,.405,.302,curl,-.19)

 // Tilt the crown, welt and band together, low on the feather side.
 const tilt=.165
 head.cyl(-.055,2.806,-.03,.713,.073,gold,.713,tilt)
 head.cyl(-.062,2.839,-.03,.724,.091,hat,.724,tilt)
 head.cyl(-.094,2.88,-.03,.627,.364,leather,.438,tilt)
 head.cyl(-.076,2.905,-.03,.63,.122,hat,.581,tilt)
 head.cyl(-.087,3.005,-.03,.598,.035,gold,.583,tilt)
 head.flat(.141,2.922,.539,.197,.155,.075,gold,tilt,0,.33)
 head.flat(.154,2.952,.575,.119,.095,.025,hat,tilt,0,.33)

 // Twin ivory plumes fan out from the rose and jewel on the hat brim.
 head.box(-.67,2.756,.404,.145,.589,.12,ivory,.69,-.18)
 head.box(-.717,2.624,.41,.136,.492,.117,0xf3d1b4,1.34,-.21)
 head.flat(-.624,2.257,.117,.156,.532,.077,velvet,-.32)
 head.flat(-.675,2.401,-.061,.138,.442,.077,lining,-.46)
 head.flat(-.607,2.553,.374,.235,.14,.105,0x71702e,.53)
 disc(head,-.549,2.703,.477,.152,velvet,.138)
 disc(head,-.549,2.703,.555,.083,ruby,.055)
 disc(head,-.392,2.851,.542,.103,gold,.076)
 disc(head,-.392,2.851,.592,.068,ruby)

 body.box(0,1.385,0,1,.495,.66,ivory)
 body.cyl(0,1.815,0,.357,.127,ivory)
 body.box(0,1.105,0,.949,.34,.681,leather)
 body.flat(0,1.115,.34,.24,.318,.023,hat)
 for(const y of [1.189,1.331]){
  body.flat(0,y,.36,.19,.068,.03,gold)
  body.flat(0,y+.015,.38,.116,.038,.02,leather)
 }
 // Split cloak over the striped skirt, with ivory underskirt and gold piping.
 body.box(0,.87,0,1.164,.285,.765,0x77505a)
 body.box(0,.796,0,1.199,.094,.802,ivory)
 for(let i=-2;i<=2;i++){
  body.flat(i*.222,.886,.384,.106,.266,.023,0xe6ad95,i*.07)
 }
 body.flat(0,.913,.397,1.156,.04,.025,gold)
 body.box(0,.715,-.378,1.153,1.15,.151,lining,.0,-.084)
 body.flat(0,.746,-.505,1.149,.055,.036,gold)
 for(const s of sides){
  body.box(s*.402,.765,-.471,.39,1.089,.116,velvet,s*.146,-.073)
  body.flat(s*.473,.797,-.572,.395,.044,.035,gold,s*.146)
  body.box(s*.344,1.654,0,.344,.225,.729,velvet,-s*.24)
  body.box(s*.125,1.666,.375,.224,.158,.104,velvet,s*.32)
  body.flat(s*.078,1.506,.378,.102,.21,.055,lining,s*.31)
  const sleeve=arm(s)
  sleeve.box(s*.665,1.242,0,.35,.532,.469,ivory)
  sleeve.box(s*.665,1.593,0,.38,.278,.531,velvet,-s*.135)
  sleeve.flat(s*.665,1.579,0,.385,.051,.537,gold,-s*.135)
  sleeve.box(s*.665,1.18,0,.317,.141,.451,0xf5d8be)
  disc(sleeve,s*.665,1.25,.227,.042,gold)
  hand(sleeve,s,skin)

  const stocking=leg(s)
  stocking.box(s*.25,.23,0,.465,.69,.57,0x603945)
  stocking.flat(s*.25,.68,0,.477,.045,.582,gold)
  boot(stocking,s,leather,0x44252a)
  stocking.box(s*.25,.258,0,.479,.218,.597,leather)
  stocking.box(s*.25,.433,0,.489,.105,.616,ivory)
  stocking.flat(s*.25,.311,.306,.148,.096,.034,gold)
  stocking.flat(s*.25,.333,.328,.091,.052,.021,hat)
  stocking.box(s*.502,.305,-.073,.099,.147,.288,velvet,0,.32)
 }
 disc(body,0,1.76,.43,.101,gold)
 disc(body,0,1.76,.463,.07,ruby)

 // Anchor the long side braid on the cape so it stays over the shoulder during head turns.
 body.box(.436,1.781,.174,.232,.226,.506,curl,.12,-.27)
 for(let i=0;i<4;i++){
  const s=i%2?1:-1
  body.box(.43+s*.037,1.685-i*.14,.406,.181,.24,i%2?.184:.196,i%2?hair:shine,s*.58)
 }
 disc(body,.414,1.714,.506,.087,velvet)
 body.box(.436,1.067,.43,.152,.247,.15,hair,-.25)
 body.flat(.465,1.243,.506,.304,.109,.078,velvet,.24)
 disc(body,.454,1.296,.558,.061,ruby)
}
