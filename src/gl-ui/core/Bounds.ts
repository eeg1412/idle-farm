/*
 * Ported from pixi.js 8.23.0:
 *   lib/scene/container/bounds/Bounds.mjs, lib/scene/container/bounds/getLocalBounds.mjs,
 *   lib/scene/container/bounds/getGlobalBounds.mjs, lib/scene/container/bounds/utils/matrixAndBoundsPool.mjs,
 *   lib/scene/container/utils/checkChildrenDidChange.mjs
 * Copyright (c) 2013-2023 Mathew Groves, Chad Engler — MIT License
 */
import { Matrix, Rectangle } from './math.ts'

const defaultMatrix = new Matrix()

export interface BoundsData { minX: number, minY: number, maxX: number, maxY: number }

export class Bounds implements BoundsData {
  minX = Infinity
  minY = Infinity
  maxX = -Infinity
  maxY = -Infinity
  matrix: Matrix = defaultMatrix
  _rectangle: Rectangle | undefined

  constructor(minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity) {
    this.minX = minX
    this.minY = minY
    this.maxX = maxX
    this.maxY = maxY
  }

  isEmpty(): boolean { return this.minX > this.maxX || this.minY > this.maxY }

  get rectangle(): Rectangle {
    if (!this._rectangle) this._rectangle = new Rectangle()
    const rectangle = this._rectangle
    if (this.minX > this.maxX || this.minY > this.maxY) {
      rectangle.x = 0
      rectangle.y = 0
      rectangle.width = 0
      rectangle.height = 0
    } else {
      rectangle.copyFromBounds(this)
    }
    return rectangle
  }

  clear(): this {
    this.minX = Infinity
    this.minY = Infinity
    this.maxX = -Infinity
    this.maxY = -Infinity
    this.matrix = defaultMatrix
    return this
  }

  set(x0: number, y0: number, x1: number, y1: number) {
    this.minX = x0
    this.minY = y0
    this.maxX = x1
    this.maxY = y1
  }

  addFrame(x0: number, y0: number, x1: number, y1: number, matrix?: Matrix) {
    matrix || (matrix = this.matrix)
    const a = matrix.a
    const b = matrix.b
    const c = matrix.c
    const d = matrix.d
    const tx = matrix.tx
    const ty = matrix.ty
    let minX = this.minX
    let minY = this.minY
    let maxX = this.maxX
    let maxY = this.maxY
    let x = a * x0 + c * y0 + tx
    let y = b * x0 + d * y0 + ty
    if (x < minX) minX = x
    if (y < minY) minY = y
    if (x > maxX) maxX = x
    if (y > maxY) maxY = y
    x = a * x1 + c * y0 + tx
    y = b * x1 + d * y0 + ty
    if (x < minX) minX = x
    if (y < minY) minY = y
    if (x > maxX) maxX = x
    if (y > maxY) maxY = y
    x = a * x0 + c * y1 + tx
    y = b * x0 + d * y1 + ty
    if (x < minX) minX = x
    if (y < minY) minY = y
    if (x > maxX) maxX = x
    if (y > maxY) maxY = y
    x = a * x1 + c * y1 + tx
    y = b * x1 + d * y1 + ty
    if (x < minX) minX = x
    if (y < minY) minY = y
    if (x > maxX) maxX = x
    if (y > maxY) maxY = y
    this.minX = minX
    this.minY = minY
    this.maxX = maxX
    this.maxY = maxY
  }

  addRect(rect: { x: number, y: number, width: number, height: number }, matrix?: Matrix) {
    this.addFrame(rect.x, rect.y, rect.x + rect.width, rect.y + rect.height, matrix)
  }

  addBounds(bounds: BoundsData, matrix?: Matrix) {
    this.addFrame(bounds.minX, bounds.minY, bounds.maxX, bounds.maxY, matrix)
  }

  addBoundsMask(mask: BoundsData) {
    this.minX = this.minX > mask.minX ? this.minX : mask.minX
    this.minY = this.minY > mask.minY ? this.minY : mask.minY
    this.maxX = this.maxX < mask.maxX ? this.maxX : mask.maxX
    this.maxY = this.maxY < mask.maxY ? this.maxY : mask.maxY
  }

  applyMatrix(matrix: Matrix) {
    const minX = this.minX
    const minY = this.minY
    const maxX = this.maxX
    const maxY = this.maxY
    const { a, b, c, d, tx, ty } = matrix
    let x = a * minX + c * minY + tx
    let y = b * minX + d * minY + ty
    this.minX = x
    this.minY = y
    this.maxX = x
    this.maxY = y
    x = a * maxX + c * minY + tx
    y = b * maxX + d * minY + ty
    this.minX = x < this.minX ? x : this.minX
    this.minY = y < this.minY ? y : this.minY
    this.maxX = x > this.maxX ? x : this.maxX
    this.maxY = y > this.maxY ? y : this.maxY
    x = a * minX + c * maxY + tx
    y = b * minX + d * maxY + ty
    this.minX = x < this.minX ? x : this.minX
    this.minY = y < this.minY ? y : this.minY
    this.maxX = x > this.maxX ? x : this.maxX
    this.maxY = y > this.maxY ? y : this.maxY
    x = a * maxX + c * maxY + tx
    y = b * maxX + d * maxY + ty
    this.minX = x < this.minX ? x : this.minX
    this.minY = y < this.minY ? y : this.minY
    this.maxX = x > this.maxX ? x : this.maxX
    this.maxY = y > this.maxY ? y : this.maxY
  }

  fit(rect: Rectangle): this {
    if (this.minX < rect.left) this.minX = rect.left
    if (this.maxX > rect.right) this.maxX = rect.right
    if (this.minY < rect.top) this.minY = rect.top
    if (this.maxY > rect.bottom) this.maxY = rect.bottom
    return this
  }

  fitBounds(left: number, right: number, top: number, bottom: number): this {
    if (this.minX < left) this.minX = left
    if (this.maxX > right) this.maxX = right
    if (this.minY < top) this.minY = top
    if (this.maxY > bottom) this.maxY = bottom
    return this
  }

  pad(paddingX: number, paddingY = paddingX): this {
    this.minX -= paddingX
    this.maxX += paddingX
    this.minY -= paddingY
    this.maxY += paddingY
    return this
  }

  ceil(): this {
    this.minX = Math.floor(this.minX)
    this.minY = Math.floor(this.minY)
    this.maxX = Math.ceil(this.maxX)
    this.maxY = Math.ceil(this.maxY)
    return this
  }

  clone(): Bounds { return new Bounds(this.minX, this.minY, this.maxX, this.maxY) }

  scale(x: number, y = x): this {
    this.minX *= x
    this.minY *= y
    this.maxX *= x
    this.maxY *= y
    return this
  }

  get x() { return this.minX }
  set x(value: number) {
    const width = this.maxX - this.minX
    this.minX = value
    this.maxX = value + width
  }

  get y() { return this.minY }
  set y(value: number) {
    const height = this.maxY - this.minY
    this.minY = value
    this.maxY = value + height
  }

  get width() { return this.maxX - this.minX }
  set width(value: number) { this.maxX = this.minX + value }

  get height() { return this.maxY - this.minY }
  set height(value: number) { this.maxY = this.minY + value }

  get left() { return this.minX }
  get right() { return this.maxX }
  get top() { return this.minY }
  get bottom() { return this.maxY }

  get isPositive() { return this.maxX - this.minX > 0 && this.maxY - this.minY > 0 }
  get isValid() { return this.minX + this.minY !== Infinity }

  addVertexData(vertexData: ArrayLike<number>, beginOffset: number, endOffset: number, matrix?: Matrix) {
    let minX = this.minX
    let minY = this.minY
    let maxX = this.maxX
    let maxY = this.maxY
    matrix || (matrix = this.matrix)
    const a = matrix.a
    const b = matrix.b
    const c = matrix.c
    const d = matrix.d
    const tx = matrix.tx
    const ty = matrix.ty
    for (let i = beginOffset; i < endOffset; i += 2) {
      const localX = vertexData[i]
      const localY = vertexData[i + 1]
      const x = a * localX + c * localY + tx
      const y = b * localX + d * localY + ty
      minX = x < minX ? x : minX
      minY = y < minY ? y : minY
      maxX = x > maxX ? x : maxX
      maxY = y > maxY ? y : maxY
    }
    this.minX = minX
    this.minY = minY
    this.maxX = maxX
    this.maxY = maxY
  }

  containsPoint(x: number, y: number): boolean {
    return this.minX <= x && this.minY <= y && this.maxX >= x && this.maxY >= y
  }

  toString() {
    return `[pixi.js:Bounds minX=${this.minX} minY=${this.minY} maxX=${this.maxX} maxY=${this.maxY} width=${this.width} height=${this.height}]`
  }

  copyFrom(bounds: BoundsData): this {
    this.minX = bounds.minX
    this.minY = bounds.minY
    this.maxX = bounds.maxX
    this.maxY = bounds.maxY
    return this
  }
}

/** Small free lists replacing pixi.js' BigPool for the bounds walkers; no allocation once warm. */
class Pool<T> {
  private readonly items: T[] = []
  private readonly create: () => T

  constructor(create: () => T) { this.create = create }

  get(): T { return this.items.pop() ?? this.create() }

  return(item: T) { this.items.push(item) }
}

export const matrixPool = new Pool(() => new Matrix())
export const boundsPool = new Pool(() => new Bounds())

/**
 * The node shape the bounds walkers need. Container satisfies it; kept structural so this file has
 * no import cycle with Container.
 */
export interface BoundsNode {
  parent: BoundsNode | null
  children: BoundsNode[]
  visible: boolean
  measurable: boolean
  effects: { addBounds?(bounds: Bounds, skipUpdateTransform?: boolean): void,
    addLocalBounds?(bounds: Bounds, localRoot: BoundsNode): void }[]
  boundsArea: Rectangle | null
  renderPipeId: string | null
  bounds?: BoundsData
  localTransform: Matrix
  worldTransform: Matrix
  updateLocalTransform(): void
}

export function getLocalBounds(target: BoundsNode, bounds: Bounds, relativeMatrix?: Matrix): Bounds {
  bounds.clear()
  relativeMatrix || (relativeMatrix = Matrix.IDENTITY)
  _getLocalBounds(target, bounds, relativeMatrix, target, true)
  if (!bounds.isValid) bounds.set(0, 0, 0, 0)
  return bounds
}

function _getLocalBounds(target: BoundsNode, bounds: Bounds, parentTransform: Matrix, rootContainer: BoundsNode, isRoot: boolean) {
  let relativeTransform: Matrix
  if (!isRoot) {
    if (!target.visible || !target.measurable) return
    target.updateLocalTransform()
    const localTransform = target.localTransform
    relativeTransform = matrixPool.get()
    relativeTransform.appendFrom(localTransform, parentTransform)
  } else {
    relativeTransform = matrixPool.get()
    relativeTransform = parentTransform.copyTo(relativeTransform)
  }
  const parentBounds = bounds
  const preserveBounds = !!target.effects.length
  if (preserveBounds) bounds = boundsPool.get().clear()
  if (target.boundsArea) {
    bounds.addRect(target.boundsArea, relativeTransform)
  } else {
    if (target.renderPipeId) {
      bounds.matrix = relativeTransform
      bounds.addBounds(target.bounds)
    }
    const children = target.children
    for (let i = 0; i < children.length; i++) {
      _getLocalBounds(children[i], bounds, relativeTransform, rootContainer, false)
    }
  }
  if (preserveBounds) {
    for (let i = 0; i < target.effects.length; i++) {
      target.effects[i].addLocalBounds?.(bounds, rootContainer)
    }
    parentBounds.addBounds(bounds, Matrix.IDENTITY)
    boundsPool.return(bounds)
  }
  matrixPool.return(relativeTransform)
}

export function getGlobalBounds(target: BoundsNode, skipUpdateTransform: boolean, bounds: Bounds): Bounds {
  bounds.clear()
  let parentTransform: Matrix
  let pooledMatrix: Matrix | undefined
  if (target.parent) {
    if (!skipUpdateTransform) {
      pooledMatrix = matrixPool.get().identity()
      parentTransform = updateTransformBackwards(target, pooledMatrix)
    } else {
      parentTransform = target.parent.worldTransform
    }
  } else {
    parentTransform = Matrix.IDENTITY
  }
  _getGlobalBounds(target, bounds, parentTransform, skipUpdateTransform)
  if (pooledMatrix) matrixPool.return(pooledMatrix)
  if (!bounds.isValid) bounds.set(0, 0, 0, 0)
  return bounds
}

function _getGlobalBounds(target: BoundsNode, bounds: Bounds, parentTransform: Matrix, skipUpdateTransform: boolean) {
  if (!target.visible || !target.measurable) return
  let worldTransform: Matrix
  if (!skipUpdateTransform) {
    target.updateLocalTransform()
    worldTransform = matrixPool.get()
    worldTransform.appendFrom(target.localTransform, parentTransform)
  } else {
    worldTransform = target.worldTransform
  }
  const parentBounds = bounds
  const preserveBounds = !!target.effects.length
  if (preserveBounds) bounds = boundsPool.get().clear()
  if (target.boundsArea) {
    bounds.addRect(target.boundsArea, worldTransform)
  } else {
    // pixi.js reads `target.bounds` on every node: only view containers define it.
    const renderableBounds = target.renderPipeId ? target.bounds : undefined
    if (renderableBounds && !(renderableBounds.minX > renderableBounds.maxX || renderableBounds.minY > renderableBounds.maxY)) {
      bounds.matrix = worldTransform
      bounds.addBounds(renderableBounds)
    }
    for (let i = 0; i < target.children.length; i++) {
      _getGlobalBounds(target.children[i], bounds, worldTransform, skipUpdateTransform)
    }
  }
  if (preserveBounds) {
    for (let i = 0; i < target.effects.length; i++) {
      target.effects[i].addBounds?.(bounds, skipUpdateTransform)
    }
    parentBounds.addBounds(bounds, Matrix.IDENTITY)
    boundsPool.return(bounds)
  }
  if (!skipUpdateTransform) matrixPool.return(worldTransform)
}

/** parentTransform = world transform of target.parent, recomputed from local transforms (no cache). */
export function updateTransformBackwards(target: BoundsNode, parentTransform: Matrix): Matrix {
  const parent = target.parent
  if (parent) {
    updateTransformBackwards(parent, parentTransform)
    parent.updateLocalTransform()
    parentTransform.append(parent.localTransform)
  }
  return parentTransform
}

export interface ChildrenChangeData { data: number[], index: number, didChange: boolean }

export function checkChildrenDidChange(container: any, previousData: ChildrenChangeData): boolean {
  const children = container.children
  for (let i = 0; i < children.length; i++) {
    const child = children[i]
    const uid = child.uid
    const didChange = (child._didViewChangeTick & 65535) << 16 | child._didContainerChangeTick & 65535
    const index = previousData.index
    if (previousData.data[index] !== uid || previousData.data[index + 1] !== didChange) {
      previousData.data[previousData.index] = uid
      previousData.data[previousData.index + 1] = didChange
      previousData.didChange = true
    }
    previousData.index = index + 2
    if (child.children.length) checkChildrenDidChange(child, previousData)
  }
  return previousData.didChange
}
