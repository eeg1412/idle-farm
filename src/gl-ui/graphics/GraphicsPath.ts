/*
 * Ported from pixi.js 8.23.0:
 *   lib/scene/graphics/shared/path/GraphicsPath.mjs, lib/scene/graphics/shared/path/ShapePath.mjs
 * Copyright (c) 2013-2023 Mathew Groves, Chad Engler — MIT License
 *
 * Path commands kept (the ones live code reaches through GraphicsContext): moveTo, lineTo, arc,
 * quadraticCurveTo, closePath, rect, roundRect, circle, ellipse, poly, addPath (used by cut()), clear,
 * clone, getLastPoint, bounds. Not ported (no live caller): SVG path strings, arcTo, arcToSvg,
 * bezierCurveTo, the *Short curve helpers, regularPoly, roundPoly, roundShape, filletRect,
 * chamferRect, star, transform(), checkForHoles hole detection.
 * pixi.js quirks are kept on purpose, e.g. getLastPoint() reads data[5]/data[6] after an "arc".
 */
import { Bounds } from '../core/Bounds.ts'
import { Rectangle } from '../core/math.ts'
import type { Matrix, PointData } from '../core/math.ts'
import { uid } from '../core/Texture.ts'
import { buildAdaptiveQuadratic, buildArc } from './buildCommands.ts'
import { Circle, Ellipse, Polygon, RoundedRectangle } from './shapes.ts'
import type { ShapePrimitiveShape } from './shapes.ts'

export interface PathInstruction {
  action: string
  data: any[]
}

export interface ShapePrimitive {
  shape: ShapePrimitiveShape
  transform?: Matrix
  holes?: ShapePrimitive[]
}

export class GraphicsPath {
  instructions: PathInstruction[]
  uid: number
  _dirty: boolean
  checkForHoles: boolean
  _shapePath: ShapePath | undefined

  constructor(instructions?: PathInstruction[], signed = false) {
    this.instructions = []
    this.uid = uid('graphicsPath')
    this._dirty = true
    this.checkForHoles = signed
    this.instructions = instructions?.slice() ?? []
  }

  get shapePath(): ShapePath {
    if (!this._shapePath) this._shapePath = new ShapePath(this)
    if (this._dirty) {
      this._dirty = false
      this._shapePath.buildPath()
    }
    return this._shapePath
  }

  addPath(path: GraphicsPath, transform?: Matrix): this {
    path = path.clone()
    this.instructions.push({ action: 'addPath', data: [path, transform] })
    this._dirty = true
    return this
  }

  arc(...args: any[]): this {
    this.instructions.push({ action: 'arc', data: args })
    this._dirty = true
    return this
  }

  closePath(): this {
    this.instructions.push({ action: 'closePath', data: [] })
    this._dirty = true
    return this
  }

  ellipse(...args: any[]): this {
    this.instructions.push({ action: 'ellipse', data: args })
    this._dirty = true
    return this
  }

  lineTo(...args: any[]): this {
    this.instructions.push({ action: 'lineTo', data: args })
    this._dirty = true
    return this
  }

  /** Like pixi.js, a bare moveTo does not mark the path dirty. */
  moveTo(...args: any[]): this {
    this.instructions.push({ action: 'moveTo', data: args })
    return this
  }

  quadraticCurveTo(...args: any[]): this {
    this.instructions.push({ action: 'quadraticCurveTo', data: args })
    this._dirty = true
    return this
  }

  rect(x: number, y: number, w: number, h: number, transform?: Matrix): this {
    this.instructions.push({ action: 'rect', data: [x, y, w, h, transform] })
    this._dirty = true
    return this
  }

  circle(x: number, y: number, radius: number, transform?: Matrix): this {
    this.instructions.push({ action: 'circle', data: [x, y, radius, transform] })
    this._dirty = true
    return this
  }

  roundRect(...args: any[]): this {
    this.instructions.push({ action: 'roundRect', data: args })
    this._dirty = true
    return this
  }

  poly(...args: any[]): this {
    this.instructions.push({ action: 'poly', data: args })
    this._dirty = true
    return this
  }

  clone(deep = false): GraphicsPath {
    const newGraphicsPath2D = new GraphicsPath()
    newGraphicsPath2D.checkForHoles = this.checkForHoles
    if (!deep) {
      newGraphicsPath2D.instructions = this.instructions.slice()
    } else {
      for (let i = 0; i < this.instructions.length; i++) {
        const instruction = this.instructions[i]
        newGraphicsPath2D.instructions.push({ action: instruction.action, data: instruction.data.slice() })
      }
    }
    return newGraphicsPath2D
  }

  clear(): this {
    this.instructions.length = 0
    this._dirty = true
    return this
  }

  get bounds(): Bounds {
    return this.shapePath.bounds
  }

  getLastPoint<T extends PointData>(out: T): T {
    let index = this.instructions.length - 1
    let lastInstruction = this.instructions[index]
    if (!lastInstruction) {
      out.x = 0
      out.y = 0
      return out
    }
    while (lastInstruction.action === 'closePath') {
      index--
      if (index < 0) {
        out.x = 0
        out.y = 0
        return out
      }
      lastInstruction = this.instructions[index]
    }
    switch (lastInstruction.action) {
      case 'moveTo':
      case 'lineTo':
        out.x = lastInstruction.data[0]
        out.y = lastInstruction.data[1]
        break
      case 'quadraticCurveTo':
        out.x = lastInstruction.data[2]
        out.y = lastInstruction.data[3]
        break
      case 'bezierCurveTo':
        out.x = lastInstruction.data[4]
        out.y = lastInstruction.data[5]
        break
      case 'arc':
      case 'arcToSvg':
        out.x = lastInstruction.data[5]
        out.y = lastInstruction.data[6]
        break
      case 'addPath':
        lastInstruction.data[0].getLastPoint(out)
        break
    }
    return out
  }
}

const tempRectangle = new Rectangle()

/** Converts a GraphicsPath's instructions into shape primitives (pixi.js ShapePath). */
export class ShapePath {
  shapePrimitives: ShapePrimitive[]
  _currentPoly: Polygon | null
  _bounds: Bounds
  _graphicsPath2D: GraphicsPath
  signed: boolean

  constructor(graphicsPath2D: GraphicsPath) {
    this.shapePrimitives = []
    this._currentPoly = null
    this._bounds = new Bounds()
    this._graphicsPath2D = graphicsPath2D
    this.signed = graphicsPath2D.checkForHoles
  }

  moveTo(x: number, y: number): this {
    this.startPoly(x, y)
    return this
  }

  lineTo(x: number, y: number): this {
    this._ensurePoly()
    const points = this._currentPoly.points
    const fromX = points[points.length - 2]
    const fromY = points[points.length - 1]
    if (fromX !== x || fromY !== y) points.push(x, y)
    return this
  }

  arc(x: number, y: number, radius: number, startAngle: number, endAngle: number, counterclockwise?: boolean): this {
    this._ensurePoly(false)
    const points = this._currentPoly.points
    buildArc(points, x, y, radius, startAngle, endAngle, counterclockwise)
    return this
  }

  quadraticCurveTo(cp1x: number, cp1y: number, x: number, y: number, smoothing?: number): this {
    this._ensurePoly()
    const currentPoly = this._currentPoly
    buildAdaptiveQuadratic(this._currentPoly.points, currentPoly.lastX, currentPoly.lastY, cp1x, cp1y, x, y, smoothing)
    return this
  }

  closePath(): this {
    this.endPoly(true)
    return this
  }

  addPath(path: GraphicsPath, transform?: Matrix): this {
    this.endPoly()
    if (transform && !transform.isIdentity()) {
      throw new Error('[gl-ui] GraphicsPath.addPath with a transform is not ported (no live caller)')
    }
    for (let i = 0; i < path.instructions.length; i++) {
      const instruction = path.instructions[i]
      ;(this as any)[instruction.action](...instruction.data)
    }
    return this
  }

  finish(closePath = false) {
    this.endPoly(closePath)
  }

  rect(x: number, y: number, w: number, h: number, transform?: Matrix): this {
    this.drawShape(new Rectangle(x, y, w, h), transform)
    return this
  }

  circle(x: number, y: number, radius: number, transform?: Matrix): this {
    this.drawShape(new Circle(x, y, radius), transform)
    return this
  }

  poly(points: any, close?: boolean, transform?: Matrix): this {
    const polygon = new Polygon(points)
    polygon.closePath = close
    this.drawShape(polygon, transform)
    return this
  }

  ellipse(x: number, y: number, radiusX: number, radiusY: number, transform?: Matrix): this {
    this.drawShape(new Ellipse(x, y, radiusX, radiusY), transform)
    return this
  }

  roundRect(x: number, y: number, w: number, h: number, radius?: number, transform?: Matrix): this {
    this.drawShape(new RoundedRectangle(x, y, w, h, radius), transform)
    return this
  }

  drawShape(shape: ShapePrimitiveShape, matrix?: Matrix): this {
    this.endPoly()
    this.shapePrimitives.push({ shape, transform: matrix })
    return this
  }

  startPoly(x: number, y: number): this {
    let currentPoly = this._currentPoly
    if (currentPoly) this.endPoly()
    currentPoly = new Polygon()
    currentPoly.points.push(x, y)
    this._currentPoly = currentPoly
    return this
  }

  endPoly(closePath = false): this {
    const shape = this._currentPoly
    if (shape && shape.points.length > 2) {
      shape.closePath = closePath
      this.shapePrimitives.push({ shape })
    }
    this._currentPoly = null
    return this
  }

  _ensurePoly(start = true) {
    if (this._currentPoly) return
    this._currentPoly = new Polygon()
    if (start) {
      const lastShape = this.shapePrimitives[this.shapePrimitives.length - 1]
      if (lastShape) {
        let lx = lastShape.shape.x
        let ly = lastShape.shape.y
        if (lastShape.transform && !lastShape.transform.isIdentity()) {
          const t = lastShape.transform
          const tempX = lx
          lx = t.a * lx + t.c * ly + t.tx
          ly = t.b * tempX + t.d * ly + t.ty
        }
        this._currentPoly.points.push(lx, ly)
      } else {
        this._currentPoly.points.push(0, 0)
      }
    }
  }

  buildPath() {
    const path = this._graphicsPath2D
    this.shapePrimitives.length = 0
    this._currentPoly = null
    for (let i = 0; i < path.instructions.length; i++) {
      const instruction = path.instructions[i]
      ;(this as any)[instruction.action](...instruction.data)
    }
    this.finish()
  }

  get bounds(): Bounds {
    const bounds = this._bounds
    bounds.clear()
    const shapePrimitives = this.shapePrimitives
    for (let i = 0; i < shapePrimitives.length; i++) {
      const shapePrimitive = shapePrimitives[i]
      const boundsRect = shapePrimitive.shape.getBounds(tempRectangle)
      if (shapePrimitive.transform) bounds.addRect(boundsRect, shapePrimitive.transform)
      else bounds.addRect(boundsRect)
    }
    return bounds
  }
}
