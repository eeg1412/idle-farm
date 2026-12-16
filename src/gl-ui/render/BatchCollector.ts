/*
 * Ported from pixi.js 8.23.0:
 *   lib/rendering/batcher/shared/Batcher.mjs (break(): texture slots, batch breaks, index rebasing),
 *   lib/rendering/batcher/shared/DefaultBatcher.mjs (packAttributes / packQuadAttributes),
 *   lib/rendering/batcher/shared/BatchGeometry.mjs (vertex layout),
 *   lib/rendering/renderers/shared/state/getAdjustedBlendModeBlend.mjs,
 *   lib/rendering/mask/stencil/StencilMaskPipe.mjs (batch break around every mask hook)
 * Copyright (c) 2013-2023 Mathew Groves, Chad Engler — MIT License
 *
 * CPU side of the gl-ui batch renderer, independent of WebGL so Node tests can drive it. It implements
 * the RenderCollector contract of core/types.ts: elements arrive in draw order and are packed
 * immediately (an element object may be added twice in one pass: mask elements at push and at pop).
 *
 * Vertex layout (pixi.js BatchGeometry, 6 × 4 bytes per vertex):
 *   float32x2 aPosition (transformed by element.transform), float32x2 aUV,
 *   unorm8x4 aColor (ABGR straight alpha), uint16x2 aTextureIdAndRound = (roundPixels, textureSlot).
 * Indices are 32-bit (WebGL2 draws UNSIGNED_INT natively; pixi.js switches to 32 bit above 65535).
 *
 * Batching (pixi.js Batcher.break): a batch holds up to `maxTextures` distinct textures; an element
 * whose texture is already in the current batch joins it; a new texture with a full batch, or a blend
 * mode change ('normal' vs 'normal-npm' for 'no-premultiply-alpha' sources), starts a new batch. Every
 * mask hook ends the current batch and records a mask instruction.
 */
import type { BatchableElement, BatchableMeshElement, BatchableQuadElement, RenderCollector } from '../core/types.ts'
import type { Container } from '../core/Container.ts'
import type { TextureSource } from '../core/Texture.ts'

/** Floats/uints per vertex. */
export const VERTEX_SIZE = 6

/** 0 = pixi.js 'normal' (ONE, ONE_MINUS_SRC_ALPHA); 1 = 'normal-npm' (SRC_ALPHA, ONE_MINUS_SRC_ALPHA, ONE, ONE_MINUS_SRC_ALPHA). */
export type BatchBlend = 0 | 1

export type MaskAction = 'pushMaskBegin' | 'pushMaskEnd' | 'popMaskBegin' | 'popMaskEnd'

export interface BatchInstruction<T = unknown> {
  type: 'batch'
  /** First index (in indices, not bytes). */
  start: number
  /** Index count. */
  size: number
  blend: BatchBlend
  /** Textures bound to units 0..count-1. */
  textures: T[]
  count: number
}

export interface MaskInstruction {
  type: 'mask'
  action: MaskAction
}

export type Instruction<T = unknown> = BatchInstruction<T> | MaskInstruction

/** Resolves an element's GPU texture; null skips the element (core/types.ts). */
export type TextureResolver<T> = (source: TextureSource) => T | null

const defaultResolver: TextureResolver<any> = (source) => source.getThreeTexture()

export class BatchCollector<T = unknown> implements RenderCollector {
  maxTextures: number
  /** Renderer-wide roundPixels flag, ORed with each element's. */
  roundPixels: 0 | 1 = 0
  resolveTexture: TextureResolver<T>

  /** Packed vertex data; float32 and uint32 views of the same buffer. */
  float32View: Float32Array
  uint32View: Uint32Array
  indexBuffer: Uint32Array
  /** Vertices written this pass. */
  vertexCount = 0
  /** Indices written this pass. */
  indexCount = 0

  instructions: Instruction<T>[] = []
  instructionCount = 0
  /** Every distinct texture referenced this pass (for the upload step). */
  textures: T[] = []
  textureCount = 0
  _textureSeen = new Set<T>()

  _batchPool: BatchInstruction<T>[] = []
  _batchPoolIndex = 0
  _maskPool: MaskInstruction[] = []
  _maskPoolIndex = 0
  _current: BatchInstruction<T> | null = null

  constructor(options: { maxTextures?: number, resolveTexture?: TextureResolver<T>, vertexCapacity?: number, indexCapacity?: number } = {}) {
    this.maxTextures = options.maxTextures ?? 16
    this.resolveTexture = options.resolveTexture ?? defaultResolver
    const vertices = options.vertexCapacity ?? 4096
    const buffer = new ArrayBuffer(vertices * VERTEX_SIZE * 4)
    this.float32View = new Float32Array(buffer)
    this.uint32View = new Uint32Array(buffer)
    this.indexBuffer = new Uint32Array(options.indexCapacity ?? 6144)
  }

  /** Starts a new pass; buffers and instruction objects are reused. */
  begin() {
    this.vertexCount = 0
    this.indexCount = 0
    this.instructionCount = 0
    this._batchPoolIndex = 0
    this._maskPoolIndex = 0
    this._current = null
    for (let i = 0; i < this.textureCount; i++) this.textures[i] = null
    this.textureCount = 0
    this._textureSeen.clear()
  }

  /** Ends the pass (closes the open batch). */
  finish() {
    this._finishBatch()
  }

  add(element: BatchableElement) {
    const texture = element.texture
    if (!texture) return
    const source = texture.source
    if (!source) return
    const gpuTexture = this.resolveTexture(source)
    if (!gpuTexture) return
    const blend: BatchBlend = source.alphaMode === 'no-premultiply-alpha' ? 1 : 0
    let batch = this._current
    if (batch && batch.blend !== blend) {
      this._finishBatch()
      batch = null
    }
    let slot = -1
    if (batch) {
      const textures = batch.textures
      for (let i = 0; i < batch.count; i++) {
        if (textures[i] === gpuTexture) {
          slot = i
          break
        }
      }
    }
    if (slot < 0) {
      if (batch && batch.count >= this.maxTextures) {
        this._finishBatch()
        batch = null
      }
      if (!batch) batch = this._startBatch(blend)
      slot = batch.count
      batch.textures[batch.count++] = gpuTexture
      if (!this._textureSeen.has(gpuTexture)) {
        this._textureSeen.add(gpuTexture)
        this.textures[this.textureCount++] = gpuTexture
      }
    }
    const textureIdAndRound = slot << 16 | (element.roundPixels | this.roundPixels) & 0xffff
    if (element.packAsQuad) {
      this._ensure(4, 6)
      this._packQuad(element as BatchableQuadElement, textureIdAndRound)
      batch.size += 6
    } else {
      const mesh = element as BatchableMeshElement
      const indexSize = mesh.indexSize
      this._ensure(mesh.attributeSize, indexSize)
      this._packMesh(mesh, textureIdAndRound)
      batch.size += indexSize
    }
  }

  pushMaskBegin(_mask: Container, _owner: Container) { this._mask('pushMaskBegin') }
  pushMaskEnd(_mask: Container, _owner: Container) { this._mask('pushMaskEnd') }
  popMaskBegin(_mask: Container, _owner: Container) { this._mask('popMaskBegin') }
  popMaskEnd(_mask: Container, _owner: Container) { this._mask('popMaskEnd') }

  _mask(action: MaskAction) {
    this._finishBatch()
    let instruction = this._maskPool[this._maskPoolIndex]
    if (!instruction) instruction = this._maskPool[this._maskPoolIndex] = { type: 'mask', action }
    this._maskPoolIndex++
    instruction.action = action
    this.instructions[this.instructionCount++] = instruction
  }

  _startBatch(blend: BatchBlend): BatchInstruction<T> {
    let batch = this._batchPool[this._batchPoolIndex]
    if (!batch) batch = this._batchPool[this._batchPoolIndex] = { type: 'batch', start: 0, size: 0, blend: 0, textures: [], count: 0 }
    this._batchPoolIndex++
    const textures = batch.textures
    for (let i = 0; i < batch.count; i++) textures[i] = null
    batch.start = this.indexCount
    batch.size = 0
    batch.blend = blend
    batch.count = 0
    this._current = batch
    return batch
  }

  _finishBatch() {
    const batch = this._current
    if (!batch) return
    this._current = null
    if (batch.size > 0) this.instructions[this.instructionCount++] = batch
    else this._batchPoolIndex--
  }

  /** Grows the CPU buffers (doubling) so `vertices` more vertices and `indices` more indices fit. */
  _ensure(vertices: number, indices: number) {
    const neededFloats = (this.vertexCount + vertices) * VERTEX_SIZE
    if (neededFloats > this.float32View.length) {
      const size = Math.max(neededFloats, this.float32View.length * 2)
      const buffer = new ArrayBuffer(size * 4)
      const f32 = new Float32Array(buffer)
      f32.set(this.float32View.subarray(0, this.vertexCount * VERTEX_SIZE))
      this.float32View = f32
      this.uint32View = new Uint32Array(buffer)
    }
    const neededIndices = this.indexCount + indices
    if (neededIndices > this.indexBuffer.length) {
      const next = new Uint32Array(Math.max(neededIndices, this.indexBuffer.length * 2))
      next.set(this.indexBuffer.subarray(0, this.indexCount))
      this.indexBuffer = next
    }
  }

  _packQuad(element: BatchableQuadElement, textureIdAndRound: number) {
    const f32 = this.float32View
    const u32 = this.uint32View
    const vertexStart = this.vertexCount
    const index = vertexStart * VERTEX_SIZE
    const wt = element.transform
    const a = wt.a
    const b = wt.b
    const c = wt.c
    const d = wt.d
    const tx = wt.tx
    const ty = wt.ty
    const bounds = element.bounds
    const w0 = bounds.maxX
    const w1 = bounds.minX
    const h0 = bounds.maxY
    const h1 = bounds.minY
    const uvs = element.texture.uvs
    const argb = element.color
    f32[index + 0] = a * w1 + c * h1 + tx
    f32[index + 1] = d * h1 + b * w1 + ty
    f32[index + 2] = uvs.x0
    f32[index + 3] = uvs.y0
    u32[index + 4] = argb
    u32[index + 5] = textureIdAndRound
    f32[index + 6] = a * w0 + c * h1 + tx
    f32[index + 7] = d * h1 + b * w0 + ty
    f32[index + 8] = uvs.x1
    f32[index + 9] = uvs.y1
    u32[index + 10] = argb
    u32[index + 11] = textureIdAndRound
    f32[index + 12] = a * w0 + c * h0 + tx
    f32[index + 13] = d * h0 + b * w0 + ty
    f32[index + 14] = uvs.x2
    f32[index + 15] = uvs.y2
    u32[index + 16] = argb
    u32[index + 17] = textureIdAndRound
    f32[index + 18] = a * w1 + c * h0 + tx
    f32[index + 19] = d * h0 + b * w1 + ty
    f32[index + 20] = uvs.x3
    f32[index + 21] = uvs.y3
    u32[index + 22] = argb
    u32[index + 23] = textureIdAndRound
    const indices = this.indexBuffer
    const i = this.indexCount
    indices[i] = vertexStart
    indices[i + 1] = vertexStart + 1
    indices[i + 2] = vertexStart + 2
    indices[i + 3] = vertexStart
    indices[i + 4] = vertexStart + 2
    indices[i + 5] = vertexStart + 3
    this.vertexCount += 4
    this.indexCount += 6
  }

  _packMesh(element: BatchableMeshElement, textureIdAndRound: number) {
    const f32 = this.float32View
    const u32 = this.uint32View
    const vertexStart = this.vertexCount
    let index = vertexStart * VERTEX_SIZE
    const wt = element.transform
    const a = wt.a
    const b = wt.b
    const c = wt.c
    const d = wt.d
    const tx = wt.tx
    const ty = wt.ty
    const { positions, uvs } = element
    const argb = element.color
    const offset = element.attributeOffset
    const end = offset + element.attributeSize
    for (let i = offset; i < end; i++) {
      const i2 = i * 2
      const x = positions[i2]
      const y = positions[i2 + 1]
      f32[index++] = a * x + c * y + tx
      f32[index++] = d * y + b * x + ty
      f32[index++] = uvs[i2]
      f32[index++] = uvs[i2 + 1]
      u32[index++] = argb
      u32[index++] = textureIdAndRound
    }
    const sourceIndices = element.indices
    const indexBuffer = this.indexBuffer
    const size = element.indexSize
    const indexOffset = element.indexOffset
    const rebase = vertexStart - offset
    let out = this.indexCount
    for (let i = 0; i < size; i++) indexBuffer[out++] = rebase + sourceIndices[i + indexOffset]
    this.vertexCount += element.attributeSize
    this.indexCount += size
  }
}
