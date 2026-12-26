import * as T from 'three'
import {brickPlastic,Kit,release,variant} from './bricks'
import {figure} from './figures'
import {bootCenter,bootDepth,sides,type Moulding} from './figures/parts'
import {inspectionMotion,type Inspection} from './inspection-motion'

const navy=0x21385a,cream=0xfff6d9,tau=2*Math.PI
const plastic=brickPlastic(true)

// One vertex stream per articulated figure. All studs belonging to the same
// moulding share a rigid joint, including their normals, shadows and picking.
export function bake(parts:Moulding[],skinned=false){
  const xyz:number[]=[],normals:number[]=[],colors:number[]=[],indices:number[]=[]
  const joints:number[]=[],weights:number[]=[]
  const m=new T.Matrix4(),normal=new T.Matrix3(),p=new T.Vector3(),c=new T.Color()
  let rainCount:number|undefined
  for(const {kit,bone,underRainwear} of parts){
    if(underRainwear)rainCount??=indices.length
    const source=kit.build()
    for(const piece of source.children as T.InstancedMesh[]){
      for(let i=0;i<piece.count;i++){
        piece.getMatrixAt(i,m)
        piece.getColorAt(i,c)
        const length=m.getMaxScaleOnAxis()
        const shape=variant(piece.geometry,length>.57?2:1)
        const attrs=shape.attributes,offset=xyz.length/3
        const index=shape.getIndex()
        normal.getNormalMatrix(m)
        for(let j=0;j<attrs.position.count;j++){
          p.fromBufferAttribute(attrs.position,j).applyMatrix4(m)
          xyz.push(p.x,p.y,p.z)
          p.fromBufferAttribute(attrs.normal,j).applyNormalMatrix(normal)
          normals.push(p.x,p.y,p.z)
          colors.push(c.r,c.g,c.b)
          if(skinned){joints.push(bone,0,0,0);weights.push(1,0,0,0)}
          if(!index)indices.push(offset+j)
        }
        if(index)for(let j=0;j<index.count;j++)indices.push(offset+index.getX(j))
      }
    }
    release(source)
  }
  const g=new T.BufferGeometry()
  g.setIndex(indices)
  g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
  g.setAttribute('normal',new T.Float32BufferAttribute(normals,3))
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  if(skinned){
    g.userData.rainCount=rainCount
    g.setAttribute('skinIndex',new T.Uint16BufferAttribute(joints,4))
    g.setAttribute('skinWeight',new T.Float32BufferAttribute(weights,4))
  }
  return g
}

const rainShapes=new Map<'rain'|'hood',T.BufferGeometry>()
function rainGear(kind:'rain'|'hood'){
  let shape=rainShapes.get(kind)
  if(!shape){
    const k=new Kit()
    if(kind==='rain'){
      k.box(0,-.006,0,1.096,.882,.809,0xffbe14)
      k.box(0,-.146,0,1.143,.197,.855,0xffdd47)
      k.flat(0,0,.416,.066,.845,.056,navy)
      for(const s of sides)k.flat(s*.277,.17,.418,.413,.086,.05,cream)
      k.cyl(0,.781,0,.579,.178,0xffd637)
    }else{
      k.cyl(0,.75,0,.696,.511,0xffc916,.582)
      k.cyl(0,.761,0,.892,.104,0xffde4a)
      k.box(0,.111,-.577,1.076,.691,.357,0xffbe14)
      for(const s of sides)k.box(.544*s,.172,-.088,.258,.642,.663,0xffbe14)
    }
    shape=bake([{kit:k,bone:0}])
    rainShapes.set(kind,shape)
  }
  const mesh=new T.Mesh(shape,plastic)
  mesh.name='manager-'+kind
  mesh.receiveShadow=mesh.castShadow=true
  mesh.visible=false
  // Harbor.pick filters invisible meshes. Visible rainwear replaces the
  // covered parts for picking as well as rendering.
  return mesh
}

// Each foot supports the figure for half a cycle. Roll the rigid boot
// over its heel or toe so that its contact point stays on the ground.
export const hipHeight=.892,cycleLength=1.6
export function stepLeg(leg:T.Bone,phase:number,walk:number,hipY:number){
  const lifting=phase>.5
  const offset=lifting?Math.cos(tau*(phase-.5)):phase*4-1
  const travel=offset*cycleLength*.25*walk
  const edge=bootCenter+(travel<0?-bootDepth:bootDepth)/2
  const tilt=Math.atan2(edge,hipHeight)+Math.asin((travel-edge)/Math.hypot(hipHeight,edge))
  const lift=lifting ? .108*Math.sin(tau*(phase-.5))**2*walk : 0
  leg.rotation.x=tilt
  leg.position.y=hipHeight*Math.cos(tilt)+edge*Math.sin(tilt)+lift-hipY
}

export interface SkinnedFigure {
  group: T.Group
  mesh: T.SkinnedMesh
  geometry: T.BufferGeometry
  bones: {
    hips: T.Bone
    body: T.Bone
    head: T.Bone
    left: T.Bone
    right: T.Bone
    legL: T.Bone
    legR: T.Bone
  }
  pose(t:number,stride:number,amount:number): void
  dispose(): void
}

// Shared 6-bone articulated minifigure rig used by both harbor managers and the manor owner.
export function createSkinnedFigure(name:string,parts:Moulding[],phase=0):SkinnedFigure{
  const group=new T.Group()
  group.name=name
  const geometry=bake(parts,true)
  const mesh=new T.SkinnedMesh(geometry,plastic)
  const joints=Array.from({length:6},()=>new T.Bone())
  const [body,head,left,right,legL,legR]=joints
  const hips=new T.Bone()
  hips.position.y=hipHeight
  hips.add(body,legL,legR)
  body.add(head,left,right)
  head.position.set(0,1.095,0)
  left.position.set(-.65,.861,0);right.position.set(.65,.861,0)
  legL.position.x=-.25;legR.position.x=.25
  mesh.add(hips)
  mesh.updateMatrixWorld(true)
  mesh.bind(new T.Skeleton(joints))
  mesh.boundingSphere=new T.Sphere(new T.Vector3(0,1.65,0),2.25)
  mesh.receiveShadow=mesh.castShadow=true
  group.add(mesh)

  function pose(t:number,stride:number,amount:number){
    const walk=T.MathUtils.smoothstep(amount,0,1)
    const cycle=(stride/cycleLength)%1
    const swing=Math.cos(tau*cycle)*walk
    const idle=Math.sin(t*1.43+phase),glance=Math.sin(t*.76+phase)

    hips.position.y=hipHeight+.052*swing*swing
    stepLeg(legL,cycle,walk,hips.position.y)
    stepLeg(legR,(cycle+.5)%1,walk,hips.position.y)
    body.rotation.set(.011*idle,-.039*swing,0)
    head.rotation.set(.028*idle,.18*glance*(1-walk*.73),-.014*idle)
    left.rotation.set(.163*swing,0,-.019)
    right.rotation.set(-.163*swing,0,.019)
  }

  pose(0,0,0)

  function dispose(){
    group.removeFromParent()
    mesh.geometry.dispose()
    mesh.skeleton.dispose()
    group.clear()
  }

  return {
    group,
    mesh,
    geometry,
    bones:{hips,body,head,left,right,legL,legR},
    pose,
    dispose,
  }
}

export function citizen(id:string,gender:string){
  const {name,parts,phase}=figure(id,gender==='female')
  const rigged=createSkinnedFigure('manager-'+name,parts,phase)
  const {group,geometry,bones:{body,head,left,right}}=rigged

  const raincoat=rainGear('rain'),hood=rainGear('hood')
  raincoat.position.y=.098
  body.add(raincoat)
  head.add(hood)
  const inspect=inspectionMotion(body,head,left,right)
  // A greeting wave over one gesture: raise the right hand above the shoulder,
  // sway it side to side twice, then lower it. Both ends match the idle pose.
  function wave(p:number){
    const weight=T.MathUtils.smoothstep(p,0,.2)*(1-T.MathUtils.smoothstep(p,.8,1))
    if(!weight)return
    const sway=Math.sin(T.MathUtils.clamp((p-.15)/.7,0,1)*2*tau)
    body.rotation.z+=.045*weight
    head.rotation.x-=.07*weight
    head.rotation.y*=1-.6*weight
    right.rotation.x-=2.45*weight
    right.rotation.z+=(.34+.28*sway-right.rotation.z)*weight
  }
  function pose(t:number,stride:number,amount:number,rain:boolean,inspection?:Inspection,
                action='',progress=0){
    rigged.pose(t,stride,amount)
    inspect.pose(inspection)
    if(action==='wave')wave(progress)
    if(rain!==hood.visible){
      geometry.setDrawRange(0,rain?geometry.userData.rainCount:Infinity)
      raincoat.visible=hood.visible=rain
    }
  }
  pose(0,0,0,false)
  function dispose(){
    inspect.dispose()
    rigged.dispose()
  }
  return {group,pose,dispose,lantern:inspect.lantern}
}
