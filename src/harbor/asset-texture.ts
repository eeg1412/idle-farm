import * as T from 'three'
import { assetUrl, onAssetRetry, reportAssetLoadFailure } from '../view/asset-url.ts'

// One texture for the lifetime of its users. A failed download is requested again into
// the same texture, so materials and instances that already hold it need no update.
export function loadTexture(path: string, ready?: (texture: T.Texture) => void): T.Texture {
  let disposed = false
  let cancelRetry: (() => void) | undefined
  const failed = () => {
    if (disposed) return
    cancelRetry = onAssetRetry(retry)
    reportAssetLoadFailure()
  }
  const retry = () => {
    cancelRetry?.()
    cancelRetry = undefined
    new T.ImageLoader().load(assetUrl(path), image => {
      if (disposed) return
      texture.image = image
      texture.needsUpdate = true
      ready?.(texture)
    }, undefined, failed)
  }
  const texture = new T.TextureLoader().load(assetUrl(path), loaded => {
    if (!disposed) ready?.(loaded)
  }, undefined, failed)
  texture.addEventListener('dispose', () => {
    disposed = true
    cancelRetry?.()
  })
  return texture
}

// Warms the browser cache only. A failure stays silent: loadTexture reports and retries it.
export function preloadImage(path: string): void {
  new T.ImageLoader().load(assetUrl(path))
}
