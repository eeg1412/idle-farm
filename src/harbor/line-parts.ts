import * as T from 'three'
import { Kit, release } from './bricks'
import { preparePreviewFade } from './crops/fade'
import { signIconName } from './icons'
import { boardWidth, boardEdge as edge } from './plot-grid'
import { loadTexture } from './asset-texture'

export const cream = 0xfff3d5, ink = 0x273047, wood = 0xb76736, oak = 0xe89f50
export const red = 0xe34032, gold = 0xffc434, mint = 0x37b7a4, leaf = 0x559e40
export const tau = Math.PI * 2
export const smooth = T.MathUtils.smoothstep

// A product can appear on a sign and on the moving belt or cart at once.
// Share the texture, but keep the fixed face independent of sprite fades.
type Graphic = { map: T.Texture, sprite?: T.SpriteMaterial, sign?: T.MeshBasicMaterial, users: number }
const graphics = new Map<string, Graphic>()
const plane = new T.PlaneGeometry(1, 1)
function acquire(path: string) {
  let entry = graphics.get(path)
  if (!entry) {
    const map = loadTexture(path)
    map.colorSpace = T.SRGBColorSpace
    entry = { map, users: 0 }
    graphics.set(path, entry)
  }
  entry.users++
  return entry
}
const productPath = (id: string) => 'wiki/icons/' + id + '.webp'
const iconOptions = { alphaTest: .08, transparent: true, depthWrite: false, toneMapped: false }

export type LineFacility = {
  recipe?: string | null
  batch?: { id: string, start: number, end: number, amount: string, inputs?: Record<string,string> } | null
  mining?: { id: string, startedAt: number } | null
}
type Motion = (t: number, p: number, running: boolean, clock: number, facility?: LineFacility) => void
export class Line {
  readonly root = new T.Group()
  readonly base = new Kit()
  readonly actions: Motion[] = []
  readonly onReset: Array<() => void> = []
  private readonly images: string[] = []
  private readonly icons: {sprite:T.Sprite, shared:T.SpriteMaterial}[] = []
  readonly id: string | null
  constructor(id: string | null) {
    this.id = id
  }

  part(k: Kit, x: number, y: number, z: number, parent: T.Group = this.root) {
    const group = k.build()
    group.userData.motion=true
    group.position.set(x, y, z)
    parent.add(group)
    return group
  }

  icon(id: string, x: number, y: number, z: number, size: number, parent: T.Group = this.root) {
    const path = productPath(id)
    const entry = acquire(path)
    this.images.push(path)
    const shared = entry.sprite ??= new T.SpriteMaterial({ map: entry.map, ...iconOptions })
    const sprite = new T.Sprite(shared)
    this.icons.push({sprite, shared})
    sprite.center.set(.5, .11)
    sprite.position.set(x, y, z)
    sprite.scale.setScalar(size)
    parent.add(sprite)
    return sprite
  }

  signIcon(x: number, y: number, z: number, size: number, tilt: number) {
    if (!this.id) return
    const path = this.id.startsWith('L') ? 'ui-icons/livestock-' + this.id + '.webp' : productPath(this.id)
    const entry = acquire(path)
    this.images.push(path)
    const material = entry.sign ??= new T.MeshBasicMaterial({ map: entry.map, ...iconOptions })
    const face = new T.Mesh(plane, material)
    face.name = signIconName
    face.position.set(x, y, z)
    face.rotation.x = tilt
    face.scale.setScalar(size)
    this.root.add(face)
  }

  // Register before Assembly gathers the rig. A placement ghost renders
  // directly and needs its own material instead of the batch attribute.
  fade(group: T.Group) {
    const parts: T.InstancedMesh[] = []
    group.traverse(mesh => {
      if (!(mesh instanceof T.InstancedMesh)) return
      mesh.userData.motionFade = 1
      parts.push(mesh)
    })
    let standalone = false
    return (alpha: number) => {
      if (this.root.parent && !standalone) {
        standalone = true
        for (const mesh of parts) preparePreviewFade(mesh,true)
      }
      for (const mesh of parts) {
        mesh.userData.motionFade = alpha
        mesh.visible = alpha > 0
        if (standalone) (mesh.material as T.Material).opacity = alpha
      }
    }
  }

  finish() {
    const { root, actions, icons, onReset } = this
    root.add(this.base.build())
    this.base.parts.clear()
    let closed = false
    let clock = 0, last: number | undefined, wasRunning = false
    const tick = (seconds: number, progress: number, running: boolean, gameClock = 0, facility?: LineFacility) => {
      if (closed || !Number.isFinite(seconds)) return
      const active = !!this.id && running
      if (active && wasRunning && last !== undefined) clock += Math.max(0, seconds - last)
      last = seconds
      wasRunning = active
      const p = T.MathUtils.clamp(progress || 0, 0, 1)
      for (const action of actions) action(clock, p, active, gameClock, facility)
      // A direct placement preview and close-up badges use SpriteMaterial.
      // Allocate a private copy only when an icon actually starts fading.
      for (const {sprite,shared} of icons) {
        const alpha = sprite.userData.opacity ?? 1
        if (sprite.material.opacity === alpha) continue
        if (sprite.material === shared) sprite.material = shared.clone()
        sprite.material.opacity = alpha
      }
    }
    const dispose = () => {
      if (closed) return
      closed = true
      release(root)
      for (const {sprite,shared} of icons) {
        if (sprite.material !== shared) sprite.material.dispose()
      }
      for (const path of this.images) {
        const entry = graphics.get(path)!
        if (--entry.users === 0) {
          entry.map.dispose()
          entry.sprite?.dispose()
          entry.sign?.dispose()
          graphics.delete(path)
        }
      }
      actions.length = icons.length = onReset.length = this.images.length = 0
      root.clear()
    }
    tick(0, 0, false)
    const phase=()=>({clock,last,wasRunning})
    function reset(saved?:ReturnType<typeof phase>){
      clock=saved?.clock??0
      last=saved?.last
      wasRunning=saved?.wasRunning??false
      for (const clear of onReset) clear()
      root.visible=true
    }
    return { root, tick, dispose, reset, phase }
  }
}

// Studs on exposed margins only. A shallow lower rim separates fields from the map.
export function ground(k: Kit, color: number, rim: number, occupied?: (x:number,z:number)=>boolean) {
  k.tile(0, 0, 0, boardWidth, boardWidth, rim, .18)
  k.tile(0, .18, 0, boardWidth, boardWidth, color, .22)
  // The last column carries the signal rail, including both corners.
  for (let z=-edge;z<=edge;z++) for (let x=-edge;x<edge;x++) {
    if (Math.abs(z)!==edge && x!==-edge) continue
    if (!occupied?.(x,z)) k.stud(x,.39,z,color,true)
  }
}

// Disk whose axis points along +Z.
export function wheel(k: Kit, x: number, y: number, z: number, r: number, d: number, c: number) {
  k.cyl(x, y - d / 2, z, r, d, c, r, 0, Math.PI / 2)
}

export type Point = [x: number, y: number, z: number]

// A square bar between two points, long enough to overlap the next segment.
export function limb(k: Kit, a: Point, b: Point, width: number, color: number) {
  const [dx,dy,dz] = [b[0]-a[0],b[1]-a[1],b[2]-a[2]]
  const length = Math.hypot(dx,dy,dz), height = length+Math.min(.1,width)
  k.box((a[0]+b[0])/2,(a[1]+b[1]-height)/2,(a[2]+b[2])/2,width,height,width,color,
    -Math.asin(dx/length),Math.atan2(dz,dy))
}
