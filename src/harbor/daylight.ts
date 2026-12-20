import * as T from 'three'

// Shared by the harbor and its line cards, including already compiled materials.
export const sunCompression = {value:0}

// Lift only low daylight rays. At y=.6 the curve rejoins the solar path
// with slope 1. At the horizon a level shadow is just under twice the height.
export function renderSunDirection(direction:readonly number[]){
 const [x,y,z]=direction
 if(y<0||y>=.6)return direction
 const raised=.45+.15*(y/.6)**4
 const scale=Math.sqrt(1-raised*raised)/Math.hypot(x,z)
 return [x*scale,raised,z*scale]
}

// The former fixed sun at (-110,136,46) sets the direct-light ceiling on
// horizontal surfaces. Ease into it with matching slopes at both ends.
const referenceSunY=136/Math.hypot(110,136,46)
export function sunIntensity(y:number,strength:number,night:number){
 const direct=2.73*strength
 const reference=2.73-2.13*night
 const limit=reference*referenceSunY
 const halfWidth=(reference-limit)/2
 const horizontal=direct*y
 if(horizontal<=limit-halfWidth)return direct
 const gap=Math.max(0,limit+halfWidth-horizontal)
 return (limit-gap*gap/(4*halfWidth))/y
}

// Bake a small light probe once. The diffuse sky, warm quay, cool sea and
// long white windows give curved studs, panels and glass different highlights.
export function skylight(renderer:T.WebGLRenderer) {
  const stage=new T.Scene()
  stage.background=new T.Color(0xbad6f4).multiplyScalar(.58)
  const shape=new T.PlaneGeometry(1,1)
  function panel(x:number,y:number,z:number,w:number,h:number,c:number,power:number){
    const mat=new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(power),toneMapped:false})
    const m=new T.Mesh(shape,mat)
    m.position.set(x,y,z)
    m.scale.set(w,h,1)
    m.lookAt(0,0,0)
    stage.add(m)
  }
  panel(0,-6,0,60,60,0xb39270,.48)
  panel(0,-3,8,38,6,0x4384aa,.75)
  panel(0,-1,-9,36,4,0x51614b,.53)
  panel(-8,6,1,5,11,0xfff7e0,5.4)
  panel(4,5,-7,12,1.7,0xf3faff,6.2)
  panel(6,2,5,1.9,7,0xe1f5ff,3.7)
  panel(-1,8,3,10,2,0xffffff,2)
  const bake=new T.PMREMGenerator(renderer)
  const result=bake.fromScene(stage,.015,.1,80,{size:128})
  bake.dispose()
  shape.dispose()
  for(const m of stage.children)(m as T.Mesh<T.PlaneGeometry,T.MeshBasicMaterial>).material.dispose()
  return result
}
