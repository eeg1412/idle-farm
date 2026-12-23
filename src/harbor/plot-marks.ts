import * as T from 'three'
import {showsTourismRange} from '../game/parking.ts'
import {brickPlastic,flatInstances} from './bricks'
import {tourismOrder} from './placement'
import {boardOffset,boardWidth} from './plot-grid'

type Plot={x:number,z:number}
export type PlotMark={x:number,z:number,w?:number,d?:number,selected?:boolean}
const pale=new T.Color(0xcdffbd),yellow=new T.Color(0xffdf33)
// Match flatInstances' shared town plastic without changing its depth state.
const rangePlastic=brickPlastic()
rangePlastic.depthWrite=false

// A zoom changes the border width as well as the visible plots. Reuse
// both instance buffers and write only the six unrotated flats per plot.
export class PlotMarks extends T.Group{
 readonly plots:PlotMark[]=[]
 private mesh?:T.InstancedMesh
 private plastic?:T.InstancedMesh['material']
 private readonly pose=new T.Matrix4()

 hide(){
  this.plots.length=0
  this.visible=false
 }
 draw(edit:Plot & {kind:string},line:number){
  const count=this.plots.length*6
  this.visible=count>0
  if(!count)return
  if(!this.mesh||this.mesh.instanceMatrix.count<count){
   this.mesh?.removeFromParent()
   this.mesh?.dispose()
   const capacity=2**Math.ceil(Math.log2(count))
   const mesh=this.mesh=flatInstances(capacity)
   this.plastic=mesh.material
   mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
   mesh.instanceColor=new T.InstancedBufferAttribute(new Float32Array(capacity*3),3)
   mesh.instanceColor.setUsage(T.DynamicDrawUsage)
   this.add(mesh)
  }
  const mesh=this.mesh,colors=mesh.instanceColor!
  const range=showsTourismRange(edit.kind)
  this.renderOrder=range?tourismOrder.grid:0
  // During the parking fade the deck starts at ground level. Test the
  // town depth as usual, but don't let the grid cut into the rising deck.
  mesh.material=range?rangePlastic:this.plastic!
  mesh.count=count
  const cross=Math.min(1.2,Math.max(.45,2*line)),arm=Math.min(3.2,Math.max(1.8,4*cross))
  let i=0
  const flat=(x:number,z:number,w:number,d:number,color:T.Color)=>{
   mesh.setMatrixAt(i,this.pose.makeScale(w,.022,d).setPosition(x,.012+.022/2,z))
   mesh.setColorAt(i++,color)
  }
  for(const p of this.plots){
   const x=p.x+boardOffset,z=p.z+boardOffset
   const w=p.w??boardWidth,d=p.d??boardWidth
   const edgeX=(w-line)/2,edgeZ=(d-line)/2
   const c=(p.selected??(p.x===edit.x&&p.z===edit.z))?yellow:pale
   for(let s=-1;s<=1;s+=2){
    flat(x,z+s*edgeZ,w,line,c)
    flat(x+s*edgeX,z,line,d-2*line,c)
   }
   flat(x,z,arm,cross,c)
   flat(x,z,cross,arm,c)
  }
  for(const attribute of [mesh.instanceMatrix,colors]){
   attribute.clearUpdateRanges()
   attribute.addUpdateRange(0,count*attribute.itemSize)
   attribute.needsUpdate=true
  }
  mesh.boundingBox=null
  mesh.computeBoundingSphere()
 }
}
