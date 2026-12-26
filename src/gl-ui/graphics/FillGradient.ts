/*
 * Ported from pixi.js 8.23.0: lib/scene/graphics/shared/fill/FillGradient.mjs (linear gradients),
 *   lib/scene/container/utils/definedProps.mjs
 * Copyright (c) 2013-2023 Mathew Groves, Chad Engler — MIT License
 *
 * Same semantics as pixi.js: the stops are drawn once into a `textureSize` x 1 canvas (default 256) via
 * CanvasRenderingContext2D.createLinearGradient, wrapped in an ImageSource texture (addressMode from
 * wrapMode, default clamp-to-edge), and `transform` maps that texture onto the shape (textureSpace
 * 'local': relative to each shape's bounds, 'global': in the Graphics' local coordinates).
 * Not ported (no live caller): radial gradients and the deprecated positional constructor.
 */
import { persistentContext2D } from '../canvas-2d.ts'
import { Matrix } from '../core/math.ts'
import type { PointData } from '../core/math.ts'
import { Texture, uid } from '../core/Texture.ts'
import type { AddressMode } from '../core/Texture.ts'
import { ImageSource } from '../sources.ts'
import { Color } from '../color/Color.ts'
import type { ColorSource } from '../color/Color.ts'

export interface GradientColorStop { offset: number, color: ColorSource }

export interface LinearGradientOptions {
  type?: 'linear'
  start?: PointData
  end?: PointData
  colorStops?: GradientColorStop[]
  textureSpace?: 'local' | 'global'
  textureSize?: number
  wrapMode?: AddressMode
}

const emptyColorStops = [{ offset: 0, color: 'white' }, { offset: 1, color: 'black' }]

function definedProps<T extends object>(obj: T): Partial<T> {
  const result: any = {}
  for (const key in obj) {
    if (obj[key] !== undefined) result[key] = obj[key]
  }
  return result
}

/** Canvas for the gradient strip; pixi.js uses DOMAdapter.get().createCanvas(width, height). */
function getCanvas(width: number, height: number) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const context = persistentContext2D(canvas)
  return { canvas, context }
}

export class FillGradient {
  static defaultLinearOptions: Required<LinearGradientOptions> = {
    start: { x: 0, y: 0 },
    end: { x: 0, y: 1 },
    colorStops: [],
    textureSpace: 'local',
    type: 'linear',
    textureSize: 256,
    wrapMode: 'clamp-to-edge',
  }

  uid: number
  _tick: number
  type: 'linear'
  colorStops: { offset: number, color: string }[]
  start: PointData
  end: PointData
  textureSpace: 'local' | 'global'
  _textureSize: number
  _wrapMode: AddressMode
  /** Built lazily by buildGradient() (called when the gradient is used as a fill). */
  texture: Texture | null
  /** Maps the gradient texture onto the shape; see the file header. */
  transform: Matrix | null

  constructor(input: LinearGradientOptions = {}) {
    this.uid = uid('fillGradient')
    this._tick = 0
    this.type = 'linear'
    this.colorStops = []
    this.texture = null
    this.transform = null
    if ((input as any).type === 'radial') {
      throw new Error('[gl-ui] radial FillGradient is not ported (no live caller)')
    }
    const options = { ...FillGradient.defaultLinearOptions, ...definedProps(input) }
    this._textureSize = options.textureSize
    this._wrapMode = options.wrapMode
    this.start = options.start
    this.end = options.end
    this.textureSpace = options.textureSpace
    this.type = options.type
    options.colorStops.forEach((stop) => {
      this.addColorStop(stop.offset, stop.color)
    })
  }

  addColorStop(offset: number, color: ColorSource): this {
    this.colorStops.push({ offset, color: Color.shared.setValue(color).toHexa() })
    return this
  }

  buildLinearGradient() {
    if (this.texture) return
    let { x: x0, y: y0 } = this.start
    let { x: x1, y: y1 } = this.end
    let dx = x1 - x0
    let dy = y1 - y0
    const flip = dx < 0 || dy < 0
    if (this._wrapMode === 'clamp-to-edge') {
      if (dx < 0) {
        const temp = x0
        x0 = x1
        x1 = temp
        dx *= -1
      }
      if (dy < 0) {
        const temp = y0
        y0 = y1
        y1 = temp
        dy *= -1
      }
    }
    const colorStops = this.colorStops.length ? this.colorStops : emptyColorStops
    const defaultSize = this._textureSize
    const { canvas, context } = getCanvas(defaultSize, 1)
    const gradient = !flip
      ? context.createLinearGradient(0, 0, this._textureSize, 0)
      : context.createLinearGradient(this._textureSize, 0, 0, 0)
    for (let i = 0; i < colorStops.length; i++) {
      const stop = colorStops[i]
      gradient.addColorStop(stop.offset, stop.color as string)
    }
    context.fillStyle = gradient
    context.fillRect(0, 0, defaultSize, 1)
    this.texture = new Texture({
      source: new ImageSource({ resource: canvas, addressMode: this._wrapMode }),
    })
    const dist = Math.sqrt(dx * dx + dy * dy)
    const angle = Math.atan2(dy, dx)
    const m = new Matrix()
    m.scale(dist / defaultSize, 1)
    m.rotate(angle)
    m.translate(x0, y0)
    if (this.textureSpace === 'local') m.scale(defaultSize, defaultSize)
    this.transform = m
  }

  buildGradient() {
    if (!this.texture) this._tick++
    this.buildLinearGradient()
  }

  destroy() {
    this.texture?.destroy(true)
    this.texture = null
    this.transform = null
    this.colorStops = []
    this.start = null
    this.end = null
  }

  get styleKey(): string {
    return `fill-gradient-${this.uid}-${this._tick}`
  }
}
