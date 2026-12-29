import * as T from 'three'
import { Kit, release } from '../bricks'
import { cropBuilder } from './catalog'
import { preparePreviewFade } from './fade'
import type { CropFrame } from './cycle'

// Share immutable local poses between fields of the same variety. Render
// meshes remain per plot, so their fade, growth and picking are independent.
//
// Memory, estimated from the source and not measured: a part costs about
// 230 bytes as a Matrix4 with its colour, and 76 bytes baked (16 + 3 floats).
// A pose joins two transitions, in and out, and each bakes its parts once
// more: 230 + 76 + 2*76 = 458 bytes per part. With 300 to 600 parts in a
// field that is 140 to 275 kB per pose, so 35 to 70 MB if all 256 are in use.
// Only visited varieties, stages and detail levels are ever built.
const poseLimit = 256
const poses = new Map<string, Kit>()
function pose(id: number, stage: number, detail: boolean) {
  const key = id + '/' + stage + '/' + Number(detail)
  let k = poses.get(key)
  // Map keeps insertion order. Reinsert on use, so the first is the stalest.
  if (k) poses.delete(key)
  else {
    k = new Kit()
    if (stage !== -1) cropBuilder(id)(k,id,stage,detail)
    if (poses.size >= poseLimit) poses.delete(poses.keys().next().value!)
  }
  poses.set(key,k)
  return k
}

// All crop builders use local y=0 for the soil. Project the rotated
// unit primitives onto Y once per pose pair, never once per render.
function height(kit: Kit) {
  let top = 0
  for (const parts of kit.parts.values()) for (const {matrix} of parts) {
    const e = matrix.elements
    top = Math.max(top,e[13] + .5*(Math.abs(e[1])+Math.abs(e[5])+Math.abs(e[9])))
  }
  return top
}

// A branch present in both frames must stay opaque while the apples fade.
// Match whole parts in local space, independently of their insertion order.
type Layers = { fixed: Kit, outgoing: Kit, incoming: Kit, growth: number }
const pairs = new WeakMap<Kit, WeakMap<Kit, Layers>>()
function split(a: Kit, b: Kit): Layers {
  let row = pairs.get(a)
  if (!row) pairs.set(a,row = new WeakMap())
  const cached = row.get(b)
  if (cached) return cached
  const fixed = new Kit(), outgoing = new Kit(), incoming = new Kit()
  for (const shape of new Set([...a.parts.keys(), ...b.parts.keys()])) {
    const old = a.parts.get(shape) ?? [], next = b.parts.get(shape) ?? []
    const common = [], removed = [], added = []
    const ids = new Map<string,number[]>()
    const matched = new Set<number>()
    const key = (part: typeof old[number]) => part.color + ':' + part.matrix.elements.join(',')
    for (let i=0;i<next.length;i++) {
      const name = key(next[i])
      if (!ids.has(name)) ids.set(name,[])
      ids.get(name)!.push(i)
    }
    for (const part of old) {
      const i = ids.get(key(part))?.pop()
      if (i === undefined) removed.push(part)
      else { matched.add(i); common.push(part) }
    }
    next.forEach((part,i) => { if (!matched.has(i)) added.push(part) })
    if (common.length) fixed.parts.set(shape,common)
    if (removed.length) outgoing.parts.set(shape,removed)
    if (added.length) incoming.parts.set(shape,added)
  }
  // Only stretch new growth above the ground. Ripening on an existing
  // canopy must leave the fruit at its branch, even for a very tall tree.
  const previous = height(a), next = height(b)
  const growth = next > previous * 1.12 && height(fixed) < next * .8
    ? 1 - Math.max(.18, previous / next) : 0
  const layers = { fixed, outgoing, incoming, growth }
  row.set(b,layers)
  return layers
}

export function attachCrop(root: T.Group, id: number, surfaceY = .89) {
  const bed = new T.Group()
  bed.position.set(-1,surfaceY,0)
  bed.updateMatrix()
  bed.matrixAutoUpdate = false
  bed.userData.crop = true
  root.add(bed)
  let from: number, to: number, detailed: boolean
  let growth = 0
  const fading: { mesh: T.InstancedMesh, incoming: boolean, preview?: T.Material }[] = []

  function layer(group: T.Group, kit: Kit, incoming?: boolean) {
    // Poses and their split layers never change once built.
    const parts = kit.stamp()
    for (const obj of parts.children.slice()) {
      const mesh = obj as T.InstancedMesh
      group.add(mesh)
      // Read by Buffers, whose shader leans the plants in the wind.
      mesh.userData.cropSway = true
      if (incoming === undefined) continue
      mesh.userData.cropIncoming = incoming
      // The placement ghost renders directly, outside Production's buffers.
      let preview: T.Material | undefined
      if (root.parent) {
        preview = preparePreviewFade(mesh,false,incoming)
        if (incoming) mesh.renderOrder++
      }
      fading.push({mesh,incoming,preview})
    }
  }

  function show(frame: CropFrame, detail: boolean) {
    const changed = from !== frame.from || to !== frame.to || detailed !== detail
    if (changed) {
      from = frame.from
      to = frame.to
      detailed = detail
      if (bed.children.length) release(bed.children[0])
      fading.length = 0
      const group = new T.Group()
      bed.add(group)
      const a = pose(id,from,detail)
      if (from === to) layer(group,a)
      else {
        const layers = split(a,pose(id,to,detail))
        const {fixed,outgoing,incoming} = layers
        growth = from >= 0 && to > from ? layers.growth : 0
        layer(group,fixed)
        layer(group,outgoing,false)
        layer(group,incoming,true)
      }
    }
    for (const {mesh,incoming,preview} of fading) {
      const alpha = incoming ? frame.mix : 1-frame.mix
      mesh.userData.cropFade = alpha
      mesh.visible = alpha > 0
      if (incoming && growth && !mesh.userData.submerged) {
        // Scale around the bed, not individual brick centres. Updating the
        // world transform also wakes Buffers.update: the wind does not.
        const scale = 1 - growth*(1-alpha)
        if (mesh.scale.y !== scale) {
          mesh.scale.y = scale
          mesh.updateMatrixWorld()
        }
      }
      if (preview) preview.opacity = alpha
    }
    return changed
  }
  return {bed,show}
}
