/*
 * Ported from pixi.js 8.23.0: lib/color/Color.mjs (the subset Graphics fills, FillGradient stops, text
 * styles and the renderer background use)
 * Copyright (c) 2013-2023 Mathew Groves, Chad Engler — MIT License
 *
 * String and object parsing follows colord 2.12.0 (MIT, Copyright (c) 2020 Vlad Shilov), the parser
 * pixi.js uses: hex (#rgb, #rgba, #rrggbb, #rrggbbaa, also "0x"/bare hex via Color.HEX_PATTERN),
 * rgb()/rgba() functional notation (comma or space syntax, numbers or percentages), {r,g,b[,a]} objects
 * (0..255 like colord) and the CSS names 'black', 'white' and 'transparent'. Not ported (no live
 * caller): other CSS color names, hsl()/hsla(), hsv/hsl objects; they throw like an invalid pixi.js color.
 *
 * Components are kept in a Float32Array exactly like pixi.js, so toNumber() / toHexa() reproduce pixi.js'
 * integer rounding (`r * 255 << 16` on float32 components) and `alpha` is the float32 value. Setting a
 * value equal to the current source skips re-parsing and the source is stored as a copy, as in pixi.js.
 */

export type ColorSource = number | string | number[] | Float32Array | Uint8Array | Uint8ClampedArray |
  { r: number, g: number, b: number, a?: number } | Color

// colord 2.12.0 rgb()/rgba() matchers (comma syntax and space syntax)
const RGB_COMMA = /^rgba?\(\s*([+-]?(?:\d*\.\d+|\d+)(?:e[+-]?\d+)?)(%)?\s*,\s*([+-]?(?:\d*\.\d+|\d+)(?:e[+-]?\d+)?)(%)?\s*,\s*([+-]?(?:\d*\.\d+|\d+)(?:e[+-]?\d+)?)(%)?\s*(?:,\s*([+-]?(?:\d*\.\d+|\d+)(?:e[+-]?\d+)?)(%)?\s*)?\)$/i
const RGB_SPACE = /^rgba?\(\s*([+-]?(?:\d*\.\d+|\d+)(?:e[+-]?\d+)?)(%)?\s+([+-]?(?:\d*\.\d+|\d+)(?:e[+-]?\d+)?)(%)?\s+([+-]?(?:\d*\.\d+|\d+)(?:e[+-]?\d+)?)(%)?\s*(?:\/\s*([+-]?(?:\d*\.\d+|\d+)(?:e[+-]?\d+)?)(%)?\s*)?\)$/i
const HEX = /^#([0-9a-f]{3,8})$/i
// colord names plugin, the entries live code can reach
const NAMES: Record<string, string> = { black: '#000000', white: '#ffffff' }

const clamp = (value: number, min = 0, max = 1) => value > max ? max : value > min ? value : min
const isPresent = (value: any) => typeof value === 'string' ? value.length > 0 : typeof value === 'number'
const hexDigit = (s: string, i: number) => {
  const code = s.charCodeAt(i)
  return (code & 15) + 9 * (code >> 6)
}
const hexByte = (s: string, i: number) => hexDigit(s, i) << 4 | hexDigit(s, i + 1)
const clampRgba = (c: { r: number, g: number, b: number, a: number }) =>
  ({ r: clamp(c.r, 0, 255), g: clamp(c.g, 0, 255), b: clamp(c.b, 0, 255), a: clamp(c.a) })

/** colord string parsers (hex, rgb, names) on a trimmed string; null when invalid. */
function parseString(input: string): { r: number, g: number, b: number, a: number } | null {
  if (HEX.test(input)) {
    const length = input.length
    if (length <= 5) {
      return {
        r: 17 * hexDigit(input, 1), g: 17 * hexDigit(input, 2), b: 17 * hexDigit(input, 3),
        a: length === 5 ? 17 * hexDigit(input, 4) / 255 : 1,
      }
    }
    if (length === 7 || length === 9) {
      return {
        r: hexByte(input, 1), g: hexByte(input, 3), b: hexByte(input, 5),
        a: length === 9 ? hexByte(input, 7) / 255 : 1,
      }
    }
    return null
  }
  const match = RGB_COMMA.exec(input) || RGB_SPACE.exec(input)
  if (match) {
    if (match[2] !== match[4] || match[4] !== match[6]) return null
    return clampRgba({
      r: Number(match[1]) / (match[2] ? 100 / 255 : 1),
      g: Number(match[3]) / (match[4] ? 100 / 255 : 1),
      b: Number(match[5]) / (match[6] ? 100 / 255 : 1),
      a: match[7] === undefined ? 1 : Number(match[7]) / (match[8] ? 100 : 1),
    })
  }
  const name = input.toLowerCase()
  if (name === 'transparent') return { r: 0, g: 0, b: 0, a: 0 }
  const hex = NAMES[name]
  return hex ? parseString(hex) : null
}

/** colord(value).rgba when valid, else null. */
function parseColord(value: any): { r: number, g: number, b: number, a: number } | null {
  if (typeof value === 'string') return parseString(value.trim())
  if (value && typeof value === 'object') {
    const { r, g, b, a = 1 } = value
    if (!isPresent(r) || !isPresent(g) || !isPresent(b)) return null
    return clampRgba({ r: Number(r), g: Number(g), b: Number(b), a: Number(a) })
  }
  return null
}

export class Color {
  static shared: Color
  static _temp: Color
  static HEX_PATTERN = /^(#|0x)?(([a-f0-9]{3}){1,2}([a-f0-9]{2})?)$/i

  _value: any
  _components: Float32Array
  _int: number
  _arrayRgba: number[] | undefined
  _arrayRgb: number[] | undefined

  constructor(value: ColorSource = 0xffffff) {
    this._value = null
    this._components = new Float32Array(4)
    this._components.fill(1)
    this._int = 0xffffff
    this.value = value
  }

  get red(): number { return this._components[0] }
  get green(): number { return this._components[1] }
  get blue(): number { return this._components[2] }
  get alpha(): number { return this._components[3] }

  setValue(value: ColorSource): this {
    this.value = value
    return this
  }

  set value(value: any) {
    if (value instanceof Color) {
      this._value = this._cloneSource(value._value)
      this._int = value._int
      this._components.set(value._components)
    } else if (value === null) {
      throw new Error('Cannot set Color#value to null')
    } else if (this._value === null || !this._isSourceEqual(this._value, value)) {
      this._value = this._cloneSource(value)
      this._normalize(this._value)
    }
  }

  get value(): any { return this._value }

  _cloneSource(value: any): any {
    if (typeof value === 'string' || typeof value === 'number' || value instanceof Number || value === null) return value
    if (Array.isArray(value) || ArrayBuffer.isView(value)) return (value as any).slice(0)
    if (typeof value === 'object' && value !== null) return { ...value }
    return value
  }

  _isSourceEqual(value1: any, value2: any): boolean {
    const type1 = typeof value1
    const type2 = typeof value2
    if (type1 !== type2) return false
    if (type1 === 'number' || type1 === 'string' || value1 instanceof Number) return value1 === value2
    if (Array.isArray(value1) && Array.isArray(value2) || ArrayBuffer.isView(value1) && ArrayBuffer.isView(value2)) {
      const list1 = value1 as any
      if (list1.length !== (value2 as any).length) return false
      return list1.every((v: number, i: number) => v === value2[i])
    }
    if (value1 !== null && value2 !== null) {
      const keys1 = Object.keys(value1)
      const keys2 = Object.keys(value2)
      if (keys1.length !== keys2.length) return false
      return keys1.every((key) => value1[key] === value2[key])
    }
    return value1 === value2
  }

  /** Normalized [r, g, b, a] (0..1); reuses an internal array when `out` is omitted. */
  toArray<T extends number[] | Float32Array>(out?: T): T {
    if (!this._arrayRgba) this._arrayRgba = []
    out || (out = this._arrayRgba as T)
    const [r, g, b, a] = this._components
    out[0] = r
    out[1] = g
    out[2] = b
    out[3] = a
    return out
  }

  toUint8RgbArray(out?: number[]): number[] {
    const [r, g, b] = this._components
    if (!this._arrayRgb) this._arrayRgb = []
    out || (out = this._arrayRgb)
    out[0] = Math.round(r * 255)
    out[1] = Math.round(g * 255)
    out[2] = Math.round(b * 255)
    return out
  }

  toRgbaString(): string {
    const [r, g, b] = this.toUint8RgbArray()
    return `rgba(${r},${g},${b},${this.alpha})`
  }

  toNumber(): number { return this._int }

  toHex(): string {
    const hexString = this._int.toString(16)
    return `#${'000000'.substring(0, 6 - hexString.length) + hexString}`
  }

  toHexa(): string {
    const alphaValue = Math.round(this._components[3] * 255)
    const alphaString = alphaValue.toString(16)
    return this.toHex() + '00'.substring(0, 2 - alphaString.length) + alphaString
  }

  setAlpha(alpha: number): this {
    this._components[3] = this._clamp(alpha) as number
    this._value = null
    return this
  }

  _normalize(value: any) {
    let r: number
    let g: number
    let b: number
    let a: number
    if ((typeof value === 'number' || value instanceof Number) && (value as number) >= 0 && (value as number) <= 0xffffff) {
      const int = value as number
      r = (int >> 16 & 255) / 255
      g = (int >> 8 & 255) / 255
      b = (int & 255) / 255
      a = 1
    } else if ((Array.isArray(value) || value instanceof Float32Array) && value.length >= 3 && value.length <= 4) {
      value = this._clamp(value)
      ;[r, g, b, a = 1] = value
    } else if ((value instanceof Uint8Array || value instanceof Uint8ClampedArray) && value.length >= 3 && value.length <= 4) {
      value = this._clamp(value, 0, 255)
      ;[r, g, b, a = 255] = value
      r /= 255
      g /= 255
      b /= 255
      a /= 255
    } else if (typeof value === 'string' || typeof value === 'object') {
      if (typeof value === 'string') {
        const match = Color.HEX_PATTERN.exec(value)
        if (match) value = `#${match[2]}`
      }
      const color = parseColord(value)
      if (color) {
        ({ r, g, b, a } = color)
        r /= 255
        g /= 255
        b /= 255
      }
    }
    if (r !== undefined) {
      this._components[0] = r
      this._components[1] = g
      this._components[2] = b
      this._components[3] = a
      this._refreshInt()
    } else {
      throw new Error(`Unable to convert color ${value}`)
    }
  }

  _refreshInt() {
    this._clamp(this._components)
    const [r, g, b] = this._components
    this._int = (r * 255 << 16) + (g * 255 << 8) + (b * 255 | 0)
  }

  _clamp(value: any, min = 0, max = 1): any {
    if (typeof value === 'number') return Math.min(Math.max(value, min), max)
    value.forEach((v: number, i: number) => {
      value[i] = Math.min(Math.max(v, min), max)
    })
    return value
  }

  static isColorLike(value: any): boolean {
    if (value === null || value === undefined) return false
    return typeof value === 'number' || typeof value === 'string' || value instanceof Number ||
      value instanceof Color || Array.isArray(value) || value instanceof Uint8Array ||
      value instanceof Uint8ClampedArray || value instanceof Float32Array ||
      value.r !== undefined && value.g !== undefined && value.b !== undefined ||
      value.h !== undefined && value.s !== undefined && value.l !== undefined ||
      value.h !== undefined && value.s !== undefined && value.v !== undefined
  }
}

Color.shared = new Color()
Color._temp = new Color()
