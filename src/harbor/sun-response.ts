import * as T from 'three'
import { sunCompression } from './daylight.ts'

// During the static pass, store lit and fully shaded colors side by side.
// Both alphas still carry exactly the same coverage, including work lenses.
export const captureSunResponse = { value: false }

const lightChunk = '#include <lights_fragment_begin>'
const shadeMarker = '/* HARBOR_SHADE_HIGHLIGHTS */'

// Keep Three's BRDF and isolate only the first sun's contribution to the
// opaque cache. Direct draws retain the original shadow lookup.
const lights = `#if defined( OPAQUE ) && defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
  bool harborCapture = captureSunResponse && receiveShadow;
#else
  const bool harborCapture = false;
#endif
vec3 harborSunLoss = vec3( 0.0 );
#ifdef USE_CLEARCOAT
  vec3 harborCoatLoss = vec3( 0.0 );
#endif
` + T.ShaderChunk.lights_fragment_begin.replace(
  /directLight\.color \*= ([^;]+directionalShadowMap\[ i \][^;]+;)(\s*#endif\s*RE_Direct\([^;]+;)/,
  `directLight.color *= ( UNROLLED_LOOP_INDEX == 0 && harborCapture ) ? 1.0 : $1
    #if UNROLLED_LOOP_INDEX == 0
      vec3 harborDiffuseBefore = reflectedLight.directDiffuse;
      vec3 harborSpecularBefore = reflectedLight.directSpecular;
      #ifdef USE_CLEARCOAT
        vec3 harborCoatBefore = clearcoatSpecularDirect;
      #endif
    #endif
    $2
    #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0 && UNROLLED_LOOP_INDEX == 0
      if ( harborCapture ) {
        vec3 sun = ( reflectedLight.directDiffuse - harborDiffuseBefore )
                 + ( reflectedLight.directSpecular - harborSpecularBefore );
        harborSunLoss = sun * directionalLightShadow.shadowIntensity;
        #ifdef USE_CLEARCOAT
          harborCoatLoss = ( clearcoatSpecularDirect - harborCoatBefore ) * directionalLightShadow.shadowIntensity;
        #endif
      }
    #endif`
)

type Hook = T.Material['onBeforeCompile']

// Start compressing bright surfaces earlier in strong sunshine. The curve
// joins with unit slope and scales RGB together to preserve the hue.
export function daylightHighlights(shader: Parameters<Hook>[0]) {
  shader.uniforms.sunCompression = sunCompression
  shader.fragmentShader = shader.fragmentShader.replace('void main() {', `
    uniform float sunCompression;
    vec3 brickHighlights( vec3 light, float weight ) {
      float peak = max3( light );
      float knee = mix( 0.82, 0.60, sunCompression );
      if ( peak <= knee ) return light;
      float excess = peak - knee;
      float room = 1.0 - knee;
      float mapped = knee + room * excess / ( room + excess );
      return light * mix( 1.0, mapped / peak, weight );
    }
    void main() {`).replace('#include <opaque_fragment>', `
    #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
      float daylightWeight = min( 1.0, max3( directionalLights[0].color ) );
      vec3 litBrick = brickHighlights( outgoingLight, daylightWeight );
      ${shadeMarker}
      outgoingLight = litBrick;
    #endif
    #include <opaque_fragment>`)
}

// Apply the window's Fresnel factor to the linear loss before computing
// the shaded endpoint, with or without highlight compression.
const coatLoss = `#ifdef USE_CLEARCOAT
  if ( harborCapture ) {
    harborSunLoss = harborSunLoss * ( 1.0 - material.clearcoat * Fcc ) + harborCoatLoss * material.clearcoat;
  }
#endif
`

// Roll off each endpoint before the work lamps add their local contribution.
const brickShade = `if ( harborCapture ) {
  harborSunLoss = litBrick - brickHighlights( max( outgoingLight - harborSunLoss, vec3( 0.0 ) ), daylightWeight );
}`

// Both sRGB attachments accept linear RGB.
const shaded = `if ( harborCapture ) {
  harborShade.rgb = max( outgoingLight - harborSunLoss, vec3( 0.0 ) );
}`

function addOutput(shader: Parameters<Hook>[0], receiver: boolean) {
  let source = shader.fragmentShader
  const lit = receiver && source.includes(lightChunk)
  if (lit) {
    shader.uniforms.captureSunResponse = captureSunResponse
    source = 'uniform bool captureSunResponse;\n' + source.replace(lightChunk, lights)
    source = source.includes(shadeMarker)
      ? source.replace(shadeMarker, coatLoss + brickShade)
      : source.replace('#include <opaque_fragment>', coatLoss + '#include <opaque_fragment>')
  }
  // Three r180 maps gl_FragColor to location 0. Copy its final value even
  // for transparent contact patches and additive plaque halos.
  shader.fragmentShader = 'layout(location = 1) out highp vec4 harborShade;\n' +
    source.replace(/}\s*$/, `  harborShade = gl_FragColor;
  ${lit ? shaded : ''}
}`)
}

type Binding = {
  receiver: boolean
  previous: Hook
  cacheKey: T.Material['customProgramCacheKey']
}
const prepared = new WeakMap<T.Material, Binding>()

function prepare(material: T.Material, receiveShadow: boolean) {
  const receiver = receiveShadow && !material.transparent &&
    (material instanceof T.MeshStandardMaterial || material instanceof T.MeshPhongMaterial)
  const existing = prepared.get(material)
  if (existing) {
    // A shared material may first occur on a non-receiver. Three supplies
    // receiveShadow per draw, so the upgraded program serves both meshes.
    if (receiver && !existing.receiver) {
      existing.receiver = true
      material.needsUpdate = true
    }
    return
  }
  const state = { receiver, previous:material.onBeforeCompile, cacheKey:material.customProgramCacheKey }
  const base = material.customProgramCacheKey()
  prepared.set(material, state)
  material.onBeforeCompile = function(this: T.Material, shader, renderer) {
    state.previous.call(this, shader, renderer)
    if (prepared.get(this) === state) addOutput(shader, state.receiver)
  }
  // Buffers and visiting cars copy onBeforeCompile onto a clone without
  // copying customProgramCacheKey. Its default key is hook.toString().
  // The clone inherits only the original behavior until prepared itself.
  material.onBeforeCompile.toString = () => base
  material.customProgramCacheKey = () => base + (state.receiver ? '/harbor-sun' : '/harbor-copy')
  material.needsUpdate = true
}

function visitMaterials(root: T.Object3D, visit: (material:T.Material, receive:boolean)=>void) {
  root.traverse(node => {
    const material = (node as T.Mesh).material
    if (Array.isArray(material)) {
      for (const entry of material) visit(entry, node.receiveShadow)
    } else if (material) visit(material, node.receiveShadow)
  })
}

export function prepareSunReceivers(root: T.Object3D) {
  visitMaterials(root, prepare)
}

// Direct rendering must still work if the driver rejects an MRT program.
export function releaseSunReceivers(root: T.Object3D) {
  visitMaterials(root, material => {
    const state = prepared.get(material)
    if (!state) return
    material.onBeforeCompile = state.previous
    material.customProgramCacheKey = state.cacheKey
    prepared.delete(material)
    material.needsUpdate = true
  })
}
