/*
 * Ported from pixi.js 8.23.0:
 *   lib/rendering/batcher/gl/GlBatchAdaptor.mjs (per-batch texture binding and draw),
 *   lib/rendering/renderers/gl/GlStencilSystem.mjs + gpu/state/GpuStencilModesToPixi.mjs (stencil modes),
 *   lib/rendering/mask/stencil/StencilMaskPipe.mjs (execute(): mask stack index, color mask),
 *   lib/rendering/renderers/shared/renderTarget/GlobalUniformSystem.mjs (global uniforms),
 *   lib/rendering/renderers/gpu/renderTarget/calculateProjection.mjs,
 *   lib/scene/graphics/gpu/colorToUniform.mjs (color32BitToUniform),
 *   lib/rendering/renderers/gl/state/mapWebGLBlendModesToPixi.mjs ('normal', 'normal-npm'),
 *   lib/rendering/renderers/gl/texture/uploaders/glUploadBufferImageResource.mjs (isPartial branch),
 *   lib/rendering/renderers/shared/texture/utils/getTexelRangeRects.mjs
 * Copyright (c) 2013-2023 Mathew Groves, Chad Engler — MIT License
 *
 * GPU side of the gl-ui batch renderer. It draws with raw WebGL2 calls on the UI canvas' context owned
 * by a THREE.WebGLRenderer and lets three.js own every texture:
 *   1. upload: `three.initTexture(texture)` for every texture referenced in the frame (three.js uploads
 *      when texture.version changed, calls texture.onUpdate, keeps its state cache consistent), then
 *      reads the GL handle from `three.properties.get(texture).__webglTexture`. A multi-row texel range
 *      recorded by BufferImageSource.update(start, end) (sources.ts, BufferRangeTexture) does not bump the
 *      version; it waits on the DataTexture until the texture is drawn. Before initTexture the range is
 *      dropped if three is about to upload the whole texture (never uploaded, context restored, or version
 *      changed with no single-row ranges queued: new DataTexture, style, whole update). Otherwise, after
 *      every initTexture call, it is uploaded into three's GL texture with raw texSubImage2D calls, split
 *      like pixi.js getTexelRangeRects (first-row remainder, full-row band, last-row remainder), with the
 *      unpack state three.js uses for the whole upload (no flip, premultiply per alphaMode, no colorspace
 *      conversion, alignment 4, no row length / skips);
 *   2. draw: program, VAO, buffers, blend, stencil and color mask are set with raw GL;
 *   3. `three.resetState()` restores GL defaults and three.js' state cache, so three.js stays correct
 *      for the next frame's uploads (and for anything else using this context).
 * The harbor has its own canvas and WebGL context; nothing here touches it.
 */
import type * as THREE from 'three'
import type { Matrix } from '../core/math.ts'
import type { BufferRangeTexture } from '../sources.ts'
import { ATTRIBUTE_LOCATIONS, batchFragmentSource, batchVertexSource } from './shader.ts'
import { BatchCollector, VERTEX_SIZE } from './BatchCollector.ts'
import type { BatchBlend, BatchInstruction } from './BatchCollector.ts'

/** pixi.js STENCIL_MODES. */
const STENCIL_DISABLED = 0
const STENCIL_RENDERING_MASK_ADD = 1
const STENCIL_MASK_ACTIVE = 2
const STENCIL_RENDERING_MASK_REMOVE = 4
const STENCIL_NONE = 5

export interface FrameParams {
  /** Drawing buffer size in device pixels. */
  pixelWidth: number
  pixelHeight: number
  /** Projection size in CSS pixels (pixelWidth / resolution). */
  width: number
  height: number
  /** stage.renderGroup.worldTransform. */
  worldTransform: Matrix
  /** stage.renderGroup.worldColorAlpha (ABGR). */
  worldColorAlpha: number
  /** Straight RGBA 0..1, or null to keep the buffer. */
  clearColor: ArrayLike<number> | null
}

export interface TexelRect { x: number, y: number, width: number, height: number }

/**
 * pixi.js getTexelRangeRects: splits the texel range [start, end) of a row-major width x height texture
 * into at most three rectangles (first-row remainder, full-row band, last-row remainder). Returns the
 * count written to `out`.
 */
export function getTexelRangeRects(start: number, end: number, width: number, height: number, out: TexelRect[]): number {
  start = Math.max(0, start)
  end = Math.min(end, width * height)
  if (start >= end) return 0
  const firstRow = Math.floor(start / width)
  const firstX = start - firstRow * width
  const lastRow = Math.floor(end / width)
  const lastX = end - lastRow * width
  const set = (rect: TexelRect, x: number, y: number, w: number, h: number) => {
    rect.x = x
    rect.y = y
    rect.width = w
    rect.height = h
  }
  if (firstRow === lastRow) {
    set(out[0], firstX, firstRow, lastX - firstX, 1)
    return 1
  }
  let count = 0
  let firstFullRow = firstRow
  if (firstX > 0) {
    set(out[count++], firstX, firstRow, width - firstX, 1)
    firstFullRow++
  }
  if (lastRow > firstFullRow) set(out[count++], 0, firstFullRow, width, lastRow - firstFullRow)
  if (lastX > 0) set(out[count++], 0, lastRow, lastX, 1)
  return count
}

function compileShader(gl: WebGL2RenderingContext, type: number, source: string): WebGLShader {
  const shader = gl.createShader(type)
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS) && !gl.isContextLost()) {
    const log = gl.getShaderInfoLog(shader)
    gl.deleteShader(shader)
    throw new Error(`[gl-ui] batch shader failed to compile: ${log}`)
  }
  return shader
}

export class GlBatchRenderer {
  three: THREE.WebGLRenderer
  gl: WebGL2RenderingContext
  collector: BatchCollector<THREE.Texture>
  maxTextures = 16

  _program: WebGLProgram | null = null
  _vao: WebGLVertexArrayObject | null = null
  _vertexBuffer: WebGLBuffer | null = null
  _indexBuffer: WebGLBuffer | null = null
  _vertexBufferBytes = 0
  _indexBufferBytes = 0
  _emptyTexture: WebGLTexture | null = null
  _uProjection: WebGLUniformLocation | null = null
  _uWorldTransform: WebGLUniformLocation | null = null
  _uWorldColorAlpha: WebGLUniformLocation | null = null
  _uResolution: WebGLUniformLocation | null = null
  _glTextures: (WebGLTexture | null)[] = []
  /** Textures whose recorded texel range is uploaded after this frame's initTexture calls. */
  _rangeTextures: BufferRangeTexture[] = []
  _rects: TexelRect[] = [{ x: 0, y: 0, width: 0, height: 0 }, { x: 0, y: 0, width: 0, height: 0 }, { x: 0, y: 0, width: 0, height: 0 }]
  _matrix = new Float32Array(9)
  _color = new Float32Array(4)
  // stencil cache (pixi.js GlStencilSystem)
  _stencilEnabled = false
  _stencilMode = STENCIL_NONE
  _stencilReference = 0
  _maskStackIndex = 0
  _blend: BatchBlend | -1 = -1

  constructor(three: THREE.WebGLRenderer) {
    this.three = three
    this.gl = three.getContext() as WebGL2RenderingContext
    this.collector = new BatchCollector<THREE.Texture>()
    this.contextChange()
  }

  /** (Re)creates program, VAO and buffers for the current context (init and after a restore). */
  contextChange() {
    const gl = this.gl
    this._vertexBufferBytes = 0
    this._indexBufferBytes = 0
    if (gl.isContextLost()) {
      this._program = null
      return
    }
    this.maxTextures = Math.max(1, Math.min(16, gl.getParameter(gl.MAX_TEXTURE_IMAGE_UNITS) | 0))
    this.collector.maxTextures = this.maxTextures
    const vertex = compileShader(gl, gl.VERTEX_SHADER, batchVertexSource())
    const fragment = compileShader(gl, gl.FRAGMENT_SHADER, batchFragmentSource(this.maxTextures))
    const program = gl.createProgram()
    gl.attachShader(program, vertex)
    gl.attachShader(program, fragment)
    for (const name in ATTRIBUTE_LOCATIONS) {
      gl.bindAttribLocation(program, ATTRIBUTE_LOCATIONS[name as keyof typeof ATTRIBUTE_LOCATIONS], name)
    }
    gl.linkProgram(program)
    gl.deleteShader(vertex)
    gl.deleteShader(fragment)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS) && !gl.isContextLost()) {
      const log = gl.getProgramInfoLog(program)
      gl.deleteProgram(program)
      throw new Error(`[gl-ui] batch shader failed to link: ${log}`)
    }
    this._program = program
    this._uProjection = gl.getUniformLocation(program, 'uProjectionMatrix')
    this._uWorldTransform = gl.getUniformLocation(program, 'uWorldTransformMatrix')
    this._uWorldColorAlpha = gl.getUniformLocation(program, 'uWorldColorAlpha')
    this._uResolution = gl.getUniformLocation(program, 'uResolution')
    gl.useProgram(program)
    const units = new Int32Array(this.maxTextures)
    for (let i = 0; i < units.length; i++) units[i] = i
    gl.uniform1iv(gl.getUniformLocation(program, 'uTextures'), units)

    this._vertexBuffer = gl.createBuffer()
    this._indexBuffer = gl.createBuffer()
    const vao = this._vao = gl.createVertexArray()
    gl.bindVertexArray(vao)
    gl.bindBuffer(gl.ARRAY_BUFFER, this._vertexBuffer)
    const stride = VERTEX_SIZE * 4
    gl.enableVertexAttribArray(ATTRIBUTE_LOCATIONS.aPosition)
    gl.vertexAttribPointer(ATTRIBUTE_LOCATIONS.aPosition, 2, gl.FLOAT, false, stride, 0)
    gl.enableVertexAttribArray(ATTRIBUTE_LOCATIONS.aUV)
    gl.vertexAttribPointer(ATTRIBUTE_LOCATIONS.aUV, 2, gl.FLOAT, false, stride, 8)
    gl.enableVertexAttribArray(ATTRIBUTE_LOCATIONS.aColor)
    gl.vertexAttribPointer(ATTRIBUTE_LOCATIONS.aColor, 4, gl.UNSIGNED_BYTE, true, stride, 16)
    gl.enableVertexAttribArray(ATTRIBUTE_LOCATIONS.aTextureIdAndRound)
    gl.vertexAttribPointer(ATTRIBUTE_LOCATIONS.aTextureIdAndRound, 2, gl.UNSIGNED_SHORT, false, stride, 20)
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this._indexBuffer)
    gl.bindVertexArray(null)

    // Bound for textures three.js could not upload (no GL handle): transparent, never opaque black.
    const empty = this._emptyTexture = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, empty)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4))
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST)
    gl.bindTexture(gl.TEXTURE_2D, null)
    this.three.resetState()
  }

  /** Draws the instructions collected in `this.collector` (begin/collect/finish done by the caller). */
  draw(params: FrameParams) {
    const gl = this.gl
    const three = this.three
    if (!this._program || gl.isContextLost()) return
    const collector = this.collector

    // 1. uploads through three.js (its state cache is consistent here: reset after the last frame),
    //    then the recorded multi-row ranges with raw GL (three's cache is reset in step 4).
    const textures = collector.textures
    const properties = three.properties
    const rangeTextures = this._rangeTextures
    let rangeCount = 0
    for (let i = 0; i < collector.textureCount; i++) {
      const texture = textures[i] as BufferRangeTexture
      if (texture.glUiRangeEnd > texture.glUiRangeStart) {
        const textureProperties = properties.get(texture) as any
        const wholePending = textureProperties.__webglTexture === undefined ||
          texture.version !== textureProperties.__version && texture.updateRanges.length === 0
        if (wholePending) {
          // three uploads every texel in initTexture below; the range adds nothing.
          texture.glUiRangeStart = 0
          texture.glUiRangeEnd = 0
        } else {
          rangeTextures[rangeCount++] = texture
        }
      }
      three.initTexture(texture)
    }
    for (let i = 0; i < rangeCount; i++) {
      this._uploadRange(rangeTextures[i], properties)
      rangeTextures[i] = null
    }

    // 2. frame state
    gl.bindFramebuffer(gl.FRAMEBUFFER, null)
    gl.viewport(0, 0, params.pixelWidth, params.pixelHeight)
    gl.disable(gl.SCISSOR_TEST)
    gl.disable(gl.DEPTH_TEST)
    gl.disable(gl.CULL_FACE)
    gl.disable(gl.POLYGON_OFFSET_FILL)
    gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE)
    gl.colorMask(true, true, true, true)
    gl.stencilMask(0xff)
    if (params.clearColor) {
      const c = params.clearColor
      gl.clearColor(c[0], c[1], c[2], c[3])
      gl.clearStencil(0)
      gl.depthMask(true)
      gl.clearDepth(1)
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT | gl.STENCIL_BUFFER_BIT)
    }
    // pixi.js keeps the root target's stencil state across frames; after balanced masks it is
    // MASK_ACTIVE at level 0 over a cleared stencil, which passes everywhere like DISABLED.
    gl.disable(gl.STENCIL_TEST)
    this._stencilEnabled = false
    this._stencilMode = STENCIL_DISABLED
    this._stencilReference = 0
    this._maskStackIndex = 0
    this._blend = -1
    gl.enable(gl.BLEND)
    gl.blendEquation(gl.FUNC_ADD)

    gl.useProgram(this._program)
    const projection = this._matrix
    projection[0] = 2 / params.width
    projection[1] = 0
    projection[2] = 0
    projection[3] = 0
    projection[4] = -2 / params.height
    projection[5] = 0
    projection[6] = -1
    projection[7] = 1
    projection[8] = 1
    gl.uniformMatrix3fv(this._uProjection, false, projection)
    const wt = params.worldTransform
    const world = this._matrix
    world[0] = wt.a
    world[1] = wt.b
    world[2] = 0
    world[3] = wt.c
    world[4] = wt.d
    world[5] = 0
    world[6] = wt.tx
    world[7] = wt.ty
    world[8] = 1
    gl.uniformMatrix3fv(this._uWorldTransform, false, world)
    const abgr = params.worldColorAlpha
    const alpha = (abgr >> 24 & 255) / 255
    const color = this._color
    color[0] = (abgr & 255) / 255 * alpha
    color[1] = (abgr >> 8 & 255) / 255 * alpha
    color[2] = (abgr >> 16 & 255) / 255 * alpha
    color[3] = alpha
    gl.uniform4fv(this._uWorldColorAlpha, color)
    gl.uniform2f(this._uResolution, params.pixelWidth, params.pixelHeight)

    gl.bindVertexArray(this._vao)
    if (collector.indexCount > 0) {
      gl.bindBuffer(gl.ARRAY_BUFFER, this._vertexBuffer)
      const vertexBytes = collector.vertexCount * VERTEX_SIZE * 4
      if (vertexBytes > this._vertexBufferBytes) {
        // Grows with the CPU buffer (which doubles), then reused every frame.
        this._vertexBufferBytes = collector.float32View.byteLength
        gl.bufferData(gl.ARRAY_BUFFER, this._vertexBufferBytes, gl.DYNAMIC_DRAW)
      }
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, collector.float32View, 0, collector.vertexCount * VERTEX_SIZE)
      const indexBytes = collector.indexCount * 4
      if (indexBytes > this._indexBufferBytes) {
        this._indexBufferBytes = collector.indexBuffer.byteLength
        gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, this._indexBufferBytes, gl.DYNAMIC_DRAW)
      }
      gl.bufferSubData(gl.ELEMENT_ARRAY_BUFFER, 0, collector.indexBuffer, 0, collector.indexCount)
    }

    // 3. instructions
    const instructions = collector.instructions
    const glTextures = this._glTextures
    for (let n = 0; n < collector.instructionCount; n++) {
      const instruction = instructions[n]
      if (instruction.type === 'batch') {
        this._drawBatch(instruction, properties, glTextures)
      } else {
        this._executeMask(instruction.action)
      }
    }

    gl.bindVertexArray(null)
    for (let i = 0; i < glTextures.length; i++) glTextures[i] = null
    // 4. hand the context back to three.js with defaults and an empty cache.
    three.resetState()
  }

  /** glUploadBufferImageResource isPartial branch for a recorded range (see file header). */
  _uploadRange(texture: BufferRangeTexture, properties: any) {
    const textureProperties = properties.get(texture)
    const handle: WebGLTexture | undefined = textureProperties.__webglTexture
    // Not uploaded by three this frame (e.g. image missing): keep the range for the next draw.
    if (!handle || textureProperties.__version !== texture.version) return
    const start = texture.glUiRangeStart
    const end = texture.glUiRangeEnd
    texture.glUiRangeStart = 0
    texture.glUiRangeEnd = 0
    const image = texture.image as { data: Uint8Array | Uint8ClampedArray | Float32Array, width: number, height: number }
    const width = image.width
    const rects = this._rects
    const count = getTexelRangeRects(start, end, width, image.height, rects)
    if (!count) return
    const gl = this.gl
    const data = image.data
    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, handle)
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false)
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, texture.premultiplyAlpha)
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE)
    // RGBA rows of 8-bit or 32-bit float components are always 4-byte aligned.
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4)
    gl.pixelStorei(gl.UNPACK_ROW_LENGTH, 0)
    gl.pixelStorei(gl.UNPACK_SKIP_PIXELS, 0)
    gl.pixelStorei(gl.UNPACK_SKIP_ROWS, 0)
    const type = data instanceof Float32Array ? gl.FLOAT : gl.UNSIGNED_BYTE
    for (let i = 0; i < count; i++) {
      const rect = rects[i]
      const offset = (rect.y * width + rect.x) * 4
      gl.texSubImage2D(gl.TEXTURE_2D, 0, rect.x, rect.y, rect.width, rect.height, gl.RGBA, type,
        data.subarray(offset, offset + rect.width * rect.height * 4))
    }
    // three.js and pixi.js regenerate mipmaps after every upload.
    if (texture.generateMipmaps) gl.generateMipmap(gl.TEXTURE_2D)
    gl.bindTexture(gl.TEXTURE_2D, null)
  }

  _drawBatch(batch: BatchInstruction<THREE.Texture>, properties: any, glTextures: (WebGLTexture | null)[]) {
    const gl = this.gl
    if (batch.blend !== this._blend) {
      this._blend = batch.blend
      if (batch.blend === 0) gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
      else gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
    }
    for (let i = 0; i < batch.count; i++) {
      const handle = properties.get(batch.textures[i]).__webglTexture ?? this._emptyTexture
      if (glTextures[i] !== handle) {
        glTextures[i] = handle
        gl.activeTexture(gl.TEXTURE0 + i)
        gl.bindTexture(gl.TEXTURE_2D, handle)
      }
    }
    gl.drawElements(gl.TRIANGLES, batch.size, gl.UNSIGNED_INT, batch.start * 4)
  }

  /** pixi.js StencilMaskPipe.execute (non-inverse masks). */
  _executeMask(action: string) {
    const gl = this.gl
    let maskStackIndex = this._maskStackIndex
    if (action === 'pushMaskBegin') {
      this._setStencilMode(STENCIL_RENDERING_MASK_ADD, maskStackIndex)
      maskStackIndex++
      gl.colorMask(false, false, false, false)
    } else if (action === 'pushMaskEnd') {
      this._setStencilMode(STENCIL_MASK_ACTIVE, maskStackIndex)
      gl.colorMask(true, true, true, true)
    } else if (action === 'popMaskBegin') {
      gl.colorMask(false, false, false, false)
      if (maskStackIndex !== 0) {
        this._setStencilMode(STENCIL_RENDERING_MASK_REMOVE, maskStackIndex)
      } else {
        gl.stencilMask(0xff)
        gl.clearStencil(0)
        gl.clear(gl.STENCIL_BUFFER_BIT)
        this._setStencilMode(STENCIL_DISABLED, maskStackIndex)
      }
      maskStackIndex--
    } else if (action === 'popMaskEnd') {
      this._setStencilMode(STENCIL_MASK_ACTIVE, maskStackIndex)
      gl.colorMask(true, true, true, true)
    }
    this._maskStackIndex = maskStackIndex
  }

  /** pixi.js GlStencilSystem.setStencilMode. */
  _setStencilMode(stencilMode: number, stencilReference: number) {
    const gl = this.gl
    if (stencilMode === STENCIL_DISABLED) {
      if (this._stencilEnabled) {
        this._stencilEnabled = false
        gl.disable(gl.STENCIL_TEST)
      }
      this._stencilMode = stencilMode
      return
    }
    if (!this._stencilEnabled) {
      this._stencilEnabled = true
      gl.enable(gl.STENCIL_TEST)
    }
    if (stencilMode !== this._stencilMode || this._stencilReference !== stencilReference) {
      this._stencilMode = stencilMode
      this._stencilReference = stencilReference
      gl.stencilFunc(gl.EQUAL, stencilReference, 0xff)
      const passOp = stencilMode === STENCIL_RENDERING_MASK_ADD ? gl.INCR
        : stencilMode === STENCIL_RENDERING_MASK_REMOVE ? gl.DECR : gl.KEEP
      gl.stencilOp(gl.KEEP, gl.KEEP, passOp)
    }
  }

  destroy() {
    const gl = this.gl
    if (!gl.isContextLost()) {
      if (this._program) gl.deleteProgram(this._program)
      if (this._vao) gl.deleteVertexArray(this._vao)
      if (this._vertexBuffer) gl.deleteBuffer(this._vertexBuffer)
      if (this._indexBuffer) gl.deleteBuffer(this._indexBuffer)
      if (this._emptyTexture) gl.deleteTexture(this._emptyTexture)
    }
    this._program = null
    this._vao = null
    this._vertexBuffer = null
    this._indexBuffer = null
    this._emptyTexture = null
  }
}
