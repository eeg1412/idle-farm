import tinyLivestock from '../content/tiny-livestock.json' with { type: 'json' }
import { Kit } from './bricks'
import { type Line, cream, leaf, oak, smooth, wheel, wood } from './line-parts'

const { placements } = tinyLivestock.L29
const largest = Math.max(...placements.map(p => p.scale))

// The central blade is flat. Keep the stem and veins outside the walking area.
function mulberry(k: Kit, x: number, z: number, side: number, color: number, top: number) {
  const y = 1.118
  k.box(x,y,z,.98,top-y,1.1,color)
  k.box(x,y,z+side*.59,.65,top-y-.025,.18,color)
  k.box(x,y,z+side*.65,.23,top-y-.05,.23,color,0,0,Math.PI/4)
  for (const s of [-1,1]) {
    k.box(x+s*.22,y,z-side*.55,.4,top-y-.018,.28,color,0,0,s*side*.24)
    k.box(x+s*.13,top-.022,z-side*.59,.29,.03,.04,0xb8db59,0,0,-s*side*.34)
  }
  k.box(x,y,z-side*.63,.07,top-y+.012,.3,0xb8db59)
}

export function silkworms(line: Line, garden = false): void {
  const k = line.base
  const cx = garden ? 0 : -.5, cz = garden ? 0 : .5
  const width = garden ? 5 : 4, depth = garden ? 3 : 2
  k.tile(cx,.4,cz,width,depth,wood,.47)
  k.tile(cx,.863,cz,width,depth,oak,.187)
  k.box(cx,1.043,cz,width-.26,.075,depth-.26,0x397738)

  const body = new Kit(), face = new Kit()
  body.box(-.06,0,0,.24,.13,.15,cream)
  face.box(.06,0,0,.15,.15,.16,0xfffae8)
  for (const s of [-1,1]) wheel(face,.095,.085,s*.08,.014,.012,0x795744)

  // Map the original rack footprint (x 73–157, y 147–213) to three leaves.
  // Retain the stations' small offsets and size ratios within each pair.
  const tops = [1.28,1.32,1.3]
  const pitch = garden ? 1.46 : 1.18
  mulberry(k,cx-pitch,cz,1,leaf,tops[0])
  mulberry(k,cx,cz,-1,0x83bf3d,tops[1])
  mulberry(k,cx+pitch,cz,1,0x68ad38,tops[2])
  const [resting,crawling,feeding,dozing,foraging,turning] = placements.map(p => {
    const column = (p.x-115)/42
    const x = cx+column*pitch, z = cz+(p.y-180)*.245/33
    const actor = line.part(body,x,tops[1+Math.round(column)],z)
    actor.scale.setScalar(.9*p.scale/largest)
    const head = line.part(face,.04,0,0,actor)
    return { actor, head, x, z }
  })

  resting.actor.rotation.y = -.57
  feeding.actor.rotation.y = -2.63
  dozing.actor.rotation.y = .92
  foraging.actor.rotation.y = 2.92
  line.actions.push(t => {
    // Read the current plot on each tick since the same rig can be reassigned.
    const { x, z } = line.root.position
    const phase = .37*x+.61*z
    const offset = .6*(phase-Math.floor(phase))

    // A quiet lookout. Only the head turns, with a long rest between glances.
    const idle = (t+offset)%8.3
    const glance = smooth(idle,2,3.1)-smooth(idle,3.7,5.2)
    resting.head.rotation.y = -.12+.57*glance
    resting.head.position.y = .035+.014*glance

    // Two unequal arcs with stops at both ends. Face the tangent even at rest.
    const walk = (t+.6-offset)%11.7
    const angle = Math.PI*(smooth(walk,.6,4.6)+smooth(walk,6,9.8))
    const dx = -.14*Math.sin(angle), dz = .07*Math.cos(angle)
    crawling.actor.position.x = crawling.x+.14*(Math.cos(angle)-1)
    crawling.actor.position.z = crawling.z+.07*Math.sin(angle)
    crawling.actor.rotation.y = Math.atan2(-dz,dx)
    crawling.head.position.y = .014+.018*Math.sin(4*angle)**2

    // Two bites, then look up. The belly stays on the blade throughout.
    const a = (t+offset+.85)%4.9
    const bite = smooth(a,.5,.85)-smooth(a,1.45,1.74)+smooth(a,1.9,2.17)-smooth(a,2.4,2.86)
    feeding.head.position.y = .043*(1-bite)
    feeding.head.rotation.y = .17-.38*bite

    // The front row has its own pauses. The middle worm settles onto the leaf.
    const sleep = (t+offset)%13.4
    const lift = smooth(sleep,7,8.8)-smooth(sleep,9.3,12.2)
    dozing.head.position.y = .038*lift
    dozing.head.rotation.y = -.28+.21*lift

    // Reach along the blade for a single bite, then draw back slowly.
    const reach = (t+.6-offset)%7.2
    const stretch = smooth(reach,.8,2.6)-smooth(reach,3.5,5.9)
    foraging.actor.position.x = foraging.x-.11*stretch
    foraging.actor.position.z = foraging.z-.025*stretch
    foraging.head.position.y = .032*(1-smooth(reach,2,2.6)+smooth(reach,3.2,3.8))

    const turn = (t+offset)%9.6
    turning.actor.rotation.y = -1.08+1.32*(smooth(turn,1,3.7)-smooth(turn,6.4,8.1))
    turning.head.rotation.y = .31*(smooth(turn,.6,1.8)-smooth(turn,2.1,3.7))
    turning.head.position.y = .018
  })
}
