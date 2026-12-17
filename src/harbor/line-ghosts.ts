import * as T from 'three'
import { Buffers } from './batches'
import { idleLineBody } from './lines'
import { boardOffset } from './plot-grid'

type Plot = { x: number, z: number }
type Ghost = Plot & { kind: string, turn: number }
type Site = { p: Ghost, pose: T.Matrix4 }
const key = (p: Plot) => p.x + ',' + p.z
const empty: readonly Ghost[] = []

// One local model per visible kind. Both the batch and picking use its
// unmodified instance colours, with the same rigid transform for each site.
export class LineGhosts {
  private records: readonly Ghost[] = empty
  private sites = new Map<string, Site>()
  private templates = new Map<string, ReturnType<typeof idleLineBody>>()
  private visible: Site[] = []
  private batches = new Buffers(false)
  readonly root = this.batches.root
  private materials = new Map<T.Material, T.Material>()
  private depth = new T.MeshBasicMaterial({ transparent: true, colorWrite: false, depthWrite: true })
  private masks = new WeakMap<T.InstancedMesh, T.InstancedMesh>()

  index(records?: readonly Ghost[] | null) {
    records ??= empty
    if (records === this.records && records.length === this.sites.size) return false
    this.records = records
    if (records.length === this.sites.size && records.every(p => {
      const old = this.at(p)
      return old?.kind === p.kind && old.turn === p.turn
    })) return false
    this.visible.length = 0
    this.sites.clear()
    for (const p of records) {
      const pose = new T.Matrix4().makeRotationY(p.turn * Math.PI / 2)
      pose.setPosition(p.x + boardOffset, 0, p.z + boardOffset)
      this.sites.set(key(p), { p: { ...p }, pose })
    }
    return true
  }

  at(plot: Plot) { return this.sites.get(key(plot))?.p }
  cover(occupied: Set<string>) {
    for (const id of this.sites.keys()) occupied.add(id)
  }

  private template(kind: string) {
    const cached = this.templates.get(kind)
    if (cached) return cached
    const model = idleLineBody(kind)
    model.root.updateMatrixWorld(true)
    model.root.traverse(node => {
      if (!(node instanceof T.InstancedMesh)) return
      if (node.name === 'line-sign-lamp') {
        node.visible = false
        return
      }
      const source = node.material as T.Material
      let material = this.materials.get(source)
      if (!material) {
        // Cloning drops the sign illumination and moving water shader hooks.
        // Never alter shared brick materials used by the real lines.
        material = source.clone()
        material.transparent = true
        material.opacity = .35
        material.depthWrite = false
        this.materials.set(source, material)
      }
      node.castShadow = false
      node.renderOrder = 0
      node.material = material
    })
    this.templates.set(kind, model)
    return model
  }

  // Draw just the nearest surface at 35%, even where a dozen bricks overlap.
  // Both draws share the same instance buffer, including after it grows.
  private mask(mesh: T.InstancedMesh) {
    let mask = this.masks.get(mesh)
    if (!mask) {
      const pass = new T.InstancedMesh(mesh.geometry, this.depth, 0)
      pass.instanceMatrix = mesh.instanceMatrix
      pass.frustumCulled = false
      pass.renderOrder = -1
      this.root.add(pass)
      mesh.addEventListener('dispose', () => { pass.removeFromParent(); pass.dispose() })
      this.masks.set(mesh, pass)
      mask = pass
    }
    mask.count = mesh.count
    mask.visible = mesh.visible
  }

  gather(edit: Plot | null, level: number, cx: number, cz: number, angle: number, elevation: number, view: T.OrthographicCamera) {
    if (!this.sites.size && !this.templates.size) return
    const cs = Math.cos(angle), sn = Math.sin(angle), up = Math.sin(elevation)
    const used = new Set<string>()
    this.visible.length = 0
    this.batches.begin()
    for (const site of this.sites.values()) {
      const { p, pose } = site
      if (edit && p.x === edit.x && p.z === edit.z) continue
      const dx = p.x + boardOffset - cx, dz = p.z + boardOffset - cz
      if (Math.abs(dx * cs - dz * sn) > view.right + 8 ||
          Math.abs((dx * sn + dz * cs) * up - 2) > view.top + 10) continue
      this.visible.push(site)
      used.add(p.kind)
      this.template(p.kind).root.traverseVisible(node => {
        if (node instanceof T.InstancedMesh)
          this.batches.add(node, level === 2 && node.count > 30 ? 1 : level, undefined, pose)
      })
    }
    for (const [kind, model] of this.templates) if (!used.has(kind)) {
      model.dispose()
      this.templates.delete(kind)
    }
    if (!used.size) {
      if (!this.materials.size) return
      this.batches.release()
      for (const material of this.materials.values()) material.dispose()
      this.materials.clear()
      this.depth.dispose()
      return
    }
    this.batches.finish()
    for (const run of this.batches.runs.values()) this.mask(run.mesh)
  }

  pick(ray: T.Ray, nearest: number) {
    if (!this.visible.length) return
    const local = new T.Raycaster(), inverse = new T.Matrix4(), center = new T.Vector3()
    let found: Ghost | undefined
    for (const { p, pose } of this.visible) {
      center.set(p.x + boardOffset, 3, p.z + boardOffset)
      if (ray.distanceSqToPoint(center) > 8 * 8) continue
      local.ray.copy(ray).applyMatrix4(inverse.copy(pose).invert())
      const root = this.templates.get(p.kind)!.root
      const hit = local.intersectObject(root, true).find(h => h.object.visible)
      if (hit && hit.distance < nearest) {
        found = p
        nearest = hit.distance
      }
    }
    return found
  }
}
