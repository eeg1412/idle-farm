import * as T from 'three'
import { CanvasSource, Texture } from '../../gl-ui/index.ts'
import { Kit, release } from '../bricks'
import { skylight } from '../daylight'
import { waterUniforms } from '../water'
import { furniturePart1 } from './furniture-part1'
import { furniturePart2 } from './furniture-part2'
import { furniturePart3, type FurnitureBuilder, type FurniturePart, type PartOptions } from './furniture-part3'
import { furnitureLighting } from './furniture-lighting'
import { doorById, floorById, furnitureById, wallById } from '../../game/house-catalog.ts'
import { getSurfacePattern, type SurfacePattern } from './surface-patterns'
import { fadeClone } from './materials'
import { createTvScreen, softDot, TV_SCREENS } from './tv-screen'

export type { FurnitureBuilder, FurniturePart, PartOptions }

export const furnitureBuilders: Readonly<Record<string, FurnitureBuilder>> = Object.freeze({
  ...furniturePart1,
  ...furniturePart2,
  ...furniturePart3,
  ...furnitureLighting,
})

const LAMP_EMISSIVE_COLOR = 0xffd27d
const LAMP_EMISSIVE_MAX = 1.55

function catalogLampColor(id: string): number | undefined {
  if (!Object.hasOwn(furnitureById, id)) return undefined
  const def = furnitureById[id] as { light?: { color?: number } } | undefined
  const color = def?.light?.color
  return typeof color === 'number' && Number.isFinite(color) ? color : undefined
}

export type PartPose = {
  /** Offset from the resting place. */
  x?: number
  y?: number
  z?: number
  /** Rotation about the pivot, in YXZ order. */
  rx?: number
  ry?: number
  rz?: number
  /** Uniform scale about the pivot; 0 hides the part. */
  scale?: number
}

export type FurniturePlay = {
  /** Pose a part relative to rest. Throws for an unregistered name. */
  movePart(name: string, pose: PartPose): void
  /** Multiply a part's colours; 1 restores them. */
  tintPart(name: string, factor: number): void
  /** Shade glow only: max(current power, floor) × factor. Room light is unaffected. */
  pulseLamp(factor: number, floor?: number): void
  /**
   * Fades parts that go together, 1 being solid. Pass the same array every time: it identifies the group.
   * A part may belong to one faded group at a time.
   */
  fadeParts(names: readonly string[], opacity: number): void
  /**
   * False takes every part that is not parked out of the shadow maps and shows the soft shadows.
   * The caller redraws the shadow maps.
   */
  castParts(cast: boolean): void
  /** Television picture: power 0–1, program 0–5. Throws for furniture without a screen. */
  showScreen(power: number, program: number, timeSec: number): void
  /** Put every part, colour, shade and shadow back to rest and switch the screen off. */
  reset(): void
}

type PartInstance = { mesh: T.InstancedMesh; index: number; matrix: T.Matrix4; color: T.Color }
// See-through stand-ins for a group of parts, drawn while the parts are hidden in the shared meshes.
type Veil = {
  parts: MovablePart[]
  meshes: { mesh: T.InstancedMesh; body: T.InstancedMesh; source: T.Material | T.Material[] | null }[]
  slots: Map<MovablePart, { mesh: T.InstancedMesh; index: number }[]>
  opacity: number
}
type MovablePart = {
  kit: Kit
  pivot: T.Vector3
  options: PartOptions
  instances: PartInstance[]
  // Current pose, for the soft shadow.
  offset: T.Vector3
  scale: number
  pose: T.Matrix4
  veil: Veil | null
  moved: boolean
  tinted: boolean
}

// How far a part may stray from its mesh's resting bounds before culling could clip it.
const PART_REACH = 1.5
const PART_EULER = new T.Euler()
const PART_SCALE = new T.Vector3()
const PART_GONE = new T.Matrix4().makeScale(0, 0, 0)
const PART_MATRIX = new T.Matrix4()
const PART_COLOR = new T.Color()

// Soft shadows: height above the surface, size beyond the part, and the lift at which they vanish.
const DISC_GAP = 0.006
const DISC_SPREAD = 1.75
const DISC_LIFT = 0.6

let discMaterial: T.MeshBasicMaterial | undefined

type SoftShadows = { mesh: T.Mesh; update(part: MovablePart): void }

// One quad per part in a single plain mesh: scene code re-dresses instanced meshes as furniture bodies.
function softShadows(parts: MovablePart[]): SoftShadows {
  discMaterial ??= new T.MeshBasicMaterial({
    color: 0x0c1018, map: softDot(), transparent: true, opacity: 0.5, depthWrite: false, toneMapped: false,
  })
  const count = parts.length
  const slots = new Map(parts.map((part, i) => [part, i]))
  const uvs: number[] = []
  const faces: number[] = []
  for (let i = 0; i < count; i++) {
    uvs.push(0, 0, 0, 1, 1, 1, 1, 0)
    faces.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3)
  }
  const corners = new T.BufferAttribute(new Float32Array(count * 12), 3).setUsage(T.DynamicDrawUsage)
  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position', corners)
  geometry.setAttribute('uv', new T.Float32BufferAttribute(uvs, 2))
  geometry.setIndex(faces)

  const mesh = new T.Mesh(geometry, discMaterial)
  mesh.name = 'part-soft-shadows'
  mesh.visible = false
  mesh.frustumCulled = false
  mesh.renderOrder = 2
  mesh.raycast = () => {}

  return {
    mesh,
    update(part) {
      const { pivot, offset, scale, veil } = part
      const disc = part.options.disc!
      const x = pivot.x + offset.x
      const y = disc.y + DISC_GAP
      const z = pivot.z + offset.z
      const r = disc.r * DISC_SPREAD * scale * (veil ? veil.opacity : 1) *
        T.MathUtils.clamp(1 - offset.y / DISC_LIFT, 0, 1)
      const at = slots.get(part)! * 4
      corners.setXYZ(at, x - r, y, z - r)
      corners.setXYZ(at + 1, x - r, y, z + r)
      corners.setXYZ(at + 2, x + r, y, z + r)
      corners.setXYZ(at + 3, x + r, y, z - r)
      corners.needsUpdate = true
    },
  }
}

export type FurnitureModel = {
  root: T.Group
  readonly play: FurniturePlay
  lampMesh?: T.InstancedMesh
  setLampPower: (power: number) => void
  setLampColor: (color?: number) => void
  dispose: () => void
}

export function lampShadeMaterial(color = LAMP_EMISSIVE_COLOR, power = 0): T.MeshStandardMaterial {
  return new T.MeshStandardMaterial({
    roughness: 0.22,
    metalness: 0.02,
    emissive: color,
    emissiveIntensity: power * LAMP_EMISSIVE_MAX,
  })
}

export function furnitureModel(
  id: string,
  options?: {
    lampOn?: boolean
    lampColor?: number
    overrideLampColor?: number
    /** Standing in a room, or previewed there: goes without the loose things on show. */
    placed?: boolean
  },
): FurnitureModel {
  const builder = Object.hasOwn(furnitureBuilders, id) ? furnitureBuilders[id] : undefined
  if (!builder) throw new Error(`Unknown interior furniture model: ${id}`)

  const bodyKit = new Kit()
  const lampKit = new Kit()
  const parts = new Map<string, MovablePart>()
  builder(bodyKit, lampKit, (name, px, py, pz, partOptions = {}) => {
    let part = parts.get(name)
    if (!part) {
      part = {
        kit: new Kit(), pivot: new T.Vector3(px, py, pz), options: partOptions, instances: [],
        offset: new T.Vector3(), scale: 1, pose: new T.Matrix4(), veil: null, moved: false, tinted: false,
      }
      parts.set(name, part)
    }
    return part.kit
  }, options?.placed ? new Kit() : bodyKit)
  // Parts share the body's draws: each one owns a run of instances after the fixed bricks.
  // Parked parts come first, so that a shorter instance count leaves the others out of a shadow map.
  const runs: { part: MovablePart; shape: string; start: number; matrices: T.Matrix4[] }[] = []
  const looseFrom = new Map<string, number>()
  const ordered = [...parts.values()].sort((a, b) => Number(!!b.options.parked) - Number(!!a.options.parked))
  for (const part of ordered) {
    for (const [shape, bricks] of part.kit.parts) {
      let shared = bodyKit.parts.get(shape)
      if (!shared) bodyKit.parts.set(shape, (shared = []))
      if (!part.options.parked && !looseFrom.has(shape)) looseFrom.set(shape, shared.length)
      runs.push({ part, shape, start: shared.length, matrices: bricks.map(brick => brick.matrix) })
      shared.push(...bricks)
    }
    part.kit.parts.clear()
  }

  const root = new T.Group()
  root.name = `furniture-${id}`

  const body = bodyKit.build(true)
  root.add(body)
  // build() adds one mesh per shape, in Map order.
  const shapes = [...bodyKit.parts.keys()]
  const movingMeshes = new Set<T.InstancedMesh>()
  for (const { part, shape, start, matrices } of runs) {
    const mesh = body.children[shapes.indexOf(shape)] as T.InstancedMesh
    movingMeshes.add(mesh)
    matrices.forEach((matrix, i) => {
      const color = new T.Color()
      mesh.getColorAt(start + i, color)
      part.instances.push({ mesh, index: start + i, matrix, color })
    })
  }
  for (const mesh of movingMeshes) {
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
    mesh.boundingSphere!.radius += PART_REACH
  }
  let partsCast = true
  for (const [shape, casting] of looseFrom) {
    const mesh = body.children[shapes.indexOf(shape)] as T.InstancedMesh
    const all = mesh.count
    mesh.onBeforeShadow = () => {
      if (!partsCast) mesh.count = casting
    }
    // The same mesh is drawn in full right after.
    mesh.onAfterShadow = () => {
      mesh.count = all
    }
  }
  bodyKit.parts.clear()

  const discParts = ordered.filter(part => part.options.disc)
  const shadows = discParts.length > 0 ? softShadows(discParts) : undefined
  if (shadows) root.add(shadows.mesh)
  const screen = Object.hasOwn(TV_SCREENS, id) ? createTvScreen(TV_SCREENS[id]) : undefined
  if (screen) root.add(screen.root)

  let lampMesh: T.InstancedMesh | undefined
  let lampMaterial: T.MeshStandardMaterial | undefined
  const lampMeshes: { mesh: T.InstancedMesh; baseColors: T.Color[] }[] = []
  let currentPower = options?.lampOn ? 1 : 0
  let pulseFactor = 1
  let pulseFloor = 0
  const defaultEmissiveColor =
    typeof options?.lampColor === 'number' && Number.isFinite(options.lampColor)
      ? options.lampColor
      : (catalogLampColor(id) ?? LAMP_EMISSIVE_COLOR)

  if (lampKit.parts.size > 0) {
    lampMaterial = lampShadeMaterial(defaultEmissiveColor, currentPower)
    const lampGroup = lampKit.build(false)
    lampGroup.traverse(node => {
      if (!(node instanceof T.InstancedMesh)) return
      node.material = lampMaterial!
      node.castShadow = false
      node.receiveShadow = false
      const baseColors: T.Color[] = []
      for (let i = 0; i < node.count; i++) {
        const c = new T.Color()
        node.getColorAt(i, c)
        baseColors.push(c)
      }
      lampMeshes.push({ mesh: node, baseColors })
      if (!lampMesh) lampMesh = node
    })
    root.add(lampGroup)
    lampKit.parts.clear()
  }

  let disposed = false
  const tmpColor = new T.Color()
  // The shades start in their catalog colours, which is what undefined restores.
  let appliedColor: number | undefined

  const applyLampGlow = () => {
    if (!lampMaterial) return
    lampMaterial.emissiveIntensity = Math.max(currentPower, pulseFloor) * pulseFactor * LAMP_EMISSIVE_MAX
  }

  const setLampPower = (power: number) => {
    if (disposed || !lampMaterial) return
    currentPower = T.MathUtils.clamp(Number.isFinite(power) ? power : 0, 0, 2.2)
    applyLampGlow()
  }

  const setLampColor = (color?: number) => {
    if (disposed || !lampMaterial) return
    const next = typeof color === 'number' && Number.isFinite(color) ? color : undefined
    // Rewriting the instance colours uploads them again.
    if (next === appliedColor) return
    appliedColor = next
    if (next !== undefined) {
      lampMaterial.emissive.setHex(next)
      tmpColor.setHex(next)
      for (const { mesh } of lampMeshes) {
        for (let i = 0; i < mesh.count; i++) {
          mesh.setColorAt(i, tmpColor)
        }
        if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
      }
    } else {
      lampMaterial.emissive.setHex(defaultEmissiveColor)
      for (const { mesh, baseColors } of lampMeshes) {
        for (let i = 0; i < mesh.count; i++) {
          mesh.setColorAt(i, baseColors[i])
        }
        if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
      }
    }
  }

  if (typeof options?.overrideLampColor === 'number' && Number.isFinite(options.overrideLampColor)) {
    setLampColor(options.overrideLampColor)
  }

  const findPart = (name: string): MovablePart => {
    const part = parts.get(name)
    if (!part) throw new Error(`Unknown movable part "${name}" on furniture ${id}`)
    return part
  }

  const writePart = (part: MovablePart) => {
    const slots = part.veil?.slots.get(part)
    for (let i = 0; i < part.instances.length; i++) {
      const { mesh, index, matrix } = part.instances[i]
      const now = part.moved ? PART_MATRIX.multiplyMatrices(part.pose, matrix) : matrix
      mesh.setMatrixAt(index, slots ? PART_GONE : now)
      mesh.instanceMatrix.needsUpdate = true
      if (!slots) continue
      slots[i].mesh.setMatrixAt(slots[i].index, now)
      slots[i].mesh.instanceMatrix.needsUpdate = true
    }
  }

  const veils = new Map<readonly string[], Veil>()

  const buildVeil = (names: readonly string[]): Veil => {
    const veil: Veil = { parts: names.map(findPart), meshes: [], slots: new Map(), opacity: 1 }
    const perBody = new Map<T.InstancedMesh, PartInstance[]>()
    for (const part of veil.parts) {
      veil.slots.set(part, [])
      for (const instance of part.instances) {
        const list = perBody.get(instance.mesh)
        if (list) list.push(instance)
        else perBody.set(instance.mesh, [instance])
      }
    }
    const stand = new Map<PartInstance, { mesh: T.InstancedMesh; index: number }>()
    for (const [solid, list] of perBody) {
      const mesh = new T.InstancedMesh(solid.geometry, solid.material, list.length)
      mesh.name = 'part-veil'
      mesh.visible = false
      mesh.frustumCulled = false
      mesh.castShadow = false
      mesh.receiveShadow = true
      mesh.raycast = () => {}
      mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
      list.forEach((instance, index) => {
        mesh.setColorAt(index, instance.color)
        stand.set(instance, { mesh, index })
      })
      // detailLevel() looks for the full geometry here.
      if (solid.userData.originalGeometry) mesh.userData.originalGeometry = solid.userData.originalGeometry
      veil.meshes.push({ mesh, body: solid, source: null })
      root.add(mesh)
    }
    for (const part of veil.parts) {
      for (const instance of part.instances) veil.slots.get(part)!.push(stand.get(instance)!)
    }
    veils.set(names, veil)
    return veil
  }

  const setVeil = (veil: Veil, opacity: number) => {
    const wasOn = veil.opacity < 1
    const isOn = opacity < 1
    veil.opacity = opacity
    for (const entry of veil.meshes) {
      const { mesh, body: solid } = entry
      // The scene dresses the furniture after it is built, so take the material it has now.
      if (isOn && entry.source !== solid.material) {
        if (entry.source) (mesh.material as T.Material).dispose()
        entry.source = solid.material
        mesh.material = fadeClone(solid.material as T.Material)
      }
      mesh.visible = opacity > 0.004 && isOn
      if (isOn) (mesh.material as T.Material).opacity = opacity
    }
    if (wasOn !== isOn) {
      for (const part of veil.parts) {
        part.veil = isOn ? veil : null
        writePart(part)
      }
    }
    if (!partsCast) for (const part of veil.parts) if (part.options.disc) shadows!.update(part)
  }

  const restorePart = (part: MovablePart) => {
    if (part.moved) {
      part.offset.set(0, 0, 0)
      part.scale = 1
      part.moved = false
      writePart(part)
    }
    if (part.tinted) {
      for (const { mesh, index, color } of part.instances) {
        mesh.setColorAt(index, color)
        mesh.instanceColor!.needsUpdate = true
      }
      part.tinted = false
    }
  }

  const setPartsCast = (cast: boolean) => {
    if (cast === partsCast) return
    partsCast = cast
    if (!shadows) return
    if (!cast) for (const part of discParts) shadows.update(part)
    shadows.mesh.visible = !cast
  }

  const play: FurniturePlay = {
    movePart(name, pose) {
      if (disposed) return
      const part = findPart(name)
      const { pivot, offset } = part
      const scale = (part.scale = pose.scale ?? 1)
      offset.set(pose.x ?? 0, pose.y ?? 0, pose.z ?? 0)
      // T(pivot + offset) · R · S · T(-pivot), applied over the resting matrix.
      part.pose.makeRotationFromEuler(PART_EULER.set(pose.rx ?? 0, pose.ry ?? 0, pose.rz ?? 0, 'YXZ'))
        .scale(PART_SCALE.set(scale, scale, scale))
        .setPosition(pivot.x + offset.x, pivot.y + offset.y, pivot.z + offset.z)
        .multiply(PART_MATRIX.makeTranslation(-pivot.x, -pivot.y, -pivot.z))
      part.moved = true
      writePart(part)
      if (!partsCast && part.options.disc) shadows!.update(part)
    },
    tintPart(name, factor) {
      if (disposed) return
      const part = findPart(name)
      for (const { mesh, index, color } of part.instances) {
        mesh.setColorAt(index, PART_COLOR.copy(color).multiplyScalar(factor))
        mesh.instanceColor!.needsUpdate = true
      }
      part.tinted = true
    },
    fadeParts(names, opacity) {
      if (disposed) return
      const next = T.MathUtils.clamp(opacity, 0, 1)
      const veil = veils.get(names) ?? (next < 1 ? buildVeil(names) : undefined)
      if (veil && veil.opacity !== next) setVeil(veil, next)
    },
    pulseLamp(factor, floor = 0) {
      if (disposed || !lampMaterial) return
      pulseFactor = factor
      pulseFloor = floor
      applyLampGlow()
    },
    castParts(cast) {
      if (!disposed) setPartsCast(cast)
    },
    showScreen(power, program, timeSec) {
      if (!screen) throw new Error(`Furniture ${id} has no screen`)
      if (!disposed) screen.show(power, program, timeSec)
    },
    reset() {
      if (disposed) return
      for (const veil of veils.values()) if (veil.opacity < 1) setVeil(veil, 1)
      for (const part of parts.values()) restorePart(part)
      setPartsCast(true)
      screen?.off()
      pulseFactor = 1
      pulseFloor = 0
      applyLampGlow()
    },
  }

  const dispose = () => {
    if (disposed) return
    disposed = true
    screen?.dispose()
    shadows?.mesh.geometry.dispose()
    for (const veil of veils.values()) {
      for (const { mesh, source } of veil.meshes) if (source) (mesh.material as T.Material).dispose()
    }
    veils.clear()
    release(root)
    root.clear()
    parts.clear()
    lampMeshes.length = 0
    lampMaterial?.dispose()
    lampMaterial = undefined
    lampMesh = undefined
  }

  return { root, play, lampMesh, setLampPower, setLampColor, dispose }
}

// =============================================================================
// 3D Offscreen Furniture Card Renderer (160×140, LRU cap 60, 1 card/frame)
// =============================================================================

type Receive = (texture: Texture) => void
type CardEntry = { id: string; users: number; waiting: Receive[]; texture?: Texture }

export type FurnitureCardsHandle = ((id: string, receive: Receive) => () => void) & {
  releaseBackgroundResources(): void
  /** Cancel pending queue, destroy all cached card textures, and release the offscreen WebGLRenderTarget. */
  reset(): void
  /** Permanently release all resources and ignore further requests. */
  dispose(): void
}

const CARD_WIDTH = 160
const CARD_HEIGHT = 140
const CARD_CACHE_LIMIT = 60

export function furnitureCards(
  currentRenderer: () => T.WebGLRenderer,
): FurnitureCardsHandle {
  let target: T.WebGLRenderTarget | null = null
  let probe: T.WebGLRenderTarget | null = null
  let probeRenderer: T.WebGLRenderer | null = null
  let pixels = new Uint8Array(CARD_WIDTH * CARD_HEIGHT * 4)

  const stage = new T.Scene()
  stage.environmentIntensity = 0.65
  const key = new T.DirectionalLight(0xfff1cd, 2.35)
  key.position.set(-5, 9, 6)
  const edge = new T.DirectionalLight(0xb8ddff, 0.58)
  edge.position.set(4, 5, -5)
  stage.add(key, edge, new T.HemisphereLight(0xfffdf9, 0xa9b7de, 1.45))

  const camera = new T.OrthographicCamera(-4, 4, 3.5, -3.5, 0.1, 80)
  camera.position.set(10, 14.5, 25)
  camera.lookAt(0, 0, 0)
  camera.updateMatrixWorld()

  const cache = new Map<string, CardEntry>()
  const pending = new Set<string>()
  let scheduled = false
  let rafId: number | null = null
  let generation = 0
  let disposed = false

  function renderCard(id: string, renderer: T.WebGLRenderer, buffer: Uint8Array) {
    if (!target) {
      target = new T.WebGLRenderTarget(CARD_WIDTH, CARD_HEIGHT, { colorSpace: T.SRGBColorSpace })
    }
    if (!probe || probeRenderer !== renderer) {
      if (probe) {
        probe.dispose()
        probe = null
      }
      probe = skylight(renderer)
      probeRenderer = renderer
      stage.environment = probe.texture
    }
    const activeTarget = target
    const model = furnitureModel(id, { lampOn: true, lampColor: catalogLampColor(id) })
    model.setLampPower(0.7)
    const gl = renderer.getContext() as WebGL2RenderingContext
    const previous = renderer.getRenderTarget()
    const clear = renderer.getClearColor(new T.Color())
    const alpha = renderer.getClearAlpha()
    const shadow = renderer.shadowMap.enabled
    const auto = renderer.autoClear
    const { seconds, night, rain, distant } = waterUniforms
    const water = {
      seconds: seconds.value,
      night: night.value,
      rain: rain.value,
      distant: distant.value,
    }
    try {
      const bounds = new T.Box3()
      const box = new T.Box3()
      const mat = new T.Matrix4()
      stage.add(model.root)
      model.root.updateMatrixWorld(true)
      model.root.traverseVisible(node => {
        if (!(node instanceof T.InstancedMesh)) return
        if (!node.geometry.boundingBox) node.geometry.computeBoundingBox()
        for (let i = 0; i < node.count; i++) {
          node.getMatrixAt(i, mat)
          mat.premultiply(node.matrixWorld).premultiply(camera.matrixWorldInverse)
          bounds.union(box.copy(node.geometry.boundingBox!).applyMatrix4(mat))
        }
      })
      const center = bounds.getCenter(new T.Vector3())
      const size = bounds.getSize(new T.Vector3())
      const unit = 1.12 * Math.max(size.x / CARD_WIDTH, size.y / CARD_HEIGHT, 0.004)
      camera.left = center.x - (CARD_WIDTH * unit) / 2
      camera.right = center.x + (CARD_WIDTH * unit) / 2
      camera.bottom = center.y - (CARD_HEIGHT * unit) / 2
      camera.top = center.y + (CARD_HEIGHT * unit) / 2
      camera.updateProjectionMatrix()

      renderer.shadowMap.enabled = false
      renderer.autoClear = true
      renderer.setRenderTarget(activeTarget)
      renderer.setClearColor(0, 0)
      seconds.value = night.value = rain.value = 0
      distant.value = false
      renderer.render(stage, camera)
      return renderer.readRenderTargetPixelsAsync(activeTarget, 0, 0, CARD_WIDTH, CARD_HEIGHT, buffer)
    } finally {
      gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null)
      seconds.value = water.seconds
      night.value = water.night
      rain.value = water.rain
      distant.value = water.distant
      renderer.setRenderTarget(previous)
      renderer.setClearColor(clear, alpha)
      renderer.shadowMap.enabled = shadow
      renderer.autoClear = auto
      stage.remove(model.root)
      model.dispose()
    }
  }

  function makeTexture(buffer: Uint8Array): Texture {
    const source = new CanvasSource({
      width: CARD_WIDTH,
      height: CARD_HEIGHT,
      resolution: 1,
      transparent: true,
      scaleMode: 'linear',
    })
    const ctx = source.context2D
    const image = ctx.createImageData(CARD_WIDTH, CARD_HEIGHT)
    const stride = CARD_WIDTH * 4
    for (let y = 0; y < CARD_HEIGHT; y++) {
      image.data.set(buffer.subarray(y * stride, (y + 1) * stride), (CARD_HEIGHT - y - 1) * stride)
    }
    ctx.putImageData(image, 0, 0)
    source.update()
    return new Texture({ source })
  }

  async function publish(id: string, card: CardEntry, gen: number) {
    if (disposed || gen !== generation) return
    const renderer = currentRenderer()
    const gl = renderer.getContext()
    const state = renderer.state
    if (gl.isContextLost()) return
    const buffer = pixels
    const stale = () =>
      disposed ||
      gen !== generation ||
      renderer !== currentRenderer() ||
      renderer.state !== state ||
      gl.isContextLost()
    let retry = false
    try {
      await renderCard(id, renderer, buffer)
    } catch (error) {
      if (!stale()) throw error
    } finally {
      retry = stale()
      if (!retry && cache.get(id) === card) pending.delete(id)
    }
    if (retry || cache.get(id) !== card) return
    const texture = (card.texture = makeTexture(buffer))
    for (const receive of card.waiting.splice(0)) receive(texture)
  }

  async function next(gen: number) {
    if (disposed || gen !== generation) return
    try {
      if (globalThis.document?.hidden) return
      const id = pending.values().next().value
      if (id) {
        const card = cache.get(id)
        if (card) await publish(id, card, gen)
        else pending.delete(id)
      }
    } finally {
      if (!disposed && gen === generation) {
        scheduled = false
        schedule()
      }
    }
  }

  function schedule() {
    if (!disposed && !scheduled && pending.size) {
      scheduled = true
      const gen = generation
      rafId = requestAnimationFrame(() => {
        rafId = null
        void next(gen)
      })
    }
  }

  function trim(limit = CARD_CACHE_LIMIT) {
    if (cache.size <= limit) return
    for (const [id, card] of cache) {
      if (card.users) continue
      cache.delete(id)
      card.texture?.destroy(true)
      if (cache.size <= limit) break
    }
  }

  function releaseBackgroundResources() {
    trim(0)
    // A queued frame can recreate these targets, but an active readback still owns them.
    if ((!target && !probe) || (scheduled && rafId === null) || currentRenderer().getContext().isContextLost()) return
    releaseTargets()
  }

  function reset() {
    generation += 1
    if (rafId !== null && typeof cancelAnimationFrame === 'function') {
      cancelAnimationFrame(rafId)
    }
    rafId = null
    scheduled = false
    pending.clear()
    for (const card of cache.values()) {
      card.waiting.length = 0
      card.texture?.destroy(true)
      card.texture = undefined
    }
    cache.clear()
    releaseTargets()
    pixels = new Uint8Array(CARD_WIDTH * CARD_HEIGHT * 4)
  }

  function releaseTargets() {
    if (target) {
      target.dispose()
      target = null
    }
    if (probe) {
      probe.dispose()
      probe = null
    }
    probeRenderer = null
    stage.environment = null
  }

  function dispose() {
    if (disposed) return
    disposed = true
    reset()
    stage.clear()
  }

  const request = (id: string, receive: Receive): (() => void) => {
    if (disposed) return () => {}
    if (!Object.hasOwn(furnitureBuilders, id)) {
      throw new Error(`Unknown interior furniture model: ${id}`)
    }
    const card: CardEntry = cache.get(id) ?? { id, users: 0, waiting: [] }
    cache.delete(id)
    cache.set(id, card)
    card.users++
    trim()
    if (card.texture) {
      receive(card.texture)
    } else {
      card.waiting.push(receive)
      pending.add(id)
      schedule()
    }
    let released = false
    return () => {
      if (released) return
      released = true
      card.users = Math.max(0, card.users - 1)
      if (cache.get(id) !== card) return
      if (!card.texture) {
        const i = card.waiting.indexOf(receive)
        if (i !== -1) card.waiting.splice(i, 1)
        if (!card.users) {
          pending.delete(id)
          cache.delete(id)
        }
      }
      trim()
    }
  }

  return Object.assign(request, { reset, dispose, releaseBackgroundResources })
}

// =============================================================================
// 2D Brick-Style Floor & Wall Material Swatch Cards (CanvasSource, zero GPU cost)
// =============================================================================

type SurfaceCacheEntry = { texture: Texture; users: number }
const surfaceCache = new Map<string, SurfaceCacheEntry>()
const SURFACE_CACHE_LIMIT = 24

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

function drawFloorSwatch(ctx: CanvasRenderingContext2D, styleId: string, x: number, y: number, w: number, h: number) {
  if (styleId === 'oakPlank') {
    const tones = ['#f2b563', '#e8a14d', '#f7c67e', '#de923e']
    ctx.fillStyle = '#753522'
    ctx.fillRect(x, y, w, h)
    const rows = 5
    const rh = h / rows
    const seam = 2.5
    const halfSeam = seam / 2
    for (let r = 0; r < rows; r++) {
      const py = y + r * rh
      const split = r % 2 === 0 ? w * 0.62 : w * 0.36
      const leftW = split - seam - halfSeam
      const rightW = w - split - seam - halfSeam
      ctx.fillStyle = tones[(r * 2) % tones.length]
      ctx.fillRect(x + seam, py + halfSeam, leftW, rh - seam)
      ctx.fillStyle = tones[(r * 2 + 1) % tones.length]
      ctx.fillRect(x + split + halfSeam, py + halfSeam, rightW, rh - seam)
      // Subtle brick-style ABS top highlight per plank (keeps vertical brick seam crisp)
      ctx.fillStyle = 'rgba(255,250,232,0.22)'
      ctx.fillRect(x + seam + 1, py + halfSeam + 1, Math.max(0, leftW - 2), 2)
      ctx.fillRect(x + split + halfSeam + 1, py + halfSeam + 1, Math.max(0, rightW - 2), 2)
    }
    return
  }

  if (styleId === 'ceramicTile') {
    const tones = ['#fffdf5', '#fff6e5', '#fffef8', '#faeed8']
    ctx.fillStyle = '#b8c0c8'
    ctx.fillRect(x, y, w, h)
    const cols = 3, rows = 3
    const tw = w / cols, th = h / rows
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const tx = x + c * tw + 2
        const ty = y + r * th + 2
        ctx.fillStyle = tones[(r * 3 + c) % tones.length]
        ctx.fillRect(tx, ty, tw - 4, th - 4)
        ctx.fillStyle = 'rgba(255,255,255,0.55)'
        ctx.fillRect(tx, ty, tw - 4, 2)
      }
    }
    // Diamond corner inlays
    ctx.fillStyle = '#8ac4e0'
    for (let r = 1; r < rows; r++) {
      for (let c = 1; c < cols; c++) {
        const ix = x + c * tw
        const iy = y + r * th
        ctx.save()
        ctx.translate(ix, iy)
        ctx.rotate(Math.PI / 4)
        ctx.fillRect(-5, -5, 10, 10)
        ctx.restore()
      }
    }
    return
  }

  if (styleId === 'herringbone') {
    const tones = ['#c97635', '#de8b44', '#b36228', '#eb9e52']
    ctx.fillStyle = '#753522'
    ctx.fillRect(x, y, w, h)
    const bands = 4
    const bw = w / bands
    const step = 18
    for (let b = 0; b < bands; b++) {
      const dir = b % 2 === 0 ? 1 : -1
      const bx0 = x + b * bw
      const bx1 = bx0 + bw
      for (let ry = -bw; ry < h + bw; ry += step) {
        ctx.fillStyle = tones[Math.abs(b * 3 + Math.floor(ry / step)) % tones.length]
        ctx.beginPath()
        if (dir > 0) {
          ctx.moveTo(bx0 + 1, y + ry)
          ctx.lineTo(bx1 - 1, y + ry + bw * 0.72)
          ctx.lineTo(bx1 - 1, y + ry + bw * 0.72 + step - 2.4)
          ctx.lineTo(bx0 + 1, y + ry + step - 2.4)
        } else {
          ctx.moveTo(bx0 + 1, y + ry + bw * 0.72)
          ctx.lineTo(bx1 - 1, y + ry)
          ctx.lineTo(bx1 - 1, y + ry + step - 2.4)
          ctx.lineTo(bx0 + 1, y + ry + bw * 0.72 + step - 2.4)
        }
        ctx.closePath()
        ctx.fill()
      }
    }
    ctx.strokeStyle = '#753522'
    ctx.lineWidth = 5
    ctx.strokeRect(x + 2.5, y + 2.5, w - 5, h - 5)
    return
  }

  if (styleId === 'marbleCheck') {
    ctx.fillStyle = '#9aa4b0'
    ctx.fillRect(x, y, w, h)
    const cols = 4, rows = 3
    const tw = w / cols, th = h / rows
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const dark = (r + c) % 2 === 1
        const tx = x + c * tw + 1.5
        const ty = y + r * th + 1.5
        ctx.fillStyle = dark ? (r % 2 === 0 ? '#243447' : '#1c2a3a') : (c % 2 === 0 ? '#fffdf8' : '#f7f2e8')
        ctx.fillRect(tx, ty, tw - 3, th - 3)
        // Crisp diagonal marble vein
        ctx.strokeStyle = dark ? '#3c5068' : '#dce2e8'
        ctx.lineWidth = 1.6
        ctx.beginPath()
        ctx.moveTo(tx + 4, ty + th - 7)
        ctx.lineTo(tx + tw - 8, ty + 6)
        ctx.stroke()
      }
    }
    ctx.strokeStyle = '#ffc83d'
    ctx.lineWidth = 4
    ctx.strokeRect(x + 2, y + 2, w - 4, h - 4)
    return
  }

  if (styleId === 'terrazzo') {
    const bases = ['#faf4e6', '#f5ecda', '#fffaf0']
    const chips = ['#e63327', '#009878', '#ffb114', '#389bd8', '#ef5943', '#243447']
    ctx.fillStyle = '#d4c8b4'
    ctx.fillRect(x, y, w, h)
    const tw = w / 2, th = h / 2
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 2; c++) {
        ctx.fillStyle = bases[(r * 2 + c) % bases.length]
        ctx.fillRect(x + c * tw + 1.5, y + r * th + 1.5, tw - 3, th - 3)
      }
    }
    // Deterministic scattered colorful stone aggregate chips
    for (let i = 0; i < 34; i++) {
      const h1 = ((i * 73 + 19) * 2654435761) >>> 0
      const h2 = ((i * 41 + 7) * 2246822519) >>> 0
      const cx = x + 8 + (h1 % Math.max(1, Math.floor(w - 16)))
      const cy = y + 8 + (h2 % Math.max(1, Math.floor(h - 16)))
      const cw = 5 + (h1 % 6)
      const ch = 4 + (h2 % 5)
      ctx.save()
      ctx.translate(cx, cy)
      ctx.rotate(((h1 + h2) % 314) / 100)
      ctx.fillStyle = chips[i % chips.length]
      ctx.fillRect(-cw / 2, -ch / 2, cw, ch)
      ctx.restore()
    }
    return
  }

  throw new Error(`Unknown interior floor style: ${styleId}`)
}

function drawWallSwatch(ctx: CanvasRenderingContext2D, styleId: string, x: number, y: number, w: number, h: number) {
  if (styleId === 'creamPlaster') {
    ctx.fillStyle = '#fff7e6'
    ctx.fillRect(x, y, w, h)
    ctx.fillStyle = '#fff0d4'
    ctx.fillRect(x + w / 2, y, w / 2, h)
    // Crown molding
    ctx.fillStyle = '#fffef4'
    ctx.fillRect(x, y, w, 13)
    ctx.fillStyle = '#ebd7b5'
    ctx.fillRect(x, y + 13, w, 3.5)
    // Honey-oak baseboard
    ctx.fillStyle = '#e39246'
    ctx.fillRect(x, y + h - 16, w, 16)
    ctx.fillStyle = 'rgba(255,250,232,0.4)'
    ctx.fillRect(x, y + h - 16, w, 2)
    return
  }

  if (styleId === 'sageWainscot') {
    const railY = y + Math.round(h * 0.44)
    ctx.fillStyle = '#fffcf2'
    ctx.fillRect(x, y, w, railY - y)
    ctx.fillStyle = '#2f9e73'
    ctx.fillRect(x, railY, w, y + h - railY)
    // Two raised wainscot panels
    const pw = (w - 24) / 2
    const py = railY + 11
    const ph = h - (railY - y) - 31
    for (let i = 0; i < 2; i++) {
      const px = x + 8 + i * (pw + 8)
      ctx.fillStyle = '#227a58'
      ctx.fillRect(px, py, pw, ph)
      ctx.fillStyle = '#3db587'
      ctx.fillRect(px + 4, py + 4, pw - 8, ph - 8)
    }
    // Crisp cream-white crown, chair rail & baseboard
    ctx.fillStyle = '#fffef4'
    ctx.fillRect(x, y, w, 11)
    ctx.fillRect(x, railY - 2, w, 7)
    ctx.fillRect(x, y + h - 13, w, 13)
    return
  }

  if (styleId === 'brickLoft') {
    const tones = ['#d95638', '#e86f4c', '#c24328', '#f08556', '#b53922']
    ctx.fillStyle = '#e8dfd0'
    ctx.fillRect(x, y, w, h)
    const rows = 7
    const topPad = 11
    const botPad = 13
    const rh = (h - topPad - botPad) / rows
    const bw = w / 3
    for (let r = 0; r < rows; r++) {
      const by = y + topPad + r * rh
      const offset = r % 2 === 1 ? -bw * 0.5 : 0
      for (let c = 0; c < 4; c++) {
        const bx = x + offset + c * bw
        ctx.fillStyle = tones[(r * 3 + c * 2) % tones.length]
        ctx.fillRect(bx + 1.5, by + 1.5, bw - 3, rh - 3)
      }
    }
    // Loft cedar beam & slate-navy baseboard
    ctx.fillStyle = '#753522'
    ctx.fillRect(x, y, w, topPad)
    ctx.fillStyle = '#2c3b4f'
    ctx.fillRect(x, y + h - botPad, w, botPad)
    return
  }

  if (styleId === 'blueStripe') {
    const stripes = 8
    const sw = w / stripes
    for (let s = 0; s < stripes; s++) {
      ctx.fillStyle = s % 2 === 0 ? '#5cc0f0' : '#fffef8'
      ctx.fillRect(x + s * sw, y, sw + 0.5, h)
    }
    const waistY = y + Math.round(h * 0.54)
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(x, y, w, 11)
    ctx.fillRect(x, waistY, w, 6.5)
    ctx.fillRect(x, y + h - 13, w, 13)
    ctx.fillStyle = 'rgba(56,155,216,0.28)'
    ctx.fillRect(x, waistY + 6.5, w, 1.5)
    return
  }

  if (styleId === 'goldPanel') {
    ctx.fillStyle = '#fffaf0'
    ctx.fillRect(x, y, w, h)
    // Upper & lower gilded boiserie frames
    const frames: ReadonlyArray<readonly [number, number]> = [
      [y + 18, Math.round(h * 0.42)],
      [y + Math.round(h * 0.66), Math.round(h * 0.17)],
    ]
    for (const [fy, fh] of frames) {
      const fx = x + 14
      const fw = w - 28
      ctx.strokeStyle = '#ffc83d'
      ctx.lineWidth = 3.5
      ctx.strokeRect(fx, fy, fw, fh)
      // Corner rosettes
      ctx.fillStyle = '#ffe073'
      for (const cx of [fx, fx + fw]) {
        for (const cy of [fy, fy + fh]) ctx.fillRect(cx - 3.5, cy - 3.5, 7, 7)
      }
    }
    // Gilded crown & ivory/gold baseboard
    ctx.fillStyle = '#ffc83d'
    ctx.fillRect(x, y, w, 11)
    ctx.fillStyle = '#ffe073'
    ctx.fillRect(x, y + 4, w, 3)
    ctx.fillStyle = '#fff7e6'
    ctx.fillRect(x, y + h - 13, w, 13)
    ctx.fillStyle = '#ffc83d'
    ctx.fillRect(x, y + h - 14, w, 3)
    return
  }

  throw new Error(`Unknown interior wall style: ${styleId}`)
}

function swatchColor(color: number) {
  return '#' + color.toString(16).padStart(6, '0')
}

function drawPatternSwatch(
  ctx: CanvasRenderingContext2D, pattern: SurfacePattern, x: number, y: number, w: number, h: number,
) {
  ctx.save()
  ctx.beginPath()
  ctx.rect(x, y, w, h)
  ctx.clip()
  ctx.fillStyle = swatchColor(pattern.base)
  ctx.fillRect(x, y, w, h)

  // Paint from the backing outwards. Rotate in face pixels so non-square panels retain their angles.
  for (let layer = 1; layer <= 4; layer++) {
    for (const [cx, cy, width, height, color, level, angle = 0] of pattern.parts) {
      if (level !== layer) continue
      const pw = width * w, ph = height * h
      const edge = Math.min(1, pw / 4, ph / 4)
      const depth = 0.4 + level * 0.35
      ctx.save()
      ctx.translate(x + cx * w, y + cy * h)
      ctx.rotate(angle)
      ctx.translate(-pw / 2, -ph / 2)
      ctx.fillStyle = 'rgba(33,22,14,0.22)'
      ctx.fillRect(Math.sin(angle) * depth, Math.cos(angle) * depth, pw, ph)
      ctx.fillStyle = swatchColor(color)
      ctx.fillRect(0, 0, pw, ph)
      ctx.fillStyle = 'rgba(255,255,245,0.32)'
      ctx.fillRect(0, 0, pw, edge)
      ctx.fillStyle = 'rgba(33,22,14,0.16)'
      ctx.fillRect(0, ph - edge, pw, edge)
      ctx.restore()
    }
  }
  ctx.restore()
}

function drawDoorSwatch(
  ctx: CanvasRenderingContext2D, styleId: string, x: number, y: number, w: number, h: number,
  pattern: SurfacePattern | undefined,
) {
  // Warm architectural plaster wall & wooden floor strip backdrop
  const wallGrad = ctx.createLinearGradient(x, y, x, y + h)
  wallGrad.addColorStop(0, '#f5eee0')
  wallGrad.addColorStop(1, '#ebe1ce')
  ctx.fillStyle = wallGrad
  ctx.fillRect(x, y, w, h)

  const floorH = Math.round(h * 0.12)
  const floorY = y + h - floorH
  ctx.fillStyle = '#d9c5a6'
  ctx.fillRect(x, floorY, w, floorH)
  ctx.fillStyle = '#bfa682'
  ctx.fillRect(x, floorY, w, 2)

  // Centered door elevation bounds seated cleanly on the floor line
  const frameH = Math.round(h * 0.80)
  const scale = frameH / 3.63
  const frameW = pattern ? 2 * scale : Math.round(w * 0.56)
  const fx = x + (pattern ? (w - frameW) / 2 : Math.round((w - frameW) / 2))
  const fy = floorY - frameH

  // Soft architectural drop shadow behind frame
  ctx.fillStyle = 'rgba(42,30,18,0.16)'
  ctx.fillRect(fx + 3, fy + 3, frameW, frameH)

  if (pattern) {
    ctx.fillStyle = swatchColor(pattern.trim)
    ctx.fillRect(fx, fy, frameW, frameH)
    ctx.fillStyle = 'rgba(255,255,245,0.35)'
    ctx.fillRect(fx, fy, frameW, 1)
    ctx.fillRect(fx, fy, 1, frameH)
    drawPatternSwatch(ctx, pattern, fx + 0.15 * scale, fy + 0.14 * scale, 1.7 * scale, 3.46 * scale)
    return
  }

  const jamb = 7
  const lx = fx + jamb
  const ly = fy + jamb
  const lw = frameW - jamb * 2
  const lh = frameH - jamb - 2

  if (styleId === 'oakDoor') {
    // Warm oak casing & threshold
    ctx.fillStyle = '#8f5633'
    ctx.fillRect(fx, fy, frameW, frameH)
    ctx.fillStyle = '#b98a54'
    ctx.fillRect(fx - 3, floorY - 3, frameW + 6, 4)
    // Solid oak leaf
    ctx.fillStyle = '#a06136'
    ctx.fillRect(lx, ly, lw, lh)
    ctx.strokeStyle = '#68391d'
    ctx.lineWidth = 1.2
    ctx.strokeRect(lx + 0.5, ly + 0.5, lw - 1, lh - 1)
    // Upper & lower double-layer raised oak panels
    const panels: readonly [number, number][] = [
      [ly + 7, Math.round(lh * 0.42)],
      [ly + Math.round(lh * 0.57), Math.round(lh * 0.34)],
    ]
    for (const [py, ph] of panels) {
      ctx.fillStyle = '#5d3219'
      ctx.fillRect(lx + 6, py, lw - 12, ph)
      ctx.fillStyle = '#864c26'
      ctx.fillRect(lx + 9, py + 3, lw - 18, ph - 6)
      ctx.fillStyle = 'rgba(255,235,200,0.22)'
      ctx.fillRect(lx + 9, py + 3, lw - 18, 2)
    }
    // Brass escutcheon & lever handle
    const hy = ly + Math.round(lh * 0.53)
    ctx.fillStyle = '#592e17'
    ctx.fillRect(lx + lw - 10, hy - 5, 5, 11)
    ctx.fillStyle = '#e8b948'
    ctx.fillRect(lx + lw - 15, hy - 1.5, 10, 3.5)
    return
  }

  if (styleId === 'whiteFrenchDoor') {
    // Ivory white lacquered casing & pale stone threshold
    ctx.fillStyle = '#faf7f0'
    ctx.fillRect(fx, fy, frameW, frameH)
    ctx.strokeStyle = '#cec6b8'
    ctx.lineWidth = 1.4
    ctx.strokeRect(fx + 0.5, fy + 0.5, frameW - 1, frameH - 1)
    ctx.fillStyle = '#e4ddd0'
    ctx.fillRect(fx - 3, floorY - 3, frameW + 6, 4)
    // White door leaf body
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(lx, ly, lw, lh)
    ctx.strokeStyle = '#d6cfc2'
    ctx.lineWidth = 1
    ctx.strokeRect(lx + 0.5, ly + 0.5, lw - 1, lh - 1)
    // Upper transparent glass lattice area
    const gx = lx + 6
    const gy = ly + 6
    const gw = lw - 12
    const gh = Math.round(lh * 0.68)
    const glassGrad = ctx.createLinearGradient(gx, gy, gx + gw, gy + gh)
    glassGrad.addColorStop(0, '#9fd3f2')
    glassGrad.addColorStop(0.55, '#d5eefc')
    glassGrad.addColorStop(1, '#aedcf7')
    ctx.fillStyle = glassGrad
    ctx.fillRect(gx, gy, gw, gh)
    // Crisp diagonal glass reflection glint
    ctx.save()
    ctx.beginPath()
    ctx.rect(gx, gy, gw, gh)
    ctx.clip()
    ctx.fillStyle = 'rgba(255,255,255,0.45)'
    ctx.beginPath()
    ctx.moveTo(gx - 4, gy + 16)
    ctx.lineTo(gx + 16, gy - 4)
    ctx.lineTo(gx + 26, gy - 4)
    ctx.lineTo(gx - 4, gy + 26)
    ctx.closePath()
    ctx.fill()
    ctx.restore()
    // Fine white French 2×3 muntin grid
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(gx + Math.round(gw / 2) - 1.2, gy, 2.4, gh)
    ctx.fillRect(gx, gy + Math.round(gh / 3) - 1.2, gw, 2.4)
    ctx.fillRect(gx, gy + Math.round((gh * 2) / 3) - 1.2, gw, 2.4)
    // Lower recessed kick panel
    const ky = gy + gh + 5
    const kh = Math.max(8, ly + lh - ky - 5)
    ctx.fillStyle = '#ede6d8'
    ctx.fillRect(lx + 7, ky, lw - 14, kh)
    ctx.strokeStyle = '#dcd4c5'
    ctx.strokeRect(lx + 7.5, ky + 0.5, lw - 15, kh - 1)
    // Delicate satin-gold pull handle
    ctx.fillStyle = '#d6b45c'
    ctx.fillRect(lx + lw - 6, ly + Math.round(lh * 0.50), 3.2, 13)
    return
  }

  if (styleId === 'frostedBathDoor') {
    // Silver-grey anodized aluminum casing & slate threshold
    ctx.fillStyle = '#b4bec9'
    ctx.fillRect(fx, fy, frameW, frameH)
    ctx.strokeStyle = '#7e8996'
    ctx.lineWidth = 1.4
    ctx.strokeRect(fx + 0.5, fy + 0.5, frameW - 1, frameH - 1)
    ctx.fillStyle = '#dce3ea'
    ctx.fillRect(fx + 1.5, fy + 1.5, frameW - 3, 2)
    ctx.fillStyle = '#929da9'
    ctx.fillRect(fx - 3, floorY - 3, frameW + 6, 4)
    // Slim aluminum leaf border
    ctx.fillStyle = '#a4afb9'
    ctx.fillRect(lx, ly, lw, lh)
    // Misty blue-white frosted glass body
    const gx = lx + 4
    const gy = ly + 4
    const gw = lw - 8
    const gh = lh - 9
    const frostGrad = ctx.createLinearGradient(gx, gy, gx + gw, gy + gh)
    frostGrad.addColorStop(0, '#cfe5f2')
    frostGrad.addColorStop(0.45, '#edf6fb')
    frostGrad.addColorStop(1, '#c0dceb')
    ctx.fillStyle = frostGrad
    ctx.fillRect(gx, gy, gw, gh)
    // Soft diffused frost sheen bands
    ctx.save()
    ctx.beginPath()
    ctx.rect(gx, gy, gw, gh)
    ctx.clip()
    ctx.fillStyle = 'rgba(255,255,255,0.48)'
    ctx.beginPath()
    ctx.moveTo(gx - 6, gy + 28)
    ctx.lineTo(gx + 28, gy - 6)
    ctx.lineTo(gx + 44, gy - 6)
    ctx.lineTo(gx - 6, gy + 44)
    ctx.closePath()
    ctx.fill()
    ctx.fillStyle = 'rgba(175,208,228,0.28)'
    ctx.fillRect(gx, gy + Math.round(gh * 0.62), gw, Math.round(gh * 0.38))
    ctx.restore()
    // Prominent horizontal anti-collision aluminum waist bar
    const wy = ly + Math.round(lh * 0.56)
    ctx.fillStyle = '#aeb9c4'
    ctx.fillRect(lx + 1, wy, lw - 2, 7)
    ctx.fillStyle = '#e5ecf2'
    ctx.fillRect(lx + 2, wy + 1.5, lw - 4, 2)
    // Minimalist vertical brushed-silver handle
    ctx.fillStyle = '#6f7a87'
    ctx.fillRect(lx + lw - 9, wy - 7, 4.5, 16)
    ctx.fillStyle = '#f1f5f9'
    ctx.fillRect(lx + lw - 8.2, wy - 6, 3, 14)
    return
  }

  if (styleId === 'archWoodDoor') {
    // Deep walnut casing with stepped brick-style arch profile
    ctx.fillStyle = '#4b2d1d'
    ctx.fillRect(fx, fy, frameW, frameH)
    ctx.fillStyle = '#3c2315'
    ctx.fillRect(fx - 3, floorY - 3, frameW + 6, 4)

    // Stepped brick-style arch interior clipping path for vertical planks
    const s1 = 7
    const s2 = 14
    const s3 = 21
    ctx.save()
    ctx.beginPath()
    ctx.moveTo(lx, ly + lh)
    ctx.lineTo(lx, ly + s3)
    ctx.lineTo(lx + 5, ly + s3)
    ctx.lineTo(lx + 5, ly + s2)
    ctx.lineTo(lx + 11, ly + s2)
    ctx.lineTo(lx + 11, ly + s1)
    ctx.lineTo(lx + 18, ly + s1)
    ctx.lineTo(lx + 18, ly + 1)
    ctx.lineTo(lx + lw - 18, ly + 1)
    ctx.lineTo(lx + lw - 18, ly + s1)
    ctx.lineTo(lx + lw - 11, ly + s1)
    ctx.lineTo(lx + lw - 11, ly + s2)
    ctx.lineTo(lx + lw - 5, ly + s2)
    ctx.lineTo(lx + lw - 5, ly + s3)
    ctx.lineTo(lx + lw, ly + s3)
    ctx.lineTo(lx + lw, ly + lh)
    ctx.closePath()
    ctx.clip()

    // Alternating dark-walnut vertical planks
    const plankColors = ['#5e3924', '#4f2f1d', '#6b432b', '#54321f']
    const pw = lw / 4
    for (let p = 0; p < 4; p++) {
      ctx.fillStyle = plankColors[p]
      ctx.fillRect(lx + p * pw, ly, pw + 0.5, lh)
      if (p > 0) {
        ctx.fillStyle = '#331c10'
        ctx.fillRect(lx + p * pw - 0.6, ly, 1.2, lh)
      }
    }
    ctx.restore()

    // Subtle highlight tracing the stepped arch keystone
    ctx.fillStyle = '#6b432b'
    ctx.fillRect(fx + Math.round(frameW / 2) - 5, fy + 1, 10, 6)

    // Forged black-iron horizontal cross straps & rivets
    for (const ry of [ly + Math.round(lh * 0.36), ly + Math.round(lh * 0.74)]) {
      ctx.fillStyle = '#24272c'
      ctx.fillRect(lx + 1, ry, lw - 2, 5.5)
      ctx.fillStyle = '#717884'
      for (const rx of [lx + 7, lx + Math.round(lw / 2), lx + lw - 7]) {
        ctx.fillRect(rx - 1.5, ry + 1.5, 3, 2.5)
      }
    }
    // Long forged black-iron pull handle
    const hy = ly + Math.round(lh * 0.48)
    ctx.fillStyle = '#1f2227'
    ctx.fillRect(lx + lw - 11, hy, 4.5, 18)
    ctx.fillStyle = '#6c737f'
    ctx.fillRect(lx + lw - 12, hy - 1, 6.5, 2.5)
    ctx.fillRect(lx + lw - 12, hy + 16.5, 6.5, 2.5)
    return
  }

  if (styleId === 'gildedPalaceDoor') {
    // Gilded stepped palace crown ornament above casing
    const crownW1 = Math.round(frameW * 0.66)
    const crownW2 = Math.round(frameW * 0.34)
    ctx.fillStyle = '#d9b35e'
    ctx.fillRect(fx + Math.round((frameW - crownW1) / 2), fy - 5, crownW1, 6)
    ctx.fillStyle = '#f3d782'
    ctx.fillRect(fx + Math.round((frameW - crownW2) / 2), fy - 9, crownW2, 5)

    // Cream-ivory palace casing with gold inner trim & warm gold threshold
    ctx.fillStyle = '#f6eedc'
    ctx.fillRect(fx, fy, frameW, frameH)
    ctx.strokeStyle = '#d9b35e'
    ctx.lineWidth = 2.2
    ctx.strokeRect(fx + 1, fy + 1, frameW - 2, frameH - 2)
    ctx.fillStyle = '#d4ab52'
    ctx.fillRect(fx - 3, floorY - 3, frameW + 6, 4)

    // Cream-ivory door leaf with center vertical palace seam
    ctx.fillStyle = '#fcf6e8'
    ctx.fillRect(lx, ly, lw, lh)
    ctx.fillStyle = '#e5d8bc'
    ctx.fillRect(lx + Math.round(lw / 2) - 0.5, ly + 2, 1, lh - 4)

    // Upper & lower double-layered gilded relief molding frames + corner rosettes
    const frames: readonly [number, number][] = [
      [ly + 7, Math.round(lh * 0.42)],
      [ly + Math.round(lh * 0.59), Math.round(lh * 0.32)],
    ]
    for (const [py, ph] of frames) {
      const rx = lx + 6
      const rw = lw - 12
      ctx.strokeStyle = '#d9b35e'
      ctx.lineWidth = 2.6
      ctx.strokeRect(rx, py, rw, ph)
      ctx.strokeStyle = '#f3d782'
      ctx.lineWidth = 1.2
      ctx.strokeRect(rx + 3.5, py + 3.5, rw - 7, ph - 7)
      // Corner gold rosettes
      ctx.fillStyle = '#f3d782'
      for (const cx of [rx, rx + rw]) {
        for (const cy of [py, py + ph]) {
          ctx.fillRect(cx - 2.5, cy - 2.5, 5, 5)
        }
      }
    }
    // Central bright-gold diamond medallion in upper panel
    const mx = lx + lw / 2
    const my = ly + 7 + Math.round(lh * 0.21)
    ctx.save()
    ctx.translate(mx, my)
    ctx.rotate(Math.PI / 4)
    ctx.fillStyle = '#f1d37a'
    ctx.fillRect(-4.5, -4.5, 9, 9)
    ctx.restore()

    // Symmetrical gilded palace double pulls
    const hy = ly + Math.round(lh * 0.49)
    for (const side of [-1, 1]) {
      const hx = lx + Math.round(lw / 2) + side * 6 - 1.8
      ctx.fillStyle = '#c89b3c'
      ctx.fillRect(hx - 0.8, hy - 1, 5.2, 13)
      ctx.fillStyle = '#f5dc88'
      ctx.fillRect(hx, hy, 3.6, 11)
    }
    return
  }

  throw new Error(`Unknown interior door style: ${styleId}`)
}

function renderSurfaceTexture(kind: 'floor' | 'wall' | 'door', styleId: string): Texture {
  const catalog = kind === 'floor' ? floorById : kind === 'wall' ? wallById : doorById
  if (!Object.hasOwn(catalog, styleId)) {
    throw new Error(`Unknown interior ${kind} style: ${styleId}`)
  }
  const pattern = getSurfacePattern(kind, styleId)
  const source = new CanvasSource({
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    resolution: 1,
    transparent: true,
    scaleMode: 'linear',
  })
  const ctx = source.context2D
  ctx.clearRect(0, 0, CARD_WIDTH, CARD_HEIGHT)

  // Framed 3D brick-style architectural swatch tile with drop shadow and thick rim
  const padY = 14
  const sh = CARD_HEIGHT - padY * 2 - 6
  // One 2×2 floor tile or two adjacent 2×4.4 wall segments at the room's aspect ratio.
  const sw = pattern && kind === 'floor' ? sh
    : pattern && kind === 'wall' ? sh * 4 / 4.4
    : CARD_WIDTH - 32
  const padX = (CARD_WIDTH - sw) / 2

  // Soft drop shadow
  ctx.save()
  ctx.fillStyle = 'rgba(30,24,18,0.22)'
  drawRoundedRect(ctx, padX + 2, padY + 8, sw, sh, 10)
  ctx.fill()
  ctx.restore()

  // Thick brick-style tile underside rim
  ctx.fillStyle = kind === 'floor' ? '#5c4230' : kind === 'door' ? '#8c6b4a' : '#b8ae9e'
  drawRoundedRect(ctx, padX, padY + 5, sw, sh, 9)
  ctx.fill()

  // Clipped material surface face
  ctx.save()
  drawRoundedRect(ctx, padX, padY, sw, sh, 9)
  ctx.clip()
  if (kind === 'door') {
    drawDoorSwatch(ctx, styleId, padX, padY, sw, sh, pattern)
  } else if (pattern) {
    const count = kind === 'wall' ? 2 : 1
    const width = sw / count
    for (let i = 0; i < count; i++) drawPatternSwatch(ctx, pattern, padX + i * width, padY, width, sh)
  } else if (kind === 'floor') drawFloorSwatch(ctx, styleId, padX, padY, sw, sh)
  else drawWallSwatch(ctx, styleId, padX, padY, sw, sh)
  ctx.restore()

  // Crisp subtle top bevel & outer frame
  ctx.save()
  drawRoundedRect(ctx, padX + 0.75, padY + 0.75, sw - 1.5, sh - 1.5, 8.5)
  ctx.strokeStyle = 'rgba(255,255,255,0.45)'
  ctx.lineWidth = 1.5
  ctx.stroke()
  ctx.restore()

  source.update()
  return new Texture({ source })
}

function trimSurfaceCache(limit = SURFACE_CACHE_LIMIT) {
  if (surfaceCache.size <= limit) return
  for (const [key, entry] of surfaceCache) {
    if (entry.users) continue
    surfaceCache.delete(key)
    entry.texture.destroy(true)
    if (surfaceCache.size <= limit) break
  }
}

export function releaseIdleSurfacePreviews(): void {
  trimSurfaceCache(0)
}

export function surfaceCard(
  kind: 'floor' | 'wall' | 'door',
  styleId: string,
  receive: Receive,
): () => void {
  const key = `${kind}/${styleId}`
  let entry = surfaceCache.get(key)
  if (!entry) {
    entry = { texture: renderSurfaceTexture(kind, styleId), users: 0 }
  }
  surfaceCache.delete(key)
  surfaceCache.set(key, entry)
  entry.users++
  trimSurfaceCache()

  receive(entry.texture)

  let released = false
  return () => {
    if (released) return
    released = true
    entry!.users--
    trimSurfaceCache()
  }
}
