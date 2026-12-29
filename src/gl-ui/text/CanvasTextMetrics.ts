/*
 * Ported from pixi.js 8.23.0: lib/scene/text/canvas/CanvasTextMetrics.mjs
 * Copyright (c) 2013-2023 Mathew Groves, Chad Engler — MIT License
 *
 * The measurement cache reproduces the has/get/set behavior of tiny-lru 11.4.7 (the cache pixi.js uses)
 * with an independent Map-based implementation; no tiny-lru code is copied. See ../THIRD_PARTY_LICENSES.md.
 * It is keyed by style contents (TextStyle.styleKey) and holds 4000 entries instead of pixi.js' 1000: a
 * least-recently-used cache smaller than one page of texts and shrink steps never hits on a rebuild.
 *
 * Not ported: tagged text (TextStyle.tagStyles), which no live text uses; measureText always takes the
 * plain path.
 */
import { TextDOMAdapter } from './adapter.ts'
import { NEWLINE_MATCH_REGEX, isBreakingSpace } from './textTokenization.ts'
import { renewStyleKeys } from './TextStyle.ts'
import { wordWrap } from './wordWrap.ts'

const contextSettings = {
  // TextMetrics requires getImageData readback for measuring fonts.
  willReadFrequently: true,
}

export interface FontMetrics {
  ascent: number
  descent: number
  fontSize: number
}

/** Least-recently-used cache with tiny-lru's has/get/set behavior (get refreshes, set evicts the oldest). */
class LRUCache<V> {
  max: number
  _map = new Map<string, V>()

  constructor(max: number) { this.max = max }

  get size() { return this._map.size }

  has(key: string): boolean { return this._map.has(key) }

  get(key: string): V | undefined {
    if (!this._map.has(key)) return undefined
    const value = this._map.get(key)
    this._map.delete(key)
    this._map.set(key, value)
    return value
  }

  set(key: string, value: V): this {
    if (this._map.has(key)) {
      this._map.delete(key)
    } else if (this.max > 0 && this._map.size === this.max) {
      this._map.delete(this._map.keys().next().value)
    }
    this._map.set(key, value)
    return this
  }

  clear() { this._map.clear() }
}

export class CanvasTextMetrics {
  /** String used for calculate font metrics. */
  static METRICS_STRING = '|\xC9q\xC5'
  /** Baseline symbol for calculate font metrics. */
  static BASELINE_SYMBOL = 'M'
  /** Baseline multiplier for calculate font metrics. */
  static BASELINE_MULTIPLIER = 1.4
  /** Height multiplier for setting height of canvas to calculate font metrics. */
  static HEIGHT_MULTIPLIER = 2
  /** Splits a string into grapheme clusters (Intl.Segmenter, else code points). */
  static graphemeSegmenter: (s: string) => string[] = (() => {
    if (typeof Intl?.Segmenter === 'function') {
      const segmenter = new Intl.Segmenter()
      return (s: string) => {
        const segments = segmenter.segment(s)
        const result: string[] = []
        let i = 0
        for (const segment of segments) result[i++] = segment.segment
        return result
      }
    }
    return (s: string) => [...s]
  })()

  static experimentalLetterSpacing = false
  static _experimentalLetterSpacingSupported: boolean | undefined
  /** Cache of FontMetrics objects. */
  static _fonts: Record<string, FontMetrics> = {}
  /** Cache for measured text metrics. */
  static _measurementCache = new LRUCache<CanvasTextMetrics>(4e3)
  static __canvas: any
  static __context: any

  text: string
  style: any
  width: number
  height: number
  lines: string[]
  lineWidths: number[]
  lineHeight: number
  maxLineWidth: number
  fontProperties: FontMetrics

  static get experimentalLetterSpacingSupported(): boolean {
    let result = CanvasTextMetrics._experimentalLetterSpacingSupported
    if (result === undefined) {
      const proto = TextDOMAdapter.get().getCanvasRenderingContext2D().prototype
      result = CanvasTextMetrics._experimentalLetterSpacingSupported = 'letterSpacing' in proto || 'textLetterSpacing' in proto
    }
    return result
  }

  constructor(text: string, style: any, width: number, height: number, lines: string[], lineWidths: number[],
    lineHeight: number, maxLineWidth: number, fontProperties: FontMetrics) {
    this.text = text
    this.style = style
    this.width = width
    this.height = height
    this.lines = lines
    this.lineWidths = lineWidths
    this.lineHeight = lineHeight
    this.maxLineWidth = maxLineWidth
    this.fontProperties = fontProperties
  }

  /** Measures `text` with `style` (cached by text, style key and wrap flag). */
  static measureText(text = ' ', style: any, canvas: any = CanvasTextMetrics._canvas, wordWrap2: boolean = style.wordWrap): CanvasTextMetrics {
    const textKey = `${text}-${style.styleKey}-wordWrap-${wordWrap2}`
    if (CanvasTextMetrics._measurementCache.has(textKey)) {
      return CanvasTextMetrics._measurementCache.get(textKey)
    }
    const font = style._fontString
    const fontProperties = CanvasTextMetrics.measureFont(font)
    if (fontProperties.fontSize === 0) {
      fontProperties.fontSize = style.fontSize
      fontProperties.ascent = style.fontSize
      fontProperties.descent = 0
    }
    const context = CanvasTextMetrics._context
    context.font = font
    const outputText = wordWrap2 ? CanvasTextMetrics._wordWrap(text, style, canvas) : text
    const lines = outputText.split(NEWLINE_MATCH_REGEX)
    const lineWidths = new Array(lines.length)
    let maxLineWidth = 0
    for (let i = 0; i < lines.length; i++) {
      const lineWidth = CanvasTextMetrics._measureText(lines[i], style.letterSpacing, context)
      lineWidths[i] = lineWidth
      maxLineWidth = Math.max(maxLineWidth, lineWidth)
    }
    const strokeWidth = style._stroke?.width ?? 0
    const lineHeight = style.lineHeight || fontProperties.fontSize
    const width = CanvasTextMetrics._adjustWidthForStyle(maxLineWidth, style)
    const baseHeight = Math.max(lineHeight, fontProperties.fontSize + strokeWidth) + (lines.length - 1) * (lineHeight + style.leading)
    const height = CanvasTextMetrics._adjustHeightForStyle(baseHeight, style)
    const measurements = new CanvasTextMetrics(
      text, style, width, height, lines, lineWidths, lineHeight + style.leading, maxLineWidth, fontProperties,
    )
    CanvasTextMetrics._measurementCache.set(textKey, measurements)
    return measurements
  }

  static _adjustWidthForStyle(baseWidth: number, style: any): number {
    const strokeWidth = style._stroke?.width || 0
    let width = baseWidth + strokeWidth
    if (style.dropShadow) width += style.dropShadow.distance
    return width
  }

  static _adjustHeightForStyle(baseHeight: number, style: any): number {
    let height = baseHeight
    if (style.dropShadow) height += style.dropShadow.distance
    return height
  }

  /** The larger of the advance width and the bounding box width. */
  static _measureText(text: string, letterSpacing: number, context: any): number {
    const { metricWidth, metrics, letterSpacingVal } = CanvasTextMetrics._measureTextCore(text, letterSpacing, context)
    const actualBoundingBoxLeft = -(metrics.actualBoundingBoxLeft ?? 0)
    const actualBoundingBoxRight = metrics.actualBoundingBoxRight ?? 0
    let boundsWidth = actualBoundingBoxRight - actualBoundingBoxLeft
    if (metrics.width > 0) boundsWidth += letterSpacingVal
    return Math.max(metricWidth, boundsWidth)
  }

  /** Advance width only (additive; used for word wrap). */
  static _measureTextAdvance(text: string, letterSpacing: number, context: any): number {
    return CanvasTextMetrics._measureTextCore(text, letterSpacing, context).metricWidth
  }

  static _measureTextCore(text: string, letterSpacing: number, context: any) {
    let useExperimentalLetterSpacing = false
    if (CanvasTextMetrics.experimentalLetterSpacingSupported) {
      if (CanvasTextMetrics.experimentalLetterSpacing) {
        context.letterSpacing = `${letterSpacing}px`
        context.textLetterSpacing = `${letterSpacing}px`
        useExperimentalLetterSpacing = true
      } else {
        context.letterSpacing = '0px'
        context.textLetterSpacing = '0px'
      }
    }
    const metrics = context.measureText(text)
    let metricWidth = metrics.width
    let letterSpacingVal = 0
    if (metricWidth > 0) {
      if (useExperimentalLetterSpacing) {
        letterSpacingVal = -letterSpacing
      } else {
        letterSpacingVal = (CanvasTextMetrics.graphemeSegmenter(text).length - 1) * letterSpacing
      }
      metricWidth += letterSpacingVal
    }
    return { metricWidth, metrics, letterSpacingVal }
  }

  static _wordWrap(text: string, style: any, canvas: any = CanvasTextMetrics._canvas): string {
    return wordWrap(
      text,
      style,
      canvas,
      CanvasTextMetrics._measureTextAdvance,
      CanvasTextMetrics.canBreakWords,
      CanvasTextMetrics.canBreakChars,
      CanvasTextMetrics.wordWrapSplit,
    )
  }

  static isBreakingSpace(char: string, _nextChar?: string): boolean {
    return isBreakingSpace(char, _nextChar)
  }

  static canBreakWords(_token: string, breakWords: boolean): boolean {
    return breakWords
  }

  static canBreakChars(_char: string, _nextChar: string, _token: string, _index: number, _breakWords: boolean): boolean {
    return true
  }

  static wordWrapSplit(token: string): string[] {
    return CanvasTextMetrics.graphemeSegmenter(token)
  }

  /** Ascent, descent and fontSize of a CSS font string (cached per font). */
  static measureFont(font: string): FontMetrics {
    if (CanvasTextMetrics._fonts[font]) return CanvasTextMetrics._fonts[font]
    const context = CanvasTextMetrics._context
    context.font = font
    const metrics = context.measureText(CanvasTextMetrics.METRICS_STRING + CanvasTextMetrics.BASELINE_SYMBOL)
    const ascent = metrics.actualBoundingBoxAscent ?? 0
    const descent = metrics.actualBoundingBoxDescent ?? 0
    const properties = {
      ascent,
      descent,
      fontSize: ascent + descent,
    }
    CanvasTextMetrics._fonts[font] = properties
    return properties
  }

  /** Clears cached font metrics (one font, or all); styles created or changed afterwards are measured and drawn anew. */
  static clearMetrics(font = '') {
    renewStyleKeys()
    if (font) delete CanvasTextMetrics._fonts[font]
    else CanvasTextMetrics._fonts = {}
  }

  static get _canvas(): any {
    if (!CanvasTextMetrics.__canvas) {
      let canvas: any
      try {
        const c = new OffscreenCanvas(0, 0)
        const context = c.getContext('2d', contextSettings)
        if (context?.measureText) {
          CanvasTextMetrics.__canvas = c
          return c
        }
        canvas = TextDOMAdapter.get().createCanvas()
      } catch (_cx) {
        canvas = TextDOMAdapter.get().createCanvas()
      }
      canvas.width = canvas.height = 10
      CanvasTextMetrics.__canvas = canvas
    }
    return CanvasTextMetrics.__canvas
  }

  static get _context(): any {
    if (!CanvasTextMetrics.__context) {
      CanvasTextMetrics.__context = CanvasTextMetrics._canvas.getContext('2d', contextSettings)
    }
    return CanvasTextMetrics.__context
  }
}
