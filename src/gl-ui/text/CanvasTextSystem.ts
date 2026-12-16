/*
 * Ported from pixi.js 8.23.0:
 *   lib/scene/text/shared/AbstractTextSystem.mjs + GpuTextSystem.mjs (texture cache, reference counts),
 *   lib/scene/text/canvas/CanvasTextPipe.mjs (per-text GPU data, resolution / context change),
 *   lib/scene/text/utils/getPo2TextureFromSource.mjs, lib/scene/text/utils/updateTextBounds.mjs,
 *   lib/rendering/renderers/shared/texture/TexturePool.mjs (power-of-two buckets, text use only),
 *   lib/utils/data/GCManagedHash.mjs (unload bookkeeping)
 * Copyright (c) 2013-2023 Mathew Groves, Chad Engler — MIT License
 *
 * One instance, `canvasText`, serves the single gl-ui renderer (the UI canvas). The renderer (P4):
 *   - sets `canvasText.resolution = renderer.resolution` at init and whenever it changes (texts with
 *     automatic resolution then redraw at the new resolution, like pixi.js' resolutionChange runner);
 *   - calls `canvasText.contextChange()` from its 'webglcontextrestored' handler BEFORE the next render
 *     (every text drops its texture and redraws on its next collect, like pixi.js' contextChange runner).
 *
 * Textures, like pixi.js' GL path:
 *   - key = text.styleKey = `${text}:${style.uid}-${style tick}:${resolution}`; texts with the same key
 *     share one texture (reference counted); the count drops when a text's key changes, when it is
 *     unloaded (destroy, contextChange) and the texture returns to the pool at zero;
 *   - the text is drawn into a pooled power-of-two canvas (CanvasPool) at the frame's top-left; the
 *     texture source has the canvas's pixel size, `resolution` = text resolution, linear filtering,
 *     no mipmaps, 'premultiply-alpha-on-upload'; the frame is the drawn W × H pixels / resolution, so
 *     the quad samples texels 1:1 with transparent texels beyond the frame (same as pixi.js);
 *   - pixi.js uploads at once and returns the canvas to the pool; three.js uploads at the first draw,
 *     so the canvas is held until THREE.Texture.onUpdate reports the upload and then returned to the
 *     pool. After a context loss the canvas is gone, hence contextChange() above;
 *   - texture sources are pooled by pixel size and keep their THREE.Texture, so a text that changes
 *     re-uploads into existing GPU storage (texSubImage2D) instead of allocating a new texture.
 * Not ported: pixi.js' renderable GC (unloads texts not rendered for a while) and the screen-size
 * registry of the canvas/texture pools (memory only).
 */
import { Texture, TextureSource } from '../core/Texture.ts'
import type { BatchableQuadElement, QuadBounds, RenderCollector } from '../core/types.ts'
import { CanvasPool, nextPow2 } from './CanvasPool.ts'
import type { CanvasAndContext } from './CanvasPool.ts'
import { CanvasTextGenerator } from './CanvasTextGenerator.ts'
import type { Text } from './Text.ts'
import { TextStyle } from './TextStyle.ts'

/** TextureSource of a text texture: returns its canvas to the pool once three.js has uploaded it. */
export class TextTextureSource extends TextureSource {
  /** Canvas drawn for the current contents, held until uploaded (null afterwards). */
  _canvasAndContext: CanvasAndContext | null = null

  getThreeTexture() {
    const existing = this._three
    const texture = super.getThreeTexture()
    if (texture && texture !== existing) {
      texture.onUpdate = () => {
        if (this._three === texture) this._releaseCanvas()
      }
    }
    return texture
  }

  _releaseCanvas() {
    const canvasAndContext = this._canvasAndContext
    if (!canvasAndContext) return
    this._canvasAndContext = null
    CanvasTextGenerator.returnCanvasAndContext(canvasAndContext)
  }

  destroy() {
    this._releaseCanvas()
    super.destroy()
  }
}

/** Power-of-two texture pool for text (pixi.js TexturePool.getOptimalTexture / returnTexture). */
class TextTexturePool {
  _buckets = new Map<string, Texture[]>()
  _count = 0

  getOptimalTexture(frameWidth: number, frameHeight: number, resolution: number): Texture {
    const pixelWidth = Math.ceil(frameWidth * resolution - 1e-6)
    const pixelHeight = Math.ceil(frameHeight * resolution - 1e-6)
    const textureWidth = nextPow2(pixelWidth)
    const textureHeight = nextPow2(pixelHeight)
    const key = `${textureWidth}x${textureHeight}`
    let bucket = this._buckets.get(key)
    if (!bucket) {
      bucket = []
      this._buckets.set(key, bucket)
    }
    let texture = bucket.pop()
    if (!texture) {
      const source = new TextTextureSource({
        width: textureWidth,
        height: textureHeight,
        resolution: 1,
        antialias: false,
        autoGarbageCollect: false,
        autoGenerateMipmaps: false,
        scaleMode: 'linear',
        alphaMode: 'premultiply-alpha-on-upload',
      })
      texture = new Texture({ source, label: `texturePool_${this._count++}` })
      ;(texture as any)._poolKey = key
    }
    const source = texture.source
    source._resolution = resolution
    source.width = textureWidth / resolution
    source.height = textureHeight / resolution
    source.pixelWidth = textureWidth
    source.pixelHeight = textureHeight
    texture.frame.x = 0
    texture.frame.y = 0
    texture.frame.width = frameWidth
    texture.frame.height = frameHeight
    texture.updateUvs()
    return texture
  }

  returnTexture(texture: Texture) {
    const key = (texture as any)._poolKey
    let bucket = this._buckets.get(key)
    if (!bucket) {
      bucket = []
      this._buckets.set(key, bucket)
    }
    bucket.push(texture)
  }

  /** Disposes the GPU copies of every pooled (unused) texture. */
  clear() {
    for (const bucket of this._buckets.values()) {
      for (const texture of bucket) texture.source.destroy()
    }
    this._buckets.clear()
  }
}

/** Per-text GPU data (pixi.js BatchableText): the quad element plus the key it was drawn for. */
export interface GpuText extends BatchableQuadElement {
  currentKey: string
}

export class CanvasTextSystem {
  _activeTextures: Record<string, { texture: Texture, usageCount: number } | null> = {}
  _managedTexts = new Map<number, Text>()
  _resolution = 1
  _roundPixels: 0 | 1 = 0
  texturePool = new TextTexturePool()

  /** Renderer resolution used by texts whose `resolution` is null (automatic). */
  get resolution(): number { return this._resolution }
  set resolution(value: number) {
    if (this._resolution === value) return
    this._resolution = value
    this.resolutionChange()
  }

  resolutionChange() {
    for (const text of this._managedTexts.values()) {
      if (text._autoResolution) text.onViewUpdate()
    }
  }

  /** WebGL context restored: every text drops its texture and redraws on its next collect. */
  contextChange() {
    for (const text of [...this._managedTexts.values()]) text.unload()
  }

  // ---------------------------------------------------------------- textures (AbstractTextSystem)

  getTexture(options: { text: string, style: any, resolution?: number }): Texture {
    if (!(options.style instanceof TextStyle)) options.style = new TextStyle(options.style)
    if (typeof options.text !== 'string') options.text = (options.text as any).toString()
    const { text, style } = options
    const resolution = options.resolution ?? this._resolution
    const { frame, canvasAndContext } = CanvasTextGenerator.getCanvasAndContext({ text, style, resolution })
    const texture = this._getPo2TextureFromSource(canvasAndContext, frame.width, frame.height, resolution)
    return texture
  }

  _getPo2TextureFromSource(canvasAndContext: CanvasAndContext, width: number, height: number, resolution: number): Texture {
    const image = canvasAndContext.canvas
    const texture = this.texturePool.getOptimalTexture(image.width / resolution | 0, image.height / resolution | 0, resolution)
    const source = texture.source as TextTextureSource
    source._releaseCanvas()
    source._canvasAndContext = canvasAndContext
    source.uploadMethodId = 'image'
    source.resource = image
    source.alphaMode = 'premultiply-alpha-on-upload'
    texture.frame.width = width / resolution
    texture.frame.height = height / resolution
    source._updateID++
    source._markThreeDirty()
    source.emit('update', source)
    texture.updateUvs()
    return texture
  }

  returnTexture(texture: Texture) {
    const source = texture.source as TextTextureSource
    source._releaseCanvas()
    source.resource = null
    source.uploadMethodId = 'unknown'
    source.alphaMode = 'no-premultiply-alpha'
    this.texturePool.returnTexture(texture)
  }

  getManagedTexture(text: Text): Texture {
    text._resolution = text._autoResolution ? this._resolution : text.resolution
    const textKey = text.styleKey
    if (this._activeTextures[textKey]) {
      this._increaseReferenceCount(textKey)
      return this._activeTextures[textKey].texture
    }
    const texture = this.getTexture({ text: text.text, style: text.style, resolution: text._resolution })
    this._activeTextures[textKey] = { texture, usageCount: 1 }
    return texture
  }

  decreaseReferenceCount(textKey: string) {
    const activeTexture = this._activeTextures[textKey]
    if (!activeTexture) return
    activeTexture.usageCount--
    if (activeTexture.usageCount === 0) {
      this.returnTexture(activeTexture.texture)
      this._activeTextures[textKey] = null
    }
  }

  getReferenceCount(textKey: string): number {
    return this._activeTextures[textKey]?.usageCount ?? 0
  }

  _increaseReferenceCount(textKey: string) {
    this._activeTextures[textKey].usageCount++
  }

  // ---------------------------------------------------------------- per-text data (CanvasTextPipe)

  addRenderable(text: Text, collector: RenderCollector) {
    const gpuText = this._getGpuText(text)
    if (text._didTextUpdate || gpuText.currentKey !== text.styleKey) {
      const resolution = text._autoResolution ? this._resolution : text.resolution
      if (gpuText.currentKey !== text.styleKey || text._resolution !== resolution) this._updateGpuText(text)
      text._didTextUpdate = false
      updateTextBounds(gpuText, text)
    }
    gpuText.transform = text.groupTransform
    gpuText.color = text.groupColorAlpha
    collector.add(gpuText)
  }

  _updateGpuText(text: Text) {
    const gpuText = this._getGpuText(text)
    if (gpuText.texture) this.decreaseReferenceCount(gpuText.currentKey)
    text._resolution = text._autoResolution ? this._resolution : text.resolution
    gpuText.texture = this.getManagedTexture(text)
    gpuText.currentKey = text.styleKey
  }

  _getGpuText(text: Text): GpuText {
    return text._gpuText || this._initGpuText(text)
  }

  _initGpuText(text: Text): GpuText {
    const gpuText: GpuText = {
      packAsQuad: true,
      renderable: text,
      texture: null,
      transform: text.groupTransform,
      bounds: { minX: 0, maxX: 1, minY: 0, maxY: 0 },
      color: text.groupColorAlpha,
      roundPixels: (this._roundPixels | text._roundPixels) as 0 | 1,
      currentKey: '--',
    }
    text._gpuText = gpuText
    if (!this._managedTexts.has(text.uid)) {
      this._managedTexts.set(text.uid, text)
      text.once('unload', this._onTextUnloadEvent, this)
    }
    return gpuText
  }

  _onTextUnloadEvent(text: Text) {
    if (this._managedTexts.get(text.uid) !== text) return
    const gpuText = text._gpuText
    if (!gpuText) return
    const refCount = this.getReferenceCount(gpuText.currentKey)
    if (refCount > 0) this.decreaseReferenceCount(gpuText.currentKey)
    else if (gpuText.texture) this.returnTexture(gpuText.texture)
    text.off('unload', this._onTextUnloadEvent, this)
    gpuText.renderable = null
    gpuText.texture = null
    gpuText.bounds = null
    text._gpuText = null
    this._managedTexts.delete(text.uid)
  }

  /** Returns every texture and forgets every text (renderer destroyed). */
  destroy() {
    for (const text of [...this._managedTexts.values()]) this._onTextUnloadEvent(text)
    for (const key in this._activeTextures) {
      if (this._activeTextures[key]) this.returnTexture(this._activeTextures[key].texture)
    }
    this._activeTextures = {}
    this.texturePool.clear()
  }
}

/** Quad corners of the text texture in local space (pixi.js updateTextBounds). */
export function updateTextBounds(gpuText: { texture: Texture, bounds: QuadBounds }, text: Text) {
  const { texture, bounds } = gpuText
  const padding = text._style._getFinalPadding()
  const anchor = text._anchor
  const { width, height } = texture.orig
  const trim = texture.trim
  if (trim) {
    bounds.minX = trim.x - anchor._x * width
    bounds.maxX = bounds.minX + trim.width
    bounds.minY = trim.y - anchor._y * height
    bounds.maxY = bounds.minY + trim.height
  } else {
    bounds.minX = -anchor._x * width
    bounds.maxX = bounds.minX + width
    bounds.minY = -anchor._y * height
    bounds.maxY = bounds.minY + height
  }
  const paddingOffset = anchor._x * padding * 2
  const paddingOffsetY = anchor._y * padding * 2
  bounds.minX -= padding - paddingOffset
  bounds.minY -= padding - paddingOffsetY
  bounds.maxX -= padding - paddingOffset
  bounds.maxY -= padding - paddingOffsetY
}

/** The text system of the gl-ui renderer (see file header for the renderer's duties). */
export const canvasText = new CanvasTextSystem()
