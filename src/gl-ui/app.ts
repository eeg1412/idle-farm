/*
 * Ported from pixi.js 8.23.0:
 *   lib/app/Application.mjs, lib/app/TickerPlugin.mjs, lib/app/ResizePlugin.mjs,
 *   lib/extensions/Extensions.mjs (only the add/remove surface, as no-ops),
 *   lib/accessibility/AccessibilitySystem.mjs (name only)
 * Copyright (c) 2013-2023 Mathew Groves, Chad Engler — MIT License
 *
 * Application.init(options) order, as pixi.js (renderer systems first, then the Resize and Ticker
 * plugins):
 *   1. EventsTicker.systemTicker = Ticker.system (also set when this module loads);
 *   2. renderer.init(options): canvas source (size, resolution, autoDensity CSS size), WebGL2 context
 *      through THREE.WebGLRenderer, batch renderer, EventSystem object, canvasText.resolution;
 *   3. renderer.events.init({ eventMode, eventFeatures }): DOM listeners are registered here, before
 *      init() resolves and therefore before any listener the caller adds afterwards;
 *   4. ResizePlugin (resizeTo), TickerPlugin: `ticker.add(this.render, this, UPDATE_PRIORITY.LOW)` with
 *      the method the instance has at that moment (pixi.js semantics: `app.ticker.remove(app.render,
 *      app)` removes it; reassigning app.render afterwards does not change the registered listener);
 *      autoStart (default true) starts the ticker.
 */
import { Container } from './core/Container.ts'
import type { DestroyOptions } from './core/Container.ts'
import type { Rectangle } from './core/math.ts'
import { EventsTicker } from './events/EventTicker.ts'
import type { EventMode } from './core/Container.ts'
import type { EventSystemFeatures } from './events/EventSystem.ts'
import { Renderer, RendererType } from './render/Renderer.ts'
import type { RendererOptions } from './render/Renderer.ts'
import { Ticker, TickerListener, UPDATE_PRIORITY } from './render/Ticker.ts'

export { Renderer, RendererType, Ticker, TickerListener, UPDATE_PRIORITY }
export type { RendererOptions }

EventsTicker.systemTicker = Ticker.system

export interface ApplicationOptions extends RendererOptions {
  /** Only 'webgl' exists in gl-ui; any value selects it. */
  preference?: string | string[]
  autoStart?: boolean
  sharedTicker?: boolean
  resizeTo?: Window | HTMLElement | null
  eventMode?: EventMode
  eventFeatures?: Partial<EventSystemFeatures>
}

export class Application {
  stage: Container
  renderer: Renderer
  _ticker: Ticker | null = null
  _resizeTo: Window | HTMLElement | null = null
  _resizeId: number | null = null

  constructor(...args: any[]) {
    this.stage = new Container()
    if (args[0] !== undefined) {
      console.warn('[gl-ui] Application constructor options are deprecated, please use Application.init() instead.')
    }
    this.queueResize = this.queueResize.bind(this)
  }

  async init(options: ApplicationOptions = {}) {
    options = { ...options }
    this.stage ||= new Container()
    EventsTicker.systemTicker = Ticker.system
    const renderer = new Renderer()
    renderer.init(options)
    this.renderer = renderer
    renderer.events.init({ eventMode: options.eventMode, eventFeatures: options.eventFeatures })
    // ResizePlugin.init
    this._resizeId = null
    this._resizeTo = null
    this.resizeTo = options.resizeTo || null
    // TickerPlugin.init
    const tickerOptions = { autoStart: true, sharedTicker: false, ...options }
    this._ticker = null
    this.ticker = tickerOptions.sharedTicker ? Ticker.shared : new Ticker()
    if (tickerOptions.autoStart) this.start()
  }

  /** Renders the stage to the screen (registered on the ticker at LOW priority by init). */
  render() {
    this.renderer.render({ container: this.stage })
  }

  get canvas(): HTMLCanvasElement { return this.renderer.canvas }
  /** @deprecated pixi.js v8: use canvas. */
  get view(): HTMLCanvasElement { return this.renderer.canvas }
  get screen(): Rectangle { return this.renderer.screen }

  // ---------------------------------------------------------------- TickerPlugin

  get ticker(): Ticker | null { return this._ticker }
  set ticker(ticker: Ticker | null) {
    if (this._ticker) this._ticker.remove(this.render, this)
    this._ticker = ticker
    if (ticker) ticker.add(this.render, this, UPDATE_PRIORITY.LOW)
  }

  start() { this._ticker.start() }
  stop() { this._ticker.stop() }

  // ---------------------------------------------------------------- ResizePlugin

  get resizeTo(): Window | HTMLElement | null { return this._resizeTo }
  set resizeTo(dom: Window | HTMLElement | null) {
    globalThis.removeEventListener('resize', this.queueResize)
    this._resizeTo = dom
    if (dom) {
      globalThis.addEventListener('resize', this.queueResize)
      this.resize()
    }
  }

  queueResize() {
    if (!this._resizeTo) return
    this._cancelResize()
    this._resizeId = requestAnimationFrame(() => this.resize())
  }

  _cancelResize() {
    if (this._resizeId) {
      cancelAnimationFrame(this._resizeId)
      this._resizeId = null
    }
  }

  resize() {
    if (!this._resizeTo) return
    this._cancelResize()
    let width: number
    let height: number
    if (this._resizeTo === globalThis.window) {
      width = globalThis.innerWidth
      height = globalThis.innerHeight
    } else {
      const { clientWidth, clientHeight } = this._resizeTo as HTMLElement
      width = clientWidth
      height = clientHeight
    }
    this.renderer.resize(width, height)
    this.render()
  }

  // ---------------------------------------------------------------- teardown

  destroy(rendererDestroyOptions: boolean | { removeView?: boolean } = false, options: boolean | DestroyOptions = false) {
    // Plugins in reverse order: TickerPlugin, then ResizePlugin.
    if (this._ticker) {
      const oldTicker = this._ticker
      this.ticker = null
      oldTicker.destroy()
    }
    globalThis.removeEventListener('resize', this.queueResize)
    this._cancelResize()
    this._resizeTo = null
    this.stage.destroy(options)
    this.stage = null
    this.renderer.destroy(rendererDestroyOptions)
    this.renderer = null
  }
}

/** pixi.js `extensions`: gl-ui has no extension registry; add/remove are accepted and ignored. */
export const extensions = {
  add(..._extensions: any[]) { return extensions },
  remove(..._extensions: any[]) { return extensions },
  handle(..._args: any[]) { return extensions },
  handleByMap(..._args: any[]) { return extensions },
  handleByNamedList(..._args: any[]) { return extensions },
  handleByList(..._args: any[]) { return extensions },
  mixin(..._args: any[]) {},
}

/** Placeholder for pixi.js AccessibilitySystem (gl-ui has no accessibility overlay to remove). */
export class AccessibilitySystem {
  static extension = { type: ['WebGLSystem', 'WebGPUSystem'], name: 'accessibility' }
}
