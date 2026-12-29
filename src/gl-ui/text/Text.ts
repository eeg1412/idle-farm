/*
 * Ported from pixi.js 8.23.0: lib/scene/text/AbstractText.mjs, lib/scene/text/Text.mjs
 * Copyright (c) 2013-2023 Mathew Groves, Chad Engler — MIT License
 *
 * Canvas text node. width / height / bounds come from CanvasTextMetrics and are re-measured
 * synchronously after any change of `text`, `style` (including `label.style.fontSize = x`), `anchor`
 * or `resolution`. The texture is produced when the node is collected for drawing (see
 * CanvasTextSystem.ts); it never takes part in layout.
 * Not ported: `textureStyle` (pixi.js only warns about it for canvas text) and `style.trim`.
 */
import { ObservablePoint } from '../core/math.ts'
import type { PointData } from '../core/math.ts'
import { ViewContainer } from '../core/ViewContainer.ts'
import type { ContainerOptions, DestroyOptions } from '../core/Container.ts'
import type { RenderCollector } from '../core/types.ts'
import { CanvasTextMetrics } from './CanvasTextMetrics.ts'
import { canvasText } from './CanvasTextSystem.ts'
import type { GpuText } from './CanvasTextSystem.ts'
import { TextStyle } from './TextStyle.ts'
import type { TextStyleOptions } from './TextStyle.ts'

export interface TextOptions extends ContainerOptions {
  text?: string | number | { toString(): string }
  style?: TextStyle | TextStyleOptions
  resolution?: number | null
  anchor?: PointData | number
  roundPixels?: boolean
  width?: number
  height?: number
  autoGenerateMipmaps?: boolean
}

function ensureTextOptions(args: any[]): TextOptions {
  let options = args[0] ?? {}
  if (typeof options === 'string' || args[1]) {
    options = { text: options, style: args[1] }
  }
  return options
}

export class Text extends ViewContainer {
  batched: boolean
  _resolution: number | null
  _autoResolution: boolean
  _didTextUpdate: boolean
  _styleClass: typeof TextStyle
  _text: string
  _style: TextStyle
  _anchor: ObservablePoint
  autoGenerateMipmaps: boolean
  /** Renderer data (pixi.js `_gpuData[renderer.uid]`), created on the first collect. */
  _gpuText: GpuText | null
  _textureKey: string
  /** The values `_textureKey` was built from. */
  _keyText: string | null
  _keyStyle: number | null
  _keyResolution: number | null

  constructor(options?: TextOptions | string, style?: TextStyle | TextStyleOptions)
  constructor(...args: any[]) {
    const options = ensureTextOptions(args)
    const { text, resolution, style, anchor, width, height, roundPixels, autoGenerateMipmaps, textureStyle: _textureStyle, ...rest } = options
    super({ ...rest })
    this._gpuText = null
    this._keyText = null
    this._keyStyle = null
    this._keyResolution = null
    this.batched = true
    this._resolution = null
    this._autoResolution = true
    this._didTextUpdate = true
    this._styleClass = TextStyle
    this.text = text ?? ''
    this.style = style
    this.resolution = resolution ?? null
    this.allowChildren = false
    this._anchor = new ObservablePoint({ _onUpdate: () => { this.onViewUpdate() } })
    if (anchor) this.anchor = anchor
    this.roundPixels = roundPixels ?? false
    if (width !== undefined) this.width = width
    if (height !== undefined) this.height = height
    this.renderPipeId = 'text'
    this.autoGenerateMipmaps = autoGenerateMipmaps ?? false
  }

  get anchor(): ObservablePoint { return this._anchor }
  set anchor(value: PointData | number) {
    typeof value === 'number' ? this._anchor.set(value) : this._anchor.copyFrom(value)
  }

  set text(input: string | number | { toString(): string }) {
    const value = input.toString()
    if (this._text === value) return
    this._text = value
    this.onViewUpdate()
  }

  get text(): string { return this._text }

  /** null = the renderer's resolution (automatic). */
  set resolution(value: number | null) {
    this._autoResolution = value === null
    this._resolution = value
    this.onViewUpdate()
  }

  get resolution(): number | null { return this._resolution }

  get style(): TextStyle { return this._style }
  set style(style: TextStyle | TextStyleOptions) {
    style || (style = {})
    this._style?.off('update', this.onViewUpdate, this)
    if (style instanceof this._styleClass) this._style = style
    else this._style = new this._styleClass(style)
    this._style.on('update', this.onViewUpdate, this)
    this.onViewUpdate()
  }

  get width(): number { return Math.abs(this.scale.x) * this.bounds.width }
  set width(value: number) { this._setWidth(value, this.bounds.width) }

  get height(): number { return Math.abs(this.scale.y) * this.bounds.height }
  set height(value: number) { this._setHeight(value, this.bounds.height) }

  getSize(out?: { width: number, height: number }): { width: number, height: number } {
    out || (out = {} as { width: number, height: number })
    out.width = Math.abs(this.scale.x) * this.bounds.width
    out.height = Math.abs(this.scale.y) * this.bounds.height
    return out
  }

  setSize(value: number | { width: number, height?: number }, height?: number) {
    if (typeof value === 'object') {
      height = value.height ?? value.width
      value = value.width
    } else {
      height ?? (height = value)
    }
    value !== undefined && this._setWidth(value, this.bounds.width)
    height !== undefined && this._setHeight(height, this.bounds.height)
  }

  containsPoint(point: PointData): boolean {
    const width = this.bounds.width
    const height = this.bounds.height
    const x1 = -width * this.anchor.x
    let y1 = 0
    if (point.x >= x1 && point.x <= x1 + width) {
      y1 = -height * this.anchor.y
      if (point.y >= y1 && point.y <= y1 + height) return true
    }
    return false
  }

  onViewUpdate() {
    this._didTextUpdate = true
    super.onViewUpdate()
  }

  /** `${text}:${style.styleKey}:${resolution}`, the texture cache key. Read for every text in every frame. */
  get styleKey(): string {
    const text = this._text
    const style = this._style.styleKey
    const resolution = this._resolution
    if (this._keyText !== text || this._keyStyle !== style || this._keyResolution !== resolution) {
      this._keyText = text
      this._keyStyle = style
      this._keyResolution = resolution
      this._textureKey = `${text}:${style}:${resolution}`
    }
    return this._textureKey
  }

  updateBounds() {
    const bounds = this._bounds
    const anchor = this._anchor
    const canvasMeasurement = CanvasTextMetrics.measureText(this._text, this._style)
    const width = canvasMeasurement.width
    const height = canvasMeasurement.height
    bounds.minX = -anchor._x * width
    bounds.maxX = bounds.minX + width
    bounds.minY = -anchor._y * height
    bounds.maxY = bounds.minY + height
  }

  addRenderables(collector: RenderCollector) {
    canvasText.addRenderable(this, collector)
  }

  destroy(options: boolean | DestroyOptions = false) {
    if (this.destroyed) return
    this._style?.off('update', this.onViewUpdate, this)
    super.destroy(options)
    this._bounds = null
    this._anchor = null
    if (typeof options === 'boolean' ? options : options?.style) this._style.destroy(options)
    this._style = null
    this._text = null
  }
}
