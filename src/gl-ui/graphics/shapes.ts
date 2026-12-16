/*
 * Ported from pixi.js 8.23.0:
 *   lib/maths/shapes/Circle.mjs, lib/maths/shapes/Ellipse.mjs, lib/maths/shapes/Polygon.mjs,
 *   lib/maths/shapes/RoundedRectangle.mjs, lib/maths/misc/getOrientationOfPoints.mjs,
 *   lib/maths/misc/squaredDistanceToLineSegment.mjs
 * Copyright (c) 2013-2023 Mathew Groves, Chad Engler — MIT License
 *
 * Rectangle lives in core/math.ts. Only the members Graphics uses are ported (contains, strokeContains,
 * getBounds, clone, Polygon.lastX/lastY and its deprecated x/y aliases that ShapePath reads).
 */
import { Rectangle } from '../core/math.ts'

export function getOrientationOfPoints(points: number[]): number {
  const m = points.length
  if (m < 6) return 1
  let area = 0
  for (let i = 0, x1 = points[m - 2], y1 = points[m - 1]; i < m; i += 2) {
    const x2 = points[i]
    const y2 = points[i + 1]
    area += (x2 - x1) * (y2 + y1)
    x1 = x2
    y1 = y2
  }
  if (area < 0) return -1
  return 1
}

export function squaredDistanceToLineSegment(x: number, y: number, x1: number, y1: number, x2: number, y2: number): number {
  const a = x - x1
  const b = y - y1
  const c = x2 - x1
  const d = y2 - y1
  const dot = a * c + b * d
  const lenSq = c * c + d * d
  let param = -1
  if (lenSq !== 0) param = dot / lenSq
  let xx: number
  let yy: number
  if (param < 0) {
    xx = x1
    yy = y1
  } else if (param > 1) {
    xx = x2
    yy = y2
  } else {
    xx = x1 + param * c
    yy = y1 + param * d
  }
  const dx = x - xx
  const dy = y - yy
  return dx * dx + dy * dy
}

export class Circle {
  readonly type = 'circle'
  x: number
  y: number
  radius: number

  constructor(x = 0, y = 0, radius = 0) {
    this.x = x
    this.y = y
    this.radius = radius
  }

  clone(): Circle { return new Circle(this.x, this.y, this.radius) }

  contains(x: number, y: number): boolean {
    if (this.radius <= 0) return false
    const r2 = this.radius * this.radius
    let dx = this.x - x
    let dy = this.y - y
    dx *= dx
    dy *= dy
    return dx + dy <= r2
  }

  strokeContains(x: number, y: number, width: number, alignment = 0.5): boolean {
    if (this.radius === 0) return false
    const dx = this.x - x
    const dy = this.y - y
    const radius = this.radius
    const outerWidth = (1 - alignment) * width
    const distance = Math.sqrt(dx * dx + dy * dy)
    return distance <= radius + outerWidth && distance > radius - (width - outerWidth)
  }

  getBounds(out?: Rectangle): Rectangle {
    out || (out = new Rectangle())
    out.x = this.x - this.radius
    out.y = this.y - this.radius
    out.width = this.radius * 2
    out.height = this.radius * 2
    return out
  }
}

export class Ellipse {
  readonly type = 'ellipse'
  x: number
  y: number
  halfWidth: number
  halfHeight: number

  constructor(x = 0, y = 0, halfWidth = 0, halfHeight = 0) {
    this.x = x
    this.y = y
    this.halfWidth = halfWidth
    this.halfHeight = halfHeight
  }

  clone(): Ellipse { return new Ellipse(this.x, this.y, this.halfWidth, this.halfHeight) }

  contains(x: number, y: number): boolean {
    if (this.halfWidth <= 0 || this.halfHeight <= 0) return false
    let normx = (x - this.x) / this.halfWidth
    let normy = (y - this.y) / this.halfHeight
    normx *= normx
    normy *= normy
    return normx + normy <= 1
  }

  strokeContains(x: number, y: number, strokeWidth: number, alignment = 0.5): boolean {
    const { halfWidth, halfHeight } = this
    if (halfWidth <= 0 || halfHeight <= 0) return false
    const strokeOuterWidth = strokeWidth * (1 - alignment)
    const strokeInnerWidth = strokeWidth - strokeOuterWidth
    const innerHorizontal = halfWidth - strokeInnerWidth
    const innerVertical = halfHeight - strokeInnerWidth
    const outerHorizontal = halfWidth + strokeOuterWidth
    const outerVertical = halfHeight + strokeOuterWidth
    const normalizedX = x - this.x
    const normalizedY = y - this.y
    const outerEllipse = normalizedX * normalizedX / (outerHorizontal * outerHorizontal) +
      normalizedY * normalizedY / (outerVertical * outerVertical)
    if (outerEllipse > 1) return false
    if (innerHorizontal <= 0 || innerVertical <= 0) return true
    const innerEllipse = normalizedX * normalizedX / (innerHorizontal * innerHorizontal) +
      normalizedY * normalizedY / (innerVertical * innerVertical)
    return innerEllipse > 1
  }

  getBounds(out?: Rectangle): Rectangle {
    out || (out = new Rectangle())
    out.x = this.x - this.halfWidth
    out.y = this.y - this.halfHeight
    out.width = this.halfWidth * 2
    out.height = this.halfHeight * 2
    return out
  }
}

export class Polygon {
  readonly type = 'polygon'
  points: number[]
  closePath: boolean

  constructor(...points: any[]) {
    let flat = Array.isArray(points[0]) ? points[0] : points
    if (typeof flat[0] !== 'number') {
      const p: number[] = []
      for (let i = 0, il = flat.length; i < il; i++) p.push(flat[i].x, flat[i].y)
      flat = p
    }
    this.points = flat
    this.closePath = true
  }

  clone(): Polygon {
    const polygon = new Polygon(this.points.slice())
    polygon.closePath = this.closePath
    return polygon
  }

  contains(x: number, y: number): boolean {
    let inside = false
    const length = this.points.length / 2
    for (let i = 0, j = length - 1; i < length; j = i++) {
      const xi = this.points[i * 2]
      const yi = this.points[i * 2 + 1]
      const xj = this.points[j * 2]
      const yj = this.points[j * 2 + 1]
      const intersect = yi > y !== yj > y && x < (xj - xi) * ((y - yi) / (yj - yi)) + xi
      if (intersect) inside = !inside
    }
    return inside
  }

  strokeContains(x: number, y: number, strokeWidth: number, alignment = 0.5): boolean {
    const { points } = this
    const alignedByWinding = alignment === 0.5 ? alignment : (alignment - 0.5) * getOrientationOfPoints(points) + 0.5
    const outerWidth = strokeWidth * alignedByWinding
    const innerWidth = strokeWidth - outerWidth
    const outerWidthSquared = outerWidth * outerWidth
    const innerWidthSquared = innerWidth * innerWidth
    const iterationLength = points.length - (this.closePath ? 0 : 2)
    for (let i = 0; i < iterationLength; i += 2) {
      const x1 = points[i]
      const y1 = points[i + 1]
      const x2 = points[(i + 2) % points.length]
      const y2 = points[(i + 3) % points.length]
      const distanceSquared = squaredDistanceToLineSegment(x, y, x1, y1, x2, y2)
      const sign = Math.sign((x2 - x1) * (y - y1) - (y2 - y1) * (x - x1))
      if (distanceSquared <= (sign < 0 ? outerWidthSquared : innerWidthSquared)) return true
    }
    return false
  }

  getBounds(out?: Rectangle): Rectangle {
    out || (out = new Rectangle())
    const points = this.points
    let minX = Infinity
    let maxX = -Infinity
    let minY = Infinity
    let maxY = -Infinity
    for (let i = 0, n = points.length; i < n; i += 2) {
      const x = points[i]
      const y = points[i + 1]
      minX = x < minX ? x : minX
      maxX = x > maxX ? x : maxX
      minY = y < minY ? y : minY
      maxY = y > maxY ? y : maxY
    }
    out.x = minX
    out.width = maxX - minX
    out.y = minY
    out.height = maxY - minY
    return out
  }

  get lastX(): number { return this.points[this.points.length - 2] }
  get lastY(): number { return this.points[this.points.length - 1] }
  /** Deprecated alias of lastX in pixi.js (still read by ShapePath._ensurePoly). */
  get x(): number { return this.points[this.points.length - 2] }
  /** Deprecated alias of lastY in pixi.js. */
  get y(): number { return this.points[this.points.length - 1] }
}

const isCornerWithinStroke = (pX: number, pY: number, cornerX: number, cornerY: number, radius: number,
  strokeWidthInner: number, strokeWidthOuter: number) => {
  const dx = pX - cornerX
  const dy = pY - cornerY
  const distance = Math.sqrt(dx * dx + dy * dy)
  return distance >= radius - strokeWidthInner && distance <= radius + strokeWidthOuter
}

export class RoundedRectangle {
  readonly type = 'roundedRectangle'
  x: number
  y: number
  width: number
  height: number
  radius: number

  constructor(x = 0, y = 0, width = 0, height = 0, radius = 20) {
    this.x = x
    this.y = y
    this.width = width
    this.height = height
    this.radius = radius
  }

  getBounds(out?: Rectangle): Rectangle {
    out || (out = new Rectangle())
    out.x = this.x
    out.y = this.y
    out.width = this.width
    out.height = this.height
    return out
  }

  clone(): RoundedRectangle {
    return new RoundedRectangle(this.x, this.y, this.width, this.height, this.radius)
  }

  contains(x: number, y: number): boolean {
    if (this.width <= 0 || this.height <= 0) return false
    if (x >= this.x && x <= this.x + this.width) {
      if (y >= this.y && y <= this.y + this.height) {
        const radius = Math.max(0, Math.min(this.radius, Math.min(this.width, this.height) / 2))
        if (y >= this.y + radius && y <= this.y + this.height - radius ||
          x >= this.x + radius && x <= this.x + this.width - radius) return true
        let dx = x - (this.x + radius)
        let dy = y - (this.y + radius)
        const radius2 = radius * radius
        if (dx * dx + dy * dy <= radius2) return true
        dx = x - (this.x + this.width - radius)
        if (dx * dx + dy * dy <= radius2) return true
        dy = y - (this.y + this.height - radius)
        if (dx * dx + dy * dy <= radius2) return true
        dx = x - (this.x + radius)
        if (dx * dx + dy * dy <= radius2) return true
      }
    }
    return false
  }

  strokeContains(pX: number, pY: number, strokeWidth: number, alignment = 0.5): boolean {
    const { x, y, width, height } = this
    const radius = Math.max(0, Math.min(this.radius, Math.min(width, height) / 2))
    const strokeWidthOuter = strokeWidth * (1 - alignment)
    const strokeWidthInner = strokeWidth - strokeWidthOuter
    const innerX = x + radius
    const innerY = y + radius
    const innerWidth = width - radius * 2
    const innerHeight = height - radius * 2
    const rightBound = x + width
    const bottomBound = y + height
    if ((pX >= x - strokeWidthOuter && pX <= x + strokeWidthInner ||
      pX >= rightBound - strokeWidthInner && pX <= rightBound + strokeWidthOuter) &&
      pY >= innerY && pY <= innerY + innerHeight) return true
    if ((pY >= y - strokeWidthOuter && pY <= y + strokeWidthInner ||
      pY >= bottomBound - strokeWidthInner && pY <= bottomBound + strokeWidthOuter) &&
      pX >= innerX && pX <= innerX + innerWidth) return true
    return pX < innerX && pY < innerY &&
        isCornerWithinStroke(pX, pY, innerX, innerY, radius, strokeWidthInner, strokeWidthOuter) ||
      pX > rightBound - radius && pY < innerY &&
        isCornerWithinStroke(pX, pY, rightBound - radius, innerY, radius, strokeWidthInner, strokeWidthOuter) ||
      pX > rightBound - radius && pY > bottomBound - radius &&
        isCornerWithinStroke(pX, pY, rightBound - radius, bottomBound - radius, radius, strokeWidthInner, strokeWidthOuter) ||
      pX < innerX && pY > bottomBound - radius &&
        isCornerWithinStroke(pX, pY, innerX, bottomBound - radius, radius, strokeWidthInner, strokeWidthOuter)
  }
}

/** Any shape a ShapePath primitive can hold. */
export type ShapePrimitiveShape = Rectangle | Circle | Ellipse | Polygon | RoundedRectangle
