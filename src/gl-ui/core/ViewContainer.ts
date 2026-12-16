/*
 * Ported from pixi.js 8.23.0: lib/scene/view/ViewContainer.mjs
 * Copyright (c) 2013-2023 Mathew Groves, Chad Engler — MIT License
 *
 * Base class of every drawable node (Sprite here; Graphics in P2, Text in P3). See types.ts for the
 * contract subclasses must follow.
 */
import { Bounds } from './Bounds.ts'
import { Container, sceneState } from './Container.ts'
import type { ContainerOptions, DestroyOptions } from './Container.ts'
import type { PointData } from './math.ts'
import type { RenderCollector } from './types.ts'

export abstract class ViewContainer extends Container {
  /** Local-space bounds of this node's own geometry (children excluded); see `bounds`. */
  _bounds: Bounds = new Bounds(0, 1, 0, 0)
  _boundsDirty = true
  /** 0 | 1, ORed with the renderer-wide flag by the renderer. */
  _roundPixels: 0 | 1 = 0
  canBundle = true
  autoGarbageCollect: boolean

  constructor(options: ContainerOptions = {}) {
    super(options)
    this.allowChildren = false
    this.autoGarbageCollect = options.autoGarbageCollect ?? true
  }

  /** Local bounds of the node's own geometry, recomputed by updateBounds() after onViewUpdate(). */
  get bounds(): Bounds {
    if (!this._boundsDirty) return this._bounds
    this.updateBounds()
    this._boundsDirty = false
    return this._bounds
  }

  /** Writes this node's local geometry bounds into `this._bounds`. */
  abstract updateBounds(): void

  /**
   * Adds this node's own batch elements to the collector (children are handled by the traversal).
   * Called only when the node is drawn this frame; refresh element fields (texture, transform =
   * this.groupTransform, color, roundPixels) here so the renderer reads current values.
   */
  abstract addRenderables(collector: RenderCollector): void

  get roundPixels(): boolean { return !!this._roundPixels }
  set roundPixels(value: boolean) {
    this._roundPixels = value ? 1 : 0
  }

  /** Point in local space; pixi.js default: inside the (inclusive) local bounds. Graphics overrides. */
  containsPoint(point: PointData): boolean {
    const bounds = this.bounds
    const { x, y } = point
    return x >= bounds.minX && x <= bounds.maxX && y >= bounds.minY && y <= bounds.maxY
  }

  /** Call whenever geometry, texture, anchor or anything else drawn changes. */
  onViewUpdate() {
    this._didViewChangeTick++
    this._boundsDirty = true
    sceneState.version++
  }

  /** Releases renderer-side data; emits 'unload' so renderers holding per-node GPU data can drop it. */
  unload() {
    this.emit('unload', this)
    this.onViewUpdate()
  }

  collectRenderablesSimple(collector: RenderCollector) {
    this.addRenderables(collector)
    const children = this.children
    for (let i = 0; i < children.length; i++) children[i].collectRenderables(collector)
  }

  destroy(options?: boolean | DestroyOptions) {
    if (this.destroyed) return
    this.unload()
    super.destroy(options)
    this._bounds = null
  }
}
