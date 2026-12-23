import * as T from 'three'
import {Kit,release} from './bricks'
import type {LocalLightPass} from './local-light-pass'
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
const lampX=1.129,lampY=.602,lampZ=.873,windowWidth=.232,windowDepth=.28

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

// Extend the strap plates around the corner and leave the iron lid seam
// exposed. The two visible sides of one insert form a continuous window.
function cornerWindow(k:Kit,glass:Kit,s:number,f:number){
  k.box(.903*s,.09,.716*f,.465,.222,.33,brass)
  k.box(.903*s,1.022,.716*f,.465,.19,.33,brass)
  k.box(.987*s,.22,.707*f,.242,.87,.288,iron)
  glass.box((lampX-windowWidth/2)*s,lampY-.29,(lampZ-windowDepth/2)*f,windowWidth,.58,windowDepth,0xffda8a)

  // Thin returns at the ends of the glass, with a crossbar at rivet height.
  k.box(.899*s,.297,.858*f,.038,.606,.066,brass)
  k.box(1.103*s,.297,.595*f,.088,.606,.042,brass)
  for(const y of [.288,.867]){
    k.box(1.01*s,y,.734*f,.28,.049,.322,brass)
  }
  k.box(1.012*s,.612,.736*f,.26,.028,.3,bronze)
}

// Bake the old radial falloff once for all four depth-tested sprites.
function haloMaterial(){
  const n=48,rgba=new Uint8Array(n*n*4)
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const u=(2*x+1)/n-1,v=(2*y+1)/n-1,i=(y*n+x)*4
    rgba[i]=rgba[i+1]=rgba[i+2]=255
    rgba[i+3]=Math.round(255*Math.max(0,1-u*u-v*v)**4)
  }
  const map=new T.DataTexture(rgba,n,n)
  map.magFilter=map.minFilter=T.LinearFilter
  map.needsUpdate=true
  return new T.SpriteMaterial({
    map,color:new T.Color(1,.53,.13),opacity:0,visible:false,transparent:true,
    blending:T.AdditiveBlending,depthTest:true,depthWrite:false,toneMapped:false
  })
}

function chest(){
  const k=new Kit(),glass=new Kit()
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
      cornerWindow(k,glass,s,f)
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
  const lens=new T.MeshPhongMaterial({
    emissive:0xffbd5c,emissiveIntensity:0,specular:0xffecc4,shininess:62
  })
  const bulbs=glass.build(false).children[0] as T.InstancedMesh
  bulbs.material=lens
  box.add(bulbs)
  const halo=haloMaterial(),anchors:T.Vector3[]=[]
  for(const s of sides)for(const f of sides){
    const glow=new T.Sprite(halo)
    glow.position.set(lampX*s,lampY,lampZ*f)
    glow.scale.set(.94,.94,1)
    glow.raycast=()=>{}
    box.add(glow)
    // The lock projects beyond the glass. Sample the outgoing light just
    // outside the corner so both the lock face and side boards face it.
    anchors.push(new T.Vector3((lampX+windowWidth/3)*s,lampY,(lampZ+windowDepth*.8)*f))
  }
  box.position.y=-joint
  const position=new T.Vector3(),tint=new T.Color(1,.64,.28)
  let power=0
  function light(level:number){
    power=level
    lens.emissiveIntensity=.86*level
    halo.opacity=.18*level
    halo.visible=level>0
  }
  function addLights(pass:LocalLightPass){
    if(power<=0)return
    box.updateWorldMatrix(true,false)
    const radius=2*box.matrixWorld.getMaxScaleOnAxis()
    for(const anchor of anchors){
      const p=position.copy(anchor).applyMatrix4(box.matrixWorld)
      pass.add(p.x,p.y,p.z,radius,.9*power,tint)
    }
  }
  function dispose(){
    lens.dispose()
    halo.map?.dispose()
    halo.dispose()
  }
  return {box,light,addLights,dispose}
}

export function airParcel(skin:number){
  const colors=paint[skin]??paint[0]
  const root=new T.Group(),pivot=new T.Group(),bag=new T.Group(),sling=new T.Group()
  root.name='harbor-air-parcel'
  root.add(pivot)
  pivot.rotation.y=-.45
  pivot.position.y=joint
  pivot.add(bag,sling)
  const parcel=chest()
  sling.add(parcel.box)
  bag.position.y=center-joint

  const material=new T.MeshStandardMaterial({
    roughness:.216,metalness:.022,side:T.DoubleSide,vertexColors:true
  })
  material.onBeforeCompile=daylightHighlights
  const panels=new T.InstancedMesh(mould(),material,segments)
  const tone=new T.Color()
  for(let i=0;i<segments;i++)panels.setColorAt(i,tone.setHex(colors[[0,1,0,2][i%4]]))
  panels.castShadow=true
  // A reused shadow map can project an earlier pose onto the moving panels.
  panels.receiveShadow=false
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
  function addLights(pass:LocalLightPass){
    if(root.visible&&pivot.visible)parcel.addLights(pass)
  }
  function dispose(){
    release(root)
    parcel.dispose()
    panels.geometry.dispose()
    material.dispose()
  }
  return {root,tick,light:parcel.light,addLights,dispose}
}
