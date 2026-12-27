import { furnitureById } from '../../game/house-catalog.ts'
import type { PlacedFurniture } from '../../game/house-interior.ts'
import { COOKING, DINING } from './kitchen-spots'
import type { MealService } from './meal-service'
import type { AloneUsePlan, HouseOwnerController } from './owner-actor'
import { furnitureUse, isSofaCompanion, pairTalk, pairUse } from './owner-use'
import type { HouseVisit, VisitRole, VisitTest } from './visit'

// Development builds only: plays any piece of furniture on demand, for the manor owner alone or with a visitor.

export type HouseTestMode = 'alone' | 'guest'
// 'company' has the visitor use the piece with the owner beside.
export type HouseTestGroup =
  | 'use' | 'device' | 'sleep' | 'meal' | 'pair' | 'company' | 'sofaTalk' | 'tableTalk'
export type HouseTestItem = {
  readonly group: HouseTestGroup
  readonly uid: number
  readonly id: string
}

export type HouseTestReason =
  // Not now.
  | 'welcome' | 'talking' | 'coming' | 'leaving'
  // Not at all.
  | 'vacant' | 'guestAwake' | 'noGuest' | 'noSofa' | 'noCounter' | 'noTable' | 'gone' | 'blocked' | 'interrupted'

export type HouseTestStatus = {
  readonly state: 'idle' | 'waiting' | 'starting' | 'running' | 'done' | 'failed'
  readonly reason: HouseTestReason | null
  // Spot in use, counted from 0.
  readonly slot: number | null
}

export type HouseTestOptions = {
  owner: HouseOwnerController
  visit: HouseVisit
  meal: MealService
  furniture: () => readonly PlacedFurniture[]
  readiness: () => 'ready' | 'vacant' | 'welcome' | 'talking'
  // Breaks off the chat between the robot and the owner.
  endSocial: () => void
}

export type HouseTest = {
  // Until a test is over nothing else begins by itself.
  readonly active: boolean
  readonly status: HouseTestStatus
  readonly guestStage: VisitTest['stage']
  // Everything in the house that can be played.
  items(mode: HouseTestMode): readonly HouseTestItem[]
  // Takes the place of the test in progress. Has a visitor come over first if need be.
  play(item: HouseTestItem, mode: HouseTestMode, role: VisitRole | null): void
  callGuest(role: VisitRole | null): void
  dismissGuest(): void
  // Call once a frame, after everyone has been updated.
  update(dt: number): void
  // Drops what has not begun. What has begun runs its course.
  stop(): void
}

type Job = {
  // Null to have a visitor over and nothing more.
  readonly item: HouseTestItem | null
  readonly mode: HouseTestMode
  readonly role: VisitRole | null
  phase: 'queued' | 'guest' | 'start' | 'run'
  waited: number
  retryIn: number
  tries: number
  // Piece the owner has set off for alone.
  goal: number
  slot: number | null
  // Somebody has got as far as using it.
  reached: boolean
}

const RETRY_SEC = 1
const GIVE_UP_SEC = 20
const MAX_TRIES = 3
const MAX_SLOTS = 64

const IDLE: HouseTestStatus = { state: 'idle', reason: null, slot: null }

export function createHouseTest(opts: HouseTestOptions): HouseTest {
  const { owner, visit, meal } = opts
  const visiting = visit.test!
  let job: Job | null = null
  let status = IDLE
  // By piece, so that every spot gets its turn.
  const lastSlots = new Map<number, number>()

  function report(state: HouseTestStatus['state'], reason: HouseTestReason | null = null, slot: number | null = null): void {
    if (status.state !== state || status.reason !== reason || status.slot !== slot) status = { state, reason, slot }
  }

  function release(): void {
    job = null
    visiting.hold(false)
    const isAlone = !visit.directing
    owner.setSoloUseAllowed(isAlone)
    owner.setSleepAllowed(isAlone)
  }

  function finish(state: 'done' | 'failed', reason: HouseTestReason | null = null): void {
    release()
    report(state, reason)
  }

  // Everyone stops at once. The meal goes while its diners are still at the table.
  function halt(): void {
    meal.cancel()
    visiting.stop()
    opts.endSocial()
    owner.test!.standDown()
    if (visiting.stage === 'here') visit.guest?.test!.standDown()
  }

  // The owner is left with nothing to do but walk about.
  function restrain(): void {
    owner.setSoloUseAllowed(false)
    owner.setSleepAllowed(false)
  }

  // --- Finding a way ---

  // The spot after the last one first.
  function inTurn(plans: readonly AloneUsePlan[], uid: number): AloneUsePlan[] {
    const last = lastSlots.get(uid) ?? -1
    const order = ({ slotIndex }: AloneUsePlan): number => (slotIndex - last - 1 + MAX_SLOTS) % MAX_SLOTS
    return [...plans].sort((a, b) => order(a) - order(b))
  }

  function setOff(actor: HouseOwnerController, uid: number, go: (plan: AloneUsePlan) => boolean): boolean {
    const plan = inTurn(actor.test!.plansFor(uid), uid).find(go)
    if (!plan) return false
    lastSlots.set(uid, plan.slotIndex)
    job!.goal = uid
    job!.slot = plan.slotIndex
    return true
  }

  function sofasBeside(device: PlacedFurniture): PlacedFurniture[] {
    const nav = owner.getNav()
    const room = nav.getRoomIdAtCell(device.x, device.z)
    return opts.furniture().filter((it) =>
      furnitureById[it.id]?.sub === 'livingSofa' && nav.getRoomIdAtCell(it.x, it.z) === room)
  }

  // Null once under way, otherwise what is missing. 'blocked' may pass.
  function begin({ item, mode }: Job): HouseTestReason | null {
    const { group, uid, id } = item!
    const placed = opts.furniture().find((it) => it.uid === uid && it.id === id)
    if (!placed) return 'gone'
    const isPair = mode === 'guest'
    const guest = visit.guest
    if (isPair && !guest) return 'noGuest'

    if (group === 'meal') {
      if (!opts.furniture().some((it) => Object.hasOwn(COOKING, it.id))) return 'noCounter'
      if (!opts.furniture().some((it) => Object.hasOwn(DINING, it.id))) return 'noTable'
      const place = Object.hasOwn(DINING, id) ? { tableUid: uid } : { counterUid: uid }
      return meal.test!.order({ ...place, forTwo: isPair }) ? null : 'blocked'
    }
    if (group === 'sleep') {
      job!.goal = uid
      owner.setSleepAllowed(true)
      if (owner.test!.goSleep(uid)) return null
      owner.setSleepAllowed(false)
      return 'blocked'
    }
    if (group === 'device') {
      const sofas = sofasBeside(placed)
      if (sofas.length === 0) return 'noSofa'
      if (!isPair) {
        return sofas.some((it) => setOff(owner, it.uid, (plan) => owner.goAlone(plan, uid))) ? null : 'blocked'
      }
      if (visiting.pair('use', { companionUid: uid })) return null
      return sofas.some((it) => setOff(guest!, it.uid, (plan) => visiting.keepCompany(plan, uid))) ? null : 'blocked'
    }
    if (group === 'use') return setOff(owner, uid, (plan) => owner.goAlone(plan)) ? null : 'blocked'
    if (group === 'company') return setOff(guest!, uid, (plan) => visiting.keepCompany(plan)) ? null : 'blocked'
    return visiting.pair(group === 'pair' ? 'use' : group, { uid }) ? null : 'blocked'
  }

  // --- Steps ---

  function updateQueued(it: Job): void {
    const readiness = opts.readiness()
    if (readiness !== 'ready') {
      report('waiting', readiness)
      return
    }
    const { stage } = visiting
    // Seeing a visitor in or out is not broken off.
    if (stage === 'leaving' || (stage === 'coming' && it.mode === 'alone')) {
      report('waiting', stage)
      return
    }
    if (it.mode === 'alone') {
      if (it.item!.group === 'sleep' && stage === 'here') {
        finish('failed', 'guestAwake')
        return
      }
      halt()
      restrain()
      it.phase = 'start'
      return
    }
    if (stage === 'here') {
      startWithGuest(it)
      return
    }
    if (stage === 'away') {
      halt()
      restrain()
      if (!visiting.call(it.role)) {
        finish('failed', 'noGuest')
        return
      }
    }
    it.phase = 'guest'
    report('waiting', 'coming')
  }

  function startWithGuest(it: Job): void {
    if (!it.item) {
      finish('done')
      return
    }
    halt()
    restrain()
    it.phase = 'start'
  }

  function updateStart(it: Job, dt: number): void {
    report('starting')
    it.waited += dt
    it.retryIn -= dt
    if (it.retryIn > 0) return
    it.retryIn = RETRY_SEC
    it.goal = 0
    it.slot = null
    visiting.extend()
    const reason = begin(it)
    if (reason === null) {
      it.phase = 'run'
      it.tries++
      it.reached = false
    } else if (reason !== 'blocked' || it.waited >= GIVE_UP_SEC) {
      finish('failed', reason)
    }
  }

  function isInUse({ item, goal }: Job): boolean {
    const { group, uid } = item!
    if (group === 'meal') return owner.getMealPhase() === 'dining'
    // The television counts as used by whoever sits on the sofa.
    const isUsed = (actor: HouseOwnerController | null): boolean =>
      actor !== null && actor.getActorState().occupiedFurnitureUids.includes(group === 'device' ? uid : goal || uid)
    return group === 'company' || group === 'device' ? isUsed(visit.guest) || isUsed(owner) : isUsed(owner)
  }

  function isUnderWay({ item, mode, goal }: Job): boolean {
    if (item!.group === 'meal') return meal.busy
    if (mode === 'guest') return visiting.engaged
    return owner.getActorState().claimedFurnitureUids.includes(goal)
  }

  function updateRun(it: Job): void {
    if (isUnderWay(it)) {
      if (!it.reached && isInUse(it)) it.reached = true
      report('running', null, it.slot)
    } else if (it.reached) {
      finish('done')
    } else if (it.tries >= MAX_TRIES) {
      finish('failed', 'interrupted')
    } else {
      restrain()
      it.phase = 'start'
      it.waited = 0
      it.retryIn = RETRY_SEC
    }
  }

  function queue(item: HouseTestItem | null, mode: HouseTestMode, role: VisitRole | null): void {
    job = {
      item, mode, role, phase: 'queued', waited: 0, retryIn: 0, tries: 0, goal: 0, slot: null, reached: false,
    }
    visiting.hold(true)
    report('starting')
  }

  return {
    get active() {
      return job !== null
    },
    get status() {
      return status
    },
    get guestStage() {
      return visiting.stage
    },
    items(mode) {
      const items: HouseTestItem[] = []
      for (const { uid, id } of opts.furniture()) {
        if (!Object.hasOwn(furnitureById, id)) continue
        const add = (group: HouseTestGroup): void => {
          items.push({ group, uid, id })
        }
        const { sub } = furnitureById[id]
        if (mode === 'alone') {
          if (furnitureUse(id)) add('use')
          if (sub === 'bedroomBed') add('sleep')
        } else {
          if (pairUse(id)) add('pair')
          else if (furnitureUse(id)) add('company')
          if (pairTalk(id)) add(Object.hasOwn(DINING, id) ? 'tableTalk' : 'sofaTalk')
        }
        if (isSofaCompanion(id)) add('device')
        if (Object.hasOwn(DINING, id) || Object.hasOwn(COOKING, id)) add('meal')
      }
      return items
    },
    play: queue,
    callGuest(role) {
      queue(null, 'guest', role)
    },
    dismissGuest() {
      if (visiting.stage !== 'here') return
      halt()
      release()
      visiting.dismiss()
      report('idle')
    },
    update(dt) {
      const it = job
      if (!it) return
      if (opts.readiness() === 'vacant') {
        finish('failed', 'vacant')
      } else if (it.phase === 'queued') {
        updateQueued(it)
      } else if (it.phase === 'guest') {
        const { stage } = visiting
        if (stage === 'here') startWithGuest(it)
        else if (stage === 'away') finish('failed', 'noGuest')
      } else if (it.phase === 'start') {
        updateStart(it, dt)
      } else {
        updateRun(it)
      }
    },
    stop() {
      if (job) release()
      report('idle')
    },
  }
}
