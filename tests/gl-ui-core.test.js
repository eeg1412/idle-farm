// Golden tests: operations applied to gl-ui core must give the numbers, orders and events that pixi.js 8.23.0
// (and eventemitter3 5.0.4) gave for the same operations. The pixi.js side was recorded into
// tests/fixtures/gl-ui/core.json (see the README there; the recorder ran with pixi's FederatedContainer
// mixin installed and its default event mode set to 'passive', like the app). gl-ui TS sources load through
// Node's type stripping.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import * as THREE from 'three'
import * as GL from '../src/gl-ui/index.ts'
import { loadGolden } from './fixtures/gl-ui/golden.js'

const golden = loadGolden('core')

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
/** [recorded pixi.js result, gl-ui result] of the same scenario (gl-ui runs with the same seeded random). */
const both = (t, fn) => [golden(t).pixi, fn(GL, random(7))]
const m6 = (m) => [m.a, m.b, m.c, m.d, m.tx, m.ty]
const p2 = (p) => [p.x, p.y]
const r4 = (r) => [r.x, r.y, r.width, r.height]

test('Matrix matches pixi.js', (t) => {
  const [pixi, gl] = both(t, (lib, rnd) => {
    const out = []
    const v = () => (rnd() - 0.5) * 20
    for (let i = 0; i < 200; i++) {
      const a = new lib.Matrix(v(), v(), v(), v(), v(), v())
      const b = new lib.Matrix(v(), v(), v(), v(), v(), v())
      const point = new lib.Point(v(), v())
      out.push(p2(a.apply(point)), p2(a.applyInverse(point)))
      out.push(m6(a.clone().append(b)), m6(a.clone().prepend(b)), m6(new lib.Matrix().appendFrom(a, b)))
      out.push(m6(a.clone().invert()), m6(a.clone().rotate(v())), m6(a.clone().scale(v(), v())), m6(a.clone().translate(v(), v())))
      out.push(m6(new lib.Matrix().setTransform(v(), v(), v(), v(), v(), v(), v(), v(), v())))
      out.push(Array.from(a.toArray(true)), Array.from(a.toArray(false)), a.isIdentity(), a.equals(a.clone()))
      const node = new lib.Container()
      node.pivot.set(v(), v())
      a.decompose(node)
      out.push([node.rotation, node.skew.x, node.skew.y, node.scale.x, node.scale.y, node.x, node.y])
      node.updateLocalTransform()
      out.push(m6(node.localTransform))
    }
    out.push(m6(lib.Matrix.IDENTITY), m6(lib.Matrix.shared))
    return out
  })
  assert.deepEqual(gl, pixi)
})

test('ObservablePoint and Point match pixi.js', (t) => {
  const [pixi, gl] = both(t, (lib) => {
    const log = []
    const point = new lib.ObservablePoint({ _onUpdate: (p) => log.push(['update', p.x, p.y]) }, 1, 2)
    point.set(3)
    point.set(3, 3)
    point.set()
    point.x = 5
    point.x = 5
    point.y = -1
    point.copyFrom({ x: 5, y: -1 })
    point.copyFrom({ x: 7, y: 8 })
    log.push(point.equals({ x: 7, y: 8 }), p2(point.copyTo(new lib.Point())), p2(point.clone()))
    const plain = new lib.Point(4).set(9)
    log.push(p2(plain), p2(new lib.Point(4)), p2(lib.Point.shared))
    return log
  })
  assert.deepEqual(gl, pixi)
})

test('Rectangle matches pixi.js', (t) => {
  const [pixi, gl] = both(t, (lib, rnd) => {
    const out = []
    const v = () => Math.round((rnd() - 0.3) * 40) / 2
    for (let i = 0; i < 300; i++) {
      const a = new lib.Rectangle(v(), v(), v(), v())
      const b = new lib.Rectangle(v(), v(), v(), v())
      const t = new lib.Matrix(rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1, v(), v())
      const x = v(), y = v()
      out.push(a.contains(x, y), a.strokeContains(x, y, Math.abs(v()), rnd()), a.intersects(b), a.intersects(b, t))
      out.push(r4(a.clone().pad(v(), v())), r4(a.clone().fit(b)), r4(a.clone().ceil(2)), r4(a.clone().enlarge(b)))
      out.push(a.containsRect(b), a.isEmpty(), [a.left, a.right, a.top, a.bottom], r4(a.clone().scale(2, 3)))
    }
    out.push(r4(new lib.Rectangle('1', '2', '3', '4')))
    return out
  })
  assert.deepEqual(gl, pixi)
})

// A random tree of containers and sprites with every transform property in use.
function buildTree(lib, rnd) {
  const v = (s = 1) => Math.round((rnd() - 0.5) * 200 * s) / 4
  const source = new lib.TextureSource({ width: 64, height: 32 })
  const textures = [
    lib.Texture.WHITE,
    new lib.Texture({ source }),
    new lib.Texture({ source, frame: new lib.Rectangle(8, 4, 16, 12) }),
  ]
  const root = new lib.Container({ label: 'root' })
  const nodes = [root]
  for (let i = 0; i < 40; i++) {
    const parent = nodes.filter((n) => !(n instanceof lib.Sprite))[Math.floor(rnd() * nodes.length) % nodes.filter((n) => !(n instanceof lib.Sprite)).length]
    const sprite = rnd() < 0.55
    const node = sprite
      ? new lib.Sprite({ texture: textures[Math.floor(rnd() * 3)], label: 'n' + i, roundPixels: rnd() < 0.5 })
      : new lib.Container({ label: 'n' + i })
    if (sprite && rnd() < 0.6) node.anchor.set(rnd(), rnd() < 0.5 ? undefined : rnd())
    node.position.set(v(), v())
    if (rnd() < 0.6) node.scale.set(v(0.02) || 1, rnd() < 0.5 ? undefined : v(0.02) || 1)
    if (rnd() < 0.4) node.pivot.set(v(), v())
    if (rnd() < 0.4) node.rotation = v(0.02)
    if (rnd() < 0.2) node.skew.set(v(0.005), v(0.005))
    if (rnd() < 0.3) node.alpha = rnd() * 1.4
    if (rnd() < 0.1) node.visible = false
    if (sprite && rnd() < 0.3) node.width = Math.abs(v())
    if (sprite && rnd() < 0.3) node.height = v()
    parent.addChild(node)
    nodes.push(node)
  }
  return { root, nodes, textures }
}

test('transforms, toLocal/toGlobal, bounds and size match pixi.js', (t) => {
  const [pixi, gl] = both(t, (lib, rnd) => {
    const { nodes } = buildTree(lib, rnd)
    const out = []
    const point = { x: 13.5, y: -7.25 }
    for (const node of nodes) {
      const other = nodes[Math.floor(rnd() * nodes.length)]
      out.push(node.label, p2(node.toGlobal(point)), p2(node.toLocal(point)), p2(node.toLocal(point, other)))
      out.push(p2(node.getGlobalPosition()), m6(node.getGlobalTransform()), node.getGlobalAlpha())
      out.push(r4(node.getBounds().rectangle), r4(node.getLocalBounds().rectangle), node.width, node.height)
      const size = node.getSize()
      out.push(size.width, size.height, node.angle)
    }
    return out
  })
  assert.deepEqual(gl, pixi)
})

test('width/height setters match pixi.js, including texture swaps and zero sizes', (t) => {
  const [pixi, gl] = both(t, (lib) => {
    const out = []
    const big = new lib.Texture({ source: new lib.TextureSource({ width: 40, height: 20 }) })
    const sprite = new lib.Sprite({ texture: lib.Texture.WHITE, width: 2, height: 14 })
    out.push(p2(sprite.scale), sprite.width, sprite.height)
    sprite.texture = big
    out.push(p2(sprite.scale), sprite.width, sprite.height)
    sprite.scale.x = -3
    sprite.width = 10
    out.push(p2(sprite.scale))
    sprite.setSize(5)
    out.push(p2(sprite.scale))
    sprite.setSize({ width: 8 })
    out.push(p2(sprite.scale), sprite.getSize())
    sprite.texture = null
    out.push(p2(sprite.scale), sprite.texture === lib.Texture.EMPTY)
    const empty = new lib.Container()
    empty.width = 30
    empty.height = 0
    out.push(p2(empty.scale), empty.width)
    const box = new lib.Container()
    const child = box.addChild(new lib.Sprite(big))
    child.position.set(5, 6)
    box.width = 100
    box.height = 13
    out.push(p2(box.scale), box.width, box.height, r4(box.getLocalBounds().rectangle))
    box.setSize(50, 25)
    out.push(p2(box.scale))
    box.scale = 2
    out.push(p2(box.scale))
    box.scale = '0.5'
    out.push(p2(box.scale))
    box.pivot = 4
    box.position = { x: 1, y: 2 }
    out.push(p2(box.pivot), p2(box.position), box.x, box.y)
    box.angle = 90
    out.push(box.rotation)
    return out
  })
  assert.deepEqual(gl, pixi)
})

function buildMasked(lib) {
  const tex = (w, h) => new lib.Texture({ source: new lib.TextureSource({ width: w, height: h }) })
  const stage = new lib.Container({ label: 'stage' })
  const group = stage.addChild(new lib.Container({ label: 'group' }))
  group.position.set(10, 20)
  const maskHolder = group.addChild(new lib.Container({ label: 'mask' }))
  const maskShape = maskHolder.addChild(new lib.Sprite({ texture: tex(50, 30), label: 'maskShape' }))
  maskShape.position.set(5, 5)
  const a = group.addChild(new lib.Container({ label: 'a' }))
  const aArt = a.addChild(new lib.Sprite({ texture: tex(200, 100), label: 'aArt' }))
  aArt.position.set(-20, -10)
  const b = group.addChild(new lib.Sprite({ texture: tex(30, 300), label: 'b' }))
  b.position.set(30, -50)
  a.mask = maskHolder
  b.mask = maskHolder
  const inner = a.addChild(new lib.Container({ label: 'inner' }))
  const innerMask = a.addChild(new lib.Sprite({ texture: tex(8, 8), label: 'innerMask' }))
  const innerArt = inner.addChild(new lib.Sprite({ texture: tex(40, 40), label: 'innerArt' }))
  innerArt.position.set(1, 2)
  const innerMaskHolder = new lib.Container({ label: 'innerMaskHolder' })
  a.addChild(innerMaskHolder)
  innerMaskHolder.addChild(innerMask)
  inner.mask = innerMaskHolder
  return { stage, group, maskHolder, a, b, inner, innerMaskHolder }
}

test('mask bounds (shared and nested masks) match pixi.js', (t) => {
  const [pixi, gl] = both(t, (lib) => {
    const { stage, group, maskHolder, a, b, inner, innerMaskHolder } = buildMasked(lib)
    const out = []
    const snap = () => {
      for (const node of [stage, group, maskHolder, a, b, inner, innerMaskHolder]) {
        out.push(node.label, r4(node.getBounds().rectangle), r4(node.getLocalBounds().rectangle), node.width, node.height,
          node.measurable, node.includeInBuild, node.mask?.label ?? null)
      }
    }
    snap()
    a.mask = null
    snap()
    // pixi.js resets the shared mask's flags when one user drops it.
    b.mask = maskHolder
    snap()
    return out
  })
  assert.deepEqual(gl, pixi)
})

function eventLog(lib, nodes, log) {
  for (const node of nodes) {
    for (const type of ['added', 'removed', 'childAdded', 'childRemoved', 'destroyed']) {
      node.on(type, (...args) => log.push([node.label, type, ...args.map((x) => typeof x === 'object' && x ? x.label : x)]))
    }
  }
}

test('children operations and their events match pixi.js', (t) => {
  const [pixi, gl] = both(t, (lib) => {
    const log = []
    const p = new lib.Container({ label: 'p' })
    const q = new lib.Container({ label: 'q' })
    const kids = ['a', 'b', 'c', 'd', 'e'].map((label) => new lib.Container({ label }))
    eventLog(lib, [p, q, ...kids], log)
    const order = () => log.push(['order', p.children.map((c) => c.label).join(''), q.children.map((c) => c.label).join('')])
    p.addChild(kids[0], kids[1], kids[2])
    order()
    p.addChild(kids[0])
    order()
    p.addChildAt(kids[3], 1)
    order()
    p.addChildAt(kids[0], 0)
    order()
    p.setChildIndex(kids[2], 0)
    order()
    log.push(['index', p.getChildIndex(kids[1])])
    q.addChildAt(kids[1], 0)
    order()
    p.swapChildren(kids[2], kids[3])
    order()
    p.addChild(kids[4])
    p.removeChildAt(1)
    order()
    log.push(['removed', p.removeChildren(1, 3).map((c) => c.label)])
    order()
    kids[1].removeFromParent()
    order()
    log.push(['getChildAt', p.getChildAt(0).label])
    for (const fn of [() => p.getChildIndex(kids[4]), () => p.setChildIndex(kids[2], 5), () => p.removeChildren(2, 9),
      () => p.getChildAt(4), () => p.addChildAt(kids[4], 7)]) {
      try { fn(); log.push('no error') } catch (error) { log.push(error.constructor.name) }
    }
    log.push(['empty', q.removeChildren().length, q.removeChildren().length])
    return log
  })
  assert.deepEqual(gl, pixi)
})

test('getChildByLabel matches pixi.js', (t) => {
  const [pixi, gl] = both(t, (lib, rnd) => {
    const { root } = buildTree(lib, rnd)
    return ['n3', 'n17', 'n39', 'missing', /^n2\d$/].flatMap((label) =>
      [root.getChildByLabel(label)?.label ?? null, root.getChildByLabel(label, true)?.label ?? null,
        root.getChildrenByLabel(label, true).map((n) => n.label)])
  })
  assert.deepEqual(gl, pixi)
})

test('destroy matches pixi.js (detached children, recursive destroy, texture options)', (t) => {
  const [pixi, gl] = both(t, (lib) => {
    const log = []
    const make = (label, parent) => {
      const node = new lib.Container({ label })
      parent?.addChild(node)
      return node
    }
    const root = make('root')
    const a = make('a', root)
    const a1 = make('a1', a)
    const a2 = make('a2', a)
    const b = make('b', root)
    const b1 = make('b1', b)
    const b2 = make('b2', b1)
    eventLog(lib, [root, a, a1, a2, b, b1, b2], log)
    a.once('destroyed', () => log.push('once-destroyed'))
    a.destroy()
    log.push([a.destroyed, a.parent, a1.parent, a1.destroyed, a2.destroyed, root.children.map((c) => c.label), a.listenerCount('destroyed')])
    a.destroy()
    b.destroy({ children: true })
    log.push([b1.destroyed, b2.destroyed, b1.parent, root.children.length])
    const source = new lib.TextureSource({ width: 4, height: 4 })
    const texture = new lib.Texture({ source })
    const sprite = new lib.Sprite(texture)
    sprite.destroy({ texture: true, textureSource: true })
    log.push([texture.destroyed, source.destroyed, sprite.texture])
    const texture2 = new lib.Texture({ source: new lib.TextureSource({ width: 4, height: 4 }) })
    new lib.Sprite(texture2).destroy(true)
    log.push([texture2.destroyed])
    let threw = false
    try { a.x } catch { threw = true }
    log.push(['access after destroy throws', threw])
    return log
  })
  assert.deepEqual(gl, pixi)
})

test('EventEmitter matches eventemitter3', (t) => {
  const run = (Emitter) => {
    const e = new Emitter()
    const log = []
    const ctx = { name: 'ctx' }
    function f(...args) { log.push(['f', this === ctx ? 'ctx' : this === e ? 'self' : 'other', ...args]) }
    function g(...args) { log.push(['g', ...args]); e.off('x', f) }
    function h() { log.push('h'); e.on('x', () => log.push('late')) }
    e.on('x', f)
    e.on('x', f, ctx)
    e.once('x', g)
    e.on('x', h)
    log.push(e.listenerCount('x'), e.eventNames())
    log.push(e.emit('x', 1, 2, 3, 4, 5, 6, 7))
    log.push(e.listenerCount('x'))
    log.push(e.emit('x'))
    e.off('x', f, ctx)
    log.push(e.listenerCount('x'))
    e.once('y', f, ctx)
    e.removeListener('y', f, ctx, true)
    log.push(e.listenerCount('y'), e.emit('y'), e.emit('none'))
    e.on('z', f)
    e.on('z', g)
    e.removeAllListeners('z')
    log.push(e.listenerCount('z'), e.eventNames())
    e.removeAllListeners()
    log.push(e.eventNames(), e.listeners('x'))
    e.on('w', f)
    log.push(e.listeners('w').length, typeof e._events.w.fn, e._events.w.once)
    e.on('w', g)
    log.push(Array.isArray(e._events.w))
    let error
    try { e.on('w', null) } catch (err) { error = err.constructor.name }
    log.push(error)
    return log
  }
  assert.deepEqual(run(GL.EventEmitter), golden(t).eventemitter3)
})

// The recorded pixi.js side called stage.updateLocalTransform() before updateRenderGroupTransforms: pixi.js
// never refreshes the stage's own localTransform during a render (only as a side effect of toGlobal/getBounds
// on a descendant), while gl-ui refreshes it every update.
function glRenderGroup(stage) {
  stage.isRenderGroup = true
  return () => GL.updateRenderGroup(stage)
}

test('render group update (group transform, color, alpha, display status, worldTransform) matches pixi.js', (t) => {
  const [pixi, gl] = both(t, (lib, rnd) => {
    const { root, nodes } = buildTree(lib, rnd)
    root.position.set(3, 4)
    root.alpha = 0.5
    const update = glRenderGroup(root)
    const out = []
    const snap = () => {
      update()
      for (const node of nodes.slice(1)) {
        out.push(node.label, m6(node.groupTransform), m6(node.worldTransform), node.groupColorAlpha >>> 0, node.groupAlpha,
          node.groupColor, node.globalDisplayStatus)
      }
      out.push(m6(root.worldTransform), root.renderGroup.worldAlpha, root.renderGroup.worldColorAlpha >>> 0)
    }
    snap()
    nodes[5].alpha = 0.25
    nodes[9].tint = 0x336699
    nodes[3].visible = !nodes[3].visible
    nodes[12].position.set(-9, 11)
    nodes[20].renderable = false
    nodes[7].addChild(nodes[30])
    nodes[1].addChildAt(nodes[25], 0)
    nodes[2].rotation = 1.25
    snap()
    root.alpha = 2
    root.tint = 0x808080
    nodes[33].scale.set(-2, 0.5)
    snap()
    return out
  })
  assert.deepEqual(gl, pixi)
})

// gl-ui collector calls, compared with the recorded pixi.js instruction stream (pixi's StencilMaskPipe plus a
// recording sprite pipe gave ['sprite', label, color >>> 0, roundPixels] and [action, mask.mask.label]).
function glCollect(stage) {
  const out = []
  const owners = []
  stage.collectRenderables({
    add(element) { out.push(['sprite', element.renderable.label, element.color >>> 0, element.roundPixels]) },
    pushMaskBegin(mask, owner) { owners.push(owner); out.push(['pushMaskBegin', mask.label]) },
    pushMaskEnd(mask) { out.push(['pushMaskEnd', mask.label]) },
    popMaskBegin() { out.push(['popMaskBegin', undefined]) },
    popMaskEnd() { out.push(['popMaskEnd', undefined]) },
  })
  return out
}

test('collectRenderables order with shared, nested and hidden masks matches pixi.js', (t) => {
  const [pixi, gl] = both(t, (lib) => {
    const { stage, a, b, maskHolder } = buildMasked(lib)
    stage.addChild(new lib.Sprite({ texture: lib.Texture.WHITE, label: 'top', roundPixels: true })).alpha = 0.5
    const update = glRenderGroup(stage)
    const collect = glCollect
    const out = []
    update()
    out.push(collect(stage))
    maskHolder.visible = false
    b.visible = false
    update()
    out.push(collect(stage))
    a.mask = null
    update()
    out.push(collect(stage))
    return out
  })
  assert.deepEqual(gl, pixi)
})

test('Texture and TextureSource geometry match pixi.js', (t) => {
  const [pixi, gl] = both(t, (lib) => {
    const out = []
    const source = new lib.TextureSource({ width: 100, height: 50, resolution: 2 })
    out.push([source.width, source.height, source.pixelWidth, source.pixelHeight, source.scaleMode, source.alphaMode,
      source.autoGenerateMipmaps, source.isPowerOfTwo, source.source === source])
    const whole = new lib.Texture({ source })
    const part = new lib.Texture({ source, frame: new lib.Rectangle(10, 5, 20, 10) })
    const log = []
    whole.on('update', () => log.push('whole update'))
    part.on('update', () => log.push('part update'))
    out.push(r4(whole.frame), whole.width, whole.height, { ...whole.uvs }, r4(part.frame), { ...part.uvs }, whole.orig === whole.frame)
    source.resize(64, 32)
    out.push([source.width, source.pixelWidth], r4(whole.frame), { ...whole.uvs }, r4(part.frame), { ...part.uvs }, log)
    source.resolution = 1
    out.push([source.width, source.height])
    out.push([lib.Texture.EMPTY.width, lib.Texture.EMPTY.height, lib.Texture.WHITE.width, lib.Texture.WHITE.source.pixelWidth,
      lib.Texture.WHITE.source.alphaMode, lib.Texture.EMPTY.label, lib.Texture.WHITE.label])
    lib.Texture.EMPTY.destroy(true)
    out.push(lib.Texture.EMPTY.destroyed)
    const canvasLike = { width: 30, height: 20 }
    const s2 = new lib.TextureSource({ resource: canvasLike })
    out.push([s2.width, s2.height])
    canvasLike.width = 60
    s2.update()
    out.push([s2.width, s2.height])
    return out
  })
  assert.deepEqual(gl, pixi)
})

test('Sprite defaults and anchor bounds match pixi.js', (t) => {
  const [pixi, gl] = both(t, (lib) => {
    const tex = new lib.Texture({ source: new lib.TextureSource({ width: 40, height: 20 }), defaultAnchor: { x: 0.5, y: 1 } })
    const a = new lib.Sprite(tex)
    const b = new lib.Sprite({ texture: tex, anchor: 0.25, eventMode: 'none', label: 'b' })
    const c = new lib.Sprite()
    return [a.label, p2(a.anchor), r4(a.getLocalBounds().rectangle), b.label, p2(b.anchor), b.eventMode, b.roundPixels,
      c.texture === lib.Texture.EMPTY, c.width, c.height, a.allowChildren, new lib.Container().eventMode,
      new lib.Container().interactiveChildren, new lib.Container().hitArea, a.containsPoint({ x: -20, y: -20 }),
      a.containsPoint({ x: 20.5, y: 0 }), [a.visualBounds.minX, a.visualBounds.maxY]]
  })
  assert.deepEqual(gl, pixi)
})

test('TextureSource builds the THREE texture with pixi.js upload state', () => {
  const bitmap = { width: 8, height: 4 }
  const image = new GL.ImageSource({ resource: bitmap })
  let texture = image.getThreeTexture()
  assert.equal(texture.image, bitmap)
  assert.equal(texture.colorSpace, THREE.NoColorSpace)
  assert.equal(texture.flipY, false)
  assert.equal(texture.premultiplyAlpha, true)
  assert.equal(texture.generateMipmaps, false)
  assert.equal(texture.minFilter, THREE.LinearFilter)
  assert.equal(texture.magFilter, THREE.LinearFilter)
  assert.equal(texture.wrapS, THREE.ClampToEdgeWrapping)
  const version = texture.version
  image.scaleMode = 'nearest'
  assert.equal(texture.minFilter, THREE.NearestFilter)
  assert.equal(texture.magFilter, THREE.NearestFilter)
  assert.ok(texture.version > version)
  const smooth = new GL.ImageSource({ resource: bitmap, scaleMode: 'linear', autoGenerateMipmaps: true })
  texture = smooth.getThreeTexture()
  assert.equal(texture.generateMipmaps, true)
  assert.equal(texture.minFilter, THREE.LinearMipmapLinearFilter)
  const raw = new GL.ImageSource({ resource: bitmap, alphaMode: 'premultiplied-alpha' })
  assert.equal(raw.getThreeTexture().premultiplyAlpha, false)
  assert.equal(GL.Texture.EMPTY.source.getThreeTexture(), null)
  assert.ok(GL.Texture.WHITE.source.getThreeTexture().isDataTexture)
  // resize drops the GL storage; the next call builds a new texture for the new size.
  let disposed = 0
  texture = image.getThreeTexture()
  texture.addEventListener('dispose', () => disposed++)
  bitmap.width = 16
  image.update()
  assert.equal(disposed, 1)
  assert.notEqual(image.getThreeTexture(), texture)
  image.destroy()
  assert.equal(image.getThreeTexture(), null)
})

test('BufferImageSource uses single-row update ranges and whole uploads otherwise', () => {
  const width = 4, height = 3
  const source = new GL.BufferImageSource({ resource: new Uint8Array(width * height * 4), width, height,
    format: 'rgba8unorm', alphaMode: 'premultiplied-alpha', scaleMode: 'linear' })
  const texture = source.getThreeTexture()
  assert.ok(texture.isDataTexture)
  assert.equal(texture.premultiplyAlpha, false)
  assert.equal(texture.type, THREE.UnsignedByteType)
  // Before the first upload every update is whole.
  source.update(1, 2)
  assert.deepEqual(texture.updateRanges, [])
  texture.onUpdate(texture) // what three.js calls after uploading
  const v0 = texture.version
  source.update(5, 7)
  assert.deepEqual(texture.updateRanges, [{ start: 20, count: 8 }])
  assert.ok(texture.version > v0)
  texture.onUpdate(texture)
  texture.clearUpdateRanges()
  source.update(3, 9) // spans rows 0..2: whole upload
  assert.deepEqual(texture.updateRanges, [])
  source.update(5, 6) // a whole upload is pending: no range may narrow it
  assert.deepEqual(texture.updateRanges, [])
  texture.onUpdate(texture)
  const next = new Uint8Array(width * height * 4)
  source.resource = next
  source.update(0, 8)
  assert.equal(texture.image.data, next)
  assert.deepEqual(texture.updateRanges, [])
  source.destroy()
})

test('Assets loads once, unloads, and reloads only after the unload finished', async () => {
  const requests = []
  let fail = false
  GL.Assets.reset()
  GL.Assets.loadImageBitmap = async (url) => {
    requests.push(url)
    await new Promise((resolve) => setTimeout(resolve, 5))
    if (fail) throw new Error('404')
    return { width: 16, height: 8 }
  }
  const [a, b] = await Promise.all([GL.Assets.load('/x.webp'), GL.Assets.load({ src: '/x.webp' })])
  assert.equal(a, b)
  assert.equal(requests.length, 1)
  assert.equal(GL.Assets.get('/x.webp'), a)
  assert.equal(a.width, 16)
  assert.equal(a.source.alphaMode, 'premultiply-alpha-on-upload')
  assert.equal(a.source.scaleMode, 'linear')
  assert.equal(a.label, '/x.webp')
  const hd = await GL.Assets.load('/y@2x.webp')
  assert.equal(hd.width, 8)
  const unloading = GL.Assets.unload('/x.webp')
  assert.equal(GL.Assets.get('/x.webp'), undefined)
  const again = GL.Assets.load('/x.webp')
  await unloading
  assert.equal(a.destroyed, true)
  assert.equal(a.source, null)
  const c = await again
  assert.notEqual(c, a)
  assert.equal(c.destroyed, false)
  assert.equal(requests.length, 3)
  fail = true
  await assert.rejects(GL.Assets.load('/z.webp'), /\[Loader\.load\] Failed to load \/z\.webp/)
  fail = false
  const z = await GL.Assets.load('/z.webp')
  assert.equal(z.destroyed, false)
  GL.Assets.reset()
})
