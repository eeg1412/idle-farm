import * as T from 'three'
import {
  buildHouseShell,
  cellSize,
  cellToWorld,
  createInteriorBrickMaterial,
  createInteriorLampUniforms,
  INTERIOR_LAMP_POOL_SIZE,
  INTERIOR_SPOT_SHADOW_POOL_SIZE,
  worldToCell,
  type ExteriorWallSide,
  type HouseShell,
  type InteriorLampUniforms,
  type WallMode,
} from './materials'
import { detailLevel } from '../bricks'
import { furnitureModel } from './furniture'
import {
  defaultDoorId,
  defaultFloorId,
  defaultWallId,
  doorKeyOf,
  entranceDoorKey,
  furnitureById,
  houseLayouts,
  layoutDoorKeys,
  type FurnitureDef,
  type HouseKind,
  type HouseLayoutDef,
  type RoomDef,
} from '../../game/house-catalog.ts'
import {
  createHouseRobot,
  type HouseRobotController,
  type RobotGender,
  type RobotTimePeriod,
} from './robot-actor'
import type { RobotActionId } from './robot-interactions'
import {
  doorClearanceCells,
  furnitureSpan,
  roomAtCell,
  type HouseInterior,
  type PlacedFurniture,
} from '../../game/house-interior.ts'
import { estateDayAt } from '../day-cycle'
import { Atmosphere } from '../atmosphere'
import { renderSunDirection, skylight, sunCompression, sunIntensity } from '../daylight'
import { captureSunResponse } from '../sun-response'
import type { SharedThreeHost } from '../shared-renderer'
import { graphicsProfile, onGraphicsChange, type GraphicsProfile } from '../../platform/graphics'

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

type WindowLightSlot = {
  side: ExteriorWallSide
  light: T.PointLight
  normalX: number
  normalZ: number
  totalSpan: number
  hasWindows: boolean
}

type LampCandidate = {
  uid: number
  wx: number
  wy: number
  wz: number
  color: number
  baseIntensity: number
  intensity: number
  factor: number
  distance: number
  decay: number
  isCeiling: boolean
  priority: number
  minX: number
  minZ: number
  maxX: number
  maxZ: number
}

const LAMP_POOL_SIZE = INTERIOR_LAMP_POOL_SIZE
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

const WALL_MODE_ORDER: readonly WallMode[] = ['half', 'full', 'low']

const HIDDEN_EXTERIOR_BY_QUARTER: Readonly<Record<0 | 1 | 2 | 3, readonly ExteriorWallSide[]>> = {
  0: ['south', 'east'],
  1: ['north', 'east'],
  2: ['north', 'west'],
  3: ['south', 'west'],
}

// Lighting & backdrop palettes (sRGB hex converted by Three on assignment).
const COL_SUN_DAY = new T.Color(0xfff6e5)
const COL_SUN_GOLDEN = new T.Color(0xff9f52)
const COL_SUN_RAIN = new T.Color(0xc5d3e0)
const COL_SUN_MOON = new T.Color(0x8db2f7)

const COL_SKY_DAY = new T.Color(0xf6fbff)
const COL_SKY_GOLDEN = new T.Color(0xffcbb0)
const COL_SKY_RAIN = new T.Color(0xa1b4c8)
const COL_SKY_NIGHT = new T.Color(0x3a538a)

const COL_BOUNCE_DAY = new T.Color(0xa9b7de)
const COL_BOUNCE_GOLDEN = new T.Color(0xb8a29e)
const COL_BOUNCE_RAIN = new T.Color(0x8c9cb0)
const COL_BOUNCE_NIGHT = new T.Color(0x28365c)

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
const MOON_DIR = new T.Vector3(0.46, 0.74, -0.49).normalize()
const FLOOR_PLANE = new T.Plane(new T.Vector3(0, 1, 0), 0)

function normalizeTurn(turn: number): 0 | 1 | 2 | 3 {
  const n = Number.isFinite(turn) ? Math.trunc(turn) : 0
  return (((n % 4) + 4) % 4) as 0 | 1 | 2 | 3
}

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v))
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
    for (let dz = 0; dz < room.d; dz++) {
      for (let dx = 0; dx < room.w; dx++) {
        const rx = room.x + dx
        const rz = room.z + dz
        if (rx >= 0 && rx < W && rz >= 0 && rz < D) roomGrid[rz][rx] = room.id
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
  private readonly lampPool: T.PointLight[] = []
  private readonly spotShadowPool: T.SpotLight[] = []
  private readonly spotSlotSignatures: string[] = []
  private readonly lampUniforms: InteriorLampUniforms = createInteriorLampUniforms()
  private readonly interiorFurnitureMat: T.MeshStandardMaterial
  private totalActiveLampCount = 0
  private probe: T.WebGLRenderTarget | null = null

  // Scene graph containers
  private shell: HouseShell | null = null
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
  private surfaceHighlight: string | 'all' | null = null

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

  // Autonomous interior/courtyard robot & animated door state
  private robotGender: RobotGender
  private readonly robotSeed: number | undefined
  private robot: HouseRobotController | null = null
  private layoutEditMode = false
  private readonly robotHeadTmp = new T.Vector3()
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
  private shadowDirty = true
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
    robotSeed?: number,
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
    this.robotSeed = robotSeed
    this._viewQuarter = this.defaultViewQuarter()
    this.angle = BASE_ANGLE + this._viewQuarter * HALF_PI
    this.targetAngle = this.angle
    this.interior = snapshotInterior(this.layout, interior)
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
    sh.bias = -0.0004
    sh.normalBias = 0.03

    this.sunLight.position.set(26, 40, 24)
    this.sunLight.target.position.set(0, 0, 0)
    this.rimLight.position.set(24, 25, -36)

    this.interiorFurnitureMat = createInteriorBrickMaterial(
      this.layout.width,
      this.layout.depth,
      0.26,
      this.lampUniforms,
    )

    // Keep sunLight first (directionalLights[0]) and rimLight second (directionalLights[1]).
    this.scene.add(this.sunLight, this.sunLight.target, this.rimLight, this.hemiLight)

    // Pre-allocate fixed real-time directional SpotLight shadow pool (zero runtime shader recompile).
    for (let i = 0; i < INTERIOR_SPOT_SHADOW_POOL_SIZE; i++) {
      const spot = new T.SpotLight(0xfff2d6, 0, 14, Math.PI * 0.48, 0.25, CEILING_LAMP_DECAY)
      spot.name = `interior-spot-shadow-${i}`
      spot.visible = true
      spot.castShadow = true
      spot.shadow.autoUpdate = false
      spot.shadow.needsUpdate = false
      spot.shadow.camera.near = 0.35
      spot.shadow.camera.far = 14
      spot.shadow.bias = -0.0006
      spot.shadow.normalBias = 0.045
      spot.shadow.radius = 2.0
      this.spotShadowPool.push(spot)
      this.spotSlotSignatures.push('')
      this.scene.add(spot, spot.target)
    }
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

    // Pre-allocate fixed PBR PointLight pool for user-placed lamps (zero runtime shader recompile).
    for (let i = 0; i < LAMP_POOL_SIZE; i++) {
      const pt = new T.PointLight(0xfff2d6, 0, 10, ACCENT_LAMP_DECAY)
      pt.name = `interior-lamp-pool-${i}`
      this.lampPool.push(pt)
      this.scene.add(pt)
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
          if (this.prepared) {
            if (this.probe) {
              this.probe.dispose()
              this.probe = null
            }
            if (!newRenderer.getContext().isContextLost()) {
              this.probe = skylight(newRenderer)
              this.scene.environment = this.probe.texture
            }
          }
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
          if (this.prepared) {
            if (this.probe) {
              this.probe.dispose()
              this.probe = null
            }
            if (!r.getContext().isContextLost()) {
              this.probe = skylight(r)
              this.scene.environment = this.probe.texture
            }
          }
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

    // Step 1: Build house architectural shell (0.06 -> 0.35)
    this.rebuildShell()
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

    // Step 4: Initialize environment probe, robot, cutaway, overlays & camera (0.95 -> 1.0)
    if (!this.robot) {
      this.doorAngles.clear()
      this.doorShadowAngles.clear()
      this.robot = createHouseRobot({
        layout: this.layout,
        interior: this.interior,
        gender: this.robotGender,
        lampUniforms: this.lampUniforms,
        seed: this.robotSeed,
      })
      this.scene.add(this.robot.root)
      if (this.layoutEditMode) {
        this.robot.setLayoutHidden(true, this.interior)
      } else if (this.editPreview) {
        this.robot.syncInterior(this.interior, this.editPreview)
      }
    }
    if (!this.probe && !this.contextLost && !this.renderer.getContext().isContextLost()) {
      this.probe = skylight(this.renderer)
      this.scene.environment = this.probe.texture
    }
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
    if (this.robot) {
      this.robot.setGender(next)
      this.dirty = true
    }
  }

  setLayoutEditMode(active: boolean): void {
    if (this.disposed) return
    const next = Boolean(active)
    if (this.layoutEditMode === next) return
    this.layoutEditMode = next
    if (this.robot) {
      this.robot.setLayoutHidden(next, this.interior)
    }
    this.dirty = true
  }

  sync(houseTurn: number, interior: HouseInterior, robotGender?: RobotGender): void {
    if (this.disposed) return
    if (robotGender !== undefined) {
      this.setRobotGender(robotGender)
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
      this.rebuildShell()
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
    }

    if (changed) {
      this.applyCutaway()
      this.updateLampLights()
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
    this.updateLampLights()
    this.dirty = true
  }

  toggleLights(): boolean {
    this.setLightsOn(!this._lightsOn)
    return this._lightsOn
  }

  setEditPreview(preview: InteriorEditPreview | null): void {
    if (this.disposed) return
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
      this.updateLampLights()
      this.updateGridVisibility()
      this.robot?.syncInterior(this.interior, this.editPreview)
    }
    this.dirty = true
    this.shadowDirty = true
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
        this.rebuildShell()
        this.dirty = true
        this.shadowDirty = true
      }
    }
  }

  setSurfaceHighlight(roomId: string | 'all' | null): void {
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

    const sec = this.lastClockSecond
    const sunrise = this.lastClockSunrise
    const sunset = this.lastClockSunset
    const eveningStart = Math.max(10 * 3600 + 1800, sunset - 2700)
    let timePeriod: RobotTimePeriod
    if (sec >= sunrise - 1800 && sec < 10 * 3600) {
      timePeriod = 'morning'
    } else if (sec >= 10 * 3600 && sec < eveningStart) {
      timePeriod = 'day'
    } else if (sec >= eveningStart && sec < sunset + 2400) {
      timePeriod = 'evening'
    } else {
      timePeriod = 'night'
    }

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

  getRobotHeadScreenPosition(): { x: number; y: number; scale: number; visible: boolean } | null {
    if (this.disposed || !this.prepared || !this.robot || this.layoutEditMode || this.w <= 0 || this.h <= 0) {
      return null
    }
    this.camera.updateMatrixWorld()
    const ndc = this.robot.getHeadWorldPosition(this.robotHeadTmp).project(this.camera)
    const x = (ndc.x * 0.5 + 0.5) * this.w
    const y = (-ndc.y * 0.5 + 0.5) * this.h
    const scale = clamp(this.zoom / 1.5, 0.85, 1.45)
    const visible =
      ndc.z >= -1 &&
      ndc.z <= 1 &&
      x >= -40 &&
      x <= this.w + 40 &&
      y >= -40 &&
      y <= this.h + 40
    return { x, y, scale, visible }
  }

  setRobotTalking(active: boolean): void {
    if (this.disposed) return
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

    // Update lighting, window tint, lamps, outdoor rain, fireflies & autonomous robot
    const timeSec = now / 1000
    this.updateLighting(day)
    this.updateRain(dt)
    this.updateFireflies(timeSec)
    if (this.robot) {
      const { doorTargets } = this.robot.update(dt, timeSec, this.rain)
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
    const needsAnyShadowMap =
      !this.sunLight.shadow.map || this.spotShadowPool.some((spot) => !spot.shadow.map)
    const updatingShadows = this.shadowDirty || needsAnyShadowMap
    if (updatingShadows) {
      this.sunLight.shadow.needsUpdate = true
      const activeSpots = clamp(this.graphics.interiorShadowLamps, 0, INTERIOR_SPOT_SHADOW_POOL_SIZE)
      for (let s = 0; s < this.spotShadowPool.length; s++) {
        const spot = this.spotShadowPool[s]
        spot.shadow.needsUpdate = (s < activeSpots && spot.intensity > 0) || !spot.shadow.map
      }
      r.shadowMap.needsUpdate = true
    } else {
      r.shadowMap.needsUpdate = false
    }
    this.shadowDirty = false

    captureSunResponse.value = false

    r.setClearColor(this.bgColor, 1)
    this.scene.background = this.bgColor
    r.render(this.scene, this.camera)
    if (updatingShadows && T.REVISION === '180') {
      r.info.render.frame++
    }
    this.atmosphere.draw(r, day.twilight, this.night, this.rain)
    return true
  }

  releaseBackgroundResources(): void {
    if (this.disposed || this.contextLost || this.host?.contextLost || this.renderer.getContext().isContextLost()) return
    if (!this.sunLight.shadow.map && !this.spotShadowPool.some(spot => spot.shadow.map)) return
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

    if (this.robot) {
      this.robot.dispose()
      this.robot = null
    }
    this.layoutEditMode = false
    this.doorAngles.clear()
    this.doorShadowAngles.clear()

    if (this.shell) {
      this.shell.root.removeFromParent()
      this.shell.dispose()
      this.shell = null
    }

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

    this.interiorFurnitureMat.dispose()
    this.atmosphere.dispose()

    if (this.probe) {
      this.probe.dispose()
      this.probe = null
    }
    this.scene.environment = null
    this.disposeShadowMaps()
    this.scene.clear()
  }

  // ── Internal helpers ────────────────────────────────────────────────────────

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
    for (const spot of this.spotShadowPool) {
      if (spot.shadow.map) {
        spot.shadow.map.dispose()
        spot.shadow.map = null
      }
    }
  }

  private applyShadowResolution(): void {
    const maxTex = this.renderer.capabilities.maxTextureSize
    const res = Math.min(this.graphics.shadowSize, maxTex)
    const sh = this.sunLight.shadow
    if (sh.mapSize.x !== res || sh.mapSize.y !== res) {
      sh.map?.dispose()
      sh.map = null
      sh.mapSize.set(res, res)
      this.shadowDirty = true
    }
    const activeSpots = clamp(this.graphics.interiorShadowLamps, 0, INTERIOR_SPOT_SHADOW_POOL_SIZE)
    const activeSpotRes = Math.min(this.graphics.interiorLampShadowSize, maxTex)
    for (let s = 0; s < this.spotShadowPool.length; s++) {
      const spotSh = this.spotShadowPool[s].shadow
      const targetRes = s < activeSpots ? activeSpotRes : 64
      if (spotSh.mapSize.x !== targetRes || spotSh.mapSize.y !== targetRes) {
        spotSh.map?.dispose()
        spotSh.map = null
        spotSh.mapSize.set(targetRes, targetRes)
        this.shadowDirty = true
      }
    }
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
      next.interiorShadowLamps !== before.interiorShadowLamps ||
      next.interiorLampShadowSize !== before.interiorLampShadowSize
    ) {
      this.applyShadowResolution()
      changed = true
    }
    if (
      next.interiorShadowLamps !== before.interiorShadowLamps ||
      next.interiorMaxLamps !== before.interiorMaxLamps
    ) {
      this.updateLampLights()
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

  private rebuildShell(): void {
    if (this.shell) {
      this.shell.root.removeFromParent()
      this.shell.dispose()
      this.shell = null
    }
    const shell = buildHouseShell(this.layout, this.effectiveInterior(), this.lampUniforms)
    this.shell = shell
    this.scene.add(shell.root)
    for (const [doorKey, angle] of this.doorAngles) {
      if (Math.abs(angle) > 0.0005) {
        shell.setDoorOpen(doorKey, angle)
      }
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

  private mountPlacedFurniture(placed: PlacedFurniture): void {
    if (!Object.hasOwn(furnitureById, placed.id)) return
    const def = furnitureById[placed.id]
    const pct = placed.lightBrightness ?? 100
    const factor = clamp(pct / 100, 0, 2)
    const model = furnitureModel(placed.id, {
      lampOn: this._lightsOn && factor > 0,
      lampColor: def.light?.color,
    })
    const lampMat = model.lampMesh?.material
    const isCeiling = def.layer === 'ceiling'
    model.root.traverse((node) => {
      if (!(node instanceof T.InstancedMesh)) return
      if (isCeiling) {
        node.castShadow = false
        node.receiveShadow = true
      }
      if (node === model.lampMesh || (lampMat && node.material === lampMat)) return
      if (node.userData?.water) return
      if (node.material instanceof T.MeshStandardMaterial && node.material.vertexColors) return
      node.material = this.interiorFurnitureMat
    })
    if (isCeiling && model.lampMesh) {
      model.lampMesh.castShadow = false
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
    this.updateLampLights()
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
    const r = this.rain
    const strength = clamp(day.strength, 0, 1)
    const sunlit = strength * (1 - n)
    const goldenHour = clamp(
      Math.max(
        day.twilight.sunrise + day.twilight.sunset + (day.twilight.dawn + day.twilight.dusk) * 0.65,
        (1 - n - strength) * 1.05,
      ),
      0,
      1,
    )

    // Rotate world solar direction by -houseTurn * PI/2 into house local frame.
    const dayRay = renderSunDirection(day.direction)
    this.sunVec.set(dayRay[0], Math.max(0.28, dayRay[1]), dayRay[2])
    if (n > 0.01) {
      // Blend toward a clear moonlight angle at night (also rotated by -houseTurn * PI/2).
      this.sunVec.lerp(MOON_DIR, n).normalize()
    } else {
      this.sunVec.normalize()
    }
    this.sunVec.applyAxisAngle(UP_AXIS, -this.houseTurn * HALF_PI)

    if (this.lastSunDir.lengthSq() === 0 || this.sunVec.angleTo(this.lastSunDir) > 0.006) {
      this.lastSunDir.copy(this.sunVec)
      this.sunLight.position.copy(this.sunVec).multiplyScalar(56)
      this.sunLight.target.position.set(0, 0, 0)
      this.shadowDirty = true
    }

    // Primary sun/moon directional light color & intensity (purely natural, independent of lightsOn)
    const brightSun = T.MathUtils.smoothstep(strength, 0.6, 0.9)
    const rainTransmission = 1 - 0.65 * r
    sunCompression.value = brightSun * (1 - r) * (1 - n)

    this.sunLight.color
      .copy(COL_SUN_DAY)
      .lerp(COL_SUN_GOLDEN, goldenHour * 0.78)
      .lerp(COL_SUN_RAIN, r * 0.65 * (1 - n))
      .lerp(COL_SUN_MOON, n)

    const dayDirect = sunIntensity(Math.max(0.35, this.sunVec.y), Math.max(0.22, strength), n) * (1 - 0.22 * brightSun)
    const moonDirect = 0.52 * (1 - 0.35 * r)
    this.sunLight.intensity = (dayDirect * (1 - n) * rainTransmission) + moonDirect * n
    this.sunLight.shadow.radius =
      this.graphics.rainShadowFilter === 'full'
        ? 1.0 + 1.6 * r
        : this.graphics.rainShadowFilter === 'backdrop'
          ? 1.0 + 0.8 * r
          : 1.0

    // Outdoor sky hemisphere light (attenuated indoors via interiorSurfaceMat / interiorFurnitureMat)
    this.hemiLight.color
      .copy(COL_SKY_DAY)
      .lerp(COL_SKY_GOLDEN, goldenHour * 0.55)
      .lerp(COL_SKY_RAIN, r * 0.68 * (1 - n))
      .lerp(COL_SKY_NIGHT, n)
    this.hemiLight.groundColor
      .copy(COL_BOUNCE_DAY)
      .lerp(COL_BOUNCE_GOLDEN, goldenHour * 0.5)
      .lerp(COL_BOUNCE_RAIN, r * 0.55 * (1 - n))
      .lerp(COL_BOUNCE_NIGHT, n)
    this.hemiLight.intensity = (1.14 - 0.72 * n) * (1 - 0.16 * r) + 0.24 * sunlit * r

    // Outdoor cool rim light (attenuated indoors via createInteriorBrickMaterial)
    this.rimLight.intensity = (0.48 - 0.22 * n) * (1 - 0.25 * r)

    // Natural environment reflection intensity (aligned with harbor daylight & weather)
    this.scene.environmentIntensity = (0.66 - 0.48 * n) * (1 - 0.24 * r)

    // Exterior window bounce daylight/moonlight & user-placed PBR lamp pool
    this.updateWindowLights(day, sunlit, goldenHour)
    this.updateLampLights()

    // Soften contact shadow in dark unlit rooms at night; keep crisp ~0.34 in daylight or lit rooms.
    const contactFactor = this.totalActiveLampCount > 0 ? 1 : (1 - n) * (1 - 0.18 * r)
    const indoorShadowOpacity = 0.18 + 0.16 * contactFactor
    this.contactShadowMat.opacity = indoorShadowOpacity
    const outdoorShadowOpacity = 0.14 + 0.2 * (1 - n) * (1 - 0.25 * r)
    this.robot?.setShadowOpacity(indoorShadowOpacity, outdoorShadowOpacity)

    // Scene clear background color
    this.bgColor
      .copy(COL_BG_DAY)
      .lerp(COL_BG_GOLDEN, goldenHour * 0.68 * (1 - n))
      .lerp(COL_BG_RAIN, r * 0.72 * (1 - n))
      .lerp(COL_BG_NIGHT, n)

    // Window pane tint & emissive sky glow
    if (this.shell) {
      this.tmpColorA
        .copy(COL_WIN_DAY)
        .lerp(COL_WIN_GOLDEN, goldenHour * 0.78)
        .lerp(COL_WIN_RAIN, r * 0.72 * (1 - n))
        .lerp(COL_WIN_NIGHT, n)
      this.tmpColorB
        .copy(COL_WIN_DAY_EMI)
        .lerp(COL_WIN_GOLDEN_EMI, goldenHour * 0.8)
        .lerp(COL_WIN_RAIN_EMI, r * 0.72 * (1 - n))
        .lerp(COL_WIN_NIGHT_EMI, n)
      const winIntensity = 0.28 + 0.16 * goldenHour - 0.06 * r + 0.08 * n
      this.shell.setWindowTint(this.tmpColorA.getHex(), this.tmpColorB.getHex(), winIntensity)
    }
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
    const sunElev = clamp(this.sunVec.y, 0, 1)
    const dayVisibility = clamp(sunlit + goldenHour * 0.42, 0, 1)
    const rainFactorDay = 1 - 0.65 * r
    const rainFactorNight = 1 - 0.55 * r

    for (const slot of this.windowLights) {
      if (!slot.hasWindows) {
        slot.light.intensity = 0
        continue
      }
      const dotSun = slot.normalX * this.sunVec.x + slot.normalZ * this.sunVec.z
      const facing = 0.45 + 0.55 * Math.max(0, dotSun)
      const spanScale = clamp(0.7 + slot.totalSpan * 0.075, 0.75, 1.25)

      const dayIntensity =
        1.95 *
        spanScale *
        (0.32 + 0.68 * dayVisibility) *
        (0.55 + 0.45 * sunElev) *
        rainFactorDay *
        facing
      const nightIntensity =
        (0.16 + 0.12 * Math.max(0, dotSun)) *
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

  private roomBoundsForCell(
    x: number,
    z: number,
  ): { minX: number; minZ: number; maxX: number; maxZ: number } {
    const W = this.layout.width
    const D = this.layout.depth
    const cx = clamp(Math.floor(x), 0, W - 1)
    const cz = clamp(Math.floor(z), 0, D - 1)
    const room = roomAtCell(this.layout, cx, cz)
    // Interior faces of EXT_WALL_T = 0.80 walls remain at ±W / ±D; 0.10 pad keeps lights off outer facade & lawn.
    const extPad = 0.1
    if (!room) {
      return { minX: -W - extPad, minZ: -D - extPad, maxX: W + extPad, maxZ: D + extPad }
    }
    const rawMinX = room.x * cellSize - W
    const rawMaxX = (room.x + room.w) * cellSize - W
    const rawMinZ = room.z * cellSize - D
    const rawMaxZ = (room.z + room.d) * cellSize - D
    return {
      minX: room.x === 0 ? rawMinX - extPad : rawMinX,
      minZ: room.z === 0 ? rawMinZ - extPad : rawMinZ,
      maxX: room.x + room.w === W ? rawMaxX + extPad : rawMaxX,
      maxZ: room.z + room.d === D ? rawMaxZ + extPad : rawMaxZ,
    }
  }

  private updateLampLights(): void {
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
      const bounds = this.roomBoundsForCell(entry.placed.x, entry.placed.z)
      candidates.push({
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
        minX: bounds.minX,
        minZ: bounds.minZ,
        maxX: bounds.maxX,
        maxZ: bounds.maxZ,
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
          const bounds = this.roomBoundsForCell(this.editPreview.x, this.editPreview.z)
          candidates.push({
            uid: -1,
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
            priority: spec.priority + 100,
            minX: bounds.minX,
            minZ: bounds.minZ,
            maxX: bounds.maxX,
            maxZ: bounds.maxZ,
          })
        }
      } else if (this.previewModel) {
        this.previewModel.setLampPower(0)
      }
    }

    this.totalActiveLampCount = candidates.length
    candidates.sort((a, b) => b.priority - a.priority || b.intensity - a.intensity || a.uid - b.uid)

    const maxShadowSpots = clamp(this.graphics.interiorShadowLamps, 0, INTERIOR_SPOT_SHADOW_POOL_SIZE)
    const maxPointLamps = clamp(this.graphics.interiorMaxLamps, 0, LAMP_POOL_SIZE)

    const selectedForSpot = new Set<number>()
    const usedSpotRooms = new Set<string>()
    const spotCandidates: LampCandidate[] = []

    const tryPickSpots = (predicate: (c: LampCandidate) => boolean) => {
      for (let i = 0; i < candidates.length && spotCandidates.length < maxShadowSpots; i++) {
        if (selectedForSpot.has(i)) continue
        const c = candidates[i]
        if (!predicate(c)) continue
        const roomKey = `${c.minX},${c.minZ},${c.maxX},${c.maxZ}`
        if (usedSpotRooms.has(roomKey)) continue
        selectedForSpot.add(i)
        usedSpotRooms.add(roomKey)
        spotCandidates.push(c)
      }
    }

    if (maxShadowSpots > 0) {
      tryPickSpots((c) => c.isCeiling)
      if (spotCandidates.length < maxShadowSpots) {
        tryPickSpots((c) => !c.isCeiling && c.wy >= 2.1 && c.intensity >= 2.2)
      }
    }

    for (let s = 0; s < INTERIOR_SPOT_SHADOW_POOL_SIZE; s++) {
      const spot = this.spotShadowPool[s]
      const spotBounds = this.lampUniforms.uSpotRoomBounds.value[s]
      if (s < spotCandidates.length) {
        const c = spotCandidates[s]
        const sy = Math.min(c.wy, 3.65)
        const sDist = Math.max(c.distance, 12)
        spot.position.set(c.wx, sy, c.wz)
        spot.target.position.set(c.wx, 0, c.wz)
        spot.target.updateMatrixWorld()
        spot.color.setHex(c.color)
        spot.intensity = c.intensity * 1.12
        spot.distance = sDist
        spot.decay = c.decay
        spotBounds.set(c.minX, c.minZ, c.maxX, c.maxZ)
        const sig = `1:${c.wx.toFixed(3)},${sy.toFixed(3)},${c.wz.toFixed(3)},${sDist.toFixed(2)},${c.minX.toFixed(2)},${c.minZ.toFixed(2)},${c.maxX.toFixed(2)},${c.maxZ.toFixed(2)}`
        if (sig !== this.spotSlotSignatures[s]) {
          this.spotSlotSignatures[s] = sig
          this.shadowDirty = true
        }
      } else {
        spot.intensity = 0
        spotBounds.set(0, 0, 0, 0)
        if (this.spotSlotSignatures[s] !== '0') {
          this.spotSlotSignatures[s] = '0'
          this.shadowDirty = true
        }
      }
    }

    const pointCandidates: LampCandidate[] = []
    for (let i = 0; i < candidates.length; i++) {
      if (!selectedForSpot.has(i)) pointCandidates.push(candidates[i])
    }

    for (let i = 0; i < LAMP_POOL_SIZE; i++) {
      const light = this.lampPool[i]
      const posUniform = this.lampUniforms.uLampWorldPos.value[i]
      const boundsUniform = this.lampUniforms.uLampRoomBounds.value[i]
      const bounceUniform = this.lampUniforms.uLampBounce.value[i]
      if (i < maxPointLamps && i < pointCandidates.length) {
        const c = pointCandidates[i]
        light.position.set(c.wx, c.wy, c.wz)
        light.color.setHex(c.color)
        light.intensity = c.intensity
        light.distance = c.distance
        light.decay = c.decay
        posUniform.set(c.wx, c.wy, c.wz, 1)
        boundsUniform.set(c.minX, c.minZ, c.maxX, c.maxZ)
        if (c.isCeiling) {
          const bounceFactor = c.factor <= 1 ? c.factor : 1 + (c.factor - 1) * 0.6
          const bounceStrength =
            c.factor <= 0 ? 0 : clamp(c.baseIntensity * 0.032 * bounceFactor, 0.06, 1.25)
          bounceUniform.set(light.color.r, light.color.g, light.color.b, bounceStrength)
        } else {
          bounceUniform.set(0, 0, 0, 0)
        }
      } else {
        light.intensity = 0
        posUniform.set(0, 0, 0, 0)
        boundsUniform.set(0, 0, 0, 0)
        bounceUniform.set(0, 0, 0, 0)
      }
    }

    // Reuse unused uLampBounce slots (with uLampWorldPos.w = 0) for shadow-casting ceiling lamps
    // so lit rooms keep soft wall bounce while preserving crisp directional floor shadows.
    let bounceCursor = LAMP_POOL_SIZE - 1
    for (let s = 0; s < spotCandidates.length; s++) {
      const c = spotCandidates[s]
      if (!c.isCeiling) continue
      while (
        bounceCursor >= 0 &&
        (this.lampUniforms.uLampWorldPos.value[bounceCursor].w >= 0.5 ||
          this.lampUniforms.uLampBounce.value[bounceCursor].w > 0.0001)
      ) {
        bounceCursor--
      }
      if (bounceCursor < 0) break
      const bounceFactor = c.factor <= 1 ? c.factor : 1 + (c.factor - 1) * 0.6
      const bounceStrength =
        c.factor <= 0 ? 0 : clamp(c.baseIntensity * 0.032 * bounceFactor, 0.06, 1.25) * 0.85
      const spotCol = this.spotShadowPool[s].color
      this.lampUniforms.uLampRoomBounds.value[bounceCursor].set(c.minX, c.minZ, c.maxX, c.maxZ)
      this.lampUniforms.uLampBounce.value[bounceCursor].set(
        spotCol.r,
        spotCol.g,
        spotCol.b,
        bounceStrength,
      )
      bounceCursor--
    }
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
        this.gridRequested || this.editPreview !== null || this.surfaceHighlight !== null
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
    if (!this.surfaceHighlight) return

    const targetRooms: RoomDef[] =
      this.surfaceHighlight === 'all'
        ? [...this.layout.rooms]
        : this.layout.rooms.filter((r) => r.id === this.surfaceHighlight)
    if (targetRooms.length === 0) return

    this.highlightFillMat = new T.MeshBasicMaterial({
      color: 0xfbbf24,
      transparent: true,
      opacity: 0.16,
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

    for (const room of targetRooms) {
      const rw = room.w * cellSize
      const rd = room.d * cellSize
      const cx = (room.x + room.w / 2) * cellSize - W
      const cz = (room.z + room.d / 2) * cellSize - D

      const fillGeo = new T.PlaneGeometry(Math.max(0.2, rw - borderT), Math.max(0.2, rd - borderT))
      this.highlightGeos.push(fillGeo)
      const fill = new T.Mesh(fillGeo, this.highlightFillMat)
      fill.rotation.x = -HALF_PI
      fill.position.set(cx, 0.025, cz)
      fill.renderOrder = 7
      this.highlightGroup.add(fill)

      const hGeo = new T.PlaneGeometry(rw, borderT)
      const vGeo = new T.PlaneGeometry(borderT, Math.max(0.1, rd - borderT * 2))
      this.highlightGeos.push(hGeo, vGeo)

      for (const sz of [-1, 1]) {
        const bar = new T.Mesh(hGeo, this.highlightBorderMat)
        bar.rotation.x = -HALF_PI
        bar.position.set(cx, 0.031, cz + sz * (rd / 2 - borderT / 2))
        bar.renderOrder = 8
        this.highlightGroup.add(bar)
      }
      for (const sx of [-1, 1]) {
        const bar = new T.Mesh(vGeo, this.highlightBorderMat)
        bar.rotation.x = -HALF_PI
        bar.position.set(cx + sx * (rw / 2 - borderT / 2), 0.031, cz)
        bar.renderOrder = 8
        this.highlightGroup.add(bar)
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
        lampOn: Boolean(def.light) && previewFactor > 0,
        lampColor: def.light?.color,
      })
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
      const cloned = source.clone()
      cloned.transparent = true
      cloned.opacity = Math.min(source.opacity ?? 1, 0.76)
      cloned.depthWrite = true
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
