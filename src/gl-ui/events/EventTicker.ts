/*
 * Ported from pixi.js 8.23.0: lib/events/EventTicker.mjs
 * Copyright (c) 2013-2023 Mathew Groves, Chad Engler — MIT License
 *
 * Re-dispatches a synthetic `pointermove` on `document` every `interactionFrequency` ticker deltaTime
 * units while the pointer is still and a hit test touched an `eventMode: 'dynamic'` node (otherwise
 * `pauseUpdate` stays true and nothing is dispatched), exactly as pixi.js.
 *
 * Difference: pixi.js imports its global `Ticker.system`. gl-ui has no ticker in this module; the
 * renderer package (P4) assigns `EventsTicker.systemTicker` (its `Ticker.system` equivalent) before the
 * event system binds a DOM element. Until then `addTickerListener()` adds nothing.
 */
import type { EventSystem } from './EventSystem.ts'

/** pixi.js UPDATE_PRIORITY.INTERACTION. */
export const INTERACTION_PRIORITY = 50

/** The part of pixi.js Ticker the events ticker uses. */
export interface EventsTickerSource {
  add(fn: (ticker: { deltaTime: number }) => void, context?: any, priority?: number): unknown
  remove(fn: (ticker: { deltaTime: number }) => void, context?: any): unknown
}

class EventsTickerClass {
  /** The ticker driving `_tickerUpdate` (pixi.js Ticker.system). Set by the renderer package. */
  systemTicker: EventsTickerSource | null = null
  declare events: EventSystem | null
  declare domElement: HTMLElement | null
  /** Frequency (ticker deltaTime units) of synthetic pointermove re-dispatch. */
  interactionFrequency = 10
  _deltaTime = 0
  _didMove = false
  _tickerAdded = false
  _pauseUpdate = true

  init(events: EventSystem) {
    this.removeTickerListener()
    this.events = events
    this.interactionFrequency = 10
    this._deltaTime = 0
    this._didMove = false
    this._tickerAdded = false
    this._pauseUpdate = true
  }

  get pauseUpdate(): boolean {
    return this._pauseUpdate
  }

  set pauseUpdate(paused: boolean) {
    this._pauseUpdate = paused
  }

  addTickerListener() {
    if (this._tickerAdded || !this.domElement) {
      return
    }
    if (!this.systemTicker) return
    this.systemTicker.add(this._tickerUpdate, this, INTERACTION_PRIORITY)
    this._tickerAdded = true
  }

  removeTickerListener() {
    if (!this._tickerAdded) {
      return
    }
    this.systemTicker?.remove(this._tickerUpdate, this)
    this._tickerAdded = false
  }

  pointerMoved() {
    this._didMove = true
  }

  _update() {
    if (!this.domElement || this._pauseUpdate) {
      return
    }
    if (this._didMove) {
      this._didMove = false
      return
    }
    const rootPointerEvent = (this.events as any)._rootPointerEvent
    if (this.events.supportsTouchEvents && rootPointerEvent.pointerType === 'touch') {
      return
    }
    globalThis.document.dispatchEvent(this.events.supportsPointerEvents
      ? new PointerEvent('pointermove', {
        clientX: rootPointerEvent.clientX,
        clientY: rootPointerEvent.clientY,
        pointerType: rootPointerEvent.pointerType,
        pointerId: rootPointerEvent.pointerId,
      })
      : new MouseEvent('mousemove', {
        clientX: rootPointerEvent.clientX,
        clientY: rootPointerEvent.clientY,
      }))
  }

  _tickerUpdate(ticker: { deltaTime: number }) {
    this._deltaTime += ticker.deltaTime
    if (this._deltaTime < this.interactionFrequency) {
      return
    }
    this._deltaTime = 0
    this._update()
  }

  destroy() {
    this.removeTickerListener()
    this.events = null
    this.domElement = null
    this._deltaTime = 0
    this._didMove = false
    this._tickerAdded = false
    this._pauseUpdate = true
  }
}

/** Singleton, as pixi.js EventsTicker. */
export const EventsTicker = new EventsTickerClass()
