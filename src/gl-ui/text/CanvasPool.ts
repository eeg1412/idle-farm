/*
 * Ported from pixi.js 8.23.0: lib/rendering/renderers/shared/texture/CanvasPool.mjs, lib/maths/misc/pow2.mjs
 * Copyright (c) 2013-2023 Mathew Groves, Chad Engler — MIT License
 *
 * Canvases are bucketed by power-of-two size like pixi.js. Not ported: the screen-size registry
 * (pixi.js may pick a canvas as wide as the screen instead of the next power of two); it only changes
 * memory use, never which pixels the text quad samples (see CanvasTextSystem.ts).
 */
import { persistentContext2D } from '../canvas-2d.ts'
import { TextDOMAdapter } from './adapter.ts'

export interface CanvasAndContext {
  canvas: any
  context: any
}

export function nextPow2(v: number): number {
  v += v === 0 ? 1 : 0
  --v
  v |= v >>> 1
  v |= v >>> 2
  v |= v >>> 4
  v |= v >>> 8
  v |= v >>> 16
  return v + 1
}

export function isPow2(v: number): boolean {
  return !(v & v - 1) && !!v
}

function bucketKey(width: number, height: number) {
  return (width << 17) + (height << 2)
}

export class CanvasPoolClass {
  _buckets = new Map<number, CanvasAndContext[]>()

  _createCanvasAndContext(pixelWidth: number, pixelHeight: number): CanvasAndContext {
    const canvas = TextDOMAdapter.get().createCanvas()
    canvas.width = pixelWidth
    canvas.height = pixelHeight
    const context = persistentContext2D(canvas)
    return { canvas, context }
  }

  getOptimalCanvasAndContext(minWidth: number, minHeight: number, resolution = 1): CanvasAndContext {
    const { width: canvasWidth, height: canvasHeight } = this.getOptimalSize(minWidth, minHeight, resolution)
    const key = bucketKey(canvasWidth, canvasHeight)
    let bucket = this._buckets.get(key)
    if (!bucket) {
      bucket = []
      this._buckets.set(key, bucket)
    }
    let canvasAndContext = bucket.pop()
    if (!canvasAndContext) canvasAndContext = this._createCanvasAndContext(canvasWidth, canvasHeight)
    return canvasAndContext
  }

  getOptimalSize(minWidth: number, minHeight: number, resolution = 1) {
    const pixelWidth = Math.ceil(minWidth * resolution - 1e-6)
    const pixelHeight = Math.ceil(minHeight * resolution - 1e-6)
    return { width: nextPow2(pixelWidth), height: nextPow2(pixelHeight) }
  }

  returnCanvasAndContext(canvasAndContext: CanvasAndContext) {
    const canvas = canvasAndContext.canvas
    const { width, height } = canvas
    const canvases = this._buckets.get(bucketKey(width, height))
    if (!canvases) return
    canvasAndContext.context.resetTransform()
    canvasAndContext.context.clearRect(0, 0, width, height)
    canvases.push(canvasAndContext)
  }

  clear() {
    this._buckets.clear()
  }
}

export const CanvasPool = new CanvasPoolClass()
