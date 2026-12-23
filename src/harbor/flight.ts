import * as T from 'three'
import {airParcel} from './airparcel'
import type {LocalLightPass} from './local-light-pass'

type Center={x:number,y:number,z:number,t:number}
type Project=(x:number,y:number,z:number)=>{x:number,y:number}
export class HarborFlight {
 root=new T.Group()
 private current?:ReturnType<typeof airParcel>
 private skin=-1
 private available=false
 private zone=new T.Box3()
 private center=new T.Vector3()
 private size=new T.Vector3()
 private project:Project
 constructor(project:Project){this.project=project;this.root.visible=false}
 // Same speed and oscillation period as the original surprise. Flight lanes
 // lie over public streets. No screen coordinate feeds back into the route.
 pose(balloon:any):Center{
  const t=balloon.elapsed/1000
  const phase=(balloon.phase+t*.018)%1.6
  return {x:100*(Math.min(phase,1.6-phase)-.4),y:8.12+.47*Math.sin(t*2*Math.PI/2.8),
    z:balloon.lane+.57*Math.sin(t*.48+balloon.phase),t}
 }
 lane(){return [-30,-10,10,27][Math.floor(Math.random()*4)]}
 paint(pose:Center|undefined,skin:number,pop:number,available:boolean){
  this.root.visible=!!pose
  this.available=available&&!!pose
  // Three's compile() traverses hidden children too. Keep an inactive
  // parcel for reuse without including its materials in scene warm-up.
  if(!pose){
   this.current?.root.removeFromParent()
   return
  }
  if(!this.current||this.skin!==skin){
   this.current?.dispose()
   this.current=airParcel(skin)
   this.skin=skin
  }
  if(!this.current.root.parent)this.root.add(this.current.root)
  this.root.position.set(pose.x,pose.y+pop*.8,pose.z)
  this.current.tick(pose.t+pop*.24,pop)
 }
 light(power:number){
  if(this.root.visible)this.current?.light(power)
 }
 addLights(pass:LocalLightPass){
  if(this.root.visible)this.current?.addLights(pass)
 }
 anchor(p:Center){return this.project(p.x,p.y+4.5,p.z)}
 hit(ray:T.Ray,scale:number){
  if(!this.available||!this.root.visible)return Infinity
  const padding=Math.min(1.25,5/scale)
  const test=(height:number,w:number,h:number)=>{
   this.center.copy(this.root.position);this.center.y+=height
   this.zone.setFromCenterAndSize(this.center,this.size.set(w+padding,h+padding,w+padding))
   const p=ray.intersectBox(this.zone,this.center)
   return p?p.distanceTo(ray.origin):Infinity
  }
  return Math.min(test(4.1,3.56,3.68),test(1.12,2.27,2.38))
 }
}
