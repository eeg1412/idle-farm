import * as T from 'three'
import {plots} from '../game/harbor.ts'
import {withinTourismRange} from '../game/parking.ts'
import {boardOffset,boardWidth,plotWidth} from './plot-grid'

const lift=1.42, bob=.17
export const decorationPeakLift=lift+bob
export const tourismOrder={ground:1,grid:2,model:3} as const

// Three draws its entire transparent queue after the solid bricks. Blend
// the ground in the opaque queue instead, after the town but before the
// grid and lifted model. Keep the same source-over colour and alpha.
function blendGround(material:T.Material){
 material.transparent=false
 material.blending=T.CustomBlending
 material.blendSrc=T.SrcAlphaFactor
 material.blendDst=T.OneMinusSrcAlphaFactor
 material.blendSrcAlpha=T.OneFactor
 material.blendDstAlpha=T.OneMinusSrcAlphaFactor
}

// Both the shadow and the selection outline stay on the grass as the model lifts.
function surface(geometry:T.PlaneGeometry,rim:boolean,halfWidth:number,halfDepth:number){
 const material=new T.ShaderMaterial({
  transparent:true,depthWrite:false,
  uniforms:{halfExtent:{value:new T.Vector2(halfWidth,halfDepth)},pulse:{value:0},rim:{value:rim}},
  vertexShader:`
   varying vec2 offset;
   void main(){
    offset=position.xz;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,
  fragmentShader:`
   varying vec2 offset;
   uniform vec2 halfExtent;
   uniform float pulse;
   uniform bool rim;
   void main(){
    vec2 q=abs(offset)-halfExtent+.28;
    float d=length(max(q,0.))+min(max(q.x,q.y),0.)-.28;
    if(rim){
     float r=abs(d+.11);
     float aa=clamp(fwidth(d)*.5,.01,.25);
     float edge=1.-smoothstep(.11-aa,.11+aa,r);
     float halo=exp(-6.*r)*(.54+.28*pulse);
     vec3 gold=mix(vec3(1.,.36,.012),vec3(1.,.86,.26+.27*pulse),edge);
     gl_FragColor=vec4(gold,mix(halo,1.,edge));
    }else{
     float cover=1.-smoothstep(-.85,.48,d);
     gl_FragColor=vec4(.018,.012,.006,cover*(.43-.07*pulse));
    }
    #include <colorspace_fragment>
   }`
 })
 return new T.Mesh(geometry,material)
}

// Coverage uses the same plot centres as the visitors, including occupied
// sites. A separate board per hit leaves roads and the one-stud gaps clear.
function tourismGuide(){
 const plane=new T.PlaneGeometry(boardWidth,boardWidth).rotateX(-Math.PI/2)
 const material=new T.MeshBasicMaterial({
  color:0x35edff,opacity:.25,depthTest:false,depthWrite:false
 })
 blendGround(material)
 const mesh=new T.InstancedMesh(plane,material,plots.length)
 mesh.count=0
 mesh.renderOrder=-1
 const matrix=new T.Matrix4()
 function move(x:number,z:number){
  const center={x:x-boardOffset,z:z-boardOffset}
  mesh.count=0
  for(const plot of plots){
   if(!withinTourismRange(center,plot))continue
   mesh.setMatrixAt(mesh.count++,matrix.makeTranslation(plot.x-center.x,0,plot.z-center.z))
  }
  mesh.instanceMatrix.needsUpdate=true
  mesh.computeBoundingSphere()
 }
 function dispose(){
  mesh.dispose()
  plane.dispose()
  material.dispose()
 }
 return {mesh,move,dispose}
}

// Project the actual brick vertices onto the screen's up axis. A box
// around a tree would put the controls well above its tapered crown.
export function projectedHeight(model:T.Group,camera:T.OrthographicCamera){
 model.updateWorldMatrix(true,true)
 const origin=new T.Vector3().setFromMatrixPosition(model.matrixWorld).applyMatrix4(camera.matrixWorldInverse)
 const view=new T.Matrix4(),matrix=new T.Matrix4()
 let top=0
 model.traverseVisible(mesh=>{
  if(!(mesh instanceof T.InstancedMesh)||mesh.name==='ornament-halo')return
  const vertices=mesh.geometry.getAttribute('position')
  view.multiplyMatrices(camera.matrixWorldInverse,mesh.matrixWorld)
  for(let i=0;i<mesh.count;i++){
   mesh.getMatrixAt(i,matrix)
   const e=matrix.premultiply(view).elements
   const base=e[13]-origin.y
   for(let j=0;j<vertices.count;j++){
    top=Math.max(top,base+e[1]*vertices.getX(j)+e[5]*vertices.getY(j)+e[9]*vertices.getZ(j))
   }
  }
 })
 return top
}

export class DecorationPlacement extends T.Group{
 private plane:T.PlaneGeometry
 private footprint=new T.Group()
 private shadow:T.Mesh<T.PlaneGeometry,T.ShaderMaterial>
 private rim:T.Mesh<T.PlaneGeometry,T.ShaderMaterial>
 private twoPlots:boolean
 private orientation=new T.Quaternion()
 private turn=NaN
 private height=0
 private model:T.Group
 private guide?:ReturnType<typeof tourismGuide>
 private originalOrders?:Map<T.Object3D,number>
 constructor(model:T.Group,showRange=false,twoPlots=false){
  super()
  this.model=model
  this.twoPlots=twoPlots
  const depth=twoPlots?boardWidth+plotWidth:boardWidth
  const centerZ=twoPlots?-plotWidth/2:0
  this.plane=new T.PlaneGeometry(boardWidth+1.4,depth+1.4).rotateX(-Math.PI/2)
  this.shadow=surface(this.plane,false,boardWidth/2,depth/2)
  this.rim=surface(this.plane,true,boardWidth/2,depth/2)
  this.shadow.position.set(0,.008,centerZ)
  this.rim.position.set(0,.014,centerZ)
  this.rim.renderOrder=1
  this.footprint.add(this.shadow,this.rim)
  this.add(this.footprint)
  if(showRange){
   this.renderOrder=tourismOrder.ground
   blendGround(this.shadow.material)
   blendGround(this.rim.material)
   this.guide=tourismGuide()
   this.add(this.guide.mesh)
   // Each nested Group replaces its parent's groupOrder in WebGLRenderer.
   const orders=this.originalOrders=new Map<T.Object3D,number>()
   model.traverse(node=>{
    if(!(node as T.Group).isGroup)return
    orders.set(node,node.renderOrder)
    node.renderOrder=tourismOrder.model
   })
  }
 }
 tick(time:number,liftScale=1){
  const wave=Math.sin(time*3)
  const {position,rotation}=this.model
  if(this.guide&&(!this.guide.mesh.count||this.position.x!==position.x||this.position.z!==position.z)){
   this.guide.move(position.x,position.z)
  }
  this.position.set(position.x,0,position.z)
  if(this.twoPlots)this.footprint.rotation.y=rotation.y
  position.y=(lift+bob*wave)*liftScale
  this.shadow.material.uniforms.pulse.value=this.rim.material.uniforms.pulse.value=.5+.5*wave
 }
 anchor(camera:T.OrthographicCamera,w:number,h:number){
  const {rotation,position}=this.model
  if(this.turn!==rotation.y||this.orientation.angleTo(camera.quaternion)>1e-6){
   this.height=projectedHeight(this.model,camera)
   this.orientation.copy(camera.quaternion)
   this.turn=rotation.y
  }
  const p=new T.Vector3(position.x,decorationPeakLift,position.z).project(camera)
  return {x:(1+p.x)*w/2,y:(1-p.y)*h/2-this.height*camera.projectionMatrix.elements[5]*h/2-8}
 }
 dispose(){
  this.removeFromParent()
  this.plane.dispose()
  this.shadow.material.dispose()
  this.rim.material.dispose()
  this.guide?.dispose()
  this.originalOrders?.forEach((order,node)=>{node.renderOrder=order})
 }
}
