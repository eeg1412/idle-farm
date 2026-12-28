import * as T from 'three'
import {Kit,release} from './bricks'
import {handLift} from './figures/parts'
import {LocalEmitter} from './local-light-pass'

export type Inspection={kind:string,progress:number}

const steel=0x38526b, brass=0xffbb38, ivory=0xfff2c7, teal=0x2eb7b3
const quarter=Math.PI/2
function noPick(){}

// A small radial falloff for the camera-facing halo. The sprite and its
// texture are owned by this lantern, not the shared Kit plastic.
function lanternHalo(){
  const n=48,rgba=new Uint8Array(n*n*4)
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const u=(2*x+1)/n-1,v=(2*y+1)/n-1,i=(y*n+x)*4
    rgba[i]=rgba[i+1]=rgba[i+2]=255
    rgba[i+3]=Math.round(255*Math.max(0,1-u*u-v*v)**3)
  }
  const map=new T.DataTexture(rgba,n,n)
  map.magFilter=map.minFilter=T.LinearFilter
  map.needsUpdate=true
  const material=new T.SpriteMaterial({
    map,color:0xffb743,transparent:true,blending:T.AdditiveBlending,
    depthTest:true,depthWrite:false,toneMapped:false,
  })
  const halo=new T.Sprite(material)
  halo.scale.set(1.52,1.52,1)
  halo.raycast=noPick
  return halo
}

function makeLantern(tool:T.Group){
  // Keep the original rounded insert and centre all light at its midpoint.
  const k=new Kit()
  k.box(0,-.317/2,0,.31,.317,.31,0xffffff)
  const insert=k.build()
  insert.position.set(.363,-.571+.317/2,0)
  const core=insert.children[0] as T.InstancedMesh
  const material=new T.MeshPhongMaterial({color:0x65370e,emissive:0xffdc75})
  core.material=material
  core.raycast=noPick
  const halo=lanternHalo()
  const point=new LocalEmitter(0xffbd68,2.2,4.5,1.5)
  point.raycast=noPick
  insert.add(halo,point)
  tool.add(insert)

  function fade(size:number){
    material.emissiveIntensity=size
    halo.material.opacity=.58*size
    point.intensity=2.2*size
    point.visible=size>0
  }
  function dispose(){
    fade(0)
    halo.material.map?.dispose()
    halo.material.dispose()
    material.dispose()
    // The parent tool's release() disposes the Kit instance buffer.
  }
  return {point,fade,dispose}
}

// The grip lies inside figures/parts.hand once the arm has its handLift,
// relative to the shoulder. Local +Z points out through the front of the hand.
function makeTool(kind:string){
  const k=new Kit()
  if(kind!=='P'&&kind!=='M')k.box(0,-.055,0,.325,.11,.112,steel)
  switch(kind){
    case 'C':
      k.box(0,-.047,.099,.094,.094,.208,steel)
      for(let i=0;i<12;i++){
        const a=i*Math.PI/6
        k.box(.23*Math.sin(a),-.042,.412+.23*Math.cos(a),.143,.084,.065,brass,0,0,a)
      }
      break
    case 'F':
      // Offset the shaft to clear the outside of the hand.
      k.box(.143,-.48,0,.075,.529,.075,brass)
      for(let i=0;i<12;i++){
        const a=i*Math.PI/6
        k.box(.143+.242*Math.cos(a),-.718+.242*Math.sin(a)-.026,0,.052,.143,.063,teal,a)
      }
      for(let i=-2;i<=2;i++){
        const offset=i*.082,span=2*Math.sqrt(.242**2-offset**2)
        k.box(.143+offset,-.718-span/2,-.029,.023,span,.026,ivory)
        k.box(.143,-.718+offset-.012,-.046,span,.024,.026,ivory)
      }
      break
    case 'M':
      k.box(.161,-.049,0,.573,.098,.099,steel)
      for(const z of [-.15,.15]){
        k.box(.363,-.043,z/2,.079,.086,.185,steel)
        k.box(.363,-.204,z,.063,.219,.064,steel)
      }
      k.box(.363,-.256,0,.382,.083,.382,brass)
      k.box(.363,-.64,0,.382,.081,.382,steel)
      break
    case 'I':
      k.cyl(0,-.092,.112,.06,.184,steel,.06,0,quarter)
      k.cyl(0,-.158,.35,.155,.316,teal,.199,0,quarter)
      k.cyl(0,-.035,.51,.222,.07,ivory,.222,0,quarter)
      k.cyl(0,-.026,.538,.172,.052,brass,.172,0,quarter)
      for(let i=0;i<3;i++)k.flat(0,-.177-i*.011,.275+i*.072,i===0?.19:.124,.026,.029,ivory)
      break
    case 'P':
      // Both shoulders lift together. The opposite grip is 1.392 units away.
      k.box(-.696,-.061,0,1.72,.122,.119,brass)
      for(let i=-5;i<=5;i++)k.flat(-.696+i*.114,-.068,0,.035,.022,i%5===0?.107:.063,steel)
      break
  }
  const tool=k.build()
  tool.position.set(.046,-.655,.231)
  for(const mesh of tool.children)mesh.raycast=noPick
  return tool
}

function ease(p:number,start:number,end:number){
  const u=Math.min(1,Math.max(0,(p-start)/(end-start)))
  return u*u*(3-2*u)
}

export function inspectionMotion(body:T.Bone,head:T.Bone,left:T.Bone,right:T.Bone){
  let tool:T.Group|undefined,toolKind=''
  let lamp:ReturnType<typeof makeLantern>|undefined
  // Takes the handLift back out, so that the tool follows the pose alone.
  const holder=new T.Group()
  right.add(holder)
  function lantern():LocalEmitter|undefined{
    if(!lamp)return
    for(let node:T.Object3D|null=lamp.point;node;node=node.parent)if(!node.visible)return
    return lamp.point
  }
  function hide(){
    if(!tool?.visible)return
    tool.visible=false
    lamp?.fade(0)
  }
  function dispose(){
    lamp?.dispose()
    lamp=undefined
    if(tool)release(tool)
    tool=undefined
    toolKind=''
  }

  // The caller resets the ordinary pose on every frame. Only blend the
  // upper joints, keeping both soles on the narrow path even at full reach.
  function pose(inspection?:Inspection){
    if(!inspection)return hide()
    const {kind,progress:p}=inspection
    const weight=ease(p,0,.2)*(1-ease(p,.8,1))
    if(!weight)return hide()
    let lean=0,turn=0,tilt=0,look=0,nod=0
    let liftL=0,liftR=0,spreadL=.019,spreadR=.019
    let size=ease(p,.055,.18)*(1-ease(p,.82,.945))
    switch(kind){
      case 'C':{
        // Lean in over the leaves, sweep the lens, then lift it for a closer look.
        const close=ease(p,.51,.74)
        lean=.31-.18*close
        turn=.08-.48*ease(p,.18,.57)+.24*close
        tilt=-.073
        look=.35
        nod=.28-.18*close
        liftR=1.05+.33*close
        liftL=.24
        spreadL=.36
        break
      }
      case 'L':{
        // Beckon with one high hand and lower both hands for two soft pats.
        const calm=ease(p,.36,.55)
        const wave=Math.sin((p-.13)*Math.PI*12)
        const pat=Math.cos((p-.55)*Math.PI*14)
        lean=.045+.19*calm
        turn=-.13*(1-calm)
        look=.18*(1-calm)
        nod=.08+.105*calm*pat
        liftR=(2.17+.18*wave)*(1-calm)+(1.02-.19*pat)*calm
        spreadR=.17+(.42+.26*wave)*(1-calm)
        liftL=.23+(.79-.19*pat)*calm
        spreadL=.17
        size=0
        break
      }
      case 'F':{
        // Keep the rim above the jetty posts and raise the mesh to eye level.
        const raised=ease(p,.32,.53)*(1-ease(p,.65,.77))
        lean=.07-.05*raised
        turn=.05-.39*ease(p,.22,.55)+.21*ease(p,.65,.79)
        tilt=-.035
        look=.32
        nod=.24-.28*raised
        liftR=1.63+.39*raised
        liftL=-.18+.58*raised
        spreadL=.44-.31*raised
        size=ease(p,.2,.3)*(1-ease(p,.72,.8))
        break
      }
      case 'M':{
        // Sweep the lantern across the entrance and follow the arch overhead.
        const high=ease(p,.25,.48)*(1-ease(p,.62,.8))
        lean=.088
        turn=-.46+.62*ease(p,.23,.76)
        look=.23
        nod=.14-.43*high
        liftR=1.17+.94*high
        spreadR=0
        liftL=.27+.33*high
        break
      }
      case 'I':{
        // Tilt the sample cup twice and pause to read the graduation.
        const tip=ease(p,.2,.29)-ease(p,.29,.38)+ease(p,.38,.47)-ease(p,.47,.56)
        lean=.12
        turn=-.19
        tilt=-.09*ease(p,.48,.66)
        look=.43
        nod=.21-.115*ease(p,.5,.66)
        liftR=1.42-.5*tip+.13*ease(p,.54,.68)
        liftL=.54+.34*tip
        spreadR=.07+.21*tip
        break
      }
      case 'P':{
        // Deploy the straightedge only after both grips have cleared the coat.
        const up=ease(p,.29,.57)
        lean=.15-.11*up
        look=-.4+.8*ease(p,.24,.49)-.4*ease(p,.65,.79)
        nod=.28-.16*up
        liftL=liftR=1.34+.35*up
        spreadL=spreadR=0
        size=ease(p,.2,.31)*(1-ease(p,.7,.8))
        break
      }
      default:return hide()
    }
    body.rotation.x+=lean*weight
    body.rotation.y+=turn*weight
    body.rotation.z+=tilt*weight
    head.rotation.x+=nod*weight
    head.rotation.y+=(look-head.rotation.y)*weight
    left.rotation.x-=liftL*weight
    right.rotation.x-=liftR*weight
    left.rotation.z+=(-spreadL-left.rotation.z)*weight
    right.rotation.z+=(spreadR-right.rotation.z)*weight
    const pitch=right.rotation.x
    left.rotateX(-handLift*weight)
    right.rotateX(-handLift*weight)
    holder.rotation.x=handLift*weight
    if(size<=0)return hide()
    if(!tool||toolKind!==kind){
      dispose()
      tool=makeTool(kind)
      if(kind==='M')lamp=makeLantern(tool)
      toolKind=kind
      holder.add(tool)
    }
    tool.visible=true
    tool.scale.setScalar(size)
    if(lamp){
      tool.rotation.x=-pitch-body.rotation.x
      lamp.fade(size)
    }
  }
  return {pose,dispose,lantern}
}
