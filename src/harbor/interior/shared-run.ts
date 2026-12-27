import { furnitureById } from '../../game/house-catalog.ts'
import type { PlacedFurniture } from '../../game/house-interior.ts'
import type { OwnerTask, SharedUse, SharedUsePlan } from './owner-actor'
import { diningUse, furnitureUse, isSofaCompanion, pairTalk, pairUse, type PairSpec } from './owner-use'
import type { InteriorNavigator, NavCell } from './robot-nav'

// Anyone who can sit down with someone else: the owner, a visiting manager or the robot.
export type SharedActor = {
  planShared(uid: number, slot: number, taken: readonly NavCell[], talk?: boolean): SharedUsePlan | null
  goToShared(plan: SharedUsePlan, shared: SharedUse, role: 0 | 1): boolean
  startShared(): void
  cancelTask(): void
  getActorState(): { readonly task: OwnerTask }
}

// 'use' plays with the piece or watches from the sofa. The other two only talk.
export type PairKind = 'use' | 'sofaTalk' | 'tableTalk'

export type PairChoice = {
  readonly uid: number
  readonly slots: readonly [number, number]
  readonly spec: PairSpec
  readonly companionUid: number | null
  readonly talk: boolean
}

export type PairSearch = {
  readonly nav: InteriorNavigator
  readonly rng: () => number
  // Its model is in place.
  readonly isMounted: (uid: number) => boolean
  // Offered last, so that the same piece does not come up twice in a row.
  readonly lastUid?: number | null
  // Nothing but that piece, or a sofa in the same room as that television or record player.
  readonly only?: { readonly uid?: number; readonly companionUid?: number }
}

export type SharedRun = {
  readonly active: boolean
  readonly talk: boolean
  // Piece of the last run.
  readonly uid: number | null
  // Sends both off to the first choice that works out. False when none does.
  start(a: SharedActor, b: SharedActor, choices: readonly PairChoice[]): boolean
  // Call once a frame, after both have been updated.
  update(dt: number): void
  // Both get up at once.
  cancel(): void
}

const GATHER_SEC = 20
// Getting in and out of place takes far less.
const OVERRUN_SEC = 25
const SEAT_PAIRS = 2
const MAX_TRIES = 6

export function shuffled<V>(items: readonly V[], rng: () => number): V[] {
  const out = items.slice()
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    const item = out[i]
    out[i] = out[j]
    out[j] = item
  }
  return out
}

function pairSpec(placed: PlacedFurniture, kind: PairKind): PairSpec | null {
  if (kind === 'use') return pairUse(placed.id)
  const { sub } = furnitureById[placed.id]
  return (sub === 'kitchenDining') === (kind === 'tableTalk') ? pairTalk(placed.id) : null
}

// Shuffled, with seats that face each other first.
function seatPairs(id: string, spec: PairSpec, isTable: boolean, rng: () => number): (readonly [number, number])[] {
  const slots = (isTable ? diningUse(id) : furnitureUse(id))?.slots
  const pairs = shuffled(spec.slots, rng)
  if (slots) {
    const apart = ([a, b]: readonly [number, number]): number => Math.cos(slots[a].yaw - slots[b].yaw)
    pairs.sort((p, q) => Math.round((apart(p) - apart(q)) * 100))
  }
  return pairs.slice(0, SEAT_PAIRS)
}

// Pieces two can share, in the order to try them.
export function findPairs(kind: PairKind, search: PairSearch): PairChoice[] {
  const { nav, rng, isMounted, lastUid, only } = search
  const placedList = nav.getFurnitureList()
  const found: { choice: PairChoice; rank: number }[] = []
  for (const placed of shuffled(placedList, rng)) {
    if (!Object.hasOwn(furnitureById, placed.id)) continue
    const spec = pairSpec(placed, kind)
    if (!spec || !isMounted(placed.uid)) continue
    if (only?.uid !== undefined && placed.uid !== only.uid) continue

    let companionUid: number | null = null
    const isSofa = furnitureById[placed.id].sub === 'livingSofa'
    if (kind === 'use' && isSofa) {
      const room = nav.getRoomIdAtCell(placed.x, placed.z)
      const devices = placedList.filter((it) =>
        isSofaCompanion(it.id) &&
        (only?.companionUid === undefined || it.uid === only.companionUid) &&
        nav.getRoomIdAtCell(it.x, it.z) === room &&
        isMounted(it.uid))
      if (devices.length > 0) companionUid = devices[Math.floor(rng() * devices.length)].uid
    }
    if (only?.companionUid !== undefined && companionUid === null) continue
    // A sofa with nothing to watch or listen to comes after everything else.
    const rank = (placed.uid === lastUid ? 2 : 0) + (kind === 'use' && isSofa && companionUid === null ? 1 : 0)
    for (const slots of seatPairs(placed.id, spec, kind === 'tableTalk', rng)) {
      found.push({ choice: { uid: placed.uid, slots, spec, companionUid, talk: kind !== 'use' }, rank })
    }
  }
  found.sort((a, b) => a.rank - b.rank)
  return found.map((it) => it.choice)
}

export function createSharedRun(rng: () => number): SharedRun {
  let first: SharedActor | null = null
  let second: SharedActor | null = null
  let shared: SharedUse | null = null
  let started = false
  let timer = 0
  let lastUid: number | null = null

  // `first` takes role 0. The one who plans later avoids the other's cell, so both orders are worth a try.
  function send(a: SharedActor, b: SharedActor, choice: PairChoice): boolean {
    const { uid, slots, spec, companionUid, talk } = choice
    let planA = a.planShared(uid, slots[0], [], talk)
    if (!planA) return false
    let planB = b.planShared(uid, slots[1], [planA.approachCell], talk)
    if (!planB) {
      planB = b.planShared(uid, slots[1], [], talk)
      planA = planB && a.planShared(uid, slots[0], [planB.approachCell], talk)
      if (!planA || !planB) return false
    }
    const next: SharedUse = {
      uid,
      slots,
      duration: spec.minSec + rng() * (spec.maxSec - spec.minSec),
      pick: rng(),
      companionUid,
      talk,
      elapsed: 0,
      inPlace: [false, false],
      broken: false,
    }
    if (!a.goToShared(planA, next, 0)) return false
    if (!b.goToShared(planB, next, 1)) {
      a.cancelTask()
      return false
    }
    first = a
    second = b
    shared = next
    started = false
    timer = 0
    lastUid = uid
    return true
  }

  function start(a: SharedActor, b: SharedActor, choices: readonly PairChoice[]): boolean {
    if (shared) return false
    const tries = Math.min(choices.length, MAX_TRIES)
    for (let i = 0; i < tries; i++) {
      const swap = rng() < 0.5
      if (send(swap ? b : a, swap ? a : b, choices[i])) return true
      if (send(swap ? a : b, swap ? b : a, choices[i])) return true
    }
    return false
  }

  function clear(): void {
    first = null
    second = null
    shared = null
    started = false
  }

  function cancel(): void {
    if (!shared) return
    const a = first!
    const b = second!
    shared.broken = true
    clear()
    a.cancelTask()
    b.cancelTask()
  }

  function update(dt: number): void {
    if (!shared) return
    timer += dt
    const a = first!.getActorState().task
    const b = second!.getActorState().task
    if (!started) {
      if (a === 'ready' && b === 'ready') {
        started = true
        timer = 0
        first!.startShared()
        second!.startShared()
      } else if ((a !== 'going' && a !== 'ready') || (b !== 'going' && b !== 'ready') || timer >= GATHER_SEC) {
        cancel()
      }
      return
    }

    const isOver = shared.elapsed >= shared.duration
    if (shared.broken || timer >= shared.duration + OVERRUN_SEC) {
      cancel()
    } else if (a !== 'using' && b !== 'using') {
      if (isOver) clear()
      else cancel()
    } else if (!isOver) {
      if (a !== 'using' || b !== 'using') cancel()
      else if (shared.inPlace[0] && shared.inPlace[1]) {
        shared.elapsed = Math.min(shared.duration, shared.elapsed + dt)
      }
    }
  }

  return {
    get active() {
      return shared !== null
    },
    get talk() {
      return shared !== null && shared.talk
    },
    get uid() {
      return lastUid
    },
    start,
    update,
    cancel,
  }
}
