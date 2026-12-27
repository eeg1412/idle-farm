import { furnitureById, type HouseLayoutDef } from '../../game/house-catalog.ts'
import { doorClearanceCells, type HouseInterior } from '../../game/house-interior.ts'
import type { ManagerGender, ManagerRoleId } from '../../game/manager-roster.ts'
import { cellSize, cellToWorld, worldToCell } from './materials'
import type { AloneUsePlan, HouseFigureSource, HouseOwnerController } from './owner-actor'
import { pairUse } from './owner-use'
import type { HouseRobotController } from './robot-actor'
import type { InteriorNavigator, NavCell, NavPoint } from './robot-nav'
import type { InteriorEditPreview } from './scene'
import { createSharedRun, findPairs, shuffled, type PairKind, type PairSearch } from './shared-run'

declare const __DEV_TEST_MODE__: boolean
const development = typeof __DEV_TEST_MODE__ !== 'undefined' && __DEV_TEST_MODE__

export type VisitRole = Exclude<ManagerRoleId, 'robot'>
export type VisitCandidate = { readonly role: VisitRole; readonly gender: ManagerGender }
export type VisitSource = {
  // Empty while nobody may come over.
  readonly candidates: () => readonly VisitCandidate[]
}

export type HouseVisitOptions = {
  layout: HouseLayoutDef
  robot: HouseRobotController
  owner: HouseOwnerController
  rng: () => number
  // Adds the visitor to the scene, not shown yet.
  createGuest: (figure: HouseFigureSource) => HouseOwnerController
  // Takes the visitor out of the scene for good.
  removeGuest: (guest: HouseOwnerController) => void
  // Where someone waits to greet whoever comes in at the front door.
  standby: () => { readonly wx: number; readonly wz: number }
  isMounted: (uid: number) => boolean
  // False during the welcome, a chat with the robot or a meal, and in a house without a manor owner.
  canStart: () => boolean
  mealBusy: () => boolean
}

export type HouseVisit = {
  readonly guest: HouseOwnerController | null
  // The visitor may be served. Holds until a meal that began in time is over.
  readonly staying: boolean
  // From the welcome of a visitor to the farewell. The manor owner has no time for anyone else.
  readonly directing: boolean
  // No new meal now.
  readonly holdsMeals: boolean
  // The visitor is on the way in, inside or on the way out.
  readonly usesDoor: boolean
  setSource(source: VisitSource | null): void
  // The welcome is over: someone may drop by from now on.
  arrive(): void
  update(dt: number): void
  syncInterior(interior: HouseInterior, editPreview?: InteriorEditPreview | null): void
  // For layout editing. The visit goes on and its time keeps running.
  setHidden(hidden: boolean, interior?: HouseInterior): void
  // Sends the visitor away at once.
  cancel(): void
  dispose(): void
  // Development builds only.
  readonly test: VisitTest | null
}

export type VisitTest = {
  // 'coming' lasts until the two have greeted each other, 'leaving' begins with the farewell.
  readonly stage: 'away' | 'coming' | 'here' | 'leaving'
  // The two are doing something together.
  readonly engaged: boolean
  // While held nobody drops by unasked and the two start nothing by themselves.
  hold(held: boolean): void
  // Has that manager come over, or anyone. Sets off as soon as the owner is free. False when nobody can.
  call(role: VisitRole | null): boolean
  // Ends what the two are doing.
  stop(): void
  // The visit lasts its full time from now on.
  extend(): void
  pair(kind: PairKind, only: PairSearch['only']): boolean
  // The visitor uses a piece alone with the owner beside.
  keepCompany(plan: AloneUsePlan, companionUid?: number): boolean
  // Begins the farewell.
  dismiss(): boolean
}

type Phase =
  | 'off'
  | 'receive'
  | 'door'
  | 'enter'
  | 'greet'
  | 'stay'
  | 'farewell'
  | 'guestToDoor'
  | 'ownerToDoor'
  | 'goodbye'
  | 'leaving'

type Spot = { readonly point: NavPoint; readonly lookWx: number; readonly lookWz: number }

// 'use' shares a piece, 'company' has the owner stand by while the visitor uses one for one person.
type JointKind = 'use' | 'company' | 'talk'
const JOINT_KINDS: readonly JointKind[] = ['use', 'company', 'talk']
const JOINT_WEIGHT: Readonly<Record<JointKind, number>> = { use: 0.5, company: 0.25, talk: 0.25 }

const FIRST_MIN_SEC = 10
const FIRST_RANGE_SEC = 10
const AGAIN_MIN_SEC = 120
const AGAIN_RANGE_SEC = 60
const RECHECK_SEC = 5
const FIRST_CHANCE = 0.6
const AGAIN_CHANCE = 0.3
const VISIT_MS = 600_000
const LAST_MEAL_MS = 100_000
const WRAP_UP_SEC = 60

const RECEIVE_IDLE_SEC = 12
const FAREWELL_IDLE_SEC = 15
const WALK_LIMIT_SEC = 60
const RETRY_SEC = 1
const FADE_IN_SEC = 0.7
const DOORWAY_WAIT_SEC = 6
const DOORWAY_CLEARANCE = 2.2
const WALK_IN_SEC = 8
const GREET_SEC = 2.8
const GREET_REACH = 6
const DEPART_SEC = 15
// Further away the visitor could not get to the door and would walk through walls.
const DEPART_REACH = 3
const THRESHOLD_INSET = 0.85

const JOINT_MIN_SEC = 2
const JOINT_RANGE_SEC = 3
const JOINT_RETRY_SEC = 3
const CHAT_MIN_SEC = 8
const CHAT_RANGE_SEC = 3
const CHAT_MAX_STEPS = 16
const CHAT_WALK_SEC = 10
const CHAT_STEP_SEC = 0.9
const CHAT_BEAT = 1.7
const CHAT_DISTANCE = 1.9

const COMPANY_PIECES = 4
const COMPANY_PATHS = 12
const COMPANY_NEAR = 2.2
const COMPANY_FAR = 5
const COMPANY_IDEAL = 3
// From where the visitor gets on and off, so that the two never block each other there.
const COMPANY_CLEARANCE = 1.9
const COMPANY_STEP_COST = 0.15
// In front of a sofa the owner would hide the television. Only for want of anything else.
const COMPANY_VIEW_COS = 0.77
const COMPANY_VIEW_COST = 10
// Beside a door the owner would hold up the robot.
const COMPANY_DOOR_COST = 5
const GESTURE_MIN_SEC = 3
const GESTURE_RANGE_SEC = 2
const GESTURE_GAP_MIN_SEC = 3
const GESTURE_GAP_RANGE_SEC = 3

export function createHouseVisit(opts: HouseVisitOptions): HouseVisit {
  const { layout, robot, owner, rng } = opts
  const run = createSharedRun(rng)
  const doorCells = doorClearanceCells(layout)
  const entCenterX = (layout.entrance.x + layout.entrance.span / 2) * cellSize - layout.width
  const doorWz = layout.depth - THRESHOLD_INSET

  let source: VisitSource | null = null
  let disposed = false
  let hidden = false
  let phase: Phase = 'off'
  let timer = 0
  let endsAt = 0

  // Before anyone comes.
  let waiting = false
  let rollIn = 0
  let isFirstRoll = false
  // No meal before the first roll, so that a visitor finds the table free.
  let isExpecting = false
  let serial = 0
  let loading = false
  let figure: HouseFigureSource | null = null
  // Only while testing.
  let isHeld = false
  let isCalled = false

  let guest: HouseOwnerController | null = null
  let ownerGreets = false

  // One of the two walking to the door.
  let spot: Spot | null = null
  let retryIn = 0
  let idleSec = 0
  let walkSec = 0

  // Meals. `open` was settled before the present one began.
  let open = false
  let ate = false

  // What the two do together.
  let jointIn = 0
  let lastJoint: JointKind | null = null
  let chat: 'none' | 'approach' | 'talk' = 'none'
  let chatTimer = 0
  let chatLimit = 0
  // What the visitor uses alone, and whether the owner stands beside it.
  let company: AloneUsePlan | null = null
  let isBeside = false
  let besideIn = 0
  let gestureIn = 0
  let lastCompanyUid: number | null = null

  function isFree(actor: HouseOwnerController): boolean {
    return actor.getActorState().freeForSocial
  }

  function wantsMeal(actor: HouseOwnerController): boolean {
    const meal = actor.getMealPhase()
    return meal === 'wanted' || meal === 'going' || meal === 'dining'
  }

  function rollLater(): void {
    isExpecting = false
    rollIn = AGAIN_MIN_SEC + rng() * AGAIN_RANGE_SEC
  }

  // --- Off ---

  function updateOff(dt: number): void {
    if (!waiting || loading) return
    if (figure) {
      if (isHeld && !isCalled) return
      if (!opts.canStart() || !isFree(owner)) return
      if (!source || source.candidates().length === 0) {
        figure = null
        rollLater()
        return
      }
      receive(figure)
      return
    }
    if (isHeld) return
    rollIn -= dt
    if (rollIn > 0) return
    const candidates = source ? source.candidates() : []
    if (candidates.length === 0) {
      isExpecting = false
      rollIn = RECHECK_SEC
      return
    }
    const chance = isFirstRoll ? FIRST_CHANCE : AGAIN_CHANCE
    isFirstRoll = false
    if (rng() >= chance) {
      rollLater()
      return
    }
    void load(candidates[Math.floor(rng() * candidates.length)])
  }

  // The managers' models are only fetched once somebody is about to come.
  async function load({ role, gender }: VisitCandidate, called = false): Promise<void> {
    const token = ++serial
    isCalled = called
    loading = true
    try {
      const { visitorFigure } = await import('../figures/visitor')
      if (token === serial) figure = visitorFigure(role, gender)
    } catch (error) {
      if (token === serial) rollLater()
      console.error('Could not load the visiting manager', error)
    } finally {
      if (token === serial) loading = false
    }
  }

  // --- Getting to the door ---

  function pointAt(wx: number, wz: number): NavPoint {
    const nav = owner.getNav()
    let cell = worldToCell(layout, wx, wz)
    if (!nav.isCellWalkable(cell.x, cell.z)) {
      // The middle of the door lies between two cells. Take the other one, at its centre.
      const beside = { x: cell.x - 1, z: cell.z }
      if (nav.isCellWalkable(beside.x, beside.z)) {
        cell = beside
        return { ...cellToWorld(layout, cell.x, cell.z), y: 0, zone: 'indoor', cell }
      }
    }
    return { wx, wz, y: 0, zone: 'indoor', cell }
  }

  function setSpot(next: Spot): void {
    spot = next
    retryIn = 0
    idleSec = 0
    walkSec = 0
  }

  // True once there, or when it is no use waiting any longer. Time on the way does not count as idle.
  function walkToSpot(actor: HouseOwnerController, dt: number, idleLimit: number): boolean {
    const { task, freeForSocial } = actor.getActorState()
    if (task === 'ready') return true
    walkSec += dt
    if (task !== 'going') {
      idleSec += dt
      retryIn -= dt
      if (retryIn <= 0 && freeForSocial) {
        retryIn = RETRY_SEC
        actor.goAndWait(spot!.point, spot!.lookWx, spot!.lookWz)
      }
    }
    return idleSec >= idleLimit || walkSec >= WALK_LIMIT_SEC
  }

  function ownerSpot(): Spot {
    const { wx, wz } = opts.standby()
    return { point: pointAt(wx, wz), lookWx: entCenterX, lookWz: doorWz }
  }

  // The two nod to each other. The owner only takes part from nearby.
  function greet(next: Phase): void {
    const o = owner.getActorState()
    const g = guest!.getActorState()
    const { wx: ownerWx, wz: ownerWz } = o
    const { wx: guestWx, wz: guestWz } = g
    ownerGreets = Math.hypot(ownerWx - guestWx, ownerWz - guestWz) <= GREET_REACH
    guest!.cancelTask()
    owner.cancelTask()
    guest!.startWelcomeGreet(ownerWx, ownerWz, GREET_SEC)
    if (ownerGreets) owner.startWelcomeGreet(guestWx, guestWz, GREET_SEC)
    phase = next
    timer = 0
  }

  function releaseOwner(): void {
    if (ownerGreets) owner.finishWelcome()
    ownerGreets = false
  }

  // --- Coming in ---

  function receive(next: HouseFigureSource): void {
    figure = null
    guest = opts.createGuest(next)
    guest.setSleepAllowed(false)
    owner.setSleepAllowed(false)
    // From now on the two only do what is arranged here.
    guest.setSoloUseAllowed(false)
    owner.setSoloUseAllowed(false)
    phase = 'receive'
    timer = 0
    setSpot(ownerSpot())
  }

  function isDoorwayClear(): boolean {
    const { wx, wz, layoutHidden } = robot.getActorState()
    return layoutHidden || Math.hypot(wx - entCenterX, wz - doorWz) >= DOORWAY_CLEARANCE
  }

  function settleIn(): void {
    phase = 'stay'
    lastJoint = null
    lastCompanyUid = null
    pauseJoint()
  }

  // --- Together ---

  function pauseJoint(): void {
    jointIn = JOINT_MIN_SEC + rng() * JOINT_RANGE_SEC
  }

  function startPair(kind: PairKind, only?: PairSearch['only']): boolean {
    return run.start(owner, guest!, findPairs(kind, {
      nav: owner.getNav(), rng, isMounted: opts.isMounted, lastUid: run.uid, only,
    }))
  }

  function startStandingChat(): boolean {
    const nav: InteriorNavigator = guest!.getNav()
    const o = owner.getActorState()
    const g = guest!.getActorState()
    if (!o.cell || !g.cell) return false
    let best: { x: number; z: number } | null = null
    let bestSteps = Infinity
    for (const cell of nav.getAdjacentWalkableCells(o.cell)) {
      const { wx, wz } = cellToWorld(layout, cell.x, cell.z)
      if (Math.hypot(wx - o.wx, wz - o.wz) < CHAT_DISTANCE) continue
      const steps = nav.findIndoorCellStepCount(g.cell, cell, CHAT_MAX_STEPS)
      if (steps >= 0 && steps < bestSteps) {
        bestSteps = steps
        best = cell
      }
    }
    if (!best) return false
    const { wx, wz } = cellToWorld(layout, best.x, best.z)
    if (!guest!.goAndWait({ wx, wz, y: 0, zone: 'indoor', cell: best }, o.wx, o.wz)) return false
    owner.startSocialWait(g.wx, g.wz, 'mate')
    chat = 'approach'
    chatTimer = 0
    chatLimit = CHAT_WALK_SEC + bestSteps * CHAT_STEP_SEC
    return true
  }

  function startTalk(): boolean {
    // Whichever place works out first after shuffling: every place that is possible is equally likely.
    for (const place of shuffled(['sofaTalk', 'tableTalk', 'stand'] as const, rng)) {
      if (place === 'stand' ? startStandingChat() : (place === 'sofaTalk' || !opts.mealBusy()) && startPair(place)) {
        return true
      }
    }
    return false
  }

  function endChat(): void {
    if (chat === 'none') return
    chat = 'none'
    guest?.cancelTask()
    guest?.cancelSocial()
    owner.cancelSocial()
    pauseJoint()
  }

  function updateChat(dt: number): void {
    chatTimer += dt
    const o = owner.getActorState()
    const g = guest!.getActorState()
    if (chat === 'approach') {
      if (o.socialState !== 'waiting' || (g.task !== 'going' && g.task !== 'ready') || chatTimer >= chatLimit) {
        endChat()
        return
      }
      if (g.task !== 'ready') return
      const { wx: ownerWx, wz: ownerWz } = o
      const { wx: guestWx, wz: guestWz } = g
      const sec = CHAT_MIN_SEC + rng() * CHAT_RANGE_SEC
      guest!.cancelTask()
      owner.startSocialChat(guestWx, guestWz, sec)
      guest!.startSocialChat(ownerWx, ownerWz, sec, CHAT_BEAT)
      chat = 'talk'
      chatTimer = 0
      chatLimit = sec + 1
      return
    }
    if (o.socialState !== 'chatting' || g.socialState !== 'chatting' || chatTimer >= chatLimit) endChat()
  }

  // --- Keeping company ---

  // There are seats for both: better used together.
  function canShare({ uid, id }: AloneUsePlan): boolean {
    const slots = pairUse(id)?.slots
    return slots !== undefined && slots.some(([a, b]) =>
      (owner.planShared(uid, a, []) !== null && guest!.planShared(uid, b, []) !== null) ||
      (owner.planShared(uid, b, []) !== null && guest!.planShared(uid, a, []) !== null))
  }

  // Where the owner has the visitor in view without standing in the way.
  function findCompanySpot({ uid, id, approachCell, useWx, useWz, useYaw }: AloneUsePlan): Spot | null {
    const nav = owner.getNav()
    const from = owner.getActorState().cell
    const g = guest!.getActorState()
    if (!from) return null
    const room = nav.getRoomIdAtCell(approachCell.x, approachCell.z)
    const approach = cellToWorld(layout, approachCell.x, approachCell.z)
    const isSofa = furnitureById[id].sub === 'livingSofa'
    const places: { cell: NavCell; wx: number; wz: number; cost: number }[] = []
    for (let z = 0; z < layout.depth; z++) {
      for (let x = 0; x < layout.width; x++) {
        if (!nav.isCellWalkable(x, z) || nav.getRoomIdAtCell(x, z) !== room) continue
        if (g.cell && g.cell.x === x && g.cell.z === z) continue
        const { wx, wz } = cellToWorld(layout, x, z)
        const dx = wx - useWx
        const dz = wz - useWz
        const distance = Math.hypot(dx, dz)
        if (distance < COMPANY_NEAR || distance > COMPANY_FAR) continue
        if (Math.hypot(wx - approach.wx, wz - approach.wz) < COMPANY_CLEARANCE) continue
        const isInView = isSofa && dx * Math.sin(useYaw) + dz * Math.cos(useYaw) > COMPANY_VIEW_COS * distance
        places.push({
          cell: { x, z }, wx, wz,
          cost: Math.abs(distance - COMPANY_IDEAL) + 0.5 * rng() + (isInView ? COMPANY_VIEW_COST : 0) +
            (doorCells.some((it) => it.x === x && it.z === z) ? COMPANY_DOOR_COST : 0),
        })
      }
    }
    places.sort((a, b) => a.cost - b.cost)

    // Someone already on the piece needs no way there.
    const walker = g.occupiedFurnitureUids.includes(uid) ? null : g.cell
    let best: (typeof places)[number] | null = null
    let bestCost = Infinity
    for (const place of places.slice(0, COMPANY_PATHS)) {
      if (place.cost >= bestCost) break
      const steps = nav.findIndoorCellStepCount(from, place.cell)
      const cost = place.cost + steps * COMPANY_STEP_COST
      if (steps < 0 || cost >= bestCost) continue
      if (walker && !nav.findIndoorPath(walker, approachCell, place.cell)) continue
      best = place
      bestCost = cost
    }
    if (!best) return null
    const { cell, wx, wz } = best
    return {
      point: { wx, wz, y: 0, zone: 'indoor', cell: { x: cell.x, z: cell.z } },
      lookWx: useWx,
      lookWz: useWz,
    }
  }

  // What the visitor could use alone, with the piece of last time at the end.
  function alonePlans(): AloneUsePlan[] {
    const plans = guest!.planAlone()
    return [
      ...plans.filter((it) => it.uid !== lastCompanyUid),
      ...plans.filter((it) => it.uid === lastCompanyUid),
    ]
  }

  function pauseGestures(): void {
    gestureIn = GESTURE_GAP_MIN_SEC + rng() * GESTURE_GAP_RANGE_SEC
  }

  function beginCompany(plan: AloneUsePlan): void {
    company = plan
    lastCompanyUid = plan.uid
    isBeside = false
    besideIn = RETRY_SEC
  }

  function goBeside(plan: AloneUsePlan): boolean {
    const place = findCompanySpot(plan)
    return place !== null && owner.goAndWait(place.point, place.lookWx, place.lookWz)
  }

  function startCompany(): boolean {
    let tries = 0
    for (const plan of alonePlans()) {
      if (canShare(plan)) continue
      if (++tries > COMPANY_PIECES) break
      if (!goBeside(plan)) continue
      if (guest!.goAlone(plan)) {
        beginCompany(plan)
        return true
      }
      owner.cancelTask()
    }
    return false
  }

  // The owner is eating and joins in later.
  function startWithoutOwner(): boolean {
    const plan = alonePlans().slice(0, COMPANY_PIECES).find((it) => guest!.goAlone(it))
    if (!plan) return false
    beginCompany(plan)
    return true
  }

  function leaveSide(): void {
    isBeside = false
    owner.cancelTask()
    owner.cancelSocial()
  }

  function endCompany(): void {
    if (!company) return
    company = null
    leaveSide()
    pauseJoint()
  }

  function updateCompany(plan: AloneUsePlan, dt: number): void {
    const g = guest!.getActorState()
    if (!g.claimedFurnitureUids.includes(plan.uid)) {
      endCompany()
      return
    }
    const isCalled = wantsMeal(owner)
    // With a meal for both, the owner waits for the visitor.
    if (isCalled && !wantsMeal(guest!)) {
      leaveSide()
      return
    }
    const o = owner.getActorState()
    if (o.task === 'going') return
    if (o.task === 'ready') {
      owner.startSocialWait(plan.useWx, plan.useWz, 'mate')
      isBeside = true
      pauseGestures()
      return
    }
    if (o.socialState === 'chatting') return
    if (o.socialState === 'waiting') {
      if (isCalled || !g.occupiedFurnitureUids.includes(plan.uid)) return
      gestureIn -= dt
      if (gestureIn > 0) return
      owner.startSocialChat(g.wx, g.wz, GESTURE_MIN_SEC + rng() * GESTURE_RANGE_SEC)
      pauseGestures()
      return
    }
    if (isBeside) {
      // A gesture is over, unless the owner is being moved off a cell that has just been built over.
      const isStill = o.moveDx === 0 && o.moveDz === 0
      if (o.freeForSocial || (isStill && owner.getMealPhase() === 'wanted')) {
        owner.startSocialWait(plan.useWx, plan.useWz, 'mate')
        return
      }
      isBeside = false
    }
    besideIn -= dt
    if (besideIn > 0 || !o.freeForSocial) return
    besideIn = RETRY_SEC
    goBeside(plan)
  }

  // --- What comes next ---

  // Drawn by weight, with the kind of last time at the end.
  function jointOrder(): JointKind[] {
    const left = JOINT_KINDS.filter((kind) => kind !== lastJoint)
    const order: JointKind[] = []
    while (left.length > 0) {
      let r = rng() * left.reduce((sum, kind) => sum + JOINT_WEIGHT[kind], 0)
      let i = 0
      while (i < left.length - 1 && (r -= JOINT_WEIGHT[left[i]]) > 0) i++
      order.push(...left.splice(i, 1))
    }
    if (lastJoint) order.push(lastJoint)
    return order
  }

  function startJoint(): boolean {
    for (const kind of jointOrder()) {
      if (kind === 'use' ? startPair('use') : kind === 'company' ? startCompany() : startTalk()) {
        lastJoint = kind
        return true
      }
    }
    return false
  }

  function updateStay(dt: number, now: number): void {
    if (run.active) {
      run.update(dt)
      if (!run.active) pauseJoint()
      return
    }
    if (chat !== 'none') {
      updateChat(dt)
      return
    }
    if (company) {
      updateCompany(company, dt)
      return
    }
    if (now >= endsAt) {
      phase = 'farewell'
      timer = 0
      return
    }
    if (isHeld) return
    jointIn -= dt
    if (jointIn > 0 || !isFree(guest!)) return
    if (isFree(owner)) {
      if (!startJoint()) jointIn = JOINT_RETRY_SEC
    } else if (wantsMeal(owner) && !ate) {
      // The only seat within reach went to the owner.
      if (!startWithoutOwner()) jointIn = JOINT_RETRY_SEC
    }
  }

  // --- Going home ---

  // A meal laid for the visitor is still to be eaten.
  function isBeingServed(): boolean {
    return open && opts.mealBusy() && !(ate && guest!.getMealPhase() !== 'dining')
  }

  function endVisit(): void {
    run.cancel()
    endChat()
    endCompany()
    releaseOwner()
    const leaver = guest
    guest = null
    phase = 'off'
    open = false
    ate = false
    spot = null
    figure = null
    loading = false
    serial++
    if (!leaver) return
    // Lets go of the furniture and the tableware first.
    leaver.cancelMeal()
    leaver.setActive(false)
    opts.removeGuest(leaver)
    owner.cancelTask()
    owner.setSleepAllowed(true)
    owner.setSoloUseAllowed(true)
  }

  function updatePhase(dt: number, now: number): void {
    timer += dt
    if (phase === 'receive') {
      if (!walkToSpot(owner, dt, RECEIVE_IDLE_SEC)) return
      guest!.stageWelcomeOutside(true)
      phase = 'door'
      timer = 0
    } else if (phase === 'door') {
      if (timer < FADE_IN_SEC || (!isDoorwayClear() && timer < DOORWAY_WAIT_SEC)) return
      guest!.startWelcomeWalkIn()
      phase = 'enter'
      timer = 0
    } else if (phase === 'enter') {
      if (!guest!.getActorState().welcomeArrived && timer < WALK_IN_SEC) return
      endsAt = now + VISIT_MS
      greet('greet')
    } else if (phase === 'greet') {
      if (timer < GREET_SEC) return
      guest!.finishWelcome()
      releaseOwner()
      settleIn()
    } else if (phase === 'stay') {
      updateStay(dt, now)
    } else if (phase === 'farewell') {
      if (timer >= WRAP_UP_SEC) {
        owner.cancelTask()
        owner.cancelMeal()
        guest!.cancelTask()
        guest!.cancelMeal()
      } else if (isBeingServed() || !isFree(owner) || !isFree(guest!)) {
        return
      }
      // The visitor goes first: the owner would stand in the way of the door.
      const { wx, wz } = opts.standby()
      setSpot({ point: pointAt(entCenterX, doorWz), lookWx: wx, lookWz: wz })
      phase = 'guestToDoor'
    } else if (phase === 'guestToDoor') {
      if (!walkToSpot(guest!, dt, FAREWELL_IDLE_SEC)) return
      setSpot(ownerSpot())
      phase = 'ownerToDoor'
    } else if (phase === 'ownerToDoor') {
      if (walkToSpot(owner, dt, FAREWELL_IDLE_SEC)) greet('goodbye')
    } else if (phase === 'goodbye') {
      if (timer < GREET_SEC) return
      const { wx, wz } = guest!.getActorState()
      if (Math.hypot(wx - entCenterX, wz - doorWz) > DEPART_REACH) {
        endVisit()
        rollLater()
        return
      }
      // The owner stays put and watches the visitor go.
      guest!.startDeparture()
      phase = 'leaving'
      timer = 0
    } else if (phase === 'leaving') {
      if (guest!.getActorState().task !== 'gone' && timer < DEPART_SEC) return
      endVisit()
      rollLater()
    }
  }

  function update(dt: number): void {
    if (disposed || hidden) return
    if (phase === 'off') {
      updateOff(dt)
      return
    }
    const now = performance.now()
    if (!opts.mealBusy()) {
      open = phase === 'stay' && now < endsAt - LAST_MEAL_MS
      ate = false
    } else if (guest!.getMealPhase() === 'dining') {
      ate = true
    }
    updatePhase(dt, now)
  }

  function setHidden(next: boolean, interior?: HouseInterior): void {
    if (disposed || next === hidden) return
    hidden = next
    if (!guest) return
    if (!hidden) {
      guest.setLayoutHidden(false, interior)
      if (phase === 'receive') setSpot(ownerSpot())
      return
    }
    run.cancel()
    endChat()
    endCompany()
    ownerGreets = false
    if (phase === 'leaving') {
      endVisit()
      rollLater()
      return
    }
    if (phase === 'receive' || phase === 'door') {
      // Rings again afterwards.
      guest.setActive(false)
      phase = 'receive'
    } else if (phase === 'enter' || phase === 'greet') {
      if (phase === 'enter') endsAt = performance.now() + VISIT_MS
      settleIn()
    } else if (phase === 'stay') {
      settleIn()
    } else {
      phase = 'farewell'
      timer = 0
    }
    guest.setLayoutHidden(true, interior)
  }

  function cancel(): void {
    if (disposed) return
    waiting = false
    endVisit()
  }

  const test: VisitTest | null = development
    ? {
        get stage() {
          if (phase === 'off') return isCalled && (loading || figure !== null) ? 'coming' : 'away'
          if (phase === 'stay') return 'here'
          return phase === 'receive' || phase === 'door' || phase === 'enter' || phase === 'greet'
            ? 'coming'
            : 'leaving'
        },
        get engaged() {
          return run.active || chat !== 'none' || company !== null
        },
        hold(held) {
          isHeld = held
        },
        call(role) {
          if (disposed || hidden || !waiting || phase !== 'off') return false
          const candidates = (source?.candidates() ?? []).filter((it) => role === null || it.role === role)
          if (candidates.length === 0) return false
          figure = null
          isFirstRoll = false
          isExpecting = false
          void load(candidates[Math.floor(rng() * candidates.length)], true)
          return true
        },
        stop() {
          run.cancel()
          endChat()
          endCompany()
        },
        extend() {
          if (phase === 'stay') endsAt = performance.now() + VISIT_MS
        },
        pair: (kind, only) => phase === 'stay' && isFree(owner) && isFree(guest!) && startPair(kind, only),
        keepCompany(plan, companionUid) {
          if (phase !== 'stay' || !goBeside(plan)) return false
          if (guest!.goAlone(plan, companionUid)) {
            beginCompany(plan)
            return true
          }
          owner.cancelTask()
          return false
        },
        dismiss() {
          if (phase !== 'stay') return false
          this.stop()
          phase = 'farewell'
          timer = 0
          return true
        },
      }
    : null

  return {
    test,
    get guest() {
      return guest
    },
    get staying() {
      return open && guest !== null && (phase === 'stay' || phase === 'farewell')
    },
    get directing() {
      return phase !== 'off'
    },
    get holdsMeals() {
      if (phase === 'off') return waiting && (isExpecting || loading || figure !== null)
      // `open` first: a meal begun before the visitor may be served would be for one.
      return !open || phase !== 'stay' || run.talk
    },
    get usesDoor() {
      return guest !== null && phase !== 'receive' && phase !== 'door'
    },
    setSource(next) {
      source = next
    },
    arrive() {
      if (disposed || phase !== 'off') return
      waiting = true
      isFirstRoll = true
      isExpecting = true
      serial++
      loading = false
      figure = null
      rollIn = FIRST_MIN_SEC + rng() * FIRST_RANGE_SEC
    },
    update,
    syncInterior(interior, editPreview) {
      if (!disposed) guest?.syncInterior(interior, editPreview)
    },
    setHidden,
    cancel,
    dispose() {
      if (disposed) return
      cancel()
      disposed = true
    },
  }
}
