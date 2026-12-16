/*
 * Ported from pixi.js 8.23.0: lib/events/FederatedEvent.mjs
 * Copyright (c) 2013-2023 Mathew Groves, Chad Engler — MIT License
 *
 * Field initialization order and values follow the pixi.js constructor, including its quirk that
 * `eventPhase` starts as `FederatedEvent.prototype.NONE` (undefined: NONE is an instance field).
 * Fields pixi.js only declares in its typings are `declare`d here so they are not own properties until
 * the event system writes them, as in pixi.js.
 */
import { Point } from '../core/math.ts'
import type { Container } from '../core/Container.ts'
import type { EventBoundary } from './EventBoundary.ts'

/** Touch normalized by EventSystem._normalizeToPointerData (pixi.js PixiTouch). */
export interface PixiTouch extends Touch {
  button: number
  buttons: number
  isPrimary: boolean
  width: number
  height: number
  tiltX: number
  tiltY: number
  pointerType: string
  pointerId: number
  pressure: number
  twist: number
  tangentialPressure: number
  layerX: number
  layerY: number
  offsetX: number
  offsetY: number
  isNormalized: boolean
  type: string
  altKey: boolean
  ctrlKey: boolean
  metaKey: boolean
  shiftKey: boolean
}

export class FederatedEvent<N extends UIEvent | PixiTouch = UIEvent | PixiTouch> {
  bubbles = true
  cancelBubble = true
  readonly cancelable = false
  readonly composed = false
  defaultPrevented = false
  eventPhase: number = (FederatedEvent.prototype as any).NONE
  propagationStopped = false
  propagationImmediatelyStopped = false
  layer = new Point()
  page = new Point()
  readonly NONE = 0
  readonly CAPTURING_PHASE = 1
  readonly AT_TARGET = 2
  readonly BUBBLING_PHASE = 3
  readonly manager: EventBoundary | null

  declare currentTarget: Container
  declare isTrusted: boolean
  declare returnValue: boolean
  declare srcElement: EventTarget
  declare target: Container
  declare timeStamp: number
  declare type: string
  declare nativeEvent: N
  declare originalEvent: FederatedEvent<N> | null
  declare path: Container[] | null
  declare detail: number
  declare view: WindowProxy
  declare which: number

  constructor(manager: EventBoundary | null) {
    this.manager = manager
  }

  get layerX(): number { return this.layer.x }
  get layerY(): number { return this.layer.y }
  get pageX(): number { return this.page.x }
  get pageY(): number { return this.page.y }
  /** Fallback for the deprecated `InteractionEvent.data`. */
  get data(): this { return this }

  /** The propagation path for this event (rootTarget first, target last). */
  composedPath(): Container[] {
    if (this.manager && (!this.path || this.path[this.path.length - 1] !== this.target)) {
      this.path = this.target ? this.manager.propagationPath(this.target) : []
    }
    return this.path
  }

  initEvent(_type: string, _bubbles?: boolean, _cancelable?: boolean): void {
    throw new Error('initEvent() is a legacy DOM API. It is not implemented in the Federated Events API.')
  }

  initUIEvent(_typeArg: string, _bubblesArg?: boolean, _cancelableArg?: boolean, _viewArg?: Window | null, _detailArg?: number): void {
    throw new Error('initUIEvent() is a legacy DOM API. It is not implemented in the Federated Events API.')
  }

  preventDefault(): void {
    if (this.nativeEvent instanceof Event && this.nativeEvent.cancelable) {
      this.nativeEvent.preventDefault()
    }
    this.defaultPrevented = true
  }

  stopImmediatePropagation(): void {
    this.propagationImmediatelyStopped = true
  }

  stopPropagation(): void {
    this.propagationStopped = true
  }
}
