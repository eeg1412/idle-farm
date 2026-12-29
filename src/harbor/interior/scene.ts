import * as T from 'three'
import {
  attachRoomLamps,
  buildHouseGrounds,
  buildHouseShell,
  cellSize,
  cellToWorld,
  cloneWithHooks,
  createHouseMaterials,
  createInteriorBrickMaterial,
  worldToCell,
  type ExteriorWallSide,
  type HouseGrounds,
  type HouseMaterials,
  type HouseShell,
  type WallMode,
} from './materials'
import { allocateLamps, type RankedLamp } from './lamp-allocation.ts'
import { RoomLighting, type RoomLampLight } from './room-lamps'
import { detailLevel, Kit, release } from '../bricks'
import { furnitureModel, lampShadeMaterial, type FurniturePlay } from './furniture'
import {
  defaultDoorId,
  defaultFloorId,
  defaultWallId,
  doorKeyOf,
  entranceDoorKey,
  furnitureById,
  houseLayouts,
  layoutDoorKeys,
  roomContainsCell,
  roomRects,
  type FurnitureDef,
  type HouseKind,
  type HouseLayoutDef,
  type RoomDef,
} from '../../game/house-catalog.ts'
import {
  createHouseRobot,
  type HouseRobotController,
  type RobotGender,
  type RobotPeerContext,
  type RobotTimePeriod,
} from './robot-actor'
import {
  createHouseOwner,
  type HouseOwnerController,
  type OwnerPeerContext,
} from './owner-actor'
import { createMealService, type MealCalloutKind, type MealService } from './meal-service'
import { DoorTriggerTracker, type DoorTriggerActor } from './robot-nav'
import { createFurnitureShare } from './shared-play'
import { createSharedRun, findPairs, shuffled, type PairKind } from './shared-run'
import { createHouseVisit, type HouseVisit, type VisitSource } from './visit'
import { createHouseTest, type HouseTest } from './house-test'
import type { RobotActionId } from './robot-interactions'
import {
  doorClearanceCells,
  furnitureSpan,
  isQualifiedHouse,
  roomAtCell,
  type HouseInterior,
  type PlacedFurniture,
} from '../../game/house-interior.ts'
import { defaultManorAppearance } from '../../game/manor-profile.ts'
import type { ManorOwner3DAppearance } from '../figures/manor-owner'
import { estateDayAt } from '../day-cycle'
import { Atmosphere } from '../atmosphere'
import { applyNaturalLighting, renderSunDirection, skylight } from '../daylight'
import { pottedLight } from './potted-light'
import { captureSunResponse, liveSunRain } from '../sun-response'
import type { SharedThreeHost } from '../shared-renderer'
import { graphicsProfile, onGraphicsChange, type GraphicsProfile } from '../../platform/graphics'
import { canvasPresented } from '../../platform/canvas-cover.ts'

declare const __DEV_TEST_MODE__: boolean
const development = typeof __DEV_TEST_MODE__ !== 'undefined' && __DEV_TEST_MODE__

export type InteriorEditPreview = {
  furnitureId: string
  x: number
  z: number
  turn: number
  valid: boolean
  moveUid?: number | null
  lightColor?: number
  lightBrightness?: number
}

export type InteriorSurfaceDraft = {
  rooms?: Record<string, { floor: string; wall: string }>
  doors?: Record<string, string>
}

export type HouseWelcomeBubbleState = {
  readonly active: boolean
  readonly gender: RobotGender
  readonly lineIndex: number
}

export type HouseMealCallBubbleState = {
  readonly active: boolean
  readonly gender: RobotGender
  readonly kind: MealCalloutKind
  readonly lineIndex: number
  readonly alpha: number
}

export type HouseRobotChatContext = {
  role: 'robot'
  gender: RobotGender
  zone: 'indoor' | 'outdoor'
  roomId: string | null
  roomHasAnyLamp: boolean
  roomHasActiveLight: boolean
  lightingOn: boolean
  furnitureCount: number
  hasBed: boolean
  hasToilet: boolean
  hasKitchen: boolean
  action: RobotActionId | null
  raining: boolean
  wearingRainwear: boolean
  timePeriod: RobotTimePeriod
  firefliesVisible: boolean
  wish?: string
}

export type InteriorHit =
  | { type: 'robot'; context: HouseRobotChatContext }
  | { type: 'furniture'; uid: number; id: string; x: number; z: number; turn: number }
  | { type: 'door'; doorKey: string }
  | { type: 'cell'; x: number; z: number; roomId: string }
  | { type: 'none' }

type FurnitureInstance = ReturnType<typeof furnitureModel>

type PlacedEntry = {
  placed: PlacedFurniture
  def: FurnitureDef
  model: FurnitureInstance
  contactShadow?: T.Mesh
  contactOffsetX: number
  contactOffsetZ: number
}

type RainDrop = {
  x: number
  y: number
  z: number
  speed: number
  length: number
}

type Writable<V> = { -readonly [K in keyof V]: V[K] }
type RobotPeer = Writable<Omit<RobotPeerContext, 'occupiedFurnitureUids'>> & { readonly occupiedFurnitureUids: number[] }
type ActorPeer = Writable<Omit<OwnerPeerContext, 'id'>> & Pick<OwnerPeerContext, 'id'>

function createRobotPeer(): RobotPeer {
  return {
    active: false,
    wx: 0,
    wz: 0,
    moveDx: 0,
    moveDz: 0,
    zone: 'indoor',
    cell: null,
    occupiedFurnitureUids: [],
    pathAhead: [],
    busyWithWelcomeOrSocial: false,
  }
}

function createActorPeer(id: OwnerPeerContext['id']): ActorPeer {
  return {
    id,
    active: false,
    wx: 0,
    wz: 0,
    zone: 'indoor',
    cell: null,
    talking: false,
    yielding: false,
    claimedFurnitureUids: [],
    busyWithWelcomeOrSocial: false,
  }
}

type WindowLightSlot = {
  side: ExteriorWallSide
  light: T.PointLight
  normalX: number
  normalZ: number
  totalSpan: number
  hasWindows: boolean
}

type LampCandidate = RankedLamp & {
  wx: number
  wz: number
  color: number
  baseIntensity: number
  factor: number
  distance: number
  decay: number
}

const CEILING_LAMP_DECAY = 1.05
const ACCENT_LAMP_DECAY = 1.35
const EXTERIOR_WALL_SIDES: readonly ExteriorWallSide[] = ['north', 'south', 'east', 'west']

const HALF_PI = Math.PI / 2
const BASE_ANGLE = Math.PI / 4
const CAMERA_ELEVATION = 0.66
const CAMERA_DISTANCE = 92
const TARGET_Y = 0.85
const MIN_ZOOM = 0.95
const MAX_ZOOM = 3.2
const FRAME_SLACK_MS = 4
const DAYLIGHT_SAMPLE_INTERVAL_MS = 250
const PREPARE_FURNITURE_BATCH = 4
const WELCOME_BOW_DURATION_SEC = 2.8
const WELCOME_WALK_TIMEOUT_SEC = 5.5
const SOCIAL_APPROACH_MAX_STEPS = 8
const SOCIAL_APPROACH_TIMEOUT_SEC = 6.0
const SOCIAL_COOLDOWN_MIN_SEC = 24
const SOCIAL_COOLDOWN_RANGE_SEC = 18
const SOCIAL_CHAT_MIN_SEC = 3.8
const SOCIAL_CHAT_RANGE_SEC = 1.0
const WELCOME_LINE_COUNT = 3

const WALL_MODE_ORDER: readonly WallMode[] = ['half', 'full', 'low']

const HIDDEN_EXTERIOR_BY_QUARTER: Readonly<Record<0 | 1 | 2 | 3, readonly ExteriorWallSide[]>> = {
  0: ['south', 'east'],
  1: ['north', 'east'],
  2: ['north', 'west'],
  3: ['south', 'west'],
}

// Lighting & backdrop palettes (sRGB hex converted by Three on assignment).
const COL_BG_DAY = new T.Color(0x87be4a)
const COL_BG_GOLDEN = new T.Color(0x8a8f48)
const COL_BG_RAIN = new T.Color(0x637d59)
const COL_BG_NIGHT = new T.Color(0x192b28)

const COL_WIN_DAY = new T.Color(0xbce3ff)
const COL_WIN_DAY_EMI = new T.Color(0x8fd0ff)
const COL_WIN_GOLDEN = new T.Color(0xffd2a0)
const COL_WIN_GOLDEN_EMI = new T.Color(0xff9f55)
const COL_WIN_RAIN = new T.Color(0x7d95ad)
const COL_WIN_RAIN_EMI = new T.Color(0x5b7690)
const COL_WIN_NIGHT = new T.Color(0x1b3056)
const COL_WIN_NIGHT_EMI = new T.Color(0x25447a)

const COL_WIN_LIGHT_DAY = new T.Color(0xedf6ff)
const COL_WIN_LIGHT_GOLDEN = new T.Color(0xffc98f)
const COL_WIN_LIGHT_RAIN = new T.Color(0xa8bdd0)
const COL_WIN_LIGHT_NIGHT = new T.Color(0x6b8fd4)

const COL_RAIN_DAY = new T.Color(0xd1e8ff)
const COL_RAIN_NIGHT = new T.Color(0x88a9d6)

const COL_PREVIEW_VALID = 0x34d399
const COL_PREVIEW_VALID_BORDER = 0x10b981
const COL_PREVIEW_INVALID = 0xf87171
const COL_PREVIEW_INVALID_BORDER = 0xef4444

const UP_AXIS = new T.Vector3(0, 1, 0)
const FLOOR_PLANE = new T.Plane(new T.Vector3(0, 1, 0), 0)

function normalizeTurn(turn: number): 0 | 1 | 2 | 3 {
  const n = Number.isFinite(turn) ? Math.trunc(turn) : 0
  return (((n % 4) + 4) % 4) as 0 | 1 | 2 | 3
}

function createSceneRng(seed: number): () => number {
  let a = (seed | 0) ^ 0x27d4eb2d
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function cloneOwnerAppearance(appearance?: ManorOwner3DAppearance): ManorOwner3DAppearance {
  if (!appearance) {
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
    bodyType: appearance.bodyType === 'body_b' ? 'body_b' : 'body_a',
    skin: appearance.skin,
    eyes: appearance.eyes,
    hair: appearance.hair,
    outfit: appearance.outfit,
    shoes: appearance.shoes,
    headwear: appearance.headwear ?? null,
  }
}

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v))
}

function clampSpan(lo: number, hi: number, minSpan: number, maxBound: number): [number, number] {
  const target = Math.min(minSpan, maxBound)
  if (hi - lo >= target) return [lo, hi]
  const mid = (lo + hi) / 2
  let a = mid - target / 2
  let b = mid + target / 2
  if (a < 0) {
    b = Math.min(maxBound, b - a)
    a = 0
  } else if (b > maxBound) {
    a = Math.max(0, a - (b - maxBound))
    b = maxBound
  }
  return [a, b]
}

function roomIndexAt(layout: HouseLayoutDef, x: number, z: number): number {
  const room = roomAtCell(
    layout,
    clamp(Math.floor(x), 0, layout.width - 1),
    clamp(Math.floor(z), 0, layout.depth - 1),
  )
  return room ? layout.rooms.indexOf(room) : -1
}

// Soft wall bounce of a ceiling lamp, as a share of its linear colour.
function ceilingBounce(lamp: LampCandidate): number {
  if (!lamp.isCeiling || lamp.factor <= 0) return 0
  const factor = lamp.factor <= 1 ? lamp.factor : 1 + (lamp.factor - 1) * 0.6
  return clamp(lamp.baseIntensity * 0.032 * factor, 0.06, 1.25)
}

// The water of the shared brick kit. The whole game uses this material, so never change it.
function kitWaterMaterial(): T.MeshStandardMaterial {
  const kit = new Kit()
  kit.water.box(0, 0, 0, 1, 1, 1, 0xffffff)
  const part = kit.build(false)
  const { material } = part.children[0] as T.InstancedMesh
  release(part)
  return material as T.MeshStandardMaterial
}

function ghostClone<M extends T.Material>(source: M): M {
  const cloned = cloneWithHooks(source)
  cloned.transparent = true
  cloned.opacity = Math.min(source.opacity ?? 1, 0.76)
  cloned.depthWrite = true
  return cloned
}

function lampShadePower(on: boolean, factor: number): number {
  if (!on || factor <= 0) return 0
  return factor <= 1 ? 0.28 + 0.72 * factor : 1 + (factor - 1) * 0.55
}

function yieldFrame(): Promise<void> {
  if (typeof globalThis.requestAnimationFrame === 'function') {
    return new Promise((resolve) => {
      globalThis.requestAnimationFrame(() => resolve())
    })
  }
  return new Promise((resolve) => {
    setTimeout(resolve, 0)
  })
}

function snapshotInterior(layout: HouseLayoutDef, interior: HouseInterior): HouseInterior {
  const rooms: Record<string, { floor: string; wall: string }> = {}
  for (const room of layout.rooms) {
    const src = interior?.rooms?.[room.id]
    rooms[room.id] = {
      floor: src?.floor ?? defaultFloorId,
      wall: src?.wall ?? defaultWallId,
    }
  }
  const doors: Record<string, string> = {}
  for (const doorKey of layoutDoorKeys(layout)) {
    doors[doorKey] = interior?.doors?.[doorKey] ?? defaultDoorId
  }
  const furniture: PlacedFurniture[] = Array.isArray(interior?.furniture)
    ? interior.furniture.map((item) => {
        const entry: PlacedFurniture = {
          uid: item.uid,
          id: item.id,
          x: item.x,
          z: item.z,
          turn: normalizeTurn(item.turn),
        }
        if (typeof item.lightColor === 'number' && Number.isFinite(item.lightColor)) {
          entry.lightColor = item.lightColor
        }
        if (typeof item.lightBrightness === 'number' && Number.isFinite(item.lightBrightness)) {
          entry.lightBrightness = item.lightBrightness
        }
        return entry
      })
    : []
  return { rooms, doors, furniture }
}

function roomStyleSignature(layout: HouseLayoutDef, interior: HouseInterior): string {
  let sig = ''
  for (const room of layout.rooms) {
    const entry = interior.rooms[room.id]
    sig += `${room.id}:${entry?.floor ?? defaultFloorId}/${entry?.wall ?? defaultWallId};`
  }
  for (const doorKey of layoutDoorKeys(layout)) {
    sig += `d:${doorKey}=${interior?.doors?.[doorKey] ?? defaultDoorId};`
  }
  return sig
}

function furnitureWorldCenter(
  layout: HouseLayoutDef,
  x: number,
  z: number,
  span: { w: number; d: number },
): { wx: number; wz: number } {
  return {
    wx: (x + span.w / 2) * cellSize - layout.width,
    wz: (z + span.d / 2) * cellSize - layout.depth,
  }
}

function backedExteriorWall(
  layout: HouseLayoutDef,
  x: number,
  z: number,
  span: { w: number; d: number },
  turn: number,
): ExteriorWallSide | null {
  const t = normalizeTurn(turn)
  if (t === 0 && z === 0) return 'north'
  if (t === 1 && x === 0) return 'west'
  if (t === 2 && z + span.d === layout.depth) return 'south'
  if (t === 3 && x + span.w === layout.width) return 'east'
  return null
}

function normalizeClockSample(rawSample: any) {
  if (typeof rawSample === 'number' && Number.isFinite(rawSample)) {
    return {
      dayKey: 'interior-num',
      cycleIndex: 0,
      second: ((rawSample % 86400) + 86400) % 86400,
      sunrise: 6 * 3600,
      sunset: 18 * 3600,
    }
  }
  if (rawSample && typeof rawSample === 'object' && typeof rawSample.second === 'number') {
    return rawSample
  }
  return {
    dayKey: 'interior-default',
    cycleIndex: 0,
    second: 12 * 3600,
    sunrise: 6 * 3600,
    sunset: 18 * 3600,
  }
}

function buildFloorGrid(layout: HouseLayoutDef): {
  mesh: T.LineSegments
  geometry: T.BufferGeometry
  material: T.LineBasicMaterial
} {
  const W = layout.width
  const D = layout.depth
  const y = 0.018
  const positions: number[] = []
  const colors: number[] = []

  const gridCol = new T.Color(0xb89f74)
  const roomCol = new T.Color(0xe5c372)

  // Map each cell to its room ID so interior room borders can stand out gently.
  const roomGrid: (string | null)[][] = Array.from({ length: D }, () => Array.from({ length: W }, () => null))
  for (const room of layout.rooms) {
    for (const rect of roomRects(room)) {
      for (let dz = 0; dz < rect.d; dz++) {
        for (let dx = 0; dx < rect.w; dx++) {
          const rx = rect.x + dx
          const rz = rect.z + dz
          if (rx >= 0 && rx < W && rz >= 0 && rz < D) roomGrid[rz][rx] = room.id
        }
      }
    }
  }

  const pushSeg = (x0: number, z0: number, x1: number, z1: number, col: T.Color) => {
    positions.push(x0, y, z0, x1, y, z1)
    colors.push(col.r, col.g, col.b, col.r, col.g, col.b)
  }

  // Horizontal lines (along X, constant Z)
  for (let z = 0; z <= D; z++) {
    const wz = z * cellSize - D
    for (let x = 0; x < W; x++) {
      const wx0 = x * cellSize - W
      const wx1 = (x + 1) * cellSize - W
      const north = z > 0 ? roomGrid[z - 1][x] : null
      const south = z < D ? roomGrid[z][x] : null
      const isRoomEdge = north !== south
      pushSeg(wx0, wz, wx1, wz, isRoomEdge ? roomCol : gridCol)
    }
  }

  // Vertical lines (along Z, constant X)
  for (let x = 0; x <= W; x++) {
    const wx = x * cellSize - W
    for (let z = 0; z < D; z++) {
      const wz0 = z * cellSize - D
      const wz1 = (z + 1) * cellSize - D
      const west = x > 0 ? roomGrid[z][x - 1] : null
      const east = x < W ? roomGrid[z][x] : null
      const isRoomEdge = west !== east
      pushSeg(wx, wz0, wx, wz1, isRoomEdge ? roomCol : gridCol)
    }
  }

  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  geometry.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  const material = new T.LineBasicMaterial({
    vertexColors: true,
    transparent: true,
    opacity: 0.54,
    depthWrite: false,
  })
  const mesh = new T.LineSegments(geometry, material)
  mesh.name = 'interior-floor-grid'
  mesh.renderOrder = 5
  mesh.visible = false
  return { mesh, geometry, material }
}

function buildDoorClearanceOverlay(layout: HouseLayoutDef): {
  group: T.Group
  geometries: T.BufferGeometry[]
  materials: T.Material[]
} {
  const group = new T.Group()
  group.name = 'interior-door-clearance'
  group.visible = false
  group.raycast = () => {}

  const cells = doorClearanceCells(layout)
  if (cells.length === 0) {
    return { group, geometries: [], materials: [] }
  }

  const fillY = 0.022
  const lineY = 0.0225
  const half = (cellSize - 0.14) / 2
  const fillPositions: number[] = []
  const fillIndices: number[] = []
  const linePositions: number[] = []

  for (let i = 0; i < cells.length; i++) {
    const { wx, wz } = cellToWorld(layout, cells[i].x, cells[i].z)
    const x0 = wx - half
    const x1 = wx + half
    const z0 = wz - half
    const z1 = wz + half

    const baseVertex = i * 4
    fillPositions.push(
      x0, fillY, z0,
      x0, fillY, z1,
      x1, fillY, z1,
      x1, fillY, z0,
    )
    fillIndices.push(
      baseVertex, baseVertex + 1, baseVertex + 2,
      baseVertex, baseVertex + 2, baseVertex + 3,
    )

    // Perimeter border + diagonal cross warning lines
    linePositions.push(
      x0, lineY, z0, x1, lineY, z0,
      x1, lineY, z0, x1, lineY, z1,
      x1, lineY, z1, x0, lineY, z1,
      x0, lineY, z1, x0, lineY, z0,
      x0, lineY, z0, x1, lineY, z1,
      x0, lineY, z1, x1, lineY, z0,
    )
  }

  const fillGeo = new T.BufferGeometry()
  fillGeo.setAttribute('position', new T.Float32BufferAttribute(fillPositions, 3))
  fillGeo.setIndex(fillIndices)
  const fillMat = new T.MeshBasicMaterial({
    color: 0xef4444,
    transparent: true,
    opacity: 0.22,
    depthWrite: false,
    side: T.DoubleSide,
  })
  const fillMesh = new T.Mesh(fillGeo, fillMat)
  fillMesh.name = 'interior-door-clearance-fill'
  fillMesh.renderOrder = 6
  fillMesh.raycast = () => {}

  const lineGeo = new T.BufferGeometry()
  lineGeo.setAttribute('position', new T.Float32BufferAttribute(linePositions, 3))
  const lineMat = new T.LineBasicMaterial({
    color: 0xdc2626,
    transparent: true,
    opacity: 0.62,
    depthWrite: false,
  })
  const lineMesh = new T.LineSegments(lineGeo, lineMat)
  lineMesh.name = 'interior-door-clearance-lines'
  lineMesh.renderOrder = 6
  lineMesh.raycast = () => {}

  group.add(fillMesh, lineMesh)
  return {
    group,
    geometries: [fillGeo, lineGeo],
    materials: [fillMat, lineMat],
  }
}

function buildRainSystem(layout: HouseLayoutDef): {
  mesh: T.LineSegments
  geometry: T.BufferGeometry
  material: T.LineBasicMaterial
  drops: RainDrop[]
  positions: Float32Array
} {
  const count = 300
  const drops: RainDrop[] = []
  const positions = new Float32Array(count * 6)
  const innerW = layout.width + 1.15
  const innerD = layout.depth + 1.15
  const band = 16.5

  // Deterministic pseudo-random scatter covering the exterior garden & surrounding trees.
  let seed = (layout.width * 73856093) ^ (layout.depth * 19349663) ^ 0x51a7c3
  const nextRand = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }

  for (let i = 0; i < count; i++) {
    const side = i % 4
    let x = 0
    let z = 0
    if (side === 0) {
      // North perimeter
      x = (nextRand() * 2 - 1) * (innerW + band)
      z = -(innerD + nextRand() * band)
    } else if (side === 1) {
      // South perimeter
      x = (nextRand() * 2 - 1) * (innerW + band)
      z = innerD + nextRand() * band
    } else if (side === 2) {
      // West perimeter
      x = -(innerW + nextRand() * band)
      z = (nextRand() * 2 - 1) * (innerD + band)
    } else {
      // East perimeter
      x = innerW + nextRand() * band
      z = (nextRand() * 2 - 1) * (innerD + band)
    }
    const y = -0.4 + nextRand() * 13
    const speed = 17 + nextRand() * 9
    const length = 0.85 + nextRand() * 0.55
    drops.push({ x, y, z, speed, length })
  }

  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position', new T.BufferAttribute(positions, 3))
  const material = new T.LineBasicMaterial({
    color: COL_RAIN_DAY.getHex(),
    transparent: true,
    opacity: 0,
    depthWrite: false,
  })
  const mesh = new T.LineSegments(geometry, material)
  mesh.name = 'interior-outdoor-rain'
  mesh.frustumCulled = false
  mesh.visible = false
  return { mesh, geometry, material, drops, positions }
}

const FIREFLY_VERTEX_SHADER = /* glsl */ `
attribute vec3 aAnchor;
attribute vec4 aDrift;
attribute float aScale;
uniform float uTime;
uniform float uStrength;
varying vec2 vLocal;
varying float vPulse;

void main() {
  vLocal = position.xy;
  float rx = aDrift.x;
  float rz = aDrift.y;
  float phase = aDrift.z;
  float freq = aDrift.w;

  vec3 worldPos = aAnchor + vec3(
    sin(uTime * freq + phase) * rx,
    sin(uTime * freq * 1.35 + phase * 1.7) * 0.28,
    cos(uTime * freq * 0.82 + phase * 1.3) * rz
  );

  float twinkle = 0.45 + 0.55 * sin(uTime * (1.85 + freq * 1.35) + phase * 2.9);
  vPulse = uStrength * (0.35 + 0.65 * twinkle * twinkle);

  vec4 eye = viewMatrix * vec4(worldPos, 1.0);
  eye.xy += position.xy * (0.72 * aScale);
  gl_Position = projectionMatrix * eye;
}
`

const FIREFLY_FRAGMENT_SHADER = /* glsl */ `
varying vec2 vLocal;
varying float vPulse;

void main() {
  float r = length(vLocal);
  if (r > 1.0) discard;
  float light = exp(-r * r * 4.8);
  float dotLight = 1.0 - smoothstep(0.104, 0.187, r);
  vec3 col = mix(vec3(0.66, 1.0, 0.049), vec3(1.0, 1.0, 0.59), dotLight);
  gl_FragColor = vec4(col, vPulse * (dotLight + 0.36 * light));
  #include <colorspace_fragment>
}
`

function createContactShadowTexture(): T.DataTexture {
  const size = 64
  const data = new Uint8Array(size * size * 4)
  const exp = 3.2
  const invExp = 1 / exp
  for (let y = 0; y < size; y++) {
    const v = ((y + 0.5) / size) * 2 - 1
    const av = Math.pow(Math.abs(v), exp)
    for (let x = 0; x < size; x++) {
      const u = ((x + 0.5) / size) * 2 - 1
      const r = Math.pow(Math.pow(Math.abs(u), exp) + av, invExp)
      const t = clamp((r - 0.28) / (0.96 - 0.28), 0, 1)
      const smooth = t * t * (3 - 2 * t)
      const alpha = Math.pow(1 - smooth, 1.35)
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

const CONTACT_TMP_MAT = new T.Matrix4()
const CONTACT_TMP_BOX = new T.Box3()

function computeContactShadowBounds(
  model: FurnitureInstance,
  def: FurnitureDef,
): { width: number; depth: number; offsetX: number; offsetZ: number } {
  const maxHalfW = (def.w * cellSize) / 2
  const maxHalfD = (def.d * cellSize) / 2
  const lampMat = model.lampMesh?.material

  let lowMinX = Infinity
  let lowMaxX = -Infinity
  let lowMinZ = Infinity
  let lowMaxZ = -Infinity
  let allMinX = Infinity
  let allMaxX = -Infinity
  let allMinZ = Infinity
  let allMaxZ = -Infinity

  model.root.updateMatrixWorld(true)
  model.root.traverse((node) => {
    if (!(node instanceof T.InstancedMesh)) return
    if (node === model.lampMesh || (lampMat && node.material === lampMat)) return
    if (!Array.isArray(node.material) && node.material.transparent) return
    if (!node.geometry.boundingBox) node.geometry.computeBoundingBox()
    const geoBox = node.geometry.boundingBox
    if (!geoBox) return
    for (let i = 0; i < node.count; i++) {
      node.getMatrixAt(i, CONTACT_TMP_MAT)
      CONTACT_TMP_MAT.premultiply(node.matrixWorld)
      CONTACT_TMP_BOX.copy(geoBox).applyMatrix4(CONTACT_TMP_MAT)
      if (CONTACT_TMP_BOX.min.x < allMinX) allMinX = CONTACT_TMP_BOX.min.x
      if (CONTACT_TMP_BOX.max.x > allMaxX) allMaxX = CONTACT_TMP_BOX.max.x
      if (CONTACT_TMP_BOX.min.z < allMinZ) allMinZ = CONTACT_TMP_BOX.min.z
      if (CONTACT_TMP_BOX.max.z > allMaxZ) allMaxZ = CONTACT_TMP_BOX.max.z
      if (CONTACT_TMP_BOX.min.y <= 0.55) {
        if (CONTACT_TMP_BOX.min.x < lowMinX) lowMinX = CONTACT_TMP_BOX.min.x
        if (CONTACT_TMP_BOX.max.x > lowMaxX) lowMaxX = CONTACT_TMP_BOX.max.x
        if (CONTACT_TMP_BOX.min.z < lowMinZ) lowMinZ = CONTACT_TMP_BOX.min.z
        if (CONTACT_TMP_BOX.max.z > lowMaxZ) lowMaxZ = CONTACT_TMP_BOX.max.z
      }
    }
  })

  const hasLow = lowMinX < lowMaxX && lowMinZ < lowMaxZ
  const hasAll = allMinX < allMaxX && allMinZ < allMaxZ
  const rawMinX = hasLow ? lowMinX : hasAll ? allMinX : -maxHalfW
  const rawMaxX = hasLow ? lowMaxX : hasAll ? allMaxX : maxHalfW
  const rawMinZ = hasLow ? lowMinZ : hasAll ? allMinZ : -maxHalfD
  const rawMaxZ = hasLow ? lowMaxZ : hasAll ? allMaxZ : maxHalfD

  const minX = clamp(rawMinX, -maxHalfW, maxHalfW)
  const maxX = clamp(rawMaxX, -maxHalfW, maxHalfW)
  const minZ = clamp(rawMinZ, -maxHalfD, maxHalfD)
  const maxZ = clamp(rawMaxZ, -maxHalfD, maxHalfD)

  return {
    width: Math.max(0.25, maxX - minX),
    depth: Math.max(0.25, maxZ - minZ),
    offsetX: (minX + maxX) / 2,
    offsetZ: (minZ + maxZ) / 2,
  }
}

function buildFireflySystem(layout: HouseLayoutDef): {
  mesh: T.Mesh
  geometry: T.InstancedBufferGeometry
  material: T.ShaderMaterial
  maxCount: number
} {
  const count = Math.max(52, Math.round(36 + (layout.width + layout.depth) * 0.95))
  const safeX = layout.width + 2.4
  const safeZ = layout.depth + 2.4
  const outerX = layout.width + 15.0
  const outerZ = layout.depth + 15.0

  let seed = (layout.width * 92837111) ^ (layout.depth * 689287499) ^ 0x3f9a71
  const nextRand = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }

  const anchors = new Float32Array(count * 3)
  const drifts = new Float32Array(count * 4)
  const scales = new Float32Array(count)

  for (let i = 0; i < count; i++) {
    const band = i % 4
    let ax = 0
    let az = 0
    // Bias slightly closer to the lush garden beds & tree line while staying strictly
    // outside safeX / safeZ (minimum 2.4 studs beyond interior wall, max drift <= 0.88).
    const radial = 0.06 + Math.pow(nextRand(), 0.78) * 0.94
    if (band === 0) {
      // North rear garden
      ax = (nextRand() * 2 - 1) * outerX
      az = -(safeZ + radial * (outerZ - safeZ))
    } else if (band === 1) {
      // South front courtyard & lawn
      ax = (nextRand() * 2 - 1) * outerX
      az = safeZ + radial * (outerZ - safeZ)
    } else if (band === 2) {
      // West garden
      ax = -(safeX + radial * (outerX - safeX))
      az = (nextRand() * 2 - 1) * safeZ
    } else {
      // East garden
      ax = safeX + radial * (outerX - safeX)
      az = (nextRand() * 2 - 1) * safeZ
    }
    const ay = 0.65 + nextRand() * 2.2
    const rx = 0.35 + nextRand() * 0.53
    const rz = 0.35 + nextRand() * 0.53
    const phase = nextRand() * Math.PI * 2
    const freq = 0.45 + nextRand() * 0.5

    anchors[i * 3] = ax
    anchors[i * 3 + 1] = ay
    anchors[i * 3 + 2] = az
    drifts[i * 4] = rx
    drifts[i * 4 + 1] = rz
    drifts[i * 4 + 2] = phase
    drifts[i * 4 + 3] = freq
    scales[i] = 0.78 + nextRand() * 0.48
  }

  const geometry = new T.InstancedBufferGeometry()
  geometry.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3))
  geometry.setIndex([0, 1, 2, 0, 2, 3])
  geometry.setAttribute('aAnchor', new T.InstancedBufferAttribute(anchors, 3))
  geometry.setAttribute('aDrift', new T.InstancedBufferAttribute(drifts, 4))
  geometry.setAttribute('aScale', new T.InstancedBufferAttribute(scales, 1))
  geometry.instanceCount = count

  const material = new T.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uStrength: { value: 0 },
    },
    vertexShader: FIREFLY_VERTEX_SHADER,
    fragmentShader: FIREFLY_FRAGMENT_SHADER,
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    blending: T.AdditiveBlending,
  })

  const mesh = new T.Mesh(geometry, material)
  mesh.name = 'interior-outdoor-fireflies'
  mesh.frustumCulled = false
  mesh.visible = false
  mesh.renderOrder = 9
  mesh.raycast = () => {}
  return { mesh, geometry, material, maxCount: count }
}

function buildFootprintIndicator(wCells: number, dCells: number, isCeiling = false): {
  group: T.Group
  geometries: T.BufferGeometry[]
  fillMat: T.MeshBasicMaterial
  borderMat: T.MeshBasicMaterial
  arrowMat: T.MeshBasicMaterial
  arrowCoreMat: T.MeshBasicMaterial
  beamMat: T.MeshBasicMaterial | null
} {
  const fw = wCells * cellSize
  const fd = dCells * cellSize
  const borderT = 0.12
  const geometries: T.BufferGeometry[] = []
  const group = new T.Group()
  group.name = 'interior-preview-footprint'

  const fillMat = new T.MeshBasicMaterial({
    color: COL_PREVIEW_VALID,
    transparent: true,
    opacity: 0.3,
    depthWrite: false,
    side: T.DoubleSide,
  })
  const borderMat = new T.MeshBasicMaterial({
    color: COL_PREVIEW_VALID_BORDER,
    transparent: true,
    opacity: 0.92,
    depthWrite: false,
    side: T.DoubleSide,
  })
  const arrowMat = new T.MeshBasicMaterial({
    color: COL_PREVIEW_VALID_BORDER,
    transparent: true,
    opacity: 0.95,
    depthWrite: false,
    side: T.DoubleSide,
  })
  const arrowCoreMat = new T.MeshBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.92,
    depthWrite: false,
    side: T.DoubleSide,
  })
  let beamMat: T.MeshBasicMaterial | null = null

  // Translucent fill plate
  const fillGeo = new T.PlaneGeometry(Math.max(0.2, fw - borderT), Math.max(0.2, fd - borderT))
  geometries.push(fillGeo)
  const fillMesh = new T.Mesh(fillGeo, fillMat)
  fillMesh.rotation.x = -HALF_PI
  fillMesh.position.y = 0.032
  fillMesh.renderOrder = 10
  group.add(fillMesh)

  // Crisp 4-side perimeter frame
  const horizGeo = new T.PlaneGeometry(fw, borderT)
  const vertGeo = new T.PlaneGeometry(borderT, Math.max(0.1, fd - borderT * 2))
  geometries.push(horizGeo, vertGeo)

  for (const sz of [-1, 1]) {
    const bar = new T.Mesh(horizGeo, borderMat)
    bar.rotation.x = -HALF_PI
    bar.position.set(0, 0.038, sz * (fd / 2 - borderT / 2))
    bar.renderOrder = 11
    group.add(bar)
  }
  for (const sx of [-1, 1]) {
    const bar = new T.Mesh(vertGeo, borderMat)
    bar.rotation.x = -HALF_PI
    bar.position.set(sx * (fw / 2 - borderT / 2), 0.038, 0)
    bar.renderOrder = 11
    group.add(bar)
  }

  // Front direction arrow at local +Z edge pointing toward +Z
  const arrowScale = Math.min(0.62, Math.max(0.42, Math.min(fw, fd) * 0.28))
  const makeTriangle = (s: number) => {
    const shape = new T.Shape()
    shape.moveTo(0, s * 1.05)
    shape.lineTo(-s * 0.85, -s * 0.55)
    shape.lineTo(0, -s * 0.18)
    shape.lineTo(s * 0.85, -s * 0.55)
    shape.closePath()
    return new T.ShapeGeometry(shape)
  }

  // ShapeGeometry lies in XY with +Y forward; rotateX(+PI/2) maps +Y to +Z on XZ floor plane.
  const outerArrowGeo = makeTriangle(arrowScale)
  const innerArrowGeo = makeTriangle(arrowScale * 0.58)
  geometries.push(outerArrowGeo, innerArrowGeo)

  const arrowZ = fd / 2 + arrowScale * 0.58 + 0.08
  const outerArrow = new T.Mesh(outerArrowGeo, arrowMat)
  outerArrow.rotation.x = HALF_PI
  outerArrow.position.set(0, 0.044, arrowZ)
  outerArrow.renderOrder = 12
  group.add(outerArrow)

  const innerArrow = new T.Mesh(innerArrowGeo, arrowCoreMat)
  innerArrow.rotation.x = HALF_PI
  innerArrow.position.set(0, 0.048, arrowZ + arrowScale * 0.04)
  innerArrow.renderOrder = 13
  group.add(innerArrow)

  if (isCeiling) {
    // Ceiling lamp ground-projection guide: floor target ring + center dot + soft vertical alignment beam & axis.
    beamMat = new T.MeshBasicMaterial({
      color: COL_PREVIEW_VALID,
      transparent: true,
      opacity: 0.18,
      depthWrite: false,
      side: T.DoubleSide,
    })

    const beamY0 = 0.04
    const beamY1 = 3.5
    const beamH = beamY1 - beamY0
    const ringOuter = Math.min(0.82, Math.max(0.42, Math.min(fw, fd) * 0.36))
    const ringInner = Math.max(0.24, ringOuter - 0.08)

    const floorRingGeo = new T.RingGeometry(ringInner, ringOuter, 32)
    const centerDotGeo = new T.CircleGeometry(0.14, 20)
    const topRingGeo = new T.RingGeometry(0.16, 0.24, 24)
    const beamConeGeo = new T.CylinderGeometry(0.14, ringInner * 0.72, beamH, 20, 1, true)
    const guideRodGeo = new T.CylinderGeometry(0.024, 0.024, beamH, 10)
    geometries.push(floorRingGeo, centerDotGeo, topRingGeo, beamConeGeo, guideRodGeo)

    const floorRing = new T.Mesh(floorRingGeo, borderMat)
    floorRing.rotation.x = -HALF_PI
    floorRing.position.y = beamY0 + 0.005
    floorRing.renderOrder = 12
    group.add(floorRing)

    const centerDot = new T.Mesh(centerDotGeo, arrowCoreMat)
    centerDot.rotation.x = -HALF_PI
    centerDot.position.y = beamY0 + 0.008
    centerDot.renderOrder = 13
    group.add(centerDot)

    const beamCone = new T.Mesh(beamConeGeo, beamMat)
    beamCone.position.y = beamY0 + beamH / 2
    beamCone.renderOrder = 11
    group.add(beamCone)

    const guideRod = new T.Mesh(guideRodGeo, borderMat)
    guideRod.position.y = beamY0 + beamH / 2
    guideRod.renderOrder = 12
    group.add(guideRod)

    const topRing = new T.Mesh(topRingGeo, borderMat)
    topRing.rotation.x = -HALF_PI
    topRing.position.y = beamY1
    topRing.renderOrder = 12
    group.add(topRing)
  }

  return { group, geometries, fillMat, borderMat, arrowMat, arrowCoreMat, beamMat }
}

function isSharedThreeHost(
  value: SharedThreeHost | T.WebGLRenderer,
): value is SharedThreeHost {
  return 'subscribe' in value && 'renderer' in value
}

export class HouseInteriorScene {
  private readonly host: SharedThreeHost | null
  private renderer: T.WebGLRenderer
  private contextLost = false
  private unsubscribeHost: (() => void) | null = null
  private readonly layout: HouseLayoutDef
  private houseTurn: 0 | 1 | 2 | 3
  private interior: HouseInterior
  private surfaceDraft: InteriorSurfaceDraft | null = null
  private styleSignature: string

  private readonly scene = new T.Scene()
  private readonly camera = new T.OrthographicCamera(-1, 1, 1, -1, 1, 260)
  private readonly raycaster = new T.Raycaster()
  private readonly ndc = new T.Vector2()
  private readonly pickPoint = new T.Vector3()

  // Lights & environment
  private readonly sunLight = new T.DirectionalLight(0xfff6e5, 2.0)
  private readonly rimLight = new T.DirectionalLight(0xb8ddff, 0.48)
  private readonly hemiLight = new T.HemisphereLight(0xf6fbff, 0xa9b7de, 1.15)
  private readonly atmosphere = new Atmosphere()
  private readonly windowLights: WindowLightSlot[] = []
  private readonly lighting: RoomLighting
  private readonly houseMaterials: HouseMaterials
  private readonly interiorFurnitureMat: T.MeshStandardMaterial
  private readonly plantMaterials: ReturnType<typeof pottedLight>
  // Copies of shared kit materials that read the room lamps. Owned by the scene, not by a model.
  private readonly roomLitCopies = new Map<T.Material, T.MeshStandardMaterial>()
  // Never drawn. They keep the ghost and lamp shade programs alive while no such object exists.
  private readonly ghostMaterials: T.MeshStandardMaterial[]
  private readonly shadeMaterial = lampShadeMaterial()
  // Never drawn. It keeps the program of a television picture alive while no set is placed.
  private readonly pictureMaterial: T.MeshBasicMaterial
  // An abandoned tray fades out with this one.
  private readonly trayFadeMaterial: T.MeshStandardMaterial
  private totalActiveLampCount = 0
  private probe: T.WebGLRenderTarget | null = null

  // Scene graph containers
  private shell: HouseShell | null = null
  private grounds: HouseGrounds | null = null
  private readonly furnitureGroup = new T.Group()
  private readonly contactShadowGroup = new T.Group()
  private readonly contactShadowTex: T.DataTexture
  private readonly contactShadowMat: T.MeshBasicMaterial
  private readonly contactShadowGeo: T.PlaneGeometry
  private readonly placedEntries = new Map<number, PlacedEntry>()

  // Overlays
  private gridMesh: T.LineSegments | null = null
  private gridGeo: T.BufferGeometry | null = null
  private gridMat: T.LineBasicMaterial | null = null
  private gridRequested = false
  private doorClearanceOverlay: ReturnType<typeof buildDoorClearanceOverlay> | null = null

  private readonly highlightGroup = new T.Group()
  private highlightGeos: T.BufferGeometry[] = []
  private highlightFillMat: T.MeshBasicMaterial | null = null
  private highlightBorderMat: T.MeshBasicMaterial | null = null
  // One room, all rooms, or the listed rooms a talk points at.
  private surfaceHighlight: string | 'all' | readonly string[] | null = null

  private readonly doorHighlightGroup = new T.Group()
  private doorHighlightGeos: T.BufferGeometry[] = []
  private doorHighlightFocusFillMat: T.MeshBasicMaterial | null = null
  private doorHighlightFocusEdgeMat: T.MeshBasicMaterial | null = null
  private doorHighlightOtherFillMat: T.MeshBasicMaterial | null = null
  private doorHighlightOtherEdgeMat: T.MeshBasicMaterial | null = null
  private doorHighlight: string | 'all' | null = null

  // Edit preview state
  private editPreview: InteriorEditPreview | null = null
  private previewFurnitureId: string | null = null
  private previewModel: FurnitureInstance | null = null
  private previewClonedMaterials: { mat: T.Material; baseEmissive: T.Color | null; baseEmissiveIntensity: number }[] = []
  private previewPad: ReturnType<typeof buildFootprintIndicator> | null = null
  private previewPadKey = ''

  // Rain & firefly particles
  private rainMesh: T.LineSegments | null = null
  private rainGeo: T.BufferGeometry | null = null
  private rainMat: T.LineBasicMaterial | null = null
  private rainDrops: RainDrop[] = []
  private rainPositions: Float32Array | null = null
  private activeRainCount = 0

  private fireflyMesh: T.Mesh | null = null
  private fireflyGeo: T.InstancedBufferGeometry | null = null
  private fireflyMat: T.ShaderMaterial | null = null
  private fireflyMaxCount = 0

  // Autonomous interior/courtyard robot, manor owner & animated door state
  private robotGender: RobotGender
  // Fresh on every visit, so the robot and the owner do not repeat the same opening routine.
  private readonly visitSeed = Math.floor(Math.random() * 0x100000)
  private ownerAppearance: ManorOwner3DAppearance
  private robot: HouseRobotController | null = null
  private owner: HouseOwnerController | null = null
  private meal: MealService | null = null
  // A manager who drops by now and then.
  private visit: HouseVisit | null = null
  private visitSource: VisitSource | null = null
  // Development builds only.
  private houseTest: HouseTest | null = null
  // The owner is one user of a shared piece, the visitor or the robot the other.
  private readonly furnitureShare = createFurnitureShare()
  private indoorShadowOpacity = 0.34
  private outdoorShadowOpacity = 0.34
  private readonly doorTracker: DoorTriggerTracker
  private readonly sceneRng: () => number
  private layoutEditMode = false
  private qualified = false
  private qualifiedBeforeEdit = false
  private entranceReady = false
  private welcomePlayed = false
  private welcomePhase: 'none' | 'waiting_ready' | 'walk_to_door' | 'greet_bow' = 'none'
  private welcomeTimer = 0
  private welcomeLineIndex = 0
  private welcomeBubbleState: HouseWelcomeBubbleState | null = null
  private readonly mealCallBubbleScratch: {
    active: boolean
    gender: RobotGender
    kind: MealCalloutKind
    lineIndex: number
    alpha: number
  } = {
    active: false,
    gender: 'female',
    kind: 'meal',
    lineIndex: 0,
    alpha: 0,
  }
  private socialPhase: 'none' | 'approaching' | 'chatting' | 'seated' = 'none'
  // The robot and the owner sitting down for a talk.
  private readonly robotTalk = createSharedRun(() => this.sceneRng())
  private socialTimer = 0
  private socialCooldown = 28
  private readonly doorActorsScratch: DoorTriggerActor[] = []
  private readonly robotPeerScratch = [createRobotPeer(), createRobotPeer()] as const
  private readonly robotPeers: RobotPeerContext[] = []
  // The robot and the visitor as the owner sees them, then the robot and the owner as the visitor does.
  private readonly ownerPeerScratch = [createActorPeer('robot'), createActorPeer('mate')] as const
  private readonly ownerPeers: OwnerPeerContext[] = []
  private readonly guestPeerScratch = [createActorPeer('robot'), createActorPeer('mate')] as const
  private readonly guestPeers: OwnerPeerContext[] = []
  private readonly robotHeadTmp = new T.Vector3()
  private readonly projTmp = new T.Vector3()
  private readonly robotHeadScreen = { x: 0, y: 0, zoom: 1 }
  private readonly doorAngles = new Map<string, number>()
  private readonly doorShadowAngles = new Map<string, number>()
  private lastDoorShadowAt = -Infinity

  // Camera & view state
  private w = 1
  private h = 1
  private scale = 1
  private zoom = 1
  private cx = 0
  private cz = 0
  private _viewQuarter: 0 | 1 | 2 | 3 = 0
  private angle = BASE_ANGLE
  private targetAngle = BASE_ANGLE
  private _wallMode: WallMode = 'half'
  private _lightsOn = true

  // Lighting & frame pacing state
  private graphics: GraphicsProfile
  private graphicsPending = false
  private unsubscribeGraphics: (() => void) | null = null
  private prepared = false
  private disposed = false
  private dirty = true
  // Shadow maps to redraw. Assign shadowDirty instead when the casters change.
  private sunShadowDirty = true
  private lampShadowDirty = true
  // Bake the lamps before the next render. A drag can change them many times in between.
  private lampsDirty = false
  private lastFrameNow = 0
  private nextFrameAt = 0
  private lastDaySampleAt = -Infinity
  private cachedDaylight: ReturnType<typeof estateDayAt> | null = null
  private lastDayKey = ''
  private lastClockRate: number | undefined
  private lastClockSecond = 12 * 3600
  private lastClockSunrise = 6 * 3600
  private lastClockSunset = 18 * 3600
  private lastFirefliesVisible = false
  private night = 0
  private rain = 0
  private sunActive = false
  private lastSunDir = new T.Vector3(0, 0, 0)
  private readonly sunVec = new T.Vector3()
  private readonly bgColor = COL_BG_DAY.clone()
  private readonly tmpColorA = new T.Color()
  private readonly tmpColorB = new T.Color()

  constructor(
    hostOrRenderer: SharedThreeHost | T.WebGLRenderer,
    kind: HouseKind,
    houseTurn: number,
    interior: HouseInterior,
    robotGender: RobotGender = 'female',
    ownerAppearance?: ManorOwner3DAppearance,
  ) {
    if (isSharedThreeHost(hostOrRenderer)) {
      this.host = hostOrRenderer
      this.renderer = hostOrRenderer.renderer
      this.contextLost = hostOrRenderer.contextLost
    } else {
      this.host = null
      this.renderer = hostOrRenderer
      this.contextLost = false
    }
    this.layout = houseLayouts[kind]
    this.houseTurn = normalizeTurn(houseTurn)
    this.robotGender = robotGender === 'male' ? 'male' : 'female'
    this.ownerAppearance = cloneOwnerAppearance(ownerAppearance)
    this.doorTracker = new DoorTriggerTracker(this.layout)
    this.sceneRng = createSceneRng(
      (this.layout.width * 7919) ^
        (this.layout.depth * 6271) ^
        (this.visitSeed * 2654435761),
    )
    this.socialCooldown = SOCIAL_COOLDOWN_MIN_SEC + this.sceneRng() * SOCIAL_COOLDOWN_RANGE_SEC
    this._viewQuarter = this.defaultViewQuarter()
    this.angle = BASE_ANGLE + this._viewQuarter * HALF_PI
    this.targetAngle = this.angle
    this.interior = snapshotInterior(this.layout, interior)
    this.qualified = isQualifiedHouse(this.layout, this.interior)
    this.qualifiedBeforeEdit = this.qualified
    this.styleSignature = roomStyleSignature(this.layout, this.interior)
    this.graphics = graphicsProfile()

    this.furnitureGroup.name = 'interior-furniture'
    this.contactShadowGroup.name = 'interior-contact-shadows'
    this.highlightGroup.name = 'interior-surface-highlight'
    this.doorHighlightGroup.name = 'interior-door-highlight'
    this.contactShadowTex = createContactShadowTexture()
    this.contactShadowMat = new T.MeshBasicMaterial({
      map: this.contactShadowTex,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    })
    this.contactShadowGeo = new T.PlaneGeometry(1, 1)
    this.contactShadowGeo.rotateX(-HALF_PI)
    this.scene.add(
      this.furnitureGroup,
      this.contactShadowGroup,
      this.highlightGroup,
      this.doorHighlightGroup,
    )

    // Configure primary shadow-casting sun/moon directional light first so directionalLights[0]
    // matches brick studLighting & daylightHighlights expectations.
    this.sunLight.castShadow = true
    const shadowRadius = Math.hypot(this.layout.width, this.layout.depth) + 16
    const sh = this.sunLight.shadow
    sh.autoUpdate = false
    sh.needsUpdate = false
    sh.camera.left = -shadowRadius
    sh.camera.right = shadowRadius
    sh.camera.top = shadowRadius
    sh.camera.bottom = -shadowRadius
    sh.camera.near = 1
    sh.camera.far = 135
    sh.camera.updateProjectionMatrix()
    sh.bias = -0.000074
    sh.normalBias = 0

    this.sunLight.position.set(26, 40, 24)
    this.sunLight.target.position.set(0, 0, 0)
    this.rimLight.position.set(24, 25, -36)

    this.lighting = new RoomLighting(this.layout)
    this.houseMaterials = createHouseMaterials(this.layout, this.lighting)
    this.interiorFurnitureMat = createInteriorBrickMaterial(
      this.layout.width,
      this.layout.depth,
      0.26,
      this.lighting,
    )
    this.plantMaterials = pottedLight(this.interiorFurnitureMat)
    this.ghostMaterials = [this.interiorFurnitureMat, ...this.plantMaterials.all()].map(ghostClone)
    attachRoomLamps(this.shadeMaterial, this.lighting)
    this.pictureMaterial = new T.MeshBasicMaterial({ map: this.contactShadowTex, toneMapped: false })
    this.trayFadeMaterial = ghostClone(this.interiorFurnitureMat)

    // Keep sunLight first (directionalLights[0]) and rimLight second (directionalLights[1]).
    this.scene.add(this.sunLight, this.sunLight.target, this.rimLight, this.hemiLight)

    // Always in the scene: adding or removing a light recompiles every shader.
    this.scene.add(this.lighting.light, this.lighting.light.target)
    this.applyShadowResolution()

    // Pre-allocate 4 fixed exterior-wall window natural bounce lights (zero runtime shader recompile).
    const winDist = Math.min(this.layout.width, this.layout.depth) * 1.35 + 4
    const W = this.layout.width
    const D = this.layout.depth
    for (const side of EXTERIOR_WALL_SIDES) {
      const isNS = side === 'north' || side === 'south'
      const halfLen = isNS ? W : D
      const sideWins = this.layout.windows.filter((w) => w.wall === side)
      let totalSpan = 0
      let weightedU = 0
      for (const win of sideWins) {
        const uCenter = (win.offset + win.span / 2) * cellSize - halfLen
        weightedU += uCenter * win.span
        totalSpan += win.span
      }
      const avgU = totalSpan > 0 ? weightedU / totalSpan : 0
      const pt = new T.PointLight(COL_WIN_LIGHT_DAY.getHex(), 0, winDist, 1.6)
      pt.name = `interior-window-light-${side}`
      let normalX = 0
      let normalZ = 0
      if (side === 'north') {
        pt.position.set(avgU, 2.3, -D + 1.8)
        normalZ = -1
      } else if (side === 'south') {
        pt.position.set(avgU, 2.3, D - 1.8)
        normalZ = 1
      } else if (side === 'east') {
        pt.position.set(W - 1.8, 2.3, avgU)
        normalX = 1
      } else {
        pt.position.set(-W + 1.8, 2.3, avgU)
        normalX = -1
      }
      this.scene.add(pt)
      this.windowLights.push({
        side,
        light: pt,
        normalX,
        normalZ,
        totalSpan,
        hasWindows: totalSpan > 0,
      })
    }

    this.unsubscribeGraphics = onGraphicsChange(() => {
      this.graphicsPending = true
      this.dirty = true
    })

    if (this.host) {
      this.unsubscribeHost = this.host.subscribe({
        onBeforeRendererReplace: () => {
          if (this.disposed) return
          this.atmosphere.dispose()
          if (this.probe) {
            this.probe.dispose()
            this.probe = null
          }
          this.scene.environment = null
          this.disposeShadowMaps()
        },
        onRendererReplaced: (newRenderer) => {
          if (this.disposed) return
          this.renderer = newRenderer
          this.contextLost = false
          if (this.prepared) this.refreshEnvironment()
          this.applyShadowResolution()
          this.fitBuffer()
          this.dirty = true
          this.shadowDirty = true
        },
        onContextLost: () => {
          if (this.disposed) return
          this.contextLost = true
        },
        onContextRestored: (r) => {
          if (this.disposed) return
          this.renderer = r
          this.contextLost = false
          this.atmosphere.dispose()
          // prepare() may already hold a probe of the lost context.
          if (this.prepared || this.probe) this.refreshEnvironment()
          this.disposeShadowMaps()
          this.dirty = true
          this.shadowDirty = true
        },
      })
    }
  }

  async prepare(onProgress?: (fraction: number) => void): Promise<void> {
    if (this.disposed) return
    if (this.prepared) {
      onProgress?.(1)
      return
    }

    onProgress?.(0.06)
    await yieldFrame()
    if (this.disposed) return

    // Start on the furniture shaders now. The driver links them while the shell is built.
    this.refreshEnvironment()

    // Step 1: Build house architectural shell (0.06 -> 0.35)
    this.applySurfaces()
    onProgress?.(0.35)
    await yieldFrame()
    if (this.disposed) return

    // Step 2: Build floor grid, door clearance overlay & outdoor rain particles (0.35 -> 0.55)
    const grid = buildFloorGrid(this.layout)
    this.gridMesh = grid.mesh
    this.gridGeo = grid.geometry
    this.gridMat = grid.material
    this.scene.add(this.gridMesh)

    const doorClearance = buildDoorClearanceOverlay(this.layout)
    this.doorClearanceOverlay = doorClearance
    this.scene.add(doorClearance.group)
    this.updateGridVisibility()

    const rainSys = buildRainSystem(this.layout)
    this.rainMesh = rainSys.mesh
    this.rainGeo = rainSys.geometry
    this.rainMat = rainSys.material
    this.rainDrops = rainSys.drops
    this.rainPositions = rainSys.positions
    this.scene.add(this.rainMesh)

    const fireflySys = buildFireflySystem(this.layout)
    this.fireflyMesh = fireflySys.mesh
    this.fireflyGeo = fireflySys.geometry
    this.fireflyMat = fireflySys.material
    this.fireflyMaxCount = fireflySys.maxCount
    this.scene.add(this.fireflyMesh)
    this.applyParticleQuality()

    onProgress?.(0.55)
    await yieldFrame()
    if (this.disposed) return

    // Wait before reading the furniture list: sync() does not mount changes until prepared is set.
    await this.programsReady()
    if (this.disposed) return

    // Step 3: Build placed furniture models in smooth batches (0.55 -> 0.95)
    const items = this.interior.furniture
    const total = items.length
    if (total === 0) {
      onProgress?.(0.95)
      await yieldFrame()
      if (this.disposed) return
    } else {
      for (let i = 0; i < total; i++) {
        this.mountPlacedFurniture(items[i])
        const built = i + 1
        if (built % PREPARE_FURNITURE_BATCH === 0 || built === total) {
          onProgress?.(0.55 + 0.4 * (built / total))
          await yieldFrame()
          if (this.disposed) return
        }
      }
    }

    // Step 4: Initialize environment probe, robot, manor owner, cutaway, overlays & camera (0.95 -> 1.0)
    if (!this.robot) {
      this.doorAngles.clear()
      this.doorShadowAngles.clear()
      this.doorTracker.reset()
      this.robot = createHouseRobot({
        layout: this.layout,
        interior: this.interior,
        gender: this.robotGender,
        lighting: this.lighting,
        seed: this.visitSeed,
        furniturePlay: (uid) => this.furniturePlayFor(1, uid),
        onFurnitureShadow: () => {
          this.shadowDirty = true
        },
      })
      this.scene.add(this.robot.root)
    }
    if (!this.owner) {
      this.owner = createHouseOwner({
        layout: this.layout,
        interior: this.interior,
        appearance: this.ownerAppearance,
        lighting: this.lighting,
        seed: this.visitSeed,
        furniturePlay: (uid) => this.furniturePlayFor(0, uid),
        onFurnitureShadow: () => {
          this.shadowDirty = true
        },
      })
      this.scene.add(this.owner.root)
    }
    if (!this.meal) {
      this.meal = createMealService({
        layout: this.layout,
        robot: this.robot,
        owner: this.owner,
        guest: () => (this.visit?.staying ? this.visit.guest : null),
        material: this.interiorFurnitureMat,
        fadeMaterial: this.trayFadeMaterial,
        furniturePlay: (uid) => this.placedEntries.get(uid)?.model.play ?? null,
        rng: this.sceneRng,
        timePeriod: () => this.currentTimePeriod(),
        canRun: () => !this.layoutEditMode && this.qualified && this.welcomePhase === 'none',
        canStart: () => this.socialPhase === 'none' && !this.visit?.holdsMeals && !this.isTesting,
        onFurnitureShadow: () => {
          this.shadowDirty = true
        },
      })
      this.scene.add(this.meal.root)
    }
    if (!this.visit) {
      const { robot, owner } = this
      this.visit = createHouseVisit({
        layout: this.layout,
        robot,
        owner,
        rng: this.sceneRng,
        createGuest: (figure) => {
          const guest = createHouseOwner({
            layout: this.layout,
            interior: this.interior,
            figure,
            lighting: this.lighting,
            seed: Math.floor(this.sceneRng() * 0x100000),
            furniturePlay: (uid) => this.furniturePlayFor(1, uid),
            onFurnitureShadow: () => {
              this.shadowDirty = true
            },
          })
          guest.setShadowOpacity(this.indoorShadowOpacity, this.outdoorShadowOpacity)
          if (this.editPreview) guest.syncInterior(this.interior, this.editPreview)
          this.scene.add(guest.root)
          return guest
        },
        removeGuest: (guest) => guest.dispose(),
        standby: () => this.findEntranceStandbyPos(),
        isMounted: (uid) => this.placedEntries.has(uid),
        canStart: () =>
          !this.layoutEditMode &&
          this.qualified &&
          this.welcomePhase === 'none' &&
          this.socialPhase === 'none' &&
          !this.meal?.busy &&
          !robot.getActorState().talking,
        mealBusy: () => this.meal?.busy ?? false,
      })
      this.visit.setSource(this.visitSource)
    }
    if (development && !this.houseTest) {
      const { robot } = this
      this.houseTest = createHouseTest({
        owner: this.owner,
        visit: this.visit,
        meal: this.meal,
        furniture: () => this.interior.furniture,
        readiness: () => {
          if (!this.qualified) return 'vacant'
          if (this.welcomePhase !== 'none') return 'welcome'
          return robot.getActorState().talking ? 'talking' : 'ready'
        },
        endSocial: () => this.cancelSocialInteraction(),
      })
    }
    // The scene now holds every object that can show up later, such as rain, rainwear, manor owner,
    // robot particles and kitchen effects. Link their programs while the loading screen still covers the house.
    if (this.probe) this.compilePrograms()
    else this.refreshEnvironment()
    await this.programsReady()
    if (this.disposed) return

    this.qualified = isQualifiedHouse(this.layout, this.interior)
    if (this.layoutEditMode) {
      this.qualifiedBeforeEdit = this.qualified
      this.robot.setLayoutHidden(true, this.interior)
      this.owner.setActive(this.qualified)
      this.owner.setLayoutHidden(true, this.interior)
    } else if (this.qualified) {
      this.stageWelcome()
      if (this.editPreview) {
        this.robot.syncInterior(this.interior, this.editPreview)
        this.owner.syncInterior(this.interior, this.editPreview)
      }
    } else {
      this.owner.setActive(false)
      if (this.editPreview) {
        this.robot.syncInterior(this.interior, this.editPreview)
      }
    }
    // The renderer may have been replaced during the wait.
    if (!this.probe) this.refreshEnvironment()
    this.applyCutaway()
    this.rebuildSurfaceHighlight()
    this.rebuildDoorHighlight()
    if (this.editPreview) this.applyEditPreview()
    this.updateLampLights()
    this.updateCamera()

    this.prepared = true
    this.dirty = true
    this.shadowDirty = true
    onProgress?.(1)
  }

  setRobotGender(gender: RobotGender): void {
    if (this.disposed) return
    const next: RobotGender = gender === 'male' ? 'male' : 'female'
    if (this.robotGender === next) return
    this.robotGender = next
    if (this.welcomeBubbleState) {
      this.welcomeBubbleState = {
        active: true,
        gender: this.robotGender,
        lineIndex: this.welcomeLineIndex,
      }
    }
    if (this.robot) {
      this.robot.setGender(next)
      this.dirty = true
    }
  }

  setOwnerAppearance(appearance: ManorOwner3DAppearance): void {
    if (this.disposed) return
    this.ownerAppearance = cloneOwnerAppearance(appearance)
    if (this.owner) {
      this.owner.setAppearance(this.ownerAppearance)
      this.dirty = true
    }
  }

  // Who may drop by. Nobody does without a source.
  setVisitSource(source: VisitSource | null): void {
    if (this.disposed) return
    this.visitSource = source
    this.visit?.setSource(source)
  }

  // Null until prepared and in the release.
  get test(): HouseTest | null {
    return this.houseTest
  }

  private get isTesting(): boolean {
    return development && this.houseTest !== null && this.houseTest.active
  }

  setEntranceReady(ready: boolean): void {
    if (this.disposed) return
    const next = Boolean(ready)
    this.entranceReady = next
    if (
      next &&
      this.prepared &&
      !this.layoutEditMode &&
      this.qualified &&
      this.welcomePhase === 'waiting_ready'
    ) {
      this.beginWelcomeWalkIn()
      this.dirty = true
    }
  }

  getWelcomeBubbleState(): HouseWelcomeBubbleState | null {
    if (this.disposed) return null
    return this.welcomeBubbleState
  }

  getMealCallBubbleState(): HouseMealCallBubbleState | null {
    if (
      this.disposed ||
      this.layoutEditMode ||
      !this.qualified ||
      this.welcomePhase !== 'none'
    ) {
      return null
    }
    const c = this.meal?.callout
    if (!c) return null
    this.mealCallBubbleScratch.active = true
    this.mealCallBubbleScratch.gender = this.robotGender
    this.mealCallBubbleScratch.kind = c.kind
    this.mealCallBubbleScratch.lineIndex = c.lineIndex
    this.mealCallBubbleScratch.alpha = c.alpha
    return this.mealCallBubbleScratch
  }

  setLayoutEditMode(active: boolean): void {
    if (this.disposed) return
    const next = Boolean(active)
    if (this.layoutEditMode === next) return
    this.layoutEditMode = next
    this.doorTracker.reset()

    if (next) {
      if (development) this.houseTest?.stop()
      this.qualifiedBeforeEdit = this.qualified
      this.meal?.cancel()
      this.cancelSocialInteraction()
      this.welcomePhase = 'none'
      this.welcomeTimer = 0
      this.welcomeBubbleState = null
      this.visit?.setHidden(true, this.interior)
      this.robot?.setLayoutHidden(true, this.interior)
      this.owner?.setLayoutHidden(true, this.interior)
      this.dirty = true
      return
    }

    const wasQualified = this.qualifiedBeforeEdit
    const nowQualified = isQualifiedHouse(this.layout, this.interior)
    this.qualified = nowQualified

    if (!this.prepared) {
      this.dirty = true
      return
    }

    this.robot?.setLayoutHidden(false, this.interior)
    if (!wasQualified && nowQualified) {
      // Unqualified -> qualified: play full welcome sequence from outside south door.
      this.welcomePlayed = false
      this.owner?.syncInterior(this.interior, this.editPreview)
      this.stageWelcome()
    } else if (wasQualified && !nowQualified) {
      // Qualified -> unqualified: hide manor owner and reset welcome state.
      this.welcomePlayed = false
      this.welcomePhase = 'none'
      this.welcomeTimer = 0
      this.welcomeBubbleState = null
      this.visit?.cancel()
      this.owner?.setActive(false)
    } else if (wasQualified && nowQualified) {
      if (!this.welcomePlayed) {
        this.owner?.syncInterior(this.interior, this.editPreview)
        this.stageWelcome()
      } else {
        this.owner?.setLayoutHidden(false, this.interior)
      }
    } else {
      this.owner?.setActive(false)
    }
    this.visit?.setHidden(false, this.interior)
    this.dirty = true
  }

  sync(
    houseTurn: number,
    interior: HouseInterior,
    robotGender?: RobotGender,
    ownerAppearance?: ManorOwner3DAppearance,
  ): void {
    if (this.disposed) return
    if (robotGender !== undefined) {
      this.setRobotGender(robotGender)
    }
    if (ownerAppearance !== undefined) {
      this.setOwnerAppearance(ownerAppearance)
    }
    const nextTurn = normalizeTurn(houseTurn)
    const turnChanged = nextTurn !== this.houseTurn
    this.houseTurn = nextTurn

    const nextInterior = snapshotInterior(this.layout, interior)
    this.interior = nextInterior
    const nextStyleSig = roomStyleSignature(this.layout, this.effectiveInterior())
    const stylesChanged = nextStyleSig !== this.styleSignature
    this.styleSignature = nextStyleSig

    if (!this.prepared) return

    let changed = turnChanged
    let furnitureChanged = false

    if (stylesChanged) {
      this.applySurfaces()
      changed = true
    }

    // Diff placed furniture by uid
    const nextByUid = new Map<number, PlacedFurniture>()
    for (const item of this.interior.furniture) {
      nextByUid.set(item.uid, item)
    }

    // Remove deleted entries
    for (const [uid, entry] of this.placedEntries) {
      if (!nextByUid.has(uid)) {
        entry.contactShadow?.removeFromParent()
        entry.model.root.removeFromParent()
        entry.model.dispose()
        this.placedEntries.delete(uid)
        changed = true
        furnitureChanged = true
      }
    }

    // Add or update entries
    for (const item of this.interior.furniture) {
      const existing = this.placedEntries.get(item.uid)
      if (!existing) {
        this.mountPlacedFurniture(item)
        changed = true
        furnitureChanged = true
      } else if (existing.placed.id !== item.id) {
        existing.contactShadow?.removeFromParent()
        existing.model.root.removeFromParent()
        existing.model.dispose()
        this.placedEntries.delete(item.uid)
        this.mountPlacedFurniture(item)
        changed = true
        furnitureChanged = true
      } else if (
        existing.placed.x !== item.x ||
        existing.placed.z !== item.z ||
        existing.placed.turn !== item.turn
      ) {
        existing.placed = item
        this.positionPlacedEntry(existing)
        this.applyEntryLightAppearance(existing)
        changed = true
        furnitureChanged = true
      } else if (
        existing.placed.lightColor !== item.lightColor ||
        existing.placed.lightBrightness !== item.lightBrightness
      ) {
        existing.placed = item
        this.applyEntryLightAppearance(existing)
        changed = true
      }
    }

    if (furnitureChanged) {
      this.robot?.syncInterior(this.interior, this.editPreview)
      this.owner?.syncInterior(this.interior, this.editPreview)
      this.visit?.syncInterior(this.interior, this.editPreview)
      this.meal?.syncInterior(this.interior)
      if (!this.layoutEditMode) {
        const nowQualified = isQualifiedHouse(this.layout, this.interior)
        if (nowQualified && !this.qualified) {
          this.qualified = true
          this.welcomePlayed = false
          this.cancelSocialInteraction()
          this.stageWelcome()
        } else if (!nowQualified && this.qualified) {
          this.qualified = false
          this.welcomePlayed = false
          this.welcomePhase = 'none'
          this.welcomeTimer = 0
          this.welcomeBubbleState = null
          this.meal?.cancel()
          this.cancelSocialInteraction()
          this.visit?.cancel()
          this.robot?.finishWelcome()
          this.owner?.setActive(false)
        }
      }
    }

    if (changed) {
      this.applyCutaway()
      this.lampsDirty = true
      this.dirty = true
      this.shadowDirty = true
    }
  }

  resize(width: number, height: number): void {
    if (this.disposed) return
    const nw = Math.max(1, Math.round(width))
    const nh = Math.max(1, Math.round(height))
    if (nw === this.w && nh === this.h) return
    this.w = nw
    this.h = nh
    this.fitBuffer()
    this.updateCamera()
  }

  pan(dx: number, dy: number): void {
    if (this.disposed || this.scale <= 0) return
    const cs = Math.cos(this.angle)
    const sn = Math.sin(this.angle)
    const dyGround = dy / Math.sin(CAMERA_ELEVATION)
    this.cx -= (dx * cs + dyGround * sn) / this.scale
    this.cz -= (dyGround * cs - dx * sn) / this.scale
    this.updateCamera()
  }

  magnify(factor: number, sx?: number, sy?: number): void {
    if (this.disposed || !Number.isFinite(factor) || factor <= 0) return
    const px = sx ?? this.w / 2
    const py = sy ?? this.h / 2
    const before = this.unprojectFloor(px, py)
    this.zoom = clamp(this.zoom * factor, MIN_ZOOM, MAX_ZOOM)
    this.updateCamera()
    const after = this.unprojectFloor(px, py)
    if (before && after) {
      this.cx += before.x - after.x
      this.cz += before.z - after.z
      this.updateCamera()
    }
  }

  rotateView(delta: -1 | 1): void {
    if (this.disposed) return
    const step: -1 | 1 = delta < 0 ? -1 : 1
    this._viewQuarter = (((this._viewQuarter + step) % 4 + 4) % 4) as 0 | 1 | 2 | 3
    this.targetAngle += step * HALF_PI
    this.applyCutaway()
    this.dirty = true
    this.shadowDirty = true
  }

  resetView(): void {
    if (this.disposed) return
    this.cx = 0
    this.cz = 0
    this.zoom = 1
    this._viewQuarter = this.defaultViewQuarter()
    this.angle = BASE_ANGLE + this._viewQuarter * HALF_PI
    this.targetAngle = this.angle
    this.applyCutaway()
    this.updateCamera()
    this.shadowDirty = true
  }

  get viewQuarter(): 0 | 1 | 2 | 3 {
    return this._viewQuarter
  }

  get wallMode(): WallMode {
    return this._wallMode
  }

  setWallMode(mode: WallMode): void {
    if (this.disposed) return
    if (mode !== 'half' && mode !== 'full' && mode !== 'low') return
    if (this._wallMode === mode) return
    this._wallMode = mode
    this.applyCutaway()
    if (this.prepared && this.doorHighlight !== null) {
      this.rebuildDoorHighlight()
    }
    this.dirty = true
    this.shadowDirty = true
  }

  cycleWallMode(): WallMode {
    const idx = WALL_MODE_ORDER.indexOf(this._wallMode)
    const next = WALL_MODE_ORDER[(idx + 1) % WALL_MODE_ORDER.length]
    this.setWallMode(next)
    return next
  }

  get lightsOn(): boolean {
    return this._lightsOn
  }

  setLightsOn(on: boolean): void {
    if (this.disposed) return
    const next = Boolean(on)
    if (this._lightsOn === next) return
    this._lightsOn = next
    this.lampsDirty = true
    this.dirty = true
    this.shadowDirty = true
  }

  toggleLights(): boolean {
    this.setLightsOn(!this._lightsOn)
    return this._lightsOn
  }

  setEditPreview(preview: InteriorEditPreview | null): void {
    if (this.disposed) return
    const hiddenUid = this.editPreview?.moveUid ?? null
    this.editPreview = preview
      ? {
          furnitureId: preview.furnitureId,
          x: preview.x,
          z: preview.z,
          turn: normalizeTurn(preview.turn),
          valid: Boolean(preview.valid),
          moveUid: preview.moveUid ?? null,
          ...(typeof preview.lightColor === 'number' && Number.isFinite(preview.lightColor)
            ? { lightColor: preview.lightColor }
            : {}),
          ...(typeof preview.lightBrightness === 'number' && Number.isFinite(preview.lightBrightness)
            ? { lightBrightness: preview.lightBrightness }
            : {}),
        }
      : null
    if (this.prepared) {
      this.applyEditPreview()
      this.applyCutaway()
      this.lampsDirty = true
      this.updateGridVisibility()
      this.robot?.syncInterior(this.interior, this.editPreview)
      this.owner?.syncInterior(this.interior, this.editPreview)
      this.visit?.syncInterior(this.interior, this.editPreview)
      this.meal?.syncInterior(this.interior)
    }
    this.dirty = true
    // The ghost, its pad and the ceiling lamps cast no shadow. Only hiding or restoring the moved
    // piece changes the casters. updateLampLights() later marks the lamp shadows when a main lamp changes.
    if ((this.editPreview?.moveUid ?? null) !== hiddenUid) this.shadowDirty = true
  }

  setSurfaceDraft(draft: InteriorSurfaceDraft | null): void {
    if (this.disposed) return
    if (!draft) {
      this.surfaceDraft = null
    } else {
      const next: InteriorSurfaceDraft = {}
      if (draft.rooms) {
        const rooms: Record<string, { floor: string; wall: string }> = {}
        for (const room of this.layout.rooms) {
          const src = draft.rooms[room.id]
          const fallback = this.interior.rooms[room.id]
          rooms[room.id] = {
            floor: src?.floor ?? fallback?.floor ?? defaultFloorId,
            wall: src?.wall ?? fallback?.wall ?? defaultWallId,
          }
        }
        next.rooms = rooms
      }
      if (draft.doors) {
        const doors: Record<string, string> = {}
        for (const doorKey of layoutDoorKeys(this.layout)) {
          doors[doorKey] = draft.doors[doorKey] ?? this.interior.doors[doorKey] ?? defaultDoorId
        }
        next.doors = doors
      }
      this.surfaceDraft = next
    }
    const nextSig = roomStyleSignature(this.layout, this.effectiveInterior())
    if (nextSig !== this.styleSignature) {
      this.styleSignature = nextSig
      if (this.prepared) {
        this.applySurfaces()
        this.dirty = true
        this.shadowDirty = true
      }
    }
  }

  setSurfaceHighlight(roomId: string | 'all' | readonly string[] | null): void {
    if (this.disposed) return
    const next = roomId ?? null
    if (this.surfaceHighlight === next) return
    this.surfaceHighlight = next
    if (this.prepared) {
      this.rebuildSurfaceHighlight()
      this.updateGridVisibility()
    }
    this.dirty = true
  }

  setDoorHighlight(doorKey: string | 'all' | null): void {
    if (this.disposed) return
    const next = doorKey ?? null
    if (this.doorHighlight === next) return
    this.doorHighlight = next
    if (this.prepared) {
      this.rebuildDoorHighlight()
    }
    this.dirty = true
  }

  setGridVisible(visible: boolean): void {
    if (this.disposed) return
    const next = Boolean(visible)
    if (this.gridRequested === next) return
    this.gridRequested = next
    this.updateGridVisibility()
    this.dirty = true
  }

  pick(
    sx: number,
    sy: number,
    ignoreFurniture = false,
    pickDoors = false,
    includeRobot = false,
  ): InteriorHit {
    if (this.disposed || !this.prepared || this.w <= 0 || this.h <= 0) {
      return { type: 'none' }
    }
    this.camera.updateMatrixWorld()
    this.ndc.set((2 * sx) / this.w - 1, 1 - (2 * sy) / this.h)
    this.raycaster.setFromCamera(this.ndc, this.camera)

    if (!ignoreFurniture && !pickDoors && includeRobot && !this.layoutEditMode && this.robot) {
      if (this.robot.hitTestRay(this.raycaster)) {
        const context = this.getRobotChatContext()
        if (context) {
          return { type: 'robot', context }
        }
      }
    }

    if (pickDoors && this.shell && this.shell.doorMeshes.length > 0) {
      this.shell.root.updateMatrixWorld(true)
      const doorHits = this.raycaster.intersectObjects(this.shell.doorMeshes, false)
      for (const hit of doorHits) {
        const doorKey = hit.object.userData?.doorKey
        if (typeof doorKey === 'string') {
          return { type: 'door', doorKey }
        }
      }
    }

    if (!ignoreFurniture && this.placedEntries.size > 0) {
      const visibleRoots: T.Object3D[] = []
      for (const entry of this.placedEntries.values()) {
        if (entry.model.root.visible) visibleRoots.push(entry.model.root)
      }
      if (visibleRoots.length > 0) {
        this.furnitureGroup.updateMatrixWorld(true)
        const hits = this.raycaster.intersectObjects(visibleRoots, true)
        let ceilingFallback: PlacedEntry | null = null
        for (const hit of hits) {
          if (!this.isHierarchyVisible(hit.object)) continue
          const uid = this.findFurnitureUid(hit.object)
          if (uid !== null) {
            const entry = this.placedEntries.get(uid)
            if (entry) {
              if (entry.def.layer === 'ceiling') {
                if (!ceilingFallback) ceilingFallback = entry
                continue
              }
              const p = entry.placed
              return { type: 'furniture', uid: p.uid, id: p.id, x: p.x, z: p.z, turn: p.turn }
            }
          }
        }
        if (ceilingFallback) {
          const p = ceilingFallback.placed
          return { type: 'furniture', uid: p.uid, id: p.id, x: p.x, z: p.z, turn: p.turn }
        }
      }
    }

    // Raycast against per-room floor hit planes first, then resolve exact cell.
    if (this.shell && this.shell.floorMeshes.length > 0) {
      this.shell.root.updateMatrixWorld(true)
      const floorHits = this.raycaster.intersectObjects(this.shell.floorMeshes, false)
      if (floorHits.length > 0) {
        const hit = floorHits[0]
        const raw = worldToCell(this.layout, hit.point.x, hit.point.z)
        const cx = clamp(raw.x, 0, this.layout.width - 1)
        const cz = clamp(raw.z, 0, this.layout.depth - 1)
        const room = roomAtCell(this.layout, cx, cz)
        if (room) {
          return { type: 'cell', x: cx, z: cz, roomId: room.id }
        }
      }
    }

    // Fallback plane intersection (handles boundary precision cleanly).
    const hitPt = this.raycaster.ray.intersectPlane(FLOOR_PLANE, this.pickPoint)
    if (hitPt) {
      const cell = worldToCell(this.layout, hitPt.x, hitPt.z)
      const room = roomAtCell(this.layout, cell.x, cell.z)
      if (room) {
        return { type: 'cell', x: cell.x, z: cell.z, roomId: room.id }
      }
    }

    return { type: 'none' }
  }

  pickCellAtCenter(): { x: number; z: number; roomId: string } | null {
    const hit = this.pick(this.w / 2, this.h / 2, true)
    if (hit.type === 'cell') {
      return { x: hit.x, z: hit.z, roomId: hit.roomId }
    }
    return null
  }

  getRobotChatContext(): HouseRobotChatContext | null {
    if (this.disposed || !this.robot) return null
    const snap = this.robot.getTapSnapshot()
    const furniture = this.interior.furniture
    const furnitureCount = furniture.length
    let hasBed = false
    let hasToilet = false
    let hasKitchen = false
    let roomHasAnyLamp = false
    let roomHasActiveLight = false
    const checkRoomLight = snap.zone === 'indoor' && snap.roomId !== null

    for (let i = 0; i < furnitureCount; i++) {
      const f = furniture[i]
      if (!Object.hasOwn(furnitureById, f.id)) continue
      const def = furnitureById[f.id]
      if (def.sub === 'bedroomBed') hasBed = true
      else if (def.sub === 'toiletFixture') hasToilet = true
      else if (def.sub === 'kitchenCounter' || def.sub === 'kitchenDining') hasKitchen = true

      if (checkRoomLight && def.light) {
        if (roomAtCell(this.layout, f.x, f.z)?.id === snap.roomId) {
          roomHasAnyLamp = true
          if (this._lightsOn && (f.lightBrightness ?? 100) > 0) {
            roomHasActiveLight = true
          }
        }
      }
    }

    const timePeriod = this.currentTimePeriod()
    const raining = this.rain > 0.15
    const firefliesVisible = this.lastFirefliesVisible && this.rain <= 0.15

    return {
      role: 'robot',
      gender: this.robotGender,
      zone: snap.zone,
      roomId: snap.roomId,
      roomHasAnyLamp,
      roomHasActiveLight,
      lightingOn: this._lightsOn,
      furnitureCount,
      hasBed,
      hasToilet,
      hasKitchen,
      action: snap.action,
      raining,
      wearingRainwear: snap.wearingRainwear,
      timePeriod,
      firefliesVisible,
    }
  }

  getRobotHeadScreenPosition(): Readonly<{ x: number; y: number; zoom: number }> | null {
    if (this.disposed || !this.prepared || !this.robot || this.layoutEditMode || this.w <= 0 || this.h <= 0) {
      return null
    }
    this.camera.updateMatrixWorld()
    const ndc = this.robot.getHeadWorldPosition(this.robotHeadTmp).project(this.camera)
    const x = (ndc.x * 0.5 + 0.5) * this.w
    const y = (-ndc.y * 0.5 + 0.5) * this.h
    if (!(ndc.z >= -1 && ndc.z <= 1 && x > 0 && x < this.w && y > 0 && y < this.h)) return null
    this.robotHeadScreen.x = x
    this.robotHeadScreen.y = y
    this.robotHeadScreen.zoom = this.zoom
    return this.robotHeadScreen
  }

  projectRoomBounds(
    roomId: string,
  ): { left: number; top: number; right: number; bottom: number } | null {
    if (this.disposed || !this.prepared || this.w <= 0 || this.h <= 0) return null
    const room = this.layout.rooms.find((r) => r.id === roomId)
    if (!room) return null
    this.camera.updateMatrixWorld()

    const W = this.layout.width
    const D = this.layout.depth
    let minX = Infinity
    let maxX = -Infinity
    let minY = Infinity
    let maxY = -Infinity

    const include = (wx: number, wy: number, wz: number) => {
      this.projTmp.set(wx, wy, wz).project(this.camera)
      const sx = (this.projTmp.x * 0.5 + 0.5) * this.w
      const sy = (-this.projTmp.y * 0.5 + 0.5) * this.h
      if (!Number.isFinite(sx) || !Number.isFinite(sy)) return
      if (sx < minX) minX = sx
      if (sx > maxX) maxX = sx
      if (sy < minY) minY = sy
      if (sy > maxY) maxY = sy
    }

    for (const rect of roomRects(room)) {
      const x0 = rect.x * cellSize - W
      const x1 = (rect.x + rect.w) * cellSize - W
      const z0 = rect.z * cellSize - D
      const z1 = (rect.z + rect.d) * cellSize - D
      include(x0, 0.05, z0)
      include(x1, 0.05, z0)
      include(x1, 0.05, z1)
      include(x0, 0.05, z1)
    }

    if (!Number.isFinite(minX) || !Number.isFinite(minY)) return null
    if (maxX <= 0 || minX >= this.w || maxY <= 0 || minY >= this.h) return null

    let left = clamp(minX, 0, this.w)
    let right = clamp(maxX, 0, this.w)
    let top = clamp(minY, 0, this.h)
    let bottom = clamp(maxY, 0, this.h)

    const curW = right - left
    const curH = bottom - top
    const insetX = Math.max(0, Math.min(curW * 0.1, (curW - 64) / 2))
    const insetY = Math.max(0, Math.min(curH * 0.1, (curH - 64) / 2))
    left += insetX
    right -= insetX
    top += insetY
    bottom -= insetY

    ;[left, right] = clampSpan(left, right, 64, this.w)
    ;[top, bottom] = clampSpan(top, bottom, 64, this.h)
    return { left, top, right, bottom }
  }

  projectDoorBounds(
    doorKey: string,
  ): { left: number; top: number; right: number; bottom: number } | null {
    if (this.disposed || !this.prepared || this.w <= 0 || this.h <= 0) return null
    const door = this.layout.doors.find((d) => doorKeyOf(d) === doorKey)
    if (!door) return null
    this.camera.updateMatrixWorld()

    const W = this.layout.width
    const D = this.layout.depth
    const uCenter =
      door.axis === 'x' ? (door.x + 0.5) * cellSize - W : (door.z + 0.5) * cellSize - D
    const wallCenter = door.axis === 'x' ? door.z * cellSize - D : door.x * cellSize - W
    const halfSpan = cellSize * 0.5

    let minX = Infinity
    let maxX = -Infinity
    let minY = Infinity
    let maxY = -Infinity

    const include = (wx: number, wy: number, wz: number) => {
      this.projTmp.set(wx, wy, wz).project(this.camera)
      const sx = (this.projTmp.x * 0.5 + 0.5) * this.w
      const sy = (-this.projTmp.y * 0.5 + 0.5) * this.h
      if (!Number.isFinite(sx) || !Number.isFinite(sy)) return
      if (sx < minX) minX = sx
      if (sx > maxX) maxX = sx
      if (sy < minY) minY = sy
      if (sy > maxY) maxY = sy
    }

    if (door.axis === 'x') {
      include(uCenter, 1.8, wallCenter)
      include(uCenter - halfSpan, 0.2, wallCenter)
      include(uCenter + halfSpan, 0.2, wallCenter)
      include(uCenter - halfSpan, 3.4, wallCenter)
      include(uCenter + halfSpan, 3.4, wallCenter)
    } else {
      include(wallCenter, 1.8, uCenter)
      include(wallCenter, 0.2, uCenter - halfSpan)
      include(wallCenter, 0.2, uCenter + halfSpan)
      include(wallCenter, 3.4, uCenter - halfSpan)
      include(wallCenter, 3.4, uCenter + halfSpan)
    }

    if (!Number.isFinite(minX) || !Number.isFinite(minY)) return null
    if (maxX <= 0 || minX >= this.w || maxY <= 0 || minY >= this.h) return null

    let left = clamp(minX, 0, this.w)
    let right = clamp(maxX, 0, this.w)
    let top = clamp(minY, 0, this.h)
    let bottom = clamp(maxY, 0, this.h)

    ;[left, right] = clampSpan(left, right, 56, this.w)
    ;[top, bottom] = clampSpan(top, bottom, 72, this.h)
    return { left, top, right, bottom }
  }

  projectEditPreviewBounds(): { left: number; top: number; right: number; bottom: number } | null {
    if (
      this.disposed ||
      !this.prepared ||
      this.w <= 0 ||
      this.h <= 0 ||
      !this.editPreview ||
      !this.previewModel
    ) {
      return null
    }
    const def = Object.hasOwn(furnitureById, this.editPreview.furnitureId)
      ? furnitureById[this.editPreview.furnitureId]
      : undefined
    if (!def) return null

    const root = this.previewModel.root
    const prevY = root.position.y
    root.position.y = def.layer === 'ceiling' ? 0 : 0.14
    root.updateMatrixWorld(true)
    // The bricks only: the light of a television reaches far across the floor.
    const box = new T.Box3()
    root.traverse((node) => {
      if (node instanceof T.InstancedMesh) box.expandByObject(node)
    })
    root.position.y = prevY
    root.updateMatrixWorld(true)
    if (box.isEmpty()) return null

    this.camera.updateMatrixWorld()
    let minX = Infinity
    let maxX = -Infinity
    let minY = Infinity
    let maxY = -Infinity

    const xs = [box.min.x, box.max.x]
    const ys = [box.min.y, box.max.y]
    const zs = [box.min.z, box.max.z]
    for (const wx of xs) {
      for (const wy of ys) {
        for (const wz of zs) {
          this.projTmp.set(wx, wy, wz).project(this.camera)
          const sx = (this.projTmp.x * 0.5 + 0.5) * this.w
          const sy = (-this.projTmp.y * 0.5 + 0.5) * this.h
          if (!Number.isFinite(sx) || !Number.isFinite(sy)) continue
          if (sx < minX) minX = sx
          if (sx > maxX) maxX = sx
          if (sy < minY) minY = sy
          if (sy > maxY) maxY = sy
        }
      }
    }

    if (!Number.isFinite(minX) || !Number.isFinite(minY)) return null
    if (maxX <= 0 || minX >= this.w || maxY <= 0 || minY >= this.h) return null

    let left = clamp(minX - 6, 0, this.w)
    let right = clamp(maxX + 6, 0, this.w)
    let top = clamp(minY - 6, 0, this.h)
    let bottom = clamp(maxY + 6, 0, this.h)

    ;[left, right] = clampSpan(left, right, 56, this.w)
    ;[top, bottom] = clampSpan(top, bottom, 56, this.h)
    return { left, top, right, bottom }
  }

  setRobotTalking(active: boolean): void {
    if (this.disposed) return
    if (active) {
      this.cancelSocialInteraction()
      if (this.welcomePhase !== 'none') {
        this.welcomePhase = 'none'
        this.welcomeTimer = 0
        this.welcomePlayed = true
        this.welcomeBubbleState = null
        this.robot?.finishWelcome()
        this.owner?.finishWelcome()
        this.meal?.arrive()
        this.visit?.arrive()
      }
    }
    this.robot?.setTalking(active, this.camera.position)
    this.dirty = true
  }

  frame(
    now: number,
    estateClock: { sample: () => any },
    rain: number,
    force = false,
  ): boolean {
    if (this.disposed || !this.prepared || this.w <= 0 || this.h <= 0) return false
    this.host?.syncGraphicsIfNeeded()
    if (this.contextLost || this.host?.contextLost || this.renderer.getContext().isContextLost()) {
      return false
    }

    if (this.graphicsPending) this.applyGraphics()

    const maxFps = this.graphics.maxFps
    const frameInterval = maxFps > 0 ? 1000 / maxFps : 1000 / 60
    const clampedRain = clamp(Number.isFinite(rain) ? rain : 0, 0, 1)

    const angleDelta = Math.abs(this.targetAngle - this.angle)
    const angleAnimating = angleDelta > 0.0008
    const nightAnimating = this.cachedDaylight !== null && Math.abs(this.cachedDaylight.night - this.night) > 0.001
    const rainActive = this.rain > 0.01 || Math.abs(clampedRain - this.rain) > 0.001
    const fireflyActive =
      T.MathUtils.smoothstep(this.night, 0.18, 0.72) *
        (1 - T.MathUtils.smoothstep(this.rain, 0.02, 0.25)) >
      0.005
    const previewActive = this.editPreview !== null
    const highlightActive = this.surfaceHighlight !== null
    const doorHighlightActive = this.doorHighlight !== null
    const robotActive = this.robot !== null
    const daylightDue = !this.cachedDaylight || now - this.lastDaySampleAt >= DAYLIGHT_SAMPLE_INTERVAL_MS

    if (
      !force &&
      !this.dirty &&
      !angleAnimating &&
      !nightAnimating &&
      !rainActive &&
      !fireflyActive &&
      !previewActive &&
      !highlightActive &&
      !doorHighlightActive &&
      !robotActive &&
      !daylightDue
    ) {
      return false
    }
    if (!force && !this.dirty && now < this.nextFrameAt - FRAME_SLACK_MS) {
      return false
    }

    const due = this.nextFrameAt + frameInterval
    this.nextFrameAt = due < now || due > now + frameInterval + FRAME_SLACK_MS ? now + frameInterval : due
    const dt = this.lastFrameNow > 0 ? clamp((now - this.lastFrameNow) / 1000, 0, 0.12) : 0.016
    this.lastFrameNow = now
    this.dirty = false
    if (this.lampsDirty) this.updateLampLights()

    // Smooth 4-way camera rotation (~0.25s settle)
    if (angleAnimating) {
      const k = Math.min(1, 1 - Math.exp(-dt * 15))
      this.angle += (this.targetAngle - this.angle) * k
      if (Math.abs(this.targetAngle - this.angle) <= 0.0008) {
        this.angle = this.targetAngle
      }
      this.updateCamera()
    }

    // Sample estate daylight & smooth weather/night
    const clockSample = normalizeClockSample(estateClock?.sample?.())
    if (typeof clockSample.second === 'number' && Number.isFinite(clockSample.second)) {
      this.lastClockSecond = ((clockSample.second % 86400) + 86400) % 86400
    }
    if (typeof clockSample.sunrise === 'number' && Number.isFinite(clockSample.sunrise)) {
      this.lastClockSunrise = clockSample.sunrise
    }
    if (typeof clockSample.sunset === 'number' && Number.isFinite(clockSample.sunset)) {
      this.lastClockSunset = clockSample.sunset
    }
    const clockChanged =
      !this.cachedDaylight ||
      this.lastDayKey !== clockSample.dayKey ||
      this.lastClockRate !== clockSample.rate
    if (clockChanged || force || now - this.lastDaySampleAt >= DAYLIGHT_SAMPLE_INTERVAL_MS) {
      this.cachedDaylight = estateDayAt(clockSample)
      this.lastDaySampleAt = now
      this.lastDayKey = clockSample.dayKey ?? ''
      this.lastClockRate = clockSample.rate
    }

    const day = this.cachedDaylight!
    const smoothFactor = force ? 1 : Math.min(1, dt * 4.2)
    this.night = clockChanged || force ? day.night : this.night + (day.night - this.night) * smoothFactor
    if ((day.night === 0 || day.night === 1) && Math.abs(day.night - this.night) < 0.001) {
      this.night = day.night
    }

    this.rain = force ? clampedRain : this.rain + (clampedRain - this.rain) * smoothFactor
    if ((clampedRain === 0 || clampedRain === 1) && Math.abs(clampedRain - this.rain) < 0.001) {
      this.rain = clampedRain
    }

    // Update lighting, window tint, outdoor rain, fireflies & autonomous robot + manor owner
    const timeSec = now / 1000
    this.updateLighting(day)
    this.updateRain(dt)
    this.updateFireflies(timeSec)
    if (this.robot) {
      this.collectRobotPeers()
      this.robot.update(dt, timeSec, this.rain, this.robotPeers, true)

      if (this.owner) {
        const timePeriod = this.currentTimePeriod()
        const guest = this.visit?.guest ?? null
        this.collectOwnerPeers(this.ownerPeers, this.ownerPeerScratch, guest)
        this.owner.update(dt, timeSec, timePeriod, this.ownerPeers, this.angle)
        if (guest) {
          this.collectOwnerPeers(this.guestPeers, this.guestPeerScratch, this.owner)
          guest.update(dt, timeSec, timePeriod, this.guestPeers, this.angle)
        }
      }

      this.updateWelcomeAndSocial(dt)
      this.visit?.update(dt)
      this.meal?.update(dt, timeSec)
      if (development) this.houseTest?.update(dt)

      this.doorActorsScratch.length = 0
      const robotSnap = this.robot.getActorState()
      if (!robotSnap.layoutHidden) {
        this.doorActorsScratch.push(robotSnap)
      }
      const ownerSnap = this.owner?.getActorState()
      if (ownerSnap && ownerSnap.active && this.welcomePhase !== 'waiting_ready') {
        this.doorActorsScratch.push(ownerSnap)
      }
      const guestSnap = this.visit?.usesDoor ? this.visit.guest?.getActorState() : undefined
      if (guestSnap?.active) {
        this.doorActorsScratch.push(guestSnap)
      }
      const doorTargets = this.doorTracker.evaluateMany(this.doorActorsScratch, dt)
      this.updateAnimatedDoors(doorTargets, dt, now)
    }

    // Animate preview gentle hover & surface highlight pulse
    if (this.previewModel && this.editPreview) {
      const previewDef = furnitureById[this.editPreview.furnitureId]
      const baseY = previewDef?.layer === 'ceiling' ? 0 : 0.14
      this.previewModel.root.position.y = baseY + 0.04 * Math.sin(timeSec * 4.6)
    }
    if (this.highlightBorderMat && this.surfaceHighlight !== null) {
      this.highlightBorderMat.opacity = 0.78 + 0.16 * Math.sin(timeSec * 3.8)
    }
    if (this.doorHighlight !== null) {
      const pulse = Math.sin(timeSec * 4.2)
      if (this.doorHighlightFocusEdgeMat) {
        this.doorHighlightFocusEdgeMat.opacity = 0.8 + 0.18 * pulse
      }
      if (this.doorHighlightFocusFillMat) {
        const baseFill = this.doorHighlight === 'all' ? 0.22 : 0.3
        this.doorHighlightFocusFillMat.opacity = baseFill + 0.08 * pulse
      }
      if (this.doorHighlightOtherEdgeMat) {
        this.doorHighlightOtherEdgeMat.opacity = 0.38 + 0.08 * pulse
      }
    }

    // Render with the shared WebGLRenderer
    const r = this.renderer
    r.setRenderTarget(null)
    r.setScissorTest(false)
    r.setPixelRatio(1)
    r.setViewport(0, 0, r.domElement.width, r.domElement.height)
    r.autoClear = true
    r.toneMapping = T.NoToneMapping
    r.toneMappingExposure = 1
    r.shadowMap.enabled = true
    r.shadowMap.type = this.graphics.shadowFilter === 'basic' ? T.BasicShadowMap : T.PCFShadowMap
    r.shadowMap.autoUpdate = false
    // A light that is off keeps its mark until it shines again.
    const sunShadow = this.sunLight.shadow
    sunShadow.needsUpdate = !sunShadow.map || (this.sunShadowDirty && this.sunActive)
    if (sunShadow.needsUpdate) this.sunShadowDirty = false
    const lampShadow = this.lighting.light.shadow
    lampShadow.needsUpdate = !lampShadow.map || (this.lampShadowDirty && this.lighting.hasShadows)
    if (lampShadow.needsUpdate) this.lampShadowDirty = !this.lighting.hasShadows
    const updatingShadows = sunShadow.needsUpdate || lampShadow.needsUpdate
    r.shadowMap.needsUpdate = updatingShadows

    captureSunResponse.value = false
    liveSunRain.value = this.graphics.rainShadowFilter === 'off' ? 0 : this.rain

    r.setClearColor(this.bgColor, 1)
    this.scene.background = this.bgColor
    r.render(this.scene, this.camera)
    if (updatingShadows && T.REVISION === '180') {
      r.info.render.frame++
    }
    this.atmosphere.draw(r, day.twilight, this.night, this.rain)
    canvasPresented('scene', r.getContext())
    return true
  }

  releaseBackgroundResources(): void {
    if (this.disposed || this.contextLost || this.host?.contextLost || this.renderer.getContext().isContextLost()) return
    if (!this.sunLight.shadow.map && !this.lighting.light.shadow.map) return
    this.disposeShadowMaps()
    this.shadowDirty = true
    this.dirty = true
  }

  dispose(): void {
    if (this.disposed) return
    this.disposed = true

    this.unsubscribeHost?.()
    this.unsubscribeHost = null
    this.unsubscribeGraphics?.()
    this.unsubscribeGraphics = null
    this.surfaceDraft = null
    this.houseTest = null

    // Lets go of the robot, the owner and the counter, so it goes first.
    if (this.meal) {
      this.meal.dispose()
      this.meal = null
    }
    this.robotTalk.cancel()
    if (this.visit) {
      this.visit.dispose()
      this.visit = null
    }
    if (this.robot) {
      this.robot.dispose()
      this.robot = null
    }
    if (this.owner) {
      this.owner.dispose()
      this.owner = null
    }
    this.layoutEditMode = false
    this.welcomePhase = 'none'
    this.welcomeTimer = 0
    this.welcomeBubbleState = null
    this.socialPhase = 'none'
    this.socialTimer = 0
    this.doorActorsScratch.length = 0
    this.doorTracker.reset()
    this.doorAngles.clear()
    this.doorShadowAngles.clear()

    if (this.grounds) {
      this.grounds.root.removeFromParent()
      this.grounds.dispose()
      this.grounds = null
    }
    if (this.shell) {
      this.shell.root.removeFromParent()
      this.shell.dispose()
      this.shell = null
    }
    this.houseMaterials.dispose()

    for (const entry of this.placedEntries.values()) {
      entry.contactShadow?.removeFromParent()
      entry.model.root.removeFromParent()
      entry.model.dispose()
    }
    this.placedEntries.clear()
    this.contactShadowGroup.clear()
    this.contactShadowGroup.removeFromParent()
    this.contactShadowGeo.dispose()
    this.contactShadowMat.dispose()
    this.contactShadowTex.dispose()

    this.disposePreviewModel()
    this.disposePreviewPad()
    this.disposeSurfaceHighlight()
    this.disposeDoorHighlight()

    if (this.gridMesh) {
      this.gridMesh.removeFromParent()
      this.gridMesh = null
    }
    this.gridGeo?.dispose()
    this.gridGeo = null
    this.gridMat?.dispose()
    this.gridMat = null

    if (this.doorClearanceOverlay) {
      this.doorClearanceOverlay.group.removeFromParent()
      for (const geo of this.doorClearanceOverlay.geometries) geo.dispose()
      for (const mat of this.doorClearanceOverlay.materials) mat.dispose()
      this.doorClearanceOverlay = null
    }

    if (this.rainMesh) {
      this.rainMesh.removeFromParent()
      this.rainMesh = null
    }
    this.rainGeo?.dispose()
    this.rainGeo = null
    this.rainMat?.dispose()
    this.rainMat = null
    this.rainDrops = []
    this.rainPositions = null

    if (this.fireflyMesh) {
      this.fireflyMesh.removeFromParent()
      this.fireflyMesh = null
    }
    this.fireflyGeo?.dispose()
    this.fireflyGeo = null
    this.fireflyMat?.dispose()
    this.fireflyMat = null

    this.plantMaterials.dispose()
    for (const material of this.ghostMaterials) material.dispose()
    for (const material of this.roomLitCopies.values()) material.dispose()
    this.roomLitCopies.clear()
    this.shadeMaterial.dispose()
    this.pictureMaterial.dispose()
    this.trayFadeMaterial.dispose()
    this.interiorFurnitureMat.dispose()
    this.atmosphere.dispose()

    if (this.probe) {
      this.probe.dispose()
      this.probe = null
    }
    this.scene.environment = null
    this.disposeShadowMaps()
    this.lighting.dispose()
    this.scene.clear()
  }

  // ── Internal helpers ────────────────────────────────────────────────────────

  // All shadow maps at once.
  private get shadowDirty(): boolean {
    return this.sunShadowDirty || this.lampShadowDirty
  }

  private set shadowDirty(dirty: boolean) {
    this.sunShadowDirty = dirty
    this.lampShadowDirty = dirty
  }

  private defaultViewQuarter(): 0 | 1 | 2 | 3 {
    return ((((4 - this.houseTurn) % 4) + 4) % 4) as 0 | 1 | 2 | 3
  }

  private effectiveInterior(): HouseInterior {
    if (!this.surfaceDraft) return this.interior
    return {
      ...this.interior,
      rooms: this.surfaceDraft.rooms ?? this.interior.rooms,
      doors: this.surfaceDraft.doors ?? this.interior.doors,
    }
  }

  private refreshEnvironment(): void {
    this.probe?.dispose()
    this.probe = null
    this.scene.environment = null
    if (this.contextLost || this.renderer.getContext().isContextLost()) return
    this.probe = skylight(this.renderer)
    this.scene.environment = this.probe.texture
    this.compilePrograms()
  }

  // Start compiling the furniture body, potted plant, ghost, lamp shade, water and television shaders
  // before any such piece is placed, then those of everything in the scene, hidden objects included.
  // The program key covers the lights, environment and renderer state, so match frame() exactly.
  private compilePrograms(): void {
    if (this.contextLost || this.renderer.getContext().isContextLost()) return
    const r = this.renderer
    const proxies = new T.Group()
    const kit = new Kit()
    kit.box(0, 0, 0, 1, 1, 1, 0xffffff)
    const materials = [
      this.interiorFurnitureMat,
      ...this.plantMaterials.all(),
      ...this.ghostMaterials,
      this.shadeMaterial,
      // Its ghost is transparent as well and shares the program.
      this.roomLitCopy(kitWaterMaterial()),
    ]
    for (const material of materials) {
      const part = kit.build(false)
      for (const mesh of part.children) (mesh as T.InstancedMesh).material = material
      proxies.add(part)
    }
    // Robot particles are single meshes. A gender change disposes all their materials at once, so let
    // the wall surface, which has the same shader, hold the program without instancing.
    proxies.add(new T.Mesh(this.contactShadowGeo, this.houseMaterials.surface))
    // The glow of a television and the soft shadows of moving parts share the program of the contact shadows.
    proxies.add(new T.Mesh(this.contactShadowGeo, this.pictureMaterial))
    proxies.add(new T.Mesh(this.contactShadowGeo, this.contactShadowMat))

    const target = r.getRenderTarget()
    const cubeFace = r.getActiveCubeFace()
    const mipmapLevel = r.getActiveMipmapLevel()
    const { toneMapping, toneMappingExposure } = r
    const { enabled, type } = r.shadowMap
    r.setRenderTarget(null)
    r.toneMapping = T.NoToneMapping
    r.toneMappingExposure = 1
    r.shadowMap.enabled = true
    // frame() applies a pending profile before it renders.
    r.shadowMap.type = graphicsProfile().shadowFilter === 'basic' ? T.BasicShadowMap : T.PCFShadowMap
    try {
      r.compile(proxies, this.camera, this.scene)
      r.compile(this.scene, this.camera)
      this.atmosphere.prepare(r)
    } finally {
      r.shadowMap.enabled = enabled
      r.shadowMap.type = type
      r.toneMapping = toneMapping
      r.toneMappingExposure = toneMappingExposure
      r.setRenderTarget(target, cubeFace, mipmapLevel)
      release(proxies)
    }
  }

  // Not compileAsync(): its promise never settles once a material is disposed.
  private async programsReady(): Promise<void> {
    while (!this.disposed && !this.contextLost && !this.renderer.getContext().isContextLost()) {
      // isReady() is missing from the Three type declarations.
      const programs = (this.renderer.info.programs ?? []) as unknown as { isReady(): boolean }[]
      if (programs.every((program) => program.isReady())) return
      await yieldFrame()
    }
  }

  private fitBuffer(): void {
    const dpr = Math.min(
      globalThis.devicePixelRatio || 1,
      2,
      Math.sqrt(this.graphics.pixels / Math.max(1, this.w * this.h)),
    )
    this.renderer.setPixelRatio(1)
    this.renderer.setSize(Math.max(1, Math.round(this.w * dpr)), Math.max(1, Math.round(this.h * dpr)), false)
  }

  private disposeShadowMaps(): void {
    if (this.sunLight.shadow.map) {
      this.sunLight.shadow.map.dispose()
      this.sunLight.shadow.map = null
    }
    this.lighting.releaseShadowMap()
  }

  private applyShadowResolution(): void {
    const maxTex = this.renderer.capabilities.maxTextureSize
    const res = Math.min(this.graphics.shadowSize, maxTex)
    const sh = this.sunLight.shadow
    if (sh.mapSize.x !== res || sh.mapSize.y !== res) {
      sh.map?.dispose()
      sh.map = null
      sh.mapSize.set(res, res)
      this.sunShadowDirty = true
    }
    // The atlas can grow to 3 by 3 tiles.
    const tile = Math.min(this.graphics.interiorLampShadowSize, Math.floor(maxTex / 3))
    if (this.lighting.setShadowTileSize(tile)) this.lampShadowDirty = true
  }

  private applyDetailLevel(): void {
    const low = this.graphics.interiorLowDetail
    detailLevel(this.furnitureGroup, low)
    if (this.shell) {
      for (const child of this.shell.root.children) {
        if (child.name === 'house-shadow-enclosure' || child.name === 'house-door-hitboxes') continue
        detailLevel(child, low)
      }
    }
    if (this.grounds) {
      for (const child of this.grounds.root.children) detailLevel(child, low)
    }
  }

  private applyParticleQuality(): void {
    if (this.rainGeo) {
      this.activeRainCount = clamp(
        Math.round(this.graphics.interiorRainDrops),
        0,
        this.rainDrops.length,
      )
      this.rainGeo.setDrawRange(0, this.activeRainCount * 2)
    }
    if (this.fireflyGeo && this.fireflyMaxCount > 0) {
      this.fireflyGeo.instanceCount = clamp(
        Math.max(8, Math.round(this.fireflyMaxCount * this.graphics.interiorFireflyRatio)),
        0,
        this.fireflyMaxCount,
      )
    }
  }

  private applyGraphics(): void {
    this.graphicsPending = false
    const before = this.graphics
    const next = graphicsProfile()
    this.graphics = next

    let changed = false
    if (next.pixels !== before.pixels) {
      this.fitBuffer()
      changed = true
    }
    if (
      next.shadowSize !== before.shadowSize ||
      next.interiorLampShadowSize !== before.interiorLampShadowSize
    ) {
      this.applyShadowResolution()
      changed = true
    }
    if (next.interiorLampShadows !== before.interiorLampShadows) {
      this.lampsDirty = true
      changed = true
    }
    if (next.interiorLowDetail !== before.interiorLowDetail) {
      this.applyDetailLevel()
      changed = true
    }
    if (
      next.interiorRainDrops !== before.interiorRainDrops ||
      next.interiorFireflyRatio !== before.interiorFireflyRatio
    ) {
      this.applyParticleQuality()
      changed = true
    }
    if (
      next.shadowFilter !== before.shadowFilter ||
      next.rainShadowFilter !== before.rainShadowFilter
    ) {
      changed = true
    }

    this.dirty = true
    if (changed) {
      this.shadowDirty = true
    }
  }

  private updateCamera(): void {
    const { w, h, camera: c } = this
    if (w <= 0 || h <= 0) return

    const spanSum = this.layout.width + this.layout.depth
    const fitW = spanSum * 1.28 + 2.2
    const fitH = spanSum * 1.28 * Math.sin(CAMERA_ELEVATION) + 6.2
    this.scale = Math.min(w / fitW, h / fitH) * this.zoom

    const halfW = w / this.scale / 2
    const halfH = h / this.scale / 2
    c.left = -halfW
    c.right = halfW
    c.top = halfH
    c.bottom = -halfH

    const cs = Math.cos(this.angle)
    const sn = Math.sin(this.angle)
    const wxLim = this.layout.width * 0.68 + 1.0
    const wzLim = this.layout.depth * 0.68 + 1.0
    const limitU = wxLim * Math.abs(cs) + wzLim * Math.abs(sn)
    const limitV = wxLim * Math.abs(sn) + wzLim * Math.abs(cs)
    const u = clamp(this.cx * cs - this.cz * sn, -limitU, limitU)
    const v = clamp(this.cx * sn + this.cz * cs, -limitV, limitV)
    this.cx = u * cs + v * sn
    this.cz = -u * sn + v * cs

    const arm = CAMERA_DISTANCE * Math.cos(CAMERA_ELEVATION)
    c.position.set(
      this.cx + arm * Math.sin(this.angle),
      TARGET_Y + CAMERA_DISTANCE * Math.sin(CAMERA_ELEVATION),
      this.cz + arm * Math.cos(this.angle),
    )
    c.lookAt(this.cx, TARGET_Y, this.cz)
    c.updateProjectionMatrix()
    c.updateMatrixWorld()
    this.dirty = true
  }

  private unprojectFloor(sx: number, sy: number): T.Vector3 | null {
    if (this.w <= 0 || this.h <= 0) return null
    this.ndc.set((2 * sx) / this.w - 1, 1 - (2 * sy) / this.h)
    this.raycaster.setFromCamera(this.ndc, this.camera)
    return this.raycaster.ray.intersectPlane(FLOOR_PLANE, new T.Vector3())
  }

  // Builds the shell once. Afterwards only the bricks of changed styles are replaced.
  private applySurfaces(): void {
    // The courtyard does not depend on the decoration. Build it once.
    if (!this.grounds) {
      this.grounds = buildHouseGrounds(this.layout, this.houseMaterials)
      this.grounds.setGardenNight(this.night)
      this.scene.add(this.grounds.root)
    }
    const interior = this.effectiveInterior()
    if (this.shell) {
      this.shell.setInterior(interior)
    } else {
      this.shell = buildHouseShell(this.layout, interior, this.houseMaterials)
      this.scene.add(this.shell.root)
    }
    this.applyDetailLevel()
    this.applyCutaway()
    this.shadowDirty = true
  }

  private isExteriorHidden(side: ExteriorWallSide): boolean {
    return HIDDEN_EXTERIOR_BY_QUARTER[this._viewQuarter].includes(side)
  }

  private updateAnimatedDoors(doorTargets: Map<string, number>, dt: number, now: number): void {
    if (!this.shell) return
    const allKeys = new Set<string>(doorTargets.keys())
    for (const key of this.doorAngles.keys()) {
      allKeys.add(key)
    }
    if (allKeys.size === 0) return

    let visibleDoorNeedsShadow = false
    for (const key of allKeys) {
      const target = doorTargets.get(key) ?? 0
      const current = this.doorAngles.get(key) ?? 0
      let next: number
      if (Math.abs(target - current) < 0.002) {
        next = Math.abs(target) < 0.002 ? 0 : target
      } else {
        const opening = Math.abs(target) > Math.abs(current)
        const rate = opening ? 11 : 7
        const k = Math.min(1, 1 - Math.exp(-dt * rate))
        next = current + (target - current) * k
        if (Math.abs(target - next) < 0.002) {
          next = Math.abs(target) < 0.002 ? 0 : target
        }
      }

      if (next !== current) {
        if (next === 0) {
          this.doorAngles.delete(key)
        } else {
          this.doorAngles.set(key, next)
        }
        this.shell.setDoorOpen(key, next)
      }

      const isVisible =
        key === entranceDoorKey ? !this.isExteriorHidden('south') : this._wallMode === 'full'
      if (isVisible) {
        const lastShadowAngle = this.doorShadowAngles.get(key) ?? 0
        if (Math.abs(next - lastShadowAngle) >= 0.08) {
          visibleDoorNeedsShadow = true
        }
      }
    }

    if (visibleDoorNeedsShadow && now - this.lastDoorShadowAt >= 100) {
      this.shadowDirty = true
      this.lastDoorShadowAt = now
      for (const key of allKeys) {
        const isVisible =
          key === entranceDoorKey ? !this.isExteriorHidden('south') : this._wallMode === 'full'
        if (!isVisible) continue
        const angle = this.doorAngles.get(key) ?? 0
        if (angle === 0) {
          this.doorShadowAngles.delete(key)
        } else {
          this.doorShadowAngles.set(key, angle)
        }
      }
    }
  }

  private roomLitCopy(source: T.MeshStandardMaterial): T.MeshStandardMaterial {
    let copy = this.roomLitCopies.get(source)
    if (!copy) {
      copy = cloneWithHooks(source)
      attachRoomLamps(copy, this.lighting)
      this.roomLitCopies.set(source, copy)
    }
    return copy
  }

  // Give a new model the materials that read the room lamps. Call before it is first compiled.
  private dressFurniture(model: FurnitureInstance, id: string): void {
    const shade = model.lampMesh?.material as T.MeshStandardMaterial | undefined
    if (shade) attachRoomLamps(shade, this.lighting)
    const body = this.plantMaterials.forId(id)
    model.root.traverse((node) => {
      if (!(node instanceof T.InstancedMesh) || node.material === shade) return
      const source = node.material as T.MeshStandardMaterial
      node.material = node.userData.water || source.vertexColors ? this.roomLitCopy(source) : body
    })
  }

  private mountPlacedFurniture(placed: PlacedFurniture): void {
    if (!Object.hasOwn(furnitureById, placed.id)) return
    const def = furnitureById[placed.id]
    const pct = placed.lightBrightness ?? 100
    const factor = clamp(pct / 100, 0, 2)
    const model = furnitureModel(placed.id, {
      placed: true,
      lampOn: this._lightsOn && factor > 0,
      lampColor: def.light?.color,
    })
    this.dressFurniture(model, placed.id)
    if (def.layer === 'ceiling') {
      model.root.traverse((node) => {
        if (!(node instanceof T.InstancedMesh)) return
        node.castShadow = false
        node.receiveShadow = true
      })
    }

    let contactShadow: T.Mesh | undefined
    let contactOffsetX = 0
    let contactOffsetZ = 0
    if (def.layer === 'solid') {
      const bounds = computeContactShadowBounds(model, def)
      contactOffsetX = bounds.offsetX
      contactOffsetZ = bounds.offsetZ
      contactShadow = new T.Mesh(this.contactShadowGeo, this.contactShadowMat)
      contactShadow.scale.set(bounds.width + 0.34, 1, bounds.depth + 0.34)
      contactShadow.renderOrder = 2
      contactShadow.castShadow = false
      contactShadow.receiveShadow = false
      contactShadow.raycast = () => {}
      this.contactShadowGroup.add(contactShadow)
    }

    detailLevel(model.root, this.graphics.interiorLowDetail)
    model.root.userData.furnitureUid = placed.uid
    const entry: PlacedEntry = {
      placed,
      def,
      model,
      contactShadow,
      contactOffsetX,
      contactOffsetZ,
    }
    this.positionPlacedEntry(entry)
    this.applyEntryLightAppearance(entry)
    this.placedEntries.set(placed.uid, entry)
    this.furnitureGroup.add(model.root)
  }

  private positionPlacedEntry(entry: PlacedEntry): void {
    const { placed, def, model } = entry
    const span = furnitureSpan(def, placed.turn)
    const { wx, wz } = furnitureWorldCenter(this.layout, placed.x, placed.z, span)
    const rotY = placed.turn * HALF_PI
    model.root.position.set(wx, 0, wz)
    model.root.rotation.set(0, rotY, 0)
    if (entry.contactShadow) {
      const cs = Math.cos(rotY)
      const sn = Math.sin(rotY)
      const ox = entry.contactOffsetX * cs + entry.contactOffsetZ * sn
      const oz = -entry.contactOffsetX * sn + entry.contactOffsetZ * cs
      entry.contactShadow.position.set(wx + ox, 0.012, wz + oz)
      entry.contactShadow.rotation.set(0, rotY, 0)
    }
  }

  private applyCutaway(): void {
    const hiddenSides = HIDDEN_EXTERIOR_BY_QUARTER[this._viewQuarter]
    this.shell?.setCutaway(hiddenSides, this._wallMode)

    const hiddenSet = new Set<ExteriorWallSide>(hiddenSides)
    const movingUid = this.editPreview?.moveUid ?? null
    const editingGroundOrWall = Boolean(
      this.editPreview && furnitureById[this.editPreview.furnitureId]?.layer !== 'ceiling',
    )

    for (const entry of this.placedEntries.values()) {
      const { placed, def, model } = entry
      if (movingUid !== null && placed.uid === movingUid) {
        model.root.visible = false
      } else if (def.layer === 'ceiling') {
        model.root.visible = !editingGroundOrWall
      } else if (def.layer === 'wall') {
        const span = furnitureSpan(def, placed.turn)
        const wallSide = backedExteriorWall(this.layout, placed.x, placed.z, span, placed.turn)
        model.root.visible = wallSide === null || !hiddenSet.has(wallSide)
      } else {
        model.root.visible = true
      }
      if (entry.contactShadow) {
        entry.contactShadow.visible = model.root.visible
      }
    }
  }

  private applyEntryLightAppearance(entry: PlacedEntry): void {
    const spec = entry.def.light
    if (!spec) {
      entry.model.setLampPower(0)
      return
    }
    const pct = entry.placed.lightBrightness ?? 100
    const factor = clamp(pct / 100, 0, 2)
    entry.model.setLampColor(entry.placed.lightColor)
    entry.model.setLampPower(lampShadePower(this._lightsOn, factor))
  }

  private updateLighting(day: ReturnType<typeof estateDayAt>): void {
    const n = this.night
    this.grounds?.setGardenNight(n)
    this.plantMaterials.setNight(this._lightsOn ? n : 0)
    const r = this.rain
    const strength = clamp(day.strength, 0, 1)
    const sunlit = strength * (1 - n)
    const sunActive = sunlit > 0.0005
    const evening = day.twilight.sunset + day.twilight.dusk

    // Rotate world solar direction by -houseTurn * PI/2 into house local frame when sun is active.
    if (sunActive) {
      const dayRay = renderSunDirection(day.direction)
      this.sunVec.set(dayRay[0], dayRay[1], dayRay[2]).normalize().applyAxisAngle(UP_AXIS, -this.houseTurn * HALF_PI)
      if (!this.sunActive || this.lastSunDir.lengthSq() === 0 || this.sunVec.angleTo(this.lastSunDir) > 0.006) {
        this.lastSunDir.copy(this.sunVec)
        this.sunLight.position.copy(this.sunVec).multiplyScalar(56)
        this.sunLight.target.position.set(0, 0, 0)
        this.sunShadowDirty = true
      }
    }
    this.sunActive = sunActive
    this.sunLight.shadow.intensity = sunActive ? 1 : 0

    // Shared harbor natural lighting (sun, sky hemisphere, cool rim & environment intensity).
    const { goldenHour } = applyNaturalLighting(
      {
        sunLight: this.sunLight,
        hemiLight: this.hemiLight,
        rimLight: this.rimLight,
        scene: this.scene,
      },
      {
        day,
        sunY: this.sunVec.y,
        sunStrength: sunActive ? sunlit : 0,
        night: n,
        rain: r,
        evening,
      },
    )

    const twilightGlow = clamp(
      Math.max(
        day.twilight.sunrise + day.twilight.sunset + (day.twilight.dawn + day.twilight.dusk) * 0.65,
        goldenHour,
      ),
      0,
      1,
    )

    // Exterior window bounce daylight/moonlight. The lamps do not depend on the clock or weather.
    this.updateWindowLights(day, sunlit, twilightGlow)

    // Soften contact shadow in dark unlit rooms at night; keep crisp ~0.34 in daylight or lit rooms.
    const contactFactor = this.totalActiveLampCount > 0 ? 1 : (1 - n) * (1 - 0.18 * r)
    const indoorShadowOpacity = 0.18 + 0.16 * contactFactor
    this.contactShadowMat.opacity = indoorShadowOpacity
    const outdoorShadowOpacity = 0.14 + 0.2 * (1 - n) * (1 - 0.25 * r)
    this.robot?.setShadowOpacity(indoorShadowOpacity, outdoorShadowOpacity)
    this.owner?.setShadowOpacity(indoorShadowOpacity, outdoorShadowOpacity)
    this.visit?.guest?.setShadowOpacity(indoorShadowOpacity, outdoorShadowOpacity)
    this.indoorShadowOpacity = indoorShadowOpacity
    this.outdoorShadowOpacity = outdoorShadowOpacity

    // Scene clear background color
    this.bgColor
      .copy(COL_BG_DAY)
      .lerp(COL_BG_GOLDEN, twilightGlow * 0.68 * (1 - n))
      .lerp(COL_BG_RAIN, r * 0.72 * (1 - n))
      .lerp(COL_BG_NIGHT, n)

    // Window pane tint & emissive sky glow
    this.tmpColorA
      .copy(COL_WIN_DAY)
      .lerp(COL_WIN_GOLDEN, twilightGlow * 0.78)
      .lerp(COL_WIN_RAIN, r * 0.72 * (1 - n))
      .lerp(COL_WIN_NIGHT, n)
    this.tmpColorB
      .copy(COL_WIN_DAY_EMI)
      .lerp(COL_WIN_GOLDEN_EMI, twilightGlow * 0.8)
      .lerp(COL_WIN_RAIN_EMI, r * 0.72 * (1 - n))
      .lerp(COL_WIN_NIGHT_EMI, n)
    const winIntensity = 0.28 + 0.16 * twilightGlow - 0.06 * r + 0.08 * n
    this.houseMaterials.setWindowTint(this.tmpColorA.getHex(), this.tmpColorB.getHex(), winIntensity)
  }

  private updateRain(dt: number): void {
    if (!this.rainMesh || !this.rainGeo || !this.rainMat || !this.rainPositions) return
    const count = this.activeRainCount
    const active = this.rain > 0.01 && count > 0
    this.rainMesh.visible = active
    if (!active) return

    this.tmpColorA.copy(COL_RAIN_DAY).lerp(COL_RAIN_NIGHT, this.night)
    this.rainMat.color.copy(this.tmpColorA)
    this.rainMat.opacity = this.rain * (0.44 - 0.12 * this.night)

    const pos = this.rainPositions
    const drops = this.rainDrops
    const windX = 0.22
    const windZ = 0.12

    for (let i = 0; i < count; i++) {
      const d = drops[i]
      d.y -= d.speed * dt
      if (d.y < -0.5) {
        d.y = 12.2 + ((d.y + 0.5) % 2 + 2) % 2
      }
      const base = i * 6
      pos[base] = d.x
      pos[base + 1] = d.y
      pos[base + 2] = d.z
      pos[base + 3] = d.x + windX * d.length
      pos[base + 4] = d.y + d.length
      pos[base + 5] = d.z + windZ * d.length
    }
    const attr = this.rainGeo.getAttribute('position') as T.BufferAttribute
    attr.needsUpdate = true
  }

  private updateWindowLights(
    _day: ReturnType<typeof estateDayAt>,
    sunlit: number,
    goldenHour: number,
  ): void {
    const n = this.night
    const r = this.rain
    const dirWeight = T.MathUtils.smoothstep(sunlit, 0, 0.15)
    const sunElev = dirWeight > 0 ? clamp(this.sunVec.y, 0, 1) * dirWeight : 0
    const dayVisibility = clamp(sunlit + goldenHour * 0.42, 0, 1)
    const rainFactorDay = 1 - 0.65 * r
    const rainFactorNight = 1 - 0.55 * r

    for (const slot of this.windowLights) {
      if (!slot.hasWindows) {
        slot.light.intensity = 0
        continue
      }
      const dotSun = dirWeight > 0 ? slot.normalX * this.sunVec.x + slot.normalZ * this.sunVec.z : 0
      const facing = 0.45 + 0.55 * Math.max(0, dotSun) * dirWeight
      const spanScale = clamp(0.7 + slot.totalSpan * 0.075, 0.75, 1.25)

      const dayIntensity =
        1.95 *
        spanScale *
        (0.32 + 0.68 * dayVisibility) *
        (0.55 + 0.45 * sunElev) *
        rainFactorDay *
        facing
      const nightIntensity =
        0.2 *
        rainFactorNight *
        clamp(0.85 + slot.totalSpan * 0.03, 0.85, 1.1)

      slot.light.intensity = dayIntensity * (1 - n) + nightIntensity * n
      slot.light.color
        .copy(COL_WIN_LIGHT_DAY)
        .lerp(COL_WIN_LIGHT_GOLDEN, goldenHour * 0.82)
        .lerp(COL_WIN_LIGHT_RAIN, r * 0.72 * (1 - n))
        .lerp(COL_WIN_LIGHT_NIGHT, n)
    }
  }

  // Set lampsDirty after any change to the placed furniture, preview, light switch or lamp shadow setting.
  private updateLampLights(): void {
    this.lampsDirty = false
    const candidates: LampCandidate[] = []
    const movingUid = this.editPreview?.moveUid ?? null

    for (const entry of this.placedEntries.values()) {
      this.applyEntryLightAppearance(entry)
      if (!this._lightsOn) continue
      // Decouple light emission from cutaway / anti-occlusion mesh hiding in applyCutaway();
      // only skip the original lamp currently being moved (its preview lamp emits instead).
      if (movingUid !== null && entry.placed.uid === movingUid) continue
      const spec = entry.def.light
      if (!spec) continue
      const pct = entry.placed.lightBrightness ?? 100
      const factor = clamp(pct / 100, 0, 2)
      if (factor <= 0) continue
      let wx = entry.model.root.position.x
      let wz = entry.model.root.position.z
      if (entry.def.layer === 'wall') {
        const rotY = entry.placed.turn * HALF_PI
        wx += Math.sin(rotY) * 0.35
        wz += Math.cos(rotY) * 0.35
      }
      const isCeiling = entry.def.layer === 'ceiling'
      candidates.push({
        roomIndex: roomIndexAt(this.layout, entry.placed.x, entry.placed.z),
        uid: entry.placed.uid,
        wx,
        wy: spec.y,
        wz,
        color: entry.placed.lightColor ?? spec.color,
        baseIntensity: spec.intensity,
        intensity: spec.intensity * factor,
        factor,
        distance: spec.distance,
        decay: isCeiling ? CEILING_LAMP_DECAY : ACCENT_LAMP_DECAY,
        isCeiling,
        priority: spec.priority,
      })
    }

    // Live WYSIWYG preview lamp lighting, including when global lights are turned off.
    if (this.editPreview && Object.hasOwn(furnitureById, this.editPreview.furnitureId)) {
      const def = furnitureById[this.editPreview.furnitureId]
      const spec = def.light
      if (spec) {
        const pct = this.editPreview.lightBrightness ?? 100
        const factor = clamp(pct / 100, 0, 2)
        if (this.previewModel) {
          this.previewModel.setLampColor(this.editPreview.lightColor)
          this.previewModel.setLampPower(lampShadePower(factor > 0, factor))
        }
        if (factor > 0) {
          const span = furnitureSpan(def, this.editPreview.turn)
          let { wx, wz } = furnitureWorldCenter(this.layout, this.editPreview.x, this.editPreview.z, span)
          if (def.layer === 'wall') {
            const rotY = this.editPreview.turn * HALF_PI
            wx += Math.sin(rotY) * 0.35
            wz += Math.cos(rotY) * 0.35
          }
          const isCeiling = def.layer === 'ceiling'
          candidates.push({
            roomIndex: roomIndexAt(this.layout, this.editPreview.x, this.editPreview.z),
            // Rank exactly as after confirming: a moved lamp keeps its uid, a new one gets the highest.
            uid: movingUid ?? Number.MAX_SAFE_INTEGER,
            wx,
            wy: spec.y,
            wz,
            color: this.editPreview.lightColor ?? spec.color,
            baseIntensity: spec.intensity,
            intensity: spec.intensity * factor,
            factor,
            distance: spec.distance,
            decay: isCeiling ? CEILING_LAMP_DECAY : ACCENT_LAMP_DECAY,
            isCeiling,
            priority: spec.priority,
          })
        }
      } else if (this.previewModel) {
        this.previewModel.setLampPower(0)
      }
    }

    this.totalActiveLampCount = candidates.length
    const rooms = allocateLamps(candidates, {
      roomCount: this.layout.rooms.length,
      shadows: this.graphics.interiorLampShadows,
    })
    // Every room is set, including rooms without a lamp.
    rooms.forEach(({ main, shadowed, baked }, roomIndex) => {
      const bounce = { r: 0, g: 0, b: 0 }
      const toLight = (c: LampCandidate, casts: boolean): RoomLampLight => {
        const color = this.tmpColorA.setHex(c.color)
        // The shadow-casting lamp keeps a slightly weaker bounce for crisp floor shadows.
        const bounced = ceilingBounce(c) * (casts ? 0.85 : 1)
        bounce.r += color.r * bounced
        bounce.g += color.g * bounced
        bounce.b += color.b * bounced
        const intensity = c.intensity * (casts ? 1.12 : 1)
        return {
          x: c.wx,
          y: casts ? Math.min(c.wy, 3.65) : c.wy,
          z: c.wz,
          distance: casts ? Math.max(c.distance, 12) : c.distance,
          r: color.r * intensity,
          g: color.g * intensity,
          b: color.b * intensity,
          decay: c.decay,
        }
      }
      this.lighting.setRoom(roomIndex, {
        main: main && toLight(main, shadowed),
        shadowed,
        baked: baked.map((c) => toLight(c, false)),
        bounce,
      })
    })
    if (this.lighting.commit()) this.lampShadowDirty = true
  }

  private updateFireflies(timeSec: number): void {
    if (!this.fireflyMesh || !this.fireflyMat) {
      this.lastFirefliesVisible = false
      return
    }
    const strength =
      T.MathUtils.smoothstep(this.night, 0.18, 0.72) *
      (1 - T.MathUtils.smoothstep(this.rain, 0.02, 0.25))
    const active = strength > 0.005
    this.fireflyMesh.visible = active
    this.lastFirefliesVisible = active && strength > 0.05
    if (!active) {
      this.fireflyMat.uniforms.uStrength.value = 0
      return
    }
    this.fireflyMat.uniforms.uTime.value = timeSec
    this.fireflyMat.uniforms.uStrength.value = strength
  }

  private updateGridVisibility(): void {
    if (this.gridMesh) {
      this.gridMesh.visible =
        this.gridRequested || this.editPreview !== null || typeof this.surfaceHighlight === 'string'
    }
    if (this.doorClearanceOverlay) {
      this.doorClearanceOverlay.group.visible =
        this.editPreview !== null &&
        Object.hasOwn(furnitureById, this.editPreview.furnitureId) &&
        furnitureById[this.editPreview.furnitureId].layer === 'solid'
    }
  }

  private rebuildSurfaceHighlight(): void {
    this.disposeSurfaceHighlight()
    const highlight = this.surfaceHighlight
    if (!highlight) return

    const listed = typeof highlight !== 'string'
    const targetRooms: RoomDef[] =
      highlight === 'all'
        ? [...this.layout.rooms]
        : this.layout.rooms.filter((r) => listed ? highlight.includes(r.id) : r.id === highlight)
    if (targetRooms.length === 0) return

    this.highlightFillMat = new T.MeshBasicMaterial({
      color: 0xfbbf24,
      transparent: true,
      // A talk dims the scene, so its rooms need a stronger fill.
      opacity: listed ? 0.36 : 0.16,
      depthWrite: false,
      side: T.DoubleSide,
    })
    this.highlightBorderMat = new T.MeshBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.88,
      depthWrite: false,
      side: T.DoubleSide,
    })

    const W = this.layout.width
    const D = this.layout.depth
    const borderT = 0.14
    const edgeInset = cellSize / 2 - borderT / 2
    const hEdgeGeo = new T.PlaneGeometry(cellSize, borderT)
    const vEdgeGeo = new T.PlaneGeometry(borderT, cellSize)
    this.highlightGeos.push(hEdgeGeo, vEdgeGeo)

    for (const room of targetRooms) {
      for (const rect of roomRects(room)) {
        const rw = rect.w * cellSize
        const rd = rect.d * cellSize
        const rcx = (rect.x + rect.w / 2) * cellSize - W
        const rcz = (rect.z + rect.d / 2) * cellSize - D

        const fillGeo = new T.PlaneGeometry(rw, rd)
        this.highlightGeos.push(fillGeo)
        const fill = new T.Mesh(fillGeo, this.highlightFillMat)
        fill.rotation.x = -HALF_PI
        fill.position.set(rcx, 0.025, rcz)
        fill.renderOrder = 7
        this.highlightGroup.add(fill)

        for (let dz = 0; dz < rect.d; dz++) {
          const cz = rect.z + dz
          const wz = (cz + 0.5) * cellSize - D
          for (let dx = 0; dx < rect.w; dx++) {
            const cx = rect.x + dx
            const wx = (cx + 0.5) * cellSize - W
            if (!roomContainsCell(room, cx, cz - 1)) {
              const bar = new T.Mesh(hEdgeGeo, this.highlightBorderMat)
              bar.rotation.x = -HALF_PI
              bar.position.set(wx, 0.031, wz - edgeInset)
              bar.renderOrder = 8
              this.highlightGroup.add(bar)
            }
            if (!roomContainsCell(room, cx, cz + 1)) {
              const bar = new T.Mesh(hEdgeGeo, this.highlightBorderMat)
              bar.rotation.x = -HALF_PI
              bar.position.set(wx, 0.031, wz + edgeInset)
              bar.renderOrder = 8
              this.highlightGroup.add(bar)
            }
            if (!roomContainsCell(room, cx - 1, cz)) {
              const bar = new T.Mesh(vEdgeGeo, this.highlightBorderMat)
              bar.rotation.x = -HALF_PI
              bar.position.set(wx - edgeInset, 0.031, wz)
              bar.renderOrder = 8
              this.highlightGroup.add(bar)
            }
            if (!roomContainsCell(room, cx + 1, cz)) {
              const bar = new T.Mesh(vEdgeGeo, this.highlightBorderMat)
              bar.rotation.x = -HALF_PI
              bar.position.set(wx + edgeInset, 0.031, wz)
              bar.renderOrder = 8
              this.highlightGroup.add(bar)
            }
          }
        }
      }
    }
  }

  private disposeSurfaceHighlight(): void {
    this.highlightGroup.clear()
    for (const geo of this.highlightGeos) geo.dispose()
    this.highlightGeos = []
    this.highlightFillMat?.dispose()
    this.highlightFillMat = null
    this.highlightBorderMat?.dispose()
    this.highlightBorderMat = null
  }

  private rebuildDoorHighlight(): void {
    this.disposeDoorHighlight()
    if (!this.doorHighlight) return

    const highlightAll = this.doorHighlight === 'all'
    this.doorHighlightFocusFillMat = new T.MeshBasicMaterial({
      color: highlightAll ? 0xfbbf24 : 0xfde047,
      transparent: true,
      opacity: highlightAll ? 0.24 : 0.32,
      depthWrite: false,
      side: T.DoubleSide,
    })
    this.doorHighlightFocusEdgeMat = new T.MeshBasicMaterial({
      color: highlightAll ? 0xf59e0b : 0x10b981,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      side: T.DoubleSide,
    })
    this.doorHighlightOtherFillMat = new T.MeshBasicMaterial({
      color: 0xfde68a,
      transparent: true,
      opacity: 0.11,
      depthWrite: false,
      side: T.DoubleSide,
    })
    this.doorHighlightOtherEdgeMat = new T.MeshBasicMaterial({
      color: 0xfbbf24,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
      side: T.DoubleSide,
    })

    const W = this.layout.width
    const D = this.layout.depth
    const borderT = 0.1
    const postW = 0.09
    const postH = this._wallMode === 'low' ? 0.62 : 1.7

    const addDoorFrame = (
      doorKey: string,
      axis: 'x' | 'z',
      uCenter: number,
      wallCenter: number,
      spanW: number,
      padD: number,
      frameH: number,
    ) => {
      const focused = highlightAll || this.doorHighlight === doorKey
      const fillMat = focused ? this.doorHighlightFocusFillMat! : this.doorHighlightOtherFillMat!
      const edgeMat = focused ? this.doorHighlightFocusEdgeMat! : this.doorHighlightOtherEdgeMat!
      const orderBase = focused ? 10 : 8

      const rw = axis === 'x' ? spanW : padD
      const rd = axis === 'x' ? padD : spanW
      const cx = axis === 'x' ? uCenter : wallCenter
      const cz = axis === 'x' ? wallCenter : uCenter

      // Glowing floor pad
      const fillGeo = new T.PlaneGeometry(Math.max(0.2, rw - borderT), Math.max(0.2, rd - borderT))
      this.doorHighlightGeos.push(fillGeo)
      const fill = new T.Mesh(fillGeo, fillMat)
      fill.rotation.x = -HALF_PI
      fill.position.set(cx, 0.028, cz)
      fill.renderOrder = orderBase
      this.doorHighlightGroup.add(fill)

      // 4-side glowing floor border
      const hGeo = new T.PlaneGeometry(rw, borderT)
      const vGeo = new T.PlaneGeometry(borderT, Math.max(0.1, rd - borderT * 2))
      this.doorHighlightGeos.push(hGeo, vGeo)
      for (const sz of [-1, 1]) {
        const bar = new T.Mesh(hGeo, edgeMat)
        bar.rotation.x = -HALF_PI
        bar.position.set(cx, 0.034, cz + sz * (rd / 2 - borderT / 2))
        bar.renderOrder = orderBase + 1
        this.doorHighlightGroup.add(bar)
      }
      for (const sx of [-1, 1]) {
        const bar = new T.Mesh(vGeo, edgeMat)
        bar.rotation.x = -HALF_PI
        bar.position.set(cx + sx * (rw / 2 - borderT / 2), 0.034, cz)
        bar.renderOrder = orderBase + 1
        this.doorHighlightGroup.add(bar)
      }

      // Vertical doorway portal pillars & glowing top rail
      const pillarGeo = new T.BoxGeometry(postW, frameH, postW)
      const topBarGeo =
        axis === 'x'
          ? new T.BoxGeometry(spanW, 0.075, postW)
          : new T.BoxGeometry(postW, 0.075, spanW)
      this.doorHighlightGeos.push(pillarGeo, topBarGeo)

      for (const s of [-1, 1]) {
        const pu = uCenter + s * (spanW / 2 - postW / 2)
        const post = new T.Mesh(pillarGeo, edgeMat)
        post.position.set(
          axis === 'x' ? pu : wallCenter,
          frameH / 2 + 0.02,
          axis === 'x' ? wallCenter : pu,
        )
        post.renderOrder = orderBase + 2
        this.doorHighlightGroup.add(post)
      }
      const topBar = new T.Mesh(topBarGeo, edgeMat)
      topBar.position.set(cx, frameH + 0.02, cz)
      topBar.renderOrder = orderBase + 2
      this.doorHighlightGroup.add(topBar)
    }

    // Interior doors highlight only (exterior entrance door is fixed per villa kind)
    for (const d of this.layout.doors) {
      const key = doorKeyOf(d)
      const uCenter = d.axis === 'x' ? (d.x + 0.5) * cellSize - W : (d.z + 0.5) * cellSize - D
      const wallCenter = d.axis === 'x' ? d.z * cellSize - D : d.x * cellSize - W
      addDoorFrame(key, d.axis, uCenter, wallCenter, cellSize, 0.86, postH)
    }
  }

  private disposeDoorHighlight(): void {
    this.doorHighlightGroup.clear()
    for (const geo of this.doorHighlightGeos) geo.dispose()
    this.doorHighlightGeos = []
    this.doorHighlightFocusFillMat?.dispose()
    this.doorHighlightFocusFillMat = null
    this.doorHighlightFocusEdgeMat?.dispose()
    this.doorHighlightFocusEdgeMat = null
    this.doorHighlightOtherFillMat?.dispose()
    this.doorHighlightOtherFillMat = null
    this.doorHighlightOtherEdgeMat?.dispose()
    this.doorHighlightOtherEdgeMat = null
  }

  private applyEditPreview(): void {
    const preview = this.editPreview
    if (!preview || !Object.hasOwn(furnitureById, preview.furnitureId)) {
      this.disposePreviewModel()
      this.disposePreviewPad()
      return
    }

    const def = furnitureById[preview.furnitureId]
    const isCeiling = def.layer === 'ceiling'

    // Rebuild translucent ghost furniture model only when furnitureId changes.
    if (this.previewFurnitureId !== preview.furnitureId || !this.previewModel) {
      this.disposePreviewModel()
      const previewPct = preview.lightBrightness ?? 100
      const previewFactor = clamp(previewPct / 100, 0, 2)
      const model = furnitureModel(preview.furnitureId, {
        placed: true,
        lampOn: Boolean(def.light) && previewFactor > 0,
        lampColor: def.light?.color,
      })
      this.dressFurniture(model, preview.furnitureId)
      this.preparePreviewGhostMaterials(model.root, model.lampMesh?.material)
      this.previewModel = model
      this.previewFurnitureId = preview.furnitureId
      this.scene.add(model.root)
    }

    if (def.light) {
      const previewPct = preview.lightBrightness ?? 100
      const previewFactor = clamp(previewPct / 100, 0, 2)
      this.previewModel.setLampColor(preview.lightColor)
      this.previewModel.setLampPower(lampShadePower(previewFactor > 0, previewFactor))
    } else {
      this.previewModel.setLampPower(0)
    }

    // Rebuild footprint pad & front arrow (plus ceiling alignment beam when needed).
    const padKey = `${def.w}x${def.d}:${isCeiling ? 'c' : 'g'}`
    if (this.previewPadKey !== padKey || !this.previewPad) {
      this.disposePreviewPad()
      this.previewPad = buildFootprintIndicator(def.w, def.d, isCeiling)
      this.previewPadKey = padKey
      this.scene.add(this.previewPad.group)
    }

    // Position & rotate both preview model and footprint indicator.
    const span = furnitureSpan(def, preview.turn)
    const { wx, wz } = furnitureWorldCenter(this.layout, preview.x, preview.z, span)
    const rotY = preview.turn * HALF_PI

    this.previewModel.root.position.set(wx, isCeiling ? 0 : 0.16, wz)
    this.previewModel.root.rotation.set(0, rotY, 0)
    this.previewModel.root.visible = true

    this.previewPad.group.position.set(wx, 0, wz)
    this.previewPad.group.rotation.set(0, rotY, 0)
    this.previewPad.group.visible = true

    // Apply valid/invalid color tint
    this.tintPreviewState(preview.valid)
  }

  private preparePreviewGhostMaterials(
    root: T.Object3D,
    lampMaterial?: T.Material | T.Material[],
  ): void {
    const cloneCache = new Map<T.Material, T.Material>()
    const cloneMat = (source: T.Material): T.Material => {
      if (lampMaterial && source === lampMaterial) return source
      const existing = cloneCache.get(source)
      if (existing) return existing
      const cloned = ghostClone(source)
      const baseEmissive =
        'emissive' in cloned && cloned.emissive instanceof T.Color
          ? cloned.emissive.clone()
          : null
      const baseEmissiveIntensity =
        'emissiveIntensity' in cloned && typeof (cloned as T.MeshStandardMaterial).emissiveIntensity === 'number'
          ? (cloned as T.MeshStandardMaterial).emissiveIntensity
          : 0
      cloneCache.set(source, cloned)
      this.previewClonedMaterials.push({ mat: cloned, baseEmissive, baseEmissiveIntensity })
      return cloned
    }

    root.traverse((obj) => {
      if (obj instanceof T.Mesh) {
        obj.castShadow = false
        obj.receiveShadow = false
        obj.renderOrder = 6
        if (Array.isArray(obj.material)) {
          obj.material = obj.material.map(cloneMat)
        } else if (obj.material) {
          obj.material = cloneMat(obj.material)
        }
      }
    })
  }

  private tintPreviewState(valid: boolean): void {
    const tintHex = valid ? COL_PREVIEW_VALID_BORDER : COL_PREVIEW_INVALID_BORDER
    const tintIntensity = valid ? 0.16 : 0.36
    for (const entry of this.previewClonedMaterials) {
      const m = entry.mat as T.MeshStandardMaterial
      if (entry.baseEmissive && m.emissive instanceof T.Color) {
        m.emissive.copy(entry.baseEmissive).lerp(this.tmpColorA.setHex(tintHex), valid ? 0.45 : 0.75)
        m.emissiveIntensity = Math.max(entry.baseEmissiveIntensity, tintIntensity)
      }
    }
    if (this.previewPad) {
      this.previewPad.fillMat.color.setHex(valid ? COL_PREVIEW_VALID : COL_PREVIEW_INVALID)
      this.previewPad.fillMat.opacity = valid ? 0.3 : 0.36
      this.previewPad.borderMat.color.setHex(valid ? COL_PREVIEW_VALID_BORDER : COL_PREVIEW_INVALID_BORDER)
      this.previewPad.arrowMat.color.setHex(valid ? COL_PREVIEW_VALID_BORDER : COL_PREVIEW_INVALID_BORDER)
      if (this.previewPad.beamMat) {
        this.previewPad.beamMat.color.setHex(valid ? COL_PREVIEW_VALID : COL_PREVIEW_INVALID)
        this.previewPad.beamMat.opacity = valid ? 0.18 : 0.24
      }
    }
  }

  private disposePreviewModel(): void {
    if (this.previewModel) {
      this.previewModel.root.removeFromParent()
      this.previewModel.dispose()
      this.previewModel = null
    }
    for (const entry of this.previewClonedMaterials) {
      entry.mat.dispose()
    }
    this.previewClonedMaterials = []
    this.previewFurnitureId = null
  }

  private disposePreviewPad(): void {
    if (!this.previewPad) return
    this.previewPad.group.removeFromParent()
    for (const geo of this.previewPad.geometries) geo.dispose()
    this.previewPad.fillMat.dispose()
    this.previewPad.borderMat.dispose()
    this.previewPad.arrowMat.dispose()
    this.previewPad.arrowCoreMat.dispose()
    this.previewPad.beamMat?.dispose()
    this.previewPad = null
    this.previewPadKey = ''
  }

  private currentTimePeriod(): RobotTimePeriod {
    const sec = this.lastClockSecond
    const sunrise = this.lastClockSunrise
    const sunset = this.lastClockSunset
    const eveningStart = Math.max(10 * 3600 + 1800, sunset - 2700)
    if (sec >= sunrise - 1800 && sec < 10 * 3600) {
      return 'morning'
    }
    if (sec >= 10 * 3600 && sec < eveningStart) {
      return 'day'
    }
    if (sec >= eveningStart && sec < sunset + 2400) {
      return 'evening'
    }
    return 'night'
  }

  private furniturePlayFor(user: 0 | 1, uid: number): FurniturePlay | null {
    return this.furnitureShare.lease(user, this.placedEntries.get(uid)?.model.play ?? null)
  }

  private collectRobotPeers(): void {
    const peers = this.robotPeers
    peers.length = 0
    const guest = this.visit?.guest ?? null
    // Only in a standing chat does the robot come close to the owner without making way.
    const isClose =
      this.welcomePhase !== 'none' || this.socialPhase === 'approaching' || this.socialPhase === 'chatting'
    for (let i = 0; i < 2; i++) {
      const snap = (i === 0 ? this.owner : guest)?.getActorState()
      if (!snap?.active) continue
      const peer = this.robotPeerScratch[i]
      peer.active = true
      peer.wx = snap.wx
      peer.wz = snap.wz
      peer.moveDx = snap.moveDx
      peer.moveDz = snap.moveDz
      peer.zone = snap.zone
      peer.cell = snap.cell
      peer.pathAhead = snap.pathAhead
      peer.busyWithWelcomeOrSocial = i === 0 && isClose
      const occupied = peer.occupiedFurnitureUids
      occupied.length = 0
      for (const uid of snap.occupiedFurnitureUids) occupied.push(uid)
      const mealTable = i === 0 ? this.meal?.tableUid ?? null : null
      if (mealTable !== null) occupied.push(mealTable)
      peers.push(peer)
    }
  }

  // The robot and the other person, as seen by the owner or by the visitor.
  private collectOwnerPeers(
    peers: OwnerPeerContext[],
    [robotPeer, matePeer]: readonly [ActorPeer, ActorPeer],
    mate: HouseOwnerController | null,
  ): void {
    peers.length = 0
    const robotSnap = this.robot?.getActorState()
    if (robotSnap && !robotSnap.layoutHidden) {
      robotPeer.active = true
      robotPeer.wx = robotSnap.wx
      robotPeer.wz = robotSnap.wz
      robotPeer.zone = robotSnap.zone
      robotPeer.cell = robotSnap.cell
      robotPeer.talking = robotSnap.talking
      robotPeer.yielding = robotSnap.yielding
      robotPeer.claimedFurnitureUids = robotSnap.claimedFurnitureUids
      robotPeer.busyWithWelcomeOrSocial =
        mate !== this.owner &&
        (this.welcomePhase !== 'none' || this.socialPhase === 'approaching' || this.socialPhase === 'chatting')
      peers.push(robotPeer)
    }
    const mateSnap = mate?.getActorState()
    if (mateSnap?.active) {
      matePeer.active = true
      matePeer.wx = mateSnap.wx
      matePeer.wz = mateSnap.wz
      matePeer.zone = mateSnap.zone
      matePeer.cell = mateSnap.cell
      // The visitor gives way to the owner while walking, never the other way round.
      matePeer.yielding = mate !== this.owner && mateSnap.pathAhead.length > 1
      matePeer.claimedFurnitureUids = mateSnap.claimedFurnitureUids
      peers.push(matePeer)
    }
  }

  private findEntranceStandbyPos(): { wx: number; wz: number; faceYaw: number } {
    const { entrance } = this.layout
    const W = this.layout.width
    const D = this.layout.depth
    const entCenterX = (entrance.x + entrance.span / 2) * cellSize - W
    const ownerStopWz = D - 0.85

    if (!this.robot) {
      return { wx: entCenterX, wz: D - 3.0, faceYaw: 0 }
    }
    const nav = this.robot.getNav()
    const targetZ = Math.max(0, entrance.z - 1)
    const entRoomId = nav.getRoomIdAtCell(entrance.x, entrance.z)

    // Prefer standing cleanly centered across the entrance door 1 cell north (D - 3.0).
    let allEntranceRow2Walkable = true
    for (let i = 0; i < entrance.span; i++) {
      const cx = entrance.x + i
      if (!nav.isCellWalkable(cx, targetZ) || nav.getRoomIdAtCell(cx, targetZ) !== entRoomId) {
        allEntranceRow2Walkable = false
        break
      }
    }
    if (allEntranceRow2Walkable) {
      const wz = (targetZ + 0.5) * cellSize - D
      return { wx: entCenterX, wz, faceYaw: 0 }
    }

    // Search nearby walkable cells in the entrance room at a polite greeting spacing.
    let bestWx = entCenterX
    let bestWz = D - 3.0
    let bestScore = Infinity
    for (let dz = 0; dz <= 3; dz++) {
      const cz = entrance.z - dz
      if (cz < 0 || cz >= D) continue
      for (let dx = -2; dx <= entrance.span + 1; dx++) {
        const cx = entrance.x + dx
        if (cx < 0 || cx >= W) continue
        if (!nav.isCellWalkable(cx, cz)) continue
        if (entRoomId && nav.getRoomIdAtCell(cx, cz) !== entRoomId) continue
        const { wx, wz } = cellToWorld(this.layout, cx, cz)
        const distToOwner = Math.hypot(wx - entCenterX, wz - ownerStopWz)
        if (distToOwner < 1.95) continue
        const score = Math.abs(distToOwner - 2.15) + Math.abs(wx - entCenterX) * 0.4
        if (score < bestScore) {
          bestScore = score
          bestWx = wx
          bestWz = wz
        }
      }
    }
    if (bestScore < Infinity) {
      const faceYaw = Math.atan2(entCenterX - bestWx, ownerStopWz - bestWz)
      return { wx: bestWx, wz: bestWz, faceYaw }
    }

    const safe = nav.findNearestSafeCell(entCenterX, D - 3.0)
    const faceYaw = Math.atan2(entCenterX - safe.wx, ownerStopWz - safe.wz)
    return { wx: safe.wx, wz: safe.wz, faceYaw }
  }

  private stageWelcome(): void {
    if (!this.robot || !this.owner) return
    this.meal?.cancel()
    this.cancelSocialInteraction()
    this.visit?.cancel()
    this.doorTracker.reset()
    const standby = this.findEntranceStandbyPos()
    this.robot.prepareWelcome({ wx: standby.wx, wz: standby.wz }, standby.faceYaw)
    this.owner.stageWelcomeOutside()
    this.welcomeTimer = 0
    this.welcomeBubbleState = null
    if (this.entranceReady) {
      this.beginWelcomeWalkIn()
    } else {
      this.welcomePhase = 'waiting_ready'
    }
  }

  private beginWelcomeWalkIn(): void {
    if (!this.owner) return
    this.welcomePhase = 'walk_to_door'
    this.welcomeTimer = 0
    this.welcomeBubbleState = null
    this.owner.startWelcomeWalkIn()
  }

  private finishWelcomeSequence(): void {
    this.welcomePhase = 'none'
    this.welcomeTimer = 0
    this.welcomePlayed = true
    this.welcomeBubbleState = null
    this.robot?.finishWelcome()
    this.owner?.finishWelcome()
    this.meal?.arrive()
    this.visit?.arrive()
    this.socialCooldown = SOCIAL_COOLDOWN_MIN_SEC + this.sceneRng() * SOCIAL_COOLDOWN_RANGE_SEC
  }

  private cancelSocialInteraction(): void {
    if (this.socialPhase === 'none') return
    this.socialPhase = 'none'
    this.socialTimer = 0
    this.robotTalk.cancel()
    this.robot?.cancelSocial()
    this.owner?.cancelSocial()
  }

  private updateWelcomeAndSocial(dt: number): void {
    if (!this.robot || !this.owner || this.layoutEditMode) return

    // 1. Welcome sequence state machine
    if (this.welcomePhase === 'waiting_ready') {
      if (this.entranceReady) {
        this.beginWelcomeWalkIn()
      }
      return
    }

    if (this.welcomePhase === 'walk_to_door') {
      this.welcomeTimer += dt
      const ownerSnap = this.owner.getActorState()
      const robotSnap = this.robot.getActorState()
      this.robot.updateWelcomeLook(ownerSnap.wx, ownerSnap.wz)
      if (ownerSnap.welcomeArrived || this.welcomeTimer >= WELCOME_WALK_TIMEOUT_SEC) {
        this.welcomePhase = 'greet_bow'
        this.welcomeTimer = 0
        this.welcomeLineIndex = Math.floor(this.sceneRng() * WELCOME_LINE_COUNT)
        this.welcomeBubbleState = {
          active: true,
          gender: this.robotGender,
          lineIndex: this.welcomeLineIndex,
        }
        this.robot.startWelcomeBow(ownerSnap.wx, ownerSnap.wz, WELCOME_BOW_DURATION_SEC)
        this.owner.startWelcomeGreet(robotSnap.wx, robotSnap.wz, WELCOME_BOW_DURATION_SEC)
      }
      return
    }

    if (this.welcomePhase === 'greet_bow') {
      this.welcomeTimer += dt
      if (this.welcomeTimer >= WELCOME_BOW_DURATION_SEC) {
        this.finishWelcomeSequence()
      }
      return
    }

    // 2. Occasional social interaction between robot & manor owner
    if (!this.qualified) {
      this.cancelSocialInteraction()
      return
    }

    if (this.socialPhase === 'seated') {
      this.robotTalk.update(dt)
      if (!this.robotTalk.active) {
        this.socialPhase = 'none'
        this.socialCooldown = SOCIAL_COOLDOWN_MIN_SEC + this.sceneRng() * SOCIAL_COOLDOWN_RANGE_SEC
      }
      return
    }

    if (this.socialPhase === 'approaching') {
      this.socialTimer += dt
      const robotState = this.robot.getSocialState()
      const robotSnap = this.robot.getActorState()
      const ownerSnap = this.owner.getActorState()
      if (
        !ownerSnap.active ||
        ownerSnap.socialState !== 'waiting' ||
        robotSnap.talking ||
        this.socialTimer > SOCIAL_APPROACH_TIMEOUT_SEC ||
        (robotState !== 'approaching' && robotState !== 'arrived')
      ) {
        this.cancelSocialInteraction()
        this.socialCooldown = 14 + this.sceneRng() * 10
        return
      }
      if (robotState === 'arrived') {
        const duration = SOCIAL_CHAT_MIN_SEC + this.sceneRng() * SOCIAL_CHAT_RANGE_SEC
        this.socialPhase = 'chatting'
        this.socialTimer = 0
        this.robot.startSocialChat(ownerSnap.wx, ownerSnap.wz, duration)
        this.owner.startSocialChat(robotSnap.wx, robotSnap.wz, duration)
      }
      return
    }

    if (this.socialPhase === 'chatting') {
      this.socialTimer += dt
      const robotState = this.robot.getSocialState()
      const robotSnap = this.robot.getActorState()
      const ownerSnap = this.owner.getActorState()
      if (
        !ownerSnap.active ||
        robotSnap.talking ||
        robotState !== 'chatting' ||
        ownerSnap.socialState !== 'chatting' ||
        this.socialTimer > SOCIAL_CHAT_MIN_SEC + SOCIAL_CHAT_RANGE_SEC + 1.0
      ) {
        this.cancelSocialInteraction()
        this.socialCooldown = SOCIAL_COOLDOWN_MIN_SEC + this.sceneRng() * SOCIAL_COOLDOWN_RANGE_SEC
      }
      return
    }

    // The robot and the owner do not stop for a chat while there is a meal to cook, eat or clear.
    if (this.meal?.busy) return
    // Nor during a visit: the owner keeps to the visitor.
    if (this.visit?.directing || this.isTesting) return

    // Idle cooldown for triggering occasional social chat
    this.socialCooldown -= dt
    if (this.socialCooldown > 0) return

    const robotSnap = this.robot.getActorState()
    const ownerSnap = this.owner.getActorState()
    if (
      !ownerSnap.active ||
      !ownerSnap.freeForSocial ||
      !robotSnap.freeForSocial ||
      ownerSnap.zone !== 'indoor' ||
      robotSnap.zone !== 'indoor' ||
      !ownerSnap.cell ||
      !robotSnap.cell
    ) {
      this.socialCooldown = 4 + this.sceneRng() * 4
      return
    }

    const robotNav = this.robot.getNav()
    const adjCells = robotNav.getAdjacentWalkableCells(ownerSnap.cell)
    let bestCell: { x: number; z: number } | null = null
    let bestSteps = Infinity
    for (const c of adjCells) {
      const { wx, wz } = cellToWorld(this.layout, c.x, c.z)
      if (Math.hypot(wx - ownerSnap.wx, wz - ownerSnap.wz) < 1.90) continue
      const steps = robotNav.findIndoorCellStepCount(robotSnap.cell, c, SOCIAL_APPROACH_MAX_STEPS)
      if (steps >= 0 && steps <= SOCIAL_APPROACH_MAX_STEPS && steps < bestSteps) {
        bestSteps = steps
        bestCell = c
      }
    }

    if (bestCell) {
      const { wx, wz } = cellToWorld(this.layout, bestCell.x, bestCell.z)
      // Whichever place works out first after shuffling: every place that is possible is equally likely.
      for (const place of shuffled(['stand', 'sofaTalk', 'tableTalk'] as const, this.sceneRng)) {
        if (place !== 'stand') {
          if (!this.startSeatedTalk(place)) continue
          this.socialPhase = 'seated'
          this.socialTimer = 0
          return
        }
        const started = this.robot.startSocialApproach(
          { wx, wz, y: 0, zone: 'indoor', cell: bestCell },
          ownerSnap.wx,
          ownerSnap.wz,
          SOCIAL_APPROACH_MAX_STEPS,
        )
        if (!started) continue
        this.owner.startSocialWait(robotSnap.wx, robotSnap.wz)
        this.socialPhase = 'approaching'
        this.socialTimer = 0
        return
      }
    }

    this.socialCooldown = 5 + this.sceneRng() * 5
  }

  private startSeatedTalk(kind: PairKind): boolean {
    const { robot, owner } = this
    if (!robot || !owner) return false
    return this.robotTalk.start(owner, robot, findPairs(kind, {
      nav: owner.getNav(),
      rng: this.sceneRng,
      isMounted: (uid) => this.placedEntries.has(uid),
      lastUid: this.robotTalk.uid,
    }))
  }

  private isHierarchyVisible(obj: T.Object3D): boolean {
    for (let cur: T.Object3D | null = obj; cur; cur = cur.parent) {
      if (!cur.visible) return false
    }
    return true
  }

  private findFurnitureUid(obj: T.Object3D): number | null {
    for (let cur: T.Object3D | null = obj; cur && cur !== this.furnitureGroup; cur = cur.parent) {
      if (typeof cur.userData?.furnitureUid === 'number') {
        return cur.userData.furnitureUid
      }
    }
    return null
  }
}
