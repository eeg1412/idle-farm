/*
 * Ported from pixi.js 8.23.0: lib/events/FederatedMouseEvent.mjs
 * Copyright (c) 2013-2023 Mathew Groves, Chad Engler — MIT License
 */
import { Point } from '../core/math.ts'
import type { PointData } from '../core/math.ts'
import type { Container } from '../core/Container.ts'
import { FederatedEvent } from './FederatedEvent.ts'
import type { PixiTouch } from './FederatedEvent.ts'

export class FederatedMouseEvent extends FederatedEvent<MouseEvent | PointerEvent | PixiTouch> {
  client = new Point()
  movement = new Point()
  /** The offset of the pointer coordinates w.r.t. target Container in world space (not supported, as pixi.js). */
  offset = new Point()
  global = new Point()
  /** Pointer coordinates on the renderer's screen (CSS pixels of the canvas). */
  screen = new Point()

  declare altKey: boolean
  declare button: number
  declare buttons: number
  declare ctrlKey: boolean
  declare metaKey: boolean
  declare relatedTarget: EventTarget | null
  declare shiftKey: boolean

  get clientX(): number { return this.client.x }
  get clientY(): number { return this.client.y }
  get x(): number { return this.clientX }
  get y(): number { return this.clientY }
  get movementX(): number { return this.movement.x }
  get movementY(): number { return this.movement.y }
  get offsetX(): number { return this.offset.x }
  get offsetY(): number { return this.offset.y }
  get globalX(): number { return this.global.x }
  get globalY(): number { return this.global.y }
  get screenX(): number { return this.screen.x }
  get screenY(): number { return this.screen.y }

  /** Converts global coordinates into container-local coordinates (worldTransform inverse). */
  getLocalPosition<P extends PointData = Point>(container: Container, point?: P, globalPos?: PointData): P {
    return container.worldTransform.applyInverse<P>(globalPos || this.global, point)
  }

  getModifierState(key: string): boolean {
    return 'getModifierState' in this.nativeEvent && (this.nativeEvent as MouseEvent).getModifierState(key)
  }

  initMouseEvent(
    _typeArg: string, _canBubbleArg: boolean, _cancelableArg: boolean, _viewArg: Window, _detailArg: number,
    _screenXArg: number, _screenYArg: number, _clientXArg: number, _clientYArg: number, _ctrlKeyArg: boolean,
    _altKeyArg: boolean, _shiftKeyArg: boolean, _metaKeyArg: boolean, _buttonArg: number, _relatedTargetArg: EventTarget,
  ): void {
    throw new Error('Method not implemented.')
  }
}
