import {
  doorKeyOf,
  entranceDoorKey,
  furnitureById,
  type HouseKind,
  type HouseLayoutDef,
  type InteriorDoorDef,
  type RoomDef,
} from '../../game/house-catalog.ts'
import { furnitureSpan, roomAtCell, type HouseInterior, type PlacedFurniture } from '../../game/house-interior.ts'
import { courtyardLayout } from './courtyard'
import { cellSize, cellToWorld, worldToCell } from './materials'
import {
  CHORE_SPECS,
  resolveFurnitureInteraction,
  type ChoreId,
  type InteractionSpec,
} from './robot-interactions'

export type NavZone = 'indoor' | 'outdoor'

export type NavPoint = {
  wx: number
  wz: number
  y: number
  zone: NavZone
  cell?: { x: number; z: number }
  doorKey?: string
  pushSign?: number
}

export type RobotTarget = {
  key: string
  kind: 'furniture' | 'chore'
  choreId?: ChoreId
  furnitureUid?: number
  furnitureId?: string
  point: NavPoint
  faceYaw: number
  spec: InteractionSpec
  isOutdoor: boolean
}

export type NavCell = { readonly x: number; readonly z: number }
// One cell or several.
export type NavAvoid = NavCell | readonly NavCell[] | null

export type RobotTargetExclude = {
  readonly avoidCell?: NavAvoid
  // 对方接下来要经过的格
  readonly avoidRoute?: readonly { readonly x: number; readonly z: number }[]
  readonly avoidFurnitureUids?: readonly number[]
}

export type DoorTriggerActor = {
  readonly wx: number
  readonly wz: number
  readonly moveDx: number
  readonly moveDz: number
}

export type WindowChoreCandidate = {
  readonly key: string
  readonly x: number
  readonly z: number
  readonly faceYaw: number
}

export type BedApproachResult = {
  readonly cell: { readonly x: number; readonly z: number }
  readonly point: NavPoint
  readonly faceYaw: number
}

export type ReachableSet = {
  indoorCells: ReadonlySet<string>
  canReachOutdoor: boolean
  componentSize: number
}

export type OutdoorNode = {
  readonly id: string
  readonly wx: number
  readonly wz: number
  readonly neighbors: readonly string[]
}

export type OutdoorChoreSpot = {
  readonly key: string
  readonly nodeId: string
  readonly choreId: 'sweepOutdoor' | 'waterOutdoor' | 'trimOutdoor' | 'inspectGarden'
  readonly lookX: number
  readonly lookZ: number
}

export type OutdoorGraph = {
  readonly kind: HouseKind
  readonly stepsNodeId: string
  readonly fenceHalfX: number
  readonly fenceHalfZ: number
  readonly nodes: Readonly<Record<string, OutdoorNode>>
  readonly nodeList: readonly OutdoorNode[]
  readonly choreSpots: readonly OutdoorChoreSpot[]
}

// 与 materials.ts 严格同源的建筑与庭院几何常量
export const OUTDOOR_GROUND_Y = -0.34
export const DOOR_OPEN_ANGLE = 1.536 // ≈ 88°
const EXT_WALL_T = 0.8
const STEP_TOP_OFFSET = EXT_WALL_T // z = D + 0.8
const STEP_BOTTOM_OFFSET = 2.0 // z = D + 2.0

const INNER_DOOR_ENTER_DIST = 2.2
const INNER_DOOR_LEAVE_DIST = 2.3
const ENTRANCE_ENTER_DZ = 2.6
const ENTRANCE_LEAVE_DZ = 2.7
const DOOR_CLOSE_DELAY_SEC = 0.35

const RAIN_THRESHOLD = 0.05

// turn 朝向映射：0:+Z, 1:+X, 2:-Z, 3:-X（与 house-interior.ts isWallBackingValid 一致）
const TURN_DIRS: readonly { readonly dx: number; readonly dz: number }[] = [
  { dx: 0, dz: 1 },
  { dx: 1, dz: 0 },
  { dx: 0, dz: -1 },
  { dx: -1, dz: 0 },
]

const ORTHO_DIRS: readonly { readonly dx: number; readonly dz: number }[] = [
  { dx: 0, dz: -1 },
  { dx: 1, dz: 0 },
  { dx: 0, dz: 1 },
  { dx: -1, dz: 0 },
]

function cellKey(x: number, z: number): string {
  return `${x},${z}`
}

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v
}

function yawBetween(fromX: number, fromZ: number, toX: number, toZ: number, fallback = 0): number {
  const dx = toX - fromX
  const dz = toZ - fromZ
  if (dx * dx + dz * dz < 1e-6) return fallback
  return Math.atan2(dx, dz)
}

/**
 * 根据世界坐标 Z 计算跨南门台阶地面高度：
 * - `wz <= D + 0.8`（室内与门槛）：返回 `0`
 * - `wz >= D + 2.0`（室外草地/步道）：返回 `-0.34`
 * - 其间沿 3 级石阶平滑过渡
 */
export function entranceGroundYForDepth(depth: number, wz: number): number {
  const zTop = depth + STEP_TOP_OFFSET
  const zBot = depth + STEP_BOTTOM_OFFSET
  if (wz <= zTop) return 0
  if (wz >= zBot) return OUTDOOR_GROUND_Y
  const t = (wz - zTop) / (zBot - zTop)
  const smooth = t * t * (3 - 2 * t)
  return OUTDOOR_GROUND_Y * smooth
}

/**
 * 按二维建筑外墙中线判断世界坐标 `(wx, wz)` 是否位于室外：
 * - 外墙厚度 `EXT_WALL_T = 0.8`，中线位于 `±(W + 0.4)` 与 `±(D + 0.4)`；
 * - 室外庭院环绕房屋西、东、北、南四面，四面外墙中线之外均为室外。
 */
export function isOutdoorPosition(layout: HouseLayoutDef, wx: number, wz: number): boolean {
  const halfWall = EXT_WALL_T / 2
  return (
    wx < -layout.width - halfWall ||
    wx > layout.width + halfWall ||
    wz < -layout.depth - halfWall ||
    wz > layout.depth + halfWall
  )
}

/**
 * 按二维世界坐标 `(wx, wz)` 计算地面高度：
 * - 室内返回 `0`；
 * - 室外且位于南门台阶宽度与纵深范围内时沿台阶平滑过渡；
 * - 其余室外（含南散步道台阶两侧及西、东、北三侧步道与草地）返回 `OUTDOOR_GROUND_Y`。
 */
export function groundYForPosition(layout: HouseLayoutDef, wx: number, wz: number): number {
  if (!isOutdoorPosition(layout, wx, wz)) return 0
  const entCenterX = (layout.entrance.x + layout.entrance.span / 2) * cellSize - layout.width
  const stepHalfW = (layout.entrance.span * cellSize + 0.8) / 2
  if (
    Math.abs(wx - entCenterX) <= stepHalfW &&
    wz > layout.depth + EXT_WALL_T / 2 &&
    wz < layout.depth + STEP_BOTTOM_OFFSET
  ) {
    return entranceGroundYForDepth(layout.depth, wz)
  }
  return OUTDOOR_GROUND_Y
}

type RawNodeSpec = readonly [id: string, wx: number, wz: number]
type RawEdgeSpec = readonly [a: string, b: string]

function buildGraph(
  kind: HouseKind,
  fenceHalfX: number,
  fenceHalfZ: number,
  rawNodes: readonly RawNodeSpec[],
  rawEdges: readonly RawEdgeSpec[],
  choreSpots: readonly OutdoorChoreSpot[],
): OutdoorGraph {
  const adj = new Map<string, Set<string>>()
  for (const [id] of rawNodes) adj.set(id, new Set())
  for (const [a, b] of rawEdges) {
    adj.get(a)?.add(b)
    adj.get(b)?.add(a)
  }
  const nodes: Record<string, OutdoorNode> = {}
  const nodeList: OutdoorNode[] = []
  for (const [id, wx, wz] of rawNodes) {
    const node: OutdoorNode = Object.freeze({
      id,
      wx,
      wz,
      neighbors: Object.freeze(Array.from(adj.get(id) ?? [])),
    })
    nodes[id] = node
    nodeList.push(node)
  }
  return Object.freeze({
    kind,
    stepsNodeId: 'out_steps',
    fenceHalfX,
    fenceHalfZ,
    nodes: Object.freeze(nodes),
    nodeList: Object.freeze(nodeList),
    choreSpots: Object.freeze(choreSpots),
  })
}

function spot(
  key: string,
  nodeId: string,
  choreId: OutdoorChoreSpot['choreId'],
  lookX: number,
  lookZ: number,
): OutdoorChoreSpot {
  return Object.freeze({ key, nodeId, choreId, lookX, lookZ })
}

/** 由庭院布置生成绕屋通道、南院避障通道和面向对应摆件的园艺停靠点。 */
export function buildOutdoorGraph(layout: HouseLayoutDef): OutdoorGraph {
  const W = layout.width
  const D = layout.depth
  const entCenterX = (layout.entrance.x + layout.entrance.span / 2) * cellSize - W
  const yard = courtyardLayout(layout)
  const { fx, fz, frontX, frontZ, sideX, sideZ, backX, backZ } = yard
  const ax = W + 1.5
  const azS = D + 1.5
  const azN = -azS
  const zFenceLane = fz - 1.5

  if (yard.kind === 'studioCabin') {
    // 从入口花箱与前院花坛之间（x = ±4.5）折入绕屋散步道；南院横廊避开南门柱与花坛南沿。
    const xPass = yard.entryX + 1.0
    const zSouthLane = fz - 0.85

    const nodes: RawNodeSpec[] = [
      ['out_steps', entCenterX, D + 2.1],
      ['out_path_mid', entCenterX, frontZ],
      ['out_path_south', entCenterX, zSouthLane],
      // 南院横廊与入口花箱外侧纵廊
      ['out_sw_gate', -xPass, zSouthLane],
      ['out_se_gate', xPass, zSouthLane],
      ['out_sw_pass', -xPass, yard.entryZ],
      ['out_se_pass', xPass, yard.entryZ],
      // 南散步道与前角浆果灌木修剪点
      ['out_s_w_in', -xPass, azS],
      ['out_s_west_bed', -frontX, azS],
      ['out_s_e_in', xPass, azS],
      ['out_s_east_bed', frontX, azS],
      ['out_sw_bush', -yard.frontBushX, azS],
      ['out_se_bush', yard.frontBushX, azS],
      // 四角
      ['out_sw', -ax, azS],
      ['out_se', ax, azS],
      ['out_nw', -ax, azN],
      ['out_ne', ax, azN],
      // 西散步道
      ['out_w_south', -ax, sideZ],
      ['out_w_mid', -ax, 0],
      ['out_w_north', -ax, -sideZ],
      // 东散步道
      ['out_e_south', ax, sideZ],
      ['out_e_mid', ax, 0],
      ['out_e_north', ax, -sideZ],
      // 北散步道
      ['out_n_west', -backX, azN],
      ['out_n_mid', 0, azN],
      ['out_n_east', backX, azN],
    ]

    const edges: RawEdgeSpec[] = [
      ['out_steps', 'out_path_mid'],
      ['out_path_mid', 'out_path_south'],
      ['out_path_south', 'out_sw_gate'],
      ['out_path_south', 'out_se_gate'],
      ['out_sw_gate', 'out_sw_pass'],
      ['out_sw_pass', 'out_s_w_in'],
      ['out_se_gate', 'out_se_pass'],
      ['out_se_pass', 'out_s_e_in'],
      ['out_s_w_in', 'out_s_west_bed'],
      ['out_s_west_bed', 'out_sw'],
      ['out_sw', 'out_sw_bush'],
      ['out_s_e_in', 'out_s_east_bed'],
      ['out_s_east_bed', 'out_se'],
      ['out_se', 'out_se_bush'],
      ['out_sw', 'out_w_south'],
      ['out_w_south', 'out_w_mid'],
      ['out_w_mid', 'out_w_north'],
      ['out_w_north', 'out_nw'],
      ['out_nw', 'out_n_west'],
      ['out_n_west', 'out_n_mid'],
      ['out_n_mid', 'out_n_east'],
      ['out_n_east', 'out_ne'],
      ['out_ne', 'out_e_north'],
      ['out_e_north', 'out_e_mid'],
      ['out_e_mid', 'out_e_south'],
      ['out_e_south', 'out_se'],
    ]

    const spots: OutdoorChoreSpot[] = [
      spot('out:sweep:pathMid', 'out_path_mid', 'sweepOutdoor', entCenterX, fz),
      spot('out:sweep:pathSouth', 'out_path_south', 'sweepOutdoor', entCenterX, D + STEP_BOTTOM_OFFSET),
      spot('out:inspect:frontYard', 'out_path_mid', 'inspectGarden', entCenterX, fz),
      spot('out:water:southWestBed', 'out_s_west_bed', 'waterOutdoor', -frontX, frontZ),
      spot('out:water:southEastBed', 'out_s_east_bed', 'waterOutdoor', frontX, frontZ),
      spot('out:trim:southWestBush', 'out_sw_bush', 'trimOutdoor', -yard.frontBushX, yard.frontBushZ),
      spot('out:trim:southEastBush', 'out_se_bush', 'trimOutdoor', yard.frontBushX, yard.frontBushZ),
      spot('out:water:westSouthBed', 'out_w_south', 'waterOutdoor', -sideX, sideZ),
      spot('out:trim:westBush', 'out_w_mid', 'trimOutdoor', -sideX, 0),
      spot('out:water:westNorthBed', 'out_w_north', 'waterOutdoor', -sideX, -sideZ),
      spot('out:water:eastSouthBed', 'out_e_south', 'waterOutdoor', sideX, sideZ),
      spot('out:trim:eastBush', 'out_e_mid', 'trimOutdoor', sideX, 0),
      spot('out:water:eastNorthBed', 'out_e_north', 'waterOutdoor', sideX, -sideZ),
      spot('out:water:northWestBed', 'out_n_west', 'waterOutdoor', -backX, backZ),
      spot('out:trim:northBush', 'out_n_mid', 'trimOutdoor', 0, backZ),
      spot('out:water:northEastBed', 'out_n_east', 'waterOutdoor', backX, backZ),
      spot('out:sweep:northWest', 'out_nw', 'sweepOutdoor', 0, azN),
      spot('out:sweep:northEast', 'out_ne', 'sweepOutdoor', 0, azN),
    ]

    return buildGraph(yard.kind, fx, fz, nodes, edges, spots)
  }

  if (yard.kind === 'villa') {
    // 木花坛外沿向东、西各留一格到通道中心。
    const xGap = frontX + 2.5

    const nodes: RawNodeSpec[] = [
      ['out_steps', entCenterX, D + 2.1],
      ['out_path_mid', entCenterX, yard.frontBushZ],
      ['out_path_south', entCenterX, zFenceLane],
      // 南院绕行通廊（花坛与灌木间宽通道）
      ['out_sw_gate', -xGap, zFenceLane],
      ['out_se_gate', xGap, zFenceLane],
      ['out_sw_mid', -xGap, yard.frontBushZ],
      ['out_se_mid', xGap, yard.frontBushZ],
      // 南散步道（入口花盆外侧至东西角）
      ['out_s_west_bed', -frontX, azS],
      ['out_s_west_lane', -xGap, azS],
      ['out_s_east_bed', frontX, azS],
      ['out_s_east_lane', xGap, azS],
      // 四角
      ['out_sw', -ax, azS],
      ['out_se', ax, azS],
      ['out_nw', -ax, azN],
      ['out_ne', ax, azN],
      // 西散步道
      ['out_w_south', -ax, sideZ],
      ['out_w_mid', -ax, 0],
      ['out_w_north', -ax, -sideZ],
      // 东散步道
      ['out_e_south', ax, sideZ],
      ['out_e_mid', ax, 0],
      ['out_e_north', ax, -sideZ],
      // 北散步道
      ['out_n_west', -backX, azN],
      ['out_n_mid', 0, azN],
      ['out_n_east', backX, azN],
    ]

    const edges: RawEdgeSpec[] = [
      ['out_steps', 'out_path_mid'],
      ['out_path_mid', 'out_path_south'],
      ['out_path_south', 'out_sw_gate'],
      ['out_path_south', 'out_se_gate'],
      ['out_sw_gate', 'out_sw_mid'],
      ['out_sw_mid', 'out_s_west_lane'],
      ['out_se_gate', 'out_se_mid'],
      ['out_se_mid', 'out_s_east_lane'],
      ['out_s_west_bed', 'out_s_west_lane'],
      ['out_s_west_lane', 'out_sw'],
      ['out_s_east_bed', 'out_s_east_lane'],
      ['out_s_east_lane', 'out_se'],
      ['out_sw', 'out_w_south'],
      ['out_w_south', 'out_w_mid'],
      ['out_w_mid', 'out_w_north'],
      ['out_w_north', 'out_nw'],
      ['out_nw', 'out_n_west'],
      ['out_n_west', 'out_n_mid'],
      ['out_n_mid', 'out_n_east'],
      ['out_n_east', 'out_ne'],
      ['out_ne', 'out_e_north'],
      ['out_e_north', 'out_e_mid'],
      ['out_e_mid', 'out_e_south'],
      ['out_e_south', 'out_se'],
    ]

    const spots: OutdoorChoreSpot[] = [
      spot('out:sweep:pathMid', 'out_path_mid', 'sweepOutdoor', entCenterX, fz),
      spot('out:sweep:pathSouth', 'out_path_south', 'sweepOutdoor', entCenterX, D + STEP_BOTTOM_OFFSET),
      spot('out:inspect:frontYard', 'out_path_mid', 'inspectGarden', entCenterX, fz),
      spot('out:water:southWestBed', 'out_s_west_bed', 'waterOutdoor', -frontX, frontZ),
      spot('out:water:southEastBed', 'out_s_east_bed', 'waterOutdoor', frontX, frontZ),
      spot('out:trim:southWestBush', 'out_sw_mid', 'trimOutdoor', -yard.frontBushX, yard.frontBushZ),
      spot('out:trim:southEastBush', 'out_se_mid', 'trimOutdoor', yard.frontBushX, yard.frontBushZ),
      spot('out:water:westSouthBed', 'out_w_south', 'waterOutdoor', -sideX, sideZ),
      spot('out:trim:westBush', 'out_w_mid', 'trimOutdoor', -sideX, 0),
      spot('out:water:westNorthBed', 'out_w_north', 'waterOutdoor', -sideX, -sideZ),
      spot('out:water:eastSouthBed', 'out_e_south', 'waterOutdoor', sideX, sideZ),
      spot('out:trim:eastBush', 'out_e_mid', 'trimOutdoor', sideX, 0),
      spot('out:water:eastNorthBed', 'out_e_north', 'waterOutdoor', sideX, -sideZ),
      spot('out:water:northWestBed', 'out_n_west', 'waterOutdoor', -backX, backZ),
      spot('out:trim:northBush', 'out_n_mid', 'trimOutdoor', 0, backZ),
      spot('out:water:northEastBed', 'out_n_east', 'waterOutdoor', backX, backZ),
      spot('out:sweep:northWest', 'out_nw', 'sweepOutdoor', 0, azN),
      spot('out:sweep:northEast', 'out_ne', 'sweepOutdoor', 0, azN),
    ]

    return buildGraph(yard.kind, fx, fz, nodes, edges, spots)
  }

  if (yard.kind === 'villaLuxury') {
    // 从花瓮南侧横穿，在花瓮与大花坛之间折回绕屋通道。
    const xGap = yard.entryX + 1.5
    const { sideBushX, backBushX } = yard

    const nodes: RawNodeSpec[] = [
      ['out_steps', entCenterX, D + 2.1],
      ['out_path_mid', entCenterX, frontZ],
      ['out_path_south', entCenterX, zFenceLane],
      // 主步道两侧前院观景广场与绕花瓮通口
      ['out_sw_plaza', -xGap, frontZ],
      ['out_se_plaza', xGap, frontZ],
      ['out_sw_view', -xGap, frontZ + 1.5],
      ['out_se_view', xGap, frontZ + 1.5],
      ['out_sw_pass', -xGap, yard.entryZ],
      ['out_se_pass', xGap, yard.entryZ],
      // 南散步道
      ['out_s_w_in', -xGap, azS],
      ['out_s_e_in', xGap, azS],
      ['out_s_west', -frontX, azS],
      ['out_s_east', frontX, azS],
      // 四角
      ['out_sw', -ax, azS],
      ['out_se', ax, azS],
      ['out_nw', -ax, azN],
      ['out_ne', ax, azN],
      // 西散步道
      ['out_w_south', -ax, sideZ],
      ['out_w_mid', -ax, 0],
      ['out_w_north', -ax, -sideZ],
      // 东散步道
      ['out_e_south', ax, sideZ],
      ['out_e_mid', ax, 0],
      ['out_e_north', ax, -sideZ],
      // 北散步道
      ['out_n_west', -backX, azN],
      ['out_n_bw', -backBushX, azN],
      ['out_n_mid', 0, azN],
      ['out_n_be', backBushX, azN],
      ['out_n_east', backX, azN],
    ]

    const edges: RawEdgeSpec[] = [
      ['out_steps', 'out_path_mid'],
      ['out_path_mid', 'out_path_south'],
      ['out_path_mid', 'out_sw_plaza'],
      ['out_path_mid', 'out_se_plaza'],
      ['out_sw_plaza', 'out_sw_view'],
      ['out_se_plaza', 'out_se_view'],
      ['out_sw_plaza', 'out_sw_pass'],
      ['out_se_plaza', 'out_se_pass'],
      ['out_sw_pass', 'out_s_w_in'],
      ['out_se_pass', 'out_s_e_in'],
      ['out_s_w_in', 'out_s_west'],
      ['out_s_west', 'out_sw'],
      ['out_s_e_in', 'out_s_east'],
      ['out_s_east', 'out_se'],
      ['out_sw', 'out_w_south'],
      ['out_w_south', 'out_w_mid'],
      ['out_w_mid', 'out_w_north'],
      ['out_w_north', 'out_nw'],
      ['out_nw', 'out_n_west'],
      ['out_n_west', 'out_n_bw'],
      ['out_n_bw', 'out_n_mid'],
      ['out_n_mid', 'out_n_be'],
      ['out_n_be', 'out_n_east'],
      ['out_n_east', 'out_ne'],
      ['out_ne', 'out_e_north'],
      ['out_e_north', 'out_e_mid'],
      ['out_e_mid', 'out_e_south'],
      ['out_e_south', 'out_se'],
    ]

    const spots: OutdoorChoreSpot[] = [
      spot('out:sweep:pathMid', 'out_path_mid', 'sweepOutdoor', entCenterX, fz),
      spot('out:sweep:pathSouth', 'out_path_south', 'sweepOutdoor', entCenterX, D + STEP_BOTTOM_OFFSET),
      spot('out:inspect:fountainSide', 'out_se_view', 'inspectGarden', frontX, frontZ),
      spot('out:inspect:fountainNorth', 'out_s_east', 'inspectGarden', frontX, frontZ),
      spot('out:trim:topiarySide', 'out_sw_view', 'trimOutdoor', -frontX, frontZ),
      spot('out:water:southWestParterre', 'out_s_west', 'waterOutdoor', -frontX, frontZ),
      spot('out:water:westSouthBed', 'out_w_south', 'waterOutdoor', -sideX, sideZ),
      spot('out:trim:westBush', 'out_w_mid', 'trimOutdoor', -sideBushX, 0),
      spot('out:water:westNorthBed', 'out_w_north', 'waterOutdoor', -sideX, -sideZ),
      spot('out:water:eastSouthBed', 'out_e_south', 'waterOutdoor', sideX, sideZ),
      spot('out:trim:eastBush', 'out_e_mid', 'trimOutdoor', sideBushX, 0),
      spot('out:water:eastNorthBed', 'out_e_north', 'waterOutdoor', sideX, -sideZ),
      spot('out:water:northWestBed', 'out_n_west', 'waterOutdoor', -backX, backZ),
      spot('out:trim:northWestBush', 'out_n_bw', 'trimOutdoor', -backBushX, backZ),
      spot('out:water:northCenterBed', 'out_n_mid', 'waterOutdoor', 0, backZ),
      spot('out:trim:northEastBush', 'out_n_be', 'trimOutdoor', backBushX, backZ),
      spot('out:water:northEastBed', 'out_n_east', 'waterOutdoor', backX, backZ),
      spot('out:sweep:northWest', 'out_nw', 'sweepOutdoor', 0, azN),
      spot('out:sweep:northEast', 'out_ne', 'sweepOutdoor', 0, azN),
    ]

    return buildGraph(yard.kind, fx, fz, nodes, edges, spots)
  }

  if (yard.kind === 'villaPalace') {
    // 宫殿南院分别从内花坛与喷泉、喷泉与外花坛之间穿过。
    const { fountainX, outerX, sideBushX, sideBushZ, backBushX, backOuterX, backOuterBushX } = yard
    const xLaneInner = (frontX + fountainX) / 2
    const xLaneOuter = (fountainX + 1.5 + outerX - 2) / 2

    const nodes: RawNodeSpec[] = [
      ['out_steps', entCenterX, D + 2.1],
      ['out_path_mid', entCenterX, frontZ],
      ['out_path_south', entCenterX, zFenceLane],
      // 南栏杆内侧横廊与两对花坛/喷泉纵廊
      ['out_sw_gate1', -xLaneInner, zFenceLane],
      ['out_se_gate1', xLaneInner, zFenceLane],
      ['out_sw_lane1', -xLaneInner, frontZ],
      ['out_se_lane1', xLaneInner, frontZ],
      ['out_sw_gate2', -xLaneOuter, zFenceLane],
      ['out_se_gate2', xLaneOuter, zFenceLane],
      ['out_sw_lane2', -xLaneOuter, frontZ],
      ['out_se_lane2', xLaneOuter, frontZ],
      // 南散步道
      ['out_s_w_in', -frontX, azS],
      ['out_s_w_l1', -xLaneInner, azS],
      ['out_s_w_fnt', -fountainX, azS],
      ['out_s_w_l2', -xLaneOuter, azS],
      ['out_s_w_out', -outerX, azS],
      ['out_s_e_in', frontX, azS],
      ['out_s_e_l1', xLaneInner, azS],
      ['out_s_e_fnt', fountainX, azS],
      ['out_s_e_l2', xLaneOuter, azS],
      ['out_s_e_out', outerX, azS],
      // 四角
      ['out_sw', -ax, azS],
      ['out_se', ax, azS],
      ['out_nw', -ax, azN],
      ['out_ne', ax, azN],
      // 西散步道
      ['out_w_south', -ax, sideZ],
      ['out_w_ms', -ax, sideBushZ],
      ['out_w_mid', -ax, 0],
      ['out_w_mn', -ax, -sideBushZ],
      ['out_w_north', -ax, -sideZ],
      // 东散步道
      ['out_e_south', ax, sideZ],
      ['out_e_ms', ax, sideBushZ],
      ['out_e_mid', ax, 0],
      ['out_e_mn', ax, -sideBushZ],
      ['out_e_north', ax, -sideZ],
      // 北散步道
      ['out_n_w2', -backOuterX, azN],
      ['out_n_bw2', -backOuterBushX, azN],
      ['out_n_w1', -backX, azN],
      ['out_n_bw1', -backBushX, azN],
      ['out_n_mid', 0, azN],
      ['out_n_be1', backBushX, azN],
      ['out_n_e1', backX, azN],
      ['out_n_be2', backOuterBushX, azN],
      ['out_n_e2', backOuterX, azN],
    ]

    const edges: RawEdgeSpec[] = [
      ['out_steps', 'out_path_mid'],
      ['out_path_mid', 'out_path_south'],
      ['out_path_south', 'out_sw_gate1'],
      ['out_path_south', 'out_se_gate1'],
      ['out_sw_gate1', 'out_sw_lane1'],
      ['out_sw_lane1', 'out_s_w_l1'],
      ['out_sw_gate1', 'out_sw_gate2'],
      ['out_sw_gate2', 'out_sw_lane2'],
      ['out_sw_lane2', 'out_s_w_l2'],
      ['out_se_gate1', 'out_se_lane1'],
      ['out_se_lane1', 'out_s_e_l1'],
      ['out_se_gate1', 'out_se_gate2'],
      ['out_se_gate2', 'out_se_lane2'],
      ['out_se_lane2', 'out_s_e_l2'],
      ['out_s_w_in', 'out_s_w_l1'],
      ['out_s_w_l1', 'out_s_w_fnt'],
      ['out_s_w_fnt', 'out_s_w_l2'],
      ['out_s_w_l2', 'out_s_w_out'],
      ['out_s_w_out', 'out_sw'],
      ['out_s_e_in', 'out_s_e_l1'],
      ['out_s_e_l1', 'out_s_e_fnt'],
      ['out_s_e_fnt', 'out_s_e_l2'],
      ['out_s_e_l2', 'out_s_e_out'],
      ['out_s_e_out', 'out_se'],
      ['out_sw', 'out_w_south'],
      ['out_w_south', 'out_w_ms'],
      ['out_w_ms', 'out_w_mid'],
      ['out_w_mid', 'out_w_mn'],
      ['out_w_mn', 'out_w_north'],
      ['out_w_north', 'out_nw'],
      ['out_nw', 'out_n_w2'],
      ['out_n_w2', 'out_n_bw2'],
      ['out_n_bw2', 'out_n_w1'],
      ['out_n_w1', 'out_n_bw1'],
      ['out_n_bw1', 'out_n_mid'],
      ['out_n_mid', 'out_n_be1'],
      ['out_n_be1', 'out_n_e1'],
      ['out_n_e1', 'out_n_be2'],
      ['out_n_be2', 'out_n_e2'],
      ['out_n_e2', 'out_ne'],
      ['out_ne', 'out_e_north'],
      ['out_e_north', 'out_e_mn'],
      ['out_e_mn', 'out_e_mid'],
      ['out_e_mid', 'out_e_ms'],
      ['out_e_ms', 'out_e_south'],
      ['out_e_south', 'out_se'],
    ]

    const spots: OutdoorChoreSpot[] = [
      spot('out:sweep:pathMid', 'out_path_mid', 'sweepOutdoor', entCenterX, fz),
      spot('out:sweep:pathSouth', 'out_path_south', 'sweepOutdoor', entCenterX, D + STEP_BOTTOM_OFFSET),
      spot('out:inspect:westFountainSide', 'out_sw_lane1', 'inspectGarden', -fountainX, frontZ),
      spot('out:inspect:eastFountainSide', 'out_se_lane1', 'inspectGarden', fountainX, frontZ),
      spot('out:inspect:westFountainNorth', 'out_s_w_fnt', 'inspectGarden', -fountainX, frontZ),
      spot('out:inspect:eastFountainNorth', 'out_s_e_fnt', 'inspectGarden', fountainX, frontZ),
      spot('out:water:southWestInnerBed', 'out_s_w_in', 'waterOutdoor', -frontX, frontZ),
      spot('out:water:southEastInnerBed', 'out_s_e_in', 'waterOutdoor', frontX, frontZ),
      spot('out:water:southWestOuterBed', 'out_s_w_out', 'waterOutdoor', -outerX, frontZ),
      spot('out:water:southEastOuterBed', 'out_s_e_out', 'waterOutdoor', outerX, frontZ),
      spot('out:water:westSouthBed', 'out_w_south', 'waterOutdoor', -sideX, sideZ),
      spot('out:trim:westSouthBush', 'out_w_ms', 'trimOutdoor', -sideBushX, sideBushZ),
      spot('out:water:westMidBed', 'out_w_mid', 'waterOutdoor', -sideX, 0),
      spot('out:trim:westNorthBush', 'out_w_mn', 'trimOutdoor', -sideBushX, -sideBushZ),
      spot('out:water:westNorthBed', 'out_w_north', 'waterOutdoor', -sideX, -sideZ),
      spot('out:water:eastSouthBed', 'out_e_south', 'waterOutdoor', sideX, sideZ),
      spot('out:trim:eastSouthBush', 'out_e_ms', 'trimOutdoor', sideBushX, sideBushZ),
      spot('out:water:eastMidBed', 'out_e_mid', 'waterOutdoor', sideX, 0),
      spot('out:trim:eastNorthBush', 'out_e_mn', 'trimOutdoor', sideBushX, -sideBushZ),
      spot('out:water:eastNorthBed', 'out_e_north', 'waterOutdoor', sideX, -sideZ),
      spot('out:water:northW2', 'out_n_w2', 'waterOutdoor', -backOuterX, backZ),
      spot('out:trim:northBW2', 'out_n_bw2', 'trimOutdoor', -backOuterBushX, backZ),
      spot('out:water:northW1', 'out_n_w1', 'waterOutdoor', -backX, backZ),
      spot('out:trim:northBW1', 'out_n_bw1', 'trimOutdoor', -backBushX, backZ),
      spot('out:water:northMid', 'out_n_mid', 'waterOutdoor', 0, backZ),
      spot('out:trim:northBE1', 'out_n_be1', 'trimOutdoor', backBushX, backZ),
      spot('out:water:northE1', 'out_n_e1', 'waterOutdoor', backX, backZ),
      spot('out:trim:northBE2', 'out_n_be2', 'trimOutdoor', backOuterBushX, backZ),
      spot('out:water:northE2', 'out_n_e2', 'waterOutdoor', backOuterX, backZ),
      spot('out:sweep:northWest', 'out_nw', 'sweepOutdoor', 0, azN),
      spot('out:sweep:northEast', 'out_ne', 'sweepOutdoor', 0, azN),
    ]

    return buildGraph(yard.kind, fx, fz, nodes, edges, spots)
  }

  const _exhaustive: never = yard
  throw new Error(`Unhandled outdoor graph kind: ${String(_exhaustive)}`)
}

type DoorStateEntry = {
  open: boolean
  angle: number
  leaveTimer: number
}

type InnerDoorMeta = {
  readonly key: string
  readonly def: InteriorDoorDef
  readonly wx: number
  readonly wz: number
}

/**
 * 门接近传感器：追踪单个或多个角色相对每扇室内门与南墙入户双开门的距离、推门方向与延迟关闭。
 */
export class DoorTriggerTracker {
  private readonly innerDoors: readonly InnerDoorMeta[]
  private readonly entCenterX: number
  private readonly entWallZ: number
  private readonly entHalfW: number
  private readonly states = new Map<string, DoorStateEntry>()
  private readonly resultMap = new Map<string, number>()
  private readonly singleActorScratch: [
    { wx: number; wz: number; moveDx: number; moveDz: number },
  ] = [{ wx: 0, wz: 0, moveDx: 0, moveDz: 0 }]

  constructor(layout: HouseLayoutDef) {
    const W = layout.width
    const D = layout.depth
    this.entCenterX = (layout.entrance.x + layout.entrance.span / 2) * cellSize - W
    this.entWallZ = D + EXT_WALL_T / 2
    this.entHalfW = (layout.entrance.span * cellSize) / 2
    this.innerDoors = layout.doors.map((def) => ({
      key: doorKeyOf(def),
      def,
      wx: def.axis === 'x' ? (def.x + 0.5) * cellSize - W : def.x * cellSize - W,
      wz: def.axis === 'x' ? def.z * cellSize - D : (def.z + 0.5) * cellSize - D,
    }))
    this.states.set(entranceDoorKey, { open: false, angle: 0, leaveTimer: 0 })
    this.resultMap.set(entranceDoorKey, 0)
    for (const d of this.innerDoors) {
      this.states.set(d.key, { open: false, angle: 0, leaveTimer: 0 })
      this.resultMap.set(d.key, 0)
    }
  }

  reset(): void {
    for (const st of this.states.values()) {
      st.open = false
      st.angle = 0
      st.leaveTimer = 0
    }
    for (const key of this.resultMap.keys()) {
      this.resultMap.set(key, 0)
    }
  }

  evaluate(
    wx: number,
    wz: number,
    moveDx: number,
    moveDz: number,
    dt = 1 / 60,
  ): Map<string, number> {
    const slot = this.singleActorScratch[0]
    slot.wx = wx
    slot.wz = wz
    slot.moveDx = moveDx
    slot.moveDz = moveDz
    return this.evaluateMany(this.singleActorScratch, dt)
  }

  evaluateMany(
    actors: readonly DoorTriggerActor[],
    dt = 1 / 60,
  ): Map<string, number> {
    const stepDt = dt > 0 && Number.isFinite(dt) ? Math.min(dt, 0.25) : 0
    const result = this.resultMap
    const actorCount = actors.length

    // 1. 室内单扇门：取距门最近的角色决定是否推开与推门方向
    for (const door of this.innerDoors) {
      const st = this.states.get(door.key)!
      let minDist = Infinity
      let closest: DoorTriggerActor | null = null
      for (let i = 0; i < actorCount; i++) {
        const a = actors[i]
        const d = Math.hypot(a.wx - door.wx, a.wz - door.wz)
        if (d < minDist) {
          minDist = d
          closest = a
        }
      }

      if (closest && minDist <= INNER_DOOR_ENTER_DIST) {
        st.leaveTimer = 0
        if (!st.open) {
          st.open = true
          st.angle =
            this.computeInnerPushSign(door, closest.wx, closest.wz, closest.moveDx, closest.moveDz) *
            DOOR_OPEN_ANGLE
        }
      } else if (st.open) {
        if (minDist <= INNER_DOOR_LEAVE_DIST) {
          st.leaveTimer = 0
        } else {
          st.leaveTimer += stepDt
          if (st.leaveTimer >= DOOR_CLOSE_DELAY_SEC) {
            st.open = false
            st.angle = 0
            st.leaveTimer = 0
          }
        }
      }
      result.set(door.key, st.angle)
    }

    // 2. 南墙入户双开门（任一角色靠近即双扇向室内内开 +DOOR_OPEN_ANGLE）
    const entSt = this.states.get(entranceDoorKey)!
    let anyEnter = false
    let anyHold = false
    for (let i = 0; i < actorCount; i++) {
      const a = actors[i]
      const entDx = Math.abs(a.wx - this.entCenterX)
      const entDz = Math.abs(a.wz - this.entWallZ)
      if (entDz <= ENTRANCE_ENTER_DZ && entDx <= this.entHalfW + 0.4) {
        anyEnter = true
        anyHold = true
        break
      }
      if (entDz <= ENTRANCE_LEAVE_DZ && entDx <= this.entHalfW + 0.65) {
        anyHold = true
      }
    }

    if (anyEnter) {
      entSt.open = true
      entSt.angle = DOOR_OPEN_ANGLE
      entSt.leaveTimer = 0
    } else if (entSt.open) {
      if (anyHold) {
        entSt.leaveTimer = 0
      } else {
        entSt.leaveTimer += stepDt
        if (entSt.leaveTimer >= DOOR_CLOSE_DELAY_SEC) {
          entSt.open = false
          entSt.angle = 0
          entSt.leaveTimer = 0
        }
      }
    }
    result.set(entranceDoorKey, entSt.angle)

    return result
  }

  private computeInnerPushSign(
    door: InnerDoorMeta,
    wx: number,
    wz: number,
    moveDx: number,
    moveDz: number,
  ): 1 | -1 {
    if (door.def.axis === 'x') {
      // axis === 'x'：向 -Z 推为 +1.536，向 +Z 推为 -1.536
      if (Math.abs(moveDz) > 1e-4) {
        return moveDz < 0 ? 1 : -1
      }
      // 静止时朝角色对侧打开，避免迎面拍打
      return wz >= door.wz ? 1 : -1
    }
    // axis === 'z'：向 +X 推为 +1.536，向 -X 推为 -1.536
    if (Math.abs(moveDx) > 1e-4) {
      return moveDx > 0 ? 1 : -1
    }
    return wx <= door.wx ? 1 : -1
  }
}

function isCellList(avoid: NavCell | readonly NavCell[]): avoid is readonly NavCell[] {
  return Array.isArray(avoid)
}

function isAvoided(avoid: NavAvoid | undefined, x: number, z: number): boolean {
  if (!avoid) return false
  if (!isCellList(avoid)) return avoid.x === x && avoid.z === z
  for (const c of avoid) if (c.x === x && c.z === z) return true
  return false
}

export class InteriorNavigator {
  readonly layout: HouseLayoutDef
  readonly outdoorGraph: OutdoorGraph
  private readonly roomGrid: (RoomDef | null)[][]
  private readonly doorSet: ReadonlySet<string>
  private readonly windowCandidates: readonly WindowChoreCandidate[]
  private readonly doorTracker: DoorTriggerTracker
  private readonly entCenterX: number
  private readonly entStepHalfW: number

  private blocked: boolean[][]
  private furnitureList: readonly PlacedFurniture[] = []
  private furnitureByUid = new Map<number, PlacedFurniture>()

  constructor(layout: HouseLayoutDef) {
    this.layout = layout
    this.outdoorGraph = buildOutdoorGraph(layout)
    this.doorTracker = new DoorTriggerTracker(layout)
    this.entCenterX = (layout.entrance.x + layout.entrance.span / 2) * cellSize - layout.width
    this.entStepHalfW = (layout.entrance.span * cellSize + 0.8) / 2

    this.roomGrid = Array.from({ length: layout.depth }, (_, z) =>
      Array.from({ length: layout.width }, (_, x) => roomAtCell(layout, x, z) ?? null),
    )
    this.blocked = Array.from({ length: layout.depth }, () =>
      Array.from({ length: layout.width }, () => false),
    )

    const doors = new Set<string>()
    for (const d of layout.doors) doors.add(doorKeyOf(d))
    this.doorSet = doors

    this.windowCandidates = this.buildWindowCandidates()
  }

  private buildWindowCandidates(): WindowChoreCandidate[] {
    const W = this.layout.width
    const D = this.layout.depth
    const out: WindowChoreCandidate[] = []
    for (const win of this.layout.windows) {
      const mid = win.offset + Math.floor(win.span / 2)
      let x = 0
      let z = 0
      let faceYaw = 0
      if (win.wall === 'north') {
        x = mid
        z = 0
        faceYaw = Math.PI
      } else if (win.wall === 'south') {
        x = mid
        z = D - 1
        faceYaw = 0
      } else if (win.wall === 'west') {
        x = 0
        z = mid
        faceYaw = -Math.PI / 2
      } else {
        x = W - 1
        z = mid
        faceYaw = Math.PI / 2
      }
      if (x >= 0 && x < W && z >= 0 && z < D && this.roomGrid[z][x]) {
        out.push({
          key: `chore:inspectWindow:${win.wall}:${win.offset}`,
          x,
          z,
          faceYaw,
        })
      }
    }
    return out
  }

  rebuild(interior: HouseInterior, blockedExtra?: ReadonlyArray<{ x: number; z: number }>): void {
    const W = this.layout.width
    const D = this.layout.depth
    for (let z = 0; z < D; z++) {
      for (let x = 0; x < W; x++) {
        this.blocked[z][x] = false
      }
    }

    this.furnitureList = interior.furniture
    this.furnitureByUid.clear()

    for (const placed of interior.furniture) {
      this.furnitureByUid.set(placed.uid, placed)
      const def = Object.hasOwn(furnitureById, placed.id) ? furnitureById[placed.id] : undefined
      if (!def || def.layer !== 'solid') continue
      const { w, d } = furnitureSpan(def, placed.turn)
      for (let dz = 0; dz < d; dz++) {
        for (let dx = 0; dx < w; dx++) {
          const cx = placed.x + dx
          const cz = placed.z + dz
          if (cx >= 0 && cx < W && cz >= 0 && cz < D) {
            this.blocked[cz][cx] = true
          }
        }
      }
    }

    if (blockedExtra) {
      for (const cell of blockedExtra) {
        if (
          Number.isInteger(cell.x) &&
          Number.isInteger(cell.z) &&
          cell.x >= 0 &&
          cell.x < W &&
          cell.z >= 0 &&
          cell.z < D
        ) {
          this.blocked[cell.z][cell.x] = true
        }
      }
    }
  }

  isCellWalkable(x: number, z: number): boolean {
    if (!Number.isInteger(x) || !Number.isInteger(z)) return false
    if (x < 0 || x >= this.layout.width || z < 0 || z >= this.layout.depth) return false
    if (!this.roomGrid[z][x]) return false
    return !this.blocked[z][x]
  }

  entranceGroundY(wz: number): number {
    return entranceGroundYForDepth(this.layout.depth, wz)
  }

  isOutdoor(wx: number, wz: number): boolean {
    return isOutdoorPosition(this.layout, wx, wz)
  }

  groundYAt(wx: number, wz: number): number {
    return groundYForPosition(this.layout, wx, wz)
  }

  isOnEntranceSteps(wx: number, wz: number): boolean {
    return (
      Math.abs(wx - this.entCenterX) <= this.entStepHalfW &&
      wz > this.layout.depth + 0.5 &&
      wz < this.layout.depth + 2.2
    )
  }

  evaluateDoorTriggers(
    wx: number,
    wz: number,
    moveDx: number,
    moveDz: number,
    dt = 1 / 60,
  ): Map<string, number> {
    return this.doorTracker.evaluate(wx, wz, moveDx, moveDz, dt)
  }

  evaluateDoorTriggersMany(
    actors: readonly DoorTriggerActor[],
    dt = 1 / 60,
  ): Map<string, number> {
    return this.doorTracker.evaluateMany(actors, dt)
  }

  resetDoorTriggers(): void {
    this.doorTracker.reset()
  }

  getWindowCandidates(): readonly WindowChoreCandidate[] {
    return this.windowCandidates
  }

  getFurnitureList(): readonly PlacedFurniture[] {
    return this.furnitureList
  }

  getFurnitureByUid(uid: number): PlacedFurniture | undefined {
    return this.furnitureByUid.get(uid)
  }

  getRoomIdAtCell(x: number, z: number): string | null {
    return this.roomGrid[z]?.[x]?.id ?? null
  }

  canStepBetweenCells(x1: number, z1: number, x2: number, z2: number): boolean {
    return this.canStepBetween(x1, z1, x2, z2)
  }

  getAdjacentWalkableCells(cell: { readonly x: number; readonly z: number }): Array<{ x: number; z: number }> {
    const out: Array<{ x: number; z: number }> = []
    for (const dir of ORTHO_DIRS) {
      const nx = cell.x + dir.dx
      const nz = cell.z + dir.dz
      if (this.isCellWalkable(nx, nz) && this.canStepBetween(cell.x, cell.z, nx, nz)) {
        out.push({ x: nx, z: nz })
      }
    }
    return out
  }

  /**
   * 为让路者寻找最近的让路格并返回路径（BFS，从 `fromCell` 起；已站在合适的格上时返回该格）。
   * - 让路格不得在对方剩余路线 `route`（自对方所在格起，按经过顺序）上，也不得是对方所在格；
   * - 对方没有剩余路线时，让路格与对方的距离须不小于 `minPeerDist`；
   * - 搜索不穿过对方所在格。途经路线上的格时，须比对方早到两格以上，或正沿路线远离对方；
   * - `others` 为其他同伴所在格，不可选为让路格，也不可穿过。
   */
  findYieldPath(
    fromCell: { readonly x: number; readonly z: number },
    route: readonly { readonly x: number; readonly z: number }[],
    peerCell: { readonly x: number; readonly z: number },
    peerWx: number,
    peerWz: number,
    minPeerDist: number,
    others?: NavAvoid,
  ): NavPoint[] | null {
    const peerIsMoving = route.length > 1
    const routeIndex = new Map<string, number>()
    for (let i = 0; i < route.length; i++) {
      const key = cellKey(route[i].x, route[i].z)
      if (!routeIndex.has(key)) routeIndex.set(key, i)
    }
    const peerKey = cellKey(peerCell.x, peerCell.z)
    const startKey = cellKey(fromCell.x, fromCell.z)
    const startIndex = routeIndex.get(startKey) ?? Infinity

    type Node = { x: number; z: number; depth: number; prev: Node | null }
    const queue: Node[] = [{ x: fromCell.x, z: fromCell.z, depth: 0, prev: null }]
    const visited = new Set<string>([startKey])
    let head = 0
    while (head < queue.length) {
      const cur = queue[head++]
      const key = cellKey(cur.x, cur.z)
      let suitable =
        key !== peerKey &&
        !routeIndex.has(key) &&
        !isAvoided(others, cur.x, cur.z) &&
        this.isCellWalkable(cur.x, cur.z)
      if (suitable && !peerIsMoving) {
        const { wx, wz } = cellToWorld(this.layout, cur.x, cur.z)
        suitable = Math.hypot(wx - peerWx, wz - peerWz) >= minPeerDist
      }
      if (suitable) {
        const chain: Array<{ x: number; z: number }> = []
        for (let node: Node | null = cur; node; node = node.prev) chain.push({ x: node.x, z: node.z })
        return this.cellsToWaypoints(chain.reverse())
      }
      for (const dir of ORTHO_DIRS) {
        const nx = cur.x + dir.dx
        const nz = cur.z + dir.dz
        const nk = cellKey(nx, nz)
        if (visited.has(nk) || nk === peerKey || isAvoided(others, nx, nz)) continue
        if (!this.isCellWalkable(nx, nz) || !this.canStepBetween(cur.x, cur.z, nx, nz)) continue
        const index = routeIndex.get(nk)
        if (index !== undefined && index < cur.depth + 3 && index <= startIndex) continue
        visited.add(nk)
        queue.push({ x: nx, z: nz, depth: cur.depth + 1, prev: cur })
      }
    }
    return null
  }

  findIndoorPath(
    startCell: { readonly x: number; readonly z: number },
    goalCell: { readonly x: number; readonly z: number },
    avoidCell?: NavAvoid,
  ): NavPoint[] | null {
    return this.findIndoorCellPath(
      { x: startCell.x, z: startCell.z },
      { x: goalCell.x, z: goalCell.z },
      avoidCell,
    )
  }

  /**
   * 计算室内两点之间的最短格步数（不可达返回 -1）。
   */
  findIndoorCellStepCount(
    startCell: { readonly x: number; readonly z: number },
    goalCell: { readonly x: number; readonly z: number },
    maxSteps = 64,
  ): number {
    if (!this.isCellWalkable(goalCell.x, goalCell.z)) return -1
    if (startCell.x === goalCell.x && startCell.z === goalCell.z) return 0
    const startKey = cellKey(startCell.x, startCell.z)
    const goalKey = cellKey(goalCell.x, goalCell.z)
    const visited = new Set<string>([startKey])
    const queue: Array<{ x: number; z: number; d: number }> = [
      { x: startCell.x, z: startCell.z, d: 0 },
    ]
    let head = 0
    while (head < queue.length) {
      const cur = queue[head++]
      if (cur.d >= maxSteps) continue
      for (const dir of ORTHO_DIRS) {
        const nx = cur.x + dir.dx
        const nz = cur.z + dir.dz
        if (!this.isCellWalkable(nx, nz)) continue
        if (!this.canStepBetween(cur.x, cur.z, nx, nz)) continue
        const nk = cellKey(nx, nz)
        if (nk === goalKey) return cur.d + 1
        if (visited.has(nk)) continue
        visited.add(nk)
        queue.push({ x: nx, z: nz, d: cur.d + 1 })
      }
    }
    return -1
  }

  /**
   * 为卧室床挑选上床站位格：
   * 1. 优先同房间紧邻床周边的可达格（先左右两侧、再床尾、再床头兜底），优先避开 `avoidCell`；
   * 2. 若床四周全被堵住，回退到同房间 `reachable.indoorCells` 中距床中心欧氏距离最近的可站立格（优先避开 `avoidCell`）；
   * 3. 若连床所在房间的入口也被堵死，回退到全屋 `reachable.indoorCells` 中距床中心欧氏距离最近的可站立格（优先避开 `avoidCell`）。
   */
  findBedApproachCell(
    placed: PlacedFurniture,
    reachable: ReachableSet,
    avoidCell?: NavAvoid,
  ): BedApproachResult | null {
    const def = Object.hasOwn(furnitureById, placed.id) ? furnitureById[placed.id] : undefined
    if (!def || def.sub !== 'bedroomBed') return null
    const turn = ((placed.turn % 4) + 4) % 4
    const { w, d } = furnitureSpan(def, turn)
    const bedRoom = this.roomGrid[placed.z]?.[placed.x]
    if (!bedRoom) return null

    const W = this.layout.width
    const D = this.layout.depth
    const minWx = placed.x * cellSize - W
    const maxWx = (placed.x + w) * cellSize - W
    const minWz = placed.z * cellSize - D
    const maxWz = (placed.z + d) * cellSize - D
    const centerWx = (minWx + maxWx) / 2
    const centerWz = (minWz + maxWz) / 2

    const isUsableAdjacent = (x: number, z: number, skipAvoid: boolean): boolean =>
      this.isCellWalkable(x, z) &&
      reachable.indoorCells.has(cellKey(x, z)) &&
      this.roomGrid[z]?.[x]?.id === bedRoom.id &&
      (!skipAvoid || !isAvoided(avoidCell, x, z))

    // 1. 优先紧邻床周边的同房间可达格（左右两侧 -> 床尾 -> 床头兜底）
    const sidePriority: number[][] = [
      [(turn + 1) % 4, (turn + 3) % 4],
      [turn],
      [(turn + 2) % 4],
    ]

    for (const skipAvoid of [true, false]) {
      for (const turns of sidePriority) {
        const edgeCells: Array<{ x: number; z: number }> = []
        for (const t of turns) {
          for (const c of collectEdgeCells(placed.x, placed.z, w, d, t)) {
            if (isUsableAdjacent(c.x, c.z, skipAvoid)) edgeCells.push(c)
          }
        }
        if (edgeCells.length > 0) {
          const chosen = pickCentermostCell(edgeCells, centerWx, centerWz, this.layout)
          const pt = this.indoorPointForCell(chosen.x, chosen.z)
          const targetX = clamp(pt.wx, minWx, maxWx)
          const targetZ = clamp(pt.wz, minWz, maxWz)
          const faceYaw = yawBetween(
            pt.wx,
            pt.wz,
            targetX,
            targetZ,
            yawBetween(pt.wx, pt.wz, centerWx, centerWz),
          )
          return { cell: chosen, point: pt, faceYaw }
        }
      }
    }

    // 2. 同房间最近可达格 -> 3. 全屋最近可达格（均优先避开 avoidCell）
    const pickNearestReachable = (
      sameRoomOnly: boolean,
      skipAvoid: boolean,
    ): BedApproachResult | null => {
      let bestCell: { x: number; z: number } | null = null
      let bestD2 = Infinity
      for (const key of reachable.indoorCells) {
        const comma = key.indexOf(',')
        const x = Number(key.slice(0, comma))
        const z = Number(key.slice(comma + 1))
        if (!this.isCellWalkable(x, z)) continue
        if (sameRoomOnly && this.roomGrid[z]?.[x]?.id !== bedRoom.id) continue
        if (skipAvoid && isAvoided(avoidCell, x, z)) continue
        const { wx, wz } = cellToWorld(this.layout, x, z)
        const d2 = (wx - centerWx) ** 2 + (wz - centerWz) ** 2
        if (d2 < bestD2) {
          bestD2 = d2
          bestCell = { x, z }
        }
      }
      if (!bestCell) return null
      const pt = this.indoorPointForCell(bestCell.x, bestCell.z)
      const faceYaw = yawBetween(pt.wx, pt.wz, centerWx, centerWz)
      return { cell: bestCell, point: pt, faceYaw }
    }

    return (
      pickNearestReachable(true, true) ??
      pickNearestReachable(true, false) ??
      pickNearestReachable(false, true) ??
      pickNearestReachable(false, false)
    )
  }

  /**
   * 室内相邻两格之间是否允许直接通行（同房间直接通，跨房仅经 layout.doors 连通）。
   */
  private canStepBetween(x1: number, z1: number, x2: number, z2: number): boolean {
    const r1 = this.roomGrid[z1]?.[x1]
    const r2 = this.roomGrid[z2]?.[x2]
    if (!r1 || !r2) return false
    if (r1.id === r2.id) return true
    if (z1 === z2 && Math.abs(x1 - x2) === 1) {
      const mx = Math.max(x1, x2)
      return this.doorSet.has(`z:${mx},${z1}`)
    }
    if (x1 === x2 && Math.abs(z1 - z2) === 1) {
      const mz = Math.max(z1, z2)
      return this.doorSet.has(`x:${x1},${mz}`)
    }
    return false
  }

  private getDoorBetween(
    x1: number,
    z1: number,
    x2: number,
    z2: number,
  ): { doorKey: string; wx: number; wz: number; pushSign: 1 | -1 } | null {
    const r1 = this.roomGrid[z1]?.[x1]
    const r2 = this.roomGrid[z2]?.[x2]
    if (!r1 || !r2 || r1.id === r2.id) return null
    const W = this.layout.width
    const D = this.layout.depth
    if (z1 === z2 && Math.abs(x1 - x2) === 1) {
      const mx = Math.max(x1, x2)
      const key = `z:${mx},${z1}`
      if (!this.doorSet.has(key)) return null
      return {
        doorKey: key,
        wx: mx * cellSize - W,
        wz: (z1 + 0.5) * cellSize - D,
        pushSign: x2 > x1 ? 1 : -1,
      }
    }
    if (x1 === x2 && Math.abs(z1 - z2) === 1) {
      const mz = Math.max(z1, z2)
      const key = `x:${x1},${mz}`
      if (!this.doorSet.has(key)) return null
      return {
        doorKey: key,
        wx: (x1 + 0.5) * cellSize - W,
        wz: mz * cellSize - D,
        pushSign: z2 < z1 ? 1 : -1,
      }
    }
    return null
  }

  private entranceInnerCells(): Array<{ x: number; z: number }> {
    const { entrance } = this.layout
    const cells: Array<{ x: number; z: number }> = []
    for (let i = 0; i < entrance.span; i++) {
      cells.push({ x: entrance.x + i, z: entrance.z })
    }
    return cells
  }

  private indoorPointForCell(x: number, z: number): NavPoint {
    const { wx, wz } = cellToWorld(this.layout, x, z)
    return { wx, wz, y: 0, zone: 'indoor', cell: { x, z } }
  }

  private outdoorPointForNode(node: OutdoorNode): NavPoint {
    return { wx: node.wx, wz: node.wz, y: OUTDOOR_GROUND_Y, zone: 'outdoor' }
  }

  private nearestOutdoorNode(wx: number, wz: number): OutdoorNode {
    let best = this.outdoorGraph.nodeList[0]
    let bestD2 = Infinity
    for (const node of this.outdoorGraph.nodeList) {
      const dx = node.wx - wx
      const dz = node.wz - wz
      const d2 = dx * dx + dz * dz
      if (d2 < bestD2) {
        bestD2 = d2
        best = node
      }
    }
    return best
  }

  /**
   * 4 层防卡死核心（层 1）：全屋 BFS 返回当前可达室内格集合及是否可达室外庭院。
   */
  computeReachable(start: NavPoint): ReachableSet {
    const indoorCells = new Set<string>()
    const queue: Array<{ x: number; z: number }> = []

    const pushSeed = (x: number, z: number) => {
      if (!this.isCellWalkable(x, z)) return
      const key = cellKey(x, z)
      if (indoorCells.has(key)) return
      indoorCells.add(key)
      queue.push({ x, z })
    }

    if (start.zone === 'outdoor') {
      for (const c of this.entranceInnerCells()) {
        pushSeed(c.x, c.z)
      }
    } else {
      const raw = start.cell ?? worldToCell(this.layout, start.wx, start.wz)
      const sx = clamp(raw.x, 0, this.layout.width - 1)
      const sz = clamp(raw.z, 0, this.layout.depth - 1)
      if (this.isCellWalkable(sx, sz)) {
        pushSeed(sx, sz)
      } else {
        // 起点格被刚落位的家具覆盖时，允许从紧邻的连通可站立格起搜
        for (const dir of ORTHO_DIRS) {
          const nx = sx + dir.dx
          const nz = sz + dir.dz
          if (this.isCellWalkable(nx, nz) && this.canStepBetween(sx, sz, nx, nz)) {
            pushSeed(nx, nz)
          }
        }
      }
    }

    let head = 0
    while (head < queue.length) {
      const cur = queue[head++]
      for (const dir of ORTHO_DIRS) {
        const nx = cur.x + dir.dx
        const nz = cur.z + dir.dz
        if (!this.isCellWalkable(nx, nz)) continue
        if (!this.canStepBetween(cur.x, cur.z, nx, nz)) continue
        const k = cellKey(nx, nz)
        if (indoorCells.has(k)) continue
        indoorCells.add(k)
        queue.push({ x: nx, z: nz })
      }
    }

    let canReachOutdoor = start.zone === 'outdoor'
    if (!canReachOutdoor) {
      for (const c of this.entranceInnerCells()) {
        if (indoorCells.has(cellKey(c.x, c.z))) {
          canReachOutdoor = true
          break
        }
      }
    }

    return {
      indoorCells,
      canReachOutdoor,
      componentSize: indoorCells.size,
    }
  }

  /**
   * 4 层防卡死核心（层 2）：寻最近安全可站立点。
   * - 室外坐标直接吸附最近室外图节点；
   * - 室内先沿连通片 BFS 找最近可站立空格；
   * - 若当前连通片全被 `solid` 家具塞满无格可站，回退到受 `doorClearanceCells` 永久保护的南大门内侧净空格。
   */
  findNearestSafeCell(wx: number, wz: number): NavPoint {
    if (this.isOutdoor(wx, wz)) {
      const node = this.nearestOutdoorNode(wx, wz)
      return this.outdoorPointForNode(node)
    }

    const raw = worldToCell(this.layout, wx, wz)
    const sx = clamp(raw.x, 0, this.layout.width - 1)
    const sz = clamp(raw.z, 0, this.layout.depth - 1)
    if (this.isCellWalkable(sx, sz)) {
      return this.indoorPointForCell(sx, sz)
    }

    // BFS 沿室内门洞/同房间边界找最近的可站立空格（允许从被占起点格踏出）
    const visited = new Set<string>([cellKey(sx, sz)])
    const queue: Array<{ x: number; z: number }> = [{ x: sx, z: sz }]
    let head = 0
    while (head < queue.length) {
      const cur = queue[head++]
      for (const dir of ORTHO_DIRS) {
        const nx = cur.x + dir.dx
        const nz = cur.z + dir.dz
        if (nx < 0 || nx >= this.layout.width || nz < 0 || nz >= this.layout.depth) continue
        if (!this.roomGrid[nz][nx]) continue
        if (!this.canStepBetween(cur.x, cur.z, nx, nz)) continue
        const k = cellKey(nx, nz)
        if (visited.has(k)) continue
        visited.add(k)
        if (this.isCellWalkable(nx, nz)) {
          return this.indoorPointForCell(nx, nz)
        }
        queue.push({ x: nx, z: nz })
      }
    }

    // 终极安全回退：受 doorClearanceCells 永久保护的南大门内侧净空格
    const entCells = this.entranceInnerCells()
    for (const c of entCells) {
      if (this.isCellWalkable(c.x, c.z)) {
        return this.indoorPointForCell(c.x, c.z)
      }
    }
    const fallback = entCells[0] ?? { x: this.layout.entrance.x, z: this.layout.entrance.z }
    return this.indoorPointForCell(fallback.x, fallback.z)
  }

  /**
   * 室内 4-邻域 A* 寻路，并在跨越室内门洞时自动插入门中线过渡点防斜切蹭门框。
   */
  private findIndoorCellPath(
    startCell: { x: number; z: number },
    goalCell: { x: number; z: number },
    avoidCell?: NavAvoid,
  ): NavPoint[] | null {
    if (!this.isCellWalkable(goalCell.x, goalCell.z)) return null
    if (isAvoided(avoidCell, goalCell.x, goalCell.z)) return null
    if (startCell.x === goalCell.x && startCell.z === goalCell.z) {
      return [this.indoorPointForCell(goalCell.x, goalCell.z)]
    }

    const startKey = cellKey(startCell.x, startCell.z)
    const goalKey = cellKey(goalCell.x, goalCell.z)

    const gScore = new Map<string, number>([[startKey, 0]])
    const fScore = new Map<string, number>([
      [startKey, Math.abs(goalCell.x - startCell.x) + Math.abs(goalCell.z - startCell.z)],
    ])
    const cameFrom = new Map<string, { x: number; z: number }>()
    const openSet = new Set<string>([startKey])
    const coords = new Map<string, { x: number; z: number }>([[startKey, startCell]])
    const closed = new Set<string>()

    while (openSet.size > 0) {
      let curKey = ''
      let bestF = Infinity
      for (const k of openSet) {
        const f = fScore.get(k) ?? Infinity
        if (f < bestF) {
          bestF = f
          curKey = k
        }
      }
      if (!curKey) break
      if (curKey === goalKey) {
        const cellChain: Array<{ x: number; z: number }> = []
        let traceKey = goalKey
        let traceCoord: { x: number; z: number } | undefined = goalCell
        while (traceCoord) {
          cellChain.push(traceCoord)
          const prev = cameFrom.get(traceKey)
          if (!prev) break
          traceCoord = prev
          traceKey = cellKey(prev.x, prev.z)
        }
        cellChain.reverse()
        return this.cellsToWaypoints(cellChain)
      }

      openSet.delete(curKey)
      closed.add(curKey)
      const cur = coords.get(curKey)!
      const curG = gScore.get(curKey) ?? Infinity

      for (const dir of ORTHO_DIRS) {
        const nx = cur.x + dir.dx
        const nz = cur.z + dir.dz
        if (!this.isCellWalkable(nx, nz)) continue
        if (isAvoided(avoidCell, nx, nz)) continue
        if (!this.canStepBetween(cur.x, cur.z, nx, nz)) continue
        const nk = cellKey(nx, nz)
        if (closed.has(nk)) continue
        const tentativeG = curG + 1
        if (tentativeG < (gScore.get(nk) ?? Infinity)) {
          cameFrom.set(nk, cur)
          gScore.set(nk, tentativeG)
          fScore.set(nk, tentativeG + Math.abs(goalCell.x - nx) + Math.abs(goalCell.z - nz))
          coords.set(nk, { x: nx, z: nz })
          openSet.add(nk)
        }
      }
    }

    return null
  }

  /**
   * 将室内格序列转换为世界路径点：
   * - 过室内门洞时强制保留门前格、插入门中线过渡点（附 doorKey 与 pushSign）、保留门后格；
   * - 同房间直线段保留拐点，去冗余共线中间点。
   */
  private cellsToWaypoints(cells: readonly { x: number; z: number }[]): NavPoint[] {
    if (cells.length === 0) return []
    const raw: Array<NavPoint & { locked?: boolean }> = []
    for (let i = 0; i < cells.length; i++) {
      const c = cells[i]
      const pt = this.indoorPointForCell(c.x, c.z)
      let locked = i === 0 || i === cells.length - 1
      if (i > 0) {
        const prev = cells[i - 1]
        const door = this.getDoorBetween(prev.x, prev.z, c.x, c.z)
        if (door) {
          if (raw.length > 0) raw[raw.length - 1].locked = true
          raw.push({
            wx: door.wx,
            wz: door.wz,
            y: 0,
            zone: 'indoor',
            doorKey: door.doorKey,
            pushSign: door.pushSign,
            locked: true,
          })
          locked = true
        }
      }
      raw.push({ ...pt, locked })
    }

    // 抽稀非锁定的共线中间点
    const out: NavPoint[] = []
    for (let i = 0; i < raw.length; i++) {
      const cur = raw[i]
      if (cur.locked || i === 0 || i === raw.length - 1) {
        out.push(stripLocked(cur))
        continue
      }
      const prev = out[out.length - 1]
      const next = raw[i + 1]
      const dx1 = cur.wx - prev.wx
      const dz1 = cur.wz - prev.wz
      const dx2 = next.wx - cur.wx
      const dz2 = next.wz - cur.wz
      const cross = Math.abs(dx1 * dz2 - dz1 * dx2)
      const dot = dx1 * dx2 + dz1 * dz2
      if (cross < 1e-4 && dot > 0) {
        continue
      }
      out.push(stripLocked(cur))
    }
    return out
  }

  /**
   * 室外庭院节点图 A* 寻路。
   */
  private findOutdoorNodePath(startId: string, goalId: string): NavPoint[] | null {
    const startNode = this.outdoorGraph.nodes[startId]
    const goalNode = this.outdoorGraph.nodes[goalId]
    if (!startNode || !goalNode) return null
    if (startId === goalId) return [this.outdoorPointForNode(goalNode)]

    const heuristic = (a: OutdoorNode, b: OutdoorNode) =>
      Math.hypot(a.wx - b.wx, a.wz - b.wz)

    const gScore = new Map<string, number>([[startId, 0]])
    const fScore = new Map<string, number>([[startId, heuristic(startNode, goalNode)]])
    const cameFrom = new Map<string, string>()
    const openSet = new Set<string>([startId])
    const closed = new Set<string>()

    while (openSet.size > 0) {
      let curId = ''
      let bestF = Infinity
      for (const id of openSet) {
        const f = fScore.get(id) ?? Infinity
        if (f < bestF) {
          bestF = f
          curId = id
        }
      }
      if (!curId) break
      if (curId === goalId) {
        const chain: NavPoint[] = []
        let trace: string | undefined = goalId
        while (trace) {
          chain.push(this.outdoorPointForNode(this.outdoorGraph.nodes[trace]))
          trace = cameFrom.get(trace)
        }
        chain.reverse()
        return chain
      }

      openSet.delete(curId)
      closed.add(curId)
      const curNode = this.outdoorGraph.nodes[curId]
      const curG = gScore.get(curId) ?? Infinity

      for (const nbId of curNode.neighbors) {
        if (closed.has(nbId)) continue
        const nbNode = this.outdoorGraph.nodes[nbId]
        if (!nbNode) continue
        const tentativeG = curG + heuristic(curNode, nbNode)
        if (tentativeG < (gScore.get(nbId) ?? Infinity)) {
          cameFrom.set(nbId, curId)
          gScore.set(nbId, tentativeG)
          fScore.set(nbId, tentativeG + heuristic(nbNode, goalNode))
          openSet.add(nbId)
        }
      }
    }

    return null
  }

  /**
   * 跨南门台阶过渡路径点序列（`outbound = true` 表示出户，`false` 表示进屋）。
   */
  private entranceBridgeWaypoints(outbound: boolean): NavPoint[] {
    const D = this.layout.depth
    const cx = this.entCenterX
    const pts: NavPoint[] = [
      { wx: cx, wz: D - 0.75, y: 0, zone: 'indoor', doorKey: entranceDoorKey, pushSign: 1 },
      { wx: cx, wz: D + EXT_WALL_T / 2, y: 0, zone: 'indoor', doorKey: entranceDoorKey, pushSign: 1 },
      { wx: cx, wz: D + STEP_TOP_OFFSET, y: 0, zone: 'outdoor', doorKey: entranceDoorKey, pushSign: 1 },
      {
        wx: cx,
        wz: D + (STEP_TOP_OFFSET + STEP_BOTTOM_OFFSET) / 2,
        y: this.entranceGroundY(D + (STEP_TOP_OFFSET + STEP_BOTTOM_OFFSET) / 2),
        zone: 'outdoor',
      },
      { wx: cx, wz: D + 2.1, y: OUTDOOR_GROUND_Y, zone: 'outdoor' },
    ]
    return outbound ? pts : pts.reverse()
  }

  /**
   * 统一双域 A* 寻路：支持 室内↔室内、室外↔室外、室内→室外、室外→室内 四种域切换；
   * 传入 `avoidCell`（单格或多格）时室内段严格绕开，绝不规划穿过对方的路线。
   */
  findPath(
    start: NavPoint,
    goal: NavPoint,
    avoidCell?: NavAvoid,
  ): NavPoint[] | null {
    if (start.zone === 'indoor' && goal.zone === 'indoor') {
      const sCell = this.resolveIndoorStartCell(start)
      const gCell = goal.cell ?? worldToCell(this.layout, goal.wx, goal.wz)
      return this.findIndoorCellPath(sCell, gCell, avoidCell)
    }

    if (start.zone === 'outdoor' && goal.zone === 'outdoor') {
      const sNode = this.nearestOutdoorNode(start.wx, start.wz)
      const gNode = this.nearestOutdoorNode(goal.wx, goal.wz)
      const nodePath = this.findOutdoorNodePath(sNode.id, gNode.id)
      if (!nodePath) return null
      return appendGoalIfNeeded(nodePath, goal)
    }

    if (start.zone === 'indoor' && goal.zone === 'outdoor') {
      const sCell = this.resolveIndoorStartCell(start)
      const entCell = this.pickBestEntranceCell(sCell, avoidCell)
      if (!entCell) return null
      const indoorPart = this.findIndoorCellPath(sCell, entCell, avoidCell)
      if (!indoorPart) return null
      const gNode = this.nearestOutdoorNode(goal.wx, goal.wz)
      const outdoorPart = this.findOutdoorNodePath(this.outdoorGraph.stepsNodeId, gNode.id)
      if (!outdoorPart) return null
      const bridge = this.entranceBridgeWaypoints(true)
      return appendGoalIfNeeded(concatWaypoints(indoorPart, bridge, outdoorPart), goal)
    }

    // outdoor -> indoor
    const sNode = this.nearestOutdoorNode(start.wx, start.wz)
    const outdoorPart = this.findOutdoorNodePath(sNode.id, this.outdoorGraph.stepsNodeId)
    if (!outdoorPart) return null
    const gCell = goal.cell ?? worldToCell(this.layout, goal.wx, goal.wz)
    const entCell = this.pickBestEntranceCell(gCell, avoidCell)
    if (!entCell) return null
    const indoorPart = this.findIndoorCellPath(entCell, gCell, avoidCell)
    if (!indoorPart) return null
    const bridge = this.entranceBridgeWaypoints(false)
    return concatWaypoints(outdoorPart, bridge, indoorPart)
  }

  private resolveIndoorStartCell(start: NavPoint): { x: number; z: number } {
    const raw = start.cell ?? worldToCell(this.layout, start.wx, start.wz)
    return {
      x: clamp(raw.x, 0, this.layout.width - 1),
      z: clamp(raw.z, 0, this.layout.depth - 1),
    }
  }

  private pickBestEntranceCell(
    refCell: { x: number; z: number },
    avoidCell?: NavAvoid,
  ): { x: number; z: number } | null {
    const candidates = this.entranceInnerCells().filter(
      (c) =>
        this.isCellWalkable(c.x, c.z) && !isAvoided(avoidCell, c.x, c.z),
    )
    if (candidates.length === 0) return null
    candidates.sort(
      (a, b) =>
        Math.abs(a.x - refCell.x) +
        Math.abs(a.z - refCell.z) -
        (Math.abs(b.x - refCell.x) + Math.abs(b.z - refCell.z)),
    )
    return candidates[0]
  }

  /**
   * 校验当前正在执行/前往的家具互动目标是否仍然有效（未被删移、站位格仍可站立）。
   */
  isFurnitureTargetStillValid(target: RobotTarget): boolean {
    if (target.kind !== 'furniture' || target.furnitureUid === undefined) return true
    const placed = this.furnitureByUid.get(target.furnitureUid)
    if (!placed || placed.id !== target.furnitureId) return false
    const cell = target.point.cell
    if (!cell || !this.isCellWalkable(cell.x, cell.z)) return false
    const def = Object.hasOwn(furnitureById, placed.id) ? furnitureById[placed.id] : undefined
    if (!def) return false
    const spec = resolveFurnitureInteraction(def)
    if (!spec) return false
    const { w, d } = furnitureSpan(def, placed.turn)
    // 检查站位格是否仍在家具周边/内部（防止家具原地旋转或平移后脱节）
    if (def.layer === 'floor') {
      return cell.x >= placed.x && cell.x < placed.x + w && cell.z >= placed.z && cell.z < placed.z + d
    }
    if (def.layer === 'wall') {
      const inOwn =
        cell.x >= placed.x && cell.x < placed.x + w && cell.z >= placed.z && cell.z < placed.z + d
      if (inOwn) return true
      const dir = TURN_DIRS[((placed.turn % 4) + 4) % 4]
      const bx = cell.x - dir.dx
      const bz = cell.z - dir.dz
      return bx >= placed.x && bx < placed.x + w && bz >= placed.z && bz < placed.z + d
    }
    const nearX = clamp(cell.x, placed.x, placed.x + w - 1)
    const nearZ = clamp(cell.z, placed.z, placed.z + d - 1)
    return Math.abs(cell.x - nearX) + Math.abs(cell.z - nearZ) === 1
  }

  /**
   * 为单件已摆放家具推导最佳可达互动站位格与精确面朝角 `faceYaw`。
   */
  private buildFurnitureTarget(
    placed: PlacedFurniture,
    reachable: ReachableSet,
  ): RobotTarget | null {
    const def = Object.hasOwn(furnitureById, placed.id) ? furnitureById[placed.id] : undefined
    if (!def) return null
    const spec = resolveFurnitureInteraction(def)
    if (!spec) return null

    const turn = ((placed.turn % 4) + 4) % 4
    const { w, d } = furnitureSpan(def, turn)
    const furnRoom = this.roomGrid[placed.z]?.[placed.x]
    if (!furnRoom) return null

    const W = this.layout.width
    const D = this.layout.depth
    const minWx = placed.x * cellSize - W
    const maxWx = (placed.x + w) * cellSize - W
    const minWz = placed.z * cellSize - D
    const maxWz = (placed.z + d) * cellSize - D
    const centerWx = (minWx + maxWx) / 2
    const centerWz = (minWz + maxWz) / 2

    const isUsable = (x: number, z: number): boolean =>
      this.isCellWalkable(x, z) &&
      reachable.indoorCells.has(cellKey(x, z)) &&
      this.roomGrid[z]?.[x]?.id === furnRoom.id

    // 1. 墙面家具特例（如 hgProjectorScreen）：优先站前 1 格，其次站其所在格，面向贴墙边中点
    if (def.layer === 'wall') {
      const frontDir = TURN_DIRS[turn]
      const frontCells = collectEdgeCells(placed.x, placed.z, w, d, turn).filter((c) =>
        isUsable(c.x, c.z),
      )
      const ownCells: Array<{ x: number; z: number }> = []
      if (frontCells.length === 0) {
        for (let dz = 0; dz < d; dz++) {
          for (let dx = 0; dx < w; dx++) {
            const cx = placed.x + dx
            const cz = placed.z + dz
            if (isUsable(cx, cz)) ownCells.push({ x: cx, z: cz })
          }
        }
      }
      const pool = frontCells.length > 0 ? frontCells : ownCells
      if (pool.length === 0) return null
      const chosen = pickCentermostCell(pool, centerWx, centerWz, this.layout)
      const pt = this.indoorPointForCell(chosen.x, chosen.z)
      // 面向所在贴墙面（背向 frontDir）
      const wallTargetX = frontDir.dx === 0 ? pt.wx : frontDir.dx > 0 ? minWx : maxWx
      const wallTargetZ = frontDir.dz === 0 ? pt.wz : frontDir.dz > 0 ? minWz : maxWz
      const faceYaw = yawBetween(
        pt.wx,
        pt.wz,
        wallTargetX,
        wallTargetZ,
        Math.atan2(-frontDir.dx, -frontDir.dz),
      )
      return {
        key: `furn:${placed.uid}`,
        kind: 'furniture',
        furnitureUid: placed.uid,
        furnitureId: placed.id,
        point: pt,
        faceYaw,
        spec,
        isOutdoor: false,
      }
    }

    // 2. 地面层家具（如地毯 onCell）：站在其内部可达空位上
    if (spec.approach === 'onCell') {
      const cells: Array<{ x: number; z: number }> = []
      for (let dz = 0; dz < d; dz++) {
        for (let dx = 0; dx < w; dx++) {
          const cx = placed.x + dx
          const cz = placed.z + dz
          if (isUsable(cx, cz)) cells.push({ x: cx, z: cz })
        }
      }
      if (cells.length === 0) return null
      const chosen = pickCentermostCell(cells, centerWx, centerWz, this.layout)
      const pt = this.indoorPointForCell(chosen.x, chosen.z)
      const frontDir = TURN_DIRS[turn]
      const faceYaw = yawBetween(pt.wx, pt.wz, centerWx, centerWz, Math.atan2(frontDir.dx, frontDir.dz))
      return {
        key: `furn:${placed.uid}`,
        kind: 'furniture',
        furnitureUid: placed.uid,
        furnitureId: placed.id,
        point: pt,
        faceYaw,
        spec,
        isOutdoor: false,
      }
    }

    // 3. 实体家具（front / frontOrSides / anySide）：按优先级挑选贴边可达格
    const sideGroups: number[][] =
      spec.approach === 'front'
        ? [[turn]]
        : spec.approach === 'frontOrSides'
          ? [[turn], [(turn + 1) % 4, (turn + 3) % 4]]
          : [[turn], [(turn + 1) % 4, (turn + 3) % 4, (turn + 2) % 4]]

    let chosen: { x: number; z: number } | null = null
    for (const turns of sideGroups) {
      const edgeCells: Array<{ x: number; z: number }> = []
      for (const t of turns) {
        for (const c of collectEdgeCells(placed.x, placed.z, w, d, t)) {
          if (isUsable(c.x, c.z)) edgeCells.push(c)
        }
      }
      if (edgeCells.length > 0) {
        chosen = pickCentermostCell(edgeCells, centerWx, centerWz, this.layout)
        break
      }
    }
    if (!chosen) return null

    const pt = this.indoorPointForCell(chosen.x, chosen.z)
    const targetX = clamp(pt.wx, minWx, maxWx)
    const targetZ = clamp(pt.wz, minWz, maxWz)
    const faceYaw = yawBetween(pt.wx, pt.wz, targetX, targetZ, yawBetween(pt.wx, pt.wz, centerWx, centerWz))

    return {
      key: `furn:${placed.uid}`,
      kind: 'furniture',
      furnitureUid: placed.uid,
      furnitureId: placed.id,
      point: pt,
      faceYaw,
      spec,
      isOutdoor: false,
    }
  }

  /**
   * 4 层防卡死核心（层 3）：按室内家务 / 室内家具互动 / 室外庭院家务权重抽取下一个可达目标。
   * - 无家具自动提高室内扫地、窗边巡检与室外家务比例；
   * - 雨天降低室外权重且严格排除 `waterOutdoor`；
   * - 连续不重复 `lastTargetKey`（孤岛仅 1 格时自动放宽防死循环）；
   * - 孤岛受困时仅从当前可达片内选扫地或相邻家具互动。
   */
  pickNextTarget(
    current: NavPoint,
    rain: number,
    lastTargetKey: string,
    rng: () => number,
    exclude?: RobotTargetExclude,
  ): { target: RobotTarget; path: NavPoint[] } | null {
    const reachable = this.computeReachable(current)
    const isRaining = rain > RAIN_THRESHOLD
    const avoidCell = exclude?.avoidCell ?? null
    const avoidCells = !avoidCell ? [] : isCellList(avoidCell) ? avoidCell : [avoidCell]
    const avoidRoute = exclude?.avoidRoute ?? []
    const avoidUids = exclude?.avoidFurnitureUids ?? []
    const isAvoidedCell = (cell?: { x: number; z: number }): boolean =>
      Boolean(
        cell &&
          (isAvoided(avoidCell, cell.x, cell.z) ||
            avoidRoute.some((c) => c.x === cell.x && c.z === cell.z)),
      )

    // 1. 室内家具互动池
    const furnitureTargets: RobotTarget[] = []
    for (const placed of this.furnitureList) {
      if (avoidUids.includes(placed.uid)) continue
      const target = this.buildFurnitureTarget(placed, reachable)
      if (target && !isAvoidedCell(target.point.cell)) furnitureTargets.push(target)
    }

    // 2. 室内家务池（窗边巡检 + 室内扫地）
    const indoorChoreTargets: RobotTarget[] = []
    for (const win of this.windowCandidates) {
      if (!reachable.indoorCells.has(cellKey(win.x, win.z))) continue
      if (isAvoidedCell(win)) continue
      indoorChoreTargets.push({
        key: win.key,
        kind: 'chore',
        choreId: 'inspectWindow',
        point: this.indoorPointForCell(win.x, win.z),
        faceYaw: win.faceYaw,
        spec: CHORE_SPECS.inspectWindow,
        isOutdoor: false,
      })
    }

    const indoorSweepCells = Array.from(reachable.indoorCells)
    const sweepSampleCount = Math.min(indoorSweepCells.length, 8)
    for (let i = 0; i < sweepSampleCount; i++) {
      const idx = Math.floor(rng() * indoorSweepCells.length)
      const [xs, zs] = indoorSweepCells[idx].split(',')
      const x = Number(xs)
      const z = Number(zs)
      if (isAvoidedCell({ x, z })) continue
      const pt = this.indoorPointForCell(x, z)
      indoorChoreTargets.push({
        key: `chore:sweepIndoor:${x},${z}`,
        kind: 'chore',
        choreId: 'sweepIndoor',
        point: pt,
        faceYaw: (rng() * 2 - 1) * Math.PI,
        spec: CHORE_SPECS.sweepIndoor,
        isOutdoor: false,
      })
    }

    // 3. 室外庭院家务池（雨天彻底排除 waterOutdoor）
    const outdoorChoreTargets: RobotTarget[] = []
    if (reachable.canReachOutdoor) {
      for (const s of this.outdoorGraph.choreSpots) {
        if (isRaining && s.choreId === 'waterOutdoor') continue
        const node = this.outdoorGraph.nodes[s.nodeId]
        if (!node) continue
        const pt = this.outdoorPointForNode(node)
        outdoorChoreTargets.push({
          key: s.key,
          kind: 'chore',
          choreId: s.choreId,
          point: pt,
          faceYaw: yawBetween(pt.wx, pt.wz, s.lookX, s.lookZ),
          spec: CHORE_SPECS[s.choreId],
          isOutdoor: true,
        })
      }
    }

    // 动态权重分配
    const hasFurniture = furnitureTargets.length > 0
    const hasIndoorChore = indoorChoreTargets.length > 0
    const hasOutdoor = outdoorChoreTargets.length > 0

    type Bucket = { weight: number; items: RobotTarget[] }
    const buckets: Bucket[] = []
    if (hasFurniture) {
      buckets.push({ weight: isRaining ? 0.64 : 0.54, items: furnitureTargets })
      if (hasIndoorChore) buckets.push({ weight: isRaining ? 0.28 : 0.20, items: indoorChoreTargets })
      if (hasOutdoor) buckets.push({ weight: isRaining ? 0.08 : 0.26, items: outdoorChoreTargets })
    } else {
      if (hasIndoorChore) buckets.push({ weight: isRaining ? 0.85 : 0.55, items: indoorChoreTargets })
      if (hasOutdoor) buckets.push({ weight: isRaining ? 0.15 : 0.45, items: outdoorChoreTargets })
    }

    if (buckets.length === 0) return null

    // 按权重尝试抽样（最多尝试 12 次），严格经 avoidCell 避让寻路；
    // 存在 avoidCell 时优先挑选距对方曼哈顿距离 >= 2 的室内目标（或室外目标），避免狭小空间扎堆。
    const isFarFromAvoid = (it: RobotTarget): boolean => {
      const { cell } = it.point
      if (it.isOutdoor || !cell) return true
      return avoidCells.every((c) => Math.abs(cell.x - c.x) + Math.abs(cell.z - c.z) >= 2)
    }

    const tryPickFromBuckets = (
      allowRepeat: boolean,
      preferFar: boolean,
    ): { target: RobotTarget; path: NavPoint[] } | null => {
      const active = buckets
        .map((b) => ({
          weight: b.weight,
          items: b.items.filter(
            (it) =>
              (allowRepeat || it.key !== lastTargetKey) &&
              (!preferFar || isFarFromAvoid(it)),
          ),
        }))
        .filter((b) => b.items.length > 0)

      if (active.length === 0) return null

      const triedKeys = new Set<string>()
      for (let attempt = 0; attempt < 12; attempt++) {
        let totalW = 0
        for (const b of active) totalW += b.weight
        let pick = rng() * totalW
        let chosenBucket = active[active.length - 1]
        for (const b of active) {
          pick -= b.weight
          if (pick <= 0) {
            chosenBucket = b
            break
          }
        }
        const candidate = chosenBucket.items[Math.floor(rng() * chosenBucket.items.length)]
        if (!candidate || triedKeys.has(candidate.key)) continue
        triedKeys.add(candidate.key)
        const path = this.findPath(current, candidate.point, avoidCell)
        if (path && path.length > 0) {
          return { target: candidate, path }
        }
      }

      // 确定性兜底遍历（仍严格避开 avoidCell）
      for (const b of active) {
        for (const candidate of b.items) {
          if (triedKeys.has(candidate.key)) continue
          triedKeys.add(candidate.key)
          const path = this.findPath(current, candidate.point, avoidCell)
          if (path && path.length > 0) {
            return { target: candidate, path }
          }
        }
      }
      return null
    }

    if (avoidCells.length > 0) {
      return (
        tryPickFromBuckets(false, true) ??
        tryPickFromBuckets(true, true) ??
        tryPickFromBuckets(false, false) ??
        tryPickFromBuckets(true, false)
      )
    }
    return tryPickFromBuckets(false, false) ?? tryPickFromBuckets(true, false)
  }
}

export function createInteriorNavigator(layout: HouseLayoutDef): InteriorNavigator {
  return new InteriorNavigator(layout)
}

function collectEdgeCells(
  fx: number,
  fz: number,
  fw: number,
  fd: number,
  turn: number,
): Array<{ x: number; z: number }> {
  const out: Array<{ x: number; z: number }> = []
  const t = ((turn % 4) + 4) % 4
  if (t === 0) {
    // +Z 侧
    for (let dx = 0; dx < fw; dx++) out.push({ x: fx + dx, z: fz + fd })
  } else if (t === 1) {
    // +X 侧
    for (let dz = 0; dz < fd; dz++) out.push({ x: fx + fw, z: fz + dz })
  } else if (t === 2) {
    // -Z 侧
    for (let dx = 0; dx < fw; dx++) out.push({ x: fx + dx, z: fz - 1 })
  } else {
    // -X 侧
    for (let dz = 0; dz < fd; dz++) out.push({ x: fx - 1, z: fz + dz })
  }
  return out
}

function pickCentermostCell(
  cells: readonly { x: number; z: number }[],
  centerWx: number,
  centerWz: number,
  layout: HouseLayoutDef,
): { x: number; z: number } {
  let best = cells[0]
  let bestD2 = Infinity
  for (const c of cells) {
    const { wx, wz } = cellToWorld(layout, c.x, c.z)
    const d2 = (wx - centerWx) ** 2 + (wz - centerWz) ** 2
    if (d2 < bestD2) {
      bestD2 = d2
      best = c
    }
  }
  return best
}

function stripLocked(pt: NavPoint & { locked?: boolean }): NavPoint {
  const copy: NavPoint = { wx: pt.wx, wz: pt.wz, y: pt.y, zone: pt.zone }
  if (pt.cell) copy.cell = pt.cell
  if (pt.doorKey !== undefined) copy.doorKey = pt.doorKey
  if (pt.pushSign !== undefined) copy.pushSign = pt.pushSign
  return copy
}

function concatWaypoints(...segments: readonly (readonly NavPoint[])[]): NavPoint[] {
  const out: NavPoint[] = []
  for (const seg of segments) {
    for (const pt of seg) {
      const prev = out[out.length - 1]
      if (
        prev &&
        Math.abs(prev.wx - pt.wx) < 1e-3 &&
        Math.abs(prev.wz - pt.wz) < 1e-3 &&
        prev.zone === pt.zone &&
        prev.doorKey === pt.doorKey
      ) {
        continue
      }
      out.push(pt)
    }
  }
  return out
}

function appendGoalIfNeeded(path: NavPoint[], goal: NavPoint): NavPoint[] {
  const last = path[path.length - 1]
  if (!last || Math.hypot(last.wx - goal.wx, last.wz - goal.wz) > 1e-3) {
    path.push(goal)
  }
  return path
}
