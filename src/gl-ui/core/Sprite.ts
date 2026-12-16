/*
 * Ported from pixi.js 8.23.0: lib/scene/sprite/Sprite.mjs, lib/utils/data/updateQuadBounds.mjs,
 * lib/scene/sprite/SpritePipe.mjs (batch element fields)
 * Copyright (c) 2013-2023 Mathew Groves, Chad Engler — MIT License
 */
import { ObservablePoint } from './math.ts'
import type { PointData } from './math.ts'
import { Texture } from './Texture.ts'
import { ViewContainer } from './ViewContainer.ts'
import type { ContainerOptions, DestroyOptions } from './Container.ts'
import type { BatchableQuadElement, QuadBounds, RenderCollector } from './types.ts'

export interface SpriteOptions extends ContainerOptions {
  texture?: Texture
  anchor?: PointData | number
  roundPixels?: boolean
  width?: number
  height?: number
}

export class Sprite extends ViewContainer {
  _texture: Texture
  _anchor: ObservablePoint
  /** Quad corners in local space (trim aware); what is drawn. */
  _visualBounds: QuadBounds
  _width: number | undefined
  _height: number | undefined
  /** The one batch element this sprite submits; reused every frame. */
  _quad: BatchableQuadElement

  constructor(options: SpriteOptions | Texture = Texture.EMPTY) {
    if (options instanceof Texture) options = { texture: options }
    const { texture = Texture.EMPTY, anchor, roundPixels, width, height, ...rest } = options
    super({ label: 'Sprite', ...rest })
    this.renderPipeId = 'sprite'
    this._visualBounds = { minX: 0, maxX: 1, minY: 0, maxY: 0 }
    this._anchor = new ObservablePoint({ _onUpdate: () => { this.onViewUpdate() } })
    this._quad = {
      packAsQuad: true,
      renderable: this,
      texture: Texture.EMPTY,
      transform: this.groupTransform,
      bounds: this._visualBounds,
      color: 0xffffffff,
      roundPixels: 0,
    }
    if (anchor) this.anchor = anchor
    else if (texture.defaultAnchor) this.anchor = texture.defaultAnchor
    this.texture = texture
    this.allowChildren = false
    this.roundPixels = roundPixels ?? false
    if (width !== undefined) this.width = width
    if (height !== undefined) this.height = height
  }

  static from(source: any, skipCache = false): Sprite {
    if (source instanceof Texture) return new Sprite(source)
    return new Sprite(Texture.from(source, skipCache))
  }

  set texture(value: Texture) {
    value || (value = Texture.EMPTY)
    const currentTexture = this._texture
    if (currentTexture === value) return
    if (currentTexture && currentTexture.dynamic) currentTexture.off('update', this.onViewUpdate, this)
    if (value.dynamic) value.on('update', this.onViewUpdate, this)
    this._texture = value
    if (this._width) this._setWidth(this._width, this._texture.orig.width)
    if (this._height) this._setHeight(this._height, this._texture.orig.height)
    this.onViewUpdate()
  }

  get texture(): Texture { return this._texture }

  get visualBounds(): QuadBounds {
    const bounds = this._visualBounds
    const anchor = this._anchor
    const texture = this._texture
    const { width, height } = texture.orig
    const trim = texture.trim
    if (trim) {
      bounds.minX = trim.x - anchor._x * width
      bounds.maxX = bounds.minX + trim.width
      bounds.minY = trim.y - anchor._y * height
      bounds.maxY = bounds.minY + trim.height
    } else {
      bounds.minX = -anchor._x * width
      bounds.maxX = bounds.minX + width
      bounds.minY = -anchor._y * height
      bounds.maxY = bounds.minY + height
    }
    return bounds
  }

  updateBounds() {
    const anchor = this._anchor
    const texture = this._texture
    const bounds = this._bounds
    const { width, height } = texture.orig
    bounds.minX = -anchor._x * width
    bounds.maxX = bounds.minX + width
    bounds.minY = -anchor._y * height
    bounds.maxY = bounds.minY + height
  }

  addRenderables(collector: RenderCollector) {
    const quad = this._quad
    quad.texture = this._texture
    quad.transform = this.groupTransform
    quad.bounds = this.visualBounds
    quad.color = this.groupColorAlpha
    quad.roundPixels = this._roundPixels
    collector.add(quad)
  }

  destroy(options: boolean | DestroyOptions = false) {
    if (this.destroyed) return
    super.destroy(options)
    const destroyTexture = typeof options === 'boolean' ? options : options?.texture
    if (destroyTexture) {
      const destroyTextureSource = typeof options === 'boolean' ? options : options?.textureSource
      this._texture.destroy(destroyTextureSource)
    }
    this._texture = null
    this._visualBounds = null
    this._anchor = null
    this._quad = null
  }

  get anchor(): ObservablePoint { return this._anchor }
  set anchor(value: PointData | number) {
    typeof value === 'number' ? this._anchor.set(value) : this._anchor.copyFrom(value)
  }

  /** |scale.x| × texture.orig.width; setting it keeps the size across later texture changes. */
  get width(): number { return Math.abs(this.scale.x) * this._texture.orig.width }
  set width(value: number) {
    this._setWidth(value, this._texture.orig.width)
    this._width = value
  }

  get height(): number { return Math.abs(this.scale.y) * this._texture.orig.height }
  set height(value: number) {
    this._setHeight(value, this._texture.orig.height)
    this._height = value
  }

  getSize(out?: { width: number, height: number }): { width: number, height: number } {
    out || (out = { width: 0, height: 0 })
    out.width = Math.abs(this.scale.x) * this._texture.orig.width
    out.height = Math.abs(this.scale.y) * this._texture.orig.height
    return out
  }

  setSize(value: number | { width: number, height?: number }, height?: number) {
    if (typeof value === 'object') {
      height = value.height ?? value.width
      value = value.width
    } else {
      height ?? (height = value)
    }
    value !== undefined && this._setWidth(value, this._texture.orig.width)
    height !== undefined && this._setHeight(height, this._texture.orig.height)
  }
}
