import * as T from 'three'
import { assetUrl, onAssetRetry, reportAssetLoadFailure } from '../view/asset-url.ts'
import { signIconName } from './icons'

// One on-demand image for the map, placement preview and chooser. A card
// holds a reference from the request through its single render pass.
type Sign = {
  material:T.MeshBasicMaterial
  users:number
  waiting:Set<()=>void>
}
const plane = new T.PlaneGeometry(1,1)
const loader = new T.TextureLoader()
let shared:Sign|undefined

function load(sign:Sign) {
  const {material} = sign
  const map = loader.load(assetUrl('ui-icons/inn-sign.webp'),()=>{
    if (shared!==sign) return
    material.visible = true
    for (const ready of sign.waiting) ready()
    sign.waiting.clear()
  },undefined,()=>{
    if (shared!==sign) return
    // Keep mounted signs hidden. Retry with the other failed images or on the next mount,
    // without committing a blank card or polling from the frame loop.
    material.map?.dispose()
    material.map = null
    cancelRetry ??= onAssetRetry(retry)
    reportAssetLoadFailure()
  })
  map.colorSpace = T.SRGBColorSpace
  material.map = map
}

let cancelRetry: (() => void) | undefined
function retry() {
  cancelRetry?.()
  cancelRetry = undefined
  if (shared && !shared.material.map) load(shared)
}

function acquire() {
  const sign = shared ??= {
    material:new T.MeshBasicMaterial({
      visible:false, transparent:true, alphaTest:.08, depthWrite:false, toneMapped:false
    }),
    users:0, waiting:new Set<()=>void>()
  }
  if (!sign.material.map) load(sign)
  sign.users++
  return sign
}

function release(sign:Sign) {
  if (--sign.users) return
  shared = undefined
  cancelRetry?.()
  cancelRetry = undefined
  sign.material.map?.dispose()
  sign.material.dispose()
  plane.dispose()
}

export function mountInnSign(root:T.Group,x:number,y:number,z:number,size:number) {
  const sign = acquire()
  const face = new T.Mesh(plane,sign.material)
  // Assembly recognizes this name for both the atlas and close-up passes.
  face.name = signIconName
  face.position.set(x,y,z)
  face.scale.setScalar(size)
  root.add(face)
  let mounted = true
  return ()=>{
    if (!mounted) return
    mounted = false
    face.removeFromParent()
    release(sign)
  }
}

export function waitForInnSign(ready:()=>void) {
  const sign = acquire()
  if (sign.material.visible) ready()
  else sign.waiting.add(ready)
  let held = true
  return ()=>{
    if (!held) return
    held = false
    sign.waiting.delete(ready)
    release(sign)
  }
}
