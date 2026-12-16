// Tests for the gl-ui ticker, application shell, batch packing and partial texture uploads. Ticker, batch
// packing, getTexelRangeRects and the BufferImageSource range uploads are golden tests: the same listener
// scripts / element streams / ranges must give the call logs, timing fields, packed vertex/index data, batch
// boundaries and upload rectangles that pixi.js 8.23.0 gave, recorded into tests/fixtures/gl-ui/render.json
// (see the README there). WebGL drawing itself is not covered here. gl-ui TS sources load through Node's
// type stripping.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import * as GL from '../src/gl-ui/index.ts'
import { loadGolden } from './fixtures/gl-ui/golden.js'

const golden = loadGolden('render')

// ---------------------------------------------------------------- requestAnimationFrame stub

let rafQueue = new Map()
let rafId = 0
globalThis.requestAnimationFrame = (fn) => {
  rafQueue.set(++rafId, fn)
  return rafId
}
globalThis.cancelAnimationFrame = (id) => { rafQueue.delete(id) }
function flushFrame(time) {
  const queued = [...rafQueue.values()]
  rafQueue = new Map()
  for (const fn of queued) fn(time)
}

// ---------------------------------------------------------------- ticker

function tickerScript(lib) {
  const log = []
  const t = new lib.Ticker()
  const P = lib.UPDATE_PRIORITY
  const record = (name) => function (ticker) {
    log.push([name, ticker === t, this?.tag ?? null, +ticker.deltaTime.toFixed(9), +ticker.deltaMS.toFixed(9),
      +ticker.elapsedMS.toFixed(9), ticker.lastTime])
  }
  const low = record('low')
  const normal = record('normal')
  const high = record('high')
  const interaction = record('interaction')
  const utility = record('utility')
  const once = record('once')
  const shared = record('shared')
  const ctxA = { tag: 'A' }
  const ctxB = { tag: 'B' }
  t.add(normal)
  t.add(low, undefined, P.LOW)
  t.add(high, undefined, P.HIGH)
  t.add(utility, undefined, P.UTILITY)
  t.add(interaction, undefined, P.INTERACTION)
  t.addOnce(once, undefined, P.HIGH)
  t.add(shared, ctxA)
  t.add(shared, ctxB, P.LOW)
  // A listener that removes the next one and adds a new one while the list is being walked.
  const late = record('late')
  const mutator = function () {
    log.push(['mutator'])
    t.remove(normal)
    t.add(late, undefined, P.NORMAL)
  }
  t.add(mutator, undefined, P.HIGH)
  log.push(['count', t.count])
  t.update(1000)
  t.update(1016.5)
  t.update(1016.5)
  t.update(1400)
  t.remove(shared, ctxA)
  t.speed = 0.5
  t.update(1420)
  t.maxFPS = 30
  log.push(['maxFPS', t.maxFPS, t.minFPS])
  t.update(1430)
  t.update(1460)
  t.minFPS = 45
  log.push(['minFPS', t.maxFPS, +t.minFPS.toFixed(9)])
  t.maxFPS = 20
  log.push(['maxFPS2', t.maxFPS, +t.minFPS.toFixed(9)])
  t.maxFPS = 0
  t.update(1600)
  log.push(['fps', +t.FPS.toFixed(9), t.count])
  t.remove(shared)
  t.remove(mutator)
  log.push(['count2', t.count])
  return log
}

test('Ticker: listener order, priorities, once, removal during emit and timing fields match pixi.js', (t) => {
  assert.deepEqual(tickerScript(GL), golden(t).pixi)
})

test('Ticker: start/stop/autoStart, requestAnimationFrame scheduling and destroy match pixi.js', (t) => {
  function run(lib) {
    rafQueue = new Map()
    const log = []
    const t = new lib.Ticker()
    const fn = (ticker) => log.push(['tick', ticker.deltaMS])
    t.add(fn)
    log.push(['afterAdd', t.started, rafQueue.size])
    t.start()
    log.push(['afterStart', t.started, rafQueue.size])
    t.lastTime = 0
    flushFrame(20)
    log.push(['afterFrame', rafQueue.size])
    t.remove(fn)
    log.push(['afterRemove', rafQueue.size])
    flushFrame(40)
    t.add(fn)
    log.push(['readd', rafQueue.size])
    t.stop()
    log.push(['afterStop', t.started, rafQueue.size])
    const auto = new lib.Ticker()
    auto.autoStart = true
    auto.addOnce(fn)
    log.push(['auto', auto.started, rafQueue.size])
    auto.lastTime = 100
    flushFrame(150)
    log.push(['autoAfter', auto.count, rafQueue.size])
    auto.destroy()
    log.push(['destroyed', auto.count, auto.started])
    log.push(['shared', lib.Ticker.shared === lib.Ticker.shared, lib.Ticker.shared.autoStart, lib.Ticker.system.autoStart,
      lib.Ticker.shared !== lib.Ticker.system])
    lib.Ticker.system.destroy()
    log.push(['protected', lib.Ticker.system._head !== null])
    t.destroy()
    return log
  }
  assert.deepEqual(run(GL), golden(t).pixi)
})

test('UPDATE_PRIORITY and RendererType have pixi.js values (including enum reverse names)', (t) => {
  const pixi = golden(t).pixi
  assert.deepEqual({ ...GL.UPDATE_PRIORITY }, pixi.UPDATE_PRIORITY)
  assert.deepEqual({ ...GL.RendererType }, pixi.RendererType)
  assert.equal(GL.Ticker.targetFPMS, pixi.targetFPMS)
})

test('Application ticker plugin registers this.render at LOW priority and remove(app.render, app) takes it out', () => {
  const app = new GL.Application()
  const t = new GL.Ticker()
  app.ticker = t
  assert.equal(t.count, 1)
  assert.equal(t._head.next.priority, GL.UPDATE_PRIORITY.LOW)
  assert.equal(t._head.next._fn, GL.Application.prototype.render)
  assert.equal(t._head.next._context, app)
  // canvas-ui: replace the per-tick render with its own LOW listener.
  t.remove(app.render, app)
  assert.equal(t.count, 0)
  app.ticker = t
  app.ticker = null
  assert.equal(t.count, 0)
  assert.equal(GL.extensions.remove(GL.AccessibilitySystem), GL.extensions)
  assert.equal(GL.EventsTicker.systemTicker, GL.Ticker.system)
})

// ---------------------------------------------------------------- batch packing (pixi.js DefaultBatcher)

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

function makeTextures(rand, count) {
  const textures = []
  for (let i = 0; i < count; i++) {
    const source = new GL.TextureSource({
      width: 16 + Math.floor(rand() * 200),
      height: 16 + Math.floor(rand() * 200),
      alphaMode: rand() < 0.15 ? 'no-premultiply-alpha' : 'premultiply-alpha-on-upload',
    })
    const frame = rand() < 0.5
      ? new GL.Rectangle(Math.floor(rand() * 8), Math.floor(rand() * 8), 8 + Math.floor(rand() * 8), 8 + Math.floor(rand() * 8))
      : undefined
    textures.push(new GL.Texture({ source, frame }))
  }
  return textures
}

function makeElement(rand, textures) {
  const transform = new GL.Matrix(
    0.5 + rand() * 2, rand() - 0.5, rand() - 0.5, 0.5 + rand() * 2, rand() * 400 - 50, rand() * 700 - 50)
  const texture = textures[Math.floor(rand() * textures.length)]
  const color = (Math.floor(rand() * 0xffffff) + ((rand() * 255 | 0) << 24))
  const roundPixels = rand() < 0.3 ? 1 : 0
  const common = { renderable: null, texture, transform, color, roundPixels, blendMode: 'normal', topology: 'triangle-list' }
  if (rand() < 0.5) {
    const minX = rand() * 40 - 20
    const minY = rand() * 40 - 20
    return { ...common, packAsQuad: true, bounds: { minX, minY, maxX: minX + rand() * 90, maxY: minY + rand() * 90 },
      attributeSize: 4, indexSize: 6 }
  }
  const total = 3 + Math.floor(rand() * 30)
  const positions = new Float32Array(total * 2)
  const uvs = new Float32Array(total * 2)
  for (let i = 0; i < total * 2; i++) {
    positions[i] = rand() * 300 - 100
    uvs[i] = rand()
  }
  const attributeOffset = Math.floor(rand() * (total - 3))
  const attributeSize = total - attributeOffset
  const triangles = 1 + Math.floor(rand() * 12)
  const indexOffset = Math.floor(rand() * 4)
  const indices = new Uint32Array(indexOffset + triangles * 3 + 2)
  for (let i = 0; i < indices.length; i++) indices[i] = attributeOffset + Math.floor(rand() * attributeSize)
  return { ...common, packAsQuad: false, positions, uvs, indices, attributeOffset, attributeSize, indexOffset,
    indexSize: triangles * 3 }
}

/**
 * pixi.js DefaultBatcher output of one stream, as recorded: textures are indices into the scenario's texture
 * list; f32 is the float view of the same bytes as u32 (pixi.js packs both views of one buffer).
 */
function recordedPack(recorded, textures) {
  return {
    instructions: recorded.instructions.map((instruction) => instruction.textures
      ? { ...instruction, textures: instruction.textures.map((index) => textures[index].source) } : instruction),
    f32: Array.from(new Float32Array(Uint32Array.from(recorded.u32).buffer)),
    u32: recorded.u32,
    indices: recorded.indices,
    vertices: recorded.vertices,
  }
}

function runGl(stream, maxTextures, collector = new GL.BatchCollector({ maxTextures, resolveTexture: (source) => source,
  vertexCapacity: 8, indexCapacity: 8 })) {
  collector.begin()
  for (const item of stream) {
    if (typeof item === 'string') collector[item](null, null)
    else collector.add(item)
  }
  collector.finish()
  const out = []
  for (let i = 0; i < collector.instructionCount; i++) {
    const instruction = collector.instructions[i]
    if (instruction.type === 'mask') out.push({ type: 'mask', action: instruction.action })
    else out.push({ type: 'batch', start: instruction.start, size: instruction.size, blend: instruction.blend,
      textures: instruction.textures.slice(0, instruction.count) })
  }
  const floats = collector.vertexCount * 6
  return {
    instructions: out,
    f32: Array.from(collector.float32View.subarray(0, floats)),
    u32: Array.from(collector.uint32View.subarray(0, floats)),
    indices: Array.from(collector.indexBuffer.subarray(0, collector.indexCount)),
    vertices: collector.vertexCount,
  }
}

function compare(gl, pixi) {
  assert.equal(gl.vertices, pixi.vertices)
  assert.deepEqual(gl.indices, pixi.indices)
  assert.deepEqual(gl.u32, pixi.u32)
  // f32 view of the same bytes: compare bit patterns through u32 above, values here for readability.
  assert.deepEqual(gl.f32, pixi.f32)
  const ids = ({ textures, ...rest }) => textures ? { ...rest, textures: textures.map((s) => s.uid) } : rest
  assert.deepEqual(gl.instructions.map(ids), pixi.instructions.map(ids))
}

test('BatchCollector packs quads and meshes and splits batches exactly like pixi.js DefaultBatcher', (t) => {
  for (let seed = 1; seed <= 40; seed++) {
    const rand = random(seed)
    const maxTextures = [1, 2, 4, 8, 16][seed % 5]
    const textures = makeTextures(rand, 3 + Math.floor(rand() * 24))
    const stream = []
    const count = 1 + Math.floor(rand() * 160)
    for (let i = 0; i < count; i++) stream.push(makeElement(rand, textures))
    compare(runGl(stream, maxTextures), recordedPack(golden(t)[`seed ${seed}`], textures))
  }
})

test('BatchCollector breaks the batch at every mask hook like pixi.js StencilMaskPipe', (t) => {
  for (let seed = 100; seed < 120; seed++) {
    const rand = random(seed)
    const textures = makeTextures(rand, 6)
    const stream = []
    const depthStack = []
    for (let i = 0; i < 120; i++) {
      const r = rand()
      if (r < 0.06) {
        stream.push('pushMaskBegin', makeElement(rand, textures), 'pushMaskEnd')
        depthStack.push(1)
      } else if (r < 0.1 && depthStack.length) {
        stream.push('popMaskBegin', makeElement(rand, textures), 'popMaskEnd')
        depthStack.pop()
      } else {
        stream.push(makeElement(rand, textures))
      }
    }
    compare(runGl(stream, 16), recordedPack(golden(t)[`seed ${seed}`], textures))
  }
})

test('BatchCollector reuses its buffers across passes, accepts an element twice and skips null textures', () => {
  const rand = random(7)
  const textures = makeTextures(rand, 4)
  const stream = Array.from({ length: 50 }, () => makeElement(rand, textures))
  const collector = new GL.BatchCollector({ maxTextures: 16, resolveTexture: (source) => source })
  runGl(stream, 16, collector)
  const f32 = collector.float32View
  const indices = collector.indexBuffer
  const first = runGl(stream, 16, collector)
  assert.equal(collector.float32View, f32)
  assert.equal(collector.indexBuffer, indices)
  assert.deepEqual(runGl(stream, 16, collector), first)
  // Mask elements come twice in one pass (push and pop): both copies are packed.
  const mask = stream[0]
  const twice = runGl(['pushMaskBegin', mask, 'pushMaskEnd', 'popMaskBegin', mask, 'popMaskEnd'], 16, collector)
  const per = mask.packAsQuad ? 4 : mask.attributeSize
  assert.equal(twice.vertices, per * 2)
  assert.deepEqual(twice.f32.slice(0, per * 6), twice.f32.slice(per * 6))
  // Texture resolver returning null (Texture.EMPTY, destroyed source) drops the element.
  const skipping = new GL.BatchCollector({ resolveTexture: () => null })
  skipping.begin()
  skipping.add(stream[1])
  skipping.finish()
  assert.equal(skipping.instructionCount, 0)
  assert.equal(skipping.vertexCount, 0)
})

test('BatchCollector collects a gl-ui scene in draw order with mask instructions and real textures', () => {
  const stage = new GL.Container()
  stage.isRenderGroup = true
  const bg = stage.addChild(new GL.Graphics().rect(0, 0, 100, 50).fill(0xff0000))
  const clip = stage.addChild(new GL.Container())
  const maskShape = stage.addChild(new GL.Graphics().roundRect(10, 10, 60, 30, 6).fill(0xffffff))
  clip.mask = maskShape
  const inner = clip.addChild(new GL.Container())
  const innerMask = clip.addChild(new GL.Graphics().rect(20, 20, 10, 10).fill(0xffffff))
  inner.mask = innerMask
  const sprite = inner.addChild(new GL.Sprite({ texture: GL.Texture.WHITE, roundPixels: true }))
  sprite.width = 30
  sprite.height = 20
  stage.addChild(new GL.Sprite(GL.Texture.EMPTY))
  GL.updateRenderGroup(stage)
  const collector = new GL.BatchCollector()
  collector.begin()
  stage.collectRenderables(collector)
  collector.finish()
  const kinds = []
  for (let i = 0; i < collector.instructionCount; i++) {
    const instruction = collector.instructions[i]
    kinds.push(instruction.type === 'mask' ? instruction.action : `batch:${instruction.count}`)
  }
  assert.deepEqual(kinds, [
    'batch:1', 'pushMaskBegin', 'batch:1', 'pushMaskEnd', 'pushMaskBegin', 'batch:1', 'pushMaskEnd', 'batch:1',
    'popMaskBegin', 'batch:1', 'popMaskEnd', 'popMaskBegin', 'batch:1', 'popMaskEnd',
  ])
  // Texture.WHITE resolves to one THREE.DataTexture shared by every batch; EMPTY adds nothing.
  assert.equal(collector.textureCount, 1)
  assert.equal(collector.textures[0], GL.Texture.WHITE.source.getThreeTexture())
  // The sprite's quad carries roundPixels = 1 and slot 0 (aTextureIdAndRound low word 1, high word 0).
  let rounded = 0
  for (let v = 0; v < collector.vertexCount; v++) if (collector.uint32View[v * 6 + 5] === 1) rounded++
  assert.equal(rounded, 4)
  bg.destroy()
})

// ---------------------------------------------------------------- BufferImageSource partial uploads

import { GlBatchRenderer, getTexelRangeRects as glTexelRangeRects } from '../src/gl-ui/render/GlBatchRenderer.ts'

test('getTexelRangeRects splits texel ranges exactly like pixi.js', (t) => {
  // Recorded per size: one row [count, x, y, width, height, ...] per (start, end), in loop order.
  const recorded = golden(t)
  const glRects = [{}, {}, {}].map(() => ({ x: 0, y: 0, width: 0, height: 0 }))
  const pick = (r) => [r.x, r.y, r.width, r.height]
  for (const [width, height] of [[1, 5], [4, 3], [7, 9], [16, 6]]) {
    const total = width * height
    const rows = recorded[`${width}x${height}`]
    let row = 0
    for (let start = -1; start <= total + 1; start++) {
      for (let end = start - 1; end <= total + 2; end++) {
        const [a, ...pixiRects] = rows[row++]
        const b = glTexelRangeRects(start, end, width, height, glRects)
        assert.equal(b, a, `count ${width}x${height} [${start}, ${end})`)
        for (let i = 0; i < a; i++) assert.deepEqual(pick(glRects[i]), pixiRects.slice(i * 4, i * 4 + 4))
      }
    }
    assert.equal(row, rows.length)
  }
})

/** Records every call on a WebGL2 stand-in; GLenum names resolve to unique numbers. */
function fakeWebGL2() {
  const log = []
  const enums = new Map()
  const names = new Map()
  let objects = 0
  const fixed = { getParameter: () => 16, getShaderParameter: () => true, getProgramParameter: () => true,
    isContextLost: () => false, getUniformLocation: () => ({}) }
  const gl = new Proxy({}, {
    get(_target, key) {
      if (typeof key !== 'string') return undefined
      if (/^[A-Z0-9_]+$/.test(key)) {
        if (!enums.has(key)) {
          const value = key.startsWith('TEXTURE') && /^TEXTURE\d+$/.test(key) ? 0x84c0 + Number(key.slice(7)) : 0x10000 + enums.size
          enums.set(key, value)
          names.set(value, key)
        }
        return enums.get(key)
      }
      return (...args) => {
        log.push([key, ...args])
        if (fixed[key]) return fixed[key](...args)
        if (key.startsWith('create')) return { id: ++objects }
        return undefined
      }
    },
  })
  return { gl, log, name: (value) => names.get(value) ?? value }
}

/**
 * three.WebGLRenderer stand-in with r180's initTexture decision: a whole upload when the texture's version
 * differs from the uploaded one and no single-row ranges are queued, a ranges-only upload otherwise.
 */
function fakeThree(gl, log) {
  let properties = new WeakMap()
  const three = {
    getContext: () => gl,
    resetState: () => log.push(['resetState']),
    properties: {
      get(object) {
        let entry = properties.get(object)
        if (!entry) properties.set(object, entry = {})
        return entry
      },
    },
    initTexture(texture) {
      const entry = three.properties.get(texture)
      if (texture.version > 0 && entry.__version !== texture.version) {
        if (!entry.__webglTexture) entry.__webglTexture = gl.createTexture()
        if (texture.updateRanges.length) log.push(['three:ranges', texture.updateRanges.map((r) => [r.start / 4, r.count / 4])])
        else log.push(['three:whole', texture.image.width, texture.image.height])
        texture.clearUpdateRanges()
        entry.__version = texture.version
        texture.onUpdate?.(texture)
      }
    },
    /** What three.js does on 'webglcontextrestored': a new properties store. */
    restore() { properties = new WeakMap() },
  }
  return three
}

function drawTextures(batch, textures) {
  const collector = batch.collector
  collector.begin()
  for (const texture of textures) collector.textures[collector.textureCount++] = texture
  batch.draw({ pixelWidth: 4, pixelHeight: 4, width: 4, height: 4, worldTransform: new GL.Matrix(),
    worldColorAlpha: 0xffffffff, clearColor: null })
}

test('BufferImageSource multi-row ranges upload the same rectangles as pixi.js without a three.js re-upload', (t) => {
  const recorded = golden(t)
  const size = 16
  const count = 8
  const width = size
  const height = size * count
  const makeData = () => {
    const data = new Uint8Array(width * height * 4)
    for (let i = 0; i < data.length; i++) data[i] = i * 7 & 255
    return data
  }
  const { gl, log, name } = fakeWebGL2()
  const three = fakeThree(gl, log)
  const batch = new GlBatchRenderer(three)
  const source = new GL.BufferImageSource({ resource: makeData(), width, height, format: 'rgba8unorm',
    alphaMode: 'premultiplied-alpha', scaleMode: 'linear' })
  const texture = source.getThreeTexture()
  // recorded.band / recorded.unaligned: the texSubImage2D calls pixi.js made at update() time
  // (GlTextureSystem.onSourceUpdate -> glUploadBufferImageResource) for the same two ranges.
  const uploads = () => {
    const out = []
    for (const call of log) {
      if (call[0] === 'texSubImage2D') {
        const [, target, level, x, y, w, h, format, type, data] = call
        out.push({ target: name(target), level, x, y, w, h, format: name(format), type: name(type), bytes: data.byteLength,
          offset: data.byteOffset / 4 })
      } else if (call[0].startsWith('three:')) {
        out.push(call)
      }
    }
    log.length = 0
    return out
  }

  // First draw: three uploads the whole texture once.
  drawTextures(batch, [texture])
  assert.deepEqual(uploads(), [['three:whole', width, height]])
  const version = texture.version
  const textureCreates = () => log.filter((call) => call[0] === 'createTexture').length

  // Card rows 3..5 (texel rows 32..79): one full-row band, 3/8 of the bytes, no version bump.
  const fullBytes = width * height * 4
  source.update(2 * size * size, 5 * size * size)
  assert.equal(texture.version, version)
  assert.deepEqual(texture.updateRanges, [])
  drawTextures(batch, [texture])
  const band = uploads()
  assert.deepEqual(band, recorded.band)
  assert.equal(band.length, 1)
  assert.equal(band[0].bytes * 8, fullBytes * 3)
  assert.equal(texture.version, version)

  // Unaligned start and end: first-row remainder, full-row band, last-row remainder.
  const start = 2 * size * size + 5 * width + 7
  const end = 5 * size * size + 3 * width + 11
  source.update(start, end)
  drawTextures(batch, [texture])
  const three_ = uploads()
  assert.deepEqual(three_, recorded.unaligned)
  assert.deepEqual(three_.map((u) => [u.x, u.y, u.w, u.h]), [[7, 37, 9, 1], [0, 38, 16, 45], [0, 83, 11, 1]])
  assert.equal(three_.reduce((sum, u) => sum + u.bytes, 0), (end - start) * 4)

  // Unpack state is set before the uploads; the frame hands GL back through resetState.
  source.update(start, end)
  drawTextures(batch, [texture])
  const storeNames = log.filter((call) => call[0] === 'pixelStorei').map(([, key, value]) => [name(key), name(value)])
  assert.deepEqual(storeNames, [['UNPACK_FLIP_Y_WEBGL', false], ['UNPACK_PREMULTIPLY_ALPHA_WEBGL', false],
    ['UNPACK_COLORSPACE_CONVERSION_WEBGL', 'NONE'], ['UNPACK_ALIGNMENT', 4], ['UNPACK_ROW_LENGTH', 0],
    ['UNPACK_SKIP_PIXELS', 0], ['UNPACK_SKIP_ROWS', 0]])
  assert.equal(log.at(-1)[0], 'resetState')
  uploads()

  // Several calls before one draw upload their union; a texture that is not drawn keeps its range.
  source.update(1 * size * size, 2 * size * size)
  drawTextures(batch, [])
  source.update(4 * size * size, 4 * size * size + 3)
  drawTextures(batch, [texture])
  assert.deepEqual(uploads().map((u) => [u.x, u.y, u.w, u.h]), [[0, 16, 16, 48], [0, 64, 3, 1]])

  // A single-row range still goes through three's addUpdateRange.
  source.update(3 * width + 2, 3 * width + 9)
  drawTextures(batch, [texture])
  assert.deepEqual(uploads(), [['three:ranges', [[3 * width + 2, 7]]]])

  // line-cards: swap the resource, publish the occupied strip; the new buffer is the one uploaded.
  const next = makeData().fill(9)
  source.resource = next
  source.update(0, 3 * size * size)
  drawTextures(batch, [texture])
  const swapped = log.find((call) => call[0] === 'texSubImage2D')
  assert.equal(swapped[9].buffer, next.buffer)
  assert.deepEqual(uploads().map((u) => [u.x, u.y, u.w, u.h]), [[0, 0, 16, 48]])
  assert.equal(textureCreates(), 0)

  // A pending whole upload (style change, whole update) drops the range: three sends every texel once.
  source.update(size * size, 3 * size * size)
  source.scaleMode = 'nearest'
  drawTextures(batch, [texture])
  assert.deepEqual(uploads(), [['three:whole', width, height]])
  source.update(size * size, 3 * size * size)
  source.update()
  drawTextures(batch, [texture])
  assert.deepEqual(uploads(), [['three:whole', width, height]])

  // Context restored: three has new properties and uploads whole; the range is not sent afterwards.
  source.update(size * size, 3 * size * size)
  three.restore()
  GL.BufferImageSource.prepareContextRestore()
  drawTextures(batch, [texture])
  assert.deepEqual(uploads(), [['three:whole', width, height]])
  drawTextures(batch, [texture])
  assert.deepEqual(uploads(), [])

  // An empty range uploads nothing (pixi.js: getTexelRangeRects returns 0).
  source.update(40, 40)
  drawTextures(batch, [texture])
  assert.deepEqual(uploads(), [])
  source.destroy()
  batch.destroy()
})
