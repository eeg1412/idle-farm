/*
 * Ported from pixi.js 8.23.0:
 *   lib/maths/point/Point.mjs, lib/maths/point/ObservablePoint.mjs, lib/maths/matrix/Matrix.mjs,
 *   lib/maths/shapes/Rectangle.mjs, lib/maths/misc/const.mjs
 * Copyright (c) 2013-2023 Mathew Groves, Chad Engler — MIT License
 */

export const PI_2 = Math.PI * 2
export const RAD_TO_DEG = 180 / Math.PI
export const DEG_TO_RAD = Math.PI / 180

export interface PointData { x: number, y: number }
export interface PointLike extends PointData {
  set(x?: number, y?: number): void
  copyFrom(p: PointData): this
  copyTo<T extends PointLike>(p: T): T
  equals(p: PointData): boolean
}

/** Receives ObservablePoint changes (`_onUpdate(point)`), as Container and Sprite.anchor do in pixi.js. */
export interface Observer<T> { _onUpdate(point?: T): void }

export class Point implements PointLike {
  x = 0
  y = 0

  constructor(x = 0, y = 0) {
    this.x = x
    this.y = y
  }

  clone(): Point { return new Point(this.x, this.y) }

  copyFrom(p: PointData): this {
    this.set(p.x, p.y)
    return this
  }

  copyTo<T extends PointLike>(p: T): T {
    p.set(this.x, this.y)
    return p
  }

  equals(p: PointData): boolean { return p.x === this.x && p.y === this.y }

  set(x = 0, y = x): this {
    this.x = x
    this.y = y
    return this
  }

  toString() { return `[pixi.js/math:Point x=${this.x} y=${this.y}]` }

  static get shared(): Point {
    tempPoint.x = 0
    tempPoint.y = 0
    return tempPoint
  }
}
const tempPoint = new Point()

/** A point that calls `observer._onUpdate(this)` whenever x or y actually changes. */
export class ObservablePoint implements PointLike {
  _x: number
  _y: number
  _observer: Observer<ObservablePoint>

  constructor(observer: Observer<ObservablePoint>, x?: number, y?: number) {
    this._x = x || 0
    this._y = y || 0
    this._observer = observer
  }

  clone(observer?: Observer<ObservablePoint>): ObservablePoint {
    return new ObservablePoint(observer ?? this._observer, this._x, this._y)
  }

  set(x = 0, y = x): this {
    if (this._x !== x || this._y !== y) {
      this._x = x
      this._y = y
      this._observer._onUpdate(this)
    }
    return this
  }

  copyFrom(p: PointData): this {
    if (this._x !== p.x || this._y !== p.y) {
      this._x = p.x
      this._y = p.y
      this._observer._onUpdate(this)
    }
    return this
  }

  copyTo<T extends PointLike>(p: T): T {
    p.set(this._x, this._y)
    return p
  }

  equals(p: PointData): boolean { return p.x === this._x && p.y === this._y }

  toString() { return `[pixi.js/math:ObservablePoint x=${this._x} y=${this._y} scope=${this._observer}]` }

  get x() { return this._x }
  set x(value: number) {
    if (this._x !== value) {
      this._x = value
      this._observer._onUpdate(this)
    }
  }

  get y() { return this._y }
  set y(value: number) {
    if (this._y !== value) {
      this._y = value
      this._observer._onUpdate(this)
    }
  }
}

/** 2D affine matrix | a c tx | b d ty | 0 0 1 |, same member names and multiplication order as pixi.js. */
export class Matrix {
  a: number
  b: number
  c: number
  d: number
  tx: number
  ty: number
  array: Float32Array | null = null

  constructor(a = 1, b = 0, c = 0, d = 1, tx = 0, ty = 0) {
    this.a = a
    this.b = b
    this.c = c
    this.d = d
    this.tx = tx
    this.ty = ty
  }

  fromArray(array: ArrayLike<number>) {
    this.a = array[0]
    this.b = array[1]
    this.c = array[3]
    this.d = array[4]
    this.tx = array[2]
    this.ty = array[5]
  }

  set(a: number, b: number, c: number, d: number, tx: number, ty: number): this {
    this.a = a
    this.b = b
    this.c = c
    this.d = d
    this.tx = tx
    this.ty = ty
    return this
  }

  toArray(transpose?: boolean, out?: Float32Array): Float32Array {
    if (!this.array) this.array = new Float32Array(9)
    const array = out || this.array
    if (transpose) {
      array[0] = this.a; array[1] = this.b; array[2] = 0
      array[3] = this.c; array[4] = this.d; array[5] = 0
      array[6] = this.tx; array[7] = this.ty; array[8] = 1
    } else {
      array[0] = this.a; array[1] = this.c; array[2] = this.tx
      array[3] = this.b; array[4] = this.d; array[5] = this.ty
      array[6] = 0; array[7] = 0; array[8] = 1
    }
    return array
  }

  apply<P extends PointData = Point>(pos: PointData, newPos?: P): P {
    newPos = newPos || (new Point() as any)
    const x = pos.x
    const y = pos.y
    newPos.x = this.a * x + this.c * y + this.tx
    newPos.y = this.b * x + this.d * y + this.ty
    return newPos
  }

  applyInverse<P extends PointData = Point>(pos: PointData, newPos?: P): P {
    newPos = newPos || (new Point() as any)
    const a = this.a
    const b = this.b
    const c = this.c
    const d = this.d
    const tx = this.tx
    const ty = this.ty
    const id = 1 / (a * d + c * -b)
    const x = pos.x
    const y = pos.y
    newPos.x = d * id * x + -c * id * y + (ty * c - tx * d) * id
    newPos.y = a * id * y + -b * id * x + (-ty * a + tx * b) * id
    return newPos
  }

  translate(x: number, y: number): this {
    this.tx += x
    this.ty += y
    return this
  }

  scale(x: number, y: number): this {
    this.a *= x
    this.d *= y
    this.c *= x
    this.b *= y
    this.tx *= x
    this.ty *= y
    return this
  }

  rotate(angle: number): this {
    const cos = Math.cos(angle)
    const sin = Math.sin(angle)
    const a1 = this.a
    const c1 = this.c
    const tx1 = this.tx
    this.a = a1 * cos - this.b * sin
    this.b = a1 * sin + this.b * cos
    this.c = c1 * cos - this.d * sin
    this.d = c1 * sin + this.d * cos
    this.tx = tx1 * cos - this.ty * sin
    this.ty = tx1 * sin + this.ty * cos
    return this
  }

  /** this = this × matrix (matrix applied first). */
  append(matrix: Matrix): this {
    const a1 = this.a
    const b1 = this.b
    const c1 = this.c
    const d1 = this.d
    this.a = matrix.a * a1 + matrix.b * c1
    this.b = matrix.a * b1 + matrix.b * d1
    this.c = matrix.c * a1 + matrix.d * c1
    this.d = matrix.c * b1 + matrix.d * d1
    this.tx = matrix.tx * a1 + matrix.ty * c1 + this.tx
    this.ty = matrix.tx * b1 + matrix.ty * d1 + this.ty
    return this
  }

  /** this = b × a (a applied first, then b). */
  appendFrom(a: Matrix, b: Matrix): this {
    const a1 = a.a
    const b1 = a.b
    const c1 = a.c
    const d1 = a.d
    const tx = a.tx
    const ty = a.ty
    const a2 = b.a
    const b2 = b.b
    const c2 = b.c
    const d2 = b.d
    this.a = a1 * a2 + b1 * c2
    this.b = a1 * b2 + b1 * d2
    this.c = c1 * a2 + d1 * c2
    this.d = c1 * b2 + d1 * d2
    this.tx = tx * a2 + ty * c2 + b.tx
    this.ty = tx * b2 + ty * d2 + b.ty
    return this
  }

  setTransform(x: number, y: number, pivotX: number, pivotY: number, scaleX: number, scaleY: number,
    rotation: number, skewX: number, skewY: number): this {
    this.a = Math.cos(rotation + skewY) * scaleX
    this.b = Math.sin(rotation + skewY) * scaleX
    this.c = -Math.sin(rotation - skewX) * scaleY
    this.d = Math.cos(rotation - skewX) * scaleY
    this.tx = x - (pivotX * this.a + pivotY * this.c)
    this.ty = y - (pivotX * this.b + pivotY * this.d)
    return this
  }

  /** this = matrix × this (this applied first). */
  prepend(matrix: Matrix): this {
    const tx1 = this.tx
    if (matrix.a !== 1 || matrix.b !== 0 || matrix.c !== 0 || matrix.d !== 1) {
      const a1 = this.a
      const c1 = this.c
      this.a = a1 * matrix.a + this.b * matrix.c
      this.b = a1 * matrix.b + this.b * matrix.d
      this.c = c1 * matrix.a + this.d * matrix.c
      this.d = c1 * matrix.b + this.d * matrix.d
    }
    this.tx = tx1 * matrix.a + this.ty * matrix.c + matrix.tx
    this.ty = tx1 * matrix.b + this.ty * matrix.d + matrix.ty
    return this
  }

  decompose(transform: any): any {
    const a = this.a
    const b = this.b
    const c = this.c
    const d = this.d
    const pivot = transform.pivot
    const skewX = -Math.atan2(-c, d)
    const skewY = Math.atan2(b, a)
    const delta = Math.abs(skewX + skewY)
    let scaleX = Math.sqrt(a * a + b * b)
    if (delta < 1e-5 || Math.abs(PI_2 - delta) < 1e-5) {
      transform.rotation = skewY
      transform.skew.x = transform.skew.y = 0
    } else if (Math.abs(Math.PI - delta) < 1e-5) {
      transform.rotation = skewY - Math.PI
      transform.skew.x = transform.skew.y = 0
      scaleX = -scaleX
    } else {
      transform.rotation = 0
      transform.skew.x = skewX
      transform.skew.y = skewY
    }
    transform.scale.x = scaleX
    transform.scale.y = Math.sqrt(c * c + d * d)
    transform.position.x = this.tx + (pivot.x * a + pivot.y * c)
    transform.position.y = this.ty + (pivot.x * b + pivot.y * d)
    return transform
  }

  invert(): this {
    const a1 = this.a
    const b1 = this.b
    const c1 = this.c
    const d1 = this.d
    const tx1 = this.tx
    const n = a1 * d1 - b1 * c1
    this.a = d1 / n
    this.b = -b1 / n
    this.c = -c1 / n
    this.d = a1 / n
    this.tx = (c1 * this.ty - d1 * tx1) / n
    this.ty = -(a1 * this.ty - b1 * tx1) / n
    return this
  }

  isIdentity(): boolean {
    return this.a === 1 && this.b === 0 && this.c === 0 && this.d === 1 && this.tx === 0 && this.ty === 0
  }

  identity(): this {
    this.a = 1
    this.b = 0
    this.c = 0
    this.d = 1
    this.tx = 0
    this.ty = 0
    return this
  }

  clone(): Matrix {
    return new Matrix(this.a, this.b, this.c, this.d, this.tx, this.ty)
  }

  copyTo(matrix: Matrix): Matrix {
    matrix.a = this.a
    matrix.b = this.b
    matrix.c = this.c
    matrix.d = this.d
    matrix.tx = this.tx
    matrix.ty = this.ty
    return matrix
  }

  copyFrom(matrix: Matrix): this {
    this.a = matrix.a
    this.b = matrix.b
    this.c = matrix.c
    this.d = matrix.d
    this.tx = matrix.tx
    this.ty = matrix.ty
    return this
  }

  equals(matrix: Matrix): boolean {
    return matrix.a === this.a && matrix.b === this.b && matrix.c === this.c && matrix.d === this.d &&
      matrix.tx === this.tx && matrix.ty === this.ty
  }

  toString() {
    return `[pixi.js:Matrix a=${this.a} b=${this.b} c=${this.c} d=${this.d} tx=${this.tx} ty=${this.ty}]`
  }

  /** A shared identity matrix; reset on every access, never keep a reference. */
  static get IDENTITY(): Matrix { return identityMatrix.identity() }
  /** A shared temporary matrix; reset on every access, never keep a reference. */
  static get shared(): Matrix { return tempMatrix.identity() }
}
const tempMatrix = new Matrix()
const identityMatrix = new Matrix()

const tempPoints = [new Point(), new Point(), new Point(), new Point()]

export class Rectangle {
  readonly type = 'rectangle'
  x: number
  y: number
  width: number
  height: number

  constructor(x: number | string = 0, y: number | string = 0, width: number | string = 0, height: number | string = 0) {
    this.x = Number(x)
    this.y = Number(y)
    this.width = Number(width)
    this.height = Number(height)
  }

  get left() { return this.x }
  get right() { return this.x + this.width }
  get top() { return this.y }
  get bottom() { return this.y + this.height }

  isEmpty(): boolean { return this.left === this.right || this.top === this.bottom }

  static get EMPTY(): Rectangle { return new Rectangle(0, 0, 0, 0) }

  clone(): Rectangle { return new Rectangle(this.x, this.y, this.width, this.height) }

  copyFromBounds(bounds: { minX: number, minY: number, maxX: number, maxY: number }): this {
    this.x = bounds.minX
    this.y = bounds.minY
    this.width = bounds.maxX - bounds.minX
    this.height = bounds.maxY - bounds.minY
    return this
  }

  copyFrom(rectangle: { x: number, y: number, width: number, height: number }): this {
    this.x = rectangle.x
    this.y = rectangle.y
    this.width = rectangle.width
    this.height = rectangle.height
    return this
  }

  copyTo(rectangle: Rectangle): Rectangle {
    rectangle.copyFrom(this)
    return rectangle
  }

  /** Half-open on the right and bottom edges, as pixi.js. */
  contains(x: number, y: number): boolean {
    if (this.width <= 0 || this.height <= 0) return false
    if (x >= this.x && x < this.x + this.width) {
      if (y >= this.y && y < this.y + this.height) return true
    }
    return false
  }

  strokeContains(x: number, y: number, strokeWidth: number, alignment = 0.5): boolean {
    const { width, height } = this
    if (width <= 0 || height <= 0) return false
    const _x = this.x
    const _y = this.y
    const strokeWidthOuter = strokeWidth * (1 - alignment)
    const strokeWidthInner = strokeWidth - strokeWidthOuter
    const outerLeft = _x - strokeWidthOuter
    const outerRight = _x + width + strokeWidthOuter
    const outerTop = _y - strokeWidthOuter
    const outerBottom = _y + height + strokeWidthOuter
    const innerLeft = _x + strokeWidthInner
    const innerRight = _x + width - strokeWidthInner
    const innerTop = _y + strokeWidthInner
    const innerBottom = _y + height - strokeWidthInner
    return x >= outerLeft && x <= outerRight && y >= outerTop && y <= outerBottom &&
      !(x > innerLeft && x < innerRight && y > innerTop && y < innerBottom)
  }

  intersects(other: Rectangle, transform?: Matrix): boolean {
    if (!transform) {
      const x02 = this.x < other.x ? other.x : this.x
      const x12 = this.right > other.right ? other.right : this.right
      if (x12 <= x02) return false
      const y02 = this.y < other.y ? other.y : this.y
      const y12 = this.bottom > other.bottom ? other.bottom : this.bottom
      return y12 > y02
    }
    const x0 = this.left
    const x1 = this.right
    const y0 = this.top
    const y1 = this.bottom
    if (x1 <= x0 || y1 <= y0) return false
    const lt = tempPoints[0].set(other.left, other.top)
    const lb = tempPoints[1].set(other.left, other.bottom)
    const rt = tempPoints[2].set(other.right, other.top)
    const rb = tempPoints[3].set(other.right, other.bottom)
    if (rt.x <= lt.x || lb.y <= lt.y) return false
    const s = Math.sign(transform.a * transform.d - transform.b * transform.c)
    if (s === 0) return false
    transform.apply(lt, lt)
    transform.apply(lb, lb)
    transform.apply(rt, rt)
    transform.apply(rb, rb)
    if (Math.max(lt.x, lb.x, rt.x, rb.x) <= x0 || Math.min(lt.x, lb.x, rt.x, rb.x) >= x1 ||
      Math.max(lt.y, lb.y, rt.y, rb.y) <= y0 || Math.min(lt.y, lb.y, rt.y, rb.y) >= y1) return false
    const nx = s * (lb.y - lt.y)
    const ny = s * (lt.x - lb.x)
    const n00 = nx * x0 + ny * y0
    const n10 = nx * x1 + ny * y0
    const n01 = nx * x0 + ny * y1
    const n11 = nx * x1 + ny * y1
    if (Math.max(n00, n10, n01, n11) <= nx * lt.x + ny * lt.y || Math.min(n00, n10, n01, n11) >= nx * rb.x + ny * rb.y) {
      return false
    }
    const mx = s * (lt.y - rt.y)
    const my = s * (rt.x - lt.x)
    const m00 = mx * x0 + my * y0
    const m10 = mx * x1 + my * y0
    const m01 = mx * x0 + my * y1
    const m11 = mx * x1 + my * y1
    if (Math.max(m00, m10, m01, m11) <= mx * lt.x + my * lt.y || Math.min(m00, m10, m01, m11) >= mx * rb.x + my * rb.y) {
      return false
    }
    return true
  }

  pad(paddingX = 0, paddingY = paddingX): this {
    this.x -= paddingX
    this.y -= paddingY
    this.width += paddingX * 2
    this.height += paddingY * 2
    return this
  }

  fit(rectangle: Rectangle): this {
    const x1 = Math.max(this.x, rectangle.x)
    const x2 = Math.min(this.x + this.width, rectangle.x + rectangle.width)
    const y1 = Math.max(this.y, rectangle.y)
    const y2 = Math.min(this.y + this.height, rectangle.y + rectangle.height)
    this.x = x1
    this.width = Math.max(x2 - x1, 0)
    this.y = y1
    this.height = Math.max(y2 - y1, 0)
    return this
  }

  ceil(resolution = 1, eps = 1e-3): this {
    const x2 = Math.ceil((this.x + this.width - eps) * resolution) / resolution
    const y2 = Math.ceil((this.y + this.height - eps) * resolution) / resolution
    this.x = Math.floor((this.x + eps) * resolution) / resolution
    this.y = Math.floor((this.y + eps) * resolution) / resolution
    this.width = x2 - this.x
    this.height = y2 - this.y
    return this
  }

  scale(x: number, y = x): this {
    this.x *= x
    this.y *= y
    this.width *= x
    this.height *= y
    return this
  }

  enlarge(rectangle: Rectangle): this {
    const x1 = Math.min(this.x, rectangle.x)
    const x2 = Math.max(this.x + this.width, rectangle.x + rectangle.width)
    const y1 = Math.min(this.y, rectangle.y)
    const y2 = Math.max(this.y + this.height, rectangle.y + rectangle.height)
    this.x = x1
    this.width = x2 - x1
    this.y = y1
    this.height = y2 - y1
    return this
  }

  getBounds(out?: Rectangle): Rectangle {
    out || (out = new Rectangle())
    out.copyFrom(this)
    return out
  }

  containsRect(other: Rectangle): boolean {
    if (this.width <= 0 || this.height <= 0) return false
    const x1 = other.x
    const y1 = other.y
    const x2 = other.x + other.width
    const y2 = other.y + other.height
    return x1 >= this.x && x1 < this.x + this.width && y1 >= this.y && y1 < this.y + this.height &&
      x2 >= this.x && x2 <= this.x + this.width && y2 >= this.y && y2 <= this.y + this.height
  }

  set(x: number, y: number, width: number, height: number): this {
    this.x = x
    this.y = y
    this.width = width
    this.height = height
    return this
  }

  toString() {
    return `[pixi.js/math:Rectangle x=${this.x} y=${this.y} width=${this.width} height=${this.height}]`
  }
}
