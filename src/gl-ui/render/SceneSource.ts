/*
 * A TextureSource whose pixels are a three.js scene drawn by the UI renderer itself, in the UI canvas'
 * own context: no readback, no upload. Renderer.render() calls _render() for the sources collected in
 * the frame that are dirty or have no GL texture yet, before the batch is drawn.
 *
 * Two passes:
 *   1. the scene into an sRGB target (linear blending, hardware encoding, straight alpha as drawn);
 *   2. a copy into a NoColorSpace RGBA8 target, flipped so that row 0 is the top of the picture, sRGB
 *      encoded again (sampling the first target decodes it) and premultiplied by alpha.
 * The copy holds the same bytes as a canvas with that picture uploaded with premultiply-alpha-on-upload.
 */
import * as THREE from 'three'
import { TextureSource } from '../core/Texture.ts'
import type { ScaleMode } from '../core/Texture.ts'

export interface SceneSourceOptions {
  width: number
  height: number
  scene: THREE.Scene
  camera: THREE.Camera
  scaleMode?: ScaleMode
}

interface SceneTargets {
  scene: THREE.WebGLRenderTarget
  output: THREE.WebGLRenderTarget
}

const copyVertex = /* glsl */`
in vec3 position;
void main() {
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`

const copyFragment = /* glsl */`
precision highp float;
precision highp int;
uniform highp sampler2D map;
out vec4 color;
void main() {
  ivec2 texel = ivec2(gl_FragCoord.xy);
  texel.y = textureSize(map, 0).y - 1 - texel.y;
  vec4 drawn = texelFetch(map, texel, 0);
  vec3 encoded = mix(
    1.055 * pow(drawn.rgb, vec3(1.0 / 2.4)) - 0.055,
    12.92 * drawn.rgb,
    lessThanEqual(drawn.rgb, vec3(0.0031308)));
  color = vec4(encoded * drawn.a, drawn.a);
}`

export class SceneSource extends TextureSource {
  scene: THREE.Scene
  camera: THREE.Camera
  _dirty = true
  /** Created on first use and dropped by resize(), unload(), style changes and destroy(). */
  _targets: SceneTargets | null = null
  _copyMaterial: THREE.RawShaderMaterial
  _copyQuad: THREE.Mesh
  _copyCamera = new THREE.Camera()
  _savedClear = new THREE.Color()

  constructor({ width, height, scene, camera, scaleMode }: SceneSourceOptions) {
    super({
      width, height, resolution: 1, scaleMode: scaleMode ?? 'linear',
      alphaMode: 'premultiplied-alpha', autoGarbageCollect: false,
    })
    this.scene = scene
    this.camera = camera
    this._copyMaterial = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      uniforms: { map: { value: null } },
      vertexShader: copyVertex,
      fragmentShader: copyFragment,
      blending: THREE.NoBlending,
      depthTest: false,
      depthWrite: false,
      toneMapped: false,
    })
    this._copyQuad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this._copyMaterial)
    this._copyQuad.frustumCulled = false
  }

  /** Marks the picture outdated: the next frame that shows this source draws the scene again. */
  invalidate() {
    this._dirty = true
  }

  getThreeTexture(): THREE.Texture | null {
    return this.destroyed ? null : this._ensureTargets().output.texture
  }

  _ensureTargets(): SceneTargets {
    if (!this._targets) {
      const { pixelWidth, pixelHeight } = this
      const output = new THREE.WebGLRenderTarget(pixelWidth, pixelHeight, { depthBuffer: false })
      this._applyThreeState(output.texture)
      output.texture.name = this.label
      this._targets = {
        scene: new THREE.WebGLRenderTarget(pixelWidth, pixelHeight, {
          colorSpace: THREE.SRGBColorSpace,
          generateMipmaps: false,
        }),
        output,
      }
      this._dirty = true
    }
    return this._targets
  }

  /** True when the output has to be drawn before it is sampled, also after a context restore. */
  _needsRender(three: THREE.WebGLRenderer): boolean {
    const { output } = this._ensureTargets()
    return this._dirty || (three.properties.get(output.texture) as any).__webglTexture === undefined
  }

  /** Leaves GL state to the caller (Renderer calls three.resetState() afterwards). */
  _render(three: THREE.WebGLRenderer) {
    const { scene, output } = this._ensureTargets()
    three.getClearColor(this._savedClear)
    const alpha = three.getClearAlpha()
    const autoClear = three.autoClear
    try {
      three.autoClear = true
      three.setClearColor(0x000000, 0)
      three.setRenderTarget(scene)
      three.render(this.scene, this.camera)
      this._copyMaterial.uniforms.map.value = scene.texture
      three.setRenderTarget(output)
      three.render(this._copyQuad, this._copyCamera)
      this._dirty = false
    } finally {
      three.setRenderTarget(null)
      three.setClearColor(this._savedClear, alpha)
      three.autoClear = autoClear
    }
  }

  _onStyleChange() {
    // Sampler parameters of a render target are set when its GL texture is created.
    this._disposeThree()
    super._onStyleChange()
  }

  _disposeThree() {
    const targets = this._targets
    if (!targets) return
    this._targets = null
    this._copyMaterial.uniforms.map.value = null
    targets.scene.dispose()
    targets.output.dispose()
  }

  destroy() {
    super.destroy()
    this._copyQuad.geometry.dispose()
    this._copyMaterial.dispose()
  }
}
