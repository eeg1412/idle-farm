import { Group, type Vector3 } from 'three'
import crops from '../content/harbor-crops.json' with { type: 'json' }
import { cropDecorations } from '../game/crop-decorations.ts'
import type { HouseRoofColorId } from '../game/house-catalog.ts'
import { decorationGroups, farmDecorKind } from '../game/production-lines.ts'
import { isShopKind } from '../game/shop-catalog.ts'
import { Kit, release } from './bricks'
import { cropBuilder } from './crops/catalog'
import { planted } from './crops/parts'
import { farmDecoration } from './farm-decor'
import { ornamentGlass, lawnLamp, type LampView } from './line-light'
import { DecorationLights, fitDecorationLights } from './decoration-light'
import { boardEdge, plotWidth } from './plot-grid'
import { parkTree } from './park-trees'
import { parkStructure } from './park-structures'
import { parkLandscape } from './park-landscape'
import { parkFlowers } from './park-flowers'
import { parkShrubs } from './park-shrubs'
import { parkSights } from './park-sights'
import { parkLeisure, tentLight } from './park-leisure'
import { parkingLot } from './parking-lot'
import { boardGameClub } from './boardgame-club'
import { mahjongParlor } from './mahjong-parlor'
import { shopModel } from './shops'
import { tavern } from './tavern'
import { studioCabin } from './studio-cabin'
import { villa } from './villa'
import { villaLuxury } from './villa-luxury'
import { villaPalace } from './villa-palace'
import { townDecoration } from './town-decorations'
import { cream, gold, ink, oak, red, wheel, wood } from './line-parts'

const fern = 0x238451, leaf = 0x55b841, spruce = 0x115949
const stone = 0xb2c2be, slate = 0x607584, soil = 0x753d2c, pink = 0xff6394
const sides = [-1, 1]
const lampReach = 2, lampCollar = .32, braceWidth = .17
const lampSockets = [-lampReach, lampReach]
// Include the head and its bracket. Leave one brace width before the
// central collar so the pole can still cast its own shadow.
const lampHeadRadius = lampReach - lampCollar - braceWidth
const { cos, sin, PI } = Math

// Four lobes and a raised button, tilted towards the front of the plot.
function bloom(k: Kit, x: number, y: number, z: number, color: number) {
  const tilt = .53
  for (const s of sides) {
    k.cyl(x + s * .24, y - .08, z, .24, .16, color, .24, 0, tilt)
    k.cyl(x, y - .08 - s * .24 * sin(tilt), z + s * .24 * cos(tilt), .24, .16, color, .24, 0, tilt)
  }
  k.cyl(x, y - .07, z + .04, .19, .29, color === gold ? 0xef7915 : gold, .19, 0, tilt)
}

function gardenBorder(k: Kit, edge: number) {
  const outer = edge*2+1, inner = outer-2
  k.tile(0, .4, 0, outer, outer, wood)
  k.tile(0, .8, 0, inner, inner, soil, .24)
  // The four original studs are built by cornerLamps with the same ABS finish.
  for (const s of sides) {
    k.tile(0, .8, s * edge, outer, 1, cream)
    k.tile(s * edge, .8, 0, 1, inner, cream)
  }
}

function cropDecoration(k: Kit, id: string, type: 'tree' | 'bed') {
  if (!Object.hasOwn(crops,id)) throw new Error(`Missing harbor crop registration ${id}`)
  const n = Number(id.slice(1)), build = cropBuilder(n)
  const tree = type === 'tree'
  if (tree) k.cyl(0,.4,0,.9,.19,soil,.84)
  else gardenBorder(k,boardEdge)
  // Pose 4 is the mature crop. Fit the complete square planting, including
  // the honeysuckle trellises, inside the five-stud opening in the rim.
  planted(k,0,0,tree ? 1 : .8,plants => {
    build(plants,n,4,true,tree ? 'singleTree' : 'square')
    if (!plants.parts.size) throw new Error(`Empty crop decoration ${id}`)
  },tree ? .59 : 1.03)
}

function garden(k: Kit) {
  gardenBorder(k,2)
  for (const [x,z,color] of [[-1,-1,pink],[0,-1,gold],[1,-1,red],[-1,0,cream],[1,0,pink],[-1,1,red],[1,1,gold]]) {
    const h = 1.21 - .42*z + .14*x
    k.cyl(x,1.03,z,.32,.14,leaf)
    k.cyl(x, 1.03, z, .088, h, fern)
    for (const s of sides) k.box(x + .2 * s, 1.26, z, .62, .16, .34, s < 0 ? fern : leaf, s * .56)
    bloom(k, x, 1.03 + h, z, color)
  }
}

function fountain(k: Kit) {
  const blue = 0x139fd3, water = 0x50d9ee, foam = 0xc6fcff
  k.cyl(0, .4, 0, 2.45, .32, slate)
  k.cyl(0, .72, 0, 2.36, .43, stone)
  k.cyl(0, 1.15, 0, 2.48, .21, cream)
  // One clear round plate over the cream basin, with studs between the jets.
  k.water.cyl(0, 1.36, 0, 2.38, .14, blue)
  for (const x of sides) for (const z of sides) k.water.gridStud(x, 1.49, z, water)
  k.cyl(0, 1.5, 0, .78, .22, cream)
  k.cyl(0, 1.72, 0, .44, .82, stone)
  k.cyl(0, 2.54, 0, .61, .18, gold)
  k.cyl(0, 2.72, 0, .61, .38, stone, 1.22)
  k.cyl(0, 3.1, 0, 1.29, .2, cream)
  k.water.cyl(0, 3.3, 0, 1.12, .09, water)
  // A spill runs from the upper lip (radius 1.34) to a foam stud two cells out.
  const run = 2 - 1.34, drop = 3.38 - 1.68, length = Math.hypot(run, drop)
  for (const [x, z] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) {
    const a = Math.atan2(x, z)
    k.water.box(x * 1.16, 3.31, z * 1.16, .35, .13, .53, water, 0, 0, a)
    const mid = 2 - run / 2
    k.water.box(x * mid, 1.68 + (drop - length) / 2, z * mid, .32, length, .16, water, 0, -Math.atan2(run, drop), a)
    k.water.gridStud(2 * x, 1.49, 2 * z, foam)
  }
  k.cyl(0, 3.39, 0, .37, .29, gold)
  k.water.cyl(0, 3.68, 0, .16, .68, water, .32)
  k.water.gridStud(0, 4.35, 0, foam)
}

function bench(k: Kit) {
  k.tile(0, .4, -2, 5, 1, fern, 1.2)
  k.studs(0, 1.59, -2, 3, 1, fern)
  for (const s of sides) {
    k.cyl(2*s,1.59,-2,.19,.27,leaf)
    bloom(k, 2 * s, 1.85, -2, s < 0 ? pink : cream)
    for (const z of [0, 1]) k.box(2 * s, .4, z, .32, 1.06, .36, ink)
    k.box(2 * s, 1.31, .5, .77, .21, 1.81, ink)
    k.box(2 * s, 1.32, -.35, .32, 1.79, .26, ink, 0, -.13)
    k.box(2 * s, 1.5, 1, .23, .69, .24, ink)
    k.box(2 * s, 1.97, .29, .26, .23, 1.74, ink)
  }
  for (let i = 0; i < 3; i++) {
    k.box(0, 1.52, i * .5, 3.75, .22, .47, i === 1 ? wood : oak)
    k.box(0, 1.77 + i * .46, -.21 - i * .06, 4.68, .41, .21, i === 1 ? wood : oak, 0, -.13)
  }
}

function lamp(k: Kit) {
  k.cyl(0, .4, 0, .78, .44, slate)
  k.cyl(0, .84, 0, .51, .86, ink)
  k.cyl(0, 1.7, 0, .44, .16, gold)
  k.cyl(0, 1.86, 0, .24, 2.47, ink)
  k.box(0, 4.23, 0, 4.75, .24, .37, ink)
  k.cyl(0, 4.47, 0, lampCollar, .21, gold)
  k.stud(0, 4.67, 0, ink)
  for (const x of lampSockets) {
    k.box(x*.4, 3.72, 0, 1.91, braceWidth, .21, ink, Math.sign(x) * .58)
    k.tile(x, 4.47, 0, 1, 1, gold, .17)
    for (const u of sides) for (const v of sides) {
      k.flat(x + u * .42, 4.64, v * .42, .095, 1.01, .095, ink)
    }
    k.box(x, 5.65, 0, 1.26, .16, 1.26, ink)
    k.cyl(x, 5.81, 0, .59, .38, spruce, .295)
    k.stud(x, 6.18, 0, gold)
  }
}

function pine(k: Kit) {
  k.cyl(0, .4, 0, .62, .41, soil)
  k.cyl(0, .81, 0, .44, 1.48, wood)
  // Stagger the branch plates so the silhouette reads from every side.
  for (let tier = 0; tier < 3; tier++) {
    const y = 1.59 + tier * 1.15, r = 2.12 - tier * .47
    const color = [spruce, fern, leaf][tier]
    k.cyl(0, y + .14, 0, r * .8, 1.39, color, r * .4)
    for (let i = 0; i < 6; i++) {
      const a = (i + tier * .5) * PI / 3
      k.box(r * .6 * sin(a), y + .3, r * .6 * cos(a), r * .83, .35, r * .95, color, 0, .54, a)
    }
  }
  k.cyl(0, 5.37, 0, .56, .72, leaf, .28)
  k.stud(0, 6.08, 0, leaf)
  for (const s of sides) {
    k.cyl(2 * s, .4, 2, .19, .39, cream)
    k.cyl(2 * s, .79, 2, .42, .29, red, .21)
  }
}

function windmill(k: Kit) {
  const blue = 0x2875a7
  k.tile(0, .4, 0, 3, 3, slate)
  k.tile(0, .8, 0, 3, 3, cream, 1.2)
  k.tile(0, 2, 0, 3, 3, blue)
  k.box(0, 2.4, 0, 2.36, 2.29, 2.36, cream)
  k.cyl(0, 4.69, 0, 1.72, .24, soil)
  k.cyl(0, 4.93, 0, 1.72, 1.3, red, .43)
  k.stud(0, 6.22, 0, gold)
  k.tile(0, .4, 2, 3, 1, stone)
  k.box(0, .8, 1.53, .94, 1.18, .15, wood)
  wheel(k, .28, 1.37, 1.63, .09, .1, gold)
  for (const s of sides) {
    k.box(1.19 * s, 3.06, 0, .09, .95, .73, blue)
  }
  wheel(k, 0, 4.12, 1.53, .31, .83, soil)
  for (let i = 0; i < 4; i++) {
    const a = PI / 4 + i * PI / 2
    // Rotate each sail about the common axle, including its offset outer panel.
    function sail(r: number, offset: number, w: number, h: number, color: number) {
      const x = offset * cos(a) - r * sin(a), y = 4.12 + offset * sin(a) + r * cos(a)
      k.box(x, y - h / 2, 1.96, w, h, .19, color, a)
    }
    sail(1.24, 0, .19, 2.48, wood)
    sail(1.51, .44, .68, 1.43, cream)
    sail(2.36, .44, .68, .26, red)
  }
  wheel(k, 0, 4.12, 2.09, .46, .31, blue)
  wheel(k, 0, 4.12, 2.3, .27, .19, gold)
}

const parkModels = new Map(Object.entries({ ...parkFlowers, ...parkShrubs, ...parkSights, ...parkLeisure }))
const walkways = new Set(decorationGroups.roadsTab)
type Ornament = {kind:string,x:number,z:number,turn:number}

// The lower-numbered cell of every 8-stud plot is the one left free by
// its 7-stud board. Only span it when the two facing path ends are open.
export function pathConnections(items:Ornament[], covered:Set<string>) {
  const axes = new Map<string,number>()
  for (const {kind,x,z,turn} of items) {
    const key = x+','+z
    if (walkways.has(kind) && !covered.has(key)) {
      axes.set(key,kind==='crossroads' ? 3 : turn%2 ? 1 : 2)
    }
  }
  return ({x,z,turn}:Ornament) => {
    const own = axes.get(x+','+z)
    if (!own) return 0
    const west = own & (axes.get((x-plotWidth)+','+z) ?? 0) & 1
    const north = own & (axes.get(x+','+(z-plotWidth)) ?? 0) & 2
    // Positive Y rotation carries local +Z toward world +X.
    return (west ? 1<<((3-turn)&3) : 0) | (north ? 1<<((2-turn)&3) : 0)
  }
}

export type DecorationChoice = {
  variety?: string
  stage?: number
  roofColor?: HouseRoofColorId
  stockRatio?: number
}

export function decorationModel(kind: string, joins = 0, choice: DecorationChoice = {}, view: LampView = 'map'): {
  root: Group, dispose: () => void, animate?: (seconds: number) => void, setDoorOpen?: (fraction: number) => void
  setStockRatio?: (ratio: number) => void
  fixtures?: DecorationLights
} {
  if (farmDecorKind(kind)) return farmDecoration(kind, choice, view)
  if (isShopKind(kind)) {
    const initialRatio = choice.stockRatio ?? (view === 'card' ? 0.5 : 0)
    return shopModel(kind, view, initialRatio)
  }
  if (kind === 'parking') return parkingLot(view)
  if (kind === 'tavern') return tavern(view)
  if (kind === 'mahjongParlor') return mahjongParlor(view)
  if (kind === 'boardGameClub') return boardGameClub(view)
  if (kind === 'studioCabin') return studioCabin(view, choice.roofColor)
  if (kind === 'villa') return villa(view, choice.roofColor)
  if (kind === 'villaLuxury') return villaLuxury(view, choice.roofColor)
  if (kind === 'villaPalace') return villaPalace(view, choice.roofColor)
  const k = new Kit()
  for (const [i,[dx,dz]] of [[0,1],[1,0],[0,-1],[-1,0]].entries()) {
    if (!(joins & (1<<i))) continue
    const x = dx*(boardEdge+1), z = dz*(boardEdge+1)
    k.tile(x,.4,z,dx?1:3,dx?3:1,0xf0c787,.16)
  }
  const crop = cropDecorations.get(kind)
  switch (kind) {
    case 'fountain': fountain(k); break
    case 'bench': bench(k); break
    case 'lamp': lamp(k); break
    case 'pine': pine(k); break
    case 'birch': break // Built with the hidden light positions in plantLamps.
    case 'windmill': windmill(k); break
    case 'cherry': case 'maple': case 'willow': case 'oak': case 'cypress': case 'topiary':
      parkTree(k,kind); break
    case 'roseArch': case 'gazebo': case 'pergola': case 'swing': case 'picnic': case 'well':
      parkStructure(k,kind); break
    case 'pond': case 'bridge': case 'rockery': case 'statue': case 'path': case 'crossroads':
      parkLandscape(k,kind); break
    case 'garden': garden(k); break
    default: {
      if (crop) {
        cropDecoration(k,crop.id,crop.type)
        break
      }
      const draw = parkModels.get(kind)
      if (draw) draw(k)
      else townDecoration(k, kind)
    }
  }
  // Placement owns the root transform. Seat the model and its lights together
  // on the terrain, accounting for the original .4-high board.
  const root = new Group()
  const design = fitDecorationLights(k, crop?.type === 'bed' ? 'cropBed' : kind)
  const model = k.build()
  model.position.y = -.4
  root.add(model)
  if (design) {
    if (design.glass.parts.size || design.halos.length) ornamentGlass(model, design.glass, view, design.halos)
    const fixtures = view === 'card' || !design.sockets.length ? undefined :
      new DecorationLights(model, design.sockets, design.canopy)
    return { root, fixtures, dispose: () => release(root) }
  }
  let lights: Vector3[] | undefined
  if (kind === 'tent') lights = [tentLight(model, view)]
  if (kind === 'lamp') lights = lampSockets.map(x => {
    const glass = new Kit()
    glass.box(x, 4.64, 0, .87, 1.01, .87, 0xffe785)
    return lawnLamp(model, glass, view)
  })
  if (lights && view !== 'card') {
    model.updateMatrix()
    for (const light of lights) light.applyMatrix4(model.matrix)
    root.userData.lawnLights = kind === 'lamp'
      ? { anchors: lights, radius: 8, selfRadius: lampHeadRadius }
      : { anchors: lights, radius: 1.7 }
  }
  return { root, dispose: () => release(root) }
}
