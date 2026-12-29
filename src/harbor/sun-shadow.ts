import * as T from 'three'

export type ShadowMotion='idle'|'adaptive'|'traffic'|'gulls'
// Where the colour pass gets its static shadow: drawn along with it, left
// from the pass before, or staged one frame ahead.
export type StaticShadow='redraw'|'keep'|'staged'

// Snap a camera in its own image plane, preserving depth and direction.
export function pixelShift(position:T.Vector3,axis:T.Vector3,pitch:number){
 const offset=position.dot(axis)
 return Math.round(offset/pitch)*pitch-offset
}

const worldUp=new T.Vector3(0,1,0)
// Use the shadow camera's margin as the reference caster height.
const shadowMargin=12
const maxSunChord=2*Math.sin(.007/2)

export class SunShadow {
 strength=-1
 baked:T.DirectionalLightShadow=new T.DirectionalLight().shadow
 readonly uniforms={shadowDepthScale:{value:1},shadowPlaneScale:{value:1}}
 private light:T.DirectionalLight
 // The map that stage() draws into. It trades places with the baked one.
 private spare?:T.DirectionalLightShadow
 private stagedSun?:T.Vector3
 private sunDirection=worldUp.clone()
 private sampledSun=new T.Vector3()
 private sunX=new T.Vector3(1,0,0)
 private sunY=new T.Vector3(0,0,-1)
 private rotation=new T.Quaternion()
 private sunDistance=181
 private lastShadow=-Infinity
 private lastMotion:ShadowMotion='idle'
 private tracking=false
 private rebakePixels=.5
 private rebakeChord=maxSunChord
 private trafficPixels=.5
 private minIntervalMs=0

 constructor(light:T.DirectionalLight){
  this.light=light
 }

 configure(opts:{rebakePixels:number,rebakeAngle:number,trafficPixels:number,minIntervalMs:number}):void{
  this.rebakePixels=opts.rebakePixels
  this.rebakeChord=2*Math.sin(opts.rebakeAngle/2)
  this.trafficPixels=opts.trafficPixels
  this.minIntervalMs=opts.minIntervalMs
 }

 // Keep the last baked direction until the same view can be relit in full.
 sample(direction:readonly number[],strength:number):boolean{
  if(strength>0)this.sampledSun.fromArray(direction).normalize()
  return (strength>0)!==(this.strength>0)||Math.abs(strength-this.strength)>.007
 }

 moved(c:T.OrthographicCamera,pitchX:number,pitchY:number):boolean{
  const a=this.sunDirection,b=this.sampledSun
  const chordSq=a.distanceToSquared(b)
  // Bound the common direction error even when the shadow is foreshortened.
  if(chordSq>=this.rebakeChord*this.rebakeChord)return true
  const s=this.light.shadow,extent=s.camera.right
  const halfTexel=extent/s.mapSize.x
  // A ray of length L moves at most L times the direction chord in the
  // light plane. Limit the reference ray to the cached half-span at sunset.
  const altitude=Math.min(a.y,b.y)
  const reach=altitude>0?Math.min(extent,shadowMargin/altitude):extent
  if(chordSq*reach*reach<halfTexel*halfTexel)return false
  if(altitude<=0)return true
  // A caster at H projects to ground at -H * sun.xz / sun.y. Compare the
  // displacement in physical screen pixels, retaining the common denominator
  // on the right so neither the zenith nor grazing rays need an angle or slope.
  const dx=shadowMargin*(a.x*b.y-b.x*a.y),dz=shadowMargin*(a.z*b.y-b.z*a.y)
  const e=c.matrixWorld.elements
  const x=(dx*e[0]+dz*e[2])/pitchX,y=(dx*e[4]+dz*e[6])/pitchY
  const pixelLimit=this.rebakePixels*a.y*b.y
  return x*x+y*y>=pixelLimit*pixelLimit
 }

 orient(v:T.OrthographicCamera,strength:number,direction=this.sampledSun){
  const light=this.light,s=light.shadow
  this.strength=strength
  // The direct light already includes the daylight fade.
  s.intensity=strength>0?1:0
  if(strength>0){
   this.sunDirection.copy(direction)
   // Rotate the whole image plane from overhead to avoid a flip at zenith.
   this.rotation.setFromUnitVectors(worldUp,this.sunDirection)
   this.sunX.set(1,0,0).applyQuaternion(this.rotation)
   this.sunY.crossVectors(this.sunDirection,this.sunX)
  }
  s.camera.up.copy(this.sunY)
  // The map camera has no roll. The largest absolute corner projection
  // is the sum of the two projected ground rectangle half-edge lengths.
  const e=v.matrixWorld.elements
  const groundHalfHeight=Math.min(v.far,v.top/Math.abs(e[9]))
  const projection=(axis:T.Vector3)=>v.right*Math.abs(axis.x*e[0]+axis.z*e[2])
    +groundHalfHeight*Math.abs(axis.z*e[0]-axis.x*e[2])
  const baseline=Math.max(v.right,v.top)*1.54
  const extent=Math.ceil(Math.max(baseline,projection(this.sunX),projection(this.sunY)))+shadowMargin
  // A low sun can put distant corners on the depth axis even when their
  // projection occupies very few texels.
  const depth=Math.ceil(Math.max(baseline,Math.hypot(v.right,groundHalfHeight)))+shadowMargin
  this.sunDistance=Math.max(181,depth+1)
  light.position.copy(light.target.position).addScaledVector(this.sunDirection,this.sunDistance)
  const far=Math.max(345,this.sunDistance+depth)
  Object.assign(s.camera,{left:-extent,right:extent,bottom:-extent,top:extent,near:.5,far})
  s.camera.updateProjectionMatrix()
  this.uniforms.shadowDepthScale.value=(345-.5)/(far-.5)
  this.uniforms.shadowPlaneScale.value=2*extent/(far-.5)
 }

 aim(cx:number,cz:number){
  const {light,sunX,sunY}=this
  const s=light.shadow,extent=s.camera.right
  const center=light.target.position.set(cx,0,cz)
  center.addScaledVector(sunX,pixelShift(center,sunX,2*extent/s.mapSize.x))
  center.addScaledVector(sunY,pixelShift(center,sunY,2*extent/s.mapSize.y))
  light.position.copy(center).addScaledVector(this.sunDirection,this.sunDistance)
 }

 get staged(){return !!this.stagedSun}
 unstage(){this.stagedSun=undefined}

 // Draw the static casters under the sampled sun into the spare map. The
 // light, its live shadow and the uniforms are the committed ones again
 // afterwards. commitStaged() with the same view repeats the same matrices.
 stage(v:T.OrthographicCamera,cx:number,cz:number,render:(shadow:T.DirectionalLightShadow)=>void){
  const {light}=this,dynamic=light.shadow
  const committed=this.sunDirection.clone(),next=this.sampledSun.clone()
  const position=light.position.clone(),target=light.target.position.clone()
  const spare=this.spare??=new T.DirectionalLight().shadow
  this.orient(v,this.strength,next)
  this.aim(cx,cz)
  this.match(spare)
  light.shadow=spare
  try{
   render(spare)
  }finally{
   light.shadow=dynamic
   this.orient(v,this.strength,committed)
   light.target.position.copy(target)
   light.position.copy(position)
  }
  this.stagedSun=next
 }

 commitStaged(v:T.OrthographicCamera,strength:number){
  this.orient(v,strength,this.stagedSun)
 }

 private match(shadow:T.DirectionalLightShadow){
  const dynamic=this.light.shadow
  shadow.camera.copy(dynamic.camera)
  shadow.mapSize.copy(dynamic.mapSize)
  shadow.intensity=dynamic.intensity
  shadow.bias=dynamic.bias
  shadow.normalBias=dynamic.normalBias
  shadow.radius=dynamic.radius
 }

 // The caller restores the returned live shadow in its render-pass finally.
 beginBake(source:StaticShadow):T.DirectionalLightShadow{
  const dynamic=this.light.shadow
  if(source==='staged'){
   const ready=this.spare!
   this.spare=this.baked
   this.baked=ready
   this.unstage()
  }else if(source==='redraw')this.match(this.baked)
  this.light.shadow=this.baked
  // The live map starts from a copy of the static one.
  if(source!=='keep')this.restart()
  return dynamic
 }

 reset(){
  this.baked.dispose()
  this.baked=new T.DirectionalLight().shadow
  this.spare?.dispose()
  this.spare=undefined
  this.unstage()
  this.restart()
 }

 restart(){
  this.lastShadow=-Infinity
  this.lastMotion='idle'
  this.tracking=false
 }

 peekDue(now:number,motion:ShadowMotion,frameTime:number,speed=0):boolean{
  // Three binds the combined map even at night. Initialize a missing map
  // once; the first daylight bake restarts the schedule.
  if(this.strength<=0)return !this.light.shadow.map
  // Match visible gull shadows to the current wing pose. The motion change
  // below clears the last shadow immediately when the flock leaves.
  if(motion==='gulls')return true
  // Speed is measured in screen pixels per second. Keep the adaptive
  // interval for slow traffic and shorten it to the configured pixel budget
  // for fast vehicles. A stop must still cast the final pose, even within a frame.
  const tracking=speed>0
  const adaptive=Math.max(this.minIntervalMs,T.MathUtils.clamp(frameTime*3.5,55,112))
  const interval=tracking?Math.max(this.minIntervalMs,Math.min(adaptive,(this.trafficPixels*1000)/speed)):adaptive
  const due=motion!==this.lastMotion||tracking!==this.tracking||
    ((motion!=='idle'||tracking)&&now-this.lastShadow>=interval)
  return !(!due&&Number.isFinite(this.lastShadow)&&this.light.shadow.map)
 }

 updateDue(now:number,motion:ShadowMotion,frameTime:number,speed=0):boolean{
  if(!this.peekDue(now,motion,frameTime,speed))return false
  if(this.strength<=0)return true
  this.lastShadow=now
  this.lastMotion=motion
  this.tracking=speed>0
  return true
 }
}
