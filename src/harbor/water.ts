import * as T from 'three'

// life.tick drives the sea, the weather and all water in the shared brick kit.
export const waterUniforms = {
  seconds:{value:0}, night:{value:0}, rain:{value:0}, distant:{value:false}, sunStrength:{value:0}
}

export const weatherCommon = /* glsl */`
uniform float seconds, night, rain;
float hash(vec2 p) {
  vec3 a = fract(p.xyx * vec3(.1031,.1030,.0973));
  a += dot(a,a.yzx + 33.33);
  return fract((a.x+a.y)*a.z);
}
`

// Original harbour surface. Project the light into the camera's horizontal
// axis, leaving the geometry, seams and studs in world space.
export const waterSurface = /* glsl */`
uniform bool distant;
uniform float sunStrength;
float flecks(vec2 p,float t,float aa) {
  float phase=hash(floor(p));
  vec2 q=fract(p)-.5;
  float pulse=.5+.5*sin(t+phase*43.);
  q.x+=.13*sin(t*.35+phase*30.);
  q.y+=(phase-.5)*.51;
  float streak=length(vec2(q.x*.38,q.y));
  return smoothstep(.42,.95,pulse)*(1.-smoothstep(.033,.061+aa,streak))*(.35+.65*phase);
}
struct WaterSample {
  float t, aa, wave, glint;
  vec2 uv;
};
WaterSample sampleWater(vec2 p) {
  float t=seconds+.21*rain;
  float aa=max(.004,length(fwidth(p))*.36);
  float wave=.55*sin(.44*p.x+.29*p.y+t*1.3)+.45*sin(.68*p.y-.35*p.x-t*.95);
  vec2 horizon=normalize(vec2(viewMatrix[0][0],viewMatrix[2][0]));
  vec2 uv=vec2(dot(p,horizon),dot(p,vec2(-horizon.y,horizon.x)));
  uv.y+=.19*wave+.16*sin(uv.x*.76+t*.87);
  float glint=flecks(uv*vec2(.248,.73),t*1.65,aa*.41);
  if(!distant)glint+=.48*flecks((uv+8.3)*vec2(.61,1.45),t*2.1,aa*.49);
  glint*=1.-.53*rain;
  return WaterSample(t,aa,wave,glint,uv);
}
// Retain the sea's faint ambient flecks in shade. The sun changes their
// radiance, not the coverage of the transparent plastic.
void reflectWater(inout vec3 tint,inout float alpha,float glint,float shadow) {
  tint+=mix(vec3(1.,1.1,1.2),vec3(.09,.23,.38),night)*glint*(1.-.94*shadow);
  alpha+=.47*glint;
}
`

// Use the same standard light and shadow pipeline as the rest of the kit.
// Line lights chain this hook when cloning the material for a batch.
export function waterMaterial(stud:boolean) {
  const material = new T.MeshStandardMaterial({
    transparent:true, opacity:stud ? .54 : .46, roughness:.16,
    depthWrite:false, vertexColors:stud
  })
  material.onBeforeCompile = shader => {
    Object.assign(shader.uniforms,waterUniforms)
    const position = 'varying vec3 waterPoint;\n'
    shader.vertexShader = position + shader.vertexShader.replace('#include <project_vertex>', `
      #include <project_vertex>
      waterPoint = (modelMatrix * instanceMatrix * vec4(transformed, 1.)).xyz;
    `)
    shader.fragmentShader = position + weatherCommon + waterSurface + shader.fragmentShader.replace('#include <opaque_fragment>', `
      {
        WaterSample surface = sampleWater(waterPoint.xz);
        outgoingLight *= 1. + .09*surface.wave;
        float waterShadow=0.;
        #if defined(HARBOR_SUN_FILTER) && defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
          // The standard lighting path already shaded the brick itself.
          waterShadow=harborCover*sunStrength;
        #endif
        reflectWater(outgoingLight,diffuseColor.a,surface.glint,waterShadow);
        diffuseColor.a = min(diffuseColor.a,.96);
      }
      #include <opaque_fragment>
    `)
  }
  return material
}
