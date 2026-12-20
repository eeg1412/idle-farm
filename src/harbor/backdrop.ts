import * as T from 'three'
import {haloBackdrop} from './lamp-halo'
import {LocalLightPass} from './local-light-pass'
import {captureSunResponse,prepareSunReceivers,releaseSunReceivers} from './sun-response'
import {SunShadow,pixelShift,type ShadowMotion} from './sun-shadow'
import {composite,liveLights,seedShadow,vertexShader} from './backdrop-shaders'

// Motion is only a scheduling hint for sun shadows. Even a stationary
// crop, vehicle or placement depth prepass can occlude the street lamps.
function writesDepth(node:T.Object3D):boolean {
 if(!node.visible)return false
 const material=(node as T.Mesh).material
 if(material&&(node as T.InstancedMesh).count!==0){
  if(Array.isArray(material)){
   if(material.some(m=>m.visible&&m.depthWrite))return true
  }else if(material.visible&&material.depthWrite)return true
 }
 for(const child of node.children)if(writesDepth(child))return true
 return false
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
 private uniforms={
  lampMask:{value:null as T.Texture|null},useLampMask:{value:false},
  colorMap:{value:null as T.Texture|null},depthMap:{value:null as T.Texture|null},
  shadeMap:{value:null as T.Texture|null},combined:{value:null as T.Texture|null},
  rect:{value:new T.Vector4()},toSun:{value:new T.Matrix4()},
  liveLightCount:{value:0},cacheSpan:{value:new T.Vector3()},
  positionRadius:{value:new Float32Array(4*liveLights)},
  colorDecay:{value:new Float32Array(4*liveLights)},
  depthOffset:{value:0},sunlit:{value:false},sunRain:{value:0}
 }
 private layer=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
  vertexShader,fragmentShader:composite,uniforms:this.uniforms,shadowSide:T.FrontSide
 }))
 private delta=new T.Vector3()
 private lightPosition=new T.Vector3()
 private rotation=new T.Quaternion()
 private night=-1
 private rain=-1
 private goldenHour=-1
 private evening=-1
 private clean=false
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
   if(source.includes('float sunCover(')||source.includes('vec4 packedZ=')||source.includes('out highp vec4 harborShade;')){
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
  this.clean=false
 }
 // Free only the cache target. The next prepare() allocates it with the current
 // sample count and redraws the static pass; shadows and programs stay.
 resample(){
  this.target?.dispose();this.target=undefined
  this.uniforms.colorMap.value=this.uniforms.shadeMap.value=this.uniforms.depthMap.value=null
  this.clean=false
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
 // After the first presentation the static root is detached, the real
 // lights and moving batches exist, and the default framebuffer is bound.
 // r180 keys programs by output colour space even for an sRGB texture.
 // Submit the opposite variant once, before the street lamps switch.
 prepareOutputs(camera:T.OrthographicCamera){
  const {r,scene,target,localLights}=this
  if(localLights.captured){
   r.compile(scene,camera)
  }else{
   localLights.prepare(r)
   if(!target)return
   // The existing cache supplies the offscreen colour space. compile()
   // only links programs, so it never draws over the baked pixels.
   try{
    r.setRenderTarget(target)
    r.compile(scene,camera)
   }finally{
    r.setRenderTarget(null)
   }
  }
 }
 invalidate(){this.clean=false}
 restore(){
  this.localLights.dispose()
  this.resample()
  this.sun.reset()
  this.disabled=false
 }
 private allocate(){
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
 prepare(c:T.OrthographicCamera,angle:number,n:number,rain:number,goldenHour:number,evening:number,
         direction:readonly number[],strength:number){
  // The composite follows the weather even while reusing the colour cache.
  this.uniforms.sunRain.value=rain
  if(!this.disabled)this.allocate()
  // Never switch between display-space blending and linear offscreen
  // blending during a gesture. Keep the identical sRGB target, projection
  // border, shadow extent and composite when zooming and when stationary.
  const changing=this.lastZoom!==0&&(this.lastZoom!==c.right||angle!==this.lastAngle)
  this.lastZoom=c.right;this.lastAngle=angle
  if(changing)this.clean=false
  if(this.sun.sample(direction,strength))this.clean=false
  if(this.disabled){
   this.clean=false
   this.sun.orient(c,strength)
   return c
  }
  if(Math.abs(n-this.night)>.007||Math.abs(rain-this.rain)>.022||
     Math.abs(goldenHour-this.goldenHour)>.01||Math.abs(evening-this.evening)>.01)this.clean=false
  const w=this.textureW,h=this.textureH,tw=this.target!.width,th=this.target!.height
  // The color cache is filtered, depth is nearest. A fractional cache
  // offset blends adjacent colors while testing just one of their depths.
  // Snap BOTH layers to physical pixels, leaving input and zoom continuous.
  const live=this.aligned.copy(c)
  const pitchX=2*c.right/w,pitchY=2*c.top/h
  if(this.clean&&strength>0&&this.sun.moved(c,pitchX,pitchY))this.clean=false
  const axis=this.axis.setFromMatrixColumn(c.matrixWorld,0)
  live.position.addScaledVector(axis,pixelShift(c.position,axis,pitchX))
  axis.setFromMatrixColumn(c.matrixWorld,1)
  live.position.addScaledVector(axis,pixelShift(c.position,axis,pitchY))
  live.updateMatrixWorld(true)
  this.delta.subVectors(live.position,this.camera.position)
  const shift=this.delta.applyQuaternion(this.rotation.copy(this.camera.quaternion).invert())
  let x=Math.round(shift.x/pitchX),y=Math.round(shift.y/pitchY)
  if(Math.abs(x)>this.padX-1||Math.abs(y)>this.padY-1)this.clean=false
  // Zoom frames only shade the visible rectangle. Its border is undefined,
  // so fill the padded cache before the first subsequent pan.
  if(this.cropped&&(x!==0||y!==0))this.clean=false
  if(!this.clean){
   this.cropped=changing
   const target=this.target!
   target.scissorTest=changing
   target.scissor.set(this.padX,this.padY,w,h)
   const v=this.camera.copy(live)
   v.left=c.left*tw/w;v.right=c.right*tw/w
   v.top=c.top*th/h;v.bottom=c.bottom*th/h
   v.updateProjectionMatrix();v.updateMatrixWorld(true)
   this.sun.orient(v,strength)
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
 // Use the final, pixel-aligned view. Its depth contains both the cached
 // buildings and the current pose of every car, pedestrian and moving rig.
 private present(camera:T.OrthographicCamera,collect?:(pass:LocalLightPass)=>void){
  const u=this.uniforms
  u.useLampMask.value=false
  u.lampMask.value=null
  if(!collect){
   this.localLights.releaseTarget()
   this.renderPass(camera)
   return
  }
  this.localLights.begin(camera)
  collect(this.localLights)
  // If all depth comes from the backdrop, light it once before drawing
  // translucent effects. Otherwise the final frame is the only complete
  // source of depth, including moving occluders and their receiving faces.
  if(!this.disabled&&this.target&&this.localLights.active&&!u.liveLightCount.value&&
     !u.sunlit.value&&!writesDepth(this.dynamicRoot)){
   const mask=this.localLights.staticMask(this.r,this.target,u.rect.value,u.depthOffset.value)
   if(mask){
    u.lampMask.value=mask
    u.useLampMask.value=true
    this.renderPass(camera)
    return
   }
  }
  this.localLights.render(this.r,()=>this.renderPass(camera))
 }
 private addLiveLight(light:T.PointLight){
  if(!light.visible||light.intensity<=0||light.distance<=0)return
  const u=this.uniforms,offset=4*u.liveLightCount.value++
  const p=light.getWorldPosition(this.lightPosition).project(this.camera).multiplyScalar(.5).addScalar(.5)
  p.toArray(u.positionRadius.value,offset)
  u.positionRadius.value[offset+3]=light.distance
  const c=u.colorDecay.value
  c[offset]=light.color.r*light.intensity
  c[offset+1]=light.color.g*light.intensity
  c[offset+2]=light.color.b*light.intensity
  c[offset+3]=light.decay
 }
 private drawDirect(camera:T.OrthographicCamera,bg:T.Color,collect?:(pass:LocalLightPass)=>void){
  const {r,scene,light,layer}=this
  haloBackdrop()
  layer.visible=false
  scene.background=bg
  if(!this.staticRoot.parent)scene.add(this.staticRoot)
  r.shadowMap.needsUpdate=this.sun.strength>0||!light.shadow.map
  this.present(camera,collect)
 }
 private disableCache(){
  this.disabled=true
  releaseSunReceivers(this.staticRoot)
  this.receiversDirty=true
  this.resample()
  this.sun.reset()
 }
 private bake(bg:T.Color){
  const {r,scene,light,layer,camera:v,sun}=this
  this.localLights.invalidate()
  scene.background=bg
  layer.visible=false
  if(!this.staticRoot.parent)scene.add(this.staticRoot)
  const day=sun.strength>0
  // Register the same material programs on the first bake, even at night.
  // Only captureSunResponse and the composite's sunlit flag switch at dawn.
  if(this.receiversDirty){
   prepareSunReceivers(this.staticRoot)
   this.receiversDirty=false
  }
  this.dynamicRoot.visible=false
  const dynamic=sun.beginBake()
  r.shadowMap.needsUpdate=day||!sun.baked.map
  try{
   r.setRenderTarget(this.target!)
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
      lantern?:T.PointLight,flashes?:readonly T.PointLight[],collect?:(pass:LocalLightPass)=>void){
  const {r,scene,layer}=this
  this.uniforms.liveLightCount.value=0
  if(!this.clean){
   this.sun.aim(cx,cz)
   if(this.disabled)return this.drawDirect(c,bg,collect)
   this.bake(bg)
   if(this.disabled){
    this.disableCache()
    return this.drawDirect(c,bg,collect)
   }
  }
  layer.visible=true
  scene.background=null
  if(lantern)this.addLiveLight(lantern)
  if(flashes)for(let i=0;i<flashes.length;i++)this.addLiveLight(flashes[i])
  this.uniforms.sunlit.value=this.sun.strength>0
  r.shadowMap.needsUpdate=this.sun.updateDue(now,motion,frameTime)
  haloBackdrop(this.target,this.uniforms.rect.value,this.uniforms.depthOffset.value)
  this.present(this.aligned,collect)
  if(this.disabled){
   this.disableCache()
   this.drawDirect(c,bg,collect)
  }
 }
}
