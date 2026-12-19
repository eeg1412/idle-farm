import * as T from 'three'
import { Kit } from '../bricks'

export type BedShape = 'notched' | 'square' | 'singleTree'
export type CropBuilder = (k: Kit, n: number, stage: number, detail: boolean, shape?: BedShape) => void

// Field-local coordinates. The outer furrows and wide plantings skip one stud.
export const furrows = [-2, 0, 2] as const

// Every orchard bed is a 2×2 square around the bed centre, so its trees
// line up front to back and side to side. The front-right stud stays clear.
export const treeRoots = [[-1,-1],[1,-1],[-1,1],[1,1]] as const
// Orchard crowns are modelled for a single tree. At this scale neighbouring
// crowns just interlock into one canopy without covering the next trunk.
export const orchardScale = .55

// Scale a local planting about its root, then seat it on the target surface.
export function planted(k: Kit, x: number, z: number, scale: number, draw: (k: Kit) => void, y = 0) {
  const local = new Kit()
  draw(local)
  const place = new T.Matrix4().makeScale(scale,scale,scale).setPosition(x,y,z)
  for (const [shape, parts] of local.parts) {
    let list = k.parts.get(shape)
    if (!list) k.parts.set(shape, list = [])
    for (const {color, matrix} of parts) list.push({color, matrix: matrix.premultiply(place)})
  }
}

// Paddy shoots use the waterline as local zero. Submerged stems reach
// the mud regardless of which stage is currently growing above water.
export const paddyMudY = .04, paddyWaterY = .17
export const paddyDepth = paddyWaterY - paddyMudY

// Only production needs the notch for its front sign. Extending a row
// adds its rightmost root without moving any of the existing columns.
export const lastRootX = (z: number, shape: BedShape = 'notched') =>
  shape === 'notched' && z === furrows[2] ? 1 : 2
// Every other stud on the three furrows: three columns that line up front to back.
export const bedRoots = furrows.flatMap(z => [-2,0,2].filter(x => x <= lastRootX(z)).map(x => [x,z] as const))
export const squareBedRoots = [...bedRoots, [2,2] as const]

// A single stud carries a clump, including any stakes tied to its stems.
export function rootBase(k: Kit, x: number, z: number, color: number) {
  k.cyl(x,0,z,.4,.12,color,.38)
}

export function rod(k: Kit, x1: number, y1: number, z1: number, x2: number, y2: number, z2: number, width: number, color: number) {
  const dx = x2-x1, dy = y2-y1, dz = z2-z1
  const run = Math.hypot(dx,dz)
  const span = Math.hypot(run,dy)
  if (!span) return
  // Kit rotates about the centre. Pitch local +X up, then yaw it towards +Z.
  k.box((x1+x2)/2,(y1+y2-width)/2,(z1+z2)/2,span,width,width,color,
    Math.atan2(dy,run),0,-Math.atan2(dz,dx))
}

export function leaf(k: Kit, x: number, y: number, z: number, angle: number, length: number, width: number, rise: number, color: number) {
  const span = Math.hypot(length,rise)
  const pitch = Math.atan2(rise,length)
  const dx = length*Math.cos(angle), dz = length*Math.sin(angle)
  const thickness = Math.min(width*.42,span*.23)
  const tapered = width >= span*.32
  const mid = tapered ? .36 : .5
  k.box(x+dx*mid,y+rise*mid-thickness/2,z+dz*mid,span*mid*2,thickness,width,color,pitch,0,-angle)
  if (tapered) {
    k.box(x+dx*.84,y+rise*.84-thickness*.42,z+dz*.84,span*.32,thickness*.84,width*.58,color,pitch,0,-angle)
  }
}

export function fruit(k: Kit, x: number, y: number, z: number, r: number, color: number, stretch = 1) {
  const h = r*stretch
  // Two mirrored halves share one mould even across different fruit sizes.
  k.cyl(x,y-h,z,r,h,color,r*.68,Math.PI)
  k.cyl(x,y,z,r,h,color,r*.68)
}

export function flower(k: Kit, x: number, y: number, z: number, r: number, color: number, center: number, petals = 5) {
  const width = 1.46*r*Math.sin(Math.PI/petals)
  for (let i=0;i<petals;i++) {
    const a = i*2*Math.PI/petals
    k.box(x+.64*r*Math.cos(a),y-.1*r,z+.64*r*Math.sin(a),.74*r,.26*r,width,color,.18,0,-a)
  }
  k.cyl(x,y-.16*r,z,.41*r,.48*r,center)
}

export function sprout(k: Kit, x: number, y: number, z: number, h: number, color: number) {
  k.box(x,y,z,.14*h,.59*h,.14*h,color)
  leaf(k,x,y+.5*h,z,.38,.54*h,.38*h,.5*h,color)
  leaf(k,x,y+.5*h,z,Math.PI+.38,.63*h,.41*h,.32*h,color)
}
