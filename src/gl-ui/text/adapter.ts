/*
 * Ported from pixi.js 8.23.0: lib/environment/adapter.mjs, lib/environment-browser/BrowserAdapter.mjs
 * (only the members text uses)
 * Copyright (c) 2013-2023 Mathew Groves, Chad Engler — MIT License
 *
 * Where gl-ui text gets its canvases. The default is the browser; tests install a deterministic fake
 * with `TextDOMAdapter.set(...)` (the same object can be given to pixi.js' DOMAdapter.set()).
 */

export interface TextAdapter {
  /** A canvas whose getContext('2d') returns a CanvasRenderingContext2D-like object. */
  createCanvas(width?: number, height?: number): any
  /** The CanvasRenderingContext2D constructor; its prototype is probed for letterSpacing support. */
  getCanvasRenderingContext2D(): any
}

export const BrowserTextAdapter: TextAdapter = {
  createCanvas: (width?: number, height?: number) => {
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    return canvas
  },
  getCanvasRenderingContext2D: () => CanvasRenderingContext2D,
}

let currentAdapter: TextAdapter = BrowserTextAdapter

export const TextDOMAdapter = {
  get(): TextAdapter {
    return currentAdapter
  },
  set(adapter: TextAdapter) {
    currentAdapter = adapter
  },
}
