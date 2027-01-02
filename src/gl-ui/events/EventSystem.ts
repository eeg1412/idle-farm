/*
 * Ported from pixi.js 8.23.0: lib/events/EventSystem.mjs
 * Copyright (c) 2013-2023 Mathew Groves, Chad Engler — MIT License
 *
 * Binds the DOM listeners pixi.js binds (same targets, types and options), normalizes native
 * mouse/pointer/touch/wheel events into the shared root federated events, maps client coordinates to
 * canvas CSS pixels (mapPositionToPoint) and hands them to `rootBoundary` with
 * `rootTarget = renderer.lastObjectRendered`. Cursor handling follows pixi.js setCursor.
 *
 * Differences from pixi.js (no behavior change for gl-ui users):
 *   - not an extension; the renderer package (P4) constructs it with an object implementing
 *     `EventSystemRenderer`, calls `init(options)` once the canvas and resolution exist, calls
 *     `resolutionChange(resolution)` when the resolution changes and `destroy()` on teardown;
 *   - the default event mode lives in core `eventDefaults.eventMode` (pixi.js
 *     `EventSystem._defaultEventMode`); `EventSystem.defaultEventMode` reads and writes it;
 *   - `EventsTicker.systemTicker` must be provided by the renderer package (see EventTicker.ts).
 */
import { eventDefaults } from '../core/Container.ts'
import type { Container, EventMode } from '../core/Container.ts'
import type { PointData } from '../core/math.ts'
import { EventBoundary } from './EventBoundary.ts'
import { EventsTicker } from './EventTicker.ts'
import type { PixiTouch } from './FederatedEvent.ts'
import { FederatedPointerEvent } from './FederatedPointerEvent.ts'
import { FederatedWheelEvent } from './FederatedWheelEvent.ts'

const MOUSE_POINTER_ID = 1
const TOUCH_TO_POINTER: Record<string, string> = {
  touchstart: 'pointerdown',
  touchend: 'pointerup',
  touchendoutside: 'pointerupoutside',
  touchmove: 'pointermove',
  touchcancel: 'pointercancel',
}

/** pixi.js EventSystemFeatures (plus opt-in `cancel` for native pointercancel/touchcancel). */
export interface EventSystemFeatures {
  move: boolean
  globalMove: boolean
  click: boolean
  wheel: boolean
  cancel?: boolean
}

/** pixi.js EventSystemOptions (the Application/renderer init options read by EventSystem.init). */
export interface EventSystemOptions {
  eventMode?: EventMode
  eventFeatures?: Partial<EventSystemFeatures>
}

/**
 * What EventSystem reads from the renderer (pixi.js Renderer): `canvas` and `resolution` once in
 * init(), `lastObjectRendered` (the container passed to the last render() into the screen) on every
 * DOM event. Events are ignored while `lastObjectRendered` is null/undefined (before the first render).
 */
export interface EventSystemRenderer {
  readonly canvas: HTMLCanvasElement
  readonly resolution: number
  readonly lastObjectRendered: Container | null | undefined
}

export type CursorStyle = string | Record<string, string> | ((mode: string) => void)

export class EventSystem {
  static defaultEventFeatures: EventSystemFeatures = {
    move: true,
    globalMove: true,
    click: true,
    wheel: true,
  }

  /** The default interaction mode for all containers (backed by core `eventDefaults.eventMode`). */
  static get defaultEventMode(): EventMode {
    return eventDefaults.eventMode
  }

  static set defaultEventMode(value: EventMode) {
    eventDefaults.eventMode = value
  }

  declare readonly supportsTouchEvents: boolean
  declare readonly supportsPointerEvents: boolean
  declare domElement: HTMLElement | null
  declare resolution: number
  declare renderer: EventSystemRenderer | null
  declare readonly rootBoundary: EventBoundary
  declare autoPreventDefault: boolean
  declare cursorStyles: Record<string, CursorStyle>
  declare readonly features: EventSystemFeatures
  declare _eventsAdded: boolean
  declare _cancelEventsAdded: boolean
  declare _rootPointerEvent: FederatedPointerEvent
  declare _rootWheelEvent: FederatedWheelEvent
  declare _rootContextMenuEvent: FederatedPointerEvent
  declare _currentCursor: string | null

  constructor(renderer: EventSystemRenderer) {
    const self = this as any
    self.supportsTouchEvents = 'ontouchstart' in globalThis
    self.supportsPointerEvents = !!globalThis.PointerEvent
    this.domElement = null
    this.resolution = 1
    this.renderer = renderer
    self.rootBoundary = new EventBoundary(null)
    EventsTicker.init(this)
    this.autoPreventDefault = true
    this._eventsAdded = false
    this._cancelEventsAdded = false
    this._rootPointerEvent = new FederatedPointerEvent(null)
    this._rootWheelEvent = new FederatedWheelEvent(null)
    this._rootContextMenuEvent = new FederatedPointerEvent(null)
    this.cursorStyles = {
      default: 'inherit',
      pointer: 'pointer',
    }
    self.features = new Proxy({ ...EventSystem.defaultEventFeatures }, {
      set: (target, key, value) => {
        if (key === 'globalMove') {
          this.rootBoundary.enableGlobalMoveEvents = value
        }
        target[key] = value
        if (key === 'cancel' && this._eventsAdded) {
          this._syncCancelEvents()
        }
        return true
      },
    })
    this._onPointerDown = this._onPointerDown.bind(this)
    this._onPointerMove = this._onPointerMove.bind(this)
    this._onPointerUp = this._onPointerUp.bind(this)
    this._onPointerCancel = this._onPointerCancel.bind(this)
    this._onPointerOverOut = this._onPointerOverOut.bind(this)
    this._onContextMenu = this._onContextMenu.bind(this)
    this.onWheel = this.onWheel.bind(this)
  }

  /** pixi.js runner `init`: call once the renderer's canvas and resolution exist. */
  init(options: EventSystemOptions = {}) {
    const { canvas, resolution } = this.renderer
    Object.assign(this.features, options.eventFeatures ?? {})
    this.rootBoundary.enableGlobalMoveEvents = this.features.globalMove
    this.setTargetElement(canvas)
    this.resolution = resolution
    eventDefaults.eventMode = options.eventMode ?? 'passive'
  }

  /** pixi.js runner `resolutionChange`. */
  resolutionChange(resolution: number) {
    this.resolution = resolution
  }

  /** Removes all DOM listeners and detaches the renderer. */
  destroy() {
    EventsTicker.destroy()
    this.setTargetElement(null)
    this.renderer = null
    this._currentCursor = null
  }

  setCursor(mode: string | null | undefined) {
    mode ||= 'default'
    let applyStyles = true
    if (globalThis.OffscreenCanvas && this.domElement instanceof OffscreenCanvas) {
      applyStyles = false
    }
    if (this._currentCursor === mode) {
      return
    }
    this._currentCursor = mode
    const style = this.cursorStyles[mode]
    if (style) {
      switch (typeof style) {
        case 'string':
          if (applyStyles) {
            this.domElement.style.cursor = style
          }
          break
        case 'function':
          style(mode)
          break
        case 'object':
          if (applyStyles) {
            Object.assign(this.domElement.style, style)
          }
          break
      }
    } else if (applyStyles && typeof mode === 'string' && !Object.prototype.hasOwnProperty.call(this.cursorStyles, mode)) {
      this.domElement.style.cursor = mode
    }
  }

  /** The shared root pointer event holding the most recent pointer state. */
  get pointer(): FederatedPointerEvent {
    return this._rootPointerEvent
  }

  _onPointerDown(nativeEvent: MouseEvent | PointerEvent | TouchEvent) {
    if (!this.features.click) return
    this.rootBoundary.rootTarget = this.renderer.lastObjectRendered
    const events = this._normalizeToPointerData(nativeEvent)
    if (this.autoPreventDefault && (events[0] as any).isNormalized) {
      const cancelable = nativeEvent.cancelable || !('cancelable' in nativeEvent)
      if (cancelable) {
        nativeEvent.preventDefault()
      }
    }
    for (let i = 0, j = events.length; i < j; i++) {
      const nativeEvent2 = events[i]
      const federatedEvent = this._bootstrapEvent(this._rootPointerEvent, nativeEvent2)
      this.rootBoundary.mapEvent(federatedEvent)
    }
    this.setCursor(this.rootBoundary.cursor)
  }

  _onPointerMove(nativeEvent: MouseEvent | PointerEvent | TouchEvent) {
    if (!this.features.move) return
    this.rootBoundary.rootTarget = this.renderer.lastObjectRendered
    EventsTicker.pointerMoved()
    const normalizedEvents = this._normalizeToPointerData(nativeEvent)
    for (let i = 0, j = normalizedEvents.length; i < j; i++) {
      const event = this._bootstrapEvent(this._rootPointerEvent, normalizedEvents[i])
      this.rootBoundary.mapEvent(event)
    }
    this.setCursor(this.rootBoundary.cursor)
  }

  _onPointerUp(nativeEvent: MouseEvent | PointerEvent | TouchEvent) {
    if (!this.features.click) return
    this.rootBoundary.rootTarget = this.renderer.lastObjectRendered
    let target = nativeEvent.target
    if (nativeEvent.composedPath && nativeEvent.composedPath().length > 0) {
      target = nativeEvent.composedPath()[0]
    }
    const outside = target !== this.domElement ? 'outside' : ''
    const normalizedEvents = this._normalizeToPointerData(nativeEvent)
    for (let i = 0, j = normalizedEvents.length; i < j; i++) {
      const event = this._bootstrapEvent(this._rootPointerEvent, normalizedEvents[i])
      event.type += outside
      this.rootBoundary.mapEvent(event)
    }
    this.setCursor(this.rootBoundary.cursor)
  }

  _onPointerCancel(nativeEvent: PointerEvent | TouchEvent) {
    if (!this.features.cancel) return
    this.rootBoundary.rootTarget = this.renderer.lastObjectRendered
    const normalizedEvents = this._normalizeToPointerData(nativeEvent)
    for (let i = 0, j = normalizedEvents.length; i < j; i++) {
      const event = this._bootstrapEvent(this._rootPointerEvent, normalizedEvents[i])
      this.rootBoundary.mapEvent(event)
    }
    this.setCursor(this.rootBoundary.cursor)
  }

  _onPointerOverOut(nativeEvent: MouseEvent | PointerEvent | TouchEvent) {
    if (!this.features.click) return
    this.rootBoundary.rootTarget = this.renderer.lastObjectRendered
    const normalizedEvents = this._normalizeToPointerData(nativeEvent)
    for (let i = 0, j = normalizedEvents.length; i < j; i++) {
      const event = this._bootstrapEvent(this._rootPointerEvent, normalizedEvents[i])
      this.rootBoundary.mapEvent(event)
    }
    this.setCursor(this.rootBoundary.cursor)
  }

  /** `contextmenu`: autoPreventDefault does not apply, as in pixi.js. */
  _onContextMenu(nativeEvent: MouseEvent | PointerEvent) {
    if (!this.features.click) return
    this.rootBoundary.rootTarget = this.renderer.lastObjectRendered
    const normalizedEvents = this._normalizeToPointerData(nativeEvent)
    for (let i = 0, j = normalizedEvents.length; i < j; i++) {
      const event = this._bootstrapEvent(this._rootContextMenuEvent, normalizedEvents[i])
      this.rootBoundary.mapEvent(event)
    }
    this.setCursor(this.rootBoundary.cursor)
  }

  /** Passive handler for `wheel`. */
  onWheel(nativeEvent: WheelEvent) {
    if (!this.features.wheel) return
    const wheelEvent = this.normalizeWheelEvent(nativeEvent)
    this.rootBoundary.rootTarget = this.renderer.lastObjectRendered
    this.rootBoundary.mapEvent(wheelEvent)
  }

  /** Sets the DOM element receiving input and (re)binds the listeners; null removes them. */
  setTargetElement(element: HTMLElement | null) {
    this._removeEvents()
    this.domElement = element
    EventsTicker.domElement = element
    this._addEvents()
  }

  _addEvents() {
    if (this._eventsAdded || !this.domElement) {
      return
    }
    EventsTicker.addTickerListener()
    const style = this.domElement.style as any
    if (style) {
      if ((globalThis.navigator as any).msPointerEnabled) {
        style.msContentZooming = 'none'
        style.msTouchAction = 'none'
      } else if (this.supportsPointerEvents) {
        style.touchAction = 'none'
      }
    }
    if (this.supportsPointerEvents) {
      globalThis.document.addEventListener('pointermove', this._onPointerMove, true)
      this.domElement.addEventListener('pointerdown', this._onPointerDown, true)
      this.domElement.addEventListener('pointerleave', this._onPointerOverOut, true)
      this.domElement.addEventListener('pointerover', this._onPointerOverOut, true)
      globalThis.addEventListener('pointerup', this._onPointerUp, true)
    } else {
      globalThis.document.addEventListener('mousemove', this._onPointerMove, true)
      this.domElement.addEventListener('mousedown', this._onPointerDown, true)
      this.domElement.addEventListener('mouseout', this._onPointerOverOut, true)
      this.domElement.addEventListener('mouseover', this._onPointerOverOut, true)
      globalThis.addEventListener('mouseup', this._onPointerUp, true)
      if (this.supportsTouchEvents) {
        this.domElement.addEventListener('touchstart', this._onPointerDown, true)
        this.domElement.addEventListener('touchend', this._onPointerUp, true)
        this.domElement.addEventListener('touchmove', this._onPointerMove, true)
      }
    }
    this.domElement.addEventListener('wheel', this.onWheel, {
      passive: true,
      capture: true,
    })
    this.domElement.addEventListener('contextmenu', this._onContextMenu, true)
    this._syncCancelEvents()
    this._eventsAdded = true
  }

  _syncCancelEvents() {
    if (this.features.cancel) {
      this._addCancelEvents()
    } else {
      this._removeCancelEvents()
    }
  }

  _addCancelEvents() {
    if (this._cancelEventsAdded || !this.domElement) {
      return
    }
    if (this.supportsPointerEvents) {
      globalThis.addEventListener('pointercancel', this._onPointerCancel, true)
    } else if (this.supportsTouchEvents) {
      this.domElement.addEventListener('touchcancel', this._onPointerCancel, true)
    }
    this._cancelEventsAdded = true
  }

  _removeCancelEvents() {
    if (!this._cancelEventsAdded || !this.domElement) {
      return
    }
    if (this.supportsPointerEvents) {
      globalThis.removeEventListener('pointercancel', this._onPointerCancel, true)
    } else if (this.supportsTouchEvents) {
      this.domElement.removeEventListener('touchcancel', this._onPointerCancel, true)
    }
    this._cancelEventsAdded = false
  }

  _removeEvents() {
    if (!this._eventsAdded || !this.domElement) {
      return
    }
    this._removeCancelEvents()
    EventsTicker.removeTickerListener()
    const style = this.domElement.style as any
    if (style) {
      if ((globalThis.navigator as any).msPointerEnabled) {
        style.msContentZooming = ''
        style.msTouchAction = ''
      } else if (this.supportsPointerEvents) {
        style.touchAction = ''
      }
    }
    if (this.supportsPointerEvents) {
      globalThis.document.removeEventListener('pointermove', this._onPointerMove, true)
      this.domElement.removeEventListener('pointerdown', this._onPointerDown, true)
      this.domElement.removeEventListener('pointerleave', this._onPointerOverOut, true)
      this.domElement.removeEventListener('pointerover', this._onPointerOverOut, true)
      globalThis.removeEventListener('pointerup', this._onPointerUp, true)
    } else {
      globalThis.document.removeEventListener('mousemove', this._onPointerMove, true)
      this.domElement.removeEventListener('mousedown', this._onPointerDown, true)
      this.domElement.removeEventListener('mouseout', this._onPointerOverOut, true)
      this.domElement.removeEventListener('mouseover', this._onPointerOverOut, true)
      globalThis.removeEventListener('mouseup', this._onPointerUp, true)
      if (this.supportsTouchEvents) {
        this.domElement.removeEventListener('touchstart', this._onPointerDown, true)
        this.domElement.removeEventListener('touchend', this._onPointerUp, true)
        this.domElement.removeEventListener('touchmove', this._onPointerMove, true)
      }
    }
    this.domElement.removeEventListener('wheel', this.onWheel, true)
    this.domElement.removeEventListener('contextmenu', this._onContextMenu, true)
    this.domElement = null
    this._eventsAdded = false
  }

  /**
   * Client (DOM) coordinates → renderer screen coordinates: scales by backing size / CSS size and
   * divides by resolution (so with autoDensity the result is CSS pixels of the canvas).
   */
  mapPositionToPoint(point: PointData, x: number, y: number) {
    const domElement = this.domElement as HTMLCanvasElement
    const rect = domElement.isConnected ? domElement.getBoundingClientRect() : {
      x: 0,
      y: 0,
      width: domElement.width,
      height: domElement.height,
      left: 0,
      top: 0,
    }
    const resolutionMultiplier = 1 / this.resolution
    point.x = (x - rect.left) * (domElement.width / rect.width) * resolutionMultiplier
    point.y = (y - rect.top) * (domElement.height / rect.height) * resolutionMultiplier
  }

  _normalizeToPointerData(event: TouchEvent | MouseEvent | PointerEvent): PointerEvent[] {
    const normalizedEvents: any[] = []
    if (this.supportsTouchEvents && event instanceof TouchEvent) {
      for (let i = 0, li = event.changedTouches.length; i < li; i++) {
        const touch = event.changedTouches[i] as PixiTouch
        if (typeof touch.button === 'undefined') touch.button = 0
        if (typeof touch.buttons === 'undefined') touch.buttons = 1
        if (typeof touch.isPrimary === 'undefined') {
          touch.isPrimary = event.touches.length === 1 && event.type === 'touchstart'
        }
        if (typeof touch.width === 'undefined') touch.width = touch.radiusX || 1
        if (typeof touch.height === 'undefined') touch.height = touch.radiusY || 1
        if (typeof touch.tiltX === 'undefined') touch.tiltX = 0
        if (typeof touch.tiltY === 'undefined') touch.tiltY = 0
        if (typeof touch.pointerType === 'undefined') touch.pointerType = 'touch'
        if (typeof touch.pointerId === 'undefined') touch.pointerId = touch.identifier || 0
        if (typeof touch.pressure === 'undefined') touch.pressure = touch.force || 0.5
        if (typeof touch.twist === 'undefined') touch.twist = 0
        if (typeof touch.tangentialPressure === 'undefined') touch.tangentialPressure = 0
        if (typeof touch.layerX === 'undefined') touch.layerX = touch.offsetX = touch.clientX
        if (typeof touch.layerY === 'undefined') touch.layerY = touch.offsetY = touch.clientY
        touch.isNormalized = true
        touch.type = event.type
        touch.altKey ??= event.altKey
        touch.ctrlKey ??= event.ctrlKey
        touch.metaKey ??= event.metaKey
        touch.shiftKey ??= event.shiftKey
        normalizedEvents.push(touch)
      }
    } else if (!globalThis.MouseEvent || event instanceof MouseEvent && (!this.supportsPointerEvents || !(event instanceof globalThis.PointerEvent))) {
      const tempEvent = event as any
      if (typeof tempEvent.isPrimary === 'undefined') tempEvent.isPrimary = true
      if (typeof tempEvent.width === 'undefined') tempEvent.width = 1
      if (typeof tempEvent.height === 'undefined') tempEvent.height = 1
      if (typeof tempEvent.tiltX === 'undefined') tempEvent.tiltX = 0
      if (typeof tempEvent.tiltY === 'undefined') tempEvent.tiltY = 0
      if (typeof tempEvent.pointerType === 'undefined') tempEvent.pointerType = 'mouse'
      if (typeof tempEvent.pointerId === 'undefined') tempEvent.pointerId = MOUSE_POINTER_ID
      if (typeof tempEvent.pressure === 'undefined') tempEvent.pressure = 0.5
      if (typeof tempEvent.twist === 'undefined') tempEvent.twist = 0
      if (typeof tempEvent.tangentialPressure === 'undefined') tempEvent.tangentialPressure = 0
      tempEvent.isNormalized = true
      normalizedEvents.push(tempEvent)
    } else {
      normalizedEvents.push(event)
    }
    return normalizedEvents
  }

  /** Fills the shared root wheel event (not persistent across native events). */
  normalizeWheelEvent(nativeEvent: WheelEvent): FederatedWheelEvent {
    const event = this._rootWheelEvent
    this._transferMouseData(event, nativeEvent)
    event.deltaX = nativeEvent.deltaX
    event.deltaY = nativeEvent.deltaY
    event.deltaZ = nativeEvent.deltaZ
    event.deltaMode = nativeEvent.deltaMode
    this.mapPositionToPoint(event.screen, nativeEvent.clientX, nativeEvent.clientY)
    event.global.copyFrom(event.screen)
    event.offset.copyFrom(event.screen)
    event.nativeEvent = nativeEvent
    event.type = nativeEvent.type
    return event
  }

  _bootstrapEvent(event: FederatedPointerEvent, nativeEvent: PointerEvent): FederatedPointerEvent {
    event.originalEvent = null
    event.nativeEvent = nativeEvent
    event.pointerId = nativeEvent.pointerId
    event.width = nativeEvent.width
    event.height = nativeEvent.height
    event.isPrimary = nativeEvent.isPrimary
    event.pointerType = nativeEvent.pointerType
    event.pressure = nativeEvent.pressure
    event.tangentialPressure = nativeEvent.tangentialPressure
    event.tiltX = nativeEvent.tiltX
    event.tiltY = nativeEvent.tiltY
    event.twist = nativeEvent.twist
    this._transferMouseData(event, nativeEvent)
    this.mapPositionToPoint(event.screen, nativeEvent.clientX, nativeEvent.clientY)
    event.global.copyFrom(event.screen)
    event.offset.copyFrom(event.screen)
    event.isTrusted = nativeEvent.isTrusted
    if (event.type === 'pointerleave') {
      event.type = 'pointerout'
    }
    if (event.type.startsWith('mouse')) {
      event.type = event.type.replace('mouse', 'pointer')
    }
    if (event.type.startsWith('touch')) {
      event.type = TOUCH_TO_POINTER[event.type] || event.type
    }
    return event
  }

  _transferMouseData(event: FederatedPointerEvent | FederatedWheelEvent, nativeEvent: MouseEvent) {
    event.isTrusted = nativeEvent.isTrusted
    event.srcElement = nativeEvent.srcElement
    event.timeStamp = performance.now()
    event.type = nativeEvent.type
    event.altKey = nativeEvent.altKey
    event.button = nativeEvent.button
    event.buttons = nativeEvent.buttons
    event.client.x = nativeEvent.clientX
    event.client.y = nativeEvent.clientY
    event.ctrlKey = nativeEvent.ctrlKey
    event.metaKey = nativeEvent.metaKey
    event.movement.x = nativeEvent.movementX
    event.movement.y = nativeEvent.movementY
    event.page.x = nativeEvent.pageX
    event.page.y = nativeEvent.pageY
    event.relatedTarget = null
    event.shiftKey = nativeEvent.shiftKey
  }
}
