import * as T from 'three'
import type {Twilight} from './day-cycle'
import {everyJob,type ProgramJob} from './program-warmup.ts'

// Display-space endpoints. Each channel has gain + lift <= 1, and the
// weights below form a convex mix with the unfiltered picture.
function grade(r:number,g:number,b:number,lr:number,lg:number,lb:number){
 return {gainDelta:new T.Vector3(r-1,g-1,b-1),lift:new T.Vector3(lr,lg,lb)}
}
const mist=grade(.86,.89,.91, .060,.078,.090)
const apricot=grade(.908,.868,.85, .092,.064,.062)
const amber=grade(.942,.914,.865, .058,.033,.012)
const violet=grade(.913,.881,.936, .054,.025,.064)
const dayRain=grade(.782,.826,.86, .074,.096,.125)
const nightRain=grade(.882,.906,.942, .016,.026,.043)

export class Atmosphere {
 private scene=new T.Scene()
 private camera=new T.Camera()
 private gain=new T.Vector3()
 private lift=new T.Vector3()
 private geometry=new T.BufferGeometry()
 private material=new T.ShaderMaterial({
  uniforms:{lift:{value:this.lift}},
  depthTest:false,depthWrite:false,toneMapped:false,transparent:true,
  blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.ConstantColorFactor,
  blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor,
  vertexShader:`void main(){gl_Position=vec4(position,1.);}`,
  fragmentShader:`
   uniform vec3 lift;
   void main(){gl_FragColor=vec4(lift,0.);}
  `
 })
 constructor(){
  this.geometry.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3))
  const triangle=new T.Mesh(this.geometry,this.material)
  triangle.frustumCulled=false
  this.scene.add(triangle)
 }
 prepare(r:T.WebGLRenderer){
  r.compile(this.scene,this.camera)
 }
 // The filter only ever draws to the default framebuffer.
 programJobs():ProgramJob[]{
  return everyJob(this.scene,this.camera,[false])
 }
 draws({dawn,sunrise,sunset,dusk}:Twilight,rain:number):boolean{
  return !!(dawn+sunrise+sunset+dusk)||!!rain
 }
 private mix(tint:typeof mist,weight:number){
  this.gain.addScaledVector(tint.gainDelta,weight)
  this.lift.addScaledVector(tint.lift,weight)
 }
 draw(r:T.WebGLRenderer,twilight:Twilight,night:number,rain:number):void{
  if(r.getRenderTarget()!==null||!this.draws(twilight,rain))return
  const {dawn,sunrise,sunset,dusk}=twilight
  const envelope=dawn+sunrise+sunset+dusk

  this.gain.set(1,1,1)
  this.lift.set(0,0,0)
  // Share the overlap between the clock (40%) and rain (60%) so a
  // downpour at sunset keeps both hues without applying two filters.
  if(envelope){
   const weight=1-.6*rain
   this.mix(mist,weight*dawn)
   this.mix(apricot,weight*sunrise)
   this.mix(amber,weight*sunset)
   this.mix(violet,weight*dusk)
  }
  if(rain){
   const weight=rain*(1-.4*envelope)
   this.mix(dayRain,weight*(1-night))
   this.mix(nightRain,weight*night)
  }
  this.material.blendColor.setRGB(this.gain.x,this.gain.y,this.gain.z)
  // Keep the map's clear/depth contents and count this one additional
  // draw. Three's frame stamp must advance normally for instance uploads.
  const clear=r.autoClear,reset=r.info.autoReset,shadows=r.shadowMap.needsUpdate
  try{
   r.autoClear=false
   r.info.autoReset=false
   r.shadowMap.needsUpdate=false
   r.render(this.scene,this.camera)
  }finally{
   r.autoClear=clear
   r.info.autoReset=reset
   r.shadowMap.needsUpdate=shadows
  }
 }
 dispose(){
  this.geometry.dispose()
  this.material.dispose()
 }
}
