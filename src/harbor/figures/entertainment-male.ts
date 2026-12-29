import {board,star} from './entertainment-female'
import {boot,disc,face,hand,sides,type Figure} from './parts'

export default function build({body,head,arm,leg}:Figure){
 // A light chain drawn link by link through the given points.
 const chain=(z:number,...points:[number,number][])=>points.slice(1).forEach(([x,y],i)=>{
  const [px,py]=points[i],length=Math.hypot(x-px,y-py)+.012
  body.flat((x+px)/2,(y+py)/2-.011,z,length,.022,.044,gold,Math.atan2(y-py,x-px))
 })
 const skin=0xfac9a8,hair=0x413a4d,shine=0x625970,shade=0x2b2633
 const coat=0x26494f,deep=0x1a363b,lining=0xa52348,wine=0x672640,gold=0xf0b94a
 const linen=0xfff4e8,fold=0xeadbd0,vest=0x45323d,damask=0x5e4853
 const trousers=0x51434d,crease=0x3d323b,glove=0xf8eee5
 const shoe=0x694a40,strap=0x4c332d,sole=0x33241f
 face(head,skin)

 // 三段发帽与圆润后脑，上面叠出蓬松的中长发。
 head.cyl(0,2.61,-.02,.612,.26,hair,.63)
 head.cyl(0,2.86,-.03,.622,.15,hair,.52)
 head.cyl(0,2.99,-.035,.52,.09,shade,.34)
 head.cyl(0,2.09,-.2,.46,.73,shade,.56)
 for(const s of sides){
  head.box(s*.27,2.87,-.12,.4,.22,.82,hair,-s*.3,.14,s*.2)
  head.box(s*.515,2.462,.0,.2,.32,.6,shade,-s*.1)
  // 两侧与脑后的发梢向外乱翘。
  head.cyl(s*.63,2.63,.07,.028,.42,s<0?shine:hair,.15,s*.95)
  head.cyl(s*.595,2.41,-.13,.03,.44,hair,.16,s*.56)
  head.cyl(s*.55,2.18,-.27,.03,.46,s<0?hair:shine,.165,s*.4)
  head.cyl(s*.27,2.26,-.585,.04,.54,hair,.18,s*.32,.24)
  head.cyl(s*.5,2.18,.175,.022,.46,hair,.1,-s*.06)
  head.box(s*.45,2.09,-.27,.22,.5,.36,shade,-s*.06)
 }
 head.cyl(0,2.4,-.68,.04,.46,shine,.16,-.12,.3)

 // 额发从偏左的发缝向两侧甩开，长绺垂到两眼之间。
 head.box(-.16,2.9,.15,.52,.22,.78,shine,.22,-.1,.25)
 head.box(.245,2.88,.18,.36,.21,.7,hair,-.32,-.12,-.2)
 head.box(-.3,2.6,.41,.36,.28,.22,hair,-.48,-.1,-.5)
 head.box(.31,2.63,.4,.32,.27,.22,hair,.5,-.1,.5)
 head.cyl(.058,2.42,.566,.018,.5,shine,.115,-.42)
 head.cyl(-.245,2.5,.505,.02,.46,shine,.125,-.62)
 head.cyl(-.385,2.36,.385,.02,.44,hair,.12,-.33)
 head.cyl(.255,2.51,.492,.02,.46,shine,.12,.62)
 head.cyl(.43,2.34,.345,.02,.46,hair,.12,.28)
 // 发顶三绺翘起。
 head.cyl(-.5,2.9,-.06,.024,.36,shine,.12,-2.1)
 head.cyl(.49,2.89,-.04,.024,.34,hair,.115,2)
 head.cyl(-.07,3.015,-.12,.02,.3,shine,.085,-1.9)

 // 低马尾偏向右后侧，扎金发圈。左耳垂耳坠，右耳只有耳钉。
 head.cyl(-.27,2.1,-.655,.105,.14,shade,.125,-.2,1)
 head.cyl(-.285,2.075,-.725,.125,.075,gold,.125,-.2,1)
 head.cyl(-.33,1.73,-.83,.04,.46,hair,.17,-.22,.26)
 head.cyl(-.42,1.79,-.8,.025,.4,shine,.11,-.5,.2)
 head.cyl(-.25,1.76,-.86,.025,.4,shade,.11,.12,.32)
 disc(head.features,.592,2.31,.082,.03,gold,.034)
 head.features.cyl(.598,2.21,.082,.014,.09,gold,.014)
 head.features.cyl(.598,2.09,.082,.036,.13,gold,.016)
 disc(head.features,-.582,2.29,.082,.024,gold,.032)

 // 敞开的深青大衣，内衬衫、暗纹马甲与长裤腰身。
 body.box(0,.854,0,1,1.026,.66,coat)
 body.box(0,.765,0,.93,.26,.682,trousers)
 body.flat(0,1.06,.33,.54,.63,.06,vest)
 for(const s of sides){
  const point=board(body,s*.13,1.058,.335,s*.28)
  point(0,0,0,.27,.1,.064,vest)
  point(0,-.05,.002,.285,.026,.074,gold)
 }
 for(const s of sides)for(const y of [1.14,1.27])body.flat(s*(.68-y*.4),y,.357,.06,.06,.022,damask,Math.PI/4)
 for(const y of [1.045,1.135,1.225,1.315])disc(body,0,y,.368,.029,gold,.03)

 // 腰链在马甲下摆前垂弧，挂两颗四芒星。
 chain(.36,[-.26,1.005],[-.15,.947],[.03,.94],[.14,.965],[.22,1.01])
 for(const [x,y,size] of [[-.1,.838,.072],[.065,.862,.062]]){
  body.flat(x,y,.352,.014,.94-y,.024,gold)
  star(body,x,y,.374,size,gold,.022)
 }

 // 前襟滚金边，下段向外斜切成燕尾。
 for(const s of sides){
  body.flat(s*.362,1.08,.345,.2,.6,.07,coat)
  body.flat(s*.266,1.08,.36,.032,.62,.056,gold)
  const skirt=board(body,s*.349,.905,.36,s*.4)
  skirt(s*.085,0,0,.17,.4,.07,coat)
  skirt(0,0,.012,.032,.42,.078,gold)
  for(const turn of [.8,-.8])skirt(s*.085,-.1,.037,.1,.016,.018,gold,turn)
  for(const y of [1.12,1.215,1.31])disc(body,s*.335,y,.386,.031,gold,.036)
  // 深色翻领与金色格纹。
  const lapel=board(body,s*.342,1.575,.375,-s*.16)
  lapel(0,0,0,.18,.3,.05,deep)
  lapel(-s*.084,0,.006,.024,.31,.052,gold)
  lapel(0,-.146,.006,.192,.024,.052,gold)
  if(s>0)for(const turn of [.8,-.8])lapel(.015,.02,.027,.15,.016,.018,gold,turn)
 }

 // 立领：外层深青，翻起的领尖露出酒红衬里。
 body.box(0,1.79,-.285,.82,.17,.11,coat)
 body.flat(0,1.95,-.285,.835,.03,.125,gold)
 for(const s of sides){
  body.box(s*.37,1.79,-.02,.1,.17,.5,coat)
  body.flat(s*.37,1.95,-.02,.114,.03,.512,gold)
  body.flat(s*.282,1.755,.335,.24,.16,.07,wine,s*.32,0,s*.35)
  body.flat(s*.256,1.89,.342,.262,.026,.086,gold,s*.32,0,s*.35)
 }

 // 三层荷叶领巾与金方扣。
 body.cyl(0,1.79,0,.332,.155,linen)
 for(const [y,z,w] of [[1.38,.396,.125],[1.5,.408,.15],[1.62,.42,.175]]){
  for(const s of sides)body.box(s*w*.52,y,z,w,.14,.09,y===1.5?fold:linen,s*.27,-.1)
 }
 body.flat(0,1.755,.448,.15,.125,.05,gold)
 body.flat(0,1.783,.466,.088,.069,.026,coat)

 // 右前襟的四芒星胸针与两道垂链。
 star(body,-.35,1.585,.418,.112,gold)
 for(const [span,drop] of [[.055,.055],[.08,.12]])chain(.392,[-.35-span,1.465],[-.35-span*.4,1.465-drop],[-.35+span*.4,1.465-drop],[-.35+span,1.465])

 for(const s of sides){
  // 后摆分叉收尖，向后张开，露出莓红内衬。
  const tail=board(body,s*.285,.79,-.43,s*.24,.28)
  tail(0,0,0,.5,.56,.09,coat)
  tail(0,-.28,0,.345,.345,.084,coat,Math.PI/4)
  tail(0,-.28,0,.39,.39,.07,gold,Math.PI/4)
  for(const f of sides)tail(f*.25,-.012,0,.034,.55,.076,gold)
  tail(0,0,.055,.46,.54,.04,lining)
  tail(0,-.27,.053,.325,.325,.034,lining,Math.PI/4)
  for(const turn of [0,Math.PI/2])tail(0,-.27,-.044,.17,.02,.024,gold,turn+Math.PI/4)
  body.box(s*.522,.63,-.13,.1,.45,.44,coat,s*.12)
  body.flat(s*.549,.625,-.13,.12,.034,.454,gold,s*.12)
  disc(body,s*.14,1.1,-.335,.036,gold,.05)

  // 肩章与袖山格纹，翻袖口露出莓红里与白衬衫。
  const sleeve=arm(s),x=s*.665
  sleeve.box(x,1.2,0,.325,.62,.455,coat)
  sleeve.box(x,1.61,0,.372,.215,.505,coat)
  sleeve.flat(x,1.6,0,.386,.03,.519,gold)
  sleeve.box(x,1.815,0,.345,.04,.45,gold)
  for(const z of [-.13,0,.13])sleeve.flat(x,1.835,z,.29,.03,.09,deep)
  for(const turn of [.75,-.75]){
   sleeve.flat(x,1.715,.254,.21,.02,.018,gold,turn)
   sleeve.flat(s*.852,1.715,0,.018,.02,.25,gold,0,turn)
  }
  sleeve.box(x,1.21,0,.374,.165,.51,coat)
  sleeve.flat(x,1.357,0,.388,.027,.524,gold)
  sleeve.flat(x,1.2,0,.388,.025,.524,gold)
  sleeve.flat(x,1.185,0,.35,.03,.48,lining)
  sleeve.box(x,1.158,0,.332,.06,.455,linen)
  disc(sleeve,x,1.29,.256,.03,gold,.028)
  hand(sleeve,s,glove)

  // 深紫灰长裤与横带金扣皮鞋。
  const trouser=leg(s),foot=s*.25
  trouser.box(foot,.31,0,.465,.61,.57,trousers)
  trouser.flat(foot,.33,.284,.02,.25,.02,crease)
  trouser.flat(foot,.59,.284,.02,.2,.02,crease)
  boot(trouser,s,shoe,sole)
  trouser.box(foot,.24,0,.488,.08,.59,crease)
  trouser.box(foot,.19,.35,.49,.122,.08,strap)
  trouser.flat(foot+s*.08,.302,.35,.11,.02,.094,gold)
  trouser.flat(foot+s*.08,.306,.35,.062,.022,.05,strap)
  trouser.flat(s*.492,.215,.35,.018,.072,.064,gold)
 }
}
