/*
 * Ported from pixi.js 8.23.0:
 *   lib/scene/graphics/shared/GraphicsContext.mjs,
 *   lib/scene/graphics/shared/utils/convertFillInputToFillStyle.mjs,
 *   lib/scene/graphics/shared/utils/getMaxMiterRatio.mjs,
 *   lib/scene/graphics/shared/utils/generateTextureFillMatrix.mjs,
 *   lib/scene/graphics/shared/utils/buildContextBatches.mjs,
 *   lib/scene/graphics/shared/AbstractGraphicsContextSystem.mjs / GraphicsContextSystem.mjs (CPU side)
 * Copyright (c) 2013-2023 Mathew Groves, Chad Engler — MIT License
 *
 * A GraphicsContext records fill/stroke instructions; it can be shared by several Graphics nodes
 * (Graphics.context = ctx). getGeometry() turns the instructions into one indexed triangle list plus a
 * list of batches (vertex/index ranges with color, alpha and texture), exactly as pixi.js
 * buildContextBatches does, and caches it until the next change ('update' event / dirty flag).
 *
 * Not ported (no live caller): texture() instructions, FillPattern, pixelLine strokes, svg(),
 * save/restore and transform stack setters (the transform stays identity; clear() resets it as in
 * pixi.js), arcTo/arcToSvg/bezierCurveTo/regularPoly/roundPoly/roundShape/filletRect/chamferRect/star,
 * clone(), customShader, batchMode. Graphics with more than 400 vertices are drawn by pixi.js through
 * its non-batched path (fill color times groupColorAlpha in the shader); gl-ui submits every Graphics
 * as batch elements with the batched color formula (see Graphics.ts), a difference of at most 1/255.
 */
import { Bounds } from '../core/Bounds.ts'
import { EventEmitter } from '../core/EventEmitter.ts'
import { Matrix, Point, Rectangle } from '../core/math.ts'
import type { PointData } from '../core/math.ts'
import { Texture, uid } from '../core/Texture.ts'
import type { DestroyOptions } from '../core/Container.ts'
import { buildLine, buildSimpleUvs, buildUvs, shapeBuilders, transformVertices, triangulateWithHoles } from './buildCommands.ts'
import { Color } from '../color/Color.ts'
import type { ColorSource } from '../color/Color.ts'
import { FillGradient } from './FillGradient.ts'
import { GraphicsPath } from './GraphicsPath.ts'
import type { ShapePath, ShapePrimitive } from './GraphicsPath.ts'
import type { ShapePrimitiveShape } from './shapes.ts'

export type LineCap = 'butt' | 'round' | 'square'
export type LineJoin = 'miter' | 'round' | 'bevel'

/** pixi.js ConvertedFillStyle. */
export interface ConvertedFillStyle {
  color: number
  alpha: number
  texture: Texture
  matrix: Matrix | null
  fill: FillGradient | null
  textureSpace: 'local' | 'global'
}

/** pixi.js ConvertedStrokeStyle. */
export interface ConvertedStrokeStyle extends ConvertedFillStyle {
  width: number
  alignment: number
  miterLimit: number
  cap: LineCap
  join: LineJoin
  pixelLine: boolean
}

export interface FillStyle {
  color?: ColorSource
  alpha?: number
  texture?: Texture
  matrix?: Matrix | null
  fill?: FillGradient | null
  textureSpace?: 'local' | 'global'
}

export interface StrokeStyle extends FillStyle {
  width?: number
  alignment?: number
  miterLimit?: number
  cap?: LineCap
  join?: LineJoin
  pixelLine?: boolean
}

export type FillInput = ColorSource | FillGradient | Texture | FillStyle
export type StrokeInput = ColorSource | FillGradient | Texture | StrokeStyle

export interface FillInstruction {
  action: 'fill' | 'stroke'
  data: { style: ConvertedFillStyle | ConvertedStrokeStyle, path: GraphicsPath, hole?: GraphicsPath }
}

// ------------------------------------------------------------------ style conversion

function handleColorLike(fill: any, value: any, defaultStyle: any) {
  const temp = Color.shared.setValue(value ?? 0)
  fill.color = temp.toNumber()
  fill.alpha = temp.alpha === 1 ? defaultStyle.alpha : temp.alpha
  fill.texture = Texture.WHITE
  return { ...defaultStyle, ...fill }
}

function handleTexture(fill: any, value: Texture, defaultStyle: any) {
  fill.texture = value
  return { ...defaultStyle, ...fill }
}

function handleFillGradient(fill: any, value: FillGradient, defaultStyle: any) {
  value.buildGradient()
  fill.fill = value
  fill.color = 0xffffff
  fill.texture = value.texture
  fill.matrix = value.transform
  fill.textureSpace = value.textureSpace
  return { ...defaultStyle, ...fill }
}

function handleFillObject(value: any, defaultStyle: any) {
  const style = { ...defaultStyle, ...value }
  const color = Color.shared.setValue(style.color)
  style.alpha *= color.alpha
  style.color = color.toNumber()
  return style
}

export function toFillStyle(value: any, defaultStyle: any): ConvertedFillStyle | null {
  if (value === undefined || value === null) return null
  const fill: any = {}
  const objectStyle = value
  if (Color.isColorLike(value)) return handleColorLike(fill, value, defaultStyle)
  if (value instanceof Texture) return handleTexture(fill, value, defaultStyle)
  if (value instanceof FillGradient) return handleFillGradient(fill, value, defaultStyle)
  if (objectStyle.fill && objectStyle.fill instanceof FillGradient) {
    return handleFillGradient(objectStyle, objectStyle.fill, defaultStyle)
  }
  return handleFillObject(objectStyle, defaultStyle)
}

export function toStrokeStyle(value: any, defaultStyle: any): ConvertedStrokeStyle | null {
  const { width, alignment, miterLimit, cap, join, pixelLine, ...rest } = defaultStyle
  const fill = toFillStyle(value, rest)
  if (!fill) return null
  return { width, alignment, miterLimit, cap, join, pixelLine, ...fill } as ConvertedStrokeStyle
}

// ------------------------------------------------------------------ helpers

export function getMaxMiterRatio(path: GraphicsPath, miterLimit: number): number {
  let maxRatio = 1
  const shapePrimitives = path.shapePath.shapePrimitives
  for (let i = 0; i < shapePrimitives.length; i++) {
    const shape = shapePrimitives[i].shape
    if (shape.type !== 'polygon') continue
    const points = shape.points
    const n = points.length
    if (n < 6) continue
    const closed = shape.closePath
    for (let j = 0; j < n; j += 2) {
      if (!closed && (j === 0 || j === n - 2)) continue
      const prevIdx = (j - 2 + n) % n
      const nextIdx = (j + 2) % n
      const x0 = points[prevIdx]
      const y0 = points[prevIdx + 1]
      const x1 = points[j]
      const y1 = points[j + 1]
      const x2 = points[nextIdx]
      const y2 = points[nextIdx + 1]
      const dx0 = x0 - x1
      const dy0 = y0 - y1
      const dx1 = x2 - x1
      const dy1 = y2 - y1
      const len0Sq = dx0 * dx0 + dy0 * dy0
      const len1Sq = dx1 * dx1 + dy1 * dy1
      if (len0Sq < 1e-12 || len1Sq < 1e-12) continue
      const dot = dx0 * dx1 + dy0 * dy1
      const cosAngle = dot / Math.sqrt(len0Sq * len1Sq)
      let clampedCos = cosAngle
      if (clampedCos < -1) clampedCos = -1
      else if (clampedCos > 1) clampedCos = 1
      const sinHalfAngle = Math.sqrt((1 - clampedCos) * 0.5)
      if (sinHalfAngle < 1e-6) continue
      const miterRatio = Math.min(1 / sinHalfAngle, miterLimit)
      if (miterRatio > maxRatio) maxRatio = miterRatio
    }
  }
  return maxRatio
}

const tempTextureRect = new Rectangle()
const tempUvMatrix = new Matrix()
const tempInverseMatrix = new Matrix()

export function generateTextureMatrix(out: Matrix, style: any, shape: ShapePrimitiveShape, matrix?: Matrix): Matrix {
  const textureMatrix = style.matrix ? out.copyFrom(style.matrix).invert() : out.identity()
  if (style.textureSpace === 'local') {
    const bounds = shape.getBounds(tempTextureRect)
    if (style.width) bounds.pad(style.width)
    const { x: tx, y: ty } = bounds
    const sx = 1 / bounds.width
    const sy = 1 / bounds.height
    const mTx = -tx * sx
    const mTy = -ty * sy
    const a1 = textureMatrix.a
    const b1 = textureMatrix.b
    const c1 = textureMatrix.c
    const d1 = textureMatrix.d
    textureMatrix.a *= sx
    textureMatrix.b *= sx
    textureMatrix.c *= sy
    textureMatrix.d *= sy
    textureMatrix.tx = mTx * a1 + mTy * c1 + textureMatrix.tx
    textureMatrix.ty = mTx * b1 + mTy * d1 + textureMatrix.ty
  } else if (style.texture.rotate) {
    const { uvs, orig } = style.texture
    textureMatrix.scale(1 / orig.width, 1 / orig.height)
    textureMatrix.prepend(tempUvMatrix.set(
      uvs.x1 - uvs.x0, uvs.y1 - uvs.y0, uvs.x3 - uvs.x0, uvs.y3 - uvs.y0, uvs.x0, uvs.y0,
    ))
  } else {
    textureMatrix.translate(style.texture.frame.x, style.texture.frame.y)
    textureMatrix.scale(1 / style.texture.source.width, 1 / style.texture.source.height)
  }
  const source = style.texture.source
  if (!(style.fill instanceof FillGradient) && source.addressMode === 'clamp-to-edge') {
    source.addressMode = 'repeat'
  }
  if (matrix) textureMatrix.append(tempInverseMatrix.copyFrom(matrix).invert())
  return textureMatrix
}

// ------------------------------------------------------------------ geometry (pixi.js GpuGraphicsContext)

/** One draw range of a context (pixi.js BatchableGraphics fields). */
export interface GraphicsBatch {
  attributeOffset: number
  attributeSize: number
  indexOffset: number
  indexSize: number
  /** 0xRRGGBB */
  baseColor: number
  alpha: number
  texture: Texture
  topology: 'triangle-list'
}

/**
 * Built triangles of a context. positions/uvs are interleaved x,y in the Graphics' local space; indices
 * are vertex numbers into positions. `version` increases on every rebuild.
 */
export interface GraphicsGeometry {
  version: number
  batches: GraphicsBatch[]
  positions: Float32Array
  uvs: Float32Array
  indices: Uint32Array
}

const tempRect = new Rectangle()
const tempTextureMatrix = new Matrix()
let geometryVersion = 0

function buildContextBatches(context: GraphicsContext, geometry: GraphicsGeometry) {
  const vertices: number[] = []
  const uvs: number[] = []
  const indices: number[] = []
  const batches: GraphicsBatch[] = []
  const geometryData = { vertices, uvs, indices }
  for (let i = 0; i < context.instructions.length; i++) {
    const instruction = context.instructions[i]
    if (instruction.action === 'fill' || instruction.action === 'stroke') {
      const isStroke = instruction.action === 'stroke'
      const shapePath = instruction.data.path.shapePath
      const style = instruction.data.style
      const hole = instruction.data.hole
      if (isStroke && hole) addShapePathToGeometryData(hole.shapePath, style, true, batches, geometryData)
      if (hole) shapePath.shapePrimitives[shapePath.shapePrimitives.length - 1].holes = hole.shapePath.shapePrimitives
      addShapePathToGeometryData(shapePath, style, isStroke, batches, geometryData)
    }
  }
  geometry.version = ++geometryVersion
  geometry.batches = batches
  geometry.positions = new Float32Array(vertices)
  geometry.uvs = new Float32Array(uvs)
  geometry.indices = new Uint32Array(indices)
}

function addShapePathToGeometryData(shapePath: ShapePath, style: any, isStroke: boolean, batches: GraphicsBatch[],
  geometryData: { vertices: number[], uvs: number[], indices: number[] }) {
  const { vertices, uvs, indices } = geometryData
  shapePath.shapePrimitives.forEach(({ shape, transform: matrix, holes }) => {
    const points: number[] = []
    const build = shapeBuilders[shape.type]
    if (!build.build(shape, points)) return
    const indexOffset = indices.length
    const vertOffset = vertices.length / 2
    if (matrix) transformVertices(points, matrix)
    if (!isStroke) {
      if (holes) {
        const holeIndices: number[] = []
        const otherPoints = points.slice()
        const holeArrays = getHoleArrays(holes)
        holeArrays.forEach((holePoints) => {
          holeIndices.push(otherPoints.length / 2)
          otherPoints.push(...holePoints)
        })
        triangulateWithHoles(otherPoints, holeIndices, vertices, 2, vertOffset, indices, indexOffset)
      } else {
        build.triangulate(points, vertices, 2, vertOffset, indices, indexOffset)
      }
    } else {
      const close = (shape as any).closePath ?? true
      buildLine(points, style, false, close, vertices, indices)
    }
    const uvsOffset = uvs.length / 2
    const texture = style.texture
    if (texture !== Texture.WHITE) {
      const textureMatrix = generateTextureMatrix(tempTextureMatrix, style, shape, matrix)
      buildUvs(vertices, 2, vertOffset, uvs, uvsOffset, 2, vertices.length / 2 - vertOffset, textureMatrix)
    } else {
      buildSimpleUvs(uvs, uvsOffset, 2, vertices.length / 2 - vertOffset)
    }
    batches.push({
      indexOffset,
      indexSize: indices.length - indexOffset,
      attributeOffset: vertOffset,
      attributeSize: vertices.length / 2 - vertOffset,
      baseColor: style.color,
      alpha: style.alpha,
      texture,
      topology: 'triangle-list',
    })
  })
}

function getHoleArrays(holePrimitives: ShapePrimitive[]): number[][] {
  const holeArrays: number[][] = []
  for (let k = 0; k < holePrimitives.length; k++) {
    const holePrimitive = holePrimitives[k].shape
    const holePoints: number[] = []
    const holeBuilder = shapeBuilders[holePrimitive.type]
    if (holeBuilder.build(holePrimitive, holePoints)) holeArrays.push(holePoints)
  }
  return holeArrays
}

// ------------------------------------------------------------------ GraphicsContext

const tmpPoint = new Point()

/** Events: 'update'(context), 'unload'(context), 'destroy'(context). */
export class GraphicsContext extends EventEmitter {
  static defaultFillStyle: ConvertedFillStyle = {
    color: 0xffffff,
    alpha: 1,
    texture: Texture.WHITE,
    matrix: null,
    fill: null,
    textureSpace: 'local',
  }

  static defaultStrokeStyle: ConvertedStrokeStyle = {
    width: 1,
    color: 0xffffff,
    alpha: 1,
    alignment: 0.5,
    miterLimit: 10,
    cap: 'butt',
    join: 'miter',
    texture: Texture.WHITE,
    matrix: null,
    fill: null,
    textureSpace: 'local',
    pixelLine: false,
  }

  autoGarbageCollect = true
  uid: number = uid('graphicsContext')
  /** True until getGeometry() rebuilds after a change (pixi.js GraphicsContext.dirty). */
  dirty = true
  instructions: FillInstruction[] = []
  destroyed = false
  _activePath: GraphicsPath = new GraphicsPath()
  _transform: Matrix = new Matrix()
  _fillStyle: ConvertedFillStyle = { ...GraphicsContext.defaultFillStyle }
  _strokeStyle: ConvertedStrokeStyle = { ...GraphicsContext.defaultStrokeStyle }
  _tick = 0
  _bounds: Bounds = new Bounds()
  _boundsDirty = true
  /** CPU-side triangles (pixi.js keeps them per renderer in _gpuData); built lazily by getGeometry(). */
  _geometry: GraphicsGeometry | null = null

  get fillStyle(): ConvertedFillStyle { return this._fillStyle }
  set fillStyle(value: FillInput) {
    this._fillStyle = toFillStyle(value, GraphicsContext.defaultFillStyle)
  }

  get strokeStyle(): ConvertedStrokeStyle { return this._strokeStyle }
  set strokeStyle(value: StrokeInput) {
    this._strokeStyle = toStrokeStyle(value, GraphicsContext.defaultStrokeStyle)
  }

  setFillStyle(style: FillInput): this {
    this._fillStyle = toFillStyle(style, GraphicsContext.defaultFillStyle)
    return this
  }

  /** pixi.js 8.23 converts with toFillStyle here (not toStrokeStyle); kept as is. */
  setStrokeStyle(style: StrokeInput): this {
    this._strokeStyle = toFillStyle(style, GraphicsContext.defaultStrokeStyle) as ConvertedStrokeStyle
    return this
  }

  beginPath(): this {
    this._activePath = new GraphicsPath()
    return this
  }

  fill(style?: FillInput, alpha?: number): this {
    let path: GraphicsPath
    const lastInstruction = this.instructions[this.instructions.length - 1]
    if (this._tick === 0 && lastInstruction?.action === 'stroke') path = lastInstruction.data.path
    else path = this._activePath.clone()
    if (!path) return this
    if (style != null) {
      if (alpha !== undefined && typeof style === 'number') style = { color: style, alpha }
      this._fillStyle = toFillStyle(style, GraphicsContext.defaultFillStyle)
    }
    this.instructions.push({ action: 'fill', data: { style: this.fillStyle, path } })
    this.onUpdate()
    this._initNextPathLocation()
    this._tick = 0
    return this
  }

  _initNextPathLocation() {
    const { x, y } = this._activePath.getLastPoint(Point.shared)
    this._activePath.clear()
    this._activePath.moveTo(x, y)
  }

  stroke(style?: StrokeInput): this {
    let path: GraphicsPath
    const lastInstruction = this.instructions[this.instructions.length - 1]
    if (this._tick === 0 && lastInstruction?.action === 'fill') path = lastInstruction.data.path
    else path = this._activePath.clone()
    if (!path) return this
    if (style != null) this._strokeStyle = toStrokeStyle(style, GraphicsContext.defaultStrokeStyle)
    this.instructions.push({ action: 'stroke', data: { style: this.strokeStyle, path } })
    this.onUpdate()
    this._initNextPathLocation()
    this._tick = 0
    return this
  }

  /**
   * Cuts the current path out of the last fill/stroke (pixi.js semantics, including its loop: when the
   * last instruction already has a hole the path is added to it and the instruction before is tried).
   */
  cut(): this {
    for (let i = 0; i < 2; i++) {
      const lastInstruction = this.instructions[this.instructions.length - 1 - i]
      const holePath = this._activePath.clone()
      if (lastInstruction) {
        if (lastInstruction.action === 'stroke' || lastInstruction.action === 'fill') {
          if (lastInstruction.data.hole) {
            lastInstruction.data.hole.addPath(holePath)
          } else {
            lastInstruction.data.hole = holePath
            break
          }
        }
      }
    }
    this._initNextPathLocation()
    return this
  }

  arc(x: number, y: number, radius: number, startAngle: number, endAngle: number, counterclockwise?: boolean): this {
    this._tick++
    const t = this._transform
    this._activePath.arc(t.a * x + t.c * y + t.tx, t.b * x + t.d * y + t.ty, radius, startAngle, endAngle, counterclockwise)
    return this
  }

  closePath(): this {
    this._tick++
    this._activePath?.closePath()
    return this
  }

  ellipse(x: number, y: number, radiusX: number, radiusY: number): this {
    this._tick++
    this._activePath.ellipse(x, y, radiusX, radiusY, this._transform.clone())
    return this
  }

  circle(x: number, y: number, radius: number): this {
    this._tick++
    this._activePath.circle(x, y, radius, this._transform.clone())
    return this
  }

  lineTo(x: number, y: number): this {
    this._tick++
    const t = this._transform
    this._activePath.lineTo(t.a * x + t.c * y + t.tx, t.b * x + t.d * y + t.ty)
    return this
  }

  moveTo(x: number, y: number): this {
    this._tick++
    const t = this._transform
    const instructions = this._activePath.instructions
    const transformedX = t.a * x + t.c * y + t.tx
    const transformedY = t.b * x + t.d * y + t.ty
    if (instructions.length === 1 && instructions[0].action === 'moveTo') {
      instructions[0].data[0] = transformedX
      instructions[0].data[1] = transformedY
      return this
    }
    this._activePath.moveTo(transformedX, transformedY)
    return this
  }

  quadraticCurveTo(cpx: number, cpy: number, x: number, y: number, smoothness?: number): this {
    this._tick++
    const t = this._transform
    this._activePath.quadraticCurveTo(
      t.a * cpx + t.c * cpy + t.tx,
      t.b * cpx + t.d * cpy + t.ty,
      t.a * x + t.c * y + t.tx,
      t.b * x + t.d * y + t.ty,
      smoothness,
    )
    return this
  }

  rect(x: number, y: number, w: number, h: number): this {
    this._tick++
    this._activePath.rect(x, y, w, h, this._transform.clone())
    return this
  }

  roundRect(x: number, y: number, w: number, h: number, radius?: number): this {
    this._tick++
    this._activePath.roundRect(x, y, w, h, radius, this._transform.clone())
    return this
  }

  poly(points: number[] | PointData[], close?: boolean): this {
    this._tick++
    this._activePath.poly(points, close, this._transform.clone())
    return this
  }

  getTransform(): Matrix { return this._transform }

  resetTransform(): this {
    this._transform.identity()
    return this
  }

  clear(): this {
    this._activePath.clear()
    this.instructions.length = 0
    this.resetTransform()
    this.onUpdate()
    return this
  }

  onUpdate() {
    this._boundsDirty = true
    this.dirty = true
    this.emit('update', this, 16)
  }

  /** Local bounds of everything drawn (fills, and strokes padded by their outer width). */
  get bounds(): Bounds {
    if (!this._boundsDirty) return this._bounds
    this._boundsDirty = false
    const bounds = this._bounds
    bounds.clear()
    for (let i = 0; i < this.instructions.length; i++) {
      const instruction = this.instructions[i]
      const action = instruction.action
      if (action === 'fill') {
        const data = instruction.data
        bounds.addBounds(data.path.bounds)
      }
      if (action === 'stroke') {
        const data = instruction.data
        const style = data.style as ConvertedStrokeStyle
        const alignment = style.alignment
        let outerPadding = style.width * (1 - alignment)
        if (style.join === 'miter') outerPadding *= getMaxMiterRatio(data.path, style.miterLimit)
        const _bounds = data.path.bounds
        bounds.addFrame(
          _bounds.minX - outerPadding,
          _bounds.minY - outerPadding,
          _bounds.maxX + outerPadding,
          _bounds.maxY + outerPadding,
        )
      }
    }
    if (!bounds.isValid) bounds.set(0, 0, 0, 0)
    return bounds
  }

  /** Geometry hit test in local space (pixi.js rules: fill contains, stroke strokeContains, holes). */
  containsPoint(point: PointData): boolean {
    if (!this.bounds.containsPoint(point.x, point.y)) return false
    const instructions = this.instructions
    let hasHit = false
    for (let k = 0; k < instructions.length; k++) {
      const instruction = instructions[k]
      const data = instruction.data
      const path = data.path
      if (!instruction.action || !path) continue
      const style = data.style
      const shapes = path.shapePath.shapePrimitives
      for (let i = 0; i < shapes.length; i++) {
        const shape = shapes[i].shape
        if (!style || !shape) continue
        const transform = shapes[i].transform
        const transformedPoint = transform ? transform.applyInverse(point, tmpPoint) : point
        if (instruction.action === 'fill') {
          hasHit = shape.contains(transformedPoint.x, transformedPoint.y)
        } else {
          const strokeStyle = style as ConvertedStrokeStyle
          hasHit = shape.strokeContains(transformedPoint.x, transformedPoint.y, strokeStyle.width, strokeStyle.alignment)
        }
        const holes = data.hole
        if (holes) {
          const holeShapes = holes.shapePath?.shapePrimitives
          if (holeShapes) {
            for (let j = 0; j < holeShapes.length; j++) {
              if (holeShapes[j].shape.contains(transformedPoint.x, transformedPoint.y)) hasHit = false
            }
          }
        }
        if (hasHit) return true
      }
    }
    return hasHit
  }

  /**
   * Triangles for the renderer (pixi.js GraphicsContextSystem.updateGpuContext + buildContextBatches),
   * rebuilt when the context changed since the last call.
   */
  getGeometry(): GraphicsGeometry {
    let geometry = this._geometry
    if (!geometry || this.dirty) {
      geometry || (geometry = this._geometry = { version: 0, batches: [], positions: null, uvs: null, indices: null })
      buildContextBatches(this, geometry)
      this.dirty = false
    }
    return geometry
  }

  /** Drops the built geometry (pixi.js releases the GPU data); Graphics using it rebuild on demand. */
  unload() {
    this.emit('unload', this)
    this._geometry = null
  }

  destroy(options: boolean | DestroyOptions = false) {
    if (this.destroyed) return
    this.destroyed = true
    this._transform = null
    this.unload()
    this.emit('destroy', this)
    this.removeAllListeners()
    const destroyTexture = typeof options === 'boolean' ? options : options?.texture
    if (destroyTexture) {
      const destroyTextureSource = typeof options === 'boolean' ? options : options?.textureSource
      if (this._fillStyle.texture) {
        this._fillStyle.fill ? this._fillStyle.fill.destroy() : this._fillStyle.texture.destroy(destroyTextureSource)
      }
      if (this._strokeStyle.texture) {
        this._strokeStyle.fill ? this._strokeStyle.fill.destroy() : this._strokeStyle.texture.destroy(destroyTextureSource)
      }
    }
    this._fillStyle = null
    this._strokeStyle = null
    this.instructions = null
    this._activePath = null
    this._bounds = null
    this._transform = null
  }
}
