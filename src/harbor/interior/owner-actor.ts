import * as T from 'three'
import { release, variant } from '../bricks'
import { bootCenter, bootDepth, type Moulding } from '../figures/parts'
import {
  buildManorOwnerParts,
  buildManorOwnerSeatedParts,
  seatedKneeY,
  type ManorOwner3DAppearance,
} from '../figures/manor-owner'
import { defaultManorAppearance } from '../../game/manor-profile.ts'
import { furnitureById, type HouseLayoutDef } from '../../game/house-catalog.ts'
import { furnitureSpan, type HouseInterior, type PlacedFurniture } from '../../game/house-interior.ts'
import {
  cellSize,
  cellToWorld,
  createInteriorBrickMaterial,
  worldToCell,
} from './materials'
import type { FurniturePlay } from './furniture'
import { createOwnerUseStage, furnitureUse, type UseSlot, type UseSpec } from './owner-use'
import type { RoomLighting } from './room-lamps'
import {
  createInteriorNavigator,
  type InteriorNavigator,
  type NavPoint,
  type ReachableSet,
} from './robot-nav'
import type { RobotTimePeriod } from './robot-actor'
import type { InteriorEditPreview } from './scene'

export type HouseOwnerOptions = {
  layout: HouseLayoutDef
  interior: HouseInterior
  appearance?: ManorOwner3DAppearance
  lighting?: RoomLighting
  seed?: number
  // Movable parts of a placed piece, or null when it is not mounted.
  furniturePlay?: (uid: number) => FurniturePlay | null
  // Movable parts that cast shadows have just left or returned to rest.
  onFurnitureShadow?: () => void
}

export type OwnerPeerContext = {
  readonly active: boolean
  readonly wx: number
  readonly wz: number
  readonly zone: 'indoor' | 'outdoor'
  readonly cell: { readonly x: number; readonly z: number } | null
  readonly talking: boolean
  readonly busyWithWelcomeOrSocial: boolean
}

export type OwnerSocialState = 'none' | 'waiting' | 'chatting'

export type OwnerActorState = {
  readonly active: boolean
  readonly wx: number
  readonly wz: number
  readonly y: number
  readonly moveDx: number
  readonly moveDz: number
  readonly zone: 'indoor' | 'outdoor'
  readonly cell: { readonly x: number; readonly z: number } | null
  readonly occupiedFurnitureUid: number | null
  readonly freeForSocial: boolean
  readonly welcomeArrived: boolean
  readonly socialState: OwnerSocialState
}

export type HouseOwnerController = {
  readonly root: T.Group
  isActive: () => boolean
  setActive: (active: boolean) => void
  setAppearance: (appearance: ManorOwner3DAppearance) => void
  setShadowOpacity: (indoorOpacity: number, outdoorOpacity?: number) => void
  setLayoutHidden: (hidden: boolean, latestInterior?: HouseInterior) => void
  syncInterior: (interior: HouseInterior, editPreview?: InteriorEditPreview | null) => void
  stageWelcomeOutside: () => void
  startWelcomeWalkIn: () => void
  startWelcomeGreet: (robotWx: number, robotWz: number, durationSec: number) => void
  finishWelcome: () => void
  startSocialWait: (robotWx: number, robotWz: number) => void
  startSocialChat: (robotWx: number, robotWz: number, durationSec: number) => void
  cancelSocial: () => void
  update: (
    dt: number,
    timeSec: number,
    timePeriod: RobotTimePeriod,
    peer?: OwnerPeerContext | null,
    cameraAngle?: number,
  ) => void
  getActorState: () => OwnerActorState
  getNav: () => InteriorNavigator
  dispose: () => void
}

type OwnerState =
  | 'HIDDEN'
  | 'WELCOME_WAIT'
  | 'WELCOME_WALK_IN'
  | 'WELCOME_GREET'
  | 'IDLE'
  | 'WALK'
  | 'WANDER_PAUSE'
  | 'LOOK_WINDOW'
  | 'ADMIRE'
  | 'SLEEP_ENTER'
  | 'SLEEP'
  | 'SLEEP_EXIT'
  | 'USE_ENTER'
  | 'USE'
  | 'USE_EXIT'
  | 'SOCIAL_WAIT'
  | 'SOCIAL_CHAT'
  | 'SLIDE_ESCAPE'

type OwnerTargetKind = 'wander' | 'lookWindow' | 'admire' | 'sleep' | 'use'

type SleepPlan = {
  bedUid: number
  bedId: string
  bedX: number
  bedZ: number
  bedTurn: number
  approachCell: { x: number; z: number }
  approachWx: number
  approachWz: number
  approachFaceYaw: number
  sleepWx: number
  sleepWy: number
  sleepWz: number
  sleepRy: number
}

type UsePlan = {
  uid: number
  id: string
  x: number
  z: number
  turn: number
  spec: UseSpec
  slotIndex: number
  slot: UseSlot
  // The use spot lies on the furniture's own cells.
  onFurniture: boolean
  approachCell: { x: number; z: number }
  approachWx: number
  approachWz: number
  approachFaceYaw: number
  useWx: number
  useWz: number
  useYaw: number
}

type OwnerTarget = {
  key: string
  kind: OwnerTargetKind
  point: NavPoint
  faceYaw: number
  furnitureUid?: number
  furnitureId?: string
  sleepPlan?: SleepPlan
  usePlan?: UsePlan
}

type OwnerRig = {
  mesh: T.SkinnedMesh
  seatedMesh: T.SkinnedMesh
  fadeWarmupMesh: T.SkinnedMesh
  skeleton: T.Skeleton
  hips: T.Bone
  body: T.Bone
  head: T.Bone
  left: T.Bone
  right: T.Bone
  legL: T.Bone
  legR: T.Bone
  shinL: T.Bone
  shinR: T.Bone
  phase: number
}

type BedSleepSpec = {
  readonly slots: readonly number[]
  readonly anchorZ: number
  readonly surfaceY: number
}

// 5 款床实测精确睡位表（局部 -Z 床头、+Z 床尾）
const BED_SLEEP_SPECS: Readonly<Record<string, BedSleepSpec>> = Object.freeze({
  bbOakSingle: { slots: [0], anchorZ: 1.18, surfaceY: 1.16 },
  bbCozyDouble: { slots: [-0.74, 0.74], anchorZ: 1.16, surfaceY: 1.18 },
  bbFrenchIron: { slots: [-0.80, 0.80], anchorZ: 1.18, surfaceY: 1.16 },
  bbCanopyGrand: { slots: [-0.80, 0.80], anchorZ: 0.42, surfaceY: 1.22 },
  bbTatamiLow: { slots: [-0.68, 0.68], anchorZ: 1.14, surfaceY: 0.80 },
})

const OWNER_SCALE = 0.90
const HIP_HEIGHT = 0.892
const CYCLE_LENGTH = 1.6
const TAU = Math.PI * 2
const HALF_PI = Math.PI / 2

const WALK_SPEED = 2.35
const STEP_SPEED = 2.0
const TURN_RATE = 8.6
const SLEEP_TRANSITION_SEC = 0.90
const USE_TRANSITION_SEC = 0.90
const USE_WALK_SPEED = 1.6
const USE_TURN_SEC = 0.45
const USE_GAIT_EASE_SEC = 0.9
// Redraw once the last prop has left the furniture.
const USE_SHADOW_DELAY = 1.25
const USE_FOOT_RADIUS = 0.35
const USE_ROBOT_CLEARANCE = 1.2
const SLEEP_HEAD_OFFSET = 2.24
const SLEEP_Y_OFFSET = 0.36
const SLIDE_ESCAPE_DURATION = 0.28
const SLIDE_ESCAPE_MAX_DIST = 4.5
const RELOCATE_POP_DURATION = 0.22
const MIN_SEPARATION = 1.90
const BLOCKED_BY_ROBOT_WAIT = 0.22
const WELCOME_THRESHOLD_INSET = 0.85

const SLEEP_Z_COLORS = [0xd8f1ff, 0xedf8ff, 0xfff5db] as const

function noPick(): void {}

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v
}

function smoothstep(x: number, edge0: number, edge1: number): number {
  const u = clamp((x - edge0) / (edge1 - edge0), 0, 1)
  return u * u * (3 - 2 * u)
}

function normalizeAngle(rad: number): number {
  let a = (rad + Math.PI) % TAU
  if (a < 0) a += TAU
  return a - Math.PI
}

function createRng(seed: number): () => number {
  let a = (seed | 0) ^ 0x5f3759df
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function appearanceKey(app: ManorOwner3DAppearance): string {
  return `${app.bodyType}|${app.skin}|${app.eyes}|${app.hair}|${app.outfit}|${app.shoes}|${app.headwear ?? ''}`
}

function cloneAppearance(app?: ManorOwner3DAppearance): ManorOwner3DAppearance {
  if (!app) {
    const fallback = defaultManorAppearance()
    return {
      bodyType: fallback.bodyType,
      skin: fallback.skin,
      eyes: fallback.eyes,
      hair: fallback.hair,
      outfit: fallback.outfit,
      shoes: fallback.shoes,
      headwear: fallback.headwear,
    }
  }
  return {
    bodyType: app.bodyType === 'body_b' ? 'body_b' : 'body_a',
    skin: app.skin,
    eyes: app.eyes,
    hair: app.hair,
    outfit: app.outfit,
    shoes: app.shoes,
    headwear: app.headwear ?? null,
  }
}

// Local vertex-colored LEGO bake matching robot-actor.ts and citizens.ts.
function bake(parts: Moulding[], skinned = false): T.BufferGeometry {
  const xyz: number[] = []
  const normals: number[] = []
  const colors: number[] = []
  const indices: number[] = []
  const joints: number[] = []
  const weights: number[] = []
  const m = new T.Matrix4()
  const normal = new T.Matrix3()
  const p = new T.Vector3()
  const c = new T.Color()

  for (const { kit, bone } of parts) {
    const source = kit.build()
    for (const piece of source.children as T.InstancedMesh[]) {
      for (let i = 0; i < piece.count; i++) {
        piece.getMatrixAt(i, m)
        piece.getColorAt(i, c)
        const length = m.getMaxScaleOnAxis()
        const shape = variant(piece.geometry, length > 0.57 ? 2 : 1)
        const attrs = shape.attributes
        const offset = xyz.length / 3
        const index = shape.getIndex()
        normal.getNormalMatrix(m)
        for (let j = 0; j < attrs.position.count; j++) {
          p.fromBufferAttribute(attrs.position, j).applyMatrix4(m)
          xyz.push(p.x, p.y, p.z)
          p.fromBufferAttribute(attrs.normal, j).applyNormalMatrix(normal)
          normals.push(p.x, p.y, p.z)
          colors.push(c.r, c.g, c.b)
          if (skinned) {
            joints.push(bone, 0, 0, 0)
            weights.push(1, 0, 0, 0)
          }
          if (!index) indices.push(offset + j)
        }
        if (index) {
          for (let j = 0; j < index.count; j++) {
            indices.push(offset + index.getX(j))
          }
        }
      }
    }
    release(source)
  }

  const g = new T.BufferGeometry()
  g.setIndex(indices)
  g.setAttribute('position', new T.Float32BufferAttribute(xyz, 3))
  g.setAttribute('normal', new T.Float32BufferAttribute(normals, 3))
  g.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  if (skinned) {
    g.setAttribute('skinIndex', new T.Uint16BufferAttribute(joints, 4))
    g.setAttribute('skinWeight', new T.Float32BufferAttribute(weights, 4))
  }
  return g
}

// Joint offsets of the figure, with the hips and legs straight.
function restJoints(b: Pick<OwnerRig, 'hips' | 'body' | 'head' | 'left' | 'right' | 'legL' | 'legR' | 'shinL' | 'shinR'>): void {
  b.hips.position.set(0, HIP_HEIGHT, 0)
  b.hips.rotation.set(0, 0, 0)
  b.body.position.set(0, 0, 0)
  b.head.position.set(0, 1.095, 0)
  b.left.position.set(-0.65, 0.861, 0)
  b.right.position.set(0.65, 0.861, 0)
  b.legL.position.set(-0.25, 0, 0)
  b.legL.rotation.set(0, 0, 0)
  b.legR.position.set(0.25, 0, 0)
  b.legR.rotation.set(0, 0, 0)
  b.shinL.position.set(0, seatedKneeY - HIP_HEIGHT, 0)
  b.shinL.rotation.set(0, 0, 0)
  b.shinR.position.set(0, seatedKneeY - HIP_HEIGHT, 0)
  b.shinR.rotation.set(0, 0, 0)
}

function stepLeg(leg: T.Bone, phase: number, walk: number, hipY: number): void {
  const lifting = phase > 0.5
  const offset = lifting ? Math.cos(TAU * (phase - 0.5)) : phase * 4 - 1
  const travel = offset * CYCLE_LENGTH * 0.25 * walk
  const edge = bootCenter + (travel < 0 ? -bootDepth : bootDepth) / 2
  const tilt =
    Math.atan2(edge, HIP_HEIGHT) +
    Math.asin(clamp((travel - edge) / Math.hypot(HIP_HEIGHT, edge), -1, 1))
  const lift = lifting ? 0.108 * Math.sin(TAU * (phase - 0.5)) ** 2 * walk : 0
  leg.rotation.x = tilt
  leg.position.y = HIP_HEIGHT * Math.cos(tilt) + edge * Math.sin(tilt) + lift - hipY
}

function createContactShadowTexture(): T.DataTexture {
  const size = 48
  const data = new Uint8Array(size * size * 4)
  for (let y = 0; y < size; y++) {
    const v = ((y + 0.5) / size) * 2 - 1
    for (let x = 0; x < size; x++) {
      const u = ((x + 0.5) / size) * 2 - 1
      const r = Math.hypot(u, v)
      const t = clamp((r - 0.16) / (0.96 - 0.16), 0, 1)
      const smooth = t * t * (3 - 2 * t)
      const alpha = Math.pow(1 - smooth, 1.5)
      const idx = (y * size + x) * 4
      data[idx] = 12
      data[idx + 1] = 16
      data[idx + 2] = 24
      data[idx + 3] = Math.round(alpha * 255)
    }
  }
  const tex = new T.DataTexture(data, size, size, T.RGBAFormat)
  tex.wrapS = T.ClampToEdgeWrapping
  tex.wrapT = T.ClampToEdgeWrapping
  tex.minFilter = T.LinearFilter
  tex.magFilter = T.LinearFilter
  tex.generateMipmaps = false
  tex.needsUpdate = true
  return tex
}

function collectPreviewBlockedCells(
  layout: HouseLayoutDef,
  editPreview?: InteriorEditPreview | null,
): Array<{ x: number; z: number }> | undefined {
  if (!editPreview || !editPreview.valid) return undefined
  if (!Object.hasOwn(furnitureById, editPreview.furnitureId)) return undefined
  const def = furnitureById[editPreview.furnitureId]
  if (def.layer !== 'solid') return undefined
  const { w, d } = furnitureSpan(def, editPreview.turn)
  const out: Array<{ x: number; z: number }> = []
  for (let dz = 0; dz < d; dz++) {
    for (let dx = 0; dx < w; dx++) {
      const cx = editPreview.x + dx
      const cz = editPreview.z + dz
      if (cx >= 0 && cx < layout.width && cz >= 0 && cz < layout.depth) {
        out.push({ x: cx, z: cz })
      }
    }
  }
  return out.length > 0 ? out : undefined
}

// Build 3 staggered LEGO voxel 'Z' glyphs mounted in world space above the sleeping owner's head.
function createSleepZPool(): {
  group: T.Group
  glyphs: T.Group[]
  materials: T.MeshBasicMaterial[]
  geometries: T.BufferGeometry[]
} {
  const group = new T.Group()
  group.name = 'house-owner-sleep-z'
  group.visible = false

  const barGeo = new T.BoxGeometry(0.24, 0.068, 0.068)
  const diagGeo = new T.BoxGeometry(0.29, 0.062, 0.064)
  const geometries: T.BufferGeometry[] = [barGeo, diagGeo]
  const materials: T.MeshBasicMaterial[] = []
  const glyphs: T.Group[] = []

  for (let i = 0; i < SLEEP_Z_COLORS.length; i++) {
    const mat = new T.MeshBasicMaterial({
      color: SLEEP_Z_COLORS[i],
      transparent: true,
      opacity: 0,
      depthWrite: false,
    })
    materials.push(mat)

    const g = new T.Group()
    g.name = `house-owner-sleep-z-${i}`

    const top = new T.Mesh(barGeo, mat)
    top.position.set(0, 0.11, 0)
    top.castShadow = false
    top.receiveShadow = false
    top.raycast = noPick

    const diag = new T.Mesh(diagGeo, mat)
    diag.rotation.z = Math.PI * 0.25
    diag.castShadow = false
    diag.receiveShadow = false
    diag.raycast = noPick

    const bot = new T.Mesh(barGeo, mat)
    bot.position.set(0, -0.11, 0)
    bot.castShadow = false
    bot.receiveShadow = false
    bot.raycast = noPick

    g.add(top, diag, bot)
    g.visible = false
    group.add(g)
    glyphs.push(g)
  }

  return { group, glyphs, materials, geometries }
}

export function createHouseOwner(opts: HouseOwnerOptions): HouseOwnerController {
  const { layout, lighting } = opts
  const rng = createRng(
    (layout.width * 31337) ^
      (layout.depth * 8191) ^
      ((opts.seed ?? 7) * 1664525 + 1013904223),
  )

  const nav = createInteriorNavigator(layout)
  nav.rebuild(opts.interior)

  const entCenterX = (layout.entrance.x + layout.entrance.span / 2) * cellSize - layout.width
  const D = layout.depth

  const root = new T.Group()
  root.name = 'house-interior-owner-root'
  root.visible = false

  const actorGroup = new T.Group()
  actorGroup.name = 'house-interior-owner-actor'
  actorGroup.rotation.order = 'YXZ'
  actorGroup.scale.setScalar(OWNER_SCALE)
  root.add(actorGroup)

  const vertexMat = createInteriorBrickMaterial(layout.width, layout.depth, 0.24, lighting, true)
  const fadeMat = createInteriorBrickMaterial(layout.width, layout.depth, 0.24, lighting, true)
  fadeMat.transparent = true
  fadeMat.depthWrite = true
  fadeMat.opacity = 1

  const contactShadowTex = createContactShadowTexture()
  const contactShadowGeo = new T.PlaneGeometry(1.55, 1.55)
  contactShadowGeo.rotateX(-HALF_PI)
  const contactShadowMat = new T.MeshBasicMaterial({
    map: contactShadowTex,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  })
  const contactShadow = new T.Mesh(contactShadowGeo, contactShadowMat)
  contactShadow.name = 'house-interior-owner-shadow'
  contactShadow.renderOrder = 3
  contactShadow.castShadow = false
  contactShadow.receiveShadow = false
  contactShadow.raycast = noPick
  root.add(contactShadow)

  const sleepZ = createSleepZPool()
  root.add(sleepZ.group)

  const usePropMat = createInteriorBrickMaterial(layout.width, layout.depth, 0.24, lighting, false)
  const useStage = createOwnerUseStage(usePropMat)

  let indoorShadowOpacity = 0.34
  let outdoorShadowOpacity = 0.34

  let disposed = false
  let active = false
  let layoutHidden = false
  let currentInterior: HouseInterior = opts.interior
  let currentAppearance: ManorOwner3DAppearance = cloneAppearance(opts.appearance)
  let currentAppearanceKey = ''
  let rig: OwnerRig | null = null

  let posX = entCenterX
  let posZ = D - WELCOME_THRESHOLD_INSET
  let posY = 0
  let yaw = Math.PI
  let pitchX = 0
  let stride = 0
  let walkAmount = 0
  let relocatePopTimer = 0
  let lastTimeSec = 0
  let lastMoveDx = 0
  let lastMoveDz = 0

  let state: OwnerState = 'HIDDEN'
  let stateTimer = 0
  let stateDuration = 2.0
  let currentTarget: OwnerTarget | null = null
  let lastTargetKey = ''
  let path: NavPoint[] = []
  let pathIndex = 0

  // Welcome & social coordination state.
  let welcomeArrived = false
  let greetFaceYaw = Math.PI
  let socialFaceYaw = 0
  let blockedByRobotTimer = 0

  // Bed sleep state.
  let activeSleep: SleepPlan | null = null
  let sleepFromX = 0
  let sleepFromZ = 0
  let sleepExitX = 0
  let sleepExitZ = 0
  let sleepExitYaw = 0
  let sleepExitResolved = false
  let sleepTransitionTimer = 0
  let sleepElapsed = 0
  let sleepDuration = 11.0
  let fadeAlpha = 1

  // Furniture use state.
  let activeUse: UsePlan | null = null
  // At the use spot in the use pose. False while entering and once the way back has begun.
  let useInPlace = false
  let useTimer = 0
  let useWalkSec = 0
  let useDuration = 10.0
  let useShadowPending = false
  let useExitResolved = false
  let useExitX = 0
  let useExitZ = 0
  let useExitYaw = 0
  const useFrame = { elapsed: 0, duration: 0, distance: 0, timeSec: 0 }

  // Slide escape state.
  let slideStartX = posX
  let slideStartZ = posZ
  let slideTarget: NavPoint = { wx: posX, wz: posZ, y: 0, zone: 'indoor' }
  let slideTimer = 0

  const reusableCell = { x: 0, z: 0 }
  const reusableState: {
    active: boolean
    wx: number
    wz: number
    y: number
    moveDx: number
    moveDz: number
    zone: 'indoor' | 'outdoor'
    cell: { x: number; z: number } | null
    occupiedFurnitureUid: number | null
    freeForSocial: boolean
    welcomeArrived: boolean
    socialState: OwnerSocialState
  } = {
    active: false,
    wx: posX,
    wz: posZ,
    y: posY,
    moveDx: 0,
    moveDz: 0,
    zone: 'indoor',
    cell: null,
    occupiedFurnitureUid: null,
    freeForSocial: false,
    welcomeArrived: false,
    socialState: 'none',
  }

  function disposeRig(): void {
    if (!rig) return
    rig.fadeWarmupMesh.removeFromParent()
    rig.seatedMesh.removeFromParent()
    rig.mesh.removeFromParent()
    rig.hips.removeFromParent()
    rig.mesh.geometry.dispose()
    rig.seatedMesh.geometry.dispose()
    rig.skeleton.dispose()
    rig = null
  }

  function buildRig(appearance: ManorOwner3DAppearance): void {
    disposeRig()
    const geometry = bake(buildManorOwnerParts(appearance, 'smile'), true)
    const seatedGeometry = bake(buildManorOwnerSeatedParts(appearance, 'smile'), true)
    const mesh = new T.SkinnedMesh(geometry, vertexMat)
    mesh.name = 'house-manor-owner-mesh'

    const joints = Array.from({ length: 8 }, () => new T.Bone())
    const [body, head, left, right, legL, legR, shinL, shinR] = joints
    const hips = new T.Bone()
    hips.add(body, legL, legR)
    body.add(head, left, right)
    legL.add(shinL)
    legR.add(shinR)
    restJoints({ hips, body, head, left, right, legL, legR, shinL, shinR })

    // Both meshes share these bones, so the bones sit beside them: a hidden mesh would hide its children.
    hips.updateMatrixWorld(true)
    const skeleton = new T.Skeleton(joints)
    mesh.bind(skeleton)
    mesh.boundingSphere = new T.Sphere(new T.Vector3(0, 1.65, 0), 2.5)
    mesh.castShadow = false
    mesh.receiveShadow = true
    mesh.raycast = noPick

    const seatedMesh = new T.SkinnedMesh(seatedGeometry, vertexMat)
    seatedMesh.name = 'house-manor-owner-seated-mesh'
    seatedMesh.bind(skeleton, mesh.bindMatrix)
    seatedMesh.boundingSphere = mesh.boundingSphere.clone()
    seatedMesh.visible = false
    seatedMesh.castShadow = false
    seatedMesh.receiveShadow = true
    seatedMesh.raycast = noPick

    // Hidden companion skinned mesh pre-compiles the transparent fade shader during prepare()
    // (without #define OPAQUE) with zero runtime draw overhead.
    const fadeWarmupMesh = new T.SkinnedMesh(geometry, fadeMat)
    fadeWarmupMesh.name = 'house-manor-owner-fade-warmup'
    fadeWarmupMesh.bind(skeleton, mesh.bindMatrix)
    fadeWarmupMesh.visible = false
    fadeWarmupMesh.castShadow = false
    fadeWarmupMesh.receiveShadow = false
    fadeWarmupMesh.raycast = noPick

    actorGroup.add(mesh, seatedMesh, fadeWarmupMesh, hips)

    rig = {
      mesh,
      seatedMesh,
      fadeWarmupMesh,
      skeleton,
      hips,
      body,
      head,
      left,
      right,
      legL,
      legR,
      shinL,
      shinR,
      phase: 17 * 2.39996,
    }
    useStage.attach({ root: actorGroup, hips, body, head, left, right, legL, legR, shinL, shinR })
    currentAppearanceKey = appearanceKey(appearance)
    applyFadeVisual(fadeAlpha)
  }

  function findSafeIndoorPoint(wx: number, wz: number): NavPoint {
    // Strictly keep the manor owner indoors when recovering from blocked spots.
    const clampedWx = clamp(wx, -layout.width + 0.5, layout.width - 0.5)
    const clampedWz = clamp(wz, -layout.depth + 0.5, layout.depth - 0.5)
    const pt = nav.findNearestSafeCell(clampedWx, clampedWz)
    if (pt.zone === 'indoor') return pt
    const ex = layout.entrance.x + Math.floor(layout.entrance.span / 2)
    const ez = layout.entrance.z
    const { wx: ewx, wz: ewz } = cellToWorld(layout, ex, Math.max(0, ez - 1))
    return nav.findNearestSafeCell(ewx, ewz)
  }

  function findEntranceIndoorPoint(): NavPoint {
    const ex = layout.entrance.x + Math.floor(layout.entrance.span / 2)
    const ez = layout.entrance.z
    const preferred: Array<{ x: number; z: number }> = [
      { x: ex, z: ez - 1 },
      { x: ex, z: ez },
      { x: ex, z: ez - 2 },
    ]
    for (const c of preferred) {
      if (!nav.isCellWalkable(c.x, c.z)) continue
      const { wx, wz } = cellToWorld(layout, c.x, c.z)
      return { wx, wz, y: 0, zone: 'indoor', cell: { x: c.x, z: c.z } }
    }
    return findSafeIndoorPoint(entCenterX, D - 1.5)
  }

  function currentIndoorNavPoint(): NavPoint {
    const raw = worldToCell(layout, posX, posZ)
    const cx = clamp(raw.x, 0, layout.width - 1)
    const cz = clamp(raw.z, 0, layout.depth - 1)
    if (nav.isCellWalkable(cx, cz)) {
      return { wx: posX, wz: posZ, y: 0, zone: 'indoor', cell: { x: cx, z: cz } }
    }
    return findSafeIndoorPoint(posX, posZ)
  }

  function applyFadeVisual(alpha: number): void {
    const a = clamp(alpha, 0, 1)
    fadeAlpha = a
    if (a < 0.999) {
      fadeMat.opacity = a
      if (rig && rig.mesh.material !== fadeMat) {
        rig.mesh.material = fadeMat
        rig.seatedMesh.material = fadeMat
      }
      actorGroup.visible = a > 0.005
    } else {
      fadeMat.opacity = 1
      if (rig && rig.mesh.material !== vertexMat) {
        rig.mesh.material = vertexMat
        rig.seatedMesh.material = vertexMat
      }
      actorGroup.visible = true
    }
  }

  function hideSleepZ(): void {
    sleepZ.group.visible = false
    for (let i = 0; i < sleepZ.glyphs.length; i++) {
      sleepZ.glyphs[i].visible = false
    }
  }

  // Put the props and the furniture's parts away. Does nothing unless a use is in progress.
  function endUse(): void {
    if (!activeUse) return
    activeUse = null
    useInPlace = false
    useShadowPending = false
    useExitResolved = false
    useStage.end()
    opts.onFurnitureShadow?.()
  }

  // Break off a use from any phase and leave the owner standing on a free cell.
  function interruptUse(): void {
    const plan = activeUse
    if (!plan) return
    const fromX = posX
    const fromZ = posZ
    let popped = fadeAlpha < 0.999 || (useInPlace && plan.spec.seated)
    if (useInPlace && plan.onFurniture) {
      posX = plan.approachWx
      posZ = plan.approachWz
    }
    const cell = worldToCell(layout, posX, posZ)
    if (!nav.isCellWalkable(cell.x, cell.z)) {
      const safe = findSafeIndoorPoint(posX, posZ)
      posX = safe.wx
      posZ = safe.wz
    }
    posY = 0
    walkAmount = 0
    if (Math.hypot(posX - fromX, posZ - fromZ) > 0.05) popped = true
    if (popped) relocatePopTimer = RELOCATE_POP_DURATION
    clearRestState()
  }

  // Reset everything sleeping or using furniture changes.
  function clearRestState(): void {
    endUse()
    activeSleep = null
    sleepExitResolved = false
    pitchX = 0
    applyFadeVisual(1)
    contactShadow.visible = true
    hideSleepZ()
  }

  // Where to stand up after resting at (restWx, restWz), facing away from it.
  function resolveExitSpot(
    plan: Pick<SleepPlan, 'approachCell' | 'approachWx' | 'approachWz'>,
    restWx: number,
    restWz: number,
    restYaw: number,
    peer?: OwnerPeerContext | null,
  ): { wx: number; wz: number; yaw: number } {
    const isFarEnoughFromPeer = (wx: number, wz: number): boolean => {
      if (!peer || !peer.active || peer.zone !== 'indoor') return true
      return Math.hypot(wx - peer.wx, wz - peer.wz) >= MIN_SEPARATION
    }

    const ac = plan.approachCell
    if (nav.isCellWalkable(ac.x, ac.z) && isFarEnoughFromPeer(plan.approachWx, plan.approachWz)) {
      const edx = plan.approachWx - restWx
      const edz = plan.approachWz - restWz
      const eyaw = edx * edx + edz * edz > 1e-4 ? Math.atan2(edx, edz) : restYaw
      return { wx: plan.approachWx, wz: plan.approachWz, yaw: eyaw }
    }

    // Try another clear nearby indoor walkable cell in the reachable approach room away from robot.
    const exitRoomId = nav.getRoomIdAtCell(ac.x, ac.z)
    let bestWx = 0
    let bestWz = 0
    let bestD2 = Infinity
    for (let z = 0; z < layout.depth; z++) {
      for (let x = 0; x < layout.width; x++) {
        if (!nav.isCellWalkable(x, z)) continue
        if (exitRoomId && nav.getRoomIdAtCell(x, z) !== exitRoomId) continue
        const { wx, wz } = cellToWorld(layout, x, z)
        if (!isFarEnoughFromPeer(wx, wz)) continue
        const d2 = (wx - plan.approachWx) ** 2 + (wz - plan.approachWz) ** 2
        if (d2 < bestD2) {
          bestD2 = d2
          bestWx = wx
          bestWz = wz
        }
      }
    }
    if (bestD2 < Infinity) {
      const edx = bestWx - restWx
      const edz = bestWz - restWz
      const eyaw = edx * edx + edz * edz > 1e-4 ? Math.atan2(edx, edz) : restYaw
      return { wx: bestWx, wz: bestWz, yaw: eyaw }
    }

    const safe = findSafeIndoorPoint(plan.approachWx, plan.approachWz)
    const edx = safe.wx - restWx
    const edz = safe.wz - restWz
    const eyaw = edx * edx + edz * edz > 1e-4 ? Math.atan2(edx, edz) : restYaw
    return { wx: safe.wx, wz: safe.wz, yaw: eyaw }
  }

  function enterIdle(minSec = 1.4, maxSec = 3.0): void {
    state = 'IDLE'
    stateTimer = 0
    stateDuration = minSec + rng() * Math.max(0, maxSec - minSec)
    currentTarget = null
    path = []
    pathIndex = 0
    blockedByRobotTimer = 0
    clearRestState()
  }

  function isBedStillIntact(plan: SleepPlan): boolean {
    const placed = nav.getFurnitureByUid(plan.bedUid)
    if (!placed) return false
    return (
      placed.id === plan.bedId &&
      placed.x === plan.bedX &&
      placed.z === plan.bedZ &&
      (((placed.turn % 4) + 4) % 4) === plan.bedTurn
    )
  }

  function isUseStillIntact(plan: UsePlan): boolean {
    const placed = nav.getFurnitureByUid(plan.uid)
    if (!placed) return false
    return (
      placed.id === plan.id &&
      placed.x === plan.x &&
      placed.z === plan.z &&
      (((placed.turn % 4) + 4) % 4) === plan.turn &&
      nav.isCellWalkable(plan.approachCell.x, plan.approachCell.z) &&
      isUseFootingClear(placed, plan.turn, plan.slot, plan.onFurniture, plan.useWx, plan.useWz)
    )
  }

  function isOnFootprint(placed: PlacedFurniture, turn: number, x: number, z: number): boolean {
    const { w, d } = furnitureSpan(furnitureById[placed.id], turn)
    return x >= placed.x && x < placed.x + w && z >= placed.z && z < placed.z + d
  }

  // Feet or seat on the floor beside the piece need every cell they touch free and in its room.
  function isUseFootingClear(
    placed: PlacedFurniture,
    turn: number,
    slot: UseSlot,
    onFurniture: boolean,
    wx: number,
    wz: number,
  ): boolean {
    if (!slot.grounded || onFurniture) return true
    const room = nav.getRoomIdAtCell(placed.x, placed.z)
    const lo = worldToCell(layout, wx - USE_FOOT_RADIUS, wz - USE_FOOT_RADIUS)
    const hi = worldToCell(layout, wx + USE_FOOT_RADIUS, wz + USE_FOOT_RADIUS)
    for (let z = lo.z; z <= hi.z; z++) {
      for (let x = lo.x; x <= hi.x; x++) {
        const center = cellToWorld(layout, x, z)
        const gapX = Math.max(0, Math.abs(wx - center.wx) - cellSize / 2)
        const gapZ = Math.max(0, Math.abs(wz - center.wz) - cellSize / 2)
        if (gapX * gapX + gapZ * gapZ >= USE_FOOT_RADIUS * USE_FOOT_RADIUS) continue
        if (isOnFootprint(placed, turn, x, z)) continue
        if (!nav.isCellWalkable(x, z) || nav.getRoomIdAtCell(x, z) !== room) return false
      }
    }
    return true
  }

  function isUsing(): boolean {
    return state === 'USE_ENTER' || state === 'USE' || state === 'USE_EXIT'
  }

  function isIndoorSegmentBlocked(ax: number, az: number, bx: number, bz: number): boolean {
    const dist = Math.hypot(bx - ax, bz - az)
    const steps = Math.max(1, Math.ceil(dist / 0.85))
    const W = layout.width
    for (let i = 1; i <= steps; i++) {
      const t = i / steps
      const sx = ax + (bx - ax) * t
      const sz = az + (bz - az) * t
      if (sx <= -W + 0.02 || sx >= W - 0.02 || sz <= -D + 0.02 || sz >= D - 0.02) continue
      const c = worldToCell(layout, sx, sz)
      if (!nav.isCellWalkable(c.x, c.z)) return true
    }
    return false
  }

  function isRemainingPathBlocked(): boolean {
    let prevX = posX
    let prevZ = posZ
    let prevIndoor = !nav.isOutdoor(posX, posZ)
    for (let i = pathIndex; i < path.length; i++) {
      const wp = path[i]
      if (wp.zone === 'indoor' && wp.cell && !nav.isCellWalkable(wp.cell.x, wp.cell.z)) {
        return true
      }
      const curIndoor = wp.zone === 'indoor' && wp.wz <= D - 0.05
      if (prevIndoor && curIndoor && isIndoorSegmentBlocked(prevX, prevZ, wp.wx, wp.wz)) {
        return true
      }
      prevX = wp.wx
      prevZ = wp.wz
      prevIndoor = curIndoor
    }
    return false
  }

  function buildSleepPlan(
    placed: PlacedFurniture,
    reachable: ReachableSet,
    avoidCell?: { readonly x: number; readonly z: number } | null,
  ): SleepPlan | null {
    const def = Object.hasOwn(furnitureById, placed.id) ? furnitureById[placed.id] : undefined
    if (!def || def.sub !== 'bedroomBed') return null
    const approach = nav.findBedApproachCell(placed, reachable, avoidCell)
    if (!approach) return null

    const turn = ((placed.turn % 4) + 4) % 4
    const span = furnitureSpan(def, turn)
    const ry = turn * HALF_PI
    const bedCenterWx = (placed.x + span.w / 2) * cellSize - layout.width
    const bedCenterWz = (placed.z + span.d / 2) * cellSize - D
    const spec: BedSleepSpec = BED_SLEEP_SPECS[placed.id] ?? {
      slots: def.w >= 2 ? [-0.72, 0.72] : [0],
      anchorZ: 1.16,
      surfaceY: 1.16,
    }
    const cs = Math.cos(ry)
    const sn = Math.sin(ry)

    let sleepWx = bedCenterWx + spec.slots[0] * cs + spec.anchorZ * sn
    let sleepWz = bedCenterWz - spec.slots[0] * sn + spec.anchorZ * cs
    let bestD2 = Infinity
    for (let i = 0; i < spec.slots.length; i++) {
      const sx = spec.slots[i]
      const cx = bedCenterWx + sx * cs + spec.anchorZ * sn
      const cz = bedCenterWz - sx * sn + spec.anchorZ * cs
      const d2 = (cx - approach.point.wx) ** 2 + (cz - approach.point.wz) ** 2
      if (d2 < bestD2) {
        bestD2 = d2
        sleepWx = cx
        sleepWz = cz
      }
    }

    return {
      bedUid: placed.uid,
      bedId: placed.id,
      bedX: placed.x,
      bedZ: placed.z,
      bedTurn: turn,
      approachCell: { x: approach.cell.x, z: approach.cell.z },
      approachWx: approach.point.wx,
      approachWz: approach.point.wz,
      approachFaceYaw: approach.faceYaw,
      sleepWx,
      sleepWy: spec.surfaceY + SLEEP_Y_OFFSET,
      sleepWz,
      sleepRy: ry,
    }
  }

  function buildUsePlan(
    placed: PlacedFurniture,
    reachable: ReachableSet,
    avoidCell?: { readonly x: number; readonly z: number } | null,
  ): UsePlan | null {
    if (!Object.hasOwn(furnitureById, placed.id)) return null
    const spec = furnitureUse(placed.id)
    if (!spec || !opts.furniturePlay?.(placed.uid)) return null
    const room = nav.getRoomIdAtCell(placed.x, placed.z)
    if (!room) return null

    const turn = ((placed.turn % 4) + 4) % 4
    const span = furnitureSpan(furnitureById[placed.id], turn)
    const ry = turn * HALF_PI
    const cs = Math.cos(ry)
    const sn = Math.sin(ry)
    const centerWx = (placed.x + span.w / 2) * cellSize - layout.width
    const centerWz = (placed.z + span.d / 2) * cellSize - D

    const plans: UsePlan[] = []
    for (let i = 0; i < spec.slots.length; i++) {
      const slot = spec.slots[i]
      const useWx = centerWx + slot.x * cs + slot.z * sn
      const useWz = centerWz - slot.x * sn + slot.z * cs
      const useCell = worldToCell(layout, useWx, useWz)
      const onFurniture = isOnFootprint(placed, turn, useCell.x, useCell.z)
      if (!isUseFootingClear(placed, turn, slot, onFurniture, useWx, useWz)) continue
      for (const from of slot.from) {
        const cell = worldToCell(
          layout,
          centerWx + from.x * cs + from.z * sn,
          centerWz - from.x * sn + from.z * cs,
        )
        if (!nav.isCellWalkable(cell.x, cell.z)) continue
        if (!reachable.indoorCells.has(`${cell.x},${cell.z}`)) continue
        if (nav.getRoomIdAtCell(cell.x, cell.z) !== room) continue
        if (avoidCell && cell.x === avoidCell.x && cell.z === avoidCell.z) continue
        const { wx, wz } = cellToWorld(layout, cell.x, cell.z)
        plans.push({
          uid: placed.uid,
          id: placed.id,
          x: placed.x,
          z: placed.z,
          turn,
          spec,
          slotIndex: i,
          slot,
          onFurniture,
          approachCell: cell,
          approachWx: wx,
          approachWz: wz,
          approachFaceYaw: Math.atan2(centerWx - wx, centerWz - wz),
          useWx,
          useWz,
          useYaw: normalizeAngle(ry + slot.yaw),
        })
        break
      }
    }
    if (plans.length === 0) return null
    return plans[plans.length > 1 ? Math.floor(rng() * plans.length) : 0]
  }

  function buildAdmireTarget(
    placed: PlacedFurniture,
    reachable: ReachableSet,
    avoidCell?: { readonly x: number; readonly z: number } | null,
  ): OwnerTarget | null {
    const def = Object.hasOwn(furnitureById, placed.id) ? furnitureById[placed.id] : undefined
    if (!def || def.layer === 'ceiling') return null
    const turn = ((placed.turn % 4) + 4) % 4
    const { w, d } = furnitureSpan(def, turn)
    const furnRoom = nav.getRoomIdAtCell(placed.x, placed.z)
    if (!furnRoom) return null

    const minWx = placed.x * cellSize - layout.width
    const maxWx = (placed.x + w) * cellSize - layout.width
    const minWz = placed.z * cellSize - D
    const maxWz = (placed.z + d) * cellSize - D
    const centerWx = (minWx + maxWx) / 2
    const centerWz = (minWz + maxWz) / 2

    const isUsable = (x: number, z: number): boolean =>
      nav.isCellWalkable(x, z) &&
      reachable.indoorCells.has(`${x},${z}`) &&
      nav.getRoomIdAtCell(x, z) === furnRoom &&
      (!avoidCell || x !== avoidCell.x || z !== avoidCell.z)

    const candidates: Array<{ x: number; z: number }> = []
    if (def.layer === 'floor' || def.layer === 'wall') {
      for (let dz = 0; dz < d; dz++) {
        for (let dx = 0; dx < w; dx++) {
          const cx = placed.x + dx
          const cz = placed.z + dz
          if (isUsable(cx, cz)) candidates.push({ x: cx, z: cz })
        }
      }
    } else {
      // Collect perimeter cells around the solid furniture piece.
      for (let dx = 0; dx < w; dx++) {
        if (isUsable(placed.x + dx, placed.z + d)) candidates.push({ x: placed.x + dx, z: placed.z + d })
        if (isUsable(placed.x + dx, placed.z - 1)) candidates.push({ x: placed.x + dx, z: placed.z - 1 })
      }
      for (let dz = 0; dz < d; dz++) {
        if (isUsable(placed.x + w, placed.z + dz)) candidates.push({ x: placed.x + w, z: placed.z + dz })
        if (isUsable(placed.x - 1, placed.z + dz)) candidates.push({ x: placed.x - 1, z: placed.z + dz })
      }
    }
    if (candidates.length === 0) return null

    let best = candidates[0]
    let bestD2 = Infinity
    for (const c of candidates) {
      const { wx, wz } = cellToWorld(layout, c.x, c.z)
      const d2 = (wx - centerWx) ** 2 + (wz - centerWz) ** 2
      if (d2 < bestD2) {
        bestD2 = d2
        best = c
      }
    }
    const { wx, wz } = cellToWorld(layout, best.x, best.z)
    const tx = clamp(wx, minWx, maxWx)
    const tz = clamp(wz, minWz, maxWz)
    const dx = tx - wx
    const dz = tz - wz
    const faceYaw =
      dx * dx + dz * dz > 1e-5
        ? Math.atan2(dx, dz)
        : Math.atan2(centerWx - wx, centerWz - wz)

    return {
      key: `owner:admire:${placed.uid}`,
      kind: 'admire',
      furnitureUid: placed.uid,
      furnitureId: placed.id,
      point: { wx, wz, y: 0, zone: 'indoor', cell: best },
      faceYaw,
    }
  }

  function pickNextIndoorTarget(
    timePeriod: RobotTimePeriod,
    avoidCell?: { readonly x: number; readonly z: number } | null,
  ): { target: OwnerTarget; path: NavPoint[] } | null {
    const curPt = currentIndoorNavPoint()
    if (!curPt.cell) return null
    const reachable = nav.computeReachable(curPt)
    if (reachable.componentSize === 0) return null

    // 1. Sleep targets (reachable bedroomBed items)
    const sleepTargets: OwnerTarget[] = []
    // 2. Furniture the owner can use, and admire targets for the rest
    const useTargets: OwnerTarget[] = []
    const admireTargets: OwnerTarget[] = []
    for (const placed of nav.getFurnitureList()) {
      const def = Object.hasOwn(furnitureById, placed.id) ? furnitureById[placed.id] : undefined
      if (!def) continue
      if (def.sub === 'bedroomBed') {
        const plan = buildSleepPlan(placed, reachable, avoidCell)
        if (plan) {
          sleepTargets.push({
            key: `owner:sleep:${placed.uid}`,
            kind: 'sleep',
            furnitureUid: placed.uid,
            furnitureId: placed.id,
            point: {
              wx: plan.approachWx,
              wz: plan.approachWz,
              y: 0,
              zone: 'indoor',
              cell: plan.approachCell,
            },
            faceYaw: plan.approachFaceYaw,
            sleepPlan: plan,
          })
        }
      } else {
        const plan = buildUsePlan(placed, reachable, avoidCell)
        if (plan) {
          useTargets.push({
            key: `owner:use:${placed.uid}`,
            kind: 'use',
            furnitureUid: placed.uid,
            furnitureId: placed.id,
            point: {
              wx: plan.approachWx,
              wz: plan.approachWz,
              y: 0,
              zone: 'indoor',
              cell: plan.approachCell,
            },
            faceYaw: plan.approachFaceYaw,
            usePlan: plan,
          })
          continue
        }
        const admire = buildAdmireTarget(placed, reachable, avoidCell)
        if (admire) admireTargets.push(admire)
      }
    }

    // 3. Indoor window view targets
    const windowTargets: OwnerTarget[] = []
    for (const win of nav.getWindowCandidates()) {
      if (!reachable.indoorCells.has(`${win.x},${win.z}`)) continue
      if (avoidCell && win.x === avoidCell.x && win.z === avoidCell.z) continue
      const { wx, wz } = cellToWorld(layout, win.x, win.z)
      windowTargets.push({
        key: `owner:win:${win.key}`,
        kind: 'lookWindow',
        point: { wx, wz, y: 0, zone: 'indoor', cell: { x: win.x, z: win.z } },
        faceYaw: win.faceYaw,
      })
    }

    // 4. Indoor room wander targets
    const wanderTargets: OwnerTarget[] = []
    const allCells = Array.from(reachable.indoorCells)
    const sampleCount = Math.min(allCells.length, 10)
    for (let i = 0; i < sampleCount; i++) {
      const idx = Math.floor(rng() * allCells.length)
      const [xs, zs] = allCells[idx].split(',')
      const x = Number(xs)
      const z = Number(zs)
      if (avoidCell && x === avoidCell.x && z === avoidCell.z) continue
      const { wx, wz } = cellToWorld(layout, x, z)
      wanderTargets.push({
        key: `owner:wander:${x},${z}`,
        kind: 'wander',
        point: { wx, wz, y: 0, zone: 'indoor', cell: { x, z } },
        faceYaw: (rng() * 2 - 1) * Math.PI,
      })
    }

    const isLate = timePeriod === 'evening' || timePeriod === 'night'
    const sleepWeight = isLate ? 0.42 : 0.22
    const remainingWeight = 1 - (sleepTargets.length > 0 ? sleepWeight : 0)

    type Bucket = { weight: number; items: OwnerTarget[] }
    const buckets: Bucket[] = []
    if (sleepTargets.length > 0) buckets.push({ weight: sleepWeight, items: sleepTargets })
    const canUse = useTargets.length > 0
    if (canUse) buckets.push({ weight: remainingWeight * 0.42, items: useTargets })
    if (admireTargets.length > 0) buckets.push({ weight: remainingWeight * (canUse ? 0.14 : 0.42), items: admireTargets })
    if (windowTargets.length > 0) buckets.push({ weight: remainingWeight * (canUse ? 0.16 : 0.22), items: windowTargets })
    if (wanderTargets.length > 0) buckets.push({ weight: remainingWeight * (canUse ? 0.28 : 0.36), items: wanderTargets })
    if (buckets.length === 0) return null

    const isFarFromAvoid = (it: OwnerTarget): boolean => {
      if (!avoidCell || !it.point.cell) return true
      return Math.abs(it.point.cell.x - avoidCell.x) + Math.abs(it.point.cell.z - avoidCell.z) >= 2
    }

    const tryPick = (
      allowRepeat: boolean,
      preferFar: boolean,
    ): { target: OwnerTarget; path: NavPoint[] } | null => {
      const activeBuckets = buckets
        .map((b) => ({
          weight: b.weight,
          items: b.items.filter(
            (it) =>
              (allowRepeat || it.key !== lastTargetKey) &&
              (!preferFar || isFarFromAvoid(it)),
          ),
        }))
        .filter((b) => b.items.length > 0)
      if (activeBuckets.length === 0) return null

      const tried = new Set<string>()
      for (let attempt = 0; attempt < 12; attempt++) {
        let total = 0
        for (const b of activeBuckets) total += b.weight
        let r = rng() * total
        let chosen = activeBuckets[activeBuckets.length - 1]
        for (const b of activeBuckets) {
          r -= b.weight
          if (r <= 0) {
            chosen = b
            break
          }
        }
        const cand = chosen.items[Math.floor(rng() * chosen.items.length)]
        if (!cand || tried.has(cand.key) || !cand.point.cell) continue
        tried.add(cand.key)
        const found = nav.findIndoorPath(curPt.cell!, cand.point.cell, avoidCell)
        if (found && found.length > 0) {
          return { target: cand, path: found }
        }
      }

      // Deterministic scan still strictly avoiding avoidCell (never route through the robot).
      for (const b of activeBuckets) {
        for (const cand of b.items) {
          if (tried.has(cand.key) || !cand.point.cell) continue
          tried.add(cand.key)
          const found = nav.findIndoorPath(curPt.cell!, cand.point.cell, avoidCell)
          if (found && found.length > 0) {
            return { target: cand, path: found }
          }
        }
      }
      return null
    }

    if (avoidCell) {
      return (
        tryPick(false, true) ??
        tryPick(true, true) ??
        tryPick(false, false) ??
        tryPick(true, false)
      )
    }
    return tryPick(false, false) ?? tryPick(true, false)
  }

  function turnToward(target: number, dt: number): void {
    const diff = normalizeAngle(target - yaw)
    yaw = normalizeAngle(yaw + diff * Math.min(1, 1 - Math.exp(-dt * TURN_RATE)))
  }

  // One step of the straight leg between the approach cell and a use spot. True once there.
  function stepUseWalk(toX: number, toY: number, toZ: number, dt: number): boolean {
    const dx = toX - posX
    const dz = toZ - posZ
    const dist = Math.hypot(dx, dz)
    const step = USE_WALK_SPEED * dt
    if (dist <= step + 1e-3) {
      posX = toX
      posY = toY
      posZ = toZ
      stride += dist
      walkAmount = Math.max(0, walkAmount - dt * 6.0)
      return true
    }
    turnToward(Math.atan2(dx, dz), dt)
    const share = step / dist
    posX += dx * share
    posY += (toY - posY) * share
    posZ += dz * share
    stride += step
    walkAmount = Math.min(1, walkAmount + dt * 5.5)
    return false
  }

  function startUse(plan: UsePlan, peer?: OwnerPeerContext | null): boolean {
    if (!isUseStillIntact(plan)) return false
    if (
      peer?.active &&
      peer.zone === 'indoor' &&
      Math.hypot(peer.wx - plan.useWx, peer.wz - plan.useWz) < USE_ROBOT_CLEARANCE
    ) {
      return false
    }
    const play = opts.furniturePlay?.(plan.uid)
    if (!play) return false

    activeUse = plan
    useInPlace = false
    useExitResolved = false
    useShadowPending = true
    useTimer = 0
    useWalkSec = Math.hypot(plan.useWx - posX, plan.useWz - posZ) / USE_WALK_SPEED + USE_TURN_SEC
    useDuration = plan.spec.minSec + rng() * Math.max(0, plan.spec.maxSec - plan.spec.minSec)
    useFrame.elapsed = 0
    useFrame.duration = useDuration
    useFrame.distance = 0
    if (plan.spec.entry === 'fade') walkAmount = 0
    applyFadeVisual(1)
    useStage.begin(plan.id, plan.slotIndex, play)
    useStage.settle(0)
    state = 'USE_ENTER'
    return true
  }

  function takeUseSpot(plan: UsePlan): void {
    posX = plan.useWx
    posY = plan.slot.y
    posZ = plan.useWz
    useInPlace = true
  }

  function enterArrivalBehavior(target: OwnerTarget, peer?: OwnerPeerContext | null): void {
    path = []
    pathIndex = 0
    blockedByRobotTimer = 0

    if (target.kind === 'sleep' && target.sleepPlan) {
      if (!isBedStillIntact(target.sleepPlan)) {
        enterIdle(0.5, 1.0)
        return
      }
      activeSleep = target.sleepPlan
      sleepFromX = posX
      sleepFromZ = posZ
      sleepExitResolved = false
      sleepTransitionTimer = 0
      sleepElapsed = 0
      sleepDuration = 8.0 + rng() * 8.0
      walkAmount = 0
      applyFadeVisual(1)
      state = 'SLEEP_ENTER'
      return
    }

    if (target.kind === 'use' && target.usePlan) {
      if (!startUse(target.usePlan, peer)) enterIdle(0.4, 0.8)
      return
    }

    if (target.kind === 'lookWindow') {
      state = 'LOOK_WINDOW'
      stateTimer = 0
      stateDuration = 3.0 + rng() * 2.0
      return
    }

    if (target.kind === 'admire') {
      state = 'ADMIRE'
      stateTimer = 0
      stateDuration = 2.8 + rng() * 2.0
      return
    }

    state = 'WANDER_PAUSE'
    stateTimer = 0
    stateDuration = 2.0 + rng() * 2.0
  }

  function triggerEscape(safe: NavPoint): void {
    clearRestState()
    path = []
    pathIndex = 0
    currentTarget = null
    blockedByRobotTimer = 0

    const dist = Math.hypot(safe.wx - posX, safe.wz - posZ)
    if (dist > 0.05 && dist <= SLIDE_ESCAPE_MAX_DIST) {
      state = 'SLIDE_ESCAPE'
      slideStartX = posX
      slideStartZ = posZ
      slideTarget = safe
      slideTimer = 0
    } else {
      posX = safe.wx
      posZ = safe.wz
      posY = 0
      relocatePopTimer = RELOCATE_POP_DURATION
      walkAmount = 0
      enterIdle(0.5, 0.9)
      applyPoseAndTransforms(lastTimeSec, 0, 0)
    }
  }

  function updateSleepZVisuals(cameraAngle: number): void {
    if (state !== 'SLEEP' || !activeSleep) {
      hideSleepZ()
      return
    }
    const ry = activeSleep.sleepRy
    const headWx = activeSleep.sleepWx - SLEEP_HEAD_OFFSET * Math.sin(ry)
    const headWz = activeSleep.sleepWz - SLEEP_HEAD_OFFSET * Math.cos(ry)
    const headWy = activeSleep.sleepWy + 0.62

    sleepZ.group.visible = true
    sleepZ.group.position.set(headWx, headWy, headWz)

    const count = sleepZ.glyphs.length
    for (let i = 0; i < count; i++) {
      const cycle = (sleepElapsed * 0.42 + i / count) % 1
      const fadeIn = smoothstep(cycle, 0, 0.2)
      const fadeOut = 1 - smoothstep(cycle, 0.68, 1.0)
      const alpha = fadeIn * fadeOut * 0.92
      const glyph = sleepZ.glyphs[i]
      const mat = sleepZ.materials[i]
      if (alpha <= 0.01) {
        glyph.visible = false
        continue
      }
      glyph.visible = true
      mat.opacity = alpha
      const driftX = Math.sin(cycle * TAU + i * 1.4) * 0.14
      const driftZ = Math.cos(cycle * TAU * 0.7 + i) * 0.08
      glyph.position.set(driftX, cycle * 1.15, driftZ)
      glyph.rotation.set(0, cameraAngle, 0.12 * Math.sin(cycle * TAU))
      const sc = 0.56 + 0.54 * smoothstep(cycle, 0, 0.36)
      glyph.scale.setScalar(sc)
    }
  }

  function applyPoseAndTransforms(timeSec: number, dt: number, cameraAngle: number): void {
    if (!rig) return

    const halfTrans = SLEEP_TRANSITION_SEC * 0.5
    const isLyingPose =
      state === 'SLEEP' ||
      (state === 'SLEEP_ENTER' && sleepTransitionTimer >= halfTrans) ||
      (state === 'SLEEP_EXIT' && sleepTransitionTimer < halfTrans)

    // A use action may have moved any joint last frame.
    restJoints(rig)

    const isSeatedPose = useInPlace && activeUse !== null && activeUse.spec.seated
    if (rig.seatedMesh.visible !== isSeatedPose) {
      rig.seatedMesh.visible = isSeatedPose
      rig.mesh.visible = !isSeatedPose
    }

    if (isSeatedPose) {
      const idle = Math.sin(timeSec * 1.38 + rig.phase)
      rig.legL.rotation.x = -HALF_PI
      rig.legR.rotation.x = -HALF_PI
      rig.shinL.rotation.x = HALF_PI
      rig.shinR.rotation.x = HALF_PI
      rig.body.rotation.set(0.011 * idle, 0, 0)
      rig.head.rotation.set(0.024 * idle, 0, -0.012 * idle)
      rig.left.rotation.set(0, 0, -0.019)
      rig.right.rotation.set(0, 0, 0.019)
    } else if (isLyingPose) {
      const breath = Math.sin(timeSec * 1.45 + rig.phase)
      rig.hips.position.y = HIP_HEIGHT + 0.012 * breath
      rig.legL.rotation.set(0, 0, 0)
      rig.legL.position.y = 0
      rig.legR.rotation.set(0, 0, 0)
      rig.legR.position.y = 0
      rig.body.rotation.set(0.022 * breath, 0, 0)
      rig.head.rotation.set(
        0.10 + 0.02 * breath,
        0.04 * Math.sin(timeSec * 0.55 + rig.phase),
        0,
      )
      rig.left.rotation.set(0.04, 0, -0.04)
      rig.right.rotation.set(0.04, 0, 0.04)
    } else {
      const walk = T.MathUtils.smoothstep(walkAmount, 0, 1)
      const cycle = (((stride / CYCLE_LENGTH) % 1) + 1) % 1
      const swing = Math.cos(TAU * cycle) * walk
      const idle = Math.sin(timeSec * 1.38 + rig.phase)
      const glance = Math.sin(timeSec * 0.72 + rig.phase)

      rig.hips.position.y = HIP_HEIGHT + 0.052 * swing * swing
      stepLeg(rig.legL, cycle, walk, rig.hips.position.y)
      stepLeg(rig.legR, (cycle + 0.5) % 1, walk, rig.hips.position.y)
      rig.body.rotation.set(0.011 * idle, -0.039 * swing, 0)
      rig.head.rotation.set(0.024 * idle, 0.16 * glance * (1 - walk * 0.75), -0.012 * idle)
      rig.left.rotation.set(0.163 * swing, 0, -0.019)
      rig.right.rotation.set(-0.163 * swing, 0, 0.019)

      if (isUsing()) {
        // The action aims the head. Ease the idle glance out on the way in and back on the way out.
        const wayOut = activeUse?.spec.entry === 'fade' ? USE_TRANSITION_SEC : useWalkSec
        rig.head.rotation.y *=
          state === 'USE_ENTER'
            ? 1 - smoothstep(useTimer, 0, 0.4)
            : state === 'USE_EXIT'
              ? smoothstep(useTimer, wayOut - 0.4, wayOut)
              : 0
      } else if (state === 'WELCOME_GREET') {
        const p = clamp(stateTimer / Math.max(0.1, stateDuration), 0, 1)
        const env = smoothstep(p, 0, 0.16) * (1 - smoothstep(p, 0.82, 1))
        // Warm polite nod back to the bowing robot.
        const nodPulse =
          smoothstep(p, 0.18, 0.42) * (1 - smoothstep(p, 0.52, 0.78))
        rig.body.rotation.x += 0.08 * nodPulse
        rig.head.rotation.x += 0.22 * nodPulse
        rig.head.rotation.y *= 1 - env
        rig.right.rotation.x -= 0.26 * env
        rig.right.rotation.z += 0.08 * env
      } else if (state === 'WANDER_PAUSE') {
        const p = clamp(stateTimer / Math.max(0.1, stateDuration), 0, 1)
        const env = smoothstep(p, 0, 0.18) * (1 - smoothstep(p, 0.82, 1))
        const lookScan = Math.sin(stateTimer * 1.35)
        const mildNod = Math.max(0, Math.sin(stateTimer * 2.4)) * 0.07
        rig.body.rotation.y += 0.06 * lookScan * env
        rig.head.rotation.x += mildNod * env
        rig.head.rotation.y = 0.26 * lookScan * env + rig.head.rotation.y * (1 - env)
      } else if (state === 'LOOK_WINDOW') {
        const p = clamp(stateTimer / Math.max(0.1, stateDuration), 0, 1)
        const env = smoothstep(p, 0, 0.16) * (1 - smoothstep(p, 0.84, 1))
        const gaze = Math.sin(stateTimer * 1.1)
        rig.body.rotation.x -= 0.02 * env
        rig.body.rotation.y += 0.07 * gaze * env
        rig.head.rotation.x -= 0.07 * env
        rig.head.rotation.y = 0.24 * gaze * env + rig.head.rotation.y * (1 - env)
        rig.left.rotation.x -= 0.12 * env
        rig.right.rotation.x -= 0.12 * env
      } else if (state === 'ADMIRE') {
        const p = clamp(stateTimer / Math.max(0.1, stateDuration), 0, 1)
        const env = smoothstep(p, 0, 0.16) * (1 - smoothstep(p, 0.84, 1))
        const scan = Math.sin(stateTimer * 1.45)
        const gesture =
          smoothstep(p, 0.26, 0.42) * (1 - smoothstep(p, 0.62, 0.78))
        rig.body.rotation.y += 0.08 * scan * env
        rig.head.rotation.x += (0.04 + 0.07 * Math.max(0, Math.sin(stateTimer * 2.6))) * env
        rig.head.rotation.y = 0.22 * scan * env + rig.head.rotation.y * (1 - env)
        rig.right.rotation.x -= (0.16 + 0.56 * gesture) * env
        rig.right.rotation.z += (0.05 + 0.12 * gesture) * env
      } else if (state === 'SOCIAL_CHAT') {
        const p = clamp(stateTimer / Math.max(0.1, stateDuration), 0, 1)
        const env = smoothstep(p, 0, 0.14) * (1 - smoothstep(p, 0.86, 1))
        const waveCycle = (stateTimer * 0.48) % 1
        const wave =
          smoothstep(waveCycle, 0.05, 0.18) * (1 - smoothstep(waveCycle, 0.42, 0.58))
        const talkGesture = Math.max(0, Math.sin(stateTimer * 3.1))
        const nod = Math.max(0, Math.sin(stateTimer * 2.8 + 0.7))
        const sway = Math.sin(stateTimer * 1.5)
        rig.body.rotation.y += 0.09 * sway * env
        rig.body.rotation.x += 0.03 * nod * env
        rig.head.rotation.x += (0.04 + 0.12 * nod) * env
        rig.head.rotation.y = 0.08 * Math.sin(stateTimer * 1.2) * env + rig.head.rotation.y * (1 - env)
        rig.head.rotation.z += 0.07 * sway * env
        rig.right.rotation.x -= (0.34 + 1.28 * wave + 0.18 * talkGesture) * env
        rig.right.rotation.z += (0.12 + 0.22 * Math.sin(stateTimer * 7.4) * wave) * env
        rig.left.rotation.x -= (0.22 + 0.28 * Math.max(0, Math.sin(stateTimer * 2.4 + 1.5))) * env
        rig.left.rotation.z -= 0.08 * env
      }
    }

    actorGroup.position.set(posX, posY, posZ)
    actorGroup.rotation.set(pitchX, yaw, 0)
    if (relocatePopTimer > 0) {
      relocatePopTimer = Math.max(0, relocatePopTimer - dt)
      const u = 1 - relocatePopTimer / RELOCATE_POP_DURATION
      const pop = 0.65 + 0.35 * (u * u * (3 - 2 * u))
      actorGroup.scale.setScalar(OWNER_SCALE * pop)
    } else {
      actorGroup.scale.setScalar(OWNER_SCALE)
    }

    // The action plays over the base pose. A faded entry shows its first frame, a faded exit holds its last.
    if (useInPlace) {
      useFrame.timeSec = timeSec
      useStage.pose(useFrame)
    }

    const isOutdoorPos = nav.isOutdoor(posX, posZ)
    const isOffFloor = isLyingPose || (useInPlace && activeUse !== null && !activeUse.slot.grounded)
    contactShadow.visible = !isOffFloor && fadeAlpha > 0.005
    // Sitting on the floor puts the figure's origin below it.
    contactShadow.position.set(posX, (isSeatedPose ? 0 : posY) + 0.015, posZ)
    const breathShadow =
      walkAmount > 0.01
        ? 1 + 0.04 * Math.abs(Math.sin(stride * 3.5))
        : 1 + 0.016 * Math.sin(timeSec * 1.38 + rig.phase)
    contactShadow.scale.set(breathShadow, 1, breathShadow)
    const baseShadowOpacity = isOutdoorPos ? outdoorShadowOpacity : indoorShadowOpacity
    contactShadowMat.opacity = baseShadowOpacity * fadeAlpha

    updateSleepZVisuals(cameraAngle)
  }

  function setActive(nextActive: boolean): void {
    if (disposed) return
    const next = Boolean(nextActive)
    if (!next) interruptUse()
    active = next
    if (!active) {
      root.visible = false
      state = 'HIDDEN'
      currentTarget = null
      path = []
      pathIndex = 0
      walkAmount = 0
      stride = 0
      welcomeArrived = false
      lastMoveDx = 0
      lastMoveDz = 0
      clearRestState()
      return
    }
    if (!layoutHidden) {
      root.visible = true
      if (state === 'HIDDEN') {
        const safe = findEntranceIndoorPoint()
        posX = safe.wx
        posZ = safe.wz
        posY = 0
        yaw = Math.PI
        enterIdle(0.4, 0.9)
        applyPoseAndTransforms(lastTimeSec, 0, 0)
      }
    }
  }

  function stageWelcomeOutside(): void {
    if (disposed) return
    active = true
    layoutHidden = false
    clearRestState()
    posX = entCenterX
    posZ = D + 2.05
    posY = nav.groundYAt(posX, posZ)
    yaw = Math.PI
    pitchX = 0
    walkAmount = 0
    stride = 0
    relocatePopTimer = 0
    path = []
    pathIndex = 0
    currentTarget = null
    welcomeArrived = false
    blockedByRobotTimer = 0
    lastMoveDx = 0
    lastMoveDz = 0
    state = 'WELCOME_WAIT'
    root.visible = true
    applyPoseAndTransforms(lastTimeSec, 0, 0)
  }

  function startWelcomeWalkIn(): void {
    if (disposed || !active) return
    layoutHidden = false
    root.visible = true
    welcomeArrived = false
    interruptUse()
    clearRestState()
    path = [
      { wx: entCenterX, wz: D + 1.4, y: nav.groundYAt(entCenterX, D + 1.4), zone: 'outdoor' },
      { wx: entCenterX, wz: D + 0.8, y: 0, zone: 'outdoor' },
      { wx: entCenterX, wz: D + 0.4, y: 0, zone: 'indoor' },
      { wx: entCenterX, wz: D - WELCOME_THRESHOLD_INSET, y: 0, zone: 'indoor' },
    ]
    pathIndex = 0
    while (
      pathIndex < path.length - 1 &&
      path[pathIndex].wz >= posZ - 0.05
    ) {
      pathIndex++
    }
    state = 'WELCOME_WALK_IN'
  }

  function startWelcomeGreet(robotWx: number, robotWz: number, durationSec: number): void {
    if (disposed || !active) return
    interruptUse()
    const dx = robotWx - posX
    const dz = robotWz - posZ
    greetFaceYaw = dx * dx + dz * dz > 1e-4 ? Math.atan2(dx, dz) : Math.PI
    path = []
    pathIndex = 0
    stateTimer = 0
    stateDuration = Math.max(0.5, durationSec)
    state = 'WELCOME_GREET'
  }

  function finishWelcome(): void {
    if (disposed || !active) return
    interruptUse()
    welcomeArrived = false
    // If interrupted while still outside or on the steps, walk cleanly inside first.
    if (posZ > D - 0.55) {
      const indoorEntry = findEntranceIndoorPoint()
      path = [
        { wx: entCenterX, wz: D + 0.8, y: 0, zone: 'outdoor' },
        { wx: entCenterX, wz: D - WELCOME_THRESHOLD_INSET, y: 0, zone: 'indoor' },
        indoorEntry,
      ]
      pathIndex = 0
      while (pathIndex < path.length - 1 && path[pathIndex].wz >= posZ - 0.05) {
        pathIndex++
      }
      currentTarget = {
        key: 'owner:welcomeEnter',
        kind: 'wander',
        point: indoorEntry,
        faceYaw: Math.PI,
      }
      state = 'WALK'
      return
    }
    enterIdle(0.15, 0.35)
  }

  function startSocialWait(robotWx: number, robotWz: number): void {
    if (disposed || !active || layoutHidden) return
    interruptUse()
    const dx = robotWx - posX
    const dz = robotWz - posZ
    socialFaceYaw = dx * dx + dz * dz > 1e-4 ? Math.atan2(dx, dz) : yaw
    path = []
    pathIndex = 0
    currentTarget = null
    blockedByRobotTimer = 0
    state = 'SOCIAL_WAIT'
  }

  function startSocialChat(robotWx: number, robotWz: number, durationSec: number): void {
    if (disposed || !active || layoutHidden) return
    interruptUse()
    const dx = robotWx - posX
    const dz = robotWz - posZ
    socialFaceYaw = dx * dx + dz * dz > 1e-4 ? Math.atan2(dx, dz) : yaw
    path = []
    pathIndex = 0
    currentTarget = null
    stateTimer = 0
    stateDuration = Math.max(1.0, durationSec)
    state = 'SOCIAL_CHAT'
  }

  function cancelSocial(): void {
    if (disposed) return
    if (state === 'SOCIAL_WAIT' || state === 'SOCIAL_CHAT') {
      enterIdle(0.8, 1.8)
    }
  }

  function setLayoutHidden(hidden: boolean, latestInterior?: HouseInterior): void {
    if (disposed) return
    if (latestInterior) {
      currentInterior = latestInterior
    }
    const next = Boolean(hidden)
    if (next === layoutHidden) return
    layoutHidden = next

    if (layoutHidden) {
      interruptUse()
      root.visible = false
      walkAmount = 0
      stride = 0
      relocatePopTimer = 0
      slideTimer = 0
      welcomeArrived = false
      blockedByRobotTimer = 0
      lastMoveDx = 0
      lastMoveDz = 0
      // If the owner was sleeping when entering layout edit mode, remember bedside cell for restore.
      if (activeSleep) {
        posX = activeSleep.approachWx
        posZ = activeSleep.approachWz
        posY = 0
      }
      clearRestState()
      if (active) {
        enterIdle(0.4, 1.0)
      } else {
        state = 'HIDDEN'
      }
      return
    }

    nav.rebuild(currentInterior)
    if (!active) {
      root.visible = false
      state = 'HIDDEN'
      return
    }

    // Restore safely to a walkable indoor cell (recovering if previous spot or bed was removed/blocked).
    if (nav.isOutdoor(posX, posZ)) {
      const safe = findEntranceIndoorPoint()
      posX = safe.wx
      posZ = safe.wz
      posY = 0
    } else {
      const curCell = worldToCell(layout, posX, posZ)
      const insideGrid =
        curCell.x >= 0 && curCell.x < layout.width && curCell.z >= 0 && curCell.z < layout.depth
      const curWalkable = insideGrid && nav.isCellWalkable(curCell.x, curCell.z)
      if (!curWalkable) {
        const safe = findSafeIndoorPoint(posX, posZ)
        posX = safe.wx
        posZ = safe.wz
        posY = 0
      } else {
        const curCenter = cellToWorld(layout, curCell.x, curCell.z)
        const reach = nav.computeReachable({
          wx: curCenter.wx,
          wz: curCenter.wz,
          y: 0,
          zone: 'indoor',
          cell: { x: curCell.x, z: curCell.z },
        })
        if (reach.componentSize <= 1) {
          const entSafe = findEntranceIndoorPoint()
          posX = entSafe.wx
          posZ = entSafe.wz
          posY = 0
        } else {
          posY = 0
          const maxOffset = 0.35
          if (posX - curCenter.wx > maxOffset && !nav.isCellWalkable(curCell.x + 1, curCell.z)) {
            posX = curCenter.wx + maxOffset
          } else if (curCenter.wx - posX > maxOffset && !nav.isCellWalkable(curCell.x - 1, curCell.z)) {
            posX = curCenter.wx - maxOffset
          }
          if (posZ - curCenter.wz > maxOffset && !nav.isCellWalkable(curCell.x, curCell.z + 1)) {
            posZ = curCenter.wz + maxOffset
          } else if (curCenter.wz - posZ > maxOffset && !nav.isCellWalkable(curCell.x, curCell.z - 1)) {
            posZ = curCenter.wz - maxOffset
          }
        }
      }
    }

    stride = 0
    walkAmount = 0
    relocatePopTimer = 0
    slideTimer = 0
    clearRestState()
    enterIdle(0.4, 1.0)
    applyPoseAndTransforms(lastTimeSec, 0, 0)
    root.visible = true
  }

  function syncInterior(interior: HouseInterior, editPreview?: InteriorEditPreview | null): void {
    if (disposed) return
    currentInterior = interior
    if (layoutHidden || !active) {
      nav.rebuild(interior)
      return
    }
    const blockedExtra = collectPreviewBlockedCells(layout, editPreview)
    nav.rebuild(interior, blockedExtra)

    // If sleeping or transitioning on a bed that was removed/moved/rotated, safely recover immediately.
    if (state === 'SLEEP_ENTER' || state === 'SLEEP' || state === 'SLEEP_EXIT') {
      if (!activeSleep || !isBedStillIntact(activeSleep)) {
        const refX = activeSleep ? activeSleep.approachWx : posX
        const refZ = activeSleep ? activeSleep.approachWz : posZ
        const safe = findSafeIndoorPoint(refX, refZ)
        clearRestState()
        posX = safe.wx
        posZ = safe.wz
        posY = 0
        relocatePopTimer = RELOCATE_POP_DURATION
        walkAmount = 0
        enterIdle(0.4, 0.8)
        applyPoseAndTransforms(lastTimeSec, 0, 0)
        return
      }
      if (state === 'SLEEP_EXIT' && sleepExitResolved) {
        const exitCell = worldToCell(layout, sleepExitX, sleepExitZ)
        if (!nav.isCellWalkable(exitCell.x, exitCell.z)) {
          const safe = findSafeIndoorPoint(sleepExitX, sleepExitZ)
          sleepExitX = safe.wx
          sleepExitZ = safe.wz
          posX = safe.wx
          posZ = safe.wz
        }
      }
      return
    }

    // The same for furniture in use, also when a new piece covers the approach cell or the footing.
    if (isUsing()) {
      const exitCell = useExitResolved ? worldToCell(layout, useExitX, useExitZ) : null
      if (
        !activeUse ||
        !isUseStillIntact(activeUse) ||
        (exitCell && !nav.isCellWalkable(exitCell.x, exitCell.z))
      ) {
        interruptUse()
        enterIdle(0.4, 0.8)
        applyPoseAndTransforms(lastTimeSec, 0, 0)
      }
      return
    }

    if (state === 'WELCOME_WAIT' || state === 'WELCOME_WALK_IN' || state === 'WELCOME_GREET') {
      return
    }

    if (!nav.isOutdoor(posX, posZ)) {
      const curCell = worldToCell(layout, posX, posZ)
      const insideGrid =
        curCell.x >= 0 && curCell.x < layout.width && curCell.z >= 0 && curCell.z < layout.depth
      const curBlocked = insideGrid && !nav.isCellWalkable(curCell.x, curCell.z)
      const slideDestBlocked =
        state === 'SLIDE_ESCAPE' &&
        slideTarget.cell !== undefined &&
        !nav.isCellWalkable(slideTarget.cell.x, slideTarget.cell.z)

      if ((state !== 'SLIDE_ESCAPE' && curBlocked) || slideDestBlocked) {
        triggerEscape(findSafeIndoorPoint(posX, posZ))
        return
      }
    }

    if (state === 'WALK' && currentTarget) {
      if (currentTarget.kind === 'sleep' && currentTarget.sleepPlan && !isBedStillIntact(currentTarget.sleepPlan)) {
        enterIdle(0.4, 0.8)
        return
      }
      if (currentTarget.kind === 'use' && currentTarget.usePlan && !isUseStillIntact(currentTarget.usePlan)) {
        enterIdle(0.4, 0.8)
        return
      }
      if (currentTarget.kind === 'admire' && currentTarget.furnitureUid !== undefined) {
        if (!nav.getFurnitureByUid(currentTarget.furnitureUid)) {
          enterIdle(0.4, 0.8)
          return
        }
      }
      if (isRemainingPathBlocked()) {
        const curPt = currentIndoorNavPoint()
        const goalCell = currentTarget.point.cell
        const replanned =
          curPt.cell && goalCell ? nav.findIndoorPath(curPt.cell, goalCell) : null
        if (replanned && replanned.length > 0) {
          path = replanned
          pathIndex = 0
          while (
            pathIndex < path.length - 1 &&
            Math.hypot(path[pathIndex].wx - posX, path[pathIndex].wz - posZ) < 0.15
          ) {
            pathIndex++
          }
        } else {
          enterIdle(0.4, 0.8)
        }
      }
    }
  }

  function update(
    dtRaw: number,
    timeSec: number,
    timePeriod: RobotTimePeriod,
    peer?: OwnerPeerContext | null,
    cameraAngle = Math.PI / 4,
  ): void {
    if (disposed) return
    lastTimeSec = timeSec
    if (!active || layoutHidden || state === 'HIDDEN') {
      lastMoveDx = 0
      lastMoveDz = 0
      return
    }

    const dt = Number.isFinite(dtRaw) && dtRaw > 0 ? Math.min(dtRaw, 0.12) : 0
    let moveDx = 0
    let moveDz = 0

    if (state === 'WELCOME_WAIT') {
      walkAmount = Math.max(0, walkAmount - dt * 6.0)
      const diff = normalizeAngle(Math.PI - yaw)
      yaw = normalizeAngle(yaw + diff * Math.min(1, 1 - Math.exp(-dt * TURN_RATE)))
    } else if (state === 'WELCOME_WALK_IN') {
      if (pathIndex >= path.length) {
        walkAmount = Math.max(0, walkAmount - dt * 6.0)
        welcomeArrived = true
      } else {
        const wp = path[pathIndex]
        const dx = wp.wx - posX
        const dz = wp.wz - posZ
        const dist = Math.hypot(dx, dz)
        const onSteps =
          nav.isOnEntranceSteps(posX, posZ) || nav.isOnEntranceSteps(wp.wx, wp.wz)
        const speed = onSteps ? STEP_SPEED : WALK_SPEED
        const step = speed * dt
        if (dist > 0.02) {
          const desiredYaw = Math.atan2(dx, dz)
          const diff = normalizeAngle(desiredYaw - yaw)
          yaw = normalizeAngle(yaw + diff * Math.min(1, 1 - Math.exp(-dt * TURN_RATE)))
        }
        if (dist <= step + 0.03) {
          moveDx = wp.wx - posX
          moveDz = wp.wz - posZ
          posX = wp.wx
          posZ = wp.wz
          stride += dist
          pathIndex++
          if (pathIndex >= path.length) {
            welcomeArrived = true
          }
        } else {
          const inv = 1 / dist
          moveDx = dx * inv * step
          moveDz = dz * inv * step
          posX += moveDx
          posZ += moveDz
          stride += step
        }
        posY = nav.groundYAt(posX, posZ)
        walkAmount = Math.min(1, walkAmount + dt * 5.5)
      }
    } else if (state === 'WELCOME_GREET') {
      walkAmount = Math.max(0, walkAmount - dt * 6.0)
      const diff = normalizeAngle(greetFaceYaw - yaw)
      yaw = normalizeAngle(yaw + diff * Math.min(1, 1 - Math.exp(-dt * TURN_RATE)))
      stateTimer += dt
    } else if (state === 'SOCIAL_WAIT') {
      walkAmount = Math.max(0, walkAmount - dt * 6.0)
      if (peer?.active) {
        const dx = peer.wx - posX
        const dz = peer.wz - posZ
        if (dx * dx + dz * dz > 1e-4) socialFaceYaw = Math.atan2(dx, dz)
      }
      const diff = normalizeAngle(socialFaceYaw - yaw)
      yaw = normalizeAngle(yaw + diff * Math.min(1, 1 - Math.exp(-dt * TURN_RATE)))
    } else if (state === 'SOCIAL_CHAT') {
      walkAmount = Math.max(0, walkAmount - dt * 6.0)
      const diff = normalizeAngle(socialFaceYaw - yaw)
      yaw = normalizeAngle(yaw + diff * Math.min(1, 1 - Math.exp(-dt * TURN_RATE)))
      stateTimer += dt
      if (stateTimer >= stateDuration) {
        enterIdle(1.4, 2.8)
      }
    } else if (state === 'SLEEP_ENTER') {
      walkAmount = 0
      if (!activeSleep) {
        enterIdle(0.5, 1.0)
      } else {
        sleepTransitionTimer += dt
        const t = clamp(sleepTransitionTimer / SLEEP_TRANSITION_SEC, 0, 1)
        if (t < 0.5) {
          // First half: stay standing at approach spot turning toward the bed and fade out cleanly.
          posX = sleepFromX
          posZ = sleepFromZ
          posY = 0
          pitchX = 0
          const diff = normalizeAngle(activeSleep.approachFaceYaw - yaw)
          yaw = normalizeAngle(yaw + diff * Math.min(1, 1 - Math.exp(-dt * TURN_RATE)))
          applyFadeVisual(1 - smoothstep(t, 0, 0.5))
        } else {
          // Midpoint -> end: instant switch to supine bed pose while invisible, then fade in.
          posX = activeSleep.sleepWx
          posY = activeSleep.sleepWy
          posZ = activeSleep.sleepWz
          pitchX = -HALF_PI
          yaw = activeSleep.sleepRy
          applyFadeVisual(smoothstep(t, 0.5, 1))
        }
        if (t >= 1) {
          posX = activeSleep.sleepWx
          posY = activeSleep.sleepWy
          posZ = activeSleep.sleepWz
          pitchX = -HALF_PI
          yaw = activeSleep.sleepRy
          applyFadeVisual(1)
          sleepElapsed = 0
          state = 'SLEEP'
        }
      }
    } else if (state === 'SLEEP') {
      walkAmount = 0
      if (!activeSleep) {
        enterIdle(0.5, 1.0)
      } else {
        posX = activeSleep.sleepWx
        posY = activeSleep.sleepWy
        posZ = activeSleep.sleepWz
        pitchX = -HALF_PI
        yaw = activeSleep.sleepRy
        applyFadeVisual(1)
        sleepElapsed += dt
        if (sleepElapsed >= sleepDuration) {
          sleepExitResolved = false
          sleepTransitionTimer = 0
          hideSleepZ()
          state = 'SLEEP_EXIT'
        }
      }
    } else if (state === 'SLEEP_EXIT') {
      walkAmount = 0
      if (!activeSleep) {
        enterIdle(0.5, 1.0)
      } else {
        sleepTransitionTimer += dt
        const t = clamp(sleepTransitionTimer / SLEEP_TRANSITION_SEC, 0, 1)
        if (t < 0.5) {
          // First half: remain lying on bed and fade out cleanly.
          posX = activeSleep.sleepWx
          posY = activeSleep.sleepWy
          posZ = activeSleep.sleepWz
          pitchX = -HALF_PI
          yaw = activeSleep.sleepRy
          applyFadeVisual(1 - smoothstep(t, 0, 0.5))
        } else {
          // Midpoint: re-verify bedside exit cell right before fading back in standing.
          if (!sleepExitResolved) {
            sleepExitResolved = true
            const exitSpot = resolveExitSpot(
              activeSleep,
              activeSleep.sleepWx,
              activeSleep.sleepWz,
              activeSleep.sleepRy,
              peer,
            )
            sleepExitX = exitSpot.wx
            sleepExitZ = exitSpot.wz
            sleepExitYaw = exitSpot.yaw
          }
          posX = sleepExitX
          posZ = sleepExitZ
          posY = 0
          pitchX = 0
          yaw = sleepExitYaw
          applyFadeVisual(smoothstep(t, 0.5, 1))
        }
        if (t >= 1) {
          posX = sleepExitX
          posZ = sleepExitZ
          posY = 0
          pitchX = 0
          yaw = sleepExitYaw
          if (currentTarget) lastTargetKey = currentTarget.key
          clearRestState()
          enterIdle(1.5, 3.0)
        }
      }
    } else if (state === 'USE_ENTER') {
      const plan = activeUse
      useTimer += dt
      if (!plan) {
        enterIdle(0.5, 1.0)
      } else if (plan.spec.entry === 'fade') {
        const t = clamp(useTimer / USE_TRANSITION_SEC, 0, 1)
        if (t < 0.5) {
          // First half: turn toward the furniture and fade out while the seat slides into place.
          turnToward(plan.approachFaceYaw, dt)
          const gone = smoothstep(t, 0, 0.5)
          applyFadeVisual(1 - gone)
          useStage.settle(gone)
        } else {
          // Midpoint -> end: switch place, facing and mesh while invisible, then fade in.
          takeUseSpot(plan)
          yaw = plan.useYaw
          useStage.settle(1)
          applyFadeVisual(smoothstep(t, 0.5, 1))
        }
        if (t >= 1) state = 'USE'
      } else {
        const beforeX = posX
        const beforeZ = posZ
        const arrived = stepUseWalk(plan.useWx, plan.slot.y, plan.useWz, dt)
        moveDx = posX - beforeX
        moveDz = posZ - beforeZ
        if (arrived) turnToward(plan.useYaw, dt)
        const t = clamp(useTimer / useWalkSec, 0, 1)
        useStage.settle(smoothstep(t, 0, 1))
        if (arrived && t >= 1) {
          takeUseSpot(plan)
          state = 'USE'
        }
      }
    } else if (state === 'USE') {
      const plan = activeUse
      if (!plan) {
        enterIdle(0.5, 1.0)
      } else {
        turnToward(plan.useYaw, dt)
        useFrame.elapsed = Math.min(useDuration, useFrame.elapsed + dt)
        if (plan.spec.gait) {
          walkAmount =
            smoothstep(useFrame.elapsed, 0, USE_GAIT_EASE_SEC) *
            (1 - smoothstep(useFrame.elapsed, useDuration - USE_GAIT_EASE_SEC, useDuration))
          const run = plan.spec.gait * walkAmount * dt
          stride += run
          useFrame.distance += run
        } else {
          walkAmount = Math.max(0, walkAmount - dt * 6.0)
        }
        if (useShadowPending && useFrame.elapsed >= USE_SHADOW_DELAY) {
          useShadowPending = false
          opts.onFurnitureShadow?.()
        }
        if (useFrame.elapsed >= useDuration) {
          useTimer = 0
          useWalkSec =
            Math.hypot(plan.approachWx - posX, plan.approachWz - posZ) / USE_WALK_SPEED + USE_TURN_SEC
          // Walking away drops the action at once. Fading keeps its last frame until unseen.
          if (plan.spec.entry === 'walk') useInPlace = false
          state = 'USE_EXIT'
        }
      }
    } else if (state === 'USE_EXIT') {
      const plan = activeUse
      useTimer += dt
      if (!plan) {
        enterIdle(0.5, 1.0)
      } else if (plan.spec.entry === 'fade') {
        walkAmount = 0
        const t = clamp(useTimer / USE_TRANSITION_SEC, 0, 1)
        if (t < 0.5) {
          useStage.settle(1)
          applyFadeVisual(1 - smoothstep(t, 0, 0.5))
        } else {
          if (!useExitResolved) {
            useExitResolved = true
            useInPlace = false
            const exitSpot = resolveExitSpot(plan, plan.useWx, plan.useWz, plan.useYaw, peer)
            useExitX = exitSpot.wx
            useExitZ = exitSpot.wz
            useExitYaw = exitSpot.yaw
          }
          // Midpoint -> end: fade in standing while the seat slides back.
          posX = useExitX
          posY = 0
          posZ = useExitZ
          yaw = useExitYaw
          const back = smoothstep(t, 0.5, 1)
          applyFadeVisual(back)
          useStage.settle(1 - back)
        }
        if (t >= 1) {
          if (currentTarget) lastTargetKey = currentTarget.key
          enterIdle(1.5, 3.0)
        }
      } else {
        const beforeX = posX
        const beforeZ = posZ
        const arrived = stepUseWalk(plan.approachWx, 0, plan.approachWz, dt)
        moveDx = posX - beforeX
        moveDz = posZ - beforeZ
        const t = clamp(useTimer / useWalkSec, 0, 1)
        useStage.settle(1 - smoothstep(t, 0, 1))
        if (arrived && t >= 1) {
          if (currentTarget) lastTargetKey = currentTarget.key
          enterIdle(1.5, 3.0)
        }
      }
    } else if (state === 'IDLE') {
      walkAmount = Math.max(0, walkAmount - dt * 5.0)
      stateTimer += dt
      if (stateTimer >= stateDuration) {
        const avoidCell = peer?.active && peer.zone === 'indoor' ? peer.cell : null
        const picked = pickNextIndoorTarget(timePeriod, avoidCell)
        if (picked && picked.path.length > 0) {
          currentTarget = picked.target
          path = picked.path
          pathIndex = 0
          while (
            pathIndex < path.length &&
            Math.hypot(path[pathIndex].wx - posX, path[pathIndex].wz - posZ) < 0.12
          ) {
            pathIndex++
          }
          if (pathIndex >= path.length) {
            enterArrivalBehavior(picked.target, peer)
          } else {
            state = 'WALK'
          }
        } else {
          stateTimer = 0
          stateDuration = 0.6 + rng() * 0.6
        }
      }
    } else if (state === 'WALK') {
      if (pathIndex >= path.length || !currentTarget) {
        blockedByRobotTimer = 0
        if (currentTarget) {
          enterArrivalBehavior(currentTarget, peer)
        } else {
          enterIdle(0.5, 1.0)
        }
      } else {
        const wp = path[pathIndex]
        const dx = wp.wx - posX
        const dz = wp.wz - posZ
        const dist = Math.hypot(dx, dz)
        const onSteps =
          nav.isOnEntranceSteps(posX, posZ) || nav.isOnEntranceSteps(wp.wx, wp.wz)
        const speed = onSteps ? STEP_SPEED : WALK_SPEED
        const step = speed * dt
        const reached = dist <= step + 0.03
        const nextX = reached ? wp.wx : posX + (dx / dist) * step
        const nextZ = reached ? wp.wz : posZ + (dz / dist) * step

        // Absolute personal-space guard (MIN_SEPARATION = 1.90): never advance closer into < 1.90
        // regardless of approach angle; quickly detour or turn around to browse elsewhere.
        let blockedByRobot = false
        if (
          peer &&
          peer.active &&
          !peer.busyWithWelcomeOrSocial &&
          peer.zone === 'indoor' &&
          !nav.isOutdoor(posX, posZ)
        ) {
          const curDist = Math.hypot(peer.wx - posX, peer.wz - posZ)
          const nextDist = Math.hypot(peer.wx - nextX, peer.wz - nextZ)
          if (nextDist < MIN_SEPARATION && nextDist < curDist - 1e-4) {
            blockedByRobot = true
            walkAmount = Math.max(0, walkAmount - dt * 7.5)
            blockedByRobotTimer += dt
            if (blockedByRobotTimer >= BLOCKED_BY_ROBOT_WAIT) {
              blockedByRobotTimer = 0
              const curPt = currentIndoorNavPoint()
              const goalCell = currentTarget.point.cell
              let redirected = false

              if (curPt.cell && goalCell) {
                const detour = nav.findIndoorPath(curPt.cell, goalCell, peer.cell)
                if (detour && detour.length > 0) {
                  let idx = 0
                  while (
                    idx < detour.length &&
                    Math.hypot(detour[idx].wx - posX, detour[idx].wz - posZ) < 0.15
                  ) {
                    idx++
                  }
                  if (idx < detour.length) {
                    const fwp = detour[idx]
                    const fdx = fwp.wx - posX
                    const fdz = fwp.wz - posZ
                    const fdist = Math.hypot(fdx, fdz)
                    const probeX = fdist > 1e-4 ? posX + (fdx / fdist) * Math.min(fdist, 0.35) : posX
                    const probeZ = fdist > 1e-4 ? posZ + (fdz / fdist) * Math.min(fdist, 0.35) : posZ
                    const probeDist = Math.hypot(peer.wx - probeX, peer.wz - probeZ)
                    if (probeDist >= MIN_SEPARATION || probeDist >= curDist + 0.02) {
                      path = detour
                      pathIndex = idx
                      redirected = true
                    }
                  }
                }
              }

              if (!redirected) {
                // Narrow corridor or small room: abandon current target and gracefully turn away.
                const fresh = pickNextIndoorTarget(timePeriod, peer.cell)
                if (fresh && fresh.path.length > 0) {
                  let idx = 0
                  while (
                    idx < fresh.path.length &&
                    Math.hypot(fresh.path[idx].wx - posX, fresh.path[idx].wz - posZ) < 0.15
                  ) {
                    idx++
                  }
                  if (idx < fresh.path.length) {
                    const fwp = fresh.path[idx]
                    const fdx = fwp.wx - posX
                    const fdz = fwp.wz - posZ
                    const fdist = Math.hypot(fdx, fdz)
                    const probeX = fdist > 1e-4 ? posX + (fdx / fdist) * Math.min(fdist, 0.35) : posX
                    const probeZ = fdist > 1e-4 ? posZ + (fdz / fdist) * Math.min(fdist, 0.35) : posZ
                    const probeDist = Math.hypot(peer.wx - probeX, peer.wz - probeZ)
                    if (probeDist >= MIN_SEPARATION || probeDist >= curDist + 0.02) {
                      currentTarget = fresh.target
                      path = fresh.path
                      pathIndex = idx
                      redirected = true
                    }
                  }
                }
                if (!redirected) {
                  enterIdle(0.25, 0.5)
                }
              }
            }
          } else if (curDist >= MIN_SEPARATION + 0.12) {
            blockedByRobotTimer = 0
          }
        } else {
          blockedByRobotTimer = 0
        }

        if (!blockedByRobot && state === 'WALK') {
          if (dist > 0.02) {
            const desiredYaw = Math.atan2(dx, dz)
            const diff = normalizeAngle(desiredYaw - yaw)
            yaw = normalizeAngle(yaw + diff * Math.min(1, 1 - Math.exp(-dt * TURN_RATE)))
          }

          if (reached) {
            moveDx = wp.wx - posX
            moveDz = wp.wz - posZ
            posX = wp.wx
            posZ = wp.wz
            stride += dist
            pathIndex++
            if (pathIndex >= path.length) {
              if (currentTarget) {
                enterArrivalBehavior(currentTarget, peer)
              } else {
                enterIdle(0.5, 1.0)
              }
            }
          } else {
            moveDx = nextX - posX
            moveDz = nextZ - posZ
            posX = nextX
            posZ = nextZ
            stride += step
          }

          posY = nav.groundYAt(posX, posZ)
          walkAmount = Math.min(1, walkAmount + dt * 5.5)
        }
      }
    } else if (state === 'WANDER_PAUSE' || state === 'LOOK_WINDOW' || state === 'ADMIRE') {
      walkAmount = Math.max(0, walkAmount - dt * 6.0)
      if (currentTarget) {
        const diff = normalizeAngle(currentTarget.faceYaw - yaw)
        yaw = normalizeAngle(yaw + diff * Math.min(1, 1 - Math.exp(-dt * TURN_RATE)))
      }
      stateTimer += dt
      if (stateTimer >= stateDuration) {
        if (currentTarget) lastTargetKey = currentTarget.key
        enterIdle(1.4, 3.0)
      }
    } else if (state === 'SLIDE_ESCAPE') {
      slideTimer += dt
      const t = clamp(slideTimer / SLIDE_ESCAPE_DURATION, 0, 1)
      const s = t * t * (3 - 2 * t)
      const nextX = slideStartX + (slideTarget.wx - slideStartX) * s
      const nextZ = slideStartZ + (slideTarget.wz - slideStartZ) * s
      moveDx = nextX - posX
      moveDz = nextZ - posZ
      posX = nextX
      posZ = nextZ
      posY = 0
      stride += Math.hypot(moveDx, moveDz)
      walkAmount = Math.min(1, walkAmount + dt * 8.0)

      const sdx = slideTarget.wx - slideStartX
      const sdz = slideTarget.wz - slideStartZ
      if (Math.hypot(sdx, sdz) > 0.05) {
        const desiredYaw = Math.atan2(sdx, sdz)
        const diff = normalizeAngle(desiredYaw - yaw)
        yaw = normalizeAngle(yaw + diff * Math.min(1, 1 - Math.exp(-dt * 12)))
      }

      if (t >= 1) {
        posX = slideTarget.wx
        posZ = slideTarget.wz
        posY = 0
        enterIdle(0.5, 1.0)
      }
    }

    lastMoveDx = moveDx
    lastMoveDz = moveDz
    applyPoseAndTransforms(timeSec, dt, cameraAngle)
  }

  function getActorState(): OwnerActorState {
    const visibleActive = active && !layoutHidden && state !== 'HIDDEN'
    const isOut = nav.isOutdoor(posX, posZ)
    reusableState.active = visibleActive
    reusableState.wx = posX
    reusableState.wz = posZ
    reusableState.y = posY
    reusableState.moveDx = lastMoveDx
    reusableState.moveDz = lastMoveDz
    reusableState.zone = isOut ? 'outdoor' : 'indoor'
    const isLyingOnBed =
      state === 'SLEEP' ||
      (state === 'SLEEP_ENTER' && sleepTransitionTimer >= SLEEP_TRANSITION_SEC * 0.5) ||
      (state === 'SLEEP_EXIT' && sleepTransitionTimer < SLEEP_TRANSITION_SEC * 0.5)
    const isOnFurniture = isLyingOnBed || (useInPlace && activeUse !== null && activeUse.onFurniture)
    if (!visibleActive || isOut || isOnFurniture) {
      reusableState.cell = null
    } else {
      const raw = worldToCell(layout, posX, posZ)
      reusableCell.x = clamp(raw.x, 0, layout.width - 1)
      reusableCell.z = clamp(raw.z, 0, layout.depth - 1)
      reusableState.cell = reusableCell
    }
    reusableState.occupiedFurnitureUid =
      activeSleep && (state === 'SLEEP_ENTER' || state === 'SLEEP' || state === 'SLEEP_EXIT')
        ? activeSleep.bedUid
        : activeUse && isUsing()
          ? activeUse.uid
          : null
    reusableState.freeForSocial =
      visibleActive &&
      !isOut &&
      (state === 'IDLE' ||
        state === 'WALK' ||
        state === 'WANDER_PAUSE' ||
        state === 'LOOK_WINDOW' ||
        state === 'ADMIRE')
    reusableState.welcomeArrived = welcomeArrived
    reusableState.socialState =
      state === 'SOCIAL_WAIT' ? 'waiting' : state === 'SOCIAL_CHAT' ? 'chatting' : 'none'
    return reusableState
  }

  function setAppearance(appearance: ManorOwner3DAppearance): void {
    if (disposed) return
    const next = cloneAppearance(appearance)
    const nextKey = appearanceKey(next)
    if (nextKey === currentAppearanceKey) return
    currentAppearance = next
    if (activeUse) {
      interruptUse()
      enterIdle(0.4, 0.8)
    }
    buildRig(currentAppearance)
    applyPoseAndTransforms(lastTimeSec, 0, 0)
  }

  function setShadowOpacity(indoorOpacity: number, outdoorOpacity?: number): void {
    if (disposed) return
    indoorShadowOpacity = clamp(Number.isFinite(indoorOpacity) ? indoorOpacity : 0.34, 0, 1)
    outdoorShadowOpacity = clamp(
      Number.isFinite(outdoorOpacity) ? outdoorOpacity! : indoorShadowOpacity,
      0,
      1,
    )
    const baseOpacity = nav.isOutdoor(posX, posZ) ? outdoorShadowOpacity : indoorShadowOpacity
    contactShadowMat.opacity = baseOpacity * fadeAlpha
  }

  function getNav(): InteriorNavigator {
    return nav
  }

  function isActive(): boolean {
    return active && !layoutHidden && state !== 'HIDDEN'
  }

  function dispose(): void {
    if (disposed) return
    disposed = true
    applyFadeVisual(1)
    useStage.end()
    useStage.dispose()
    usePropMat.dispose()
    disposeRig()
    contactShadow.removeFromParent()
    contactShadowGeo.dispose()
    contactShadowMat.dispose()
    contactShadowTex.dispose()
    sleepZ.group.removeFromParent()
    sleepZ.group.clear()
    for (const geo of sleepZ.geometries) geo.dispose()
    for (const mat of sleepZ.materials) mat.dispose()
    vertexMat.dispose()
    fadeMat.dispose()
    actorGroup.clear()
    actorGroup.removeFromParent()
    root.clear()
    root.removeFromParent()
  }

  buildRig(currentAppearance)
  applyPoseAndTransforms(0, 0, 0)

  return {
    root,
    isActive,
    setActive,
    setAppearance,
    setShadowOpacity,
    setLayoutHidden,
    syncInterior,
    stageWelcomeOutside,
    startWelcomeWalkIn,
    startWelcomeGreet,
    finishWelcome,
    startSocialWait,
    startSocialChat,
    cancelSocial,
    update,
    getActorState,
    getNav,
    dispose,
  }
}
