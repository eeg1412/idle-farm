import * as T from 'three'
import {haloBackdrop} from './lamp-halo'
import {visitCapacity} from './parking-visits'

// The miner and every visiting party may illuminate the cache simultaneously.
const liveLights=1+visitCapacity

// Orthographic translation changes every point's screen position and depth
// by the same amount. Keep a small border so dragging is normally a UV shift.
// All buffers stay on the GPU. The depth channel lets moving parts go behind
// fences, glass frames, trees and individual studs without a second depth pass.
const vertexShader=`
varying vec2 st;
void main(){
 st=uv;
 gl_Position=vec4(position.xy,0.,1.);
}`
const composite=`
#include <packing>
varying vec2 st;
uniform sampler2D colorMap,depthMap,sunMap,combined;
uniform vec4 rect;
uniform mat4 toSun;
uniform float depthOffset,shadowStrength;
uniform vec3 cacheSpan;
uniform int liveLightCount;
uniform vec4 positionRadius[${liveLights}],colorDecay[${liveLights}];
float extraShadow(vec2 uv,float z){
 float d=unpackRGBAToDepth(texture2D(combined,uv));
 if(d>=z-.00014)return 0.;
 float baked=unpackRGBAToDepth(texture2D(sunMap,uv));
 return step(d+.000035,baked)*smoothstep(z-.00042,z+.0001,baked);
}
void main(){
 vec2 uv=rect.xy+st*rect.zw;
 float depth=texture2D(depthMap,uv).r;
 vec3 rgb=texture2D(colorMap,uv).rgb;
 gl_FragDepth=depth>=1.?1.:clamp(depth+depthOffset,0.,1.);
 if(depth<1.&&shadowStrength>0.){
  vec3 p=(toSun*vec4(vec3(uv,depth)*2.-1.,1.)).xyz;
  if(all(greaterThan(p,vec3(0.)))&&all(lessThan(p,vec3(1.)))){
   vec2 t=.54/vec2(textureSize(combined,0));
   float cover=extraShadow(p.xy+t,p.z)+extraShadow(p.xy-t,p.z)
     +extraShadow(p.xy+vec2(t.x,-t.y),p.z)+extraShadow(p.xy+vec2(-t.x,t.y),p.z);
   rgb*=1.-cover*.25*shadowStrength;
  }
 }
 // As for the miner's lantern, both positions use the padded cache,
 // before the live view's depth shift. Use the original surface colour
 // for every light so overlapping flashes add independently.
 vec3 base=rgb;
 for(int i=0;i<liveLightCount;i++){
  vec4 source=positionRadius[i];
  vec3 toLight=(source.xyz-vec3(uv,depth))*cacheSpan;
  vec3 dx=dFdx(toLight),dy=dFdy(toLight);
  float d=length(toLight);
  if(depth<1.&&d<source.w){
   vec3 normal=normalize(cross(dx,dy));
   float cosine=max(dot(normal,toLight),0.)/max(d,.0001);
   float cutoff=1.-pow(d/source.w,4.);
   float attenuation=cutoff*cutoff/max(pow(d,colorDecay[i].w),.01);
   vec3 paint=mix(base,sqrt(base),.55);
   rgb+=paint*colorDecay[i].rgb*(cosine*attenuation/3.14159265);
  }
 }
 gl_FragColor=vec4(rgb,1.);
 #include <colorspace_fragment>
}`

// Align a view to a world-anchored grid in its own image plane. Moving
// along these axes preserves depth and the direction of the sun.
function pixelShift(position:T.Vector3,axis:T.Vector3,pitch:number){
 const offset=position.dot(axis)
 return Math.round(offset/pitch)*pitch-offset
}
const sunDirection=new T.Vector3(-110,136,46)
const sunX=new T.Vector3(0,1,0).cross(sunDirection).normalize()
const sunY=sunDirection.clone().cross(sunX).normalize()
type ShadowMotion='idle'|'adaptive'|'traffic'

export class Backdrop {
 private target?:T.WebGLRenderTarget
 private camera=new T.OrthographicCamera()
 private aligned=new T.OrthographicCamera()
 private axis=new T.Vector3()
 private textureW=0
 private textureH=0
 private padX=0
 private padY=0
 private sun=new T.DirectionalLight().shadow
 private uniforms={
  colorMap:{value:null as T.Texture|null},depthMap:{value:null as T.Texture|null},
  sunMap:{value:null as T.Texture|null},combined:{value:null as T.Texture|null},
  rect:{value:new T.Vector4()},toSun:{value:new T.Matrix4()},
  liveLightCount:{value:0},cacheSpan:{value:new T.Vector3()},
  positionRadius:{value:new Float32Array(4*liveLights)},
  colorDecay:{value:new Float32Array(4*liveLights)},
  depthOffset:{value:0},shadowStrength:{value:.55}
 }
 private layer=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
  vertexShader,fragmentShader:composite,uniforms:this.uniforms,shadowSide:T.FrontSide
 }))
 private delta=new T.Vector3()
 private lightPosition=new T.Vector3()
 private inverse=new T.Quaternion()
 private lastShadow=-Infinity
 private shadowHasTraffic=false
 private night=-1
 private rain=-1
 private hour=-1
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
  this.watchShaders(r)
  this.layer.frustumCulled=false
  this.layer.renderOrder=-10000
  this.layer.castShadow=true
  this.layer.raycast=()=>{}
  // Seed the live shadow buffer from baked light-space depth. Standard Three
  // depth testing then merges actors and machinery, even under overhangs.
  this.layer.customDepthMaterial=new T.ShaderMaterial({
    uniforms:{sunMap:this.uniforms.sunMap},vertexShader,
    fragmentShader:`
    #include <packing>
    varying vec2 st;
    uniform sampler2D sunMap;
    void main(){
      vec4 packedZ=texture2D(sunMap,st);
      gl_FragDepth=unpackRGBAToDepth(packedZ);
      gl_FragColor=packedZ;
    }`
  })
  this.layer.onBeforeRender=()=>{this.uniforms.combined.value=light.shadow.map?.texture??this.uniforms.sunMap.value}
  scene.add(this.staticRoot,this.dynamicRoot,this.layer)
 }
 // Some mobile drivers expose multisampled attachments but reject the
 // depth-compositing program. Keep a full scene path for those devices.
 private watchShaders(r:T.WebGLRenderer){
  const previous=r.debug.onShaderError
  r.debug.onShaderError=(gl,program,vs,fs)=>{
   const source=gl.getShaderSource(fs)??''
   if(source.includes('float extraShadow(')||source.includes('vec4 packedZ=')){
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
  this.sun.dispose();this.sun=new T.DirectionalLight().shadow
  this.clean=false
 }
 // Free only the cache target. The next prepare() allocates it with the current
 // sample count and redraws the static pass; shadows and programs stay.
 resample(){
  this.target?.dispose();this.target=undefined
  this.clean=false
 }
 fixed(...objects:T.Object3D[]){this.staticRoot.add(...objects)}
 live(...objects:T.Object3D[]){this.dynamicRoot.add(...objects)}
 invalidate(){this.clean=false}
 restore(){
  this.target?.dispose();this.target=undefined
  this.sun.dispose();this.sun=new T.DirectionalLight().shadow
  this.clean=false;this.disabled=false
 }
 private allocate(){
  const {width:w,height:h}=this.r.domElement
  if(this.target&&w===this.textureW&&h===this.textureH)return
  this.textureW=w;this.textureH=h
  const cap=this.r.capabilities.maxTextureSize
  this.padX=Math.max(0,Math.min(Math.round(w*.15),Math.floor((cap-w)/2)))
  this.padY=Math.max(0,Math.min(Math.round(h*.093),Math.floor((cap-h)/2)))
  const width=w+2*this.padX,height=h+2*this.padY
  this.target?.dispose()
  this.target=new T.WebGLRenderTarget(width,height,{
   colorSpace:T.SRGBColorSpace,depthTexture:new T.DepthTexture(width,height,T.UnsignedIntType),
   samples:this.multisample?Math.min(4,this.r.capabilities.maxSamples):0,generateMipmaps:false
  })
  this.r.setRenderTarget(this.target)
  const gl=this.r.getContext()
  const ok=gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE
  this.r.setRenderTarget(null)
  if(!ok){
    this.disabled=true;this.target.dispose();this.target=undefined
    return
  }
  this.uniforms.colorMap.value=this.target.texture
  this.uniforms.depthMap.value=this.target.depthTexture
  this.clean=false
 }
 private aim(cx:number,cz:number,extent:number){
  const light=this.light
  const s=light.shadow
  // Keep static shadow samples on the same studs across cache rebuilds.
  const center=light.target.position.set(cx,0,cz)
  center.addScaledVector(sunX,pixelShift(center,sunX,2*extent/s.mapSize.x))
  center.addScaledVector(sunY,pixelShift(center,sunY,2*extent/s.mapSize.y))
  light.position.copy(center).add(sunDirection)
  Object.assign(s.camera,{left:-extent,right:extent,bottom:-extent,top:extent,near:.5,far:345})
  s.camera.updateProjectionMatrix()
 }
 // null means the previous color, depth and static-shadow buffers remain valid.
 prepare(c:T.OrthographicCamera,angle:number,n:number,rain:number,hour:number,evening:number){
  if(!this.disabled)this.allocate()
  // Never switch between display-space blending and linear offscreen
  // blending during a gesture. Keep the identical sRGB target, projection
  // border, shadow extent and composite when zooming and when stationary.
  const changing=this.lastZoom!==0&&(this.lastZoom!==c.right||angle!==this.lastAngle)
  this.lastZoom=c.right;this.lastAngle=angle
  if(changing)this.clean=false
  if(this.disabled){
   this.clean=false
   return c
  }
  if(Math.abs(n-this.night)>.007||Math.abs(rain-this.rain)>.022||
     Math.abs(hour-this.hour)>.01||Math.abs(evening-this.evening)>.01)this.clean=false
  const w=this.textureW,h=this.textureH,tw=this.target!.width,th=this.target!.height
  // The color cache is filtered, depth is nearest. A fractional cache
  // offset blends adjacent colors while testing just one of their depths.
  // Snap BOTH layers to physical pixels, leaving input and zoom continuous.
  const live=this.aligned.copy(c)
  const pitchX=2*c.right/w,pitchY=2*c.top/h
  const axis=this.axis.setFromMatrixColumn(c.matrixWorld,0)
  live.position.addScaledVector(axis,pixelShift(c.position,axis,pitchX))
  axis.setFromMatrixColumn(c.matrixWorld,1)
  live.position.addScaledVector(axis,pixelShift(c.position,axis,pitchY))
  live.updateMatrixWorld(true)
  this.delta.subVectors(live.position,this.camera.position)
  const shift=this.delta.applyQuaternion(this.inverse.copy(this.camera.quaternion).invert())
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
   this.night=n;this.rain=rain;this.hour=hour;this.evening=evening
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
 draw(c:T.OrthographicCamera,now:number,cx:number,cz:number,bg:T.Color,motion:ShadowMotion,frameTime:number,
      lantern?:T.PointLight,flashes?:readonly T.PointLight[]){
  const {r,scene,light,layer}=this
  this.uniforms.liveLightCount.value=0
  if(!this.clean){
   scene.background=bg
   const v=this.disabled?c:this.camera
   this.aim(cx,cz,Math.ceil(Math.max(v.right,v.top)*1.54)+12)
   layer.visible=false
   if(!this.staticRoot.parent)scene.add(this.staticRoot)
   this.dynamicRoot.visible=this.disabled
   r.shadowMap.needsUpdate=true
   if(this.disabled){haloBackdrop();this.renderPass(c);return}
   const dynamic=light.shadow
   this.sun.camera.copy(dynamic.camera)
   this.sun.mapSize.copy(dynamic.mapSize)
   this.sun.bias=dynamic.bias;this.sun.normalBias=dynamic.normalBias;this.sun.radius=dynamic.radius
   light.shadow=this.sun
   try{
    r.setRenderTarget(this.target!)
    this.renderPass(v)
   }finally{
    r.setRenderTarget(null)
    light.shadow=dynamic
   }
   this.uniforms.sunMap.value=this.sun.map!.texture
   this.uniforms.toSun.value.copy(this.sun.matrix).multiply(v.matrixWorld).multiply(v.projectionMatrixInverse)
   const inv=v.projectionMatrixInverse.elements
   this.uniforms.cacheSpan.value.set(2*inv[0],2*inv[5],2*inv[10])
   this.staticRoot.removeFromParent()
   this.dynamicRoot.visible=true
   this.lastShadow=-Infinity
   this.clean=true
  }
  layer.visible=true
  scene.background=null
  if(lantern)this.addLiveLight(lantern)
  if(flashes)for(let i=0;i<flashes.length;i++)this.addLiveLight(flashes[i])
  this.uniforms.shadowStrength.value=motion==='idle'?0:(.55-.2*this.night)*(1-.32*this.rain)
  // At cruising speed a car travels over a stud between adaptive updates.
  // Use this frame's transforms for its shadow, then clear the last car
  // from the combined map once, even if only static scenery remains.
  const traffic=motion==='traffic'
  const cadence=T.MathUtils.clamp(frameTime*3.5,55,112)
  if(traffic||this.shadowHasTraffic||!Number.isFinite(this.lastShadow)||
     (motion==='adaptive'&&now-this.lastShadow>=cadence)){
   r.shadowMap.needsUpdate=true
   this.lastShadow=now
   this.shadowHasTraffic=traffic
  }
  haloBackdrop(this.target,this.uniforms.rect.value,this.uniforms.depthOffset.value)
  this.renderPass(this.aligned)
  if(this.disabled){
   haloBackdrop()
   this.clean=false
   layer.visible=false
   scene.background=bg
   scene.add(this.staticRoot)
   r.shadowMap.needsUpdate=true
   this.renderPass(c)
   this.target?.dispose();this.target=undefined
   this.sun.dispose()
  }
 }
}
