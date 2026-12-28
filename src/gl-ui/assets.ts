/*
 * Subset of pixi.js 8.23.0 Assets, ported from:
 *   lib/assets/Assets.mjs (load / unload / get), lib/assets/loader/Loader.mjs (promise cache, failure),
 *   lib/assets/loader/parsers/textures/loadTextures.mjs (fetch + createImageBitmap, premultiply options),
 *   lib/assets/loader/parsers/textures/utils/createTexture.mjs, lib/utils/network/getResolutionOfUrl.mjs
 * Copyright (c) 2013-2023 Mathew Groves, Chad Engler — MIT License
 *
 * Supported: Assets.load(url | { src, alias?, data? }) -> Promise<Texture>, Assets.get(url),
 * Assets.unload(url), Assets.init() (no-op). Every URL is loaded as an image texture (no other parsers,
 * bundles, manifests or format detection). Requests run on the main thread (pixi.js uses a worker when
 * available); the decode options are identical:
 *   data.alphaMode === 'premultiplied-alpha' ? createImageBitmap(blob, { premultiplyAlpha: 'none' })
 *                                            : createImageBitmap(blob)
 * and the ImageSource is created with alphaMode 'premultiply-alpha-on-upload', resolution from
 * `@<n>x` in the URL, then `...data` (scaleMode, autoGenerateMipmaps, ...).
 *
 * Cache semantics:
 *   - one request per URL while loading or loaded; Assets.load returns the same Texture;
 *   - a failed request is forgotten (the next load retries) and rejects with
 *     `[Loader.load] Failed to load <url>.\n<error>`;
 *   - Assets.unload(url) drops the URL from the cache at once, waits for an in-flight request, then
 *     destroys the texture and its source (GPU copy disposed). A load of the same URL issued while that
 *     unload is pending waits for it to finish and then starts a fresh request (pixi.js would hand back
 *     the texture being destroyed);
 *   - Assets.abandon(url) (not in pixi.js) gives up on a request still in flight: the next load starts a fresh
 *     one at once, and the abandoned texture is destroyed when it arrives after all;
 *   - destroying an Assets texture or its source directly also drops it from the cache (pixi.js warns).
 */
import { Texture } from './core/Texture.ts'
import { ImageSource } from './sources.ts'

const RETINA_PREFIX = /@([0-9\.]+)x/

export function getResolutionOfUrl(url: string, defaultValue = 1): number {
  const resolution = RETINA_PREFIX.exec(url)
  if (resolution) return parseFloat(resolution[1])
  return defaultValue
}

export interface UnresolvedAsset {
  src: string
  alias?: string | string[]
  data?: Record<string, any>
}

interface Entry {
  promise: Promise<Texture>
  texture: Texture | null
}

/** Fetch + decode exactly as pixi.js loadImageBitmap. Replaceable for tests. */
export async function loadImageBitmap(url: string, asset?: UnresolvedAsset): Promise<ImageBitmap> {
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`[loadImageBitmap] Failed to fetch ${url}: ${response.status} ${response.statusText}`)
  }
  const imageBlob = await response.blob()
  return asset?.data?.alphaMode === 'premultiplied-alpha'
    ? createImageBitmap(imageBlob, { premultiplyAlpha: 'none' })
    : createImageBitmap(imageBlob)
}

class AssetsClass {
  /** url -> in-flight or loaded entry. */
  private readonly entries = new Map<string, Entry>()
  /** url -> pending unload (resolved once the texture is destroyed). */
  private readonly unloading = new Map<string, Promise<void>>()
  /** Overridable decode step (tests replace it); defaults to fetch + createImageBitmap. */
  loadImageBitmap: (url: string, asset?: UnresolvedAsset) => Promise<any> = loadImageBitmap

  async init(_options?: any): Promise<void> {}

  load(input: string | UnresolvedAsset): Promise<Texture> {
    const asset: UnresolvedAsset = typeof input === 'string' ? { src: input } : input
    const url = asset.src
    const existing = this.entries.get(url)
    if (existing) return existing.promise
    const entry: Entry = { promise: null, texture: null }
    entry.promise = this.request(url, asset, entry)
    this.entries.set(url, entry)
    return entry.promise
  }

  private async request(url: string, asset: UnresolvedAsset, entry: Entry): Promise<Texture> {
    const pendingUnload = this.unloading.get(url)
    if (pendingUnload) await pendingUnload.catch(() => {})
    let texture: Texture
    try {
      const bitmap = await this.loadImageBitmap(url, asset)
      const source = new ImageSource({
        resource: bitmap,
        alphaMode: 'premultiply-alpha-on-upload',
        resolution: asset.data?.resolution || getResolutionOfUrl(url),
        ...asset.data,
      })
      source.label = url
      texture = new Texture({ source, label: url })
    } catch (error) {
      if (this.entries.get(url) === entry) this.entries.delete(url)
      const wrapped = new Error(`[Loader.load] Failed to load ${url}.\n${error}`)
      if (error instanceof Error && error.stack) wrapped.stack = error.stack
      throw wrapped
    }
    entry.texture = texture
    const forget = () => {
      if (this.entries.get(url) === entry) this.entries.delete(url)
    }
    texture.source.once('destroy', () => {
      if (this.entries.get(url) === entry) {
        console.warn('[Assets] A TextureSource managed by Assets was destroyed instead of unloaded! Use Assets.unload() instead of destroying the TextureSource.')
        forget()
      }
    })
    texture.once('destroy', () => {
      if (texture.source && !texture.source.destroyed && this.entries.get(url) === entry) {
        console.warn('[Assets] A Texture managed by Assets was destroyed instead of unloaded! Use Assets.unload() instead of destroying the Texture.')
        forget()
      }
    })
    return texture
  }

  /** The loaded texture for `url`, or undefined while loading / after unload / never loaded. */
  get(url: string): Texture | undefined {
    const texture = this.entries.get(url)?.texture
    return texture && !texture.destroyed ? texture : undefined
  }

  unload(input: string | UnresolvedAsset | (string | UnresolvedAsset)[]): Promise<void> {
    if (Array.isArray(input)) return Promise.all(input.map((item) => this.unload(item))).then(() => {})
    const url = typeof input === 'string' ? input : input.src
    const entry = this.entries.get(url)
    if (!entry) return this.unloading.get(url) ?? Promise.resolve()
    this.entries.delete(url)
    const previous = this.unloading.get(url)
    const unloading = (async () => {
      if (previous) await previous.catch(() => {})
      // Like pixi.js Loader.unload: a request that fails while being unloaded rejects the unload.
      const texture = await entry.promise
      texture.destroy(true)
    })().finally(() => {
      if (this.unloading.get(url) === unloading) this.unloading.delete(url)
    })
    this.unloading.set(url, unloading)
    return unloading
  }

  /** Drops an unfinished request without waiting for it. Returns false when there is none. */
  abandon(url: string): boolean {
    const entry = this.entries.get(url)
    if (!entry || entry.texture) return false
    this.entries.delete(url)
    entry.promise.then((texture) => texture.destroy(true), () => {})
    return true
  }

  /** Loaded images and their estimated decoded size, for diagnostics. */
  stats(): { count: number, decodedMB: number } {
    let count = 0
    let pixels = 0
    for (const { texture } of this.entries.values()) {
      if (!texture || texture.destroyed || !texture.source) continue
      count += 1
      pixels += texture.source.pixelWidth * texture.source.pixelHeight
    }
    return { count, decodedMB: Math.round(pixels * 4 / 1048576) }
  }

  /** Clears the cache without destroying textures (tests). */
  reset() {
    this.entries.clear()
    this.unloading.clear()
  }
}

export const Assets = new AssetsClass()
export type { AssetsClass }
