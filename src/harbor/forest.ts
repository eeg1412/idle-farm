import * as T from 'three'
import {brickPlastic,Kit} from './bricks'
import {tree,woodland} from './trees'
import {district} from '../game/harbor-land.ts'
import {crossings,portalX,portalZ,tunnelLength} from './traffic-network'
import {hillHeight} from './forest-hills'

type Plant={x:number,y:number,z:number,type:number,size:number,angle:number,depth:number}
export type PlantTree=(x:number,z:number,type:number,size:number,seed:number)=>void
// Templates bake each brick's tint into vertices so one instance carries a whole tree.
const paint=brickPlastic(true)
const models=new Map<number,T.BufferGeometry>()
const box=new T.BoxGeometry()
const rounds=new Map<string,T.BufferGeometry>()

// Share the seam and use perimeter fans for the caps. Vertical studs are
// seated on a plate, so only inclined branches need both ends closed.
function round(ratio:number,n:number,caps:number){
  const key=ratio+'/'+n+'/'+caps
  let result=rounds.get(key)
  if(result)return result
  const position:number[]=[],normal:number[]=[],index:number[]=[]
  const slope=(1-ratio)*.5, inv=1/Math.hypot(1,slope)
  for(let i=0;i<n;i++){
    const a=i*2*Math.PI/n, x=Math.sin(a), z=Math.cos(a)
    position.push(x*.5,-.5,z*.5,x*.5*ratio,.5,z*.5*ratio)
    normal.push(x*inv,slope*inv,z*inv,x*inv,slope*inv,z*inv)
    const p=i*2,q=(i+1)%n*2
    index.push(p,q,p+1,p+1,q,q+1)
  }
  for(let j=0;j<caps;j++){
    const start=position.length/3
    for(let i=0;i<n;i++){
      const p=(i*2+1-j)*3
      position.push(position[p],position[p+1],position[p+2])
      normal.push(0,1-j*2,0)
      if(i>1)index.push(start,start+i-1+j,start+i-j)
    }
  }
  result=new T.BufferGeometry()
  result.setAttribute('position',new T.Float32BufferAttribute(position,3))
  result.setAttribute('normal',new T.Float32BufferAttribute(normal,3))
  result.setIndex(index)
  rounds.set(key,result)
  return result
}

const crownRadius=(pine:boolean)=>pine?2.35:2.26
// The two outer bands share the same three colours and crown heights.
// At the horizon the branch plates are absorbed into the crown silhouette.
function distant(k:Kit,type:number,far:boolean){
  const pine=type===1
  const colors=pine?[0x075644,0x087353,0x1b8d57]:type===7?[0xc34322,0xe97513,0xffb728]:
    type===2?[0xf181aa,0xffa6ca,0xffcee1]:type===4?[0x328739,0x71b933,0x97c938]:
    type===10?[0x125938,0x1b7841,0x3c9846]:[0x117644,0x249743,0x60b33d]
  k.cyl(0,0,0,.43,pine?1.35:2.85,type===4?0xfff7cf:0x714127)
  for(let j=0;j<3;j++){
    const r=crownRadius(pine)-j*(pine?.58:.41)
    k.cyl(0,(pine?1.09:2.58)+j*1.2,0,r,pine?3:1.41,colors[j],r*(pine?.09:.66))
    if(!pine&&!far)k.flat(.23,j*1.2+3.04,0,r*2,.55,r*.83,colors[j],0,0,j*2.4)
  }
}

// Bake each tree once, directly from the Kit transforms. No temporary
// InstancedMeshes, geometry clones, per-button colour arrays or merge pass.
function template(id:number){
  const cached=models.get(id)
  if(cached)return cached
  const type=id%16,level=Math.floor(id/16),k=new Kit()
  if(level===0)tree(k,0,0,type,1,0)
  else if(level===1)woodland(k,0,0,type,1,0)
  else distant(k,type,level===3)

  const shapes:T.BufferGeometry[]=[]
  let vertices=0,indices=0
  for(const [kind,parts] of k.parts)for(const {matrix} of parts){
    let shape:T.BufferGeometry=box
    if(kind!=='b'&&kind!=='t'){
      const e=matrix.elements, vertical=e[5]>0&&e[4]===0&&e[6]===0
      const n=level===0?(vertical&&e[0]<.5?7:9):level===3?5:6
      const caps=level>=2&&kind==='1'?0:vertical?1:2
      shape=round(kind==='stud'?1:Number(kind),n,caps)
    }
    shapes.push(shape)
    vertices+=shape.attributes.position.count
    indices+=shape.index!.count
  }
  const xyz=new Float32Array(vertices*3),normals=new Int8Array(vertices*3)
  const colors=new Uint8Array(vertices*3),triangles=vertices>65535?new Uint32Array(indices):new Uint16Array(indices)
  const tint=new T.Color(),v=new T.Vector3(),normal=new T.Matrix3()
  let piece=0,offset=0,ix=0
  for(const parts of k.parts.values())for(const {color,matrix} of parts){
    const shape=shapes[piece++],attr=shape.attributes,index=shape.index!.array
    normal.getNormalMatrix(matrix)
    tint.setHex(color)
    const r=Math.round(tint.r*255),g=Math.round(tint.g*255),b=Math.round(tint.b*255)
    for(let i=0;i<index.length;i++)triangles[ix++]=offset+index[i]
    for(let i=0;i<attr.position.count;i++){
      const p=offset++*3
      v.fromBufferAttribute(attr.position,i).applyMatrix4(matrix).toArray(xyz,p)
      v.fromBufferAttribute(attr.normal,i).applyNormalMatrix(normal)
      normals[p]=Math.round(v.x*127);normals[p+1]=Math.round(v.y*127);normals[p+2]=Math.round(v.z*127)
      colors[p]=r;colors[p+1]=g;colors[p+2]=b
    }
  }
  const mesh=new T.BufferGeometry()
  mesh.setIndex(new T.BufferAttribute(triangles,1))
  mesh.setAttribute('position',new T.BufferAttribute(xyz,3))
  mesh.setAttribute('normal',new T.BufferAttribute(normals,3,true))
  mesh.setAttribute('color',new T.BufferAttribute(colors,3,true))
  models.set(id,mesh)
  return mesh
}

// The species scanRow() can draw. Keep both lists in step.
const woodTypes=[0,1,4,7,10]
function prepareTemplate(id:number){
  if(models.has(id))return false
  template(id)
  return true
}

// Checkpoint the original row-major random stream. This preserves the exact
// planted positions, species and sizes even when a save opens in another block.
// Only crossed rows need a seed, and only requested blocks allocate trees.
const cellW=9*3.61,cellH=10*3.24
const seeds=new Uint32Array(190*26)
let checkpoint=194619,nextRow=0
// Keep the original approach clearance. On the hillside the entire crown
// must be behind the portal face before planting above the road.
function touchesRoad(along:number,across:number,radius:number,roofSetback:number){
  if(along>=roofSetback)return false
  if(along>tunnelLength||across>=4+radius)return false
  if(across<2+radius)return true
  return Math.hypot(Math.min(0,along),Math.max(0,across-4))<radius
}

const hillCrown=2.7
function scanRow(j:number,x0:number,x1:number,seed:number,list?:Plant[]){
  const random=()=> (seed=seed*16807%2147483647)/2147483647
  for(let i=x0;i<=x1;i++){
    if(!list&&(i%9===0||i===-116))seeds[j*26+Math.floor(i/9)+13]=seed
    const x=i*3.61+(j%2)*1.81+(random()-.5)*1.32
    const z=24-j*3.24+(random()-.5)*1.22
    const a=Math.abs(x)
    const outside=Math.max(a-district.halfWidth,district.back-z)
    const shoulder=Math.min(a-48,z-district.front)
    // Consume the original samples even where farmland replaced the trees.
    // Keep the species, size and rotation stream independent of grid snapping.
    const depth=Math.max(outside,shoulder)
    if(depth<2.4)continue
    const patch=Math.sin(x*.101+z*.044)+Math.sin(z*.154-x*.033)+.8*random()
    const type=random()<.043?7:patch<-.55?4:patch>1.06?1:random()<.62?0:10
    const sizeNoise=random(),angle=random()*6.283
    if(!list||outside<2.4)continue
    const rise=Math.min(1,depth/30)
    const size=(.87+sizeNoise*.36+rise*(.31+.24*Math.cos(z*.066+x*.083)))*(type===1?1.19:1)
    // Snap only the foot after sampling. Even the closest trunks are more
    // than two studs apart along a row or between adjacent rows.
    const footX=Math.floor(x)+.5,footZ=Math.floor(z)+.5
    const absX=Math.abs(footX),radius=crownRadius(type===1)*size
    const y=hillHeight(footX,footZ)
    const roofSetback=y>0?hillCrown*size:Infinity
    if(absX>=district.halfWidth&&absX<portalX+tunnelLength&&
      crossings.some(axis=>touchesRoad(absX-portalX,Math.abs(footZ-axis),radius,roofSetback)))continue
    if(footZ<=district.back&&touchesRoad(portalZ-footZ,absX,radius,roofSetback))continue
    list.push({x:footX,y,z:footZ,type,size,angle,depth})
  }
  return seed
}
function grow(col:number,row:number){
  const list:Plant[]=[]
  while(nextRow<row*10+10)checkpoint=scanRow(nextRow++,-116,116,checkpoint)
  for(let j=row*10;j<row*10+10;j++)
    scanRow(j,Math.max(-116,col*9),Math.min(116,col*9+8),seeds[j*26+col+13],list)
  return list
}

type Batch={mesh?:T.InstancedMesh,trees:Plant[],count:number,dirty:number}

export function forest(){
  const root=new T.Group(),blocks=new Map<number,Plant[]>()
  const canopy:Plant[]=[],batches:Batch[]=Array.from({length:64},()=>({trees:[],count:0,dirty:Infinity}))
  let lastX=NaN,lastZ=0,lastW=0,lastH=0,lastA=0,lastScale=0,lastElevation=0
  const plant:PlantTree=(x,z,type,size,seed)=>{
    canopy.push({x,y:0,z,type,size,angle:seed*2.39996,depth:0})
    lastX=NaN
  }
  const matrix=new T.Matrix4(),axis=new T.Vector3()
  function update(cx:number,cz:number,_radius:number,scale:number,a:number,w:number,h:number,elevation:number):boolean{
    if(lastX===cx&&lastZ===cz&&lastW===w&&lastH===h&&lastA===a&&lastScale===scale&&lastElevation===elevation)return false
    lastX=cx;lastZ=cz;lastW=w;lastH=h;lastA=a;lastScale=scale;lastElevation=elevation
    const cs=Math.cos(a),sn=Math.sin(a),up=Math.sin(elevation),vertical=Math.cos(elevation)
    const halfW=w*.5+12,halfH=h*.5+13
    const edge=scale<6?8:scale<12?18:40
    const deep=scale<5?16:scale<8?32:scale<12?60:Infinity
    for(const b of batches){b.count=0;b.dirty=Infinity}
    function collect(p:Plant){
      const dx=p.x-cx,dz=p.z-cz
      if(Math.abs(dx*cs-dz*sn)>halfW||Math.abs((dx*sn+dz*cs)*up-3*p.size-p.y*vertical)>halfH)return
      const level=!p.depth?(scale>5?0:1):
        p.depth<6&&scale>=14?0:p.depth<edge?1:p.depth<deep?2:3
      const b=batches[level*16+p.type],i=b.count++
      if(b.trees[i]!==p){
        b.trees[i]=p
        if(i<b.dirty)b.dirty=i
      }
    }
    canopy.forEach(collect)
    // Bound the rotated rectangle, then reject whole cells in camera space.
    const absCos=Math.abs(cs),absSin=Math.abs(sn),groundH=(halfH+7)/up
    const rx=absCos*halfW+absSin*groundH+1,rz=absSin*halfW+absCos*groundH+1
    const minI=Math.max(-13,Math.floor((cx-rx)/cellW)),maxI=Math.min(12,Math.floor((cx+rx)/cellW))
    const minJ=Math.max(0,Math.floor((24-cz-rz)/cellH)),maxJ=Math.min(18,Math.floor((24-cz+rz)/cellH))
    const padX=halfW+17*(absCos+absSin),padZ=groundH+17*(absCos+absSin)
    for(let i=minI;i<=maxI;i++)for(let j=minJ;j<=maxJ;j++){
      const x=(i+.5)*cellW-cx,z=24-(j+.5)*cellH-cz
      if(Math.abs(x*cs-z*sn)>padX||Math.abs(x*sn+z*cs)>padZ)continue
      const key=j*27+i+13
      let cell=blocks.get(key)
      if(!cell){cell=grow(i,j);blocks.set(key,cell)}
      cell.forEach(collect)
    }

    // Traversal order is stable. An identical list needs no GPU update,
    // even after camera movement. Pure tail removals only change draw count.
    let changed=false
    for(let id=0;id<batches.length;id++){
      const b=batches[id],n=b.count
      let m=b.mesh
      if(b.dirty===Infinity&&n===(m?.count??0))continue
      changed=true
      if(!n){
        if(m){m.visible=false;m.count=0}
        continue
      }
      if(!m||m.instanceMatrix.count<n){
        if(m){m.removeFromParent();m.dispose()}
        const capacity=Math.max(id<16?32:128,2**Math.ceil(Math.log2(n*1.5)))
        m=b.mesh=new T.InstancedMesh(template(id),paint,capacity)
        m.frustumCulled=false
        m.castShadow=m.receiveShadow=true
        m.instanceMatrix.setUsage(T.DynamicDrawUsage)
        root.add(m)
        b.dirty=0
      }
      m.visible=true;m.count=n
      if(b.dirty===Infinity)continue
      for(let i=b.dirty;i<n;i++){
        const {x,y,z,size,angle,depth}=b.trees[i]
        matrix.makeRotationY(angle).scale(axis.setScalar(size)).setPosition(x,y||(depth?-.135:0),z)
        m.setMatrixAt(i,matrix)
      }
      m.instanceMatrix.addUpdateRange(b.dirty*16,(n-b.dirty)*16)
      m.instanceMatrix.needsUpdate=true
    }
    return changed
  }
  // Bake at most one missing tree model. Only the shapes update() can ask
  // for are listed: planted trees use two bands, the woods use all four.
  // Models are fixed shapes, so building one early never touches the random
  // stream or the rows scanned so far. Returns false once nothing is missing.
  function prewarm():boolean{
    for(const {type} of canopy)for(let level=0;level<2;level++)
      if(prepareTemplate(level*16+type))return true
    for(let level=0;level<4;level++)for(const type of woodTypes)
      if(prepareTemplate(level*16+type))return true
    return false
  }
  return {root,plant,update,prewarm}
}
