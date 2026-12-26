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
  // Renders the current pose and starts an asynchronous readback. The texture changes, and
  // onFrame runs, once the pixels arrive. Returns false when no frame could be submitted.
  submitFrame(): boolean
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
const MAX_PENDING_READS = 2

// Offscreen 3D turntable stage for the manor owner preview.
// Strictly reuses the shared harbor WebGLRenderer and one WebGLRenderTarget.
export function createManorOwnerStage(
  currentRenderer: () => T.WebGLRenderer,
  onFrame: () => void,
): ManorOwnerStage {
  let width = DEFAULT_WIDTH
  let height = DEFAULT_HEIGHT
  let yaw = DEFAULT_YAW
  let disposed = false

  let target: T.WebGLRenderTarget | undefined
  let targetRenderer: T.WebGLRenderer | undefined
  const spare: Uint8Array[] = []
  let imageData: ImageData | undefined
  let pending = 0
  let submitted = 0
  let published = 0
  // Bumped by every appearance or size change; reads submitted before it are dropped.
  let contentVersion = 0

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
    const oldWidth = width
    const oldHeight = height
    const oldUnit = height / camera.position.z
    width = w
    height = h
    contentVersion++
    spare.length = 0
    imageData = undefined
    if (target) {
      target.setSize(width, height)
    }
    updateCamera()

    // Resizing clears the canvas: keep showing the last frame until the new size is read back.
    let held: HTMLCanvasElement | undefined
    if (published > 0) {
      held = document.createElement('canvas')
      held.width = oldWidth
      held.height = oldHeight
      held.getContext('2d')!.drawImage(source.resource, 0, 0)
    }
    source.resize(width, height, 1)
    if (held) {
      // The camera looks at the canvas center, so this scale keeps the figure's proportions and matches the new framing.
      const scale = height / camera.position.z / oldUnit
      const heldWidth = oldWidth * scale
      const heldHeight = oldHeight * scale
      source.context2D.drawImage(held, (width - heldWidth) / 2, (height - heldHeight) / 2, heldWidth, heldHeight)
      source.update()
    }
  }

  function setAppearance(appearance: ManorOwner3DAppearance, expression?: string) {
    if (disposed) return
    const next = createManorOwnerPreview(appearance, expression)
    if (preview) {
      preview.dispose()
    }
    preview = next
    contentVersion++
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

  function liveRenderer(): T.WebGLRenderer | undefined {
    try {
      return currentRenderer()
    } catch {
      return undefined
    }
  }

  function submitFrame(): boolean {
    if (disposed || !preview || pending >= MAX_PENDING_READS) return false
    const renderer = liveRenderer()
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

    // Each read owns its buffer until its fence passes.
    const pixels = spare.pop() ?? new Uint8Array(width * height * 4)
    void publish(renderer, capture(renderer, target, pixels), pixels)
    return true
  }

  // Renders and starts the readback. Returns the fence promise without awaiting it,
  // so the shared renderer is restored synchronously for the map.
  function capture(renderer: T.WebGLRenderer, output: T.WebGLRenderTarget, pixels: Uint8Array): Promise<unknown> {
    const gl = renderer.getContext() as WebGL2RenderingContext
    const previousTarget = renderer.getRenderTarget()
    renderer.getClearColor(savedClear)
    const previousAlpha = renderer.getClearAlpha()
    const previousShadow = renderer.shadowMap.enabled
    const previousAutoClear = renderer.autoClear

    try {
      renderer.shadowMap.enabled = false
      renderer.autoClear = true
      renderer.setRenderTarget(output)
      renderer.setClearColor(0x000000, 0)
      renderer.render(stage, camera)
      return renderer.readRenderTargetPixelsAsync(output, 0, 0, width, height, pixels)
    } finally {
      // three keeps the PBO bound while it waits for the fence.
      gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null)
      renderer.setRenderTarget(previousTarget)
      renderer.setClearColor(savedClear, previousAlpha)
      renderer.shadowMap.enabled = previousShadow
      renderer.autoClear = previousAutoClear
    }
  }

  async function publish(renderer: T.WebGLRenderer, read: Promise<unknown>, pixels: Uint8Array) {
    const serial = ++submitted
    const version = contentVersion
    const state = renderer.state
    // three rebuilds state on restoration even if the GL context object survives.
    const stale = () => disposed || liveRenderer() !== renderer || renderer.state !== state ||
      renderer.getContext().isContextLost()
    pending++
    try {
      await read
      // Fences may resolve out of order: never replace a newer frame with an older one.
      if (stale() || version !== contentVersion || serial <= published) return
      published = serial
      draw(pixels)
      onFrame()
    } catch (error) {
      if (!stale()) throw error
    } finally {
      pending--
      if (!disposed && pixels.length === width * height * 4) spare.push(pixels)
    }
  }

  function draw(pixels: Uint8Array) {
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
  }

  function dispose() {
    if (disposed) return
    disposed = true
    spare.length = 0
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
    submitFrame,
    get texture() {
      return texture
    },
    dispose,
  }
}
