import {boot,disc,face,hand,sides,type Figure} from './parts'

export default function build({body,head,arm,leg}:Figure){
 const skin=0xffd2c3,hair=0xcbbdca,shade=0x958499,light=0xe8dce0
 const coat=0x514857,trim=0xf4ac3e,shirt=0xffebdc,leather=0x80594a,dark=0x392f39,steel=0xc9b7b0
 face(head,skin)

 // Layered bob, with one plait tied off behind the left ear.
 head.cyl(0,2.66,-.025,.597,.19,hair)
 head.box(0,2.056,-.366,.87,.695,.426,shade)
 for(const s of sides){
  head.box(s*.365,2.09,-.373,.33,.63,.34,hair,s*.13,0,s*.41)
  head.box(s*.533,2.18,-.106,.207,.547,.389,hair,s*.19)
  head.box(s*.46,2.056,.261,.133,.62,.193,hair,-s*.08,0,s*.49)
  head.box(s*.373,2.365,.394,.133,.366,.132,light,s*.29,0,s*.48)
 }
 head.box(.047,2.475,.515,.19,.313,.122,hair,-.68)
 head.box(-.156,2.548,.484,.157,.245,.13,light,-.57)
 for(let i=0;i<4;i++){
  head.box(-.502-i*.077,2.375-i*.082,-.301,.201,.145,i%2?.196:.186,i%2?hair:light,i%2?.65:-.38)
 }
 head.box(-.855,1.992,-.308,.125,.223,.145,hair,-.43)
 for(const s of sides)head.box(-.807+s*.077,2.086,-.301,.144,.092,.213,0x853e50,s*.38)
 head.box(-.807,2.073,-.301,.083,.113,.233,0x582638)

 // The goggles sit above the brows, under the hard hat's lip.
 head.cyl(0,2.692,-.02,.626,.105,dark)
 head.box(0,2.71,.617,.174,.102,.115,dark)
 for(const s of sides){
  head.box(s*.216,2.619,.558,.415,.215,.135,dark,-s*.1,0,s*.39)
  head.box(s*.228,2.648,.614,.35,.164,.063,0xb6adca,-s*.1,0,s*.39)
  head.flat(s*.278,2.681,.642,.05,.112,.02,0xfff2df,-.49,0,s*.39)
 }
 head.cyl(0,2.804,0,.752,.078,trim,.718)
 head.cyl(0,2.858,0,.655,.287,0xe48a28,.58)
 head.cyl(0,3.12,0,.589,.165,trim,.39)
 head.cyl(0,3.276,0,.403,.067,0xffbc4b,.239)
 head.box(0,3.245,0,.137,.12,.79,0xffca66)
 head.cyl(0,2.966,0,.654,.128,dark,.627)
 for(const s of sides){
  head.flat(s*.496,2.949,.418,.16,.161,.056,steel,0,0,s*.87)
  head.flat(s*.518,2.977,.437,.094,.1,.023,leather,0,0,s*.87)
 }
 disc(head,0,3.076,.661,.193,dark,.209)
 disc(head,0,3.076,.771,.147,0xffbc55,.053)
 disc(head,0,3.076,.801,.108,0xfff5bd,.034)

 // Short hooded jacket and open collar.
 body.box(0,.854,0,.993,1.026,.653,coat)
 body.box(0,1.408,-.334,.895,.433,.236,dark)
 body.box(0,1.754,-.326,.956,.114,.282,trim)
 body.flat(0,1.14,.327,.384,.738,.042,shirt)
 for(const s of sides){
  body.flat(s*.238,1.143,.335,.057,.683,.053,trim,s*.066)
  body.flat(s*.125,1.714,.358,.162,.191,.068,shirt,-s*.52)
  body.flat(s*.392,.885,.328,.222,.066,.054,trim,s*.18)
 }
 body.flat(0,1.056,0,1.037,.158,.705,leather)
 body.box(0,1.029,.368,.264,.201,.062,steel)
 body.flat(0,1.067,.4,.18,.128,.038,leather)
 body.flat(-.367,1.36,.362,.176,.242,.064,dark)
 body.flat(-.367,1.393,.396,.12,.176,.027,shirt)
 for(const s of sides){
  const a=arm(s),l=leg(s),x=s*.25
  a.box(s*.665,1.18,0,.251,.423,.351,skin)
  a.box(s*.665,1.491,0,.325,.389,.45,coat)
  a.flat(s*.822,1.533,0,.033,.328,.05,trim)
  a.box(s*.665,1.426,0,.358,.143,.477,0xab95a8)
  a.flat(s*.665,1.183,0,.293,.11,.389,dark)
  hand(a,s,dark)

  l.box(x,.251,0,.418,.601,.522,skin)
  l.box(x,.739,0,.465,.181,.57,coat)
  l.flat(x,.692,0,.474,.09,.582,0x806f82)
  l.flat(x,.553,0,.466,.07,.542,dark)
  l.flat(x+s*.113,.537,.275,.096,.1,.034,steel)
  l.box(x,.316,0,.438,.119,.544,coat)
  boot(l,s,dark,0x2e252f)
  l.box(x,.224,0,.461,.123,.574,0x645052)
  l.box(x,.098,.327,.395,.114,.22,steel)
  for(const d of sides)l.flat(x,.248,.294+d*.004,.173,.034,.025,trim,d*.51)
 }
}
