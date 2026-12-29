import type { Color, Kit } from './bricks'
import type { OfficeTools, RoofHatch } from './buildings'
import { beam, disk } from './plaques'

const both=[-1,1], half=Math.PI/2
const mist=0x8fb8dc, deep=0x5f93c4, navy=0x2b5684, white=0xfffef3, cream=0xfff1d2
const clay=0xd4573a, clayLight=0xe66b47, clayDark=0xb24129, brick=0xb8604a
const yellow=0xffc64a, brass=0xffcb45, sun=0xffb114, oak=0xb85a25, cedar=0x753522
const stone=0x8292a5, ink=0x24384d, leaf=0x4d9f38, pink=0xff7fa2, red=0xe63327

// Upper floor: cells x -2..4, z -3..4. Its ridge runs along z above x=1.
const floor=5.6, cx=1, cz=.5, eave=7.05, rise=2.3, run=3.5, ridge=9
const pitch=Math.atan2(rise,run), slope=Math.hypot(rise,run)

// One wall of the building. u runs along it, n outward from its face.
type Put=(u:number,y:number,n:number,span:number,h:number,thick:number,c:Color,glass?:boolean)=>void
function facade(k:Kit,panes:Kit,axis:'x'|'z',side:number,face:number):Put {
  return (u,y,n,span,h,thick,c,glass=false)=>{
    const kit=glass?panes:k, v=face+side*n
    if(axis==='x')kit.box(v,y,u,thick,h,span,c)
    else kit.box(u,y,v,span,h,thick,c)
  }
}

function sash(put:Put,u:number,y:number,w:number,h:number,shutters:Color|null=clay) {
  put(u,y,.05,w,h,.2,white)
  put(u,y+.13,.13,w-.26,h-.26,.12,white,true)
  put(u,y+.12,.2,.09,h-.24,.08,white)
  put(u,y+h*.56,.21,w-.24,.09,.08,white)
  put(u,y-.14,.15,w+.24,.18,.4,white)
  put(u,y+h-.02,.12,w+.2,.17,.32,deep)
  if(shutters!==null)for(const s of both) {
    const v=u+s*(w/2+.23)
    put(v,y+.02,.06,.38,h-.06,.14,shutters)
    for(let i=0;i<4;i++)put(v,y+.17+i*(h-.34)/4,.14,.28,(h-.34)/4-.09,.07,clayLight)
  }
}

// A trough of blooms along a wall, its top at y.
function blooms(put:Put,u:number,y:number,n:number,span:number,box:Color=oak,depth=.42) {
  put(u,y-.34,n,span,.34,depth,box)
  put(u,y-.07,n,span+.1,.1,depth+.08,cream)
  put(u,y,n,span-.12,.17,depth-.08,leaf)
  const count=Math.round(span/.36)
  for(let i=0;i<count;i++) {
    const v=u+(i-(count-1)/2)*(span-.3)/Math.max(1,count-1)
    put(v,y+.12,n+(i%2?.08:-.08),.24,i%2?.24:.17,.24,[red,yellow,pink,white][i%4])
  }
}

function roof({k,panes,roofHatch}:OfficeTools):RoofHatch {
  // A point on the outer face of the slope, u across from the ridge.
  function lay(s:number,u:number,z:number,lift:number,length:number,h:number,d:number,c:Color,glass=false) {
    const x=cx+s*(u+Math.sin(pitch)*lift)
    const y=eave+rise*(1-u/run)+Math.cos(pitch)*lift
    ;(glass?panes:k).box(x,y-h/2,z,length,h,d,c,-s*pitch)
  }
  const rows=6
  for(const s of both) {
    lay(s,run/2,cz,-.24,slope,.2,ridge-.2,clayDark)
    for(let row=0;row<rows;row++) {
      const u=run*(row+.5)/rows
      for(let j=0;j<=ridge;j++) {
        // Half tiles at both ends of every other course keep the bond.
        const end=row%2&&(j===0||j===ridge)
        if(!(row%2)&&j===ridge)continue
        // Stop just inside the outer faces of the rakes.
        const z=cz+(row%2?(j===0?.25:j===ridge?ridge-.25:j)-ridge/2:j+.5-ridge/2)*.985
        lay(s,u,z,-.03+(row%2)*.012,slope/rows-.02,.26,(end?.5:1)-.025,(row*2+j*3)%7===0?clayLight:(row+j)%5===0?clayDark:clay)
      }
    }
    for(const z of both)lay(s,run/2+.03,cz+z*(ridge/2-.18),-.07,slope+.16,.46,.26,white)
    k.box(cx+s*(run+.08),eave-.32,cz,.2,.22,ridge-.3,white)
  }
  // Solid gables, stepped under the slope.
  const steps=11
  for(let i=0;i<steps;i++) {
    const top=(i+1)/steps*(rise-.2), w=2*run*(1-top/rise)-.1
    k.box(cx,eave-.2+i*(rise-.2)/steps,cz,Math.min(w,5.92),(rise-.2)/steps+.01,6.94,i%2?cream:white)
  }
  // Crest of whole cells, open for the 2×2 lid over cells x 0..2, z -1..1.
  const top=eave+rise+.24
  k.box(cx,top-1,cz,1.7,.62,ridge-.5,clayDark)
  for(const [z,d] of [[-2.5,3],[3,4]]) {
    k.box(cx,top-.5,z,1.96,.5,d-.02,clayLight)
    k.studs(cx,top-.01,z,2,d,clayLight)
  }
  const hatch=roofHatch(k,cx,top,0,clay,.5,'crest')

  // Chimney on cells x 2..3, z -2..0, clear of the rear gable.
  k.tile(2.5,7.6,-1,1,2,brick,1.9)
  for(let i=0;i<4;i++)for(const s of both)k.box(2.5+s*.5,8.35+i*.27,-1+(i%2?.32:-.32),.05,.2,.8,clayLight)
  k.box(2.5,9.46,-1,1.2,.18,2.16,white)
  for(const s of both) {
    k.cyl(2.5,9.62,-1+s*.5,.27,.3,clay,.23)
    k.cyl(2.5,9.92,-1+s*.5,.29,.08,clayDark)
  }

  // Two roof lights to the east and one dormer over the west terrace.
  for(const z of [1,3]) {
    lay(1,1.85,z,.13,1.28,.14,1.12,white)
    lay(1,1.85,z,.19,1.04,.1,.88,white,true)
    lay(1,1.85,z,.23,1.06,.08,.08,white)
  }
  const west=facade(k,panes,'x',-1,-1.75)
  west(1,7.3,-.6,1.5,1.24,1.3,white)
  sash(west,1,7.5,.96,.86,null)
  for(const s of both) {
    k.box(-1.22,8.6,1+s*.44,1.56,.17,1.06,clay,0,s*.6)
    k.box(-1.97,8.52,1+s*.45,.12,.26,1.1,white,0,s*.6)
  }
  k.box(-1.22,8.86,1,1.5,.16,.3,clayLight)
  return hatch
}

function terrace({k}:OfficeTools) {
  k.tile(0,5.2,cz,10,9,white,.4)
  k.box(0,5.04,cz,9.7,.18,8.7,deep)
  // White railing round the west terrace, posts on the outermost cells.
  const rail=(x:number,z:number,w:number,d:number)=>{
    k.box(x,floor+.12,z,w,.1,d,deep)
    k.box(x,floor+.66,z,w+.06,.13,d+.06,white)
  }
  rail(-4.8,.5,.12,8.6)
  for(let i=0;i<=16;i++)k.box(-4.8,floor,-3.8+i*8.6/16,i%4?.09:.22,i%4?.7:.86,i%4?.09:.22,white)
  for(const z of [-3.8,4.8]) {
    rail(-3.6,z,2.3,.12)
    for(let i=1;i<=5;i++)k.box(-4.8+i*.48,floor,z,i===5?.22:.09,i===5?.86:.7,i===5?.22:.09,white)
  }
  for(let i=0;i<=16;i+=4)k.cyl(-4.8,floor+.85,-3.8+i*8.6/16,.12,.12,brass)

  // Bare studs on the west terrace, clear of the railing, the path and the window sill.
  for(const x of [-3.5,-2.5])for(let z=-2.5;z<=3.5;z++)
    if(z!==.5&&(x!==-2.5||z!==2.5))k.stud(x,5.59,z,white)
  // Path from the terrace door.
  k.box(-3.05,floor,.5,1.9,.06,.8,cream)

  // Planter on the east ledge, cells x 4..5, z -2..3.
  k.tile(4.5,floor,.5,1,5,clay,.36)
  k.box(4.5,floor+.34,.5,.8,.22,4.7,leaf)
  for(let i=0;i<9;i++)k.box(4.5+(i%2?.16:-.16),floor+.5,-1.6+i*.525,.28,i%3?.2:.28,.28,[white,pink,yellow][i%3])
  k.studs(4.5,5.59,-3,1,2,white)
  k.studs(4.5,5.59,4,1,2,white)
}

function upperFloor({k,panes,pivot}:OfficeTools) {
  k.box(cx,floor,cz,5.9,1.42,6.9,white)
  // Clapboards between the blue corner posts.
  for(let i=0;i<4;i++) {
    const y=floor+.1+i*.36
    for(const s of both) {
      k.box(cx,y,cz+s*3.45,5.3,.32,.1,i%2?cream:white)
      k.box(cx+s*2.95,y,cz,.1,.32,6.3,i%2?cream:white)
    }
  }
  for(const s of both)for(const v of both)k.box(cx+s*2.8,floor,cz+v*3.3,.46,1.45,.46,deep)
  for(const v of both)k.box(cx,eave-.13,cz+v*3.42,5.8,.2,.3,deep)

  // The great key hangs before a dark board under the gable.
  k.box(cx,5.84,4.06,4.5,1.02,.14,brass)
  k.box(cx,5.92,4.1,4.3,.86,.14,navy)
  for(const s of both) {
    k.box(cx+s*1.3,7,4.35,.16,.14,.8,ink)
    // Lanterns at both ends of the board.
    k.box(cx+s*2.55,6.72,4.24,.12,.12,.5,ink)
    k.cyl(cx+s*2.55,6.62,4.4,.2,.14,ink,.08)
    panes.cyl(cx+s*2.55,6.32,4.4,.13,.3,white,.17)
    k.cyl(cx+s*2.55,6.26,4.4,.16,.07,ink)
  }
  k.cyl(cx,7.07-1.6,4.66,.07,3.2,brass,.07,half)
  pivot(cx,7.07,4.66,p=>{
    const y=-.72
    for(let i=0;i<8;i++) {
      const a=i*Math.PI/4
      p.box(-1.2+.38*Math.cos(a),y+.38*Math.sin(a)-.16,0,.24,.32,.26,i%2?sun:brass,a)
    }
    p.box(.42,y-.12,0,2.3,.24,.22,brass)
    for(const x of [-.66,-.42])p.box(x,y-.2,0,.12,.4,.3,sun)
    p.box(1.62,y-.15,0,.12,.3,.28,sun)
    p.box(1.38,y-.46,0,.2,.42,.2,brass)
    p.box(1.02,y-.38,0,.2,.34,.2,brass)
    p.box(-1.2,y+.44,0,.07,.3,.07,ink)
    p.box(.9,y+.1,0,.07,.64,.07,ink)
  },(g,t)=>g.rotation.x=.09*Math.sin(t*Math.PI/2))

  // Keyhole window in the gable. The keyhole itself is the glowing pane.
  // A deep drum brings it out from under the eaves.
  const y=7.94, z=4.56
  disk(k,cx,y,4.26,.88,deep,.64)
  disk(k,cx,y,z+.06,.76,white,.14)
  disk(k,cx,y+.17,z+.14,.37,brass,.08)
  disk(panes,cx,y+.17,z+.21,.28,white,.08)
  for(let i=0;i<3;i++) {
    k.box(cx,y-.56+i*.17,z+.14,.62-i*.1,.2,.08,brass)
    panes.box(cx,y-.48+i*.17,z+.21,.42-i*.09,.2,.08,white)
  }

  const west=facade(k,panes,'x',-1,-2), east=facade(k,panes,'x',1,4), rear=facade(k,panes,'z',-1,-3)
  // Terrace door, and a window beside it.
  west(.5,floor,.06,1.08,1.42,.18,deep)
  west(.5,floor+.06,.12,.86,1.28,.14,yellow)
  west(.5,floor+.68,.18,.6,.5,.08,white,true)
  west(.8,floor+.5,.22,.1,.1,.1,brass)
  sash(west,2.55,floor+.32,1.1,1,null)
  for(const z of [-1.3,2.3])sash(east,z,floor+.38,1.2,.94)
  for(const s of both) {
    sash(rear,cx+s*1.4,floor+.38,1.24,.94)
    blooms(rear,cx+s*1.4,floor+.3,.38,1.56)
  }
  // Loft vent in the rear gable.
  disk(k,cx,7.94,-3.04,.62,deep,.2)
  disk(panes,cx,7.94,-3.13,.46,white,.1)
  k.box(cx,7.48,-3.2,.08,.92,.07,white)
  k.box(cx,7.9,-3.21,.92,.08,.07,white)
}

function porch({k,panes}:OfficeTools) {
  // Everything over the walkway starts at 4.46 or above.
  k.box(0,4.46,5.18,5,.28,1.12,white)
  k.box(0,4.72,5.16,4.7,.08,1.06,deep)
  const w=2.62, h=.98, tilt=Math.atan2(h,w), y=4.78
  for(let i=0;i<5;i++)k.box(0,y+i*.18,5.14,2*w*(1-(i+1)*.18/h)-.06,.19,1,i%2?white:cream)
  for(const s of both) {
    k.box(s*w/2,y+h/2-.08,5.18,Math.hypot(w,h)+.1,.2,1.12,clay,-s*tilt)
    for(let i=0;i<4;i++) {
      const u=w*(i+.5)/4
      k.box(s*u,y+h*(1-u/w)+.05,5.17,Math.hypot(w,h)/4-.03,.12,1.08,i%2?clayLight:clay,-s*tilt)
    }
    k.box(s*w/2,y+h/2-.13,5.72,Math.hypot(w,h)+.12,.26,.13,white,-s*tilt)
    // Curved brackets, outside the 1.9 passage.
    k.box(s*2.32,3.1,4.86,.26,1.4,.2,white)
    k.box(s*2.32,3.36,5.12,.2,1.32,.2,deep,0,.66)
    k.box(s*2.32,4.32,5.16,.26,.18,.8,white)
  }
  k.box(0,y+h-.03,5.18,.44,.2,1.16,clayLight)
  // Brass heart on the pediment.
  k.box(0,4.93,5.7,.32,.32,.1,brass,Math.PI/4)
  for(const s of both)disk(k,s*.115,5.2,5.7,.165,brass,.1)
  for(const s of both) {
    k.cyl(s*2.32,2.98,5.02,.17,.1,ink,.08)
    panes.cyl(s*2.32,2.68,5.02,.12,.3,white,.16)
    k.cyl(s*2.32,2.61,5.02,.15,.08,ink)
  }
}

// Eight tenants' boxes on two posts, x -4.44..-2.44.
function mailboxes(k:Kit) {
  const x=-3.44, z=5.36
  for(const s of both) {
    k.box(x+s*.78,0,z,.36,.12,.5,stone)
    k.box(x+s*.78,.1,z,.17,.9,.2,cedar)
  }
  k.box(x,.92,z,1.92,1.24,.56,white)
  k.box(x,.86,z,2,.11,.64,oak)
  for(let row=0;row<2;row++)for(let i=0;i<4;i++) {
    const u=x+(i-1.5)*.45, y=1.03+row*.56, c=[deep,yellow,clay,0x5fae57][(i+row*2)%4]
    k.box(u,y,z+.27,.39,.48,.12,c)
    k.box(u,y+.33,z+.33,.25,.06,.05,ink)
    k.box(u+.1,y+.14,z+.34,.08,.08,.06,brass)
  }
  // A letter waits in one slot.
  k.box(x-.23,1.98,z+.35,.2,.12,.08,white,.12)
  for(const s of both)k.box(x,2.21,z+s*.17,2.02,.12,.42,clay,0,s*.42)
  k.box(x,2.32,z,2.04,.1,.16,clayLight)
  k.box(x-.05,0,z+.02,.62,.44,.42,0xd59a5a)
  k.box(x-.05,.01,z+.02,.14,.46,.47,cream)
}

export function houseOffice(tools:OfficeTools):RoofHatch {
  const {k,panes,shell}=tools
  shell({w:9,d:8,h:5.2,wall:mist,trim:white,frame:deep,door:yellow,footing:stone,opening:3.6})
  terrace(tools)
  upperFloor(tools)
  const hatch=roof(tools)
  porch(tools)
  mailboxes(k)

  // Ground floor: shutters at the side windows, a trough by the front one.
  for(const s of both)for(const z of [-1.225,2.225])for(const v of both) {
    const w=z+v*1.52
    k.box(s*4.58,1.5,w,.14,2.7,.4,clay)
    for(let i=0;i<5;i++)k.box(s*4.66,1.62+i*.5,w,.07,.4,.28,clayLight)
  }
  const south=facade(k,panes,'z',1,4.5), north=facade(k,panes,'z',-1,-3.5)
  blooms(south,3.24,1.36,.78,1.86)
  for(const s of both)k.box(3.24+s*.66,.66,4.98,.16,.4,.42,cedar)

  // Rear: a staff door between two shuttered windows.
  for(const s of both) {
    sash(north,s*2.72,1.6,1.44,2.36)
    blooms(north,s*2.72,1.4,.24,1.66,oak,.36)
    north(s*1.16,3.05,.16,.14,.14,.3,ink)
    north(s*1.16,2.7,.28,.22,.36,.22,white,true)
    north(s*1.16,3.03,.28,.3,.1,.3,ink)
  }
  north(0,.2,.05,1.66,3.42,.2,white)
  north(0,.46,.12,1.3,3,.16,yellow)
  north(0,2.1,.2,.86,1.1,.08,white,true)
  north(0,2.1,.24,.08,1.1,.06,white)
  north(0,.72,.2,.86,.96,.08,sun)
  north(.48,1.72,.26,.12,.26,.12,brass)
  north(0,3.66,.22,2.1,.16,.44,white)
  north(0,3.8,.2,1.8,.16,.38,clay)
  north(0,.2,.26,1.7,.24,.44,stone)
  return hatch
}
