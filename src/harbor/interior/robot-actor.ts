import * as T from 'three'
import { Kit, release, variant } from '../bricks'
import { FIGURE_IRIS_COLORS, ROBOT_MALE_BROW_COLOR } from '../figures/eye-colors'
import { bootCenter, bootDepth, mould, sides, type Moulding } from '../figures/parts'
import robotFemale from '../figures/robot-female'
import robotMale from '../figures/robot-male'
import { seatedKneeY } from '../figures/manor-owner'
import { seatFigure } from '../figures/seated'
import { needsRainwear } from '../weather'
import {
  cellSize,
  cellToWorld,
  createInteriorBrickMaterial,
  worldToCell,
} from './materials'
import type { FurniturePlay } from './furniture'
import type { OwnerTask, SharedUse, SharedUsePlan } from './owner-actor'
import { createOwnerUseStage, diningUse, furnitureUse, type UseSlot, type UseSpec } from './owner-use'
import type { RoomLighting } from './room-lamps'
import {
  createInteriorNavigator,
  type InteriorNavigator,
  type NavCell,
  type NavPoint,
  type RobotTarget,
} from './robot-nav'
import {
  createRobotMotion,
  poseCarry,
  trayGrip,
  type RobotMotionController,
  type RobotMotionState,
} from './robot-motion'
import { CHORE_SPECS, type RobotActionId, type RobotErrandAct } from './robot-interactions'
import { furnitureById, type HouseLayoutDef } from '../../game/house-catalog.ts'
import { furnitureSpan, roomAtCell, type HouseInterior, type PlacedFurniture } from '../../game/house-interior.ts'
import type { InteriorEditPreview } from './scene'

export type { RobotErrandAct }

export type RobotGender = 'female' | 'male'

export type RobotTimePeriod = 'morning' | 'day' | 'evening' | 'night'

export type RobotTapSnapshot = {
  zone: 'indoor' | 'outdoor'
  roomId: string | null
  wx: number
  wy: number
  wz: number
  action: RobotActionId | null
  wearingRainwear: boolean
}

export type HouseRobotOptions = {
  layout: HouseLayoutDef
  interior: HouseInterior
  gender: RobotGender
  lighting?: RoomLighting
  seed?: number
  // Movable parts of a placed piece, or null when it is not mounted.
  furniturePlay?: (uid: number) => FurniturePlay | null
  // Parts of a piece have just left or rejoined the shadow maps, or its seat has moved.
  onFurnitureShadow?: () => void
}

export type RobotUpdateResult = {
  doorTargets: Map<string, number>
  movingOrActing: boolean
}

export type RobotPeerContext = {
  readonly active: boolean
  readonly wx: number
  readonly wz: number
  readonly moveDx: number
  readonly moveDz: number
  readonly zone: 'indoor' | 'outdoor'
  readonly cell: { readonly x: number; readonly z: number } | null
  readonly occupiedFurnitureUids: readonly number[]
  // Cells the person is about to walk through, from the current one on. Empty when not walking.
  readonly pathAhead: readonly { readonly x: number; readonly z: number }[]
  readonly busyWithWelcomeOrSocial: boolean
}

export type RobotSocialState = 'none' | 'approaching' | 'arrived' | 'chatting'

export type RobotActorState = {
  readonly wx: number
  readonly wz: number
  readonly y: number
  readonly moveDx: number
  readonly moveDz: number
  readonly zone: 'indoor' | 'outdoor'
  readonly cell: { readonly x: number; readonly z: number } | null
  readonly talking: boolean
  readonly freeForSocial: boolean
  readonly layoutHidden: boolean
  readonly yielding: boolean
  // Sitting down to talk with someone. Never 'leaving' or 'gone'.
  readonly task: OwnerTask
  // The piece the robot sits on or is heading for.
  readonly claimedFurnitureUids: readonly number[]
}

export type RobotErrand = {
  readonly key: string
  // Where the path ends.
  readonly cell: { readonly x: number; readonly z: number }
  // Reached in a straight line from the centre of the cell. The robot steps back to the centre afterwards.
  readonly standWx: number
  readonly standWz: number
  readonly faceYaw: number
  readonly act: RobotErrandAct
  readonly sec: number
}

export type RobotErrandPhase = 'none' | 'going' | 'acting' | 'leaving' | 'done' | 'failed'

export type HouseRobotController = {
  readonly root: T.Group
  setGender: (gender: RobotGender) => void
  setShadowOpacity: (indoorOpacity: number, outdoorOpacity?: number) => void
  setLayoutHidden: (hidden: boolean, latestInterior?: HouseInterior) => void
  syncInterior: (interior: HouseInterior, editPreview?: InteriorEditPreview | null) => void
  update: (
    dt: number,
    timeSec: number,
    rain: number,
    // Everyone the robot makes room for. A person keeps the same place in the list.
    peers: readonly RobotPeerContext[],
    skipDoorEval?: boolean,
  ) => RobotUpdateResult
  getHeadWorldPosition: (out: T.Vector3) => T.Vector3
  getTapSnapshot: () => RobotTapSnapshot
  getActorState: () => RobotActorState
  getNav: () => InteriorNavigator
  hitTestRay: (raycaster: T.Raycaster) => boolean
  setTalking: (active: boolean, cameraPos?: T.Vector3) => void
  prepareWelcome: (waitPos: { wx: number; wz: number }, faceYaw: number) => void
  updateWelcomeLook: (targetWx: number, targetWz: number) => void
  startWelcomeBow: (targetWx: number, targetWz: number, durationSec: number) => void
  finishWelcome: () => void
  startSocialApproach: (goal: NavPoint, lookWx: number, lookWz: number, maxSteps?: number) => boolean
  startSocialChat: (lookWx: number, lookWz: number, durationSec: number) => void
  cancelSocial: () => void
  getSocialState: () => RobotSocialState
  // The same as for the manor owner, for sitting down to talk only.
  planShared: (uid: number, slot: number, taken: readonly NavCell[], talk?: boolean) => SharedUsePlan | null
  goToShared: (plan: SharedUsePlan, shared: SharedUse, role: 0 | 1) => boolean
  startShared: () => void
  cancelTask: () => void
  startErrand: (errand: RobotErrand) => boolean
  cancelErrand: () => void
  getErrand: () => { readonly key: string; readonly phase: RobotErrandPhase; readonly progress: number }
  // Middle of the underside of a tray held in both hands. Level, with +Z ahead of the robot.
  readonly carryAnchor: T.Object3D
  setCarrying: (carrying: boolean) => void
  dispose: () => void
}

type RobotState =
  | 'IDLE'
  | 'WALK'
  | 'ACT'
  | 'SLIDE_ESCAPE'
  | 'YIELD_GO'
  | 'YIELD_HOLD'
  | 'ERRAND_GO'
  | 'ERRAND_DOCK'
  | 'ERRAND_ACT'
  | 'ERRAND_UNDOCK'
  | 'WELCOME_WAIT'
  | 'WELCOME_BOW'
  | 'SOCIAL_APPROACH'
  | 'SOCIAL_ARRIVED'
  | 'SOCIAL_CHAT'
  | 'TASK_GO'
  | 'TASK_WAIT'
  | 'USE_ENTER'
  | 'USE'
  | 'USE_EXIT'

type StepResult = 'blocked' | 'moving' | 'arrived'

type SeatPlan = {
  readonly uid: number
  readonly id: string
  readonly x: number
  readonly z: number
  readonly turn: number
  readonly spec: UseSpec
  readonly slotIndex: number
  readonly slot: UseSlot
  // The seat lies on the furniture's own cells.
  readonly onFurniture: boolean
  readonly approachCell: NavCell
  readonly approach: NavPoint
  readonly approachFaceYaw: number
  readonly useWx: number
  readonly useWz: number
  readonly useYaw: number
}

type RobotRig = {
  mesh: T.SkinnedMesh
  seatedMesh: T.SkinnedMesh
  fadeWarmupMesh: T.SkinnedMesh
  geometry: T.BufferGeometry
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
  raincoat: T.Mesh
  hood: T.Mesh
  motion: RobotMotionController
  phase: number
}

const ROBOT_SCALE = 0.90
const HIP_HEIGHT = 0.892
const CYCLE_LENGTH = 1.6
const TAU = Math.PI * 2
const HALF_PI = Math.PI / 2

const WALK_SPEED = 2.55
const STEP_SPEED = 2.1
const TURN_RATE = 9.0
const SLIDE_ESCAPE_DURATION = 0.28
const SLIDE_ESCAPE_MAX_DIST = 4.5
const RELOCATE_POP_DURATION = 0.22
const EARLY_FADE_DURATION = 2.0
const RAIN_STOP_WATER_THRESHOLD = 0.15
const MIN_SEPARATION = 1.90
const WALK_BLOCK_LIMIT = 0.25
const WALK_BLOCK_RETRY = 0.5

// The manor owner has the right of way and the robot steps aside.
const YIELD_OVERLAP_DIST = 1.2
const YIELD_NEAR_DIST = 2.6
const YIELD_CLEAR_DIST = 3.0
// How many cells ahead of the owner count as in the way.
const YIELD_ROUTE_CELLS = 4
// A route through the next cell keeps this distance from the middle of the robot's own cell.
const YIELD_PASS_DIST = 1.85
const YIELD_ROUTE_NEAR = 2.4
const YIELD_PARALLEL_SEC = 0.5
const YIELD_STOP_SEC = 1.0
const YIELD_MIN_SEC = 0.6
const YIELD_MAX_SEC = 6.0
const YIELD_COOLDOWN_SEC = 1.0
const YIELD_SEARCH_SEC = 0.6
const YIELD_REPLAN_SEC = 0.3

const DOCK_SPEED = 1.6
const DOCK_FACE_DIST = 0.9
const DOCK_YAW_EPS = 0.08
const ERRAND_TRIES = 3
const ERRAND_RETRY_SEC = 1.5
const POSE_FADE_SEC = 0.35
const ARM_FADE_SEC = 0.2
const LOOK_FADE_SEC = 0.3
// Getting on and off a seat, as for the manor owner.
const USE_TRANSITION_SEC = 0.90
const USE_FOOT_RADIUS = 0.35
const USE_CLEARANCE = 1.2
const SEAT_SHADOW_SEC = 0.1
const EMPTY_DOOR_MAP = new Map<string, number>()

const RAIN_NAVY = 0x21385a
const RAIN_CREAM = 0xfff6d9

const ERRAND_TOOLS: Readonly<Record<RobotErrandAct, RobotMotionState['tool']>> = {
  stir: 'ladle',
  chop: 'knife',
  knead: 'rollingPin',
  serve: 'none',
  collect: 'none',
  wash: 'cloth',
}

function noPick(): void {}

function smooth01(t: number): number {
  return t * t * (3 - 2 * t)
}

function approach(value: number, target: number, step: number): number {
  return value < target ? Math.min(target, value + step) : Math.max(target, value - step)
}

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v
}

function normalizeAngle(rad: number): number {
  let a = (rad + Math.PI) % TAU
  if (a < 0) a += TAU
  return a - Math.PI
}

function createRng(seed: number): () => number {
  let a = (seed | 0) ^ 0x9e3779b9
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// Local lightweight copies of bake / rainGear / stepLeg to maintain strict lazy-load
// isolation from citizens.ts and figures/index.ts.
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
  let rainCount: number | undefined

  for (const { kit, bone, underRainwear } of parts) {
    if (underRainwear) rainCount ??= indices.length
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
    g.userData.rainCount = rainCount
    g.setAttribute('skinIndex', new T.Uint16BufferAttribute(joints, 4))
    g.setAttribute('skinWeight', new T.Float32BufferAttribute(weights, 4))
  }
  return g
}

function buildRainGearGeometry(kind: 'rain' | 'hood'): T.BufferGeometry {
  const k = new Kit()
  if (kind === 'rain') {
    k.box(0, -0.006, 0, 1.096, 0.882, 0.809, 0xffbe14)
    k.box(0, -0.146, 0, 1.143, 0.197, 0.855, 0xffdd47)
    k.flat(0, 0, 0.416, 0.066, 0.845, 0.056, RAIN_NAVY)
    for (const s of sides) k.flat(s * 0.277, 0.17, 0.418, 0.413, 0.086, 0.05, RAIN_CREAM)
    k.cyl(0, 0.781, 0, 0.579, 0.178, 0xffd637)
  } else {
    k.cyl(0, 0.75, 0, 0.696, 0.511, 0xffc916, 0.582)
    k.cyl(0, 0.761, 0, 0.892, 0.104, 0xffde4a)
    k.box(0, 0.111, -0.577, 1.076, 0.691, 0.357, 0xffbe14)
    for (const s of sides) k.box(0.544 * s, 0.172, -0.088, 0.258, 0.642, 0.663, 0xffbe14)
  }
  return bake([{ kit: k, bone: 0 }])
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

// Joint offsets of the figure, with the hips and legs straight.
function restJoints(b: Omit<RobotRig, 'mesh' | 'seatedMesh' | 'fadeWarmupMesh' | 'geometry' | 'skeleton' | 'raincoat' | 'hood' | 'motion' | 'phase'>): void {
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

function createRobotContactShadowTexture(): T.DataTexture {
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

export function createHouseRobot(opts: HouseRobotOptions): HouseRobotController {
  const { layout, lighting } = opts
  const rng = createRng(
    (layout.width * 73856093) ^
      (layout.depth * 19349663) ^
      ((opts.seed ?? 1) * 2654435761),
  )

  const nav = createInteriorNavigator(layout)
  nav.rebuild(opts.interior)

  const root = new T.Group()
  root.name = 'house-interior-robot-root'

  const actorGroup = new T.Group()
  actorGroup.name = 'house-interior-robot-actor'
  actorGroup.scale.setScalar(ROBOT_SCALE)
  root.add(actorGroup)

  const vertexMat = createInteriorBrickMaterial(layout.width, layout.depth, 0.24, lighting, true)
  const fadeMat = createInteriorBrickMaterial(layout.width, layout.depth, 0.24, lighting, true)
  fadeMat.transparent = true
  fadeMat.depthWrite = true
  fadeMat.opacity = 1
  const propMat = createInteriorBrickMaterial(layout.width, layout.depth, 0.24, lighting, false)
  const useStage = createOwnerUseStage(propMat, true)
  const rainGeo = buildRainGearGeometry('rain')
  const hoodGeo = buildRainGearGeometry('hood')

  // Soft radial contact shadow disc following feet (zero shadow-map redraw cost).
  const contactShadowTex = createRobotContactShadowTexture()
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
  contactShadow.name = 'house-interior-robot-shadow'
  contactShadow.renderOrder = 3
  contactShadow.castShadow = false
  contactShadow.receiveShadow = false
  contactShadow.raycast = noPick
  root.add(contactShadow)

  let indoorShadowOpacity = 0.34
  let outdoorShadowOpacity = 0.34

  let disposed = false
  let currentInterior: HouseInterior = opts.interior
  let layoutHidden = false
  let currentGender: RobotGender = opts.gender === 'male' ? 'male' : 'female'
  let wearingRainwear = false
  let rig: RobotRig | null = null

  // Pick initial spawn point near entrance / living area.
  function pickInitialSpawn(): NavPoint {
    const ex = layout.entrance.x + Math.floor(layout.entrance.span / 2)
    const ez = layout.entrance.z
    const candidates: Array<{ x: number; z: number }> = [
      { x: ex, z: ez - 1 },
      { x: ex, z: ez - 2 },
      { x: ex, z: ez },
    ]
    for (const c of candidates) {
      if (nav.isCellWalkable(c.x, c.z)) {
        const { wx, wz } = cellToWorld(layout, c.x, c.z)
        return { wx, wz, y: 0, zone: 'indoor', cell: { x: c.x, z: c.z } }
      }
    }
    const { wx, wz } = cellToWorld(layout, ex, Math.max(0, ez - 1))
    return nav.findNearestSafeCell(wx, wz)
  }

  const spawn = pickInitialSpawn()
  let posX = spawn.wx
  let posZ = spawn.wz
  let posY = spawn.y
  let yaw = 0
  let stride = 0
  let walkAmount = 0
  let relocatePopTimer = 0
  let lastTimeSec = 0

  // Autonomous state machine fields.
  let state: RobotState = 'IDLE'
  let idleTimer = 0
  let idleDuration = 0.6 + rng() * 0.8
  let currentTarget: RobotTarget | null = null
  let lastTargetKey = ''
  let path: NavPoint[] = []
  let pathIndex = 0
  let actElapsed = 0
  let actPoseElapsed = 0
  let actDuration = 4.0
  let actEarlyFade = false
  let slideStartX = posX
  let slideStartZ = posZ
  let slideTarget: NavPoint = spawn
  let slideTimer = 0

  // Conversation pause & raycast hit-box helpers.
  let talking = false
  let talkYaw = 0
  const hitBox = new T.Box3()
  const hitMin = new T.Vector3()
  const hitMax = new T.Vector3()

  // Welcome greeting, social chat, and collision-yield fields.
  let welcomeFaceYaw = 0
  let welcomeElapsed = 0
  let welcomeDuration = 2.8
  let socialLookX = 0
  let socialLookZ = 0
  let socialChatElapsed = 0
  let socialChatDuration = 4.2
  let blockTimer = 0
  let moveDx = 0
  let moveDz = 0
  let lastMoveDx = 0
  let lastMoveDz = 0

  // People in the house. A guard is someone indoors to keep clear of, at the same place as in `peers`.
  let peers: readonly RobotPeerContext[] = []
  const guards: (RobotPeerContext | null)[] = []
  // Who stopped the last step.
  let blockedBy: RobotPeerContext | null = null
  const peerCells: NavCell[] = []

  // Stepping aside for someone.
  // Whom the robot is making room for, until it is done.
  let yieldPeer = -1
  let yieldCell: { x: number; z: number } | null = null
  let yieldPending = false
  let yieldElapsed = 0
  let yieldStopTimer = 0
  let yieldReplanTimer = 0
  let yieldCooldown = 0
  let yieldSearchTimer = 0
  const parallelTimers: number[] = []
  let resumeTarget: RobotTarget | null = null

  // Errand. `dock` is the cell centre the robot left for a spot of its own, until it is back on the grid.
  let errand: RobotErrand | null = null
  let errandGoal: NavPoint = spawn
  let errandElapsed = 0
  let errandFails = 0
  let errandRetryTimer = 0
  let errandInterrupted = false
  let dock: NavPoint | null = null
  const errandReport: { key: string; phase: RobotErrandPhase; progress: number } = {
    key: '',
    phase: 'none',
    progress: 0,
  }

  // Sitting down to talk with someone.
  let task: OwnerTask = 'none'
  let shared: SharedUse | null = null
  let sharedRole: 0 | 1 = 0
  let seatPlan: SeatPlan | null = null
  // On the seat in the seated pose.
  let seated = false
  let useTimer = 0
  let fadeAlpha = 1
  let exitResolved = false
  let exitX = 0
  let exitZ = 0
  let exitYaw = 0
  let seatShadowStale = false
  let seatShadowAt = -Infinity
  const useFrame = { elapsed: 0, duration: 0, distance: 0, timeSec: 0 }

  // Errand pose, faded separately so that it can be left at any moment.
  let poseAct: RobotErrandAct | null = null
  let poseProgress = 0
  let poseElapsed = 0
  let poseBlend = 0
  let lookBlend = 0

  // Tray.
  let carrying = false
  let armHold = 0
  const carryAnchor = new T.Object3D()
  carryAnchor.name = 'house-robot-carry-anchor'
  carryAnchor.scale.setScalar(1 / ROBOT_SCALE)

  const motionState: RobotMotionState = {
    action: 'sweep',
    height: 'mid',
    tool: 'none',
    particle: 'none',
    progress: 0,
    elapsed: 0,
    strength: 1,
  }

  const reusableCell = { x: 0, z: 0 }
  const reusableActorState: {
    wx: number
    wz: number
    y: number
    moveDx: number
    moveDz: number
    zone: 'indoor' | 'outdoor'
    cell: { x: number; z: number } | null
    talking: boolean
    freeForSocial: boolean
    layoutHidden: boolean
    yielding: boolean
    task: OwnerTask
    claimedFurnitureUids: number[]
  } = {
    wx: posX,
    wz: posZ,
    y: posY,
    moveDx: 0,
    moveDz: 0,
    zone: 'indoor',
    cell: null,
    talking: false,
    freeForSocial: false,
    layoutHidden: false,
    yielding: false,
    task: 'none',
    claimedFurnitureUids: [],
  }

  function applyRainwearVisual(): void {
    if (!rig) return
    const rc = rig.geometry.userData.rainCount
    rig.geometry.setDrawRange(0, wearingRainwear && typeof rc === 'number' ? rc : Infinity)
    rig.raincoat.visible = wearingRainwear
    rig.hood.visible = wearingRainwear
  }

  function disposeRig(): void {
    if (!rig) return
    rig.motion.dispose()
    rig.raincoat.removeFromParent()
    rig.hood.removeFromParent()
    rig.fadeWarmupMesh.removeFromParent()
    rig.seatedMesh.removeFromParent()
    rig.mesh.removeFromParent()
    rig.hips.removeFromParent()
    rig.seatedMesh.geometry.dispose()
    rig.geometry.dispose()
    rig.skeleton.dispose()
    rig = null
  }

  function buildRig(gender: RobotGender): void {
    disposeRig()
    const isFemale = gender === 'female'
    const parts = mould(
      isFemale ? robotFemale : robotMale,
      isFemale,
      isFemale ? undefined : ROBOT_MALE_BROW_COLOR,
      { iris: FIGURE_IRIS_COLORS[isFemale ? 'robot-female' : 'robot-male'] },
    )
    const geometry = bake(parts, true)
    const mesh = new T.SkinnedMesh(geometry, vertexMat)
    mesh.name = isFemale ? 'house-robot-female' : 'house-robot-male'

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

    const seatedMesh = new T.SkinnedMesh(bake(seatFigure(parts), true), vertexMat)
    seatedMesh.name = `${mesh.name}-seated`
    seatedMesh.bind(skeleton, mesh.bindMatrix)
    seatedMesh.boundingSphere = mesh.boundingSphere.clone()
    seatedMesh.visible = false
    seatedMesh.castShadow = false
    seatedMesh.receiveShadow = true
    seatedMesh.raycast = noPick

    // Never shown. Has the see-through shader compiled along with the rest of the scene.
    const fadeWarmupMesh = new T.SkinnedMesh(geometry, fadeMat)
    fadeWarmupMesh.name = `${mesh.name}-fade-warmup`
    fadeWarmupMesh.bind(skeleton, mesh.bindMatrix)
    fadeWarmupMesh.visible = false
    fadeWarmupMesh.castShadow = false
    fadeWarmupMesh.receiveShadow = false
    fadeWarmupMesh.raycast = noPick

    actorGroup.add(mesh, seatedMesh, fadeWarmupMesh, hips)

    const raincoat = new T.Mesh(rainGeo, vertexMat)
    raincoat.name = 'house-robot-rain'
    raincoat.position.y = 0.098
    raincoat.castShadow = false
    raincoat.receiveShadow = true
    raincoat.raycast = noPick
    raincoat.visible = false
    body.add(raincoat)

    const hood = new T.Mesh(hoodGeo, vertexMat)
    hood.name = 'house-robot-hood'
    hood.castShadow = false
    hood.receiveShadow = true
    hood.raycast = noPick
    hood.visible = false
    head.add(hood)

    const motion = createRobotMotion({ root: actorGroup, body, head, left, right }, propMat)
    const phase = (isFemale ? 24 : 25) * 2.39996

    rig = {
      mesh,
      seatedMesh,
      fadeWarmupMesh,
      geometry,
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
      raincoat,
      hood,
      motion,
      phase,
    }
    body.add(carryAnchor)
    useStage.attach({ root: actorGroup, hips, body, head, left, right, legL, legR, shinL, shinR })
    applyRainwearVisual()
  }

  function currentNavPoint(): NavPoint {
    if (seated && seatPlan) return seatPlan.approach
    if (dock) return { wx: posX, wz: posZ, y: 0, zone: 'indoor', cell: dock.cell }
    if (nav.isOutdoor(posX, posZ)) {
      return {
        wx: posX,
        wz: posZ,
        y: nav.groundYAt(posX, posZ),
        zone: 'outdoor',
      }
    }
    const raw = worldToCell(layout, posX, posZ)
    return {
      wx: posX,
      wz: posZ,
      y: 0,
      zone: 'indoor',
      cell: {
        x: clamp(raw.x, 0, layout.width - 1),
        z: clamp(raw.z, 0, layout.depth - 1),
      },
    }
  }

  function enterIdle(minSec = 1.8, maxSec = 3.8): void {
    dropTask()
    state = 'IDLE'
    idleTimer = 0
    idleDuration = minSec + rng() * Math.max(0, maxSec - minSec)
    path = []
    pathIndex = 0
    currentTarget = null
    actEarlyFade = false
    blockTimer = 0
    yieldPending = false
    errandInterrupted = false
    resumeTarget = null
    rig?.motion.hide()
  }

  function enterAct(target: RobotTarget): void {
    state = 'ACT'
    currentTarget = target
    path = []
    pathIndex = 0
    actElapsed = 0
    actPoseElapsed = 0
    actDuration = target.spec.minSec + rng() * Math.max(0, target.spec.maxSec - target.spec.minSec)
    actEarlyFade = false
  }

  function triggerEarlyActFadeOut(): void {
    if (state !== 'ACT' || actEarlyFade) return
    actEarlyFade = true
    const p = clamp(actElapsed / Math.max(0.1, actDuration), 0, 1)
    // Preserve exact envelope continuity: envelope(1 - p) === envelope(p) for p < 0.15,
    // and envelope(0.85) === 1 === envelope(p) for p in [0.15, 0.85].
    const nextP = p < 0.15 ? 1 - p : Math.max(p, 0.85)
    actDuration = EARLY_FADE_DURATION
    actElapsed = nextP * EARLY_FADE_DURATION
  }

  function isIndoorSegmentBlocked(ax: number, az: number, bx: number, bz: number): boolean {
    const dist = Math.hypot(bx - ax, bz - az)
    const steps = Math.max(1, Math.ceil(dist / 0.85))
    const W = layout.width
    const D = layout.depth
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
    let prevX = dock ? dock.wx : posX
    let prevZ = dock ? dock.wz : posZ
    let prevIndoor = !nav.isOutdoor(posX, posZ)
    for (let i = pathIndex; i < path.length; i++) {
      const wp = path[i]
      if (wp.zone === 'indoor' && wp.cell && !nav.isCellWalkable(wp.cell.x, wp.cell.z)) {
        return true
      }
      const curIndoor = wp.zone === 'indoor' && wp.wz <= layout.depth - 0.05
      if (prevIndoor && curIndoor && isIndoorSegmentBlocked(prevX, prevZ, wp.wx, wp.wz)) {
        return true
      }
      prevX = wp.wx
      prevZ = wp.wz
      prevIndoor = curIndoor
    }
    return false
  }

  function turnTo(desiredYaw: number, dt: number): void {
    const diff = normalizeAngle(desiredYaw - yaw)
    yaw = normalizeAngle(yaw + diff * Math.min(1, 1 - Math.exp(-dt * TURN_RATE)))
  }

  // Back on the grid, which also completes an errand that was being left.
  function leaveDock(): void {
    if (!dock) return
    dock = null
    if (errandReport.phase === 'leaving') endErrand('done')
  }

  function takePath(next: NavPoint[]): void {
    path = next
    pathIndex = 0
    while (
      pathIndex < path.length &&
      Math.hypot(path[pathIndex].wx - posX, path[pathIndex].wz - posZ) < 0.15
    ) {
      pathIndex++
    }
    if (pathIndex > 0) leaveDock()
    // Between two cells: go straight on instead of back to the centre of the first one.
    if (pathIndex === 0 && path.length > 1) {
      const abx = path[1].wx - path[0].wx
      const abz = path[1].wz - path[0].wz
      const len = Math.hypot(abx, abz)
      const apx = posX - path[0].wx
      const apz = posZ - path[0].wz
      if (len > 1e-4 && apx * abx + apz * abz > 0 && Math.abs(apx * abz - apz * abx) / len < 0.12) {
        pathIndex = 1
      }
    }
  }

  // Walks towards a point, but never closer to anyone than MIN_SEPARATION.
  // With `faceYaw` the robot sidles or steps back instead of turning to where it goes.
  function stepTo(
    wx: number,
    wz: number,
    dt: number,
    speed: number,
    faceYaw: number | null,
  ): StepResult {
    const dx = wx - posX
    const dz = wz - posZ
    const dist = Math.hypot(dx, dz)
    const step = speed * dt
    const reached = dist <= step + 0.03
    const nextX = reached ? wx : posX + (dx / dist) * step
    const nextZ = reached ? wz : posZ + (dz / dist) * step

    for (const guard of guards) {
      if (!guard) continue
      const curDist = Math.hypot(guard.wx - posX, guard.wz - posZ)
      const nextDist = Math.hypot(guard.wx - nextX, guard.wz - nextZ)
      if (nextDist < MIN_SEPARATION && nextDist < curDist - 1e-4) {
        blockedBy = guard
        walkAmount = Math.max(0, walkAmount - dt * 7.5)
        return 'blocked'
      }
    }

    if (faceYaw !== null) turnTo(faceYaw, dt)
    else if (dist > 0.02) turnTo(Math.atan2(dx, dz), dt)
    const backwards = dx * Math.sin(yaw) + dz * Math.cos(yaw) < 0 && faceYaw !== null
    moveDx = nextX - posX
    moveDz = nextZ - posZ
    posX = nextX
    posZ = nextZ
    posY = nav.groundYAt(posX, posZ)
    stride += (backwards ? -1 : 1) * (reached ? dist : step)
    walkAmount = Math.min(1, walkAmount + dt * 5.5)
    return reached ? 'arrived' : 'moving'
  }

  function followPath(dt: number): StepResult {
    if (pathIndex >= path.length) return 'arrived'
    const wp = path[pathIndex]
    const onSteps = nav.isOnEntranceSteps(posX, posZ) || nav.isOnEntranceSteps(wp.wx, wp.wz)
    const result = stepTo(wp.wx, wp.wz, dt, onSteps ? STEP_SPEED : WALK_SPEED, null)
    if (result !== 'arrived') return result
    pathIndex++
    leaveDock()
    return pathIndex >= path.length ? 'arrived' : 'moving'
  }

  function hasActivePeer(): boolean {
    for (const peer of peers) if (peer.active) return true
    return false
  }

  // Where everyone is, for finding a way that leads through nobody. `except` is left out. Reuses one list.
  function occupiedCells(except?: RobotPeerContext): readonly NavCell[] {
    peerCells.length = 0
    for (const peer of peers) {
      if (peer.active && peer.cell && peer !== except) peerCells.push(peer.cell)
    }
    return peerCells
  }

  function isInUse(uid: number): boolean {
    for (const peer of peers) {
      if (peer.active && peer.occupiedFurnitureUids.includes(uid)) return true
    }
    return false
  }

  // Looks for a way round people who stand still. Keeps the present path if there is none.
  function detourTo(goal: NavPoint): boolean {
    const found = nav.findPath(currentNavPoint(), goal, occupiedCells())
    if (!found || found.length === 0) return false
    const oldPath = path
    const oldIndex = pathIndex
    takePath(found)
    if (pathIndex < path.length) {
      const wp = path[pathIndex]
      const dx = wp.wx - posX
      const dz = wp.wz - posZ
      const dist = Math.hypot(dx, dz)
      const probe = dist > 1e-4 ? Math.min(dist, 0.35) / dist : 0
      let clear = true
      for (const guard of guards) {
        if (!guard) continue
        const probeDist = Math.hypot(guard.wx - posX - dx * probe, guard.wz - posZ - dz * probe)
        const curDist = Math.hypot(guard.wx - posX, guard.wz - posZ)
        if (probeDist < MIN_SEPARATION && probeDist < curDist + 0.02) clear = false
      }
      if (clear) return true
    }
    path = oldPath
    pathIndex = oldIndex
    return false
  }

  // --- Right of way ---

  function isWalking(peer: RobotPeerContext): boolean {
    return peer.pathAhead.length > 1 || Math.hypot(peer.moveDx, peer.moveDz) > 1e-4
  }

  function isOnRoute(peer: RobotPeerContext, x: number, z: number): boolean {
    for (const c of peer.pathAhead) {
      if (c.x === x && c.z === z) return true
    }
    return false
  }

  function isRouteNear(peer: RobotPeerContext, reach: number): boolean {
    for (const c of peer.pathAhead) {
      const wx = (c.x + 0.5) * cellSize - layout.width
      const wz = (c.z + 0.5) * cellSize - layout.depth
      if (Math.hypot(wx - posX, wz - posZ) < reach) return true
    }
    return false
  }

  // Whether someone is about to walk through the robot. `moving` robots count only the cell they are in.
  function isInTheWay(peer: RobotPeerContext, cells: number, moving: boolean): boolean {
    const cx = dock?.cell ? dock.cell.x : Math.floor((posX + layout.width) / cellSize)
    const cz = dock?.cell ? dock.cell.z : Math.floor((posZ + layout.depth) / cellSize)
    const last = Math.min(cells, peer.pathAhead.length - 1)
    for (let i = 1; i <= last; i++) {
      const c = peer.pathAhead[i]
      if (c.x === cx && c.z === cz) return true
      if (moving) continue
      const wx = (c.x + 0.5) * cellSize - layout.width
      const wz = (c.z + 0.5) * cellSize - layout.depth
      if (Math.hypot(wx - posX, wz - posZ) < YIELD_PASS_DIST) return true
    }
    return false
  }

  function mustYield(peer: RobotPeerContext, index: number, dt: number): boolean {
    const toX = peer.wx - posX
    const toZ = peer.wz - posZ
    const dist = Math.hypot(toX, toZ)
    if (dist < YIELD_OVERLAP_DIST) return true
    if (yieldCooldown > 0 || !isWalking(peer)) {
      parallelTimers[index] = 0
      return false
    }
    const speed =
      state === 'WALK' ||
      state === 'TASK_GO' ||
      state === 'ERRAND_GO' ||
      state === 'ERRAND_DOCK' ||
      state === 'ERRAND_UNDOCK'
        ? Math.hypot(lastMoveDx, lastMoveDz)
        : 0
    const moving = speed > 1e-4
    const closing = moving && (lastMoveDx * toX + lastMoveDz * toZ) / (speed * dist) > 0.25
    // A robot that merely crosses the route is gone before anyone gets there.
    if (isInTheWay(peer, !moving || closing ? YIELD_ROUTE_CELLS : 1, moving)) return true
    if (!moving || dist >= YIELD_NEAR_DIST) {
      parallelTimers[index] = 0
      return false
    }
    if (closing) return true
    const peerSpeed = Math.hypot(peer.moveDx, peer.moveDz)
    const alongside =
      peerSpeed > 1e-4 &&
      (lastMoveDx * peer.moveDx + lastMoveDz * peer.moveDz) / (speed * peerSpeed) > 0.8
    parallelTimers[index] = alongside ? parallelTimers[index] + dt : 0
    return parallelTimers[index] > YIELD_PARALLEL_SEC
  }

  // The nearest of those the robot has to make room for, or -1.
  function findYieldPeer(dt: number): number {
    let nearest = -1
    let nearestDist = Infinity
    for (let i = 0; i < guards.length; i++) {
      const guard = guards[i]
      if (!guard || !mustYield(guard, i, dt)) continue
      const dist = Math.hypot(guard.wx - posX, guard.wz - posZ)
      if (dist >= nearestDist) continue
      nearest = i
      nearestDist = dist
    }
    return nearest
  }

  function canYield(): boolean {
    if (yieldPending || errandInterrupted || yieldSearchTimer > 0) return false
    if (
      state === 'IDLE' ||
      state === 'WALK' ||
      state === 'ACT' ||
      state === 'TASK_GO' ||
      state === 'TASK_WAIT' ||
      state === 'ERRAND_GO' ||
      state === 'ERRAND_DOCK' ||
      state === 'ERRAND_UNDOCK'
    ) {
      return true
    }
    // A tray on its way to or from the table is not left hanging in the air.
    return state === 'ERRAND_ACT' && errand !== null && errand.act !== 'serve' && errand.act !== 'collect'
  }

  function findYieldPath(peer: RobotPeerContext): NavPoint[] | null {
    const from = currentNavPoint()
    if (!from.cell || !peer.cell) return null
    return nav.findYieldPath(
      from.cell, peer.pathAhead, peer.cell, peer.wx, peer.wz, MIN_SEPARATION, occupiedCells(peer),
    )
  }

  function takeYieldPath(next: NavPoint[], peer: RobotPeerContext): void {
    yieldCell = next[next.length - 1].cell ?? null
    // Already out of the way: stop right here instead of walking back to the centre of the cell.
    const stay =
      next.length === 1 &&
      !dock &&
      !isRouteNear(peer, YIELD_PASS_DIST) &&
      Math.hypot(peer.wx - posX, peer.wz - posZ) >= MIN_SEPARATION
    if (stay) {
      path = []
      pathIndex = 0
    } else {
      takePath(next)
    }
    state = stay ? 'YIELD_HOLD' : 'YIELD_GO'
    blockTimer = 0
    yieldReplanTimer = YIELD_REPLAN_SEC
  }

  // Chores and cooking put their tool away first and leave from there.
  function beginYield(index: number): void {
    const peer = guards[index]!
    const next = findYieldPath(peer)
    parallelTimers.fill(0)
    if (!next) {
      yieldSearchTimer = YIELD_SEARCH_SEC
      return
    }
    yieldPeer = index
    if (state === 'ACT') {
      triggerEarlyActFadeOut()
      yieldPending = true
    } else if (state === 'ERRAND_ACT') {
      errandInterrupted = true
    } else {
      startYield(next, peer)
    }
  }

  function startYield(next: NavPoint[], peer: RobotPeerContext): void {
    const target = state === 'WALK' ? currentTarget : null
    const plan = seatPlan
    const pairing = shared
    endTask()
    enterIdle(0, 0)
    resumeTarget = target
    // Still on the way to the seat.
    if (plan && pairing) holdTask(plan, pairing)
    if (errand && errandReport.phase !== 'leaving') errandReport.phase = 'going'
    yieldElapsed = 0
    yieldStopTimer = 0
    takeYieldPath(next, peer)
  }

  // With `aware` the robot returns to what it was doing only where nobody is in the way.
  function finishYield(aware: boolean): void {
    const target = resumeTarget
    const plan = seatPlan
    const pairing = shared
    yieldCell = null
    yieldCooldown = YIELD_COOLDOWN_SEC
    parallelTimers.fill(0)
    endTask()
    enterIdle(0.3, 0.7)
    errandRetryTimer = 0
    if (plan && pairing) {
      if (!setOffToSeat(plan, pairing)) pairing.broken = true
      return
    }
    if (errand || !target || !nav.isFurnitureTargetStillValid(target)) return
    const cell = target.point.cell
    if (aware) {
      if (target.furnitureUid !== undefined && isInUse(target.furnitureUid)) return
      for (const peer of peers) {
        if (!peer.active || !cell) continue
        if (isOnRoute(peer, cell.x, cell.z) || (cell.x === peer.cell?.x && cell.z === peer.cell.z)) return
      }
    }
    const found = nav.findPath(currentNavPoint(), target.point, aware ? occupiedCells() : null)
    if (!found || found.length === 0) return
    currentTarget = target
    takePath(found)
    state = 'WALK'
  }

  function updateYield(guard: RobotPeerContext | null, dt: number): void {
    if (!guard) {
      finishYield(true)
      return
    }
    yieldElapsed += dt
    yieldStopTimer = isWalking(guard) ? 0 : yieldStopTimer + dt
    const dist = Math.hypot(guard.wx - posX, guard.wz - posZ)
    const clear = yieldElapsed >= YIELD_MIN_SEC && dist >= YIELD_CLEAR_DIST && !isRouteNear(guard, YIELD_ROUTE_NEAR)
    const stopped =
      yieldStopTimer > YIELD_STOP_SEC && (state === 'YIELD_HOLD' || dist >= MIN_SEPARATION)
    if (clear || stopped || yieldElapsed >= YIELD_MAX_SEC) {
      finishYield(true)
      return
    }

    yieldReplanTimer -= dt
    const spoilt = yieldCell !== null && isOnRoute(guard, yieldCell.x, yieldCell.z)
    if (yieldReplanTimer <= 0 && (spoilt || blockTimer >= WALK_BLOCK_RETRY)) {
      const next = findYieldPath(guard)
      if (!next) {
        finishYield(true)
        yieldSearchTimer = YIELD_SEARCH_SEC
        return
      }
      takeYieldPath(next, guard)
    }

    if (state === 'YIELD_GO') {
      const result = followPath(dt)
      blockTimer = result === 'blocked' ? blockTimer + dt : 0
      if (result === 'arrived') state = 'YIELD_HOLD'
    } else {
      walkAmount = Math.max(0, walkAmount - dt * 6.0)
      turnTo(Math.atan2(guard.wx - posX, guard.wz - posZ), dt)
    }
  }

  // --- Errands ---

  function isTrayAct(act: RobotErrandAct | null): act is 'serve' | 'collect' {
    return act === 'serve' || act === 'collect'
  }

  function endErrand(phase: 'done' | 'failed'): void {
    errand = null
    errandInterrupted = false
    errandReport.phase = phase
  }

  function dropErrand(): void {
    errand = null
    errandInterrupted = false
    errandReport.key = ''
    errandReport.phase = 'none'
    errandReport.progress = 0
    carrying = false
  }

  // For moments when the robot is hidden or put somewhere else.
  function resetHands(): void {
    poseAct = null
    poseBlend = 0
    lookBlend = 0
    armHold = 0
  }

  function routeErrand(): boolean {
    const start = currentNavPoint()
    const occupied = occupiedCells()
    // With someone in the only passage, walk up and wait.
    const found =
      (occupied.length > 0 && nav.findPath(start, errandGoal, occupied)) ||
      nav.findPath(start, errandGoal)
    if (!found || found.length === 0) return false
    takePath(found)
    state = 'ERRAND_GO'
    blockTimer = 0
    errandFails = 0
    errandReport.phase = 'going'
    return true
  }

  function updateErrand(guard: RobotPeerContext | null, dt: number): void {
    if (!errand) {
      enterIdle(0.4, 0.9)
      return
    }
    if (state === 'ERRAND_GO') {
      const result = followPath(dt)
      if (result === 'arrived') {
        state = 'ERRAND_DOCK'
      } else if (result === 'moving') {
        blockTimer = 0
      } else {
        blockTimer += dt
        if (blockTimer >= WALK_BLOCK_LIMIT) {
          blockTimer = -WALK_BLOCK_RETRY
          if (blockedBy && !isWalking(blockedBy)) detourTo(errandGoal)
        }
      }
    } else if (state === 'ERRAND_DOCK') {
      dock = errandGoal
      const dist = Math.hypot(errand.standWx - posX, errand.standWz - posZ)
      if (dist > 0.02) {
        const faceYaw = dist > DOCK_FACE_DIST ? null : errand.faceYaw
        stepTo(errand.standWx, errand.standWz, dt, DOCK_SPEED, faceYaw)
      } else {
        walkAmount = Math.max(0, walkAmount - dt * 6.0)
        turnTo(errand.faceYaw, dt)
        if (Math.abs(normalizeAngle(errand.faceYaw - yaw)) < DOCK_YAW_EPS) {
          state = 'ERRAND_ACT'
          poseAct = errand.act
          errandReport.phase = 'acting'
        }
      }
    } else if (state === 'ERRAND_ACT') {
      walkAmount = Math.max(0, walkAmount - dt * 6.0)
      turnTo(errand.faceYaw, dt)
      if (errandInterrupted) {
        if (poseBlend > 0) return
        const next = guard && findYieldPath(guard)
        if (next) startYield(next, guard)
        else errandInterrupted = false
        return
      }
      errandElapsed += dt
      errandReport.progress = clamp(errandElapsed / Math.max(0.1, errand.sec), 0, 1)
      if (errandReport.progress >= 1) {
        state = 'ERRAND_UNDOCK'
        errandReport.phase = 'leaving'
      }
    } else {
      const home = dock ?? errandGoal
      const dist = Math.hypot(home.wx - posX, home.wz - posZ)
      const faceYaw = dist > DOCK_FACE_DIST ? null : errand.faceYaw
      if (stepTo(home.wx, home.wz, dt, DOCK_SPEED, faceYaw) === 'arrived') {
        dock = null
        endErrand('done')
        enterIdle(0.5, 1.0)
      }
    }
  }

  // --- Sitting down to talk ---

  function isSitting(): boolean {
    return state === 'USE_ENTER' || state === 'USE' || state === 'USE_EXIT'
  }

  function isFree(): boolean {
    return (
      !disposed &&
      !layoutHidden &&
      !talking &&
      !nav.isOutdoor(posX, posZ) &&
      !errand &&
      !carrying &&
      task === 'none' &&
      (state === 'IDLE' || state === 'WALK')
    )
  }

  function applyFade(alpha: number): void {
    fadeAlpha = clamp(alpha, 0, 1)
    const isSolid = fadeAlpha >= 0.999
    const material = isSolid ? vertexMat : fadeMat
    fadeMat.opacity = isSolid ? 1 : fadeAlpha
    if (rig && rig.mesh.material !== material) {
      rig.mesh.material = material
      rig.seatedMesh.material = material
    }
    actorGroup.visible = fadeAlpha > 0.005
  }

  function redrawFurnitureShadow(): void {
    seatShadowStale = false
    seatShadowAt = lastTimeSec
    opts.onFurnitureShadow?.()
  }

  // Slides the seat. Its shadow follows in steps, with a last one when it stops.
  function settleSeat(amount: number): void {
    if (useStage.settle(amount)) {
      seatShadowStale = true
      if (lastTimeSec - seatShadowAt >= SEAT_SHADOW_SEC) redrawFurnitureShadow()
    } else if (seatShadowStale) {
      redrawFurnitureShadow()
    }
  }

  // Everything back to the way it is without a task. The robot stays where it is.
  function endTask(): void {
    if (isSitting()) {
      useStage.end()
      redrawFurnitureShadow()
      if (rig) restJoints(rig)
      applyFade(1)
    }
    task = 'none'
    shared = null
    seatPlan = null
    seated = false
    exitResolved = false
  }

  // Breaks off the task from any phase, on the feet and on a free cell, and lets the other one know.
  // Must run while `state` still tells whether the robot is sitting.
  function dropTask(): void {
    if (task === 'none') return
    if (shared) shared.broken = true
    if (seatPlan && isSitting()) {
      if (seated || fadeAlpha < 0.999) relocatePopTimer = RELOCATE_POP_DURATION
      const cell = worldToCell(layout, posX, posZ)
      if (seated || !nav.isCellWalkable(cell.x, cell.z)) {
        resolveExit(seatPlan)
        posX = exitX
        posZ = exitZ
        if (seated) yaw = exitYaw
      }
      posY = 0
      walkAmount = 0
    }
    endTask()
  }

  function holdTask(plan: SeatPlan, pairing: SharedUse): void {
    task = 'going'
    seatPlan = plan
    shared = pairing
  }

  function furnitureCenter(placed: PlacedFurniture): { wx: number; wz: number } {
    const span = furnitureSpan(furnitureById[placed.id], placed.turn)
    return {
      wx: (placed.x + span.w / 2) * cellSize - layout.width,
      wz: (placed.z + span.d / 2) * cellSize - layout.depth,
    }
  }

  function isOnFootprint(placed: PlacedFurniture, x: number, z: number): boolean {
    const { w, d } = furnitureSpan(furnitureById[placed.id], placed.turn)
    return x >= placed.x && x < placed.x + w && z >= placed.z && z < placed.z + d
  }

  // Feet or seat on the floor beside the piece need every cell they touch free and in its room.
  function isFootingClear(
    placed: PlacedFurniture,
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
        if (isOnFootprint(placed, x, z)) continue
        if (!nav.isCellWalkable(x, z) || nav.getRoomIdAtCell(x, z) !== room) return false
      }
    }
    return true
  }

  function isSeatIntact(plan: SeatPlan): boolean {
    const placed = nav.getFurnitureByUid(plan.uid)
    return (
      placed !== undefined &&
      placed.id === plan.id &&
      placed.x === plan.x &&
      placed.z === plan.z &&
      (((placed.turn % 4) + 4) % 4) === plan.turn &&
      nav.isCellWalkable(plan.approachCell.x, plan.approachCell.z) &&
      isFootingClear(placed, plan.slot, plan.onFurniture, plan.useWx, plan.useWz)
    )
  }

  function planShared(uid: number, slotIndex: number, taken: readonly NavCell[], talk = false): SeatPlan | null {
    if (disposed || !talk || nav.isOutdoor(posX, posZ)) return null
    const placed = nav.getFurnitureByUid(uid)
    if (!placed || !Object.hasOwn(furnitureById, placed.id)) return null
    const spec = diningUse(placed.id) ?? furnitureUse(placed.id)
    const slot = spec?.slots[slotIndex]
    if (!spec || !slot || !spec.seated || !opts.furniturePlay?.(uid)) return null
    const room = nav.getRoomIdAtCell(placed.x, placed.z)
    if (!room) return null

    const turn = ((placed.turn % 4) + 4) % 4
    const ry = turn * HALF_PI
    const cs = Math.cos(ry)
    const sn = Math.sin(ry)
    const { wx: centerWx, wz: centerWz } = furnitureCenter(placed)
    const useWx = centerWx + slot.x * cs + slot.z * sn
    const useWz = centerWz - slot.x * sn + slot.z * cs
    const useCell = worldToCell(layout, useWx, useWz)
    const onFurniture = isOnFootprint(placed, useCell.x, useCell.z)
    if (!isFootingClear(placed, slot, onFurniture, useWx, useWz)) return null

    const { indoorCells } = nav.computeReachable(currentNavPoint())
    const occupied = occupiedCells()
    const isTaken = (cells: readonly NavCell[], x: number, z: number): boolean =>
      cells.some((c) => c.x === x && c.z === z)
    for (const from of slot.from) {
      const cell = worldToCell(
        layout,
        centerWx + from.x * cs + from.z * sn,
        centerWz - from.x * sn + from.z * cs,
      )
      if (!nav.isCellWalkable(cell.x, cell.z) || !indoorCells.has(`${cell.x},${cell.z}`)) continue
      if (nav.getRoomIdAtCell(cell.x, cell.z) !== room) continue
      if (isTaken(occupied, cell.x, cell.z) || isTaken(taken, cell.x, cell.z)) continue
      const { wx, wz } = cellToWorld(layout, cell.x, cell.z)
      return {
        uid,
        id: placed.id,
        x: placed.x,
        z: placed.z,
        turn,
        spec,
        slotIndex,
        slot,
        onFurniture,
        approachCell: cell,
        approach: { wx, wz, y: 0, zone: 'indoor', cell },
        approachFaceYaw: Math.atan2(centerWx - wx, centerWz - wz),
        useWx,
        useWz,
        useYaw: normalizeAngle(ry + slot.yaw),
      }
    }
    return null
  }

  function routeToSeat(plan: SeatPlan): boolean {
    const start = currentNavPoint()
    const occupied = occupiedCells()
    // With someone in the only passage, walk up and wait.
    const found =
      (occupied.length > 0 && nav.findPath(start, plan.approach, occupied)) ||
      nav.findPath(start, plan.approach)
    if (!found || found.length === 0) return false
    takePath(found)
    state = 'TASK_GO'
    blockTimer = 0
    return true
  }

  function setOffToSeat(plan: SeatPlan, pairing: SharedUse): boolean {
    if (pairing.broken || !isSeatIntact(plan) || !routeToSeat(plan)) return false
    holdTask(plan, pairing)
    return true
  }

  function goToShared(plan: SharedUsePlan, next: SharedUse, role: 0 | 1): boolean {
    if (!isFree() || wearingRainwear || !next.talk || !setOffToSeat(plan as SeatPlan, next)) return false
    sharedRole = role
    currentTarget = null
    return true
  }

  function startShared(): void {
    if (disposed || state !== 'TASK_WAIT' || !shared || !seatPlan) return
    const plan = seatPlan
    const play = opts.furniturePlay?.(plan.uid)
    if (shared.broken || !play || !isSeatIntact(plan) || isSeatCrossed(plan)) {
      enterIdle(0.4, 0.8)
      return
    }
    task = 'using'
    state = 'USE_ENTER'
    seated = false
    exitResolved = false
    useTimer = 0
    walkAmount = 0
    useFrame.elapsed = 0
    useFrame.duration = shared.duration
    useStage.begin(plan.id, plan.slotIndex, play, {
      wx: plan.useWx,
      wz: plan.useWz,
      yaw: plan.useYaw,
      pick: shared.pick,
      companion: null,
      meal: null,
      pair: { role: sharedRole, mateSlot: shared.slots[1 - sharedRole], talk: true },
    })
    redrawFurnitureShadow()
  }

  // Someone is walking right through the seat. Whoever shares the piece stands waiting beside it.
  function isSeatCrossed(plan: SeatPlan): boolean {
    for (const peer of peers) {
      if (!peer.active || peer.zone !== 'indoor' || !isWalking(peer)) continue
      if (peer.occupiedFurnitureUids.includes(plan.uid)) continue
      if (Math.hypot(peer.wx - plan.useWx, peer.wz - plan.useWz) < USE_CLEARANCE) return true
    }
    return false
  }

  function cancelTask(): void {
    // Already getting up.
    if (disposed || task === 'none' || state === 'USE_EXIT') return
    if (state === 'YIELD_GO' || state === 'YIELD_HOLD') {
      dropTask()
      return
    }
    enterIdle(0.4, 0.8)
    applyPoseAndTransforms(lastTimeSec, 0)
  }

  // Where to stand up: the approach cell, or the nearest one in the room that nobody stands near.
  function resolveExit(plan: SeatPlan): void {
    const isClear = (wx: number, wz: number): boolean => {
      for (const peer of peers) {
        if (!peer.active || peer.zone !== 'indoor' || !peer.cell) continue
        if (Math.hypot(wx - peer.wx, wz - peer.wz) < MIN_SEPARATION) return false
      }
      return true
    }
    const { approach, approachCell } = plan
    let wx = approach.wx
    let wz = approach.wz
    if (!nav.isCellWalkable(approachCell.x, approachCell.z) || !isClear(wx, wz)) {
      const room = nav.getRoomIdAtCell(approachCell.x, approachCell.z)
      let nearest = Infinity
      for (let z = 0; z < layout.depth; z++) {
        for (let x = 0; x < layout.width; x++) {
          if (!nav.isCellWalkable(x, z) || (room && nav.getRoomIdAtCell(x, z) !== room)) continue
          const center = cellToWorld(layout, x, z)
          const dist = Math.hypot(center.wx - approach.wx, center.wz - approach.wz)
          if (dist >= nearest || !isClear(center.wx, center.wz)) continue
          nearest = dist
          wx = center.wx
          wz = center.wz
        }
      }
      if (nearest === Infinity) {
        const safe = nav.findNearestSafeCell(approach.wx, approach.wz)
        wx = safe.wx
        wz = safe.wz
      }
    }
    exitResolved = true
    exitX = wx
    exitZ = wz
    exitYaw = Math.atan2(wx - plan.useWx, wz - plan.useWz)
  }

  function updateSharedTask(dt: number): void {
    const plan = seatPlan
    if (!plan || !shared) {
      enterIdle(0.4, 0.9)
      return
    }
    if (state === 'TASK_GO') {
      const result = followPath(dt)
      if (result === 'arrived') {
        state = 'TASK_WAIT'
        task = 'ready'
      } else if (result === 'moving') {
        blockTimer = 0
      } else {
        blockTimer += dt
        if (blockTimer >= WALK_BLOCK_LIMIT) {
          blockTimer = 0
          if (blockedBy && !isWalking(blockedBy) && !detourTo(plan.approach)) enterIdle(0.3, 0.7)
        }
      }
      return
    }
    walkAmount = Math.max(0, walkAmount - dt * 6.0)
    if (state === 'TASK_WAIT') {
      turnTo(plan.approachFaceYaw, dt)
      return
    }
    useTimer += dt
    const t = clamp(useTimer / USE_TRANSITION_SEC, 0, 1)
    if (state === 'USE_ENTER') {
      if (t < 0.5) {
        // Turns to the piece and fades out while the seat slides into place.
        turnTo(plan.approachFaceYaw, dt)
        const gone = smooth01(t * 2)
        applyFade(1 - gone)
        settleSeat(gone)
      } else {
        // Changes place, facing and mesh while out of sight, then fades in.
        seated = true
        posX = plan.useWx
        posY = plan.slot.y
        posZ = plan.useWz
        yaw = plan.useYaw
        settleSeat(1)
        applyFade(smooth01(t * 2 - 1))
      }
      if (t >= 1) {
        state = 'USE'
        shared.inPlace[sharedRole] = true
      }
    } else if (state === 'USE') {
      useFrame.elapsed = Math.min(shared.duration, shared.elapsed)
      settleSeat(1)
      if (useFrame.elapsed >= shared.duration) {
        useTimer = 0
        state = 'USE_EXIT'
      }
    } else if (t < 0.5) {
      settleSeat(1)
      applyFade(1 - smooth01(t * 2))
    } else {
      // Fades in on its feet while the seat slides back.
      if (!exitResolved) {
        resolveExit(plan)
        seated = false
        if (rig) restJoints(rig)
      }
      posX = exitX
      posY = 0
      posZ = exitZ
      yaw = exitYaw
      const back = smooth01(t * 2 - 1)
      settleSeat(1 - back)
      applyFade(back)
      if (t >= 1) {
        endTask()
        enterIdle(1.4, 2.8)
      }
    }
  }

  function updateHands(dt: number): void {
    const acting = state === 'ERRAND_ACT' ? errand : null
    const trayAct = acting && isTrayAct(acting.act) ? acting.act : null
    if (acting) {
      poseAct = acting.act
      poseProgress = errandReport.progress
      poseElapsed = errandElapsed
    }
    // The tool appears once the tray has left the hands and is gone when the act is over.
    const posing =
      trayAct !== null ||
      (acting !== null &&
        !talking &&
        !errandInterrupted &&
        armHold < 0.35 &&
        acting.sec - errandElapsed > POSE_FADE_SEC)
    poseBlend = approach(poseBlend, posing ? 1 : 0, dt / POSE_FADE_SEC)
    if (!acting && poseBlend <= 0) poseAct = null
    lookBlend = approach(lookBlend, talking && trayAct ? 1 : 0, dt / LOOK_FADE_SEC)
    const grip = trayAct ? trayGrip(trayAct, errandReport.progress) : carrying ? 1 : 0
    armHold = approach(armHold, grip, dt / ARM_FADE_SEC)
  }

  function playMotion(
    action: RobotMotionState['action'],
    height: RobotMotionState['height'],
    tool: RobotMotionState['tool'],
    particle: RobotMotionState['particle'],
    progress: number,
    elapsed: number,
    strength = 1,
  ): void {
    motionState.action = action
    motionState.height = height
    motionState.tool = tool
    motionState.particle = particle
    motionState.progress = progress
    motionState.elapsed = elapsed
    motionState.strength = strength
    rig?.motion.pose(motionState)
  }

  function applyPoseAndTransforms(timeSec: number, dt: number): void {
    if (!rig) return
    const walk = T.MathUtils.smoothstep(walkAmount, 0, 1)
    const cycle = (((stride / CYCLE_LENGTH) % 1) + 1) % 1
    const swing = Math.cos(TAU * cycle) * walk
    const idle = Math.sin(timeSec * 1.43 + rig.phase)
    const glance = Math.sin(timeSec * 0.76 + rig.phase)

    if (rig.seatedMesh.visible !== seated) {
      rig.seatedMesh.visible = seated
      rig.mesh.visible = !seated
    }
    if (seated) {
      // The talk may have moved any joint last frame.
      restJoints(rig)
      rig.legL.rotation.x = -HALF_PI
      rig.legR.rotation.x = -HALF_PI
      rig.shinL.rotation.x = HALF_PI
      rig.shinR.rotation.x = HALF_PI
      rig.body.rotation.set(0.011 * idle, 0, 0)
      rig.head.rotation.set(0.028 * idle, 0, -0.014 * idle)
      rig.left.rotation.set(0, 0, -0.019)
      rig.right.rotation.set(0, 0, 0.019)
    } else {
      rig.hips.position.y = HIP_HEIGHT + 0.052 * swing * swing
      stepLeg(rig.legL, cycle, walk, rig.hips.position.y)
      stepLeg(rig.legR, (cycle + 0.5) % 1, walk, rig.hips.position.y)
      rig.body.rotation.set(0.011 * idle, -0.039 * swing, 0)
      let glanceAmp = talking ? 0.045 : 0.18
      // The head faces ahead by the time the robot is out of sight, and looks round again afterwards.
      if (state === 'USE_ENTER') glanceAmp *= 1 - T.MathUtils.smoothstep(useTimer, 0, 0.4)
      else if (state === 'USE_EXIT') {
        glanceAmp *= T.MathUtils.smoothstep(useTimer, USE_TRANSITION_SEC - 0.4, USE_TRANSITION_SEC)
      }
      rig.head.rotation.set(0.028 * idle, glanceAmp * glance * (1 - walk * 0.73), -0.014 * idle)
      rig.left.rotation.set(0.163 * swing, 0, -0.019)
      rig.right.rotation.set(-0.163 * swing, 0, 0.019)
    }

    if (!talking && state === 'ACT' && currentTarget) {
      const progress = clamp(actElapsed / Math.max(0.1, actDuration), 0, 1)
      const { action, height, tool, particle } = currentTarget.spec
      playMotion(action, height, tool, particle, progress, actPoseElapsed)
    } else if (!talking && state === 'WELCOME_BOW') {
      const progress = clamp(welcomeElapsed / Math.max(0.1, welcomeDuration), 0, 1)
      playMotion('bow', 'mid', 'none', 'none', progress, welcomeElapsed)
    } else if (!talking && state === 'SOCIAL_CHAT') {
      const progress = clamp(socialChatElapsed / Math.max(0.1, socialChatDuration), 0, 1)
      playMotion('chat', 'mid', 'none', 'none', progress, socialChatElapsed)
    } else if (poseAct && poseBlend > 0) {
      // Cooking repeats until it is faded out. The tray acts follow the progress of the errand.
      const progress = isTrayAct(poseAct) ? poseProgress : 0.5
      playMotion(poseAct, 'mid', ERRAND_TOOLS[poseAct], 'none', progress, poseElapsed, smooth01(poseBlend))
    } else {
      rig.motion.hide()
    }

    if (lookBlend > 0) {
      const look = clamp(normalizeAngle(talkYaw - yaw), -1, 1)
      rig.head.rotation.y += (look - rig.head.rotation.y) * smooth01(lookBlend)
    }
    poseCarry(rig, carryAnchor, smooth01(armHold))

    actorGroup.position.set(posX, posY, posZ)
    actorGroup.rotation.set(0, yaw, 0)
    if (relocatePopTimer > 0) {
      relocatePopTimer = Math.max(0, relocatePopTimer - dt)
      const u = 1 - relocatePopTimer / RELOCATE_POP_DURATION
      const pop = 0.65 + 0.35 * (u * u * (3 - 2 * u))
      actorGroup.scale.setScalar(ROBOT_SCALE * pop)
    } else {
      actorGroup.scale.setScalar(ROBOT_SCALE)
    }

    if (seated) {
      useFrame.timeSec = timeSec
      useStage.pose(useFrame)
    }

    const isOutdoorPos = nav.isOutdoor(posX, posZ)
    contactShadow.visible = fadeAlpha > 0.005 && (!seated || seatPlan!.slot.grounded)
    // Sitting on the floor puts the figure's origin below it.
    contactShadow.position.set(posX, (seated ? 0 : posY) + 0.015, posZ)
    const breath =
      walk > 0.01
        ? 1 + 0.055 * swing * swing
        : 1 + 0.018 * Math.sin(timeSec * 1.43 + rig.phase)
    contactShadow.scale.set(breath, 1, breath)
    contactShadowMat.opacity = (isOutdoorPos ? outdoorShadowOpacity : indoorShadowOpacity) * fadeAlpha
  }

  function triggerEscape(safe: NavPoint): void {
    dropTask()
    path = []
    pathIndex = 0
    currentTarget = null
    resumeTarget = null
    yieldPending = false
    errandInterrupted = false
    dock = null
    if (errand && errandReport.phase !== 'leaving') errandReport.phase = 'going'
    actEarlyFade = false
    rig?.motion.hide()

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
      posY = safe.y
      relocatePopTimer = RELOCATE_POP_DURATION
      walkAmount = 0
      enterIdle(0.5, 0.9)
      applyPoseAndTransforms(lastTimeSec, 0)
    }
  }

  function findEntranceSafePoint(): NavPoint | null {
    const { entrance } = layout
    const centerIdx = Math.floor(entrance.span / 2)
    const ex = entrance.x + centerIdx
    const ez = entrance.z
    const preferred: Array<{ x: number; z: number }> = [
      { x: ex, z: ez - 1 },
      { x: ex, z: ez - 2 },
    ]
    for (const c of preferred) {
      if (!nav.isCellWalkable(c.x, c.z)) continue
      const { wx, wz } = cellToWorld(layout, c.x, c.z)
      const pt: NavPoint = { wx, wz, y: 0, zone: 'indoor', cell: { x: c.x, z: c.z } }
      const reach = nav.computeReachable(pt)
      if (reach.canReachOutdoor || reach.componentSize > 1) {
        return pt
      }
    }
    for (let i = 0; i < entrance.span; i++) {
      const x = entrance.x + ((centerIdx + i) % entrance.span)
      if (nav.isCellWalkable(x, ez)) {
        const { wx, wz } = cellToWorld(layout, x, ez)
        return { wx, wz, y: 0, zone: 'indoor', cell: { x, z: ez } }
      }
    }
    return null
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
      dropTask()
      root.visible = false
      talking = false
      relocatePopTimer = 0
      walkAmount = 0
      stride = 0
      slideTimer = 0
      yieldCell = null
      lastMoveDx = 0
      lastMoveDz = 0
      dock = null
      dropErrand()
      resetHands()
      enterIdle(0.5, 1.2)
      nav.resetDoorTriggers()
      return
    }

    nav.rebuild(currentInterior)

    if (nav.isOutdoor(posX, posZ)) {
      const safe = nav.findNearestSafeCell(posX, posZ)
      posX = safe.wx
      posZ = safe.wz
      posY = safe.y
    } else {
      const curCell = worldToCell(layout, posX, posZ)
      const insideGrid =
        curCell.x >= 0 && curCell.x < layout.width && curCell.z >= 0 && curCell.z < layout.depth
      const curWalkable = insideGrid && nav.isCellWalkable(curCell.x, curCell.z)

      if (!curWalkable) {
        let safe = nav.findNearestSafeCell(posX, posZ)
        if (safe.zone === 'indoor') {
          const safeReach = nav.computeReachable(safe)
          if (safeReach.componentSize <= 1 && !safeReach.canReachOutdoor) {
            const entSafe = findEntranceSafePoint()
            if (entSafe) safe = entSafe
          }
        }
        posX = safe.wx
        posZ = safe.wz
        posY = safe.y
      } else {
        const curCenter = cellToWorld(layout, curCell.x, curCell.z)
        const curReach = nav.computeReachable({
          wx: curCenter.wx,
          wz: curCenter.wz,
          y: 0,
          zone: 'indoor',
          cell: { x: curCell.x, z: curCell.z },
        })
        if (curReach.componentSize <= 1 && !curReach.canReachOutdoor) {
          const entSafe = findEntranceSafePoint()
          if (entSafe) {
            posX = entSafe.wx
            posZ = entSafe.wz
            posY = 0
          } else {
            const safe = nav.findNearestSafeCell(posX, posZ)
            posX = safe.wx
            posZ = safe.wz
            posY = safe.y
          }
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
      if (wearingRainwear) {
        wearingRainwear = false
        applyRainwearVisual()
      }
    }

    talking = false
    stride = 0
    walkAmount = 0
    relocatePopTimer = 0
    slideTimer = 0
    slideStartX = posX
    slideStartZ = posZ
    slideTarget = currentNavPoint()
    enterIdle(0.5, 1.2)
    applyPoseAndTransforms(lastTimeSec, 0)
    root.visible = true
  }

  function syncInterior(interior: HouseInterior, editPreview?: InteriorEditPreview | null): void {
    if (disposed) return
    currentInterior = interior
    if (layoutHidden) return
    const blockedExtra = collectPreviewBlockedCells(layout, editPreview)
    nav.rebuild(interior, blockedExtra)

    // Gets up when the piece is gone or moved, or when something now stands beside it.
    if (isSitting()) {
      const exitCell = exitResolved ? worldToCell(layout, exitX, exitZ) : null
      if (
        !seatPlan ||
        !isSeatIntact(seatPlan) ||
        (exitCell && !nav.isCellWalkable(exitCell.x, exitCell.z))
      ) {
        enterIdle(0.4, 0.8)
        applyPoseAndTransforms(lastTimeSec, 0)
      }
      return
    }

    // Layer 2/4 anti-stuck: check if standing indoor cell (or active slide destination) is blocked.
    // At an errand spot the cell it belongs to counts, since the spot may touch the furniture's own cells.
    if (!nav.isOutdoor(posX, posZ)) {
      const curCell = dock?.cell ?? worldToCell(layout, posX, posZ)
      const insideGrid =
        curCell.x >= 0 && curCell.x < layout.width && curCell.z >= 0 && curCell.z < layout.depth
      const curBlocked = insideGrid && !nav.isCellWalkable(curCell.x, curCell.z)
      const slideDestBlocked =
        state === 'SLIDE_ESCAPE' &&
        slideTarget.zone === 'indoor' &&
        slideTarget.cell !== undefined &&
        !nav.isCellWalkable(slideTarget.cell.x, slideTarget.cell.z)

      if ((state !== 'SLIDE_ESCAPE' && curBlocked) || slideDestBlocked) {
        triggerEscape(nav.findNearestSafeCell(posX, posZ))
        return
      }
    }

    // If acting on a furniture item that was removed or shifted, smoothly finish early.
    if (state === 'ACT' && currentTarget && currentTarget.kind === 'furniture') {
      if (!nav.isFurnitureTargetStillValid(currentTarget)) {
        triggerEarlyActFadeOut()
      }
      return
    }

    // If walking or approaching/yielding, check whether target disappeared or remaining path is now blocked.
    if (state === 'SOCIAL_APPROACH') {
      if (isRemainingPathBlocked()) {
        enterIdle(0.6, 1.2)
      }
      return
    }

    if (state === 'YIELD_GO' || state === 'YIELD_HOLD') {
      if (isRemainingPathBlocked()) finishYield(false)
      return
    }

    if (state === 'ERRAND_GO') {
      if (isRemainingPathBlocked()) enterIdle(0, 0)
      return
    }

    if (state === 'TASK_GO' || state === 'TASK_WAIT') {
      const isLost =
        !seatPlan ||
        !isSeatIntact(seatPlan) ||
        (state === 'TASK_GO' && isRemainingPathBlocked() && !routeToSeat(seatPlan))
      if (isLost) enterIdle(0.4, 0.8)
      return
    }

    if (state === 'WALK' && currentTarget) {
      if (currentTarget.kind === 'furniture' && !nav.isFurnitureTargetStillValid(currentTarget)) {
        enterIdle(0.4, 0.8)
        return
      }
      if (isRemainingPathBlocked()) {
        const replanned = nav.findPath(currentNavPoint(), currentTarget.point)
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
    rainRaw: number,
    nextPeers: readonly RobotPeerContext[],
    skipDoorEval = false,
  ): RobotUpdateResult {
    if (disposed) {
      return { doorTargets: EMPTY_DOOR_MAP, movingOrActing: false }
    }
    lastTimeSec = timeSec
    if (layoutHidden) {
      lastMoveDx = 0
      lastMoveDz = 0
      if (!skipDoorEval) nav.resetDoorTriggers()
      return { doorTargets: EMPTY_DOOR_MAP, movingOrActing: false }
    }
    const dt = Number.isFinite(dtRaw) && dtRaw > 0 ? Math.min(dtRaw, 0.12) : 0
    const rain = clamp(Number.isFinite(rainRaw) ? rainRaw : 0, 0, 1)

    moveDx = 0
    moveDz = 0

    peers = nextPeers
    const keepsClear = !talking && !nav.isOutdoor(posX, posZ)
    guards.length = peers.length
    while (parallelTimers.length < peers.length) parallelTimers.push(0)
    for (let i = 0; i < peers.length; i++) {
      const peer = peers[i]
      const isGuard =
        keepsClear &&
        peer.active &&
        peer.cell !== null &&
        !peer.busyWithWelcomeOrSocial &&
        peer.zone === 'indoor'
      guards[i] = isGuard ? peer : null
      if (!isGuard) parallelTimers[i] = 0
    }
    yieldCooldown = Math.max(0, yieldCooldown - dt)
    yieldSearchTimer = Math.max(0, yieldSearchTimer - dt)

    // Never work on a bed or a piece someone is currently using.
    if (
      currentTarget?.kind === 'furniture' &&
      currentTarget.furnitureUid !== undefined &&
      isInUse(currentTarget.furnitureUid)
    ) {
      if (state === 'ACT') {
        triggerEarlyActFadeOut()
      } else if (state === 'WALK') {
        enterIdle(0.4, 0.8)
      }
    }

    if (shared?.broken && (state === 'USE_ENTER' || state === 'USE')) enterIdle(0.4, 0.8)

    if (canYield()) {
      const index = findYieldPeer(dt)
      if (index >= 0) beginYield(index)
    }
    const guard = guards[yieldPeer] ?? null

    if (talking) {
      walkAmount = Math.max(0, walkAmount - dt * 6.0)
      blockTimer = 0
      // With a tray half on the table only the head turns.
      if (state !== 'ERRAND_ACT' || !errand || !isTrayAct(errand.act)) turnTo(talkYaw, dt)
    } else if (state === 'WELCOME_WAIT') {
      walkAmount = Math.max(0, walkAmount - dt * 6.0)
      blockTimer = 0
      const diff = normalizeAngle(welcomeFaceYaw - yaw)
      yaw = normalizeAngle(yaw + diff * Math.min(1, 1 - Math.exp(-dt * TURN_RATE)))
    } else if (state === 'WELCOME_BOW') {
      walkAmount = Math.max(0, walkAmount - dt * 6.0)
      blockTimer = 0
      const diff = normalizeAngle(welcomeFaceYaw - yaw)
      yaw = normalizeAngle(yaw + diff * Math.min(1, 1 - Math.exp(-dt * TURN_RATE)))
      welcomeElapsed += dt
    } else if (state === 'SOCIAL_APPROACH') {
      blockTimer = 0
      if (pathIndex >= path.length) {
        state = 'SOCIAL_ARRIVED'
      } else {
        const wp = path[pathIndex]
        const dx = wp.wx - posX
        const dz = wp.wz - posZ
        const dist = Math.hypot(dx, dz)
        const step = WALK_SPEED * dt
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
            state = 'SOCIAL_ARRIVED'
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
    } else if (state === 'SOCIAL_ARRIVED') {
      walkAmount = Math.max(0, walkAmount - dt * 6.0)
      const desiredYaw = Math.atan2(socialLookX - posX, socialLookZ - posZ)
      const diff = normalizeAngle(desiredYaw - yaw)
      yaw = normalizeAngle(yaw + diff * Math.min(1, 1 - Math.exp(-dt * TURN_RATE)))
    } else if (state === 'SOCIAL_CHAT') {
      walkAmount = Math.max(0, walkAmount - dt * 6.0)
      const desiredYaw = Math.atan2(socialLookX - posX, socialLookZ - posZ)
      const diff = normalizeAngle(desiredYaw - yaw)
      yaw = normalizeAngle(yaw + diff * Math.min(1, 1 - Math.exp(-dt * TURN_RATE)))
      socialChatElapsed += dt
      if (socialChatElapsed >= socialChatDuration) {
        enterIdle(1.4, 2.8)
      }
    } else if (state === 'YIELD_GO' || state === 'YIELD_HOLD') {
      updateYield(guard, dt)
    } else if (
      state === 'ERRAND_GO' ||
      state === 'ERRAND_DOCK' ||
      state === 'ERRAND_ACT' ||
      state === 'ERRAND_UNDOCK'
    ) {
      updateErrand(guard, dt)
    } else if (
      state === 'TASK_GO' ||
      state === 'TASK_WAIT' ||
      state === 'USE_ENTER' ||
      state === 'USE' ||
      state === 'USE_EXIT'
    ) {
      updateSharedTask(dt)
    } else if (state === 'IDLE') {
      walkAmount = Math.max(0, walkAmount - dt * 5.0)
      if (errand) {
        errandRetryTimer -= dt
        if (errandReport.phase === 'leaving') {
          endErrand('done')
        } else if (errandRetryTimer <= 0 && !routeErrand()) {
          errandRetryTimer = ERRAND_RETRY_SEC
          errandFails++
          if (errandFails >= ERRAND_TRIES) endErrand('failed')
        }
      } else if (!carrying) {
        idleTimer += dt
        if (idleTimer >= idleDuration) {
          const curPt = currentNavPoint()
          const picked = nav.pickNextTarget(
            curPt,
            rain,
            lastTargetKey,
            rng,
            hasActivePeer()
              ? {
                  avoidCell: occupiedCells(),
                  avoidRoute: peers.flatMap((p) => (p.active ? p.pathAhead : [])),
                  avoidFurnitureUids: peers.flatMap((p) => (p.active ? p.occupiedFurnitureUids : [])),
                }
              : undefined,
          )
          if (picked && picked.path.length > 0) {
            currentTarget = picked.target
            takePath(picked.path)
            if (pathIndex >= path.length) {
              enterAct(picked.target)
            } else {
              state = 'WALK'
            }
          } else if (
            !hasActivePeer() &&
            curPt.zone === 'indoor' &&
            curPt.cell &&
            nav.isCellWalkable(curPt.cell.x, curPt.cell.z)
          ) {
            // Isolated spot fallback: perform local indoor sweeping chore.
            enterAct({
              key: `chore:sweepLocal:${curPt.cell.x},${curPt.cell.z}`,
              kind: 'chore',
              choreId: 'sweepIndoor',
              point: curPt,
              faceYaw: (rng() * 2 - 1) * Math.PI,
              spec: CHORE_SPECS.sweepIndoor,
              isOutdoor: false,
            })
          } else {
            idleTimer = 0
            idleDuration = 0.8 + rng() * 0.8
          }
        }
      }
    } else if (state === 'WALK') {
      const result = currentTarget ? followPath(dt) : 'arrived'
      if (result === 'arrived') {
        if (currentTarget && nav.isFurnitureTargetStillValid(currentTarget)) {
          enterAct(currentTarget)
        } else {
          enterIdle(0.5, 1.0)
        }
      } else if (result === 'moving') {
        blockTimer = 0
      } else {
        blockTimer += dt
        if (blockTimer >= WALK_BLOCK_LIMIT) {
          blockTimer = 0
          // People on the move have the right of way: wait here, or step aside when that is due.
          if (blockedBy && !isWalking(blockedBy) && currentTarget && !detourTo(currentTarget.point)) {
            enterIdle(0.3, 0.7)
          }
        }
      }
    } else if (state === 'ACT') {
      walkAmount = Math.max(0, walkAmount - dt * 6.0)
      if (!currentTarget) {
        enterIdle(1.8, 3.4)
      } else {
        turnTo(currentTarget.faceYaw, dt)

        // If watering outdoors when rain starts, gracefully finish and switch behavior.
        if (
          currentTarget.isOutdoor &&
          currentTarget.choreId === 'waterOutdoor' &&
          rain > RAIN_STOP_WATER_THRESHOLD
        ) {
          triggerEarlyActFadeOut()
        }

        actElapsed += dt
        actPoseElapsed += dt
        if (actElapsed >= actDuration) {
          lastTargetKey = currentTarget.key
          const next = yieldPending && guard ? findYieldPath(guard) : null
          if (next) startYield(next, guard)
          else enterIdle(1.8, 3.8)
        }
      }
    } else if (state === 'SLIDE_ESCAPE') {
      blockTimer = 0
      slideTimer += dt
      const t = clamp(slideTimer / SLIDE_ESCAPE_DURATION, 0, 1)
      const s = t * t * (3 - 2 * t)
      const nextX = slideStartX + (slideTarget.wx - slideStartX) * s
      const nextZ = slideStartZ + (slideTarget.wz - slideStartZ) * s
      moveDx = nextX - posX
      moveDz = nextZ - posZ
      posX = nextX
      posZ = nextZ
      posY = nav.groundYAt(posX, posZ)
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
        posY = slideTarget.y
        enterIdle(0.5, 1.1)
      }
    }

    lastMoveDx = moveDx
    lastMoveDz = moveDz
    updateHands(dt)

    // Rainwear hysteresis: strictly off indoors, hysteresis outdoors.
    const isOutdoorPos = nav.isOutdoor(posX, posZ)
    const nextRainwear = isOutdoorPos ? needsRainwear(rain, wearingRainwear) : false
    if (nextRainwear !== wearingRainwear) {
      wearingRainwear = nextRainwear
      applyRainwearVisual()
    }

    applyPoseAndTransforms(timeSec, dt)

    const doorTargets = skipDoorEval
      ? EMPTY_DOOR_MAP
      : nav.evaluateDoorTriggers(posX, posZ, moveDx, moveDz, dt)
    const movingOrActing = talking || state !== 'IDLE' || walkAmount > 0.005 || relocatePopTimer > 0 ||
      poseBlend > 0 || armHold !== (carrying ? 1 : 0)
    return { doorTargets, movingOrActing }
  }

  function getHeadWorldPosition(out: T.Vector3): T.Vector3 {
    return out.set(posX, posY + 3.02, posZ)
  }

  function getTapSnapshot(): RobotTapSnapshot {
    const zone: 'indoor' | 'outdoor' = nav.isOutdoor(posX, posZ) ? 'outdoor' : 'indoor'
    let roomId: string | null = null
    if (zone === 'indoor') {
      const raw = worldToCell(layout, posX, posZ)
      const cx = clamp(raw.x, 0, layout.width - 1)
      const cz = clamp(raw.z, 0, layout.depth - 1)
      roomId = roomAtCell(layout, cx, cz)?.id ?? null
    }
    return {
      zone,
      roomId,
      wx: posX,
      wy: posY,
      wz: posZ,
      action:
        state === 'ACT'
          ? (currentTarget?.spec.action ?? null)
          : state === 'ERRAND_ACT'
            ? (errand?.act ?? null)
            : null,
      wearingRainwear,
    }
  }

  function hitTestRay(raycaster: T.Raycaster): boolean {
    if (disposed || layoutHidden) return false
    hitMin.set(posX - 0.95, posY + 1.5 - 1.60, posZ - 0.95)
    hitMax.set(posX + 0.95, posY + 1.5 + 1.60, posZ + 0.95)
    hitBox.set(hitMin, hitMax)
    return raycaster.ray.intersectsBox(hitBox)
  }

  function getActorState(): RobotActorState {
    const isOut = nav.isOutdoor(posX, posZ)
    // Someone on a piece of furniture leaves the cells beside it free.
    const isOnFurniture = seated && seatPlan !== null && seatPlan.onFurniture
    reusableActorState.wx = posX
    reusableActorState.wz = posZ
    reusableActorState.y = posY
    reusableActorState.moveDx = lastMoveDx
    reusableActorState.moveDz = lastMoveDz
    reusableActorState.zone = isOut ? 'outdoor' : 'indoor'
    if (isOut || isOnFurniture) {
      reusableActorState.cell = null
    } else {
      const raw = worldToCell(layout, posX, posZ)
      reusableCell.x = clamp(raw.x, 0, layout.width - 1)
      reusableCell.z = clamp(raw.z, 0, layout.depth - 1)
      if (dock?.cell && !nav.isCellWalkable(reusableCell.x, reusableCell.z)) {
        reusableCell.x = dock.cell.x
        reusableCell.z = dock.cell.z
      }
      reusableActorState.cell = reusableCell
    }
    reusableActorState.talking = talking
    reusableActorState.layoutHidden = layoutHidden
    reusableActorState.freeForSocial = isFree()
    reusableActorState.task = task
    const claimed = reusableActorState.claimedFurnitureUids
    claimed.length = 0
    if (seatPlan) claimed.push(seatPlan.uid)
    reusableActorState.yielding =
      !talking &&
      (state === 'YIELD_GO' || state === 'YIELD_HOLD' || yieldPending || errandInterrupted)
    return reusableActorState
  }

  function getNav(): InteriorNavigator {
    return nav
  }

  function prepareWelcome(waitPos: { wx: number; wz: number }, faceYaw: number): void {
    if (disposed) return
    dropTask()
    talking = false
    layoutHidden = false
    root.visible = true
    posX = waitPos.wx
    posZ = waitPos.wz
    posY = 0
    yaw = normalizeAngle(faceYaw)
    welcomeFaceYaw = yaw
    welcomeElapsed = 0
    walkAmount = 0
    stride = 0
    relocatePopTimer = 0
    blockTimer = 0
    yieldCell = null
    yieldPending = false
    resumeTarget = null
    dock = null
    dropErrand()
    resetHands()
    path = []
    pathIndex = 0
    currentTarget = null
    lastMoveDx = 0
    lastMoveDz = 0
    if (wearingRainwear) {
      wearingRainwear = false
      applyRainwearVisual()
    }
    rig?.motion.hide()
    state = 'WELCOME_WAIT'
    applyPoseAndTransforms(lastTimeSec, 0)
  }

  function updateWelcomeLook(targetWx: number, targetWz: number): void {
    if (disposed) return
    if (state !== 'WELCOME_WAIT' && state !== 'WELCOME_BOW') return
    const dx = targetWx - posX
    const dz = targetWz - posZ
    if (dx * dx + dz * dz > 1e-4) {
      welcomeFaceYaw = Math.atan2(dx, dz)
    }
  }

  function startWelcomeBow(targetWx: number, targetWz: number, durationSec: number): void {
    if (disposed) return
    const dx = targetWx - posX
    const dz = targetWz - posZ
    if (dx * dx + dz * dz > 1e-4) {
      welcomeFaceYaw = Math.atan2(dx, dz)
    }
    welcomeElapsed = 0
    welcomeDuration = Math.max(0.4, durationSec)
    state = 'WELCOME_BOW'
  }

  function finishWelcome(): void {
    if (disposed) return
    if (state === 'WELCOME_WAIT' || state === 'WELCOME_BOW') {
      rig?.motion.hide()
      enterIdle(0.4, 0.9)
    }
  }

  function startSocialApproach(
    goal: NavPoint,
    lookWx: number,
    lookWz: number,
    maxSteps = 8,
  ): boolean {
    if (disposed || layoutHidden || talking || errand || carrying) return false
    if (nav.isOutdoor(posX, posZ) || goal.zone !== 'indoor' || !goal.cell) return false
    if (state !== 'IDLE' && state !== 'WALK') return false
    const curPt = currentNavPoint()
    if (!curPt.cell) return false
    const steps = nav.findIndoorCellStepCount(curPt.cell, goal.cell, maxSteps)
    if (steps < 0 || steps > maxSteps) return false
    const computed = nav.findIndoorPath(curPt.cell, goal.cell)
    if (!computed || computed.length === 0) return false
    rig?.motion.hide()
    currentTarget = null
    blockTimer = 0
    socialLookX = lookWx
    socialLookZ = lookWz
    path = computed
    pathIndex = 0
    dock = null
    while (
      pathIndex < path.length &&
      Math.hypot(path[pathIndex].wx - posX, path[pathIndex].wz - posZ) < 0.15
    ) {
      pathIndex++
    }
    state = pathIndex >= path.length ? 'SOCIAL_ARRIVED' : 'SOCIAL_APPROACH'
    return true
  }

  function startSocialChat(lookWx: number, lookWz: number, durationSec: number): void {
    if (disposed || layoutHidden || talking) return
    dropTask()
    socialLookX = lookWx
    socialLookZ = lookWz
    socialChatElapsed = 0
    socialChatDuration = Math.max(1.0, durationSec)
    path = []
    pathIndex = 0
    currentTarget = null
    state = 'SOCIAL_CHAT'
  }

  function cancelSocial(): void {
    if (disposed) return
    if (
      state === 'SOCIAL_APPROACH' ||
      state === 'SOCIAL_ARRIVED' ||
      state === 'SOCIAL_CHAT'
    ) {
      rig?.motion.hide()
      enterIdle(0.8, 1.8)
    }
  }

  function getSocialState(): RobotSocialState {
    if (state === 'SOCIAL_APPROACH') return 'approaching'
    if (state === 'SOCIAL_ARRIVED') return 'arrived'
    if (state === 'SOCIAL_CHAT') return 'chatting'
    return 'none'
  }

  function setTalking(active: boolean, cameraPos?: T.Vector3): void {
    if (disposed) return
    if (layoutHidden) {
      talking = false
      return
    }
    const next = Boolean(active)
    talking = next
    if (next) {
      // From a seat the robot is on its feet at once.
      if (
        state === 'WELCOME_WAIT' ||
        state === 'WELCOME_BOW' ||
        state === 'SOCIAL_APPROACH' ||
        state === 'SOCIAL_ARRIVED' ||
        state === 'SOCIAL_CHAT' ||
        task !== 'none'
      ) {
        enterIdle(0.5, 1.0)
      }
      talkYaw = cameraPos ? Math.atan2(cameraPos.x - posX, cameraPos.z - posZ) : yaw
      if (!poseAct) rig?.motion.hide()
    }
  }

  function startErrand(next: RobotErrand): boolean {
    if (disposed || layoutHidden || talking) return false
    if (
      state === 'WELCOME_WAIT' ||
      state === 'WELCOME_BOW' ||
      state === 'SOCIAL_APPROACH' ||
      state === 'SOCIAL_ARRIVED' ||
      state === 'SOCIAL_CHAT'
    ) {
      return false
    }
    const cell = { x: next.cell.x, z: next.cell.z }
    const { wx, wz } = cellToWorld(layout, cell.x, cell.z)
    const goal: NavPoint = { wx, wz, y: 0, zone: 'indoor', cell }
    const found = nav.findPath(currentNavPoint(), goal)
    if (!found || found.length === 0) return false

    dropTask()
    errand = next
    errandGoal = goal
    errandElapsed = 0
    errandFails = 0
    errandRetryTimer = 0
    errandReport.key = next.key
    errandReport.phase = 'going'
    errandReport.progress = 0
    resumeTarget = null
    if (state === 'ACT') triggerEarlyActFadeOut()
    // While stepping aside or sliding clear, the errand waits for that to end.
    else if (state !== 'YIELD_GO' && state !== 'YIELD_HOLD' && state !== 'SLIDE_ESCAPE') enterIdle(0, 0)
    return true
  }

  function cancelErrand(): void {
    if (disposed) return
    dropErrand()
    if (
      state === 'ERRAND_GO' ||
      state === 'ERRAND_DOCK' ||
      state === 'ERRAND_ACT' ||
      state === 'ERRAND_UNDOCK'
    ) {
      enterIdle(0.4, 0.9)
    }
  }

  function getErrand(): typeof errandReport {
    return errandReport
  }

  function setCarrying(next: boolean): void {
    if (disposed || layoutHidden) return
    carrying = Boolean(next)
    if (!carrying || errand) return
    if (state === 'WALK') enterIdle(0.4, 0.9)
    else if (state === 'ACT') triggerEarlyActFadeOut()
  }

  function setGender(gender: RobotGender): void {
    if (disposed) return
    const next: RobotGender = gender === 'male' ? 'male' : 'female'
    if (next === currentGender) return
    if (isSitting()) enterIdle(0.4, 0.8)
    currentGender = next
    buildRig(currentGender)
    applyPoseAndTransforms(lastTimeSec, 0)
  }

  function setShadowOpacity(indoorOpacity: number, outdoorOpacity?: number): void {
    if (disposed) return
    indoorShadowOpacity = clamp(Number.isFinite(indoorOpacity) ? indoorOpacity : 0.34, 0, 1)
    outdoorShadowOpacity = clamp(
      Number.isFinite(outdoorOpacity) ? outdoorOpacity! : indoorShadowOpacity,
      0,
      1,
    )
    contactShadowMat.opacity =
      (nav.isOutdoor(posX, posZ) ? outdoorShadowOpacity : indoorShadowOpacity) * fadeAlpha
  }

  function dispose(): void {
    if (disposed) return
    dropTask()
    disposed = true
    dropErrand()
    useStage.dispose()
    carryAnchor.removeFromParent()
    disposeRig()
    rainGeo.dispose()
    hoodGeo.dispose()
    contactShadow.removeFromParent()
    contactShadowGeo.dispose()
    contactShadowMat.dispose()
    contactShadowTex.dispose()
    vertexMat.dispose()
    fadeMat.dispose()
    propMat.dispose()
    actorGroup.clear()
    actorGroup.removeFromParent()
    root.clear()
    root.removeFromParent()
  }

  buildRig(currentGender)
  applyPoseAndTransforms(0, 0)

  return {
    root,
    setGender,
    setShadowOpacity,
    setLayoutHidden,
    syncInterior,
    update,
    getHeadWorldPosition,
    getTapSnapshot,
    getActorState,
    getNav,
    hitTestRay,
    setTalking,
    prepareWelcome,
    updateWelcomeLook,
    startWelcomeBow,
    finishWelcome,
    startSocialApproach,
    startSocialChat,
    cancelSocial,
    getSocialState,
    planShared,
    goToShared,
    startShared,
    cancelTask,
    startErrand,
    cancelErrand,
    getErrand,
    carryAnchor,
    setCarrying,
    dispose,
  }
}
