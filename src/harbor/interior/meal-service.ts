import * as T from 'three'
import { flatInstances, release } from '../bricks'
import { furnitureById, type HouseLayoutDef } from '../../game/house-catalog.ts'
import { furnitureSpan, type HouseInterior, type PlacedFurniture } from '../../game/house-interior.ts'
import type { FurniturePlay, PartPose } from './furniture'
import { COOKING, DINING, type CookCounter, type DiningSeat } from './kitchen-spots'
import { cellSize, cellToWorld, worldToCell } from './materials'
import {
  createMealSet, createTableSet, MEAL_MENUS, risePuff, steamMaterial, type MealMenuId, type MealSet,
} from './meal-props'
import type { HouseOwnerController } from './owner-actor'
import type {
  HouseRobotController,
  RobotErrand,
  RobotErrandAct,
  RobotErrandPhase,
  RobotTimePeriod,
} from './robot-actor'
import type { InteriorNavigator, ReachableSet } from './robot-nav'

export type MealServiceOptions = {
  layout: HouseLayoutDef
  robot: HouseRobotController
  owner: HouseOwnerController
  // Draws the tray, the dishes and the food being prepared.
  material: T.Material
  // Transparent twin of `material`, for a tray that fades away. Its opacity is set here.
  fadeMaterial: T.Material
  furniturePlay: (uid: number) => FurniturePlay | null
  rng: () => number
  timePeriod: () => RobotTimePeriod
  // False while editing, during the welcome and without a manor owner. A meal in progress is cancelled.
  canRun: () => boolean
  // False while the two are chatting. The next meal waits for them.
  canStart: () => boolean
  // Movable parts that cast shadows have just left or returned to rest.
  onFurnitureShadow: () => void
}

export type MealCalloutKind = 'meal' | 'tea'
export type MealCallout = {
  readonly kind: MealCalloutKind
  readonly lineIndex: number
  readonly alpha: number
}

export type MealService = {
  // Lives in world space. Holds the tray and the kitchen effects.
  readonly root: T.Group
  readonly busy: boolean
  // Table with a meal on it or on its way.
  readonly tableUid: number | null
  readonly callout: MealCallout | null
  // Call after the robot and the owner have been updated in the same frame.
  update(dt: number, timeSec: number): void
  // Call after the robot and the owner have taken over the new layout.
  syncInterior(interior: HouseInterior): void
  // Call when the welcome is over.
  arrive(): void
  // Drops everything at once. Does nothing between meals.
  cancel(): void
  dispose(): void
}

type Step = 'wait' | 'cook' | 'serve' | 'dine' | 'collect' | 'wash' | 'fade'
type Cell = { readonly x: number; readonly z: number }

type Stand = { cell: Cell; wx: number; wz: number; yaw: number }

type Plan = {
  counter: PlacedFurniture
  cooking: CookCounter
  cook: Stand
  table: PlacedFurniture
  seat: number
  approach: Cell
  serve: Stand
  tray: T.Vector3
  trayTurn: T.Quaternion
  // Way round the tray is carried, so that it turns no more than a quarter on the table.
  carryTurn: T.Quaternion
}

type TrayMode = 'lift' | 'held' | 'transfer' | 'placed' | 'lower' | 'fade'

const HALF_PI = Math.PI / 2
const FIRST_MIN_SEC = 12
const FIRST_RANGE_SEC = 13
const PAUSE_MIN_SEC = 50
const PAUSE_RANGE_SEC = 40
const RECHECK_SEC = 8
const COOK_MIN_SEC = 9
const COOK_RANGE_SEC = 3
const TABLE_SEC = 1.8
const WASH_MIN_SEC = 3
const WASH_RANGE_SEC = 1
const SEAT_TIMEOUT_SEC = 90
const LAUNCH_RETRY_SEC = 0.3
const LAUNCH_GIVE_UP_SEC = 6
// How long the robot may finish its own chore before it is called to clear the table.
const CHORE_PATIENCE_SEC = 12
// Share of the serve and collect acts during which the tray fades from the hands to the table or back.
const TRAVEL_FROM = 0.35
const TRAVEL_TO = 0.75
const LIFT_SEC = 0.4
const LOWER_SEC = 0.4
const FADE_SEC = 0.6
// From the centre of the cell towards the table.
const SERVE_STEP = 0.55
const MEAL_CALL_LINE_COUNT = 3
const MEAL_CALL_SEC = 3.2
const MEAL_CALL_FADE_IN_SEC = 0.18
const MEAL_CALL_FADE_OUT_SEC = 0.35

const AXIS_Y = new T.Vector3(0, 1, 0)

function smooth(t: number): number {
  const k = T.MathUtils.clamp(t, 0, 1)
  return k * k * (3 - 2 * k)
}

function wrapAngle(a: number): number {
  return Math.atan2(Math.sin(a), Math.cos(a))
}

function toWorld(
  layout: HouseLayoutDef, placed: PlacedFurniture, x: number, z: number,
): { wx: number; wz: number } {
  const span = furnitureSpan(furnitureById[placed.id], placed.turn)
  const cs = Math.cos(placed.turn * HALF_PI)
  const sn = Math.sin(placed.turn * HALF_PI)
  return {
    wx: (placed.x + span.w / 2) * cellSize - layout.width + x * cs + z * sn,
    wz: (placed.z + span.d / 2) * cellSize - layout.depth - x * sn + z * cs,
  }
}

function isIntact(placed: PlacedFurniture, interior: HouseInterior): boolean {
  for (const item of interior.furniture) {
    if (item.uid !== placed.uid) continue
    return item.id === placed.id && item.x === placed.x && item.z === placed.z && item.turn === placed.turn
  }
  return false
}

// =============================================================================
// Kitchen effects, in the coordinates of the counter
// =============================================================================

// Where the lid stands behind the open pot, relative to its place on it.
const LID_ASIDE: Readonly<Record<string, { y: number; z: number; rx: number }>> = {
  kcGasStove: { y: -0.05, z: -0.5, rx: 1.45 },
  kcBrickHearth: { y: -0.08, z: -0.52, rx: 1.45 },
}
const LID = ['lid'] as const

// Flame ring under the pot.
const FIRE: Readonly<Record<string, { y: number; r: number; colors: readonly [number, number] }>> = {
  kcGasStove: { y: 1.8, r: 0.345, colors: [0x3f9cff, 0xa6e2ff] },
  kcBrickHearth: { y: 1.65, r: 0.35, colors: [0xff7a1c, 0xffd447] },
}

// Height of the cutting surface and the rows of vegetables on it. The island has no board of its own.
const CHOPPING: Readonly<Record<string, { y: number; rows: readonly [number, number]; board: boolean }>> = {
  kcSteelPrep: { y: 1.76, rows: [0.13, 0.27], board: false },
  kcMarbleIsland: { y: 1.73, rows: [-0.09, 0.09], board: true },
}

// Sheet of dough at the front edge, where the rolling pin in the robot's hands comes down.
const DOUGH = { y: 1.595, z: 0.615, h: 0.08 }

const FLAME_COUNT = 10
const BUBBLE_COUNT = 6
const SLICES = 6
const FLOUR_COUNT = 10
const PUFF_COUNT = 4

type KitchenEffects = {
  readonly group: T.Group
  begin(placed: PlacedFurniture, cooking: CookCounter): void
  // `open` tells how far the pot has been uncovered, `heat` fades the fire in and out.
  update(timeSec: number, progress: number, open: number, heat: number): void
  end(): void
  dispose(): void
}

function createKitchenEffects(layout: HouseLayoutDef, material: T.Material): KitchenEffects {
  const group = new T.Group()
  group.name = 'interior-cooking'
  group.visible = false

  const color = new T.Color()
  const matrix = new T.Matrix4()
  const position = new T.Vector3()
  const scale = new T.Vector3()
  const turn = new T.Quaternion()
  const euler = new T.Euler()

  function adopt(mesh: T.InstancedMesh): T.InstancedMesh {
    mesh.castShadow = false
    mesh.frustumCulled = false
    mesh.raycast = () => {}
    group.add(mesh)
    return mesh
  }
  function bricks(count: number, tint: (i: number) => number): T.InstancedMesh {
    const mesh: T.InstancedMesh = flatInstances(count)
    mesh.material = material
    for (let i = 0; i < count; i++) mesh.setColorAt(i, color.setHex(tint(i)))
    return adopt(mesh)
  }
  function put(
    mesh: T.InstancedMesh, i: number, x: number, y: number, z: number,
    w: number, h: number, d: number, ry = 0, rz = 0,
  ): void {
    matrix.compose(position.set(x, y + h / 2, z), turn.setFromEuler(euler.set(0, ry, rz)), scale.set(w, h, d))
    mesh.setMatrixAt(i, matrix)
    mesh.instanceMatrix.needsUpdate = true
  }

  const bubbles = bricks(BUBBLE_COUNT, i => (i % 2 ? 0xffd789 : 0xf7b45c))
  const slices = bricks(SLICES * 2, i => (i < SLICES ? 0xf5872b : 0x6cc24a))
  const board = bricks(1, () => 0xe0a45c)
  const flour = bricks(FLOUR_COUNT, () => 0xfffaf0)
  const dough = bricks(1, () => 0xfbe8c6)

  const flameGeometry = new T.BoxGeometry(1, 1, 1)
  const flameMaterial = new T.MeshBasicMaterial()
  const flames = adopt(new T.InstancedMesh(flameGeometry, flameMaterial, FLAME_COUNT))
  for (let i = 0; i < FLAME_COUNT; i++) flames.setColorAt(i, color.setHex(0xffffff))

  const steam = new T.Group()
  const puffGeometry = new T.BoxGeometry(0.07, 0.07, 0.07)
  const puffs = Array.from({ length: PUFF_COUNT }, () => {
    const puff = new T.Mesh(puffGeometry, steamMaterial())
    puff.raycast = () => {}
    steam.add(puff)
    return puff
  })
  group.add(steam)

  let id = ''
  let cooking: CookCounter | null = null

  function begin(placed: PlacedFurniture, next: CookCounter): void {
    id = placed.id
    cooking = next
    const { wx, wz } = toWorld(layout, placed, 0, 0)
    group.position.set(wx, 0, wz)
    group.rotation.set(0, placed.turn * HALF_PI, 0)
    group.visible = true

    const stirring = next.act === 'stir'
    bubbles.visible = steam.visible = false
    flames.visible = stirring
    slices.visible = next.act === 'chop'
    board.visible = false
    flour.visible = dough.visible = next.act === 'knead'

    const { x, y, z } = next.work
    if (stirring) {
      steam.position.set(x, y + 0.1, z)
      const { colors } = FIRE[id]
      for (let i = 0; i < FLAME_COUNT; i++) flames.setColorAt(i, color.setHex(colors[i % 2]))
      flames.instanceColor!.needsUpdate = true
    } else if (next.act === 'chop' && CHOPPING[id].board) {
      board.visible = true
      put(board, 0, x, CHOPPING[id].y - 0.07, z, 0.92, 0.07, 0.52)
    }
  }

  function stir(timeSec: number, open: number, heat: number): void {
    const { x, y, z } = cooking!.work
    // Until then the lid is still in the way.
    const cooked = open > 0.6
    bubbles.visible = steam.visible = cooked
    if (cooked) {
      for (let i = 0; i < BUBBLE_COUNT; i++) {
        const beat = timeSec * (1.5 + (i % 3) * 0.3) + i * 0.37
        // Every bubble comes up somewhere else.
        const a = Math.floor(beat) * 2.4 + i * 1.05
        const r = 0.06 + 0.13 * ((i * 0.37 + Math.floor(beat) * 0.61) % 1)
        const size = 0.075 * Math.sin((beat % 1) * Math.PI) + 0.001
        put(bubbles, i, x + Math.cos(a) * r, y + 0.04, z + Math.sin(a) * r, size, size * 0.8 + 0.012, size, a)
      }
      for (let i = 0; i < PUFF_COUNT; i++) risePuff(puffs[i], i, timeSec, open, 2.1)
    }
    const fire = FIRE[id]
    for (let i = 0; i < FLAME_COUNT; i++) {
      const a = (i / FLAME_COUNT) * Math.PI * 2
      const flicker = 0.7 + 0.3 * Math.sin(timeSec * (11 + (i % 4) * 2.3) + i * 1.9)
      const h = 0.15 * flicker * heat + 0.001
      const w = 0.055 * heat + 0.001
      put(flames, i, x + Math.sin(a) * fire.r, fire.y, z + Math.cos(a) * fire.r, w, h, w, a)
    }
  }

  function chop(progress: number): void {
    const { x, z } = cooking!.work
    const { y, rows } = CHOPPING[id]
    const cut = progress * (SLICES * 2 + 1)
    for (let row = 0; row < 2; row++) {
      for (let i = 0; i < SLICES; i++) {
        // The slices fall apart one after the other, the carrot first.
        const loose = smooth(cut - (row * SLICES + i))
        const along = (i - (SLICES - 1) / 2) * 0.086
        const side = ((i * 5) % 3) - 1
        put(
          slices, row * SLICES + i,
          x + along * (1 + 0.35 * loose), y, z + rows[row] + side * 0.024 * loose,
          0.085 - 0.034 * loose, 0.085 - 0.02 * loose * (i % 2), 0.085,
          loose * (side * 0.5 + 0.2), 0,
        )
      }
    }
  }

  function knead(timeSec: number, progress: number): void {
    const { x } = cooking!.work
    const y = DOUGH.y + DOUGH.h
    const { z } = DOUGH
    // Rolled out wider and wider.
    const rolled = smooth(progress * 1.15)
    put(dough, 0, x, DOUGH.y, z, 0.46 + 0.34 * rolled, DOUGH.h, 0.26 + 0.08 * rolled)
    for (let i = 0; i < FLOUR_COUNT; i++) {
      const beat = timeSec * 1.15 + i / FLOUR_COUNT
      const t = beat % 1
      const a = i * 2.4 + Math.floor(beat) * 1.3
      const r = 0.18 + 0.3 * t
      const size = 0.05 * (1 - t) * Math.min(1, t * 8) + 0.001
      put(
        flour, i, x + Math.cos(a) * r, y + 0.03 + Math.sin(t * Math.PI) * 0.26, z + Math.sin(a) * r * 0.4,
        size, size, size, a + t * 3, t * 2,
      )
    }
  }

  function update(timeSec: number, progress: number, open: number, heat: number): void {
    if (!cooking) return
    if (cooking.act === 'stir') stir(timeSec, open, heat)
    else if (cooking.act === 'chop') chop(progress)
    else knead(timeSec, progress)
  }

  function end(): void {
    cooking = null
    group.visible = false
  }

  function dispose(): void {
    end()
    release(group)
    flameGeometry.dispose()
    flameMaterial.dispose()
    puffGeometry.dispose()
    for (const puff of puffs) puff.material.dispose()
  }

  return { group, begin, update, end, dispose }
}

// =============================================================================
// Service
// =============================================================================

export function createMealService(opts: MealServiceOptions): MealService {
  const { layout, robot, owner, rng } = opts
  const root = new T.Group()
  root.name = 'interior-meal'
  const effects = createKitchenEffects(layout, opts.material)
  root.add(effects.group)

  let disposed = false
  let step: Step = 'wait'
  let timer = FIRST_MIN_SEC + rng() * FIRST_RANGE_SEC
  let plan: Plan | null = null

  // Current errand. It is pending until the robot accepts it.
  let serial = 0
  let errandKey = ''
  let pending: RobotErrand | null = null
  let patience = 0
  let retryIn = 0
  let refused = 0

  // Counter in use.
  let counterPlay: FurniturePlay | null = null
  let cookSec = 0
  const lidPose: PartPose = { y: 0, z: 0, rx: 0 }

  // Tray.
  let set: MealSet | null = null
  let trayMode: TrayMode = 'held'
  let trayTimer = 0
  // 0 in the robot's hands, 1 on the table.
  let travel = 0
  const handPos = new T.Vector3()
  const handTurn = new T.Quaternion()
  const handScale = new T.Vector3()

  // Speech callout shown when the robot places a meal on the table.
  let calloutActive = false
  let callTimer = 0
  const lastCallIndex: Record<MealCalloutKind, number> = { meal: -1, tea: -1 }
  const calloutState: { kind: MealCalloutKind; lineIndex: number; alpha: number } = {
    kind: 'meal',
    lineIndex: 0,
    alpha: 0,
  }

  function calloutKindFor(menu: MealSet['menu']): MealCalloutKind {
    return menu === 'tea' || menu === 'coffee' || menu === 'glass' ? 'tea' : 'meal'
  }

  function clearCallout(): void {
    calloutActive = false
    callTimer = 0
    calloutState.alpha = 0
  }

  function startCallout(menu: MealSet['menu']): void {
    const kind = calloutKindFor(menu)
    const prev = lastCallIndex[kind]
    let lineIndex = Math.floor(rng() * MEAL_CALL_LINE_COUNT) % MEAL_CALL_LINE_COUNT
    if (MEAL_CALL_LINE_COUNT > 1 && lineIndex === prev) {
      lineIndex = (lineIndex + 1 + Math.floor(rng() * (MEAL_CALL_LINE_COUNT - 1))) % MEAL_CALL_LINE_COUNT
    }
    lastCallIndex[kind] = lineIndex
    callTimer = 0
    calloutState.kind = kind
    calloutState.lineIndex = lineIndex
    calloutState.alpha = 0
    calloutActive = true
  }

  function updateCallout(dt: number): void {
    if (!calloutActive) return
    callTimer += dt
    if (callTimer >= MEAL_CALL_SEC) {
      clearCallout()
      return
    }
    const fadeIn = smooth(callTimer / MEAL_CALL_FADE_IN_SEC)
    const fadeOut = smooth((MEAL_CALL_SEC - callTimer) / MEAL_CALL_FADE_OUT_SEC)
    calloutState.alpha = Math.min(fadeIn, fadeOut)
  }

  // --- Choosing the counter and the table ---

  function reachableFrom(nav: InteriorNavigator, actor: {
    readonly wx: number; readonly wz: number; readonly y: number
    readonly zone: 'indoor' | 'outdoor'; readonly cell: Cell | null
  }): ReachableSet {
    return nav.computeReachable({
      wx: actor.wx, wz: actor.wz, y: actor.y, zone: actor.zone, cell: actor.cell ?? undefined,
    })
  }

  function isOpen(nav: InteriorNavigator, reach: ReachableSet, x: number, z: number, room: string): boolean {
    return nav.isCellWalkable(x, z) && reach.indoorCells.has(`${x},${z}`) && nav.getRoomIdAtCell(x, z) === room
  }

  function cookStands(nav: InteriorNavigator, reach: ReachableSet, placed: PlacedFurniture): Stand[] {
    const room = nav.getRoomIdAtCell(placed.x, placed.z)
    if (!room) return []
    const stands: Stand[] = []
    for (const spot of COOKING[placed.id].spots) {
      const stand = toWorld(layout, placed, spot.x, spot.z)
      for (const from of spot.from) {
        const point = toWorld(layout, placed, from.x, from.z)
        const cell = worldToCell(layout, point.wx, point.wz)
        if (!isOpen(nav, reach, cell.x, cell.z, room)) continue
        // The spot may lie on the edge of two cells. Look from the side the robot comes from.
        const under = worldToCell(
          layout, stand.wx + (point.wx - stand.wx) * 0.05, stand.wz + (point.wz - stand.wz) * 0.05,
        )
        if (!isOpen(nav, reach, under.x, under.z, room)) continue
        stands.push({ cell, wx: stand.wx, wz: stand.wz, yaw: wrapAngle(placed.turn * HALF_PI + spot.yaw) })
        break
      }
    }
    return stands
  }

  // The cell next to the table that is closest to the tray, and the owner's own cell only as a last resort.
  function serveStand(
    nav: InteriorNavigator, reach: ReachableSet, placed: PlacedFurniture, room: string,
    approach: Cell, tray: { wx: number; wz: number },
  ): Stand | null {
    const { w, d } = furnitureSpan(furnitureById[placed.id], placed.turn)
    let best: Stand | null = null
    let bestScore = Infinity
    const consider = (x: number, z: number, dx: number, dz: number): void => {
      if (!isOpen(nav, reach, x, z, room)) return
      const center = cellToWorld(layout, x, z)
      const wx = center.wx + dx * SERVE_STEP
      const wz = center.wz + dz * SERVE_STEP
      const score = Math.hypot(tray.wx - wx, tray.wz - wz) + (x === approach.x && z === approach.z ? 1000 : 0)
      if (score >= bestScore) return
      bestScore = score
      best = { cell: { x, z }, wx, wz, yaw: Math.atan2(tray.wx - wx, tray.wz - wz) }
    }
    for (let i = 0; i < w; i++) {
      consider(placed.x + i, placed.z - 1, 0, 1)
      consider(placed.x + i, placed.z + d, 0, -1)
    }
    for (let i = 0; i < d; i++) {
      consider(placed.x - 1, placed.z + i, 1, 0)
      consider(placed.x + w, placed.z + i, -1, 0)
    }
    return best
  }

  function seatApproach(
    nav: InteriorNavigator, reach: ReachableSet, placed: PlacedFurniture, seat: DiningSeat, room: string,
  ): Cell | null {
    for (const from of seat.from) {
      const { wx, wz } = toWorld(layout, placed, from.x, from.z)
      const cell = worldToCell(layout, wx, wz)
      if (isOpen(nav, reach, cell.x, cell.z, room)) return cell
    }
    return null
  }

  function makePlan(): Plan | null {
    const nav = robot.getNav()
    const furniture = nav.getFurnitureList()
    const robotReach = reachableFrom(nav, robot.getActorState())
    const counters: { placed: PlacedFurniture; stand: Stand }[] = []
    for (const placed of furniture) {
      if (!Object.hasOwn(COOKING, placed.id) || !opts.furniturePlay(placed.uid)) continue
      for (const stand of cookStands(nav, robotReach, placed)) counters.push({ placed, stand })
    }
    if (counters.length === 0) return null

    const ownerNav = owner.getNav()
    const ownerReach = reachableFrom(ownerNav, owner.getActorState())
    const seats: { placed: PlacedFurniture; seat: number; approach: Cell; serve: Stand }[] = []
    for (const placed of furniture) {
      if (!Object.hasOwn(DINING, placed.id) || !opts.furniturePlay(placed.uid)) continue
      const room = nav.getRoomIdAtCell(placed.x, placed.z)
      if (!room) continue
      DINING[placed.id].seats.forEach((seat, i) => {
        const approach = seatApproach(ownerNav, ownerReach, placed, seat, room)
        if (!approach) return
        const tray = toWorld(layout, placed, seat.tray.x, seat.tray.z)
        const serve = serveStand(nav, robotReach, placed, room, approach, tray)
        if (serve) seats.push({ placed, seat: i, approach, serve })
      })
    }
    if (seats.length === 0) return null

    const { placed: counter, stand: cook } = counters[Math.floor(rng() * counters.length)]
    const { placed: table, seat, approach, serve } = seats[Math.floor(rng() * seats.length)]
    const cooking = COOKING[counter.id]
    const spot = DINING[table.id].seats[seat]
    const tray = toWorld(layout, table, spot.tray.x, spot.tray.z)
    // The diner looks along -Z of the tray.
    const trayYaw = table.turn * HALF_PI + spot.yaw + Math.PI
    const reversed = Math.abs(wrapAngle(trayYaw - serve.yaw)) > HALF_PI
    return {
      counter,
      cooking,
      cook,
      table,
      seat,
      approach,
      serve,
      tray: new T.Vector3(tray.wx, spot.tray.y, tray.wz),
      trayTurn: new T.Quaternion().setFromAxisAngle(AXIS_Y, trayYaw),
      carryTurn: new T.Quaternion().setFromAxisAngle(AXIS_Y, reversed ? Math.PI : 0),
    }
  }

  function pickMenu(): MealMenuId {
    const teaWeight = opts.timePeriod() === 'day' ? 2 : 1
    let roll = rng() * (MEAL_MENUS.length - 1 + teaWeight)
    for (const menu of MEAL_MENUS) {
      roll -= menu === 'tea' ? teaWeight : 1
      if (roll < 0) return menu
    }
    return 'tea'
  }

  // --- Errands ---

  function makeErrand(stand: Stand, act: RobotErrandAct, sec: number): RobotErrand {
    return {
      key: `meal:${act}:${++serial}`,
      cell: stand.cell,
      standWx: stand.wx,
      standWz: stand.wz,
      faceYaw: stand.yaw,
      act,
      sec,
    }
  }

  function launch(stand: Stand, act: RobotErrandAct, sec: number, wait = 0): void {
    pending = makeErrand(stand, act, sec)
    errandKey = pending.key
    patience = wait
    retryIn = 0
    refused = 0
  }

  function errandPhase(dt: number): RobotErrandPhase {
    if (pending) {
      const { freeForSocial, talking } = robot.getActorState()
      if (patience > 0 && !freeForSocial) {
        if (!talking) patience -= dt
        return 'going'
      }
      retryIn -= dt
      if (retryIn > 0) return 'going'
      if (robot.startErrand(pending)) {
        pending = null
        return 'going'
      }
      retryIn = LAUNCH_RETRY_SEC
      // A conversation may take as long as it likes.
      if (!talking) refused += LAUNCH_RETRY_SEC
      return refused >= LAUNCH_GIVE_UP_SEC ? 'failed' : 'going'
    }
    const { key, phase } = robot.getErrand()
    return key !== errandKey || phase === 'none' ? 'failed' : phase
  }

  // --- Cooking ---

  function startCooking(): void {
    const { counter, cooking } = plan!
    effects.begin(counter, cooking)
    counterPlay = opts.furniturePlay(counter.uid)
    if (!counterPlay) return
    counterPlay.castParts(false)
    if (counter.id === 'kcSteelPrep') counterPlay.movePart('knife', { scale: 0 })
    else if (counter.id === 'kcBakeryBench') counterPlay.movePart('pin', { scale: 0 })
    opts.onFurnitureShadow()
  }

  function cook(timeSec: number, progress: number): void {
    const { counter, cooking } = plan!
    const elapsed = progress * cookSec
    const remaining = cookSec - elapsed
    const open = Math.min(smooth((elapsed - 0.3) / 0.9), smooth((remaining - 0.1) / 0.8))
    if (cooking.act === 'stir' && counterPlay) {
      // Fades out on the pot and in behind it.
      const aside = LID_ASIDE[counter.id]
      const isOff = open >= 0.5
      lidPose.y = isOff ? aside.y : 0
      lidPose.z = isOff ? aside.z : 0
      lidPose.rx = isOff ? aside.rx : 0
      counterPlay.movePart('lid', lidPose)
      counterPlay.fadeParts(LID, isOff ? 2 * open - 1 : 1 - 2 * open)
    }
    effects.update(timeSec, progress, open, Math.min(1, elapsed / 0.3, remaining / 0.3))
  }

  function stopCooking(): void {
    effects.end()
    if (!counterPlay) return
    counterPlay.reset()
    counterPlay = null
    opts.onFurnitureShadow()
  }

  // --- Tray ---

  function dishUp(): void {
    // Either a dish on a tray, or what belongs on this table.
    set = rng() < 0.5
      ? createMealSet(pickMenu(), opts.material)
      : createTableSet(plan!.table.id, plan!.seat, opts.material, opts.fadeMaterial)
    root.add(set.root)
    trayTimer = 0
    trayMode = 'lift'
    robot.setCarrying(true)
  }

  function readHands(): void {
    const anchor = robot.carryAnchor
    anchor.updateWorldMatrix(true, false)
    anchor.matrixWorld.decompose(handPos, handTurn, handScale)
    handTurn.multiply(plan!.carryTurn)
  }

  function showTray(opacity: number, timeSec: number): void {
    set!.setMaterial(opacity < 1 ? opts.fadeMaterial : opts.material)
    if (opacity < 1) opts.fadeMaterial.opacity = opacity
    set!.root.visible = opacity > 0.004
    set!.update(timeSec, opacity)
  }

  function holdTray(): void {
    readHands()
    set!.setLaid(false)
    set!.root.position.copy(handPos)
    set!.root.quaternion.copy(handTurn)
  }

  function layTray(): void {
    set!.setLaid(true)
    set!.root.position.copy(plan!.tray)
    set!.root.quaternion.copy(plan!.trayTurn)
  }

  // The tray stays in world space. It is either in the hands or on the table and fades from one to the other.
  function updateTray(dt: number, timeSec: number): void {
    if (!set || !plan) return
    trayTimer += dt
    if (trayMode === 'lift') {
      holdTray()
      showTray(smooth(trayTimer / LIFT_SEC), timeSec)
      if (trayTimer >= LIFT_SEC) trayMode = 'held'
    } else if (trayMode === 'held') {
      holdTray()
      showTray(1, timeSec)
    } else if (trayMode === 'transfer') {
      if (travel < 0.5) holdTray()
      else layTray()
      showTray(smooth(Math.abs(2 * travel - 1)), timeSec)
    } else if (trayMode === 'placed') {
      layTray()
      showTray(1, timeSec)
    } else if (trayMode === 'lower') {
      holdTray()
      showTray(1 - smooth(trayTimer / LOWER_SEC), timeSec)
      if (trayTimer >= LOWER_SEC) {
        dropSet()
        robot.setCarrying(false)
      }
    } else {
      showTray(1 - smooth(trayTimer / FADE_SEC), timeSec)
    }
  }

  function dropSet(): void {
    set?.dispose()
    set = null
  }

  function place(): void {
    trayMode = 'placed'
    robot.setCarrying(false)
  }

  function take(): void {
    trayMode = 'held'
    robot.setCarrying(true)
  }

  // --- Steps ---

  function begin(): boolean {
    if (!owner.getActorState().active || !robot.getActorState().freeForSocial) return false
    plan = makePlan()
    if (!plan) return false
    cookSec = COOK_MIN_SEC + rng() * COOK_RANGE_SEC
    const errand = makeErrand(plan.cook, plan.cooking.act, cookSec)
    if (!robot.startErrand(errand)) {
      plan = null
      return false
    }
    pending = null
    errandKey = errand.key
    step = 'cook'
    return true
  }

  function collect(): void {
    owner.cancelMeal()
    set!.restore()
    launch(plan!.serve, 'collect', TABLE_SEC, CHORE_PATIENCE_SEC)
    step = 'collect'
  }

  // The tray is stranded: let it fade where it is and end the meal.
  function fade(): void {
    clearCallout()
    stopCooking()
    pending = null
    robot.cancelErrand()
    robot.setCarrying(false)
    owner.cancelMeal()
    if (!set) {
      finish()
      return
    }
    set.restore()
    trayMode = 'fade'
    trayTimer = 0
    step = 'fade'
  }

  function finish(): void {
    clearCallout()
    stopCooking()
    pending = null
    robot.cancelErrand()
    robot.setCarrying(false)
    // The owner lets go of the cup and the cutlery before they are released.
    owner.cancelMeal()
    dropSet()
    plan = null
    step = 'wait'
    timer = PAUSE_MIN_SEC + rng() * PAUSE_RANGE_SEC
  }

  function cancel(): void {
    if (disposed) return
    clearCallout()
    if (step === 'wait') return
    finish()
  }

  function updateStep(dt: number, timeSec: number): void {
    if (step === 'cook') {
      const phase = errandPhase(dt)
      if (phase === 'failed') {
        finish()
        return
      }
      if (phase === 'going') {
        // Called away to make room for the owner. The pot simmers on.
        if (effects.group.visible) cook(timeSec, robot.getErrand().progress)
        return
      }
      if (phase === 'acting') {
        if (!effects.group.visible) startCooking()
        cook(timeSec, robot.getErrand().progress)
        return
      }
      if (!set) {
        stopCooking()
        dishUp()
      }
      if (phase === 'done') {
        launch(plan!.serve, 'serve', TABLE_SEC)
        step = 'serve'
        errandPhase(0)
      }
    } else if (step === 'serve') {
      const phase = errandPhase(dt)
      if (phase === 'failed' && trayMode !== 'placed') {
        finish()
        return
      }
      if (phase === 'acting') {
        travel = T.MathUtils.clamp(
          (robot.getErrand().progress - TRAVEL_FROM) / (TRAVEL_TO - TRAVEL_FROM), 0, 1,
        )
        if (travel >= 1) {
          if (trayMode !== 'placed') place()
        } else if (travel > 0) {
          trayMode = 'transfer'
        }
      } else if (phase !== 'going') {
        if (trayMode !== 'placed') place()
        if (phase === 'leaving') return
        owner.requestMeal({ uid: plan!.table.uid, seat: plan!.seat, set: set! })
        startCallout(set!.menu)
        timer = 0
        step = 'dine'
      }
    } else if (step === 'dine') {
      const phase = owner.getMealPhase()
      if (phase === 'dining') return
      timer += dt
      if (phase === 'done' || phase === 'none' || timer >= SEAT_TIMEOUT_SEC) collect()
    } else if (step === 'collect') {
      const phase = errandPhase(dt)
      if (phase === 'failed') {
        fade()
        return
      }
      if (phase === 'acting') {
        const taken = T.MathUtils.clamp(
          (robot.getErrand().progress - TRAVEL_FROM) / (TRAVEL_TO - TRAVEL_FROM), 0, 1,
        )
        travel = 1 - taken
        if (taken >= 1) {
          if (trayMode !== 'held') take()
        } else if (taken > 0) {
          trayMode = 'transfer'
        }
      } else if (phase !== 'going') {
        if (trayMode !== 'held') take()
        if (phase === 'leaving') return
        launch(plan!.cook, 'wash', WASH_MIN_SEC + rng() * WASH_RANGE_SEC)
        step = 'wash'
        errandPhase(0)
      }
    } else if (step === 'wash') {
      const phase = errandPhase(dt)
      if (phase === 'failed') {
        fade()
        return
      }
      if (phase === 'going') return
      if (set && trayMode === 'held') {
        trayTimer = 0
        trayMode = 'lower'
      }
      if (phase === 'done') finish()
    } else if (step === 'fade') {
      if (trayTimer >= FADE_SEC) finish()
    }
  }

  function update(dt: number, timeSec: number): void {
    if (disposed) return
    if (!opts.canRun()) {
      cancel()
      return
    }
    if (step === 'wait') {
      updateCallout(dt)
      timer = Math.max(0, timer - dt)
      if (timer > 0 || !opts.canStart()) return
      if (!begin()) timer = RECHECK_SEC
      return
    }
    updateStep(dt, timeSec)
    updateTray(dt, timeSec)
    updateCallout(dt)
  }

  function syncInterior(interior: HouseInterior): void {
    if (disposed || !plan || step === 'fade') return
    const nav = robot.getNav()
    const counterReady = isIntact(plan.counter, interior) && nav.isCellWalkable(plan.cook.cell.x, plan.cook.cell.z)
    const clearing = step === 'collect' || step === 'wash'
    if (!clearing || trayMode === 'placed' || trayMode === 'transfer') {
      const { approach, serve, table } = plan
      const tableReady = isIntact(table, interior) &&
        nav.isCellWalkable(serve.cell.x, serve.cell.z) &&
        (clearing || nav.isCellWalkable(approach.x, approach.z))
      if (!tableReady || (!clearing && !counterReady)) {
        cancel()
        return
      }
    }
    if (!counterReady) fade()
  }

  return {
    root,
    get busy() {
      return step !== 'wait'
    },
    get tableUid() {
      return plan && step !== 'wash' && step !== 'fade' ? plan.table.uid : null
    },
    get callout() {
      return calloutActive ? calloutState : null
    },
    update,
    syncInterior,
    arrive() {
      cancel()
      timer = FIRST_MIN_SEC + rng() * FIRST_RANGE_SEC
    },
    cancel,
    dispose() {
      if (disposed) return
      clearCallout()
      cancel()
      disposed = true
      effects.dispose()
      root.removeFromParent()
    },
  }
}
