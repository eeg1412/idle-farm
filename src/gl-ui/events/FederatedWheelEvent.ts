/*
 * Ported from pixi.js 8.23.0: lib/events/FederatedWheelEvent.mjs
 * Copyright (c) 2013-2023 Mathew Groves, Chad Engler — MIT License
 */
import { FederatedMouseEvent } from './FederatedMouseEvent.ts'

export class FederatedWheelEvent extends FederatedMouseEvent {
  static readonly DOM_DELTA_PIXEL = 0
  static readonly DOM_DELTA_LINE = 1
  static readonly DOM_DELTA_PAGE = 2

  readonly DOM_DELTA_PIXEL = 0
  readonly DOM_DELTA_LINE = 1
  readonly DOM_DELTA_PAGE = 2

  declare deltaMode: number
  declare deltaX: number
  declare deltaY: number
  declare deltaZ: number
}
