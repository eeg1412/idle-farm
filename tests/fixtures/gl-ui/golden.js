// Golden data codec for the gl-ui tests. The JSON files next to this module hold pixi.js 8.23.0 outputs
// recorded by an out-of-repo generator (see README.md); the tests compare gl-ui against them.
// Plain JSON loses -0, NaN, ±Infinity, undefined and typed arrays, all of which the strict deep-equal
// comparisons distinguish, so those values are stored as tagged objects { "$": tag }. Finite numbers are
// written by JSON.stringify (shortest round-trip form), so every double parses back bit-identical.
import { readFileSync } from 'node:fs'

const TYPED = ['Float32Array', 'Float64Array', 'Uint8Array', 'Uint8ClampedArray', 'Uint16Array', 'Uint32Array',
  'Int8Array', 'Int16Array', 'Int32Array']

/** Converts one value to its JSON-safe tagged form; throws on values the codec cannot restore exactly. */
export function encodeValue(value, path = 'value') {
  if (value === undefined) return { $: 'undefined' }
  if (value === null || typeof value === 'string' || typeof value === 'boolean') return value
  if (typeof value === 'number') {
    if (Object.is(value, -0)) return { $: '-0' }
    if (Number.isNaN(value)) return { $: 'NaN' }
    if (value === Infinity) return { $: 'Infinity' }
    if (value === -Infinity) return { $: '-Infinity' }
    return value
  }
  if (ArrayBuffer.isView(value)) {
    const type = value.constructor.name
    if (!TYPED.includes(type)) throw new Error(`${path}: unsupported view ${type}`)
    return { $: type, v: Array.from(value, (x, i) => encodeValue(x, `${path}[${i}]`)) }
  }
  if (Array.isArray(value)) {
    const out = []
    for (let i = 0; i < value.length; i++) {
      if (!(i in value)) throw new Error(`${path}: sparse array`)
      out.push(encodeValue(value[i], `${path}[${i}]`))
    }
    return out
  }
  if (typeof value === 'object' && Object.getPrototypeOf(value) === Object.prototype) {
    if ('$' in value) throw new Error(`${path}: key "$" is reserved for tags`)
    const out = {}
    for (const key of Object.keys(value)) out[key] = encodeValue(value[key], `${path}.${key}`)
    return out
  }
  throw new Error(`${path}: cannot store ${typeof value} ${value?.constructor?.name ?? ''}`)
}

function decodeValue(value) {
  if (Array.isArray(value)) return value.map(decodeValue)
  if (value === null || typeof value !== 'object') return value
  if ('$' in value) {
    switch (value.$) {
      case 'undefined': return undefined
      case '-0': return -0
      case 'NaN': return NaN
      case 'Infinity': return Infinity
      case '-Infinity': return -Infinity
      default:
        if (TYPED.includes(value.$)) return globalThis[value.$].from(value.v.map(decodeValue))
        throw new Error(`unknown golden tag ${value.$}`)
    }
  }
  const out = {}
  for (const key of Object.keys(value)) out[key] = decodeValue(value[key])
  return out
}

/** Serializes already encoded { testName: { key: encodedValue } } to JSON text, one recorded value per line. */
export function stringifyGolden(encoded) {
  const tests = Object.keys(encoded).map((name) => {
    const keys = Object.keys(encoded[name]).map((key) => `  ${JSON.stringify(key)}: ${JSON.stringify(encoded[name][key])}`)
    return keys.length ? `${JSON.stringify(name)}: {\n${keys.join(',\n')}\n}` : `${JSON.stringify(name)}: {}`
  })
  return `{\n${tests.join(',\n')}\n}\n`
}

/** Run-length form of a '0'/'1' string (hit grids): '0001' -> '0x3,1x1'. */
export function packBits(bits) {
  if (!/^[01]*$/.test(bits)) throw new Error('packBits takes a string of 0 and 1')
  return bits.replace(/0+|1+/g, (run) => `${run[0]}x${run.length},`).slice(0, -1)
}

/** Inverse of packBits. */
export function unpackBits(packed) {
  return packed ? packed.split(',').map((run) => run[0].repeat(Number(run.slice(2)))).join('') : ''
}

/** Loads `<file>.json` from this directory; returns `(t) => recorded values of test t` (keyed by test name). */
export function loadGolden(file) {
  const data = decodeValue(JSON.parse(readFileSync(new URL(`./${file}.json`, import.meta.url), 'utf8')))
  return (t) => {
    const entry = data[t.name]
    if (!entry) throw new Error(`no golden data for test "${t.name}" in ${file}.json`)
    return entry
  }
}
