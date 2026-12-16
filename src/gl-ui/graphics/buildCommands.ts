/*
 * Ported from pixi.js 8.23.0:
 *   lib/scene/graphics/shared/buildCommands/{buildRectangle,buildCircle,buildPolygon,buildArc,
 *     buildAdaptiveQuadratic,buildLine}.mjs,
 *   lib/scene/graphics/shared/utils/triangulateWithHoles.mjs,
 *   lib/scene/graphics/shared/const.mjs,
 *   lib/rendering/renderers/shared/geometry/utils/{buildUvs,transformVertices}.mjs
 * Copyright (c) 2013-2023 Mathew Groves, Chad Engler — MIT License
 *
 * Not ported (no live caller): buildTriangle, buildPixelLine, buildAdaptiveBezier, buildArcTo,
 * buildArcToSvg, roundShape helpers.
 */
import { Point } from '../core/math.ts'
import type { Matrix } from '../core/math.ts'
import earcut from './earcut.ts'
import { getOrientationOfPoints } from './shapes.ts'

export const closePointEps = 1e-4
export const curveEps = 1e-4

/** pixi.js GraphicsContextSystem.defaultOptions (renderer option `bezierSmoothness`, default 0.5). */
export const graphicsContextDefaults = {
  bezierSmoothness: 0.5,
}

export interface ShapeBuilder {
  build(shape: any, points: number[]): boolean
  triangulate(points: number[], vertices: number[], verticesStride: number, verticesOffset: number,
    indices: number[], indicesOffset: number): void
}

// ------------------------------------------------------------------ triangulation

export function triangulateWithHoles(points: number[], holes: number[], vertices: number[], verticesStride: number,
  verticesOffset: number, indices: number[], indicesOffset: number) {
  const triangles = earcut(points, holes, 2)
  if (!triangles) return
  for (let i = 0; i < triangles.length; i += 3) {
    indices[indicesOffset++] = triangles[i] + verticesOffset
    indices[indicesOffset++] = triangles[i + 1] + verticesOffset
    indices[indicesOffset++] = triangles[i + 2] + verticesOffset
  }
  let index = verticesOffset * verticesStride
  for (let i = 0; i < points.length; i += 2) {
    vertices[index] = points[i]
    vertices[index + 1] = points[i + 1]
    index += verticesStride
  }
}

// ------------------------------------------------------------------ shape builders

export const buildRectangle: ShapeBuilder = {
  build(shape, points) {
    const x = shape.x
    const y = shape.y
    const width = shape.width
    const height = shape.height
    if (!(width > 0 && height > 0)) return false
    points[0] = x
    points[1] = y
    points[2] = x + width
    points[3] = y
    points[4] = x + width
    points[5] = y + height
    points[6] = x
    points[7] = y + height
    return true
  },
  triangulate(points, vertices, verticesStride, verticesOffset, indices, indicesOffset) {
    let count = 0
    verticesOffset *= verticesStride
    vertices[verticesOffset + count] = points[0]
    vertices[verticesOffset + count + 1] = points[1]
    count += verticesStride
    vertices[verticesOffset + count] = points[2]
    vertices[verticesOffset + count + 1] = points[3]
    count += verticesStride
    vertices[verticesOffset + count] = points[6]
    vertices[verticesOffset + count + 1] = points[7]
    count += verticesStride
    vertices[verticesOffset + count] = points[4]
    vertices[verticesOffset + count + 1] = points[5]
    count += verticesStride
    const verticesIndex = verticesOffset / verticesStride
    indices[indicesOffset++] = verticesIndex
    indices[indicesOffset++] = verticesIndex + 1
    indices[indicesOffset++] = verticesIndex + 2
    indices[indicesOffset++] = verticesIndex + 1
    indices[indicesOffset++] = verticesIndex + 3
    indices[indicesOffset++] = verticesIndex + 2
  },
}

/** Circle, ellipse and rounded rectangle (pixi.js buildCircle / buildEllipse / buildRoundedRectangle). */
export const buildCircle: ShapeBuilder = {
  build(shape, points) {
    let x: number
    let y: number
    let dx: number
    let dy: number
    let rx: number
    let ry: number
    if (shape.type === 'circle') {
      rx = ry = shape.radius
      if (rx <= 0) return false
      x = shape.x
      y = shape.y
      dx = dy = 0
    } else if (shape.type === 'ellipse') {
      rx = shape.halfWidth
      ry = shape.halfHeight
      if (rx <= 0 || ry <= 0) return false
      x = shape.x
      y = shape.y
      dx = dy = 0
    } else {
      const halfWidth = shape.width / 2
      const halfHeight = shape.height / 2
      x = shape.x + halfWidth
      y = shape.y + halfHeight
      rx = ry = Math.max(0, Math.min(shape.radius, Math.min(halfWidth, halfHeight)))
      dx = halfWidth - rx
      dy = halfHeight - ry
    }
    if (dx < 0 || dy < 0) return false
    const n = Math.ceil(2.3 * Math.sqrt(rx + ry))
    const m = n * 8 + (dx ? 4 : 0) + (dy ? 4 : 0)
    if (m === 0) return false
    if (n === 0) {
      points[0] = points[6] = x + dx
      points[1] = points[3] = y + dy
      points[2] = points[4] = x - dx
      points[5] = points[7] = y - dy
      return true
    }
    let j1 = 0
    let j2 = n * 4 + (dx ? 2 : 0) + 2
    let j3 = j2
    let j4 = m
    let x0 = dx + rx
    let y0 = dy
    let x1 = x + x0
    let x2 = x - x0
    let y1 = y + y0
    points[j1++] = x1
    points[j1++] = y1
    points[--j2] = y1
    points[--j2] = x2
    if (dy) {
      const y22 = y - y0
      points[j3++] = x2
      points[j3++] = y22
      points[--j4] = y22
      points[--j4] = x1
    }
    for (let i = 1; i < n; i++) {
      const a = Math.PI / 2 * (i / n)
      const x02 = dx + Math.cos(a) * rx
      const y02 = dy + Math.sin(a) * ry
      const x12 = x + x02
      const x22 = x - x02
      const y12 = y + y02
      const y22 = y - y02
      points[j1++] = x12
      points[j1++] = y12
      points[--j2] = y12
      points[--j2] = x22
      points[j3++] = x22
      points[j3++] = y22
      points[--j4] = y22
      points[--j4] = x12
    }
    x0 = dx
    y0 = dy + ry
    x1 = x + x0
    x2 = x - x0
    y1 = y + y0
    const y2 = y - y0
    points[j1++] = x1
    points[j1++] = y1
    points[--j4] = y2
    points[--j4] = x1
    if (dx) {
      points[j1++] = x2
      points[j1++] = y1
      points[--j4] = y2
      points[--j4] = x2
    }
    return true
  },
  triangulate(points, vertices, verticesStride, verticesOffset, indices, indicesOffset) {
    if (points.length === 0) return
    let centerX = 0
    let centerY = 0
    for (let i = 0; i < points.length; i += 2) {
      centerX += points[i]
      centerY += points[i + 1]
    }
    centerX /= points.length / 2
    centerY /= points.length / 2
    let count = verticesOffset
    vertices[count * verticesStride] = centerX
    vertices[count * verticesStride + 1] = centerY
    const centerIndex = count++
    for (let i = 0; i < points.length; i += 2) {
      vertices[count * verticesStride] = points[i]
      vertices[count * verticesStride + 1] = points[i + 1]
      if (i > 0) {
        indices[indicesOffset++] = count
        indices[indicesOffset++] = centerIndex
        indices[indicesOffset++] = count - 1
      }
      count++
    }
    indices[indicesOffset++] = centerIndex + 1
    indices[indicesOffset++] = centerIndex
    indices[indicesOffset++] = count - 1
  },
}

const emptyArray: number[] = []

export const buildPolygon: ShapeBuilder = {
  build(shape, points) {
    for (let i = 0; i < shape.points.length; i++) points[i] = shape.points[i]
    return true
  },
  triangulate(points, vertices, verticesStride, verticesOffset, indices, indicesOffset) {
    triangulateWithHoles(points, emptyArray, vertices, verticesStride, verticesOffset, indices, indicesOffset)
  },
}

/** pixi.js shapeBuilders map (ExtensionType.ShapeBuilder), keyed by shape.type. */
export const shapeBuilders: Record<string, ShapeBuilder> = {
  rectangle: buildRectangle,
  polygon: buildPolygon,
  circle: buildCircle,
  ellipse: buildCircle,
  roundedRectangle: buildCircle,
}

// ------------------------------------------------------------------ path curves

/** pixi.js buildArc; note the parameter receives GraphicsPath.arc's `counterclockwise` flag. */
export function buildArc(points: number[], x: number, y: number, radius: number, start: number, end: number,
  clockwise?: boolean, steps?: number) {
  let dist = Math.abs(start - end)
  if (!clockwise && start > end) dist = 2 * Math.PI - dist
  else if (clockwise && end > start) dist = 2 * Math.PI - dist
  steps || (steps = Math.max(6, Math.floor(6 * Math.pow(radius, 1 / 3) * (dist / Math.PI))))
  steps = Math.max(steps, 3)
  let f = dist / steps
  let t = start
  f *= clockwise ? -1 : 1
  for (let i = 0; i < steps + 1; i++) {
    const cs = Math.cos(t)
    const sn = Math.sin(t)
    const nx = x + cs * radius
    const ny = y + sn * radius
    points.push(nx, ny)
    t += f
  }
}

const RECURSION_LIMIT = 8
const FLT_EPSILON = 11920929e-14
const PATH_DISTANCE_EPSILON = 1
const curveAngleToleranceEpsilon = 0.01
const mAngleTolerance = 0

export function buildAdaptiveQuadratic(points: number[], sX: number, sY: number, cp1x: number, cp1y: number,
  eX: number, eY: number, smoothness?: number): number[] {
  const scale = 1
  // a value of 1.0 actually inverts smoothing, so it is capped at 0.99
  const smoothing = Math.min(0.99, Math.max(0, smoothness ?? graphicsContextDefaults.bezierSmoothness))
  let distanceTolerance = (PATH_DISTANCE_EPSILON - smoothing) / scale
  distanceTolerance *= distanceTolerance
  quadraticRecursive(points, sX, sY, cp1x, cp1y, eX, eY, distanceTolerance, 0)
  points.push(eX, eY)
  return points
}

function quadraticRecursive(points: number[], x1: number, y1: number, x2: number, y2: number, x3: number, y3: number,
  distanceTolerance: number, level: number) {
  if (level > RECURSION_LIMIT) return
  const pi = Math.PI
  const x12 = (x1 + x2) / 2
  const y12 = (y1 + y2) / 2
  const x23 = (x2 + x3) / 2
  const y23 = (y2 + y3) / 2
  const x123 = (x12 + x23) / 2
  const y123 = (y12 + y23) / 2
  let dx = x3 - x1
  let dy = y3 - y1
  const d = Math.abs((x2 - x3) * dy - (y2 - y3) * dx)
  if (d > FLT_EPSILON) {
    if (d * d <= distanceTolerance * (dx * dx + dy * dy)) {
      if (mAngleTolerance < curveAngleToleranceEpsilon) {
        points.push(x123, y123)
        return
      }
      let da = Math.abs(Math.atan2(y3 - y2, x3 - x2) - Math.atan2(y2 - y1, x2 - x1))
      if (da >= pi) da = 2 * pi - da
      if (da < mAngleTolerance) {
        points.push(x123, y123)
        return
      }
    }
  } else {
    dx = x123 - (x1 + x3) / 2
    dy = y123 - (y1 + y3) / 2
    if (dx * dx + dy * dy <= distanceTolerance) {
      points.push(x123, y123)
      return
    }
  }
  quadraticRecursive(points, x1, y1, x12, y12, x123, y123, distanceTolerance, level + 1)
  quadraticRecursive(points, x123, y123, x23, y23, x3, y3, distanceTolerance, level + 1)
}

// ------------------------------------------------------------------ strokes

function square(x: number, y: number, nx: number, ny: number, innerWeight: number, outerWeight: number,
  clockwise: boolean, verts: number[]): number {
  const ix = x - nx * innerWeight
  const iy = y - ny * innerWeight
  const ox = x + nx * outerWeight
  const oy = y + ny * outerWeight
  let exx: number
  let eyy: number
  if (clockwise) {
    exx = ny
    eyy = -nx
  } else {
    exx = -ny
    eyy = nx
  }
  const eix = ix + exx
  const eiy = iy + eyy
  const eox = ox + exx
  const eoy = oy + eyy
  verts.push(eix, eiy)
  verts.push(eox, eoy)
  return 2
}

function round(cx: number, cy: number, sx: number, sy: number, ex: number, ey: number, verts: number[],
  clockwise: boolean): number {
  const cx2p0x = sx - cx
  const cy2p0y = sy - cy
  let angle0 = Math.atan2(cx2p0x, cy2p0y)
  let angle1 = Math.atan2(ex - cx, ey - cy)
  if (clockwise && angle0 < angle1) angle0 += Math.PI * 2
  else if (!clockwise && angle0 > angle1) angle1 += Math.PI * 2
  let startAngle = angle0
  const angleDiff = angle1 - angle0
  const absAngleDiff = Math.abs(angleDiff)
  const radius = Math.sqrt(cx2p0x * cx2p0x + cy2p0y * cy2p0y)
  const segCount = (15 * absAngleDiff * Math.sqrt(radius) / Math.PI >> 0) + 1
  const angleInc = angleDiff / segCount
  startAngle += angleInc
  if (clockwise) {
    verts.push(cx, cy)
    verts.push(sx, sy)
    for (let i = 1, angle = startAngle; i < segCount; i++, angle += angleInc) {
      verts.push(cx, cy)
      verts.push(cx + Math.sin(angle) * radius, cy + Math.cos(angle) * radius)
    }
    verts.push(cx, cy)
    verts.push(ex, ey)
  } else {
    verts.push(sx, sy)
    verts.push(cx, cy)
    for (let i = 1, angle = startAngle; i < segCount; i++, angle += angleInc) {
      verts.push(cx + Math.sin(angle) * radius, cy + Math.cos(angle) * radius)
      verts.push(cx, cy)
    }
    verts.push(ex, ey)
    verts.push(cx, cy)
  }
  return segCount * 2
}

export interface LineStyle {
  width: number
  alignment: number
  miterLimit: number
  cap: 'butt' | 'round' | 'square'
  join: 'miter' | 'round' | 'bevel'
}

/** Triangle-strip-as-list stroke builder (pixi.js buildLine). Appends to vertices / indices. */
export function buildLine(points: number[], lineStyle: LineStyle, flipAlignment: boolean, closed: boolean,
  vertices: number[], indices: number[]) {
  const eps = closePointEps
  if (points.length === 0) return
  const style = lineStyle
  let alignment = style.alignment
  if (lineStyle.alignment !== 0.5) {
    let orientation = getOrientationOfPoints(points)
    if (flipAlignment) orientation *= -1
    alignment = (alignment - 0.5) * orientation + 0.5
  }
  const firstPoint = new Point(points[0], points[1])
  const lastPoint = new Point(points[points.length - 2], points[points.length - 1])
  const closedShape = closed
  const closedPath = Math.abs(firstPoint.x - lastPoint.x) < eps && Math.abs(firstPoint.y - lastPoint.y) < eps
  if (closedShape) {
    points = points.slice()
    if (closedPath) {
      points.pop()
      points.pop()
      lastPoint.set(points[points.length - 2], points[points.length - 1])
    }
    const midPointX = (firstPoint.x + lastPoint.x) * 0.5
    const midPointY = (lastPoint.y + firstPoint.y) * 0.5
    points.unshift(midPointX, midPointY)
    points.push(midPointX, midPointY)
  }
  const verts = vertices
  const length = points.length / 2
  let indexCount = points.length
  const indexStart = verts.length / 2
  const width = style.width / 2
  const widthSquared = width * width
  const miterLimitSquared = style.miterLimit * style.miterLimit
  let x0 = points[0]
  let y0 = points[1]
  let x1 = points[2]
  let y1 = points[3]
  let x2 = 0
  let y2 = 0
  let perpX = -(y0 - y1)
  let perpY = x0 - x1
  let perp1x = 0
  let perp1y = 0
  let dist = Math.sqrt(perpX * perpX + perpY * perpY)
  perpX /= dist
  perpY /= dist
  perpX *= width
  perpY *= width
  const ratio = alignment
  const innerWeight = (1 - ratio) * 2
  const outerWeight = ratio * 2
  if (!closedShape) {
    if (style.cap === 'round') {
      indexCount += round(
        x0 - perpX * (innerWeight - outerWeight) * 0.5,
        y0 - perpY * (innerWeight - outerWeight) * 0.5,
        x0 - perpX * innerWeight,
        y0 - perpY * innerWeight,
        x0 + perpX * outerWeight,
        y0 + perpY * outerWeight,
        verts,
        true,
      ) + 2
    } else if (style.cap === 'square') {
      indexCount += square(x0, y0, perpX, perpY, innerWeight, outerWeight, true, verts)
    }
  }
  verts.push(x0 - perpX * innerWeight, y0 - perpY * innerWeight)
  verts.push(x0 + perpX * outerWeight, y0 + perpY * outerWeight)
  for (let i = 1; i < length - 1; ++i) {
    x0 = points[(i - 1) * 2]
    y0 = points[(i - 1) * 2 + 1]
    x1 = points[i * 2]
    y1 = points[i * 2 + 1]
    x2 = points[(i + 1) * 2]
    y2 = points[(i + 1) * 2 + 1]
    perpX = -(y0 - y1)
    perpY = x0 - x1
    dist = Math.sqrt(perpX * perpX + perpY * perpY)
    perpX /= dist
    perpY /= dist
    perpX *= width
    perpY *= width
    perp1x = -(y1 - y2)
    perp1y = x1 - x2
    dist = Math.sqrt(perp1x * perp1x + perp1y * perp1y)
    perp1x /= dist
    perp1y /= dist
    perp1x *= width
    perp1y *= width
    const dx0 = x1 - x0
    const dy0 = y0 - y1
    const dx1 = x1 - x2
    const dy1 = y2 - y1
    const dot = dx0 * dx1 + dy0 * dy1
    const cross = dy0 * dx1 - dy1 * dx0
    const clockwise = cross < 0
    if (Math.abs(cross) < 1e-3 * Math.abs(dot)) {
      verts.push(x1 - perpX * innerWeight, y1 - perpY * innerWeight)
      verts.push(x1 + perpX * outerWeight, y1 + perpY * outerWeight)
      if (dot >= 0) {
        if (style.join === 'round') {
          indexCount += round(
            x1,
            y1,
            x1 - perpX * innerWeight,
            y1 - perpY * innerWeight,
            x1 - perp1x * innerWeight,
            y1 - perp1y * innerWeight,
            verts,
            false,
          ) + 4
        } else {
          indexCount += 2
        }
        verts.push(x1 - perp1x * outerWeight, y1 - perp1y * outerWeight)
        verts.push(x1 + perp1x * innerWeight, y1 + perp1y * innerWeight)
      }
      continue
    }
    const c1 = (-perpX + x0) * (-perpY + y1) - (-perpX + x1) * (-perpY + y0)
    const c2 = (-perp1x + x2) * (-perp1y + y1) - (-perp1x + x1) * (-perp1y + y2)
    const px = (dx0 * c2 - dx1 * c1) / cross
    const py = (dy1 * c1 - dy0 * c2) / cross
    const pDist = (px - x1) * (px - x1) + (py - y1) * (py - y1)
    const imx = x1 + (px - x1) * innerWeight
    const imy = y1 + (py - y1) * innerWeight
    const omx = x1 - (px - x1) * outerWeight
    const omy = y1 - (py - y1) * outerWeight
    const smallerInsideSegmentSq = Math.min(dx0 * dx0 + dy0 * dy0, dx1 * dx1 + dy1 * dy1)
    const insideWeight = clockwise ? innerWeight : outerWeight
    const smallerInsideDiagonalSq = smallerInsideSegmentSq + insideWeight * insideWeight * widthSquared
    const insideMiterOk = pDist <= smallerInsideDiagonalSq
    if (insideMiterOk) {
      if (style.join === 'bevel' || pDist / widthSquared > miterLimitSquared) {
        if (clockwise) {
          verts.push(imx, imy)
          verts.push(x1 + perpX * outerWeight, y1 + perpY * outerWeight)
          verts.push(imx, imy)
          verts.push(x1 + perp1x * outerWeight, y1 + perp1y * outerWeight)
        } else {
          verts.push(x1 - perpX * innerWeight, y1 - perpY * innerWeight)
          verts.push(omx, omy)
          verts.push(x1 - perp1x * innerWeight, y1 - perp1y * innerWeight)
          verts.push(omx, omy)
        }
        indexCount += 2
      } else if (style.join === 'round') {
        if (clockwise) {
          verts.push(imx, imy)
          verts.push(x1 + perpX * outerWeight, y1 + perpY * outerWeight)
          indexCount += round(
            x1,
            y1,
            x1 + perpX * outerWeight,
            y1 + perpY * outerWeight,
            x1 + perp1x * outerWeight,
            y1 + perp1y * outerWeight,
            verts,
            true,
          ) + 4
          verts.push(imx, imy)
          verts.push(x1 + perp1x * outerWeight, y1 + perp1y * outerWeight)
        } else {
          verts.push(x1 - perpX * innerWeight, y1 - perpY * innerWeight)
          verts.push(omx, omy)
          indexCount += round(
            x1,
            y1,
            x1 - perpX * innerWeight,
            y1 - perpY * innerWeight,
            x1 - perp1x * innerWeight,
            y1 - perp1y * innerWeight,
            verts,
            false,
          ) + 4
          verts.push(x1 - perp1x * innerWeight, y1 - perp1y * innerWeight)
          verts.push(omx, omy)
        }
      } else {
        verts.push(imx, imy)
        verts.push(omx, omy)
      }
    } else {
      verts.push(x1 - perpX * innerWeight, y1 - perpY * innerWeight)
      verts.push(x1 + perpX * outerWeight, y1 + perpY * outerWeight)
      if (style.join === 'round') {
        if (clockwise) {
          indexCount += round(
            x1,
            y1,
            x1 + perpX * outerWeight,
            y1 + perpY * outerWeight,
            x1 + perp1x * outerWeight,
            y1 + perp1y * outerWeight,
            verts,
            true,
          ) + 2
        } else {
          indexCount += round(
            x1,
            y1,
            x1 - perpX * innerWeight,
            y1 - perpY * innerWeight,
            x1 - perp1x * innerWeight,
            y1 - perp1y * innerWeight,
            verts,
            false,
          ) + 2
        }
      } else if (style.join === 'miter' && pDist / widthSquared <= miterLimitSquared) {
        if (clockwise) {
          verts.push(omx, omy)
          verts.push(omx, omy)
        } else {
          verts.push(imx, imy)
          verts.push(imx, imy)
        }
        indexCount += 2
      }
      verts.push(x1 - perp1x * innerWeight, y1 - perp1y * innerWeight)
      verts.push(x1 + perp1x * outerWeight, y1 + perp1y * outerWeight)
      indexCount += 2
    }
  }
  x0 = points[(length - 2) * 2]
  y0 = points[(length - 2) * 2 + 1]
  x1 = points[(length - 1) * 2]
  y1 = points[(length - 1) * 2 + 1]
  perpX = -(y0 - y1)
  perpY = x0 - x1
  dist = Math.sqrt(perpX * perpX + perpY * perpY)
  perpX /= dist
  perpY /= dist
  perpX *= width
  perpY *= width
  verts.push(x1 - perpX * innerWeight, y1 - perpY * innerWeight)
  verts.push(x1 + perpX * outerWeight, y1 + perpY * outerWeight)
  if (!closedShape) {
    if (style.cap === 'round') {
      indexCount += round(
        x1 - perpX * (innerWeight - outerWeight) * 0.5,
        y1 - perpY * (innerWeight - outerWeight) * 0.5,
        x1 - perpX * innerWeight,
        y1 - perpY * innerWeight,
        x1 + perpX * outerWeight,
        y1 + perpY * outerWeight,
        verts,
        false,
      ) + 2
    } else if (style.cap === 'square') {
      indexCount += square(x1, y1, perpX, perpY, innerWeight, outerWeight, false, verts)
    }
  }
  const eps2 = curveEps * curveEps
  for (let i = indexStart; i < indexCount + indexStart - 2; ++i) {
    x0 = verts[i * 2]
    y0 = verts[i * 2 + 1]
    x1 = verts[(i + 1) * 2]
    y1 = verts[(i + 1) * 2 + 1]
    x2 = verts[(i + 2) * 2]
    y2 = verts[(i + 2) * 2 + 1]
    if (Math.abs(x0 * (y1 - y2) + x1 * (y2 - y0) + x2 * (y0 - y1)) < eps2) continue
    indices.push(i, i + 1, i + 2)
  }
}

// ------------------------------------------------------------------ vertex utilities

export function transformVertices(vertices: number[], m: Matrix, offset?: number, stride?: number, size?: number) {
  const a = m.a
  const b = m.b
  const c = m.c
  const d = m.d
  const tx = m.tx
  const ty = m.ty
  offset || (offset = 0)
  stride || (stride = 2)
  size || (size = vertices.length / stride - offset)
  let index = offset * stride
  for (let i = 0; i < size; i++) {
    const x = vertices[index]
    const y = vertices[index + 1]
    vertices[index] = a * x + c * y + tx
    vertices[index + 1] = b * x + d * y + ty
    index += stride
  }
}

export function buildUvs(vertices: number[], verticesStride: number, verticesOffset: number, uvs: number[],
  uvsOffset: number, uvsStride: number, size: number, matrix: Matrix) {
  let index = 0
  verticesOffset *= verticesStride
  uvsOffset *= uvsStride
  const a = matrix.a
  const b = matrix.b
  const c = matrix.c
  const d = matrix.d
  const tx = matrix.tx
  const ty = matrix.ty
  while (index < size) {
    const x = vertices[verticesOffset]
    const y = vertices[verticesOffset + 1]
    uvs[uvsOffset] = a * x + c * y + tx
    uvs[uvsOffset + 1] = b * x + d * y + ty
    uvsOffset += uvsStride
    verticesOffset += verticesStride
    index++
  }
}

export function buildSimpleUvs(uvs: number[], uvsOffset: number, uvsStride: number, size: number) {
  let index = 0
  uvsOffset *= uvsStride
  while (index < size) {
    uvs[uvsOffset] = 0
    uvs[uvsOffset + 1] = 0
    uvsOffset += uvsStride
    index++
  }
}
