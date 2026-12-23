import * as T from 'three'
import { brickPlastic } from './bricks'
import { daylightHighlights } from './sun-response'

type Bulb = {x:number, y:number, z:number, r:number}
const globe = new T.SphereGeometry(1, 16, 10)
const glass = new T.MeshStandardMaterial({
  color:0xffefd1, emissive:0xffbc58, emissiveIntensity:0, roughness:.22
})
export const glowQuad = new T.PlaneGeometry(2,2)
const strength = {value:0}
export const plaquePower = (night:number) => T.MathUtils.smoothstep(night,.025,.8)
export function warmHalo(strength: { value: number }) {
  return new T.ShaderMaterial({
  uniforms:{strength}, transparent:true, depthWrite:false, blending:T.AdditiveBlending,
  vertexShader:`
    varying vec2 falloff;
    void main(){
      falloff = position.xy;
      vec4 center = modelViewMatrix * instanceMatrix[3];
      float radius = length(instanceMatrix[0].xyz);
      center.xy += falloff * radius * 4.6;
      gl_Position = projectionMatrix * center;
    }`,
  fragmentShader:`
    varying vec2 falloff;
    uniform float strength;
    void main(){
      float d = dot(falloff,falloff);
      float glow = (.42 * exp(-5.8*d) + .38 * exp(-23.*d)) * (1.-smoothstep(.58,1.,d));
      gl_FragColor = vec4(1.,.55,.16,strength * glow);
    }`
  })
}
const halo = warmHalo(strength)

// The lens emits and the quad represents the glow in air. The same map
// pass lights the frame, artwork and neighbours once, including occlusion.
export function lightPlaque(root:T.Group, picture:T.Mesh<T.PlaneGeometry,T.MeshStandardMaterial>, bulbs:Bulb[]){
  const frame = brickPlastic()
  frame.roughness=.32
  frame.metalness=.035
  picture.material.onBeforeCompile=daylightHighlights
  const centers = bulbs.map(()=>new T.Vector3())
  const lenses = new T.InstancedMesh(globe,glass,bulbs.length)
  const glows = new T.InstancedMesh(glowQuad,halo,bulbs.length)
  glows.raycast = () => {}
  for(const part of root.children)if(part instanceof T.InstancedMesh)part.material=frame
  bulbs.forEach(({x,y,z,r},i)=>{
    const matrix = new T.Matrix4().makeScale(r,r,r).setPosition(x,y,z)
    lenses.setMatrixAt(i,matrix)
    glows.setMatrixAt(i,matrix)
    // The town batch packs instance colours even for single-colour lenses.
    const white = new T.Color(0xffffff)
    lenses.setColorAt(i,white)
    glows.setColorAt(i,white)
  })
  root.add(picture,lenses,glows)
  function tick(night:number){
    strength.value=plaquePower(night)
    glass.emissiveIntensity=1.85*strength.value
    halo.visible=strength.value>0
    for(let i=0;i<bulbs.length;i++){
      const {x,y,z}=bulbs[i]
      centers[i].set(x,y,z).applyMatrix4(root.matrixWorld)
    }
  }
  return {root,tick,plaqueLights:centers}
}
