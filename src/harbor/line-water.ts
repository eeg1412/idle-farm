import { Kit } from './bricks'
import { boardWidth } from './plot-grid'
import { Line, cream, ink, oak, wood, gold, leaf, wheel, tau } from './line-parts'
import { lineSign } from './line-sign'
import { pondFish } from './pond-fish'
import { eel, loach, softshell } from './pond-species'
import species from '../content/harbor-fish.json' with { type: 'json' }

// Flank colours in catalog order, matched to the choice icons. The remaining
// colours and shapes live in pond-fish.ts and pond-species.ts.
const scales = [
  0xa3a382,0xd09a3c,0xc3c3c4,0xd9858a,0xb9a83f,0xb9c8d8,0x8a7646,0xf06c60,0x8d5f38,0x5f6b85,
  0xa8935c,0xa9a9a6,0x4a5468,0xc9c7b4,0xe0bd36,0x4b5468,0x9a8558,0xa98550,0xc48f35,0xc4b04e,
  0xcfd3dc,0xd6d6e2,0xf0b53a,0xdfe3e4,0xc9d3de,0xcfd6da,0xb39a6c,0xd6ab74,0x9c5f40,0xcfd6e2,
  0x8f8591,0x689848,0xe6c39c,
]
function registration(id: string) {
  if (!Object.hasOwn(species,id)) throw new Error(`Missing harbor fish registration ${id}`)
  return species[id as keyof typeof species]
}
export const seaPond = (id: string|null) => id!==null && registration(id).habitat==='sea'
export function pond(line: Line, n: number) {
  const k = line.base
  const sea = seaPond(line.id)
  k.tile(0,0,0,boardWidth,boardWidth,sea ? 0x315f97 : 0x197e95)
  // The shallow bed runs the full width up to the one-row quay.
  const level = .84
  const shallow = sea ? 0x56c5ed : 0x53d8cd
  k.water.tile(0,.4,0,3,3,sea ? 0x299cd4 : 0x26bfc3,level-.4)
  for (const [x,z,w,d] of [[-.5,-2,4,1],[2,-.5,1,4],[-2,0,1,3],[0,2,5,1]]) {
    k.tile(x,.4,z,w,d,sea ? 0x488db0 : 0x4aada2,.06)
    k.water.tile(x,.46,z,w,d,shallow,level-.46)
  }
  // Keep the swimming lane, the pier overhang and the reed socket clear.
  for (const [x,z] of [[2,-2],[2,-1],[2,1],[-2,-1],[-2,1],[-1,2],[0,2],[1,2],[2,2]]) {
    k.water.gridStud(x,level-.01,z,shallow)
  }
  if (sea) k.water.gridStud(-2,level-.01,2,shallow)
  k.tile(3,.4,0,1,7,0x207890,.46)
  k.tile(-3,.4,0,1,5,0xb2c791,.46)
  k.groundStuds(-3,.85,.5,1,4,0xb2c791)
  k.tile(-.5,.4,-3,6,1,0xe5d799,.46)
  k.gridStud(2,.85,-3,0xe5d799,true)
  k.tile(-1.5,.4,3,4,1,0xe5d799,.46)
  k.tile(1.5,.393,3,2,1,0x207890,.324)
  k.box(1.5,.71,3,1.96,.15,.96,0x874127)
  for (let i=0;i<2;i++) {
    const z=2.75+i*.5, plank=i%2 ? 0xe9b574 : oak
    k.box(1.5,.86,z,1.96,.25,.47,plank)
    k.box(-1.5,.86,z,3.97,.25,.47,plank)
  }
  // Brass binding straps on the pier face.
  for (const x of [.76,2.24]) {
    k.box(x,.51,3.465,.15,.51,.065,0x965331)
    wheel(k,x,.87,3.49,.057,.02,gold)
  }
  lineSign(line,'F',1.5,1.11,3)
  for (const x of [-2,0]) {
    k.cyl(x,1.11,3,.27,.13,0x207890)
    k.cyl(x,1.24,3,.14,.23,ink)
    k.box(x,1.47,3,.58,.12,.22,cream)
  }
  k.box(-1,1.11,3,.87,.12,.77,wood)
  for (const z of [2.76,3,3.24]) k.box(-1,1.23,z,.72,.05,.09,oak)
  // A shorter rear overhang leaves turning room opposite the unloading bay.
  for (let i=0;i<3;i++) k.box(-1,.87,-3.25+i*.5,4.97,.25,.47,i%2 ? oak : 0xe9b574)
  if (!sea) {
    k.cyl(-2,.75,2,.43,.11,0x61b646)
    for (let i=0;i<5;i++) k.box(-2.36+i*.18,.85,2,.18,1.16-(i%2)*.4,.22,leaf,.25-i*.15)
  }
  for (const x of [-3,1]) {
    k.cyl(x,.4,-2,.24,1.37,wood)
    k.cyl(x,1.77,-2,.24,.1,oak)
  }
  k.cyl(-1,1.11,-2.25,.17,1.23,wood)
  k.cyl(-1,2.34,-2.25,.22,.1,oak)
  for (let i=0;i<8;i++) {
    const a = i*tau/8
    k.box(-1+Math.cos(a)*.53,1.69+Math.sin(a)*.53,-1.97,.36,.45,.31,i%2 ? cream : 0xff5827,a)
  }
  pondAnimal(line,n,level)
}

export function pondAnimal(line: Line, n: number, level: number, layout: 'production' | 'garden' = 'production') {
  if (!line.id) return
  const type = registration(line.id)
  const c = scales[n-1]
  if (c===undefined) throw new Error(`Missing fish scale ${line.id}`)
  const size = type.size==='large' ? 1.08 : type.size==='small' ? .8 : .97
  const garden = layout === 'garden'
  if (n===18) return loach(line,level,size,c,garden)
  if (n===32) return softshell(line,level,size,garden)
  if (n===7 || n===19 || n===22) return eel(line,n,level,size,c,garden)
  const body = new Kit(), tail = new Kit()
  let joint = -.48
  if (n===31) {
    for (let i=0;i<5;i++) {
      const a = (i-2)*.36
      const x = Math.cos(a), z = Math.sin(a)
      body.box(x*.65-.48,0,z*.65,1.51,.35,.46,c,0,0,-a)
      // Layered growth ridges step up towards the hinge.
      tail.box(x*.65,0,z*.65,1.51,.23,.46,0xcfc5ca,0,0,-a)
      tail.box(x*.56,.2,z*.56,1.12,.09,.36,0xa99daa,0,0,-a)
      tail.box(x*.44,.26,z*.44,.76,.09,.28,0xe9e2e4,0,0,-a)
    }
    body.cyl(.31,.34,0,.26,.36,0xffd8ed)
  } else joint = pondFish(body,tail,n,c)
  // Keep the belly immersed at the crest of the bob, even for small fry.
  const actor = line.part(body,0,level-.17,0)
  const fin = line.part(tail,joint,n===31 ? .35 : 0,0,actor)
  // The stone pool has no wharf. Centre the lap between the four planted
  // corners and start broadside on the short axis for a readable card.
  const rx = garden ? 1.15-.26*size : 1.25-.14*size
  const rz = garden ? .77-.17*size : .94-.2*size
  actor.scale.setScalar(size)
  line.actions.push(t => {
    if (n===31) {
      fin.rotation.z = .49+.42*Math.sin(t*2)
      return
    }
    const a = t*1.09
    const s = Math.sin(a), c = Math.cos(a)
    const y = level-.11+.09*Math.sin(t*4)
    if (garden) {
      actor.position.set(rx*s,y,rz*c)
      actor.rotation.y = Math.atan2(rz*s,rx*c)
    } else {
      actor.position.set(rx*s-.12,y,.08+rz*c-.26*s)
      actor.rotation.y = Math.atan2(rz*s+.26*c,rx*c)
    }
    if (n===33) {
      fin.rotation.y = .13*Math.sin(5*t)
      return
    }
    // Keep the trailing tip inside the garden pool's ring of water studs.
    fin.rotation.y = (.54-.21*s*s)*Math.sin(7*t)-.58*s*s-(garden ? .24*c*c : 0)
  })
}
