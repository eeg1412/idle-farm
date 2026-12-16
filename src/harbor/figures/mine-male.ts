import { boot, disc, face, hand, sides, type Figure } from './parts'

export default function build({body,head,arm,leg}:Figure){
 const skin=0xb87359, hair=0xd9cee1, silver=0xf3e9ef, shade=0x9387ab
 const navy=0x363962, blue=0x4c5080, pants=0x423d59, linen=0xffebdc
 const hide=0x65423b, dark=0x392931, brass=0xefaf51, gold=0xffce65
 face(head,skin)
 head.flat(-.328,2.214,.431,.028,.135,.025,0xf6b69d,-.7,0,-.64)

 // 帽下的短发与斜刘海，长辫从左后方的束口散开。
 head.box(0,2.153,-.405,.86,.63,.36,shade)
 for(const s of sides){
  head.box(s*.466,2.32,-.166,.232,.45,.53,hair,s*.12)
  head.box(s*.43,2.346,.315,.146,.41,.218,hair,s*.18,0,s*.47)
  head.box(s*.344,2.553,.431,.21,.212,.161,silver,s*.54,0,s*.54)
 }
 head.box(-.164,2.61,.51,.153,.343,.142,hair,-.87)
 head.box(.048,2.493,.541,.13,.332,.112,silver,-.45)
 head.cyl(-.477,2.905,-.459,.212,.27,shade,.157,-.62)
 head.cyl(-.596,2.887,-.5,.19,.095,brass,.19,-.78)
 head.cyl(-.655,2.91,-.514,.174,.409,hair,.136,.39)
 head.cyl(-.78,2.642,-.523,.113,.587,silver,.137,-.79)
 head.cyl(-.99,2.463,-.546,.072,.351,hair,.115,-.25)
 head.cyl(-.715,2.321,-.661,.092,.749,shade,.14,-.24)
 head.cyl(-.79,2.444,-.368,.112,.641,hair,.131,-.49)
 head.cyl(-.923,2.437,-.368,.125,.103,brass,.125,-.31)
 head.cyl(-.937,2.11,-.374,.069,.379,silver,.112,.14)

 // 矿帽、皮带与推高的护目镜。帽灯前面有十字护栅。
 head.cyl(0,2.714,.024,.717,.09,brass,.672)
 head.cyl(0,2.758,0,.62,.337,0xe99b31,.571)
 head.cyl(0,3.056,0,.58,.188,0xfbb13f,.424)
 head.cyl(0,3.211,0,.436,.085,gold,.273)
 head.box(0,3.205,0,.126,.112,.716,0xf5a631)
 head.cyl(0,2.956,0,.617,.138,hide,.592)
 head.flat(0,2.852,.611,.24,.054,.071,dark)
 for(const s of sides){
  head.box(s*.272,2.77,.563,.377,.22,.154,dark,-s*.16,0,s*.415)
  head.box(s*.307,2.8,.638,.295,.158,.053,0x938797,-s*.16,0,s*.415)
  head.flat(s*.306-.047,2.875,.669+s*.021,.092,.035,.014,linen,.45,0,s*.415)
 }
 disc(head,0,3.132,.581,.207,dark,.21)
 disc(head,0,3.132,.684,.17,brass,.057)
 disc(head,0,3.132,.716,.138,0xfff4b7,.026)
 head.flat(0,3.116,.733,.29,.03,.025,hide)
 head.flat(0,2.987,.735,.03,.29,.024,hide)

 body.box(0,.854,0,1,1.026,.66,navy)
 body.box(0,1.065,.319,.348,.805,.068,linen)
 body.flat(0,1.511,.371,.56,.075,.064,dark)
 body.box(0,.869,0,1.045,.173,.709,hide)
 body.flat(0,1.043,0,1.017,.068,.688,dark)
 body.box(0,.885,.367,.25,.148,.061,brass)
 body.flat(0,.914,.397,.16,.089,.02,hide)
 for(const s of sides){
  body.flat(s*.181,1.102,.354,.041,.547,.032,brass,s*.09)
  body.box(s*.357,1.103,0,.134,.792,.718,hide,s*.088)
  body.box(s*.346,1.531,.364,.162,.133,.044,brass)
  body.flat(s*.346,1.56,.389,.111,.077,.024,hide)
  body.box(s*.361,1.208,.38,.217,.268,.105,blue)
  body.flat(s*.361,1.399,.436,.221,.041,.027,brass)
  body.box(s*.124,1.651,.36,.125,.265,.086,linen,-s*.49)
  body.box(s*.239,1.588,.356,.159,.371,.101,blue,-s*.58)
  body.flat(s*.191,1.62,.411,.038,.338,.022,gold,-s*.58)

  const sleeve=arm(s), x=s*.665
  sleeve.box(x,1.438,0,.32,.442,.45,navy)
  sleeve.box(x,1.35,0,.339,.133,.472,linen)
  sleeve.box(x,1.201,0,.269,.171,.361,skin)
  sleeve.box(x,1.178,0,.308,.103,.382,dark)
  hand(sleeve,s,hide)

  const limb=leg(s), u=s*.25
  limb.box(u,.23,0,.465,.69,.57,pants)
  limb.flat(u,.66,0,.47,.065,.582,0xe5dbe0)
  limb.box(u,.42,.289,.287,.227,.081,hide)
  limb.box(u,.246,0,.461,.158,.593,hide)
  limb.flat(u,.348,0,.472,.065,.604,dark)
  boot(limb,s,hide,dark)
  limb.box(u,.091,.38,.413,.178,.126,0xb5a39e)
  limb.flat(u,.275,.305,.158,.031,.026,brass,s*.34)
  limb.flat(u,.305,.307,.158,.031,.026,brass,-s*.34)
 }
 for(const y of [1.526,1.623])arm(-1).flat(-.665,y,0,.327,.052,.456,0xe5dbe0)
 leg(-1).flat(-.25,.774,0,.472,.081,.591,hide,-.125)
 leg(-1).box(-.395,.644,.303,.148,.176,.069,blue)
}
