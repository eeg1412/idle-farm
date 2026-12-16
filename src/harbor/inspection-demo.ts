import { plots } from '../game/production-lines.ts'
import { inspectionStop, type Stop } from './inspection-paths'
import { inspectionKind, inspectionActionSeconds, type Parcel } from './inspection-trip'
import { previewLamp } from './line-light'
import { lineModel } from './lines'
import { boardOffset, plotWidth } from './plot-grid'
import type { Harbor } from './scene'

type Plot=Pick<Parcel,'x'|'z'|'turn'>
type Station={plot:Plot,stop:Stop,aisle:boolean}
const key=({x,z}:Pick<Plot,'x'|'z'>)=>x+','+z

// Keep the layout order as the tie breaker, including on replay. A kerb
// leaves space for a three-quarter view. Inside a block we only have a seam.
function station(plots:readonly Plot[]):Station|undefined{
 let first:Station|undefined
 for(const plot of plots){
  const stop=inspectionStop(plot)
  const distance=Math.max(Math.abs(plot.x+boardOffset-stop.x),Math.abs(plot.z+boardOffset-stop.z))
  if(distance>plotWidth/2)return {plot,stop,aisle:false}
  first??={plot,stop,aisle:true}
 }
 return first
}

function vacant(scene:Harbor){
 const taken=new Set(scene.parcels.map(key))
 for(const d of scene.ornaments)taken.add(key(d))
 return station(plots.filter(p=>!taken.has(key(p))).map(({x,z})=>({x,z,turn:0})))
}

function frame(scene:Harbor,{plot,stop,aisle}:Station){
 // Look over the tool hand. Along an interior aisle keep the sight line
 // parallel to the board edges, even when the actor faces slightly across it.
 const angle=aisle ? (plot.x>stop.x ? Math.PI-.075 : -.075) : stop.yaw+1.24
 const elevation=aisle?.56:.45
 const cs=Math.cos(angle),sn=Math.sin(angle)
 // Harbor.view targets ground level. Offset by the projected torso height
 // and leave room to the left for the board the inspector is looking at.
 const depth=1.55/Math.tan(elevation)
 scene.cx=stop.x-1.6*cs-depth*sn
 scene.cz=stop.z+1.6*sn-depth*cs
 scene.elevation=elevation
 scene.angle=scene.targetAngle=angle
 scene.zoom=5.5 // Harbor.magnify upper bound, responsive scale is set by view().
 scene.backdrop.invalidate()
 scene.view()
}

export function inspectionDemo(scene:Harbor){
 const {crew}=scene
 const {cx,cz,zoom,angle,targetAngle,elevation}=scene
 let sample:ReturnType<typeof lineModel>|undefined
 function play(site:string|null):'placed'|'sample'|'unavailable'{
  const preview=crew.preview
  if(!preview)return 'unavailable'
  if(!site||scene.current){
   preview.current=undefined
   sample?.dispose()
   sample=undefined
   Object.assign(scene,{cx,cz,zoom,angle,targetAngle,elevation})
   scene.backdrop.invalidate()
   scene.view()
   return 'unavailable'
  }
  const kind=inspectionKind(site)
  const person=crew.staff.find(p=>p.id===site)
  if(!kind||!person)return 'unavailable'
  const placed=station(scene.parcels.filter(p=>p.kind===kind))
  const target=placed??vacant(scene)
  if(!target)return 'unavailable'
  if(placed||preview.current?.person!==person){
   sample?.dispose()
   sample=undefined
  }
  if(!placed){
   const {plot}=target
   if(!sample){
    sample=lineModel(kind,null,true)
    crew.root.add(sample.root)
   }
   sample.root.position.set(plot.x+boardOffset,0,plot.z+boardOffset)
   sample.root.rotation.y=plot.turn*Math.PI/2
   previewLamp(sample.root)
  }
  const {stop}=target
  person.node.position.set(stop.x,.025,stop.z)
  person.node.rotation.y=stop.yaw
  let start:number|undefined
  const inspection={kind,progress:0}
  preview.current={person,draw(actor,time,rain){
   start??=time
   inspection.progress=(time-start)/inspectionActionSeconds
   actor.pose(time,0,0,rain,inspection.progress<1 ? inspection : undefined)
  }}
  frame(scene,target)
  return placed?'placed':'sample'
 }
 return {play}
}
