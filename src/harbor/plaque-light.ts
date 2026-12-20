import * as T from 'three'

type Bulb = {x:number, y:number, z:number, r:number}
const globe = new T.SphereGeometry(1, 16, 10)
const glass = new T.MeshStandardMaterial({
  color:0xffefd1, emissive:0xffbc58, emissiveIntensity:0, roughness:.22
})
const quad = new T.PlaneGeometry(2,2)
const strength = {value:0}
export const plaquePower = (night:number) => T.MathUtils.smoothstep(night,.025,.8)
const halo = new T.ShaderMaterial({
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

// Only the frame and printed artwork receive these short-range lights.
// Keeping them local avoids adding every town bulb to every scene material.
export function lightPlaque(root:T.Group, picture:T.Mesh<T.PlaneGeometry,T.MeshStandardMaterial>, bulbs:Bulb[]){
  const frame = new T.MeshStandardMaterial({roughness:.32,metalness:.035})
  const centers = [new T.Vector3(),new T.Vector3()]
  const power = new T.Vector2()
  const lenses = new T.InstancedMesh(globe,glass,bulbs.length)
  const glows = new T.InstancedMesh(quad,halo,bulbs.length)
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
    power.setComponent(i,(bulbs.length===1?1.25:.84)*r/.19)
  })
  root.add(picture,lenses,glows)
  // Both receivers share the same two lamp positions after Assembly converts
  // local brick transforms to world space. A single lamp leaves power.y at 0.
  frame.onBeforeCompile=picture.material.onBeforeCompile=shader=>{
    shader.uniforms.plaqueCenters={value:centers}
    shader.uniforms.plaquePower={value:power}
    shader.uniforms.plaqueNight=strength
    shader.fragmentShader=`
      uniform vec3 plaqueCenters[2];
      uniform vec2 plaquePower;
      uniform float plaqueNight;
      `+shader.fragmentShader.replace('#include <emissivemap_fragment>',`
      #include <emissivemap_fragment>
      if (plaqueNight > 0.) {
        float lightSum = 0.;
        for(int i=0;i<2;i++){
          vec3 toBulb = (viewMatrix * vec4(plaqueCenters[i],1.)).xyz + vViewPosition;
          float d2 = dot(toBulb,toBulb);
          float incidence = dot(normal,toBulb) * inversesqrt(max(d2,.001));
          float facing = smoothstep(-.04,.24,incidence);
          float attenuation = (1.-smoothstep(6.25,16.,d2))/(1.+.62*d2);
          lightSum += plaquePower[i]*facing*attenuation;
        }
        totalEmissiveRadiance += plaqueNight * lightSum * vec3(1.,.74,.42)
          * (diffuseColor.rgb + vec3(.048,.031,.012));
      }`)
  }
  function tick(night:number){
    strength.value=plaquePower(night)
    glass.emissiveIntensity=1.85*strength.value
    halo.visible=strength.value>0
    for(let i=0;i<bulbs.length;i++){
      const {x,y,z}=bulbs[i]
      centers[i].set(x,y,z).applyMatrix4(root.matrixWorld)
    }
  }
  // Share the live vectors with the map, leaving the two shader slots intact.
  return {root,tick,plaqueLights:centers.slice(0,bulbs.length)}
}
