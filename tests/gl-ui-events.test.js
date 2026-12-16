// Golden tests for gl-ui events (P5): native DOM event sequences are fed to gl-ui's EventSystem port; the
// listener logs, DOM listener registrations, system ticker registrations, canvas cursor changes and native
// preventDefault calls must equal what pixi.js 8.23.0's EventSystem produced for the same sequences over the
// same scene tree. The pixi.js side was recorded into tests/fixtures/gl-ui/events.json (see the README there;
// the recorder installed pixi's FederatedContainer mixin through lib/events/init.mjs and wrapped
// Ticker.system.add/remove into the ticker log). Node has no DOM: a minimal EventTarget-based
// canvas/document/window and stub MouseEvent/PointerEvent/WheelEvent/TouchEvent classes stand in. gl-ui TS
// sources load through Node's type stripping.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import * as GL from '../src/gl-ui/index.ts'
import * as GLE from '../src/gl-ui/events/index.ts'
import { loadGolden } from './fixtures/gl-ui/golden.js'

const golden = loadGolden('events')

// ---------------------------------------------------------------- DOM stubs

const EVENT_DEFAULTS = {
  clientX: 0, clientY: 0, pageX: 0, pageY: 0, movementX: 0, movementY: 0,
  button: 0, buttons: 0, altKey: false, ctrlKey: false, metaKey: false, shiftKey: false,
}
const POINTER_DEFAULTS = {
  pointerId: 0, width: 1, height: 1, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0,
  pointerType: '', isPrimary: false,
}

class StubMouseEvent extends Event {
  constructor(type, init = {}) {
    super(type, { bubbles: true, cancelable: init.cancelable ?? true })
    const { cancelable, path, ...rest } = init
    Object.assign(this, EVENT_DEFAULTS, this.constructor.extraDefaults, rest)
    this._path = path
  }

  composedPath() { return this._path ?? super.composedPath() }
}
class StubPointerEvent extends StubMouseEvent {
  static extraDefaults = POINTER_DEFAULTS
}
class StubWheelEvent extends StubMouseEvent {
  static extraDefaults = { deltaX: 0, deltaY: 0, deltaZ: 0, deltaMode: 0 }
}
class StubTouchEvent extends Event {
  constructor(type, init = {}) {
    super(type, { bubbles: true, cancelable: true })
    this.changedTouches = init.changedTouches ?? []
    this.touches = init.touches ?? []
    this.altKey = false
    this.ctrlKey = false
    this.metaKey = false
    this.shiftKey = false
    this._path = init.path
  }

  composedPath() { return this._path ?? super.composedPath() }
}

let clock = 0
performance.now = () => clock
globalThis.requestAnimationFrame = () => 1
globalThis.cancelAnimationFrame = () => {}
globalThis.MouseEvent = StubMouseEvent
globalThis.WheelEvent = StubWheelEvent

/** Fresh canvas/document/window stubs; `pointer` false installs the mouse + touch environment. */
function installDom({ pointer = true } = {}) {
  const regLog = []
  const handlers = []
  const handlerId = (fn) => {
    let i = handlers.indexOf(fn)
    if (i < 0) { handlers.push(fn); i = handlers.length - 1 }
    return i
  }
  const wrap = (target, name) => {
    const add = target.addEventListener.bind(target)
    const remove = target.removeEventListener.bind(target)
    target.addEventListener = (type, fn, options) => {
      regLog.push([name, 'add', type, handlerId(fn), JSON.stringify(options)])
      add(type, fn, options)
    }
    target.removeEventListener = (type, fn, options) => {
      regLog.push([name, 'remove', type, handlerId(fn), JSON.stringify(options)])
      remove(type, fn, options)
    }
    return target
  }
  const windowTarget = wrap(new EventTarget(), 'window')
  const documentTarget = wrap(new EventTarget(), 'document')
  const canvas = wrap(new EventTarget(), 'canvas')
  canvas.width = 800
  canvas.height = 600
  canvas.isConnected = true
  canvas.getBoundingClientRect = () => ({ x: 10, y: 20, left: 10, top: 20, width: 400, height: 300 })
  const cursorLog = []
  let cursor = ''
  const style = {}
  Object.defineProperty(style, 'cursor', {
    get: () => cursor, set: (value) => { cursor = value; cursorLog.push(value) }, enumerable: true,
  })
  canvas.style = style
  globalThis.document = documentTarget
  globalThis.addEventListener = (...args) => windowTarget.addEventListener(...args)
  globalThis.removeEventListener = (...args) => windowTarget.removeEventListener(...args)
  if (pointer) {
    globalThis.PointerEvent = StubPointerEvent
    delete globalThis.ontouchstart
    delete globalThis.TouchEvent
  } else {
    delete globalThis.PointerEvent
    globalThis.ontouchstart = null
    globalThis.TouchEvent = StubTouchEvent
  }
  return { canvas, windowTarget, documentTarget, regLog, cursorLog, style }
}

function uninstallDom() {
  delete globalThis.document
  delete globalThis.addEventListener
  delete globalThis.removeEventListener
  delete globalThis.PointerEvent
  delete globalThis.ontouchstart
  delete globalThis.TouchEvent
}

// ---------------------------------------------------------------- libraries

const tickerLog = []
GLE.EventsTicker.systemTicker = {
  add: (fn, context, priority) => { tickerLog.push(['add', priority]) },
  remove: () => { tickerLog.push(['remove']) },
}

// The recorded pixi.js run used lib PIXI, PIXI.EventSystem / EventsTicker, a render group updated by
// stage.updateLocalTransform() + updateRenderGroupTransforms(stage.renderGroup, true), and
// PIXI.EventSystem.defaultEventMode.
const LIBS = {
  gl: {
    lib: GL,
    EventSystem: GLE.EventSystem,
    EventsTicker: GLE.EventsTicker,
    renderGroup(stage) {
      stage.isRenderGroup = true
      return () => GL.updateRenderGroup(stage)
    },
    defaultEventMode: () => GLE.EventSystem.defaultEventMode,
  },
}

// ---------------------------------------------------------------- scene

const LISTENED = [
  'pointerdown', 'pointerup', 'pointerupoutside', 'pointertap', 'pointermove', 'globalpointermove',
  'pointerover', 'pointerout', 'pointerenter', 'pointerleave', 'pointercancel', 'wheel', 'click', 'tap',
  'rightclick', 'rightdown', 'rightup', 'rightupoutside', 'mousedown', 'mouseup', 'mouseupoutside',
  'mousemove', 'globalmousemove', 'mouseover', 'mouseout', 'mouseenter', 'mouseleave', 'touchstart',
  'touchend', 'touchendoutside', 'touchmove', 'globaltouchmove', 'contextmenu',
]

const r3 = (v) => Math.round(v * 1000) / 1000

function record(log, tag) {
  return (e) => log.push([tag, e.type, e.target?.label ?? null, e.currentTarget?.label ?? null, e.eventPhase,
    r3(e.global.x), r3(e.global.y), r3(e.screen.x), r3(e.screen.y), e.client.x, e.client.y, e.pointerId,
    e.pointerType, e.isPrimary, e.button, e.buttons, e.detail ?? null, e.deltaY ?? null, e.deltaMode ?? null,
    e.nativeEvent?.type ?? null, e.originalEvent?.type ?? null, e.defaultPrevented])
}

function buildScene(lib, log) {
  const tex = (w, h) => new lib.Texture({ source: new lib.TextureSource({ width: w, height: h }) })
  class Disc extends lib.Container {
    constructor(options, r) { super(options); this.r = r }
    containsPoint(p) { return p.x * p.x + p.y * p.y <= this.r * this.r }
  }
  const nodes = {}
  const add = (parent, node) => {
    nodes[node.label] = node
    return parent ? parent.addChild(node) : node
  }
  const stage = add(null, new lib.Container({ label: 'stage' }))
  const root = add(stage, new lib.Container({ label: 'root', eventMode: 'static' }))
  root.hitArea = new lib.Rectangle(0, 0, 400, 300)
  const panel = add(root, new lib.Container({ label: 'panel' }))
  panel.position.set(20, 20)
  panel.scale.set(1.5)
  const btnA = add(panel, new lib.Sprite({ texture: tex(60, 30), label: 'btnA', eventMode: 'static', cursor: 'pointer' }))
  btnA.position.set(10, 10)
  const icon = add(btnA, new lib.Sprite({ texture: tex(10, 10), label: 'icon', eventMode: 'none' }))
  icon.position.set(5, 5)
  const btnB = add(panel, new lib.Sprite({ texture: tex(60, 30), label: 'btnB', eventMode: 'static', cursor: 'grab' }))
  btnB.position.set(10, 60)
  btnB.rotation = 0.3
  const badge = add(btnB, new Disc({ label: 'badge', eventMode: 'static' }, 8))
  badge.position.set(55, 0)
  const disc = add(panel, new Disc({ label: 'disc', eventMode: 'static', cursor: 'crosshair' }, 20))
  disc.position.set(120, 40)
  const masked = add(root, new lib.Container({ label: 'masked', eventMode: 'static', cursor: 'move' }))
  masked.position.set(200, 50)
  const big = add(masked, new lib.Sprite({ texture: tex(150, 150), label: 'big', eventMode: 'static' }))
  const maskShape = add(root, new lib.Sprite({ texture: tex(50, 50), label: 'maskShape', eventMode: 'static' }))
  maskShape.position.set(220, 70)
  masked.mask = maskShape
  const list = add(root, new lib.Container({ label: 'list', interactiveChildren: false }))
  list.position.set(0, 200)
  add(list, new lib.Sprite({ texture: tex(100, 50), label: 'hiddenRow', eventMode: 'static' }))
  const autoNode = add(root, new lib.Container({ label: 'autoNode', eventMode: 'auto' }))
  autoNode.position.set(300, 200)
  add(autoNode, new lib.Sprite({ texture: tex(40, 40), label: 'autoChild', eventMode: 'static' }))
  const staticParent = add(root, new lib.Container({ label: 'staticParent', eventMode: 'static' }))
  staticParent.position.set(150, 200)
  add(staticParent, new lib.Sprite({ texture: tex(40, 40), label: 'passiveKid', eventMode: 'passive' }))
  const invisible = add(root, new lib.Sprite({ texture: tex(400, 300), label: 'invisible', eventMode: 'static' }))
  invisible.visible = false
  const noRender = add(root, new lib.Sprite({ texture: tex(60, 60), label: 'noRender', eventMode: 'static' }))
  noRender.position.set(100, 250)
  noRender.renderable = false
  const dyn = add(root, new lib.Sprite({ texture: tex(30, 30), label: 'dyn', eventMode: 'dynamic' }))
  dyn.position.set(350, 250)
  const hitOnly = add(root, new lib.Container({ label: 'hitOnly', eventMode: 'static' }))
  hitOnly.position.set(360, 10)
  hitOnly.hitArea = new lib.Rectangle(0, 0, 30, 30)
  add(hitOnly, new lib.Sprite({ texture: tex(100, 100), label: 'hitOnlyKid', eventMode: 'static' }))

  for (const label in nodes) {
    for (const type of LISTENED) {
      nodes[label].on(type, record(log, type))
      nodes[label].on(`${type}capture`, record(log, `${type}capture`))
    }
  }
  btnB.on('pointerdown', (e) => { log.push(['stop', e.currentTarget.label]); e.stopPropagation() })
  btnB.on('pointerdowncapture', (e) => { if (e.pointerType === 'pen') e.stopPropagation() })
  badge.on('pointertap', (e) => { log.push(['stopImmediate']); e.stopImmediatePropagation() })
  badge.on('pointertap', () => log.push(['afterStopImmediate']))
  disc.once('pointerover', () => log.push(['onceOver']))
  disc.onpointertap = (e) => log.push(['onpointertap', e.target.label])
  root.addEventListener('pointerdown', (e) => log.push(['rootCapture', e.pointerType, e.eventPhase]), { capture: true })
  const handlerObject = { handleEvent(e) { log.push(['handleEvent', e.type, this === handlerObject]) } }
  root.addEventListener('pointerup', handlerObject)
  root.addEventListener('wheel', (e) => log.push(['onceWheel', e.deltaY]), { once: true })
  return { stage, nodes }
}

// ---------------------------------------------------------------- runner

// Global coordinates g map to client coordinates g + (10, 20): rect left/top 10/20, CSS 400x300,
// backing 800x600 at resolution 2.
function runScenario(name, script, { pointer = true } = {}) {
  const { lib, EventSystem, EventsTicker, renderGroup, defaultEventMode } = LIBS[name]
  clock = 1000
  tickerLog.length = 0
  const env = installDom({ pointer })
  const log = []
  const { stage, nodes } = buildScene(lib, log)
  const update = renderGroup(stage)
  update()
  const renderer = { canvas: env.canvas, resolution: 2, lastObjectRendered: stage }
  const events = new EventSystem(renderer)
  log.push(['regAtConstruct', env.regLog.length])
  events.init({})
  log.push(['defaultEventMode', defaultEventMode(), env.style.touchAction ?? null])
  const prevented = []
  const send = (native, target) => {
    update()
    ;(target === 'window' ? env.windowTarget : target === 'document' ? env.documentTarget : env.canvas).dispatchEvent(native)
    prevented.push([native.type, native.defaultPrevented])
  }
  const ctx = {
    lib, env, events, renderer, stage, nodes, log, update, EventsTicker,
    tick(ms) { clock += ms },
    pointer(type, gx, gy, init = {}) {
      const native = new StubPointerEvent(type, {
        clientX: gx + 10, clientY: gy + 20, pageX: gx + 10, pageY: gy + 20,
        pointerId: 1, pointerType: 'mouse', isPrimary: true, width: 1, height: 1, pressure: 0.5,
        button: type === 'pointermove' || type === 'pointerover' || type === 'pointerleave' ? -1 : 0,
        buttons: type === 'pointerdown' ? 1 : 0, ...init,
      })
      const target = init.outside ? 'window'
        : type === 'pointermove' ? 'document'
          : type === 'pointerup' || type === 'pointercancel' ? 'window' : 'canvas'
      if (type === 'pointerup' || type === 'pointercancel') {
        native._path = init.outside ? [env.windowTarget] : [env.canvas, env.documentTarget, env.windowTarget]
      }
      send(native, target)
    },
    mouse(type, gx, gy, init = {}) {
      const native = new StubMouseEvent(type, {
        clientX: gx + 10, clientY: gy + 20, pageX: gx + 10, pageY: gy + 20, ...init,
      })
      const target = type === 'mousemove' ? 'document' : type === 'mouseup' ? 'window' : 'canvas'
      if (type === 'mouseup') native._path = init.outside ? [env.windowTarget] : [env.canvas, env.windowTarget]
      send(native, target)
    },
    touch(type, changed, all) {
      const touch = ([id, gx, gy]) => ({ identifier: id, clientX: gx + 10, clientY: gy + 20, pageX: gx + 10, pageY: gy + 20, force: 0.25 })
      const native = new StubTouchEvent(type, { changedTouches: changed.map(touch), touches: all.map(touch) })
      native._path = [env.canvas]
      send(native, 'canvas')
    },
    wheel(gx, gy, init = {}) {
      send(new StubWheelEvent('wheel', { clientX: gx + 10, clientY: gy + 20, deltaY: 120, ...init }), 'canvas')
    },
    contextmenu(gx, gy) {
      send(new StubPointerEvent('contextmenu', { clientX: gx + 10, clientY: gy + 20, pointerId: 1, pointerType: 'mouse', isPrimary: true, button: 2 }), 'canvas')
    },
  }
  try {
    script(ctx)
    log.push(['pointerState', r3(events.pointer.global.x), r3(events.pointer.global.y), events.pointer.pointerId, events.pointer.type])
    events.destroy()
    log.push(['afterDestroy', events.domElement, events.renderer])
  } finally {
    EventsTicker.destroy()
    GLE.EventSystem.defaultEventMode = 'passive'
    uninstallDom()
  }
  return { log, regLog: env.regLog, cursorLog: env.cursorLog, prevented, tickerLog: tickerLog.slice() }
}

/** Runs `script` on gl-ui and compares with the pixi.js run recorded as golden(t)[key]. */
function compare(t, script, options, key = 'pixi') {
  const pixi = golden(t)[key]
  assert.ok(pixi, `recorded pixi.js run ${key}`)
  const gl = runScenario('gl', script, options)
  assert.deepEqual(gl.regLog, pixi.regLog, 'DOM listener registrations')
  assert.deepEqual(gl.tickerLog, pixi.tickerLog, 'system ticker registrations')
  assert.deepEqual(gl.cursorLog, pixi.cursorLog, 'canvas cursor changes')
  assert.deepEqual(gl.prevented, pixi.prevented, 'native preventDefault')
  assert.equal(gl.log.length, pixi.log.length, 'listener log length')
  for (let i = 0; i < pixi.log.length; i++) assert.deepEqual(gl.log[i], pixi.log[i], `listener log entry ${i}`)
  return pixi
}

// btnA covers global (35..125, 35..80); its icon (eventMode none) covers (42.5..57.5, 42.5..57.5).
// disc centre (200, 80) r 30; badge on rotated btnB; masked/big visible only through maskShape
// (220..270, 70..120); list rows ignored; autoChild (300..340, 200..240); passiveKid (150..190, 200..240);
// dyn (350..380, 250..280); hitOnly (360..390, 10..40) clips hitOnlyKid.
const B = { btnA: [60, 50], icon: [50, 50], disc: [200, 80], panelGap: [30, 160], masked: [240, 90],
  bigOutsideMask: [300, 150], hidden: [20, 220], autoChild: [320, 220], passiveKid: [170, 220],
  invisibleOnly: [10, 10], noRender: [110, 260], dyn: [360, 260], hitOnly: [370, 20], hitOnlyOut: [370, 60],
  outside: [399, 299] }

function btnBPoint(ctx) {
  const p = ctx.nodes.btnB.toGlobal({ x: 20, y: 10 })
  return [p.x, p.y]
}

function badgePoint(ctx) {
  const p = ctx.nodes.badge.toGlobal({ x: 2, y: 3 })
  return [p.x, p.y]
}

// ---------------------------------------------------------------- tests

test('scripted pointer, mouse, pen and multi-touch sequences match pixi.js', (t) => {
  const result = compare(t, (ctx) => {
    const { pointer } = ctx
    // Before the first render nothing is mapped.
    ctx.renderer.lastObjectRendered = null
    pointer('pointermove', ...B.btnA)
    pointer('pointerdown', ...B.btnA)
    ctx.renderer.lastObjectRendered = ctx.stage
    pointer('pointerover', ...B.panelGap)
    for (const key of Object.keys(B)) pointer('pointermove', ...B[key])
    pointer('pointermove', ...badgePoint(ctx))
    pointer('pointermove', ...btnBPoint(ctx))
    // Taps, double-click detail and its 200 ms window.
    pointer('pointermove', ...B.btnA)
    pointer('pointerdown', ...B.btnA); ctx.tick(30); pointer('pointerup', ...B.btnA)
    ctx.tick(50)
    pointer('pointerdown', ...B.btnA); ctx.tick(30); pointer('pointerup', ...B.btnA)
    ctx.tick(300)
    pointer('pointerdown', ...B.btnA); pointer('pointerup', ...B.btnA)
    // Down on btnA, up on disc: pointerupoutside up to the common ancestor, tap there.
    pointer('pointerdown', ...B.btnA); pointer('pointermove', ...B.disc); pointer('pointerup', ...B.disc)
    // stopPropagation on btnB, stopImmediatePropagation on badge, onpointertap property.
    pointer('pointerdown', ...badgePoint(ctx)); pointer('pointerup', ...badgePoint(ctx))
    pointer('pointerdown', ...B.disc); pointer('pointerup', ...B.disc)
    // Mask pruning.
    pointer('pointerdown', ...B.masked); pointer('pointerup', ...B.masked)
    pointer('pointerdown', ...B.bigOutsideMask); pointer('pointerup', ...B.bigOutsideMask)
    // Release outside the canvas.
    pointer('pointerdown', ...B.btnA); pointer('pointermove', 500, 500); pointer('pointerup', 500, 500, { outside: true })
    // Leave and re-enter the canvas.
    pointer('pointerleave', 500, 500)
    pointer('pointerover', ...B.disc)
    pointer('pointermove', ...B.disc)
    // Right button and contextmenu.
    pointer('pointerdown', ...B.btnA, { button: 2, buttons: 2 }); pointer('pointerup', ...B.btnA, { button: 2 })
    ctx.contextmenu(...B.btnA)
    // Pen with capture-phase stopPropagation on btnB.
    pointer('pointerdown', ...badgePoint(ctx), { pointerType: 'pen', pointerId: 7 })
    pointer('pointerup', ...badgePoint(ctx), { pointerType: 'pen', pointerId: 7 })
    // Multi-touch.
    pointer('pointerdown', ...B.btnA, { pointerType: 'touch', pointerId: 21, isPrimary: true })
    pointer('pointerdown', ...B.disc, { pointerType: 'touch', pointerId: 22, isPrimary: false })
    pointer('pointermove', ...B.masked, { pointerType: 'touch', pointerId: 21, isPrimary: true, buttons: 1 })
    pointer('pointermove', 205, 85, { pointerType: 'touch', pointerId: 22, isPrimary: false, buttons: 1 })
    pointer('pointerup', 205, 85, { pointerType: 'touch', pointerId: 22, isPrimary: false })
    pointer('pointerup', ...B.masked, { pointerType: 'touch', pointerId: 21, isPrimary: true })
    // pointercancel has no pixi.js mapping: nothing is dispatched.
    pointer('pointerdown', ...B.btnA, { pointerType: 'touch', pointerId: 23, isPrimary: true })
    pointer('pointercancel', ...B.btnA, { pointerType: 'touch', pointerId: 23, isPrimary: true })
    // Press target removed before release: the mounted ancestor gets the tap.
    pointer('pointermove', ...B.btnA)
    pointer('pointerdown', ...B.btnA)
    ctx.nodes.btnA.removeFromParent()
    pointer('pointerup', ...B.btnA)
    ctx.nodes.panel.addChildAt(ctx.nodes.btnA, 0)
    // Over target unmounted while hovered.
    pointer('pointermove', ...B.disc)
    ctx.nodes.disc.removeFromParent()
    pointer('pointermove', ...B.disc)
    // Wheel (once listener on root, deltaMode).
    ctx.wheel(...B.btnA)
    ctx.wheel(...B.masked, { deltaY: -3, deltaMode: 1 })
    ctx.wheel(500, 500)
    // eventMode / hitArea / interactiveChildren changes at runtime.
    ctx.nodes.list.interactiveChildren = true
    pointer('pointerdown', ...B.hidden); pointer('pointerup', ...B.hidden)
    ctx.nodes.root.eventMode = 'passive'
    pointer('pointerdown', ...B.btnA); pointer('pointerup', ...B.btnA)
    ctx.nodes.root.eventMode = 'none'
    pointer('pointerdown', ...B.btnA); pointer('pointerup', ...B.btnA)
    ctx.nodes.root.eventMode = 'static'
    ctx.nodes.root.hitArea = new ctx.lib.Rectangle(0, 0, 100, 100)
    pointer('pointerdown', ...B.disc); pointer('pointerup', ...B.disc)
    pointer('pointermove', ...B.btnA)
  })
  assert.ok(result.log.length > 500, `exercised ${result.log.length} listener calls`)
  assert.ok(result.cursorLog.includes('pointer') && result.cursorLog.includes('crosshair') && result.cursorLog.includes('grab'))
})

test('features, cursorStyles, resolution and target element changes match pixi.js', (t) => {
  compare(t, (ctx) => {
    const { pointer, events } = ctx
    pointer('pointerover', ...B.btnA)
    events.features.globalMove = false
    pointer('pointermove', ...B.disc)
    events.features.globalMove = true
    events.features.move = false
    pointer('pointermove', ...B.btnA)
    events.features.move = true
    events.features.click = false
    pointer('pointerdown', ...B.btnA); pointer('pointerup', ...B.btnA)
    events.features.click = true
    events.features.wheel = false
    ctx.wheel(...B.btnA)
    events.features.wheel = true
    // Cursor styles: object, callback, unknown mode, explicit empty key.
    events.cursorStyles.grab = { cursor: 'all-scroll' }
    events.cursorStyles.crosshair = (mode) => ctx.log.push(['cursorCallback', mode])
    events.cursorStyles.move = ''
    pointer('pointermove', ...badgePoint(ctx))
    pointer('pointermove', ...btnBPoint(ctx))
    pointer('pointermove', ...B.disc)
    pointer('pointermove', ...B.masked)
    ctx.nodes.btnA.cursor = 'help'
    pointer('pointermove', ...B.btnA)
    pointer('pointermove', ...B.panelGap)
    events.setCursor('pointer')
    events.setCursor(undefined)
    // mapPositionToPoint: resolution change and disconnected canvas.
    events.resolutionChange(1)
    pointer('pointermove', ...B.btnA)
    ctx.env.canvas.isConnected = false
    pointer('pointermove', 120, 90)
    const p = new ctx.lib.Point()
    events.mapPositionToPoint(p, 33, 44)
    ctx.log.push(['map', p.x, p.y])
    ctx.env.canvas.isConnected = true
    events.resolutionChange(2)
    events.mapPositionToPoint(p, 33, 44)
    ctx.log.push(['map', p.x, p.y])
    // Rebinding.
    events.setTargetElement(null)
    pointer('pointerdown', ...B.btnA)
    events.setTargetElement(ctx.env.canvas)
    pointer('pointerdown', ...B.btnA); pointer('pointerup', ...B.btnA)
    events.autoPreventDefault = false
    pointer('pointerdown', ...B.btnA)
    // Dispatching a federated event from a node (Container.dispatchEvent).
    const custom = new GLE.FederatedPointerEvent(events.rootBoundary)
    custom.type = 'pointertap'
    custom.global.set(1, 2)
    custom.screen.set(1, 2)
    ctx.nodes.btnA.dispatchEvent(custom)
  })
})

test('eventMode default, dynamic ticker re-dispatch and globalpointermove broadcast match pixi.js', (t) => {
  compare(t, (ctx) => {
    const { pointer, events, EventsTicker } = ctx
    ctx.log.push(['pause', EventsTicker.pauseUpdate])
    pointer('pointermove', ...B.dyn)
    ctx.log.push(['pause', EventsTicker.pauseUpdate])
    EventsTicker._tickerUpdate({ deltaTime: 4 })
    EventsTicker._tickerUpdate({ deltaTime: 6 })
    EventsTicker._tickerUpdate({ deltaTime: 10 })
    ctx.nodes.dyn.position.set(0, 0)
    EventsTicker._tickerUpdate({ deltaTime: 10 })
    ctx.log.push(['pause', EventsTicker.pauseUpdate])
    EventsTicker._tickerUpdate({ deltaTime: 10 })
    // Default event mode from init options applies to nodes without an explicit mode.
    events.init({ eventMode: 'static', eventFeatures: { globalMove: false } })
    const fresh = ctx.nodes.panel.addChild(new ctx.lib.Container({ label: 'fresh' }))
    fresh.hitArea = new ctx.lib.Rectangle(0, 0, 5, 5)
    fresh.on('pointertap', (e) => ctx.log.push(['freshTap', e.target.label, e.currentTarget.label]))
    ctx.log.push(['modes', fresh.eventMode, ctx.nodes.stage.eventMode, ctx.nodes.panel.eventMode, ctx.nodes.panel.interactive])
    pointer('pointermove', 32, 32)
    pointer('pointerdown', 32, 32); pointer('pointerup', 32, 32)
    pointer('pointerdown', ...B.btnA); pointer('pointerup', ...B.btnA)
  })
})

test('mouse + touch event environment (no PointerEvent) matches pixi.js', (t) => {
  const result = compare(t, (ctx) => {
    const { mouse, touch } = ctx
    mouse('mouseover', ...B.btnA)
    mouse('mousemove', ...B.btnA)
    mouse('mousedown', ...B.btnA, { buttons: 1 })
    mouse('mouseup', ...B.btnA)
    mouse('mousedown', ...B.btnA, { buttons: 1 })
    mouse('mousemove', ...B.disc, { buttons: 1 })
    mouse('mouseup', 500, 500, { outside: true })
    mouse('mouseout', 500, 500)
    touch('touchstart', [[5, ...B.btnA]], [[5, ...B.btnA]])
    touch('touchstart', [[6, ...B.disc]], [[5, ...B.btnA], [6, ...B.disc]])
    touch('touchmove', [[5, ...B.masked], [6, 201, 81]], [[5, ...B.masked], [6, 201, 81]])
    touch('touchend', [[6, 201, 81]], [[5, ...B.masked]])
    touch('touchend', [[5, ...B.masked]], [])
    ctx.wheel(...B.disc)
  }, { pointer: false })
  assert.ok(result.log.length > 100, `exercised ${result.log.length} listener calls`)
  assert.ok(result.prevented.some(([type, prevented]) => type === 'touchstart' && prevented))
})

test('randomized pointer streams match pixi.js', (t) => {
  let seed = 12345
  const rnd = () => {
    seed = seed + 0x6D2B79F5 >>> 0
    let t = seed
    t = Math.imul(t ^ t >>> 15, t | 1)
    t ^= t + Math.imul(t ^ t >>> 7, t | 61)
    return ((t ^ t >>> 14) >>> 0) / 4294967296
  }
  for (let round = 0; round < 4; round++) {
    const actions = []
    const points = Object.values(B)
    for (let i = 0; i < 250; i++) {
      const roll = rnd()
      const at = rnd() < 0.7 ? points[Math.floor(rnd() * points.length)] : [rnd() * 420 - 10, rnd() * 320 - 10]
      const id = rnd() < 0.8 ? 1 : 2 + Math.floor(rnd() * 3)
      const pointerType = id === 1 ? (rnd() < 0.9 ? 'mouse' : 'pen') : 'touch'
      const button = rnd() < 0.85 ? 0 : 2
      const type = roll < 0.45 ? 'pointermove' : roll < 0.65 ? 'pointerdown' : roll < 0.85 ? 'pointerup'
        : roll < 0.9 ? 'pointerover' : roll < 0.94 ? 'pointerleave' : roll < 0.97 ? 'wheel' : 'mutate'
      actions.push({ type, at, id, pointerType, button, outside: rnd() < 0.1, dt: Math.floor(rnd() * 250), m: rnd() })
    }
    compare(t, (ctx) => {
      const labels = ['btnA', 'btnB', 'disc', 'badge', 'big', 'autoChild', 'dyn', 'hitOnlyKid']
      const modes = ['none', 'passive', 'auto', 'static', 'dynamic']
      for (const a of actions) {
        ctx.tick(a.dt)
        if (a.type === 'wheel') { ctx.wheel(...a.at, { deltaY: a.dt - 125 }); continue }
        if (a.type === 'mutate') {
          const node = ctx.nodes[labels[Math.floor(a.m * labels.length)]]
          node.eventMode = modes[Math.floor(a.m * 997) % modes.length]
          node.visible = a.dt % 7 !== 0
          continue
        }
        ctx.pointer(a.type, ...a.at, {
          pointerId: a.id, pointerType: a.pointerType, isPrimary: a.id === 1 || a.id === 2,
          button: a.type === 'pointermove' ? -1 : a.button, buttons: a.type === 'pointerdown' ? (a.button === 2 ? 2 : 1) : 0,
          outside: a.type === 'pointerup' && a.outside,
        })
      }
    }, undefined, `round ${round}`)
  }
})

test('listener registration order and options match pixi.js (bound synchronously in init)', (t) => {
  const pixi = golden(t).pixi
  const gl = runScenario('gl', () => {})
  assert.deepEqual(gl.regLog, pixi.regLog)
  assert.deepEqual(pixi.regLog.slice(0, 7).map((r) => r.slice(0, 3).concat(r[4])), [
    ['document', 'add', 'pointermove', 'true'],
    ['canvas', 'add', 'pointerdown', 'true'],
    ['canvas', 'add', 'pointerleave', 'true'],
    ['canvas', 'add', 'pointerover', 'true'],
    ['window', 'add', 'pointerup', 'true'],
    ['canvas', 'add', 'wheel', '{"passive":true,"capture":true}'],
    ['canvas', 'add', 'contextmenu', 'true'],
  ])
  assert.deepEqual(gl.log.slice(0, 2), [['regAtConstruct', 0], ['defaultEventMode', 'passive', 'none']])
  const touchPixi = golden(t).touchPixi
  const touchGl = runScenario('gl', () => {}, { pointer: false })
  assert.deepEqual(touchGl.regLog, touchPixi.regLog)
})
