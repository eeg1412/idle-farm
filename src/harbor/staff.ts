import * as T from 'three'
import { Kit } from './bricks'
import { citizen } from './citizens'
import { harborRoutine, workshopSmokeLevel } from './routine'
import { needsRainwear } from './weather'
import type { SunView } from './sun-view'
import { inspectionKind, type Parcel } from './inspection-trip'
import { PassageBook } from './passage-book'
import { managerDefaultGenders } from '../game/managers.ts'

declare const __DEV_TEST_MODE__:boolean
const development=typeof __DEV_TEST_MODE__!=='undefined'&&__DEV_TEST_MODE__

function flock(){
 const root=new T.Group()
 const sheep=[0,1].map(i=>{
  const wool=new Kit(),face=new Kit(),foot=new Kit()
  const cream=i?0xf7e5c8:0xfff9e6,tan=i?0x6a4537:0x383744
  wool.box(0,.44,0,1.14,.88,1.48,cream)
  for(const s of [-1,1])for(const z of [-.46,0,.46])
    wool.cyl(s*.302,1.24,z,.223,.19,cream)
  wool.box(0,.74,-.76,.39,.42,.21,cream)
  face.box(0,-.41,0,.79,.74,.74,tan)
  face.box(0,.29,0,.86,.23,.72,cream)
  for(const s of [-1,1]){
   face.box(s*.49,-.05,.02,.27,.2,.34,tan,.43*s)
   face.box(s*.235,.018,.37,.096,.115,.042,0xffffff)
  }
  foot.box(0,-.41,0,.236,.55,.27,tan)
  const body=wool.build(),head=face.build()
  head.position.set(0,1.01,.817)
  const legs=[0,1,2,3].map(j=>{
   const leg=foot.build()
   leg.position.set(j%2?.34:-.34,.425,j<2?.44:-.44)
   return leg
  })
  body.add(head,...legs);root.add(body)
  return {body,head,legs}
 })
 function tick(t:number,herd:any){
  root.visible=!!herd&&herd.progress>0
  if(!root.visible)return
  sheep.forEach(({body,head,legs},i)=>{
   const s=T.MathUtils.clamp((herd.progress-.19*i)/.81,0,1)
   const distance=s*(i?7.04:9.56)
   const along=Math.min(distance,4.65),across=distance-along
   body.visible=s>0
   body.position.set(-across,.19,1.95+along)
   body.rotation.y=-Math.PI/2*T.MathUtils.smoothstep(distance,4.1,5.24)
     +(herd.direction<0?Math.PI:0)
   if(s===1)body.rotation.y=-.5+.26*i
   head.rotation.x=s===1?.34+.26*Math.sin(2*t+i):0
   legs.forEach((leg,j)=>leg.rotation.x=herd.walking&&s<1?.39*Math.sin(distance*5)*(j===0||j===3?1:-1):0)
  })
 }
 return {root,tick}
}


export function townspeople(sites:readonly (readonly [string,number,number])[],book=new PassageBook()){
 const root=new T.Group(),animals=flock()
 const staff=sites.map(([id,x,z])=>{
  const role=id==='operations'?'estate':id
  const node=new T.Group()
  node.visible=false;root.add(node)
  if(id==='livestock')animals.root.position.set(x,0,z)
  return {node,id,role,x,z,kind:inspectionKind(id),gender:'',activity:'',outdoors:false,since:0,
    sample:null as any,actor:undefined as ReturnType<typeof citizen>|undefined}
 })
 animals.root.visible=false
 root.add(animals.root)
 const miner=staff.find(p=>p.kind==='M')
 function lantern(){return miner?.node.visible?miner.actor?.lantern():undefined}
 const preview=development?{book,current:undefined as undefined|{
  person:typeof staff[number]
  draw:(actor:ReturnType<typeof citizen>,time:number,rain:boolean)=>void
 }}:undefined
 function actor(p:typeof staff[number]){
  if(!p.actor){
   p.actor=citizen(p.id,p.gender)
   p.node.add(p.actor.group)
  }
  return p.actor
 }
 let seed:number|undefined,rate:number|undefined
 function clearInspections(){
  for(const p of staff)if(p.kind)book.remove(p.id)
 }
 const doors=new Map<string,number>(),smoke=new Map<string,number>()
 const destinations=new Map<string,Parcel[]>()
 const empty:readonly Parcel[]=[]
 // Match Production.gather's exclusion of the lifted board. Camera pans,
 // batch changes and dragging the ghost between cells leave this index alone.
 function index(parcels:readonly Parcel[],edit?:{kind:string,index:number}|null){
  destinations.clear()
  for(const p of parcels){
   if(edit?.kind===p.kind&&edit.index===p.index)continue
   let list=destinations.get(p.kind)
   if(!list)destinations.set(p.kind,list=[])
   list.push(p)
  }
 }
 let rainwear=false
 function configure(session:number,genders:Record<string,string>){
  if(seed!==undefined&&seed!==session)clearInspections()
  for(const p of staff){
   if(seed!==session||!p.sample)p.sample=harborRoutine(p.id,session,book)
   const gender=genders?.[p.role]??managerDefaultGenders[p.role]
   if(gender!==p.gender){
    p.actor?.dispose();p.actor=undefined;p.gender=gender
   }
  }
  seed=session
 }
 function tick(clock:any,time:number,rain:number,visible:readonly {id:string}[],elapsed:number,camera:T.OrthographicCamera,solar?:SunView){
  // Drop the entire previous schedule before the first new departure.
  if(rate!==undefined&&rate!==(clock.rate??1))clearInspections()
  rate=clock.rate??1
  animals.root.visible=false
  rainwear=needsRainwear(rain,rainwear)
  let moving=false
  const m=camera.matrixWorldInverse.elements
  for(const p of staff){
   const house=visible.some(b=>b.id===p.id)
   const lines=p.kind?destinations.get(p.kind)??empty:undefined
   const state=p.sample&&(house||p.kind)?p.sample(clock,rainwear,elapsed,lines,house):undefined
   if(state&&house){
    if(p.id==='processing'||p.id==='refining'){
     smoke.set(p.id,workshopSmokeLevel({second:clock.second/(clock.rate??1)},state.shift))
    }
    doors.set(p.id,state.door)
    if(p.id==='livestock')animals.tick(time,state.herd)
   }
   // Keep the normal trip clock running even if the house is off camera
   // and the routine has no visible pose to supply.
   if(development&&preview?.current?.person===p){
    p.node.visible=moving=true
    preview.current.draw(actor(p),time,rainwear)
    continue
   }
   const pose=state?.pose
   const inspecting=state?.inspectionOutside!==undefined
   if(!pose||(!house&&!inspecting)){
    p.node.visible=p.outdoors=false
    continue
   }
   const x=p.x+pose.x,z=p.z+pose.z
   if(inspecting){
    // Preserve the raised lamp's reach. The citizen's bounding sphere
    // reaches 1.65 + 2.25 above the path and may still cast into view.
    const lit=pose.inspection?.kind==='M'
    const u=m[0]*x+m[8]*z+m[12],v=m[1]*x+m[9]*z+m[13]
    const w=camera.right+(lit?6:4),h=camera.top+(lit?7:5)
    const inView=solar?solar.covers(u,v,w,h,4+pose.y):Math.abs(u)<=w&&Math.abs(v)<=h
    if(!inView){
     p.node.visible=p.outdoors=false
     continue
    }
   }
   p.node.visible=moving=true
   const outside=state.inspectionOutside??(pose.z>=5.5)
   if(outside&&!p.outdoors)p.since=time
   p.outdoors=outside
   // Work actions only: a stroll's rest pose is still idle for the wish bubble.
   p.activity=pose.rest?'':pose.action
   p.node.position.set(x,pose.y,z)
   p.node.rotation.y=pose.yaw
   actor(p).pose(time,pose.stride,pose.walk,outside&&rainwear,pose.inspection,pose.action,pose.progress)
  }
  return moving
 }
 return {root,staff,doors,smoke,configure,index,tick,lantern,...(development?{preview}:{})}
}
