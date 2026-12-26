import * as T from 'three'
import { persistentContext2D } from '../gl-ui/index.ts'

export const signIconName='line-sign-icon'
type SignIcon=T.Mesh<T.PlaneGeometry,T.MeshBasicMaterial>
export type ProductIcon=T.Sprite|SignIcon
export function isSignIcon(node:T.Object3D):node is SignIcon{
 return node.name===signIconName&&node instanceof T.Mesh
}

// Batch product sprites and fixed signs into padded pages at map scale. Close-ups
// keep the source textures. No network fetch, readback or persistent bitmap.
const side=1024,cell=128,margin=8,columns=side/cell
const vertexShader=`
attribute vec4 anchorAlpha;
varying float opacity;
varying vec2 labelUV;
void main(){
 vec4 point;
 if(anchorAlpha.w>0.5){
  point=modelViewMatrix*instanceMatrix*vec4(position,1.0);
 }else{
  point=modelViewMatrix*instanceMatrix[3];
  vec2 scale=vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz));
  point.xy+=(position.xy+vec2(.5)-anchorAlpha.xy)*scale;
 }
 opacity=anchorAlpha.z;
 labelUV=instanceColor.xy+uv*instanceColor.z;
 gl_Position=projectionMatrix*point;
}`
const fragmentShader=`
varying float opacity;
varying vec2 labelUV;
uniform sampler2D icons;
void main(){
 vec4 col=texture2D(icons,labelUV);
 col.a*=opacity;
 if(col.a<.08)discard;
 gl_FragColor=col;
 #include <colorspace_fragment>
}`
function iconMesh(material:T.Material,capacity:number){
 const plane=new T.PlaneGeometry(1,1)
 const anchor=new T.InstancedBufferAttribute(new Float32Array(capacity*4),4)
 plane.setAttribute('anchorAlpha',anchor.setUsage(T.DynamicDrawUsage))
 const mesh=new T.InstancedMesh(plane,material,capacity)
 mesh.frustumCulled=false
 mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
 mesh.instanceColor=new T.InstancedBufferAttribute(new Float32Array(capacity*3),3)
 mesh.instanceColor.setUsage(T.DynamicDrawUsage)
 mesh.count=0
 return mesh
}
class Page{
 canvas=document.createElement('canvas')
 ctx:CanvasRenderingContext2D
 texture:T.CanvasTexture
 mesh:T.InstancedMesh
 count=0
 dirty=false
 constructor(root:T.Group){
  this.canvas.width=this.canvas.height=side
  this.ctx=persistentContext2D(this.canvas)!
  this.ctx.imageSmoothingQuality='high'
  this.texture=new T.CanvasTexture(this.canvas)
  this.texture.colorSpace=T.SRGBColorSpace
  this.texture.flipY=true
  const mat=new T.ShaderMaterial({vertexShader,fragmentShader,transparent:true,depthWrite:false,
   uniforms:{icons:{value:this.texture}}})
  this.mesh=iconMesh(mat,64)
  root.add(this.mesh)
 }
 insert(image:HTMLImageElement){
  const index=this.count++,x=(index%columns)*cell+margin,y=Math.floor(index/columns)*cell+margin
  const w=cell-margin*2
  this.ctx.drawImage(image,x,y,w,w)
  this.dirty=true
  return {page:this,uv:new T.Color(x/side,1-(y+w)/side,w/side)}
 }
 push(icon:ProductIcon,uv:T.Color){
  let m=this.mesh
  if(m.count===m.instanceMatrix.count){
   const next=iconMesh(m.material as T.Material,m.count*2)
   next.instanceMatrix.array.set(m.instanceMatrix.array)
   next.instanceColor!.array.set(m.instanceColor!.array)
   next.geometry.getAttribute('anchorAlpha').array.set(m.geometry.getAttribute('anchorAlpha').array)
   next.count=m.count
   m.parent!.add(next)
   m.removeFromParent();m.geometry.dispose();m.dispose()
   m=this.mesh=next
  }
  const anchor=m.geometry.getAttribute('anchorAlpha')
  if(icon instanceof T.Sprite)anchor.setXYZW(m.count,icon.center.x,icon.center.y,icon.material.opacity,0)
  else anchor.setXYZW(m.count,0,0,icon.material.opacity,1)
  m.setMatrixAt(m.count,icon.matrixWorld)
  m.setColorAt(m.count++,uv)
 }
 flush(){
  const m=this.mesh
  m.visible=m.count>0
  if(this.dirty){this.texture.needsUpdate=true;this.dirty=false}
  if(m.visible){
   m.instanceMatrix.needsUpdate=true
   m.geometry.getAttribute('anchorAlpha').needsUpdate=true
   m.instanceColor!.needsUpdate=true
  }
 }
}
export class IconPages{
 private pages:Page[]=[]
 private lookup=new Map<string,ReturnType<Page['insert']>>()
 private root:T.Group
 constructor(root:T.Group){this.root=root}
 begin(){for(const p of this.pages)p.mesh.count=0}
 add(icon:ProductIcon){
  const image=icon.material.map?.image as HTMLImageElement
  if(!image?.naturalWidth)return
  let entry=this.lookup.get(image.src)
  if(!entry){
   let p=this.pages[this.pages.length-1]
   if(!p||p.count===columns*columns){
    p=new Page(this.root);this.pages.push(p)
   }
   entry=p.insert(image);this.lookup.set(image.src,entry)
  }
  entry.page.push(icon,entry.uv)
 }
 finish(){for(const page of this.pages)page.flush()}
}
