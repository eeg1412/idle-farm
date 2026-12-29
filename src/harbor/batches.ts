import * as T from 'three'
import {IconPages,isSignIcon,type ProductIcon} from './icons'
import {variant} from './bricks'
import {illuminate,lampCenter,receivesLamp} from './line-light'
import {prepareInstanceFade} from './crops/fade'
import {prepareSway,swayLean} from './crops/sway'

// slot is where the arrays hold this entry, size instances long, or -1 if they
// hold nothing of it. to is its place in the update under way, -1 if hidden.
type Part={
 source:T.InstancedMesh,slot:number,size:number,to:number,pass:number
 last?:T.Matrix4,fade?:number,lamp?:T.Vector4,sway?:T.Vector4,placement?:T.Matrix4
}
type Run={
 mesh:T.InstancedMesh,parts:Part[],used:number,length:number
 // The entries by source, from the last finish(). Outdated while regrouped.
 known:Map<T.InstancedMesh,Part>,regrouped:boolean
 base?:T.BufferGeometry,fade:boolean,lit:boolean,swaying:boolean
 opacity?:T.InstancedBufferAttribute,lights?:T.InstancedBufferAttribute,sways?:T.InstancedBufferAttribute
}
const still=new T.Vector4()
const rising:Part[]=[]
const placed=new T.Matrix4()
const sphereWorld=new T.Matrix4(),sphereCenter=new T.Vector3()
function shown(node:T.Object3D){
 for(let at:T.Object3D|null=node;at;at=at.parent)if(!at.visible)return false
 return true
}
export function materialWritesDepth(material:T.Material|T.Material[]|undefined):boolean{
 if(!material)return false
 return Array.isArray(material)?material.some(m=>m.visible&&m.depthWrite):material.visible&&material.depthWrite
}

// Same doubles, in the same order, as Matrix4.multiplyMatrices followed by
// setMatrixAt. Every rig, plot and brick is affine: the last row is always
// 0,0,0,1. The translation times zero only settles the sign of a zero sum.
function place(world:T.Matrix4,from:ArrayLike<number>,count:number,to:Float32Array,at:number){
 const e=world.elements
 const xx=e[0],xy=e[1],xz=e[2],yx=e[4],yy=e[5],yz=e[6],zx=e[8],zy=e[9],zz=e[10]
 const tx=e[12],ty=e[13],tz=e[14],ox=tx*0,oy=ty*0,oz=tz*0
 for(let i=0,end=count*16;i<end;i+=16,at+=16){
  for(let c=0;c<12;c+=4){
   const x=from[i+c],y=from[i+c+1],z=from[i+c+2]
   to[at+c]=xx*x+yx*y+zx*z+ox
   to[at+c+1]=xy*x+yy*y+zy*z+oy
   to[at+c+2]=xz*x+yz*y+zz*z+oz
   to[at+c+3]=0
  }
  const x=from[i+12],y=from[i+13],z=from[i+14]
  to[at+12]=xx*x+yx*y+zx*z+tx
  to[at+13]=xy*x+yy*y+zy*z+ty
  to[at+14]=xz*x+yz*y+zz*z+tz
  to[at+15]=1
 }
}

// Move a finished entry within the arrays. The bytes are those a fresh write
// of the same source, lamp and world matrix would produce.
function shift({mesh,opacity,lights,sways}:Run,part:Part){
 const {slot:from,to,size}=part,end=from+size
 ;(mesh.instanceMatrix.array as Float32Array).copyWithin(to*16,from*16,end*16)
 ;(mesh.instanceColor!.array as Float32Array).copyWithin(to*3,from*3,end*3)
 if(lights)(lights.array as Float32Array).copyWithin(to*4,from*4,end*4)
 if(sways)(sways.array as Float32Array).copyWithin(to*4,from*4,end*4)
 if(opacity)(opacity.array as Float32Array).copyWithin(to,from,end)
 part.slot=to
}

// The run a source belongs to. A gather asks again for every visible part,
// so keep the answer until one of the values it was built from changes.
type Label={
 shape:T.BufferGeometry,level:number,material:T.Material|T.Material[],cast:boolean,order:number
 lit:boolean,fading:boolean,movingFade:boolean,incoming:boolean,swaying:boolean
 geometry:T.BufferGeometry,key:string
}
const labels=new WeakMap<T.InstancedMesh,Label>()
function label(source:T.InstancedMesh,level:number,lamp?:T.Vector4):Label{
 const {geometry:shape,material,castShadow:cast,renderOrder:order,userData}=source
 const movingFade=typeof userData.motionFade==='number'
 const fading=movingFade||typeof userData.cropFade==='number'
 const incoming=!movingFade&&userData.cropIncoming===true
 const swaying=userData.cropSway===true
 const lit=!!lamp&&receivesLamp(material as T.Material)
 const last=labels.get(source)
 if(last&&last.shape===shape&&last.level===level&&last.material===material&&last.cast===cast&&last.order===order&&
   last.lit===lit&&last.fading===fading&&last.movingFade===movingFade&&last.incoming===incoming&&
   last.swaying===swaying)return last
 const geometry=variant(shape,level)
 const key=(lit?'lit-':'')+(swaying?'sway-':'')+geometry.id+'-'+(material as any).id+'-'+Number(cast)
   +':'+order+(movingFade?'-cart':incoming?'-grow':fading?'-fade':'')
 const next={shape,level,material,cast,order,lit,fading,movingFade,incoming,swaying,geometry,key}
 labels.set(source,next)
 return next
}
const written=new Set<T.InstancedBufferAttribute>()

// The individual rigs stay available for ray selection and the original
// recipe animation functions. Only the consolidated arrays reach WebGL.
export class Buffers{
 root=new T.Group()
 runs=new Map<string,Run>()
 private animated:boolean
 private pass=0
 constructor(animated:boolean){
  this.animated=animated
  this.root.userData.harborBuffers=this
 }
 begin(){
  // Entries wait for finish(): a source that is added again keeps its slot,
  // and update() moves what the arrays already hold to its new place.
  this.pass++
  for(const run of this.runs.values()){run.length=0;run.used=0}
 }
 // sway only applies to sources tagged cropSway. Without it they stand still.
 add(source:T.InstancedMesh,level:number,lamp?:T.Vector4,placement?:T.Matrix4,sway=still){
  const {geometry,key,lit,fading,movingFade,incoming,swaying}=label(source,level,lamp)
  let run=this.runs.get(key)
  if(!run){
    const mesh=new T.InstancedMesh(geometry,source.material,Math.max(16,source.count))
    mesh.renderOrder=source.renderOrder
    mesh.castShadow=source.castShadow
    // The material id already separates self-lit lenses from ordinary bricks.
    mesh.receiveShadow=(source.material as T.Material).userData.receiveShadow!==false
    mesh.frustumCulled=false
    this.root.add(mesh)
    if(fading)prepareInstanceFade(mesh,movingFade,incoming)
    if(incoming)mesh.renderOrder++
    if((lit||swaying)&&!fading){
     const shared=source.material as T.Material
     mesh.material=shared.clone()
     mesh.material.onBeforeCompile=shared.onBeforeCompile
    }
    // Fades already own a material. Chain the shader hooks so that
    // changing opacity never drops the work light on a cart or a plant.
    if(lit)illuminate(mesh.material as T.Material)
    if(swaying)prepareSway(mesh)
    run={mesh,parts:[],used:0,length:0,known:new Map(),regrouped:false,
     base:fading||lit||swaying?geometry:undefined,lit,fade:fading,swaying}
    this.runs.set(key,run)
  }
  let part:Part|undefined=run.parts[run.used]
  if(!part||part.source!==source||part.pass===this.pass){
   // Something before it came, went or changed places. A placed template
   // appears many times, so its entries are only matched by position.
   const known=placement?undefined:run.known.get(source)
   part=known&&known.pass!==this.pass?known:{source,slot:-1,size:0,to:-1,pass:0}
   run.parts[run.used]=part
   run.regrouped=true
  }
  part.pass=this.pass
  part.placement=placement
  // The rig reuses one lamp vector. Compare against a private copy, or a
  // recycled rig would move its lamp without this entry noticing.
  if(!lit)part.lamp=undefined
  else if(!part.lamp){part.lamp=lamp!.clone();part.slot=-1}
  else if(!part.lamp.equals(lamp!)){part.lamp.copy(lamp!);part.slot=-1}
  if(!swaying)part.sway=undefined
  else if(!part.sway){part.sway=sway.clone();part.slot=-1}
  else if(!part.sway.equals(sway)){part.sway.copy(sway);part.slot=-1}
  run.used++
  run.length+=source.count
 }
 // Frees every run, empty ones included. For owners that drop these buffers;
 // finish() alone keeps empty runs so their programs survive a zoom.
 release(){
  for(const run of this.runs.values()){
   if(run.base){
    if(run.opacity||run.lights||run.sways)run.mesh.geometry.dispose()
    const material=run.mesh.material as T.Material
    material.dispose()
    run.mesh.customDepthMaterial?.dispose()
   }
   run.mesh.removeFromParent();run.mesh.dispose()
  }
  this.runs.clear()
 }
 finish(){
  for(const run of this.runs.values()){
   // Drop the leftovers here, so retired models can be collected.
   if(run.parts.length!==run.used){run.parts.length=run.used;run.regrouped=true}
   if(run.regrouped){
    run.known.clear()
    for(const part of run.parts)if(!part.placement)run.known.set(part.source,part)
    run.regrouped=false
   }
   if(!run.length){
    // Disposing a private material deletes its program, and zooming back
    // would compile it again. Keep the run idle under its key instead.
    run.mesh.count=0;run.mesh.visible=false
    continue
   }
   if(run.mesh.instanceMatrix.count<run.length){
    const prev=run.mesh
    const mesh=new T.InstancedMesh(prev.geometry,prev.material,2**Math.ceil(Math.log2(run.length)))
    mesh.castShadow=prev.castShadow;mesh.receiveShadow=prev.receiveShadow;mesh.frustumCulled=false
    mesh.customDepthMaterial=prev.customDepthMaterial
    mesh.renderOrder=prev.renderOrder
    prev.removeFromParent();prev.dispose()
    this.root.add(mesh);run.mesh=mesh
   }
   const m=run.mesh
   if(!m.instanceColor){
    // Fresh attributes hold nothing yet. Every entry has to be written.
    for(const part of run.parts)part.slot=-1
    if(run.base){
     // Private attributes belong to the run, never to shared brick geometry.
     if(run.opacity||run.lights||run.sways)m.geometry.dispose()
     m.geometry=new T.BufferGeometry().copy(run.base)
     if(run.fade){
      run.opacity=new T.InstancedBufferAttribute(new Float32Array(m.instanceMatrix.count),1)
      run.opacity.setUsage(T.DynamicDrawUsage)
      m.geometry.setAttribute('cropOpacity',run.opacity)
     }
     if(run.lit){
      run.lights=new T.InstancedBufferAttribute(new Float32Array(m.instanceMatrix.count*4),4)
      if(this.animated)run.lights.setUsage(T.DynamicDrawUsage)
      m.geometry.setAttribute('workPosition',run.lights)
     }
     if(run.swaying){
      run.sways=new T.InstancedBufferAttribute(new Float32Array(m.instanceMatrix.count*4),4)
      if(this.animated)run.sways.setUsage(T.DynamicDrawUsage)
      m.geometry.setAttribute('cropSway',run.sways)
     }
    }
    m.instanceColor=new T.InstancedBufferAttribute(new Float32Array(m.instanceMatrix.count*3),3)
    if(this.animated){
     m.instanceMatrix.setUsage(T.DynamicDrawUsage)
     m.instanceColor.setUsage(T.DynamicDrawUsage)
    }
   }
  }
  if(!this.animated)this.update()
 }
 update(){
  for(const run of this.runs.values()){
   const {mesh,parts,opacity,lights,sways}=run
   const colors=mesh.instanceColor!
   let count=0,held=0,packed=Infinity,packedEnd=0,fadeChanged=false
   // Entries that keep their relative order can move in place without
   // overwriting one another: those moving down first to last, those moving
   // up last to first. Only then may a new entry use the space they left.
   // An entry that fell behind another one is written like a new one.
   for(const part of parts){
    const {source}=part
    if(this.animated&&!shown(source)){part.slot=part.to=-1;continue}
    const to=part.to=count
    count+=source.count
    if(part.slot>=0){
     if(part.slot<held||part.size!==source.count)part.slot=-1
     else held=part.slot+part.size
    }
    if(part.slot===to)continue
    packed=Math.min(packed,to);packedEnd=count
    if(part.slot>to)shift(run,part)
    else if(part.slot>=0)rising.push(part)
   }
   for(let i=rising.length;i--;)shift(run,rising[i])
   rising.length=0
   let first=packed,end=packedEnd
   for(const part of parts){
    const {source,to}=part
    if(to<0)continue
    const fresh=part.slot<0,next=to+source.count
    // Fades advance even when the geometry and camera are still.
    const fade=opacity&&(source.userData.motionFade??source.userData.cropFade)
    if(opacity&&(fresh||part.fade!==fade)){
     opacity.array.fill(fade,to,next)
     part.fade=fade
     fadeChanged=true
    }
    // A static template may appear on many plots without cloning its meshes.
    const world=part.placement?placed.multiplyMatrices(part.placement,source.matrixWorld):source.matrixWorld
    // Pack color and transform from the SAME visible sequence, including
    // the first frame after culling, resizing or recycling a machine.
    if(fresh){
     colors.array.set(source.instanceColor!.array,to*3)
     // The bulb is fixed to the plot, even when this part turns or moves.
     if(lights)for(let i=to;i<next;i++)part.lamp!.toArray(lights.array,i*4)
     if(sways)for(let i=to;i<next;i++)part.sway!.toArray(sways.array,i*4)
     part.slot=to
     part.size=source.count
    }else if(part.last?.equals(world))continue
    ;(part.last??=new T.Matrix4()).copy(world)
    first=Math.min(first,to);end=Math.max(end,next)
    place(world,source.instanceMatrix.array,source.count,mesh.instanceMatrix.array as Float32Array,to*16)
   }
   mesh.count=count
   mesh.visible=count>0
   if(opacity&&(fadeChanged||packedEnd))opacity.needsUpdate=true
   if(!end)continue
   // A repack publishes the same span of every array: all entries that are
   // new or have moved. In between, update just the moving span. Three merges
   // and clears queued ranges AFTER upload, so even a deferred draw cannot
   // lose an earlier move.
   if(packedEnd){
    const span=packedEnd-packed
    colors.addUpdateRange(packed*3,span*3)
    colors.needsUpdate=true
    for(const plot of [lights,sways])if(plot){
     plot.addUpdateRange(packed*4,span*4)
     plot.needsUpdate=true
    }
   }
   mesh.instanceMatrix.addUpdateRange(first*16,(end-first)*16)
   mesh.instanceMatrix.needsUpdate=true
  }
 }
 intersectsDepth(testSphere:(center:T.Vector3,radius:number)=>boolean):boolean{
  // A depth mask is a sibling sharing the run's matrices. Collect everything
  // that writes depth once instead of searching all siblings for every run.
  written.clear()
  for(const child of this.root.children){
   const {instanceMatrix,count,material}=child as T.InstancedMesh
   if(instanceMatrix&&child.visible&&count!==0&&materialWritesDepth(material))written.add(instanceMatrix)
  }
  for(const {mesh,parts} of this.runs.values()){
   if(!mesh.visible||mesh.count===0||!written.has(mesh.instanceMatrix))continue
   for(const part of parts){
    const {source}=part
    if((this.animated?part.slot<0:!shown(source))||source.count===0)continue
    if(!source.boundingSphere)source.computeBoundingSphere()
    const bs=source.boundingSphere
    if(!bs||bs.radius<0)continue
    const world=this.animated&&part.last?part.last:
      (part.placement?sphereWorld.multiplyMatrices(part.placement,source.matrixWorld):source.matrixWorld)
    sphereCenter.copy(bs.center).applyMatrix4(world)
    let radius=bs.radius*world.getMaxScaleOnAxis()
    // The shader leans the plants. Cover the whole swing around this pose.
    if(part.sway)radius+=swayLean*(Math.abs(sphereCenter.y-part.sway.w)+radius)
    if(testSphere(sphereCenter,radius))return true
   }
  }
  return false
 }
}

type Badge={original:ProductIcon,copy:ProductIcon}
export class Assembly {
 fixed=new Buffers(false)
 moving=new Buffers(true)
 private actors:T.Group[]=[]
 private badges:Badge[]=[]
 private contacts=new T.Group()
 private used=0
 private pages=new IconPages(this.moving.root)
 private grouped:ProductIcon[]=[]
 constructor(){this.fixed.root.add(this.contacts)}
 begin(){
  this.fixed.begin();this.moving.begin()
  this.actors.length=0;this.used=0;this.grouped.length=0
  this.contacts.clear()
 }
 add(root:T.Group,level:number,facade=false){
  root.updateMatrixWorld(true)
  this.actors.push(root)
  const lamp=lampCenter(root)
  const scan=(node:T.Object3D,animated:boolean)=>{
   // Crops change shape during a batch without invalidating the terrain.
   if(node.userData.crop)return
   if(node instanceof T.InstancedMesh){
     const small=!facade&&node.count>30&&level===2
     // A static camera reuses the opaque backdrop. Reflective bricks need
     // a live draw above that depth buffer, even when their matrices are still.
     ;(animated||node.userData.water?this.moving:this.fixed).add(node,small?1:level,lamp)
   }else if(node instanceof T.Sprite||isSignIcon(node)){
     // Sign textures may finish loading after the backdrop has been cached.
     // Keep their true plane transform in both the atlas and close-up passes.
     if(level<3){this.grouped.push(node);return}
     const slot=this.used++
     let pair=this.badges[slot]
     if(!pair||pair.copy.type!==node.type){
      pair?.copy.removeFromParent()
      const copy=node instanceof T.Sprite?new T.Sprite(node.material):new T.Mesh(node.geometry,node.material)
      copy.name=node.name
      copy.matrixAutoUpdate=false
      this.moving.root.add(copy)
      pair=this.badges[slot]={original:node,copy}
     }
     pair.original=node;pair.copy.material=node.material
     if(node instanceof T.Sprite&&pair.copy instanceof T.Sprite)pair.copy.center.copy(node.center)
   }else if(node instanceof T.Mesh){
     const contact=new T.Mesh(node.geometry,node.material)
     contact.matrixAutoUpdate=false;contact.matrix.copy(node.matrixWorld)
     this.contacts.add(contact)
   }
   for(const child of node.children)scan(child,animated||!!child.userData.motion)
  }
  scan(root,false)
 }
 finish(){
  this.fixed.finish();this.moving.finish()
  while(this.badges.length>this.used)this.badges.pop()!.copy.removeFromParent()
 }
 animate(){
  for(const root of this.actors){
   if(!root.visible)continue
   for(const child of root.children)if(child.userData.motion||child instanceof T.Sprite)child.updateMatrixWorld(true)
  }
  this.moving.update()
  this.pages.begin()
  for(const icon of this.grouped)if(shown(icon))this.pages.add(icon)
  this.pages.finish()
  for(const {original,copy} of this.badges){
   copy.visible=shown(original)
   copy.material=original.material
   copy.matrix.copy(original.matrixWorld)
   copy.matrixWorldNeedsUpdate=true
  }
 }
}
