// Golden tests: gl-ui text (src/gl-ui/text) against pixi.js 8.23.0. Node has no canvas, so gl-ui gets a
// deterministic fake canvas (fixed glyph-width table) through its DOM adapter; pixi.js got the same fake canvas
// through its DOMAdapter when its side was recorded into tests/fixtures/gl-ui/text.json (see the README there).
// Measurements, wrapping, node sizes, texture frames and the canvas draw calls must match exactly.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import * as GL from '../src/gl-ui/index.ts'
import * as GLText from '../src/gl-ui/text/index.ts'
import { loadGolden } from './fixtures/gl-ui/golden.js'

const golden = loadGolden('text')

// ------------------------------------------------------------------ fake canvas

const combining = (code) => (code >= 0x0900 && code <= 0x0903) || (code >= 0x093a && code <= 0x094f) ||
  (code >= 0x0951 && code <= 0x0957) || code === 0x0962 || code === 0x0963 || code === 0x200d ||
  (code >= 0xfe00 && code <= 0xfe0f) || (code >= 0x0300 && code <= 0x036f)

function glyphEm(code) {
  if (combining(code)) return 0
  if (code === 32) return 0.27
  if (code === 9) return 1.1
  if (code === 0x3000) return 1
  if ((code >= 0x2e80 && code <= 0x9fff) || (code >= 0xff00 && code <= 0xffef) || (code >= 0xac00 && code <= 0xd7af)) return 1
  if (code >= 0x0900 && code <= 0x097f) return 0.58
  if (code >= 0x1f300) return 1.17
  if (code >= 48 && code <= 57) return 0.553
  if (code >= 65 && code <= 90) return 0.641
  if (code >= 97 && code <= 122) return code === 105 || code === 108 ? 0.229 : 0.507
  if (code === 45 || code === 0x2010 || code === 0x2013 || code === 0x2014) return 0.333
  return 0.31
}

function parseFont(font) {
  const size = Number(/(\d+(?:\.\d+)?)px/.exec(font)?.[1] ?? 10)
  const bold = /\b(bold|bolder|[6-9]00)\b/.test(font)
  return { size, bold }
}

class FakeContext2D {
  constructor(canvas, log) {
    this.canvas = canvas
    this._log = log
    this._state = { font: '10px sans-serif' }
  }

  _set(name, value) {
    this._state[name] = value
    this._log.push(['set', this.canvas.id, name, value])
  }

  get font() { return this._state.font }
  set font(v) { this._set('font', v) }
  get textBaseline() { return this._state.textBaseline }
  set textBaseline(v) { this._set('textBaseline', v) }
  get fillStyle() { return this._state.fillStyle }
  set fillStyle(v) { this._set('fillStyle', v) }
  get strokeStyle() { return this._state.strokeStyle }
  set strokeStyle(v) { this._set('strokeStyle', v) }
  get lineWidth() { return this._state.lineWidth }
  set lineWidth(v) { this._set('lineWidth', v) }
  get miterLimit() { return this._state.miterLimit }
  set miterLimit(v) { this._set('miterLimit', v) }
  get lineJoin() { return this._state.lineJoin }
  set lineJoin(v) { this._set('lineJoin', v) }
  get lineCap() { return this._state.lineCap }
  set lineCap(v) { this._set('lineCap', v) }
  get shadowColor() { return this._state.shadowColor }
  set shadowColor(v) { this._set('shadowColor', v) }
  get letterSpacing() { return this._state.letterSpacing }
  set letterSpacing(v) { this._set('letterSpacing', v) }
  get textLetterSpacing() { return this._state.textLetterSpacing }
  set textLetterSpacing(v) { this._set('textLetterSpacing', v) }

  measureText(text) {
    const { size, bold } = parseFont(this._state.font)
    let em = 0
    for (const char of text) em += glyphEm(char.codePointAt(0))
    const width = em * size * (bold ? 1.0625 : 1)
    this._log.push(['measureText', this.canvas.id, text])
    return {
      width,
      actualBoundingBoxLeft: text.startsWith('j') ? size * 0.07 : text.startsWith('W') ? -size * 0.02 : 0,
      actualBoundingBoxRight: width + (text.endsWith('f') ? size * 0.11 : -size * 0.013),
      actualBoundingBoxAscent: size * 0.8125,
      actualBoundingBoxDescent: size * 0.2109,
      fontBoundingBoxAscent: size * 0.9,
      fontBoundingBoxDescent: size * 0.25,
    }
  }

  fillText(text, x, y) { this._log.push(['fillText', this.canvas.id, text, x, y]) }
  strokeText(text, x, y) { this._log.push(['strokeText', this.canvas.id, text, x, y]) }
  resetTransform() { this._log.push(['resetTransform', this.canvas.id]) }
  scale(x, y) { this._log.push(['scale', this.canvas.id, x, y]) }
  clearRect(x, y, w, h) { this._log.push(['clearRect', this.canvas.id, x, y, w, h]) }
  getImageData(_x, _y, w, h) { return { data: new Uint8ClampedArray(Math.max(0, w * h * 4)) } }
}

function fakeAdapter() {
  const log = []
  let ids = 0
  const createCanvas = (width, height) => {
    const canvas = { id: ++ids, width: width ?? 0, height: height ?? 0 }
    let context
    canvas.getContext = () => (context ||= new FakeContext2D(canvas, log))
    return canvas
  }
  return {
    log,
    createCanvas,
    createImage: () => ({}),
    getCanvasRenderingContext2D: () => FakeContext2D,
    getWebGLRenderingContext: () => function WebGLRenderingContext() {},
    getNavigator: () => ({ userAgent: 'node', gpu: null }),
    getBaseUrl: () => 'http://localhost/',
    getFontFaceSet: () => null,
    fetch: () => Promise.reject(new Error('no fetch')),
    parseXML: () => null,
  }
}

const glAdapter = fakeAdapter()
GLText.TextDOMAdapter.set(glAdapter)

const libs = {
  gl: { ...GL, ...GLText, adapter: glAdapter },
}
/** [recorded pixi.js result, gl-ui result] of the same scenario. */
const both = (t, fn) => [golden(t).pixi, fn(libs.gl)]

// ------------------------------------------------------------------ corpus

const texts = [
  '', ' ', 'A', '庄园', '仓库已满，请先出售或升级仓库。',
  '订单中心：急单 2 小时内交付，报酬 ×1.5（含加急费）',
  'The quick brown fox jumps over the lazy dog',
  'Well-known state-of-the-art anti-aliasing — really',
  'jiffy staff off', 'Wolf', 'supercalifragilisticexpialidocious',
  'हिन्दी में खेती करें और फ़सल बेचें', 'क्षेत्र विस्तार पूर्ण', 'नमस्ते दुनिया',
  'line one\nline two\r\nline three\rfour', '  leading and trailing  ', 'multi   space\tand\ttab',
  'ideographic　space　here', '混合 mixed テキスト text 텍스트', '12,345,678 / 99%', '👩‍🌾 farmer 🧑🏽‍💻',
  'a\n\nb', '\n', 'end with newline\n', 'ＡＢＣ全角ｘｙｚ', '「研究」の結果、新しい配方を解锁しました！',
]

const styleOptions = []
for (const fontSize of [12, 15.5, 17, 26]) {
  for (const wrap of [false, true]) {
    for (const breakWords of wrap ? [false, true] : [false]) {
      for (const wordWrapWidth of wrap ? [8, 40, 97.5, 250] : [100]) {
        styleOptions.push({
          fontFamily: 'system-ui, "Noto Sans SC", Hiragino Sans, sans-serif', fontSize, fontWeight: fontSize > 16 ? '800' : '600',
          fill: 0x172f1b, align: ['left', 'center', 'right'][styleOptions.length % 3], wordWrap: wrap, breakWords, wordWrapWidth,
          lineHeight: styleOptions.length % 4 === 0 ? 0 : Math.ceil(fontSize * 1.36),
        })
      }
    }
  }
}
styleOptions.push(
  { fontSize: 14, whiteSpace: 'normal', wordWrap: true, wordWrapWidth: 60, breakWords: true },
  { fontSize: 14, whiteSpace: 'pre-line', wordWrap: true, wordWrapWidth: 60 },
  { fontSize: 14, whiteSpace: 'pre', wordWrap: true, wordWrapWidth: 60, leading: 3 },
  { fontSize: 16, letterSpacing: 1.5, wordWrap: true, wordWrapWidth: 120, breakWords: true },
  { fontSize: 17, fontWeight: '800', fill: 0xfff8da, stroke: { color: 0x284331, width: 4, join: 'round' } },
  { fontSize: 12, fontWeight: '900', stroke: { color: 0xffffff, width: 3, join: 'round' }, wordWrap: true, wordWrapWidth: 50 },
  { fontSize: 20, padding: 3, stroke: 0x112233, align: 'center', wordWrap: true, wordWrapWidth: 90 },
  { fontSize: '18px', fontStyle: 'Italic', fontVariant: 'small-caps', fontFamily: ['Arial', 'serif'] },
  { fontSize: 15, wordWrap: true, breakWords: true, wordWrapWidth: 70, align: 'justify' },
  { fontSize: 13, wordWrap: true, wordWrapWidth: 4 },
)

const metricsOf = (m) => ({
  text: m.text, width: m.width, height: m.height, lines: m.lines, lineWidths: m.lineWidths, lineHeight: m.lineHeight,
  maxLineWidth: m.maxLineWidth, fontProperties: { ...m.fontProperties },
})

// ------------------------------------------------------------------ tests

test('CanvasTextMetrics.measureText matches pixi.js (width, height, lines, lineWidths, fontProperties)', (t) => {
  const [pixi, gl] = both(t, (lib) => {
    const out = []
    for (const options of styleOptions) {
      const style = new lib.TextStyle(options)
      for (const text of texts) {
        out.push(metricsOf(lib.CanvasTextMetrics.measureText(text, style)))
        out.push(metricsOf(lib.CanvasTextMetrics.measureText(text, style, undefined, !style.wordWrap)))
      }
      out.push(metricsOf(lib.CanvasTextMetrics.measureText(undefined, style)))
    }
    return out
  })
  assert.equal(gl.length, pixi.length)
  for (let i = 0; i < pixi.length; i++) assert.deepEqual(gl[i], pixi[i], `case ${i}: ${JSON.stringify(pixi[i].text)}`)
})

test('wordWrap, breakWords, measureFont and grapheme splitting match pixi.js', (t) => {
  const [pixi, gl] = both(t, (lib) => {
    const M = lib.CanvasTextMetrics
    const out = []
    for (const options of styleOptions) {
      const style = new lib.TextStyle({ ...options, wordWrap: true })
      out.push(style._fontString, M.measureFont(style._fontString))
      for (const text of texts) out.push(M._wordWrap(text, style))
    }
    for (const text of texts) out.push(M.graphemeSegmenter(text), M.wordWrapSplit(text), M.isBreakingSpace(text[0]))
    out.push(M.canBreakWords('x', true), M.canBreakChars('a', 'b', 'ab', 0, false), M.experimentalLetterSpacingSupported)
    return out
  })
  assert.deepEqual(gl, pixi)
})

test('measurement calls on the canvas context match pixi.js', (t) => {
  // gl-ui caches by style contents (pixi.js by style instance), so forget what earlier tests measured.
  const [pixi, gl] = both(t, (lib) => {
    lib.CanvasTextMetrics._measurementCache.clear()
    const log = lib.adapter.log
    log.length = 0
    for (const options of styleOptions.slice(-10)) {
      const style = new lib.TextStyle(options)
      for (const text of texts.slice(0, 12)) lib.CanvasTextMetrics.measureText(text, style)
    }
    return log.map(([op, , ...args]) => [op, ...args])
  })
  assert.deepEqual(gl, pixi)
})

test('TextStyle setters, ticks, keys, fill/stroke conversion and events match pixi.js', (t) => {
  const [pixi, gl] = both(t, (lib) => {
    const out = []
    const style = new lib.TextStyle({ fontSize: 16, fill: 0x172f1b, fontWeight: '600', wordWrap: true, wordWrapWidth: 120 })
    let updates = 0
    style.on('update', () => updates++)
    const snap = () => {
      const fill = style._fill && { ...style._fill, texture: style._fill.texture === lib.Texture.WHITE }
      const stroke = style._stroke && { ...style._stroke, texture: style._stroke.texture === lib.Texture.WHITE }
      out.push([style._tick, updates, style._fontString, fill, stroke, style.fontSize, style.lineHeight, style.align,
        style.wordWrap, style.breakWords, style.wordWrapWidth, style.fontStyle, style.padding, style._getFinalPadding()])
    }
    snap()
    style.fontSize = 16; snap()
    style.fontSize = 18; snap()
    style.fontSize = '20px'; snap()
    style.lineHeight = Math.ceil(20 * 1.36); snap()
    style.fill = 0x172f1b; snap()
    style.fill = 0xa03221; snap()
    style.fill = 0; snap()
    style.fill = 'black'; snap()
    style.fill = '#abc'; snap()
    style.fill = '#11223380'; snap()
    style.fill = 'rgba(10, 20, 30, 0.5)'; snap()
    style.fill = { color: 0x336699, alpha: 0.25 }; snap()
    style.fill.alpha = 0.5; snap()
    style.stroke = { color: 0xffffff, width: 3, join: 'round' }; snap()
    style.stroke.width = 4; snap()
    style.stroke = 0x112233; snap()
    style.stroke = null; snap()
    style.fontStyle = 'ITALIC'; snap()
    style.fontFamily = 'A, "B C", sans-serif'; snap()
    style.align = 'center'; style.align = 'center'; snap()
    style.breakWords = true; style.wordWrap = false; style.wordWrapWidth = 77; snap()
    style.padding = 2; style.leading = 1; style.letterSpacing = 0.5; style.whiteSpace = 'normal'; snap()
    style.assign({ fontSize: 9, fontWeight: '900' }); snap()
    const clone = style.clone()
    out.push(clone._fontString, clone._tick, clone.fill === style.fill, clone.wordWrapWidth)
    style.reset(); snap()
    out.push(new lib.TextStyle(style)._fontString)
    out.push(new lib.TextStyle()._fontString, String(new lib.TextStyle()._tick))
    return out
  })
  assert.deepEqual(gl, pixi)
})

function boundsOf(b) { return [b.minX, b.minY, b.maxX, b.maxY] }

test('Text node sizes, bounds, anchor and synchronous re-measure after style edits match pixi.js', (t) => {
  const [pixi, gl] = both(t, (lib) => {
    const out = []
    const root = new lib.Container()
    for (const options of styleOptions.slice(0, 40)) {
      for (const text of [texts[4], texts[6], texts[11], texts[14], '']) {
        const label = new lib.Text({ text, style: { ...options } })
        root.addChild(label)
        out.push([label.width, label.height, boundsOf(label.bounds), label.text, label.resolution, label.styleKey.split(':')[0]])
        label.anchor.set(0.5)
        out.push([label.width, boundsOf(label.bounds), boundsOf(label.getLocalBounds())])
        label.style.fontSize = Math.max(4, label.style.fontSize * 0.9)
        label.style.lineHeight = Math.ceil(label.style.fontSize * 1.36)
        out.push([label.width, label.height, boundsOf(label.getBounds())])
        label.style.wordWrapWidth = 33
        label.style.breakWords = true
        label.style.wordWrap = true
        out.push([label.width, label.height])
        label.text = text + '更多'
        out.push([label.width, label.height])
        label.scale.set(0.5, -2)
        label.position.set(10, 20)
        out.push([label.width, label.height, boundsOf(label.getBounds())])
        label.width = 50
        out.push([label.scale.x, label.scale.y, label.width])
        label.setSize(40, 12)
        out.push([label.scale.x, label.scale.y, label.getSize()])
        label.anchor.set(0, 0.5)
        for (let x = -40; x <= 40; x += 7.5) {
          for (let y = -20; y <= 20; y += 5) out.push(label.containsPoint({ x, y }))
        }
      }
    }
    out.push(boundsOf(root.getLocalBounds()), root.width, root.height)
    // fitTextWidth from canvas-ui: shrink a label in place, reading width after every style edit.
    const label = new lib.Text({ text: 'Production queue is full for today', style: { fontSize: 16, fontWeight: '600', wordWrap: false } })
    const minimum = 16 * 0.25
    for (let step = 0; step < 4 && label.width > 120 && label.style.fontSize > minimum; step += 1) {
      label.style.fontSize = Math.max(minimum, label.style.fontSize * 120 / label.width)
      label.style.lineHeight = Math.ceil(label.style.fontSize * 1.36)
      out.push([label.style.fontSize, label.width, label.height])
    }
    // shared style object and replacement
    const style = new lib.TextStyle({ fontSize: 14 })
    const a = new lib.Text({ text: 'shared', style })
    const b = new lib.Text({ text: 'shared too', style, anchor: 1, resolution: 3, roundPixels: true })
    out.push([a.width, b.width, b.resolution, b.roundPixels, boundsOf(b.bounds)])
    style.fontSize = 28
    out.push([a.width, b.width, a.style === b.style])
    b.style = { fontSize: 9 }
    style.fontSize = 30
    out.push([a.width, b.width, a.style === b.style])
    out.push([new lib.Text('legacy', { fontSize: 11 }).width, new lib.Text({ text: 12345 }).text, new lib.Text().text])
    const sized = new lib.Text({ text: 'sized', width: 100, height: 40 })
    out.push([sized.scale.x, sized.scale.y, sized.label])
    a.destroy({ style: true })
    out.push([a.destroyed, style.listenerCount ? style.listenerCount('update') : style.listeners('update').length])
    return out
  })
  assert.equal(gl.length, pixi.length)
  for (let i = 0; i < pixi.length; i++) assert.deepEqual(gl[i], pixi[i], `entry ${i}`)
})

test('canvas draw calls (stroke before fill, padding, alignment, resolution) match pixi.js', (t) => {
  const [pixi, gl] = both(t, (lib) => {
    const log = lib.adapter.log
    const out = []
    for (const resolution of [1, 1.5, 2]) {
      for (const options of styleOptions) {
        const style = new lib.TextStyle(options)
        for (const text of [texts[2], texts[5], texts[11], texts[14], texts[16], '']) {
          log.length = 0
          const { canvasAndContext, frame } = lib.CanvasTextGenerator.getCanvasAndContext({ text, style, resolution })
          const drawn = log.filter(([op]) => op !== 'measureText').map(([op, , ...args]) => [op, ...args])
          out.push([frame.x, frame.y, frame.width, frame.height, canvasAndContext.canvas.width, canvasAndContext.canvas.height], drawn)
          lib.CanvasTextGenerator.returnCanvasAndContext(canvasAndContext)
        }
      }
    }
    return out
  })
  assert.equal(gl.length, pixi.length)
  for (let i = 0; i < pixi.length; i++) assert.deepEqual(gl[i], pixi[i], `entry ${i}`)
})

// gl-ui canvasText, compared with the recorded pixi.js CanvasTextPipe + CanvasTextSystem (GL flavor) on a stub
// renderer (uid 77; add() = pipe.addRenderable then didViewUpdate = false, as collectRenderablesSimple does;
// setResolution() = renderer.resolution + pipe.resolutionChange(); refCount() = getReferenceCount).
function glTextRenderer(resolution) {
  const added = []
  const system = GLText.canvasText
  system.resolution = resolution
  const collector = { add: (element) => added.push(element) }
  return {
    added,
    add: (text) => system.addRenderable(text, collector),
    setResolution: (value) => { system.resolution = value },
    contextChange: () => system.contextChange(),
    refCount: (key) => system.getReferenceCount(key),
  }
}

test('text textures (frame, uvs, source size, quad bounds, reference counts) match pixi.js', (t) => {
  const run = (lib, renderer) => {
    const out = []
    const element = () => {
      const e = renderer.added[renderer.added.length - 1]
      const t = e.texture
      return [boundsOf(e.bounds), [t.frame.x, t.frame.y, t.frame.width, t.frame.height], { ...t.uvs },
        [t.source.pixelWidth, t.source.pixelHeight, t.source.width, t.source.height, t.source.resolution, t.source.alphaMode,
          t.source.scaleMode, t.source.autoGenerateMipmaps], [t.orig.width, t.orig.height], e.roundPixels, e.color >>> 0]
    }
    const style = new lib.TextStyle({ fontSize: 17, fontWeight: '800', fill: 0xfff8da, stroke: { color: 0x284331, width: 4, join: 'round' }, padding: 2 })
    const a = new lib.Text({ text: '收获 +12', style })
    const b = new lib.Text({ text: '收获 +12', style, anchor: { x: 0, y: 0.5 } })
    const c = new lib.Text({ text: 'हिन्दी में खेती', style: { fontSize: 15, wordWrap: true, wordWrapWidth: 40, breakWords: true }, resolution: 1.5 })
    for (const t of [a, b, c]) { renderer.add(t); out.push(element(), t.resolution, t.styleKey.split(':').pop(), renderer.refCount(t.styleKey)) }
    renderer.add(a); out.push(element(), renderer.refCount(a.styleKey))
    const oldKey = a.styleKey
    a.text = '收获 +13'
    renderer.add(a); out.push(element(), renderer.refCount(oldKey), renderer.refCount(a.styleKey))
    b.anchor.set(1)
    renderer.add(b); out.push(element(), renderer.refCount(b.styleKey))
    a.alpha = 0.5
    renderer.add(a); out.push(element())
    style.fontSize = 22
    renderer.add(a); renderer.add(b); out.push(element(), renderer.refCount(a.styleKey), renderer.refCount(oldKey))
    renderer.setResolution(1.25)
    for (const t of [a, b, c]) { renderer.add(t); out.push(element(), t.resolution, renderer.refCount(t.styleKey)) }
    const key = b.styleKey
    b.destroy()
    out.push(renderer.refCount(key))
    renderer.contextChange()
    out.push(renderer.refCount(a.styleKey), renderer.refCount(c.styleKey))
    renderer.add(a); out.push(element(), renderer.refCount(a.styleKey))
    const lastKey = a.styleKey
    a.destroy(); c.destroy()
    out.push(renderer.refCount(lastKey))
    return out
  }
  const pixi = golden(t).pixi
  const gl = run(libs.gl, glTextRenderer(2))
  assert.equal(gl.length, pixi.length)
  for (let i = 0; i < pixi.length; i++) assert.deepEqual(gl[i], pixi[i], `entry ${i}`)
})

test('gl-ui keeps the drawn canvas until three.js uploads it, then returns it to the pool', () => {
  const renderer = glTextRenderer(2)
  const label = new GLText.Text({ text: 'upload me', style: { fontSize: 14 } })
  renderer.add(label)
  const element = renderer.added[renderer.added.length - 1]
  const source = element.texture.source
  assert.ok(source._canvasAndContext, 'canvas held before the upload')
  const canvas = source.resource
  assert.equal(element.texture.source.getThreeTexture().image, canvas)
  glAdapter.log.length = 0
  source.getThreeTexture().onUpdate(source.getThreeTexture())
  assert.equal(source._canvasAndContext, null, 'canvas released after the upload')
  assert.deepEqual(glAdapter.log.map(([op]) => op), ['resetTransform', 'clearRect'])
  // A changed text reuses the pooled canvas and texture source of the same size.
  label.text = 'upload it'
  renderer.add(label)
  const next = renderer.added[renderer.added.length - 1].texture
  assert.equal(next.source.resource, canvas)
  assert.equal(next.source.getThreeTexture().image, canvas)
  label.destroy()
})

test('styleKey is equal for equal contents only', () => {
  const options = { fontSize: 16, fill: 0x172f1b, fontWeight: '600', wordWrap: true, wordWrapWidth: 120, stroke: { color: 0xffffff, width: 3 } }
  const keyOf = (extra) => new GLText.TextStyle({ ...options, ...extra }).styleKey
  assert.equal(keyOf(), keyOf())
  assert.equal(new GLText.TextStyle(options).clone().styleKey, keyOf())
  const gradient = () => new GL.FillGradient({ colorStops: [{ offset: 0, color: 0xffffff }, { offset: 1, color: 0 }] })
  const shared = gradient()
  const variants = [
    {}, { align: 'center' }, { breakWords: true }, { leading: 1 }, { letterSpacing: 1 }, { lineHeight: 20 }, { padding: 2 },
    { textBaseline: 'top' }, { whiteSpace: 'normal' }, { wordWrap: false }, { wordWrapWidth: 121 }, { fontSize: 16.5 },
    { fontFamily: 'serif' }, { fontStyle: 'italic' }, { fontVariant: 'small-caps' }, { fontWeight: '700' },
    { fill: 0x172f1c }, { fill: { color: 0x172f1b, alpha: 0.5 } }, { fill: shared }, { fill: gradient() },
    { stroke: null }, { stroke: { color: 0xffffff, width: 4 } }, { stroke: { color: 0xfffffe, width: 3 } },
    { stroke: { color: 0xffffff, width: 3, join: 'round' } },
  ]
  assert.equal(new Set(variants.map(keyOf)).size, variants.length)
  assert.equal(keyOf({ fill: shared }), keyOf({ fill: shared }))
  const style = new GLText.TextStyle(options)
  const before = style.styleKey
  style.stroke.width = 5
  assert.notEqual(style.styleKey, before)
  style.stroke.width = 3
  assert.equal(style.styleKey, before)
  GLText.CanvasTextMetrics.clearMetrics()
  assert.equal(style.styleKey, before)
  assert.notEqual(keyOf(), before)
})

test('a rebuilt text takes up the texture of the destroyed one; unused textures are released after the draw', () => {
  const renderer = glTextRenderer(2)
  const system = GLText.canvasText
  system.releaseUnused()
  const make = () => new GLText.Text({ text: 'rebuilt', style: { fontSize: 14, fill: 0x112233 } })
  const drawn = (label) => { renderer.add(label); return renderer.added[renderer.added.length - 1].texture }
  const old = [make(), make()]
  const texture = drawn(old[0])
  assert.equal(drawn(old[1]), texture)
  const key = old[0].styleKey
  assert.equal(renderer.refCount(key), 2)
  for (const label of old) label.destroy()
  assert.equal(renderer.refCount(key), 0)
  assert.deepEqual([...system._unusedKeys], [key])

  glAdapter.log.length = 0
  const next = [make(), make()]
  for (const label of next) assert.equal(drawn(label), texture)
  assert.equal(glAdapter.log.length, 0, 'neither measured nor drawn again')
  assert.equal(renderer.refCount(key), 2)
  assert.equal(system._unusedKeys.size, 0)
  assert.equal(system._unusedPixels, 0)
  system.releaseUnused()
  assert.equal(renderer.refCount(key), 2)

  // Editing one text leaves the texture of the other alone.
  next[0].style.fontSize = 15
  assert.notEqual(drawn(next[0]), texture)
  assert.equal(drawn(next[1]), texture)
  assert.equal(renderer.refCount(key), 1)

  for (const label of next) label.destroy()
  assert.equal(system._unusedKeys.size, 2)
  system.releaseUnused()
  assert.equal(system._unusedKeys.size, 0)
  assert.equal(system._activeTextures[key], undefined)
  assert.ok([...system.texturePool._buckets.values()].some((bucket) => bucket.includes(texture)))

  // A restored context keeps nothing: held textures lost their GPU copy as well.
  const [a, b] = [make(), make()]
  drawn(a); drawn(b)
  a.destroy()
  renderer.contextChange()
  assert.equal(system._activeTextures[key], undefined)
  assert.equal(system._unusedKeys.size, 0)
  b.destroy()
  system.releaseUnused()
})
