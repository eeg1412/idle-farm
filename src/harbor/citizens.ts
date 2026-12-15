import * as T from 'three'
import {Kit,release,variant} from './bricks'
import {farmProfiles} from '../../assets/source/art/estate-managers/profiles-farm.mjs'
import {townProfiles} from '../../assets/source/art/estate-managers/profiles-town.mjs'

const profiles=[...farmProfiles,...townProfiles]
type Look=(typeof profiles)[number]
const ink=0x252433,navy=0x21385a,cream=0xfff6d9,gold=0xffba26
const half=Math.PI/2,tau=4*half,sides=[-1,1]
const plastic=new T.MeshPhongMaterial({vertexColors:true,specular:0x464445,shininess:36})
function button(k:Kit,x:number,y:number,z:number,r:number,c:number,h=.056){
  k.cyl(x,y-h*.5,z,r,h,c,r,0,half)
}

// One vertex stream per articulated figure. All studs belonging to the same
// moulding share a rigid joint, including their normals, shadows and picking.
function bake(parts:Kit[],skinned=false){
  const xyz:number[]=[],normals:number[]=[],colors:number[]=[],indices:number[]=[]
  const joints:number[]=[],weights:number[]=[]
  const m=new T.Matrix4(),normal=new T.Matrix3(),p=new T.Vector3(),c=new T.Color()
  for(let bone=0;bone<parts.length;bone++){
    const source=parts[bone].build()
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
    g.setAttribute('skinIndex',new T.Uint16BufferAttribute(joints,4))
    g.setAttribute('skinWeight',new T.Float32BufferAttribute(weights,4))
  }
  return g
}

function head(k:Kit,p:Look,female:boolean){
  const {skin,hair,hairLight,hat,accent,cloth,trim}=p
  k.cyl(0,1.997,0,.546,.849,skin)
  k.cyl(0,2.69,-.018,.57,.213,hair,.54)
  k.box(0,2.27,-.421,.873,.538,.327,hair)
  for(const s of sides){
    const x=s*.191
    button(k,x,2.414,.517,.067,ink)
    button(k,x-.016,2.437,.548,.019,cream,.015)
    k.flat(s*.102,2.202,.536,.115,.034,.03,ink,s*.53)
    if(female)k.flat(s*.308,2.313,.455,.116,.05,.029,0xe37b5c,0,0,s*.61)
    if('brow' in p&&p.brow)k.flat(x,2.533,.521,.151,.041,.035,hair,s*.18)
    k.box(s*.476,2.42,-.108,.218,.37,.49,hair)
    if(['long','bob','braid'].includes(p.hairStyle)){
      k.box(s*.471,2.009,-.226,.228,.503,.443,hair)
      k.flat(s*.539,2.14,.013,.083,.4,.042,hairLight)
    }
    if('glasses' in p&&p.glasses||'goggles' in p&&p.goggles){
      for(const j of sides){
        k.box(x,2.403+.128*j,.573,.317,.036,.04,ink)
        k.box(x+j*.146,2.294,.569,.034,.247,.044,ink)
      }
      k.flat(0,2.413,.569,.1,.036,.04,ink)
      k.flat(s*.42,2.429,.366,.055,.055,.438,ink,0,0,-s*.41)
    }
  }
  k.flat(0,2.183,.544,.129,.03,.03,ink)
  if(p.hairStyle==='braid'||p.hairStyle==='long'){
    for(let i=0;i<4;i++){
      const w=p.hairStyle==='long'?.756:.31
      k.box((i%2-.5)*.079,2.26-.188*i,-.53,w,.231,.224,i%2?hair:hairLight)
    }
    k.box(0,1.674,-.539,.353,.11,.257,accent)
  }
  if(p.hairStyle==='bun')k.cyl(0,2.572,-.564,.255,.395,hair)
  for(let i=-1;i<=1;i++)k.box(.28*i,2.639+.036*i,.403,.32,.178,.206,
    i===0?hairLight:hair,p.hairStyle==='swept'?.28:.07)
  const color='hatColor' in p&&p.hatColor?p.hatColor:hat==='wide'?(p.id.startsWith('field')?0xebb352:accent):cloth
  switch(hat){
    case 'wide':
      k.cyl(0,2.755,0,.853,.125,color)
      k.cyl(0,2.88,0,.544,.296,color,.463)
      k.cyl(0,2.884,0,.55,.109,cloth)
      break
    case 'helmet':
      k.cyl(0,2.772,0,.674,.123,gold)
      k.cyl(0,2.887,0,.602,.289,gold,.484)
      k.box(0,3.126,0,.157,.089,.963,gold)
      button(k,0,2.927,.599,.174,ink,.15)
      button(k,0,2.927,.685,.13,cream)
      break
    case 'cap':
      k.cyl(0,2.762,0,.598,.342,color,.553)
      k.box(0,2.753,.563,.917,.123,.526,trim)
      button(k,0,2.969,.573,.097,accent)
      k.cyl(0,3.099,0,.18,.067,trim)
      break
    case 'kerchief':
      k.cyl(0,2.767,0,.604,.31,color,.382)
      for(const s of sides)k.box(s*.124,2.438,-.607,.169,.416,.227,accent,.33*s)
      k.cyl(0,3.049,0,.167,.123,trim)
      break
    case 'beret':
      k.cyl(0,2.746,0,.568,.153,accent)
      k.cyl(-.042,2.846,0,.645,.264,color,.499,.134)
      k.cyl(-.086,3.085,0,.139,.092,color)
      button(k,.358,2.9,.475,.102,gold)
      break
    default:
      k.cyl(0,2.809,0,.555,.185,hair,.434)
      for(let i=-1;i<=1;i++)k.box(.268*i,2.846,.153,.303,.224,.585,i===0?hairLight:hair,.22)
      k.cyl(0,3.039,0,.183,.096,hair)
  }
}

function figure(p:Look,female:boolean){
  const {cloth,trim,accent,outfit,skin}=p
  const body=new Kit(),face=new Kit(),arms=[new Kit(),new Kit()],legs=[new Kit(),new Kit()]
  const apron=outfit==='apron'||outfit==='work'
  const pants=outfit==='work'?navy:0x463545
  const sleeve=outfit==='vest'?cream:cloth
  body.box(0,.854,0,1.013,.205,.641,pants)
  body.box(0,1.023,0,1.006,.854,.669,cloth)
  body.cyl(0,1.868,0,.301,.179,skin)
  body.box(0,1.011,0,1.043,.116,.683,ink)
  body.flat(0,1.024,.358,.22,.1,.043,gold)
  if(apron){
    body.box(0,1.122,.329,.893,.495,.067,accent)
    body.flat(.12,1.189,.372,.341,.182,.035,cloth)
    body.flat(.12,1.333,.397,.335,.047,.032,trim)
  }else{
    for(let i=0;i<3;i++)button(body,.025,1.229+.157*i,.349,.04,gold)
    body.flat(.277,1.525,.343,.209,.107,.052,trim)
    if(outfit==='cape'||outfit==='coat'||outfit==='dress'){
      body.box(0,1.019,-.348,1.113,.855,.165,accent)
      body.box(0,1.689,.019,1.178,.188,.726,cloth)
    }
  }
  for(let i=0;i<2;i++){
    const s=sides[i],a=arms[i],leg=legs[i]
    if(apron){
      body.flat(s*.324,1.577,.349,.103,.304,.071,trim,-.34*s)
      button(body,s*.296,1.598,.391,.061,gold)
    }else body.flat(s*.136,1.638,.361,.143,.265,.045,trim,-s*.681)
    a.box(s*.658,1.214,0,.314,.659,.449,sleeve,s*.104)
    a.box(s*.684,1.18,.03,.331,.143,.45,trim)
    a.cyl(s*.696,1.091,.066,.113,.145,skin)
    a.cyl(s*.696,1.014,.118,.183,.2,skin,.183,half)
    for(const d of sides)a.box(s*.696,1.098+d*.124,.231,.183,.089,.195,skin)
    leg.box(s*.25,.234,0,.469,.681,.576,pants)
    leg.box(s*.25,0,bootCenter,.482,.298,bootDepth,ink)
    leg.flat(s*.25,.239,.312,.429,.055,.054,trim)
  }
  head(face,p,female)
  return [body,face,...arms,...legs]
}

const rainShapes=new Map<'rain'|'hood',T.BufferGeometry>()
function rainGear(kind:'rain'|'hood'){
  let shape=rainShapes.get(kind)
  if(!shape){
    const k=new Kit()
    if(kind==='rain'){
      k.box(0,-.006,0,1.096,.882,.809,0xffbe14)
      k.box(0,-.073,0,1.143,.124,.855,0xffdd47)
      k.flat(0,0,.416,.066,.845,.056,navy)
      for(const s of sides)k.flat(s*.277,.17,.418,.413,.086,.05,cream)
      k.cyl(0,.781,0,.579,.178,0xffd637)
    }else{
      k.cyl(0,.75,0,.696,.511,0xffc916,.582)
      k.cyl(0,.761,0,.892,.104,0xffde4a)
      k.box(0,.111,-.577,1.076,.691,.357,0xffbe14)
      for(const s of sides)k.box(.544*s,.172,-.088,.258,.642,.663,0xffbe14)
    }
    shape=bake([k])
    rainShapes.set(kind,shape)
  }
  const mesh=new T.Mesh(shape,plastic)
  mesh.name='manager-'+kind
  mesh.receiveShadow=mesh.castShadow=true
  mesh.visible=false
  mesh.raycast=()=>{}
  return mesh
}

// Each foot supports the figure for half a cycle. Roll the rigid boot
// over its heel or toe so that its contact point stays on the ground.
const hipHeight=.892,cycleLength=1.6,bootCenter=.064,bootDepth=.723
function stepLeg(leg:T.Bone,phase:number,walk:number,hipY:number){
  const lifting=phase>.5
  const offset=lifting?Math.cos(tau*(phase-.5)):phase*4-1
  const travel=offset*cycleLength*.25*walk
  const edge=bootCenter+(travel<0?-bootDepth:bootDepth)/2
  const tilt=Math.atan2(edge,hipHeight)+Math.asin((travel-edge)/Math.hypot(hipHeight,edge))
  const lift=lifting ? .108*Math.sin(tau*(phase-.5))**2*walk : 0
  leg.rotation.x=tilt
  leg.position.y=hipHeight*Math.cos(tilt)+edge*Math.sin(tilt)+lift-hipY
}

export function citizen(id:string,gender:string){
  const female=gender==='female'
  const look=(id==='operations'?'estate':id)+'-'+(female?'female':'male')
  const p=profiles.find(p=>p.id===look)??profiles[0]
  const group=new T.Group()
  group.name='manager-'+look
  const mesh=new T.SkinnedMesh(bake(figure(p,female),true),plastic)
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
  mesh.boundingSphere=new T.Sphere(new T.Vector3(0,1.57,0),2.044)
  mesh.receiveShadow=mesh.castShadow=true
  group.add(mesh)

  const raincoat=rainGear('rain'),hood=rainGear('hood')
  raincoat.position.y=.098
  body.add(raincoat)
  head.add(hood)
  const phase=profiles.indexOf(p)*2.39996
  function pose(t:number,stride:number,amount:number,rain:boolean){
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
    raincoat.visible=hood.visible=rain
  }
  pose(0,0,0,false)
  function dispose(){
    group.removeFromParent()
    mesh.geometry.dispose()
    mesh.skeleton.dispose()
    group.clear()
  }
  return {group,pose,dispose}
}
