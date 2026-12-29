import { buildCoast,paving } from './coast'
import { crosswalk,curb,curbColor,roadTile,townCrossings as crossings,townCrosswalks,townStreets as streets } from './production-roads.ts'
import * as T from 'three'
import { Kit,detailLevel } from './bricks'
import { preparePreviewFade } from './crops/fade'
import { gullShadow } from './gull-shadow'
import { square } from './square'
import { bush,flower,lamp } from './gardens'
import type { PlantTree } from './forest'

const cream = 0xfff5da, white = 0xfffdf1, red = 0xe52c25, sun = 0xffb514
const teal = 0x007f85, navy = 0x163850, iron = 0x293545, blue = 0x1675ca
const oak = 0xc47935, pine = 0xf5b45e, bark = 0x804424, dark = 0x533429
const half = Math.PI / 2, sides = [-1, 1]
const lots = [-36, -12, 12, 36], rows = [-40, -20, 0, 20]
type Light = [x:number, y:number, z:number, radius:number]

function face(k:Kit,x:number,y:number,z:number,r:number,c:number,d=.16) {
  k.cyl(x,y-d/2,z,r,d,c,r,0,half)
}

// Streets use single-stud squares within the two-stud town grid.
// Paths and lawns keep their full two-stud courses.
function* townCenter(k:Kit,plaza:Kit) {
  k.flat(0,-2.5,-10,95.8,2.1,79.8,0x747582)
  // Keep the stone visible through the joints above the shared grass
  // foundation at -.14, without two coincident surfaces in the gaps.
  k.flat(0,-.4,-10,96,.27,80,0x837d70)
  const grass=[0x89c84a,0x94ce48,0x83c349,0x95cc4d]
  const grey=[0xbfc2c2,0xb4b9bc,0xc9ccc8,0xc1c4c4]
  const pearl=[0xe2d7c6,0xeadfcc,0xe6d9c2,0xede2ce]
  const amber=[0xd9b982,0xd9b57a,0xe4c591,0xf6d5a1]
  for(let z=-49;z<30;z+=2)for(let x=-47;x<48;x+=2){
    if(x===-47)yield
    const dx=Math.min(...lots.map(v=>Math.abs(v-x)))
    const dz=Math.min(...rows.map(v=>Math.abs(v-z)))
    const row=rows.find(v=>Math.abs(v-z)===dz)!
    const road=streets.some(a=>Math.abs(x-a)===1)||crossings.some(a=>Math.abs(z-a)===1)
    if(road){
      // The town has a lower stone bed. Keep its depth and meet the links at +.025.
      for(let b=z-1;b<=z;b++)for(let a=x-1;a<=x;a++)roadTile(plaza,a,b,-.14)
      continue
    }
    const shore=z>=25
    const isPlaza=row===0&&(Math.abs(x)<24||dx<2)
    const path=dx<2||row!==0&&z>row+4&&dx<8
    const inset=Math.hypot(x+12,z)
    const band=isPlaza&&x<0&&(inset>5&&inset<7||dx===1||dz===1)
    const palette=shore?grey:band?amber:path||isPlaza?pearl:grass
    const i=palette===grass?Math.floor((x+48)/8)+Math.floor((z+50)/8)*3:
      Math.abs(Math.floor(x*4.71+z*8.54+x*z*.36))
    const c=palette[i%4]
    plaza.flat(x,-.14,z,1.974,.14,1.974,c)
  }
  for(const {x,z,horizontal,width} of townCrosswalks)crosswalk(plaza,x,z,horizontal,width)
  // Run inside each street. Cross-street curbs fill the corners and
  // meet the ends of the north-south runs without blocking junctions.
  const edge=2-curb/2
  for(const x of streets)for(const s of sides){
    let start=-50
    for(const z of crossings){
      const end=z-2
      k.flat(x+s*edge,.025,(start+end)/2,curb,.16,end-start,curbColor)
      start=z+2
    }
  }
  for(const z of crossings)for(const s of sides){
    if(z===28&&s>0)continue
    let start=-48
    for(const x of streets){
      const end=x-2+curb
      k.flat((start+end)/2,.025,z+s*edge,end-start,.16,curb,curbColor)
      start=x+2-curb
    }
    k.flat((start+48)/2,.025,z+s*edge,48-start,.16,curb,curbColor)
  }
  const block=[0xabb1b4,0xc0bdb0,0x9dabb3,0xced0c7,0xb4b6b6]
  for(let i=0;i<24;i++) {
    const x=-46+i*4
    k.box(x,-1.58,29.75,3.98,.78,1.17,block[i%5])
    k.box(x,-.82,29.96,3.97,.65,.93,block[(i+2)%5])
    k.box(x,-.18,30.27,3.97,.23,.61,0xf2e4c8)
  }
}

function bench(k:Kit,x:number,z:number,s:number,y=0) {
  for(const dz of sides) {
    k.tile(x,y,z+dz,1,1,iron,.12)
    k.box(x,y+.11,z+dz,.74,.43,.25,iron)
    k.box(x-.33*s,y+.24,z+dz,.15,1.14,.19,iron)
  }
  for(const u of [-.18,.21]) k.box(x+u*s,y+.5,z,.365,.15,2.93,pine)
  for(const h of [.79,1.14]) k.box(x-.265*s,y+h,z,.15,.29,2.93,oak)
}

function* parks(k:Kit,lenses:Kit,lights:Light[],plant:PlantTree) {
  const light=(x:number,z:number,style:number)=>lamp(k,lenses,lights,x,z,style)
  // Local (x,z) in west-to-east lot order. Keep the view past each sign
  // open, including the second group of pots on the middle street.
  const beds={
    0:[[-7,6],[-4.5,7],[-7.5,6.5],[10,4]], // research, operations, warehouse, merchant
    1:[[-8.5,7],[-6.5,2.5],[-7,3],[10,4]], // processing, tasks, orders, refining
    3:[[9,3],[9,3],[9,3],[10.5,4]], // livestock, field, fish, mine
  } as const
  const pots=[[9,4],[9,3],[9,4],[10,7]] as const
  square(k,plant,bench,light)
  for(const dx of [-3,-5,-7])flower(k,-12+dx,25,3,.68)
  for(let i=0;i<4;i++)for(const j of [0,1,3] as const){
    yield
    const x=lots[i],z=rows[j],seed=4*i+j
    for(const s of sides){
      const edge=Math.abs(x+s*10)===46
      const a=x+s*(edge?9.5:8.5),pair=x+s*(edge?10:8)
      const variety=j===3?5:[0,1,4,7,8,0,10,1][i*2+(s>0?1:0)]
      const size=j===0&&i===2&&s===1 ? .90 : j===3 ? 1.02 : .82+.17*(seed%3)
      plant(a,z-4.5,variety,size,seed+s)
      if((seed+s)%3===0)bench(k,a,z+.5,-s)
      else {
        const style=Math.abs(seed+s)%6
        bush(k,style===1||style===5?pair:a,style===5?z:z+.5,style,.87)
      }
      if(s===-1)light(a,z+4.5,j===3?0:j===1?5:1)
      else {
        const [dx,dz]=beds[j][i]
        flower(k,x+dx,z+dz,(i+j)%5,.93)
      }
    }
    if(j===0)k.fence(x,0,-49.5,5)
    if(j===1){
      const [dx,dz]=pots[i]
      flower(k,x-5,z+7,0,.79)
      flower(k,x+dx,z+dz,0,.79)
    }
  }
}

// Open waterfront lookout. The harbour light is attached to a mooring,
// leaving the silhouette of every enterable building unambiguous.
function lookout(k:Kit,lenses:Kit,lights:Light[]){
  for(let i=0;i<4;i++){
    const x=-29+i*2,d=i===0||i===3?4:6
    k.box(x,-1.86,30+d/2,1.98,1.9,d,0x8897a5)
    k.tile(x,.04,30+d/2,2,d,0xd6d7cc,.18)
  }
  lamp(k,lenses,lights,-27.5,34.5,4,.22)
  bench(k,-22.5,32.5,-1,.22)
  flower(k,-29,32,0,.86,.22)
  k.fence(-26,.22,35.5,1,false,navy)
}

function crate(k:Kit,x:number,y:number,z:number,stacked=false) {
  k.tile(x,y,z,2,2,bark,.12)
  k.tile(x,y+1.45,z,2,2,oak,.1)
  k.box(x,y,z,1.48,1.5,1.48,oak)
  for(const s of sides) {
    k.box(x+s*.63,y,z,.2,1.54,1.57,pine)
    k.box(x,y+.64+s*.62,z,1.55,.22,1.55,pine)
  }
  k.box(x,y+.61,z+.77,1.46,.2,.1,pine,.74)
  if(!stacked)k.studs(x,y+1.54,z,2,2,oak)
}

function cleat(k:Kit,x:number,z:number,y=0) {
  k.box(x,y,z,.85,.12,.85,navy)
  k.cyl(x,y+.12,z,.28,.42,sun)
  k.cyl(x,y+.54,z,.41,.16,sun)
}

function docks(k:Kit,dots:Kit,lenses:Kit,lights:Light[]) {
  lookout(k,lenses,lights)
  // The planks start half a stud past the quay. Their centres are (n+.5,m).
  // Mark occupied sockets before adding the exposed tops of each plank.
  const occupied=new Set<string>()
  const socket=(x:number,z:number)=>occupied.add(x+','+z)
  function cargo(x:number,z:number){
    for(const dx of sides)for(const dz of sides)socket(x+dx*.5,z+dz*.5)
  }
  function deck(x:number,start:number,w:number,d:number) {
    for(const s of sides) k.box(x+s*(w/2-.5),-.78,start+d/2,.48,.54,d,dark)
    for(let i=0;i<d;i++) {
      const c=[0x9b5030,0xb9663b,0x995131,0xa25835,0xb5623b][i%5]
      const z=start+i+.5
      k.box(x,-.28,z,w-.035,.329,.97,c)
      for(let u=x-(w-1)/2;u<x+w/2;u++){
        if(!occupied.has(u+','+z))dots.stud(u,.049,z,c,true)
      }
    }
  }
  function post(x:number,z:number) {
    socket(x,z)
    k.cyl(x,-2.15,z,.395,2.74,bark)
    k.cyl(x,.07,z,.421,.28,0x382f34)
    k.cyl(x,.59,z,.415,.16,pine)
    k.stud(x,.75,z,oak)
  }
  for(const s of sides) {
    for(const z of [31,35,38])post(2.5*s,z)
    for(const z of [39,42])post(1+5.5*s,z)
    for(const z of [31,35])post(24+s*1.5,z)
    post(26+3.5*s,37)
  }
  for(const x of [-3.5,-.5,1.5,5.5,24.5,27.5]){
    const z=x>8?37:42
    socket(x,z)
    cleat(k,x,z,.049)
  }
  const mooring=new Set<number>()
  for(const [a,b] of [[-45.5,-39.5],[-39.5,-33.5],[-18.5,-12.5],[-12.5,-6.5],[7.5,13.5],[13.5,18.5],[32.5,38.5],[38.5,44.5]]){
    for(const x of [a,b]){
      if(mooring.has(x))continue
      mooring.add(x)
      cleat(k,x,29.5)
      face(k,x,-.72,30.6,.66,iron,.47)
      face(k,x,-.72,30.846,.345,0x445162,.045)
      k.cyl(x,.69,29.5,.23,.9,bark)
      k.cyl(x,1.59,29.5,.31,.19,oak)
      k.cyl(x,1.29,29.5,.265,.2,iron)
    }
    for(let i=0;i<16;i++){
      const u=(i+.5)/16
      const h=1.39-2.6*u*(1-u)
      k.cyl(a+u*(b-a),h-.058,29.5,.086,(b-a)/14,iron,.086,half+Math.atan(2.6*(2*u-1)/(b-a)))
    }
  }
  for(const [x,z] of [[-3.5,40],[28.5,36]]){
    socket(x,z)
    lamp(k,lenses,lights,x,z,4,.049)
  }
  for(const [x,z] of [[3,39.5],[5,39.5],[3,41.5],[23,33.5],[-1,32.5]]){
    cargo(x,z)
    const stacked=x===3&&z===39.5
    crate(k,x,.049,z,stacked)
    if(stacked)crate(k,x,.049+1.54,z)
  }
  for(const [x,z] of [[1,34.5],[1,36.5],[25,32.5]]) {
    cargo(x,z)
    k.tile(x,.049,z,2,2,navy,.14)
    k.cyl(x,.18,z,.66,1.41,teal)
    for(const y of [.31,1.21])k.cyl(x,y,z,.68,.14,navy)
    k.cyl(x,1.59,z,.57,.08,0x46c3b8)
    k.cyl(x+.23,1.67,z,.166,.11,cream)
  }
  deck(0,30.5,6,8)
  deck(1,38.5,12,4)
  deck(24,30.5,4,7)
  deck(28,35.5,4,2)
  // Stepped breakwaters and isolated, low foam bricks at the high-water line.
  for(const [x,z,n] of [[-45,31,5],[-31,35,3],[-21,35,3],[43,31,5],[19,31,2]]) {
    for(let i=0;i<n;i++) {
      const a=x+(i-(n-1)/2)*2,b=z+i%2,h=[1.26,1.97,1.41,1.71,1.18][i]
      const c=[0x7e93a2,0x889bae,0xa6b4ba,0x728597,0x95a3a7][i]
      k.plate(a,-1.68,b,2,2,c,h)
      k.water.box(a,-1.52,b+1.24,1.39,.26,.46,0xd5ffff)
    }
    k.water.box(x,-1.54,z+2.46,3.56,.23,.31,0x8cebea)
  }
}

// Hull local origin is the waterline. All vessels point along +X.
type Vessel='tug'|'sail'|'dinghy'
function vessel(kind:Vessel) {
  const k=new Kit(),tug=kind==='tug',small=kind==='dinghy'
  const c=tug?blue:small?teal:red,l=small?4:7,w=small?2.25:3.5
  const h=small ? .55 : 1.02
  k.box(0,-.55,0,l-.63,.79,w-.41,navy)
  k.box(0,.14,0,l,h,w,c)
  k.box(l/2+.46,.16,0,.99,h-.02,w-.86,c)
  k.box(l/2+.99,.5,0,.48,h-.36,w-1.72,c)
  k.box(0,h+.14,0,l,.22,w+.07,cream)
  k.box(l/2+.46,h+.14,0,.98,.22,w-.81,cream)
  k.box(l/2+.99,h+.14,0,.54,.22,w-1.68,cream)
  k.box(0,h+.36,0,l-.44,.1,w-.44,small?dark:pine)
  // Centred 7×3 and 4×2 local grids rotate and heave with their hulls.
  for(const s of sides) {
    for(const a of [-1,1]) {
      if(!(tug&&s<0&&a>0))k.stud(s*(l-1)/2,h+.46,a*(small?.5:1),cream)
      if(!small) {
        face(k,s*2.61,.97,a*(w/2+.12),.476,navy,.31)
        face(k,s*2.61,.97,a*(w/2+.285),.225,c,.062)
      }
    }
    if(small)k.box(s*.5,h+.46,0,.68,.13,1.95,pine)
  }
  if(tug) {
    k.box(.5,1.48,0,3.97,.75,2.97,white)
    k.box(.5,2.23,0,3.5,1.1,2.57,navy)
    for(const a of sides) {
      for(let i=-1;i<=1;i++) {
        k.box(.5+1.11*i,2.32,a*1.29,.919,.85,.061,0x38c3e6)
        k.box(.5+1.11*i,3,a*1.322,.87,.12,.012,0x93efff)
      }
      k.box(2.26,2.32,a*.585,.075,.85,1.02,0x38c3e6)
      k.box(2.27,3,a*.585,.075,.13,1.02,0x93efff)
    }
    k.box(.5,3.33,0,4.1,.31,3.05,red)
    k.studs(2,3.64,0,1,3,red)
    k.cyl(-1,3.64,0,.49,1.28,sun)
    k.cyl(-1,4.92,0,.55,.38,navy)
    k.cyl(1,3.64,0,.09,2.28,navy)
    k.box(.48,5.19,0,1,.52,.135,red)
    k.box(-.25,5.19,0,.51,.52,.135,white)
    for(const s of sides) {
      face(k,-.5,2.12,s*1.51,.59,0xff4b19,.26)
      face(k,-.5,2.12,s*1.65,.31,white,.076)
    }
    crate(k,-2.5,1.48,.5)
  } else if(!small) {
    k.cyl(1,1.48,0,.124,7.54,navy)
    k.box(-.76,2.44,0,3.75,.16,.27,bark)
    // Two triangular sails assembled from stepped, striped courses.
    for(let i=0;i<10;i++) {
      const a=3.48-i*.33
      k.box(.84-a/2,2.6+.55*i,0,a,.54,.3,i===2||i===3?teal:white)
      if(i<8) {
        const b=2.98-i*.38
        k.box(1.17+b/2,2+.61*i,0,b,.6,.29,i===2||i===3?0xff8618:sun)
      }
    }
    k.box(.18,8.33,0,1.65,.67,.18,red)
    k.box(-.94,8.51,0,.63,.34,.15,red)
    k.box(-1.5,1.48,0,1.97,.51,1.76,white)
    k.studs(-1.5,1.99,0,2,1,white)
  } else {
    for(const s of sides) {
      k.box(-.37,1.13,s*1.25,3.11,.13,.16,bark,0,0,.42*s)
      k.box(-1.91,1.12,s*1.94,.98,.16,.45,sun,0,0,.42*s)
    }
  }
  return k.build()
}

function flotilla(){
  // Keep the dinghy in the sheltered gap west of the pier. The two
  // central runs turn beyond the last buoy at z=45, with room for the bow.
  const routes:[Vessel,number,number,number,number,number,number][]=[
    // hull, centre x/z, radii, angular speed, phase
    ['dinghy',-11.7,38.2,1.2,.85,.17,1.2],
    ['sail',11,56,10,4,-.074,4.2],
    ['tug',-34,60,16,7,.084,.7],
    ['sail',-84,46,18,6,.06,2.6],
    ['tug',-146,74,16,9,-.091,1.5],
    ['dinghy',65,47,13,6,-.081,5.4],
    ['sail',136,65,23,10,.048,3.4],
    ['tug',4,94,31,12,-.055,2.1],
  ]
  const root=new T.Group()
  const runs=routes.map(([kind,x,z,rx,rz,rate,phase])=>{
    const boat=vessel(kind)
    root.add(boat)
    const beat=kind==='tug'?1.61:kind==='sail'?1.51:1.9
    return (t:number,wind:number)=>{
      const angle=rate*t+phase,s=Math.sin(angle),c=Math.cos(angle)
      const wave=beat*t+phase
      boat.position.set(x+rx*s,-1.38+.105*wind*Math.sin(wave),z+rz*c)
      const heading=Math.atan2(rate*rz*s,rate*rx*c)
      boat.rotation.set(.046*wind*Math.cos(wave),heading,.024*wind*Math.sin(.83*wave),'YXZ')
    }
  })
  return {root,tick(t:number,wind:number){for(const run of runs)run(t,wind)}}
}

function floats() {
  const k=new Kit()
  for(const [x,z,c] of [[-37,39,red],[-17,43,teal],[9,45,red],[22,43,teal],[41,40,red]]) {
    k.cyl(x,-.28,z,.66,.48,navy)
    k.cyl(x,.2,z,.55,.58,c)
    k.cyl(x,.78,z,.54,.28,white)
    k.cyl(x,1.06,z,.52,.31,c)
    k.cyl(x,1.37,z,.12,.46,navy)
    k.cyl(x,1.83,z,.2,.21,sun)
  }
  return k.build()
}

// The flock's own materials, also used for the samples below. Both the
// surface and the depth material carry shader hooks that enter the program key.
function plumage(k:Kit,seaY:number) {
  const root=k.build(),mesh=root.children[0] as T.InstancedMesh
  const material=preparePreviewFade(mesh,true)
  const shadow=gullShadow(mesh,seaY)
  return {root,mesh,material,shadow}
}

// One brick for each state of the flock, solid and fading. They are only
// compiled, never drawn. See program-rehearsal.ts.
export function gullPrograms() {
  const root=new T.Group()
  for(const fading of [false,true]){
    const brick=new Kit()
    brick.box(0,0,0,1,1,1,white)
    const {mesh,material}=plumage(brick,0)
    material.transparent=fading
    root.add(mesh)
  }
  return root
}

function gulls() {
  const k=new Kit()
  const radius=2.5,seaY=-1.4,fadeSeconds=1
  // Keep all birds in one draw. Each brick follows a body or shoulder.
  type Frame={visible:T.Matrix4,shadow:T.Matrix4}
  const frames:Frame[]=[]
  const bounds=new T.Box3()
  function block(frame:Frame,...args:Parameters<Kit['box']>) {
    frames.push(frame)
    k.box(...args)
  }
  const flights=[
    [-21,7.65,41,8,4,.36,1.08,13.3],
    [14,12.1,49,13,7,-.26,3.52,11.7],
    [-6,9,65,15,8,.23,4.94,15.2],
    [-49,11,60,16,7,-.21,2.31,12.4],
    [52,8,45,12,6,.27,5.75,13.8],
    [-89,12,48,19,8,.18,3.27,11.3],
    [-147,8,68,15,10,-.22,.61,14.1],
    [87,10,82,20,9,-.17,2.88,12.7],
    [137,11,57,18,8,.19,1.94,13.1],
    [13,7,96,24,12,-.16,5.12,14.6],
  ].map(([x,y,z,rx,rz,rate,phase,beat])=>{
    bounds.expandByPoint(new T.Vector3(x-rx,y,z-rz))
    bounds.expandByPoint(new T.Vector3(x+rx,y,z+rz))
    const body=new T.Matrix4(),attitude=new T.Euler()
    const trunk={visible:body,shadow:body}
    block(trunk,0,-.17,0,.87,.34,.41,white)
    block(trunk,.37,.02,0,.41,.32,.36,white)
    block(trunk,.65,.06,0,.29,.13,.18,sun)
    const wings=sides.map(s=>{
      const hinge={visible:new T.Matrix4(),shadow:new T.Matrix4()}
      block(hinge,0,.052,s*.41,.47,.144,.92,white,0,-s*.29)
      block(hinge,-.02,.077,s*1.16,.38,.146,.69,0xdbe4ed,0,s*.29)
      block(hinge,-.065,-.046,s*1.6,.29,.13,.255,navy,0,s*.29)
      return hinge
    })
    return (t:number,shadowBeat:number|undefined)=>{
      const a=rate*t+phase,c=Math.cos(a),s=Math.sin(a)
      const lift=beat*.061*t+phase
      const dx=rate*rx*c,dz=-rate*rz*s,dy=.46*beat*.061*Math.cos(lift)
      const bank=-Math.sign(rate)*(.04+.17*s*s)
      attitude.set(bank,Math.atan2(-dz,dx),Math.atan2(dy,Math.hypot(dx,dz)),'YZX')
      body.makeRotationFromEuler(attitude).setPosition(x+rx*s,y+.46*Math.sin(lift),z+rz*c)
      const burst=T.MathUtils.smoothstep(Math.sin(beat*.095*t+phase),-.45,.5)
      const flap=burst*.66*Math.sin(beat*t+phase)
      for(let i=0;i<wings.length;i++){
        const side=sides[i],wing=wings[i]
        wing.visible.makeRotationX(-side*(.13+flap)).setPosition(0,.075,side*.15).premultiply(body)
        if(shadowBeat!==undefined){
          wing.shadow.makeRotationX(-side*(.13+flap*shadowBeat)).setPosition(0,.075,side*.15).premultiply(body)
        }
      }
      return body
    }
  })
  const {root,mesh,material,shadow}=plumage(k,seaY)
  mesh.renderOrder=0
  material.transparent=false
  const local=frames.map((_,i)=>{
    const matrix=new T.Matrix4()
    mesh.getMatrixAt(i,matrix)
    return matrix
  })
  const world=new T.Matrix4()
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  // Cover the full flight paths instead of the initial folded model bounds.
  mesh.boundingSphere=bounds.expandByScalar(radius).getBoundingSphere(new T.Sphere())
  const start=new T.Vector3(),end=new T.Vector3()
  function shadowInView(body:T.Matrix4,camera:T.OrthographicCamera,direction:T.Vector3){
    // Test the whole ray down to the sea: boats and docks receive it sooner.
    // Extend the ray for the highest wing, then pad the viewport for its span.
    start.setFromMatrixPosition(body)
    end.copy(start).addScaledVector(direction,-(start.y+radius-seaY)/direction.y)
    start.project(camera)
    end.project(camera)
    const projection=camera.projectionMatrix.elements
    const w=1+radius*Math.abs(projection[0]),h=1+radius*Math.abs(projection[5])
    // Separating axes of the projected segment and the padded view rectangle.
    return Math.min(start.x,end.x)<=w && Math.max(start.x,end.x)>=-w &&
      Math.min(start.y,end.y)<=h && Math.max(start.y,end.y)>=-h &&
      Math.abs(start.x*end.y-start.y*end.x)<=w*Math.abs(end.y-start.y)+h*Math.abs(end.x-start.x)
  }
  let progress=1,lastDay=true
  function tick(t:number,day:boolean,elapsed:number|undefined,camera?:T.OrthographicCamera,direction?:T.Vector3,liveSun?:readonly number[]) {
    // Start or reverse at the current pose, even across a long gap between frames.
    if(elapsed===undefined)progress=day?1:0
    else if(day===lastDay)progress=T.MathUtils.clamp(progress+(day?1:-1)*Math.max(0,elapsed)/fadeSeconds,0,1)
    lastDay=day
    material.opacity=T.MathUtils.smoothstep(progress,0,1)
    root.visible=progress>0
    if(!root.visible)return false
    const fading=progress<1
    if(material.transparent!==fading){
      material.transparent=fading
      material.needsUpdate=true
    }
    const sunDirection=shadow.update(direction,liveSun)
    mesh.castShadow=!!sunDirection
    // Low light magnifies a vertical wingbeat into a large horizontal sweep.
    // Dampen only that beat, keeping the glide, bank and full body motion.
    const shadowBeat=sunDirection?sunDirection.y*sunDirection.y:undefined
    let shadowVisible=false
    for(const fly of flights){
      const body=fly(t,shadowBeat)
      if(!shadowVisible && camera && sunDirection)shadowVisible=shadowInView(body,camera,sunDirection)
    }
    for(let i=0;i<frames.length;i++){
      const frame=frames[i]
      mesh.setMatrixAt(i,world.multiplyMatrices(frame.visible,local[i]))
      if(sunDirection){
        if(frame.shadow!==frame.visible)world.multiplyMatrices(frame.shadow,local[i])
        world.toArray(shadow.matrices.array,16*i)
      }
    }
    if(sunDirection)shadow.matrices.needsUpdate=true
    mesh.instanceMatrix.needsUpdate=true
    return shadowVisible
  }
  return {root,tick}
}

// Test the halo at the emitter's real depth. Moving it toward the camera
// would paint over the shade, its bracket and any foreground rails.
const quad=new T.PlaneGeometry(2,2)
function lamplight(points:Light[]) {
  const mat=new T.ShaderMaterial({
    transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    uniforms:{strength:{value:0}},
    vertexShader:`
      varying vec2 p;
      void main(){
        p=position.xy;
        vec4 center=modelViewMatrix*instanceMatrix[3];
        float radius=instanceMatrix[0].x;
        center.xy+=p*radius;
        gl_Position=projectionMatrix*center;
      }`,
    fragmentShader:`
      varying vec2 p;
      uniform float strength;
      void main(){
        float a=max(0.,1.-length(p));
        gl_FragColor=vec4(1.,.68,.21,a*a*strength);
      }`,
  })
  const mesh=new T.InstancedMesh(quad,mat,points.length)
  points.forEach(([x,y,z,r],i)=>{
    mesh.setMatrixAt(i,new T.Matrix4().makeScale(r,r,r).setPosition(x,y,z))
  })
  return mesh
}

export type Town=ReturnType<typeof buildTown> extends Generator<void,infer Result,void>?Result:never

export function* buildTown() {
  const root=new T.Group(),ground=new Kit(),env=new Kit(),lenses=new Kit()
  const lights:Light[]=[]
  const plaza=new Kit(),dockDots=new Kit(),moving=new T.Group()
  yield* townCenter(ground,plaza)
  yield
  root.add(paving(plaza))
  yield
  const mainland=yield* buildCoast((k,x,z,style,direction)=>lamp(k,lenses,lights,x,z,style,0,direction))
  yield
  const greenery=new Kit()
  yield* parks(greenery,lenses,lights,mainland.plant)
  yield
  docks(env,dockDots,lenses,lights)
  root.add(mainland.root)
  yield
  const glow=lamplight(lights)
  const glass=lenses.build(false)
  const lit=new T.MeshPhongMaterial({color:0xffffff,emissive:0xffae32,shininess:45})
  for(const o of glass.children) (o as T.InstancedMesh).material=lit
  const parksGroup=greenery.chunks(24)
  yield
  root.add(ground.build(false),env.build(),parksGroup,glass,dockDots.build(false))
  // Plaza pools and the breakwater aren't part of the production batches.
  // Move only their water out of the cached scenery, retaining world space.
  const water=new T.Group(),wetMeshes:T.Object3D[]=[]
  root.traverse(node=>{if(node.userData.water)wetMeshes.push(node)})
  for(const mesh of wetMeshes)water.attach(mesh)
  moving.add(water,glow)
  yield
  const boats=flotilla(),buoys=floats(),birds=gulls(),sea=new T.Group()
  sea.add(boats.root,buoys,birds.root)
  moving.add(sea)
  let light=0,lastBirdTime:number|undefined
  function tick(t:number,night:number,rain:number,camera?:T.OrthographicCamera,direction?:T.Vector3,liveSun?:readonly number[]) {
    const wind=1+rain*.95
    light=Math.min(1,night*1.42+rain*.14)
    lit.emissiveIntensity=.24+light*1.19
    glow.material.uniforms.strength.value=light*.92
    glow.visible=light>.01
    const elapsed=lastBirdTime===undefined?undefined:t-lastBirdTime
    lastBirdTime=sea.visible && rain<.77?t:undefined
    if(!sea.visible)return false
    boats.tick(t,wind)
    buoys.position.y=-1.4+.115*wind*Math.cos(1.77*t)
    birds.root.visible=rain<.77
    return birds.root.visible && birds.tick(t,night<.64,elapsed,camera,direction,liveSun)
  }
  tick(0,0,0)
  lastBirdTime=undefined // Bootstrap poses precede the first real day/night sample.
  let lastDistant:boolean|undefined
  function view(...args:Parameters<typeof mainland.update>){
    // The camera's ground radius plus headroom for the highest gulls.
    sea.visible=args[1]+args[2]>18
    const distant=args[3]<16
    if(distant!==lastDistant){
      detailLevel(parksGroup,distant)
      detailLevel(water,distant)
      lastDistant=distant
    }
    return mainland.update(...args)
  }
  return {root,moving,tick,view,lights,get seaVisible(){return sea.visible},
    get lightPower(){return glow.visible?light:0},parking:mainland.parking,prewarm:mainland.prewarm}
}
