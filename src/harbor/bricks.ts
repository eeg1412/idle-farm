import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js'
import { waterMaterial } from './water'
import { daylightHighlights } from './sun-response'

export type Color = number
export function brickPlastic(vertexColors=false){
 const material=new T.MeshStandardMaterial({roughness:.285,metalness:.025,vertexColors})
 material.onBeforeCompile=daylightHighlights
 return material
}
const plastic=brickPlastic()
// Keep the bed visible through the ABS, including in a placement ghost.
// Studs carry vertex shading and sit on top of the translucent plate.
const waterPlastic = waterMaterial(false)
const waterStud = waterMaterial(true)
const cap=brickPlastic(true)

// Three supplies the shadow-casting sun first, in view space. Keep the
// azimuth in world XZ. Only blend out the azimuth near the zenith, where
// the horizontal projection vanishes and reverses across the vertical.
export const studLighting=/* glsl */`
  #include <lights_pars_begin>
  vec3 studSun(){
    #if NUM_DIR_LIGHTS > 0
      vec2 studProjection=(vec4(directionalLights[0].direction,0.)*viewMatrix).xz;
      float studSpan=length(studProjection);
      float studIntensity=clamp(max3(directionalLights[0].color),0.,1.);
      return vec3(studProjection/max(.001,studSpan),smoothstep(0.,.2,studSpan)*studIntensity);
    #else
      return vec3(0.);
    #endif
  }
`

// Raised studs on individual planks and production lines use exactly the
// same diffuse tint as the projected pavement. Both receive the scene light
// on a horizontal normal, with the darker side already in the tint.
export const studTint=/* glsl */`
  float studRim=1.-smoothstep(.005,.044+aa,abs(radius-.247));
  float studGlint=mix(.18,clamp(3.3*dot(top,lightXZ.xy),0.,1.),lightXZ.z);
  float studBase=mix(1.-.37*shade,.58+.19*studGlint,side);
  diffuseColor.rgb*=mix(studBase,1.07+.42*studRim*studGlint,edge);
  diffuseColor.rgb+=vec3(.105,.11,.12)*studRim*studGlint*edge;
`
const groundCap=brickPlastic()
groundCap.onBeforeCompile=s=>{
 daylightHighlights(s)
 const varyings='varying vec2 studOffset; varying float studLid;\n'
 s.vertexShader=varyings+s.vertexShader.replace('#include <beginnormal_vertex>',`
   #include <beginnormal_vertex>
   studOffset=(modelMatrix*instanceMatrix*vec4(position.x,0.,position.z,0.)).xz;
   studLid=normal.y;
   objectNormal=vec3(0.,1.,0.);`)
 s.fragmentShader=varyings+s.fragmentShader.replace('#include <lights_pars_begin>',studLighting).replace('#include <color_fragment>',`
   #include <color_fragment>
   {
     vec2 top=studOffset;
     vec3 lightXZ=studSun();
     float aa=min(.2,.44*length(fwidth(top)));
     float radius=length(top);
     float edge=max(0.,studLid),side=1.,shade=0.;
     ${studTint}
   }`)
}
function groundButton(segments:number){
 const mesh=new T.CylinderGeometry(.5,.5,1,segments)
 // The bottom is embedded in the plank. Draw the wall and lid only.
 mesh.setDrawRange(0,segments*9)
 return mesh
}

// ABS button, 4.9 mm across on an 8 mm pitch. The small rolled shoulder
// catches a white rim of light, while the base darkens towards the socket.
function button(){
 const profile=[[.5,-.5,.53],[.495,.27,.88],[.477,.44,1.06],[.43,.5,1.1],[0,.5,1.04]]
 const mesh=new T.LatheGeometry(profile.map(([r,h])=>new T.Vector2(r,h)),12)
 const tint=[]
 for(let i=0;i<=12;i++)for(const [,,v] of profile)tint.push(v,v,v)
 mesh.setAttribute('color',new T.Float32BufferAttribute(tint,3))
 return mesh
}
// Side view of a minifigure hand as [y, z] in a unit box: straight edges and a
// rounded lower end. Convex, counterclockwise seen from +X.
const mittOutline=(()=>{
 const ry=.545,rz=.405,step=Math.PI/6
 const corner=[2.5,1.5,.5].map(i=>[ry-.5-ry*Math.cos(i*step)/Math.cos(step/2),.5-rz+rz*Math.sin(i*step)/Math.cos(step/2)])
 return [[.5,.5],...corner,...corner.map(([y,z])=>[y,-z]).reverse(),[.5,-.5]]
})()
// One closed mesh. Overlapping bricks would show their joints as fine cracks.
function mitt(){
 const xyz:number[]=[],n=mittOutline.length
 const add=(...points:number[][])=>{for(const [x,y,z] of points)xyz.push(x,y,z)}
 mittOutline.forEach((p,i)=>{
  const q=mittOutline[(i+1)%n],[a,b,c,d]=[[.5,...p],[-.5,...p],[-.5,...q],[.5,...q]]
  add(a,b,c,a,c,d)
  if(i>0&&i<n-1){
   const o=mittOutline[0]
   add([.5,...o],a,d,[-.5,...o],c,b)
  }
 })
 const mesh=new T.BufferGeometry()
 mesh.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 mesh.computeVertexNormals()
 return mergeVertices(mesh)
}
const shapes=new Map<string,T.BufferGeometry>()
function geometry(shape:string) {
 let geo=shapes.get(shape)
 if(geo)return geo
 if(shape==='stud')geo=button()
 else if(shape==='groundStud')geo=groundButton(12)
 else if(shape==='b'){
  const round=new RoundedBoxGeometry(1,1,1,1,.055)
  round.deleteAttribute('uv')
  geo=mergeVertices(round)
 }else if(shape==='t')geo=new T.BoxGeometry()
 else if(shape==='mitt')geo=mitt()
 else{
  const ratio=+shape
  const profile=[[0,-.5],[.46,-.5],[.5,-.45],[ratio*.5,.425],[ratio*.45,.5],[0,.5]]
  geo=new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),shape==='1'?12:16)
 }
 shapes.set(shape,geo)
 return geo
}
// Same geometry, plastic and shadow flags as Kit.flat + build(false).
export function flatInstances(count:number){
 const mesh=new T.InstancedMesh(geometry('t'),plastic,count)
 mesh.receiveShadow=true
 return mesh
}
// One built draw of a finished kit, ready to copy into another model.
type Baked={
 geometry:T.BufferGeometry,material:T.Material|T.Material[],matrices:Float32Array,colors:Float32Array
 sphere:T.Sphere,order:number,cast:boolean,receive:boolean,tags:Record<string,unknown>
}
export class Kit{
 // Read by the coplanar scan.
 static readonly mittOutline=mittOutline
 private wet?:Kit
 private below?:Kit
 private baked?:Baked[]
 public parts:Map<string,{color:number,matrix:T.Matrix4}[]>
 private readonly prefix:string
 constructor(
  parts=new Map<string,{color:number,matrix:T.Matrix4}[]>(),
  prefix=''
 ){
  this.parts=parts
  this.prefix=prefix
 }
 // Store the material tag with the geometry key so kit transforms, chunks
 // and merges all preserve it without duplicating the geometry cache.
 get water():Kit{return this.wet??=new Kit(this.parts,'water:')}
 // Keep submerged parts in their own draw when a crop cross-fades.
 get submerged():Kit{return this.below??=new Kit(this.parts,'submerged:')}
 private add(shape:string,x:number,y:number,z:number,w:number,h:number,d:number,c:Color,rz=0,rx=0,ry=0){
  shape=this.prefix+shape
  const matrix=new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz,'YXZ')).scale(new T.Vector3(w,h,d)).setPosition(x,y+h/2,z)
  if(!this.parts.has(shape))this.parts.set(shape,[])
  this.parts.get(shape)!.push({color:c,matrix})
 }
 box(x:number,y:number,z:number,w:number,h:number,d:number,c:Color,rz=0,rx=0,ry=0){this.add('b',x,y,z,w,h,d,c,rz,rx,ry)}
 flat(x:number,y:number,z:number,w:number,h:number,d:number,c:Color,rz=0,rx=0,ry=0){this.add('t',x,y,z,w,h,d,c,rz,rx,ry)}
 cyl(x:number,y:number,z:number,r:number,h:number,c:Color,top=r,rz=0,rx=0){
  this.add(String(+(top/r).toFixed(3)),x,y,z,r*2,h,r*2,c,rz,rx)
 }
 mitt(x:number,y:number,z:number,w:number,h:number,d:number,c:Color){this.add('mitt',x,y,z,w,h,d,c)}
 stud(x:number,y:number,z:number,c:Color,ground=false){this.add(ground?'groundStud':'stud',x,y,z,.613,.196,.613,c)}
 // A 7×7 board has its origin on a stud. World-space kits instead have
 // their origin at a corner. Reject a misplaced pin, never snap it off its support.
 gridStud(x:number,y:number,z:number,c:Color,ground=false,origin=0){
  if(!Number.isInteger(x-origin)||!Number.isInteger(z-origin))
   throw new RangeError(`Stud off grid at (${x}, ${z}), origin ${origin}`)
  this.stud(x,y,z,c,ground)
 }
 studs(x:number,y:number,z:number,w:number,d:number,c:Color,ground=false){
  for(let i=0;i<w;i++)for(let j=0;j<d;j++)this.stud(x+i-(w-1)/2,y,z+j-(d-1)/2,c,ground)
 }
 groundStuds(x:number,y:number,z:number,w:number,d:number,c:Color){
  this.studs(x,y,z,w,d,c,true)
 }
 tile(x:number,y:number,z:number,w:number,d:number,c:Color,h=.4){this.box(x,y,z,w-.026,h-.007,d-.026,c)}
 plate(x:number,y:number,z:number,w:number,d:number,c:Color,h=.4){this.tile(x,y,z,w,d,c,h);this.studs(x,y+h-.01,z,w,d,c)}
 brick(x:number,y:number,z:number,w:number,d:number,c:Color){this.plate(x,y,z,w,d,c,1.2)}
 fence(x:number,y:number,z:number,n:number,alongZ=false,c=0xfff4cf){
  for(let i=0;i<=n;i++){
   const s=(i-n/2)*3,px=x+(alongZ?0:s),pz=z+(alongZ?s:0)
   this.box(px,y,pz,.47,1.46,.47,c);this.cyl(px,y+1.46,pz,.16,.13,c)
  }
  for(const t of [.36,.96])this.box(x,y+t,z,alongZ?.21:n*3,.26,alongZ?n*3:.21,c)
 }
 // Divide dense, immobile sets by position for camera and shadow culling.
 // Sparse trim stays batched, avoiding one extra draw per tiny accessory.
 chunks(pitch:number){
  const result=new T.Group(),cells=new Map<string,Kit>()
  for(const [shape,parts] of this.parts)for(const part of parts){
   const e=part.matrix.elements
   const id=parts.length<360?'trim':Math.floor(e[12]/pitch)+','+Math.floor(e[14]/pitch)
   if(!cells.has(id))cells.set(id,new Kit())
   const map=cells.get(id)!.parts
   if(!map.has(shape))map.set(shape,[])
   map.get(shape)!.push(part)
  }
  for(const cell of cells.values())result.add(cell.build())
  return result
 }
 build(cast=true){
  const group=new T.Group(), color=new T.Color()
  for(const [key,parts] of this.parts){
   const water=key.startsWith('water:')
   const shape=key.slice(key.indexOf(':')+1)
   const ground=shape==='groundStud'
   const material=water ? (shape==='stud'?waterStud:waterPlastic) : ground?groundCap:shape==='stud'?cap:plastic
   const mesh=new T.InstancedMesh(geometry(shape),material,parts.length)
   if(water){
    mesh.renderOrder=shape==='stud'?-2:-3
    mesh.userData.water=true
   }
   if(key.startsWith('submerged:')){
    mesh.renderOrder=-5
    mesh.userData.submerged=true
   }
   parts.forEach((p,i)=>{mesh.setMatrixAt(i,p.matrix);mesh.setColorAt(i,color.setHex(p.color))})
   // Keep the shade from trees and buildings, without a shadow-map crescent
   // beneath every peg. Decorative studs on models still cast normally.
   mesh.castShadow=cast&&!ground&&!water;mesh.receiveShadow=true
   mesh.computeBoundingSphere();group.add(mesh)
  }
  return group
 }
 // Same meshes as build(), copied from the first result. Only for a kit that
 // never gains, loses or moves a part afterwards, such as a shared crop pose.
 stamp(){
  if(!this.baked){
   const first=this.build()
   this.baked=(first.children as T.InstancedMesh[]).map(mesh=>({
    geometry:mesh.geometry,material:mesh.material,
    matrices:(mesh.instanceMatrix.array as Float32Array).slice(),
    colors:(mesh.instanceColor!.array as Float32Array).slice(),
    sphere:mesh.boundingSphere!.clone(),order:mesh.renderOrder,
    cast:mesh.castShadow,receive:mesh.receiveShadow,tags:{...mesh.userData}
   }))
   return first
  }
  const group=new T.Group()
  for(const part of this.baked){
   // Start empty: a sized constructor would fill every matrix with identity.
   const mesh=new T.InstancedMesh(part.geometry,part.material,0)
   mesh.instanceMatrix=new T.InstancedBufferAttribute(part.matrices.slice(),16)
   mesh.instanceColor=new T.InstancedBufferAttribute(part.colors.slice(),3)
   mesh.count=mesh.instanceMatrix.count
   mesh.boundingSphere=part.sphere.clone()
   mesh.renderOrder=part.order
   mesh.castShadow=part.cast;mesh.receiveShadow=part.receive
   Object.assign(mesh.userData,part.tags)
   group.add(mesh)
  }
  return group
 }
}
export function release(root:T.Object3D){root.removeFromParent();root.traverse(o=>{if(o instanceof T.InstancedMesh)o.dispose()})}

// Retain all moving parts at town scale but omit tiny bevels and reduce radial segments.
const coarse=new Map<T.BufferGeometry,T.BufferGeometry>()
export function detailLevel(root:T.Object3D, distant:boolean){
 root.traverse(node=>{
  if(!(node instanceof T.InstancedMesh))return
  const fine=node.userData.originalGeometry??=node.geometry
  if(!distant||fine===shapes.get('groundStud')){node.geometry=fine;return}
  let simple=coarse.get(fine)
  if(!simple){
   const profile=fine.parameters?.points
   simple=profile ? new T.CylinderGeometry(profile[3].x,.5,1,fine.getAttribute('color')?9:6) : geometry('t')
   if(fine.getAttribute('color')){
    const tones=[]
    for(let i=0;i<simple.attributes.position.count;i++){
     const v=simple.attributes.position.getY(i)<0?.62:1.04
     tones.push(v,v,v)
    }
    simple.setAttribute('color',new T.Float32BufferAttribute(tones,3))
   }
   coarse.set(fine,simple)
  }
  node.geometry=simple
 })
}

// Choose by projected stud pitch. The miniature still has the same mesh
// hierarchy and colors. Only small bevels and radial subdivisions change.
export const tierFor=(scale:number)=>scale<5.25?0:scale<10?1:scale<18?2:3
const variants=[new Map(),new Map(),new Map()]
export function variant(g:T.BufferGeometry,level:number){
 if(level===3)return g
 const cache=variants[level]
 if(cache.has(g))return cache.get(g)
 const profile=(g as any).parameters?.points
 let out:T.BufferGeometry=g
 if(g===geometry('b')&&level<2)out=geometry('t')
 else if(g===shapes.get('groundStud'))out=groundButton([6,8,10][level])
 else if(profile){
  const stud=!!g.getAttribute('color')
  const segments=stud?[6,8,10][level]:[5,7,10][level]
  out=new T.CylinderGeometry(profile[3].x,.5,1,segments)
  if(stud){
   const tones=[]
   for(let i=0;i<out.attributes.position.count;i++){
    const v=out.attributes.position.getY(i)<0?.58:1.07
    tones.push(v,v,v)
   }
   out.setAttribute('color',new T.Float32BufferAttribute(tones,3))
  }
 }
 cache.set(g,out)
 return out
}
