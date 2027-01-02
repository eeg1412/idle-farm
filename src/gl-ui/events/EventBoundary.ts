/*
 * Ported from pixi.js 8.23.0: lib/events/EventBoundary.mjs (and lib/utils/logging/warn.mjs for `warn`)
 * Copyright (c) 2013-2023 Mathew Groves, Chad Engler — MIT License
 *
 * Maps upstream events from the EventSystem onto the scene graph: hit testing (eventMode pruning,
 * hitArea, interactiveChildren, mask effects via effects[i].containsPoint), capture/target/bubble
 * propagation, pointerover/out/enter/leave tracking, pointerupoutside from the press target,
 * click/pointertap to the deepest common ancestor of the down and up targets, globalpointermove to
 * every interactive node, and wheel. The algorithm is a line-by-line port; only types were added.
 */
import { EventEmitter } from '../core/EventEmitter.ts'
import { Point } from '../core/math.ts'
import type { PointData } from '../core/math.ts'
import type { Container } from '../core/Container.ts'
import { EventsTicker } from './EventTicker.ts'
import type { FederatedEvent } from './FederatedEvent.ts'
import { FederatedMouseEvent } from './FederatedMouseEvent.ts'
import { FederatedPointerEvent } from './FederatedPointerEvent.ts'
import { FederatedWheelEvent } from './FederatedWheelEvent.ts'

let warnCount = 0
const maxWarnings = 500
function warn(...args: any[]) {
  if (warnCount === maxWarnings) return
  warnCount++
  if (warnCount === maxWarnings) {
    console.warn('PixiJS Warning: too many warnings, no more warnings will be reported to the console by PixiJS.')
  } else {
    console.warn('PixiJS Warning: ', ...args)
  }
}

const PROPAGATION_LIMIT = 2048
const tempHitLocation = new Point()
const tempLocalMapping = new Point()
const handlerKeys: Record<string, string> = Object.create(null)
const captureKeys: Record<string, string> = Object.create(null)

/** Per-pointer state kept by the boundary (pixi.js TrackingData). */
export interface TrackingData {
  pressTargetsByButton: Record<number, Container[]>
  clicksByButton: Record<number, { clickCount: number, target: Container, timeStamp: number }>
  overTargets?: Container[] | null
  overTarget?: Container | null
}

export type EventMapperFn = (e: FederatedEvent) => void

export class EventBoundary {
  declare rootTarget: Container
  /** Emits every dispatched event (except enter/leave/upoutside notifications) after propagation. */
  dispatch = new EventEmitter()
  /** Emit pointermove/touchmove/mousemove on all interactive containers (pixi.js v6 semantics). */
  moveOnAll = false
  /** Enables `globalpointermove`, `globaltouchmove` and `globalmousemove`. */
  enableGlobalMoveEvents = true
  declare cursor: string | null | undefined
  mappingState: Record<string, any> = {
    trackingData: {},
  }
  eventPool: Map<typeof FederatedEvent, FederatedEvent[]> = new Map()
  _allInteractiveElements: Container[] = []
  _hitElements: Container[] = []
  _isPointerMoveEvent = false
  declare mappingTable: Record<string, Array<{ fn: EventMapperFn, priority: number }>>

  constructor(rootTarget?: Container | null) {
    this.rootTarget = rootTarget
    this.hitPruneFn = this.hitPruneFn.bind(this)
    this.hitTestFn = this.hitTestFn.bind(this)
    this.mapPointerDown = this.mapPointerDown.bind(this)
    this.mapPointerMove = this.mapPointerMove.bind(this)
    this.mapPointerOut = this.mapPointerOut.bind(this)
    this.mapPointerOver = this.mapPointerOver.bind(this)
    this.mapPointerUp = this.mapPointerUp.bind(this)
    this.mapPointerUpOutside = this.mapPointerUpOutside.bind(this)
    this.mapPointerCancel = this.mapPointerCancel.bind(this)
    this.mapWheel = this.mapWheel.bind(this)
    this.mapContextMenu = this.mapContextMenu.bind(this)
    this.mappingTable = {}
    this.addEventMapping('pointerdown', this.mapPointerDown)
    this.addEventMapping('pointermove', this.mapPointerMove)
    this.addEventMapping('pointerout', this.mapPointerOut)
    this.addEventMapping('pointerleave', this.mapPointerOut)
    this.addEventMapping('pointerover', this.mapPointerOver)
    this.addEventMapping('pointerup', this.mapPointerUp)
    this.addEventMapping('pointerupoutside', this.mapPointerUpOutside)
    this.addEventMapping('pointercancel', this.mapPointerCancel)
    this.addEventMapping('wheel', this.mapWheel)
    this.addEventMapping('contextmenu', this.mapContextMenu)
  }

  addEventMapping(type: string, fn: EventMapperFn) {
    if (!this.mappingTable[type]) {
      this.mappingTable[type] = []
    }
    this.mappingTable[type].push({
      fn,
      priority: 0,
    })
    this.mappingTable[type].sort((a, b) => a.priority - b.priority)
  }

  dispatchEvent(e: FederatedEvent, type?: string) {
    e.propagationStopped = false
    e.propagationImmediatelyStopped = false
    this.propagate(e, type)
    this.dispatch.emit(type || e.type, e)
  }

  mapEvent(e: FederatedEvent) {
    if (!this.rootTarget) {
      return
    }
    const mappers = this.mappingTable[e.type]
    if (mappers) {
      for (let i = 0, j = mappers.length; i < j; i++) {
        mappers[i].fn(e)
      }
    } else {
      warn(`[EventBoundary]: Event mapping not defined for ${e.type}`)
    }
  }

  hitTest(x: number, y: number): Container {
    EventsTicker.pauseUpdate = true
    const useMove = this._isPointerMoveEvent && this.enableGlobalMoveEvents
    const fn = useMove ? 'hitTestMoveRecursive' : 'hitTestRecursive'
    const invertedPath = (this as any)[fn](
      this.rootTarget,
      this.rootTarget.eventMode,
      tempHitLocation.set(x, y),
      this.hitTestFn,
      this.hitPruneFn,
    ) as Container[] | null
    return invertedPath && invertedPath[0]
  }

  propagate(e: FederatedEvent, type?: string) {
    if (!e.target) {
      return
    }
    const composedPath = e.composedPath()
    e.eventPhase = e.CAPTURING_PHASE
    for (let i = 0, j = composedPath.length - 1; i < j; i++) {
      e.currentTarget = composedPath[i]
      this.notifyTarget(e, type)
      if (e.propagationStopped || e.propagationImmediatelyStopped) return
    }
    e.eventPhase = e.AT_TARGET
    e.currentTarget = e.target
    this.notifyTarget(e, type)
    if (e.propagationStopped || e.propagationImmediatelyStopped) return
    e.eventPhase = e.BUBBLING_PHASE
    for (let i = composedPath.length - 2; i >= 0; i--) {
      e.currentTarget = composedPath[i]
      this.notifyTarget(e, type)
      if (e.propagationStopped || e.propagationImmediatelyStopped) return
    }
  }

  all(e: FederatedEvent, type?: string | string[], targets: Container[] = this._allInteractiveElements) {
    if (targets.length === 0) return
    e.eventPhase = e.BUBBLING_PHASE
    const events = Array.isArray(type) ? type : [type]
    for (let i = targets.length - 1; i >= 0; i--) {
      for (let j = 0; j < events.length; j++) {
        e.currentTarget = targets[i]
        this.notifyTarget(e, events[j])
      }
    }
  }

  propagationPath(target: Container): Container[] {
    const propagationPath = [target]
    for (let i = 0; i < PROPAGATION_LIMIT && (target !== this.rootTarget && target.parent); i++) {
      if (!target.parent) {
        throw new Error('Cannot find propagation path to disconnected target')
      }
      propagationPath.push(target.parent)
      target = target.parent
    }
    propagationPath.reverse()
    return propagationPath
  }

  hitTestMoveRecursive(
    currentTarget: Container,
    eventMode: string,
    location: Point,
    testFn: (container: Container, location: Point) => boolean,
    pruneFn: (container: Container, location: Point) => boolean,
    ignore = false,
  ): Container[] | null {
    let shouldReturn = false
    if (this._interactivePrune(currentTarget)) return null
    if (currentTarget.eventMode === 'dynamic' || eventMode === 'dynamic') {
      EventsTicker.pauseUpdate = false
    }
    if (currentTarget.interactiveChildren && currentTarget.children && currentTarget.children.length > 0) {
      const children = currentTarget.children
      const ignoreChildren = ignore || pruneFn(currentTarget, location)
      for (let i = children.length - 1; i >= 0; i--) {
        const child = children[i]
        const nestedHit = this.hitTestMoveRecursive(
          child,
          this._isInteractive(eventMode) ? eventMode : child.eventMode,
          location,
          testFn,
          pruneFn,
          ignoreChildren,
        )
        if (nestedHit) {
          if (nestedHit.length > 0 && !nestedHit[nestedHit.length - 1].parent) {
            continue
          }
          if (nestedHit.length > 0 || currentTarget.isInteractive()) {
            nestedHit.push(currentTarget)
          }
          if (this._hitElements.length === 0) this._hitElements = nestedHit
          shouldReturn = true
        }
      }
    }
    const isInteractiveMode = this._isInteractive(eventMode)
    const isInteractiveTarget = currentTarget.isInteractive()
    if (isInteractiveTarget) this._allInteractiveElements.push(currentTarget)
    if (ignore || this._hitElements.length > 0) return null
    if (shouldReturn) return this._hitElements
    if (isInteractiveMode && (!pruneFn(currentTarget, location) && testFn(currentTarget, location))) {
      return isInteractiveTarget ? [currentTarget] : []
    }
    return null
  }

  hitTestRecursive(
    currentTarget: Container,
    eventMode: string,
    location: Point,
    testFn: (container: Container, location: Point) => boolean,
    pruneFn: (container: Container, location: Point) => boolean,
  ): Container[] | null {
    if (this._interactivePrune(currentTarget) || pruneFn(currentTarget, location)) {
      return null
    }
    if (currentTarget.eventMode === 'dynamic' || eventMode === 'dynamic') {
      EventsTicker.pauseUpdate = false
    }
    if (currentTarget.interactiveChildren && currentTarget.children) {
      const children = currentTarget.children
      const relativeLocation = location
      for (let i = children.length - 1; i >= 0; i--) {
        const child = children[i]
        const nestedHit = this.hitTestRecursive(
          child,
          this._isInteractive(eventMode) ? eventMode : child.eventMode,
          relativeLocation,
          testFn,
          pruneFn,
        )
        if (nestedHit) {
          if (nestedHit.length > 0 && !nestedHit[nestedHit.length - 1].parent) {
            continue
          }
          const isInteractive = currentTarget.isInteractive()
          if (nestedHit.length > 0 || isInteractive) nestedHit.push(currentTarget)
          return nestedHit
        }
      }
    }
    const isInteractiveMode = this._isInteractive(eventMode)
    const isInteractiveTarget = currentTarget.isInteractive()
    if (isInteractiveMode && testFn(currentTarget, location)) {
      return isInteractiveTarget ? [currentTarget] : []
    }
    return null
  }

  _isInteractive(int: string): boolean {
    return int === 'static' || int === 'dynamic'
  }

  _interactivePrune(container: Container): boolean {
    if (!container || !container.visible || !container.renderable || !container.measurable) {
      return true
    }
    if (container.eventMode === 'none') {
      return true
    }
    if (container.eventMode === 'passive' && !container.interactiveChildren) {
      return true
    }
    return false
  }

  /** Prunes by hitArea (local) and by mask effects (`effect.containsPoint(location, hitTestFn)`). */
  hitPruneFn(container: Container, location: Point): boolean {
    if (container.hitArea) {
      container.worldTransform.applyInverse(location, tempLocalMapping)
      if (!container.hitArea.contains(tempLocalMapping.x, tempLocalMapping.y)) {
        return true
      }
    }
    if (container.effects && container.effects.length) {
      for (let i = 0; i < container.effects.length; i++) {
        const effect = container.effects[i] as any
        if (effect.containsPoint) {
          const effectContainsPoint = effect.containsPoint(location, this.hitTestFn)
          if (!effectContainsPoint) {
            return true
          }
        }
      }
    }
    return false
  }

  hitTestFn(container: Container, location: PointData): boolean {
    if (container.hitArea) {
      return true
    }
    if ((container as any)?.containsPoint) {
      container.worldTransform.applyInverse(location, tempLocalMapping)
      return (container as any).containsPoint(tempLocalMapping)
    }
    return false
  }

  notifyTarget(e: FederatedEvent, type?: string) {
    if (!e.currentTarget.isInteractive()) {
      return
    }
    type ??= e.type
    const handlerKey = handlerKeys[type] ?? (handlerKeys[type] = `on${type}`)
    ;(e.currentTarget as any)[handlerKey]?.(e)
    const key = e.eventPhase === e.CAPTURING_PHASE || e.eventPhase === e.AT_TARGET
      ? captureKeys[type] ?? (captureKeys[type] = `${type}capture`)
      : type
    this._notifyListeners(e, key)
    if (e.eventPhase === e.AT_TARGET) {
      this._notifyListeners(e, type)
    }
  }

  mapPointerDown(from: FederatedEvent) {
    if (!(from instanceof FederatedPointerEvent)) {
      warn('EventBoundary cannot map a non-pointer event as a pointer event')
      return
    }
    const e = this.createPointerEvent(from)
    this.dispatchEvent(e, 'pointerdown')
    if (e.pointerType === 'touch') {
      this.dispatchEvent(e, 'touchstart')
    } else if (e.pointerType === 'mouse' || e.pointerType === 'pen') {
      const isRightButton = e.button === 2
      this.dispatchEvent(e, isRightButton ? 'rightdown' : 'mousedown')
    }
    const trackingData = this.trackingData(from.pointerId)
    trackingData.pressTargetsByButton[from.button] = e.composedPath()
    this.freeEvent(e)
  }

  mapPointerMove(from: FederatedEvent) {
    if (!(from instanceof FederatedPointerEvent)) {
      warn('EventBoundary cannot map a non-pointer event as a pointer event')
      return
    }
    this._allInteractiveElements.length = 0
    this._hitElements.length = 0
    this._isPointerMoveEvent = true
    const e = this.createPointerEvent(from)
    this._isPointerMoveEvent = false
    const isMouse = e.pointerType === 'mouse' || e.pointerType === 'pen'
    const trackingData = this.trackingData(from.pointerId)
    const outTarget = this.findMountedTarget(trackingData.overTargets)
    if (trackingData.overTargets?.length > 0 && outTarget !== e.target) {
      const outType = from.type === 'mousemove' ? 'mouseout' : 'pointerout'
      const outEvent = this.createPointerEvent(from, outType, outTarget)
      this.dispatchEvent(outEvent, 'pointerout')
      if (isMouse) this.dispatchEvent(outEvent, 'mouseout')
      if (!e.composedPath().includes(outTarget)) {
        const leaveEvent = this.createPointerEvent(from, 'pointerleave', outTarget)
        leaveEvent.eventPhase = leaveEvent.AT_TARGET
        while (leaveEvent.target && !e.composedPath().includes(leaveEvent.target)) {
          leaveEvent.currentTarget = leaveEvent.target
          this.notifyTarget(leaveEvent)
          if (isMouse) this.notifyTarget(leaveEvent, 'mouseleave')
          leaveEvent.target = leaveEvent.target.parent
        }
        this.freeEvent(leaveEvent)
      }
      this.freeEvent(outEvent)
    }
    if (outTarget !== e.target) {
      const overType = from.type === 'mousemove' ? 'mouseover' : 'pointerover'
      const overEvent = this.clonePointerEvent(e, overType)
      this.dispatchEvent(overEvent, 'pointerover')
      if (isMouse) this.dispatchEvent(overEvent, 'mouseover')
      let overTargetAncestor = outTarget?.parent
      while (overTargetAncestor && overTargetAncestor !== this.rootTarget.parent) {
        if (overTargetAncestor === e.target) break
        overTargetAncestor = overTargetAncestor.parent
      }
      const didPointerEnter = !overTargetAncestor || overTargetAncestor === this.rootTarget.parent
      if (didPointerEnter) {
        const enterEvent = this.clonePointerEvent(e, 'pointerenter')
        enterEvent.eventPhase = enterEvent.AT_TARGET
        while (enterEvent.target && enterEvent.target !== outTarget && enterEvent.target !== this.rootTarget.parent) {
          enterEvent.currentTarget = enterEvent.target
          this.notifyTarget(enterEvent)
          if (isMouse) this.notifyTarget(enterEvent, 'mouseenter')
          enterEvent.target = enterEvent.target.parent
        }
        this.freeEvent(enterEvent)
      }
      this.freeEvent(overEvent)
    }
    const allMethods: string[] = []
    const allowGlobalPointerEvents = this.enableGlobalMoveEvents ?? true
    this.moveOnAll ? allMethods.push('pointermove') : this.dispatchEvent(e, 'pointermove')
    allowGlobalPointerEvents && allMethods.push('globalpointermove')
    if (e.pointerType === 'touch') {
      this.moveOnAll ? allMethods.splice(1, 0, 'touchmove') : this.dispatchEvent(e, 'touchmove')
      allowGlobalPointerEvents && allMethods.push('globaltouchmove')
    }
    if (isMouse) {
      this.moveOnAll ? allMethods.splice(1, 0, 'mousemove') : this.dispatchEvent(e, 'mousemove')
      allowGlobalPointerEvents && allMethods.push('globalmousemove')
      this.cursor = e.target?.cursor
    }
    if (allMethods.length > 0) {
      this.all(e, allMethods)
    }
    this._allInteractiveElements.length = 0
    this._hitElements.length = 0
    trackingData.overTargets = e.composedPath()
    this.freeEvent(e)
  }

  mapPointerOver(from: FederatedEvent) {
    if (!(from instanceof FederatedPointerEvent)) {
      warn('EventBoundary cannot map a non-pointer event as a pointer event')
      return
    }
    const trackingData = this.trackingData(from.pointerId)
    const e = this.createPointerEvent(from)
    const isMouse = e.pointerType === 'mouse' || e.pointerType === 'pen'
    this.dispatchEvent(e, 'pointerover')
    if (isMouse) this.dispatchEvent(e, 'mouseover')
    if (e.pointerType === 'mouse') this.cursor = e.target?.cursor
    const enterEvent = this.clonePointerEvent(e, 'pointerenter')
    enterEvent.eventPhase = enterEvent.AT_TARGET
    while (enterEvent.target && enterEvent.target !== this.rootTarget.parent) {
      enterEvent.currentTarget = enterEvent.target
      this.notifyTarget(enterEvent)
      if (isMouse) this.notifyTarget(enterEvent, 'mouseenter')
      enterEvent.target = enterEvent.target.parent
    }
    trackingData.overTargets = e.composedPath()
    this.freeEvent(e)
    this.freeEvent(enterEvent)
  }

  mapPointerOut(from: FederatedEvent) {
    if (!(from instanceof FederatedPointerEvent)) {
      warn('EventBoundary cannot map a non-pointer event as a pointer event')
      return
    }
    const trackingData = this.trackingData(from.pointerId)
    if (trackingData.overTargets) {
      const isMouse = from.pointerType === 'mouse' || from.pointerType === 'pen'
      const outTarget = this.findMountedTarget(trackingData.overTargets)
      const outEvent = this.createPointerEvent(from, 'pointerout', outTarget)
      this.dispatchEvent(outEvent)
      if (isMouse) this.dispatchEvent(outEvent, 'mouseout')
      const leaveEvent = this.createPointerEvent(from, 'pointerleave', outTarget)
      leaveEvent.eventPhase = leaveEvent.AT_TARGET
      while (leaveEvent.target && leaveEvent.target !== this.rootTarget.parent) {
        leaveEvent.currentTarget = leaveEvent.target
        this.notifyTarget(leaveEvent)
        if (isMouse) this.notifyTarget(leaveEvent, 'mouseleave')
        leaveEvent.target = leaveEvent.target.parent
      }
      trackingData.overTargets = null
      this.freeEvent(outEvent)
      this.freeEvent(leaveEvent)
    }
    this.cursor = null
  }

  mapPointerUp(from: FederatedEvent) {
    if (!(from instanceof FederatedPointerEvent)) {
      warn('EventBoundary cannot map a non-pointer event as a pointer event')
      return
    }
    const now = performance.now()
    const e = this.createPointerEvent(from)
    this.dispatchEvent(e, 'pointerup')
    if (e.pointerType === 'touch') {
      this.dispatchEvent(e, 'touchend')
    } else if (e.pointerType === 'mouse' || e.pointerType === 'pen') {
      const isRightButton = e.button === 2
      this.dispatchEvent(e, isRightButton ? 'rightup' : 'mouseup')
    }
    const trackingData = this.trackingData(from.pointerId)
    const pressTarget = this.findMountedTarget(trackingData.pressTargetsByButton[from.button])
    let clickTarget = pressTarget
    if (pressTarget && !e.composedPath().includes(pressTarget)) {
      let currentTarget = pressTarget
      while (currentTarget && !e.composedPath().includes(currentTarget)) {
        e.currentTarget = currentTarget
        this.notifyTarget(e, 'pointerupoutside')
        if (e.pointerType === 'touch') {
          this.notifyTarget(e, 'touchendoutside')
        } else if (e.pointerType === 'mouse' || e.pointerType === 'pen') {
          const isRightButton = e.button === 2
          this.notifyTarget(e, isRightButton ? 'rightupoutside' : 'mouseupoutside')
        }
        currentTarget = currentTarget.parent
      }
      delete trackingData.pressTargetsByButton[from.button]
      clickTarget = currentTarget
    }
    if (clickTarget) {
      const clickEvent = this.clonePointerEvent(e, 'click')
      clickEvent.target = clickTarget
      clickEvent.path = null
      if (!trackingData.clicksByButton[from.button]) {
        trackingData.clicksByButton[from.button] = {
          clickCount: 0,
          target: clickEvent.target,
          timeStamp: now,
        }
      }
      const clickHistory = trackingData.clicksByButton[from.button]
      if (clickHistory.target === clickEvent.target && now - clickHistory.timeStamp < 200) {
        ++clickHistory.clickCount
      } else {
        clickHistory.clickCount = 1
      }
      clickHistory.target = clickEvent.target
      clickHistory.timeStamp = now
      clickEvent.detail = clickHistory.clickCount
      if (clickEvent.pointerType === 'mouse') {
        const isRightButton = clickEvent.button === 2
        this.dispatchEvent(clickEvent, isRightButton ? 'rightclick' : 'click')
      } else if (clickEvent.pointerType === 'touch') {
        this.dispatchEvent(clickEvent, 'tap')
      }
      this.dispatchEvent(clickEvent, 'pointertap')
      this.freeEvent(clickEvent)
    }
    this.freeEvent(e)
  }

  mapPointerUpOutside(from: FederatedEvent) {
    if (!(from instanceof FederatedPointerEvent)) {
      warn('EventBoundary cannot map a non-pointer event as a pointer event')
      return
    }
    const trackingData = this.trackingData(from.pointerId)
    const pressTarget = this.findMountedTarget(trackingData.pressTargetsByButton[from.button])
    const e = this.createPointerEvent(from)
    if (pressTarget) {
      let currentTarget = pressTarget
      while (currentTarget) {
        e.currentTarget = currentTarget
        this.notifyTarget(e, 'pointerupoutside')
        if (e.pointerType === 'touch') {
          this.notifyTarget(e, 'touchendoutside')
        } else if (e.pointerType === 'mouse' || e.pointerType === 'pen') {
          this.notifyTarget(e, e.button === 2 ? 'rightupoutside' : 'mouseupoutside')
        }
        currentTarget = currentTarget.parent
      }
      delete trackingData.pressTargetsByButton[from.button]
    }
    this.freeEvent(e)
  }

  mapPointerCancel(from: FederatedEvent) {
    if (!(from instanceof FederatedPointerEvent)) {
      warn('EventBoundary cannot map a non-pointer event as a pointer event')
      return
    }
    const trackingData = this.trackingData(from.pointerId)
    const pressTargets = new Set<Container>()
    for (const button of Object.keys(trackingData.pressTargetsByButton)) {
      const pressTarget = this.findMountedTarget(trackingData.pressTargetsByButton[Number(button)])
      if (pressTarget) pressTargets.add(pressTarget)
      delete trackingData.pressTargetsByButton[Number(button)]
    }
    if (pressTargets.size > 0) {
      for (const pressTarget of pressTargets) {
        const e = this.createPointerEvent(from, 'pointercancel', pressTarget)
        this.dispatchEvent(e, 'pointercancel')
        if (e.pointerType === 'touch') {
          this.dispatchEvent(e, 'touchcancel')
        }
        this.freeEvent(e)
      }
    } else {
      const e = this.createPointerEvent(from, 'pointercancel')
      this.dispatchEvent(e, 'pointercancel')
      if (e.pointerType === 'touch') {
        this.dispatchEvent(e, 'touchcancel')
      }
      this.freeEvent(e)
    }
    if (trackingData.overTargets) {
      this.mapPointerOut(from)
    }
  }

  mapWheel(from: FederatedEvent) {
    if (!(from instanceof FederatedWheelEvent)) {
      warn('EventBoundary cannot map a non-wheel event as a wheel event')
      return
    }
    const wheelEvent = this.createWheelEvent(from)
    this.dispatchEvent(wheelEvent)
    this.freeEvent(wheelEvent)
  }

  mapContextMenu(from: FederatedEvent) {
    if (!(from instanceof FederatedPointerEvent)) {
      warn('EventBoundary cannot map a non-pointer event as a pointer event')
      return
    }
    const e = this.createPointerEvent(from)
    this.dispatchEvent(e, 'contextmenu')
    this.freeEvent(e)
  }

  findMountedTarget(propagationPath: Container[] | null | undefined): Container | null {
    if (!propagationPath) {
      return null
    }
    let currentTarget = propagationPath[0]
    for (let i = 1; i < propagationPath.length; i++) {
      if (propagationPath[i].parent === currentTarget) {
        currentTarget = propagationPath[i]
      } else {
        break
      }
    }
    return currentTarget
  }

  createPointerEvent(from: FederatedPointerEvent, type?: string, target?: Container | null): FederatedPointerEvent {
    const event = this.allocateEvent(FederatedPointerEvent)
    this.copyPointerData(from, event)
    this.copyMouseData(from, event)
    this.copyData(from, event)
    event.nativeEvent = from.nativeEvent
    event.originalEvent = from
    event.target = target ?? this.hitTest(event.global.x, event.global.y) ?? this._hitElements[0]
    if (typeof type === 'string') {
      event.type = type
    }
    return event
  }

  createWheelEvent(from: FederatedWheelEvent): FederatedWheelEvent {
    const event = this.allocateEvent(FederatedWheelEvent)
    this.copyWheelData(from, event)
    this.copyMouseData(from, event)
    this.copyData(from, event)
    event.nativeEvent = from.nativeEvent
    event.originalEvent = from
    event.target = this.hitTest(event.global.x, event.global.y)
    return event
  }

  clonePointerEvent(from: FederatedPointerEvent, type?: string): FederatedPointerEvent {
    const event = this.allocateEvent(FederatedPointerEvent)
    event.nativeEvent = from.nativeEvent
    event.originalEvent = from.originalEvent
    this.copyPointerData(from, event)
    this.copyMouseData(from, event)
    this.copyData(from, event)
    event.target = from.target
    event.path = from.composedPath().slice()
    event.type = type ?? event.type
    return event
  }

  copyWheelData(from: FederatedWheelEvent, to: FederatedWheelEvent) {
    to.deltaMode = from.deltaMode
    to.deltaX = from.deltaX
    to.deltaY = from.deltaY
    to.deltaZ = from.deltaZ
  }

  copyPointerData(from: FederatedEvent, to: FederatedEvent) {
    if (!(from instanceof FederatedPointerEvent && to instanceof FederatedPointerEvent)) return
    to.pointerId = from.pointerId
    to.width = from.width
    to.height = from.height
    to.isPrimary = from.isPrimary
    to.pointerType = from.pointerType
    to.pressure = from.pressure
    to.tangentialPressure = from.tangentialPressure
    to.tiltX = from.tiltX
    to.tiltY = from.tiltY
    to.twist = from.twist
    to.persistentDeviceId = from.persistentDeviceId
  }

  copyMouseData(from: FederatedEvent, to: FederatedEvent) {
    if (!(from instanceof FederatedMouseEvent && to instanceof FederatedMouseEvent)) return
    to.altKey = from.altKey
    to.button = from.button
    to.buttons = from.buttons
    to.client.copyFrom(from.client)
    to.ctrlKey = from.ctrlKey
    to.metaKey = from.metaKey
    to.movement.copyFrom(from.movement)
    to.screen.copyFrom(from.screen)
    to.shiftKey = from.shiftKey
    to.global.copyFrom(from.global)
  }

  copyData(from: FederatedEvent, to: FederatedEvent) {
    to.isTrusted = from.isTrusted
    to.srcElement = from.srcElement
    to.timeStamp = performance.now()
    to.type = from.type
    to.detail = from.detail
    to.view = from.view
    to.which = from.which
    to.layer.copyFrom(from.layer)
    to.page.copyFrom(from.page)
  }

  trackingData(id: number): TrackingData {
    if (!this.mappingState.trackingData[id]) {
      this.mappingState.trackingData[id] = {
        pressTargetsByButton: {},
        clicksByButton: {},
        overTarget: null,
      }
    }
    return this.mappingState.trackingData[id]
  }

  allocateEvent<T extends FederatedEvent>(constructor: new (boundary: EventBoundary) => T): T {
    if (!this.eventPool.has(constructor as any)) {
      this.eventPool.set(constructor as any, [])
    }
    const event = (this.eventPool.get(constructor as any).pop() || new constructor(this)) as T
    event.eventPhase = event.NONE
    event.currentTarget = null
    event.defaultPrevented = false
    event.path = null
    event.target = null
    return event
  }

  freeEvent<T extends FederatedEvent>(event: T) {
    if (event.manager !== this) throw new Error('It is illegal to free an event not managed by this EventBoundary!')
    const constructor = event.constructor as any
    if (!this.eventPool.has(constructor)) {
      this.eventPool.set(constructor, [])
    }
    this.eventPool.get(constructor).push(event)
  }

  /** EventEmitter.emit that stops once `propagationImmediatelyStopped` is set. */
  _notifyListeners(e: FederatedEvent, type: string) {
    const listeners = (e.currentTarget as any)._events[type]
    if (!listeners) return
    if ('fn' in listeners) {
      if (listeners.once) e.currentTarget.removeListener(type, listeners.fn, undefined, true)
      listeners.fn.call(listeners.context, e)
    } else {
      for (let i = 0, j = listeners.length; i < j && !e.propagationImmediatelyStopped; i++) {
        if (listeners[i].once) e.currentTarget.removeListener(type, listeners[i].fn, undefined, true)
        listeners[i].fn.call(listeners[i].context, e)
      }
    }
  }
}
