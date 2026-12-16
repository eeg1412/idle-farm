/*
 * Ported from pixi.js 8.23.0: lib/ticker/Ticker.mjs, lib/ticker/TickerListener.mjs, lib/ticker/const.mjs
 * Copyright (c) 2013-2023 Mathew Groves, Chad Engler — MIT License
 *
 * Same semantics as pixi.js: a priority-sorted linked list of listeners (higher priority first, equal
 * priorities in insertion order), listeners receive the ticker itself, `remove(fn, context)` removes
 * every match, a listener removed or added during an update follows pixi.js' linked-list redirect
 * rules, deltaTime = deltaMS × targetFPMS with elapsed time capped by minFPS, and maxFPS throttling.
 */

/** pixi.js UPDATE_PRIORITY (TypeScript enum layout: names to numbers and numbers to names). */
export const UPDATE_PRIORITY = {
  INTERACTION: 50,
  HIGH: 25,
  NORMAL: 0,
  LOW: -25,
  UTILITY: -50,
  50: 'INTERACTION',
  25: 'HIGH',
  0: 'NORMAL',
  [-25]: 'LOW',
  [-50]: 'UTILITY',
} as const

export type TickerCallback<T = any> = (this: T, ticker: Ticker) => any

/** One registered callback (pixi.js TickerListener). */
export class TickerListener {
  next: TickerListener | null = null
  previous: TickerListener | null = null
  priority: number
  _destroyed = false
  _fn: TickerCallback | null
  _context: any
  _once: boolean

  constructor(fn: TickerCallback | null, context: any = null, priority = 0, once = false) {
    this._fn = fn
    this._context = context
    this.priority = priority
    this._once = once
  }

  match(fn: TickerCallback, context: any = null): boolean {
    return this._fn === fn && this._context === context
  }

  emit(ticker: Ticker): TickerListener | null {
    if (this._fn) {
      if (this._context) this._fn.call(this._context, ticker)
      else (this._fn as any)(ticker)
    }
    const redirect = this.next
    if (this._once) this.destroy(true)
    if (this._destroyed) this.next = null
    return redirect
  }

  connect(previous: TickerListener) {
    this.previous = previous
    if (previous.next) previous.next.previous = this
    this.next = previous.next
    previous.next = this
  }

  destroy(hard = false): TickerListener | null {
    this._destroyed = true
    this._fn = null
    this._context = null
    if (this.previous) this.previous.next = this.next
    if (this.next) this.next.previous = this.previous
    const redirect = this.next
    this.next = hard ? null : redirect
    this.previous = null
    return redirect
  }
}

export class Ticker {
  /** Target frames per millisecond (deltaTime 1 = one frame at 60 FPS). */
  static targetFPMS = 0.06
  static _shared: Ticker | undefined
  static _system: Ticker | undefined

  autoStart = false
  deltaTime = 1
  deltaMS: number
  elapsedMS: number
  lastTime = -1
  speed = 1
  started = false
  _requestId: number | null = null
  _maxElapsedMS = 100
  _minElapsedMS = 0
  _protected = false
  _lastFrame = -1
  _head: TickerListener | null
  _tick: (time: number) => void

  constructor() {
    this._head = new TickerListener(null, null, Infinity)
    this.deltaMS = 1 / Ticker.targetFPMS
    this.elapsedMS = 1 / Ticker.targetFPMS
    this._tick = (time: number) => {
      this._requestId = null
      if (this.started) {
        this.update(time)
        if (this.started && this._requestId === null && this._head.next) {
          this._requestId = requestAnimationFrame(this._tick)
        }
      }
    }
  }

  _requestIfNeeded() {
    if (this._requestId === null && this._head.next) {
      this.lastTime = performance.now()
      this._lastFrame = this.lastTime
      this._requestId = requestAnimationFrame(this._tick)
    }
  }

  _cancelIfNeeded() {
    if (this._requestId !== null) {
      cancelAnimationFrame(this._requestId)
      this._requestId = null
    }
  }

  _startIfPossible() {
    if (this.started) this._requestIfNeeded()
    else if (this.autoStart) this.start()
  }

  add<T = any>(fn: TickerCallback<T>, context?: T, priority: number = UPDATE_PRIORITY.NORMAL): this {
    return this._addListener(new TickerListener(fn, context, priority))
  }

  addOnce<T = any>(fn: TickerCallback<T>, context?: T, priority: number = UPDATE_PRIORITY.NORMAL): this {
    return this._addListener(new TickerListener(fn, context, priority, true))
  }

  _addListener(listener: TickerListener): this {
    let current = this._head.next
    let previous = this._head
    if (!current) {
      listener.connect(previous)
    } else {
      while (current) {
        if (listener.priority > current.priority) {
          listener.connect(previous)
          break
        }
        previous = current
        current = current.next
      }
      if (!listener.previous) listener.connect(previous)
    }
    this._startIfPossible()
    return this
  }

  remove<T = any>(fn: TickerCallback<T>, context?: T): this {
    let listener = this._head.next
    while (listener) {
      if (listener.match(fn, context)) listener = listener.destroy()
      else listener = listener.next
    }
    if (!this._head.next) this._cancelIfNeeded()
    return this
  }

  get count(): number {
    if (!this._head) return 0
    let count = 0
    let current = this._head
    while ((current = current.next)) count++
    return count
  }

  start() {
    if (!this.started) {
      this.started = true
      this._requestIfNeeded()
    }
  }

  stop() {
    if (this.started) {
      this.started = false
      this._cancelIfNeeded()
    }
  }

  destroy() {
    if (!this._protected) {
      this.stop()
      let listener = this._head.next
      while (listener) listener = listener.destroy(true)
      this._head.destroy()
      this._head = null
    }
  }

  update(currentTime = performance.now()) {
    let elapsedMS: number
    if (currentTime > this.lastTime) {
      elapsedMS = this.elapsedMS = currentTime - this.lastTime
      if (elapsedMS > this._maxElapsedMS) elapsedMS = this._maxElapsedMS
      elapsedMS *= this.speed
      if (this._minElapsedMS) {
        const delta = currentTime - this._lastFrame | 0
        if (delta < this._minElapsedMS) return
        this._lastFrame = currentTime - delta % this._minElapsedMS
      }
      this.deltaMS = elapsedMS
      this.deltaTime = this.deltaMS * Ticker.targetFPMS
      const head = this._head
      let listener = head.next
      while (listener) listener = listener.emit(this)
      if (!head.next) this._cancelIfNeeded()
    } else {
      this.deltaTime = this.deltaMS = this.elapsedMS = 0
    }
    this.lastTime = currentTime
  }

  get FPS(): number {
    return 1e3 / this.elapsedMS
  }

  get minFPS(): number {
    return 1e3 / this._maxElapsedMS
  }

  set minFPS(fps: number) {
    const minFPMS = Math.min(Math.max(0, fps) / 1e3, Ticker.targetFPMS)
    this._maxElapsedMS = 1 / minFPMS
    if (this._minElapsedMS && fps > this.maxFPS) this.maxFPS = fps
  }

  get maxFPS(): number {
    if (this._minElapsedMS) return Math.round(1e3 / this._minElapsedMS)
    return 0
  }

  set maxFPS(fps: number) {
    if (fps === 0) {
      this._minElapsedMS = 0
    } else {
      if (fps < this.minFPS) this.minFPS = fps
      this._minElapsedMS = 1 / (fps / 1e3)
    }
  }

  /** Auto-starting shared ticker (not destroyable), as pixi.js. */
  static get shared(): Ticker {
    if (!Ticker._shared) {
      const shared = Ticker._shared = new Ticker()
      shared.autoStart = true
      shared._protected = true
    }
    return Ticker._shared
  }

  /** Auto-starting system ticker used by the event system (pixi.js Ticker.system). */
  static get system(): Ticker {
    if (!Ticker._system) {
      const system = Ticker._system = new Ticker()
      system.autoStart = true
      system._protected = true
    }
    return Ticker._system
  }
}
