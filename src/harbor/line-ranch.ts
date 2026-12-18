import { Kit } from './bricks'
import { Line, ground, cream, ink, oak, wood, red, gold, leaf, wheel, tau } from './line-parts'
import { lineSign } from './line-sign'
import { livestockLayout } from './livestock-layout'
import tiny from '../content/tiny-livestock.json' with { type: 'json' }
import { rabbit } from './line-rabbits'
import { silkworms } from './line-silkworms'

// Body, patch/wing and muzzle colours in livestock catalog order.
const coats = [
  [cream,0xffe1ab,gold],[cream,ink,0xffa4a1],[0xc99859,0x166446,0xff9422],[0xffe8be,0xb97647,0x795548],
  [cream,0xe7d8ca,0xff9822],[0xffad9d,0xe67d78,0xf36f70],[0xe2c3a0,cream,0xff9c99],[0xfff6e3,0x6f5246,0xac7660],
  [cream,0xddd0bf,0xff9a23],[0xb46136,0xf0c681,0xffb394],[0xa0764f,0x673b2b,0xe18e36],[cream,0xa58268,0x664638],
  [gold,ink,ink],[0x865231,0x63412a,0xffb026],[0x9da1b9,0x317781,0xd86c57],[0x978675,0x503f34,cream],
  [0x604233,0x35222a,0xbd8a76],[0xb96e3b,0xffe5b4,0x664231],[0xe39c61,0x753918,0xffd9b0],[0x333446,cream,0xfba584],
  [0x465163,0x8593a3,0xe29d36],[0xe8a557,0x995529,0x9f6240],[0xfbe0b5,0xd79953,0xe09470],[0xdfd2c4,0x918884,0xff8d20],
  [0x353039,0x655147,0xa2846d],[0x433d52,0x262e36,0x807071],[cream,0xccc6c0,0xffb8b5],[ink,0xffc6b2,0xff9697],
  [cream,leaf,ink],[0x513328,0x302327,0xbb735e],[0xce8347,cream,0x664231],[0x413742,0x292430,0xb99e84],
]

type RanchLayout = 'production' | 'garden'

// The ornamental meadow opens all the way to the back trellis. Balance
// the head and tail around the centre and stagger faces in the card view.
const meadowSites = [
  [{ x: -.14, z: -.12, yaw: -.64 }],
  [{ x: -1.24, z: -.49, yaw: -.58 }, { x: 1.24, z: .49, yaw: -Math.PI+.66 }],
  [{ x: -.25, z: -1.32, yaw: -.88 }, { x: -1.29, z: .77, yaw: -.51 }, { x: 1.54, z: .55, yaw: -Math.PI+.65 }],
]

function penSites(id: string, scene: RanchLayout) {
  const layout = livestockLayout(id)
  if (!layout) throw new Error(`Missing livestock layout ${id}`)
  const { animalScale, placements } = layout
  const single = placements.length===1
  return placements.map(({ x, y, depth }, i) => ({
    ...(scene === 'garden' ? meadowSites[placements.length-1][i] : {
      // Production has to leave the barn, signal channel and manger clear.
      x: single ? -.96 : -.6+(x-160)/58,
      z: single ? .26 : .65+(y-268)/50,
      yaw: single ? -.79 : x>160 ? -Math.PI+.58 : -.58,
    }),
    y: .18+.22-.007, // top of the grass tile
    scale: animalScale*depth,
    offset: i*.4, // the 4 × 300 ms idle cycle is staggered by thirds
  }))
}

export type PenSites = ReturnType<typeof penSites>

export function ranch(line: Line, n: number) {
  const k = line.base
  ground(k,0x9dcd4f,leaf,(x,z) =>
    z<=-2 || z===3 || (x===-3 && (z===0 || z===2)))
  // The side fence ends at the feeding trough.
  for (const z of [0, 2]) {
    k.box(-3,.4,z,.47,1.46,.47,cream)
    k.cyl(-3,1.86,z,.16,.13,cream)
  }
  for (const y of [.76,1.36]) k.box(-3,y,1,.21,.26,2,cream)
  // Five columns of barn with a single-column hay rack. The ridge sits above the
  // front row of studs, with a longer roof pitch towards the back.
  k.tile(-1,.4,-2.5,5,2,red,2.21)
  k.box(-1,.47,-1.46,2.35,1.97,.15,0xae2927)
  for (const s of [-1,1]) {
    k.box(-1+s*1.2,.4,-1.36,.18,2.17,.23,cream)
    k.box(-1,.27,-1.3,.16,2.84,.12,cream,s*.87)
    k.box(-1+s*2,.4,-1.55,.25,2.28,.29,cream)
    k.box(-1,2.56,-2.5+s*.51,5,.38,.98,0xb42d25)
  }
  k.box(-1,2.76,-2.72,4.98,.27,1.54,0x386071,0,-.36)
  k.box(-1,2.71,-1.49,4.98,.27,1.24,0x386071,0,.52)
  k.box(-1,2.26,-1.36,4.98,.25,.29,cream)
  k.box(-1,2.89,-2,5,.37,1,red)
  k.plate(-1,3.19,-2,5,1,0x25455a,.23)
  // Lift the sill above the bound straw instead of burying the glass.
  k.box(1.52,1.48,-2.5,.12,1.04,1.33,cream)
  k.box(1.59,1.6,-2.5,.09,.8,1.05,0x498496)
  k.box(1.65,1.6,-2.5,.08,.8,.1,cream)
  k.box(1.65,1.945,-2.5,.08,.11,1.05,cream)
  // Bound hay bales fit between the side window and the signal channel.
  k.tile(2,.4,-2.5,1,2,wood,.26)
  for (const z of [-3,-2]) {
    k.box(2,.66,z,.87,.72,.91,gold)
    k.box(2,.65,z,.9,.76,.16,0xb77736)
    k.box(2,1.38,z-.27,.7,.055,.1,0xffe780)
  }
  // The manger and sign share the front row, leaving the pen clear.
  k.tile(-1.5,.4,3,4,1,wood,.53)
  k.box(-1.5,.93,3,3.96,.14,.94,oak)
  k.box(-1.5,1.07,3,3.64,.06,.68,0x7a462a)
  for (const x of [-3.31,.31]) k.box(x,.53,3,.18,.63,.98,0x99502b)
  for (let i=0;i<8;i++) k.box(i*.42-2.97,1.11,3,.36,.23,.46,i%2 ? gold : 0x98d436,.23)
  lineSign(line,'L',1.5,.393,3)
  ranchAnimals(line,n)
}

// The hive and mulberry rack are part of the animals' rigs, not the barn.
export function ranchAnimals(line: Line, n: number, layout: RanchLayout = 'production') {
  if (!line.id) return
  // Tiny facilities supersede the ordinary small-animal atlas entry.
  if (n===13) return bees(line,layout==='garden')
  if (n===29) return silkworms(line,layout==='garden')
  const sites = penSites(line.id,layout)
  if (n===7 || n===27) return rabbit(line,n,sites)

  const coat = coats[n-1]
  if (!coat) throw new Error(`Missing livestock coat ${line.id}`)
  const [body,patch,snout] = coat
  const bird = [1,3,5,9,11,14,15,20,21,24,26].includes(n)
  const deer = n===18 || n===31
  const wool = [8,12,17,23].includes(n)
  const tall = [5,20,22,23,24].includes(n)
  const pig = n===6 || n===28
  const cattle = [2,4,10,17,25,30].includes(n)
  const size = bird ? 1.5 : 2.14
  const bodyKit = new Kit(), headKit = new Kit()
  for (const s of [-1,1]) {
    if (bird) {
      bodyKit.box(0,.08,s*.31,.2,.78,.23,snout)
      bodyKit.box(.13,0,s*.31,.58,.16,.28,snout)
      bodyKit.box(-.09,.8,s*.62,1,.67,.29,patch,-.18)
    } else {
      for (const f of [-1,1]) {
        bodyKit.box(f*.73,.11,s*.43,.37,.77,.38,body)
        bodyKit.box(f*.73,0,s*.43,.4,.24,.41,pig ? patch : ink)
      }
      if (n===2 || deer || n===28) {
        bodyKit.box(-.39,.99,s*.64,.61,.66,.11,patch,-.18)
        bodyKit.box(.36,1.21,s*.64,.34,.4,.11,patch)
      }
    }
    if (!bird) {
      const long = n===16 || n===32
      headKit.box(-.02,.76,s*.36,.26,long ? .95 : .37,.22,patch, .21,-s*.24)
      if (cattle || deer) headKit.box(.1,.79,s*.47,.19,deer ? .73 : .43,.2,deer ? wood : cream,0,s*.47)
      if (deer) headKit.box(.13,1.15,s*.57,.18,.59,.18,wood,0,-s*.36)
    }
    wheel(headKit,.45,.51,s*.495,.136,.065,cream)
    wheel(headKit,.47,.51,s*.53,.091,.055,ink)
  }
  bodyKit.box(0,.58,0,size,1.14,1.27,body)
  bodyKit.box(-size*.5,1.16,0,.35,bird ? .87 : .51,.46,patch,bird ? .69 : -.41)
  if (wool) {
    for (const x of [-.72,.01,.74]) bodyKit.box(x,.76,0,.77,1.07,1.44,body)
  }
  if (n===22) bodyKit.box(-.31,1.51,0,.88,.68,1,patch)
  if ([16,19,32].includes(n)) bodyKit.box(.74,1.24,0,.5,.81,.48,patch,.23)
  const neck = tall ? 2.04 : 1.26
  bodyKit.box(size*.37,1,0,.52,neck-.62,.59,body)
  headKit.box(.18,0,0,.96,.95,.98,[3,8,12].includes(n) ? patch : body)
  headKit.box(.76,.06,0,.55,bird ? .22 : .44,bird ? .65 : .88,snout)
  if (!bird) {
    for (const s of [-1,1]) headKit.box(1.04,.27,s*.2,.04,.1,.09,ink)
  } else if ([1,14,21,26].includes(n)) {
    headKit.box(.26,.9,0,.59,.34,.26,red)
    headKit.box(.65,-.15,0,.23,.37,.26,red)
  }
  for (const { x, y, z, yaw, scale, offset } of sites) {
    const actor = line.part(bodyKit,x,y,z)
    const head = line.part(headKit,size*.4,neck,0,actor)
    actor.rotation.y = yaw
    line.actions.push((clock,p) => {
      const t = clock+offset
      actor.scale.setScalar(scale*(.84+.16*p))
      head.rotation.y = .09*Math.sin(t*1.7)
      head.rotation.z = .07*Math.sin(3*t)-.68*Math.pow(.5+.5*Math.sin(2.7*t),5)
    })
  }
}

function bees(line: Line, garden: boolean) {
  const k = line.base
  const cx = garden ? 0 : -.5, cz = garden ? 0 : .5
  for (let i=0;i<4;i++) k.box(cx,.4+.45*i,cz,1.89,.44,1.89,i%2 ? gold : oak)
  if (garden) {
    // An odd-width overhanging roof places its studs on the board grid.
    k.tile(0,2.2,0,3,3,wood,.22)
    for (let x=-1;x<=1;x++) for (let z=-1;z<=1;z++) k.gridStud(x,2.41,z,wood)
  } else k.plate(cx,2.2,cz,2,2,wood,.22)
  k.box(cx,.93,cz+.95,.8,.17,.09,ink)

  const body = new Kit(), wing = new Kit()
  for (let i=0;i<4;i++) body.box(-.27+.18*i,-.2,0,.22,.4,.42,i%2 ? ink : gold)
  for (const s of [-1,1]) wheel(body,.27,.05,s*.23,.06,.06,ink)
  wing.box(0,-.07,.18,.29,.14,.42,cream)

  // Centre the garden swarm on the hive, retaining all six flight phases
  // and their slope. The lowest arc still clears the studs on the roof.
  const { flights, atlas } = tiny.L13
  const flightX = garden ? 0 : -.75, flightZ = garden ? -.27 : .85
  for (const [i,{ x, y, radiusX, radiusY, periodMs, size }] of flights.entries()) {
    const actor = line.part(body,0,0,0)
    actor.scale.setScalar(size/atlas.frameSize)
    const left = line.part(wing,-.09,.16,-.11,actor)
    const right = line.part(wing,-.09,.16,.11,actor)
    left.rotation.order = 'YXZ'
    left.rotation.y = Math.PI
    line.actions.push(t => {
      const a = tau*(1000*t/periodMs+i/flights.length)
      const across = Math.cos(a), along = Math.sin(a)
      const row = y+radiusY*across-150
      actor.position.set(flightX+(x+radiusX*along-200)/46,3.44-row/160,flightZ+row/55)
      const dx = radiusX*across/46, dz = -radiusY*along/55
      actor.rotation.set(0,Math.atan2(-dz,dx),Math.atan2(-dz*55/160,Math.hypot(dx,dz)),'YXZ')
      left.rotation.x = right.rotation.x = -.74-.63*Math.sin(tau*(10*t+i)/atlas.frames)
    })
  }
}
