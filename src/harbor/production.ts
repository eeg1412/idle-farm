import * as T from 'three'
import {Kit} from './bricks'
import {lineModel} from './lines'
import type {LineFacility} from './line-parts'
import {lightLines,lampCenter} from './line-light'
import {lightProgress} from './line-progress'
import {Assembly, Buffers} from './batches'
import {cropPhase} from './crops/cycle'
import {blow,plotLean,plotSway} from './crops/sway'
import {boardOffset} from './plot-grid'
import type {SunView} from './sun-view'

export const slot=(world,k,i)=>(world.facilities[k]||world.stations[k])[i]
// Placement previews and placed lines must show the same batch on their lamps.
export function tickLine(model:ReturnType<typeof lineModel>,time:number,clock:number,facility?:LineFacility){
 const batch=facility?.batch
 const progress=batch?(clock-batch.start)/Math.max(1,batch.end-batch.start):0
 model.tick(time,progress,!!batch,clock,facility)
}
const product=s=>s?.batch?.id??s?.recipe
// The map leans its fields in the shader. A model on a line card is posed here
// instead: a card notices a new pose, and redraws, by its instance matrices.
// posed tells which of the two applies to the matrices as they are now.
type Model=ReturnType<typeof lineModel>&{key:string,recipe:string|null,p:any,posed:boolean}
const mapSway=new T.Vector4()
const cell=(x:number,z:number)=>Math.floor(x/32)+','+Math.floor(z/32)
// Allow for the mine hoist, raised orchard crowns and rotating parts.
const casterHeight=7

function locate(m:Model,p:any){
 m.p=p
 m.root.position.set(p.x+boardOffset,0,p.z+boardOffset)
 m.root.rotation.y=p.turn*Math.PI/2
}

// Lean in proportion to height above the soil, keeping every root fixed.
function lean(m:Model,time:number,detail:boolean,dirty:boolean){
 const {bed}=m.crop!
 const wind=m.posed&&detail ? plotLean(time,m.p) : 0
 if(dirty||bed.matrix.elements[4]!==wind){
  bed.matrix.elements[4]=wind
  bed.updateMatrixWorld(true)
 }
}

function advance(m:Model,facility:any,time:number,clock:number,detail:boolean,dirty=false){
 tickLine(m,time,clock,facility)
 if(!m.crop)return false
 const changed=m.crop.show(cropPhase(facility,clock),detail)
 lean(m,time,detail,changed||dirty)
 return changed
}

// Material variants that otherwise first appear, and compile, in the middle
// of play: a field changing stage, a mine cart leaving its tunnel, the first
// pond. Buffers.add makes the materials exactly as it does for a real batch.
// The group is never shown, so it is not drawn, picked or cast. It only gives
// Backdrop.prepareOutputs something to compile and keeps the programs alive.
function rehearsal(){
 const buffers=new Buffers(true)
 const sample=(kit:Kit,lamp:T.Vector4|undefined,tags:Record<string,unknown>)=>{
  for(const mesh of kit.build().children as T.InstancedMesh[]){
   Object.assign(mesh.userData,tags)
   buffers.add(mesh,0,lamp)
  }
 }
 const crop=new Kit(),cart=new Kit(),line=new Kit(),work=new T.Vector4()
 crop.box(0,0,0,1,1,1,0xffffff);crop.stud(0,1,0,0xffffff)
 cart.box(0,0,0,1,1,1,0xffffff)
 line.box(0,0,0,1,1,1,0xffffff);line.stud(0,1,0,0xffffff)
 line.water.box(0,0,0,1,1,1,0xffffff);line.water.stud(0,1,0,0xffffff)
 buffers.begin()
 for(const lamp of [undefined,work]){
  sample(crop,lamp,{cropSway:true,cropIncoming:false,cropFade:1})
  sample(crop,lamp,{cropSway:true,cropIncoming:true,cropFade:1})
  sample(cart,lamp,{motionFade:1})
 }
 // Every field has a work lamp.
 sample(crop,work,{cropSway:true})
 // Without a lamp these are the shared kit materials, already in use.
 sample(line,work,{})
 // finish() adds the instance attributes that are part of the program key.
 buffers.finish()
 // Compiling a mesh leaves out its shadow material. List each one as a surface
 // of its own, in the state WebGLShadowMap gives it for a front-sided caster.
 for(const {mesh} of buffers.runs.values()){
  const depth=mesh.customDepthMaterial
  if(!depth)continue
  depth.side=T.BackSide
  depth.alphaTest=(mesh.material as T.Material).alphaTest
  const caster=new T.InstancedMesh(mesh.geometry,depth,0)
  caster.instanceColor=mesh.instanceColor
  buffers.root.add(caster)
 }
 buffers.root.visible=false
 return buffers.root
}

// This is a graphics index only. The simulation owns all lines and their
// payment, timers, batches and progression regardless of camera position.
export class Production {
 models=new Map<string,Model>()
 rigs=new Assembly()
 private crops=new Buffers(true)
 private level=0
 private cropsDirty=false
 // Models packed in the crop batches, in order, and whether gather() ran
 // since. Panning over the same fields leaves both alone.
 private planted:Model[]=[]
 private gathered=false
 constructor(){
  this.rigs.moving.root.add(this.crops.root,rehearsal())
 }
 private bins=new Map<string,any[]>()
 private reserve:Model[]=[]
 // Zooming in retires hundreds of lines and zooming out needs them again.
 // Keep spares up to the most lines ever mapped at once, so a repeated zoom
 // reuses models instead of rebuilding them. The layout bounds this peak.
 private peak=0
 // Cache only a few numbers for offscreen lines. A pooled model may be
 // assigned to a different plot, but its belt/rotor phase belongs to the line.
 private parked=new Map<string,{key:string,phase:ReturnType<Model['phase']>}>()
 private cards=new Map<string,Model>()
 // Models shown in line cards, by line id; the same object as the map's while that line is mapped.
 get cardModels():ReadonlyMap<string,Model>{return this.cards}
 get hasScheduled():boolean{return this.scheduled.length>0}
 private current=new Set<string>()
 private scheduled:Model[]=[]
 private casterOnly=new Map<Model,string>()
 private seededCasters=new Set<Model>()
 index(parcels:any[]){
  this.bins.clear()
  const removed=new Set(this.parked.keys())
  for(const p of parcels){
   removed.delete(p.kind+p.index)
   const key=cell(p.x,p.z)
   if(!this.bins.has(key))this.bins.set(key,[])
   this.bins.get(key)!.push(p)
  }
  for(const id of removed)this.parked.delete(id)
  this.peak=Math.min(this.peak,parcels.length)
  this.trim()
 }
 changed(world:any){
  for(const m of this.models.values())if(product(slot(world,m.p.kind,m.p.index))!==m.recipe)return true
  return false
 }
 private trim(){
  const cap=Math.max(40,this.peak)
  while(this.reserve.length>cap)this.reserve.shift()!.dispose()
 }
 private retire(m:Model){
  this.reserve.push(m)
  this.trim()
 }
 private obtain(kind:string,recipe:string|null):Model{
  const key=kind+'-'+recipe
  const i=this.reserve.findIndex(m=>m.key===key)
  if(i<0)return {...lineModel(kind,recipe),key,recipe,p:null,posed:false}
  return this.reserve.splice(i,1)[0]
 }
 private acquire(id:string,kind:string,recipe:string|null){
  const card=this.cards.get(id)
  if(card&&card.recipe===recipe)return card
  const m=this.obtain(kind,recipe)
  const saved=this.parked.get(id)
  m.reset(saved?.key===m.key?saved.phase:undefined)
  this.parked.delete(id)
  return m
 }
 // A line has one animation state even when it is in the map and two cards.
 // Only the map index participates in picking, placement and map batching.
 cardModel(world:any,kind:string,index:number,plot:any,time:number,clock:number){
  const id=kind+index,facility=slot(world,kind,index)
  const recipe=product(facility)
  const previous=this.cards.get(id)
  if(previous&&previous.recipe!==recipe)this.releaseCard(id)
  const mapped=this.models.get(id)
  const m=mapped??this.acquire(id,kind,recipe)
  this.cards.set(id,m)
  if(!mapped&&(previous!==m||(plot?m.p!==plot:!m.p.unplaced))){
   locate(m,plot??{kind,index,x:-boardOffset,z:-boardOffset,turn:0,unplaced:true})
   m.root.updateMatrixWorld(true)
  }
  if(!mapped||!mapped.root.visible){
   m.posed=true
   advance(m,facility,time,clock,this.level>=2)
  }else if(m.crop&&!m.posed){
   // tick() repacks the map's copy before the map is drawn again.
   m.posed=this.cropsDirty=true
   lean(m,time,this.level>=2,false)
  }
  return m
 }
 releaseCard(id:string){
  const m=this.cards.get(id)
  this.cards.delete(id)
  if(!m||m===this.models.get(id))return
  if(!this.models.has(id)&&!m.p.unplaced)this.parked.set(id,{key:m.key,phase:m.phase()})
  m.dispose()
 }
 gather(world:any,edit:any,level:number,cx:number,cz:number,angle:number,elevation:number,view:T.OrthographicCamera,viewSun?:SunView){
  this.level=level
  this.gathered=true
  const cs=Math.cos(angle),sn=Math.sin(angle),up=Math.sin(elevation)
  const w=view.right+8,h=view.top+10
  const r=Math.hypot(w,h/up)+(viewSun?.reach(casterHeight)??0)
  const take=this.current
  take.clear()
  const visible=[]
  // Bins index saved plot centres, while visibility uses board centres.
  const bx=cx-boardOffset,bz=cz-boardOffset
  for(let i=Math.floor((bx-r)/32);i<=(bx+r)/32;i++)for(let j=Math.floor((bz-r)/32);j<=(bz+r)/32;j++){
   const bin=this.bins.get(i+','+j)
   if(!bin)continue
   for(const p of bin){
    const dx=p.x+boardOffset-cx,dz=p.z+boardOffset-cz
    const x=dx*cs-dz*sn,y=-(dx*sn+dz*cs)*up
    const covered=viewSun?.covers(x,y,w,h,casterHeight)??(Math.abs(x)<=w&&Math.abs(y)<=h)
    if(!covered)continue
    if(edit&&edit.kind===p.kind&&edit.index===p.index)continue
    visible.push(p);take.add(p.kind+p.index)
   }
  }
  for(const [id,m] of this.models){
   const state=slot(world,m.p.kind,m.p.index)
   if(state&&product(state)===m.recipe){
    if(take.has(id))continue
    if(!this.cards.has(id))this.parked.set(id,{key:m.key,phase:m.phase()})
   }
   if(this.cards.get(id)!==m)this.retire(m)
   this.models.delete(id)
  }
  this.rigs.begin()
  for(const p of visible){
   const id=p.kind+p.index
   let m=this.models.get(id)
   if(!m){
    m=this.acquire(id,p.kind,product(slot(world,p.kind,p.index)))
    this.models.set(id,m)
   }
   locate(m,p)
   this.rigs.add(m.root,level)
  }
  this.peak=Math.max(this.peak,this.models.size)
  this.rigs.finish()
 }
 select(cx:number,cz:number,angle:number,elevation:number,c:T.OrthographicCamera,viewSun?:SunView){
  const cs=Math.cos(angle),sn=Math.sin(angle),up=Math.sin(elevation)
  this.scheduled.length=0
  this.casterOnly.clear()
  this.seededCasters.clear()
  let crops=0,same=!this.gathered
  this.gathered=false
  for(const [id,m] of this.models){
   const dx=m.root.position.x-cx,dz=m.root.position.z-cz
   const x=dx*cs-dz*sn,y=2-(dx*sn+dz*cs)*up
   const onScreen=Math.abs(x)<=c.right+6&&Math.abs(y)<=c.top+7
   const visible=onScreen||(viewSun?.covers(x,y,c.right+6,c.top+7,casterHeight)??false)
   m.root.visible=visible
   if(visible){
    this.scheduled.push(m)
    if(!onScreen)this.casterOnly.set(m,id)
    if(m.crop){
     if(this.planted[crops]!==m){this.planted[crops]=m;same=false}
     crops++
    }
   }
  }
  if(this.planted.length!==crops){this.planted.length=crops;same=false}
  // Same fields, order and detail: every entry and bed transform still holds.
  // A new stage and a fade are found by tick() on their own, and the wind
  // blows in the shader.
  if(!same)this.cropsDirty=true
 }
 tick(world:any,time:number,clock:number,night:number,castShadow=true):boolean{
  lightLines(night)
  lightProgress(night,time)
  blow(time,this.level>=2)
  for(const m of this.scheduled){
   const offscreenId=this.casterOnly.get(m)
   if(offscreenId!==undefined&&!castShadow&&this.seededCasters.has(m)&&!this.cards.has(offscreenId))continue
   if(offscreenId!==undefined)this.seededCasters.add(m)
   const facility=slot(world,m.p.kind,m.p.index)
   const posed=this.cards.size>0&&this.cards.get(m.p.kind+m.p.index)===m
   if(m.posed!==posed){m.posed=posed;if(m.crop)this.cropsDirty=true}
   if(advance(m,facility,time,clock,this.level>=2,this.cropsDirty))this.cropsDirty=true
  }
  if(this.cropsDirty){
   this.crops.begin()
   for(const m of this.scheduled)if(m.crop){
    const lamp=lampCenter(m.root)
    const sway=m.posed?undefined:plotSway(m.root,m.crop.bed,m.p,mapSway)
    for(const mesh of m.crop.bed.children[0].children){
     this.crops.add(mesh as T.InstancedMesh,this.level,lamp,undefined,sway)
    }
   }
   this.crops.finish()
   this.cropsDirty=false
  }
  this.crops.update()
  this.rigs.animate()
  return this.scheduled.length>0
 }
}
