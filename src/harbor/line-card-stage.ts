import * as T from 'three'
import {Assembly,Buffers} from './batches'
import {isSignIcon} from './icons'
import {lampCenter} from './line-light'
import {withDirectLamps} from './lamp-halo'
import {bakeLampShadows} from './lamp-shadows'
import {watchLiveSunReceivers} from './sun-response'
import {waterUniforms} from './water'
import type {Harbor} from './scene'

type Model=ReturnType<Harbor['production']['cardModel']>

// Keep the actual rig in Production. Only the draw buffers belong to the card.
// Level 3 uses the original icon textures and never allocates an icon page.
export class CardRig {
 readonly root=new T.Group()
 private assembly=new Assembly()
 private crops=new Buffers(true)
 private bed?:T.Object3D
 private packed=''
 private elevation=NaN
 private bounds=new T.Box3()
 private extent=0
 // Share of the square card height the fitted model covers, with the same 9% margin as the fit.
 fill=1
 private center=new T.Vector3()
 private water=false
 private lighting=-1
 private direction=new T.Vector3()
 private shadow?:T.DirectionalLightShadow
 invalid=true
 model?:Model
 constructor(){
  this.root.add(this.assembly.fixed.root,this.assembly.moving.root,this.crops.root)
  watchLiveSunReceivers(this.root)
 }
 dispose(){
  this.root.removeFromParent()
  this.assembly.begin();this.assembly.finish()
  this.crops.begin();this.crops.finish()
  // finish() keeps empty runs idle for reuse; a dropped card frees them.
  this.assembly.fixed.release();this.assembly.moving.release();this.crops.release()
  this.shadow?.dispose()
 }
 // Buffers updates the versions on transform, colour and fade changes.
 // Count may drop to zero without an upload. Badge textures may also arrive
 // after a machine has stopped, independently of its current batch.
 private changed(buffers:Buffers){
  let draw=false,cast=false
  for(const {mesh,opacity} of buffers.runs.values()){
   const state=mesh.userData
   if(state.count===mesh.count&&state.matrix===mesh.instanceMatrix.version&&
      state.colors===mesh.instanceColor!.version&&state.fade===opacity?.version)continue
   state.count=mesh.count
   state.matrix=mesh.instanceMatrix.version
   state.colors=mesh.instanceColor!.version
   state.fade=opacity?.version
   draw=true
   if(mesh.castShadow)cast=true
  }
  return {draw,cast}
 }
 private badgesChanged(){
  let draw=false
  for(const icon of this.assembly.moving.root.children){
   if(!(icon instanceof T.Sprite)&&!isSignIcon(icon))continue
   const state=icon.userData,mat=icon.material
   if(state.visible===icon.visible&&(!icon.visible||(
    state.image===mat.map&&state.version===mat.map?.version&&state.alpha===mat.opacity&&
    state.pose.equals(icon.matrix))))continue
   state.visible=icon.visible
   state.image=mat.map;state.version=mat.map?.version;state.alpha=mat.opacity
   ;(state.pose??=new T.Matrix4()).copy(icon.matrix)
   draw=true
  }
  return draw
 }
 prepare(map:Harbor,camera:T.OrthographicCamera,lighting:number,particles:boolean,direction:T.Vector3){
  const m=this.model!,root=m.root
  const {x,z}=root.position
  const key=[root.id,x,z,root.rotation.y].join('/')
  const repack=this.packed!==key
  const bed=m.crop?.bed.children[0]
  const changed=bed!==this.bed
  const visible=root.visible
  try {
   // A rig inside the map's padded bounds may be culled in the main view.
   // Restore that flag before Three renders anything, including shadows.
   root.visible=true
   if(repack){
    this.assembly.begin();this.assembly.add(root,3);this.assembly.finish()
    this.packed=key
    this.water=false
    root.traverse(node=>{if(node.userData.water)this.water=true})
   }
   if(repack||changed){
    this.crops.begin()
    const lamp=lampCenter(root)
    if(bed)for(const mesh of bed.children)this.crops.add(mesh as T.InstancedMesh,3,lamp)
    this.crops.finish()
    this.bed=bed
   }
   this.crops.update()
   this.assembly.animate()
  } finally {
   root.visible=visible
  }
  const refit=repack||this.elevation!==map.elevation
  const moving=this.changed(this.assembly.moving),crops=this.changed(this.crops)
  const badges=this.badgesChanged()
  const source=map.light.shadow
  const shadow=this.shadow??=source.clone()
  shadow.mapSize.setScalar(Math.min(256,source.mapSize.x))
  const pitch=source.camera.right*shadow.mapSize.x/source.mapSize.x
  // Keep drawing the production animation at night. Its dormant sun map
  // only needs initialization, then a fresh cast as daylight returns.
  const recast=this.invalid||!shadow.map||source.intensity>0&&(
   shadow.intensity===0||refit||changed||crops.cast||moving.cast||
   !shadow.camera.up.equals(source.camera.up)||shadow.camera.near!==source.camera.near||shadow.camera.far!==source.camera.far||
   !this.direction.equals(direction)||shadow.camera.right!==Math.max(2*this.extent,pitch))
  if(!recast&&!refit&&!changed&&!moving.draw&&!crops.draw&&!badges&&!particles&&!this.water&&lighting===this.lighting&&
     shadow.intensity===source.intensity)return
  shadow.intensity=source.intensity
  this.lighting=lighting
  this.direction.copy(direction)
  // Keep the live orthographic elevation and boom length. Local +Z is the
  // front of every board. Follow its quarter-turn without rotating the rig,
  // lamps, weather or the map camera. Local X now projects horizontally.
  const eye=map.camera.position
  camera.near=map.camera.near;camera.far=map.camera.far
  camera.position.set(0,eye.y,Math.hypot(eye.x-map.cx,eye.z-map.cz))
   .applyQuaternion(root.quaternion).add(root.position)
  camera.lookAt(root.position)
  camera.updateMatrixWorld(true)
  // Shader quads encode their own dimensions. A harvest must not zoom the
  // camera inward as the foliage fades, so only expand for new growth.
  if(refit||changed){
   if(refit)this.bounds.makeEmpty()
   const local=new T.Matrix4(),box=new T.Box3()
   const measure=(node:T.Object3D)=>{
    if(!(node instanceof T.InstancedMesh)||node.material instanceof T.ShaderMaterial)return
    if(!node.geometry.boundingBox)node.geometry.computeBoundingBox()
    for(let i=0;i<node.count;i++){
     node.getMatrixAt(i,local)
     local.premultiply(node.matrixWorld).premultiply(camera.matrixWorldInverse)
     this.bounds.union(box.copy(node.geometry.boundingBox!).applyMatrix4(local))
    }
   }
   if(refit)root.traverse(measure)
   else bed?.traverse(measure)
   this.elevation=map.elevation
   this.bounds.getCenter(this.center)
   const size=this.bounds.getSize(new T.Vector3())
   this.extent=.5*1.09*Math.max(size.x,size.y)
   this.fill=Math.max(size.x,size.y)>0?Math.min(1,size.y/Math.max(size.x,size.y)):1
  }
  const {center,extent}=this
  camera.left=center.x-extent;camera.right=center.x+extent
  camera.bottom=center.y-extent;camera.top=center.y+extent
  camera.updateProjectionMatrix()
  if(recast){
   const span=Math.max(2*extent,pitch)
   shadow.camera.up.copy(source.camera.up)
   Object.assign(shadow.camera,{left:-span,right:span,bottom:-span,top:span,near:source.camera.near,far:source.camera.far})
   shadow.camera.updateProjectionMatrix()
  }
  return {shadow,recast}
 }
}

// Share geometry, shaders and weather, but give each card its own grid
// centre and leave out the map's taverns.
function particles(map:Harbor,stage:T.Scene,name:string){
 const source=map.fx.root.getObjectByName(name) as T.Mesh<T.InstancedBufferGeometry,T.ShaderMaterial>
 const centre=new T.Vector2()
 const material=map.fx.cardMaterial(name==='harbor-fireflies',centre)
 const mesh=new T.Mesh(source.geometry,material)
 mesh.frustumCulled=false
 stage.add(mesh)
 return {
  get active(){return source.visible},
  aim(x:number,z:number){centre.set(x,z);mesh.visible=source.visible},
  dispose(){material.dispose()}
 }
}

export function cardStage(map:Harbor){
 const stage=new T.Scene(),camera=new T.OrthographicCamera()
 const sun=map.light.clone(),sky=map.sky.clone(),rim=map.rim.clone()
 const rain=particles(map,stage,'harbor-rain'),flies=particles(map,stage,'harbor-fireflies')
 const clear=new T.Color(),direction=new T.Vector3()
 let lighting=0,night=-1,particlesVisible=false
 stage.add(sun,sun.target,sky,rim,rim.target)
 // drawn[row] is set to serial for every row whose pixels this call replaced, including the rows
 // finished before a later one throws.
 function render(target:T.WebGLRenderTarget,tiles:(CardRig|undefined)[],drawn:number[],serial:number){
  // The map may have replaced its renderer since this stage was built.
  const r=map.renderer
  const previous=r.getRenderTarget(),auto=r.autoClear,alpha=r.getClearAlpha()
  const shadowUpdate=r.shadowMap.needsUpdate
  r.getClearColor(clear)
  const visible=rain.active||flies.active
  if(visible!==particlesVisible||night!==map.night||stage.environment!==map.scene.environment||
     stage.environmentIntensity!==map.scene.environmentIntensity||
     !stage.environmentRotation.equals(map.scene.environmentRotation)||
     !sky.color.equals(map.sky.color)||!sky.groundColor.equals(map.sky.groundColor)||sky.intensity!==map.sky.intensity||
     !sun.color.equals(map.light.color)||sun.intensity!==map.light.intensity||
     !rim.color.equals(map.rim.color)||rim.intensity!==map.rim.intensity)lighting++
  particlesVisible=visible;night=map.night
  stage.environment=map.scene.environment
  stage.environmentIntensity=map.scene.environmentIntensity
  stage.environmentRotation.copy(map.scene.environmentRotation)
  sky.color.copy(map.sky.color);sky.groundColor.copy(map.sky.groundColor);sky.intensity=map.sky.intensity
  sun.color.copy(map.light.color);sun.intensity=map.light.intensity
  rim.color.copy(map.rim.color);rim.intensity=map.rim.intensity
  direction.subVectors(map.light.position,map.light.target.position)
  let drew=false
  const mapDistant=waterUniforms.distant.value
  try {
   // The board always uses the close-up model regardless of map zoom.
   waterUniforms.distant.value=false
   bakeLampShadows(r)
   r.autoClear=true
   r.setClearColor(0,0)
   withDirectLamps(()=>{
    const size=target.width
    for(let i=0;i<tiles.length;i++){
     const rig=tiles[i]
     if(!rig?.model)continue
     const pose=rig.prepare(map,camera,lighting,visible,direction)
     if(!pose)continue
     const {x,z}=rig.model.root.position
     rain.aim(x,z);flies.aim(x,z)
     sun.target.position.set(x,0,z)
     sun.position.copy(direction).add(sun.target.position)
     // Keep depth for this board only. A progress light, water glint or
     // raindrop doesn't require another pass over the same shadow casters.
     sun.shadow=pose.shadow
     target.viewport.set(0,i*size,size,size)
     target.scissor.copy(target.viewport)
     r.setRenderTarget(target)
     r.shadowMap.needsUpdate=pose.recast
     stage.add(rig.root)
     try {
      r.render(stage,camera)
      // Same shadow-caster upload stamp correction as Backdrop.renderPass.
      if(r.shadowMap.enabled&&(r.shadowMap.autoUpdate||pose.recast)&&T.REVISION==='180')r.info.render.frame++
      rig.invalid=false
      drawn[i]=serial
      drew=true
     } finally {
      stage.remove(rig.root)
     }
    }
   })
  } finally {
   waterUniforms.distant.value=mapDistant
   r.setRenderTarget(previous)
   r.setClearColor(clear,alpha)
   r.autoClear=auto
   r.shadowMap.needsUpdate=shadowUpdate
  }
  return drew
 }
 return {render,dispose(){
  rain.dispose();flies.dispose()
  stage.clear()
 }}
}
