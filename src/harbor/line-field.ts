import { cropSurface } from '../content/crop-surface.js'
import type { Kit } from './bricks'
import { Line, ground, cream, ink, oak, wood, red, gold, leaf, wheel } from './line-parts'
import { cropBuilder } from './crops/catalog'
import { exotic, exoticRoots } from './crops/exotic'
import { attachCrop } from './crops/transition'
import { furrows, lastRootX, paddyDepth, paddyMudY, paddyWaterY } from './crops/parts'

// The lamp's fixed shadow cache must distinguish both orchard root patterns.
const orchard = 10, grove = 11, paddy = 12
export function fieldLayout(id: string | null): number {
  if (!id) return 1
  const surface = cropSurface(id)
  if (surface === 'orchard') return cropBuilder(Number(id.slice(1))) === exotic ? grove : orchard
  return surface === 'paddy' ? paddy : 0
}

// Symmetric side plates flank the central 3×3. Every joint runs halfway
// between stud centres, including the short front edge beside the bridge.
function bedTiles(k: Kit, y: number, h: number, centre: number, side: number, end: number) {
  k.tile(-1,y,0,3,3,centre,h)
  for (const x of [-3,1]) k.tile(x,y,0,1,3,side,h)
  k.tile(-1,y,-2,5,1,end,h)
  k.tile(-2,y,2,3,1,end,h)
}

// The paddy replaces the solid ground plate. Coordinates here are the
// actual contact faces of the banks, timber, mud and water, in board space.
function paddyGround(k: Kit) {
  const grass = 0x96c84c, plank = 0xc67a48, mud = 0xd9b77e
  const water = k.water
  const rimY = .45
  function bank(left: number, right: number, back: number, front: number) {
    const x = (left+right)/2, z = (back+front)/2
    k.flat(x,0,z,right-left,.18,front-back,leaf)
    k.box(x,.18,z,right-left,.213,front-back,grass)
  }
  function rail(left: number, right: number, back: number, front: number, color: number, base = 0) {
    k.box((left+right)/2,base,(back+front)/2,right-left,rimY-base,front-back,color)
  }
  function floor(left: number, right: number, back: number, front: number, color: number) {
    k.flat((left+right)/2,0,(back+front)/2,right-left,paddyMudY,front-back,color)
  }
  function flood(left: number, right: number, back: number, front: number, color: number) {
    // Kit.tile deducts .007 from the nominal plate thickness.
    water.tile((left+right)/2,paddyMudY,(back+front)/2,right-left,front-back,color,paddyDepth+.007)
  }

  // Retain the original grass height under the fence, pump, bridge and bin.
  bank(-3.487,3.487,-3.487,-2.66)
  bank(1.5,3.487,-2.66,1.5)
  bank(1.367,3.487,1.5,1.66)
  bank(-.5,3.487,1.66,2.5)
  bank(.487,3.487,2.5,3.487)
  for (const x of [-1,1]) k.gridStud(x,.39,-3,grass,true)

  // Trace the entire L with the channel's planks and oak end stops.
  // The narrow outer stop leaves .367 beside the first column of roots.
  rail(-3.487,-3.367,-2.66,3.487,oak)
  rail(-3.367,1.367,-2.66,-2.5,plank)
  rail(1.367,1.5,-2.66,1.5,oak)
  // At the notch the retaining wall runs under the deck, ending at the
  // half-stud joint. Its raised facing projects over the water only.
  k.flat((1.367-.5)/2,0,1.58,1.867,.393,.16,plank)
  rail(-.633,1.367,1.367,1.5,plank,paddyWaterY)
  rail(-.633,-.5,1.5,2.5,oak)
  rail(-3.367,.367,2.5,2.66,plank)
  rail(-3.367,.367,3.327,3.487,plank)
  rail(.367,.487,2.5,3.487,oak)

  // A continuous floor beneath the joints also supports submerged lotus.
  floor(-3.367,1.367,-2.5,1.5,mud)
  floor(-3.367,-.633,1.5,2.5,mud)
  flood(-3.367,1.367,-2.5,-1.5,0x4acee2)
  flood(-3.367,-2.5,-1.5,1.5,0x34bedd)
  flood(-2.5,.5,-1.5,1.5,0x48cde0)
  flood(.5,1.367,-1.5,1.5,0x34bedd)
  flood(-3.367,-.633,1.5,2.5,0x4acee2)
  for (const z of [-1,1]) {
    for (let x=-3;x<=1;x++) water.gridStud(x,paddyWaterY-.003,z,0x70def1)
  }

  // The channel shares the front rail and the same low water level. Its
  // outer tiles are trimmed at the stops without moving their stud centres.
  floor(-3.367,.367,2.66,3.327,0x8d4e30)
  for (let x=-3;x<=0;x++) {
    flood(Math.max(-3.367,x-.5),Math.min(.367,x+.5),2.66,3.327,x%2 ? 0x34bedd : 0x48cde0)
    if (x!==0) water.gridStud(x,paddyWaterY-.003,3,0x70def1)
  }
  // Leave the crossing at its original height on two timber supports.
  for (const z of [2.58,3.407]) k.box(0,rimY,z,.94,.75-rimY,.16,wood)
}

function plantingBed(line: Line, layout: number) {
  const k = line.base
  // All beds stop at the bridge and pallet. The crop group is centred
  // at (-1, .89, 0), including when the growing pose temporarily vanishes.
  if (layout === orchard || layout === grove) {
    bedTiles(k,.4,.467,0x81c64e,0x91cd4c,0x78bb43)
    const roots = layout === grove ? exoticRoots : [[0,0]]
    // Work in crop coordinates until placement. Leave the four neighbours
    // of each trunk clear for the soil disk and the spreading timber roots.
    for (let z=furrows[0];z<=furrows[2];z++) {
      for (let x=-2;x<=lastRootX(z);x++) {
        if (roots.some(([rx,rz]) => Math.abs(x-rx)+Math.abs(z-rz)<=1)) continue
        k.gridStud(x-1,.857,z,0x91ce4a,true)
      }
    }
    const radius = layout === grove ? .47 : .87
    for (const [x,z] of roots) {
      k.cyl(x-1,.83,z,radius,.06,0xb0723e,radius-.025)
    }
    return
  }

  k.tile(-1,.4,-.5,5,4,0x955331,.23)
  k.tile(-2,.4,2,3,1,0x955331,.23)

  for (const z of furrows) {
    const width = lastRootX(z)+3, center = -3+(width-1)/2
    k.tile(center,.63,z,width,1,0xbb7346,.267)
    if (!line.id) k.groundStuds(center,.885,z,width,1,0xc48253)
  }
}

export function field(line: Line, n: number) {
  const k = line.base
  const layout = fieldLayout(line.id)
  if (layout === paddy) paddyGround(k)
  else ground(k, 0x96c84c, leaf, (x,z) =>
    x===-3 || z===3 || (z===-3 && (x===-2 || x===0 || x===2)))
  // The scarecrow is one of the fence posts. Rails stop at its shaft.
  const posts=[-3,-2,0,2]
  for (const x of posts) {
    if(x===-2) continue
    k.box(x,.4,-3,.47,1.46,.47,oak)
    k.cyl(x,1.86,-3,.16,.13,oak)
  }
  for(let i=1;i<posts.length;i++) {
    const start=posts[i-1],end=posts[i]
    for(const y of [.76,1.36]) k.box((start+end)/2,y,-3,end-start-.26,.26,.21,oak)
  }
  if (layout !== paddy) plantingBed(line,layout)
  // Pump on the narrow service path. Its elbow feeds the open drain
  // beside the last furrow, leaving the crop roots and lamp post clear.
  k.cyl(2,.4,-2,.46,.47,ink)
  k.cyl(2,.87,-2,.31,1.3,0x3792af)
  k.cyl(2,2.17,-2,.43,.18,0x72cfda)
  k.cyl(2,2.34,-2,.12,.26,ink)
  k.box(2,2.59,-2,.91,.17,.28,red)
  k.box(2,1.68,-1.5,.34,.28,1,0x72cfda)
  k.cyl(2,1.4,-1,.22,.48,0x3885ae)
  k.tile(2,.4,-1,1,1,wood,.26)
  k.water.box(2,.653,-1,.72,.067,.73,0x58cae0)
  k.water.gridStud(2,.717,-1,0x83e9ff)
  // The channel runs beneath a short timber crossing. Its end abuts
  // the raised pallet, whose planks line up with the bridge boards.
  if (layout !== paddy) {
    k.tile(-1.5,.4,3,4,1,0x8d4e30,.19)
    for (let x=-3;x<=0;x++) {
      k.water.box(x,.583,3,.974,.072,.63,x%2 ? 0x34bedd : 0x48cde0)
      // The last block slips under the bridge and needs a smooth top.
      if (x!==0) k.water.gridStud(x,.652,3,0x70def1)
    }
    for (const s of [-1,1]) {
      k.box(-1.5,.59,3+s*.4,3.95,.16,.16,0xc67a48)
      // End caps sit on the tile tops. Their inner faces leave .36 from
      // the end stud centres, beyond the .3065 stud radius.
      k.box(-1.5+s*1.92,.655,3,.12,.095,.64,oak)
    }
  }
  k.tile(0,.4,2,1,1,wood,.35)
  k.tile(1.5,.4,2.5,2,2,0x894828,.35)
  for (let i=0;i<4;i++) {
    const z=1.75+i*.5
    k.box(0,.75,z,.94,.14,.46,i%2 ? oak : 0xedb273)
    k.box(1.5,.75,z,1.96,.14,.46,i%2 ? 0xcd7e3d : oak)
  }
  for (const z of [1.75,3.25]) k.cyl(0,.89,z,.083,.045,wood)
  line.bin(1.5,.89,2.5,cream)
  k.gridStud(2,.39,1,0x96c84c,true)
  // Straw hat and scarf make the scarecrow visible even before a crop is chosen.
  k.box(-2,.4,-3,.28,2.9,.28,wood)
  k.box(-2,2.08,-3,2.08,.22,.27,oak,.11)
  k.box(-2,1.62,-3,.84,.85,.63,0x468bb0)
  k.box(-2,2.43,-3,1,.19,.79,red)
  k.box(-2,2.62,-3,.93,.85,.9,0xffd596)
  for (const x of [-2.21,-1.79]) wheel(k,x,3.05,-2.53,.078,.06,ink)
  k.cyl(-2,3.39,-3,.87,.16,gold)
  k.cyl(-2,3.55,-3,.53,.34,0xe8a439)
  k.gridStud(-2,3.88,-3,gold)
  if (line.id) return attachCrop(line.root,n,layout === paddy ? paddyWaterY : undefined)
}
