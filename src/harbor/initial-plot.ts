import { plots } from '../game/production-lines.ts'
import { isRoadside, parkingTurns } from '../game/parking.ts'
import { boardOffset } from './plot-grid.ts'

type Plot = { x: number, z: number }
type PlacementMap = {
  cx: number, cz: number
  parcels: readonly Plot[]
  ornaments: readonly (Plot & { kind: string })[]
}

const keyOf = ({ x, z }: Plot) => x + ',' + z
// Plot order breaks ties. The coast and roads are fixed, occupancy is not.
const sites = plots.map(plot => ({ plot, key: keyOf(plot) }))
let roadsideSites: typeof sites | undefined

export function initialPlot(
  map: PlacementMap, ghosts: readonly Plot[], kind: string, preferred: Plot | null, origin: Plot | null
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
  for (const p of map.ornaments) decorated.set(keyOf(p), p.kind)

  let bare: Plot | null = null, covered: Plot | null = null
  let bareDistance = Infinity, coveredDistance = Infinity
  for (const { plot, key } of candidates) {
    if (taken.has(key)) continue
    const ornament = decorated.get(key)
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
