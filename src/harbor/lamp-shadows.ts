import * as T from 'three'
import type { Kit } from './bricks'

// Local shadow maps use the actual opaque Kit, before it is batched or
// simplified for distance. The glass, sprites and effects aren't blockers.
// Five square views cover the sides and underside. The opaque hood fully
// covers the +Y face. Its lip also gets an exact segment/disk test.
export const hoodRadius = .465, hoodRise = .235
const size = 192, near = .055, far = 6
const axes = [
  new T.Vector3(1,0,0), new T.Vector3(-1,0,0),
  new T.Vector3(0,0,1), new T.Vector3(0,0,-1), new T.Vector3(0,-1,0),
]
// Preserve the production rows at full resolution. The nine gardens and
// the parking lot share the remaining five rows, two layouts per row.
export const gardenLayouts = {
  soil:13, emptyField:14, orchard:15, paddy:16,
  pool:17, seaPool:18, pasture:19, hive:20, tray:21, parking:22,
} as const
const columns = 2, gardenStart = gardenLayouts.soil
const gardenY = Math.ceil(gardenStart/columns)*size
const gardenRows = Math.ceil(Object.keys(gardenLayouts).length/columns)
const gardenSize = Math.floor((2048-gardenY)/gardenRows)
const width = axes.length * columns * size, height = gardenY+gardenRows*gardenSize
const depth = new T.DepthTexture(width,height,T.UnsignedIntType)
depth.magFilter = depth.minFilter = T.NearestFilter
const atlas = new T.WebGLRenderTarget(width,height,{
  depthTexture:depth,format:T.RedFormat,generateMipmaps:false
})
atlas.scissorTest = true
export const lampDepth = { value:depth }
const stage = new T.Scene()
stage.overrideMaterial = new T.MeshBasicMaterial({side:T.DoubleSide,colorWrite:false})
const camera = new T.PerspectiveCamera(90,1,near,far)
const aim = new T.Vector3()
const layouts = new Map<number,{model:T.Group,center:T.Vector3}>()
const pending = new Set<number>()
let owner:T.WebGLRenderer|undefined

// The retired second production orchard (index 11) remains unused.
// Store one small immutable copy per layout for WebGL context restoration.
export function registerLamp(row:number, kit:Kit, center:T.Vector3) {
  if (layouts.has(row)) return
  const model=kit.build(false)
  // The depth-only override would otherwise turn clear water into a solid lid.
  for (const child of model.children) {
    if (child instanceof T.InstancedMesh && child.material.transparent) child.visible=false
  }
  layouts.set(row,{model,center})
  pending.add(row)
}

export function restoreLampShadows() {
  for (const row of layouts.keys()) pending.add(row)
}

export function bakeLampShadows(renderer:T.WebGLRenderer) {
  if (owner!==renderer) {
    owner=renderer
    restoreLampShadows()
  }
  if (!pending.size) return
  const previous=renderer.getRenderTarget()
  const auto=renderer.autoClear, shadows=renderer.shadowMap.enabled
  try {
    renderer.shadowMap.enabled=false
    renderer.autoClear=true
    for (const row of pending) {
      const {model,center}=layouts.get(row)!
      const garden=row>=gardenStart, index=garden ? row-gardenStart : row
      const res=garden ? gardenSize : size
      const top=(garden ? gardenY : 0)+Math.floor(index/columns)*res
      stage.add(model)
      camera.position.copy(center)
      for (let i=0;i<axes.length;i++) {
        camera.up.set(0,i===4 ? 0 : 1,i===4 ? 1 : 0)
        camera.lookAt(aim.copy(center).add(axes[i]))
        atlas.viewport.set((i+index%columns*axes.length)*res,top,res,res)
        atlas.scissor.copy(atlas.viewport)
        renderer.setRenderTarget(atlas)
        renderer.render(stage,camera)
      }
      stage.remove(model)
    }
    pending.clear()
  } finally {
    stage.clear()
    renderer.setRenderTarget(previous)
    renderer.autoClear=auto
    renderer.shadowMap.enabled=shadows
  }
}

// World -> the quarter-turned board. The fourth component of workPosition
// packs the permanent layout index and the current placement heading.
export const lampVisibility = /* glsl */`
uniform highp sampler2D workDepth;
varying float vWorkCode;
vec3 boardDirection(vec3 v, float turn) {
  if (turn >= 2.) v.xz = -v.xz;
  if (mod(turn,2.) > .5) v.xz = vec2(-v.z,v.x);
  return v;
}
float workVisibility(vec3 toLamp, vec3 surfaceNormal) {
  float code = floor(vWorkCode+.5);
  float turn = mod(code,4.);
  vec3 ray = boardDirection(-toLamp * mat3(viewMatrix),turn);
  vec3 n = boardDirection(surfaceNormal * mat3(viewMatrix),turn);
  // Test the complete metal lip, including the gaps between polygon edges.
  if (ray.y >= ${hoodRise} && length(ray.xz) * ${hoodRise} <= ray.y * ${hoodRadius}) return 0.;
  vec3 a = abs(ray);
  float face;
  vec3 forward, right, up;
  if (a.y >= max(a.x,a.z)) {
    if (ray.y >= 0.) return 0.;
    face=4.; forward=vec3(0.,-1.,0.); up=vec3(0.,0.,1.);
  } else if (a.x >= a.z) {
    face = ray.x>0. ? 0. : 1.;
    forward=vec3(sign(ray.x),0.,0.); up=vec3(0.,1.,0.);
  } else {
    face = ray.z>0. ? 2. : 3.;
    forward=vec3(0.,0.,sign(ray.z)); up=vec3(0.,1.,0.);
  }
  right=cross(forward,up);
  float distanceAlongFace=dot(ray,forward);
  vec2 plane=vec2(dot(ray,right),dot(ray,up))/max(distanceAlongFace,.001);
  float layoutIndex=floor(code*.25);
  bool garden=layoutIndex>=${gardenStart.toFixed(1)};
  if(garden) layoutIndex-=${gardenStart.toFixed(1)};
  float res=garden ? ${gardenSize.toFixed(1)} : ${size.toFixed(1)};
  vec2 texel=(plane*.5+.5)*res-.5;
  vec2 base=floor(texel), blend=fract(texel);
  vec2 origin=vec2(face+mod(layoutIndex,${columns.toFixed(1)})*${axes.length.toFixed(1)},
                   floor(layoutIndex/${columns.toFixed(1)}))*res;
  if(garden) origin.y+=${gardenY.toFixed(1)};
  float visible=0.;
  // Compare four independent depths, never an interpolated depth across
  // an occluder. Project each tap onto the receiver's plane to avoid acne
  // on sloped bricks without biasing through the lamp's thin metalwork.
  for (int i=0;i<4;i++) {
    vec2 tap=vec2(float(i%2),float(i/2));
    vec2 pixel=clamp(base+tap,vec2(0.),vec2(res-1.));
    vec2 slope=(pixel+.5)*(2./res)-1.;
    vec3 dir=forward+right*slope.x+up*slope.y;
    float receiver=dot(n,ray)/min(-.0001,dot(n,dir));
    float z=texelFetch(workDepth,ivec2(origin+pixel),0).r;
    float nearest=(${near} * ${far.toFixed(1)})/(${far.toFixed(1)} - z * (${far.toFixed(1)} - ${near}));
    vec2 weight=mix(1.-blend,blend,tap);
    visible+=weight.x*weight.y*step(receiver,nearest+.004);
  }
  return visible;
}
`
