import { Kit } from './bricks'
import { Line, ground, cream, ink, oak, wood, red, gold, smooth, wheel } from './line-parts'
import { lineSign } from './line-sign'
import { mineGateZ as gate } from './mine-layout'
import { minMiningAnimationMs, miningTravelMs, miningUnloadMs, miningDwellMs } from './mining-timing'

const ore = [
  0xffddd9,0xcf653b,0xffde97,0x35303c,0x9f6856,0xe28247,0x8bb2ca,0xd3e6e8,0xffbe13,0xb064ed,
  0xe8d8b7,0xffedde,0xffe21c,0x4d5560,0xd7cfdd,0x7cfede,0xd87b4f,0x7b97a1,0x81718d,0x8dab84,
  0x2757ca,0x464961,0xde452c,0x24cf84,0x17c7be,0x2442dd,0xe4e8fb,0xf62443,0x1359ff,0x89e7ff,
  0xe8dbe4,0xbde2b9,0xd3f6f5,0x242d45,0xb53e22,
]
// An empty mine shows bare grey rock on its banks.
const emptyOre = 0xc6d4df
const hoistZ = gate-3

function roofHoist(line: Line) {
  const k = line.base
  const orange = 0xff691a, slate = 0x47576b, sun = 0xffb114, iron = 0x1c2b3d
  // The feet seat just inside the rock roof.
  for (const s of [-1,1]) {
    k.tile(s,4.44,hoistZ,1,1,iron,.19)
    for (const z of [hoistZ-.3,hoistZ+.3]) k.box(s*.79,4.54,z,.28,1.14,.26,orange,s*.4)
  }
  k.box(0,5.48,hoistZ,1.69,.21,1.02,iron)
  k.box(0,5.69,hoistZ,1.84,.14,1.11,slate)
  wheel(k,0,5.55,hoistZ+.51,.17,.34,iron)

  // The drum and six spokes share the front axle. Only this group moves.
  const drum = new Kit()
  wheel(drum,0,0,0,.75,.24,iron)
  wheel(drum,0,0,.15,.64,.1,orange)
  wheel(drum,0,0,.22,.51,.08,slate)
  for (let j=0;j<3;j++) drum.box(0,-.065,.29,1.13,.13,.09,sun,j*Math.PI/3)
  wheel(drum,0,0,.34,.19,.16,iron)
  const rotor = line.part(drum,0,5.55,hoistZ+.7)
  rotor.name = 'mine-hoist-wheel'
  return rotor
}

export function mine(line: Line, n: number) {
  const k = line.base, c = line.id ? ore[n-1] : emptyOre
  if (c===undefined) throw new Error(`Missing ore color ${line.id}`)
  // Broad ore bank on the left, narrow buttress beside the right rail.
  // Keep the back wall and track fixed. The sides and roof span every
  // row from the wall through the row behind the front rock shelf.
  const rear = -3, depth = gate-1-rear, middle = (rear+gate-2)/2
  ground(k,0xaf9380,0x715455,(x,z) =>
    z===rear || z===3 || x===-3)
  const steel = 0x677281
  k.tile(0,.4,rear,3,1,ink,3.44)
  k.tile(0,3.84,middle,5,depth,steel,.63)
  for (let z=rear;z<rear+depth;z++) for (let x=-2;x<=2;x++) {
    if (z===hoistZ && Math.abs(x)===1) continue
    k.gridStud(x,4.46,z,steel)
  }
  // Overlap both the rock roof and the timber lintel across the full opening.
  k.box(.5,3.84,gate-1,4.06,.6,1.12,steel)
  for (let x=-1;x<=2;x++) k.gridStud(x,4.44,gate-1,steel)
  const rotor = roofHoist(line)
  // Keep the opening centred on the rails. The left shelf steps out to
  // three studs, while the right pier carries a short capped return.
  k.tile(-3,.4,middle,1,depth,steel,3.49)
  k.plate(-3,3.89,middle,1,depth,0x878994,.6)
  k.tile(-2.5,.4,gate-1,2,1,steel,3.49)
  // Kit.tile deducts .007 from the thickness. Keep the sign flush at 4.49.
  k.tile(-2.5,3.89,gate-1,2,1,0x878994,.607)
  lineSign(line,'M',-2.5,4.49,gate-1)
  k.tile(2,.4,gate-1,1,1,steel,2.71)
  k.tile(2,3.11,gate-1,1,1,0x878994,.74)
  k.tile(-3,.4,gate+.5,1,2,0x998985,1.07)
  k.gridStud(-3,1.46,gate+1,0x998985)
  for (let i=-1;i<=1;i++) {
    k.box(-3+i*.27,1.46,gate,.27,i ? .64 : .93,.51,c,-i*.2)
    k.box(2+i*.25,.76,3,.23,i ? .37 : .61,.43,c,-i*.24)
  }

  for (const s of [-1,1]) {
    const post = s*2
    k.tile(post,.4,middle,1,depth,steel,3.44)
    k.tile(post,.4,gate,1,1,ink,.6)
    k.box(post,1,gate,.64,2.67,.64,wood)
    k.box(s*1.42,2.69,gate,.34,1.19,.51,oak,s*.79)
    k.box(post,2.27,gate,.76,.65,.76,gold)
    wheel(k,post,2.62,gate+.46,.21,.2,cream)
  }
  k.tile(0,3.67,gate,5,1,oak,.53)
  const railX = 1
  for (let i=-2;i<=3;i++) k.box(0,.4,i,2.97,.21,.45,wood)
  for (const s of [-1,1]) {
    k.box(s*railX,.61,.5,.24,.19,5.97,0xb5c6ce)
    k.box(s*railX,.8,3,.42,.33,.64,ink)
    k.tile(s*2,.4,3,1,1,steel,.37)
  }
  // The right stone shoulder now carries the smaller ore cluster.
  k.gridStud(-2,.76,3,0x94a6b4)
  k.box(0,1.13,3,2.97,.38,.32,red)
  for (const s of [-1,1]) {
    wheel(k,s*railX,1.32,2.77,.19,.16,ink)
    wheel(k,s*railX,1.32,3.18,.11,.08,cream)
    k.box(s*.35,1.18,3.17,.18,.28,.05,gold,-.35)
  }
  const cart = new Kit()
  const lining = 0x394255
  for (const s of [-1,1]) {
    for (const f of [-1,1]) {
      cart.cyl(s*railX,.19,f*.57,.35,.32,ink,.35,Math.PI/2)
      cart.cyl(s*(railX+.18),.28,f*.57,.18,.14,0xa9afba,.18,Math.PI/2)
      cart.box(s*.98,.72,f*.55,.08,.61,.14,0xe78619)
    }
    // Keep the gold exterior and recess the steel bed below the dark liner.
    cart.box(s*.92,1.03,0,.1,.3,1.76,gold)
    cart.box(0,1.03,s*.85,1.74,.3,.06,gold)
    cart.box(s*.845,1.03,0,.05,.3,1.64,lining)
    cart.box(0,1.03,s*.795,1.64,.3,.05,lining)
    cart.box(s*.94,1.33,0,.19,.19,1.94,ink)
    cart.box(0,1.33,s*.88,1.69,.19,.18,ink)
  }
  cart.box(0,.55,0,1.94,.48,1.76,gold)
  cart.box(0,1.03,0,1.64,.04,1.54,steel)
  // Park the front lip at 2.63, just before the two stops at 2.69.
  const stop = 1.66, inside = -1.46
  const truck = line.part(cart,0,.8,stop)
  if (!line.id) return
  const fade = line.fade(truck)
  const cargo = line.icon(line.id,0,1.51,.06,1.83,truck)
  cargo.center.set(.5,.5)
  function park() {
    truck.position.z = stop
    fade(1)
    cargo.userData.opacity = 0
    cargo.visible = false
  }
  let restoreAngle = false
  line.onReset.push(() => {
    park()
    rotor.rotation.z = 0
    restoreAngle = true
  })
  line.actions.push((t,_,running,clock,facility) => {
    const batch = facility?.batch
    // Line's clock counts only running time. A recycled rig may first
    // reappear already paused, with its saved phase restored for this tick.
    if (restoreAngle || (running && batch && batch.id === line.id && clock >= batch.start && clock < batch.end)) {
      rotor.rotation.z = .84 * t
      restoreAngle = false
    }
    if (!running || !batch || !(batch.end > batch.start)) return park()
    const duration = batch.end - batch.start
    const elapsed = Math.max(0,clock - batch.start)
    const first = (facility?.mining?.startedAt ?? batch.start) === batch.start

    // Use the saved window, even after a speed change. Short batches
    // compress the trip instead of freezing the loaded cart at the stop.
    const scale = Math.min(1,duration / minMiningAnimationMs)
    const travel = miningTravelMs * scale
    const unload = miningUnloadMs * scale
    // Reserve a visible mining interval by shortening only the empty wait.
    const dwell = Math.min(miningDwellMs,duration - 2*travel - unload - 750*scale)
    const depart = first ? 0 : unload + dwell
    const outbound = duration - travel
    const returning = smooth(elapsed,depart,depart+travel)
    const delivery = smooth(elapsed,outbound,duration)
    const z = inside + (stop-inside)*(1-returning+delivery)
    const alpha = smooth(z,-1.26,-.12)
    truck.position.z = z
    fade(alpha)
    // The sprite's lower edge sits inside the rim for the entire trip.
    const loaded = elapsed >= outbound ? 1 : first ? 0 : 1-smooth(elapsed,0,unload)
    cargo.userData.opacity = loaded * alpha
    cargo.visible = cargo.userData.opacity > 0
  })
}
