import { boot, disc, face, hand, sides, type Figure } from './parts'

export default function build({body,head,arm,leg}:Figure){
 const skin=0xffceb9, hair=0x607cbb, shade=0x445888, light=0x8ba9e1
 const navy=0x393853, rubber=0x53506d, gold=0xffb633, white=0xfff9f6
 const shell=0xffc340, vest=0xfa743b, silver=0xd4d1df
 face(head,skin)

 // 后发和偏分刘海，左鬓两枚金色交叉发夹。
 head.cyl(0,2.08,-.22,.41,.79,shade,.53)
 head.cyl(0,2.71,0,.595,.27,hair,.55)
 head.box(-.025,2.53,.53,.19,.36,.145,light,-.33)
 head.box(.117,2.62,.51,.16,.29,.15,hair,-.24)
 for(const s of sides){
  head.box(s*.473,2.26,.16,.2,.59,.41,hair,-s*.11)
  head.box(s*.367,2.45,.405,.18,.43,.18,hair,s*.31)
  head.box(s*.435,2.01,.282,.125,.39,.13,light,s*.19)

  // 双马尾从耳后扎起，发梢沿肩膀外侧向后卷。
  head.cyl(s*.64,2.49,-.175,.125,.24,navy,.14,-s*.94)
  disc(head,s*.643,2.64,-.042,.098,gold)
  disc(head,s*.643,2.64,-.01,.055,navy)
  head.cyl(s*.812,2.21,-.237,.164,.5,hair,.135,s*.43,.23)
  head.cyl(s*.872,1.913,-.367,.135,.39,shade,.166,-s*.26,.42)
  head.cyl(s*.912,1.687,-.524,.055,.34,hair,.147,s*.65,.58)
  head.box(s*.818,2.244,-.101,.082,.39,.079,light,s*.43,.23)
 }
 for(const s of sides)head.flat(-.373,2.661,.514+s*.012,.185,.035,.032,gold,s*.5,0,-.32)

 // 深色弧顶和帽檐，奶白前片上的鱼形徽记。
 head.cyl(0,2.825,-.035,.628,.39,navy,.492)
 head.box(0,2.913,.396,.765,.291,.373,white,0,-.18)
 head.box(0,2.871,.596,1.08,.082,.622,navy,0,.09)
 head.flat(.031,2.984,.588,.156,.156,.04,rubber,.785,-.18)
 head.flat(-.095,3.013,.588,.106,.097,.04,rubber,.785,-.18)

 // 高领内衫、救生衣、束带和雨衣兜帽。
 body.box(0,.854,0,.97,.192,.64,navy)
 body.box(0,1.038,0,.92,.119,.586,skin)
 body.box(0,1.139,0,.943,.741,.637,navy)
 body.flat(0,1.48,.32,.036,.395,.021,silver)
 body.box(0,1.08,-.308,.995,.732,.21,vest)
 body.box(0,1.643,-.377,1.1,.262,.331,shell)
 body.box(0,1.822,-.348,.93,.101,.289,white)
 for(const s of sides){
  body.box(s*.318,1.117,.344,.357,.593,.181,vest)
  body.flat(s*.33,1.51,.438,.098,.248,.04,navy,s*.23)
  body.box(s*.325,1.262,.439,.292,.246,.086,0xff8c4d)
  body.flat(s*.335,1.085,.445,.078,.189,.044,navy)
  body.box(s*.384,1.651,.203,.186,.279,.411,shell,s*.51)
  body.flat(s*.303,1.648,.391,.069,.288,.062,white,s*.51)
 }
 body.flat(-.325,1.317,.484,.207,.139,.022,rubber)
 body.flat(-.325,1.344,.501,.084,.084,.021,white,.785)
 body.flat(0,1.292,.368,.296,.111,.069,navy)
 body.box(0,1.284,.408,.135,.13,.04,silver)
 body.flat(0,1.318,.43,.074,.062,.02,navy)
 body.box(0,.968,0,1.009,.105,.68,0x302e46)
 body.flat(.085,.956,.342,.156,.129,.044,silver)
 body.flat(.085,.979,.366,.086,.08,.02,navy)

 // 雨衣下摆前面敞开，反光带绕到背面。
 body.box(0,.567,-.392,1.15,.58,.113,shell)
 body.flat(0,.662,-.45,1.162,.086,.021,white)
 for(const s of sides){
  body.box(s*.556,.558,-.073,.123,.602,.638,shell,-s*.197)
  body.flat(s*.654,.659,-.073,.023,.086,.638,white,-s*.197)
  const a=arm(s), l=leg(s)
  a.box(s*.665,1.343,0,.323,.537,.45,shell)
  a.box(s*.665,1.313,0,.369,.143,.49,gold)
  a.flat(s*.665,1.296,0,.356,.039,.472,white)
  a.box(s*.665,1.195,0,.221,.137,.277,skin)
  hand(a,s,rubber)
  l.box(s*.25,.326,0,.39,.41,.48,skin)
  l.box(s*.25,.711,0,.465,.209,.57,navy)
  l.box(s*.25,.671,0,.48,.086,.59,rubber)
  boot(l,s,rubber,gold)
  l.box(s*.25,.201,0,.435,.252,.542,rubber)
  l.box(s*.25,.389,0,.465,.089,.572,navy)
  l.flat(s*.25,.344,0,.45,.06,.558,gold)
  l.flat(s*.397,.332,.284,.077,.089,.036,silver)
 }
 const right=leg(-1)
 right.flat(-.25,.544,0,.411,.077,.498,navy)
 right.flat(-.25,.534,.253,.116,.096,.034,silver)
 right.flat(-.25,.777,.313,.148,.231,.069,white,-.157)
 right.flat(-.263,.811,.349,.149,.043,.017,light,-.157)
}
