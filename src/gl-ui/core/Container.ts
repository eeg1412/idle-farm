/*
 * Ported from pixi.js 8.23.0:
 *   lib/scene/container/Container.mjs and its mixins (childrenHelperMixin, toLocalGlobalMixin, measureMixin,
 *   effectsMixin, findMixin, getGlobalMixin, collectRenderablesMixin),
 *   lib/rendering/mask/stencil/StencilMask.mjs, lib/rendering/mask/utils/addMaskBounds.mjs,
 *   lib/rendering/mask/utils/addMaskLocalBounds.mjs,
 *   lib/events/FederatedEventTarget.mjs (eventMode / interactive / addEventListener part)
 * Copyright (c) 2013-2023 Mathew Groves, Chad Engler — MIT License
 *
 * Differences from pixi.js (deliberate, no live caller depends on them):
 *   - One render group only: the stage (see scene.ts). Nested render groups throw.
 *   - No sortableChildren/zIndex, blendMode, filters, cacheAsTexture, culling, render layers, onRender.
 *   - Every mask is a stencil mask (pixi.js would use an alpha mask for a Sprite mask).
 *   - Transforms are refreshed by updateRenderGroup() (scene.ts) instead of RenderGroup.childrenToUpdate;
 *     the results (relativeGroupTransform, groupColor, groupAlpha, groupColorAlpha, globalDisplayStatus)
 *     are identical, and `worldTransform` keeps pixi.js' "valid as of the last render" semantics.
 */
import { EventEmitter } from './EventEmitter.ts'
import { Bounds, getGlobalBounds, getLocalBounds, matrixPool, boundsPool, updateTransformBackwards } from './Bounds.ts'
import type { ChildrenChangeData } from './Bounds.ts'
import { checkChildrenDidChange } from './Bounds.ts'
import { DEG_TO_RAD, Matrix, ObservablePoint, Point, RAD_TO_DEG, Rectangle } from './math.ts'
import type { PointData } from './math.ts'
import { bgr2rgb, multiplyColors } from './color.ts'
import { uid } from './Texture.ts'
import type { RenderCollector } from './types.ts'

export const UPDATE_COLOR = 1
export const UPDATE_BLEND = 2
export const UPDATE_VISIBLE = 4
export const UPDATE_TRANSFORM = 8

export type EventMode = 'none' | 'passive' | 'auto' | 'static' | 'dynamic'

/**
 * Shared mutable defaults. P5's EventSystem.defaultEventMode must read/write `eventDefaults.eventMode`
 * (pixi.js default: 'passive').
 */
export const eventDefaults: { eventMode: EventMode } = { eventMode: 'passive' }

/**
 * Bumped by every change that can alter a rendered frame: transform, color/alpha, visibility,
 * structure (add/remove/reorder), masks, and view updates (geometry/texture/anchor). A renderer may
 * skip a frame when the value equals the one it last rendered. Detached nodes bump it too.
 */
export const sceneState = { version: 0 }

/** Data of a render group root (only the stage in gl-ui). */
export class RenderGroup {
  root: Container
  /** = root.localTransform as of the last updateRenderGroup(); the shader's world matrix uniform. */
  worldTransform = new Matrix()
  /** BGR of the root's tint. */
  worldColor = 0xffffff
  /** Root alpha clamped to 0..1. */
  worldAlpha = 1
  /** ABGR of worldColor + worldAlpha; the shader's world color uniform (pixi.js uWorldColorAlpha). */
  worldColorAlpha = 0xffffffff

  constructor(root: Container) { this.root = root }
}

const defaultSkew = new ObservablePoint(null)
const defaultPivot = new ObservablePoint(null)
const defaultScale = new ObservablePoint(null, 1, 1)
const defaultOrigin = new ObservablePoint(null)

function setParentRenderGroup(node: Container, group: RenderGroup | null) {
  node.parentRenderGroup = group
  const children = node.children
  for (let i = 0; i < children.length; i++) setParentRenderGroup(children[i], group)
}

/** Marks every ancestor so updateRenderGroup() descends to `node`. */
function flagAncestors(node: Container) {
  let parent = node.parent
  while (parent && !parent._childDidChange) {
    parent._childDidChange = true
    parent = parent.parent
  }
}

function parseTint(value: any): number {
  if (value === null || value === undefined) return 0xffffff
  if (typeof value === 'number') return value
  if (typeof value === 'string') {
    let hex = value.trim().replace(/^#|^0x/i, '')
    if (hex.length === 3) hex = hex.replace(/./g, (c) => c + c)
    const parsed = parseInt(hex.slice(0, 6), 16)
    return Number.isNaN(parsed) ? 0xffffff : parsed
  }
  if (Array.isArray(value) || ArrayBuffer.isView(value)) {
    const v = value as ArrayLike<number>
    return (Math.round(v[0] * 255) << 16) + (Math.round(v[1] * 255) << 8) + Math.round(v[2] * 255)
  }
  return 0xffffff
}

/** pixi.js StencilMask: the effect object stored in `container.effects` for `container.mask = node`. */
export class StencilMask {
  priority = 0
  pipe = 'stencilMask'
  mask: Container | null = null

  constructor(mask?: Container) {
    if (mask) this.init(mask)
  }

  init(mask: Container) {
    this.mask = mask
    this.mask.includeInBuild = false
    this.mask.measurable = false
  }

  reset() {
    if (this.mask === null) return
    this.mask.measurable = true
    this.mask.includeInBuild = true
    this.mask = null
  }

  addBounds(bounds: Bounds, skipUpdateTransform?: boolean) {
    const mask = this.mask
    const boundsToMask = tempMaskBounds
    mask.measurable = true
    getGlobalBounds(mask, skipUpdateTransform, boundsToMask)
    bounds.addBoundsMask(boundsToMask)
    mask.measurable = false
  }

  addLocalBounds(bounds: Bounds, localRoot: Container) {
    const mask = this.mask
    const boundsToMask = boundsPool.get()
    mask.measurable = true
    const tempMatrix = matrixPool.get().identity()
    const relativeMask = getMatrixRelativeToParent(mask, localRoot, tempMatrix)
    getLocalBounds(mask, boundsToMask, relativeMask)
    mask.measurable = false
    bounds.addBoundsMask(boundsToMask)
    matrixPool.return(tempMatrix)
    boundsPool.return(boundsToMask)
  }

  /** Hit testing (EventBoundary): the point must hit the mask node itself. */
  containsPoint(point: PointData, hitTestFn: (container: Container, point: PointData) => boolean): boolean {
    return hitTestFn(this.mask, point)
  }

  destroy() { this.reset() }
}
const tempMaskBounds = new Bounds()

function getMatrixRelativeToParent(target: Container, root: Container, matrix: Matrix): Matrix {
  if (!target) {
    console.warn('Mask bounds, renderable is not inside the root container')
    return matrix
  }
  if (target !== root) {
    getMatrixRelativeToParent(target.parent, root, matrix)
    target.updateLocalTransform()
    matrix.append(target.localTransform)
  }
  return matrix
}

export interface ContainerOptions {
  label?: string
  eventMode?: EventMode
  children?: Container[]
  parent?: Container
  x?: number
  y?: number
  position?: PointData
  scale?: PointData | number
  pivot?: PointData | number
  rotation?: number
  angle?: number
  alpha?: number
  visible?: boolean
  renderable?: boolean
  tint?: number
  cursor?: string
  hitArea?: any
  interactiveChildren?: boolean
  [key: string]: any
}

export interface DestroyOptions {
  children?: boolean
  texture?: boolean
  textureSource?: boolean
  context?: boolean
  style?: boolean
}

/**
 * The 2D scene node. Events: 'added'(parent), 'removed'(parent), 'childAdded'(child, container, index),
 * 'childRemoved'(child, container, index), 'destroyed'(container), 'visibleChanged'(visible), and any
 * pointer events dispatched by the event system (P5).
 */
export class Container extends EventEmitter {
  uid: number = uid('renderable')
  label: string | null = null
  children: Container[] = []
  parent: Container | null = null
  destroyed = false
  allowChildren = true

  // ---- render group bookkeeping ----
  renderGroup: RenderGroup | null = null
  parentRenderGroup: RenderGroup | null = null
  /** Set while the node or its subtree has pending transform/color/visibility work. */
  didChange = false
  /** Set on ancestors of changed nodes so updateRenderGroup() can skip clean subtrees. */
  _childDidChange = false
  _updateFlags = 15

  // ---- transform ----
  localTransform = new Matrix()
  /** Transform relative to the render group root (pixi.js relativeGroupTransform). */
  relativeGroupTransform = new Matrix()
  /** relativeGroupTransform, or an identity matrix for the render group root. */
  groupTransform: Matrix = this.relativeGroupTransform
  _worldTransform: Matrix | null = null
  _position: ObservablePoint = new ObservablePoint(this, 0, 0)
  _scale: ObservablePoint = defaultScale
  _pivot: ObservablePoint = defaultPivot
  _origin: ObservablePoint = defaultOrigin
  _skew: ObservablePoint = defaultSkew
  _cx = 1
  _sx = 0
  _cy = 0
  _sy = 1
  _rotation = 0

  // ---- color / visibility ----
  /** BGR tint. */
  localColor = 0xffffff
  localAlpha = 1
  /** Alpha relative to the render group root, clamped at every level. */
  groupAlpha = 1
  /** BGR tint relative to the render group root. */
  groupColor = 0xffffff
  /** ABGR = groupColor + (groupAlpha * 255 | 0) << 24; the vertex color of sprites. */
  groupColorAlpha = 0xffffffff
  /** Bits: 1 renderable, 2 visible, 4 not culled. */
  localDisplayStatus = 7
  /** localDisplayStatus ANDed down the parent chain (7 = drawable). */
  globalDisplayStatus = 7

  // ---- change ticks (bounds caches, renderer caches) ----
  _didContainerChangeTick = 0
  _didViewChangeTick = 0
  _didLocalTransformChangeId = -1
  _localBoundsCacheData: (ChildrenChangeData & { localBounds: Bounds }) | null = null

  // ---- effects (mask) ----
  effects: StencilMask[] = []
  _maskEffect: StencilMask | null = null
  _maskOptions = { inverse: false, channel: 'red' }
  /** False while the node is used as a mask: it is drawn only into the stencil. */
  includeInBuild = true
  /** False while the node is used as a mask: it is skipped by bounds and hit testing. */
  measurable = true
  /** Fixed bounds overriding children/geometry (pixi.js boundsArea). */
  boundsArea: Rectangle | null = null
  /** Non-null on drawable nodes (ViewContainer subclasses): 'sprite', 'graphics', 'text', ... */
  renderPipeId: string | null = null

  // ---- events ----
  _internalEventMode: EventMode | undefined = undefined
  interactiveChildren = true
  hitArea: { contains(x: number, y: number): boolean } | null = null
  cursor: string | undefined = undefined

  constructor(options: ContainerOptions = {}) {
    super()
    for (const key in options) {
      if (key !== 'children' && key !== 'parent' && key !== 'effects' && options[key] !== undefined) {
        (this as any)[key] = options[key]
      }
    }
    options.children?.forEach((child) => this.addChild(child))
    options.parent?.addChild(this)
  }

  // ------------------------------------------------------------------ children

  addChild<U extends Container[]>(...children: U): U[0] {
    if (children.length > 1) {
      for (let i = 0; i < children.length; i++) this.addChild(children[i])
      return children[0]
    }
    const child = children[0]
    const renderGroup = this.renderGroup || this.parentRenderGroup
    if (child.parent === this) {
      this.children.splice(this.children.indexOf(child), 1)
      this.children.push(child)
      sceneState.version++
      return child
    }
    if (child.parent) child.parent.removeChild(child)
    this.children.push(child)
    child.parent = this
    child.didChange = true
    child._updateFlags = 15
    flagAncestors(child)
    if (renderGroup) setParentRenderGroup(child, renderGroup)
    sceneState.version++
    this.emit('childAdded', child, this, this.children.length - 1)
    child.emit('added', this)
    this._didViewChangeTick++
    return child
  }

  addChildAt<U extends Container>(child: U, index: number): U {
    const { children } = this
    if (index < 0 || index > children.length) {
      throw new Error(`${child}addChildAt: The index ${index} supplied is out of bounds ${children.length}`)
    }
    const sameParent = child.parent === this
    if (child.parent) {
      const currentIndex = child.parent.children.indexOf(child)
      if (sameParent) {
        if (currentIndex === index) return child
        child.parent.children.splice(currentIndex, 1)
      } else {
        child.removeFromParent()
      }
    }
    if (index === children.length) children.push(child)
    else children.splice(index, 0, child)
    sceneState.version++
    if (sameParent) return child
    const renderGroup = this.renderGroup || this.parentRenderGroup
    child.parent = this
    child.didChange = true
    child._updateFlags = 15
    flagAncestors(child)
    if (renderGroup) setParentRenderGroup(child, renderGroup)
    this.emit('childAdded', child, this, index)
    child.emit('added', this)
    return child
  }

  removeChild<U extends Container[]>(...children: U): U[0] {
    if (children.length > 1) {
      for (let i = 0; i < children.length; i++) this.removeChild(children[i])
      return children[0]
    }
    const child = children[0]
    const index = this.children.indexOf(child)
    if (index > -1) {
      this._didViewChangeTick++
      this.children.splice(index, 1)
      if (this.renderGroup || this.parentRenderGroup) setParentRenderGroup(child, null)
      child.parent = null
      sceneState.version++
      this.emit('childRemoved', child, this, index)
      child.emit('removed', this)
    }
    return child
  }

  removeChildren(beginIndex = 0, endIndex?: number): Container[] {
    const end = endIndex ?? this.children.length
    const range = end - beginIndex
    const removed: Container[] = []
    if (range > 0 && range <= end) {
      for (let i = end - 1; i >= beginIndex; i--) {
        const child = this.children[i]
        if (!child) continue
        removed.push(child)
        child.parent = null
      }
      this.children.splice(beginIndex, range)
      if (this.renderGroup || this.parentRenderGroup) {
        for (let i = 0; i < removed.length; i++) setParentRenderGroup(removed[i], null)
      }
      sceneState.version++
      for (let i = 0; i < removed.length; ++i) {
        const child = removed[i]
        this.emit('childRemoved', child, this, i)
        removed[i].emit('removed', this)
      }
      if (removed.length > 0) this._didViewChangeTick++
      return removed
    } else if (range === 0 && this.children.length === 0) {
      return removed
    }
    throw new RangeError('removeChildren: numeric values are outside the acceptable range.')
  }

  removeChildAt<U extends Container>(index: number): U {
    const child = this.getChildAt(index)
    return this.removeChild(child) as U
  }

  getChildAt<U extends Container>(index: number): U {
    if (index < 0 || index >= this.children.length) throw new Error(`getChildAt: Index (${index}) does not exist.`)
    return this.children[index] as U
  }

  setChildIndex(child: Container, index: number) {
    if (index < 0 || index >= this.children.length) {
      throw new Error(`The index ${index} supplied is out of bounds ${this.children.length}`)
    }
    this.getChildIndex(child)
    this.addChildAt(child, index)
  }

  getChildIndex(child: Container): number {
    const index = this.children.indexOf(child)
    if (index === -1) throw new Error('The supplied Container must be a child of the caller')
    return index
  }

  swapChildren(child: Container, child2: Container) {
    if (child === child2) return
    const index1 = this.getChildIndex(child)
    const index2 = this.getChildIndex(child2)
    this.children[index1] = child2
    this.children[index2] = child
    this._didContainerChangeTick++
    sceneState.version++
  }

  removeFromParent() {
    this.parent?.removeChild(this)
  }

  getChildByLabel(label: string | RegExp, deep = false): Container | null {
    const children = this.children
    for (let i = 0; i < children.length; i++) {
      const child = children[i]
      if (child.label === label || label instanceof RegExp && label.test(child.label)) return child
    }
    if (deep) {
      for (let i = 0; i < children.length; i++) {
        const found = children[i].getChildByLabel(label, true)
        if (found) return found
      }
    }
    return null
  }

  getChildrenByLabel(label: string | RegExp, deep = false, out: Container[] = []): Container[] {
    const children = this.children
    for (let i = 0; i < children.length; i++) {
      const child = children[i]
      if (child.label === label || label instanceof RegExp && label.test(child.label)) out.push(child)
    }
    if (deep) {
      for (let i = 0; i < children.length; i++) children[i].getChildrenByLabel(label, true, out)
    }
    return out
  }

  // ------------------------------------------------------------------ change tracking

  /** ObservablePoint observer: position/scale/pivot/skew/origin changed. */
  _onUpdate(point?: ObservablePoint) {
    if (point && point === this._skew) this._updateSkew()
    this._didContainerChangeTick++
    sceneState.version++
    if (this.didChange) return
    this.didChange = true
    flagAncestors(this)
  }

  // ------------------------------------------------------------------ render group

  get isRenderGroup(): boolean { return !!this.renderGroup }
  set isRenderGroup(value: boolean) {
    if (!!this.renderGroup === value) return
    if (value) this.enableRenderGroup()
    else this.disableRenderGroup()
  }

  /** Makes this node a render group root (gl-ui supports exactly one level: the stage). */
  enableRenderGroup() {
    if (this.renderGroup) return
    if (this.parentRenderGroup) throw new Error('[gl-ui] nested render groups are not supported')
    this.renderGroup = new RenderGroup(this)
    this.groupTransform = Matrix.IDENTITY
    const children = this.children
    for (let i = 0; i < children.length; i++) setParentRenderGroup(children[i], this.renderGroup)
    this.didChange = true
    sceneState.version++
  }

  disableRenderGroup() {
    if (!this.renderGroup) return
    this.renderGroup = null
    this.groupTransform = this.relativeGroupTransform
    const children = this.children
    for (let i = 0; i < children.length; i++) setParentRenderGroup(children[i], null)
    sceneState.version++
  }

  /**
   * World transform as of the last updateRenderGroup() (pixi.js semantics: stale between renders and
   * for nodes outside a rendered stage). Use getGlobalTransform()/toGlobal()/toLocal() for fresh values.
   */
  get worldTransform(): Matrix {
    this._worldTransform || (this._worldTransform = new Matrix())
    if (this.renderGroup) {
      this._worldTransform.copyFrom(this.renderGroup.worldTransform)
    } else if (this.parentRenderGroup) {
      this._worldTransform.appendFrom(this.relativeGroupTransform, this.parentRenderGroup.worldTransform)
    }
    return this._worldTransform
  }

  // ------------------------------------------------------------------ transform properties

  get x(): number { return this._position.x }
  set x(value: number) { this._position.x = value }

  get y(): number { return this._position.y }
  set y(value: number) { this._position.y = value }

  get position(): ObservablePoint { return this._position }
  set position(value: PointData) { this._position.copyFrom(value) }

  get rotation(): number { return this._rotation }
  set rotation(value: number) {
    if (this._rotation !== value) {
      this._rotation = value
      this._onUpdate(this._skew)
    }
  }

  get angle(): number { return this.rotation * RAD_TO_DEG }
  set angle(value: number) { this.rotation = value * DEG_TO_RAD }

  get pivot(): ObservablePoint {
    if (this._pivot === defaultPivot) this._pivot = new ObservablePoint(this, 0, 0)
    return this._pivot
  }
  set pivot(value: PointData | number) {
    if (this._pivot === defaultPivot) this._pivot = new ObservablePoint(this, 0, 0)
    typeof value === 'number' ? this._pivot.set(value) : this._pivot.copyFrom(value)
  }

  get skew(): ObservablePoint {
    if (this._skew === defaultSkew) this._skew = new ObservablePoint(this, 0, 0)
    return this._skew
  }
  set skew(value: PointData) {
    if (this._skew === defaultSkew) this._skew = new ObservablePoint(this, 0, 0)
    this._skew.copyFrom(value)
  }

  get scale(): ObservablePoint {
    if (this._scale === defaultScale) this._scale = new ObservablePoint(this, 1, 1)
    return this._scale
  }
  set scale(value: PointData | number | string) {
    if (this._scale === defaultScale) this._scale = new ObservablePoint(this, 0, 0)
    if (typeof value === 'string') value = parseFloat(value)
    typeof value === 'number' ? this._scale.set(value) : this._scale.copyFrom(value)
  }

  get origin(): ObservablePoint {
    if (this._origin === defaultOrigin) this._origin = new ObservablePoint(this, 0, 0)
    return this._origin
  }
  set origin(value: PointData | number) {
    if (this._origin === defaultOrigin) this._origin = new ObservablePoint(this, 0, 0)
    typeof value === 'number' ? this._origin.set(value) : this._origin.copyFrom(value)
  }

  /** |scale.x| × local bounds width (Sprite/Text override with their own size). */
  get width(): number { return Math.abs(this.scale.x * this.getLocalBounds().width) }
  set width(value: number) {
    const localWidth = this.getLocalBounds().width
    this._setWidth(value, localWidth)
  }

  get height(): number { return Math.abs(this.scale.y * this.getLocalBounds().height) }
  set height(value: number) {
    const localHeight = this.getLocalBounds().height
    this._setHeight(value, localHeight)
  }

  getSize(out?: { width: number, height: number }): { width: number, height: number } {
    if (!out) out = { width: 0, height: 0 }
    const bounds = this.getLocalBounds()
    out.width = Math.abs(this.scale.x * bounds.width)
    out.height = Math.abs(this.scale.y * bounds.height)
    return out
  }

  setSize(value: number | { width: number, height?: number }, height?: number) {
    const size = this.getLocalBounds()
    if (typeof value === 'object') {
      height = value.height ?? value.width
      value = value.width
    } else {
      height ?? (height = value)
    }
    value !== undefined && this._setWidth(value, size.width)
    height !== undefined && this._setHeight(height, size.height)
  }

  _setWidth(value: number, localWidth: number) {
    const sign = Math.sign(this.scale.x) || 1
    if (localWidth !== 0) this.scale.x = value / localWidth * sign
    else this.scale.x = sign
  }

  _setHeight(value: number, localHeight: number) {
    const sign = Math.sign(this.scale.y) || 1
    if (localHeight !== 0) this.scale.y = value / localHeight * sign
    else this.scale.y = sign
  }

  _updateSkew() {
    const rotation = this._rotation
    const skew = this._skew
    this._cx = Math.cos(rotation + skew._y)
    this._sx = Math.sin(rotation + skew._y)
    this._cy = -Math.sin(rotation - skew._x)
    this._sy = Math.cos(rotation - skew._x)
  }

  updateTransform(opts: { x?: number, y?: number, scaleX?: number, scaleY?: number, rotation?: number,
    skewX?: number, skewY?: number, pivotX?: number, pivotY?: number, originX?: number, originY?: number }): this {
    this.position.set(
      typeof opts.x === 'number' ? opts.x : this.position.x,
      typeof opts.y === 'number' ? opts.y : this.position.y)
    this.scale.set(
      typeof opts.scaleX === 'number' ? opts.scaleX : this.scale.x,
      typeof opts.scaleY === 'number' ? opts.scaleY : this.scale.y)
    this.rotation = typeof opts.rotation === 'number' ? opts.rotation : this.rotation
    this.skew.set(
      typeof opts.skewX === 'number' ? opts.skewX : this.skew.x,
      typeof opts.skewY === 'number' ? opts.skewY : this.skew.y)
    this.pivot.set(
      typeof opts.pivotX === 'number' ? opts.pivotX : this.pivot.x,
      typeof opts.pivotY === 'number' ? opts.pivotY : this.pivot.y)
    this.origin.set(
      typeof opts.originX === 'number' ? opts.originX : this.origin.x,
      typeof opts.originY === 'number' ? opts.originY : this.origin.y)
    return this
  }

  setFromMatrix(matrix: Matrix) {
    matrix.decompose(this)
  }

  /** Recomputes localTransform when position/scale/pivot/skew/rotation/origin changed. */
  updateLocalTransform() {
    const localTransformChangeId = this._didContainerChangeTick
    if (this._didLocalTransformChangeId === localTransformChangeId) return
    this._didLocalTransformChangeId = localTransformChangeId
    const lt = this.localTransform
    const scale = this._scale
    const pivot = this._pivot
    const origin = this._origin
    const position = this._position
    const sx = scale._x
    const sy = scale._y
    const px = pivot._x
    const py = pivot._y
    const ox = -origin._x
    const oy = -origin._y
    lt.a = this._cx * sx
    lt.b = this._sx * sx
    lt.c = this._cy * sy
    lt.d = this._sy * sy
    lt.tx = position._x - (px * lt.a + py * lt.c) + (ox * lt.a + oy * lt.c) - ox
    lt.ty = position._y - (px * lt.b + py * lt.d) + (ox * lt.b + oy * lt.d) - oy
  }

  // ------------------------------------------------------------------ color / visibility

  get alpha(): number { return this.localAlpha }
  set alpha(value: number) {
    if (value === this.localAlpha) return
    this.localAlpha = value
    this._updateFlags |= UPDATE_COLOR
    this._onUpdate()
  }

  get tint(): number { return bgr2rgb(this.localColor) }
  set tint(value: any) {
    const bgr = bgr2rgb(parseTint(value))
    if (bgr === this.localColor) return
    this.localColor = bgr
    this._updateFlags |= UPDATE_COLOR
    this._onUpdate()
  }

  get visible(): boolean { return !!(this.localDisplayStatus & 2) }
  set visible(value: boolean) {
    const valueNumber = value ? 2 : 0
    if ((this.localDisplayStatus & 2) === valueNumber) return
    this._updateFlags |= UPDATE_VISIBLE
    this.localDisplayStatus ^= 2
    this._onUpdate()
    this.emit('visibleChanged', value)
  }

  get culled(): boolean { return !(this.localDisplayStatus & 4) }
  set culled(value: boolean) {
    const valueNumber = value ? 0 : 4
    if ((this.localDisplayStatus & 4) === valueNumber) return
    this._updateFlags |= UPDATE_VISIBLE
    this.localDisplayStatus ^= 4
    this._onUpdate()
  }

  get renderable(): boolean { return !!(this.localDisplayStatus & 1) }
  set renderable(value: boolean) {
    const valueNumber = value ? 1 : 0
    if ((this.localDisplayStatus & 1) === valueNumber) return
    this._updateFlags |= UPDATE_VISIBLE
    this.localDisplayStatus ^= 1
    this._onUpdate()
  }

  get isRenderable(): boolean { return this.localDisplayStatus === 7 && this.groupAlpha > 0 }

  // ------------------------------------------------------------------ global transform / measure

  getGlobalAlpha(skipUpdate?: boolean): number {
    if (skipUpdate) {
      if (this.renderGroup) return this.renderGroup.worldAlpha
      if (this.parentRenderGroup) return this.parentRenderGroup.worldAlpha * this.alpha
      return this.alpha
    }
    let alpha = this.alpha
    let current = this.parent
    while (current) {
      alpha *= current.alpha
      current = current.parent
    }
    return alpha
  }

  getGlobalTint(skipUpdate?: boolean): number {
    if (skipUpdate) {
      if (this.renderGroup) return bgr2rgb(this.renderGroup.worldColor)
      if (this.parentRenderGroup) return bgr2rgb(multiplyColors(this.localColor, this.parentRenderGroup.worldColor))
      return this.tint
    }
    let color = this.localColor
    let parent = this.parent
    while (parent) {
      color = multiplyColors(color, parent.localColor)
      parent = parent.parent
    }
    return bgr2rgb(color)
  }

  /** Fresh world matrix computed through the parent chain (skipUpdate: the cached worldTransform). */
  getGlobalTransform(matrix: Matrix = new Matrix(), skipUpdate?: boolean): Matrix {
    if (skipUpdate) return matrix.copyFrom(this.worldTransform)
    this.updateLocalTransform()
    const parentTransform = updateTransformBackwards(this, matrixPool.get().identity())
    matrix.appendFrom(this.localTransform, parentTransform)
    matrixPool.return(parentTransform)
    return matrix
  }

  getGlobalPosition(point: Point = new Point(), skipUpdate = false): Point {
    if (this.parent) {
      this.parent.toGlobal(this._position, point, skipUpdate)
    } else {
      point.x = this._position.x
      point.y = this._position.y
    }
    return point
  }

  toGlobal<P extends PointData = Point>(position: PointData, point?: P, skipUpdate = false): P {
    const globalMatrix = this.getGlobalTransform(matrixPool.get(), skipUpdate)
    point = globalMatrix.apply(position, point)
    matrixPool.return(globalMatrix)
    return point
  }

  toLocal<P extends PointData = Point>(position: PointData, from?: Container, point?: P, skipUpdate?: boolean): P {
    if (from) position = from.toGlobal(position, point, skipUpdate)
    const globalMatrix = this.getGlobalTransform(matrixPool.get(), skipUpdate)
    point = globalMatrix.applyInverse(position, point)
    matrixPool.return(globalMatrix)
    return point
  }

  /** Bounds in this node's own space (its transform excluded), masks intersected. Cached until a change. */
  getLocalBounds(): Bounds {
    if (!this._localBoundsCacheData) {
      this._localBoundsCacheData = { data: [], index: 1, didChange: false, localBounds: new Bounds() }
    }
    const cache = this._localBoundsCacheData
    cache.index = 1
    cache.didChange = false
    if (cache.data[0] !== this._didViewChangeTick) {
      cache.didChange = true
      cache.data[0] = this._didViewChangeTick
    }
    checkChildrenDidChange(this, cache)
    if (cache.didChange) getLocalBounds(this, cache.localBounds, tempLocalMatrix)
    return cache.localBounds
  }

  /** Bounds in world space, computed fresh through the parent chain unless skipUpdate. */
  getBounds(skipUpdate?: boolean, bounds?: Bounds): Bounds {
    return getGlobalBounds(this, skipUpdate, bounds || new Bounds())
  }

  // ------------------------------------------------------------------ mask / effects

  addEffect(effect: StencilMask) {
    if (this.effects.indexOf(effect) !== -1) return
    this.effects.push(effect)
    this.effects.sort((a, b) => a.priority - b.priority)
    sceneState.version++
  }

  removeEffect(effect: StencilMask) {
    const index = this.effects.indexOf(effect)
    if (index === -1) return
    this.effects.splice(index, 1)
    sceneState.version++
  }

  /**
   * Stencil mask. The mask node stays wherever it is in the tree (usually a sibling); it is no longer
   * drawn normally, follows its own parent chain's transform, and is drawn into the stencil for every
   * container that uses it. One mask node may serve several containers.
   */
  get mask(): Container | null | undefined { return this._maskEffect?.mask }
  set mask(value: Container | null | undefined) {
    const effect = this._maskEffect
    if (effect?.mask === value) return
    if (effect) {
      this.removeEffect(effect)
      effect.reset()
      this._maskEffect = null
    }
    if (value === null || value === undefined) return
    this._maskEffect = new StencilMask(value)
    this.addEffect(this._maskEffect)
  }

  setMask(options: { mask?: Container, inverse?: boolean }) {
    this._maskOptions = { ...this._maskOptions, ...options } as any
    if (options.mask) this.mask = options.mask
    sceneState.version++
  }

  // ------------------------------------------------------------------ rendering traversal

  /**
   * Feeds this subtree to a renderer in draw order (pixi.js collectRenderables). Skips the node when
   * globalDisplayStatus < 7 (invisible, not renderable or culled, itself or an ancestor, as of the
   * last updateRenderGroup()) or when it is a mask (includeInBuild false).
   * For each mask effect: pushMaskBegin, the mask subtree's elements, pushMaskEnd; then the content;
   * then popMaskBegin, the same mask elements again, popMaskEnd (effects popped in reverse order).
   */
  collectRenderables(collector: RenderCollector) {
    if (this.globalDisplayStatus < 7 || !this.includeInBuild) return
    const effects = this.effects
    if (effects.length === 0) {
      this.collectRenderablesSimple(collector)
      return
    }
    for (let i = 0; i < effects.length; i++) {
      const mask = effects[i].mask
      collector.pushMaskBegin(mask, this)
      mask.includeInBuild = true
      mask.collectRenderables(collector)
      mask.includeInBuild = false
      collector.pushMaskEnd(mask, this)
    }
    this.collectRenderablesSimple(collector)
    for (let i = effects.length - 1; i >= 0; i--) {
      const mask = effects[i].mask
      collector.popMaskBegin(mask, this)
      mask.includeInBuild = true
      mask.collectRenderables(collector)
      mask.includeInBuild = false
      collector.popMaskEnd(mask, this)
    }
  }

  /** Children in order; ViewContainer adds its own elements first. */
  collectRenderablesSimple(collector: RenderCollector) {
    const children = this.children
    for (let i = 0; i < children.length; i++) children[i].collectRenderables(collector)
  }

  // ------------------------------------------------------------------ events (FederatedEventTarget)

  get eventMode(): EventMode { return this._internalEventMode ?? eventDefaults.eventMode }
  set eventMode(value: EventMode) { this._internalEventMode = value }

  get interactive(): boolean { return this.eventMode === 'dynamic' || this.eventMode === 'static' }
  set interactive(value: boolean) { this.eventMode = value ? 'static' : 'passive' }

  isInteractive(): boolean { return this.eventMode === 'static' || this.eventMode === 'dynamic' }

  addEventListener(type: string, listener: any, options?: boolean | { capture?: boolean, once?: boolean, signal?: AbortSignal }) {
    const capture = typeof options === 'boolean' && options || typeof options === 'object' && options.capture
    const signal = typeof options === 'object' ? options.signal : undefined
    const once = typeof options === 'object' ? options.once === true : false
    const context = typeof listener === 'function' ? undefined : listener
    type = capture ? `${type}capture` : type
    const listenerFn = typeof listener === 'function' ? listener : listener.handleEvent
    if (signal) signal.addEventListener('abort', () => { this.off(type, listenerFn, context) })
    if (once) this.once(type, listenerFn, context)
    else this.on(type, listenerFn, context)
  }

  removeEventListener(type: string, listener: any, options?: boolean | { capture?: boolean }) {
    const capture = typeof options === 'boolean' && options || typeof options === 'object' && options.capture
    const context = typeof listener === 'function' ? undefined : listener
    type = capture ? `${type}capture` : type
    listener = typeof listener === 'function' ? listener : listener.handleEvent
    this.off(type, listener, context)
  }

  /** Requires a FederatedEvent from the event system (P5): `e.manager.dispatchEvent(e)`. */
  dispatchEvent(e: any): boolean {
    if (!e || !e.manager) throw new Error('Container cannot propagate events outside of the Federated Events API')
    e.defaultPrevented = false
    e.path = null
    e.target = this
    e.manager.dispatchEvent(e)
    return !e.defaultPrevented
  }

  // ------------------------------------------------------------------ destroy

  /**
   * Removes the node from its parent and detaches all children (destroying them too when
   * `options === true` or `options.children`), then emits 'destroyed' and drops all listeners.
   * Accessing transform properties afterwards throws, as in pixi.js.
   */
  destroy(options: boolean | DestroyOptions = false) {
    if (this.destroyed) return
    this.destroyed = true
    let oldChildren: Container[] | undefined
    if (this.children.length) oldChildren = this.removeChildren(0, this.children.length)
    this.removeFromParent()
    this.parent = null
    this._maskEffect = null
    this.effects = null
    this._position = null
    this._scale = null
    this._pivot = null
    this._origin = null
    this._skew = null
    sceneState.version++
    this.emit('destroyed', this)
    this.removeAllListeners()
    const destroyChildren = typeof options === 'boolean' ? options : options?.children
    if (destroyChildren && oldChildren) {
      for (let i = 0; i < oldChildren.length; ++i) oldChildren[i].destroy(options)
    }
    this.renderGroup = null
  }
}

const tempLocalMatrix = new Matrix()
