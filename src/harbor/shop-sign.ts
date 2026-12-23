import * as T from 'three'
import { shopDefinitions, type ShopKind } from '../game/shop-catalog.ts'
import { assetUrl, reportAssetLoadFailure } from '../view/asset-url.ts'
import { signIconName } from './icons'

// One on-demand texture & material per shop kind, shared across map instances,
// placement previews and build cards. Ref-counted geometry avoids stale disposal.
type Sign = {
  kind: ShopKind
  material: T.MeshBasicMaterial
  users: number
  waiting: Set<() => void>
}

const loader = new T.TextureLoader()
const signs = new Map<ShopKind, Sign>()
let plane: T.PlaneGeometry | undefined
let totalUsers = 0
let onlineListening = false

function acquirePlane() {
  return plane ??= new T.PlaneGeometry(1, 1)
}

function load(sign: Sign) {
  const { kind, material } = sign
  const url = assetUrl(`ui-icons/${shopDefinitions[kind].icon}.webp`)
  const map = loader.load(url, () => {
    if (signs.get(kind) !== sign) return
    material.visible = true
    for (const ready of sign.waiting) ready()
    sign.waiting.clear()
  }, undefined, () => {
    if (signs.get(kind) !== sign) return
    // Keep mounted signs hidden until retry succeeds, without polling in the frame loop.
    material.map?.dispose()
    material.map = null
    if (!onlineListening) {
      onlineListening = true
      globalThis.addEventListener?.('online', retry, { once: true })
    }
    reportAssetLoadFailure()
  })
  map.colorSpace = T.SRGBColorSpace
  material.map = map
}

function retry() {
  onlineListening = false
  for (const sign of signs.values()) {
    if (!sign.material.map) load(sign)
  }
}

function acquire(kind: ShopKind) {
  let sign = signs.get(kind)
  if (!sign) {
    sign = {
      kind,
      material: new T.MeshBasicMaterial({
        visible: false,
        transparent: true,
        alphaTest: 0.08,
        depthWrite: false,
        toneMapped: false,
      }),
      users: 0,
      waiting: new Set<() => void>(),
    }
    signs.set(kind, sign)
  }
  if (!sign.material.map) load(sign)
  sign.users++
  totalUsers++
  return sign
}

function release(sign: Sign) {
  sign.users--
  totalUsers--
  if (sign.users <= 0) {
    signs.delete(sign.kind)
    sign.waiting.clear()
    sign.material.map?.dispose()
    sign.material.dispose()
  }
  if (totalUsers <= 0) {
    totalUsers = 0
    if (onlineListening) {
      onlineListening = false
      globalThis.removeEventListener?.('online', retry)
    }
    plane?.dispose()
    plane = undefined
  }
}

export function mountShopSign(
  root: T.Group,
  shopKind: ShopKind,
  x: number,
  y: number,
  z: number,
  size: number,
) {
  const sign = acquire(shopKind)
  const face = new T.Mesh(acquirePlane(), sign.material)
  // Assembly recognizes this name for both the atlas and close-up passes.
  face.name = signIconName
  face.position.set(x, y, z)
  face.scale.setScalar(size)
  root.add(face)
  let mounted = true
  return () => {
    if (!mounted) return
    mounted = false
    face.removeFromParent()
    release(sign)
  }
}

export function waitForShopSign(kind: ShopKind, ready: () => void) {
  const sign = acquire(kind)
  if (sign.material.visible) ready()
  else sign.waiting.add(ready)
  let held = true
  return () => {
    if (!held) return
    held = false
    sign.waiting.delete(ready)
    release(sign)
  }
}
