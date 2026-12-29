import * as T from 'three'
import { Kit } from './bricks'
import type { Color } from './bricks'
import { beam, disk, storefront } from './plaques'
import { townFloor } from './town-floors'
import { daylightHighlights } from './sun-response'
import { entertainmentOffice } from './entertainment-office'
import { houseOffice } from './house-office'

// The threshold of every storefront is on the same line in local space.
const front = 4.5, pi = Math.PI, half = pi / 2
const milk = 0xfff5dc, white = 0xfffef3, butter = 0xffdc86, sun = 0xffb114
const red = 0xe63327, cherry = 0xb72027, orange = 0xff691a, coral = 0xf55839
const blue = 0x1269ce, sky = 0x40c8fa, navy = 0x18385a, ink = 0x1c2b3d
const mint = 0x76e3c6, jade = 0x009878, teal = 0x00686b, leaf = 0x59af29
const oak = 0xb85a25, cedar = 0x753522, honey = 0xeb923b, brass = 0xffcb45
const stone = 0x9098a4, slate = 0x47576b, silver = 0xd4dce0, plum = 0x732eac
const both = [-1,1]
type Update = (seconds:number, night:number, doorOpen?:number, exhaust?:number)=>void

// The glass is instanced separately so all panes can glow without point lights.
// Keep these materials for the lifetime of the shared brick geometries.
const windows = new Map<string,T.MeshPhysicalMaterial>()
const noon = new T.Color(0x318bc2), dusk = new T.Color(0xffa644)

function flowers(k:Kit,x:number,y:number,z:number) {
  k.box(x,y,z,2.87,.5,.82,oak)
  k.tile(x,y+.42,z,3,1,honey,.16)
  for(let j=-1;j<=1;j++) {
    const u=x+j,v=y+.66+.17*(1-Math.abs(j))
    k.cyl(u,y+.57,z,.19,v-y-.44,leaf)
    k.box(u,v-.11,z,.74,.3,.63,leaf,j*.36)
    k.cyl(u,v+.13,z,.29,.26,[red,sun,0xff5d94][j+1])
    k.cyl(u,v+.38,z,.13,.09,white)
  }
}

function crate(k:Kit,x:number,y:number,z:number,top=true) {
  const w=1.94,d=.96,h=1.6
  k.box(x,y,z,w-.16,h,d-.16,honey)
  for(const i of both) {
    k.box(x,y+(i+1)*(h-.24)/2,z,w,.24,d,oak)
    k.box(x+i*(w/2-.14),y+.21,z,.23,h-.42,d,oak)
  }
  beam(k,x-w*.38,y+.24,x+w*.38,y+h-.24,z+d/2,.23,.12,butter)
  if(top)k.studs(x,y+h,z,2,1,honey)
}

function barrel(k:Kit,x:number,y:number,z:number,c=oak) {
  k.tile(x,y,z,1,1,slate,.12)
  k.cyl(x,y+.12,z,.69,1.6,c)
  for(const v of [.12,1.37]) k.cyl(x,y+v,z,.73,.2,slate)
  k.cyl(x,y+1.72,z,.58,.09,honey)
  k.stud(x,y+1.81,z,honey)
}

export type Style = {
  w:number; d:number; h:number; wall:Color; trim:Color; frame:Color; door:Color
  footing?:Color; plain?:boolean; garden?:'both'|'left'; opening?:number; siding?:boolean
}

function shell(id:string, k:Kit, panes:Kit, spec:Style) {
  const {w,d,h,wall,trim,frame,footing=slate,plain=false,garden=false,
    opening=3.4,siding=false}=spec
  const back=front-d,z=front-d/2,a=w/2,b=opening/2
  // The doorway stays centred at x=0. An even-width plinth carries both
  // odd and even wall runs, with the corner sockets on the outermost cells.
  const edge=Math.ceil(a),corner=edge-.5,step=Math.ceil(b)
  // Leave a full-stud recess around the enclosed landing. The floor and
  // outside step meet the original plinth at .193, below the .204 doors.
  const sill=front+.5, rear=back-.5
  k.tile(0,0,rear/2,edge*2,-rear,footing,.2)
  for(const s of both)k.tile(s*(edge+step)/2,0,sill/2,edge-step,sill,footing,.2)
  k.flat(0,0,sill/2,step*2-.026,.1,sill-.026,footing)
  townFloor(k,id,step)
  k.box(0,.2,back+.31,w,h-.2,.62,wall)
  k.box(0,4.38,front-.31,opening,h-4.38,.62,wall)
  // Enclose the landing so a waiting actor is hidden from the rear and
  // above. Flat panels meet at the corners without gaps in the bevels.
  k.flat(0,.17,front-3.77,opening+.42,4.27,.18,ink)
  k.flat(0,4.28,front-1.92,opening+.42,.16,3.86,ink)
  for(const s of both) {
    const p=s*(a+b)/2
    k.box(s*(a-.31),.2,z,.62,h-.2,d-1.24,wall)
    k.box(p,.2,front-.31,a-b,h-.2,.62,wall)
    k.tile(s*(edge-1+step)/2,.2,front,edge-1-step,1,footing,.47)
    k.tile(s*corner,.2,z,1,d-1,footing,.47)
    for(const end of [back,front]) {
      k.box(s*corner,.85,end,.78,h-.85,.78,trim)
      k.tile(s*corner,.2,end,1,1,footing,.65)
      k.box(s*corner,h-.86,end,.89,.5,.89,trim)
    }
    if(siding) {
      const n=Math.ceil((a-b)/.85)
      for(let j=0;j<n;j++) k.box(s*(b+(j+.5)*(a-b)/n),.67,front,
        (a-b)/n-.036,h-1.12,.12,wall)
      for(let j=0;j<d;j++) k.box(s*a,.68,back+j+.5,.12,h-1.13,.95,wall)
    }
    if(!siding){
      // Staggered masonry joints on both returns, stepped quoins on the piers.
      for(let i=0;i<Math.floor((h-.94)/.8);i++){
        const y=.67+i*.8,span=i%2?.92:.63
        k.box(s*(a-span/2+.1),y,front-.13,span,.765,.59,trim)
        k.box(s*(a+.002),y,back+d/2,.028,.042,d-.6,footing)
        for(let j=1+(i%2)*1.4;j<d-.5;j+=2.8)
          k.flat(s*(a+.008),y,back+j,.026,.79,.036,footing)
      }
    }
    k.flat(s*(b+.09),.17,front-1.9,.18,4.14,3.8,ink)
    k.box(s*(b+.2),.16,front,.44,4.22,.61,frame)

    if(!plain && a-b>2.2) {
      const u=s*(a+b+.17)/2, width=Math.min(a-b-1.12,2.42)
      k.box(u,1.48,front+.1,width+.26,2.75,.29,frame)
      panes.box(u,1.69,front+.26,width-.12,2.32,.1,white)
      for(const sign of both)k.flat(u+sign*width*.24,3.48,front+.318,.115,.64,.012,0xa2def1,-.52)
      k.box(u,1.69,front+.34,.13,2.32,.13,trim)
      k.box(u,2.99,front+.34,width,.14,.13,trim)
      k.box(u,4.12,front+.19,width+.5,.22,.48,trim)
      k.box(u,1.34,front+.24,width+.48,.28,.62,trim)
      if(garden==='both'||(garden==='left'&&s<0)) {
        const planter=s*3.5
        k.tile(planter,0,front+1,3,1,footing,.62)
        flowers(k,planter,.62,front+1)
      }
    }

    const qty=d>=9?3:2, span=(d-1.1)/qty, width=Math.min(2.36,span-.64)
    for(let j=0;j<qty;j++) {
      const v=back+.55+span*(j+.5)
      k.box(s*(a+.07),1.45,v,.25,2.83,width+.22,frame)
      panes.box(s*(a+.21),1.67,v,.1,2.37,width-.17,white)
      k.box(s*(a+.28),1.65,v,.1,2.41,.14,trim)
      k.box(s*(a+.28),3.06,v,.1,.15,width,trim)
      k.box(s*(a+.14),1.29,v,.52,.28,width+.44,trim)
      k.box(s*(a+.12),4.14,v,.44,.23,width+.38,trim)
    }
  }
  k.box(0,4.33,front,opening+.92,.38,.7,frame)
  k.box(0,h-.45,z,w+.52,.47,d+.54,trim)
}

// The jamb is the origin of each hinged leaf. The outside edges of sliding
// leaves sit in front of the jamb so their stiles can clear it on the rail.
function entrance(id:string,k:Kit,spec:Style,animated:T.Group[],updates:Update[]){
  const b=(spec.opening??3.4)/2
  const barn=id==='livestock', slider=barn||id==='warehouse'
  const marine=id==='fish'||id==='research'
  const industrial=id==='processing'||id==='refining'||id==='mine'
  const {door,frame,trim}=spec
  const hardware=industrial?silver:brass
  const axis=b-.15
  const width=slider?b+.12:axis
  const z=slider?front+.51:front-.085
  if(slider){
    k.box(0,4.47,z,4*width+.64,.18,.19,ink)
    for(const s of both)k.box(s*(2*width+.24),4.35,z,.21,.41,.28,slate)
  }else{
    // Narrow rebates close the edge gaps without entering the swing arc.
    for(const s of both){
      k.flat(s*(b-.045),.17,front+.08,.27,4.17,.11,frame)
      for(const y of [.73,3.32])k.cyl(s*axis,y,front+.156,.083,.5,hardware)
    }
  }
  for(const s of both){
    const p=new Kit(),u=slider?s*width/2:-s*width/2
    const accent=barn?white:id==='warehouse'?cedar:industrial?ink:trim
    p.flat(u,.204,0,width,4.056,.18,door)
    if(slider){
      for(let i=-1;i<=1;i++)p.box(u+i*width/3,.26,.102,width/3-.036,3.93,.088,barn?red:honey)
      for(const r of both){
        const dx=u+r*(width/2-.11)
        p.box(dx,.245,.185,.19,3.96,.11,accent)
        p.box(u+r*width*.3,4.02,.13,.15,.47,.099,ink)
        disk(p,u+r*width*.3,4.47,.18,.16,slate,.16)
        disk(p,u+r*width*.3,4.47,.279,.065,brass,.055)
      }
      for(const h of [.25,3.96])p.box(u,h,.2,width,.22,.128,accent)
      const d=width/2-.24
      beam(p,u-d*s,.47,u+d*s,3.96,.182,.166,.1,accent)
      if(barn)beam(p,u+d*s,.47,u-d*s,3.96,.189,.166,.1,accent)
    }else{
      for(const h of [.29,1.45,3.93])p.box(u,h,.112,width-.13,.157,.089,accent)
      p.box(u,.55,.095,width-.38,.78,.115,frame)
      p.box(u,.65,.158,width-.55,.58,.06,door)
      if(marine){
        disk(p,u,2.94,.123,.595,hardware,.13)
        disk(p,u,2.94,.202,.457,navy,.068)
        disk(p,u,2.94,.241,.367,sky,.048)
        beam(p,u-.24,2.9,u+.085,3.215,.274,.071,.043,white)
      }else if(industrial){
        p.box(u,2.47,.113,width-.39,1.05,.083,ink)
        for(let i=0;i<3;i++)p.box(u,2.55+i*.31,.18,width-.52,.124,.135,slate,0,.24)
        for(const i of both)disk(p,u+i*.48,.376,.166,.064,silver,.052)
      }else{
        p.box(u,2.38,.109,width-.37,1.39,.08,frame)
        p.box(u,2.49,.159,width-.55,1.17,.05,navy)
        p.box(u,2.51,.19,width-.59,1.11,.036,0x4399ba)
        p.box(u,2.47,.214,.09,1.19,.06,accent)
        p.box(u,3.05,.214,width-.55,.09,.06,accent)
      }
    }
    // Grip and two standoffs move with the stile.
    const grip=u-s*(width/2-.225)
    const gripZ=slider?.405:.275
    for(const h of [1.81,2.24])disk(p,grip,h,gripZ-.089,.087,hardware,.218)
    p.cyl(grip,1.76,gripZ,.076,.54,hardware)
    const leaf=p.build()
    leaf.name=id+'-door-'+(s<0?'left':'right')
    leaf.userData.motion=true
    leaf.position.set(slider?0:s*axis,0,z)
    animated.push(leaf)
    updates.push((_time,_night,open=0)=>{
      if(slider)leaf.position.x=s*(width+.05)*open
      else leaf.rotation.y=-s*half*open
    })
  }
}

export type RoofHatch={lid:T.Group,origin:T.Vector3,pitch:number}

// What a building in its own file needs from building().
export type OfficeTools={
  k:Kit, panes:Kit
  shell:(spec:Style)=>void
  pivot:(x:number,y:number,z:number,draw:(part:Kit)=>void,move:(group:T.Group,t:number)=>void)=>void
  roofHatch:typeof roofHatch
}

// The lid's local origin is the centre of its closed top face. Only the
// recessed seat goes in the static kit. The signal owns the loose piece.
function roofHatch(k:Kit,x:number,y:number,z:number,c:Color,height:number,
                   finish:'studs'|'crest'|'smooth'|'round'|'stripe'='studs',pitch=0):RoofHatch {
  const lid=new Kit(),depth=.24
  const shadow=new T.Color(c).multiplyScalar(.42).getHex()
  if(finish==='round'){
    k.cyl(x,y-height,z,1.08,height-depth-.01,c)
    k.cyl(x,y-depth-.01,z,.91,.01,shadow)
    lid.cyl(0,-depth,0,.98,depth,c)
  }else{
    // Back the mill and task hall's red lids with a contrasting inset.
    const lined=c===cherry||c===coral,floor=depth+(lined?.012:0)
    // The sawtooth seat and lining share the roof panel's normal.
    const base=height-floor-.01,mid=height-base/2
    k.box(x,y-mid*Math.cos(pitch)-base/2,z-mid*Math.sin(pitch),1.96,base,1.96,c,0,pitch)
    k.box(x,y-(floor+.005)*Math.cos(pitch)-.005,z-(floor+.005)*Math.sin(pitch),
      1.78,.01,1.78,shadow,0,pitch)
    if(finish==='stripe'){
      lid.box(0,-depth,0,1.04,depth,1.96,c)
      for(const s of both)lid.box(s*.75,-depth,0,.46,depth,1.96,plum)
    }else{
      lid.box(0,-depth,0,1.96,depth,1.96,c)
      if(finish==='studs'||finish==='crest')lid.studs(0,finish==='crest'?0:-.003,0,2,2,c)
      if(lined)lid.box(0,-floor,0,1.66,.014,1.66,milk)
    }
  }
  return {lid:lid.build(),origin:new T.Vector3(x,y,z),pitch}
}

// Roof coordinates are (across pitch, along ridge). Use the same tile courses
// for transverse gables, longitudinal gables and the two pitches of a gambrel.
function pitched(k:Kit,x:number,y:number,z:number,w:number,d:number,rise:number,
                 c:Color,light:Color,edge:Color,fill:Color,cross=false,gambrel=false) {
  const run=(cross?d:w)/2, ridge=cross?w:d
  function part(u:number,v:number,bottom:number,a:number,b:number,h:number,color:Color,angle=0) {
    if(cross) k.box(x+v,bottom,z+u,b,h,a,color,0,angle)
    else k.box(x+u,bottom,z+v,a,h,b,color,-angle)
  }
  const profile = gambrel ? [[0,rise],[run*.57,rise*.75],[run,0]] : [[0,rise],[run,0]]
  for(let idx=1;idx<profile.length;idx++) {
    const [lo,high]=profile[idx-1], [hi,low]=profile[idx]
    const angle=Math.atan2(high-low,hi-lo), length=Math.hypot(high-low,hi-lo)
    const steps=Math.ceil((high-low)/.38), n=Math.ceil(length/1.54), m=Math.ceil(ridge/2.57)
    for(const s of both) {
      for(let j=0;j<steps;j++) {
        const u=hi-(hi-lo)*(j+.65)/steps
        part(0,s*(ridge/2-.78),y+low+j*(high-low)/steps-.04,
          Math.max(.25,2*u),.53,(high-low)/steps+.05,fill)
      }
      part(s*(hi+lo)/2,0,y+(high+low)/2-.22,length+.09,ridge-.28,.27,c,s*angle)
      for(let j=0;j<n;j++) {
        // Stop the first course under the crest's shoulders. Its upward
        // corners would otherwise pierce the exposed floor of the socket.
        const cut=!gambrel&&j===0?.48/Math.cos(angle):0
        const t=(j+.5)/n+cut/(2*length)
        for(let l=0;l<m;l++) {
          part(s*(lo+(hi-lo)*t),(l+.5-m/2)*(ridge-.32)/m,y+high-(high-low)*t-.03,
            length/n-.021-cut,(ridge-.32)/m-.023,.32,(j+l*2+idx)%5===0?light:c,s*angle)
        }
      }
      for(const v of both) part(s*(hi+lo)/2,v*(ridge/2-.095),y+(high+low)/2-.21,
        length+.18,.28,.54,edge,s*angle)
    }
  }
  // Keep the barn cupola's support intact. On the other crests split both
  // rows at cell boundaries, including the half-cell offset on the warehouse.
  const cells=Math.floor(ridge),seat=gambrel?-1:cells%2/2
  if(gambrel)part(0,0,y+rise-.12,1.96,cells,.48,light)
  else for(const s of both){
    const span=cells/2-s*seat-1
    part(0,seat+s*(1+span/2),y+rise-.12,1.96,span,.48,light)
  }
  for(let j=0;j<cells;j++) {
    const v=j-(cells-1)/2
    if(Math.abs(v-seat)<1)continue
    for(const s of both)k.stud(x+(cross?v:s*.5),y+rise+.36,z+(cross?s*.5:v),light)
  }
  return gambrel?undefined:roofHatch(k,x+(cross?seat:0),y+rise+.36,z+(cross?0:seat),light,.48,'crest')
}

function terrace(k:Kit,w:number,h:number,d:number,c:Color,trim:Color) {
  const z=front+.5-d/2
  k.tile(0,h,z,w,d,c)
  for(const s of both) {
    k.plate(0,h+.4,z+s*(d-1)/2,w,1,trim)
    k.tile(s*(w-1)/2,h+.4,z,1,d-2,trim)
  }
}

function awning(k:Kit,x:number,y:number,w:number,c:Color,c2:Color) {
  for(let j=0;j<w;j++) {
    const u=x+j-(w-1)/2, color=j%2?c2:c
    k.box(u,y-.15,5.09,.985,.31,1.55,color,0,.26)
    k.box(u,y-.64,5.78,.98,.5,.29,color)
  }
}

function chimney(k:Kit,x:number,y:number,z:number,h:number,c:Color,lip:Color) {
  k.box(x,y,z,1.36,h,1.36,c)
  for(const v of [h-.91,h-.26]) k.box(x,y+v,z,1.62,.29,1.62,lip)
  k.box(x,y+h+.028,z,.98,.06,.98,ink)
}

function cog(k:Kit,x:number,y:number,z:number,r:number,c:Color) {
  for(let i=0;i<8;i++) {
    const a=pi*i/4
    k.box(x+Math.cos(a)*r,y+Math.sin(a)*r-.16*r,z,.43*r,.32*r,.29,c,a)
  }
  disk(k,x,y,z,.93*r,c,.29)
  disk(k,x,y,z+.16,.49*r,slate)
  disk(k,x,y,z+.26,.25*r,brass)
}

const shadePlane=new T.PlaneGeometry(1,1).rotateX(-half)
const shade=new T.ShaderMaterial({
  transparent:true,depthWrite:false,
  vertexShader:`varying vec2 st;
    void main(){st=position.xz;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 st;
    void main(){vec2 p=max(abs(st)-.355,vec2(0.));
      float a=1.-smoothstep(.0,.144,length(p));
      gl_FragColor=vec4(.062,.055,.082,.44*a*a);}`
})
export function building(id:string,invalidate:()=>void=()=>{}):{root:T.Group,tick:Update,roof:T.Vector3,hatch:RoofHatch,plaqueLights?:T.Vector3[],sweep:(visit:()=>void)=>void} {
  const k=new Kit(), panes=new Kit(), animated:T.Group[]=[], updates:Update[]=[]
  let hatch:RoofHatch|undefined
  let width=0,depth=0,exhaustLevel=0
  function house(parts:Kit,glass:Kit,spec:Style){
    width=spec.w;depth=spec.d
    shell(id,parts,glass,spec)
    entrance(id,parts,spec,animated,updates)
  }
  function pivot(x:number,y:number,z:number,draw:(part:Kit)=>void,
                 move:(group:T.Group,t:number)=>void) {
    const part=new Kit()
    draw(part)
    const g=part.build()
    g.position.set(x,y,z)
    g.userData.motion=true
    animated.push(g)
    updates.push(t=>move(g,t))
  }
  function smoke(x:number,y:number,z:number,offset=0) {
    const slots=4,interval=.9,fullSizeAt=2.4
    const cube=new Kit()
    cube.box(0,0,0,1,1,1,white)
    for(let slot=0;slot<slots;slot++){
      const puff=cube.build(false),mesh=puff.children[0]
      puff.userData.motion=true
      // Select the non-depth-writing instance fade before Assembly scans the rig.
      mesh.userData.cropFade=0
      mesh.raycast=()=>{}
      animated.push(puff)
      updates.push(t=>{
        // Age in emission intervals. Fade to zero before the slot wraps to the lip.
        const age=(t/interval+offset+slot)%slots
        const fade=T.MathUtils.smoothstep(age,0,.08)*(1-T.MathUtils.smoothstep(age,fullSizeAt,3.96))
        mesh.userData.cropFade=exhaustLevel*fade
        puff.visible=mesh.userData.cropFade>0
        if(!puff.visible)return
        // Sample the shared breeze at emission so each puff keeps moving downwind.
        const wind=1+.1*Math.sin((t-age*interval)*.55)
        const drift=.3*age*(1+age)*wind
        // Keep the plume low: wind follows the rain's +X, -Z direction without adding lift.
        const a=Math.min(age,fullSizeAt)
        const rise=.5*(age+.38*a*(2*age-a))
        puff.position.set(x+drift,y+rise,z-drift*(.052/.19))
        puff.scale.setScalar(.42+.82*T.MathUtils.smoothstep(age,0,fullSizeAt))
      })
    }
  }

  switch(id) {
    case 'field': {
      house(k,panes,{w:9,d:8,h:5.6,wall:butter,trim:milk,frame:oak,door:jade,garden:'left'})
      // The octagonal mill room is inset behind a wraparound gallery.
      k.tile(0,5.6,.5,10,9,oak)
      k.cyl(0,6,0,3.91,2.42,milk,3.26)
      k.cyl(0,8.28,0,3.89,.45,cherry)
      k.cyl(0,8.7,0,3.94,1.56,red,2.19)
      k.cyl(0,10.23,0,2.39,1.19,coral,.94)
      hatch=roofHatch(k,0,11.42+.34-.007,0,cherry,.34-.007)
      for(const s of both) {
        for(let j=-4;j<=4;j++)if(j%3!==0)k.stud(s*4.5,6,j+.5,oak)
        k.fence(4.5*s,6,.5,2,true,milk)
        k.box(s*3.58,6.32,0,.63,1.47,1.33,oak)
        panes.box(s*3.74,6.5,0,.57,1.09,.91,white)
        k.box(s*3.84,7.02,0,.53,.14,1.04,milk)
        for(let j=0;j<3;j++) {
          const x=s*5.5,z=(s<0?2.5:.5)-j*2
          k.cyl(x,0,z,.47,1.24+j*.17,butter)
          k.cyl(x,.9+j*.17,z,.49,.18,oak)
          k.stud(x,1.24+j*.17,z,butter)
        }
      }
      // The sails turn in front of the gallery.
      k.cyl(0,7.56,4.09,.47,2.46,cedar,.47,0,half)
      pivot(0,8.79,5.32,p=>{
        for(let i=0;i<4;i++) {
          const a=i*half
          const sail=(u:number,v:number,z:number,w:number,h:number,c:Color)=>{
            const span=.86
            p.box(span*(u*Math.cos(a)-v*Math.sin(a)),span*(u*Math.sin(a)+v*Math.cos(a)-h/2),
              z,w*span,h*span,.2,c,a)
          }
          sail(0,1.95,0,.28,3.89,oak)
          sail(.62,2.53,-.08,1.13,2.64,milk)
          for(const r of [1.32,2.15,2.99,3.8]) sail(.58,r,.06,1.31,.13,honey)
          sail(1.17,2.56,.05,.13,2.64,oak)
        }
        disk(p,0,0,.13,.73,red,.4)
        disk(p,0,0,.43,.4,brass,.21)
      },(g,t)=>g.rotation.z=.58-t*.48)
      break
    }
    case 'livestock': {
      house(k,panes,{w:10,d:9,h:5.6,wall:red,trim:white,frame:white,door:cherry,
        opening:3.9,plain:true,siding:true})
      pitched(k,0,5.6,0,11.24,10,3.99,navy,slate,white,red,false,true)
      // Twin hayloft windows flank the central pier.
      for(const s of both){
        const x=s*2.55
        k.box(x,6.08,4.6,1.62,1.94,.29,white)
        panes.box(x,6.27,4.81,1.3,1.56,.18,white)
        for(const v of both)beam(k,x-.65*v,6.27,x+.65*v,7.83,4.95,.15,.18,white)
        k.box(x,5.93,4.8,1.88,.24,.84,milk)
      }
      // Vented ridge cupola and hay bales.
      k.tile(0,9.95,-1,2,2,white,1.2)
      for(let i=0;i<3;i++) k.box(0,10.16+i*.29,-1,2.06,.14,2.06,slate)
      k.tile(0,11.15,-1,2.62,2.62,navy)
      hatch=roofHatch(k,0,11.55+.4-.007,-1,blue,.4-.007)
      for(let i=0;i<3;i++) {
        const z=i===2?2:1+i*2,y=i===2?1.2:0
        k.tile(-6.5,y,z,1,2,brass,1.2)
        for(const s of both) k.box(-6.5,y,z+s*.5,.99,1.2,.18,oak)
      }
      break
    }
    case 'fish': {
      house(k,panes,{w:9,d:7,h:5.6,wall:0x38bed0,trim:white,frame:navy,door:orange,siding:true})
      hatch=pitched(k,0,5.6,1,10.25,8.12,2.79,blue,0x179cea,white,sky,true)
      // A harbour beacon rises from the rear pier.
      const x=-5,z=-5
      k.tile(x,0,z,4,4,slate,.38)
      k.cyl(x,.38,z,1.98,.42,slate)
      for(let i=0;i<4;i++) k.cyl(x,.8+i*1.86,z,1.89-i*.16,1.87,i%2?red:white,1.73-i*.16)
      k.cyl(x,8.22,z,1.76,.42,navy)
      panes.cyl(x,8.64,z,1.08,1.65,white)
      for(const s of both) for(const v of both) {
        k.cyl(x+s*1.5,8.64,z+v*.5,.14,1.64,navy)
        k.cyl(x+s*.5,8.64,z+v*1.5,.14,1.64,navy)
      }
      k.cyl(x,10.28,z,1.76,.34,cherry)
      k.cyl(x,10.62,z,1.55,1.03,red,.44)
      k.cyl(x,11.65,z,.4,.23,brass)
      // The right-hand mooring and life ring now frame the fish sign.
      k.cyl(-4.5,0,5.5,.41,1.94,cedar)
      k.cyl(-4.5,1.45,5.5,.45,.25,milk)
      k.stud(-4.5,1.94,5.5,oak)
      barrel(k,-6.5,0,2.5)
      break
    }
    case 'mine': {
      house(k,panes,{w:11,d:9,h:5.2,wall:slate,trim:stone,frame:oak,door:cedar,
        plain:true,opening:3.86})
      terrace(k,12,5.2,10,slate,stone)
      for(const s of both) {
        if(s<0)k.tile(s*4.5,0,5.5,3,1,slate,.98)
        const wallZ=s<0?3:0
        k.tile(s*6.5,0,wallZ,1,4,stone,.89)
        for(let j=1;j<5;j++) {
          const width=2.96-.36*(j%3)
          if(s<0)k.box(s*4.5,j*.98,5.5,width,.98,1,j%2?stone:slate)
          k.box(s*6.5,j*.89,wallZ,.98,.89,3.96-.45*j,j%2?slate:stone)
        }
        k.tile(s*2.5,0,5.5,1,1,oak,.56)
        k.box(s*2.5,.56,5.5,.62,4,.64,honey)
        beam(k,s*2.5,3.63,s*1.47,4.57,5.5,.42,.69,oak)
        panes.box(s*2.5,2.39,5.94,.47,.72,.37,white)
        k.box(s*2.5,3.08,5.94,.65,.19,.46,ink)
      }
      k.box(0,4.55,5.5,6,.64,1,honey)
      for(const s of both)for(let i=0;i<3;i++)
        k.box(s*(1.79+i*.41),4.61,6.02,.29,.53,.1,i%2?ink:sun,-s*.4)
      const axis=-1
      for(const s of both) {
        for(const v of both){
          const z=v*1.5,foot=axis+s*2.5
          k.tile(foot,5.6,z,1,1,ink,.4)
          beam(k,foot,5.93,axis+s*1.39,10.56,z,.54,.55,orange)
          beam(k,foot,5.98,axis-s*1.37,10.4,z,.27,.36,honey)
        }
        k.box(axis+s*1.43,10.36,0,.47,.53,4.31,ink)
        k.box(axis,8.19,s*1.5,4.66,.36,.58,ink)
      }
      for(const s of both){
        k.box(axis+s*1.6,10.34,0,1.2,.38,4.46,slate)
        k.box(axis,10.34,s*1.615,2,.38,1.23,slate)
      }
      hatch=roofHatch(k,axis,10.34+.38,0,slate,.38,'smooth')
      pivot(axis,10.21,2.51,p=>{
        disk(p,0,0,0,1.53,ink,.56)
        disk(p,0,0,.34,1.27,orange)
        disk(p,0,0,.46,1.02,slate)
        for(let j=0;j<3;j++) p.box(0,-.11,.58,2.32,.22,.14,sun,j*pi/3)
        disk(p,0,0,.7,.39,ink)
      },(g,t)=>g.rotation.z=.89*Math.sin(t*.84))
      for(const s of both) k.box(axis+s*1.44,5.6,2.51,.11,4.64,.11,ink)
      k.tile(4,5.6,0,2,4,stone)
      for(let i=0;i<4;i++) {
        const h=1.12+i*.45
        k.box(3.5+i%2,5.96,-1.5+Math.floor(i/2)*2,h*.39,h,1.02,i%2?sky:mint,(1.5-i)*.29)
      }
      break
    }
    case 'processing': {
      house(k,panes,{w:10,d:9,h:5.6,wall:sun,trim:butter,frame:teal,door:oak,siding:true})
      // Two sawtooth roof bays with northlight glazing.
      const pitch=.45,cos=Math.cos(pitch),sin=Math.sin(pitch),panel=0x0baf87
      for(const z of [-2.36,2.36]) {
        for(let row=0;row<6;row++) {
          const depth=4.4-.72*row,y=5.59+.36*row,v=z-2.22+depth/2,c=row%2?honey:sun
          if(z>0&&row>=2){
            // Set back the stair noses just under the cut panel.
            for(const s of both)k.box(s*3.04,y,v,3.92,.37,depth,c)
            k.box(0,y,v-.3,2.16,.37,depth-.6,c)
          }else k.box(0,y,v,10,.37,depth,c)
        }
        k.box(0,6.48,z-2.16,10,1.36,.24,teal)
        panes.box(0,6.66,z-2.32,9.51,1.08,.14,white)
        for(let j=-2;j<=2;j++) k.box(j*2,6.6,z-2.41,.14,1.24,.17,milk)
        for(let j=-2;j<=2;j++){
          if(j===0&&z>0){
            // Offset along the slope from the middle of the panel so that
            // the closed top centre lies at building z=2.
            const offset=(2-z-.225*sin)/cos
            for(const s of both){
              const span=5.33/2-1-s*offset,v=offset+s*(1+span/2)
              k.box(0,6.61-v*sin,z+v*cos,2.16,.45,span,panel,0,pitch)
              k.box(s*1.04,6.61-offset*sin,z+offset*cos,.08,.45,2,panel,0,pitch)
            }
            hatch=roofHatch(k,0,6.61+.225+.225*cos-offset*sin,2,panel,.45,'smooth',pitch)
          }else k.box(j*2.18,6.61,z,2.16,.45,5.33,j%2?jade:panel,0,pitch)
        }
        k.box(0,7.8,z-2.34,11,.42,.52,teal)
      }
      const x=-3,z=-1
      k.cyl(x,5.8,z,1.28,1.15,teal)
      k.cyl(x,6.95,z,1.29,1.58,oak,2.12)
      k.cyl(x,8.52,z,2.12,1.83,butter)
      for(const h of [8.51,10.08]) k.cyl(x,h,z,2.21,.27,oak)
      k.cyl(x,10.35,z,2.27,.93,teal,.68)
      k.cyl(x,11.27,z,.7,.4,jade)
      smoke(x,11.7,z)
      k.cyl(0,4.99,4.98,.49,1.14,teal,.49,0,half)
      pivot(0,5.56,5.45,p=>cog(p,0,0,0,1.18,brass),(g,t)=>g.rotation.z=t*2*pi/8)
      barrel(k,-6.5,0,2.5)
      barrel(k,-6.5,0,.5)
      break
    }
    case 'refining': {
      house(k,panes,{w:10,d:9,h:6,wall:0xd74921,trim:butter,frame:ink,door:honey,
        footing:slate})
      hatch=pitched(k,0,6,0,11,10,2.06,slate,0x596e88,ink,oak)
      for(const s of both) {
        const x=3*s,z=-2,h=s>0?4.2:3.15
        k.cyl(x,6.88,z,1.16,h,red,.86)
        for(const v of [h-2.26,h-1.01,h-.23]) k.cyl(x,6.88+v,z,1.08,.27,v===h-.23?slate:milk)
        k.cyl(x,6.94+h,z,.67,.06,ink)
        smoke(x,7.13+h,z,s>0?.5:0)
      }
      awning(k,0,5.12,5,orange,sun)
      for(const z of [-4.5,4.5]) {
        k.cyl(-5.5,0,z,.42,5.51,honey)
        for(const y of [.42,2.41,4.97]) k.cyl(-5.5,y,z,.49,.32,ink)
      }
      k.cyl(-5.5,.64,0,.42,9,honey,.42,0,half)
      break
    }
    case 'research': {
      house(k,panes,{w:9,d:8,h:5.6,wall:white,trim:sky,frame:blue,door:navy,footing:blue})
      terrace(k,10,5.6,10,navy,white)
      k.cyl(0,6,0,3.99,.69,blue)
      k.cyl(0,6.69,0,3.78,.77,white)
      k.cyl(0,7.44,0,3.96,.31,navy)
      k.cyl(0,7.73,0,3.73,1.61,blue,3.32)
      k.cyl(0,9.32,0,3.34,1.26,0x238ff5,2.29)
      k.cyl(0,10.56,0,2.31,.68,sky,1.06)
      hatch=roofHatch(k,0,11.24+.3,0,brass,.3,'round')
      pivot(0,8.13,0,p=>{
        const angle=-.45
        function tube(r:number,start:number,len:number,c:Color) {
          const mid=start+len/2
          p.cyl(0,-Math.sin(angle)*mid-len/2,Math.cos(angle)*mid,r,len,c,r,0,half+angle)
        }
        tube(1.13,2.19,1.44,navy)
        tube(.83,3.53,1.66,butter)
        tube(.99,4.85,.52,brass)
        tube(.77,5.35,.11,navy)
        tube(.6,5.45,.09,sky)
      },(g,t)=>g.rotation.y=.59+.48*Math.sin(.38*t))
      for(const s of both) {
        const u=s*4.5
        k.tile(u,0,5.5,1,1,blue,.48)
        k.box(u,.48,5.5,.59,4.16,.54,blue)
        k.box(u,4.64,5.5,.9,.68,.81,brass)
        k.tile(u,5.32,5,1,2,blue,.28)
      }
      break
    }
    case 'warehouse': {
      house(k,panes,{w:12,d:10,h:6.4,wall:0xdd7830,trim:butter,frame:cedar,door:oak,
        opening:4.8,siding:true,plain:true})
      hatch=pitched(k,0,6.4,-.5,13.39,11,2.81,0x285584,blue,navy,honey)
      for(let i=-2;i<=2;i++) {
        k.box(i*1.92,5.11,4.57,1.89,.74,.28,navy)
        panes.box(i*1.92,5.21,4.75,1.61,.54,.13,white)
      }
      // A short hoist cantilevers over the loading bay.
      k.box(0,8.27,4.09,.61,.53,3.01,oak)
      const drop=(t:number)=>.85*(1-Math.cos(2*pi*t/6.7))
      pivot(0,8.34,5.48,p=>p.box(0,-.82,0,.12,.82,.12,ink),
        (g,t)=>g.scale.y=1+drop(t)/.82)
      pivot(0,7.53,5.51,p=>{
        disk(p,0,0,0,.41,sun,.37)
        disk(p,0,0,.25,.17,slate)
        p.box(0,-.53,0,.135,.33,.13,ink)
        p.box(.1,-.57,0,.31,.13,.13,ink)
      },(g,t)=>g.position.y=7.53-drop(t))
      k.tile(-5,0,6.5,2,1,cedar,.2)
      crate(k,-5,.2,6.5)
      break
    }
    case 'operations': {
      house(k,panes,{w:12,d:9,h:6.4,wall:0xf39154,trim:milk,frame:teal,door:oak,
        footing:0xb97350})
      // Town hall portico, hipped roof and a central clock.
      for(const x of [-5.5,-2.5,2.5,5.5]) {
        k.tile(x,0,5.5,1,1,white,.67)
        k.cyl(x,.67,5.5,.4,4.21,milk)
        k.cyl(x,4.88,5.5,.51,.35,white)
        k.box(x,5.23,5.5,1.13,.37,1.11,milk)
      }
      k.box(0,5.6,5.23,12,.48,1.47,white)
      k.box(0,6.07,5.23,12.29,.37,1.61,butter)
      // Leave a 4×4 socket in the stepped roof for the clock tower.
      k.tile(0,6.4,0,14,10,teal)
      for(let j=1;j<=3;j++){
        const w=j===3?3:4,d=j===1?10:8,c=j===3?jade:teal,y=6.4+.4*j
        k.tile(0,y,-d/4,4,d/2,c)
        for(const s of both)k.tile(s*(2+w/2),y,0,w,d,c)
      }
      k.tile(0,6.8,2,4,4,milk,3.25)
      for(const s of both) k.box(s*1.92,7.33,4.06,.42,2.67,.45,butter)
      disk(k,0,8.62,4.15,1.51,navy,.41)
      disk(k,0,8.62,4.39,1.31,brass)
      disk(k,0,8.62,4.49,1.13,white)
      for(let i=0;i<12;i++) {
        const a=i*pi/6
        k.box(.96*Math.cos(a),8.56+.96*Math.sin(a),4.61,.22,.11,.08,navy,a)
      }
      // Sample local time once before both hands move, independently of the scene clock.
      const localTime=new Date(0)
      let minutes=0
      updates.push(()=>{
        localTime.setTime(Date.now())
        minutes=localTime.getMinutes()+localTime.getSeconds()/60+localTime.getMilliseconds()/60000
      })
      pivot(0,8.62,4.71,p=>p.box(0,-.12,0,.14,.94,.09,ink),
        g=>g.rotation.z=-2*pi*minutes/60)
      pivot(0,8.62,4.8,p=>p.box(0,-.11,0,.18,.76,.13,navy),
        g=>g.rotation.z=-2*pi*(localTime.getHours()%12+minutes/60)/12)
      disk(k,0,8.62,4.93,.14,red)
      k.tile(0,10.05,2,4.85,4.42,butter)
      k.tile(0,10.45,2,4,4,teal,.76)
      hatch=roofHatch(k,0,11.21+.4-.007,2,jade,.4-.007)
      break
    }
    case 'tasks': {
      house(k,panes,{w:9,d:9,h:5.6,wall:0xffc24b,trim:milk,frame:cherry,door:red,garden:'left'})
      hatch=pitched(k,0,5.6,0,10.16,10,3.47,red,coral,milk,cherry)
      chimney(k,3,6.39,-2,3.43,cherry,white)
      awning(k,0,5.21,5,red,milk)
      break
    }
    case 'orders': {
      house(k,panes,{w:11,d:8,h:5.6,wall:mint,trim:white,frame:teal,door:jade,
        opening:3.6,siding:true})
      terrace(k,12,5.6,9,teal,milk)
      k.tile(-1,6,0,8,6,0x0ea780,2.48)
      for(let i=-2;i<=2;i++) {
        k.box(i*1.28-1,6.36,3.06,1.1,1.72,.21,teal)
        panes.box(i*1.28-1,6.51,3.23,.84,1.46,.17,white)
      }
      hatch=pitched(k,-1,8.48,0,8.05,6,1.83,jade,0x62c844,butter,teal,true)
      awning(k,0,5.43,11,jade,milk)
      k.tile(-3.5,0,5.5,3,1,teal,.49)
      flowers(k,-3.5,.49,5.5)
      break
    }
    case 'commerce': {
      house(k,panes,{w:9,d:8,h:5.2,wall:milk,trim:butter,frame:teal,door:cherry,
        footing:slate,opening:3.6})
      // Emerald and gilded classical pilasters flanking the doorway and corners.
      for(const s of both) {
        k.box(s*2.18,.66,4.88,.36,.28,.24,brass)
        k.box(s*2.18,.94,4.88,.26,3.24,.18,teal)
        k.box(s*2.18,4.18,4.88,.38,.26,.26,brass)
        k.box(s*4.5,.86,4.5,.9,.18,.9,brass)
        k.box(s*4.5,1.04,4.91,.32,3.26,.12,teal)
        k.box(s*4.91,1.04,4.5,.12,3.26,.32,teal)
        k.box(s*4.5,4.3,4.5,.94,.14,.94,brass)
        k.box(s*4.5,4.74,4.5,.98,.12,.98,brass)
        k.box(s*3.235,4.35,4.74,1.54,.14,.34,brass)
      }
      // Grand triple-bay burgundy and cream striped arcade awning with gilded entablature.
      k.box(0,4.92,4.84,9.16,.22,.26,brass)
      for(let j=0;j<9;j++) {
        const u=j-4, c=j%2?milk:cherry
        k.box(u,4.84,5.08,.985,.24,1.34,c,0,.24)
        const bayEdge=j===0||j===2||j===3||j===5||j===6||j===8
        k.box(u,bayEdge?4.42:4.58,5.66,.98,bayEdge?.36:.2,0.16,c)
      }
      for(const x of [-4.45,-1.92,1.92,4.45]) {
        k.box(x,4.3,5.68,.18,.48,.18,brass)
        k.cyl(x,4.2,5.68,.11,.1,sun)
      }
      k.box(0,4.62,5.7,3.72,.14,.14,brass)
      for(const s of both) k.box(s*3.18,4.6,5.7,2.4,.12,.14,brass)
      disk(k,0,4.76,5.74,.3,brass,.1)
      disk(k,0,4.76,5.8,.16,cherry,.06)
      // Front-left boutique gift display cart (within x in [-4.46,-2.30], z <= 5.78).
      k.box(-3.35,.84,5.38,2.02,.16,.76,oak)
      k.box(-3.35,.88,5.38,2.08,.1,.8,brass)
      k.box(-3.35,1,5.38,1.92,.04,.68,milk)
      k.box(-4.42,.92,5.38,.12,.1,.52,brass)
      for(const wx of [-4.05,-2.65]) {
        for(const wz of [5.08,5.68]) k.box(wx,.36,wz,.14,.5,.14,cedar)
        for(const wz of [5.04,5.72]) {
          disk(k,wx,.36,wz,.36,cedar,.08)
          disk(k,wx,.36,wz+(wz>5.38?.04:-.04),.15,brass,.06)
        }
      }
      // Wrapped gift boxes and floral bouquet on the cart.
      k.box(-3.96,1.04,5.38,.54,.48,.5,red)
      k.box(-3.96,1.05,5.38,.58,.49,.1,brass)
      k.box(-3.96,1.05,5.38,.1,.49,.54,brass)
      k.box(-3.96,1.54,5.38,.26,.1,.14,sun)
      k.box(-3.32,1.04,5.36,.48,.58,.46,plum)
      k.box(-3.32,1.05,5.36,.52,.59,.1,milk)
      k.box(-3.32,1.05,5.36,.1,.59,.5,milk)
      k.box(-3.32,1.64,5.36,.24,.1,.14,brass)
      k.cyl(-2.68,1.04,5.4,.21,.4,milk,.17)
      k.cyl(-2.68,1.38,5.4,.2,.08,brass)
      k.box(-2.68,1.44,5.4,.52,.22,.46,leaf)
      for(const [dx,dz,c] of [[-.14,.08,red],[.14,.06,sun],[0,-.12,0xff5d94]] as const)
        k.cyl(-2.68+dx,1.64,5.4+dz,.14,.16,c)
      // Second-floor 10x9 stone Mansard terrace with openwork burgundy balustrade.
      k.tile(0,5.2,.5,10,9,milk,.4)
      for(const sz of [-3.72,4.72]) {
        k.box(0,5.6,sz,7.9,.12,.32,butter)
        for(let i=-3.5;i<=3.5;i+=1) k.box(i,5.72,sz,.18,.34,.18,cherry)
        k.box(0,6.06,sz,7.9,.12,.26,cherry)
        k.box(0,6.18,sz,7.84,.06,.16,brass)
      }
      for(const sx of both) {
        k.box(sx*4.72,5.6,.5,.32,.12,6.9,butter)
        for(let j=-2.5;j<=3.5;j+=1) k.box(sx*4.72,5.72,j,.18,.34,.18,cherry)
        k.box(sx*4.72,6.06,.5,.26,.12,6.9,cherry)
        k.box(sx*4.72,6.18,.5,.16,.06,6.84,brass)
      }
      // Four corner gilded wrought-iron terrace lamp posts aligned to outer terrace studs (top y = 7.18).
      for(const sx of both) for(const sz of [-3.5,4.5]) {
        const cx=sx*4.5
        k.box(cx,5.6,sz,.88,.12,.88,brass)
        k.box(cx,5.72,sz,.78,.4,.78,milk)
        k.box(cx,6.12,sz,.9,.12,.9,brass)
        k.cyl(cx,6.24,sz,.22,.12,teal,.15)
        k.cyl(cx,6.36,sz,.11,.28,brass,.09)
        k.cyl(cx,6.62,sz,.2,.08,brass)
        panes.cyl(cx,6.7,sz,.17,.3,white,.21)
        for(const ox of both) for(const oz of both)
          k.cyl(cx+ox*.18,6.68,sz+oz*.18,.035,.34,brass)
        k.cyl(cx,7,sz,.25,.1,teal,.08)
        k.cyl(cx,7.1,sz,.06,.08,sun,.02)
      }
      // Stud-aligned 8x6 -> 6x4 four-slope Parisian emerald Mansard roof (y = 5.60 -> 8.36, centered at z = 0).
      const mansardDeep=0x005256, mansardMid=0x087e73
      k.box(0,5.6,0,7.96,.14,5.96,butter)
      k.box(0,5.74,0,8,.08,6,brass)
      const courses=8, courseH=.29, totalRise=courses*courseH, totalInset=.96
      const slope=Math.atan2(totalInset,totalRise)
      for(let row=0;row<courses;row++) {
        const yBot=5.82+row*courseH
        const tMid=(row+.5)/courses, tTop=(row+1)/courses
        const hxMid=3.96-tMid*totalInset, hzMid=2.96-tMid*totalInset
        const hxTop=3.96-tTop*totalInset, hzTop=2.96-tTop*totalInset
        // Sealed deep-emerald stepped core behind the slanted slate shingles.
        k.box(0,yBot,0,Math.max(.4,2*hxTop-.14),courseH+.005,Math.max(.4,2*hzTop-.14),mansardDeep)
        const shingleH=courseH/Math.cos(slope)+.025
        const yShingle=yBot+courseH/2-shingleH/2
        // North & South staggered emerald slate courses.
        const nsSpan=2*hxTop-.12, nsCount=Math.max(4,Math.round(nsSpan/.68)), nsStep=nsSpan/nsCount
        for(const sz of both) for(let i=0;i<nsCount;i++) {
          const u=-nsSpan/2+(i+.5)*nsStep
          const c=(row+i*2)%5===0?jade:(row+i)%2?mansardMid:teal
          k.box(u,yShingle,sz*(hzMid-.03),nsStep-.022,shingleH,.11,c,0,-sz*slope)
        }
        // East & West staggered emerald slate courses.
        const ewSpan=2*hzTop-.12, ewCount=Math.max(3,Math.round(ewSpan/.68)), ewStep=ewSpan/ewCount
        for(const sx of both) for(let j=0;j<ewCount;j++) {
          const v=-ewSpan/2+(j+.5)*ewStep
          const c=(row+j*2+1)%5===0?jade:(row+j)%2?mansardMid:teal
          k.box(sx*(hxMid-.03),yShingle,v,.11,shingleH,ewStep-.022,c,sx*slope)
        }
      }
      // Four diagonal gilded hip ribs outlining the Mansard corners cleanly from base to upper cornice.
      const hipRun=.96*Math.SQRT2, hipDy=2.36, hipLen=Math.hypot(hipRun,hipDy), hipTilt=Math.atan2(hipRun,hipDy)
      for(const sx of both) for(const sz of both) {
        k.box(sx*3.46,(5.8+8.16-hipLen)/2,sz*2.46,.22,hipLen+.04,.22,brass,0,-hipTilt,Math.atan2(sx,sz))
        k.box(sx*3.94,5.78,sz*2.94,.2,.14,.2,brass)
        k.box(sx*3.02,8.16,sz*2.02,.22,.14,.22,brass)
      }
      // Projecting French upper Mansard cornice & 6x4 flat top deck (top y = 8.36).
      k.box(0,8.14,0,6.22,.08,4.22,butter)
      k.box(0,8.22,0,6.38,.08,4.38,brass)
      k.box(0,8.3,0,5.96,.06,3.96,teal)
      // Cream-stone arched-eyebrow Parisian dormer windows embedded into all four Mansard slopes.
      const dormer=(axis:'x'|'z',side:number,pos:number,w:number)=>{
        const face=axis==='x'?3.8:2.8, rArch=Math.min(.21,w*.22)
        const box=(u:number,y:number,n:number,span:number,h:number,thick:number,c:Color,glass=false)=>{
          const target=glass?panes:k
          if(axis==='x') target.box(side*n,y,pos+u,thick,h,span,c)
          else target.box(pos+u,y,side*n,span,h,thick,c)
        }
        const arch=(y:number,n:number,r:number,thick:number,c:Color)=>{
          if(axis==='x') k.cyl(side*n,y-thick/2,pos,r,thick,c,r,half)
          else disk(k,pos,y,side*n,r,c,thick)
        }
        // Stone dormer body & mini emerald barrel roof recessed back into the Mansard slope.
        box(0,6.32,face-.43,w,1.02,.86,milk)
        box(0,7.45,face-.44,w-.1,.16,.86,teal)
        box(0,7.61,face-.44,w-.34,.1,.84,mansardDeep)
        // Projecting cream-stone sill, recessed emerald frame, glowing glass pane & fine muntin cross.
        box(0,6.26,face+.04,w+.2,.1,.24,butter)
        box(0,6.36,face+.01,w-.16,.86,.1,teal)
        box(0,6.43,face+.04,w-.32,.72,.08,white,true)
        box(0,6.43,face+.075,.06,.72,.05,milk)
        box(0,6.8,face+.07,w-.3,.06,.04,milk)
        for(const s of both) {
          box(s*(w/2-.06),6.36,face+.03,.12,.86,.1,milk)
          box(s*(w/2-.06),7.22,face+.04,.16,.08,.12,brass)
        }
        // Projecting stone cornice & arched eyebrow pediment with gilded halo and pearl finial.
        box(0,7.3,face+.04,w+.22,.15,.26,butter)
        box(0,7.45,face-.01,w*.84,.1,.12,milk)
        arch(7.55,face+.03,rArch+.04,.08,brass)
        arch(7.55,face+.05,rArch,.08,milk)
        if(axis==='x') k.cyl(side*(face+.05),7.55+rArch+.04,pos,.05,.08,sun,.02)
        else k.cyl(pos,7.55+rArch+.04,side*(face+.05),.05,.08,sun,.02)
      }
      for(const sx of both) for(const dz of [-1.1,1.1]) dormer('x',sx,dz,1.08)
      for(const dx of [-1.55,1.55]) dormer('z',-1,dx,1.22)
      for(const dx of [-2.52,2.52]) dormer('z',1,dx,.88)
      // French gilded wrought-iron roof cresting around the 6x4 top deck (y = 8.36 -> 8.96).
      for(const sx of both) for(const sz of both) {
        k.box(sx*2.92,8.36,sz*1.92,.15,.5,.15,brass)
        k.cyl(sx*2.92,8.86,sz*1.92,.09,.1,sun,.03)
      }
      // North cresting railing (full span).
      k.box(0,8.48,-1.92,5.84,.06,.07,brass)
      k.box(0,8.74,-1.92,5.84,.06,.08,brass)
      for(let i=-5;i<=5;i++) {
        const px=i*.48
        k.cyl(px,8.36,-1.92,.038,.46,brass)
        if(i%2===0) k.cyl(px,8.82,-1.92,.058,.08,sun,.02)
      }
      // South cresting railing split cleanly around the central guild-pediment barrel vault.
      for(const s of both) {
        k.box(s*1.04,8.36,1.92,.15,.5,.15,brass)
        k.cyl(s*1.04,8.86,1.92,.09,.1,sun,.03)
        k.box(s*1.98,8.48,1.92,1.88,.06,.07,brass)
        k.box(s*1.98,8.74,1.92,1.88,.06,.08,brass)
        for(const [idx,px] of [1.5,1.98,2.46].entries()) {
          k.cyl(s*px,8.36,1.92,.038,.46,brass)
          if(idx===1) k.cyl(s*px,8.82,1.92,.058,.08,sun,.02)
        }
      }
      // East & West cresting railings.
      for(const sx of both) {
        k.box(sx*2.92,8.48,0,.07,.06,3.84,brass)
        k.box(sx*2.92,8.74,0,.08,.06,3.84,brass)
        for(let j=-3;j<=3;j++) {
          const pz=j*.48
          k.cyl(sx*2.92,8.36,pz,.038,.46,brass)
          if(j%2===0) k.cyl(sx*2.92,8.82,pz,.058,.08,sun,.02)
        }
      }
      // Central 4x2 Parisian glass atrium skylight ridge crown & stud-aligned roof hatch (hatch y = 9.64).
      k.box(0,8.36,0,4.1,.12,2.1,butter)
      k.box(0,8.48,0,4.18,.06,2.18,brass)
      panes.box(0,8.56,0,3.8,.58,1.8,white)
      for(const sx of both) {
        for(const sz of both) k.box(sx*1.93,8.54,sz*.93,.16,.64,.16,teal)
        k.box(sx*1.93,8.54,0,.12,.64,.11,teal)
        k.box(sx*1.96,8.84,0,.06,.05,1.96,brass)
      }
      for(const sz of both) {
        for(const mx of [-1,0,1]) k.box(mx,8.54,sz*.93,.11,.64,.12,teal)
        k.box(0,8.84,sz*.96,3.96,.05,.06,brass)
      }
      k.box(0,9.18,0,4.16,.1,2.16,teal)
      k.box(0,9.28,0,4.22,.06,2.22,brass)
      hatch=roofHatch(k,0,9.34+.3,0,brass,.3,'studs')
      for(const sx of both) {
        k.box(sx*1.49,9.34,0,.94,.15,1.96,teal)
        panes.box(sx*1.77,9.47,0,.26,.05,1.56,white)
        k.box(sx*1.31,9.49,0,.58,.15,1.48,teal)
        panes.box(sx*1.31,9.61,0,.44,.05,1.22,white)
        k.box(sx*1.31,9.66,0,.54,.06,.14,brass)
        k.cyl(sx*1.72,9.49,0,.055,.32,brass,.025)
        k.cyl(sx*1.72,9.81,0,.085,.09,sun)
      }
      // Protruding south guild-crest bay: three-tier composition of bell alcove, sculpted coin crest & scales vane.
      k.box(0,5.6,3.55,2.96,1.38,1.1,milk)
      for(const s of both) {
        k.box(s*1.42,5.6,4.1,.38,.18,.28,brass)
        k.box(s*1.42,5.78,4.08,.3,1.02,.22,teal)
        k.box(s*1.42,6.8,4.1,.38,.18,.28,brass)
        k.box(s*1.64,6.24,3.82,.36,.62,.52,butter)
        k.box(s*1.64,6.86,3.82,.42,.12,.58,brass)
      }
      k.box(0,5.76,4.08,.96,.78,.12,cherry)
      k.box(0,6.52,4.14,1.16,.14,.2,brass)
      k.box(0,6.64,4.16,.34,.14,.22,sun)
      pivot(0,6.5,4.18,p=>{
        p.cyl(0,-.18,0,.04,.18,brass)
        p.cyl(0,-.44,0,.22,.28,brass,.11)
        p.cyl(0,-.48,0,.26,.07,sun)
        p.cyl(0,-.54,0,.06,.07,butter)
      },(g,t)=>g.rotation.z=.16*Math.sin(t*2.1))
      // Sculpted Beaux-Arts arched guild pediment seamlessly joined to the Mansard slope via an emerald barrel vault.
      k.box(0,6.96,3.68,3.24,.16,1.14,brass)
      k.box(0,6.96,2.76,1.88,.94,1.24,milk)
      disk(k,0,7.9,2.54,.94,teal,1.24)
      k.box(0,8.8,2.74,.16,.08,1.6,brass)
      for(const s of both) {
        k.box(s*1.16,7.12,3.84,.66,.46,.56,butter)
        k.box(s*1.2,7.58,3.84,.58,.12,.62,brass)
        beam(k,s*1.36,7.66,s*.78,8.28,3.98,.13,.14,brass)
      }
      // Clean Parisian circular oculus window glowing warm at night, matching the Mansard dormers.
      disk(k,0,7.9,3.58,.96,teal,.88)
      disk(k,0,7.9,4.05,.86,milk,.14)
      disk(k,0,7.9,4.13,.76,brass,.08)
      disk(panes,0,7.9,4.18,.68,white,.06)
      k.box(0,7.22,4.22,.07,1.36,.06,milk)
      k.box(0,7.865,4.22,1.36,.07,.06,milk)
      disk(k,0,7.9,4.24,.14,brass,.06)
      k.box(0,8.72,4.08,.32,.2,.26,brass)
      // Slowly spinning golden trade scales and coin weathervane atop the arched crest (top y = 10.13).
      k.cyl(0,8.84,3.96,.18,.2,brass)
      pivot(0,9.04,3.96,p=>{
        p.cyl(0,0,0,.065,.74,brass)
        p.box(0,.4,0,1.24,.085,.085,brass)
        for(const s of both) {
          p.cyl(s*.53,.1,0,.03,.32,butter)
          p.cyl(s*.53,.04,0,.19,.07,sun,.14)
          p.cyl(s*.53,.11,0,.085,.085,s<0?cherry:jade)
        }
        disk(p,0,.88,0,.21,brass,.1)
        disk(p,0,.88,0,.14,sun,.14)
      },(g,t)=>g.rotation.y=t*.65)
      break
    }
    case 'construction': {
      house(k,panes,{w:9,d:8,h:5.2,wall:0xc95436,trim:cedar,frame:navy,door:oak,
        footing:slate,opening:3.6})
      // Exposed dark-oak half-timbering and industrial navy steel window lintels on the ground facade.
      for(const s of both) {
        k.box(s*3.18,.7,4.56,1.88,.18,.14,cedar)
        k.box(s*2.26,.7,4.56,.18,3.84,.14,cedar)
        k.box(s*4.12,.7,4.56,.18,3.84,.14,cedar)
        beam(k,s*2.32,.84,s*3.06,1.3,4.58,.14,.12,oak)
        beam(k,s*4.06,.84,s*3.32,1.3,4.58,.14,.12,oak)
        beam(k,s*2.32,4.38,s*2.92,4.74,4.58,.14,.12,cedar)
        beam(k,s*4.06,4.38,s*3.46,4.74,4.58,.14,.12,cedar)
        k.box(s*3.235,4.35,4.74,1.62,.14,.3,navy)
        for(const vz of [-2.95,.5,3.95]) k.box(s*4.58,.7,vz,.14,4.04,.18,cedar)
        k.box(s*4.58,4.56,.5,.14,.18,7.06,cedar)
        k.box(s*4.58,.7,.5,.14,.18,7.06,cedar)
      }
      // Craftsman timber-framed pitched entrance porch hood over the doorway only.
      for(const s of both) {
        k.box(s*2.2,4.02,5.02,.18,.18,1.06,cedar,0,-.68)
        k.box(s*2.2,4.44,4.92,.22,.2,1.14,oak)
      }
      k.box(0,4.72,5.06,4.86,.2,1.24,navy,0,.24)
      k.box(0,4.54,5.64,4.92,.14,.14,sun)
      // Front-left wooden sawhorses and stacked lumber planks (within x in [-4.45,-2.25], z <= 5.78).
      k.box(-3.35,0,5.4,2.24,.14,.76,slate)
      for(const sx of [-4.02,-2.68]) {
        k.box(sx,.14,5.24,.14,.84,.14,cedar,0,.22)
        k.box(sx,.14,5.56,.14,.84,.14,cedar,0,-.22)
        k.box(sx,.9,5.4,.2,.14,.68,oak)
      }
      k.cyl(-3.35,.28-.9,5.28,.13,1.8,cedar,.13,half)
      k.cyl(-3.35,.28-.9,5.52,.13,1.8,oak,.13,half)
      k.box(-3.35,1.04,5.3,2.14,.14,.26,honey)
      k.box(-3.35,1.04,5.54,2.06,.14,.22,butter)
      k.box(-3.32,1.18,5.4,2.18,.14,.32,honey)
      k.box(-3.1,1.33,5.42,.86,.05,.18,slate,0,0,.18)
      k.box(-3.56,1.33,5.36,.24,.12,.16,red,0,0,.18)
      // Asymmetric second-floor split deck: slate base on left (x in [-5,1]), timber deck on right (x in [1,5]).
      k.tile(-2,5.2,.5,6,9,slate,.4)
      for(let j=0;j<9;j++)
        k.box(2.94,5.2,-3.32+j*.955,3.76,.38,.9,j%2?oak:honey)
      k.box(4.92,5.2,.5,.16,.41,9,navy)
      for(const sz of [-3.9,4.9]) k.box(2.94,5.2,sz,3.8,.41,.18,navy)
      // Left wing (x in [-4,1], z in [-3,4]): half-timbered drafting loft with two-bay south-facing sawtooth skylights.
      k.box(-1.5,5.6,.5,4.92,1.64,6.92,milk)
      for(const px of [-3.96,-1.5,.96]) for(const pz of [-2.96,.5,3.96])
        k.box(px,5.6,pz,.24,1.66,.24,cedar)
      for(const y of [5.6,7.08]) {
        k.box(-1.5,y,3.98,5.1,.16,.18,cedar)
        k.box(-1.5,y,-2.98,5.1,.16,.18,cedar)
        k.box(-3.98,y,.5,.18,.16,7.1,cedar)
        k.box(.98,y,.5,.18,.16,7.1,cedar)
      }
      // Front loft window, west loft windows, and east workshop door onto the crane platform.
      k.box(-1.5,5.9,4.02,2.42,1.06,.18,navy)
      panes.box(-1.5,6,4.12,2.12,.86,.12,white)
      k.box(-1.5,5.98,4.16,.12,.9,.1,cedar)
      k.box(-1.5,6.38,4.16,2.18,.1,.1,cedar)
      for(const s of both) {
        beam(k,-1.5+s*1.42,5.76,-1.5+s*2.32,7.04,4.02,.13,.12,cedar)
        k.box(-4.02,5.94,s*1.65+.5,.18,1.02,1.8,navy)
        panes.box(-4.12,6.04,s*1.65+.5,.12,.82,1.52,white)
      }
      k.box(1.02,5.6,2.2,.18,1.46,1.08,navy)
      k.box(1.08,5.64,2.2,.12,1.36,.86,oak)
      panes.box(1.13,6.36,2.2,.08,.48,.54,white)
      k.box(1.15,6.18,2.5,.08,.14,.08,brass)
      // Front sawtooth bay (Bay 1, z in [0.2,4.0]): south clerestory skylights, central guild gable & north-sloping roof.
      k.box(-1.5,7.24,3.9,5.04,1.04,.22,navy)
      for(const wx of [-3.22,.22]) {
        panes.box(wx,7.38,3.98,1.28,.76,.12,white)
        k.box(wx,7.36,4.02,.1,.8,.1,slate)
      }
      // Central timber-framed front gable mounting the golden compass & set-square guild emblem.
      for(let step=0;step<5;step++) {
        const wGable=2.28-step*.4
        k.box(-1.5,7.24+step*.26,4.01,wGable,.28,.2,milk)
      }
      beam(k,-2.76,7.26,-1.5,8.68,4.08,.18,.2,cedar)
      beam(k,-.24,7.26,-1.5,8.68,4.08,.18,.2,cedar)
      k.cyl(-1.5,8.64,4.08,.1,.18,sun)
      disk(k,-1.5,7.88,4.11,.7,brass,.1)
      disk(k,-1.5,7.88,4.17,.62,navy,.1)
      beam(k,-1.5,8.34,-1.89,7.45,4.26,.11,.08,brass)
      beam(k,-1.5,8.34,-1.11,7.45,4.26,.11,.08,brass)
      k.box(-1.5,7.76,4.25,.54,.07,.06,brass)
      disk(k,-1.5,8.34,4.3,.14,sun,.08)
      beam(k,-1.89,7.58,-1.11,7.58,4.34,.1,.07,sun)
      beam(k,-1.87,7.58,-1.87,8.14,4.34,.1,.07,sun)
      beam(k,-1.87,8.12,-1.13,7.58,4.34,.09,.07,sun)
      // Bay 1 north-sloping roof (z=3.9 y=8.28 down to z=0.2 y=7.24) and solid side gable fills.
      const bay1Len=Math.hypot(3.7,1.04), bay1Pitch=-Math.atan2(1.04,3.7)
      k.box(-1.5,7.66,2.05,5.32,.24,bay1Len+.24,navy,0,bay1Pitch)
      for(let i=-2;i<=2;i++)
        k.box(-1.5+i*1.04,7.8,2.01,.96,.16,bay1Len+.12,i%2?slate:navy,0,bay1Pitch)
      for(let step=0;step<4;step++) {
        const dFill=3.5*(1-step/4)
        for(const sx of [-3.94,.94])
          k.box(sx,7.24+step*.25,3.88-dFill/2,.2,.27,dFill,milk)
      }
      // Rear sawtooth bay (Bay 2, higher, z in [-3.6,0.2]): full-width 3-pane glowing south skylight & stud-aligned roof hatch.
      k.box(-1.5,7.24,.1,5.06,1.38,.24,navy)
      for(let i=-1;i<=1;i++) {
        panes.box(-1.5+i*1.56,7.46,.18,1.32,.96,.12,white)
        if(i<1) k.box(-1.5+(i+.5)*1.56,7.4,.22,.14,1.08,.14,slate)
      }
      k.box(-1.5,8.56,.2,5.42,.18,.24,sun)
      // Flat ridge crest platform (z in [-2,0]) split around the 2x2 stud-aligned roofHatch at (-2,-1) (hatch y = 8.92).
      k.box(-1.5,7.24,-1,4.96,1.12,2.02,milk)
      k.box(-1.5,8.36,-1,5.32,.24,2.04,navy)
      k.box(-3.61,8.6,-1,1.18,.32,1.98,slate)
      k.box(.11,8.6,-1,2.18,.32,1.98,slate)
      for(const sx of [-3.5,-.5,.5]) for(const sz of [-1.5,-.5]) k.stud(sx,8.92,sz,slate)
      hatch=roofHatch(k,-2,8.6+.32,-1,slate,.32,'studs')
      // Steep rear slate slope descending from (z=-2.0, y=8.60) to (z=-3.6, y=7.24).
      const bay2Len=Math.hypot(1.6,1.36), bay2Pitch=-Math.atan2(1.36,1.6)
      k.box(-1.5,7.7,-2.8,5.34,.24,bay2Len+.22,navy,0,bay2Pitch)
      for(let i=-2;i<=2;i++)
        k.box(-1.5+i*1.04,7.82,-2.9,.96,.16,bay2Len+.1,i%2?slate:navy,0,bay2Pitch)
      for(let step=0;step<5;step++) {
        const dFill=1.55*(1-step/5)
        for(const sx of [-3.94,.94])
          k.box(sx,7.24+step*.26,-2.02-dFill/2,.2,.28,dFill,milk)
      }
      // Right wing open construction platform: black-and-yellow hazard guardrails (top y = 6.44).
      for(let j=0;j<6;j++) {
        const pz=-3.84+j*(8.68/5)
        k.box(4.84,5.6,pz,.14,.84,.14,ink)
        if(j<5) {
          const mid=pz+8.68/10
          for(const ry of [5.92,6.32])
            k.box(4.84,ry,mid,.12,.12,8.68/5-.12,j%2?ink:sun)
        }
      }
      for(const sz of [-3.84,4.84]) {
        for(let j=0;j<4;j++) {
          const px=1.36+j*(3.48/3)
          k.box(px,5.6,sz,.14,.84,.14,ink)
          if(j<3) {
            const mid=px+3.48/6
            for(const ry of [5.92,6.32])
              k.box(mid,ry,sz,3.48/3-.12,.12,.12,j%2?ink:sun)
          }
        }
      }
      // Construction deck props: red brick stack (top 6.43), lumber pile (top 6.21), and blueprint table (top 6.51).
      k.box(3.55,5.6,-2.65,1.56,.14,1.24,oak)
      for(let row=0;row<3;row++) for(let b=0;b<3;b++)
        k.box(3.07+b*.48,5.74+row*.24,-2.65+(row%2?.12:-.12),.42,.21,.86,row%2?0xc95436:0xb5472d)
      for(const bz of [2.85,4.05]) k.box(2.05,5.6,bz,1.1,.12,.18,cedar)
      for(let row=0;row<2;row++) for(let c=0;c<3;c++)
        k.box(1.69+c*.36,5.72+row*.26,3.45,.3,.23,1.82,(row+c)%2?honey:oak)
      k.box(3.75,6.24,3.4,1.38,.14,1.12,oak)
      for(const lx of [3.18,4.32]) for(const lz of [2.96,3.84])
        k.box(lx,5.6,lz,.14,.64,.14,cedar)
      k.box(3.75,6.39,3.4,1.12,.04,.88,blue)
      k.box(3.75,6.44,3.4,.86,.02,.62,sky)
      k.box(3.62,6.47,3.34,.42,.02,.32,white)
      k.box(4.14,6.45,3.62,.22,.06,.12,brass)
      // Slender yellow & navy steel lattice tower crane rising cleanly above the left wing ridge from (3, 0).
      k.tile(3,5.6,0,2,2,navy,.34)
      for(const sx of both) for(const sz of both) {
        k.box(3+sx*.72,5.64,sz*.72,.38,.36,.38,slate)
        k.box(3+sx*.54,5.94,sz*.54,.18,3.08,.18,sun)
      }
      for(let bay=0;bay<3;bay++) {
        const y0=5.98+bay*.98, y1=y0+.98
        for(const s of both) {
          k.box(3,y1,s*.54,1.22,.12,.12,navy)
          k.box(3+s*.54,y1,0,.12,.12,1.22,navy)
          beam(k,2.52,y0,3.48,y1,s*.54,.09,.09,navy)
          beam(k,3.48,y0,2.52,y1,s*.54,.09,.09,navy)
          const dDiag=Math.hypot(1.04,.94), aDiag=Math.atan2(1.04,.94)
          k.box(3+s*.54,(y0+y1-dDiag)/2,0,.09,dDiag,.09,navy,0,aDiag)
          k.box(3+s*.54,(y0+y1-dDiag)/2,0,.09,dDiag,.09,navy,0,-aDiag)
        }
      }
      k.cyl(3,9.02,0,.66,.24,slate)
      // Animated rotating crane jib (y = 9.26..9.83, beacon top = 10.18), counterweight, stay cables & suspended cargo (bottom = 6.88).
      pivot(3,9.26,0,p=>{
        // Turntable & side-mounted operator cabin.
        p.box(0,0,0,.92,.24,.96,navy)
        p.box(.62,-.2,.2,.6,.8,.76,navy)
        p.box(.62,.6,.2,.68,.1,.84,sun)
        p.box(.62,.02,.6,.44,.44,.08,sky)
        // Top cathead A-frame mast peak with warning beacon (top y = 9.26 + 0.92 = 10.18).
        for(const s of both) beam(p,s*.36,.2,0,.8,0,.13,.13,sun)
        p.cyl(0,.8,0,.11,.12,red)
        // Forward triangular steel truss jib (z = 0..3.60).
        for(const s of both) p.box(s*.26,.04,1.8,.11,.11,3.6,sun)
        p.box(0,.46,1.72,.11,.11,3.44,sun)
        for(let n=0;n<5;n++) {
          const zf=.6+n*.68
          p.box(0,.04,zf,.58,.09,.09,navy)
          for(const s of both) beam(p,s*.26,.08,0,.48,zf,.08,.08,navy)
        }
        // Rear counter-jib and concrete counterweight block (z = 0..-2.10, world y = 9.20..9.78).
        for(const s of both) p.box(s*.28,.06,-1.05,.11,.14,2.1,navy)
        p.box(0,-.06,-1.66,1,.58,.88,slate)
        for(let i=-2;i<=2;i++) p.box(i*.19,.04,-2.12,.15,.38,.06,i%2?ink:sun)
        // Stay cables from cathead peak to forward jib and rear counter-jib.
        const fLen=Math.hypot(3.1,-.3), bLen=Math.hypot(-1.84,-.3)
        p.box(0,(.78+.48-fLen)/2,3.1/2,.055,fLen,.055,ink,0,Math.atan2(3.1,-.3))
        p.box(0,(.78+.48-bLen)/2,-1.84/2,.055,bLen,.055,ink,0,Math.atan2(-1.84,-.3))
        // Trolley, hoist cables, pulley hook block, and strapped red-brick & timber cargo bundle (world bottom y = 6.88).
        p.box(0,-.12,2.9,.54,.16,.52,navy)
        for(const s of both) p.box(s*.11,-1.52,2.9,.065,1.42,.065,ink)
        p.box(0,-1.74,2.9,.32,.24,.26,sun)
        p.box(0,-1.92,2.9,.11,.18,.11,ink)
        p.box(.07,-1.98,2.9,.22,.09,.11,ink)
        for(const s of both) p.box(0,-2.36,2.9+s*.21,.9,.13,.2,honey)
        p.box(0,-2.23,2.9,.82,.32,.62,0xc95436)
        for(const s of both) p.box(s*.25,-2.38,2.9,.07,.49,.68,ink)
      },(g,t)=>g.rotation.y=.22+.34*Math.sin(t*.42))
      break
    }
    case 'entertainment':
    case 'house': {
      const office=id==='house'?houseOffice:entertainmentOffice
      hatch=office({k,panes,pivot,roofHatch,shell:spec=>house(k,panes,spec)})
      break
    }
    case 'merchant':
    default: {
      house(k,panes,{w:9,d:8,h:5.2,wall:honey,trim:brass,frame:plum,door:oak,footing:cedar})
      // A striped barrel vault carried by a caravan chassis.
      for(let i=-5;i<=5;i++) {
        const u=i*.98,h=3.01*Math.sqrt(1-(u/5.41)**2)
        const c=i%2?plum:0xe24189
        k.box(u,5.18,.5,.98,h,.1+8.18,c)
        const tilt=-.86*u/5
        if(Math.abs(i)<=1){
          // Continue the three stripes on the moving part. Trim each
          // neighbouring stripe along its own tilt at the sides of the cut.
          for(const s of both)k.box(u,5.03+h,.5+s*2.8225,1.08,.49,3.645,c,tilt)
          if(i!==0)k.box(u+i*.3*Math.cos(tilt),5.03+h+i*.3*Math.sin(tilt),
            .5,.48,.49,2,c,tilt)
          else hatch=roofHatch(k,0,5.03+h+.49,.5,c,.49,'stripe')
        }else k.box(u,5.03+h,.5,1.08,.49,9.29,c,tilt)
        k.box(u,4.69+h,5.1,1,.66,.32,i%2?brass:butter)
        disk(k,u,4.71+h,5.12,.41,i%2?brass:butter,.32)
      }
      awning(k,0,5.16,9,plum,butter)
      for(const s of both) {
        k.box(s*4.78,.89,.5,.69,.54,8.75,cedar)
        for(const v of [-1.5,2.5]) {
          const x=s*5.5
          k.tile(x,0,v,1,1,cedar,.26)
          k.cyl(x,1.35,v,1.45,.72,ink,1.45,half)
          k.cyl(x+s*.39,1.61,v,1.16,.2,honey,1.16,half)
          k.cyl(x+s*.55,1.55,v,.51,.32,brass,.51,half)
          k.cyl(x-s*.5,1.5,v,.37,.42,oak,.37,half)
        }
      }
      // The coin counter turns the corner beside the goods, ahead of the wheel.
      for(const [x,z,w,d] of [[-3.5,5.5,3,1],[-5.5,5.5,1,1],[-6.5,5,1,2]]) {
        k.tile(x,0,z,w,d,oak,1.04)
        k.tile(x,1.04,z,w,d,brass,.26)
      }
      for(let j=0;j<3;j++)for(let l=0;l<2;l++)
        k.cyl(-4.5+j,1.3+l*.2,5.5,.41,.2,[red,leaf,sun][j])
      for(const [x,z,count] of [[-6.5,5.5,2],[-5.5,5.5,3],[-6.5,4.5,4]])
        for(let l=0;l<count;l++)k.cyl(x,1.3+l*.2,z,.41,.2,brass)
      break
    }
  }
  if(!hatch)throw new Error('Missing roof hatch for '+id)
  const plaque=storefront(id,invalidate)
  const root=k.build()
  // The roof-top centre in model space: above the middle of the house body, at the highest
  // part there. Side parts such as a chimney, the sign and the garden do not move it.
  const roof=new T.Vector3(0,0,front-depth/2),box=new T.Box3(),cell=new T.Matrix4()
  // Measure the loose lid in its closed pose, without attaching it or
  // letting the raised signal alter the building's reference height.
  const closed=new T.Matrix4().makeRotationX(hatch.pitch).setPosition(hatch.origin)
  root.updateMatrixWorld(true)
  for(const mesh of [...root.children,...hatch.lid.children]) {
    if(!(mesh instanceof T.Mesh))continue
    const geometry=mesh.geometry as T.BufferGeometry
    if(!geometry.boundingBox)geometry.computeBoundingBox()
    for(let i=0,n=mesh instanceof T.InstancedMesh?mesh.count:1;i<n;i++) {
      if(mesh instanceof T.InstancedMesh)mesh.getMatrixAt(i,cell)
      else cell.identity()
      cell.premultiply(mesh.matrix)
      if(mesh.parent===hatch.lid)cell.premultiply(closed)
      box.copy(geometry.boundingBox!).applyMatrix4(cell)
      const x=(box.min.x+box.max.x)/2,z=(box.min.z+box.max.z)/2
      if(Math.abs(x)<=width/4&&Math.abs(z-roof.z)<=depth/4)roof.y=Math.max(roof.y,box.max.y)
    }
  }
  // Derive the contact footprint from the actual foundation, even for the
  // wheeled merchant. Keep the falloff out of the selection ray.
  const contact=new T.Mesh(shadePlane,shade)
  contact.position.set(0,.207,front-depth/2)
  contact.scale.set(width+3,1,depth+3)
  contact.raycast=()=>{}
  root.add(contact)
  root.name='harbor-'+id
  const glass=panes.build(false)
  let material=windows.get('harbor')
  if(!material) {
    material=new T.MeshPhysicalMaterial({color:noon,emissive:dusk,emissiveIntensity:0,
      roughness:.105,metalness:.18,clearcoat:1,clearcoatRoughness:.07,ior:1.53})
    material.onBeforeCompile=daylightHighlights
    windows.set('harbor',material)
  }
  const glazing=material
  for(const mesh of glass.children) {
    if(mesh instanceof T.InstancedMesh) {
      mesh.material=glazing
      mesh.receiveShadow=true
    }
  }
  if(plaque)root.add(plaque.root)
  root.add(glass,...animated)
  let pose:[number,number,number]=[0,0,0]
  function tick(timeSeconds:number,night:number,doorOpen=0,exhaust=0) {
    exhaustLevel=exhaust
    const n=T.MathUtils.clamp(night,0,1)
    const aperture=T.MathUtils.clamp(doorOpen,0,1)
    glazing.color.copy(noon).lerp(dusk,n)
    glazing.emissiveIntensity=n*1.52
    plaque?.tick(n)
    pose=[id==='warehouse'&&aperture===0?0:timeSeconds,n,aperture]
    for(const update of updates)update(...pose)
  }
  // Visit the moving parts across their whole travel with the doors shut, then
  // restore the current pose. The slowest swing repeats after 16.5 seconds.
  function sweep(visit:()=>void) {
    for(let i=0;i<=36;i++) {
      for(const update of updates)update(i*.46,0,0)
      visit()
    }
    for(const update of updates)update(...pose)
  }
  tick(0,0)
  return {root,tick,roof,hatch,plaqueLights:plaque?.plaqueLights,sweep}
}
