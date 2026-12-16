// Golden tests: drawing calls applied to gl-ui Graphics must give the triangles (vertices, indices, uvs), batch
// ranges and colors, bounds and hit tests that pixi.js 8.23.0 gave for the same calls. The pixi.js side was
// recorded into tests/fixtures/gl-ui/graphics.json (see the README there): its geometry came from the CPU-side
// builder (buildContextBatches into a GpuGraphicsContext), the data its batcher uploads, and its gradient canvas
// from the same fake canvas through DOMAdapter.createCanvas. gl-ui TS sources load through Node's type stripping.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import * as GLCORE from '../src/gl-ui/index.ts'
import * as GLG from '../src/gl-ui/graphics/index.ts'
import { loadGolden, unpackBits } from './fixtures/gl-ui/golden.js'

const GL = { ...GLCORE, ...GLG }
const golden = loadGolden('graphics')

// ---- deterministic canvas for FillGradient (gl-ui document.createElement; pixi.js got it through DOMAdapter)
const canvasLog = []
function fakeCanvas(width = 300, height = 150) {
  const canvas = {
    width, height,
    getContext() {
      return {
        set fillStyle(value) { canvasLog.push(['fillStyle', value.kind]) },
        createLinearGradient(...args) {
          canvasLog.push(['createLinearGradient', ...args])
          return { kind: 'linear', addColorStop(offset, color) { canvasLog.push(['addColorStop', offset, color]) } }
        },
        fillRect(...args) { canvasLog.push(['fillRect', canvas.width, canvas.height, ...args]) },
      }
    },
  }
  return canvas
}
globalThis.document ??= { createElement: () => fakeCanvas() }

function random(seed) {
  let a = seed >>> 0
  return () => {
    a = a + 0x6D2B79F5 >>> 0
    let t = a
    t = Math.imul(t ^ t >>> 15, t | 1)
    t ^= t + Math.imul(t ^ t >>> 7, t | 61)
    return ((t ^ t >>> 14) >>> 0) / 4294967296
  }
}

const TOL = 1e-4
function near(actual, expected, path) {
  if (typeof expected === 'number' && typeof actual === 'number') {
    if (Number.isNaN(expected)) return assert.ok(Number.isNaN(actual), `${path}: expected NaN, got ${actual}`)
    const tolerance = Math.max(TOL, Math.abs(expected) * 1e-6)
    assert.ok(Math.abs(actual - expected) <= tolerance, `${path}: ${actual} vs ${expected}`)
    return
  }
  if (Array.isArray(expected) || ArrayBuffer.isView(expected)) {
    assert.equal(actual.length, expected.length, `${path}: length ${actual.length} vs ${expected.length}`)
    for (let i = 0; i < expected.length; i++) near(actual[i], expected[i], `${path}[${i}]`)
    return
  }
  if (expected && typeof expected === 'object') {
    for (const key of Object.keys(expected)) near(actual[key], expected[key], `${path}.${key}`)
    return
  }
  assert.equal(actual, expected, path)
}

// ---- geometry extraction

// Same shape as the recorded pixi.js geometry: batches as [attributeOffset, attributeSize, indexOffset, indexSize,
// baseColor, alpha, 'white' | 'texture', topology], positions / uvs / indices as recorded typed arrays.
function glGeometry(context) {
  const geometry = context.getGeometry()
  return {
    batches: geometry.batches.map((b) => [b.attributeOffset, b.attributeSize, b.indexOffset, b.indexSize, b.baseColor,
      b.alpha, b.texture === GL.Texture.WHITE ? 'white' : 'texture', b.topology]),
    positions: Array.from(geometry.positions),
    uvs: Array.from(geometry.uvs),
    indices: Array.from(geometry.indices),
  }
}

const boundsOf = (b) => [b.minX, b.minY, b.maxX, b.maxY]

function hitGrid(target, bounds, step) {
  const out = []
  const [minX, minY, maxX, maxY] = bounds
  for (let y = minY - 4; y <= maxY + 4; y += step) {
    for (let x = minX - 4; x <= maxX + 4; x += step) out.push(target.containsPoint({ x, y }) ? 1 : 0)
  }
  return out.join('')
}

/**
 * Runs `draw` on a fresh gl-ui context and compares geometry, bounds and hits with the pixi.js values recorded
 * under golden(t)[name]: { batches, indices, positions, uvs, bounds, hits } where hits is the packBits form of
 * pixi's containsPoint grid over its own bounds.
 */
function compareContext(t, name, draw, { hitStep = 0.75 } = {}) {
  const expected = golden(t)[name]
  assert.ok(expected, `${name}: recorded pixi.js data`)
  const gl = new GL.GraphicsContext()
  draw(GL, gl)
  const actual = glGeometry(gl)
  assert.deepEqual(actual.batches, expected.batches, `${name}: batches`)
  for (const batch of expected.batches) assert.ok(batch[1] > 0 && batch[3] > 0, `${name}: non-empty batch`)
  near(actual.indices, expected.indices, `${name}: indices`)
  near(actual.positions, expected.positions, `${name}: positions`)
  near(actual.uvs, expected.uvs, `${name}: uvs`)
  const pixiBounds = expected.bounds
  near(boundsOf(gl.bounds), pixiBounds, `${name}: bounds`)
  assert.equal(hitGrid(gl, pixiBounds, hitStep), unpackBits(expected.hits), `${name}: containsPoint`)
  return { gl, expected, actual }
}

// ---- scenarios taken from the live callers

function managerBubblePath(g, x, y, width, height, radius = 10) {
  const right = x + width
  const bottom = y + height
  return g.moveTo(x + radius, y).lineTo(right - radius, y).quadraticCurveTo(right, y, right, y + radius)
    .lineTo(right, bottom - radius).quadraticCurveTo(right, bottom, right - radius, bottom)
    .lineTo(x + radius, bottom).quadraticCurveTo(x, bottom, x, bottom - radius)
    .lineTo(x, y + radius).quadraticCurveTo(x, y, x + radius, y).closePath()
}

function onboardingBubble(g, x, y, width, height, tailX) {
  const radius = 12
  const right = x + width
  const bottom = y + height
  const halfBase = 7
  return g.moveTo(x + radius, y).lineTo(right - radius, y).quadraticCurveTo(right, y, right, y + radius)
    .lineTo(right, bottom - radius).quadraticCurveTo(right, bottom, right - radius, bottom)
    .lineTo(tailX + halfBase, bottom).lineTo(tailX + 2, bottom + 11).lineTo(tailX - halfBase, bottom)
    .lineTo(x + radius, bottom).quadraticCurveTo(x, bottom, x, bottom - radius)
    .lineTo(x, y + radius).quadraticCurveTo(x, y, x + radius, y).closePath()
}

const scenarios = {
  'rect fills (number, {color, alpha}, zero size)': (lib, g) => {
    g.rect(0, 0, 320, 200).fill(0x172b20)
    g.rect(10.5, 20.25, 40, 1).fill({ color: 0xe3d0b3, alpha: 0.7 })
    g.rect(5, 5, 0, 10).fill(0xffffff)
    g.rect(0, 0, 300, 10).fill({ color: 0xffffff, alpha: 0.001 })
  },
  'roundRect fills and strokes (radius clamps, default radius)': (lib, g) => {
    g.roundRect(0.5, 0.5, 199, 98, 13).fill(0xfff9ee).stroke({ color: 0xd8bf9a, width: 1 })
    g.roundRect(10, 120, 55, 25, 12).fill(0x297b34).stroke({ color: 0xc8aa7e, width: 1 })
    g.roundRect(0, 160, 40, 10, 50).fill(0xffce45)
    g.roundRect(60, 160, 30, 30).fill(0xa03221)
    g.roundRect(100, 160, 30, 20, 0).fill(0x223524).stroke({ color: 0xffffff, width: 2.2 })
    g.roundRect(-5, -5, 110, 60, 18).stroke({ color: 0x56a940, width: 15 })
  },
  'circles and ellipses': (lib, g) => {
    g.circle(0, 0, 5).fill(0xd85b37).stroke({ color: 0xfff1cf, width: 1.5 })
    g.circle(40, 30, 26).fill({ color: 0xfffbe6, alpha: 1 })
    g.circle(90, 30, 11).fill(0xffce45).stroke({ color: 0xc8aa7e, width: 2 })
    g.circle(120, 30, 0).fill(0xffffff)
    g.ellipse(0, 60, 12, 3).fill({ color: 0x29221c, alpha: 0.12 })
    g.ellipse(50, 60, 30, 9).stroke({ color: 0x111111, width: 3 })
  },
  'many dots then one fill (research paper)': (lib, g) => {
    for (let x = 17; x < 200; x += 34) for (let y = 18; y < 140; y += 34) g.circle(x, y, 0.8)
    g.fill({ color: 0xa58152, alpha: 0.22 })
  },
  'polys (numbers, points, open, triangles)': (lib, g) => {
    g.poly([0, 0, -13, -15, -5, -15, -5, -32, 5, -32, 5, -15, 13, -15]).fill(0xffce45)
      .stroke({ color: 0x172f1b, width: 2, join: 'round' })
    g.poly([{ x: 50, y: 0 }, { x: 60, y: 10 }, { x: 40, y: 10 }]).fill(0x297b34)
    g.poly([100, 0, 110, 20, 120, 0], false).stroke({ color: 0xa03221, width: 3 })
    g.poly([130, 0, 126.2, -6, 133.8, -6]).fill({ color: 0x625d4c, alpha: 0.8 })
  },
  'pixel icon rays and close icon (alignment 0)': (lib, g) => {
    const unit = 24 / 24
    const cx = 30
    const cy = 30
    const outline = [-6, -10, 0, -4, 6, -10, 10, -6, 4, 0, 10, 6, 6, 10, 0, 4, -6, 10, -10, 6, -4, 0, -10, -6]
    g.poly(outline.map((v, i) => (i % 2 ? cy : cx) + v * unit)).fill(0x172f1b)
      .stroke({ color: 0xfffdf7, width: 2.2 * unit, join: 'round', alignment: 0 })
    g.poly(outline.map((v, i) => (i % 2 ? cy : cx) + 40 + v * 1.5)).fill(0x172f1b)
      .stroke({ color: 0x102315, width: 0.7 * 1.5, join: 'round' })
    for (let ray = 0; ray < 9; ray += 1) {
      const angle = ray / 9 * Math.PI * 2
      const spread = Math.PI / 9 * 0.45
      g.poly([100, 30, 100 + Math.cos(angle - spread) * 34, 30 + Math.sin(angle - spread) * 34,
        100 + Math.cos(angle + spread) * 34, 30 + Math.sin(angle + spread) * 34])
    }
    g.fill({ color: 0xffce45, alpha: 0.9 })
  },
  'bubble paths with quadratic corners, fill and stroke': (lib, g) => {
    managerBubblePath(g, 10, 10, 220, 64).fill(0xfff9ee).stroke({ color: 0xc8aa7e, width: 1.25 })
    onboardingBubble(g, 10, 100, 240, 80, 60).fill(0xfff9ee).stroke({ color: 0xc8aa7e, width: 1.25 })
  },
  'progress pie with arc': (lib, g) => {
    const cx = 40
    const cy = 40
    const radius = 14
    const startAngle = -Math.PI / 2
    for (const percent of [1, 13, 50, 77, 99]) {
      g.moveTo(cx, cy).lineTo(cx, cy - radius)
        .arc(cx, cy, radius, startAngle, startAngle + Math.PI * 2 * percent / 100)
        .lineTo(cx, cy).fill(0x297b34)
    }
    g.arc(100, 40, 20, 0, Math.PI, true).fill(0x123456)
  },
  'strokes after strokes, moveTo runs, circle after stroke (research edges)': (lib, g) => {
    g.moveTo(10, 20).lineTo(80, 20).moveTo(40, 0).lineTo(40, 90).moveTo(0, 60).lineTo(120, 60)
    g.stroke({ color: 0x297b34, width: 2.2, alpha: 0.9, cap: 'round' })
    g.circle(40, 90, 2.6).fill(0x297b34)
    g.moveTo(5, 100).lineTo(100, 100).stroke({ color: 0x625d4c, width: 1.35, alpha: 0.32 })
    g.poly([99, 100, 93, 96.2, 93, 103.8]).fill(0x625d4c)
    g.moveTo(10, 120).lineTo(14, 129).lineTo(25, 112).stroke({ color: 0xfffdf7, width: 2, cap: 'round', join: 'round' })
    g.moveTo(30, 130).lineTo(46, 146).moveTo(46, 130).lineTo(30, 146).stroke({ color: 0xffffff, width: 2.5, cap: 'round' })
  },
  'task guide frame (fill+stroke then poly then open path stroke)': (lib, g) => {
    const span = 120
    const height = 40
    g.roundRect(-span / 2, 0, span, height, 6).fill(0xfff4d6).stroke({ color: 0xffce45, width: 2 })
    const arrowX = 10
    g.poly([arrowX - 5, height - 1, arrowX, height + 7, arrowX + 5, height - 1]).fill(0xfff4d6)
    g.moveTo(arrowX - 5, height).lineTo(arrowX, height + 7).lineTo(arrowX + 5, height).stroke({ color: 0xffce45, width: 2 })
  },
  'onboarding shade with a cut hole and ring': (lib, g) => {
    g.rect(0, 0, 390, 700).fill({ color: 0x000000, alpha: 0.55 })
    g.roundRect(40, 120, 200, 80, 16).cut()
    g.roundRect(40, 120, 200, 80, 16).stroke({ color: 0xffce45, width: 3 })
  },
  'cut on fill+stroke and repeated cuts': (lib, g) => {
    g.rect(0, 0, 200, 200).fill(0x223524).stroke({ color: 0xffffff, width: 4 })
    g.circle(60, 60, 20).cut()
    g.rect(120, 120, 30, 30).cut()
    g.circle(300, 60, 40).fill(0x112233)
    g.circle(300, 60, 10).cut()
  },
  'empty, clear and fill without path': (lib, g) => {
    g.fill(0xff0000)
    g.stroke({ color: 0xff0000, width: 3 })
    g.rect(0, 0, 10, 10).fill(0x00ff00)
    g.clear()
    g.rect(5, 5, 20, 20).fill(0x0000ff)
  },
  'string and object colors': (lib, g) => {
    g.rect(0, 0, 10, 10).fill('rgba(0,0,0,0.62)')
    g.rect(10, 0, 10, 10).fill('#ff000080')
    g.rect(20, 0, 10, 10).fill('#abc')
    g.rect(30, 0, 10, 10).fill({ color: 'rgb(10%, 20%, 30%)', alpha: 0.5 })
    g.rect(40, 0, 10, 10).fill('0x336699')
    g.rect(50, 0, 10, 10).fill([0.2, 0.4, 0.6, 0.5])
    g.rect(60, 0, 10, 10).stroke({ color: 'rgba(255 128 0 / 50%)', width: 2 })
  },
}

for (const [name, draw] of Object.entries(scenarios)) {
  test(`geometry, bounds and hits match pixi.js: ${name}`, (t) => {
    compareContext(t, name, draw)
  })
}

test('stroke caps, joins and alignments on random polylines match pixi.js', (t) => {
  const rnd = random(11)
  const caps = ['butt', 'round', 'square']
  const joins = ['miter', 'round', 'bevel']
  const alignments = [0, 0.25, 0.5, 1]
  let count = 0
  for (let round = 0; round < 6; round++) {
    for (const cap of caps) {
      for (const join of joins) {
        for (const alignment of alignments) {
          const n = 3 + Math.floor(rnd() * 6)
          const points = []
          for (let i = 0; i < n; i++) points.push(Math.round(rnd() * 200 * 4) / 4, Math.round(rnd() * 150 * 4) / 4)
          const width = 0.5 + rnd() * 12
          const miterLimit = round % 2 ? 10 : 2
          const closed = round % 3 === 0
          compareContext(t, `polyline ${count++}`, (lib, g) => {
            g.poly(points, closed).stroke({ color: 0x336699, width, cap, join, alignment, miterLimit })
            g.moveTo(points[0], points[1])
            for (let i = 2; i < points.length; i += 2) g.lineTo(points[i] + 3, points[i + 1] - 2)
            g.stroke({ color: 0x993366, width: width / 2, cap, join, alignment })
          }, { hitStep: 3 })
        }
      }
    }
  }
})

test('shape strokes with alignments match pixi.js (rect, roundRect, circle, ellipse)', (t) => {
  for (const alignment of [0, 0.5, 1, 0.3]) {
    compareContext(t, `aligned ${alignment}`, (lib, g) => {
      g.rect(10, 10, 80, 40).stroke({ color: 0x111111, width: 6, alignment })
      g.roundRect(100, 10, 80, 40, 12).stroke({ color: 0x222222, width: 5, alignment, join: 'round' })
      g.circle(40, 100, 25).stroke({ color: 0x333333, width: 4, alignment })
      g.ellipse(140, 100, 35, 15).stroke({ color: 0x444444, width: 3, alignment })
      g.poly([200, 10, 260, 30, 230, 80]).stroke({ color: 0x555555, width: 7, alignment })
      g.poly([200, 120, 230, 170, 260, 120]).stroke({ color: 0x666666, width: 7, alignment, join: 'bevel' })
    }, { hitStep: 1.5 })
  }
})

test('random filled polygons triangulate like pixi.js (earcut 3.2.4)', (t) => {
  const rnd = random(5)
  for (let k = 0; k < 40; k++) {
    const n = 3 + Math.floor(rnd() * 60)
    const points = []
    for (let i = 0; i < n; i++) {
      const angle = i / n * Math.PI * 2
      const r = 20 + rnd() * 80
      points.push(120 + Math.cos(angle) * r, 120 + Math.sin(angle) * r)
    }
    compareContext(t, `polygon ${k}`, (lib, g) => {
      g.poly(points).fill(0x445566)
      if (k % 3 === 0) {
        g.circle(120, 120, 8).cut()
      }
    }, { hitStep: 4 })
  }
})

test('FillGradient (linear, local and global) matches pixi.js: stops, canvas, uvs', (t) => {
  const run = (lib) => {
    canvasLog.length = 0
    const out = []
    const fadeEnd = 0.21
    const gradient = new lib.FillGradient({
      type: 'linear', start: { x: 0, y: 0 }, end: { x: 1, y: 0 }, textureSpace: 'local',
      colorStops: [
        { offset: 0, color: 'rgba(0,0,0,0)' },
        { offset: fadeEnd, color: 'rgba(0,0,0,0.62)' },
        { offset: 1 - fadeEnd, color: 'rgba(0,0,0,0.62)' },
        { offset: 1, color: 'rgba(0,0,0,0)' },
      ],
    })
    out.push(gradient.colorStops.map((s) => [s.offset, s.color]))
    const g = new lib.GraphicsContext()
    g.rect(0, 0, 390, 46).fill(gradient)
    const reverse = new lib.FillGradient({ start: { x: 100, y: 50 }, end: { x: 0, y: 0 }, textureSpace: 'global',
      colorStops: [{ offset: 0, color: 0xff0000 }, { offset: 1, color: '#00ff0080' }] })
    g.circle(50, 25, 20).fill(reverse)
    g.roundRect(0, 60, 200, 30, 8).fill({ fill: gradient, alpha: 0.5 })
    g.moveTo(0, 100).lineTo(200, 140).stroke({ fill: reverse, width: 6 })
    out.push([gradient.transform.a, gradient.transform.b, gradient.transform.c, gradient.transform.d,
      gradient.transform.tx, gradient.transform.ty])
    out.push([reverse.transform.a, reverse.transform.b, reverse.transform.c, reverse.transform.d,
      reverse.transform.tx, reverse.transform.ty])
    out.push(gradient.texture.source.addressMode ?? gradient.texture.source.style.addressMode)
    out.push(gradient.texture.width, gradient.texture.height)
    out.push(canvasLog.slice())
    const geometry = glGeometry(g)
    out.push(geometry.batches.map((b) => b.slice(0, 6)))
    out.push(geometry.positions, geometry.uvs, geometry.indices)
    gradient.destroy()
    reverse.destroy()
    return out
  }
  const expected = golden(t).pixi
  const actual = run(GL)
  assert.ok(expected[6].length >= 10 && expected[7].length === 4, 'gradient canvas calls and batches recorded')
  near(actual, expected, 'gradient')
})

test('Color conversion matches pixi.js (float32 rounding, strings, arrays)', (t) => {
  const inputs = []
  for (let v = 0; v < 256; v++) inputs.push(v, v << 8, v << 16, v * 0x010101)
  inputs.push(0xffffff, 0x123456, '#fff', '#ffff', '#abcdef', '#abcdef80', 'abc', '0xabcdef', 'rgba(0,0,0,0.62)',
    'rgb(255,128,0)', 'rgba(300, -5, 12.5, 2)', 'rgb(10% 20% 30% / 40%)', 'rgba(1,2,3,50%)', [1, 0.5, 0.25],
    [0.1, 0.2, 0.3, 0.4], new Float32Array([0.3, 0.6, 0.9, 1]), new Uint8Array([255, 128, 0, 64]), { r: 10, g: 20, b: 30 },
    { r: 300, g: 20.6, b: 30, a: 0.5 })
  const run = (Color) => inputs.map((value) => {
    const color = new Color(value)
    return [color.toNumber(), color.alpha, color.red, color.green, color.blue, color.toHexa()]
  })
  assert.deepEqual(run(GL.Color), golden(t).pixi)
  // pixiThrows: whether new PIXI.Color(bad) threw, per bad input (all did).
  const bads = ['nope', '#12345', 'rgb(1%, 2, 3)', -1, 0x1000000]
  assert.deepEqual(golden(t).pixiThrows, bads.map(() => true))
  for (const bad of bads) assert.throws(() => new GL.Color(bad))
})

test('Graphics batch elements (color, transform, roundPixels) match pixi.js batches', (t) => {
  const build = (lib) => {
    const stage = new lib.Container()
    const holder = stage.addChild(new lib.Container())
    holder.position.set(12, 7)
    holder.alpha = 0.6
    holder.tint = 0x88aaff
    const g = holder.addChild(new lib.Graphics({ label: 'g', eventMode: 'none' }))
    g.rotation = 0.3
    g.scale.set(1.5, 0.75)
    g.alpha = 0.5
    g.tint = 0xffcc88
    g.roundPixels = true
    g.roundRect(0, 0, 50, 30, 6).fill({ color: 0x297b34, alpha: 0.8 }).stroke({ color: 0xc8aa7e, width: 2 })
    g.circle(10, 10, 4).fill(0xffffff)
    return { stage, g }
  }
  const l = build(GL)
  l.stage.isRenderGroup = true
  GL.updateRenderGroup(l.stage)

  // Recorded from pixi.js: the same tree after enableRenderGroup + updateLocalTransform +
  // updateRenderGroupTransforms; elements are its GpuGraphicsContext batches copied into BatchableGraphics
  // with renderable g, as [color >>> 0, transform abcd/tx/ty, roundPixels, attributeOffset, attributeSize,
  // indexOffset, indexSize, packAsQuad]; then g's label, local / global bounds, width and height.
  const p = golden(t).pixi
  const expected = p.elements
  const elements = []
  l.stage.collectRenderables({
    add(element) {
      const t = element.transform
      elements.push([element.color >>> 0, [t.a, t.b, t.c, t.d, t.tx, t.ty], element.roundPixels, element.attributeOffset,
        element.attributeSize, element.indexOffset, element.indexSize, element.packAsQuad])
      assert.equal(element.renderable, l.g)
      assert.equal(element.texture, GL.Texture.WHITE)
      assert.ok(element.positions instanceof Float32Array && element.indices instanceof Uint32Array)
    },
    pushMaskBegin() {}, pushMaskEnd() {}, popMaskBegin() {}, popMaskEnd() {},
  })
  near(elements, expected, 'elements')
  assert.equal(l.g.label, p.label)
  assert.equal(l.g.eventMode, 'none')
  near(boundsOf(l.g.getLocalBounds()), p.localBounds, 'local bounds')
  near(boundsOf(l.g.getBounds()), p.globalBounds, 'global bounds')
  assert.equal(l.g.width, p.width)
  assert.equal(l.g.height, p.height)
})

test('shared GraphicsContext: several Graphics, swap, clear and redraw, destroy ownership', (t) => {
  const run = (lib) => {
    const out = []
    const shared = new lib.GraphicsContext()
    shared.roundRect(0, 0, 60, 20, 6).fill(0xfff9ee).stroke({ color: 0xc8aa7e, width: 2 })
    const other = new lib.GraphicsContext()
    other.roundRect(0, 0, 90, 20, 6).fill(0xfff9ee).stroke({ color: 0xc8aa7e, width: 2 })
    const a = new lib.Graphics()
    const b = new lib.Graphics(shared)
    const owned = a.context
    a.context = shared
    out.push(a.context === shared, b.context === shared, boundsOf(a.bounds), boundsOf(b.bounds))
    a.context = other
    out.push(boundsOf(a.bounds), boundsOf(b.bounds))
    shared.clear().rect(0, 0, 5, 5).fill(0xff0000)
    out.push(boundsOf(b.bounds), b.containsPoint({ x: 2, y: 2 }), b.containsPoint({ x: 30, y: 10 }))
    a.destroy()
    out.push(owned.destroyed, other.destroyed, shared.destroyed)
    b.destroy({ context: true })
    out.push(shared.destroyed)
    const c = new lib.Graphics()
    const cContext = c.context
    c.destroy({ children: true })
    out.push(cContext.destroyed)
    other.destroy()
    return out
  }
  assert.deepEqual(run(GL), golden(t).pixi)
})

test('shared context geometry is rebuilt once and reused by every Graphics; updates reach all users', (t) => {
  const shared = new GL.GraphicsContext()
  shared.rect(0, 0, 10, 10).fill(0x123456)
  const stage = new GL.Container()
  const a = stage.addChild(new GL.Graphics(shared))
  const b = stage.addChild(new GL.Graphics(shared))
  stage.isRenderGroup = true
  GL.updateRenderGroup(stage)
  const collect = () => {
    const elements = []
    stage.collectRenderables({ add(e) { elements.push(e) }, pushMaskBegin() {}, pushMaskEnd() {}, popMaskBegin() {}, popMaskEnd() {} })
    return elements
  }
  const first = collect()
  assert.equal(first.length, 2)
  assert.equal(first[0].positions, first[1].positions)
  assert.notEqual(first[0], first[1])
  const version = GL.sceneState.version
  const ticks = [a._didViewChangeTick, b._didViewChangeTick]
  shared.clear().circle(5, 5, 5).fill(0x654321).stroke({ color: 0xffffff, width: 1 })
  assert.ok(GL.sceneState.version > version)
  assert.ok(a._didViewChangeTick > ticks[0] && b._didViewChangeTick > ticks[1])
  const second = collect()
  assert.equal(second.length, 4)
  assert.equal(second[0], first[0], 'element objects are reused')
  assert.equal(second[0].positions, second[2].positions)
  // pixiBatches: batches of a fresh pixi.js context drawn with circle(5, 5, 5).fill(0x654321).stroke(white, 1).
  assert.deepEqual(glGeometry(shared).batches, golden(t).pixiBatches)
})

test('Graphics as a mask submits its triangles between the mask hooks', () => {
  const stage = new GL.Container()
  const content = stage.addChild(new GL.Container())
  const mask = stage.addChild(new GL.Graphics().rect(0, 0, 40, 30).fill(0xffffff))
  content.addChild(new GL.Graphics().circle(0, 0, 50).fill(0x00ff00))
  content.mask = mask
  stage.isRenderGroup = true
  GL.updateRenderGroup(stage)
  const log = []
  stage.collectRenderables({
    add(e) { log.push(['add', e.renderable === mask ? 'mask' : 'content', e.indexSize]) },
    pushMaskBegin() { log.push(['pushMaskBegin']) },
    pushMaskEnd() { log.push(['pushMaskEnd']) },
    popMaskBegin() { log.push(['popMaskBegin']) },
    popMaskEnd() { log.push(['popMaskEnd']) },
  })
  assert.deepEqual(log.map((l) => l.join(':')), [
    'pushMaskBegin', 'add:mask:6', 'pushMaskEnd', `add:content:${log[3][2]}`, 'popMaskBegin', 'add:mask:6', 'popMaskEnd',
  ])
})
