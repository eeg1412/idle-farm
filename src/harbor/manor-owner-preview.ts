import * as T from 'three'
import { CanvasSource, Texture } from '../gl-ui/index.ts'
import {
  createManorOwnerPreview,
  type ManorOwner3DAppearance,
} from './figures/manor-owner/index.ts'

export type { ManorOwner3DAppearance }

export interface ManorOwnerStage {
  setSize(width: number, height: number): void
  setAppearance(appearance: ManorOwner3DAppearance, expression?: string): void
  setYaw(radians: number): void
  getYaw(): number
  renderNow(): boolean
  readonly texture: Texture
  dispose(): void
}

const DEFAULT_WIDTH = 256
const DEFAULT_HEIGHT = 360
const DEFAULT_YAW = 0.26
const CAMERA_FOV = 30
const LOOK_Y = 1.66
const BASE_CAMERA_Y = 2.06
const BASE_CAMERA_Z = 7.45
const MIN_HALF_WIDTH = 1.32

// Offscreen 3D turntable stage for the manor owner preview.
// Strictly reuses the shared harbor WebGLRenderer and one WebGLRenderTarget.
export function createManorOwnerStage(
  currentRenderer: () => T.WebGLRenderer,
): ManorOwnerStage {
  let width = DEFAULT_WIDTH
  let height = DEFAULT_HEIGHT
  let yaw = DEFAULT_YAW
  let disposed = false

  let target: T.WebGLRenderTarget | undefined
  let targetRenderer: T.WebGLRenderer | undefined
  let pixels = new Uint8Array(width * height * 4)
  let imageData: ImageData | undefined

  const source = new CanvasSource({
    width,
    height,
    resolution: 1,
    transparent: true,
    scaleMode: 'linear',
  })
  const texture = new Texture({ source })

  // Balanced natural LEGO ABS lighting with gentle frontal fill and crisp rim.
  const stage = new T.Scene()
  const key = new T.DirectionalLight(0xfff5e2, 2.05)
  key.position.set(-4.2, 8.0, 7.2)
  const fill = new T.DirectionalLight(0xffffff, 0.55)
  fill.position.set(4.5, 4.2, 6.5)
  const rim = new T.DirectionalLight(0xcce8ff, 0.80)
  rim.position.set(4.2, 5.5, -5.0)
  const hemi = new T.HemisphereLight(0xfffbf2, 0xb2b298, 1.30)
  stage.add(key, fill, rim, hemi)

  const camera = new T.PerspectiveCamera(CAMERA_FOV, width / height, 0.1, 40)
  const savedClear = new T.Color()
  const nowMs = () => (typeof performance !== 'undefined' ? performance.now() : Date.now())
  let poseStartTime = nowMs()

  let preview: { root: T.Group; pose: (t: number) => void; dispose: () => void } | undefined

  function updateCamera() {
    const aspect = width / height
    camera.aspect = aspect
    const halfFovTan = Math.tan(T.MathUtils.degToRad(CAMERA_FOV * 0.5))
    const dist = Math.max(BASE_CAMERA_Z, MIN_HALF_WIDTH / (halfFovTan * Math.max(0.25, aspect)))
    camera.position.set(0, BASE_CAMERA_Y, dist)
    camera.lookAt(0, LOOK_Y, 0)
    camera.updateProjectionMatrix()
    camera.updateMatrixWorld()
  }
  updateCamera()

  function setSize(nextWidth: number, nextHeight: number) {
    if (disposed) return
    const w = Math.max(1, Math.round(nextWidth))
    const h = Math.max(1, Math.round(nextHeight))
    if (w === width && h === height) return
    width = w
    height = h
    pixels = new Uint8Array(width * height * 4)
    imageData = undefined
    source.resize(width, height, 1)
    if (target) {
      target.setSize(width, height)
    }
    updateCamera()
  }

  function setAppearance(appearance: ManorOwner3DAppearance, expression?: string) {
    if (disposed) return
    const next = createManorOwnerPreview(appearance, expression)
    if (preview) {
      preview.dispose()
    }
    preview = next
    poseStartTime = nowMs()
    next.pose(0)
    next.root.rotation.y = yaw
    stage.add(next.root)
  }

  function setYaw(radians: number) {
    yaw = radians
    if (preview) {
      preview.root.rotation.y = yaw
    }
  }

  function getYaw(): number {
    return yaw
  }

  function renderNow(): boolean {
    if (disposed || !preview) return false
    let renderer: T.WebGLRenderer | undefined
    try {
      renderer = currentRenderer()
    } catch {
      return false
    }
    if (!renderer) return false
    const gl = renderer.getContext()
    if (!gl || gl.isContextLost()) return false

    // If the shared host replaced its WebGLRenderer, rebind a fresh render target.
    if (target && targetRenderer !== renderer) {
      target.dispose()
      target = undefined
    }
    if (!target) {
      target = new T.WebGLRenderTarget(width, height, { colorSpace: T.SRGBColorSpace })
      targetRenderer = renderer
    }

    // Drive idle breathing & gentle head glance via the shared 6-bone manager rig.
    const t = Math.max(0, (nowMs() - poseStartTime) * 0.001)
    preview.root.rotation.y = yaw
    preview.pose(t)

    const previousTarget = renderer.getRenderTarget()
    renderer.getClearColor(savedClear)
    const previousAlpha = renderer.getClearAlpha()
    const previousShadow = renderer.shadowMap.enabled
    const previousAutoClear = renderer.autoClear

    try {
      renderer.shadowMap.enabled = false
      renderer.autoClear = true
      renderer.setRenderTarget(target)
      renderer.setClearColor(0x000000, 0)
      renderer.render(stage, camera)
      renderer.readRenderTargetPixels(target, 0, 0, width, height, pixels)
    } finally {
      renderer.setRenderTarget(previousTarget)
      renderer.setClearColor(savedClear, previousAlpha)
      renderer.shadowMap.enabled = previousShadow
      renderer.autoClear = previousAutoClear
    }

    const ctx = source.context2D
    if (!imageData || imageData.width !== width || imageData.height !== height) {
      imageData = ctx.createImageData(width, height)
    }
    const stride = width * 4
    const dest = imageData.data
    for (let y = 0; y < height; y++) {
      dest.set(pixels.subarray(y * stride, (y + 1) * stride), (height - y - 1) * stride)
    }
    ctx.putImageData(imageData, 0, 0)
    source.update()
    return true
  }

  function dispose() {
    if (disposed) return
    disposed = true
    if (preview) {
      preview.dispose()
      preview = undefined
    }
    if (target) {
      target.dispose()
      target = undefined
      targetRenderer = undefined
    }
    stage.clear()
    texture.destroy(true)
  }

  return {
    setSize,
    setAppearance,
    setYaw,
    getYaw,
    renderNow,
    get texture() {
      return texture
    },
    dispose,
  }
}
