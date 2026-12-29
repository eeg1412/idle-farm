import * as T from 'three'
import {materialWritesDepth,type Buffers} from './batches'
import {haloBackdrop} from './lamp-halo'
import {LocalLightPass,type LocalEmitter} from './local-light-pass'
import {captureSunResponse,prepareSunReceivers,prepareDirectSunReceivers,releaseSunReceivers,watchLiveSunReceivers} from './sun-response'
import {SunShadow,pixelShift,type ShadowMotion,type StaticShadow} from './sun-shadow'
import {composite,seedShadow,vertexShader} from './backdrop-shaders'
import {everyJob,visibleJobs,type GpuProgram,type ProgramJob} from './program-warmup.ts'

const worldCenter=new T.Vector3(),worldBox=new T.Box3()
let activePass:LocalLightPass|null=null
const testLampSphere=(center:T.Vector3,radius:number)=>activePass!.occludesSphere(center,radius)

// Only a depth writer inside an active lamp's light/occlusion capsule can
// change the receiving or shadowing geometry. Transparent colour is drawn
// before the lamp gain on both paths.
function writesDepthNearLamps(node:T.Object3D,pass:LocalLightPass):boolean {
 if(!node.visible)return false
 const buffers=node.userData?.harborBuffers as Buffers|undefined
 if(buffers){
  activePass=pass
  try{
   return buffers.intersectsDepth(testLampSphere)
  }finally{
   activePass=null
  }
 }
 if((node as T.Mesh).isMesh&&(node as T.InstancedMesh).count!==0&&materialWritesDepth((node as T.Mesh).material)){
  if(node instanceof T.InstancedMesh){
   if(!node.boundingSphere||node.instanceMatrix.usage===T.DynamicDrawUsage)node.computeBoundingSphere()
   const bs=node.boundingSphere
   if(bs&&bs.radius>=0){
    worldCenter.copy(bs.center).applyMatrix4(node.matrixWorld)
    if(pass.occludesSphere(worldCenter,bs.radius*node.matrixWorld.getMaxScaleOnAxis()))return true
   }
  }else if(node instanceof T.SkinnedMesh){
   if(!node.boundingSphere&&!node.geometry.boundingSphere)node.geometry.computeBoundingSphere()
   const bs=node.boundingSphere??node.geometry.boundingSphere
   if(bs&&bs.radius>=0){
    worldCenter.copy(bs.center).applyMatrix4(node.matrixWorld)
    if(pass.occludesSphere(worldCenter,bs.radius*node.matrixWorld.getMaxScaleOnAxis()+1))return true
   }
  }else{
   const mesh=node as T.Mesh
   if(!mesh.geometry.boundingBox)mesh.geometry.computeBoundingBox()
   const bb=mesh.geometry.boundingBox
   if(bb&&!bb.isEmpty()){
    worldBox.copy(bb).applyMatrix4(mesh.matrixWorld)
    if(pass.occludesBox(worldBox))return true
   }
  }
 }
 for(const child of node.children)if(writesDepthNearLamps(child,pass))return true
 return false
}

function lightChanged(value:number,last:number,tolerance:number){
 return Math.abs(value-last)>tolerance||((value===0||value===1)&&value!==last)
}

export class Backdrop {
 private localLights=new LocalLightPass()
 private target?:T.WebGLRenderTarget
 private camera=new T.OrthographicCamera()
 private aligned=new T.OrthographicCamera()
 private axis=new T.Vector3()
 private textureW=0
 private textureH=0
 private padX=0
 private padY=0
 private readonly sun:SunShadow
 private receiversDirty=true
 get sunStrength(){return this.sun.strength}
 // The full scene path is in use because the driver rejected the cache.
 get direct(){return this.disabled}
 get cache(){return this.target}
 private uniforms={
  colorMap:{value:null as T.Texture|null},depthMap:{value:null as T.Texture|null},
  shadeMap:{value:null as T.Texture|null},combined:{value:null as T.Texture|null},
  rect:{value:new T.Vector4()},toSun:{value:new T.Matrix4()},
  cacheSpan:{value:new T.Vector3()},
  depthOffset:{value:0},sunlit:{value:false},sunRain:{value:0}
 }
 private layer=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
  vertexShader,fragmentShader:composite,uniforms:this.uniforms,shadowSide:T.FrontSide
 }))
 private delta=new T.Vector3()
 private rotation=new T.Quaternion()
 private night=-1
 private rain=-1
 private goldenHour=-1
 private evening=-1
 private clean=false
 // How the next colour pass gets its static shadow. Only prepare() asks for
 // less than a redraw, and any invalidation up to draw() takes that back.
 private shadow:StaticShadow='redraw'
 // Set while draw() shows the old cache and casts the next static shadow.
 staging=false
 // Camera position that the cache was prepared for.
 private viewed=new T.Vector3()
 private disabled=false
 private cropped=false
 private lastZoom=0
 private lastAngle=0
 private staticRoot=new T.Group()
 private dynamicRoot=new T.Group()
 private r:T.WebGLRenderer
 // Multisample the cache only when the map's graphics tier uses antialiasing.
 // The map's default framebuffer stays antialiased in every tier. Set by Harbor;
 // after a change, resample() reallocates the cache with the new sample count.
 multisample=true
 private scene:T.Scene
 private light:T.DirectionalLight
 constructor(r:T.WebGLRenderer,scene:T.Scene,light:T.DirectionalLight){
  this.r=r
  this.scene=scene
  this.light=light
  this.sun=new SunShadow(light)
  Object.assign(this.uniforms,this.sun.uniforms)
  this.watchShaders(r)
  watchLiveSunReceivers(this.dynamicRoot)
  this.layer.frustumCulled=false
  this.layer.renderOrder=-10000
  this.layer.castShadow=true
  this.layer.raycast=()=>{}
  this.layer.customDepthMaterial=new T.ShaderMaterial({
   uniforms:{sunMap:{value:null}},vertexShader,fragmentShader:seedShadow
  })
  this.layer.onBeforeRender=()=>{
   this.uniforms.combined.value=light.shadow.map?.texture??this.sun.baked.map?.texture??null
  }
  scene.add(this.staticRoot,this.dynamicRoot,this.layer)
 }
 // Some mobile drivers expose multisampled attachments but reject the
 // depth-compositing program. Keep a full scene path for those devices.
 private watchShaders(r:T.WebGLRenderer){
  const previous=r.debug.onShaderError
  r.debug.onShaderError=(gl,program,vs,fs)=>{
   const source=gl.getShaderSource(fs)??''
   if(source.includes('uniform mat4 toSun;')||source.includes('vec4 packedZ=')||source.includes('out highp vec4 harborShade;')){
    this.disabled=true
   }
   if(previous)previous(gl,program,vs,fs)
   else console.error(gl.getProgramInfoLog(program),gl.getShaderInfoLog(vs),gl.getShaderInfoLog(fs))
  }
 }
 // The map replaced its renderer. Free the cache and the static sun shadow
 // through the old renderer first, then build both again on the new one.
 attach(r:T.WebGLRenderer){
  this.restore()
  this.r=r
  this.watchShaders(r)
 }
 // The sun's shadow map size changed. The static sun shadow copies the new
 // size when the cache is next drawn; Three only allocates a missing map.
 resetShadows(){
  this.sun.reset()
  this.invalidate()
 }
 // Free only the cache target. The next prepare() allocates it with the current
 // sample count and redraws the static pass; shadows and programs stay.
 resample(){
  this.localLights.multisample=this.multisample
  this.localLights.resample()
  this.target?.dispose();this.target=undefined
  this.uniforms.colorMap.value=this.uniforms.shadeMap.value=this.uniforms.depthMap.value=null
  this.invalidate()
 }
 setLocalLightSteps(steps:number):void{
  this.localLights.setMaxSteps(steps)
 }
 configureSun(opts:{rebakePixels:number,rebakeAngle:number,trafficPixels:number,minIntervalMs:number}):void{
  this.sun.configure(opts)
 }
 // A live caster entering or leaving the scene needs a fresh combined
 // map. Keep the baked layer and any pending static invalidation intact.
 restartLiveShadow(){this.sun.restart()}
 willUpdateShadow(now:number,motion:ShadowMotion,frameTime:number,shadowSpeed=0):boolean{
  if(this.sun.strength<=0){
   return this.disabled?!this.light.shadow.map:(!this.clean&&!this.sun.baked.map)||!this.light.shadow.map
  }
  return !this.clean&&this.shadow!=='keep'||this.disabled||this.sun.peekDue(now,motion,frameTime,shadowSpeed)
 }
 fixed(...objects:T.Object3D[]){
  this.staticRoot.add(...objects)
  this.layoutChanged()
 }
 layoutChanged(){
  this.receiversDirty=true
  this.invalidate()
 }
 live(...objects:T.Object3D[]){this.dynamicRoot.add(...objects)}
 // After the first presentation the static root is detached and the real
 // lights and moving batches exist. r180 keys programs by output colour
 // space even for an sRGB texture. List both variants, hidden meshes too, so
 // they exist before the street lamps switch or a hidden mesh first appears.
 // A variant that is already linked costs only its key lookup.
 prepareOutputs(camera:T.OrthographicCamera):ProgramJob[]{
  const {localLights}=this
  prepareDirectSunReceivers(this.dynamicRoot)
  // Finish each mesh with the output in use, which leaves its program current.
  const outputs=[!localLights.captured,localLights.captured]
  return [...everyJob(this.scene,camera,outputs),...localLights.outputJobs(outputs)]
 }
 // Everything the next draw() renders, with the output it goes to. Call it
 // after prepare() and with the arguments of that draw(). Nothing is drawn and
 // the cache stays dirty, so draw() still bakes it in full.
 drawJobs(c:T.OrthographicCamera,lantern?:LocalEmitter,flashes?:readonly LocalEmitter[],
          collect?:(pass:LocalLightPass)=>void):ProgramJob[]{
  const {scene,localLights,disabled}=this
  // Both change the program keys. draw() repeats them without effect.
  this.prepareReceivers()
  prepareDirectSunReceivers(this.dynamicRoot)
  const camera=disabled?c:this.aligned
  let masked=false,captured=false
  if(collect||lantern||flashes?.length){
   this.gatherLamps(camera,collect,lantern,flashes)
   masked=!disabled&&this.sun.strength<=0&&this.staticLamps(lantern,flashes)
   captured=!masked&&localLights.capturable(this.r)
  }
  // The bake always goes to the offscreen cache. Without one the static root
  // is drawn together with everything else.
  const jobs=[
   ...visibleJobs(scene,this.staticRoot,disabled?c:this.camera,!disabled||captured),
   ...visibleJobs(scene,this.dynamicRoot,camera,captured)
  ]
  if(!disabled)jobs.push({scene,camera,object:this.layer,offscreen:captured})
  if(masked||captured)jobs.push(...localLights.drawJobs(masked))
  return jobs
 }
 // The first use of a program outside draw(). If the driver rejects one that
 // the cache needs, switch to the full scene path just as a failed bake does.
 link(program:GpuProgram){
  const {r}=this,{debug}=r,gl=r.getContext(),before=this.disabled
  // Three reads three info logs on the first use of every program, and each
  // read waits for the GPU process. A linked program only needs its status.
  // A rejected one takes Three's full path, which reports it to watchShaders().
  const linked=!!program.program&&gl.getProgramParameter(program.program,gl.LINK_STATUS)===true
  const check=debug.checkShaderErrors
  if(linked)debug.checkShaderErrors=false
  try{
   program.getUniforms()
  }finally{
   debug.checkShaderErrors=check
  }
  if(this.disabled&&!before)this.disableCache()
 }
 // Nothing was drawn since prepare(). Do not take the next view for a zoom.
 forgetView(){this.lastZoom=0}
 // Free transient offscreen render targets and static sun shadow while
 // suspended (e.g. inside a house interior). Keeps disabled state and
 // persistent geometries/materials intact so resume rebakes in one frame.
 releaseTransientTargets():void{
  this.localLights.releaseTarget()
  this.resample()
  this.sun.reset()
  this.uniforms.combined.value=null
  const seed=this.layer.customDepthMaterial as T.ShaderMaterial
  if(seed?.uniforms?.sunMap)seed.uniforms.sunMap.value=null
 }
 invalidate(){
  this.clean=this.staging=false
  this.shadow='redraw'
  this.sun.unstage()
 }
 restore(){
  this.localLights.dispose()
  this.resample()
  this.sun.reset()
  this.disabled=false
 }
 private allocate(){
  this.localLights.multisample=this.multisample
  const {width:w,height:h}=this.r.domElement
  const samples=this.multisample?Math.min(4,this.r.capabilities.maxSamples):0
  if(this.target&&this.target.samples===samples&&w===this.textureW&&h===this.textureH)return
  this.textureW=w;this.textureH=h
  const cap=this.r.capabilities.maxTextureSize
  this.padX=Math.max(0,Math.min(Math.round(w*.15),Math.floor((cap-w)/2)))
  this.padY=Math.max(0,Math.min(Math.round(h*.093),Math.floor((cap-h)/2)))
  const width=w+2*this.padX,height=h+2*this.padY
  this.resample()
  // Keep both endpoints resident overnight. Sunrise changes the captured
  // lighting without reallocating the framebuffer or synchronizing with GL.
  let complete=false
  try{
   this.target=new T.WebGLRenderTarget(width,height,{
    count:2,colorSpace:T.SRGBColorSpace,depthTexture:new T.DepthTexture(width,height,T.UnsignedIntType),
    samples,generateMipmaps:false
   })
   this.r.setRenderTarget(this.target)
   const gl=this.r.getContext()
   complete=gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE
  }catch(error){
   console.error(error)
  }finally{
   this.r.setRenderTarget(null)
  }
  if(!complete||!this.target)return this.disableCache()
  this.uniforms.colorMap.value=this.target.texture
  this.uniforms.shadeMap.value=this.target.textures[1]
  this.uniforms.depthMap.value=this.target.depthTexture
 }
 // null means the previous color, depth and static-shadow buffers remain valid.
 // steady allows a new sun direction to take two frames: the static shadow is
 // cast behind the old picture, then the colours are drawn and both appear.
 prepare(c:T.OrthographicCamera,angle:number,n:number,rain:number,goldenHour:number,evening:number,
         direction:readonly number[],strength:number,shadowRain=rain,steady=false){
  const {sun}=this
  // The composite follows the weather even while reusing the colour cache.
  this.uniforms.sunRain.value=shadowRain
  if(!this.disabled)this.allocate()
  // Never switch between display-space blending and linear offscreen
  // blending during a gesture. Keep the identical sRGB target, projection
  // border, shadow extent and composite when zooming and when stationary.
  const changing=this.lastZoom!==0&&(this.lastZoom!==c.right||angle!==this.lastAngle)
  this.lastZoom=c.right;this.lastAngle=angle
  if(changing||(strength>0)!==(sun.strength>0))this.invalidate()
  const dimmed=sun.sample(direction,strength)
  if(this.disabled){
   this.invalidate()
   sun.orient(c,strength)
   return c
  }
  // Always commit the last sample of a fade, even within reuse tolerances.
  const faded=lightChanged(n,this.night,.007)||lightChanged(rain,this.rain,.022)||
     lightChanged(goldenHour,this.goldenHour,.01)||lightChanged(evening,this.evening,.01)
  const w=this.textureW,h=this.textureH,tw=this.target!.width,th=this.target!.height
  // The color cache is filtered, depth is nearest. A fractional cache
  // offset blends adjacent colors while testing just one of their depths.
  // Snap BOTH layers to physical pixels, leaving input and zoom continuous.
  const live=this.aligned.copy(c)
  const pitchX=2*c.right/w,pitchY=2*c.top/h
  this.staging=false
  this.shadow='redraw'
  if(this.clean){
   const moved=strength>0&&sun.moved(c,pitchX,pitchY)
   if(moved||faded||dimmed){
    // Off the prepared view the scene also gathers its models again.
    if(!this.viewed.equals(c.position)||moved&&(faded||!steady))this.invalidate()
    else if(!moved){
     this.clean=false
     this.shadow='keep'
    }else if(sun.staged){
     this.clean=false
     this.shadow='staged'
    }else this.staging=true
   }
  }
  if(this.shadow!=='staged')sun.unstage()
  const axis=this.axis.setFromMatrixColumn(c.matrixWorld,0)
  live.position.addScaledVector(axis,pixelShift(c.position,axis,pitchX))
  axis.setFromMatrixColumn(c.matrixWorld,1)
  live.position.addScaledVector(axis,pixelShift(c.position,axis,pitchY))
  live.updateMatrixWorld(true)
  this.delta.subVectors(live.position,this.camera.position)
  const shift=this.delta.applyQuaternion(this.rotation.copy(this.camera.quaternion).invert())
  let x=Math.round(shift.x/pitchX),y=Math.round(shift.y/pitchY)
  if(Math.abs(x)>this.padX-1||Math.abs(y)>this.padY-1)this.invalidate()
  // Zoom frames only shade the visible rectangle. Its border is undefined,
  // so fill the padded cache before the first subsequent pan.
  if(this.cropped&&(x!==0||y!==0))this.invalidate()
  if(!this.clean){
   this.cropped=changing
   const target=this.target!
   target.scissorTest=changing
   target.scissor.set(this.padX,this.padY,w,h)
   const v=this.camera.copy(live)
   v.left=c.left*tw/w;v.right=c.right*tw/w
   v.top=c.top*th/h;v.bottom=c.bottom*th/h
   v.updateProjectionMatrix();v.updateMatrixWorld(true)
   this.viewed.copy(c.position)
   if(this.shadow==='keep')sun.strength=strength
   else if(this.shadow==='staged')sun.commitStaged(v,strength)
   else sun.orient(v,strength)
   this.night=n;this.rain=rain;this.goldenHour=goldenHour;this.evening=evening
   x=y=shift.z=0
  }
  this.uniforms.depthOffset.value=shift.z/(c.far-c.near)
  this.uniforms.rect.value.set((x+this.padX)/tw,(y+this.padY)/th,w/tw,h/th)
  return this.clean?null:this.camera
 }
 private renderPass(camera:T.OrthographicCamera){
  const {r,scene}=this
  const shadows=r.shadowMap.enabled&&(r.shadowMap.autoUpdate||r.shadowMap.needsUpdate)
  r.render(scene,camera)
  // r180 stamps WebGLObjects during projection, increments frame, then
  // stamps shadow casters again. Without a new stamp the next projection
  // skips their uploads but still draws the NEW instance count. This is
  // especially visible when a shadow refresh precedes a cached frame.
  if(shadows&&T.REVISION==='180')r.info.render.frame++
 }
 private gatherLamps(camera:T.OrthographicCamera,collect?:(pass:LocalLightPass)=>void,
                     lantern?:LocalEmitter,flashes?:readonly LocalEmitter[]){
  this.localLights.begin(camera)
  collect?.(this.localLights)
  if(lantern)this.localLights.addEmitter(lantern)
  if(flashes)for(const flash of flashes)this.localLights.addEmitter(flash)
 }
 // Only fixtures are lit and nothing that moves changes what they reach.
 private staticLamps(lantern?:LocalEmitter,flashes?:readonly LocalEmitter[]):boolean{
  if(!this.localLights.active||lantern||flashes?.length)return false
  this.dynamicRoot.updateMatrixWorld()
  return !writesDepthNearLamps(this.dynamicRoot,this.localLights)
 }
 // Use the final, pixel-aligned view. Its depth contains both the cached
 // buildings and the current pose of every car, pedestrian and moving rig.
 private present(camera:T.OrthographicCamera,collect?:(pass:LocalLightPass)=>void,
                 lantern?:LocalEmitter,flashes?:readonly LocalEmitter[]){
  const u=this.uniforms
  if(!collect&&!lantern&&!flashes?.length){
   this.localLights.releaseTarget()
   this.renderPass(camera)
   return
  }
  this.gatherLamps(camera,collect,lantern,flashes)
  // At night the backdrop already holds the shaded surface colours. Daytime
  // sunlight needs the combined shadow map, so use the final image instead.
  const source=!this.disabled&&!u.sunlit.value?this.target:undefined
  if(source&&this.staticLamps(lantern,flashes)){
   const mask=this.localLights.staticMask(this.r,source,u.rect.value,u.depthOffset.value)
   if(mask){
    this.renderPass(camera)
    this.localLights.overlay(this.r,mask)
    return
   }
  }
  this.localLights.render(this.r,()=>this.renderPass(camera),source,u.rect.value,u.depthOffset.value)
 }
 private prepareReceivers(){
  if(!this.receiversDirty)return
  if(this.disabled)prepareDirectSunReceivers(this.staticRoot)
  else prepareSunReceivers(this.staticRoot)
  this.receiversDirty=false
 }
 private drawDirect(camera:T.OrthographicCamera,bg:T.Color,collect?:(pass:LocalLightPass)=>void,
                    lantern?:LocalEmitter,flashes?:readonly LocalEmitter[]){
  const {r,scene,light,layer}=this
  haloBackdrop()
  layer.visible=false
  scene.background=bg
  if(!this.staticRoot.parent)scene.add(this.staticRoot)
  this.prepareReceivers()
  r.shadowMap.needsUpdate=this.sun.strength>0||!light.shadow.map
  this.present(camera,collect,lantern,flashes)
 }
 private disableCache(){
  this.disabled=true
  releaseSunReceivers(this.staticRoot)
  this.receiversDirty=true
  this.resample()
  this.sun.reset()
 }
 // Cast the static shadow of the sampled sun without painting anything. Three
 // lists the meshes to paint before it asks for the shadow matrices: a root
 // that only shows from then on is cast but not painted.
 private castStatic(cx:number,cz:number){
  const {r,scene,layer,camera,staticRoot,dynamicRoot}=this,{autoClear}=r
  scene.background=null
  scene.add(staticRoot)
  layer.visible=dynamicRoot.visible=staticRoot.visible=false
  // Nothing is painted, so leave the current target alone as well.
  r.autoClear=false
  r.shadowMap.needsUpdate=true
  try{
   this.sun.stage(camera,cx,cz,shadow=>{
    const update=shadow.updateMatrices
    shadow.updateMatrices=light=>{
     staticRoot.visible=true
     update.call(shadow,light)
    }
    try{
     this.renderPass(camera)
    }finally{
     shadow.updateMatrices=update
    }
   })
  }finally{
   r.autoClear=autoClear
   staticRoot.removeFromParent()
   staticRoot.visible=dynamicRoot.visible=true
  }
 }
 private bake(bg:T.Color){
  const {r,scene,light,layer,camera:v,sun,shadow}=this
  this.localLights.invalidate()
  scene.background=bg
  layer.visible=false
  if(!this.staticRoot.parent)scene.add(this.staticRoot)
  const day=sun.strength>0
  // Register the same material programs on the first bake, even at night.
  // Only captureSunResponse and the composite's sunlit flag switch at dawn.
  this.prepareReceivers()
  this.dynamicRoot.visible=false
  const dynamic=sun.beginBake(shadow)
  r.shadowMap.needsUpdate=day&&shadow==='redraw'||!sun.baked.map
  try{
   r.setRenderTarget(this.target!)
   const gl=r.getContext() as WebGL2RenderingContext|null
   if(typeof gl?.drawBuffers==='function'){
    gl.drawBuffers(day?[gl.COLOR_ATTACHMENT0,gl.COLOR_ATTACHMENT1]:[gl.COLOR_ATTACHMENT0,gl.NONE])
   }
   captureSunResponse.value=day
   this.renderPass(v)
  }finally{
   captureSunResponse.value=false
   light.shadow=dynamic
   this.staticRoot.removeFromParent()
   this.dynamicRoot.visible=true
   r.setRenderTarget(null)
  }
  if(this.disabled)return
  const seed=layer.customDepthMaterial as T.ShaderMaterial
  seed.uniforms.sunMap.value=sun.baked.map!.texture
  this.uniforms.toSun.value.copy(sun.baked.matrix).multiply(v.matrixWorld).multiply(v.projectionMatrixInverse)
  const inv=v.projectionMatrixInverse.elements
  this.uniforms.cacheSpan.value.set(2*inv[0],2*inv[5],2*inv[10])
  this.clean=true
 }
 draw(c:T.OrthographicCamera,now:number,cx:number,cz:number,bg:T.Color,motion:ShadowMotion,frameTime:number,
      lantern?:LocalEmitter,flashes?:readonly LocalEmitter[],collect?:(pass:LocalLightPass)=>void,shadowSpeed=0){
  const {r,scene,layer}=this
  if(!this.clean){
   if(this.shadow!=='keep')this.sun.aim(cx,cz)
   if(this.disabled)return this.drawDirect(c,bg,collect,lantern,flashes)
   this.bake(bg)
   if(this.disabled){
    this.disableCache()
    return this.drawDirect(c,bg,collect,lantern,flashes)
   }
  }
  if(this.staging)this.castStatic(cx,cz)
  layer.visible=true
  scene.background=null
  this.uniforms.sunlit.value=this.sun.strength>0
  r.shadowMap.needsUpdate=this.sun.updateDue(now,motion,frameTime,shadowSpeed)
  haloBackdrop(this.target,this.uniforms.rect.value,this.uniforms.depthOffset.value)
  this.present(this.aligned,collect,lantern,flashes)
  if(this.disabled){
   this.disableCache()
   this.drawDirect(c,bg,collect,lantern,flashes)
  }
 }
}
