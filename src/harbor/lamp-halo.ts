import * as T from 'three'
import {hoodRadius,hoodRise} from './lamp-shadows'

const capture = {value:false}
let direct = false

// The opaque backdrop only presents RGB. Store inverse lens coverage in
// its spare alpha channel so MSAA resolves the visible piece of glass,
// including subpixel coverage at map scale. Opaque foreground bricks write 1.
export function markWorkLens(material:T.MeshPhongMaterial) {
  material.onBeforeRender = renderer => { capture.value = !direct && renderer.getRenderTarget() !== null }
  material.onBeforeCompile = shader => {
    shader.uniforms.captureLens = capture
    shader.fragmentShader = 'uniform bool captureLens;\n' + shader.fragmentShader.replace('#include <opaque_fragment>', `
      #include <opaque_fragment>
      if (captureLens) gl_FragColor.a = 0.;
    `)
  }
}

const uniforms = {
  intensity:{value:0},
  backColor:{value:null as T.Texture|null},
  backDepth:{value:null as T.DepthTexture|null},
  backRect:{value:new T.Vector4()},
  backShift:{value:0},
  cached:{value:false}
}

// Both live light passes follow the same crop, depth offset and direct mode.
const {backDepth,backRect,backShift,cached}=uniforms
export const haloDepth={backDepth,backRect,backShift,cached}

// The live pass can read the resolved backdrop without a texture copy.
// Direct rendering has no cached depth, but still tests the real scene depth.
export function haloBackdrop(target?:T.WebGLRenderTarget, rect?:T.Vector4, shift=0) {
  uniforms.cached.value = !!target
  uniforms.backColor.value = target?.texture ?? null
  uniforms.backDepth.value = target?.depthTexture ?? null
  if(rect) uniforms.backRect.value.copy(rect)
  uniforms.backShift.value = shift
}

// A card draws solid glass and tests its own live depth. Never sample the
// map's cached backdrop using the card camera's screen coordinates.
export function withDirectLamps(draw:()=>void) {
  const saved=direct, lens=capture.value, cached=uniforms.cached.value
  try {
    direct=true
    uniforms.cached.value=false
    draw()
  } finally {
    direct=saved
    capture.value=lens
    uniforms.cached.value=cached
  }
}

const plane = new T.PlaneGeometry(2,2)
const material = new T.ShaderMaterial({
  transparent:true, depthTest:true, depthWrite:false, blending:T.AdditiveBlending,
  uniforms,
  vertexShader:`
    uniform bool cached;
    uniform vec4 backRect;
    uniform sampler2D backColor;
    varying vec2 offset, depthUV;
    varying float exposure, depthRange;
    void main() {
      vec4 center = modelViewMatrix * instanceMatrix[3];
      vec2 scale = vec2(projectionMatrix[0].x, projectionMatrix[1].y) * .5;
      vec2 screen = (projectionMatrix * center).xy * .5 + .5;
      // At this elevation the shade hides the upper glass. Integrate the
      // exposed crescent instead of testing one point behind the cap.
      exposure = 1.;
      if(cached && instanceColor.r > .5) {
        float sum = 0.;
        vec2 pitch = scale * backRect.zw;
        vec2 origin = backRect.xy + screen * backRect.zw;
        for(int i=-1;i<=1;i++) {
          for(int j=-1;j<=1;j++) {
            vec2 probe = vec2(.155*float(i), -.245+.068*float(j));
            vec2 uv = origin + probe*pitch;
            // Cropped zoom frames may have stale pixels beyond the viewport.
            if(all(greaterThanEqual(uv,backRect.xy)) &&
               all(lessThanEqual(uv,backRect.xy+backRect.zw))) {
              sum += 1.-textureLod(backColor,uv,0.).a;
            }
          }
        }
        vec2 pixels = pitch * vec2(textureSize(backColor,0));
        float area = clamp(pixels.x*pixels.y*.105, .16, 1.);
        exposure = smoothstep(.015, .71, sum/(9.*area));
      }
      // Keep the halo at the source depth. Its broad lobe falls below the
      // rim, away from the opaque top plate. No shift towards the eye.
      offset = position.xy * vec2(1.55,1.64);
      center.xy += offset + vec2(0.,-.235);
      gl_Position = projectionMatrix * center;
      depthUV = backRect.xy + (gl_Position.xy*.5+.5)*backRect.zw;
      depthRange = -2./projectionMatrix[2].z;
    }
  `,
  fragmentShader:`
    uniform bool cached;
    uniform highp sampler2D backDepth;
    uniform float backShift, intensity;
    varying vec2 offset, depthUV;
    varying float exposure, depthRange;
    void main() {
      // Leave a soft edge at the hood and bracket without laying a bright
      // disk on their surfaces. Live objects also occlude via depthTest.
      float air = 1.;
      if(cached) {
        float gap = (texture2D(backDepth,depthUV).r + backShift - gl_FragCoord.z) * depthRange;
        air = smoothstep(.20,.66,gap);
      }
      // The back edge of the lip can be farther from the eye than the
      // bulb centre. Mask the full projected disk, including in previews.
      float lift = viewMatrix[1].y;
      float squash = max(.01,abs(viewMatrix[1].z));
      vec2 cap = vec2(offset.x,(offset.y-.235-${hoodRise}*lift)/squash);
      float radius = ${hoodRadius};
      air *= smoothstep(radius, radius+.105, length(cap));
      float d2 = dot(offset,offset);
      float rim = 1.-smoothstep(.12,.72,offset.y);
      float inner = exp(-5.4*d2);
      vec2 outer = offset + vec2(0.,.11);
      float veil = exp(-1.55*dot(outer,outer)) * (1.-smoothstep(1.38,2.38,d2));
      vec3 warm = vec3(1.,.74,.32)*(.52*inner) + vec3(1.,.52,.15)*(.34*veil);
      gl_FragColor = vec4(warm, intensity*exposure*air*rim);
    }
  `
})

export function setHaloPower(power:number) {
  uniforms.intensity.value=power
  material.visible=power>0
}

export function addWorkHalo(root:T.Group, center:T.Vector3, preview:boolean) {
  const glow = new T.InstancedMesh(plane,material,1)
  glow.userData.motion=true
  glow.frustumCulled=false
  glow.raycast=()=>{}
  glow.setMatrixAt(0,new T.Matrix4().setPosition(center))
  // A lifted preview is live and has no glass in the cached backdrop.
  glow.setColorAt(0,new T.Color(preview ? 0 : 1,1,1))
  root.add(glow)
}
