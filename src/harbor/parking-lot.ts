import { Vector4 } from 'three'
import type { Kit } from './bricks'
import { gardenLayouts } from './lamp-shadows'
import { lampHead, type LampView } from './line-light'
import { Line, cream, gold, ink } from './line-parts'
import { bayOffset, parkedZ } from './parking-apron'
import { boardOffset, boardWidth } from './plot-grid'

const deck = .22, lampY = 3.6
const blue = 0x1263be, steel = 0x45637c, stone = 0xafc3c9

// Cars are separate rigs. The arm puts the glass on the rotation axis,
// so only the shadow lookup rotates when the player turns the lot.
export function parkingLamp(x: number, z: number, turn: number, out = new Vector4()) {
  return out.set(x+boardOffset, lampY-.04, z+boardOffset, gardenLayouts.parking*4+turn)
}

function pavement(k: Kit) {
  k.box(0,0,0,boardWidth,.1,boardWidth,ink)
  k.box(0,.1,0,boardWidth,deck-.1,boardWidth,0x526478)

  // Both bays open towards +Z. End the paint before the pedestrian apron.
  const bayWidth = bayOffset(1)-bayOffset(0)
  // Align the near face of the stop with the outer tyre at rest.
  const stopZ = parkedZ-1.26-.49-.185
  for (const x of [-bayWidth,0,bayWidth]) {
    k.flat(x,deck,-.3,.14,.016,4.88,cream)
    k.flat(x*.93,deck,2.22,x ? .6 : 1.1,.016,.16,cream)
  }
  for (const bay of [0,1] as const) {
    const x = bayOffset(bay), s = Math.sign(x)
    k.flat(x,deck,stopZ-.27,bayWidth-.2,.016,.14,cream)
    k.box(x,deck,stopZ,2.54,.22,.35,ink)
    for (const offset of [-.94,0,.94]) {
      k.box(x+offset,deck,stopZ,.45,.25,.37,gold)
    }
    k.box(s*2,deck,-3.1,2.97,.2,.75,stone)
    for (const px of [1,3]) k.gridStud(s*px,.41,-3,stone)
    k.box(s*2,.42,-3.1,.72,.1,.37,gold)
  }
}

function signpost(k: Kit) {
  // Seat the blue enamel sign and its raised P behind the parked noses.
  k.box(0,deck,-3.1,.98,.38,.75,steel)
  k.cyl(0,.6,-3.15,.28,.36,ink)
  k.cyl(0,.96,-3.15,.28,.13,gold)
  k.box(0,1.09,-3.15,.27,3.13,.27,ink)
  k.box(0,1.33,-2.95,1.88,1.92,.18,cream)
  k.box(0,1.43,-2.85,1.68,1.72,.08,blue)
  k.flat(-.38,1.63,-2.79,.25,1.32,.06,cream)
  for (const y of [2.1,2.71]) k.flat(.12,y,-2.79,.75,.24,.06,cream)
  k.flat(.37,2.34,-2.79,.25,.37,.06,cream)

  // A triangular brace terminates behind the shade, clear of the aperture.
  k.cyl(0,3.47,-3.15,.2,.15,gold)
  k.box(0,3.76,-2.6,.17,.17,1.24,steel,0,-.48)
  k.box(0,lampY+.43,-1.49,.31,.22,3.58,ink)
  k.cyl(0,4.25,-3.15,.21,.1,gold)
}

export function parkingLot(view: LampView) {
  const line = new Line(null)
  pavement(line.base)
  signpost(line.base)
  lampHead(line,gardenLayouts.parking,view,0,lampY,0,gold,steel)
  const { root, dispose } = line.finish()
  return { root, dispose }
}
