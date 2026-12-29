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
import type { MealSet } from './meal-props'
import {
  createOwnerUseStage,
  diningUse,
  furnitureUse,
  isSofaCompanion,
  type UseCompanion,
  type UseSlot,
  type UseSpec,
} from './owner-use'
import type { RoomLighting } from './room-lamps'
import {
  createInteriorNavigator,
  type InteriorNavigator,
  type NavCell,
  type NavPoint,
  type ReachableSet,
} from './robot-nav'
import { shuffled } from './shared-run'
import type { RobotTimePeriod } from './robot-actor'
import type { InteriorEditPreview } from './scene'

declare const __DEV_TEST_MODE__: boolean
const development = typeof __DEV_TEST_MODE__ !== 'undefined' && __DEV_TEST_MODE__

// Bricks of a figure other than the manor owner. Joints as in buildManorOwnerSeatedParts().
export type HouseFigureSource = {
  readonly key: string
  build(): { readonly standing: Moulding[]; readonly seated: Moulding[] }
}

export type HouseOwnerOptions = {
  layout: HouseLayoutDef
  interior: HouseInterior
  appearance?: ManorOwner3DAppearance
  // Takes the place of the appearance: a visiting manager.
  figure?: HouseFigureSource
  lighting?: RoomLighting
  seed?: number
  // Movable parts of a placed piece, or null when it is not mounted.
  furniturePlay?: (uid: number) => FurniturePlay | null
  // Parts of a piece have just left or rejoined the shadow maps, or its seat has moved.
  onFurnitureShadow?: () => void
}

export type OwnerPeerContext = {
  // The robot, or the other one of the manor owner and the visitor.
  readonly id: 'robot' | 'mate'
  readonly active: boolean
  readonly wx: number
  readonly wz: number
  readonly zone: 'indoor' | 'outdoor'
  readonly cell: { readonly x: number; readonly z: number } | null
  readonly talking: boolean
  readonly busyWithWelcomeOrSocial: boolean
  // Stepping out of the owner's way.
  readonly yielding: boolean
  // Furniture the peer uses or is heading for.
  readonly claimedFurnitureUids: readonly number[]
}

export type OwnerSocialState = 'none' | 'waiting' | 'chatting'

export type OwnerMeal = { readonly uid: number; readonly seat: number; readonly set: MealSet }
export type OwnerMealPhase = 'none' | 'wanted' | 'going' | 'dining' | 'done'

// 'going' and 'ready' cover goAndWait() and goToShared(). 'using' lasts until back on the approach cell.
export type OwnerTask = 'none' | 'going' | 'ready' | 'using' | 'leaving' | 'gone'

// One piece used by two. Both controllers hold the same object, made by whoever brings them together.
export type SharedUse = {
  readonly uid: number
  // By role.
  readonly slots: readonly [number, number]
  readonly duration: number
  readonly pick: number
  // Television or record player running for the two.
  readonly companionUid: number | null
  // Sitting together to talk. A dining table then offers its chairs, without a meal.
  readonly talk: boolean
  // Advanced from outside once both are in place, up to the duration.
  elapsed: number
  readonly inPlace: [boolean, boolean]
  // One of the two had to stop. The other gets up as well.
  broken: boolean
}
export type SharedUsePlan = { readonly approachCell: NavCell }
// Way to a piece used alone, with the spot and the facing there.
export type AloneUsePlan = {
  readonly uid: number
  readonly id: string
  readonly slotIndex: number
  readonly approachCell: NavCell
  readonly useWx: number
  readonly useWz: number
  readonly useYaw: number
}

export type OwnerActorState = {
  readonly active: boolean
  readonly wx: number
  readonly wz: number
  readonly y: number
  readonly moveDx: number
  readonly moveDz: number
  readonly zone: 'indoor' | 'outdoor'
  readonly cell: { readonly x: number; readonly z: number } | null
  // The bed or the piece in use, and what is playing for the owner.
  readonly occupiedFurnitureUids: readonly number[]
  // The same and the piece the owner is heading for.
  readonly claimedFurnitureUids: readonly number[]
  // Cells still to walk, from the current one on. Empty while not going anywhere.
  readonly pathAhead: readonly { readonly x: number; readonly z: number }[]
  readonly freeForSocial: boolean
  readonly welcomeArrived: boolean
  readonly socialState: OwnerSocialState
  readonly task: OwnerTask
}

export type HouseOwnerController = {
  readonly root: T.Group
  isActive: () => boolean
  setActive: (active: boolean) => void
  setAppearance: (appearance: ManorOwner3DAppearance) => void
  setShadowOpacity: (indoorOpacity: number, outdoorOpacity?: number) => void
  setLayoutHidden: (hidden: boolean, latestInterior?: HouseInterior) => void
  syncInterior: (interior: HouseInterior, editPreview?: InteriorEditPreview | null) => void
  stageWelcomeOutside: (fadeIn?: boolean) => void
  startWelcomeWalkIn: () => void
  startWelcomeGreet: (robotWx: number, robotWz: number, durationSec: number) => void
  finishWelcome: () => void
  // Keeps facing that peer until the chat starts.
  startSocialWait: (peerWx: number, peerWz: number, withPeer?: 'robot' | 'mate') => void
  // `beat` shifts the gestures in seconds, so that two people chatting do not move alike.
  startSocialChat: (peerWx: number, peerWz: number, durationSec: number, beat?: number) => void
  cancelSocial: () => void
  // While false the owner picks no bed and gets out of the one in use.
  setSleepAllowed: (allowed: boolean) => void
  // While false the owner heads for no furniture unasked. A use in progress goes on, and goAlone() still works.
  setSoloUseAllowed: (allowed: boolean) => void
  // Every piece the owner could use now, in random order. Empty unless free.
  planAlone: () => readonly AloneUsePlan[]
  // Sets off to use that piece alone. Taken only while free. The task stays 'none'.
  // On a sofa `companionUid` settles which television or record player is on.
  goAlone: (plan: AloneUsePlan, companionUid?: number) => boolean
  // Walks to the point and stands there facing (lookWx, lookWz). Taken only while free, false without a way.
  goAndWait: (point: NavPoint, lookWx: number, lookWz: number) => boolean
  // Way to one slot of a piece for two. `taken` cells are left to the other one.
  planShared: (uid: number, slot: number, taken: readonly NavCell[], talk?: boolean) => SharedUsePlan | null
  // Walks to the approach cell and waits there. Taken only while free.
  goToShared: (plan: SharedUsePlan, shared: SharedUse, role: 0 | 1) => boolean
  // Call for both in the same frame once both are ready.
  startShared: () => void
  // Drops the task and gets up at once. Leaving cannot be called off.
  cancelTask: () => void
  // Out through the front door, then fades away. Call indoors near the door.
  startDeparture: () => void
  // Kept until eaten or cancelled. The owner sets off as soon as nothing else is going on.
  requestMeal: (meal: OwnerMeal) => void
  // Gets up at once. Leaves the owner alone when the meal is over.
  cancelMeal: () => void
  // 'dining' starts with the fade-in on the chair, 'done' once the owner is back on their feet.
  getMealPhase: () => OwnerMealPhase
  update: (
    dt: number,
    timeSec: number,
    timePeriod: RobotTimePeriod,
    peers: readonly OwnerPeerContext[],
    cameraAngle?: number,
  ) => void
  getActorState: () => OwnerActorState
  getNav: () => InteriorNavigator
  dispose: () => void
  // Development builds only.
  readonly test: OwnerTest | null
}

export type OwnerTest = {
  // Ways to use that piece alone, one for each spot within reach. Empty unless free.
  plansFor: (uid: number) => readonly AloneUsePlan[]
  // Sets off for that bed. Taken only while free and allowed to sleep.
  goSleep: (uid: number) => boolean
  // Drops everything at once and stands on a free cell, out of bed as well. Not during a welcome or a farewell.
  standDown: () => void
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
  | 'SLEEP_ENTER'
  | 'SLEEP'
  | 'SLEEP_EXIT'
  | 'USE_ENTER'
  | 'USE'
  | 'USE_EXIT'
  | 'SOCIAL_WAIT'
  | 'SOCIAL_CHAT'
  | 'SLIDE_ESCAPE'
  | 'TASK_WAIT'
  | 'LEAVE'

// Chance that the next thing the owner does is go to bed.
const SLEEP_WEIGHT: Readonly<Record<RobotTimePeriod, number>> = { morning: 0.05, day: 0.05, evening: 0.05, night: 0.42 }

type OwnerTargetKind = 'wander' | 'lookWindow' | 'sleep' | 'use' | 'wait'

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
  // Set when the owner sits down to eat.
  meal: OwnerMeal | null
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
  // Set when somebody has settled what is playing.
  companionUid?: number
}

type CompanionPlan = UseCompanion & {
  readonly uid: number
  readonly x: number
  readonly z: number
  readonly turn: number
}

type OwnerTarget = {
  key: string
  kind: OwnerTargetKind
  point: NavPoint
  faceYaw: number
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

// 各款床的睡位表（局部 -Z 床头、+Z 床尾）
const BED_SLEEP_SPECS: Readonly<Record<string, BedSleepSpec>> = Object.freeze({
  bbOakSingle: { slots: [0], anchorZ: 1.18, surfaceY: 1.16 },
  bbCozyDouble: { slots: [-0.74, 0.74], anchorZ: 1.16, surfaceY: 1.18 },
  bbFrenchIron: { slots: [-0.80, 0.80], anchorZ: 1.18, surfaceY: 1.16 },
  bbCanopyGrand: { slots: [-0.80, 0.80], anchorZ: 0.42, surfaceY: 1.22 },
  bbTatamiLow: { slots: [-0.68, 0.68], anchorZ: 1.14, surfaceY: 0.80 },
  bbCatDouble: { slots: [-0.80, 0.80], anchorZ: 1.28, surfaceY: 1.18 },
  bbSheepSingle: { slots: [0], anchorZ: 1.28, surfaceY: 1.18 },
  bbDogSingle: { slots: [0], anchorZ: 1.28, surfaceY: 1.18 },
  bbHamsterNest: { slots: [-0.68, 0.68], anchorZ: 1.28, surfaceY: 0.80 },
  bbRabbitDouble: { slots: [-0.80, 0.80], anchorZ: 1.28, surfaceY: 1.18 },
  bbPeachDouble: { slots: [-0.80, 0.80], anchorZ: 1.28, surfaceY: 1.18 },
  bbLemonSingle: { slots: [0], anchorZ: 1.28, surfaceY: 1.18 },
  bbMelonNest: { slots: [-0.68, 0.68], anchorZ: 1.28, surfaceY: 0.80 },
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
const SEAT_SHADOW_SEC = 0.1
const USE_FOOT_RADIUS = 0.35
const USE_ROBOT_CLEARANCE = 1.2
const SLEEP_HEAD_OFFSET = 2.24
const SLEEP_Y_OFFSET = 0.36
const SLIDE_ESCAPE_DURATION = 0.28
const SLIDE_ESCAPE_MAX_DIST = 4.5
const RELOCATE_POP_DURATION = 0.22
const MIN_SEPARATION = 1.90
const BLOCKED_WAIT_SEC = 0.9
const YIELDING_WAIT_SEC = 2.5
const PATH_AHEAD_CELLS = 8
const MEAL_RETRY_SEC = 2.5
const WELCOME_THRESHOLD_INSET = 0.85
// A visitor fades in and out in front of the house.
const VISIT_FADE_SEC = 0.6
const LEAVE_WAIT_SEC = 2
const END_POINT_EPS = 0.05

const NO_PEERS: readonly OwnerPeerContext[] = []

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

// Local vertex-colored brick-style bake matching robot-actor.ts and citizens.ts.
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

// Build 3 staggered brick-style voxel 'Z' glyphs mounted in world space above the sleeping owner's head.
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
  let socialPeerId: OwnerPeerContext['id'] = 'robot'
  let chatBeat = 0
  let blockedTimer = 0

  // The others in the house, as of the last update.
  let peers: readonly OwnerPeerContext[] = NO_PEERS
  const avoidCells: NavCell[] = []

  // Visit coordination.
  let sleepAllowed = true
  let soloUseAllowed = true
  let task: OwnerTask = 'none'
  let shared: SharedUse | null = null
  let sharedRole: 0 | 1 = 0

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
  // Counts down while a visitor appears.
  let fadeInTimer = 0
  let leaveFadeTimer = 0
  let leaveWaitTimer = 0

  // Furniture use state.
  let activeUse: UsePlan | null = null
  // At the use spot in the use pose. False while entering and once the way back has begun.
  let useInPlace = false
  let useTimer = 0
  let useWalkSec = 0
  let useDuration = 10.0
  let seatShadowStale = false
  let seatShadowAt = -Infinity
  let activeCompanion: CompanionPlan | null = null
  let useExitResolved = false
  let useExitX = 0
  let useExitZ = 0
  let useExitYaw = 0
  const useFrame = { elapsed: 0, duration: 0, distance: 0, timeSec: 0 }

  // Meal waiting, on the way or being eaten.
  let meal: OwnerMeal | null = null
  let mealPhase: OwnerMealPhase = 'none'
  let mealRetryTimer = 0

  // Held up by someone: how far the head has turned to them, and where they are.
  let waitLook = 0
  let blockerWx = 0
  let blockerWz = 0

  // Slide escape state.
  let slideStartX = posX
  let slideStartZ = posZ
  let slideTarget: NavPoint = { wx: posX, wz: posZ, y: 0, zone: 'indoor' }
  let slideTimer = 0

  const reusableCell = { x: 0, z: 0 }
  const pathAhead: { x: number; z: number }[] = []
  const pathCells = Array.from({ length: PATH_AHEAD_CELLS }, () => ({ x: 0, z: 0 }))
  const reusableState: {
    active: boolean
    wx: number
    wz: number
    y: number
    moveDx: number
    moveDz: number
    zone: 'indoor' | 'outdoor'
    cell: { x: number; z: number } | null
    occupiedFurnitureUids: number[]
    claimedFurnitureUids: number[]
    pathAhead: readonly { x: number; z: number }[]
    freeForSocial: boolean
    welcomeArrived: boolean
    socialState: OwnerSocialState
    task: OwnerTask
  } = {
    active: false,
    wx: posX,
    wz: posZ,
    y: posY,
    moveDx: 0,
    moveDz: 0,
    zone: 'indoor',
    cell: null,
    occupiedFurnitureUids: [],
    claimedFurnitureUids: [],
    pathAhead,
    freeForSocial: false,
    welcomeArrived: false,
    socialState: 'none',
    task: 'none',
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
    const { standing, seated } = opts.figure?.build() ?? {
      standing: buildManorOwnerParts(appearance, 'smile'),
      seated: buildManorOwnerSeatedParts(appearance, 'smile'),
    }
    const name = opts.figure ? `house-visitor-${opts.figure.key}` : 'house-manor-owner'
    const geometry = bake(standing, true)
    const seatedGeometry = bake(seated, true)
    const mesh = new T.SkinnedMesh(geometry, vertexMat)
    mesh.name = `${name}-mesh`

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
    seatedMesh.name = `${name}-seated-mesh`
    seatedMesh.bind(skeleton, mesh.bindMatrix)
    seatedMesh.boundingSphere = mesh.boundingSphere.clone()
    seatedMesh.visible = false
    seatedMesh.castShadow = false
    seatedMesh.receiveShadow = true
    seatedMesh.raycast = noPick

    // Hidden companion skinned mesh pre-compiles the transparent fade shader during prepare()
    // (without #define OPAQUE) with zero runtime draw overhead.
    const fadeWarmupMesh = new T.SkinnedMesh(geometry, fadeMat)
    fadeWarmupMesh.name = `${name}-fade-warmup`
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

  function redrawFurnitureShadow(): void {
    seatShadowStale = false
    seatShadowAt = lastTimeSec
    opts.onFurnitureShadow?.()
  }

  // Slides the seat. Its shadow follows in steps, with a last one when it stops.
  function settleUse(amount: number): void {
    if (useStage.settle(amount)) {
      seatShadowStale = true
      if (lastTimeSec - seatShadowAt >= SEAT_SHADOW_SEC) redrawFurnitureShadow()
    } else if (seatShadowStale) {
      redrawFurnitureShadow()
    }
  }

  // Put the props and the furniture's parts away. Does nothing unless a use is in progress.
  function endUse(): void {
    if (!activeUse) return
    activeUse = null
    activeCompanion = null
    useInPlace = false
    useExitResolved = false
    useStage.end()
    redrawFurnitureShadow()
  }

  function dropMeal(): void {
    meal = null
    mealPhase = 'none'
    mealRetryTimer = 0
  }

  // Break off a use from any phase and leave the owner standing on a free cell.
  function interruptUse(): void {
    const plan = activeUse
    if (!plan) return
    if (shared) shared.broken = true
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
    if (plan.meal) dropMeal()
  }

  function dropTask(): void {
    task = 'none'
    shared = null
  }

  function arrivalAlpha(): number {
    return 1 - smoothstep(fadeInTimer, 0, VISIT_FADE_SEC)
  }

  // Reset everything sleeping or using furniture changes.
  function clearRestState(): void {
    endUse()
    activeSleep = null
    sleepExitResolved = false
    pitchX = 0
    applyFadeVisual(arrivalAlpha())
    contactShadow.visible = true
    hideSleepZ()
  }

  // --- Others in the house ---

  // Their cells, or null when there are none to avoid.
  function cellsToAvoid(): readonly NavCell[] | null {
    avoidCells.length = 0
    for (const peer of peers) {
      if (peer.active && peer.zone === 'indoor' && peer.cell) avoidCells.push(peer.cell)
    }
    return avoidCells.length > 0 ? avoidCells : null
  }

  function isAvoided(avoid: readonly NavCell[] | null, x: number, z: number): boolean {
    if (avoid) for (const cell of avoid) if (cell.x === x && cell.z === z) return true
    return false
  }

  // Someone standing on the floor. Those on a piece of furniture leave the cells beside it free.
  function isInTheWay(peer: OwnerPeerContext): boolean {
    return peer.active && !peer.busyWithWelcomeOrSocial && peer.zone === 'indoor' && peer.cell !== null
  }

  function isClaimed(uid: number): boolean {
    for (const peer of peers) {
      if (peer.active && peer.claimedFurnitureUids.includes(uid)) return true
    }
    return false
  }

  // Where to stand up after resting at (restWx, restWz), facing away from it.
  function resolveExitSpot(
    plan: Pick<SleepPlan, 'approachCell' | 'approachWx' | 'approachWz'>,
    restWx: number,
    restWz: number,
    restYaw: number,
  ): { wx: number; wz: number; yaw: number } {
    const isFarEnoughFromPeers = (wx: number, wz: number): boolean => {
      for (const peer of peers) {
        if (!peer.active || peer.zone !== 'indoor' || !peer.cell) continue
        if (Math.hypot(wx - peer.wx, wz - peer.wz) < MIN_SEPARATION) return false
      }
      return true
    }

    const ac = plan.approachCell
    if (nav.isCellWalkable(ac.x, ac.z) && isFarEnoughFromPeers(plan.approachWx, plan.approachWz)) {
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
        if (!isFarEnoughFromPeers(wx, wz)) continue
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
    blockedTimer = 0
    dropTask()
    clearRestState()
    // Never got to the table. Try again in a moment.
    if (mealPhase === 'going') {
      mealPhase = 'wanted'
      mealRetryTimer = MEAL_RETRY_SEC
    }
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

  function companionAt(placed: PlacedFurniture | undefined): CompanionPlan | null {
    if (!placed || !isSofaCompanion(placed.id)) return null
    const play = opts.furniturePlay?.(placed.uid)
    if (!play) return null
    const { wx, wz } = furnitureCenter(placed)
    return {
      uid: placed.uid, id: placed.id, x: placed.x, z: placed.z, turn: placed.turn,
      play, wx, wz, yaw: placed.turn * HALF_PI,
    }
  }

  function pickCompanion(plan: UsePlan): CompanionPlan | null {
    if (furnitureById[plan.id].sub !== 'livingSofa') return null
    const room = nav.getRoomIdAtCell(plan.x, plan.z)
    const found: CompanionPlan[] = []
    for (const placed of nav.getFurnitureList()) {
      if (nav.getRoomIdAtCell(placed.x, placed.z) !== room || isClaimed(placed.uid)) continue
      const companion = companionAt(placed)
      if (companion) found.push(companion)
    }
    if (plan.companionUid !== undefined) return found.find((it) => it.uid === plan.companionUid) ?? null
    return found.length > 0 ? found[Math.floor(rng() * found.length)] : null
  }

  // The television or record player may be moved or sold while the owner is on the sofa.
  function checkCompanion(): void {
    const companion = activeCompanion
    if (!companion) return
    const placed = nav.getFurnitureByUid(companion.uid)
    const mounted = opts.furniturePlay?.(companion.uid) === companion.play
    if (
      mounted &&
      placed &&
      placed.x === companion.x &&
      placed.z === companion.z &&
      placed.turn === companion.turn
    ) {
      return
    }
    activeCompanion = null
    useStage.dropCompanion(mounted)
    redrawFurnitureShadow()
  }

  function addPathCell(wx: number, wz: number): void {
    const x = Math.floor((wx + layout.width) / cellSize)
    const z = Math.floor((wz + D) / cellSize)
    if (x < 0 || x >= layout.width || z < 0 || z >= D) return
    const count = pathAhead.length
    if (count >= PATH_AHEAD_CELLS) return
    if (count > 0 && pathAhead[count - 1].x === x && pathAhead[count - 1].z === z) return
    const cell = pathCells[count]
    cell.x = x
    cell.z = z
    pathAhead.push(cell)
  }

  function addPathSegment(ax: number, az: number, bx: number, bz: number): void {
    const steps = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / 0.5))
    for (let i = 0; i <= steps && pathAhead.length < PATH_AHEAD_CELLS; i++) {
      addPathCell(ax + ((bx - ax) * i) / steps, az + ((bz - az) * i) / steps)
    }
  }

  function refreshPathAhead(): void {
    pathAhead.length = 0
    if (state === 'WALK' || state === 'WELCOME_WALK_IN' || state === 'LEAVE') {
      let fromX = posX
      let fromZ = posZ
      for (let i = pathIndex; i < path.length && pathAhead.length < PATH_AHEAD_CELLS; i++) {
        addPathSegment(fromX, fromZ, path[i].wx, path[i].wz)
        fromX = path[i].wx
        fromZ = path[i].wz
      }
      return
    }
    if (!activeUse || activeUse.spec.entry !== 'walk') return
    const toX = state === 'USE_ENTER' ? activeUse.useWx : state === 'USE_EXIT' ? activeUse.approachWx : posX
    const toZ = state === 'USE_ENTER' ? activeUse.useWz : state === 'USE_EXIT' ? activeUse.approachWz : posZ
    if (Math.hypot(toX - posX, toZ - posZ) > 0.02) addPathSegment(posX, posZ, toX, toZ)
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
    avoid: readonly NavCell[] | null,
  ): SleepPlan | null {
    const def = Object.hasOwn(furnitureById, placed.id) ? furnitureById[placed.id] : undefined
    if (!def || def.sub !== 'bedroomBed') return null
    const approach = nav.findBedApproachCell(placed, reachable, avoid)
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

  function sleepTarget(plan: SleepPlan): OwnerTarget {
    return {
      key: `owner:sleep:${plan.bedUid}`,
      kind: 'sleep',
      point: { wx: plan.approachWx, wz: plan.approachWz, y: 0, zone: 'indoor', cell: plan.approachCell },
      faceYaw: plan.approachFaceYaw,
      sleepPlan: plan,
    }
  }

  function furnitureCenter(placed: PlacedFurniture): { wx: number; wz: number } {
    const span = furnitureSpan(furnitureById[placed.id], placed.turn)
    return {
      wx: (placed.x + span.w / 2) * cellSize - layout.width,
      wz: (placed.z + span.d / 2) * cellSize - D,
    }
  }

  // Any free slot of the piece meant for one. With a meal it is the laid seat of the table.
  function buildUsePlan(
    placed: PlacedFurniture,
    reachable: ReachableSet,
    avoid: readonly NavCell[] | null,
    forMeal: OwnerMeal | null = null,
    onlySlot = forMeal ? forMeal.seat : -1,
    talk = false,
  ): UsePlan | null {
    if (!Object.hasOwn(furnitureById, placed.id)) return null
    const spec = forMeal || (talk && diningUse(placed.id)) ? diningUse(placed.id) : furnitureUse(placed.id)
    if (!spec || !opts.furniturePlay?.(placed.uid)) return null
    const room = nav.getRoomIdAtCell(placed.x, placed.z)
    if (!room) return null

    const turn = ((placed.turn % 4) + 4) % 4
    const ry = turn * HALF_PI
    const cs = Math.cos(ry)
    const sn = Math.sin(ry)
    const { wx: centerWx, wz: centerWz } = furnitureCenter(placed)

    const plans: UsePlan[] = []
    const count = onlySlot < 0 ? (spec.soloSlots ?? spec.slots.length) : spec.slots.length
    for (let i = 0; i < count; i++) {
      if (onlySlot >= 0 && i !== onlySlot) continue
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
        if (isAvoided(avoid, cell.x, cell.z)) continue
        const { wx, wz } = cellToWorld(layout, cell.x, cell.z)
        plans.push({
          meal: forMeal,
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

  function pickNextIndoorTarget(
    timePeriod: RobotTimePeriod,
    avoid: readonly NavCell[] | null,
  ): { target: OwnerTarget; path: NavPoint[] } | null {
    const curPt = currentIndoorNavPoint()
    if (!curPt.cell) return null
    const reachable = nav.computeReachable(curPt)
    if (reachable.componentSize === 0) return null

    // A meal is getting cold: nothing that would keep the owner busy for long.
    const isWaitingToEat = meal !== null

    // 1. Sleep targets (reachable bedroomBed items)
    const sleepTargets: OwnerTarget[] = []
    // 2. Furniture the owner can use. The owner takes no notice of the rest.
    const useTargets: OwnerTarget[] = []
    for (const placed of nav.getFurnitureList()) {
      const def = Object.hasOwn(furnitureById, placed.id) ? furnitureById[placed.id] : undefined
      if (!def) continue
      if (def.sub === 'bedroomBed') {
        const plan = isWaitingToEat || !sleepAllowed ? null : buildSleepPlan(placed, reachable, avoid)
        if (plan) sleepTargets.push(sleepTarget(plan))
      } else {
        const plan = isWaitingToEat || !soloUseAllowed || isClaimed(placed.uid)
          ? null
          : buildUsePlan(placed, reachable, avoid)
        if (plan) {
          useTargets.push({
            key: `owner:use:${placed.uid}`,
            kind: 'use',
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
        }
      }
    }

    // 3. Indoor window view targets
    const windowTargets: OwnerTarget[] = []
    for (const win of nav.getWindowCandidates()) {
      if (!reachable.indoorCells.has(`${win.x},${win.z}`)) continue
      if (isAvoided(avoid, win.x, win.z)) continue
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
      if (isAvoided(avoid, x, z)) continue
      const { wx, wz } = cellToWorld(layout, x, z)
      wanderTargets.push({
        key: `owner:wander:${x},${z}`,
        kind: 'wander',
        point: { wx, wz, y: 0, zone: 'indoor', cell: { x, z } },
        faceYaw: (rng() * 2 - 1) * Math.PI,
      })
    }

    const sleepWeight = SLEEP_WEIGHT[timePeriod]
    const remainingWeight = 1 - (sleepTargets.length > 0 ? sleepWeight : 0)

    type Bucket = { weight: number; items: OwnerTarget[] }
    const buckets: Bucket[] = []
    if (sleepTargets.length > 0) buckets.push({ weight: sleepWeight, items: sleepTargets })
    const canUse = useTargets.length > 0
    if (canUse) buckets.push({ weight: remainingWeight * 0.49, items: useTargets })
    if (windowTargets.length > 0) buckets.push({ weight: remainingWeight * (canUse ? 0.19 : 0.38), items: windowTargets })
    if (wanderTargets.length > 0) buckets.push({ weight: remainingWeight * (canUse ? 0.32 : 0.62), items: wanderTargets })
    if (buckets.length === 0) return null

    const isFarFromAvoid = (it: OwnerTarget): boolean => {
      const { cell } = it.point
      if (!avoid || !cell) return true
      return avoid.every((c) => Math.abs(cell.x - c.x) + Math.abs(cell.z - c.z) >= 2)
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
        const found = nav.findIndoorPath(curPt.cell!, cand.point.cell, avoid)
        if (found && found.length > 0) {
          return { target: cand, path: found }
        }
      }

      // Deterministic scan still strictly avoiding the others' cells (never route through anyone).
      for (const b of activeBuckets) {
        for (const cand of b.items) {
          if (tried.has(cand.key) || !cand.point.cell) continue
          tried.add(cand.key)
          const found = nav.findIndoorPath(curPt.cell!, cand.point.cell, avoid)
          if (found && found.length > 0) {
            return { target: cand, path: found }
          }
        }
      }
      return null
    }

    if (avoid) {
      return (
        tryPick(false, true) ??
        tryPick(true, true) ??
        tryPick(false, false) ??
        tryPick(true, false)
      )
    }
    return tryPick(false, false) ?? tryPick(true, false)
  }

  // Index of the waypoint to head for. A route starts at the centre of the current cell, which may lie behind.
  function routeStart(route: readonly NavPoint[]): number {
    let i = 0
    while (i < route.length && Math.hypot(route[i].wx - posX, route[i].wz - posZ) < 0.15) i++
    if (i + 1 >= route.length) return i
    const a = route[i]
    const dx = route[i + 1].wx - a.wx
    const dz = route[i + 1].wz - a.wz
    const length = Math.hypot(dx, dz)
    if (length < 1e-4) return i
    const along = ((posX - a.wx) * dx + (posZ - a.wz) * dz) / length
    const beside = Math.abs((posX - a.wx) * dz - (posZ - a.wz) * dx) / length
    return along > 0 && along < length && beside < 0.15 ? i + 1 : i
  }

  // A place to wait may lie between two cells.
  function withEndPoint(route: NavPoint[], target: OwnerTarget): NavPoint[] {
    const { point, kind } = target
    if (kind !== 'wait' || !point.cell) return route
    const center = cellToWorld(layout, point.cell.x, point.cell.z)
    const isOff = Math.hypot(point.wx - center.wx, point.wz - center.wz) > END_POINT_EPS
    return isOff ? [...route, point] : route
  }

  function walkTo(target: OwnerTarget, route: NavPoint[]): void {
    currentTarget = target
    path = route
    pathIndex = routeStart(route)
    blockedTimer = 0
    if (pathIndex >= path.length) enterArrivalBehavior(target)
    else state = 'WALK'
  }

  // Goes round the others if the first step does not lead closer to any of them.
  function goRound(target: OwnerTarget): boolean {
    const from = currentIndoorNavPoint().cell
    if (!from || !target.point.cell) return false
    const found = nav.findIndoorPath(from, target.point.cell, cellsToAvoid())
    if (!found) return false
    const detour = withEndPoint(found, target)
    const index = routeStart(detour)
    if (index >= detour.length) return false
    const dx = detour[index].wx - posX
    const dz = detour[index].wz - posZ
    const dist = Math.hypot(dx, dz)
    const share = dist > 1e-4 ? Math.min(dist, 0.35) / dist : 0
    for (const peer of peers) {
      if (!isInTheWay(peer)) continue
      const now = Math.hypot(peer.wx - posX, peer.wz - posZ)
      const next = Math.hypot(peer.wx - posX - dx * share, peer.wz - posZ - dz * share)
      if (next < MIN_SEPARATION && next < now + 0.02) return false
    }
    path = detour
    pathIndex = index
    return true
  }

  // Drops whatever can wait and heads for the laid seat. Keeps asking while the way there is blocked.
  function goToMeal(): void {
    if (!meal || mealPhase !== 'wanted' || mealRetryTimer > 0 || task !== 'none') return
    if (
      state !== 'IDLE' &&
      state !== 'WALK' &&
      state !== 'WANDER_PAUSE' &&
      state !== 'LOOK_WINDOW'
    ) {
      return
    }
    if (nav.isOutdoor(posX, posZ)) return
    for (const peer of peers) if (peer.busyWithWelcomeOrSocial) return
    mealRetryTimer = MEAL_RETRY_SEC

    const placed = nav.getFurnitureByUid(meal.uid)
    if (!placed || !diningUse(placed.id)) {
      dropMeal()
      return
    }
    const start = currentIndoorNavPoint()
    if (!start.cell) return
    const avoid = cellsToAvoid()
    const plan = buildUsePlan(placed, nav.computeReachable(start), avoid, meal)
    if (!plan) return
    // With no way round the robot, walk up to it: it makes room.
    const route =
      nav.findIndoorPath(start.cell, plan.approachCell, avoid) ??
      nav.findIndoorPath(start.cell, plan.approachCell)
    if (!route || route.length === 0) return
    mealPhase = 'going'
    walkTo(
      {
        key: `owner:meal:${placed.uid}`,
        kind: 'use',
        point: { wx: plan.approachWx, wz: plan.approachWz, y: 0, zone: 'indoor', cell: plan.approachCell },
        faceYaw: plan.approachFaceYaw,
        usePlan: plan,
      },
      route,
    )
  }

  function requestMeal(next: OwnerMeal): void {
    if (disposed) return
    cancelMeal()
    meal = next
    mealPhase = 'wanted'
  }

  function cancelMeal(): void {
    if (disposed) return
    const isEating = activeUse !== null && activeUse.meal !== null
    const isGoing = mealPhase === 'going'
    interruptMeal()
    dropMeal()
    if (isEating || isGoing) {
      enterIdle(0.4, 0.8)
      applyPoseAndTransforms(lastTimeSec, 0, 0)
    }
  }

  // Gives cup and cutlery back and gets up, if the owner sits at the table.
  function interruptMeal(): void {
    if (activeUse?.meal) interruptUse()
  }

  function getMealPhase(): OwnerMealPhase {
    return mealPhase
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

  // With `pairing` the piece is used by two, who are expected close to each other. So are two at a table.
  function startUse(plan: UsePlan, pairing: SharedUse | null = null): boolean {
    if (!isUseStillIntact(plan)) return false
    const isTogether = pairing !== null || plan.meal !== null
    if (!isTogether && isClaimed(plan.uid)) return false
    for (const peer of peers) {
      if (!peer.active || peer.zone !== 'indoor') continue
      if (plan.meal && peer.id === 'mate') continue
      if (isTogether && peer.claimedFurnitureUids.includes(plan.uid)) continue
      if (Math.hypot(peer.wx - plan.useWx, peer.wz - plan.useWz) < USE_ROBOT_CLEARANCE) return false
    }
    const play = opts.furniturePlay?.(plan.uid)
    if (!play) return false

    activeUse = plan
    useInPlace = false
    useExitResolved = false
    useTimer = 0
    useWalkSec = Math.hypot(plan.useWx - posX, plan.useWz - posZ) / USE_WALK_SPEED + USE_TURN_SEC
    useDuration = pairing
      ? pairing.duration
      : plan.spec.minSec + rng() * Math.max(0, plan.spec.maxSec - plan.spec.minSec)
    useFrame.elapsed = 0
    useFrame.duration = useDuration
    useFrame.distance = 0
    if (plan.spec.entry === 'fade') walkAmount = 0
    applyFadeVisual(1)
    activeCompanion = !pairing
      ? pickCompanion(plan)
      : pairing.talk || pairing.companionUid === null
        ? null
        : companionAt(nav.getFurnitureByUid(pairing.companionUid))
    useStage.begin(plan.id, plan.slotIndex, play, {
      wx: plan.useWx,
      wz: plan.useWz,
      yaw: plan.useYaw,
      pick: pairing ? pairing.pick : rng(),
      companion: activeCompanion,
      meal: plan.meal ? plan.meal.set : null,
      pair: pairing ? { role: sharedRole, mateSlot: pairing.slots[1 - sharedRole], talk: pairing.talk } : null,
    })
    redrawFurnitureShadow()
    state = 'USE_ENTER'
    return true
  }

  function takeUseSpot(plan: UsePlan): void {
    posX = plan.useWx
    posY = plan.slot.y
    posZ = plan.useWz
    useInPlace = true
  }

  function beginAction(): void {
    state = 'USE'
    if (shared) shared.inPlace[sharedRole] = true
  }

  function enterArrivalBehavior(target: OwnerTarget): void {
    path = []
    pathIndex = 0
    blockedTimer = 0

    if (target.kind === 'wait') {
      task = 'ready'
      state = 'TASK_WAIT'
      return
    }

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
      if (!startUse(target.usePlan)) enterIdle(0.4, 0.8)
      return
    }

    if (target.kind === 'lookWindow') {
      state = 'LOOK_WINDOW'
      stateTimer = 0
      stateDuration = 3.0 + rng() * 2.0
      return
    }

    state = 'WANDER_PAUSE'
    stateTimer = 0
    stateDuration = 2.0 + rng() * 2.0
  }

  // --- Tasks given from outside ---

  function isFree(): boolean {
    return (
      active &&
      !layoutHidden &&
      !disposed &&
      !nav.isOutdoor(posX, posZ) &&
      meal === null &&
      task === 'none' &&
      (state === 'IDLE' || state === 'WALK' || state === 'WANDER_PAUSE' || state === 'LOOK_WINDOW')
    )
  }

  function setSleepAllowed(allowed: boolean): void {
    // Anyone in bed gets up by themselves, see 'SLEEP'.
    sleepAllowed = allowed
    if (!allowed && state === 'WALK' && currentTarget?.kind === 'sleep') enterIdle(0.4, 0.8)
  }

  function setSoloUseAllowed(allowed: boolean): void {
    soloUseAllowed = allowed
    if (!allowed && state === 'WALK' && currentTarget?.kind === 'use' && !currentTarget.usePlan?.meal) {
      enterIdle(0.4, 0.8)
    }
  }

  function planAlone(): readonly UsePlan[] {
    const plans: UsePlan[] = []
    const start = currentIndoorNavPoint()
    if (!isFree() || !start.cell) return plans
    const reachable = nav.computeReachable(start)
    const avoid = cellsToAvoid()
    for (const placed of nav.getFurnitureList()) {
      const plan = isClaimed(placed.uid) ? null : buildUsePlan(placed, reachable, avoid)
      if (plan) plans.push(plan)
    }
    return shuffled(plans, rng)
  }

  function goAlone(plan: AloneUsePlan, companionUid?: number): boolean {
    const usePlan: UsePlan = { ...(plan as UsePlan), companionUid }
    if (!isFree() || !isUseStillIntact(usePlan)) return false
    const target: OwnerTarget = {
      key: `owner:use:${usePlan.uid}`,
      kind: 'use',
      point: { wx: usePlan.approachWx, wz: usePlan.approachWz, y: 0, zone: 'indoor', cell: usePlan.approachCell },
      faceYaw: usePlan.approachFaceYaw,
      usePlan,
    }
    const route = routeTo(target)
    if (!route) return false
    walkTo(target, route)
    return true
  }

  function routeTo(target: OwnerTarget): NavPoint[] | null {
    const start = currentIndoorNavPoint().cell
    const goal = target.point.cell
    if (!start || !goal) return null
    // With someone in the only passage, walk up to them: they move on or make room.
    return nav.findIndoorPath(start, goal, cellsToAvoid()) ?? nav.findIndoorPath(start, goal)
  }

  function setOff(target: OwnerTarget): boolean {
    const route = routeTo(target)
    if (!route) return false
    task = 'going'
    walkTo(target, withEndPoint(route, target))
    return true
  }

  function goAndWait(point: NavPoint, lookWx: number, lookWz: number): boolean {
    if (!isFree()) return false
    return setOff({
      key: 'owner:wait',
      kind: 'wait',
      point,
      faceYaw: Math.atan2(lookWx - point.wx, lookWz - point.wz),
    })
  }

  function planShared(uid: number, slot: number, taken: readonly NavCell[], talk = false): UsePlan | null {
    if (disposed || !active) return null
    const placed = nav.getFurnitureByUid(uid)
    const start = currentIndoorNavPoint()
    if (!placed || !start.cell) return null
    const avoid = [...(cellsToAvoid() ?? []), ...taken]
    return buildUsePlan(placed, nav.computeReachable(start), avoid, null, slot, talk)
  }

  function goToShared(plan: SharedUsePlan, next: SharedUse, role: 0 | 1): boolean {
    const usePlan = plan as UsePlan
    if (!isFree() || next.broken || !isUseStillIntact(usePlan)) return false
    const accepted = setOff({
      key: `owner:use:${usePlan.uid}`,
      kind: 'wait',
      point: { wx: usePlan.approachWx, wz: usePlan.approachWz, y: 0, zone: 'indoor', cell: usePlan.approachCell },
      faceYaw: usePlan.approachFaceYaw,
      usePlan,
    })
    if (accepted) {
      shared = next
      sharedRole = role
    }
    return accepted
  }

  function startShared(): void {
    const pairing = shared
    const plan = currentTarget?.usePlan
    if (disposed || state !== 'TASK_WAIT' || !pairing || !plan) return
    if (!pairing.broken && startUse(plan, pairing)) {
      task = 'using'
      return
    }
    pairing.broken = true
    enterIdle(0.4, 0.8)
  }

  function cancelTask(): void {
    if (disposed || task === 'none' || task === 'leaving' || task === 'gone') return
    // Already getting up.
    if (state === 'USE_EXIT') return
    interruptUse()
    enterIdle(0.4, 0.8)
    applyPoseAndTransforms(lastTimeSec, 0, 0)
  }

  function startDeparture(): void {
    if (disposed || !active) return
    interruptUse()
    clearRestState()
    dropMeal()
    dropTask()
    currentTarget = null
    if (layoutHidden) {
      vanish()
      return
    }
    path = [
      { wx: entCenterX, wz: D - WELCOME_THRESHOLD_INSET, y: 0, zone: 'indoor' },
      { wx: entCenterX, wz: D + 0.4, y: 0, zone: 'indoor' },
      { wx: entCenterX, wz: D + 0.8, y: 0, zone: 'outdoor' },
      { wx: entCenterX, wz: D + 1.4, y: nav.groundYAt(entCenterX, D + 1.4), zone: 'outdoor' },
      { wx: entCenterX, wz: D + 2.05, y: nav.groundYAt(entCenterX, D + 2.05), zone: 'outdoor' },
    ]
    pathIndex = 0
    while (pathIndex < path.length - 1 && path[pathIndex].wz <= posZ + 0.05) pathIndex++
    leaveFadeTimer = 0
    leaveWaitTimer = 0
    task = 'leaving'
    state = 'LEAVE'
  }

  function vanish(): void {
    root.visible = false
    state = 'HIDDEN'
    task = 'gone'
  }

  // Lets the robot clear the doorway, but not forever.
  function isDoorwayTaken(wp: NavPoint, dt: number): boolean {
    if (leaveWaitTimer >= LEAVE_WAIT_SEC || nav.isOutdoor(posX, posZ)) return false
    for (const peer of peers) {
      if (peer.id !== 'robot' || !peer.active || peer.zone !== 'indoor') continue
      const toX = peer.wx - posX
      const toZ = peer.wz - posZ
      const isAhead = toX * (wp.wx - posX) + toZ * (wp.wz - posZ) > 0
      if (isAhead && Math.hypot(toX, toZ) < MIN_SEPARATION) {
        leaveWaitTimer += dt
        return true
      }
    }
    return false
  }

  function triggerEscape(safe: NavPoint): void {
    dropTask()
    clearRestState()
    path = []
    pathIndex = 0
    currentTarget = null
    blockedTimer = 0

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
      } else if (state === 'SOCIAL_CHAT') {
        const p = clamp(stateTimer / Math.max(0.1, stateDuration), 0, 1)
        const env = smoothstep(p, 0, 0.14) * (1 - smoothstep(p, 0.86, 1))
        const beat = stateTimer + chatBeat
        const waveCycle = (beat * 0.48) % 1
        const wave =
          smoothstep(waveCycle, 0.05, 0.18) * (1 - smoothstep(waveCycle, 0.42, 0.58))
        const talkGesture = Math.max(0, Math.sin(beat * 3.1))
        const nod = Math.max(0, Math.sin(beat * 2.8 + 0.7))
        const sway = Math.sin(beat * 1.5)
        rig.body.rotation.y += 0.09 * sway * env
        rig.body.rotation.x += 0.03 * nod * env
        rig.head.rotation.x += (0.04 + 0.12 * nod) * env
        rig.head.rotation.y = 0.08 * Math.sin(beat * 1.2) * env + rig.head.rotation.y * (1 - env)
        rig.head.rotation.z += 0.07 * sway * env
        rig.right.rotation.x -= (0.34 + 1.28 * wave + 0.18 * talkGesture) * env
        rig.right.rotation.z += (0.12 + 0.22 * Math.sin(beat * 7.4) * wave) * env
        rig.left.rotation.x -= (0.22 + 0.28 * Math.max(0, Math.sin(beat * 2.4 + 1.5))) * env
        rig.left.rotation.z -= 0.08 * env
      }

      if (waitLook > 0 && !isUsing()) {
        // Watches whoever is in the way.
        const w = smoothstep(waitLook, 0, 1)
        const bearing = clamp(normalizeAngle(Math.atan2(blockerWx - posX, blockerWz - posZ) - yaw), -1.25, 1.25)
        const { body, head } = rig
        body.rotation.y += (0.2 * bearing - body.rotation.y) * w
        head.rotation.y += (0.8 * bearing - head.rotation.y) * w
        head.rotation.x += 0.05 * w
        head.rotation.z += 0.07 * Math.sin(timeSec * 0.9) * w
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
    if (!next) {
      interruptUse()
      dropMeal()
    }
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
      fadeInTimer = 0
      dropTask()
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

  function stageWelcomeOutside(fadeIn = false): void {
    if (disposed) return
    active = true
    layoutHidden = false
    if (shared) shared.broken = true
    dropTask()
    fadeInTimer = fadeIn ? VISIT_FADE_SEC : 0
    clearRestState()
    dropMeal()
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
    blockedTimer = 0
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
    dropTask()
    clearRestState()
    dropMeal()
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
    dropMeal()
    dropTask()
    currentTarget = null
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
    dropTask()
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

  function startSocialWait(peerWx: number, peerWz: number, withPeer: OwnerPeerContext['id'] = 'robot'): void {
    if (disposed || !active || layoutHidden) return
    interruptUse()
    dropTask()
    socialPeerId = withPeer
    const dx = peerWx - posX
    const dz = peerWz - posZ
    socialFaceYaw = dx * dx + dz * dz > 1e-4 ? Math.atan2(dx, dz) : yaw
    path = []
    pathIndex = 0
    currentTarget = null
    blockedTimer = 0
    state = 'SOCIAL_WAIT'
  }

  function startSocialChat(peerWx: number, peerWz: number, durationSec: number, beat = 0): void {
    if (disposed || !active || layoutHidden) return
    interruptUse()
    dropTask()
    chatBeat = beat
    const dx = peerWx - posX
    const dz = peerWz - posZ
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

    // Whoever is on the way out does not come back.
    if (task === 'leaving' || task === 'gone') {
      nav.rebuild(currentInterior)
      if (task === 'leaving') vanish()
      return
    }

    if (layoutHidden) {
      interruptUse()
      dropMeal()
      fadeInTimer = 0
      root.visible = false
      walkAmount = 0
      stride = 0
      relocatePopTimer = 0
      slideTimer = 0
      welcomeArrived = false
      blockedTimer = 0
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
        dropTask()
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
    if (layoutHidden || !active || state === 'HIDDEN') {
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
      checkCompanion()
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

    if (
      state === 'WELCOME_WAIT' ||
      state === 'WELCOME_WALK_IN' ||
      state === 'WELCOME_GREET' ||
      state === 'LEAVE'
    ) {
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

    if (state === 'TASK_WAIT' && currentTarget?.usePlan && !isUseStillIntact(currentTarget.usePlan)) {
      enterIdle(0.4, 0.8)
      return
    }

    if (state === 'WALK' && currentTarget) {
      if (currentTarget.kind === 'sleep' && currentTarget.sleepPlan && !isBedStillIntact(currentTarget.sleepPlan)) {
        enterIdle(0.4, 0.8)
        return
      }
      if (currentTarget.usePlan && !isUseStillIntact(currentTarget.usePlan)) {
        enterIdle(0.4, 0.8)
        return
      }
      if (isRemainingPathBlocked()) {
        const curPt = currentIndoorNavPoint()
        const goalCell = currentTarget.point.cell
        const replanned =
          curPt.cell && goalCell ? nav.findIndoorPath(curPt.cell, goalCell) : null
        if (replanned && replanned.length > 0) {
          path = withEndPoint(replanned, currentTarget)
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
    others: readonly OwnerPeerContext[],
    cameraAngle = Math.PI / 4,
  ): void {
    if (disposed) return
    peers = others
    lastTimeSec = timeSec
    if (!active || layoutHidden || state === 'HIDDEN') {
      lastMoveDx = 0
      lastMoveDz = 0
      return
    }

    const dt = Number.isFinite(dtRaw) && dtRaw > 0 ? Math.min(dtRaw, 0.12) : 0
    let moveDx = 0
    let moveDz = 0
    let isHeldUp = false

    if (shared?.broken && (state === 'USE_ENTER' || state === 'USE')) {
      interruptUse()
      enterIdle(0.4, 0.8)
    }
    if (isUsing()) checkCompanion()
    mealRetryTimer = Math.max(0, mealRetryTimer - dt)
    goToMeal()
    if (fadeInTimer > 0) {
      fadeInTimer = Math.max(0, fadeInTimer - dt)
      applyFadeVisual(arrivalAlpha())
    }

    if (state === 'WELCOME_WAIT') {
      walkAmount = Math.max(0, walkAmount - dt * 6.0)
      const diff = normalizeAngle(Math.PI - yaw)
      yaw = normalizeAngle(yaw + diff * Math.min(1, 1 - Math.exp(-dt * TURN_RATE)))
    } else if (state === 'WELCOME_WALK_IN' || state === 'LEAVE') {
      const isLeaving = state === 'LEAVE'
      if (pathIndex >= path.length) {
        walkAmount = Math.max(0, walkAmount - dt * 6.0)
        if (isLeaving) {
          leaveFadeTimer += dt
          applyFadeVisual(1 - smoothstep(leaveFadeTimer, 0, VISIT_FADE_SEC))
          if (leaveFadeTimer >= VISIT_FADE_SEC) vanish()
        } else {
          welcomeArrived = true
        }
      } else if (isLeaving && isDoorwayTaken(path[pathIndex], dt)) {
        walkAmount = Math.max(0, walkAmount - dt * 6.0)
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
          if (pathIndex >= path.length && !isLeaving) {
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
      for (const peer of peers) {
        if (peer.id !== socialPeerId || !peer.active) continue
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
    } else if (state === 'TASK_WAIT') {
      walkAmount = Math.max(0, walkAmount - dt * 6.0)
      if (currentTarget) turnToward(currentTarget.faceYaw, dt)
      else enterIdle(0.4, 0.8)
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
        if (sleepElapsed >= sleepDuration || !sleepAllowed) {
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
          settleUse(gone)
        } else {
          // Midpoint -> end: switch place, facing and mesh while invisible, then fade in.
          takeUseSpot(plan)
          yaw = plan.useYaw
          settleUse(1)
          applyFadeVisual(smoothstep(t, 0.5, 1))
          if (plan.meal) mealPhase = 'dining'
        }
        if (t >= 1) beginAction()
      } else {
        const beforeX = posX
        const beforeZ = posZ
        const arrived = stepUseWalk(plan.useWx, plan.slot.y, plan.useWz, dt)
        moveDx = posX - beforeX
        moveDz = posZ - beforeZ
        if (arrived) turnToward(plan.useYaw, dt)
        const t = clamp(useTimer / useWalkSec, 0, 1)
        settleUse(smoothstep(t, 0, 1))
        if (arrived && t >= 1) {
          takeUseSpot(plan)
          beginAction()
        }
      }
    } else if (state === 'USE') {
      const plan = activeUse
      if (!plan) {
        enterIdle(0.5, 1.0)
      } else {
        turnToward(plan.useYaw, dt)
        // Two on one piece keep to a common clock, which waits for the later one.
        useFrame.elapsed = Math.min(useDuration, shared ? shared.elapsed : useFrame.elapsed + dt)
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
        settleUse(1)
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
          settleUse(1)
          applyFadeVisual(1 - smoothstep(t, 0, 0.5))
        } else {
          if (!useExitResolved) {
            useExitResolved = true
            useInPlace = false
            const exitSpot = resolveExitSpot(plan, plan.useWx, plan.useWz, plan.useYaw)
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
          settleUse(1 - back)
        }
        if (t >= 1) {
          if (currentTarget) lastTargetKey = currentTarget.key
          if (plan.meal) {
            meal = null
            mealPhase = 'done'
          }
          enterIdle(1.5, 3.0)
        }
      } else {
        const beforeX = posX
        const beforeZ = posZ
        const arrived = stepUseWalk(plan.approachWx, 0, plan.approachWz, dt)
        moveDx = posX - beforeX
        moveDz = posZ - beforeZ
        const t = clamp(useTimer / useWalkSec, 0, 1)
        settleUse(1 - smoothstep(t, 0, 1))
        if (arrived && t >= 1) {
          if (currentTarget) lastTargetKey = currentTarget.key
          enterIdle(1.5, 3.0)
        }
      }
    } else if (state === 'IDLE') {
      walkAmount = Math.max(0, walkAmount - dt * 5.0)
      stateTimer += dt
      if (stateTimer >= stateDuration) {
        const picked = pickNextIndoorTarget(timePeriod, cellsToAvoid())
        if (picked && picked.path.length > 0) {
          walkTo(picked.target, picked.path)
        } else {
          stateTimer = 0
          stateDuration = 0.6 + rng() * 0.6
        }
      }
    } else if (state === 'WALK') {
      if (pathIndex >= path.length || !currentTarget) {
        blockedTimer = 0
        if (currentTarget) {
          enterArrivalBehavior(currentTarget)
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
        // regardless of approach angle. Whoever makes room is given time before going round.
        let blocker: OwnerPeerContext | null = null
        let hasCompany = false
        if (!nav.isOutdoor(posX, posZ)) {
          for (const peer of peers) {
            if (!isInTheWay(peer)) continue
            hasCompany = true
            const curDist = Math.hypot(peer.wx - posX, peer.wz - posZ)
            const nextDist = Math.hypot(peer.wx - nextX, peer.wz - nextZ)
            if (nextDist < MIN_SEPARATION && nextDist < curDist - 1e-4) {
              blocker = peer
              break
            }
          }
        }
        if (blocker) {
          isHeldUp = true
          blockerWx = blocker.wx
          blockerWz = blocker.wz
          walkAmount = Math.max(0, walkAmount - dt * 7.5)
          blockedTimer += dt
          if (blockedTimer >= (blocker.yielding ? YIELDING_WAIT_SEC : BLOCKED_WAIT_SEC)) {
            blockedTimer = 0
            if (!goRound(currentTarget)) enterIdle(1.0, 2.0)
          }
        } else {
          blockedTimer = hasCompany ? Math.max(0, blockedTimer - dt) : 0
        }

        if (!blocker && state === 'WALK') {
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
                enterArrivalBehavior(currentTarget)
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
    } else if (state === 'WANDER_PAUSE' || state === 'LOOK_WINDOW') {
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
    waitLook = clamp(waitLook + (isHeldUp ? 4 : -3) * dt, 0, 1)
    refreshPathAhead()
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
    const occupied = reusableState.occupiedFurnitureUids
    occupied.length = 0
    if (activeSleep && (state === 'SLEEP_ENTER' || state === 'SLEEP' || state === 'SLEEP_EXIT')) {
      occupied.push(activeSleep.bedUid)
    } else if (activeUse && isUsing()) {
      occupied.push(activeUse.uid)
      if (activeCompanion) occupied.push(activeCompanion.uid)
    }
    const claimed = reusableState.claimedFurnitureUids
    claimed.length = 0
    for (const uid of occupied) claimed.push(uid)
    if (state === 'WALK' && currentTarget) {
      if (currentTarget.usePlan) claimed.push(currentTarget.usePlan.uid)
      if (currentTarget.sleepPlan) claimed.push(currentTarget.sleepPlan.bedUid)
    }
    if (shared) {
      claimed.push(shared.uid)
      if (shared.companionUid !== null) claimed.push(shared.companionUid)
    }
    if (!visibleActive) pathAhead.length = 0
    reusableState.freeForSocial = isFree()
    reusableState.task = task
    reusableState.welcomeArrived = welcomeArrived
    reusableState.socialState =
      state === 'SOCIAL_WAIT' ? 'waiting' : state === 'SOCIAL_CHAT' ? 'chatting' : 'none'
    return reusableState
  }

  function setAppearance(appearance: ManorOwner3DAppearance): void {
    if (disposed || opts.figure) return
    const next = cloneAppearance(appearance)
    const nextKey = appearanceKey(next)
    if (nextKey === currentAppearanceKey) return
    currentAppearance = next
    if (activeUse) {
      // Got up from a meal already begun: the tray can be cleared.
      const wasDining = mealPhase === 'dining'
      interruptUse()
      if (wasDining) mealPhase = 'done'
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
    dropMeal()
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

  const test: OwnerTest | null = development
    ? {
        plansFor(uid) {
          const plans: UsePlan[] = []
          const placed = nav.getFurnitureByUid(uid)
          const spec = placed ? furnitureUse(placed.id) : null
          const start = currentIndoorNavPoint()
          if (!placed || !spec || !isFree() || !start.cell || isClaimed(uid)) return plans
          const reachable = nav.computeReachable(start)
          const avoid = cellsToAvoid()
          for (let i = 0; i < (spec.soloSlots ?? spec.slots.length); i++) {
            const plan = buildUsePlan(placed, reachable, avoid, null, i)
            if (plan) plans.push(plan)
          }
          return plans
        },
        goSleep(uid) {
          const placed = nav.getFurnitureByUid(uid)
          const start = currentIndoorNavPoint()
          if (!placed || !isFree() || !sleepAllowed || !start.cell) return false
          const plan = buildSleepPlan(placed, nav.computeReachable(start), cellsToAvoid())
          const target = plan && sleepTarget(plan)
          const route = target && routeTo(target)
          if (!target || !route) return false
          walkTo(target, route)
          return true
        },
        standDown() {
          if (disposed || !active || layoutHidden || nav.isOutdoor(posX, posZ)) return
          if (
            state === 'HIDDEN' ||
            state === 'WELCOME_WAIT' ||
            state === 'WELCOME_WALK_IN' ||
            state === 'WELCOME_GREET' ||
            state === 'SLIDE_ESCAPE' ||
            state === 'LEAVE'
          ) {
            return
          }
          if (shared) shared.broken = true
          interruptUse()
          if (activeSleep) {
            const safe = findSafeIndoorPoint(activeSleep.approachWx, activeSleep.approachWz)
            posX = safe.wx
            posZ = safe.wz
            posY = 0
            walkAmount = 0
            relocatePopTimer = RELOCATE_POP_DURATION
          }
          dropMeal()
          enterIdle(0.4, 0.8)
          applyPoseAndTransforms(lastTimeSec, 0, 0)
        },
      }
    : null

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
    setSleepAllowed,
    setSoloUseAllowed,
    planAlone,
    goAlone,
    goAndWait,
    planShared,
    goToShared,
    startShared,
    cancelTask,
    startDeparture,
    requestMeal,
    cancelMeal,
    getMealPhase,
    update,
    getActorState,
    getNav,
    dispose,
    test,
  }
}
