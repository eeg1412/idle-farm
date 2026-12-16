import * as T from 'three'

// Batch original product sprites into padded pages at map scale. Close-ups
// keep the source textures. No network fetch, readback or persistent bitmap.
const side=1024,cell=128,margin=8,columns=side/cell
const vertexShader=`
attribute vec3 anchorAlpha;
varying float opacity;
varying vec2 labelUV;
void main(){
 vec4 center=modelViewMatrix*instanceMatrix[3];
 vec2 scale=vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz));
 center.xy+=(position.xy+vec2(.5)-anchorAlpha.xy)*scale;
 opacity=anchorAlpha.z;
 labelUV=instanceColor.xy+uv*instanceColor.z;
 gl_Position=projectionMatrix*center;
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
 const anchor=new T.InstancedBufferAttribute(new Float32Array(capacity*3),3)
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
  this.ctx=this.canvas.getContext('2d')!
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
 push(sprite:T.Sprite,uv:T.Color){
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
  m.geometry.getAttribute('anchorAlpha').setXYZ(m.count,sprite.center.x,sprite.center.y,sprite.material.opacity)
  m.setMatrixAt(m.count,sprite.matrixWorld)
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
 add(sprite:T.Sprite){
  const image=sprite.material.map?.image as HTMLImageElement
  if(!image?.naturalWidth)return
  let entry=this.lookup.get(image.src)
  if(!entry){
   let p=this.pages[this.pages.length-1]
   if(!p||p.count===columns*columns){
    p=new Page(this.root);this.pages.push(p)
   }
   entry=p.insert(image);this.lookup.set(image.src,entry)
  }
  entry.page.push(sprite,entry.uv)
 }
 finish(){for(const page of this.pages)page.flush()}
}
