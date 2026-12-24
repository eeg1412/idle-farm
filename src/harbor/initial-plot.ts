import { isProtectedDecoration, plots } from '../game/production-lines.ts'
import { decorationFootprint, isRoadside, parkingTurns } from '../game/parking.ts'
import { isShopKind } from '../game/shop-catalog.ts'
import { boardOffset } from './plot-grid.ts'

type Plot = { x: number, z: number }
type OrnamentPlot = Plot & { kind: string, turn?: number, instanceId?: number }
type PlacementMap = {
  cx: number, cz: number
  parcels: readonly Plot[]
  ornaments: readonly OrnamentPlot[]
}

const keyOf = ({ x, z }: Plot) => x + ',' + z
// Plot order breaks ties. The coast and roads are fixed, occupancy is not.
const sites = plots.map(plot => ({ plot, key: keyOf(plot) }))
let roadsideSites: typeof sites | undefined

function sameOrigin(item: OrnamentPlot, origin: (Plot & { kind?: string, turn?: number, instanceId?: number }) | null): boolean {
  if (!origin) return false
  if (origin.instanceId !== undefined && item.instanceId !== undefined) return item.instanceId === origin.instanceId
  return item.x === origin.x && item.z === origin.z && (!origin.kind || item.kind === origin.kind)
}

export function initialPlot(
  map: PlacementMap,
  ghosts: readonly Plot[],
  kind: string,
  preferred: Plot | null,
  origin: (Plot & { kind?: string, turn?: number, instanceId?: number }) | null,
): Plot | null {
  const roadside = isRoadside(kind)
  const target = roadside && preferred
  const cx = target ? target.x + boardOffset : map.cx
  const cz = target ? target.z + boardOffset : map.cz
  const candidates = roadside
    ? (roadsideSites ??= sites.filter(({ plot }) => parkingTurns(plot.x, plot.z).length > 0))
    : sites

  const taken = new Set<string>()
  for (const p of map.parcels) taken.add(keyOf(p))
  for (const p of ghosts) taken.add(keyOf(p))
  const decorated = new Map<string, string>()
  const protectedCells = new Map<string, OrnamentPlot>()
  for (const p of map.ornaments) {
    if (sameOrigin(p, origin)) continue
    const cells = decorationFootprint(p.kind, p.x, p.z, p.turn ?? 0)
    if (isProtectedDecoration(p.kind)) {
      for (const cell of cells) protectedCells.set(keyOf(cell), p)
    } else {
      for (const cell of cells) decorated.set(keyOf(cell), p.kind)
    }
  }

  let bare: Plot | null = null, covered: Plot | null = null
  let bareDistance = Infinity, coveredDistance = Infinity

  for (const { plot, key } of candidates) {
    if (taken.has(key)) continue
    const protectedItem = protectedCells.get(key)
    if (protectedItem) {
      const canReplaceSameHouse = !origin && !isShopKind(protectedItem.kind) && protectedItem.kind === kind &&
        protectedItem.x === plot.x && protectedItem.z === plot.z
      if (!canReplaceSameHouse) continue
    }
    const ornament = protectedItem?.kind ?? decorated.get(key)
    if (ornament !== undefined && (bare || origin || (roadside && ornament === kind))) continue
    const distance = (plot.x + boardOffset - cx) ** 2 + (plot.z + boardOffset - cz) ** 2
    if (ornament === undefined) {
      if (distance < bareDistance) {
        bare = plot
        bareDistance = distance
      }
    } else if (distance < coveredDistance) {
      covered = plot
      coveredDistance = distance
    }
  }
  return bare ?? covered
}
