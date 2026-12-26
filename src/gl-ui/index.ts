// gl-ui: the UI canvas library, a pixi.js 8.23 API subset drawn with three.js. Public entry for every UI module.
// Portions ported from pixi.js (MIT, Copyright (c) 2013-2023 Mathew Groves, Chad Engler), eventemitter3, earcut
// and colord; see file headers and THIRD_PARTY_LICENSES.md (emitted into dist by vite.config.js).

// ---- P1 core ----
export { EventEmitter } from './core/EventEmitter.ts'
export { Point, ObservablePoint, Matrix, Rectangle, DEG_TO_RAD, RAD_TO_DEG, PI_2 } from './core/math.ts'
export type { PointData, PointLike } from './core/math.ts'
export { Bounds } from './core/Bounds.ts'
export { Container, RenderGroup, StencilMask, eventDefaults, sceneState } from './core/Container.ts'
export type { ContainerOptions, DestroyOptions, EventMode } from './core/Container.ts'
export { ViewContainer } from './core/ViewContainer.ts'
export { Sprite } from './core/Sprite.ts'
export type { SpriteOptions } from './core/Sprite.ts'
export { Texture, TextureSource } from './core/Texture.ts'
export type { TextureOptions, TextureSourceOptions, ScaleMode, AlphaMode, AddressMode, UVs } from './core/Texture.ts'
export { updateRenderGroup } from './core/scene.ts'
export { bgr2rgb, multiplyColors, multiplyHexColors, packColorAlpha } from './core/color.ts'
export type {
  BatchableElement, BatchableMeshElement, BatchableQuadElement, QuadBounds, RenderCollector,
} from './core/types.ts'

// ---- P6 sources / assets ----
export { CanvasSource, ImageSource, BufferImageSource } from './sources.ts'
export { persistentContext2D } from './canvas-2d.ts'
export { Assets } from './assets.ts'

// ---- P2 vector (src/gl-ui/graphics/*) ----
export { Graphics, GraphicsContext, GraphicsPath, FillGradient } from './graphics/index.ts'
export type { GraphicsOptions, FillInput, StrokeInput } from './graphics/index.ts'

// ---- P3 text (src/gl-ui/text/*) ----
export {
  Text, TextStyle, CanvasTextMetrics, CanvasTextGenerator, CanvasTextSystem, canvasText, TextDOMAdapter,
} from './text/index.ts'
export type { TextOptions, TextStyleOptions } from './text/index.ts'

// ---- P5 events (src/gl-ui/events/*) ----
export {
  EventSystem, EventBoundary, EventsTicker, INTERACTION_PRIORITY,
  FederatedEvent, FederatedMouseEvent, FederatedPointerEvent, FederatedWheelEvent,
} from './events/index.ts'
export type {
  EventSystemFeatures, EventSystemOptions, EventSystemRenderer, CursorStyle, EventsTickerSource,
  PixiTouch, TrackingData, EventMapperFn,
} from './events/index.ts'

// ---- P4 renderer / application (src/gl-ui/render/*, src/gl-ui/app.ts) ----
export {
  Application, UPDATE_PRIORITY, RendererType, extensions, AccessibilitySystem, Ticker, TickerListener, Renderer,
} from './app.ts'
export type { ApplicationOptions, RendererOptions } from './app.ts'
export { BatchCollector } from './render/BatchCollector.ts'
export { SceneSource } from './render/SceneSource.ts'
export type { SceneSourceOptions } from './render/SceneSource.ts'
