// Pure lamp ranking for the villa interior. Every room gets its own quota, so
// furnishing one room never dims another. Nothing here depends on the camera.

export type RankedLamp = {
  /** Index in layout.rooms. */
  roomIndex: number
  uid: number
  priority: number
  intensity: number
  isCeiling: boolean
  /** Height of the bulb above the floor. */
  wy: number
}

export type LampLimits = {
  roomCount: number
  /** Shadow-casting spot slots, shared by the whole house. */
  shadowSlots: number
  /** Point lamps per room. */
  roomCapacity: number
  /** Three.js point lights, shared by objects without the room material. */
  poolSize: number
}

export type LampAllocation<L extends RankedLamp> = {
  spots: L[]
  rooms: L[][]
  pool: L[]
}

function byRank(a: RankedLamp, b: RankedLamp): number {
  return b.priority - a.priority || b.intensity - a.intensity || a.uid - b.uid
}

export function allocateLamps<L extends RankedLamp>(
  candidates: readonly L[],
  { roomCount, shadowSlots, roomCapacity, poolSize }: LampLimits,
): LampAllocation<L> {
  const ranked = [...candidates].sort(byRank)

  // Ceiling lamps take the shadow slots first, then tall bright fixtures. One per room.
  const spots: L[] = []
  const spotRooms = new Set<number>()
  const pickSpots = (accept: (lamp: L) => boolean) => {
    for (const lamp of ranked) {
      if (spots.length >= shadowSlots) return
      if (spotRooms.has(lamp.roomIndex) || !accept(lamp)) continue
      spotRooms.add(lamp.roomIndex)
      spots.push(lamp)
    }
  }
  pickSpots((lamp) => lamp.isCeiling)
  pickSpots((lamp) => !lamp.isCeiling && lamp.wy >= 2.1 && lamp.intensity >= 2.2)

  const taken = new Set(spots)
  const rooms: L[][] = Array.from({ length: roomCount }, () => [])
  for (const lamp of ranked) {
    const room = rooms[lamp.roomIndex]
    if (!taken.has(lamp) && room.length < roomCapacity) room.push(lamp)
  }

  // Deal the pool out one lamp per room at a time.
  const pool: L[] = []
  for (let turn = 0; turn < roomCapacity && pool.length < poolSize; turn++) {
    const round = rooms.flatMap((room) => room.slice(turn, turn + 1)).sort(byRank)
    if (round.length === 0) break
    pool.push(...round.slice(0, poolSize - pool.length))
  }

  return { spots, rooms, pool }
}
