import type { Group } from 'three'
import crops from '../content/harbor-crops.json' with { type: 'json' }
import { Kit } from './bricks'
import { cropSurface } from './crop-surface'
import { cropBuilder } from './crops/catalog'
import { flower, leaf, paddyWaterY, rod } from './crops/parts'
import { paddyGround, plantingBed } from './line-field'
import { Line, cream, gold, oak, wheel, wood } from './line-parts'
import { ranchAnimals } from './line-ranch'
import { pondAnimal, seaPond } from './line-water'
import { boardWidth } from './plot-grid'

const lawn = 0xa5d450, fern = 0x267947, lime = 0x65b63c
const rose = 0xff5979, peach = 0xff9362, lilac = 0xba86ff
const slate = 0x586d80, stone = 0xb3c5c0, sand = 0xf3d497
const turfY = .393

function meadow(k: Kit) {
  k.tile(0,0,0,boardWidth,boardWidth,fern,.18)
  k.tile(0,.18,0,boardWidth,boardWidth,lawn,.22)
}

function posy(k: Kit, x: number, y: number, z: number, height: number, color: number) {
  k.cyl(x,y,z,.064,height,fern)
  leaf(k,x,y+.08,z,.47,.45,.27,height*.49,lime)
  leaf(k,x,y+.08,z,3.61,.47,.29,height*.35,fern)
  flower(k,x,y+height,z,.43,color,color === gold ? 0xe16b27 : gold,6)
}

function fieldGarden(line: Line, n: number, stage?: number) {
  const k = line.base
  const wet = line.id !== null && cropSurface(line.id) === 'paddy'
  if (wet) paddyGround(k,'square')
  else {
    meadow(k)
    plantingBed(line,'square')
    for (const x of [-1,1]) k.gridStud(x,.39,-3,lawn,true)
    for (const x of [-3,-1]) k.tile(x+.5,turfY,3,2,1,sand,.15)
    k.tile(1,turfY,3,1,1,cream,.16)
  }

  // A meandering path borders the planting rows. Keep the tall flowers
  // on the outside and the stepping stones below the first sprouts.
  for (const [x,z] of [[2,-2],[2,-1],[2,0],[2,2]]) {
    k.tile(x,turfY,z,1,1,(x+z)%2 ? sand : cream,.16)
  }
  for (const [x,z,h,color] of [
    [-3,-3,.54,cream],[-2,-3,.7,gold],[0,-3,.58,rose],
    [3,-1,1.34,rose],[3,0,.88,cream],[3,1,1.08,gold],[2,1,.59,peach],
    [3,3,.58,rose],[2,3,.44,cream],
  ]) posy(k,x,turfY,z,h,color)
  k.gridStud(3,.39,2,lawn,true)

  // Four folded paper sails on a brass hub above the rear flower bed.
  k.tile(2.5,turfY,-3,2,1,wood,.27)
  k.cyl(2.5,.65,-3,.14,2.09,0x1b8d88)
  for (let i=0;i<4;i++) {
    const a = .46+i*Math.PI/2, c = Math.cos(a), s = Math.sin(a)
    k.box(2.5+.46*c,2.51+.46*s,-2.8,.91,.34,.17,i%2 ? cream : rose,a)
    k.box(2.5+.71*c-.19*s,2.5+.71*s+.19*c,-2.82,.43,.36,.14,i%2 ? gold : peach,a+.36)
  }
  wheel(k,2.5,2.68,-2.68,.23,.33,gold)

  if (line.id === null) return
  if (!Object.hasOwn(crops,line.id)) throw new Error(`Missing harbor crop registration ${line.id}`)
  // The fourth production pose is numbered 4 (see crops/cycle.ts).
  const pose = stage === undefined ? undefined : [0,1,2,4][stage]
  if (pose === undefined) throw new RangeError(`Invalid crop stage ${stage}`)
  const plants = new Kit()
  cropBuilder(n)(plants,n,pose,true,'square')
  // A single immutable pose belongs to the static assembly, outside the
  // production crop pass which rebuilds layers at stage boundaries.
  const bed = plants.build()
  bed.name = 'fixed-crop'
  bed.position.set(-1,wet ? paddyWaterY : .89,0)
  line.root.add(bed)
}

function rockPool(line: Line, n: number) {
  const k = line.base, sea = seaPond(line.id)
  const level = .84, deep = sea ? 0x2496dc : 0x21b9c1, pale = sea ? 0x5bcaf1 : 0x5cdccb
  k.tile(0,0,0,boardWidth,boardWidth,slate)
  k.water.tile(0,turfY,0,3,3,deep,level-turfY)
  for (const s of [-1,1]) {
    k.water.tile(0,turfY,s*2,5,1,pale,level-turfY)
    k.water.tile(s*2,turfY,0,1,3,pale,level-turfY)
    for (const t of [-1,1]) {
      k.water.gridStud(s*2,level-.01,t,pale)
      k.water.gridStud(s,level-.01,t*2,s===-1 && t===-1 ? 0xc4ffff : pale)
    }
    // Offset joints on the coping stones on either side of the pool.
    for (const [x,w] of [[-2.5,2],[-1,1],[.5,2],[2.5,2]]) {
      k.tile(x*s,turfY,3*s,w,1,w===1 ? sand : stone,.69)
    }
    for (const [z,d] of [[-1.5,2],[.5,2],[2,1]]) {
      k.tile(s*3,turfY,z*s,1,d,z<0 ? stone : 0x859ca6,.69)
    }
    k.gridStud(s*3,1.07,0,stone)
    k.gridStud(s,1.07,3,stone)
    posy(k,3*s,1.075,-2,.95,s<0 ? lilac : cream)
    posy(k,3*s,1.075,3,.46,s<0 ? cream : rose)
    if (!sea) {
      k.cyl(2*s,level-.06,2,.43,.11,fern)
      flower(k,2*s,level+.09,2,.34,s<0 ? rose : cream,gold,7)
      for (const t of [-1,1]) {
        const h = .85+.18*t
        k.cyl(2*s+.16*t,turfY,-2,.056,level+h-turfY,lime)
        k.cyl(2*s+.16*t,level+h,-2,.11,.37,wood)
        leaf(k,2*s,level,-2,t*1.31,.43,.17,.7,fern)
      }
    } else {
      k.water.gridStud(2*s,level-.01,2,pale)
      k.water.gridStud(2*s,level-.01,-2,pale)
    }
  }
  // A stepped spring spills into the rear shallows, outside the swim lane.
  for (const [x,h] of [[-2,1.08],[-1,.75],[0,.47],[1,.29]]) {
    k.tile(x,1.075,-3,1,1,slate,h)
    if (x!==-1) k.gridStud(x,1.065+h,-3,fern)
  }
  k.water.tile(-1,1.818,-3,1,1,pale,.14)
  k.water.box(-1,.86,-2.45,.75,1.08,.24,pale,0,-.16)
  pondAnimal(line,n,level)
}

function pasture(line: Line, n: number) {
  const k = line.base
  meadow(k)
  // Short side rails leave the full grazing area and front sightline open.
  for (const y of [.79,1.31]) k.box(0,y,-3,6,.2,.19,oak)
  for (const s of [-1,1]) {
    for (const z of [-3,0]) {
      k.box(3*s,turfY,z,.4,1.39,.4,cream)
      k.cyl(3*s,1.78,z,.29,.16,oak)
    }
    for (const y of [.79,1.31]) k.box(3*s,y,-1.5,.19,.2,3,oak)
    k.gridStud(3*s,.39,1,lawn,true)
    posy(k,3*s,turfY,2,.56,cream)
    posy(k,2*s,turfY,3,.5,s<0 ? rose : gold)
    posy(k,2*s,turfY,-2,.93,lilac)
    // A timber bower with diagonal braces and climbing stems.
    const x = 2*s
    k.box(x,turfY,-3,.41,2.45,.41,cream)
    rod(k,x,2.05,-3,1.18*s,2.87,-3,.18,wood)
    for (let i=0;i<4;i++) {
      const dx = i%2 ? .21 : -.21, y = .42+.6*i
      rod(k,x+dx,y,-2.74,x-dx,y+.6,-2.74,.13,fern)
      leaf(k,x+dx,y+.1,-2.74,i%2 ? .59 : 2.55,.45,.31,.29,lime)
    }
  }
  k.tile(0,2.84,-3,5,1,wood,.28)
  for (let x=-2;x<=2;x++) {
    k.tile(x,3.113,-3,1,1,x%2 ? fern : lime,.25)
    k.gridStud(x,3.35,-3,lime)
    const drop = x%2 ? .64 : .32
    k.cyl(x,3.18-drop,-2.51,.085,drop,fern)
    for (let i=0;i<3;i++) k.cyl(x,3.12-drop+.19*i,-2.43,.13+.06*i,.22,i ? lilac : 0x8856c4)
  }
  for (const x of [-1,0,1]) k.tile(x,turfY,3,1,1,x ? sand : cream,.14)
  ranchAnimals(line,n)
}

export function farmDecoration(kind: string, choice: { variety?: string, stage?: number }): {
  root: Group, dispose: () => void, animate?: (seconds: number) => void
} {
  const line = new Line(choice.variety ?? null)
  const n = line.id === null ? 0 : Number(line.id.slice(1))
  switch (kind) {
    case 'farmField': fieldGarden(line,n,choice.stage); break
    case 'farmPond': rockPool(line,n); break
    case 'farmRanch': pasture(line,n); break
    default: throw new Error(`Unknown farm decoration ${kind}`)
  }
  const { root, dispose, tick } = line.finish()
  if (!line.actions.length) return { root, dispose }
  // Keep the registered adult scale for both the still card and every map
  // frame. Only the animal rigs have actions, with no batch or facility.
  const animate = (seconds: number) => tick(seconds,1,true)
  animate(0)
  return { root, dispose, animate }
}
