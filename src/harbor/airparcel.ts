import * as T from 'three'
import {Kit,release} from './bricks'
import {daylightHighlights} from './sun-response'

const paint=[
  [0xf03227,0xff4c35,0xc91a21,0x951a22],
  [0x168bdc,0x41b9f3,0x1473c9,0x14469b],
  [0xffac0a,0xffce25,0xf18a08,0xbc5d0a],
]
const oak=0xb35b26,pecan=0x783715,board=0xe39245,iron=0x512b23
const brass=0xffc642,bronze=0xb96a13,twine=0xffdf91
const sides=[-1,1],segments=8,turn=Math.PI*2/segments
const joint=2.43,center=4.10

// One tapered moulding, copied eight times around the vertical axis. Recess
// each edge into the mating seam so the panels read in both sun and rain.
function mould(){
  const vertices:number[]=[],tints:number[]=[],indices:number[]=[]
  const slices=18,columns=10
  for(let j=0;j<=slices;j++){
    const t=-1.36+2.64*j/slices
    const y=1.65*Math.sin(t)
    for(let i=0;i<=columns;i++){
      const u=i/columns,a=(u-.5)*turn
      const lip=Math.min(i,columns-i)
      const r=1.76*Math.cos(t)*(1+.16*Math.sin(t))*(lip===0?.959:lip===1?.986:1)
      const tint=lip===0?.47:lip===1?.92:1
      vertices.push(r*Math.sin(a),y,r*Math.cos(a))
      tints.push(tint,tint,tint)
      if(i<columns&&j<slices){
        const a=j*(columns+1)+i,b=a+columns+1
        indices.push(a,a+1,b,b,a+1,b+1)
      }
    }
  }
  const part=new T.BufferGeometry()
  part.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  part.setAttribute('color',new T.Float32BufferAttribute(tints,3))
  part.setIndex(indices)
  part.computeVertexNormals()
  return part
}

function chest(){
  const k=new Kit()
  k.box(0,0,0,2.03,.96,1.54,pecan)
  for(let i=0;i<3;i++){
    const y=.055+.297*i
    k.box(0,y,0,2.09,.278,1.58,i===1?oak:board)
  }
  k.box(0,.926,0,2.15,.09,1.63,iron)
  for(const s of sides)k.box(0,1.016,s*.405,2.11,.254,.789,oak)
  k.box(0,1.245,0,1.93,.073,.29,board)
  for(const s of sides){
    const x=.797*s
    k.box(x,.018,0,.233,1.27,1.66,iron)
    k.box(x,.065,0,.122,1.244,1.685,bronze)
    for(const f of sides){
      k.box(x,.09,f*.844,.253,.225,.084,brass)
      k.box(x,1.022,f*.844,.253,.19,.084,brass)
      k.cyl(x,.593,f*.868,.078,.066,brass,.078,0,Math.PI/2)
      k.cyl(x,1.29,.587*f,.15,.151,brass)
      // All four cords and their anchor studs share the suspended body's pivot.
      const from=new T.Vector3(x,1.39,.587*f),to=new T.Vector3(s*.16,joint,f*.11)
      const d=to.clone().sub(from),length=d.length()
      k.cyl((from.x+to.x)*.5,(from.y+to.y-length)*.5,(from.z+to.z)*.5,
        .055,length+.035,twine,.055,-Math.atan2(d.x,Math.hypot(d.y,d.z)),Math.atan2(d.z,d.y))
    }
    k.stud(s*.5,1.31,0,oak)
    // A recessed key slot on either face stays legible after rotating the map.
    k.box(0,.504,s*.843,.586,.619,.158,iron)
    k.box(0,.566,s*.931,.488,.524,.111,brass)
    k.cyl(0,.813,s*.994,.092,.048,iron,.092,0,Math.PI/2)
    k.flat(0,.674,s*1.015,.086,.157,.029,iron)
  }
  const box=k.build()
  box.position.y=-joint
  return box
}

export function airParcel(skin:number){
  const colors=paint[skin]??paint[0]
  const root=new T.Group(),pivot=new T.Group(),bag=new T.Group(),sling=new T.Group()
  root.name='harbor-air-parcel'
  root.add(pivot)
  pivot.rotation.y=-.45
  pivot.position.y=joint
  pivot.add(bag,sling)
  sling.add(chest())
  bag.position.y=center-joint

  const material=new T.MeshStandardMaterial({
    roughness:.216,metalness:.022,side:T.DoubleSide,vertexColors:true
  })
  material.onBeforeCompile=daylightHighlights
  const panels=new T.InstancedMesh(mould(),material,segments)
  const tone=new T.Color()
  for(let i=0;i<segments;i++)panels.setColorAt(i,tone.setHex(colors[[0,1,0,2][i%4]]))
  panels.castShadow=panels.receiveShadow=true
  panels.instanceMatrix.setUsage(T.DynamicDrawUsage)
  panels.boundingSphere=new T.Sphere(new T.Vector3(),3.65)
  bag.add(panels)

  const caps=new Kit()
  caps.cyl(0,1.55,0,.593,.136,colors[2])
  caps.stud(0,1.686,0,colors[0])
  caps.cyl(0,-1.677,0,.34,.145,colors[3])
  caps.cyl(0,-1.75,0,.27,.113,brass)
  caps.cyl(0,-1.895,0,.203,.145,colors[2],.116)
  const fittings=caps.build()
  bag.add(fittings)

  const rotation=new T.Euler(0,0,0,'YXZ'),matrix=new T.Matrix4(),scale=new T.Vector3()
  let previous=-1
  function tick(timeSeconds:number,pop:number){
    const p=T.MathUtils.clamp(pop,0,1),t=timeSeconds
    pivot.visible=p<1
    if(!pivot.visible){previous=-1;return}
    pivot.rotation.y=-.45+.145*Math.sin(t*.77)
    sling.rotation.z=.123*Math.sin(2.3*t+.4)+.41*p
    sling.rotation.x=.073*Math.cos(1.72*t)
    sling.scale.setScalar(1-p*p)
    sling.position.y=-.72*p*p
    bag.rotation.z=-.054*Math.sin(t*2.3)
    bag.rotation.x=.038*Math.sin(t*1.72)
    // Rigid sections separate during collection, with a small upward impulse.
    if(previous===p)return
    previous=p
    fittings.scale.setScalar(Math.max(.001,1-p*3))
    scale.setScalar(1-p*p)
    for(let i=0;i<segments;i++){
      const a=turn*i,r=2.73*p
      rotation.set(.74*p,a,(i%2?1:-1)*p*.65,'YXZ')
      matrix.makeRotationFromEuler(rotation).scale(scale)
        .setPosition(Math.sin(a)*r,1.6*p-2*p*p+.54*(i%2)*p,Math.cos(a)*r)
      panels.setMatrixAt(i,matrix)
    }
    panels.instanceMatrix.needsUpdate=true
  }
  tick(0,0)
  function dispose(){
    release(root)
    panels.geometry.dispose()
    material.dispose()
  }
  return {root,tick,dispose}
}
