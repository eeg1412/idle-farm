import assert from 'node:assert/strict'
import test from 'node:test'
import * as T from 'three'
import { captureSunResponse, prepareSunReceivers, releaseSunReceivers, watchLiveSunReceivers } from '../src/harbor/sun-response.ts'
import { sunFilter } from '../src/harbor/sun-filter.ts'

function mesh(material, receiveShadow = true) {
  const node = new T.Mesh(new T.BufferGeometry(), material)
  node.receiveShadow = receiveShadow
  return node
}

function inject(material) {
  const fragmentShader = material.isShaderMaterial ? material.fragmentShader :
    T.ShaderLib[material.isMeshPhongMaterial ? 'phong' : 'standard'].fragmentShader
  const shader = { fragmentShader, uniforms: {} }
  material.onBeforeCompile(shader)
  return shader
}

for (const Material of [T.MeshStandardMaterial, T.MeshPhongMaterial]) {
  test(`${Material.name} separates the first sun only for opaque cache receivers`, () => {
    const material = new Material()
    prepareSunReceivers(mesh(material))
    const { uniforms, fragmentShader: source } = inject(material)
    assert.equal(captureSunResponse.value, false)
    assert.equal(uniforms.captureSunResponse, captureSunResponse)
    assert.match(source, /#if defined\( OPAQUE \) && defined\( USE_SHADOWMAP \) && NUM_DIR_LIGHT_SHADOWS > 0\s+bool harborCapture = captureSunResponse && receiveShadow;/)
    assert.match(source, /#else\s+const bool harborCapture = false;/)

    const chunk = T.ShaderChunk.lights_fragment_begin
    const dir = source.indexOf('getDirectionalLightInfo(')
    const loop = source.slice(source.lastIndexOf('#pragma unroll_loop_start', dir), source.indexOf('#pragma unroll_loop_end', dir))
    assert.ok(source.includes(sunFilter))
    assert.ok(source.includes('harborCapture ? 0.0 : liveSunCover( vViewPosition, harborSunRain )'))
    assert.ok(loop.includes('if ( ! harborSplit ) directLight.color *= 1.0 - harborCover * directionalLightShadow.shadowIntensity;'))
    for (const call of ['getShadow(', 'getPointShadow(', 'RE_Direct(']) {
      assert.equal(source.split(call).length, chunk.split(call).length)
    }
    const [before, after] = loop.split('RE_Direct(')
    assert.ok(before.includes('harborDiffuseBefore = reflectedLight.directDiffuse'))
    assert.ok(before.includes('harborSpecularBefore = reflectedLight.directSpecular'))
    assert.ok(after.includes('reflectedLight.directDiffuse - harborDiffuseBefore'))
    assert.ok(after.includes('reflectedLight.directSpecular - harborSpecularBefore'))
    assert.match(after, /NUM_DIR_LIGHT_SHADOWS > 0 && UNROLLED_LOOP_INDEX == 0\s+if \( harborSplit \)/)
    assert.ok(after.includes('harborSunLoss = sun * directionalLightShadow.shadowIntensity;'))
    assert.ok(source.includes('harborShade.rgb = max( outgoingLight - harborSunLoss, vec3( 0.0 ) );'))
    assert.ok(source.includes('harborShade = gl_FragColor;'))
    assert.doesNotMatch(source, /gl_FragColor\.a\s*=/)
    const receiver = mesh(material)
    releaseSunReceivers(receiver)
    const direct = inject(material).fragmentShader
    assert.ok(direct.includes(sunFilter))
    assert.doesNotMatch(direct, /harborShade/)
  })
}

test('windows account for direct clearcoat without subtracting environment reflections', () => {
  const glass = new T.MeshPhysicalMaterial({ clearcoat: 1 })
  prepareSunReceivers(mesh(glass))
  const { fragmentShader: source } = inject(glass)
  assert.ok(source.includes('clearcoatSpecularDirect - harborCoatBefore'))
  assert.ok(source.includes('harborSunLoss * ( 1.0 - material.clearcoat * Fcc ) + harborCoatLoss * material.clearcoat'))
})

test('non-receivers, translucent materials and additive shaders copy final RGBA', () => {
  const lens = new T.MeshPhongMaterial()
  lens.onBeforeCompile = shader => {
    shader.fragmentShader = shader.fragmentShader.replace('#include <opaque_fragment>', '$&\ngl_FragColor.a = 0.;')
  }
  const halo = new T.ShaderMaterial({
    fragmentShader: 'void main(){gl_FragColor=vec4(1.,.55,.16,.3);}',
    transparent: true, blending: T.AdditiveBlending
  })
  const fade = new T.MeshStandardMaterial({ transparent: true })
  const root = new T.Group()
  root.add(mesh(lens, false), mesh([halo, fade]))
  prepareSunReceivers(root)
  for (const material of [lens, halo]) {
    const { fragmentShader: source } = inject(material)
    assert.match(source, /layout\(location = 1\) out highp vec4 harborShade;/)
    assert.match(source, /harborShade = gl_FragColor;\s*}$/)
    assert.doesNotMatch(source, /captureSunResponse/)
  }
  const faded = inject(fade).fragmentShader
  assert.ok(faded.includes(sunFilter))
  assert.match(faded, /harborShade = gl_FragColor;\s*if \( harborCapture \)/)
  assert.match(faded, /#if defined\( OPAQUE \)[^\n]+\s+bool harborCapture/)
  assert.ok(inject(lens).fragmentShader.includes('gl_FragColor.a = 0.;'))
})

test('a shared material upgrades once and uses the draw-specific receiveShadow flag', () => {
  const shared = new T.MeshStandardMaterial()
  const root = new T.Group()
  root.add(mesh(shared, false), mesh(shared))
  prepareSunReceivers(root)
  const { version, onBeforeCompile } = shared
  prepareSunReceivers(root)
  assert.equal(shared.version, version)
  assert.equal(shared.onBeforeCompile, onBeforeCompile)
  assert.match(inject(shared).fragmentShader, /captureSunResponse && receiveShadow/)
})

test('lamp clones retain their original keys and run their own hooks before MRT injection', () => {
  const brick = new T.MeshStandardMaterial()
  brick.customProgramCacheKey = () => 'brick'
  brick.onBeforeCompile = shader => {
    shader.fragmentShader = shader.fragmentShader.replace('#include <opaque_fragment>',
      '/* HARBOR_SHADE_HIGHLIGHTS */\noutgoingLight=litBrick;\n$&')
  }
  prepareSunReceivers(mesh(brick))
  const copy = brick.clone()
  copy.onBeforeCompile = brick.onBeforeCompile
  const key = copy.customProgramCacheKey()
  assert.equal(key, 'brick')
  const previous = copy.onBeforeCompile
  copy.customProgramCacheKey = () => key + '/work-lamp'
  copy.onBeforeCompile = (shader, renderer) => {
    previous.call(copy, shader, renderer)
    shader.fragmentShader = shader.fragmentShader.replace('#include <opaque_fragment>', 'outgoingLight+=workLight;\n$&')
  }
  assert.doesNotMatch(inject(copy).fragmentShader, /harborShade/)
  prepareSunReceivers(mesh(copy))
  assert.ok(copy.customProgramCacheKey().startsWith('brick/work-lamp/'))
  const { fragmentShader: source } = inject(copy)
  assert.equal(source.split('out highp vec4 harborShade;').length, 2)
  assert.match(source, /litBrick - brickHighlights[\s\S]+outgoingLight=litBrick;[\s\S]+outgoingLight\+=workLight;[\s\S]+harborShade = gl_FragColor;/)
  assert.ok(source.includes('litBrick -= harborCover * harborSunLoss;'))
  const live = new T.Group()
  watchLiveSunReceivers(live)
  const node = mesh(brick)
  live.add(node)
  node.material = copy.clone()
  node.material.onBeforeCompile = copy.onBeforeCompile
  node.onBeforeRender(null, null, null, node.geometry, node.material, null)
  const direct = inject(node.material).fragmentShader
  assert.ok(direct.includes(sunFilter))
  assert.doesNotMatch(direct, /harborShade/)
})
