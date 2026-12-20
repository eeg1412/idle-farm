import * as T from 'three'
import { fireflyMask } from './firefly-mask'
import { boardWidth } from './plot-grid'
import { harborSea } from './sea'
import { waterUniforms, weatherCommon } from './water'

const shaderCommon = weatherCommon + /* glsl */`
uniform float span;
uniform vec2 centre;
#ifdef FIREFLY
  const float coreRadius = .187;
#endif
float coast(vec2 p) {
  return p.y-30.;
}
`

// One quad per drop. The same quad turns into a spreading ring on impact.
// The rain grid is anchored in world space even when the camera pans.
const weatherVertex = /* glsl */`
attribute float serial;
uniform float rows;
#ifdef TAVERN_MASK
  uniform sampler2D taverns;
  uniform vec2 tavernOrigin;
  uniform vec3 tavernPreview;
  float tavernFade(vec2 point,float radius) {
    vec2 uv = (point-tavernOrigin+.5)/vec2(textureSize(taverns,0));
    float cover = texture2D(taverns,uv).r;
    // Match the texture's one-stud linear fringe even on a moving board.
    vec2 d = abs(point-tavernPreview.xy)-${boardWidth/2};
    vec2 weight = clamp(1.-d,0.,1.);
    cover = max(cover,tavernPreview.z*weight.x*weight.y);
    // Include the bright core. At a corner both axes attenuate the sample.
    return 1.-smoothstep(0.,(1.-radius)*(1.-radius),cover);
  }
#endif
varying vec2 local;
varying float strength, age;
void main() {
  local = position.xy;
  vec2 tile = vec2(mod(serial,rows),floor(serial/rows));
  tile += floor(centre/4.)-floor(.5*rows);
  float seed = hash(tile);
  float size = clamp(span*.012,.72,1.95);
  vec4 eye;
  #ifdef FIREFLY
    // Keep a stable subset of world tiles as the visible area grows.
    float coverage = 100. / max(span,100.);
    if (seed <= .81 || hash(tile+vec2(29.,13.)) >= .25*coverage*coverage) {
      gl_Position = vec4(2.,2.,2.,1.);
      return;
    }
    vec2 point = 4.*(tile+vec2(seed,hash(tile.yx+5.)));
    point += vec2(sin(seconds*.68+seed*68.),cos(seconds*.53+seed*96.))*1.18;
    float y = 2.3+2.2*hash(tile+73.)+.75*sin(seconds*1.15+seed*47.);
    strength = night*night*(1.-.88*rain)*(1.-smoothstep(-2.,4.,coast(point)))
      *smoothstep(.81,.94,seed)*(.55+.45*sin(seconds*2.4+seed*51.));
    float glowSize = size*.92;
    #ifdef TAVERN_MASK
      strength *= tavernFade(point,glowSize*coreRadius);
    #endif
    age = seed;
    eye = viewMatrix*vec4(point.x,y,point.y,1.);
    eye.xy += local*glowSize;
  #else
    float clock = seconds*(.83+.33*seed)+seed*41.;
    vec2 key = tile+floor(clock)*vec2(5.87,9.7);
    vec2 point = (tile+vec2(hash(key),hash(key+19.)))*4.;
    float level = coast(point)>0. ? -1.363 : .055;
    float phase = fract(clock);
    age = (phase-.72)/.28;
    float fade = clamp(1.55-span*.007,.24,1.);
    strength = rain*(.62+.38*seed)*(1.-smoothstep(fade-.12,fade,hash(key+3.)));
    vec3 centre3 = vec3(point.x,level,point.y);
    if (age<0.) {
      float h = (.72-phase)*27.;
      vec3 wind = vec3(-.19,1.,.052);
      eye = viewMatrix*vec4(centre3+wind*(h+(.5+local.y*.5)*size*1.21),1.);
      eye.x += local.x*.047*size;
      strength *= smoothstep(.0,.09,phase);
    } else {
      centre3.xz += local*(.11+.48*age)*size;
      eye = viewMatrix*vec4(centre3,1.);
    }
  #endif
  gl_Position = projectionMatrix*eye;
}
`

const weatherFragment = /* glsl */`
varying vec2 local;
varying float strength, age;
void main() {
  float r = length(local);
  #ifdef FIREFLY
    float light = exp(-r*r*4.8);
    float dotLight = 1.-smoothstep(.104,coreRadius,r);
    gl_FragColor = vec4(mix(vec3(.66,1.,.049),vec3(1.,1.,.59),dotLight),
                        strength*(dotLight+.36*light));
  #else
    float a;
    if (age<0.) {
      a = (1.-abs(local.x))*(.31-.19*local.y);
    } else {
      float ring = 1.-smoothstep(.024,.165,abs(r-.803));
      a = ring*(1.-age)*.62;
    }
    gl_FragColor = vec4(mix(vec3(.78,.95,1.),vec3(.46,.68,.94),night),a*strength);
  #endif
  #include <colorspace_fragment>
}
`

export function life(){
  const root=new T.Group()
  const uniforms={
    ...waterUniforms,
    centre:{value:new T.Vector2()},span:{value:100},rows:{value:1}
  }
  const water=harborSea(uniforms,shaderCommon)
  root.add(water.root)

  const mask=fireflyMask()
  function particleMaterial(firefly:boolean,cardCentre?:T.Vector2){
    const defines:Record<string,number>={}
    const inputs={...uniforms}
    if(cardCentre)inputs.centre={value:cardCentre}
    if(firefly)defines.FIREFLY=1
    if(firefly&&!cardCentre){
      defines.TAVERN_MASK=1
      Object.assign(inputs,{
        taverns:{value:mask.texture},tavernOrigin:{value:mask.origin},tavernPreview:{value:mask.preview}
      })
    }
    return new T.ShaderMaterial({
      uniforms:inputs,defines,
      vertexShader:shaderCommon+weatherVertex,fragmentShader:shaderCommon+weatherFragment,
      transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
      blending:firefly?T.AdditiveBlending:T.NormalBlending
    })
  }
  const maxRows=120
  function particles(firefly:boolean){
    const geo=new T.InstancedBufferGeometry()
    geo.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0, 1,-1,0, 1,1,0, -1,1,0],3))
    geo.setIndex([0,1,2,0,2,3])
    geo.setAttribute('serial',new T.InstancedBufferAttribute(
      Float32Array.from({length:maxRows*maxRows},(_,i)=>i),1))
    const material=particleMaterial(firefly)
    const mesh=new T.Mesh(geo,material)
    mesh.name=firefly?'harbor-fireflies':'harbor-rain'
    mesh.visible=false
    mesh.frustumCulled=false
    mesh.raycast=()=>{}
    root.add(mesh)
    return mesh
  }
  const drops=particles(false),flies=particles(true)
  function tick(timeSeconds:number,night:number,rain:number,cx:number,cz:number,span:number,scale:number,camera:T.OrthographicCamera,sunStrength:number){
    uniforms.sunStrength.value=sunStrength
    uniforms.seconds.value=timeSeconds
    uniforms.night.value=night
    uniforms.rain.value=rain
    uniforms.centre.value.set(cx,cz)
    uniforms.span.value=span
    water.update(cx,cz,span,scale,camera)
    const rows=Math.min(maxRows,Math.ceil(span*.515)+12)
    uniforms.rows.value=rows
    drops.geometry.instanceCount=flies.geometry.instanceCount=rows*rows
    drops.visible=rain>.002
    flies.visible=night>.06 && rain<.97
  }
  function dispose(){
    root.removeFromParent()
    water.dispose()
    mask.dispose()
    for(const obj of [drops,flies]){
      obj.material.dispose()
      obj.geometry.dispose()
    }
  }
  return {root,tick,dispose,cardMaterial:particleMaterial,
    indexTaverns:mask.indexTaverns,previewTavern:mask.previewTavern}
}
