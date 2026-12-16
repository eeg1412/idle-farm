/*
 * Ported from pixi.js 8.23.0:
 *   lib/scene/graphics/shared/Graphics.mjs,
 *   lib/scene/graphics/shared/AbstractGraphicsPipe.mjs (per-renderable batch copies),
 *   lib/scene/graphics/shared/AbstractBatchableGraphics.mjs (vertex color)
 * Copyright (c) 2013-2023 Mathew Groves, Chad Engler — MIT License
 *
 * A Graphics node draws a GraphicsContext (its own, or a shared one assigned through `context`). For
 * the renderer it submits one BatchableMeshElement per context batch (types.ts): positions/uvs/indices
 * are the context's shared arrays in local space, transform = groupTransform, and
 *   color = multiplyHexColors(bgr(batch color), groupColor) + ((batch alpha * groupAlpha * 255) << 24)
 * as pixi.js AbstractBatchableGraphics. When used as a mask the same elements are written to the stencil
 * (Container.collectRenderables handles the hooks). Hit testing uses context.containsPoint().
 */
import type { DestroyOptions, ContainerOptions } from '../core/Container.ts'
import { multiplyHexColors } from '../core/color.ts'
import type { Bounds } from '../core/Bounds.ts'
import type { PointData } from '../core/math.ts'
import type { BatchableMeshElement, RenderCollector } from '../core/types.ts'
import { ViewContainer } from '../core/ViewContainer.ts'
import { GraphicsContext } from './GraphicsContext.ts'
import type { FillInput, StrokeInput, GraphicsGeometry } from './GraphicsContext.ts'

export interface GraphicsOptions extends ContainerOptions {
  context?: GraphicsContext
  roundPixels?: boolean
}

export class Graphics extends ViewContainer {
  _context: GraphicsContext
  /** The context created by this node (destroyed with it unless destroy() options say otherwise). */
  _ownedContext: GraphicsContext | null
  /** Batch elements for the geometry recorded in _elementsGeometry/_elementsVersion. */
  _elements: BatchableMeshElement[]
  _elementsGeometry: GraphicsGeometry | null
  _elementsVersion: number

  constructor(options?: GraphicsOptions | GraphicsContext) {
    if (options instanceof GraphicsContext) options = { context: options }
    const { context, roundPixels, ...rest } = options || {}
    super({ label: 'Graphics', ...rest })
    this.renderPipeId = 'graphics'
    this._ownedContext = null
    this._elements = []
    this._elementsGeometry = null
    this._elementsVersion = -1
    if (!context) {
      this.context = this._ownedContext = new GraphicsContext()
      this.context.autoGarbageCollect = this.autoGarbageCollect
    } else {
      this.context = context
    }
    this.allowChildren = false
    this.roundPixels = roundPixels ?? false
  }

  set context(context: GraphicsContext) {
    if (context === this._context) return
    if (this._context) {
      this._context.off('update', this.onViewUpdate, this)
      this._context.off('unload', this.unload, this)
    }
    this._context = context
    this._context.on('update', this.onViewUpdate, this)
    this._context.on('unload', this.unload, this)
    this.onViewUpdate()
  }

  get context(): GraphicsContext { return this._context }

  /** pixi.js: the context's bounds (fills, strokes padded by their outer width). */
  get bounds(): Bounds { return this._context.bounds }

  updateBounds() {}

  containsPoint(point: PointData): boolean {
    return this._context.containsPoint(point)
  }

  addRenderables(collector: RenderCollector) {
    const geometry = this._context.getGeometry()
    const batches = geometry.batches
    const elements = this._elements
    if (this._elementsGeometry !== geometry || this._elementsVersion !== geometry.version) {
      this._elementsGeometry = geometry
      this._elementsVersion = geometry.version
      elements.length = batches.length
      for (let i = 0; i < batches.length; i++) {
        const batch = batches[i]
        const element = elements[i] || (elements[i] = {
          packAsQuad: false,
          renderable: this,
          texture: batch.texture,
          transform: this.groupTransform,
          color: 0xffffffff,
          roundPixels: 0,
          positions: null,
          uvs: null,
          indices: null,
          attributeOffset: 0,
          attributeSize: 0,
          indexOffset: 0,
          indexSize: 0,
        })
        element.texture = batch.texture
        element.positions = geometry.positions
        element.uvs = geometry.uvs
        element.indices = geometry.indices
        element.attributeOffset = batch.attributeOffset
        element.attributeSize = batch.attributeSize
        element.indexOffset = batch.indexOffset
        element.indexSize = batch.indexSize
      }
    }
    const groupColor = this.groupColor
    const groupAlpha = this.groupAlpha
    const transform = this.groupTransform
    const roundPixels = this._roundPixels
    for (let i = 0; i < elements.length; i++) {
      const batch = batches[i]
      const element = elements[i]
      const rgb = batch.baseColor
      const bgr = rgb >> 16 | rgb & 0xff00 | (rgb & 0xff) << 16
      element.color = multiplyHexColors(bgr, groupColor) + (batch.alpha * groupAlpha * 255 << 24)
      element.transform = transform
      element.roundPixels = roundPixels
      collector.add(element)
    }
  }

  destroy(options?: boolean | DestroyOptions) {
    if (this.destroyed) return
    // pixi.js order: release the context first, then the node.
    if (this._ownedContext && !options) {
      this._ownedContext.destroy(options)
    } else if (options === true || (options as DestroyOptions)?.context === true) {
      this._context.destroy(options)
    }
    this._context?.off('update', this.onViewUpdate, this)
    this._context?.off('unload', this.unload, this)
    this._ownedContext = null
    this._context = null
    this._elements = null
    this._elementsGeometry = null
    super.destroy(options)
  }

  _callContextMethod(method: string, args: any[]): this {
    (this.context as any)[method](...args)
    return this
  }

  // ------------------------------------------------------------------ GraphicsContext methods

  setFillStyle(style: FillInput): this { return this._callContextMethod('setFillStyle', [style]) }
  setStrokeStyle(style: StrokeInput): this { return this._callContextMethod('setStrokeStyle', [style]) }
  fill(style?: FillInput, alpha?: number): this { return this._callContextMethod('fill', [style, alpha]) }
  stroke(style?: StrokeInput): this { return this._callContextMethod('stroke', [style]) }
  beginPath(): this { return this._callContextMethod('beginPath', []) }
  cut(): this { return this._callContextMethod('cut', []) }
  arc(x: number, y: number, radius: number, startAngle: number, endAngle: number, counterclockwise?: boolean): this {
    return this._callContextMethod('arc', [x, y, radius, startAngle, endAngle, counterclockwise])
  }
  closePath(): this { return this._callContextMethod('closePath', []) }
  ellipse(x: number, y: number, radiusX: number, radiusY: number): this {
    return this._callContextMethod('ellipse', [x, y, radiusX, radiusY])
  }
  circle(x: number, y: number, radius: number): this { return this._callContextMethod('circle', [x, y, radius]) }
  lineTo(x: number, y: number): this { return this._callContextMethod('lineTo', [x, y]) }
  moveTo(x: number, y: number): this { return this._callContextMethod('moveTo', [x, y]) }
  quadraticCurveTo(cpx: number, cpy: number, x: number, y: number, smoothness?: number): this {
    return this._callContextMethod('quadraticCurveTo', [cpx, cpy, x, y, smoothness])
  }
  rect(x: number, y: number, w: number, h: number): this { return this._callContextMethod('rect', [x, y, w, h]) }
  roundRect(x: number, y: number, w: number, h: number, radius?: number): this {
    return this._callContextMethod('roundRect', [x, y, w, h, radius])
  }
  poly(points: number[] | PointData[], close?: boolean): this { return this._callContextMethod('poly', [points, close]) }
  getTransform() { return this.context.getTransform() }
  resetTransform(): this { return this._callContextMethod('resetTransform', []) }
  clear(): this { return this._callContextMethod('clear', []) }

  get fillStyle() { return this._context.fillStyle }
  set fillStyle(value: any) { this._context.fillStyle = value }

  get strokeStyle() { return this._context.strokeStyle }
  set strokeStyle(value: any) { this._context.strokeStyle = value }
}
