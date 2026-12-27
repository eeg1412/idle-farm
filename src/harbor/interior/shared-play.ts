import type { FurniturePlay } from './furniture'

export type FurnitureShare = {
  // One view of the furniture's parts for each of two people. The same base and user always get the same object.
  lease(user: 0 | 1, base: FurniturePlay | null): FurniturePlay | null
}

type Lease = {
  readonly play: FurniturePlay
  // From the first call after a reset.
  inUse: boolean
  // What this person has changed since then.
  readonly moved: Set<string>
  readonly tinted: Set<string>
  readonly faded: Set<readonly string[]>
  lamp: boolean
  screen: boolean
}

const AT_REST = Object.freeze({})

function createLease(base: FurniturePlay, mate: () => Lease): Lease {
  const moved = new Set<string>()
  const tinted = new Set<string>()
  const faded = new Set<readonly string[]>()
  const play: FurniturePlay = {
    movePart(name, pose) {
      lease.inUse = true
      moved.add(name)
      base.movePart(name, pose)
    },
    tintPart(name, factor) {
      lease.inUse = true
      tinted.add(name)
      base.tintPart(name, factor)
    },
    pulseLamp(factor, floor) {
      lease.inUse = true
      lease.lamp = true
      base.pulseLamp(factor, floor)
    },
    fadeParts(names, opacity) {
      lease.inUse = true
      faded.add(names)
      base.fadeParts(names, opacity)
    },
    castParts(cast) {
      lease.inUse = true
      // The parts rejoin the shadow maps when the last one is done.
      if (!cast || !mate().inUse) base.castParts(cast)
    },
    showScreen(power, program, timeSec) {
      lease.inUse = true
      lease.screen = true
      base.showScreen(power, program, timeSec)
    },
    // The last one to leave puts the whole piece back. Before that only what the other never touched.
    reset() {
      if (!lease.inUse) return
      const other = mate()
      if (other.inUse) {
        for (const names of faded) if (!other.faded.has(names)) base.fadeParts(names, 1)
        for (const name of moved) if (!other.moved.has(name)) base.movePart(name, AT_REST)
        for (const name of tinted) if (!other.tinted.has(name)) base.tintPart(name, 1)
        if (lease.lamp && !other.lamp) base.pulseLamp(1, 0)
        if (lease.screen && !other.screen) base.showScreen(0, 0, 0)
      } else {
        base.reset()
      }
      moved.clear()
      tinted.clear()
      faded.clear()
      lease.inUse = false
      lease.lamp = false
      lease.screen = false
    },
  }
  const lease: Lease = { play, inUse: false, moved, tinted, faded, lamp: false, screen: false }
  return lease
}

export function createFurnitureShare(): FurnitureShare {
  const leases = new WeakMap<FurniturePlay, readonly [Lease, Lease]>()
  return {
    lease(user, base) {
      if (!base) return null
      let pair = leases.get(base)
      if (!pair) {
        const first: Lease = createLease(base, () => second)
        const second: Lease = createLease(base, () => first)
        pair = [first, second]
        leases.set(base, pair)
      }
      return pair[user].play
    },
  }
}
