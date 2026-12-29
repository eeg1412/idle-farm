import * as T from 'three'
import { Kit, release } from './bricks'
import { type CarBody, cream, chrome, rubber, trim, sides, pins } from './traffic-body'
import { city } from './traffic-city'
import { sedans } from './traffic-sedans'
import { suv } from './traffic-suv'
import { family } from './traffic-family'
import { coaches } from './traffic-coaches'

const paints=[0xe9382a,0x38c5a4,0xffbe18,0x2261bb]
const glass=[0x4983a2,0x357491,0x365d77,0x549eb4]
const radius=.49

function chassis(k:Kit,style:number){
  const paint=bodies[style].paint
  k.box(0,.42,0,4,.6,1.62,paint)
  k.box(0,1,0,4,.36,2,paint)
  k.box(0,.54,0,1.38,.49,1.96,paint)
  for(const s of sides){
    k.box(s*2.02,.47,0,.24,.25,2,style===2?trim:chrome)
    k.box(s*2.15,.5,0,.05,.16,.56,cream)
    k.box(0,.45,s*.94,1.4,.12,.18,trim)
    for(const x of [-1.26,1.26])k.box(x,1,s*1.04,1.29,.17,.21,paint)
  }
  k.box(2,.79,0,.09,.43,.82,trim)
  for(const y of [.84,1,1.16])k.box(2.05,y,0,.045,.045,.69,chrome)
  k.box(-2.01,.91,0,.08,.09,.55,chrome)
}

// A single axis for both tyres keeps the asymmetric rim details rolling together.
function axle(style:number,x:number){
  const k=new Kit()
  for(const s of sides){
    function disc(dx:number,dy:number,z:number,r:number,depth:number,color:number){
      k.cyl(dx,dy-depth/2,s*z,r,depth,color,r,0,s*Math.PI/2)
    }
    disc(0,0,.986,radius,.32,rubber)
    disc(0,0,1.14,.317,.061,style===1?cream:chrome)
    disc(0,0,1.17,.187,.055,trim)
    disc(0,0,1.2,.107,.048,bodies[style].paint)
    for(let i=0;i<3;i++){
      const a=i*Math.PI*2/3
      disc(.246*Math.cos(a),.246*Math.sin(a),1.17,.047,.024,trim)
    }
  }
  const group=k.build()
  group.position.set(x,radius,0)
  return group
}

// Keep the outside face between the roof and the bonnet. The inner edge
// overlaps the side windows so even the steep coupe has closed corners.
function windscreen(k:Kit,style:number,x:number,roof:number,slope:number){
  const height=roof-1.36,tint=glass[style]
  const angle=Math.atan2(slope,height),length=Math.hypot(slope,height)
  const base=1.36+(height-length)/2
  const width=(Math.abs(slope)+.04)/Math.cos(angle)
  k.box(x-Math.sign(slope)*.02,base-width*Math.abs(Math.sin(angle))/2,0,width,length,1.8,tint,angle)
  for(const s of sides)k.box(x+slope/2,base,s*.9,.1,length,.1,style===3?cream:trim,angle)
}

function cabin(k:Kit,style:number,back:number,front:number,roof:number,slope:number){
  const height=roof-1.36
  k.box((front+back)/2,1.36,0,front-back,height,1.81,glass[style])
  windscreen(k,style,front,roof,slope)
  for(const s of sides){
    k.box(back,1.35,s*.9,.13,height+.02,.1,paints[style])
    k.box(front+slope*.8,1.4,s*1.045,.18,.18,.32,paints[style])
    k.box(back+.25,1.23,s*1,.24,.066,.056,chrome)
  }
}

function coupe(k:Kit){
  pins(k,1.5,1.36,paints[0])
  cabin(k,0,-.94,0,1.96,.54)
  windscreen(k,0,-.94,1.96,-.42)
  k.box(-.5,1.96,0,1,.17,2,cream)
  pins(k,-.5,2.13,cream)
  for(const s of sides){
    k.box(1.28,1.355,s*.116,1.36,.027,.15,cream)
    k.box(-1.79,1.36,s*.64,.19,.16,.12,trim)
  }
  k.box(-1.81,1.52,0,.38,.12,2,paints[0])
}

function pickup(k:Kit){
  pins(k,1.5,1.36,paints[1])
  cabin(k,1,.045,.93,2.15,.23)
  k.box(.5,2.15,0,1,.18,2,paints[1])
  pins(k,.5,2.33,paints[1])
  // Open bed with a slatted crate of citrus.
  k.box(-1,1.35,0,1.96,.08,1.96,trim)
  k.box(-1,1.43,0,1.49,.25,1.49,0xa8602b)
  for(const s of sides){
    k.box(-1,1.36,s*.925,2,.38,.15,paints[1])
    k.box(-1,1.74,s*.925,2,.07,.15,cream)
    for(const y of [1.44,1.7]){
      k.box(-1,y,s*.74,1.56,.2,.11,0xc87930)
      k.box(-1+s*.74,y,0,.11,.2,1.4,0xecaa53)
    }
    for(const x of [-1.38,-.62]){
      k.box(x,1.68,s*.34,.64,.56,.61,x< -1?0xff7931:0xffbf19)
      k.box(x+.08,2.23,s*.34,.3,.08,.15,0x659531,.28)
    }
  }
  k.box(-1.92,1.36,0,.16,.38,1.7,paints[1])
}

function van(k:Kit){
  cabin(k,2,.04,1.05,2.32,.46)
  k.box(.5,2.32,0,1,.19,2,paints[2])
  pins(k,.5,2.51,paints[2])
  k.box(-1,1.35,0,2,1.16,2,paints[2])
  k.box(-1,2.51,0,2,.16,2,cream)
  for(const x of [-1.5,-.5])pins(k,x,2.67,cream)
  for(const s of sides){
    k.box(-1,1.68,s,1.91,.32,.06,0xe96219)
    for(const x of [-1.27,-.87])k.box(x,1.59,s*1.04,.21,.5,.05,cream,-.42)
    k.box(-2,1.39,s*.48,.08,1.07,.89,0xffd044)
    k.box(-2.045,1.49,s*.135,.05,.33,.08,trim)
  }
}

function wagon(k:Kit){
  pins(k,1.5,1.36,paints[3])
  cabin(k,3,-1.91,.96,2.09,.21)
  k.box(-.5,2.09,0,3,.16,2,cream)
  pins(k,.5,2.25,cream)
  for(const s of sides){
    k.box(0,1.26,s,3.91,.09,.064,cream)
    for(const x of [-1.06,.02])k.box(x,1.36,s*.899,.11,.73,.09,cream)
    k.box(-1,2.25,s*.82,1.87,.17,.12,chrome)
    k.box(-1+s*.68,2.34,0,.14,.11,1.7,trim)
  }
  k.box(-1,2.45,0,1.74,.44,1.4,0xc46a31)
  for(const s of sides)k.box(-1+s*.48,2.44,0,.14,.48,1.43,0x733924)
  k.box(-1,2.64,0,1.76,.055,1.41,0x853d22)
}

const roadBodies:readonly CarBody[]=[
  {paint:paints[0],build:coupe,round:true},
  {paint:paints[1],build:pickup,round:true},
  {paint:paints[2],build:van},
  {paint:paints[3],build:wagon},
  ...city,...sedans,...suv,...family,
]
// Coach IDs follow the regular cars for both passing and visiting traffic.
const bodies=[...roadBodies,...coaches]
export const carCount=roadBodies.length
export const parkingCarCount=bodies.length

const palette=[
  0xe9382a,0xff862e,0xffcc1a,0x9ecd41,0x208b68,0x3dd3bc,
  0x149ee7,0x2261bb,0x6052bd,0xb191ff,0xff739a,0xf6fbff,
]
const skins=bodies.map(({paint})=>palette.includes(paint)?palette:[...palette,paint])

export function trafficRoll(seed:number):number{
  let x=Math.imul(seed^(seed>>>16),0x85ebca6b)
  x=Math.imul(x^(x>>>13),0xc2b2ae35)
  return (x^(x>>>16))>>>0
}

function carSkin(style:number,...groups:T.Group[]){
  const choices=skins[style],color=new T.Color()
  const targets:{mesh:T.InstancedMesh,indices:number[]}[]=[]
  let current=bodies[style].paint
  // Identify painted parts only once, before any pooled car can change colour.
  for(const group of groups)for(const child of group.children){
    const mesh=child as T.InstancedMesh,indices:number[]=[]
    for(let i=0;i<mesh.count;i++){
      mesh.getColorAt(i,color)
      if(color.getHex()===current)indices.push(i)
    }
    if(indices.length)targets.push({mesh,indices})
  }
  return function setSkin(seed:number){
    const next=choices[trafficRoll(seed)%choices.length]
    if(next===current)return
    current=next
    color.setHex(next)
    for(const {mesh,indices} of targets){
      for(const i of indices)mesh.setColorAt(i,color)
      mesh.instanceColor!.needsUpdate=true
    }
  }
}

const lensOffset=.69
function lamps(front:boolean,style:number){
  const k=new Kit(),color=front?0xffefb6:0xf02919
  for(const s of sides){
    if(front&&bodies[style].round)k.cyl(2.02,.994,s*lensOffset,.207,.16,color,.207,-Math.PI/2)
    else k.box(front?2.02:-2.02,.87,s*lensOffset,.16,.39,.41,color)
  }
  const root=k.build(false)
  const material=new T.MeshPhongMaterial({emissive:front?0xffda80:0xff1004,emissiveIntensity:0,shininess:65})
  for(const lens of root.children)(lens as T.InstancedMesh).material=material
  return {root,material}
}

// Two soft lobes on one depth-tested road decal. Local +X follows the steering.
export const beamLength=3.25,beamWidth=3.5,beamCenter=2.07+beamLength/2
const roadQuad=new T.PlaneGeometry(beamLength,beamWidth).rotateX(-Math.PI/2)
function headlights(geometry:T.BufferGeometry){
  const beam=new T.Mesh(geometry,new T.ShaderMaterial({
    transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    uniforms:{strength:{value:0}},
    vertexShader:`
      varying vec2 p;
      void main(){
        p=vec2(uv.x,position.z);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      varying vec2 p;
      uniform float strength;
      void main(){
        float spread=.31+.72*p.x;
        float lobe=1.-smoothstep(0.,spread,abs(abs(p.y)-${lensOffset}));
        float falloff=smoothstep(0.,.14,p.x)*(1.-smoothstep(.12,1.,p.x));
        gl_FragColor=vec4(1.,.76,.38,lobe*falloff*strength);
      }`,
  }))
  beam.position.set(beamCenter,.045,0)
  beam.visible=false
  return beam
}

export function trafficCar(style:number,beamGeometry:T.BufferGeometry=roadQuad){
  const root=new T.Group(),body=new Kit()
  chassis(body,style)
  bodies[style].build(body)
  const rear=axle(style,-1.26),front=axle(style,1.26)
  const head=lamps(true,style),tail=lamps(false,style),beam=headlights(beamGeometry)
  const shell=body.build(),setSkin=carSkin(style,shell,rear,front)
  root.add(shell,rear,front,head.root,tail.root,beam)
  function update(distance:number,night:number){
    rear.rotation.z=front.rotation.z=-distance/radius
    const light=T.MathUtils.smoothstep(night,0,.83)
    head.material.emissiveIntensity=light*1.65
    tail.material.emissiveIntensity=light*1.1
    beam.material.uniforms.strength.value=light*.53
    beam.visible=light>0
  }
  // The shell plastics and the default road quad belong to every car.
  function dispose(){
    release(root)
    for(const {material} of [head,tail,beam])material.dispose()
  }
  return {root,update,setSkin,dispose}
}
