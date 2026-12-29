import * as T from 'three'
import {district} from '../game/harbor-land.ts'
import {boardWidth,plotWidth} from './plot-grid.ts'

export const lineLift=.7,lineBob=.12
export const clampZoom=(zoom:number)=>T.MathUtils.clamp(zoom,.58,5.5)
export const cameraLimits={
 left:4-district.halfWidth,right:district.halfWidth-4,
 back:district.back+5,front:36
}

function room(position:number,direction:number,min:number,max:number){
 if(!direction)return Infinity
 return ((direction>0?max:min)-position)/direction
}

type Pose={cx:number,cz:number,zoom:number}
type View=Pose & {
 w:number,h:number,scale:number,angle:number,elevation:number,camera:T.OrthographicCamera
}

// Only the initial selection needs a fit. Project each visible brick batch's
// bounds once, excluding the separate range overlay, ground rim and lights.
function destination(view:View,model:T.Group,peak:number,top:number,bottom:number):Pose{
 const {w,h,angle,elevation,camera}=view
 const sn=Math.sin(angle),cs=Math.cos(angle),up=Math.sin(elevation)
 const {x,z}=model.position
 let halfWidth=boardWidth*(Math.abs(sn)+Math.abs(cs))/2
 const below=halfWidth*up
 let above=below
 model.updateWorldMatrix(true,true)
 const origin=new T.Vector3().setFromMatrixPosition(model.matrixWorld).applyMatrix4(camera.matrixWorldInverse)
 const matrix=new T.Matrix4(),box=new T.Box3()
 model.traverseVisible(mesh=>{
  if(!(mesh instanceof T.InstancedMesh)||!mesh.count||mesh.material instanceof T.ShaderMaterial)return
  if(!mesh.boundingBox)mesh.computeBoundingBox()
  matrix.multiplyMatrices(camera.matrixWorldInverse,mesh.matrixWorld)
  box.copy(mesh.boundingBox!).applyMatrix4(matrix)
  halfWidth=Math.max(halfWidth,origin.x-box.min.x,box.max.x-origin.x)
  above=Math.max(above,box.max.y-origin.y+peak*Math.cos(elevation))
 })

 // Keep a neighbouring plot on each side along the shorter free axis.
 // Preserve a closer view unless the raised preview or board would be cut.
 const space=bottom-top,baseScale=view.scale/view.zoom
 const preferred=Math.min(w,space)/(3*plotWidth)
 // A roof on the last row can hit the HUD before we run out of screen
 // height: the camera cannot move farther back to lower it in the frame.
 const {left,right,back,front}=cameraLimits
 const backward=Math.min(room(x,-sn,left,right),room(z,-cs,back,front))
 const ahead=Math.min(room(x,sn,left,right),room(z,cs,back,front))
 const fit=Math.min(w/(2*halfWidth),space/(above+below),
  above>backward*up?(h/2-top)/(above-backward*up):Infinity,
  below>ahead*up?(bottom-h/2)/(below-ahead*up):Infinity)
 const zoom=clampZoom(Math.min(fit,Math.max(view.scale,preferred))/baseScale)
 const scale=baseScale*zoom
 // The ground centre aims at the clear area's midpoint. Shift it down
 // only as far as needed for a tall roof to clear the top bar.
 const boardY=Math.min(bottom-below*scale,Math.max((top+bottom)/2,top+above*scale))
 const forward=T.MathUtils.clamp((h/2-boardY)/(scale*up),-backward,ahead)
 return {cx:x+forward*sn,cz:z+forward*cs,zoom}
}

// Slides the camera across the map to a building picked on a management page. Zoom and heading stay.
export class CameraGlide{
 arrived:boolean
 private start:{cx:number,cz:number}
 private target:{cx:number,cz:number}
 private duration:number
 private previous?:number
 private elapsed=0
 constructor(start:{cx:number,cz:number},target:{cx:number,cz:number}){
  this.start={cx:start.cx,cz:start.cz}
  this.target={cx:target.cx,cz:target.cz}
  const distance=Math.hypot(target.cx-start.cx,target.cz-start.cz)
  this.arrived=distance<.01
  // The closing drawer covers the first 200 ms. The far end of the map is about 450 away.
  this.duration=Math.min(1300,600+2*distance)
 }
 finish(view:Pose){Object.assign(view,this.target);this.arrived=true}
 advance(view:Pose,now:number){
  if(this.arrived)return true
  this.elapsed+=T.MathUtils.clamp(now-(this.previous??now),0,120)
  this.previous=now
  const t=T.MathUtils.smoothstep(this.elapsed,0,this.duration)
  if(t===1){this.finish(view);return true}
  view.cx=T.MathUtils.lerp(this.start.cx,this.target.cx,t)
  view.cz=T.MathUtils.lerp(this.start.cz,this.target.cz,t)
  return false
 }
}

export class PlacementFocus{
 private start:Pose
 private target:Pose
 private previous?:number
 private elapsed=0
 constructor(view:View,model:T.Group,peak:number,top:number,bottom:number){
  const {cx,cz,zoom}=view
  this.start={cx,cz,zoom}
  this.target=destination(view,model,peak,top,bottom)
 }
 finish(view:Pose){Object.assign(view,this.target)}
 advance(view:Pose,now:number){
  const a=this.start,b=this.target
  if(Math.abs(a.cx-b.cx)<1e-8&&Math.abs(a.cz-b.cz)<1e-8&&Math.abs(a.zoom-b.zoom)<1e-8)return true
  // Start on the first map frame. The drawer's 200 ms exit occupies the
  // first half, leaving the second half visible on the unobstructed map.
  // Match Harbor.frame's 120 ms delta cap if the first bake stalls.
  this.elapsed+=T.MathUtils.clamp(now-(this.previous??now),0,120)
  this.previous=now
  const t=T.MathUtils.smoothstep(this.elapsed,0,400)
  if(t===1){this.finish(view);return true}
  view.zoom=T.MathUtils.lerp(a.zoom,b.zoom,t)
  // Interpolate projected positions: a large zoom must not first drive
  // a distant selection even farther out of the viewport.
  const weight=t*b.zoom/view.zoom
  view.cx=T.MathUtils.lerp(a.cx,b.cx,weight)
  view.cz=T.MathUtils.lerp(a.cz,b.cz,weight)
  return false
 }
}
