import * as T from 'three'
import { Kit, release, variant } from '../bricks'
import { bootCenter, bootDepth, mould, sides, type Moulding } from '../figures/parts'
import robotFemale from '../figures/robot-female'
import robotMale from '../figures/robot-male'
import { needsRainwear } from '../weather'
import {
  cellToWorld,
  createInteriorBrickMaterial,
  worldToCell,
} from './materials'
import type { RoomLighting } from './room-lamps'
import {
  createInteriorNavigator,
  type InteriorNavigator,
  type NavPoint,
  type RobotTarget,
} from './robot-nav'
import { createRobotMotion, type RobotMotionController } from './robot-motion'
import { CHORE_SPECS, type RobotActionId } from './robot-interactions'
import { furnitureById, type HouseLayoutDef } from '../../game/house-catalog.ts'
import { furnitureSpan, roomAtCell, type HouseInterior } from '../../game/house-interior.ts'
import type { InteriorEditPreview } from './scene'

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
  readonly occupiedFurnitureUid: number | null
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
}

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
    peer?: RobotPeerContext | null,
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
  dispose: () => void
}

type RobotState =
  | 'IDLE'
  | 'WALK'
  | 'ACT'
  | 'SLIDE_ESCAPE'
  | 'YIELD_STEP'
  | 'WELCOME_WAIT'
  | 'WELCOME_BOW'
  | 'SOCIAL_APPROACH'
  | 'SOCIAL_ARRIVED'
  | 'SOCIAL_CHAT'

type RobotRig = {
  mesh: T.SkinnedMesh
  geometry: T.BufferGeometry
  skeleton: T.Skeleton
  hips: T.Bone
  body: T.Bone
  head: T.Bone
  left: T.Bone
  right: T.Bone
  legL: T.Bone
  legR: T.Bone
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
const WALK_YIELD_WAIT_LIMIT = 0.25
const IDLE_YIELD_WAIT_LIMIT = 0.30
const IDLE_YIELD_DIST = 2.15
const EMPTY_DOOR_MAP = new Map<string, number>()

const RAIN_NAVY = 0x21385a
const RAIN_CREAM = 0xfff6d9
const MALE_BROW_COLOR = 0x8f8690

function noPick(): void {}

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
  const propMat = createInteriorBrickMaterial(layout.width, layout.depth, 0.24, lighting, false)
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
  let yieldTimer = 0
  let yieldTarget: NavPoint | null = null
  let lastMoveDx = 0
  let lastMoveDz = 0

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
    rig.mesh.removeFromParent()
    rig.geometry.dispose()
    rig.skeleton.dispose()
    rig = null
  }

  function buildRig(gender: RobotGender): void {
    disposeRig()
    const isFemale = gender === 'female'
    const parts = mould(isFemale ? robotFemale : robotMale, isFemale, isFemale ? undefined : MALE_BROW_COLOR)
    const geometry = bake(parts, true)
    const mesh = new T.SkinnedMesh(geometry, vertexMat)
    mesh.name = isFemale ? 'house-robot-female' : 'house-robot-male'

    const joints = Array.from({ length: 6 }, () => new T.Bone())
    const [body, head, left, right, legL, legR] = joints
    const hips = new T.Bone()
    hips.position.y = HIP_HEIGHT
    hips.add(body, legL, legR)
    body.add(head, left, right)
    head.position.set(0, 1.095, 0)
    left.position.set(-0.65, 0.861, 0)
    right.position.set(0.65, 0.861, 0)
    legL.position.x = -0.25
    legR.position.x = 0.25

    mesh.add(hips)
    mesh.updateMatrixWorld(true)
    const skeleton = new T.Skeleton(joints)
    mesh.bind(skeleton)
    mesh.boundingSphere = new T.Sphere(new T.Vector3(0, 1.65, 0), 2.5)
    mesh.castShadow = false
    mesh.receiveShadow = true
    mesh.raycast = noPick
    actorGroup.add(mesh)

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
      geometry,
      skeleton,
      hips,
      body,
      head,
      left,
      right,
      legL,
      legR,
      raincoat,
      hood,
      motion,
      phase,
    }
    applyRainwearVisual()
  }

  function currentNavPoint(): NavPoint {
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
    state = 'IDLE'
    idleTimer = 0
    idleDuration = minSec + rng() * Math.max(0, maxSec - minSec)
    path = []
    pathIndex = 0
    currentTarget = null
    actEarlyFade = false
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
    let prevX = posX
    let prevZ = posZ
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

  function applyPoseAndTransforms(timeSec: number, dt: number): void {
    if (!rig) return
    const walk = T.MathUtils.smoothstep(walkAmount, 0, 1)
    const cycle = (((stride / CYCLE_LENGTH) % 1) + 1) % 1
    const swing = Math.cos(TAU * cycle) * walk
    const idle = Math.sin(timeSec * 1.43 + rig.phase)
    const glance = Math.sin(timeSec * 0.76 + rig.phase)

    rig.hips.position.y = HIP_HEIGHT + 0.052 * swing * swing
    stepLeg(rig.legL, cycle, walk, rig.hips.position.y)
    stepLeg(rig.legR, (cycle + 0.5) % 1, walk, rig.hips.position.y)
    rig.body.rotation.set(0.011 * idle, -0.039 * swing, 0)
    const glanceAmp = talking ? 0.045 : 0.18
    rig.head.rotation.set(0.028 * idle, glanceAmp * glance * (1 - walk * 0.73), -0.014 * idle)
    rig.left.rotation.set(0.163 * swing, 0, -0.019)
    rig.right.rotation.set(-0.163 * swing, 0, 0.019)

    if (!talking && state === 'ACT' && currentTarget) {
      const progress = clamp(actElapsed / Math.max(0.1, actDuration), 0, 1)
      rig.motion.pose({
        action: currentTarget.spec.action,
        height: currentTarget.spec.height,
        tool: currentTarget.spec.tool,
        particle: currentTarget.spec.particle,
        progress,
        elapsed: actPoseElapsed,
      })
    } else if (!talking && state === 'WELCOME_BOW') {
      const progress = clamp(welcomeElapsed / Math.max(0.1, welcomeDuration), 0, 1)
      rig.motion.pose({
        action: 'bow',
        height: 'mid',
        tool: 'none',
        particle: 'none',
        progress,
        elapsed: welcomeElapsed,
      })
    } else if (!talking && state === 'SOCIAL_CHAT') {
      const progress = clamp(socialChatElapsed / Math.max(0.1, socialChatDuration), 0, 1)
      rig.motion.pose({
        action: 'chat',
        height: 'mid',
        tool: 'none',
        particle: 'none',
        progress,
        elapsed: socialChatElapsed,
      })
    } else {
      rig.motion.hide()
    }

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

    const isOutdoorPos = nav.isOutdoor(posX, posZ)
    contactShadow.position.set(posX, posY + 0.015, posZ)
    const breath =
      walk > 0.01
        ? 1 + 0.055 * swing * swing
        : 1 + 0.018 * Math.sin(timeSec * 1.43 + rig.phase)
    contactShadow.scale.set(breath, 1, breath)
    contactShadowMat.opacity = isOutdoorPos ? outdoorShadowOpacity : indoorShadowOpacity
  }

  function triggerEscape(safe: NavPoint): void {
    path = []
    pathIndex = 0
    currentTarget = null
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
      root.visible = false
      talking = false
      relocatePopTimer = 0
      walkAmount = 0
      stride = 0
      slideTimer = 0
      yieldTimer = 0
      yieldTarget = null
      lastMoveDx = 0
      lastMoveDz = 0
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

    // Layer 2/4 anti-stuck: check if standing indoor cell (or active slide destination) is blocked.
    if (!nav.isOutdoor(posX, posZ)) {
      const curCell = worldToCell(layout, posX, posZ)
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

    if (state === 'YIELD_STEP') {
      if (yieldTarget?.cell && !nav.isCellWalkable(yieldTarget.cell.x, yieldTarget.cell.z)) {
        yieldTarget = null
        enterIdle(0.4, 0.8)
      }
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
    peer?: RobotPeerContext | null,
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

    let moveDx = 0
    let moveDz = 0

    const peerActiveIndoor = Boolean(
      peer &&
        peer.active &&
        peer.cell !== null &&
        !peer.busyWithWelcomeOrSocial &&
        !talking &&
        peer.zone === 'indoor' &&
        !nav.isOutdoor(posX, posZ),
    )

    // Never work on a bed or a piece the manor owner is currently using.
    if (
      peer?.active &&
      peer.occupiedFurnitureUid !== null &&
      currentTarget?.kind === 'furniture' &&
      currentTarget.furnitureUid === peer.occupiedFurnitureUid
    ) {
      if (state === 'ACT') {
        triggerEarlyActFadeOut()
      } else if (state === 'WALK') {
        enterIdle(0.4, 0.8)
      }
    }

    if (talking) {
      walkAmount = Math.max(0, walkAmount - dt * 6.0)
      yieldTimer = 0
      const diff = normalizeAngle(talkYaw - yaw)
      yaw = normalizeAngle(yaw + diff * Math.min(1, 1 - Math.exp(-dt * TURN_RATE)))
    } else if (state === 'WELCOME_WAIT') {
      walkAmount = Math.max(0, walkAmount - dt * 6.0)
      yieldTimer = 0
      const diff = normalizeAngle(welcomeFaceYaw - yaw)
      yaw = normalizeAngle(yaw + diff * Math.min(1, 1 - Math.exp(-dt * TURN_RATE)))
    } else if (state === 'WELCOME_BOW') {
      walkAmount = Math.max(0, walkAmount - dt * 6.0)
      yieldTimer = 0
      const diff = normalizeAngle(welcomeFaceYaw - yaw)
      yaw = normalizeAngle(yaw + diff * Math.min(1, 1 - Math.exp(-dt * TURN_RATE)))
      welcomeElapsed += dt
    } else if (state === 'SOCIAL_APPROACH') {
      yieldTimer = 0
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
    } else if (state === 'YIELD_STEP') {
      yieldTimer = 0
      if (!yieldTarget) {
        enterIdle(0.3, 0.7)
      } else {
        const dx = yieldTarget.wx - posX
        const dz = yieldTarget.wz - posZ
        const dist = Math.hypot(dx, dz)
        const step = WALK_SPEED * dt
        const reached = dist <= step + 0.03
        const nextX = reached ? yieldTarget.wx : posX + (dx / dist) * step
        const nextZ = reached ? yieldTarget.wz : posZ + (dz / dist) * step

        // Hard separation guard: never step into owner's personal space even while yielding.
        let blockedYield = false
        if (peerActiveIndoor && peer) {
          const curDist = Math.hypot(peer.wx - posX, peer.wz - posZ)
          const nextDist = Math.hypot(peer.wx - nextX, peer.wz - nextZ)
          if (nextDist < MIN_SEPARATION && nextDist < curDist - 1e-4) {
            blockedYield = true
            yieldTarget = null
            currentTarget = null
            enterIdle(0.3, 0.7)
          }
        }

        if (!blockedYield && yieldTarget) {
          if (dist > 0.02) {
            const desiredYaw = Math.atan2(dx, dz)
            const diff = normalizeAngle(desiredYaw - yaw)
            yaw = normalizeAngle(yaw + diff * Math.min(1, 1 - Math.exp(-dt * TURN_RATE)))
          }
          if (reached) {
            moveDx = yieldTarget.wx - posX
            moveDz = yieldTarget.wz - posZ
            posX = yieldTarget.wx
            posZ = yieldTarget.wz
            posY = nav.groundYAt(posX, posZ)
            stride += dist
            yieldTarget = null
            // Do not rebound back along the old target toward the owner; pick a fresh target.
            currentTarget = null
            enterIdle(0.3, 0.7)
          } else {
            moveDx = nextX - posX
            moveDz = nextZ - posZ
            posX = nextX
            posZ = nextZ
            posY = nav.groundYAt(posX, posZ)
            stride += step
            walkAmount = Math.min(1, walkAmount + dt * 5.5)
          }
        }
      }
    } else if (state === 'IDLE') {
      walkAmount = Math.max(0, walkAmount - dt * 5.0)
      let steppedAside = false
      if (peerActiveIndoor && peer) {
        const toPeerX = peer.wx - posX
        const toPeerZ = peer.wz - posZ
        const dist = Math.hypot(toPeerX, toPeerZ)
        const peerSpeed = Math.hypot(peer.moveDx, peer.moveDz)
        const ownerClosing =
          dist > 1e-4 && peerSpeed > 1e-4
            ? (-toPeerX * peer.moveDx - toPeerZ * peer.moveDz) / (dist * peerSpeed)
            : 0
        if (dist < IDLE_YIELD_DIST && (ownerClosing > 0.25 || dist < MIN_SEPARATION)) {
          yieldTimer += dt
          if (yieldTimer >= IDLE_YIELD_WAIT_LIMIT) {
            const curPt = currentNavPoint()
            const side = curPt.cell ? nav.pickSideStepCell(curPt.cell, peer.wx, peer.wz, peer.cell) : null
            yieldTimer = 0
            if (side) {
              currentTarget = null
              yieldTarget = side
              state = 'YIELD_STEP'
              steppedAside = true
            }
          }
        } else if (dist >= IDLE_YIELD_DIST + 0.15) {
          yieldTimer = 0
        }
      } else {
        yieldTimer = 0
      }

      if (!steppedAside) {
        idleTimer += dt
        if (idleTimer >= idleDuration) {
          const curPt = currentNavPoint()
          const picked = nav.pickNextTarget(
            curPt,
            rain,
            lastTargetKey,
            rng,
            peer?.active
              ? { avoidCell: peer.cell, avoidFurnitureUid: peer.occupiedFurnitureUid }
              : undefined,
          )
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
              enterAct(picked.target)
            } else {
              state = 'WALK'
            }
          } else if (
            !peer?.active &&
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
      if (pathIndex >= path.length || !currentTarget) {
        yieldTimer = 0
        if (currentTarget && nav.isFurnitureTargetStillValid(currentTarget)) {
          enterAct(currentTarget)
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
        // regardless of approach angle, then quickly detour, step aside, or retarget.
        let yielding = false
        if (peerActiveIndoor && peer) {
          const curDist = Math.hypot(peer.wx - posX, peer.wz - posZ)
          const nextDist = Math.hypot(peer.wx - nextX, peer.wz - nextZ)
          if (nextDist < MIN_SEPARATION && nextDist < curDist - 1e-4) {
            yielding = true
            walkAmount = Math.max(0, walkAmount - dt * 7.5)
            yieldTimer += dt
            if (yieldTimer >= WALK_YIELD_WAIT_LIMIT) {
              yieldTimer = 0
              const curPt = currentNavPoint()
              let redirected = false
              if (
                curPt.cell &&
                currentTarget.point.zone === 'indoor' &&
                currentTarget.point.cell
              ) {
                const detour = nav.findIndoorPath(curPt.cell, currentTarget.point.cell, peer.cell)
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
                const side = curPt.cell
                  ? nav.pickSideStepCell(curPt.cell, peer.wx, peer.wz, peer.cell)
                  : null
                if (side) {
                  currentTarget = null
                  yieldTarget = side
                  state = 'YIELD_STEP'
                } else {
                  currentTarget = null
                  enterIdle(0.3, 0.7)
                }
              }
            }
          } else if (curDist >= MIN_SEPARATION + 0.12) {
            yieldTimer = 0
          }
        } else {
          yieldTimer = 0
        }

        if (!yielding) {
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
              if (currentTarget && nav.isFurnitureTargetStillValid(currentTarget)) {
                enterAct(currentTarget)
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
    } else if (state === 'ACT') {
      walkAmount = Math.max(0, walkAmount - dt * 6.0)
      let steppedAside = false
      if (peerActiveIndoor && peer) {
        const toPeerX = peer.wx - posX
        const toPeerZ = peer.wz - posZ
        const dist = Math.hypot(toPeerX, toPeerZ)
        const peerSpeed = Math.hypot(peer.moveDx, peer.moveDz)
        const ownerClosing =
          dist > 1e-4 && peerSpeed > 1e-4
            ? (-toPeerX * peer.moveDx - toPeerZ * peer.moveDz) / (dist * peerSpeed)
            : 0
        if (dist < IDLE_YIELD_DIST && (ownerClosing > 0.25 || dist < MIN_SEPARATION)) {
          yieldTimer += dt
          if (yieldTimer >= IDLE_YIELD_WAIT_LIMIT) {
            const curPt = currentNavPoint()
            const side = curPt.cell ? nav.pickSideStepCell(curPt.cell, peer.wx, peer.wz, peer.cell) : null
            yieldTimer = 0
            if (side) {
              rig?.motion.hide()
              currentTarget = null
              yieldTarget = side
              state = 'YIELD_STEP'
              steppedAside = true
            }
          }
        } else if (dist >= IDLE_YIELD_DIST + 0.15) {
          yieldTimer = 0
        }
      } else {
        yieldTimer = 0
      }

      if (!steppedAside) {
        if (!currentTarget) {
          enterIdle(1.8, 3.4)
        } else {
          const diff = normalizeAngle(currentTarget.faceYaw - yaw)
          yaw = normalizeAngle(yaw + diff * Math.min(1, 1 - Math.exp(-dt * TURN_RATE)))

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
            enterIdle(1.8, 3.8)
          }
        }
      }
    } else if (state === 'SLIDE_ESCAPE') {
      yieldTimer = 0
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
    const movingOrActing = talking || state !== 'IDLE' || walkAmount > 0.005 || relocatePopTimer > 0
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
      action: state === 'ACT' ? (currentTarget?.spec.action ?? null) : null,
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
    reusableActorState.wx = posX
    reusableActorState.wz = posZ
    reusableActorState.y = posY
    reusableActorState.moveDx = lastMoveDx
    reusableActorState.moveDz = lastMoveDz
    reusableActorState.zone = isOut ? 'outdoor' : 'indoor'
    if (isOut) {
      reusableActorState.cell = null
    } else {
      const raw = worldToCell(layout, posX, posZ)
      reusableCell.x = clamp(raw.x, 0, layout.width - 1)
      reusableCell.z = clamp(raw.z, 0, layout.depth - 1)
      reusableActorState.cell = reusableCell
    }
    reusableActorState.talking = talking
    reusableActorState.layoutHidden = layoutHidden
    reusableActorState.freeForSocial =
      !disposed &&
      !layoutHidden &&
      !talking &&
      !isOut &&
      (state === 'IDLE' || state === 'WALK')
    return reusableActorState
  }

  function getNav(): InteriorNavigator {
    return nav
  }

  function prepareWelcome(waitPos: { wx: number; wz: number }, faceYaw: number): void {
    if (disposed) return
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
    yieldTimer = 0
    yieldTarget = null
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
    if (disposed || layoutHidden || talking) return false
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
    yieldTarget = null
    yieldTimer = 0
    socialLookX = lookWx
    socialLookZ = lookWz
    path = computed
    pathIndex = 0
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
      if (
        state === 'WELCOME_WAIT' ||
        state === 'WELCOME_BOW' ||
        state === 'SOCIAL_APPROACH' ||
        state === 'SOCIAL_ARRIVED' ||
        state === 'SOCIAL_CHAT'
      ) {
        enterIdle(0.5, 1.0)
      }
      talkYaw = cameraPos ? Math.atan2(cameraPos.x - posX, cameraPos.z - posZ) : yaw
      rig?.motion.hide()
    }
  }

  function setGender(gender: RobotGender): void {
    if (disposed) return
    const next: RobotGender = gender === 'male' ? 'male' : 'female'
    if (next === currentGender) return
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
    contactShadowMat.opacity = nav.isOutdoor(posX, posZ) ? outdoorShadowOpacity : indoorShadowOpacity
  }

  function dispose(): void {
    if (disposed) return
    disposed = true
    disposeRig()
    rainGeo.dispose()
    hoodGeo.dispose()
    contactShadow.removeFromParent()
    contactShadowGeo.dispose()
    contactShadowMat.dispose()
    contactShadowTex.dispose()
    vertexMat.dispose()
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
    dispose,
  }
}
