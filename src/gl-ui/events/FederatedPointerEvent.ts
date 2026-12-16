/*
 * Ported from pixi.js 8.23.0: lib/events/FederatedPointerEvent.mjs
 * Copyright (c) 2013-2023 Mathew Groves, Chad Engler — MIT License
 */
import { FederatedMouseEvent } from './FederatedMouseEvent.ts'

export class FederatedPointerEvent extends FederatedMouseEvent {
  width = 0
  height = 0
  isPrimary = false
  persistentDeviceId = 0

  declare pointerId: number
  declare altitudeAngle: number
  declare azimuthAngle: number
  declare pointerType: string
  declare pressure: number
  declare tangentialPressure: number
  declare tiltX: number
  declare tiltY: number
  declare twist: number

  getCoalescedEvents(): PointerEvent[] {
    if (this.type === 'pointermove' || this.type === 'mousemove' || this.type === 'touchmove') {
      return [this as any]
    }
    return []
  }

  getPredictedEvents(): PointerEvent[] {
    throw new Error('getPredictedEvents is not supported!')
  }
}
