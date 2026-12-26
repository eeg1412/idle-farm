/*
 * Ported from pixi.js 8.23.0:
 *   lib/rendering/renderers/shared/texture/sources/ImageSource.mjs,
 *   lib/rendering/renderers/shared/texture/sources/CanvasSource.mjs,
 *   lib/rendering/renderers/shared/texture/sources/BufferImageSource.mjs,
 *   lib/rendering/renderers/shared/texture/utils/isIntegerFormat.mjs
 * Copyright (c) 2013-2023 Mathew Groves, Chad Engler — MIT License
 *
 * GPU upload is a THREE.Texture / THREE.DataTexture managed by TextureSource (core/Texture.ts).
 *
 * BufferImageSource.update(start, end) uploads only the texel range, like pixi.js
 * (glUploadBufferImageResource isPartial: up to three rectangles from getTexelRangeRects). three r180
 * (node_modules/three 0.180.0, src/renderers/webgl/WebGLTextures.js updateTexture()) uploads every
 * Texture.addUpdateRange entry as ONE row (`texSubImage2D(x, y, pixelCount, 1)`), so it serves only
 * ranges inside a single row:
 *   - a range inside a single row      -> addUpdateRange + needsUpdate (three uploads that span), or
 *                                         joins the recorded multi-row range below while one waits;
 *   - a range spanning several rows    -> recorded on the DataTexture as a texel range
 *     (`glUiRangeStart`/`glUiRangeEnd`, see BufferRangeTexture); texture.version is NOT bumped, so three
 *     schedules no upload. GlBatchRenderer.draw() uploads the recorded range (first-row remainder, full-row
 *     band, last-row remainder) with texSubImage2D the next time the texture is drawn, then clears it;
 *   - no range                         -> whole-buffer upload through three (needsUpdate).
 * pixi.js uploads at update() time; gl-ui uploads at the next draw of the texture, so several range calls
 * before that draw upload the union [min start, max end) from the buffer's contents at draw time.
 * Ranges are used only after the texture's first full upload and are dropped whenever a full upload is
 * pending (new DataTexture, style change, context restore, resize, whole update), because that upload
 * sends every texel: three.js would upload only the queued single-row ranges into new GL storage, and the
 * renderer discards the recorded multi-row range when three performs a whole upload of the texture.
 */
import type * as THREE from 'three'
import { persistentContext2D } from './canvas-2d.ts'
import { Texture, TextureSource } from './core/Texture.ts'
import type { TextureSourceOptions } from './core/Texture.ts'

export function isIntegerFormat(format: string): boolean {
  return /(uint|sint)$/.test(format) || /^(r|rg|rgba)(8|16|32)(uint|sint)$/.test(format)
}

/** ImageBitmap / HTMLImageElement / VideoFrame source (pixi.js ImageSource). */
export class ImageSource extends TextureSource {
  constructor(options: TextureSourceOptions) {
    super(options)
    this.uploadMethodId = 'image'
    this.autoGarbageCollect = true
  }

  static test(resource: any): boolean {
    return globalThis.HTMLImageElement && resource instanceof HTMLImageElement ||
      typeof ImageBitmap !== 'undefined' && resource instanceof ImageBitmap ||
      (globalThis as any).VideoFrame && resource instanceof (globalThis as any).VideoFrame
  }
}

export interface CanvasSourceOptions extends TextureSourceOptions {
  autoDensity?: boolean
  transparent?: boolean
}

/** Canvas source (pixi.js CanvasSource). Creates its own canvas when no resource is given. */
export class CanvasSource extends TextureSource {
  autoDensity: boolean
  transparent: boolean
  _context2D: CanvasRenderingContext2D | null

  constructor(options: CanvasSourceOptions) {
    options = { ...options }
    if (!options.resource) options.resource = document.createElement('canvas')
    const resolution = options.resolution ?? TextureSource.defaultOptions.resolution
    if (!options.width) {
      options.width = options.resource.width
      if (!options.autoDensity) options.width /= resolution
    }
    if (!options.height) {
      options.height = options.resource.height
      if (!options.autoDensity) options.height /= resolution
    }
    super(options)
    this.uploadMethodId = 'image'
    this._context2D = null
    this.autoDensity = options.autoDensity
    this.resizeCanvas()
    this.transparent = !!options.transparent
  }

  resizeCanvas() {
    if (this.autoDensity && 'style' in this.resource) {
      this.resource.style.width = `${this.width}px`
      this.resource.style.height = `${this.height}px`
    }
    if (this.resource.width !== this.pixelWidth || this.resource.height !== this.pixelHeight) {
      this.resource.width = this.pixelWidth
      this.resource.height = this.pixelHeight
    }
  }

  resize(width = this.width, height = this.height, resolution = this._resolution): boolean {
    const didResize = super.resize(width, height, resolution)
    if (didResize) this.resizeCanvas()
    return didResize
  }

  static test(resource: any): boolean {
    return globalThis.HTMLCanvasElement && resource instanceof HTMLCanvasElement ||
      globalThis.OffscreenCanvas && resource instanceof OffscreenCanvas
  }

  /** Snapshot a drawable source in grayscale, preserving its alpha and pixel density. */
  static grayscaleCopy(original: ImageSource | CanvasSource): CanvasSource {
    const { width, height, resolution, scaleMode, pixelWidth, pixelHeight } = original
    const copy = new CanvasSource({
      width, height, resolution, scaleMode, transparent: true, alphaMode: 'premultiply-alpha-on-upload',
    })
    const context = copy.context2D
    context.drawImage(original.resource, 0, 0, pixelWidth, pixelHeight)
    // Compute luma directly so this also works where Canvas 2D filters are unavailable.
    const pixels = context.getImageData(0, 0, pixelWidth, pixelHeight)
    const { data } = pixels
    for (let i = 0; i < data.length; i += 4) {
      const gray = 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]
      data[i] = data[i + 1] = data[i + 2] = gray
    }
    context.putImageData(pixels, 0, 0)
    copy.update()
    return copy
  }

  get context2D(): CanvasRenderingContext2D {
    return this._context2D || (this._context2D = persistentContext2D(this.resource))
  }
}

export interface BufferImageSourceOptions extends TextureSourceOptions {
  resource?: ArrayBufferView & ArrayLike<number>
  depth?: number
  arrayLayerCount?: number
}

const liveBufferSources = new Set<BufferImageSource>()

/**
 * The DataTexture of a BufferImageSource. `glUiRangeStart`/`glUiRangeEnd` (texel indices, end exclusive)
 * hold a multi-row range waiting for GlBatchRenderer's partial upload; empty when start >= end.
 */
export interface BufferRangeTexture extends THREE.DataTexture {
  glUiRangeStart: number
  glUiRangeEnd: number
}

function clearRange(texture: THREE.Texture) {
  const ranged = texture as BufferRangeTexture
  ranged.glUiRangeStart = 0
  ranged.glUiRangeEnd = 0
}

/** Typed-array source (pixi.js BufferImageSource) backed by a THREE.DataTexture. */
export class BufferImageSource extends TextureSource {
  /** True until three.js finished a whole upload of the current DataTexture (see file header). */
  _needsFullUpload: boolean

  constructor(options: BufferImageSourceOptions) {
    const depthOrArrayLayers = options.depth ?? options.arrayLayerCount ?? 1
    const buffer = options.resource || new Float32Array(options.width * options.height * depthOrArrayLayers * 4)
    let format = options.format
    if (!format) {
      if (buffer instanceof Float32Array) format = 'rgba32float'
      else if (buffer instanceof Int32Array) format = 'rgba32uint'
      else if (buffer instanceof Uint32Array) format = 'rgba32uint'
      else if (buffer instanceof Int16Array) format = 'rgba16uint'
      else if (buffer instanceof Uint16Array) format = 'rgba16uint'
      else format = 'bgra8unorm'
    }
    const noPremultiply = isIntegerFormat(format) || depthOrArrayLayers > 1
    super({
      ...(noPremultiply && { alphaMode: 'no-premultiply-alpha' as const }),
      ...options,
      resource: buffer,
      format,
    })
    this.uploadMethodId = 'buffer'
    this._needsFullUpload = true
    liveBufferSources.add(this)
  }

  /**
   * For the renderer's 'webglcontextrestored' handler: three.js re-uploads every texture after a
   * context restore, but an upload with queued ranges would send only those ranges into the new
   * storage. This drops queued ranges so the next upload of every live buffer source is whole.
   */
  static prepareContextRestore() {
    for (const source of liveBufferSources) {
      const texture = source._three
      if (!texture) continue
      texture.clearUpdateRanges()
      clearRange(texture)
      source._needsFullUpload = true
      texture.needsUpdate = true
    }
  }

  destroy() {
    liveBufferSources.delete(this)
    super.destroy()
  }

  getThreeTexture() {
    const existing = this._three
    const texture = super.getThreeTexture()
    if (texture && texture !== existing) {
      // A new DataTexture always starts with a full upload.
      this._needsFullUpload = true
      clearRange(texture)
      texture.onUpdate = () => {
        if (this._three === texture) this._needsFullUpload = false
      }
    }
    return texture
  }

  _disposeThree() {
    if (this._three) clearRange(this._three)
    super._disposeThree()
  }

  _markThreeDirty() {
    if (this._three) {
      this._three.clearUpdateRanges()
      clearRange(this._three)
      this._needsFullUpload = true
    }
    super._markThreeDirty()
  }

  _onStyleChange() {
    if (this._three) {
      // New sampler state makes three.js allocate a new GL texture: it must receive all texels.
      this._three.clearUpdateRanges()
      clearRange(this._three)
      this._needsFullUpload = true
    }
    super._onStyleChange()
  }

  /**
   * Uploads the buffer after its contents changed. `start`/`end` are texel indices (end exclusive,
   * like TypedArray.subarray); a range uploads only those texels, no range uploads the whole buffer
   * (see file header). An empty range uploads nothing, as in pixi.js.
   */
  update(start = 0, end = Infinity) {
    const texelCount = this.pixelWidth * this.pixelHeight
    if (start < 0) start = 0
    if (end > texelCount) end = texelCount
    const texture = this._three as BufferRangeTexture | null
    const partial = start > 0 || end < texelCount
    const resource = this.resource
    if (!partial || !texture || this._needsFullUpload || resource.length !== texelCount * 4 ||
      !(resource instanceof Uint8Array || resource instanceof Uint8ClampedArray || resource instanceof Float32Array)) {
      super.update()
      return
    }
    this._updateID++
    texture.image.data = resource
    if (end > start) {
      const width = this.pixelWidth
      if (texture.glUiRangeEnd > texture.glUiRangeStart) {
        // A multi-row range is waiting for the renderer: grow it to the union.
        texture.glUiRangeStart = Math.min(texture.glUiRangeStart, start)
        texture.glUiRangeEnd = Math.max(texture.glUiRangeEnd, end)
      } else if (Math.floor(start / width) === Math.floor((end - 1) / width)) {
        texture.addUpdateRange(start * 4, (end - start) * 4)
        texture.needsUpdate = true
      } else {
        texture.glUiRangeStart = start
        texture.glUiRangeEnd = end
      }
    }
    this.emit('update', this)
  }

  static test(resource: any): boolean {
    return resource instanceof Int8Array || resource instanceof Uint8Array || resource instanceof Uint8ClampedArray ||
      resource instanceof Int16Array || resource instanceof Uint16Array || resource instanceof Int32Array ||
      resource instanceof Uint32Array || resource instanceof Float32Array
  }
}

/** Texture.from(resource) support, mirroring pixi.js' TextureSource auto-detection order. */
export function autoDetectSource(resource: any): TextureSource {
  if (resource instanceof TextureSource) return resource
  if (CanvasSource.test(resource)) return new CanvasSource({ resource })
  if (BufferImageSource.test(resource)) {
    throw new Error('[gl-ui] Texture.from(typed array) needs width and height: use new BufferImageSource({ resource, width, height })')
  }
  return new ImageSource({ resource })
}

Texture._sourceFrom = autoDetectSource
