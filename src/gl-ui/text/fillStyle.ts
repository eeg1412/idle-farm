/*
 * Ported from pixi.js 8.23.0:
 *   lib/scene/graphics/shared/utils/convertFillInputToFillStyle.mjs (color and plain-object inputs),
 *   lib/scene/graphics/shared/GraphicsContext.mjs (defaultFillStyle / defaultStrokeStyle),
 *   lib/scene/text/canvas/utils/getCanvasFillStyle.mjs (solid color branch)
 * Copyright (c) 2013-2023 Mathew Groves, Chad Engler — MIT License
 *
 * Text only: gradient, pattern and texture fills are not supported for text (no live style uses them;
 * they end in pixi.js' own "FillStyle not recognised" fallback, 'red'). Graphics (P2) owns the full
 * conversion.
 */
import { Texture } from '../core/Texture.ts'
import { Color } from '../color/Color.ts'

export interface TextFillStyle {
  color: number
  alpha: number
  texture: Texture
  matrix: any
  fill: any
  textureSpace: string
  [key: string]: any
}

export interface TextStrokeStyle extends TextFillStyle {
  width: number
  alignment: number
  miterLimit: number
  cap: CanvasLineCap
  join: CanvasLineJoin
  pixelLine: boolean
}

export const defaultFillStyle: TextFillStyle = {
  color: 0xffffff,
  alpha: 1,
  texture: Texture.WHITE,
  matrix: null,
  fill: null,
  textureSpace: 'local',
}

export const defaultStrokeStyle: TextStrokeStyle = {
  width: 1,
  color: 0xffffff,
  alpha: 1,
  alignment: 0.5,
  miterLimit: 10,
  cap: 'butt',
  join: 'miter',
  texture: Texture.WHITE,
  matrix: null,
  fill: null,
  textureSpace: 'local',
  pixelLine: false,
}

function handleColorLike(fill: any, value: any, defaultStyle: any) {
  const temp = Color.shared.setValue(value ?? 0)
  fill.color = temp.toNumber()
  fill.alpha = temp.alpha === 1 ? defaultStyle.alpha : temp.alpha
  fill.texture = Texture.WHITE
  return { ...defaultStyle, ...fill }
}

function handleTexture(fill: any, value: Texture, defaultStyle: any) {
  fill.texture = value
  return { ...defaultStyle, ...fill }
}

function handleFillObject(value: any, defaultStyle: any) {
  const style = { ...defaultStyle, ...value }
  const color = Color.shared.setValue(style.color)
  style.alpha *= color.alpha
  style.color = color.toNumber()
  return style
}

export function toFillStyle(value: any, defaultStyle: any): TextFillStyle | null {
  if (value === undefined || value === null) return null
  const fill = {}
  if (Color.isColorLike(value)) return handleColorLike(fill, value, defaultStyle)
  if (value instanceof Texture) return handleTexture(fill, value, defaultStyle)
  return handleFillObject(value, defaultStyle)
}

export function toStrokeStyle(value: any, defaultStyle: TextStrokeStyle): TextStrokeStyle | null {
  const { width, alignment, miterLimit, cap, join, pixelLine, ...rest } = defaultStyle
  const fill = toFillStyle(value, rest)
  if (!fill) return null
  return {
    width,
    alignment,
    miterLimit,
    cap,
    join,
    pixelLine,
    ...fill,
  } as TextStrokeStyle
}

let warnedUnsupported = false

/** Canvas fillStyle / strokeStyle value for a converted fill (solid colors only, see file header). */
export function getCanvasFillStyle(fillStyle: TextFillStyle, _context?: any, _textMetrics?: any,
  _padding = 0, _offsetX = 0, _offsetY = 0): string {
  if (fillStyle.texture === Texture.WHITE && !fillStyle.fill) {
    return Color.shared.setValue(fillStyle.color).setAlpha(fillStyle.alpha ?? 1).toHexa()
  }
  if (!warnedUnsupported) {
    warnedUnsupported = true
    console.warn('[gl-ui] text supports solid color fills and strokes only', fillStyle)
  }
  return 'red'
}
