import * as T from 'three'
import {localRadiance} from './local-radiance.ts'
import {everyJob,type ProgramJob} from './program-warmup.ts'

// Follow the actor's hierarchy without adding an unshadowed scene light.
export class LocalEmitter extends T.Object3D {
 readonly color:T.Color
 intensity:number
 distance:number
 decay:number
 constructor(hex:number,intensity:number,distance:number,decay:number){
  super()
  this.color=new T.Color(hex)
  this.intensity=intensity
  this.distance=distance
  this.decay=decay
 }
}

// Both the padded backdrop and the final frame use normalized texture
// coordinates, with a negative Z span (larger depth is farther from the eye).
const localOcclusion=`
float lampVisibility(highp sampler2D depths, vec3 receiver, vec3 source, vec3 span, vec4 bounds, float radius, float selfRadius){
 if(maxSteps<=0.)return 1.;
 vec3 ray=source-receiver;
 vec2 size=vec2(textureSize(depths,0));
 // Skip the receiver texel. Trace to the bulb in orthographic image space.
 float steps=clamp(ceil(length(ray.xy*size)),1.,maxSteps);
 if(steps<=1.)return 1.;
 float pitch=max(span.x/size.x,span.y/size.y);
 float bias=.022+.95*pitch;
 // A front surface only represents a finite thickness. A foreground roof
 // well in front of the entire ray must not shadow the road behind it.
 float thickness=clamp(.32*radius,.65,2.5);
 if(bias>=thickness)return 1.;
 float shell=max(min(.85,radius*.135),selfRadius)+pitch;
 float inner=2.*bias,outer=.65*thickness;
 vec2 upper=bounds.xy+bounds.zw;
 float cover=0.;
 for(int i=1;i<20;i++){
  if(float(i)>=steps)break;
  vec3 p=receiver+ray*(float(i)/steps);
  if(any(lessThan(p.xy,bounds.xy))||any(greaterThanEqual(p.xy,upper)))break;
  // Once the ray leaves the near plane, all remaining gaps are nonpositive.
  if(p.z<=0.&&ray.z<=0.)break;
  float z=textureLod(depths,p.xy,0.).r;
  float gap=(z-p.z)*span.z;
  if(gap<=bias||gap>=thickness)continue;
  // Exclude the source's own glass and hood using their actual depth.
  vec3 offset=(vec3(p.xy,z)-source)*span;
  if(dot(offset,offset)<=shell*shell)continue;
  // Both smoothstep factors are exactly one throughout the opaque band.
  if(gap>=inner&&gap<=outer)return 0.;
  float hit=smoothstep(bias,inner,gap)*(1.-smoothstep(outer,thickness,gap));
  cover=max(cover,hit);
  if(cover>=1.)break;
 }
 return 1.-cover;
}
`

const lightFragment=`
uniform highp sampler2D depthMap;
uniform sampler2D colorMap;
uniform bool hasBackdrop;
uniform highp sampler2D backdropDepth;
uniform sampler2D backdropColor;
uniform vec4 backdropRect;
uniform float backdropShift;
uniform vec4 region;
uniform vec3 span;
uniform float maxSteps;
varying vec4 lamp;
varying float power;
varying vec4 tintDecay;
varying vec4 beam;
${localOcclusion}
${localRadiance}
// Choose a one-sided slope on the same surface at silhouettes. The far
// plane doubles as the invalid neighbour outside the image.
float slope(vec2 uv, vec2 stepUV, float depth){
 vec2 lo=uv-stepUV,hi=uv+stepUV;
 float a=any(lessThan(lo,region.xy))?1.:textureLod(depthMap,lo,0.).r;
 float b=any(greaterThanEqual(hi,region.xy+region.zw))?1.:textureLod(depthMap,hi,0.).r;
 return abs(depth-a)<abs(b-depth)?depth-a:b-depth;
}
void main(){
 vec2 pixel=1./vec2(textureSize(depthMap,0));
 vec2 uv=region.xy+gl_FragCoord.xy*pixel;
 // Reject the footprint corners before fetching depth. Keep a rounding margin
 // here and let the original 3D distance test decide the boundary.
 vec2 planar=(lamp.xy-uv)*span.xy;
 if(dot(planar,planar)>lamp.w*lamp.w*1.00001)discard;
 float z=textureLod(depthMap,uv,0.).r;
 if(z>=1.)discard;
 vec3 receiver=vec3(uv,z);
 vec3 delta=vec3(planar,(lamp.z-z)*span.z);
 float d2=dot(delta,delta);
 if(d2>=lamp.w*lamp.w||d2<.000001)discard;
 vec3 L=delta*inversesqrt(d2);
 bool canopy=beam.w>2.;
 float angular=1.;
 if(beam.w>.5){
  // L points back to the lamp. Only canopy bounce reaches behind it.
  float forward=dot(beam.xyz,-L);
  if(forward<=0.&&!canopy)discard;
  angular=smoothstep(0.,1.,forward);
 }
 vec3 normal=vec3(0.);
 float diffuse=0.,visible=0.;
 if(angular>0.){
  vec2 gradient=vec2(slope(uv,vec2(pixel.x,0.),z),slope(uv,vec2(0.,pixel.y),z))*span.z/(pixel*span.xy);
  normal=normalize(vec3(-gradient,1.));
  diffuse=dot(normal,L);
  if(diffuse>0.){
   visible=lampVisibility(depthMap,receiver,lamp.xyz,span,region,lamp.w,max(0.,-tintDecay.w));
   // A single screen-depth ray overstates the shadow of a diffuser's own
   // bracket. Let it dim the pool gradually near a decorative fixture.
   if(beam.w>.5)visible=mix(visible,1.,.84*(1.-smoothstep(.3,1.,d2/(lamp.w*lamp.w))));
  }
 }
 if(visible<=0.&&!canopy)discard;
 float falloff=lampFalloff(d2,lamp.w*lamp.w,max(0.,tintDecay.w))*angular;
 // A stationary surface keeps its own paint when a car enters the frame.
 // The live colour may also contain a halo, rain or translucent water.
 vec2 backUV=backdropRect.xy+uv*backdropRect.zw;
 bool cached=hasBackdrop && abs(textureLod(backdropDepth,backUV,0.).r+backdropShift-z)<.0000002;
 vec3 base=cached?textureLod(backdropColor,backUV,0.).rgb:textureLod(colorMap,uv,0.).rgb;
 bool pointSource=tintDecay.w>0.;
 vec3 paint=mix(base,sqrt(base),pointSource ? .55 : .8);
 // Portable sources are specified in point-light units. Keep the former
 // Lambertian 1/pi conversion instead of applying the fixture gain twice.
 if(pointSource)falloff/=1.7*3.14159265;
 vec3 energy=vec3(0.);
 if(visible>0.)energy=lampRadiance(normal,L,paint,tintDecay.rgb,power,diffuse,visible,falloff);
 if(canopy)energy+=canopyBounce(paint,power,d2,lamp.w*lamp.w);
 // WebGL decodes the sRGB capture on read. Compute a single light in
 // linear space, then express its display-space increment as a fraction
 // of the remaining headroom. Overlap is order independent and bounded.
 // The screen blend and the cached mask both use display-space gain.
 vec3 before=sRGBTransferOETF(vec4(base,1.)).rgb;
 vec3 after=sRGBTransferOETF(vec4(base+energy,1.)).rgb;
 gl_FragColor=vec4(clamp((after-before)/max(1.-before,vec3(.001)),0.,1.),0.);
}`

function footprints(buffer:T.InstancedInterleavedBuffer){
 const g=new T.InstancedBufferGeometry()
 // The projected light sphere fits inside this circumscribed octagon.
 // Trim the four empty corners before rasterization, including live frames.
 const k=Math.SQRT2-1
 g.setAttribute('position',new T.Float32BufferAttribute([
  -k,-1,0,k,-1,0,1,-k,0,1,k,0,k,1,0,-k,1,0,-1,k,0,-1,-k,0
 ],3))
 g.setIndex([0,1,2,0,2,3,0,3,4,0,4,5,0,5,6,0,6,7])
 g.setAttribute('source',new T.InterleavedBufferAttribute(buffer,4,0))
 g.setAttribute('strength',new T.InterleavedBufferAttribute(buffer,1,4))
 g.setAttribute('colorDecay',new T.InterleavedBufferAttribute(buffer,4,5))
 g.setAttribute('beamAxis',new T.InterleavedBufferAttribute(buffer,3,9))
 return g
}

const stride=12
const gainBlend={
 depthTest:false,depthWrite:false,transparent:true,
 blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcColorFactor,
 blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor
} as const
function makeBuffer(capacity:number){
 return new T.InstancedInterleavedBuffer(new Float32Array(capacity*stride),stride).setUsage(T.DynamicDrawUsage)
}

export class LocalLightPass {
 multisample=true
 private scene=new T.Scene()
 private camera=new T.Camera()
 private target?:T.WebGLRenderTarget
 private projection=new T.Matrix4()
 private position=new T.Vector3()
 private viewMatrix=new T.Matrix4()
 private viewPoint=new T.Vector3()
 private viewSpan=new T.Vector3()
 private viewBox=new T.Box3()
 private viewLamps=new Float32Array(64*4)
 private uniforms={
  colorMap:{value:null as T.Texture|null},depthMap:{value:null as T.DepthTexture|null},
  hasBackdrop:{value:false},backdropColor:{value:null as T.Texture|null},
  backdropDepth:{value:null as T.DepthTexture|null},backdropRect:{value:new T.Vector4()},
  backdropShift:{value:0},
  region:{value:new T.Vector4(0,0,1,1)},depthOffset:{value:0},
  span:{value:new T.Vector3()},maxSteps:{value:20}
 }
 private base=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
  uniforms:this.uniforms,depthTest:false,depthWrite:false,
  vertexShader:`
   varying vec2 st;
   void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,
  fragmentShader:`
   varying vec2 st;
   uniform sampler2D colorMap;
   void main(){
    gl_FragColor=vec4(texture2D(colorMap,st).rgb,1.);
    #include <colorspace_fragment>
   }`
 }))
 private count=0
 private gains=new T.Mesh(this.base.geometry,new T.ShaderMaterial({
  ...gainBlend,uniforms:{mask:{value:null as T.Texture|null}},
  vertexShader:this.base.material.vertexShader,
  fragmentShader:`
   varying vec2 st;
   uniform sampler2D mask;
   void main(){gl_FragColor=vec4(texture2D(mask,st).rgb,0.);}`
 }))
 private buffer=makeBuffer(64)
 private pending=new Float32Array(this.buffer.array.length)
 private lamps=new T.Mesh(footprints(this.buffer),new T.ShaderMaterial({
  uniforms:this.uniforms,...gainBlend,
  vertexShader:`
   attribute vec4 source;
   attribute float strength;
   attribute vec4 colorDecay;
   attribute vec3 beamAxis;
   uniform vec3 span;
   uniform vec4 region;
   uniform float depthOffset;
   varying vec4 lamp;
   varying float power;
   varying vec4 tintDecay;
   varying vec4 beam;
   void main(){
    lamp=vec4(region.xy+source.xy*region.zw,source.z-depthOffset,source.w);
    power=strength;
    tintDecay=colorDecay;
    float axis2=dot(beamAxis,beamAxis);
    beam=vec4(axis2>2.?beamAxis*.5:beamAxis,axis2);
    vec2 screenUV=source.xy+position.xy*source.w/(span.xy*region.zw);
    gl_Position=vec4(2.*screenUV-1.,0.,1.);
   }`,
  fragmentShader:lightFragment
 }))
 constructor(){
  this.gains.visible=false
  this.gains.frustumCulled=this.base.frustumCulled=this.lamps.frustumCulled=false
  this.scene.add(this.base,this.lamps,this.gains)
 }
 // Every draw of this pass, for each kind of output.
 outputJobs(outputs:readonly boolean[]):ProgramJob[]{
  return everyJob(this.scene,this.camera,outputs)
 }
 // The draws of one frame: staticMask() and overlay(), or render().
 drawJobs(masked:boolean):ProgramJob[]{
  const {scene,camera,base,lamps,gains}=this
  return masked
   ?[{scene,camera,object:lamps,offscreen:true},{scene,camera,object:gains,offscreen:false}]
   :[{scene,camera,object:base,offscreen:false},{scene,camera,object:lamps,offscreen:false}]
 }
 // Whether render() will capture. Keeps the target it had to try.
 capturable(r:T.WebGLRenderer):boolean{
  if(!this.count||r.getRenderTarget()!==null)return false
  this.allocate(r)
  return this.target!==undefined
 }
 get captured(){return this.count>0&&this.target!==undefined}
 setMaxSteps(steps:number):void{
  const next=Math.max(0,Math.min(20,Math.round(steps)))
  if(this.uniforms.maxSteps.value!==next){
   this.uniforms.maxSteps.value=next
   this.invalidate()
  }
 }
 resample():void{
  this.target?.dispose()
  this.target=undefined
  this.captureFailed=false
  this.uniforms.colorMap.value=this.uniforms.depthMap.value=null
  this.invalidate()
 }
 begin(camera:T.OrthographicCamera){
  this.count=0
  this.viewMatrix.copy(camera.matrixWorldInverse)
  this.projection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
  const inv=camera.projectionMatrixInverse.elements
  const span=this.uniforms.span.value.set(2*inv[0],2*inv[5],2*inv[10])
  // A centred fixture can retain the same projected position and axis
  // on zoom even though its footprint changes. Keep the unpadded span.
  if(!this.viewSpan.equals(span)){
   this.viewSpan.copy(span)
   this.invalidate()
  }
 }
 addEmitter(light:LocalEmitter){
  if(!light.visible||light.intensity<=0||light.distance<=0)return
  const p=light.getWorldPosition(this.position)
  this.add(p.x,p.y,p.z,light.distance,light.intensity,light.color,light.decay)
 }
 // Optional world-space direction points from the fixture to the receiver.
 add(x:number,y:number,z:number,radius:number,power:number,color?:T.Color,decay=0,direction?:T.Vector3,selfRadius=0,canopy=false){
  if(radius<=0||power<=0)return
  const p=this.position.set(x,y,z).applyMatrix4(this.projection).multiplyScalar(.5).addScalar(.5)
  const s=this.uniforms.span.value
  if(Math.abs(p.x-.5)>.5+radius/s.x||Math.abs(p.y-.5)>.5+radius/s.y||Math.abs(p.z-.5)>.5-radius/s.z)return
  // The nearest point in the orthographic view box bounds the distance
  // to every possible receiver. Keep tangencies and allow for Float32
  // rounding of projected coordinates, span and radius in the shader.
  const dx=Math.max(0,-p.x,p.x-1)*s.x
  const dy=Math.max(0,-p.y,p.y-1)*s.y
  const dz=Math.max(0,-p.z,p.z-1)*s.z
  const reach=radius+1e-6*(radius+s.x+s.y-s.z)
  if(dx*dx+dy*dy+dz*dz>reach*reach)return
  if(this.count===this.buffer.count){
   const next=makeBuffer(this.count*2)
   const pending=new Float32Array(next.array.length)
   pending.set(this.pending)
   this.pending=pending
   const viewLamps=new Float32Array(next.count*4)
   viewLamps.set(this.viewLamps)
   this.viewLamps=viewLamps
   this.buffer=next
   this.invalidate()
   this.lamps.geometry.dispose()
   this.lamps.geometry=footprints(next)
  }
  const slot=this.count++,i=slot*stride,data=this.pending
  p.toArray(data,i)
  data[i+3]=radius
  data[i+4]=power
  data[i+5]=color?.r??1
  data[i+6]=color?.g??.61
  data[i+7]=color?.b??.24
  // Zero-decay fixtures can store their head radius in world units as
  // negative colorDecay.w. Changes participate in the usual mask upload.
  data[i+8]=decay===0&&selfRadius>0?-selfRadius:Math.max(0,decay)
  // Axis length 0/1/2 marks omnidirectional, directed or canopy. Both
  // direction and canopy changes expire the cached mask through upload().
  if(direction){
   this.viewPoint.copy(direction).transformDirection(this.viewMatrix)
   if(canopy===true)this.viewPoint.multiplyScalar(2)
   this.viewPoint.toArray(data,i+9)
  }else data[i+9]=data[i+10]=data[i+11]=0
  const vp=this.viewPoint.set(x,y,z).applyMatrix4(this.viewMatrix),vi=slot*4
  this.viewLamps[vi]=vp.x
  this.viewLamps[vi+1]=vp.y
  this.viewLamps[vi+2]=vp.z
  this.viewLamps[vi+3]=radius
 }
 occludesSphere(worldCenter:T.Vector3,worldRadius:number):boolean{
  if(!this.count||worldRadius<0)return false
  const v=this.viewPoint.copy(worldCenter).applyMatrix4(this.viewMatrix)
  const lamps=this.viewLamps,end=this.count*4
  for(let i=0;i<end;i+=4){
   const lx=lamps[i],ly=lamps[i+1],lz=lamps[i+2],lr=lamps[i+3]
   const dx=v.x-lx,dy=v.y-ly
   const sum=lr+worldRadius
   // Small fittings often miss a moving actor in screen space alone.
   // The remaining squared depth gap can only increase this distance.
   const planar=dx*dx+dy*dy
   if(planar>sum*sum)continue
   const thickness=Math.min(2.5,Math.max(.65,.32*lr))
   const dz=v.z<lz?lz-v.z:v.z>lz+thickness?v.z-(lz+thickness):0
   if(planar+dz*dz<=sum*sum)return true
  }
  return false
 }
 occludesBox(worldBox:T.Box3):boolean{
  if(!this.count||worldBox.isEmpty())return false
  const b=this.viewBox.copy(worldBox).applyMatrix4(this.viewMatrix)
  const lamps=this.viewLamps,end=this.count*4
  for(let i=0;i<end;i+=4){
   const lx=lamps[i],ly=lamps[i+1],lz=lamps[i+2],lr=lamps[i+3]
   const dx=Math.max(0,b.min.x-lx,lx-b.max.x)
   const dy=Math.max(0,b.min.y-ly,ly-b.max.y)
   const planar=dx*dx+dy*dy
   if(planar>lr*lr)continue
   const thickness=Math.min(2.5,Math.max(.65,.32*lr))
   const dz=b.max.z<lz?lz-b.max.z:b.min.z>lz+thickness?b.min.z-(lz+thickness):0
   if(planar+dz*dz<=lr*lr)return true
  }
  return false
 }
 // Only commit after the capture succeeds. A skipped render may have
 // gathered completely different lights, even in slots now inactive.
 private upload(){
  const {buffer,pending}=this,data=buffer.array
  if(!buffer.version){
   // WebGL allocates the entire store on first use, including after growth.
   data.set(pending)
   buffer.needsUpdate=true
   return
  }
  const end=this.count*stride
  let start=-1,changed=false
  for(let i=0;i<end;i+=stride){
   let j=i
   while(j<i+stride&&data[j]===pending[j])j++
   if(j===i+stride){
    if(start>=0){buffer.addUpdateRange(start,i-start);start=-1}
    continue
   }
   if(start<0)start=i
   changed=true
   for(;j<i+stride;j++)data[j]=pending[j]
  }
  if(start>=0)buffer.addUpdateRange(start,end-start)
  if(changed)buffer.needsUpdate=true
 }
 get active(){return this.count>0}
 private mask?:T.WebGLRenderTarget
 private maskFailed=false
 private captureFailed=false
 private maskVersion=-1
 private maskCount=0
 private black=new T.Color(0)
 invalidate(){this.maskVersion=-1}
 private resize(r:T.WebGLRenderer){
  const {width,height}=r.domElement
  if(this.width!==width||this.height!==height){
   this.releaseTarget()
   this.width=width;this.height=height
  }
 }
 // Accumulate the same screen blend against black. Applying the result
 // to the backdrop uses 1 - product(1 - gain) for overlapping lamps.
 staticMask(r:T.WebGLRenderer,source:T.WebGLRenderTarget,rect:T.Vector4,shift:number){
  if(!this.count||r.getRenderTarget()!==null)return
  this.resize(r)
  if(this.maskFailed&&!this.target)return
  this.upload()
  const u=this.uniforms
  // Reuse the resolved capture if a live frame already needed it. Its
  // sRGB write/read pair round-trips the gain. Purely static views only
  // need a single-sample colour attachment, no additional depth buffer.
  let mask=this.target??this.mask
  if(mask&&this.maskVersion===this.buffer.version&&this.maskCount===this.count&&
     u.region.value.equals(rect)&&u.depthOffset.value===shift)return mask.texture
  const shadows=r.shadowMap.needsUpdate
  try{
   if(!mask){
    mask=new T.WebGLRenderTarget(this.width,this.height,{
     depthBuffer:false,generateMipmaps:false,minFilter:T.NearestFilter,magFilter:T.NearestFilter
    })
    r.setRenderTarget(mask)
    const gl=r.getContext()
    if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE){
     this.maskFailed=true
     r.setRenderTarget(null)
     mask.dispose()
     return
    }
    this.mask=mask
   }else r.setRenderTarget(mask)
   r.shadowMap.needsUpdate=false
   this.base.visible=false
   this.scene.background=this.black
   u.hasBackdrop.value=false
   u.backdropColor.value=u.backdropDepth.value=null
   u.region.value.copy(rect)
   u.depthOffset.value=shift
   u.span.value.x/=rect.z
   u.span.value.y/=rect.w
   u.colorMap.value=source.texture
   u.depthMap.value=source.depthTexture
   this.lamps.geometry.instanceCount=this.count
   r.render(this.scene,this.camera)
   this.maskVersion=this.buffer.version
   this.maskCount=this.count
   return mask.texture
  }finally{
   this.scene.background=null
   this.base.visible=true
   r.shadowMap.needsUpdate=shadows
   r.setRenderTarget(null)
  }
 }
 // Screen-blend after all transparent draws, just like the live light draw.
 overlay(r:T.WebGLRenderer,mask:T.Texture){
  const auto=r.autoClear,uniform=this.gains.material.uniforms.mask
  try{
   this.base.visible=this.lamps.visible=false
   uniform.value=mask
   this.gains.visible=true
   r.autoClear=false
   r.render(this.scene,this.camera)
  }finally{
   this.base.visible=this.lamps.visible=true
   this.gains.visible=false
   uniform.value=null
   r.autoClear=auto
  }
 }
 // Keep the capture between night views, even on a pan across an empty
 // stretch. Return its multisample storage once the lamps turn off.
 releaseTarget(){
  this.width=this.height=0
  this.mask?.dispose()
  this.mask=undefined
  this.maskFailed=this.captureFailed=false
  this.invalidate()
  this.target?.dispose()
  this.target=undefined
  this.uniforms.colorMap.value=this.uniforms.depthMap.value=null
  this.uniforms.backdropColor.value=this.uniforms.backdropDepth.value=null
 }
 private width=0
 private height=0
 private allocate(r:T.WebGLRenderer){
  this.resize(r)
  if(this.target||this.captureFailed)return
  const {width,height}=this
  this.mask?.dispose()
  this.mask=undefined
  this.invalidate()
  if(width<=0||height<=0||Math.max(width,height)>r.capabilities.maxTextureSize)return
  // Match the map's antialiasing tier. Try a single sample if the GPU
  // rejects this MSAA format.
  const gl=r.getContext()
  let samples=this.multisample?Math.min(4,r.capabilities.maxSamples):0
  for(;;){
   const t=new T.WebGLRenderTarget(width,height,{
    colorSpace:T.SRGBColorSpace,generateMipmaps:false,samples,
    depthTexture:new T.DepthTexture(width,height,T.UnsignedIntType)
   })
   try{
    r.setRenderTarget(t)
    if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE){
     this.target=t
     return
    }
   }finally{
    r.setRenderTarget(null)
    if(!this.target)t.dispose()
   }
   if(!samples){this.captureFailed=true;return}
   samples=0
  }
 }
 render(r:T.WebGLRenderer,draw:()=>void,source?:T.WebGLRenderTarget,rect?:T.Vector4,shift=0){
  if(!this.count||r.getRenderTarget()!==null)return draw()
  this.allocate(r)
  if(!this.target)return draw()
  this.invalidate()
  this.uniforms.region.value.set(0,0,1,1)
  this.uniforms.depthOffset.value=0
  this.uniforms.colorMap.value=this.target.texture
  this.uniforms.depthMap.value=this.target.depthTexture
  this.uniforms.hasBackdrop.value=!!source
  this.uniforms.backdropColor.value=source?.texture??null
  this.uniforms.backdropDepth.value=source?.depthTexture??null
  if(rect)this.uniforms.backdropRect.value.copy(rect)
  this.uniforms.backdropShift.value=shift
  try{
   r.setRenderTarget(this.target)
   draw()
  }finally{
   r.setRenderTarget(null)
  }
  this.upload()
  this.lamps.geometry.instanceCount=this.count
  r.render(this.scene,this.camera)
 }
 dispose(){
  this.releaseTarget()
  this.count=0
  this.base.geometry.dispose()
  this.base.material.dispose()
  this.gains.material.dispose()
  this.lamps.geometry.dispose()
  this.lamps.material.dispose()
 }
}
