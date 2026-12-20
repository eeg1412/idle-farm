import { Vector4 } from 'three'
import { Kit } from './bricks'
import { gardenLayouts } from './lamp-shadows'
import { parkingLampHeads, signLamp, type LampView } from './line-light'
import { Line, cream, gold, ink } from './line-parts'
import { bayLampOffset, bayOffset, parkedZ } from './parking-apron'
import { boardOffset, boardWidth } from './plot-grid'

const deck = .22, lampY = 3.75, postZ = -3.1
export const bayLampZ = postZ+1.2
const blue = 0x1263be, steel = 0x45637c, stone = 0xafc3c9

// Cars are separate rigs. Rotate the pair's midpoint about the board pin
// so their lighting follows the same two heads as the pavement.
const offsetX = [0,bayLampZ,0,-bayLampZ], offsetZ = [bayLampZ,0,-bayLampZ,0]
export function parkingLamp(x: number, z: number, turn: number, out = new Vector4()) {
  return out.set(x+boardOffset+offsetX[turn], lampY-.04, z+boardOffset+offsetZ[turn], gardenLayouts.parking*4+turn)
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
    const x = bayOffset(bay), postX = bayLampOffset(bay)
    k.flat(x,deck,stopZ-.27,bayWidth-.2,.016,.14,cream)
    k.box(x,deck,stopZ,2.54,.22,.35,ink)
    for (const offset of [-.94,0,.94]) {
      k.box(x+offset,deck,stopZ,.45,.25,.37,gold)
    }
    k.box(postX,deck,postZ,2.97,.2,.75,stone)
    for (const px of [-1,1]) k.gridStud(postX+px,.41,-3,stone)
    k.box(postX,.42,postZ,.72,.1,.37,gold)
  }
}

function signpost(line: Line, view: LampView) {
  const k = line.base, face = new Kit(), glass = new Kit()
  // Seat the blue enamel sign and its raised P behind the parked noses.
  k.box(0,deck,-3.1,.98,.38,.75,steel)
  k.cyl(0,.6,-3.15,.28,.36,ink)
  k.cyl(0,.96,-3.15,.28,.13,gold)
  k.box(0,1.09,-3.15,.27,1.92,.27,ink)
  k.box(0,1.33,-2.95,1.88,1.92,.18,cream)
  face.box(0,1.43,-2.85,1.68,1.72,.08,blue)
  k.flat(-.38,1.63,-2.79,.25,1.32,.06,cream)
  for (const y of [2.1,2.71]) k.flat(.12,y,-2.79,.75,.24,.06,cream)
  k.flat(.37,2.34,-2.79,.25,.37,.06,cream)

  // Upright line-sign fittings measured from this frame's top front edge.
  const top = 3.25, front = -2.86
  for (const dx of [-.62,.62]) {
    k.box(dx,top-.08,front+.03,.2,.24,.2,ink)
    k.box(dx,top+.145,front+.07,.44,.09,.34,blue)
    glass.box(dx,top+.015,front+.15,.33,.15,.16,0xffebbc)
  }
  signLamp(line.root,face,glass,view)
}

function bayPosts(k: Kit) {
  for (const bay of [0,1] as const) {
    const postX = bayLampOffset(bay)
    k.box(postX,.52,postZ,.48,.4,.37,steel)
    k.box(postX,.92,postZ,.4,.12,.36,gold)
    k.box(postX,1.04,postZ,.24,lampY+.45-1.04,.24,ink)

    // Each arm runs straight over its own bay, clear of the central sign.
    k.box(postX,lampY+.43,(postZ+bayLampZ)/2,.31,.2,bayLampZ-postZ+.36,ink)
    k.box(postX,lampY+.03,postZ+.34,.15,.15,.96,steel,0,-Math.PI/4)
    k.cyl(postX,lampY+.63,postZ,.17,.09,gold)
  }
}

export function parkingLot(view: LampView) {
  const line = new Line(null)
  pavement(line.base)
  signpost(line,view)
  bayPosts(line.base)
  parkingLampHeads(line,view,lampY,bayLampZ,gold,steel)
  const { root, dispose } = line.finish()
  return { root, dispose }
}
