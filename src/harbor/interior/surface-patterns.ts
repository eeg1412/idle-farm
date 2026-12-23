import type { newDoorCatalog, newFloorCatalog, newWallCatalog } from '../../game/house-catalog.ts'
import type { HouseSurfaceKind } from '../../game/house-interior.ts'
import { doorPatterns } from './door-patterns.ts'
import { floorPatterns } from './floor-patterns.ts'
import { wallPatterns } from './wall-patterns.ts'

// Both the swatch and the room read the same relief, from backing to front.
// Centers and sizes are fractions of the face, with the origin at top left.
// Angles are clockwise radians in physical space, after scaling to face size.
export type SurfacePattern = {
  readonly base: number
  readonly trim: number
  readonly parts: readonly (readonly [
    x: number, y: number, width: number, height: number,
    color: number, level: 1 | 2 | 3 | 4, angle?: number,
  ])[]
}

type PatternSet<Catalog extends readonly { id: string }[], Pattern = SurfacePattern> =
  Readonly<Record<Catalog[number]['id'], Pattern>>

// Floors have no casing. Resolve their edge colour once at module load.
const floors: PatternSet<typeof newFloorCatalog, Omit<SurfacePattern, 'trim'>> = floorPatterns
const walls: PatternSet<typeof newWallCatalog> = wallPatterns
const doors: PatternSet<typeof newDoorCatalog> = doorPatterns

const patterns: Record<HouseSurfaceKind, Readonly<Record<string, SurfacePattern>>> = {
  floor: Object.fromEntries(Object.entries(floors).map(([id, face]) => [id, { ...face, trim: face.base }])),
  wall: walls,
  door: doors,
}

// The original finishes have bespoke geometry and swatches.
export function getSurfacePattern(kind: HouseSurfaceKind, id: string): SurfacePattern | undefined {
  const table = patterns[kind]
  return Object.hasOwn(table, id) ? table[id] : undefined
}

