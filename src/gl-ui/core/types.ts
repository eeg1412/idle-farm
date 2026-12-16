/*
 * gl-ui render submission contract (FROZEN by P1, 2026-12-15). P2 (Graphics), P3 (Text), P4 (renderer)
 * and P5 (events) build against this file and docs; change it only through the PM.
 *
 * The element shapes mirror pixi.js 8.23 DefaultBatchableQuadElement / DefaultBatchableMeshElement
 * (lib/rendering/batcher/shared/DefaultBatcher.mjs), so P4 can port DefaultBatcher.packQuadAttributes /
 * packAttributes and Batcher index copying directly.
 *
 * ─── Frame flow (P4) ────────────────────────────────────────────────────────────────────────────
 *   1. stage.isRenderGroup = true once (Application does it).
 *   2. Each render: updateRenderGroup(stage)            (core/scene.ts)
 *        - refreshes every node's relativeGroupTransform, groupColor, groupAlpha, groupColorAlpha,
 *          globalDisplayStatus, visiting only changed subtrees;
 *        - refreshes stage.renderGroup.worldTransform / worldColorAlpha (shader uniforms, see below).
 *   3. stage.collectRenderables(collector)              (Container.collectRenderables)
 *        - calls collector.add(element) for every drawable in draw order, and the four mask hooks.
 *   4. Draw. Optional skip: if sceneState.version (core/Container.ts) equals the value seen at the
 *      previous render AND nothing renderer-side changed (size, resolution, context), the frame is
 *      identical. app.render() calls must still render when asked; the skip is an optimization only.
 *
 * ─── Coordinates, transform, roundPixels ─────────────────────────────────────────────────────────
 *   element.transform is node.groupTransform = transform relative to the stage (stage's own transform
 *   excluded). Vertex position = transform × local position, exactly as pixi.js packs it
 *   (x' = a*x + c*y + tx, y' = b*x + d*y + ty). The renderer then applies, like pixi.js' global uniforms:
 *     uWorldTransformMatrix = stage.renderGroup.worldTransform   (= stage.localTransform; identity in the app)
 *     uWorldColorAlpha      = stage.renderGroup.worldColorAlpha  (ABGR; white/opaque in the app)
 *     projection: CSS pixels of app.screen -> clip space, y down.
 *   roundPixels (element.roundPixels | renderer-wide flag): after projection,
 *     gl_Position.xy = (floor(((p * 0.5 + 0.5) * targetSize) + 0.5) / targetSize) * 2.0 - 1.0
 *   with targetSize = drawing-buffer size in device pixels (pixi.js roundPixelsBit).
 *
 * ─── Color ───────────────────────────────────────────────────────────────────────────────────────
 *   element.color is ABGR (0xAABBGGRR) with STRAIGHT alpha, written into a Uint32Array attribute and
 *   read as normalized unsigned bytes -> vec4(r, g, b, a). The vertex shader premultiplies:
 *     vColor = vec4(aColor.rgb * aColor.a, aColor.a) * uWorldColorAlpha(premultiplied the same way)
 *   and the fragment output is texture(uv) * vColor with blending ONE, ONE_MINUS_SRC_ALPHA.
 *   Sprites: color = node.groupColorAlpha. Graphics (P2), per pixi.js AbstractBatchableGraphics:
 *     color = multiplyHexColors(bgr(fillColor), node.groupColor) + ((fillAlpha * node.groupAlpha * 255) << 24)
 *   Helpers in core/color.ts. Values may be negative JS numbers (bit 31); store via Uint32Array.
 *
 * ─── Textures ────────────────────────────────────────────────────────────────────────────────────
 *   element.texture.source.getThreeTexture() returns the THREE.Texture to bind (null => skip the
 *   element: Texture.EMPTY or a destroyed source). Call it every frame; do not cache it across frames.
 *   uvs: quad elements use texture.uvs (x0,y0 top-left; x1,y1 top-right; x2,y2 bottom-right;
 *   x3,y3 bottom-left), normalized, v = 0 at the top row (THREE textures are created with flipY=false).
 *   Untextured geometry (Graphics fills) uses Texture.WHITE.
 *   Context loss: three.js re-uploads textures by itself after 'webglcontextrestored'; the renderer must
 *   call BufferImageSource.prepareContextRestore() (src/gl-ui/sources.ts) in that handler so queued
 *   partial ranges cannot narrow the first upload into the new GL storage. GPU texture GC (pixi.js
 *   TextureGCSystem) is not part of core; sources keep their GPU copy until unload()/destroy().
 *
 * ─── Masks ───────────────────────────────────────────────────────────────────────────────────────
 *   Stencil only. Sequence for a masked container C with mask node M:
 *     pushMaskBegin(M, C) · add(...) for M's subtree · pushMaskEnd(M, C) · C's content ·
 *     popMaskBegin(M, C) · add(...) for M's subtree again · popMaskEnd(M, C)
 *   pixi.js StencilMaskPipe + GlStencilSystem semantics, with `level` (maskStackIndex) starting at 0 per
 *   render target and the stencil cleared to 0 with the frame. Break the batch at every hook.
 *     pushMaskBegin: stencilFunc(EQUAL, level, 0xff), stencilOp(KEEP, KEEP, INCR); level++; colorMask off
 *     pushMaskEnd:   stencilFunc(EQUAL, level, 0xff), stencilOp(KEEP, KEEP, KEEP);           colorMask on
 *     popMaskBegin:  colorMask off; if level != 0: stencilFunc(EQUAL, level, 0xff), stencilOp(KEEP, KEEP, DECR)
 *                    else clear stencil and disable the test; then level--
 *     popMaskEnd:    stencilFunc(EQUAL, level, 0xff), stencilOp(KEEP, KEEP, KEEP); colorMask on
 *   (MASK_ACTIVE also sets the stencil write mask to 0 in pixi.js' mode table; GL path uses the ops above.)
 *   Mask elements are drawn with blending 'none'. A mask node may serve several containers. If the mask
 *   node (or an ancestor) is invisible it adds no elements, so nothing passes the stencil test.
 *
 * ─── Drawable node contract (P2 Graphics, P3 Text) ───────────────────────────────────────────────
 *   - extend ViewContainer (core/ViewContainer.ts); set `this.renderPipeId` ('graphics' | 'text') in
 *     the constructor body after super();
 *   - implement updateBounds(): write local geometry bounds into this._bounds (Bounds). Text: the
 *     anchored text rectangle; Graphics: context bounds;
 *   - implement addRenderables(collector): refresh and add your element(s). Reuse element objects; do
 *     not allocate per frame. Set element.transform = this.groupTransform, element.renderable = this;
 *   - call this.onViewUpdate() whenever geometry/texture/style/anchor changes (invalidates bounds and
 *     the local-bounds caches of ancestors, bumps sceneState.version);
 *   - containsPoint(localPoint) is used by hit testing (P5) for nodes without hitArea; Graphics
 *     overrides it with geometry hit testing, Text keeps the bounds test;
 *   - pixi.js default labels: Sprite 'Sprite', Graphics 'Graphics'. Check the pixi.js constructor of
 *     your class for its default label and options destructuring and copy it;
 *   - class-field rule (ES2022 define semantics, also under Node type stripping): a field declared in a
 *     subclass is (re)initialized right after super() returns. Never declare a subclass field that the
 *     base constructor sets or that shadows a base accessor. Options consumed by your constructor must be
 *     destructured out before calling super(), as pixi.js does.
 *   - destroy(options): call super.destroy(options) first, then release your own resources
 *     (options.context for Graphics, options.style / texture for Text, as pixi.js).
 *
 * ─── Event system (P5) ───────────────────────────────────────────────────────────────────────────
 *   Container provides (FederatedEventTarget subset): eventMode (default from eventDefaults.eventMode),
 *   interactive, isInteractive(), interactiveChildren, hitArea, cursor, addEventListener,
 *   removeEventListener, dispatchEvent(e) (needs e.manager). Hit testing reads, like pixi.js
 *   EventBoundary: visible, renderable, measurable (false for mask nodes), worldTransform (as of the
 *   last updateRenderGroup), hitArea.contains(x, y), effects[i].containsPoint(point, hitTestFn) (mask
 *   pruning), containsPoint(localPoint) on ViewContainers, children, parent, _events (eventemitter3
 *   layout, see core/EventEmitter.ts) and removeListener(type, fn, undefined, true) for once listeners.
 */
import type { Container } from './Container.ts'
import type { Matrix } from './math.ts'
import type { Texture } from './Texture.ts'

/** Local quad corners (Sprite visualBounds / Text bounds). */
export interface QuadBounds { minX: number, minY: number, maxX: number, maxY: number }

interface BatchableElementBase {
  /** The node that submitted the element. */
  renderable: Container
  /** Sampled texture; Texture.WHITE for flat color. Skip if texture.source.getThreeTexture() is null. */
  texture: Texture
  /** node.groupTransform (relative to the stage). */
  transform: Matrix
  /** ABGR straight alpha (see header). */
  color: number
  /** 1 = snap vertices to device pixels after projection (ORed with the renderer-wide flag). */
  roundPixels: 0 | 1
}

/**
 * Four vertices from `bounds` in order (minX,minY) (maxX,minY) (maxX,maxY) (minX,maxY) with uvs
 * texture.uvs x0y0, x1y1, x2y2, x3y3; indices 0,1,2, 0,2,3. Used by Sprite and Text.
 */
export interface BatchableQuadElement extends BatchableElementBase {
  packAsQuad: true
  bounds: QuadBounds
}

/**
 * Indexed triangle list (Graphics). positions/uvs are interleaved x,y pairs in the node's LOCAL space
 * (transformed by `transform` at pack time, like pixi.js); the element uses vertices
 * [attributeOffset, attributeOffset + attributeSize) and indices [indexOffset, indexOffset + indexSize).
 * Index values refer to vertex numbers in `positions` (pixi.js Batcher rebases them by
 * `-attributeOffset + batchVertexStart`). Topology is always 'triangle-list'.
 */
export interface BatchableMeshElement extends BatchableElementBase {
  packAsQuad: false
  positions: Float32Array
  uvs: Float32Array
  indices: Uint16Array | Uint32Array
  attributeOffset: number
  attributeSize: number
  indexOffset: number
  indexSize: number
}

export type BatchableElement = BatchableQuadElement | BatchableMeshElement

/**
 * Implemented by the renderer (P4); driven by Container.collectRenderables(). Elements arrive in draw
 * order. Element objects are owned and reused by their nodes: consume or copy their data before the
 * next collect pass.
 */
export interface RenderCollector {
  add(element: BatchableElement): void
  /** Start writing `mask`'s elements into the stencil for `owner`. */
  pushMaskBegin(mask: Container, owner: Container): void
  /** Mask written; following elements are clipped by it. */
  pushMaskEnd(mask: Container, owner: Container): void
  /** Start removing `mask`'s elements from the stencil (same elements as at push). */
  popMaskBegin(mask: Container, owner: Container): void
  /** Mask removed; clipping returns to the enclosing level. */
  popMaskEnd(mask: Container, owner: Container): void
}
