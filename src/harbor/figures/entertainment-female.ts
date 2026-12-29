import type {Kit} from '../bricks'
import {boot,disc,face,hand,sides,type Figure} from './parts'

// A tapered four-pointed star centred at (x,y), shared by both hosts.
export function star(k:Kit,x:number,y:number,z:number,size:number,color:number,r=size*.26){
 for(let i=0;i<4;i++){
  const a=i*Math.PI/2,length=i%2?size*.8:size
  k.cyl(x-Math.sin(a)*length/2,y+Math.cos(a)*length/2-length/2,z,r,length,color,r*.1,a)
 }
}

// Places flat pieces on a tilted board, measured from the centre of the board.
export function board(k:Kit,x:number,y:number,z:number,rz:number,rx=0){
 return (dx:number,dy:number,dz:number,w:number,h:number,d:number,color:number,turn=0)=>{
  const px=dx*Math.cos(rz)-dy*Math.sin(rz),py=dx*Math.sin(rz)+dy*Math.cos(rz)
  k.flat(x+px,y+py*Math.cos(rx)-dz*Math.sin(rx)-h/2,z+py*Math.sin(rx)+dz*Math.cos(rx),w,h,d,color,rz+turn,rx)
 }
}

type Point=readonly [x:number,y:number,z:number]

// A strand through the points, tapered between the radii given there. Each
// piece runs on past a bend, which closes the gap on the outside of the joint.
function strand(k:Kit,points:readonly Point[],radii:readonly number[],color:number){
 const ways=points.slice(1).map((b,i)=>{
  const a=points[i],d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],length=Math.hypot(...d)
  return {a,length,d:d.map(v=>v/length)}
 })
 const lap=(i:number)=>{
  if(i===0||i===ways.length)return 0
  const dot=ways[i-1].d.reduce((sum,v,j)=>sum+v*ways[i].d[j],0)
  return radii[i]*Math.sqrt(Math.max(0,1-dot)/(1+dot))*.62
 }
 ways.forEach(({a,d,length},i)=>{
  const full=length+lap(i)+lap(i+1),mid=(length+lap(i+1)-lap(i))/2
  k.cyl(a[0]+d[0]*mid,a[1]+d[1]*mid-full/2,a[2]+d[2]*mid,radii[i],full,color,radii[i+1],
   -Math.asin(d[0]),Math.atan2(d[2],d[1]))
 })
}

export default function build({body,head,arm,leg}:Figure){
 const skin=0xffd1bd,hair=0x7d3650,shine=0xa54f69,shade=0x552339,streak=0xd23c5c
 const ribbon=0xce3352,berry=0x9c2443,gold=0xeeb84f
 const teal=0x2c626b,deep=0x1f4851,ivory=0xfff1e6,cream=0xebd3c6
 const tights=0x70465a,leather=0x68393f,welt=0x7d4a54,dark=0x46283a
 const cover=0x74233a,page=0xf8e8cb
 // 左耳藏在头发里，只做右耳。
 face(head,skin,skin,false)
 head.features.box(-.536,2.24,-.005,.113,.208,.162,skin)

 // 三段发帽包住头顶，圆润的后脑接长发。
 head.cyl(0,2.6,-.02,.622,.27,hair,.636)
 head.cyl(0,2.86,-.03,.628,.15,hair,.52)
 head.cyl(0,2.99,-.035,.52,.095,shine,.33)
 head.cyl(0,2.1,-.115,.52,.72,hair,.545)

 // 齐眉斜刘海从左前方的发缝向两边分开，发梢落在两眼之间。
 head.box(-.352,2.51,.395,.24,.44,.2,hair,-.3,-.12,-.64)
 head.box(-.188,2.555,.474,.22,.42,.18,shine,-.42,-.16,-.32)
 head.box(-.012,2.525,.52,.2,.44,.16,hair,-.28,-.18,-.06)
 head.box(.158,2.585,.505,.19,.36,.17,shine,.3,-.16,.22)
 head.box(.338,2.525,.415,.23,.42,.2,hair,.42,-.14,.55)
 head.cyl(-.004,2.41,.588,.016,.32,shine,.085,-.24)
 head.cyl(-.428,2.33,.4,.02,.4,shine,.1,-.2)
 head.box(.03,2.93,.2,.52,.13,.62,hair,-.2,-.12,-.2)

 // 右耳露出，鬓发垂在耳前；左侧头发盖住耳朵。
 head.box(-.51,2.462,-.03,.22,.3,.62,hair,.1)
 head.box(.528,2.06,-.07,.21,.82,.46,hair,-.08)
 disc(head.features,-.578,2.262,.09,.028,ivory,.034)
 for(const s of sides){
  head.box(s*.49,2.4,.25,.17,.44,.23,hair,s*.15,-.1,s*.5)
  head.cyl(s*.5,1.99,.29,.035,.52,s<0?hair:shine,.115,-s*.08)
 }
 head.cyl(.418,2.1,.385,.018,.36,streak,.06,-.1)

 // 右耳后的头发接到长发。
 head.cyl(-.49,2,-.235,.13,.6,hair,.2,.05)

 // 及腰大波浪从发顶后方披下，四股首尾相接、一起左右起伏，中段蓬松，发尾收尖外翻。
 head.cyl(0,1.12,-.3,.36,1.1,shade,.43)
 const rows:Point[]=[[.74,2.98,-.525],[1,2.69,-.63],[1.04,2.36,-.645],[1.14,2.02,-.68],[1.2,1.66,-.7],[1.12,1.3,-.66],[1.1,.93,-.6]]
 const sway=[0,.08,.05,-.065,-.09,.05,.03]
 for(const [x,color] of [[-.43,hair],[-.145,shine],[.145,hair],[.43,shine]]){
  const points=rows.map(([wide,y,z],i):Point=>
   [x*wide+sway[i]+(i===6?Math.sign(x)*.1:0),y+(x*x>.1?i*.012:0),z+x*x*(i<4?.95:.5)])
  const radii=[.075,.165,.2,.215,.205,.145,.02]
  // 最右一股从丸子头底下出来。
  strand(head,x<-.4?points.slice(1):points,x<-.4?[.12,...radii.slice(2)]:radii,color)
 }
 // 莓红挑染夹在右侧两股之间。
 strand(head,[[-.3,2.22,-.75],[-.37,1.8,-.825],[-.3,1.36,-.8],[-.2,.93,-.73]],[.03,.1,.1,.015],streak)

 // 右后上方的丸子头：圆发团沿斜轴收拢，一股亮色发束自底部盘绕到顶。
 const lean=.6,[bunX,bunY,bunZ]=[-.435,2.93,-.26]
 for(const [d,r,h,top] of [[-.22,.22,.21,.315],[-.012,.315,.18,.25],[.165,.25,.13,.09]])
  head.cyl(bunX-Math.sin(lean)*(d+h/2),bunY+Math.cos(lean)*(d+h/2)-h/2,bunZ,r,h,hair,top,lean)
 strand(head,Array.from({length:8},(_,i):Point=>{
  const a=i*.92,rise=-.4+i*.19,u=.29*Math.cos(rise)*Math.cos(a),d=.29*Math.sin(rise)
  return [bunX-Math.sin(lean)*d+u*Math.cos(lean),bunY+Math.cos(lean)*d+u*Math.sin(lean),bunZ+.29*Math.cos(rise)*Math.sin(a)]
 }),[.07,.09,.1,.1,.1,.095,.085,.05],shine)

 // 两颗四芒星别在丸子头前，蝴蝶结与两条金流苏飘带垂在耳后。
 star(head,-.29,2.985,.505,.115,gold)
 star(head,-.43,2.83,.46,.1,gold)
 const [bowX,bowY,bowZ]=[-.79,2.63,.15]
 for(const s of sides){
  head.box(bowX+s*.155,bowY-.045,bowZ+s*.08,.22,.2,.12,ribbon,s*.32,0,-.5)
  head.box(bowX+s*.17,bowY,bowZ+s*.088+.012,.11,.1,.12,berry,s*.32,0,-.5)
 }
 head.box(bowX-.012,bowY-.03,bowZ+.02,.1,.13,.15,berry,0,0,-.5)
 for(const [x,y,z,turn,color] of [[-.86,2.29,.07,-.36,ribbon],[-.735,2.27,.09,-.02,berry]]){
  const dx=Math.sin(turn)*.19
  head.flat(x,y,z,.115,.38,.05,color,turn,0,-.4)
  head.flat(x+dx*1.05,y-.2,z-.008,.108,.26,.044,color,turn+.45,0,-.4)
  head.cyl(x+dx+.045,y-.3,z-.008,.056,.13,gold,.03,turn+.45)
 }

 // 深青立领上衣，领口与前襟滚金边。
 body.box(0,.854,0,1,1.026,.66,teal)
 body.cyl(0,1.8,0,.362,.145,teal,.35)
 body.cyl(0,1.872,0,.372,.03,gold)
 body.flat(0,1.02,.336,.03,.72,.032,gold)
 for(const s of sides){
  body.flat(s*.262,1.24,.337,.028,.48,.03,gold,s*.3)
 }
 // 莓红领结、金花扣与流苏。
 for(const s of sides){
  body.box(s*.142,1.655,.385,.23,.135,.095,ribbon,s*.24)
  body.flat(s*.098,1.485,.373,.105,.22,.05,berry,s*.36)
 }
 for(let i=0;i<5;i++){
  const a=i*Math.PI*2/5
  disc(body,.056*Math.sin(a),1.725+.056*Math.cos(a),.452,.036,gold,.045)
 }
 disc(body,0,1.725,.472,.026,ribbon,.03)
 body.cyl(.035,1.51,.425,.046,.18,gold,.02,.2)

 // 三道盘扣，最下一道扣在开衩顶端。
 for(const [y,z] of [[1.415,.36],[1.28,.36],[1.075,.418]]){
  body.flat(0,y-.016,z,.2,.032,.032,gold)
  for(const s of sides)disc(body,s*.108,y,z,.041,gold,.038)
  disc(body,0,y,z+.012,.033,gold,.042)
 }

 // 上衣下摆在正前收成两个尖角，开衩滚金边。
 body.box(0,1,0,1.06,.14,.735,teal)
 body.flat(0,.985,0,1.075,.036,.75,gold)
 for(const s of sides){
  const hem=board(body,s*.262,1.035,.365,s*.2)
  hem(0,0,0,.45,.2,.09,teal)
  hem(0,-.095,.005,.462,.034,.1,gold)
  hem(-s*.215,.006,.005,.034,.2,.1,gold)
 }
 const sprig=board(body,-.3,1.045,.413,-.15)
 sprig(0,0,0,.016,.13,.018,gold)
 for(const [x,y,turn] of [[-.03,-.025,.7],[.03,.01,-.7],[-.028,.045,.7]])sprig(x,y,0,.058,.02,.018,gold,-turn)

 // 两层深青短裙，菱纹、金边与底部白蕾丝。
 body.box(0,.82,0,1.1,.19,.79,teal)
 body.flat(0,.815,0,1.115,.028,.805,gold)
 body.box(0,.735,0,1.14,.1,.85,deep)
 body.flat(0,.73,0,1.155,.027,.865,gold)
 body.box(0,.683,0,1.12,.062,.83,ivory)
 for(let i=0;i<8;i++)body.flat((i-3.5)*.143,.69,.407,.06,.06,.026,cream,Math.PI/4)
 for(const x of [-.47,-.31,-.15,.01])body.flat(x,.858,.396,.042,.042,.018,gold,Math.PI/4)
 for(const s of sides)for(const z of [-.16,.16])body.flat(s*.551,.858,z,.018,.042,.042,gold,0,Math.PI/4)

 // 金星封面书用皮带挂在左前腰侧，避开手臂。
 body.box(0,1.155,0,1.018,.062,.69,leather)
 const book=board(body,.305,.985,.462,-.06)
 book(0,0,-.04,.31,.35,.026,cover)
 book(.008,0,0,.28,.33,.068,page)
 book(0,0,.036,.31,.35,.026,cover)
 book(-.15,0,-.002,.024,.35,.086,cover)
 for(const y of [-.115,.115])book(-.152,y,-.002,.036,.02,.114,gold)
 for(const s of sides){
  book(.01+s*.118,0,.047,.012,.3,.016,gold)
  book(.01,s*.144,.047,.248,.012,.016,gold)
 }
 star(body,.314,.97,.512,.088,gold,.02)
 for(const x of [-.085,.1]){
  book(x,.18,-.03,.045,.09,.13,leather)
  book(x,.145,.05,.045,.09,.026,leather)
 }

 for(const s of sides){
  // 白色双段泡泡袖与袖口金扣。
  const sleeve=arm(s),x=s*.665
  sleeve.box(x,1.47,0,.395,.36,.53,ivory,-s*.05)
  sleeve.box(x,1.425,0,.34,.08,.465,cream)
  sleeve.box(x,1.265,0,.375,.185,.5,ivory)
  sleeve.box(x,1.17,0,.318,.12,.435,cream)
  for(const y of [1.2,1.25])disc(sleeve,x,y,y>1.22?.256:.222,.022,gold,.026)
  hand(sleeve,s,skin)

  // 紫褐裤袜，短靴翻口滚金边，外侧系莓红蝴蝶结。
  const stocking=leg(s),foot=s*.25
  stocking.box(foot,.31,0,.465,.61,.57,tights)
  boot(stocking,s,leather,dark)
  stocking.box(foot,.24,0,.476,.2,.586,leather)
  stocking.box(foot,.408,0,.486,.1,.604,welt)
  stocking.flat(foot,.4,0,.496,.024,.616,gold)
  stocking.flat(foot,.494,0,.496,.024,.616,gold)
  stocking.flat(foot+s*.1,.424,.307,.068,.068,.034,gold,Math.PI/4)
  for(const a of [-.55,.55])stocking.flat(foot-s*.03,.344,.295,.15,.018,.022,gold,a)
  for(const f of sides)stocking.box(s*.512,.4,-.05+f*.078,.07,.105,.13,ribbon,0,-f*.3)
  stocking.box(s*.512,.42,-.05,.082,.07,.065,berry)
  stocking.flat(s*.508,.275,.0,.045,.15,.065,berry,0,-.25)
  stocking.cyl(s*.515,.215,-.09,.034,.08,gold,.022)
 }
}
