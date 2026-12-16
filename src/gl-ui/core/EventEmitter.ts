/*
 * Ported from eventemitter3 5.0.4 (node_modules/eventemitter3/index.js), which pixi.js 8 uses as the
 * base class of Container, Texture and TextureSource.
 * The MIT License (MIT) Copyright (c) 2014 Arnout Kazemier
 *
 * Storage layout is kept identical on purpose: `_events[type]` holds either one listener record
 * `{ fn, context, once }` or an array of them (no key prefix, as in every engine with
 * Object.create). EventBoundary (P5) reads `_events` directly, exactly as pixi.js does.
 */

/** One registered listener (eventemitter3 `EE`). */
export class EventListenerRecord {
  fn: (...args: any[]) => any
  context: any
  once: boolean

  constructor(fn: (...args: any[]) => any, context: any, once?: boolean) {
    this.fn = fn
    this.context = context
    this.once = once || false
  }
}

function Events() {}
Events.prototype = Object.create(null)

function createEvents(): Record<string, EventListenerRecord | EventListenerRecord[]> {
  return new (Events as any)()
}

function addListener(emitter: EventEmitter, event: string, fn: any, context: any, once: boolean) {
  if (typeof fn !== 'function') throw new TypeError('The listener must be a function')
  const listener = new EventListenerRecord(fn, context || emitter, once)
  const events = emitter._events as any
  if (!events[event]) {
    events[event] = listener
    emitter._eventsCount++
  } else if (!events[event].fn) events[event].push(listener)
  else events[event] = [events[event], listener]
  return emitter
}

function clearEvent(emitter: EventEmitter, event: string) {
  if (--emitter._eventsCount === 0) emitter._events = createEvents()
  else delete emitter._events[event]
}

/** eventemitter3 semantics: on/once/off/emit/removeAllListeners/listenerCount, optional context. */
export class EventEmitter<_EventTypes = any> {
  _events: Record<string, EventListenerRecord | EventListenerRecord[]>
  _eventsCount: number

  constructor() {
    this._events = createEvents()
    this._eventsCount = 0
  }

  eventNames(): string[] {
    const names: string[] = []
    if (this._eventsCount === 0) return names
    for (const name in this._events) names.push(name)
    return names
  }

  listeners(event: string): ((...args: any[]) => any)[] {
    const handlers = this._events[event] as any
    if (!handlers) return []
    if (handlers.fn) return [handlers.fn]
    const out = new Array(handlers.length)
    for (let i = 0; i < handlers.length; i++) out[i] = handlers[i].fn
    return out
  }

  listenerCount(event: string): number {
    const listeners = this._events[event] as any
    if (!listeners) return 0
    if (listeners.fn) return 1
    return listeners.length
  }

  emit(event: string, ...args: any[]): boolean {
    const listeners = this._events[event] as any
    if (!listeners) return false
    if (listeners.fn) {
      if (listeners.once) this.removeListener(event, listeners.fn, undefined, true)
      listeners.fn.apply(listeners.context, args)
    } else {
      // eventemitter3 iterates the array captured at emit time: listeners removed during the
      // emit still run, listeners added during the emit do not.
      const length = listeners.length
      for (let i = 0; i < length; i++) {
        if (listeners[i].once) this.removeListener(event, listeners[i].fn, undefined, true)
        listeners[i].fn.apply(listeners[i].context, args)
      }
    }
    return true
  }

  on(event: string, fn: (...args: any[]) => any, context?: any): this {
    return addListener(this, event, fn, context, false) as this
  }

  addListener(event: string, fn: (...args: any[]) => any, context?: any): this {
    return addListener(this, event, fn, context, false) as this
  }

  once(event: string, fn: (...args: any[]) => any, context?: any): this {
    return addListener(this, event, fn, context, true) as this
  }

  removeListener(event: string, fn?: (...args: any[]) => any, context?: any, once?: boolean): this {
    if (!this._events[event]) return this
    if (!fn) {
      clearEvent(this, event)
      return this
    }
    const listeners = this._events[event] as any
    if (listeners.fn) {
      if (listeners.fn === fn && (!once || listeners.once) && (!context || listeners.context === context)) {
        clearEvent(this, event)
      }
    } else {
      const events: EventListenerRecord[] = []
      for (let i = 0; i < listeners.length; i++) {
        if (listeners[i].fn !== fn || (once && !listeners[i].once) || (context && listeners[i].context !== context)) {
          events.push(listeners[i])
        }
      }
      if (events.length) this._events[event] = events.length === 1 ? events[0] : events
      else clearEvent(this, event)
    }
    return this
  }

  off(event: string, fn?: (...args: any[]) => any, context?: any, once?: boolean): this {
    return this.removeListener(event, fn, context, once)
  }

  removeAllListeners(event?: string): this {
    if (event) {
      if (this._events[event]) clearEvent(this, event)
    } else {
      this._events = createEvents()
      this._eventsCount = 0
    }
    return this
  }
}

export default EventEmitter
