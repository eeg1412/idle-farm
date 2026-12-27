import { boot, face, hand, sides, type Figure } from './parts'

const skin=0xf3b183, hair=0x39282f, lock=0x503841, root=0x291d26
const wine=0x8b3445, shade=0x602635, cream=0xffe6cb, gold=0xefaf5c
const hide=0x754839, strap=0x51302d, glove=0x722737

export default function build({body,head,arm,leg}:Figure){
 face(head,skin)
 // The scar follows the curve of his right cheek below the eye.
 head.flat(-.296,2.235,.448,.212,.031,.02,0xc77159,.54,0,-.58)
 head.flat(-.309,2.218,.462,.021,.057,.013,0xc77159,.5,0,-.58)

 head.box(0,2.18,-.354,.83,.63,.464,root)
 head.cyl(0,2.65,-.018,.61,.325,hair,.495)
 for(const s of sides){
  head.box(s*.447,2.305,-.209,.243,.526,.453,hair,-s*.19,-.27,s*.4)
  head.box(s*.54,2.475,.083,.18,.358,.4,lock,s*.29,-.34,s*.21)
  head.box(s*.444,2.323,.306,.124,.416,.184,hair,s*.22,.23,s*.48)
  head.box(s*.255,2.819,.144,.472,.204,.666,s===1?hair:lock,-s*.24,-.16,-s*.25)
 }
 // Swept forelock and the loose point falling between the brows.
 head.box(-.231,2.636,.46,.59,.202,.195,lock,.46,.1,-.42)
 head.box(.334,2.604,.412,.38,.197,.21,hair,-.71,0,.58)
 head.box(.079,2.513,.553,.158,.422,.148,lock,-.38,-.19)
 head.box(.006,2.424,.59,.087,.177,.104,hair,-.61)

 // High, off-centre knot with a brass band and two ribbon ends.
 head.cyl(-.309,2.895,-.311,.226,.143,gold,.222,.68,-.42)
 head.cyl(-.427,3.026,-.372,.288,.221,hair,.257,.68,-.42)
 head.box(-.516,3.075,-.349,.245,.183,.458,lock,.53,-.22,.2)
 head.box(-.516,2.785,-.417,.215,.155,.183,wine,.41)
 for(const [x,y,h,a] of [[-.692,2.41,.49,-.72],[-.591,2.244,.62,-.25]]){
  head.box(x,y,-.47,.137,h,.071,wine,a)
  const t=h/2-.067
  head.flat(x+t*Math.sin(a),y+h/2-t*Math.cos(a)-.02,-.47,.147,.04,.081,gold,a)
 }

 body.box(0,.854,0,1,1.026,.66,wine)
 body.box(0,.647,-.286,1.036,.367,.145,shade)
 body.flat(0,.675,-.36,1.032,.044,.02,gold)
 body.box(0,1.525,.323,.41,.358,.065,cream)
 for(const s of sides){
  body.box(s*.325,1.763,.088,.124,.205,.511,shade,-s*.33)
  body.flat(s*.355,1.936,.088,.128,.043,.516,gold,-s*.33)
  body.flat(0,1.722,.361,.213,.038,.028,strap,s*.55)
  body.box(s*.339,1.357,0,.128,.545,.731,strap,s*.105)
  body.flat(s*.348,1.72,.372,.162,.106,.034,gold)
  body.flat(s*.348,1.745,.393,.104,.056,.017,strap)
 }
 // Leather bib, belt and anvil stamp.
 body.box(0,.745,.36,.728,.91,.094,hide)
 body.flat(0,.769,.409,.711,.037,.017,gold)
 body.flat(0,1.611,.41,.709,.03,.017,gold)
 body.flat(0,.981,0,1.018,.159,.844,strap)
 body.box(0,.967,.428,.252,.186,.057,gold)
 body.flat(0,1.005,.459,.168,.112,.02,hide)
 body.flat(0,.899,.412,.261,.048,.017,gold)
 body.flat(0,.842,.412,.097,.06,.018,gold)
 body.flat(0,.821,.412,.17,.027,.017,gold)

 for(const s of sides){
  const sleeve=arm(s), x=s*.665
  sleeve.box(x,1.533,0,.316,.34,.45,shade)
  sleeve.box(x,1.661,0,.352,.218,.482,wine,-s*.105)
  sleeve.flat(x,1.655,0,.362,.05,.492,gold,-s*.105)
  sleeve.box(x,1.433,0,.332,.123,.473,cream)
  sleeve.box(x,1.313,0,.273,.144,.381,skin)
  sleeve.box(x,1.18,0,.304,.175,.41,glove)
  sleeve.flat(x,1.292,0,.312,.038,.419,gold)
  hand(sleeve,s,glove)

  const trouser=leg(s), u=s*.25
  trouser.box(u,.23,0,.465,.69,.57,0x423039)
  boot(trouser,s,0x543936,0x301f27)
  trouser.box(u,.23,0,.471,.25,.589,strap)
  trouser.box(u,.396,0,.483,.115,.608,hide)
  trouser.flat(u,.39,.306,.141,.12,.033,gold)
  trouser.flat(u,.411,.324,.09,.076,.014,strap)
 }
}
