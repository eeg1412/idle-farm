import * as T from 'three'
import { flatInstances, release } from '../bricks'
import { furnitureById, type HouseLayoutDef } from '../../game/house-catalog.ts'
import { furnitureSpan, type HouseInterior, type PlacedFurniture } from '../../game/house-interior.ts'
import type { FurniturePlay, PartPose } from './furniture'
import { COOKING, DINING, type CookCounter, type DiningSeat } from './kitchen-spots'
import { cellSize, cellToWorld, fadeClone, worldToCell } from './materials'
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

declare const __DEV_TEST_MODE__: boolean
const development = typeof __DEV_TEST_MODE__ !== 'undefined' && __DEV_TEST_MODE__

export type MealServiceOptions = {
  layout: HouseLayoutDef
  robot: HouseRobotController
  owner: HouseOwnerController
  // The visitor while one is staying and may be served, otherwise null.
  guest: () => HouseOwnerController | null
  // Draws the tray, the dishes and the food being prepared.
  material: T.Material
  // Transparent twin of `material`, for the first tray while it fades. Its opacity is set here.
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

// A meal to be made at once. Without a counter or a table any will do.
export type MealOrder = {
  readonly counterUid?: number
  readonly tableUid?: number
  // For the manor owner only, or for the owner and the visitor and nothing less.
  readonly forTwo: boolean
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
  // Development builds only. False while a meal is under way or when the robot cannot begin now.
  readonly test: { order(order: MealOrder): boolean } | null
}

// 'fetch' brings the second tray from the counter, 'stow' takes the first one back to it.
type Step = 'wait' | 'cook' | 'serve' | 'fetch' | 'dine' | 'collect' | 'stow' | 'wash' | 'fade'
type Cell = { readonly x: number; readonly z: number }

type Stand = { cell: Cell; wx: number; wz: number; yaw: number }

// One tray and whoever eats from it.
type Serving = {
  readonly seat: number
  readonly approach: Cell
  readonly serve: Stand
  readonly tray: T.Vector3
  readonly trayTurn: T.Quaternion
  // Way round the tray is carried, so that it turns no more than a quarter on the table.
  readonly carryTurn: T.Quaternion
  // The visitor's controller, or null for the manor owner. May be gone, see dinerOf().
  readonly guest: HouseOwnerController | null
  readonly fadeMaterial: T.Material
  set: MealSet | null
  mode: TrayMode
  timer: number
  // 0 in the robot's hands, 1 on the table. At the counter 1 is put away.
  travel: number
  // How long nobody has sat at the tray.
  waited: number
  over: boolean
}

type Plan = {
  readonly counter: PlacedFurniture
  readonly cooking: CookCounter
  readonly cook: Stand
  readonly table: PlacedFurniture
  // The manor owner's first. The second one is served last and cleared first.
  readonly servings: readonly Serving[]
  // The same for both, or null for what belongs on the table.
  menu: MealMenuId | null
}

type SeatChoice = {
  readonly placed: PlacedFurniture
  readonly seat: number
  readonly approach: Cell
  readonly serve: Stand
}

type TrayMode = 'lift' | 'held' | 'transfer' | 'placed' | 'counter' | 'lower' | 'fade'

const HALF_PI = Math.PI / 2
const FIRST_MIN_SEC = 12
const FIRST_RANGE_SEC = 13
const PAUSE_MIN_SEC = 50
const PAUSE_RANGE_SEC = 40
const RECHECK_SEC = 8
const COOK_MIN_SEC = 9
const COOK_RANGE_SEC = 3
const TABLE_SEC = 1.8
// Taking a tray from the counter or putting it there, between two trips to the table.
const COUNTER_SEC = 1.2
const WASH_MIN_SEC = 3
const WASH_RANGE_SEC = 1
const SEAT_TIMEOUT_SEC = 90
const LAUNCH_RETRY_SEC = 0.3
const LAUNCH_GIVE_UP_SEC = 6
// How long the robot may finish its own chore before it is called to clear the table.
const CHORE_PATIENCE_SEC = 12
// Share of the serve and collect acts during which the tray fades from one place to the other.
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
  kcHamsterStove: { y: -0.05, z: -0.5, rx: 1.45 },
  kcPeachStove: { y: -0.05, z: -0.5, rx: 1.45 },
  kcBrickHearth: { y: -0.08, z: -0.52, rx: 1.45 },
  kcDogRange: { y: -0.08, z: -0.52, rx: 1.45 },
}
const LID = ['lid'] as const

// Flame ring under the pot.
const FIRE: Readonly<Record<string, { y: number; r: number; colors: readonly [number, number] }>> = {
  kcGasStove: { y: 1.8, r: 0.345, colors: [0x3f9cff, 0xa6e2ff] },
  kcHamsterStove: { y: 1.8, r: 0.345, colors: [0x3f9cff, 0xa6e2ff] },
  kcPeachStove: { y: 1.8, r: 0.345, colors: [0x3f9cff, 0xa6e2ff] },
  kcBrickHearth: { y: 1.65, r: 0.35, colors: [0xff7a1c, 0xffd447] },
  kcDogRange: { y: 1.65, r: 0.35, colors: [0xff7a1c, 0xffd447] },
}

// Height of the cutting surface and the rows of vegetables on it. The island has no board of its own.
const CHOPPING: Readonly<Record<string, { y: number; rows: readonly [number, number]; board: boolean }>> = {
  kcSteelPrep: { y: 1.76, rows: [0.13, 0.27], board: false },
  kcCatPrep: { y: 1.76, rows: [0.13, 0.27], board: false },
  kcRabbitPrep: { y: 1.76, rows: [0.13, 0.27], board: false },
  kcMarbleIsland: { y: 1.73, rows: [-0.09, 0.09], board: true },
  kcMelonIsland: { y: 1.73, rows: [-0.09, 0.09], board: true },
}

// Tool on the counter that the robot has in its hands while it cooks.
const TAKEN_TOOL: Readonly<Record<string, string>> = {
  kcSteelPrep: 'knife',
  kcCatPrep: 'knife',
  kcRabbitPrep: 'knife',
  kcBakeryBench: 'pin',
  kcSheepBench: 'pin',
  kcLemonBench: 'pin',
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
  // Serving the robot is busy with.
  let current = 0
  const secondFade = fadeClone(opts.material)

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

  // The cell next to the table that is closest to the tray. Those the diners come from are a last resort.
  function serveStand(
    nav: InteriorNavigator, reach: ReachableSet, placed: PlacedFurniture, room: string,
    approaches: readonly Cell[], tray: { wx: number; wz: number },
  ): Stand | null {
    const { w, d } = furnitureSpan(furnitureById[placed.id], placed.turn)
    let best: Stand | null = null
    let bestScore = Infinity
    const consider = (x: number, z: number, dx: number, dz: number): void => {
      if (!isOpen(nav, reach, x, z, room)) return
      const center = cellToWorld(layout, x, z)
      const wx = center.wx + dx * SERVE_STEP
      const wz = center.wz + dz * SERVE_STEP
      const isApproach = approaches.some((c) => c.x === x && c.z === z)
      const score = Math.hypot(tray.wx - wx, tray.wz - wz) + (isApproach ? 1000 : 0)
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
    taken?: Cell,
  ): Cell | null {
    for (const from of seat.from) {
      const { wx, wz } = toWorld(layout, placed, from.x, from.z)
      const cell = worldToCell(layout, wx, wz)
      if (taken && cell.x === taken.x && cell.z === taken.z) continue
      if (isOpen(nav, reach, cell.x, cell.z, room)) return cell
    }
    return null
  }

  // Two seats of one table, the manor owner's first. Every table has the same chance, and seats across from
  // each other come before others. Null when no table has room for both.
  function pairSeats(
    nav: InteriorNavigator, robotReach: ReachableSet, tables: readonly PlacedFurniture[],
    guest: HouseOwnerController,
  ): readonly [SeatChoice, SeatChoice] | null {
    const ownerNav = owner.getNav()
    const ownerReach = reachableFrom(ownerNav, owner.getActorState())
    const guestNav = guest.getNav()
    const guestReach = reachableFrom(guestNav, guest.getActorState())
    const found: (readonly [SeatChoice, SeatChoice])[][] = []
    for (const placed of tables) {
      const room = nav.getRoomIdAtCell(placed.x, placed.z)
      if (!room) continue
      const { seats } = DINING[placed.id]
      const facing: (readonly [SeatChoice, SeatChoice])[] = []
      const others: (readonly [SeatChoice, SeatChoice])[] = []
      seats.forEach((mine, i) => {
        const approach = seatApproach(ownerNav, ownerReach, placed, mine, room)
        if (!approach) return
        seats.forEach((theirs, k) => {
          if (k === i) return
          const guestApproach = seatApproach(guestNav, guestReach, placed, theirs, room, approach)
          if (!guestApproach) return
          const approaches = [approach, guestApproach]
          const serve = serveStand(
            nav, robotReach, placed, room, approaches, toWorld(layout, placed, mine.tray.x, mine.tray.z),
          )
          const guestServe = serveStand(
            nav, robotReach, placed, room, approaches, toWorld(layout, placed, theirs.tray.x, theirs.tray.z),
          )
          if (!serve || !guestServe) return
          const pairs = Math.cos(mine.yaw - theirs.yaw) < -0.9 ? facing : others
          pairs.push([
            { placed, seat: i, approach, serve },
            { placed, seat: k, approach: guestApproach, serve: guestServe },
          ])
        })
      })
      const pairs = facing.length > 0 ? facing : others
      if (pairs.length > 0) found.push(pairs)
    }
    if (found.length === 0) return null
    const pairs = found[Math.floor(rng() * found.length)]
    return pairs[Math.floor(rng() * pairs.length)]
  }

  function makeServing(
    { placed: table, seat, approach, serve }: SeatChoice, guest: HouseOwnerController | null,
  ): Serving {
    const spot = DINING[table.id].seats[seat]
    const tray = toWorld(layout, table, spot.tray.x, spot.tray.z)
    // The diner looks along -Z of the tray.
    const trayYaw = table.turn * HALF_PI + spot.yaw + Math.PI
    const reversed = Math.abs(wrapAngle(trayYaw - serve.yaw)) > HALF_PI
    return {
      seat,
      approach,
      serve,
      tray: new T.Vector3(tray.wx, spot.tray.y, tray.wz),
      trayTurn: new T.Quaternion().setFromAxisAngle(AXIS_Y, trayYaw),
      carryTurn: new T.Quaternion().setFromAxisAngle(AXIS_Y, reversed ? Math.PI : 0),
      guest,
      fadeMaterial: guest ? secondFade : opts.fadeMaterial,
      set: null,
      mode: 'held',
      timer: 0,
      travel: 0,
      waited: 0,
      over: false,
    }
  }

  function makePlan(order?: MealOrder): Plan | null {
    const nav = robot.getNav()
    const furniture = nav.getFurnitureList()
    const robotReach = reachableFrom(nav, robot.getActorState())
    const counters: { placed: PlacedFurniture; stand: Stand }[] = []
    for (const placed of furniture) {
      if (!Object.hasOwn(COOKING, placed.id) || !opts.furniturePlay(placed.uid)) continue
      if (order?.counterUid !== undefined && placed.uid !== order.counterUid) continue
      for (const stand of cookStands(nav, robotReach, placed)) counters.push({ placed, stand })
    }
    if (counters.length === 0) return null

    const tables = furniture.filter((it) =>
      Object.hasOwn(DINING, it.id) &&
      (order?.tableUid === undefined || it.uid === order.tableUid) &&
      opts.furniturePlay(it.uid))
    const visitor = order && !order.forTwo ? null : opts.guest()
    const guest = visitor?.getActorState().active ? visitor : null
    const pair = guest ? pairSeats(nav, robotReach, tables, guest) : null
    if (order?.forTwo && !pair) return null
    const seats: SeatChoice[] = []
    if (!pair) {
      const ownerNav = owner.getNav()
      const ownerReach = reachableFrom(ownerNav, owner.getActorState())
      for (const placed of tables) {
        const room = nav.getRoomIdAtCell(placed.x, placed.z)
        if (!room) continue
        DINING[placed.id].seats.forEach((seat, i) => {
          const approach = seatApproach(ownerNav, ownerReach, placed, seat, room)
          if (!approach) return
          const tray = toWorld(layout, placed, seat.tray.x, seat.tray.z)
          const serve = serveStand(nav, robotReach, placed, room, [approach], tray)
          if (serve) seats.push({ placed, seat: i, approach, serve })
        })
      }
      if (seats.length === 0) return null
    }

    const { placed: counter, stand: cook } = counters[Math.floor(rng() * counters.length)]
    const first = pair ? pair[0] : seats[Math.floor(rng() * seats.length)]
    return {
      counter,
      cooking: COOKING[counter.id],
      cook,
      table: first.placed,
      servings: pair ? [makeServing(first, null), makeServing(pair[1], guest)] : [makeServing(first, null)],
      menu: null,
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
    if (Object.hasOwn(TAKEN_TOOL, counter.id)) counterPlay.movePart(TAKEN_TOOL[counter.id], { scale: 0 })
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

  function dishUp(serving: Serving, mode: 'lift' | 'counter'): void {
    const { menu, table, servings } = plan!
    serving.set = menu
      ? createMealSet(menu, opts.material)
      : createTableSet(table.id, serving.seat, opts.material, serving.fadeMaterial, serving === servings[0])
    root.add(serving.set.root)
    serving.timer = 0
    serving.mode = mode
  }

  function readHands(serving: Serving): void {
    const anchor = robot.carryAnchor
    anchor.updateWorldMatrix(true, false)
    anchor.matrixWorld.decompose(handPos, handTurn, handScale)
    handTurn.multiply(serving.carryTurn)
  }

  function showTray(serving: Serving, opacity: number, timeSec: number): void {
    const set = serving.set!
    set.setMaterial(opacity < 1 ? serving.fadeMaterial : opts.material)
    if (opacity < 1) serving.fadeMaterial.opacity = opacity
    set.root.visible = opacity > 0.004
    set.update(timeSec, opacity)
  }

  function holdTray(serving: Serving): void {
    readHands(serving)
    const set = serving.set!
    set.setLaid(false)
    set.root.position.copy(handPos)
    set.root.quaternion.copy(handTurn)
  }

  function layTray(serving: Serving): void {
    const set = serving.set!
    set.setLaid(true)
    set.root.position.copy(serving.tray)
    set.root.quaternion.copy(serving.trayTurn)
  }

  // The tray stays in world space. It is either in the hands or on the table and fades from one to the other.
  function updateTray(serving: Serving, dt: number, timeSec: number): void {
    if (!serving.set) return
    serving.timer += dt
    const { mode, timer: elapsed, travel } = serving
    if (mode === 'lift') {
      holdTray(serving)
      showTray(serving, smooth(elapsed / LIFT_SEC), timeSec)
      if (elapsed >= LIFT_SEC) serving.mode = 'held'
    } else if (mode === 'held') {
      holdTray(serving)
      showTray(serving, 1, timeSec)
    } else if (mode === 'transfer') {
      if (travel < 0.5) holdTray(serving)
      else layTray(serving)
      showTray(serving, smooth(Math.abs(2 * travel - 1)), timeSec)
    } else if (mode === 'placed') {
      layTray(serving)
      showTray(serving, 1, timeSec)
    } else if (mode === 'counter') {
      holdTray(serving)
      showTray(serving, smooth(1 - travel), timeSec)
    } else if (mode === 'lower') {
      holdTray(serving)
      showTray(serving, 1 - smooth(elapsed / LOWER_SEC), timeSec)
      if (elapsed >= LOWER_SEC) putAway(serving)
    } else {
      showTray(serving, 1 - smooth(elapsed / FADE_SEC), timeSec)
      if (elapsed >= FADE_SEC) dropSet(serving)
    }
  }

  function dropSet(serving: Serving): void {
    serving.set?.dispose()
    serving.set = null
  }

  // Out of the hands, at the counter.
  function putAway(serving: Serving): void {
    dropSet(serving)
    robot.setCarrying(false)
  }

  function place(serving: Serving): void {
    serving.mode = 'placed'
    robot.setCarrying(false)
  }

  function take(serving: Serving): void {
    serving.mode = 'held'
    robot.setCarrying(true)
  }

  // Lets the tray fade where it is. One that was never fetched is out of the meal all the same.
  function strand(serving: Serving): void {
    if (serving.mode === 'fade') return
    serving.set?.restore()
    serving.mode = 'fade'
    serving.timer = 0
  }

  // --- Diners ---

  // Null once the visitor is gone. Their controller must not be touched any more.
  function dinerOf(serving: Serving): HouseOwnerController | null {
    if (!serving.guest) return owner
    return opts.guest() === serving.guest ? serving.guest : null
  }

  function isExpected(serving: Serving): boolean {
    return dinerOf(serving)?.getActorState().active === true
  }

  // They let go of the cup and the cutlery and get up.
  function dismissDiners(): void {
    if (!plan) {
      owner.cancelMeal()
      return
    }
    for (const serving of plan.servings) dinerOf(serving)?.cancelMeal()
  }

  // Whether the tray needs no more waiting for.
  function isOver(serving: Serving, dt: number): boolean {
    if (serving.over || !serving.set || serving.mode === 'fade') return true
    const diner = isExpected(serving) ? dinerOf(serving) : null
    if (diner) {
      const phase = diner.getMealPhase()
      if (phase === 'dining') return false
      serving.waited += dt
      if (phase !== 'done' && phase !== 'none') {
        if (serving.waited < SEAT_TIMEOUT_SEC) return false
        diner.cancelMeal()
      }
    }
    serving.over = true
    return true
  }

  // --- Steps ---

  function begin(order?: MealOrder): boolean {
    if (!owner.getActorState().active || !robot.getActorState().freeForSocial) return false
    plan = makePlan(order)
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

  function serve(index: number): void {
    current = index
    launch(plan!.servings[index].serve, 'serve', TABLE_SEC)
    step = 'serve'
    errandPhase(0)
  }

  // Everything is on the table. Both are called at once.
  function callDiners(): void {
    const { table, servings } = plan!
    for (const serving of servings) {
      if (serving.mode !== 'placed' || !serving.set || !isExpected(serving)) continue
      dinerOf(serving)!.requestMeal({ uid: table.uid, seat: serving.seat, set: serving.set })
    }
    startCallout(servings[0].set!.menu)
    step = 'dine'
  }

  // The second tray does not make it to the table. The first one is eaten all the same.
  function giveUpSecond(): void {
    pending = null
    robot.cancelErrand()
    robot.setCarrying(false)
    strand(plan!.servings[1])
    callDiners()
  }

  function collect(index: number, wait: number): void {
    current = index
    launch(plan!.servings[index].serve, 'collect', TABLE_SEC, wait)
    step = 'collect'
  }

  // The last tray served goes first.
  function clearTable(): void {
    dismissDiners()
    const { servings } = plan!
    let last = 0
    servings.forEach((serving, i) => {
      if (serving.mode !== 'placed' || !serving.set) return
      serving.set.restore()
      last = i
    })
    collect(last, CHORE_PATIENCE_SEC)
  }

  // The trays are stranded: let them fade where they are and end the meal.
  function fade(): void {
    clearCallout()
    stopCooking()
    pending = null
    robot.cancelErrand()
    robot.setCarrying(false)
    dismissDiners()
    if (!plan || plan.servings.every((serving) => !serving.set)) {
      finish()
      return
    }
    for (const serving of plan.servings) strand(serving)
    step = 'fade'
  }

  function finish(): void {
    clearCallout()
    stopCooking()
    pending = null
    robot.cancelErrand()
    robot.setCarrying(false)
    // The diners let go of the cup and the cutlery before they are released.
    dismissDiners()
    if (plan) for (const serving of plan.servings) dropSet(serving)
    plan = null
    current = 0
    step = 'wait'
    timer = PAUSE_MIN_SEC + rng() * PAUSE_RANGE_SEC
  }

  function cancel(): void {
    if (disposed) return
    clearCallout()
    if (step === 'wait') return
    finish()
  }

  // How far the tray has changed places in the present act.
  function handover(): number {
    return T.MathUtils.clamp((robot.getErrand().progress - TRAVEL_FROM) / (TRAVEL_TO - TRAVEL_FROM), 0, 1)
  }

  function updateStep(dt: number, timeSec: number): void {
    const { servings, cook: cookStand } = plan!
    const serving = servings[current]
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
      if (!serving.set) {
        stopCooking()
        // Either a dish on a tray, or what belongs on this table.
        plan!.menu = rng() < 0.5 ? pickMenu() : null
        dishUp(serving, 'lift')
        robot.setCarrying(true)
      }
      if (phase === 'done') serve(0)
    } else if (step === 'serve') {
      const phase = errandPhase(dt)
      if (phase === 'failed' && serving.mode !== 'placed') {
        if (current > 0) giveUpSecond()
        else finish()
        return
      }
      if (phase === 'acting') {
        serving.travel = handover()
        if (serving.travel >= 1) {
          if (serving.mode !== 'placed') place(serving)
        } else if (serving.travel > 0) {
          serving.mode = 'transfer'
        }
      } else if (phase !== 'going') {
        if (serving.mode !== 'placed') place(serving)
        if (phase === 'leaving') return
        const next = current === 0 && servings.length > 1 ? servings[1] : null
        if (next && isExpected(next)) {
          current = 1
          launch(cookStand, 'collect', COUNTER_SEC)
          step = 'fetch'
          errandPhase(0)
        } else {
          if (next) strand(next)
          callDiners()
        }
      }
    } else if (step === 'fetch') {
      const phase = errandPhase(dt)
      // The visitor has left before there was anything to carry.
      if (phase === 'failed' || (!serving.set && !isExpected(serving))) {
        giveUpSecond()
        return
      }
      if (phase === 'going') return
      const taken = phase === 'acting' ? handover() : 1
      if (taken > 0 && !serving.set) dishUp(serving, 'counter')
      serving.travel = 1 - taken
      if (taken >= 1 && serving.mode !== 'held') take(serving)
      if (phase === 'done') serve(current)
    } else if (step === 'dine') {
      // Both have to be asked, since each has a clock of its own.
      let waiting = false
      for (const each of servings) if (!isOver(each, dt)) waiting = true
      if (!waiting) clearTable()
    } else if (step === 'collect') {
      const phase = errandPhase(dt)
      if (phase === 'failed') {
        fade()
        return
      }
      if (phase === 'acting') {
        const taken = handover()
        serving.travel = 1 - taken
        if (taken >= 1) {
          if (serving.mode !== 'held') take(serving)
        } else if (taken > 0) {
          serving.mode = 'transfer'
        }
      } else if (phase !== 'going') {
        if (serving.mode !== 'held') take(serving)
        if (phase === 'leaving') return
        if (current > 0) {
          launch(cookStand, 'serve', COUNTER_SEC)
          step = 'stow'
        } else {
          launch(cookStand, 'wash', WASH_MIN_SEC + rng() * WASH_RANGE_SEC)
          step = 'wash'
        }
        errandPhase(0)
      }
    } else if (step === 'stow') {
      const phase = errandPhase(dt)
      if (phase === 'failed') {
        fade()
        return
      }
      if (phase === 'going') return
      const gone = phase === 'acting' ? handover() : 1
      if (serving.set) {
        serving.travel = gone
        if (gone >= 1) putAway(serving)
        else if (gone > 0) serving.mode = 'counter'
      }
      if (phase === 'done') {
        collect(current - 1, 0)
        errandPhase(0)
      }
    } else if (step === 'wash') {
      const phase = errandPhase(dt)
      if (phase === 'failed') {
        fade()
        return
      }
      if (phase === 'going') return
      if (serving.set && serving.mode === 'held') {
        serving.timer = 0
        serving.mode = 'lower'
      }
      if (phase === 'done') finish()
    } else if (step === 'fade') {
      if (servings.every((each) => !each.set)) finish()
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
    if (plan) for (const serving of plan.servings) updateTray(serving, dt, timeSec)
    updateCallout(dt)
  }

  function syncInterior(interior: HouseInterior): void {
    if (disposed || !plan || step === 'fade') return
    const nav = robot.getNav()
    const counterReady = isIntact(plan.counter, interior) && nav.isCellWalkable(plan.cook.cell.x, plan.cook.cell.z)
    const clearing = step === 'collect' || step === 'stow' || step === 'wash'
    const { servings, table } = plan
    // Trays that are gone or fading need nothing any more.
    const relevant = servings.filter(({ set, mode }) =>
      clearing ? set !== null && (mode === 'placed' || mode === 'transfer') : mode !== 'fade')
    if (relevant.length > 0) {
      const tableReady = isIntact(table, interior) && relevant.every(({ approach, serve: { cell } }) =>
        nav.isCellWalkable(cell.x, cell.z) && (clearing || nav.isCellWalkable(approach.x, approach.z)))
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
      secondFade.dispose()
      effects.dispose()
      root.removeFromParent()
    },
    test: development
      ? {
          order: (order) => !disposed && step === 'wait' && opts.canRun() && begin(order),
        }
      : null,
  }
}
