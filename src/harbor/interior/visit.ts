import type { HouseLayoutDef } from '../../game/house-catalog.ts'
import type { HouseInterior } from '../../game/house-interior.ts'
import type { ManagerGender, ManagerRoleId } from '../../game/manager-roster.ts'
import { cellSize, cellToWorld, worldToCell } from './materials'
import type { HouseFigureSource, HouseOwnerController } from './owner-actor'
import type { HouseRobotController } from './robot-actor'
import type { InteriorNavigator, NavPoint } from './robot-nav'
import type { InteriorEditPreview } from './scene'
import { createSharedRun, findPairs, shuffled, type PairKind } from './shared-run'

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
  // The manor owner is spoken for.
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

const FIRST_MIN_SEC = 20
const FIRST_RANGE_SEC = 20
const AGAIN_MIN_SEC = 120
const AGAIN_RANGE_SEC = 60
const RECHECK_SEC = 5
const VISIT_CHANCE = 0.3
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

const JOINT_MIN_SEC = 10
const JOINT_RANGE_SEC = 15
const JOINT_RETRY_SEC = 5
const GATHER_LIMIT_SEC = 45
const PLAY_CHANCE = 0.65
const CHAT_MIN_SEC = 8
const CHAT_RANGE_SEC = 3
const CHAT_MAX_STEPS = 16
const CHAT_WALK_SEC = 10
const CHAT_STEP_SEC = 0.9
const CHAT_BEAT = 1.7
const CHAT_DISTANCE = 1.9

export function createHouseVisit(opts: HouseVisitOptions): HouseVisit {
  const { layout, robot, owner, rng } = opts
  const run = createSharedRun(rng)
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
  let serial = 0
  let loading = false
  let figure: HouseFigureSource | null = null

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
  let gathering = false
  let gatherSec = 0
  let chat: 'none' | 'approach' | 'talk' = 'none'
  let chatTimer = 0
  let chatLimit = 0

  function isFree(actor: HouseOwnerController): boolean {
    return actor.getActorState().freeForSocial
  }

  function wantsMeal(actor: HouseOwnerController): boolean {
    const meal = actor.getMealPhase()
    return meal === 'wanted' || meal === 'going' || meal === 'dining'
  }

  function setSolo(allowed: boolean): void {
    owner.setSoloUseAllowed(allowed)
    guest?.setSoloUseAllowed(allowed)
  }

  function rollLater(): void {
    rollIn = AGAIN_MIN_SEC + rng() * AGAIN_RANGE_SEC
  }

  // --- Off ---

  function updateOff(dt: number): void {
    if (!waiting || loading) return
    if (figure) {
      if (!opts.canStart() || !isFree(owner)) return
      if (!source || source.candidates().length === 0) {
        figure = null
        rollLater()
        return
      }
      receive(figure)
      return
    }
    rollIn -= dt
    if (rollIn > 0) return
    const candidates = source ? source.candidates() : []
    if (candidates.length === 0) {
      rollIn = RECHECK_SEC
      return
    }
    if (rng() >= VISIT_CHANCE) {
      rollLater()
      return
    }
    void load(candidates[Math.floor(rng() * candidates.length)])
  }

  // The managers' models are only fetched once somebody is about to come.
  async function load({ role, gender }: VisitCandidate): Promise<void> {
    const token = ++serial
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
    setSolo(false)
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
    chat = 'none'
    gathering = false
    jointIn = JOINT_MIN_SEC + rng() * JOINT_RANGE_SEC
    setSolo(true)
  }

  // --- Together ---

  function stopGathering(wait: number): void {
    gathering = false
    jointIn = wait
    setSolo(true)
  }

  function jointPause(): number {
    return JOINT_MIN_SEC + rng() * JOINT_RANGE_SEC
  }

  function startPair(kind: PairKind): boolean {
    return run.start(owner, guest!, findPairs(kind, {
      nav: owner.getNav(), rng, isMounted: opts.isMounted, lastUid: run.uid,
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

  function updateStay(dt: number, now: number): void {
    if (run.active) {
      run.update(dt)
      if (!run.active) jointIn = jointPause()
      return
    }
    if (chat !== 'none') {
      updateChat(dt)
      if (chat === 'none') jointIn = jointPause()
      return
    }
    if (now >= endsAt) {
      gathering = false
      setSolo(false)
      phase = 'farewell'
      timer = 0
      return
    }
    if (!gathering) {
      jointIn -= dt
      if (jointIn > 0 || wantsMeal(owner) || wantsMeal(guest!)) return
      // Whoever is done first strolls about until the other one is free as well.
      gathering = true
      gatherSec = 0
      setSolo(false)
    }
    gatherSec += dt
    if (isFree(owner) && isFree(guest!)) {
      const started = rng() < PLAY_CHANCE ? startPair('use') || startTalk() : startTalk()
      stopGathering(started ? 0 : JOINT_RETRY_SEC)
    } else if (gatherSec >= GATHER_LIMIT_SEC || wantsMeal(owner) || wantsMeal(guest!)) {
      stopGathering(JOINT_RETRY_SEC)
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
    releaseOwner()
    const leaver = guest
    guest = null
    phase = 'off'
    open = false
    ate = false
    gathering = false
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

  return {
    get guest() {
      return guest
    },
    get staying() {
      return open && guest !== null && (phase === 'stay' || phase === 'farewell')
    },
    get directing() {
      return phase !== 'off' && (phase !== 'stay' || gathering || run.active || chat !== 'none')
    },
    get holdsMeals() {
      if (phase === 'off') return false
      return phase !== 'stay' || run.talk || performance.now() >= endsAt - LAST_MEAL_MS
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
