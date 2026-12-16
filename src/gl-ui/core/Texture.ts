/*
 * Ported from pixi.js 8.23.0:
 *   lib/rendering/renderers/shared/texture/Texture.mjs,
 *   lib/rendering/renderers/shared/texture/sources/TextureSource.mjs,
 *   lib/rendering/renderers/shared/texture/TextureStyle.mjs (scaleMode / filter / address fields only),
 *   lib/rendering/renderers/gl/texture/GlTextureSystem.mjs + utils/applyStyleParams.mjs (upload state)
 * Copyright (c) 2013-2023 Mathew Groves, Chad Engler — MIT License
 *
 * The GPU side is a lazily created THREE.Texture (`TextureSource.getThreeTexture()`), configured so the
 * WebGL upload matches pixi.js' GlTextureSystem:
 *   - colorSpace = THREE.NoColorSpace (no sRGB decode, no UNPACK_COLORSPACE_CONVERSION);
 *   - flipY = false: uv (0,0) is the top-left texel, identical to pixi.js uvs;
 *   - premultiplyAlpha = (alphaMode === 'premultiply-alpha-on-upload'), like pixi.js'
 *     UNPACK_PREMULTIPLY_ALPHA_WEBGL; 'premultiplied-alpha' and 'no-premultiply-alpha' upload as is;
 *   - filters: scaleMode 'nearest'|'linear' -> Nearest/Linear; with autoGenerateMipmaps the min filter is
 *     the pixi.js mipmap pair (linear+linear -> LinearMipmapLinear, nearest+nearest -> NearestMipmapNearest);
 *   - wrap: 'clamp-to-edge' (default) | 'repeat' | 'mirror-repeat'.
 * Typed-array resources become THREE.DataTexture (RGBA, UnsignedByte for 8-bit arrays, Float for
 * Float32Array); every other resource (ImageBitmap, HTMLImageElement, HTMLCanvasElement,
 * OffscreenCanvas) becomes THREE.Texture.
 */
import * as THREE from 'three'
import { EventEmitter } from './EventEmitter.ts'
import { Rectangle } from './math.ts'

let uidCounter = 0
/** Unique, increasing ids (pixi.js keeps one counter per name; only uniqueness matters here). */
export function uid(_name?: string): number { return ++uidCounter }

export type ScaleMode = 'nearest' | 'linear'
export type AlphaMode = 'no-premultiply-alpha' | 'premultiply-alpha-on-upload' | 'premultiplied-alpha'
export type AddressMode = 'clamp-to-edge' | 'repeat' | 'mirror-repeat'

export interface TextureSourceOptions {
  resource?: any
  width?: number
  height?: number
  resolution?: number
  format?: string
  alphaMode?: AlphaMode
  scaleMode?: ScaleMode
  magFilter?: ScaleMode
  minFilter?: ScaleMode
  mipmapFilter?: ScaleMode
  addressMode?: AddressMode
  autoGenerateMipmaps?: boolean
  label?: string
  antialias?: boolean
  autoGarbageCollect?: boolean
  [key: string]: any
}

function isPow2(v: number) { return !(v & (v - 1)) && !!v }

const wrapModes = {
  'clamp-to-edge': THREE.ClampToEdgeWrapping,
  'repeat': THREE.RepeatWrapping,
  'mirror-repeat': THREE.MirroredRepeatWrapping,
} as const

/**
 * Pixel storage of a texture. Events (pixi.js names): 'update', 'resize', 'change', 'unload',
 * 'destroy', 'styleChange'.
 */
export class TextureSource extends EventEmitter {
  static defaultOptions: TextureSourceOptions = {
    resolution: 1,
    format: 'bgra8unorm',
    alphaMode: 'premultiply-alpha-on-upload',
    autoGenerateMipmaps: false,
    antialias: false,
    autoGarbageCollect: false,
    scaleMode: 'linear',
    addressMode: 'clamp-to-edge',
  }

  options: TextureSourceOptions
  uid: number
  label: string
  resource: any
  /** 'image' | 'buffer' | 'unknown'; subclasses in sources.ts set it, as pixi.js does. */
  uploadMethodId: string
  _resolution: number
  pixelWidth: number
  pixelHeight: number
  width: number
  height: number
  format: string
  alphaMode: AlphaMode
  autoGenerateMipmaps: boolean
  mipLevelCount: number
  antialias: boolean
  autoGarbageCollect: boolean
  isPowerOfTwo: boolean
  destroyed: boolean
  _magFilter: ScaleMode
  _minFilter: ScaleMode
  _mipmapFilter: ScaleMode
  _addressMode: AddressMode
  /** Bumped by update()/resize()/style changes: renderers may cache per-source state on it. */
  _updateID: number
  _three: THREE.Texture | null

  constructor(options: TextureSourceOptions = {}) {
    super()
    this.options = options
    this.uid = uid('textureSource')
    this.uploadMethodId = 'unknown'
    this._three = null
    this._updateID = 0
    options = { ...TextureSource.defaultOptions, ...options }
    this.label = options.label ?? ''
    this.resource = options.resource
    this.autoGarbageCollect = options.autoGarbageCollect
    this._resolution = options.resolution
    if (options.width) this.pixelWidth = options.width * this._resolution
    else this.pixelWidth = this.resource ? this.resourceWidth ?? 1 : 1
    if (options.height) this.pixelHeight = options.height * this._resolution
    else this.pixelHeight = this.resource ? this.resourceHeight ?? 1 : 1
    this.width = this.pixelWidth / this._resolution
    this.height = this.pixelHeight / this._resolution
    this.format = options.format
    this.mipLevelCount = 1
    this.autoGenerateMipmaps = options.autoGenerateMipmaps
    this.antialias = options.antialias
    this.alphaMode = options.alphaMode
    this._addressMode = options.addressMode
    this._magFilter = this._minFilter = this._mipmapFilter = options.scaleMode
    if (options.magFilter) this._magFilter = options.magFilter
    if (options.minFilter) this._minFilter = options.minFilter
    if (options.mipmapFilter) this._mipmapFilter = options.mipmapFilter
    this.destroyed = false
    this._refreshPOT()
  }

  /** Returns itself (pixi.js API symmetry with Texture.source). */
  get source(): this { return this }

  get scaleMode(): ScaleMode { return this._magFilter }
  set scaleMode(value: ScaleMode) {
    if (this._magFilter === value && this._minFilter === value && this._mipmapFilter === value) return
    this._magFilter = this._minFilter = this._mipmapFilter = value
    this._onStyleChange()
  }

  get magFilter(): ScaleMode { return this._magFilter }
  set magFilter(value: ScaleMode) {
    if (this._magFilter === value) return
    this._magFilter = value
    this._onStyleChange()
  }

  get minFilter(): ScaleMode { return this._minFilter }
  set minFilter(value: ScaleMode) {
    if (this._minFilter === value) return
    this._minFilter = value
    this._onStyleChange()
  }

  get mipmapFilter(): ScaleMode { return this._mipmapFilter }
  set mipmapFilter(value: ScaleMode) {
    if (this._mipmapFilter === value) return
    this._mipmapFilter = value
    this._onStyleChange()
  }

  get addressMode(): AddressMode { return this._addressMode }
  set addressMode(value: AddressMode) {
    if (this._addressMode === value) return
    this._addressMode = value
    this._onStyleChange()
  }

  get wrapMode(): AddressMode { return this._addressMode }
  set wrapMode(value: AddressMode) { this.addressMode = value }

  _onStyleChange() {
    this._updateID++
    if (this._three) {
      // three.js re-creates the GL texture when sampler parameters change; a version bump makes
      // the renderer apply them on the next bind.
      this._applyThreeState(this._three)
      this._three.needsUpdate = true
    }
    this.emit('styleChange', this)
  }

  /** Call after changing the resource's pixels (canvas drawn, buffer written, image replaced). */
  update() {
    if (this.resource) {
      const resolution = this._resolution
      const didResize = this.resize(this.resourceWidth / resolution, this.resourceHeight / resolution)
      if (didResize) return
    }
    this._updateID++
    this._markThreeDirty()
    this.emit('update', this)
  }

  /** Re-points the THREE.Texture at the current resource and schedules a full upload. */
  _markThreeDirty() {
    const texture = this._three
    if (!texture) return
    if ((texture as any).isDataTexture) {
      texture.image.data = this.resource
    } else if (texture.image !== this.resource) {
      texture.image = this.resource
    }
    texture.needsUpdate = true
  }

  destroy() {
    this.destroyed = true
    this.unload()
    this.emit('destroy', this)
    this.uploadMethodId = null
    this.resource = null
    this.removeAllListeners()
  }

  /** Frees the GPU copy; the next getThreeTexture() creates and uploads a new one. */
  unload() {
    this._updateID++
    this.emit('change', this)
    this.emit('unload', this)
    this._disposeThree()
  }

  _disposeThree() {
    if (!this._three) return
    const texture = this._three
    this._three = null
    texture.dispose()
  }

  get resourceWidth(): number {
    const { resource } = this
    return resource.naturalWidth || resource.videoWidth || resource.displayWidth || resource.width
  }

  get resourceHeight(): number {
    const { resource } = this
    return resource.naturalHeight || resource.videoHeight || resource.displayHeight || resource.height
  }

  get resolution(): number { return this._resolution }
  set resolution(resolution: number) {
    if (this._resolution === resolution) return
    this._resolution = resolution
    this.width = this.pixelWidth / resolution
    this.height = this.pixelHeight / resolution
  }

  resize(width?: number, height?: number, resolution?: number): boolean {
    resolution || (resolution = this._resolution)
    width || (width = this.width)
    height || (height = this.height)
    const newPixelWidth = Math.round(width * resolution)
    const newPixelHeight = Math.round(height * resolution)
    this.width = newPixelWidth / resolution
    this.height = newPixelHeight / resolution
    this._resolution = resolution
    if (this.pixelWidth === newPixelWidth && this.pixelHeight === newPixelHeight) return false
    this._refreshPOT()
    this.pixelWidth = newPixelWidth
    this.pixelHeight = newPixelHeight
    this._updateID++
    // A different size needs new immutable GL storage: drop the THREE.Texture, rebuild lazily.
    this._disposeThree()
    this.emit('resize', this)
    this.emit('change', this)
    return true
  }

  /** pixi.js regenerates mipmaps on request; three.js regenerates them on every upload. */
  updateMipmaps() {
    if (this.autoGenerateMipmaps && this._three) this._three.needsUpdate = true
  }

  _refreshPOT() {
    this.isPowerOfTwo = isPow2(this.pixelWidth) && isPow2(this.pixelHeight)
  }

  /**
   * The THREE.Texture holding this source on the GPU, created on first call; null when the source
   * has no resource (Texture.EMPTY) or is destroyed. Renderers must call this at bind time every
   * frame instead of caching the object: resize(), unload() and destroy() replace or drop it.
   */
  getThreeTexture(): THREE.Texture | null {
    if (this.destroyed || !this.resource) return null
    if (!this._three) {
      const texture = this._createThreeTexture()
      this._applyThreeState(texture)
      texture.name = this.label
      texture.needsUpdate = true
      this._three = texture
    }
    return this._three
  }

  /** Subclasses may override; the default picks DataTexture for typed arrays. */
  _createThreeTexture(): THREE.Texture {
    const resource = this.resource
    if (ArrayBuffer.isView(resource)) {
      const type = resource instanceof Float32Array ? THREE.FloatType : THREE.UnsignedByteType
      return new THREE.DataTexture(resource as any, this.pixelWidth, this.pixelHeight, THREE.RGBAFormat, type)
    }
    return new THREE.Texture(resource)
  }

  _applyThreeState(texture: THREE.Texture) {
    const mipmaps = this.autoGenerateMipmaps && Math.max(this.pixelWidth, this.pixelHeight) > 1
    this.mipLevelCount = mipmaps ? Math.floor(Math.log2(Math.max(this.pixelWidth, this.pixelHeight))) + 1 : 1
    texture.generateMipmaps = mipmaps
    texture.magFilter = this._magFilter === 'nearest' ? THREE.NearestFilter : THREE.LinearFilter
    if (mipmaps) {
      const minLinear = this._minFilter !== 'nearest'
      const mipLinear = this._mipmapFilter !== 'nearest'
      texture.minFilter = minLinear
        ? (mipLinear ? THREE.LinearMipmapLinearFilter : THREE.LinearMipmapNearestFilter)
        : (mipLinear ? THREE.NearestMipmapLinearFilter : THREE.NearestMipmapNearestFilter)
    } else {
      texture.minFilter = this._minFilter === 'nearest' ? THREE.NearestFilter : THREE.LinearFilter
    }
    const wrap = wrapModes[this._addressMode] ?? THREE.ClampToEdgeWrapping
    texture.wrapS = wrap
    texture.wrapT = wrap
    texture.anisotropy = 1
    texture.colorSpace = THREE.NoColorSpace
    texture.flipY = false
    texture.premultiplyAlpha = this.alphaMode === 'premultiply-alpha-on-upload'
  }
}

/** Normalized uv corners in quad order top-left, top-right, bottom-right, bottom-left. */
export interface UVs { x0: number, y0: number, x1: number, y1: number, x2: number, y2: number, x3: number, y3: number }

export interface TextureOptions {
  source?: TextureSource
  label?: string
  frame?: Rectangle
  orig?: Rectangle
  trim?: Rectangle
  defaultAnchor?: { x: number, y: number }
  defaultBorders?: any
  rotate?: number
  dynamic?: boolean
}

/**
 * A view (frame) into a TextureSource. Events: 'update', 'destroy'.
 * Not ported: groupD8 rotation (`rotate` is stored but uvs are always unrotated) and TextureMatrix.
 */
export class Texture extends EventEmitter {
  static EMPTY: Texture
  static WHITE: Texture
  /**
   * Converts a non-TextureSource resource for Texture.from(). Installed by src/gl-ui/sources.ts
   * (canvas -> CanvasSource, image/bitmap -> ImageSource, typed array -> BufferImageSource).
   */
  static _sourceFrom: ((resource: any) => TextureSource) | null = null

  uid: number
  label: string | undefined
  uvs: UVs
  frame: Rectangle
  orig: Rectangle
  trim: Rectangle | undefined
  rotate: number
  defaultAnchor: { x: number, y: number } | undefined
  defaultBorders: any
  noFrame: boolean
  dynamic: boolean
  destroyed: boolean
  readonly isTexture = true
  _source: TextureSource | null

  constructor({ source, label, frame, orig, trim, defaultAnchor, defaultBorders, rotate, dynamic }: TextureOptions = {}) {
    super()
    this.uid = uid('texture')
    this.uvs = { x0: 0, y0: 0, x1: 0, y1: 0, x2: 0, y2: 0, x3: 0, y3: 0 }
    this.frame = new Rectangle()
    this.noFrame = false
    this.dynamic = false
    this.label = label
    this._source = null
    this.source = source?.source ?? new TextureSource()
    this.noFrame = !frame
    if (frame) {
      this.frame.copyFrom(frame)
    } else {
      const { width, height } = this._source
      this.frame.width = width
      this.frame.height = height
    }
    this.orig = orig || this.frame
    this.trim = trim
    this.rotate = rotate ?? 0
    this.defaultAnchor = defaultAnchor
    this.defaultBorders = defaultBorders
    this.destroyed = false
    this.dynamic = dynamic || false
    this.updateUvs()
  }

  set source(value: TextureSource) {
    if (this._source) this._source.off('resize', this.update, this)
    this._source = value
    value.on('resize', this.update, this)
    this.emit('update', this)
  }

  get source(): TextureSource { return this._source }

  get width(): number { return this.orig.width }
  get height(): number { return this.orig.height }

  updateUvs() {
    const { uvs, frame } = this
    const { width, height } = this._source
    const nX = frame.x / width
    const nY = frame.y / height
    const nW = frame.width / width
    const nH = frame.height / height
    uvs.x0 = nX
    uvs.y0 = nY
    uvs.x1 = nX + nW
    uvs.y1 = nY
    uvs.x2 = nX + nW
    uvs.y2 = nY + nH
    uvs.x3 = nX
    uvs.y3 = nY + nH
  }

  destroy(destroySource = false) {
    if (this._source) {
      this._source.off('resize', this.update, this)
      if (destroySource) {
        this._source.destroy()
        this._source = null
      }
    }
    this.destroyed = true
    this.emit('destroy', this)
    this.removeAllListeners()
  }

  update() {
    if (this.noFrame) {
      this.frame.width = this._source.width
      this.frame.height = this._source.height
    }
    this.updateUvs()
    this.emit('update', this)
  }

  /**
   * Wraps a TextureSource, or a resource converted by `Texture._sourceFrom` (installed by sources.ts).
   * Unlike pixi.js there is no global cache and string ids are not accepted (no live caller uses them).
   */
  static from(id: any, _skipCache = false): Texture {
    if (id instanceof Texture) return id
    if (id instanceof TextureSource) return new Texture({ source: id })
    if (!Texture._sourceFrom) throw new Error('[gl-ui] Texture.from needs src/gl-ui/sources.ts to be loaded')
    return new Texture({ source: Texture._sourceFrom(id) })
  }
}

const noop = () => {}

Texture.EMPTY = new Texture({ label: 'EMPTY', source: new TextureSource({ label: 'EMPTY' }) })
Texture.EMPTY.destroy = noop

const whiteSource = new TextureSource({
  resource: new Uint8Array([255, 255, 255, 255]),
  width: 1,
  height: 1,
  alphaMode: 'premultiply-alpha-on-upload',
  label: 'WHITE',
})
whiteSource.uploadMethodId = 'buffer'
Texture.WHITE = new Texture({ source: whiteSource, label: 'WHITE' })
Texture.WHITE.destroy = noop
