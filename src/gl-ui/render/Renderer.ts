/*
 * Ported from pixi.js 8.23.0:
 *   lib/rendering/renderers/shared/system/AbstractRenderer.mjs (render / resize / resolution / screen),
 *   lib/rendering/renderers/shared/view/ViewSystem.mjs (canvas source, autoDensity, screen rectangle),
 *   lib/rendering/renderers/shared/background/BackgroundSystem.mjs (clear color),
 *   lib/rendering/renderers/gl/context/GlContextSystem.mjs (context attributes),
 *   lib/rendering/renderers/shared/GCSystem.mjs (texture-source GC timings)
 * Copyright (c) 2013-2023 Mathew Groves, Chad Engler — MIT License
 *
 * The gl-ui UI renderer: a THREE.WebGLRenderer owns the UI canvas' WebGL2 context (created with
 * alpha = backgroundAlpha < 1, premultipliedAlpha, antialias, stencil, preserveDrawingBuffer false, like
 * pixi.js' GlContextSystem); drawing is done by GlBatchRenderer. Global ColorManagement is not touched
 * (the harbor's separate renderer relies on it); UI textures use NoColorSpace and raw shaders.
 *
 * render(stage | { container }): sets lastObjectRendered (before the visible check, as pixi.js), turns
 * the container into the render group root, runs updateRenderGroup() and collectRenderables() into the
 * batch collector and draws with a full clear (color, depth, stencil) to the background color.
 * Between collecting and drawing, every collected SceneSource that is dirty or has no GL texture (first use,
 * context restored) is rendered by three.js into its own render targets; three.resetState() then restores
 * the state GlBatchRenderer.draw() expects. Frames without such a source skip this step.
 * After drawing, canvasText.releaseUnused() recycles the text textures of destroyed nodes that no node of
 * this frame took up again.
 * While the context is lost only the CPU scene update runs (hit testing stays current); nothing is
 * collected or drawn. On 'webglcontextrestored' (after three.js' own handler re-created its state) it
 * calls canvasText.contextChange(), BufferImageSource.prepareContextRestore() and rebuilds the batch
 * program and buffers before the next render.
 *
 * Texture GC (pixi.js GCSystem defaults): a TextureSource with autoGarbageCollect (ImageSource,
 * including FillGradient canvases) that was not drawn for 60 s has its GPU copy unloaded, checked every
 * 30 s; the next draw re-uploads it from the resource it still holds, so the picture is unchanged.
 */
import * as THREE from 'three'
import { Container } from '../core/Container.ts'
import { EventEmitter } from '../core/EventEmitter.ts'
import { Rectangle } from '../core/math.ts'
import { Texture, TextureSource } from '../core/Texture.ts'
import { updateRenderGroup } from '../core/scene.ts'
import { CanvasSource, BufferImageSource, ImageSource } from '../sources.ts'
import { Color } from '../color/Color.ts'
import { canvasText } from '../text/CanvasTextSystem.ts'
import { EventSystem } from '../events/EventSystem.ts'
import { GlBatchRenderer } from './GlBatchRenderer.ts'
import { SceneSource } from './SceneSource.ts'
import { armFrameTrace, mark } from '../../platform/diagnostics.ts'
import { canvasPresented } from '../../platform/canvas-cover.ts'

/** pixi.js RendererType (TypeScript enum layout). */
export const RendererType = {
  WEBGL: 1,
  WEBGPU: 2,
  CANVAS: 4,
  BOTH: 3,
  1: 'WEBGL',
  2: 'WEBGPU',
  4: 'CANVAS',
  3: 'BOTH',
} as const

export interface RendererOptions {
  canvas?: HTMLCanvasElement
  /** pixi.js v7 name of `canvas`. */
  view?: HTMLCanvasElement
  width?: number
  height?: number
  resolution?: number
  autoDensity?: boolean
  antialias?: boolean
  background?: any
  backgroundColor?: any
  backgroundAlpha?: number
  clearBeforeRender?: boolean
  premultipliedAlpha?: boolean
  preserveDrawingBuffer?: boolean
  powerPreference?: WebGLPowerPreference
  roundPixels?: boolean
  failIfMajorPerformanceCaveat?: boolean
  gcActive?: boolean
  gcMaxUnusedTime?: number
  gcFrequency?: number
  [key: string]: any
}

export interface RenderOptions {
  container: Container
  clearColor?: any
  clear?: boolean
}

/**
 * pixi.js BackgroundSystem (color, alpha, clearBeforeRender, colorRgba). The alpha is the background
 * Color's own alpha (setAlpha), so setting a new color takes that color's alpha, as in pixi.js.
 */
export class BackgroundSystem {
  clearBeforeRender = true
  _backgroundColor = new Color(0)

  constructor() {
    this.color = this._backgroundColor
    this.alpha = 1
  }

  init(options: RendererOptions) {
    this.clearBeforeRender = options.clearBeforeRender ?? true
    this.color = options.background || options.backgroundColor || this._backgroundColor
    this.alpha = options.backgroundAlpha ?? 1
  }

  get color(): Color { return this._backgroundColor }
  set color(value: any) { this._backgroundColor.setValue(value) }

  get alpha(): number { return this._backgroundColor.alpha }
  set alpha(value: number) { this._backgroundColor.setAlpha(value) }

  /** Straight [r, g, b, a] clear color (pixi.js Color.toArray()). */
  get colorRgba(): number[] { return this._backgroundColor.toArray() }

  destroy() {}
}

/** pixi.js ViewSystem subset: the canvas, its CanvasSource (resolution, autoDensity) and the screen. */
export class ViewSystem {
  static defaultOptions = { width: 800, height: 600, autoDensity: false, antialias: false }

  canvas: HTMLCanvasElement
  screen: Rectangle
  texture: Texture
  antialias: boolean

  init(options: RendererOptions) {
    options = { ...ViewSystem.defaultOptions, ...options }
    if (options.view) options.canvas = options.view
    this.screen = new Rectangle(0, 0, options.width, options.height)
    this.canvas = options.canvas || document.createElement('canvas')
    this.antialias = !!options.antialias
    const { depth: _depth, ...canvasOptions } = options
    this.texture = new Texture({ source: new CanvasSource({ ...canvasOptions, resource: this.canvas } as any) })
    ;(this.texture.source as CanvasSource).transparent = (options.backgroundAlpha ?? 1) < 1
    this.resolution = options.resolution
  }

  get source(): CanvasSource { return this.texture.source as CanvasSource }

  get autoDensity(): boolean { return this.source.autoDensity }
  set autoDensity(value: boolean) { this.source.autoDensity = value }

  get resolution(): number { return this.source._resolution }
  set resolution(value: number) {
    const source = this.source
    source.resize(source.width, source.height, value)
  }

  resize(desiredScreenWidth: number, desiredScreenHeight: number, resolution?: number) {
    this.source.resize(desiredScreenWidth, desiredScreenHeight, resolution)
    this.screen.width = this.texture.frame.width
    this.screen.height = this.texture.frame.height
  }

  destroy(options: boolean | { removeView?: boolean } = false) {
    const removeView = typeof options === 'boolean' ? options : !!options?.removeView
    if (removeView && this.canvas.parentNode) this.canvas.parentNode.removeChild(this.canvas)
    this.texture.destroy()
  }
}

/**
 * The renderer object handed to application code (pixi.js WebGLRenderer subset). Events: 'resize'
 * (width, height, resolution).
 */
export class Renderer extends EventEmitter {
  static defaultOptions: RendererOptions = {
    resolution: 1,
    failIfMajorPerformanceCaveat: false,
    roundPixels: false,
    gcActive: true,
    gcMaxUnusedTime: 60000,
    gcFrequency: 30000,
  }

  readonly type = RendererType.WEBGL
  readonly name = 'webgl'
  /** Renders since creation (pixi.js renderer.tick). */
  tick = 0
  view: ViewSystem
  background: BackgroundSystem
  events: EventSystem
  /** The THREE.WebGLRenderer that owns the context (textures upload through it). */
  three: THREE.WebGLRenderer
  gl: WebGL2RenderingContext
  batch: GlBatchRenderer
  _roundPixels: 0 | 1 = 0
  _lastObjectRendered: Container | null = null
  _contextLost = false
  _destroyed = false
  _initOptions: RendererOptions
  _gcActive: boolean
  _gcMaxUnusedTime: number
  _gcFrequency: number
  _gcNextRun = 0
  _gcNow = 0
  _gcLastDraw = 0
  _gcSources = new Set<TextureSource>()
  /** SceneSources collected in this frame that must be rendered before the batch is drawn. */
  _pendingScenes = new Set<SceneSource>()

  constructor() {
    super()
    this._onContextLost = this._onContextLost.bind(this)
    this._onContextRestored = this._onContextRestored.bind(this)
  }

  /**
   * Creates the view, context and systems. Does not start the event system: Application.init calls
   * `events.init()` once size and resolution are final (see app.ts).
   */
  init(options: RendererOptions = {}) {
    options = { ...ViewSystem.defaultOptions, ...Renderer.defaultOptions, ...options }
    this._initOptions = options
    this._roundPixels = options.roundPixels ? 1 : 0
    this.background = new BackgroundSystem()
    this.background.init(options)
    this.view = new ViewSystem()
    this.view.init(options)
    const canvas = this.view.canvas
    this.three = new THREE.WebGLRenderer({
      canvas,
      alpha: this.background.alpha < 1,
      premultipliedAlpha: options.premultipliedAlpha ?? true,
      antialias: !!options.antialias,
      stencil: true,
      depth: false,
      preserveDrawingBuffer: !!options.preserveDrawingBuffer,
      powerPreference: options.powerPreference ?? 'default',
      failIfMajorPerformanceCaveat: !!options.failIfMajorPerformanceCaveat,
    })
    // three.js registered its own context listeners in the constructor; ours run after them.
    canvas.addEventListener('webglcontextlost', this._onContextLost, false)
    canvas.addEventListener('webglcontextrestored', this._onContextRestored, false)
    this.gl = this.three.getContext() as WebGL2RenderingContext
    this.batch = new GlBatchRenderer(this.three)
    this.batch.collector.resolveTexture = (source) => this._resolveTexture(source)
    this._contextLost = this.gl.isContextLost()
    this._gcActive = !!options.gcActive
    this._gcMaxUnusedTime = options.gcMaxUnusedTime
    this._gcFrequency = options.gcFrequency
    this._gcNextRun = performance.now() + this._gcFrequency
    this.events = new EventSystem(this)
    canvasText.resolution = this.resolution
    canvasText._roundPixels = this._roundPixels
  }

  get canvas(): HTMLCanvasElement { return this.view.canvas }
  get screen(): Rectangle { return this.view.screen }
  get width(): number { return this.view.texture.frame.width }
  get height(): number { return this.view.texture.frame.height }
  get roundPixels(): boolean { return !!this._roundPixels }
  get lastObjectRendered(): Container | null { return this._lastObjectRendered }
  get renderingToScreen(): boolean { return true }

  get resolution(): number { return this.view.resolution }
  set resolution(value: number) {
    this.view.resolution = value
    this._resolutionChange(value)
  }

  get backgroundAlpha(): number { return this.background.alpha }
  set backgroundAlpha(value: number) { this.background.alpha = value }

  _resolutionChange(resolution: number) {
    this.events?.resolutionChange(resolution)
    canvasText.resolution = resolution
  }

  resize(desiredScreenWidth: number, desiredScreenHeight: number, resolution?: number) {
    const previousResolution = this.view.resolution
    this.view.resize(desiredScreenWidth, desiredScreenHeight, resolution)
    this.emit('resize', this.view.screen.width, this.view.screen.height, this.view.resolution)
    if (resolution !== undefined && resolution !== previousResolution) this._resolutionChange(resolution)
  }

  render(args: Container | RenderOptions) {
    if (this._destroyed) return
    this.tick++
    const options: RenderOptions = args instanceof Container ? { container: args } : args
    const container = options.container
    this._lastObjectRendered = container
    if (!container.visible) return
    container.enableRenderGroup()
    updateRenderGroup(container)
    if (this._contextLost || this.gl.isContextLost()) return
    const now = this._gcNow = performance.now()
    const collector = this.batch.collector
    collector.roundPixels = this._roundPixels
    this._pendingScenes.clear()
    collector.begin()
    container.collectRenderables(collector)
    collector.finish()
    if (this._pendingScenes.size) this._renderScenes()
    const source = this.view.source
    const group = container.renderGroup
    let clearColor: ArrayLike<number> | null = null
    const clear = options.clear ?? this.background.clearBeforeRender
    if (clear) {
      clearColor = options.clearColor !== undefined ? toRgba(options.clearColor) : this.background.colorRgba
    }
    this.batch.draw({
      pixelWidth: source.pixelWidth,
      pixelHeight: source.pixelHeight,
      width: source.pixelWidth / source._resolution,
      height: source.pixelHeight / source._resolution,
      worldTransform: group.worldTransform,
      worldColorAlpha: group.worldColorAlpha,
      clearColor,
    })
    canvasText.releaseUnused()
    canvasPresented('ui', this.gl)
    this._gcLastDraw = now
    if (this._gcActive && now >= this._gcNextRun) {
      this._gcNextRun = now + this._gcFrequency
      this._runTextureGC(now)
    }
  }

  _renderScenes() {
    try {
      for (const source of this._pendingScenes) source._render(this.three)
    } finally {
      this._pendingScenes.clear()
      this.three.resetState()
    }
  }

  _resolveTexture(source: TextureSource): THREE.Texture | null {
    const texture = source.getThreeTexture()
    if (texture && source instanceof SceneSource && source._needsRender(this.three)) this._pendingScenes.add(source)
    if (texture && source.autoGarbageCollect) {
      const tracked = source as any
      if (tracked._glUiLastUsed === undefined || tracked._glUiLastUsed === -1) {
        this._gcSources.add(source)
        source.once('unload', this._forgetSource, this)
      }
      tracked._glUiLastUsed = this._gcNow
    }
    return texture
  }

  _forgetSource(source: TextureSource) {
    this._gcSources.delete(source)
    ;(source as any)._glUiLastUsed = -1
  }

  /** On page hide, keep the last completed draw resident, including ties on coarse clocks. */
  releaseIdleTextures(): void {
    if (!this._gcActive || this._destroyed || this._contextLost || this.gl.isContextLost()) return
    for (const source of [...this._gcSources]) {
      if (!(source instanceof ImageSource) || !source.autoGarbageCollect || !source.resource) continue
      // unload fires the registered _forgetSource listener and keeps the image for the next draw.
      if ((source as any)._glUiLastUsed < this._gcLastDraw) source.unload()
    }
    this.gl.flush()
  }

  /** Unloads the GPU copy of autoGarbageCollect sources unused for gcMaxUnusedTime ms. */
  _runTextureGC(now: number) {
    const maxUnused = this._gcMaxUnusedTime
    for (const source of [...this._gcSources]) {
      if (now - (source as any)._glUiLastUsed < maxUnused || !source.autoGarbageCollect) continue
      source.off('unload', this._forgetSource, this)
      this._forgetSource(source)
      source.unload()
    }
  }

  _onContextLost() {
    mark('ui-context-lost')
    this._contextLost = true
  }

  _onContextRestored() {
    if (this._destroyed) return
    armFrameTrace(3)
    mark('ui-context-restore-start')
    canvasText.contextChange()
    BufferImageSource.prepareContextRestore()
    // three.js re-created its state and properties; every gl-ui source re-uploads on its next draw.
    this.batch.contextChange()
    this._contextLost = false
    mark('ui-context-restore-end')
  }

  destroy(options: boolean | { removeView?: boolean } = false) {
    if (this._destroyed) return
    this._destroyed = true
    this.events?.destroy()
    const canvas = this.view.canvas
    canvas.removeEventListener('webglcontextlost', this._onContextLost, false)
    canvas.removeEventListener('webglcontextrestored', this._onContextRestored, false)
    for (const source of this._gcSources) source.off('unload', this._forgetSource, this)
    this._gcSources.clear()
    this.batch.destroy()
    canvasText.destroy()
    this.three.dispose()
    this.view.destroy(options)
    this._lastObjectRendered = null
    this.removeAllListeners()
  }
}

function toRgba(value: any): ArrayLike<number> {
  if ((Array.isArray(value) || value instanceof Float32Array) && value.length === 4) return value
  return new Color(value).toArray()
}
