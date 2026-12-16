import { boot, bootCenter, bootDepth, disc, face, hand, sides, type Figure } from './parts'

export default function build({body,head,arm,leg}:Figure){
 const skin=0xffc3a9, hair=0xae4238, copper=0xd56346, auburn=0x822e31
 const blue=0x394676, navy=0x252c51, linen=0xffefd8
 const leather=0x693a30, apron=0xb97c4c, gold=0xefaf4c, bronze=0x99592d
 face(head,skin)

 // 偏在画面左侧的高马尾，发束在肩后收卷。
 head.cyl(0,2.12,-.26,.36,.73,auburn,.45)
 head.cyl(0,2.65,-.045,.61,.29,hair,.59)
 head.cyl(0,2.90,-.055,.59,.225,hair,.38)
 head.cyl(-.53,2.79,-.32,.31,.47,hair,.22,-.52)
 head.cyl(-.72,2.23,-.405,.235,.83,auburn,.32,-.14)
 head.cyl(-.87,2.45,-.28,.145,.70,copper,.18,-.37)
 head.cyl(-.85,2.13,-.31,.10,.45,hair,.18,.58)
 head.cyl(-.62,2.31,-.60,.17,.72,hair,.225,.19)
 head.cyl(-.69,1.98,-.56,.07,.46,copper,.19,-.58)

 // 中央刘海留出眉眼，两侧碎发沿耳前下垂。
 head.cyl(.065,2.47,.515,.033,.48,copper,.167,-.23)
 head.cyl(-.225,2.48,.453,.07,.55,hair,.176,-.87)
 for(const s of sides){
  head.cyl(s*.425,2.4,.332,.08,.52,hair,.16,s*.37)
  head.cyl(s*.535,2.02,.205,.045,.64,auburn,.115,-s*.12)
  head.cyl(s*.535,2.14,-.16,.094,.60,hair,.145,s*.085)
 }

 // 皮带绕过后脑，铜框护目镜贴在发顶，镜片向上仰。
 head.cyl(0,2.735,-.052,.622,.117,leather,.616)
 head.box(0,3.016,.491,.18,.068,.079,gold,0,.74)
 for(const s of sides){
  const x=s*.222
  head.cyl(x,2.908,.422,.211,.17,leather,.196,0,.74)
  head.cyl(x,3.023,.487,.20,.08,gold,.20,0,.74)
  head.cyl(x,3.083,.52,.155,.032,0xbdaed0,.155,0,.74)
  head.flat(x-.047,3.136,.497,.067,.023,.074,linen,0,.74)
 }

 // 蓝缎带与齿轮发扣。
 head.box(-.723,2.775,.037,.36,.205,.26,blue,.18)
 head.box(-.747,2.40,.112,.138,.47,.114,blue,-.57)
 head.flat(-.832,2.46,.173,.142,.044,.027,gold,-.57)
 head.box(-.626,2.377,.125,.113,.405,.098,navy,-.12)
 for(const a of [0,Math.PI/3,-Math.PI/3]){
  head.flat(-.606,2.784,.248,.293,.071,.066,gold,a)
 }
 disc(head,-.606,2.82,.269,.119,gold)
 disc(head,-.606,2.82,.295,.076,leather)
 disc(head,-.606,2.82,.319,.034,gold)

 body.box(0,.854,0,1,1.026,.66,blue)
 body.box(0,.77,0,1.026,.39,.719,navy)
 body.box(0,.796,0,1.04,.056,.733,gold)
 body.box(0,.71,0,1.004,.076,.699,linen)
 body.box(0,1.191,.34,.724,.422,.082,apron)
 body.box(.035,.735,.37,.705,.492,.088,apron)
 body.flat(.035,.75,.418,.69,.045,.025,gold)
 body.box(.04,.865,.42,.404,.209,.039,bronze)
 body.flat(.04,.90,.444,.361,.147,.018,apron)
 body.box(0,1.131,0,1.06,.146,.807,leather)
 body.box(0,1.136,.423,.269,.143,.068,gold)
 body.flat(0,1.166,.461,.19,.085,.012,leather)

 for(const s of sides){
  // 双肩背带、黄铜方扣与白领巾。
  body.box(s*.33,1.266,.366,.109,.618,.071,leather,-s*.209)
  body.box(s*.336,1.594,.409,.16,.122,.032,gold,-s*.209)
  body.flat(s*.336,1.623,.43,.109,.066,.017,leather,-s*.209)
  body.flat(s*.212,1.207,-.339,.123,.74,.027,leather,-s*.595)
  body.box(s*.391,1.832,0,.118,.06,.691,leather)
  body.box(s*.15,1.767,.324,.275,.136,.123,linen,s*.385)
  body.box(s*.073,1.528,.382,.146,.247,.079,linen,s*.357)

  const sleeve=arm(s), x=s*.665
  sleeve.box(x,1.456,0,.334,.424,.45,blue)
  sleeve.box(x,1.59,0,.346,.057,.464,gold)
  sleeve.box(x,1.435,0,.376,.13,.508,0x59618d)
  sleeve.box(x,1.198,0,.303,.256,.367,leather)
  sleeve.box(x,1.225,0,.322,.058,.387,gold)
  hand(sleeve,s,0x4e2e2c)

  const shin=leg(s), foot=s*.25
  shin.box(foot,.23,0,.465,.69,.57,skin)
  shin.box(foot,.25,0,.47,.426,.58,0x714341)
  shin.flat(foot,.608,0,.474,.042,.588,gold)
  shin.box(foot,.359,0,.49,.104,.609,blue)
  boot(shin,s,leather,0x39252b)
  shin.box(foot,.215,0,.482,.16,.601,leather)
  shin.box(foot,.299,0,.49,.052,.617,bronze)
  shin.box(foot,.093,bootCenter+bootDepth/2-.076,.44,.216,.152,gold)
  for(const a of [-.39,.39])shin.flat(foot,.316,.315+a*.006,.18,.026,.033,gold,a)
 }
 disc(body,0,1.766,.435,.112,gold)
 disc(body,0,1.766,.465,.077,0x2758aa)
}
