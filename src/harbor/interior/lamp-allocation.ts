// Pure lamp ranking for the villa interior. Every room is ranked on its own, so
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

export type RoomLampAllocation<L extends RankedLamp> = {
  /** Lit in real time. */
  main: L | null
  /** The main lamp casts shadows. */
  shadowed: boolean
  /** All other lamps of the room, in rank order. */
  baked: L[]
}

function byRank(a: RankedLamp, b: RankedLamp): number {
  return b.priority - a.priority || b.intensity - a.intensity || a.uid - b.uid
}

/** Lamps outside every room are skipped. */
export function allocateLamps<L extends RankedLamp>(
  candidates: readonly L[],
  { roomCount, shadows }: { roomCount: number; shadows: boolean },
): RoomLampAllocation<L>[] {
  const rooms: L[][] = Array.from({ length: roomCount }, () => [])
  for (const lamp of [...candidates].sort(byRank)) rooms[lamp.roomIndex]?.push(lamp)

  return rooms.map((ranked) => {
    // A ceiling lamp casts the shadows. Without one, a tall bright fixture does.
    const caster = shadows
      ? (ranked.find((lamp) => lamp.isCeiling) ??
        ranked.find((lamp) => lamp.wy >= 2.1 && lamp.intensity >= 2.2))
      : undefined
    const main = caster ?? ranked[0] ?? null
    return { main, shadowed: caster !== undefined, baked: ranked.filter((lamp) => lamp !== main) }
  })
}
