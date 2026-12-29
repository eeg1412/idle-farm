import { Kit } from './bricks'
import { Line, ground, cream, ink, oak, wood, red, gold, leaf, wheel, tau } from './line-parts'
import { lineSign } from './line-sign'
import { livestockLayout } from './livestock-layout'
import { livestockFeatures, livestockHorns, livestockLook, livestockMarkings } from './livestock-traits'
import tiny from '../content/tiny-livestock.json' with { type: 'json' }
import { rabbit } from './line-rabbits'
import { silkworms } from './line-silkworms'

// Body, patch/wing and muzzle colours in livestock catalog order, matched to
// the choice icons. Breed markings and horns live in livestock-traits.ts.
const coats = [
  [0x9c5232,0xc98f5c,gold],[0x5b4e55,0x3d3339,0x483c42],[0x946b4d,0x714c32,0xff9422],[0xf2d9b9,0xe0bd97,0xf0cba8],
  [cream,0xe7d8ca,0xff9822],[0x44373a,0x372c2e,0xe88f8a],[0x8d7368,0x6f584d,0xdcc6b2],[0xf3d9bf,0xeecdb1,0xe6bb98],
  [0xeee0d3,0x342b2b,0xd9847c],[0xe8a04a,0xca782b,0xf7d7ac],[0xd6b08d,0x7d5234,0x7b757b],[0xf7e6cf,0xd9a08c,0xd9b391],
  [gold,ink,ink],[0x352c2b,0x6c4731,0xe0a040],[0x918a91,0xb1aab1,0x4a474d],[0x5a3d30,0x271d1c,0xf0dcbc],
  [0x4e362d,0x2f211c,0x87695e],[0xb95c2e,0xc9743f,0xf3cfa4],[0xe0a052,0x2d2325,0xe6bd8c],[0x353036,0x3f3a40,0xc67d80],
  [0x443c42,0x50484c,0xc9a07a],[0xefaa57,0xca8035,0xf7cd90],[0xf0cfa8,0xe0b88e,0xf5dab6],[0xe7cdb9,0x71554a,0x3a3335],
  [0x36343a,0x2a282d,0x47434a],[0xfbe7cd,0xebd3b5,0x3d3438],[0xfff6e7,0xe9d8c9,0xfffaf0],[0x463a3e,0xf3d2b5,0xf0958f],
  [cream,leaf,ink],[0x3c3334,0x2b2426,0x4e4647],[0xa9562b,0xc98a55,0xd9965a],[0x443d40,0x2a2527,0xaaa2a2],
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
  const look = livestockLook(n)
  const bird = [1,3,5,9,11,14,15,20,21,24,26].includes(n)
  const wool = [8,12,17,23].includes(n)
  const tall = [5,20,22,23,24].includes(n)
  const long = n===16 || n===32
  const size = bird ? 1.5 : 2.14
  const ear = look.ear ?? patch, leg = look.leg ?? snout
  const bodyKit = new Kit(), headKit = new Kit()
  for (const s of [-1,1]) {
    if (bird) {
      bodyKit.box(0,.08,s*.31,.2,.78,.23,leg)
      bodyKit.box(.13,0,s*.31,.58,.16,.28,leg)
      bodyKit.box(-.09,.8,s*.62,1,.67,.29,patch,-.18)
    } else {
      for (const f of [-1,1]) {
        bodyKit.box(f*.73,.11,s*.43,.37,.77,.38,body)
        bodyKit.box(f*.73,0,s*.43,.4,.24,.41,look.hoof ?? ink)
        if (look.sock) bodyKit.box(f*.73,.245,s*.43,.415,.3,.425,look.sock)
      }
      if (look.sideEar) {
        const [y,turn] = look.sideEar
        headKit.box(-.08,y-.23,s*.66,.2,.46,.17,ear,0,s*turn)
      } else if (n===18) {
        headKit.box(-.06,.8,s*.5,.2,.56,.3,ear,.12,s*.6)
        headKit.box(-.03,.86,s*.5,.2,.42,.18,look.earInner,.12,s*.6)
      } else {
        headKit.box(-.02,.76,s*.36,.26,long ? .95 : .37,.22,ear,.21,-s*.24)
        if (look.earInner) headKit.box(.01,.82,s*.36,.26,long ? .78 : .24,.12,look.earInner,.21,-s*.24)
      }
    }
    // Seat the eyes on the coloured plate instead of inside it.
    const lift = look.face ? .03 : 0
    wheel(headKit,.45,.51,s*(.495+lift),look.eyeRing ?? .136,.065,cream)
    wheel(headKit,.47,.51,s*(.53+lift),.091,.055,ink)
  }
  bodyKit.box(0,.58,0,size,1.14,1.27,body)
  // The turkey has its own fan.
  if (n!==14) bodyKit.box(-size*.5,1.16,0,.35,bird ? .87 : .51,.46,look.tail ?? patch,bird ? .69 : -.41)
  if (wool) {
    for (const x of [-.72,.01,.74]) bodyKit.box(x,.76,0,.77,1.07,1.44,body)
  }
  if (long || n===19) bodyKit.box(.74,1.24,0,.5,.81,.48,patch,.23)
  const neck = tall ? 2.04 : 1.26
  bodyKit.box(size*.37,1,0,.52,neck-.62,.59,look.neck ?? body)
  headKit.box(.18,0,0,.96,.95,.98,look.head ?? body)
  headKit.box(.76,.06,0,.55,bird ? .22 : .44,bird ? .65 : .88,snout)
  if (!bird) {
    for (const s of [-1,1]) headKit.box(1.04,.27,s*.2,.04,.1,.09,ink)
  }
  livestockMarkings(bodyKit,headKit,look)
  livestockHorns(headKit,n)
  livestockFeatures(bodyKit,headKit,n)
  for (const { x, y, z, yaw, scale, offset } of sites) {
    const actor = line.part(bodyKit,x,y,z)
    const head = line.part(headKit,size*.4,neck,0,actor)
    actor.rotation.y = yaw
    actor.scale.setScalar(scale)
    line.actions.push(clock => {
      const t = clock+offset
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
