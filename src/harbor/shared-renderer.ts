import * as T from 'three'
import { graphicsProfile, onGraphicsChange, type GraphicsProfile } from '../platform/graphics.ts'
import { identifyGpu } from '../platform/graphics-detect.ts'
import { armFrameTrace, mark } from '../platform/diagnostics.ts'

export type SharedRendererBox = {
  x: number
  y: number
  width: number
  height: number
}

export type SharedRendererListener = {
  /** 在旧 WebGLRenderer 被 dispose 前触发，此时旧上下文仍有效，用于释放附着于旧上下文的 GPU 资源。 */
  onBeforeRendererReplace?: (oldRenderer: T.WebGLRenderer) => void
  /** 在新 WebGLRenderer 创建并替换 DOM 中的 canvas 后触发。 */
  onRendererReplaced?: (newRenderer: T.WebGLRenderer) => void
  /** 在当前 canvas 触发 webglcontextlost 时触发。 */
  onContextLost?: () => void
  /** 在当前 canvas 触发 webglcontextrestored 时触发。 */
  onContextRestored?: (renderer: T.WebGLRenderer) => void
}

export interface SharedThreeHost {
  readonly renderer: T.WebGLRenderer
  readonly canvas: HTMLCanvasElement
  readonly contextLost: boolean
  /** 将底层 3D canvas 插入 uiCanvas 之前并设置层级样式，重复调用幂等。 */
  mountCanvas(uiCanvas: HTMLCanvasElement): void
  /** 显示底层 3D canvas 并按逻辑坐标设置其定位与尺寸。 */
  placeCanvas(box: SharedRendererBox): void
  /** 隐藏底层 3D canvas（display: none）。 */
  hideCanvas(): void
  /** 注册渲染器替换与上下文事件监听，返回取消订阅函数。 */
  subscribe(listener: SharedRendererListener): () => void
  /** 若画质配置中 powerPreference 或 shadowFilter 发生变化，在调用点重建 WebGLRenderer 并广播通知；发生重建返回 true，否则返回 false。 */
  syncGraphicsIfNeeded(): boolean
}

function createRenderer(profile: GraphicsProfile): T.WebGLRenderer {
  return new T.WebGLRenderer({
    antialias: true,
    alpha: false,
    preserveDrawingBuffer: false,
    powerPreference: profile.powerPreference,
  })
}

function applyInitialCanvasStyle(canvas: HTMLCanvasElement): void {
  canvas.setAttribute('aria-hidden', 'true')
  Object.assign(canvas.style, {
    position: 'absolute',
    pointerEvents: 'none',
    display: 'none',
    zIndex: '0',
  })
}

function applyBoxStyle(canvas: HTMLCanvasElement, box: SharedRendererBox): void {
  Object.assign(canvas.style, {
    display: 'block',
    left: `${box.x}px`,
    top: `${box.y}px`,
    width: `${box.width}px`,
    height: `${box.height}px`,
  })
}

class SharedThreeHostImpl implements SharedThreeHost {
  private _renderer: T.WebGLRenderer
  private _contextLost = false
  private activePowerPreference: GraphicsProfile['powerPreference']
  private activeShadowFilter: GraphicsProfile['shadowFilter']
  private rebuildPending = false
  private uiCanvas?: HTMLCanvasElement
  private lastBox?: SharedRendererBox
  private shown = false
  private readonly listeners = new Set<SharedRendererListener>()

  private readonly handleContextLost = (): void => {
    mark('scene-context-lost-start')
    this._contextLost = true
    for (const listener of [...this.listeners]) {
      listener.onContextLost?.()
    }
    mark('scene-context-lost-end')
  }

  private readonly handleContextRestored = (): void => {
    armFrameTrace(3)
    mark('scene-context-restore-start')
    this._contextLost = false
    for (const listener of [...this.listeners]) {
      listener.onContextRestored?.(this._renderer)
    }
    mark('scene-context-restore-end')
  }

  constructor() {
    const profile = graphicsProfile()
    this.activePowerPreference = profile.powerPreference
    this.activeShadowFilter = profile.shadowFilter
    this._renderer = createRenderer(profile)
    const canvas = this._renderer.domElement
    applyInitialCanvasStyle(canvas)
    canvas.addEventListener('webglcontextlost', this.handleContextLost)
    canvas.addEventListener('webglcontextrestored', this.handleContextRestored)

    onGraphicsChange(() => {
      const next = graphicsProfile()
      this.rebuildPending =
        next.powerPreference !== this.activePowerPreference ||
        next.shadowFilter !== this.activeShadowFilter
    })
    // 自动画质在首帧与场景构建之前按显卡定初始档。放在订阅之后，档位变化才会计入 rebuildPending。
    identifyGpu(this._renderer)
  }

  get renderer(): T.WebGLRenderer {
    return this._renderer
  }

  get canvas(): HTMLCanvasElement {
    return this._renderer.domElement
  }

  get contextLost(): boolean {
    return this._contextLost
  }

  mountCanvas(uiCanvas: HTMLCanvasElement): void {
    this.uiCanvas = uiCanvas
    const canvas = this._renderer.domElement
    if (!canvas.parentElement) {
      uiCanvas.style.position = 'relative'
      uiCanvas.style.zIndex = '1'
      uiCanvas.before(canvas)
    }
  }

  placeCanvas(box: SharedRendererBox): void {
    this.lastBox = { ...box }
    this.shown = true
    applyBoxStyle(this._renderer.domElement, this.lastBox)
  }

  hideCanvas(): void {
    this.shown = false
    this._renderer.domElement.style.display = 'none'
  }

  subscribe(listener: SharedRendererListener): () => void {
    this.listeners.add(listener)
    return () => {
      this.listeners.delete(listener)
    }
  }

  syncGraphicsIfNeeded(): boolean {
    if (!this.rebuildPending) return false
    const next = graphicsProfile()
    const changed =
      next.powerPreference !== this.activePowerPreference ||
      next.shadowFilter !== this.activeShadowFilter
    this.rebuildPending = false
    if (!changed) return false

    const oldRenderer = this._renderer
    const oldCanvas = oldRenderer.domElement

    // 1. 通知全部监听器在旧上下文销毁前释放其附着的 GPU 资源。
    for (const listener of [...this.listeners]) {
      listener.onBeforeRendererReplace?.(oldRenderer)
    }

    // 2. 移除旧 canvas 的上下文事件监听。
    oldCanvas.removeEventListener('webglcontextlost', this.handleContextLost)
    oldCanvas.removeEventListener('webglcontextrestored', this.handleContextRestored)

    // 3. 创建新 WebGLRenderer，绑定监听、复制样式与属性并替换 DOM 中的 canvas。
    const newRenderer = createRenderer(next)
    const newCanvas = newRenderer.domElement
    this._renderer = newRenderer
    this.activePowerPreference = next.powerPreference
    this.activeShadowFilter = next.shadowFilter
    newCanvas.addEventListener('webglcontextlost', this.handleContextLost)
    newCanvas.addEventListener('webglcontextrestored', this.handleContextRestored)
    newCanvas.style.cssText = oldCanvas.style.cssText
    const hidden = oldCanvas.getAttribute('aria-hidden')
    newCanvas.setAttribute('aria-hidden', hidden ?? 'true')
    if (this.shown && this.lastBox) {
      applyBoxStyle(newCanvas, this.lastBox)
    } else if (!this.shown) {
      newCanvas.style.display = 'none'
    }
    if (oldCanvas.parentNode) {
      oldCanvas.replaceWith(newCanvas)
    } else if (this.uiCanvas?.parentNode) {
      this.uiCanvas.style.position = 'relative'
      this.uiCanvas.style.zIndex = '1'
      this.uiCanvas.before(newCanvas)
    }

    // 4. 释放旧 WebGLRenderer 并强制释放旧上下文。
    oldRenderer.dispose()
    oldRenderer.forceContextLoss()

    // 5. 复位上下文丢失状态并通知全部监听器接入新渲染器。
    this._contextLost = false
    for (const listener of [...this.listeners]) {
      listener.onRendererReplaced?.(newRenderer)
    }

    return true
  }
}

let sharedHost: SharedThreeHost | undefined

export function getSharedThreeHost(): SharedThreeHost {
  sharedHost ??= new SharedThreeHostImpl()
  return sharedHost
}
