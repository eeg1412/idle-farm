/*
 * Ported from pixi.js 8.23.0: lib/scene/text/TextStyle.mjs
 * Copyright (c) 2013-2023 Mathew Groves, Chad Engler — MIT License
 *
 * Every setter bumps `_tick`, drops the cached `styleKey` and emits 'update'; Text listens and
 * re-measures synchronously the next time width / height / bounds are read.
 * Unlike pixi.js (`uid-tick`), `styleKey` identifies the style's contents, so styles built anew with the
 * same values share measurements and textures. Every field that measuring or drawing reads must be part
 * of _contentKey().
 * Differences (no live style uses them): fills and strokes are solid colors only (see fillStyle.ts);
 * `dropShadow` is stored and counted in measurements like pixi.js but not drawn; `tagStyles` is stored
 * but tagged markup is not parsed; `filters` are stored but not applied; `trim` is stored but ignored;
 * the v7 option conversion (strokeThickness, dropShadow booleans, fillGradientStops) is not ported.
 */
import { EventEmitter } from '../core/EventEmitter.ts'
import { Texture, uid } from '../core/Texture.ts'
import { Color } from '../color/Color.ts'
import { defaultFillStyle, defaultStrokeStyle, toFillStyle, toStrokeStyle } from './fillStyle.ts'
import type { TextFillStyle, TextStrokeStyle } from './fillStyle.ts'
import { fontStringFromTextStyle } from './fontStringFromTextStyle.ts'

export type TextStyleAlign = 'left' | 'center' | 'right' | 'justify'
export type TextStyleFontStyle = 'normal' | 'italic' | 'oblique'
export type TextStyleFontVariant = 'normal' | 'small-caps'
export type TextStyleFontWeight = 'normal' | 'bold' | 'bolder' | 'lighter' | '100' | '200' | '300' | '400' | '500' |
  '600' | '700' | '800' | '900'
export type TextStyleWhiteSpace = 'normal' | 'pre' | 'pre-line'
export type TextStyleTextBaseline = 'alphabetic' | 'top' | 'hanging' | 'middle' | 'ideographic' | 'bottom'

export interface TextDropShadow {
  alpha: number
  angle: number
  blur: number
  color: any
  distance: number
}

export interface TextStyleOptions {
  align?: TextStyleAlign
  breakWords?: boolean
  dropShadow?: boolean | Partial<TextDropShadow> | null
  fill?: any
  fontFamily?: string | string[]
  fontSize?: number | string
  fontStyle?: TextStyleFontStyle
  fontVariant?: TextStyleFontVariant
  fontWeight?: TextStyleFontWeight
  leading?: number
  letterSpacing?: number
  lineHeight?: number
  padding?: number
  stroke?: any
  textBaseline?: TextStyleTextBaseline
  trim?: boolean
  whiteSpace?: TextStyleWhiteSpace
  wordWrap?: boolean
  wordWrapWidth?: number
  filters?: any[]
  tagStyles?: Record<string, TextStyleOptions>
  [key: string]: any
}

/** Content key -> styleKey. Numbers are never reused, so clearing the map only costs cache misses. */
const styleKeys = new Map<string, number>()
const MAX_STYLE_KEYS = 4000
let nextStyleKey = 1

/** Styles created or changed from now on get new keys, even with contents seen before. */
export function renewStyleKeys() {
  styleKeys.clear()
}

const objectIds = new WeakMap<object, number>()

/** Objects are told apart by identity. */
function valueKey(value: any): string {
  if (typeof value !== 'object' || value === null) return String(value)
  let id = objectIds.get(value)
  if (id === undefined) objectIds.set(value, id = uid('textStyleObject'))
  return `#${id}`
}

function paintKey(paint: TextFillStyle | null, original: any): string {
  if (!paint) return String(paint)
  const color = `${paint.color},${paint.alpha}`
  if (paint.texture === Texture.WHITE && !paint.fill && !isGradientOrPattern(original)) return color
  return `${color},${paint.textureSpace},${valueKey(paint.texture)},${valueKey(paint.fill)},${valueKey(paint.matrix)},${valueKey(original)}`
}

export class TextStyle extends EventEmitter {
  static defaultDropShadow: TextDropShadow = {
    alpha: 1,
    angle: Math.PI / 6,
    blur: 0,
    color: 'black',
    distance: 5,
  }

  static defaultTextStyle: TextStyleOptions = {
    align: 'left',
    breakWords: false,
    dropShadow: null,
    fill: 'black',
    fontFamily: 'Arial',
    fontSize: 26,
    fontStyle: 'normal',
    fontVariant: 'normal',
    fontWeight: 'normal',
    leading: 0,
    letterSpacing: 0,
    lineHeight: 0,
    padding: 0,
    stroke: null,
    textBaseline: 'alphabetic',
    trim: false,
    whiteSpace: 'pre',
    wordWrap: false,
    wordWrapWidth: 100,
  }

  uid: number
  _tick: number
  _cachedFontString: string | null
  _cachedStyleKey: number | null
  _align: TextStyleAlign
  _breakWords: boolean
  _dropShadow: TextDropShadow | null
  _fontFamily: string | string[]
  _fontSize: number
  _fontStyle: TextStyleFontStyle
  _fontVariant: TextStyleFontVariant
  _fontWeight: TextStyleFontWeight
  _leading: number
  _letterSpacing: number
  _lineHeight: number
  _padding: number
  _filters: readonly any[] | undefined
  _trim: boolean
  _textBaseline: TextStyleTextBaseline
  _whiteSpace: TextStyleWhiteSpace
  _wordWrap: boolean
  _wordWrapWidth: number
  _originalFill: any
  _fill: TextFillStyle | null
  _originalStroke: any
  _stroke: TextStrokeStyle | null
  _tagStyles: Record<string, TextStyleOptions> | undefined
  /** Set only by pixi.js' split text; kept for the generator's branches. */
  _gradientBounds: any
  _gradientOffset: any

  constructor(style: TextStyleOptions | TextStyle = {}) {
    super()
    this.uid = uid('textStyle')
    this._tick = 0
    this._cachedFontString = null
    this._cachedStyleKey = null
    const isTextStyle = style instanceof TextStyle
    const existingStyle = style as TextStyle
    if (isTextStyle) style = existingStyle._toObject()
    const fullStyle = { ...TextStyle.defaultTextStyle, ...style }
    for (const key in fullStyle) {
      (this as any)[key] = fullStyle[key]
    }
    this._tagStyles = (style as TextStyleOptions).tagStyles ?? undefined
    this.update()
    this._tick = 0
  }

  get align(): TextStyleAlign { return this._align }
  set align(value: TextStyleAlign) {
    if (this._align === value) return
    this._align = value
    this.update()
  }

  get breakWords(): boolean { return this._breakWords }
  set breakWords(value: boolean) {
    if (this._breakWords === value) return
    this._breakWords = value
    this.update()
  }

  get dropShadow(): TextDropShadow | null { return this._dropShadow }
  set dropShadow(value: boolean | Partial<TextDropShadow> | null) {
    if (this._dropShadow === value) return
    if (value !== null && typeof value === 'object') {
      this._dropShadow = this._createProxy({ ...TextStyle.defaultDropShadow, ...value })
    } else {
      this._dropShadow = value ? this._createProxy({ ...TextStyle.defaultDropShadow }) : null
    }
    if (this._dropShadow) warnUnsupported('dropShadow')
    this.update()
  }

  get fontFamily(): string | string[] { return this._fontFamily }
  set fontFamily(value: string | string[]) {
    if (this._fontFamily === value) return
    this._fontFamily = value
    this.update()
  }

  get fontSize(): number { return this._fontSize }
  set fontSize(value: number | string) {
    if (this._fontSize === value) return
    if (typeof value === 'string') this._fontSize = parseInt(value, 10)
    else this._fontSize = value
    this.update()
  }

  get fontStyle(): TextStyleFontStyle { return this._fontStyle }
  set fontStyle(value: TextStyleFontStyle) {
    if (this._fontStyle === value) return
    this._fontStyle = value.toLowerCase() as TextStyleFontStyle
    this.update()
  }

  get fontVariant(): TextStyleFontVariant { return this._fontVariant }
  set fontVariant(value: TextStyleFontVariant) {
    if (this._fontVariant === value) return
    this._fontVariant = value
    this.update()
  }

  get fontWeight(): TextStyleFontWeight { return this._fontWeight }
  set fontWeight(value: TextStyleFontWeight) {
    if (this._fontWeight === value) return
    this._fontWeight = value
    this.update()
  }

  get leading(): number { return this._leading }
  set leading(value: number) {
    if (this._leading === value) return
    this._leading = value
    this.update()
  }

  get letterSpacing(): number { return this._letterSpacing }
  set letterSpacing(value: number) {
    if (this._letterSpacing === value) return
    this._letterSpacing = value
    this.update()
  }

  get lineHeight(): number { return this._lineHeight }
  set lineHeight(value: number) {
    if (this._lineHeight === value) return
    this._lineHeight = value
    this.update()
  }

  get padding(): number { return this._padding }
  set padding(value: number) {
    if (this._padding === value) return
    this._padding = value
    this.update()
  }

  get filters(): readonly any[] | undefined { return this._filters }
  set filters(value: any[]) {
    if (this._filters === value) return
    this._filters = Object.freeze(value)
    if (value) warnUnsupported('filters')
    this.update()
  }

  get trim(): boolean { return this._trim }
  set trim(value: boolean) {
    if (this._trim === value) return
    this._trim = value
    if (value) warnUnsupported('trim')
    this.update()
  }

  get textBaseline(): TextStyleTextBaseline { return this._textBaseline }
  set textBaseline(value: TextStyleTextBaseline) {
    if (this._textBaseline === value) return
    this._textBaseline = value
    this.update()
  }

  get whiteSpace(): TextStyleWhiteSpace { return this._whiteSpace }
  set whiteSpace(value: TextStyleWhiteSpace) {
    if (this._whiteSpace === value) return
    this._whiteSpace = value
    this.update()
  }

  get wordWrap(): boolean { return this._wordWrap }
  set wordWrap(value: boolean) {
    if (this._wordWrap === value) return
    this._wordWrap = value
    this.update()
  }

  get wordWrapWidth(): number { return this._wordWrapWidth }
  set wordWrapWidth(value: number) {
    if (this._wordWrapWidth === value) return
    this._wordWrapWidth = value
    this.update()
  }

  /** Color (number / string / ...) or a fill-style object `{ color, alpha }`. */
  get fill(): any { return this._originalFill }
  set fill(value: any) {
    if (value === this._originalFill) return
    this._originalFill = value
    if (this._isFillStyle(value)) {
      this._originalFill = this._createProxy({ ...defaultFillStyle, ...value }, () => {
        this._fill = toFillStyle({ ...this._originalFill }, defaultFillStyle)
      })
    }
    this._fill = toFillStyle(value === 0 ? 'black' : value, defaultFillStyle)
    this.update()
  }

  /** Color or a stroke-style object `{ color, width, join, ... }`. */
  get stroke(): any { return this._originalStroke }
  set stroke(value: any) {
    if (value === this._originalStroke) return
    this._originalStroke = value
    if (this._isFillStyle(value)) {
      this._originalStroke = this._createProxy({ ...defaultStrokeStyle, ...value }, () => {
        this._stroke = toStrokeStyle({ ...this._originalStroke }, defaultStrokeStyle)
      })
    }
    this._stroke = toStrokeStyle(value, defaultStrokeStyle)
    this.update()
  }

  get tagStyles(): Record<string, TextStyleOptions> | undefined { return this._tagStyles }
  set tagStyles(value: Record<string, TextStyleOptions> | undefined) {
    if (this._tagStyles === value) return
    this._tagStyles = value ?? undefined
    if (value) warnUnsupported('tagStyles')
    this.update()
  }

  update() {
    this._tick++
    this._cachedFontString = null
    this._cachedStyleKey = null
    this.emit('update', this)
  }

  /** Resets all properties to the default values. */
  reset() {
    const defaultStyle = TextStyle.defaultTextStyle
    for (const key in defaultStyle) (this as any)[key] = defaultStyle[key]
  }

  /** Assigns options through the public setters. */
  assign(values: TextStyleOptions): this {
    for (const key in values) (this as any)[key] = values[key]
    return this
  }

  /** Equal for styles with equal contents. */
  get styleKey(): number {
    if (this._cachedStyleKey === null) {
      const content = this._contentKey()
      let key = styleKeys.get(content)
      if (key === undefined) {
        if (styleKeys.size >= MAX_STYLE_KEYS) styleKeys.clear()
        key = nextStyleKey++
        styleKeys.set(content, key)
      }
      this._cachedStyleKey = key
    }
    return this._cachedStyleKey
  }

  /** The font string (style, variant, weight, size, family) is the only free-form part, hence last. */
  _contentKey(): string {
    const stroke = this._stroke
    const shadow = this._dropShadow
    return [
      this._align, this._breakWords, this._leading, this._letterSpacing, this._lineHeight, this._getFinalPadding(),
      this._textBaseline, this._trim, this._whiteSpace, this._wordWrap, this._wordWrapWidth,
      paintKey(this._fill, this._originalFill),
      paintKey(stroke, this._originalStroke),
      stroke && `${stroke.width},${stroke.alignment},${stroke.miterLimit},${stroke.cap},${stroke.join},${stroke.pixelLine}`,
      shadow && `${shadow.alpha},${shadow.angle},${shadow.blur},${valueKey(shadow.color)},${shadow.distance}`,
      valueKey(this._filters), valueKey(this._tagStyles), valueKey(this._gradientBounds), valueKey(this._gradientOffset),
      this._fontString,
    ].join('|')
  }

  get _fontString(): string {
    if (this._cachedFontString === null) this._cachedFontString = fontStringFromTextStyle(this)
    return this._cachedFontString
  }

  _toObject(): TextStyleOptions {
    return {
      align: this.align,
      breakWords: this.breakWords,
      dropShadow: this._dropShadow ? { ...this._dropShadow } : null,
      fill: this._fill ? { ...this._fill } : undefined,
      fontFamily: this.fontFamily,
      fontSize: this.fontSize,
      fontStyle: this.fontStyle,
      fontVariant: this.fontVariant,
      fontWeight: this.fontWeight,
      leading: this.leading,
      letterSpacing: this.letterSpacing,
      lineHeight: this.lineHeight,
      padding: this.padding,
      stroke: this._stroke ? { ...this._stroke } : undefined,
      textBaseline: this.textBaseline,
      trim: this.trim,
      whiteSpace: this.whiteSpace,
      wordWrap: this.wordWrap,
      wordWrapWidth: this.wordWrapWidth,
      filters: this._filters ? [...this._filters] : undefined,
      tagStyles: this._tagStyles ? { ...this._tagStyles } : undefined,
    }
  }

  clone(): TextStyle {
    return new TextStyle(this._toObject())
  }

  /** Padding used for the texture (filters' padding is not applied in gl-ui, but counted like pixi.js). */
  _getFinalPadding(): number {
    let filterPadding = 0
    if (this._filters) {
      for (let i = 0; i < this._filters.length; i++) filterPadding += this._filters[i].padding
    }
    return Math.max(this._padding, filterPadding)
  }

  destroy(options: boolean | { texture?: boolean, textureSource?: boolean } = false) {
    this.removeAllListeners()
    const destroyTexture = typeof options === 'boolean' ? options : options?.texture
    if (destroyTexture) {
      const destroyTextureSource = typeof options === 'boolean' ? options : options?.textureSource
      if (this._fill?.texture) this._fill.texture.destroy(destroyTextureSource)
      if (this._originalFill?.texture) this._originalFill.texture.destroy(destroyTextureSource)
      if (this._stroke?.texture) this._stroke.texture.destroy(destroyTextureSource)
      if (this._originalStroke?.texture) this._originalStroke.texture.destroy(destroyTextureSource)
    }
    this._fill = null
    this._stroke = null
    this.dropShadow = null
    this._originalStroke = null
    this._originalFill = null
  }

  _createProxy<T extends object>(value: T, cb?: (property: string | symbol, newValue: any) => void): T {
    return new Proxy(value, {
      set: (target, property, newValue) => {
        if (target[property] === newValue) return true
        target[property] = newValue
        cb?.(property, newValue)
        this.update()
        return true
      },
    })
  }

  _isFillStyle(value: any): boolean {
    return (value ?? null) !== null && !(Color.isColorLike(value) || isGradientOrPattern(value))
  }
}

/** pixi.js excludes FillGradient / FillPattern instances; gl-ui's live in graphics (P2), so duck-type. */
function isGradientOrPattern(value: any): boolean {
  return typeof value === 'object' && value !== null &&
    (typeof value.buildGradient === 'function' || typeof value.setTransform === 'function' && 'texture' in value)
}

const warned = new Set<string>()
function warnUnsupported(name: string) {
  if (warned.has(name)) return
  warned.add(name)
  console.warn(`[gl-ui] TextStyle.${name} is not supported`)
}
