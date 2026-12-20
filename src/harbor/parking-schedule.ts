import { carCount, parkingCarCount } from './traffic-cars'

export type Schedule = { due?:number, attempts?:number }
type ScheduledLot = Schedule & { lot:{ x:number, z:number } }

export const activeCapacity = 32
export const returnCapacity = 16

// Cars and coaches share two bays per lot and a single arrival budget.
export function capacityFor(lots:number):number {
  return Math.min(2*lots,24)
}

// Mix adjacent lots and consecutive attempts without consuming the session RNG.
function unit(seed:number) {
  let n = Math.imul(seed ^ (seed>>>16),0x7feb352d)
  n = Math.imul(n ^ (n>>>15),0x846ca68b)
  return ((n ^ (n>>>16))>>>0)/0x100000000
}

function phase({lot,attempts}:ScheduledLot,seed:number) {
  return unit(seed ^ Math.imul(lot.x,0x85ebca6b) ^ Math.imul(lot.z,0xc2b2ae35) ^ (attempts ?? 0))
}

export function nextStop<S extends ScheduledLot & { bays:readonly unknown[] }>(
  stops:Iterable<S>,now:number,session:number,blocked:ReadonlySet<string>,
):S|undefined {
  let first = true
  let next:S|undefined
  let earliest = Infinity
  for (const stop of stops) {
    // Set all clocks even when the first lot is ready immediately. A blocked
    // or full lot keeps its place in line until it can accept a booking.
    stop.due ??= first ? now : now+1+5*phase(stop,session)
    first = false
    if (stop.due>now || stop.due>=earliest || (stop.bays[0] && stop.bays[1])) continue
    if (blocked.size && blocked.has(stop.lot.x+','+stop.lot.z)) continue
    next = stop
    earliest = stop.due
  }
  return next
}

export function reschedule(stop:ScheduledLot,now:number,seed:number,success:boolean):void {
  stop.attempts = success ? 0 : (stop.attempts ?? 0)+1
  const jitter = phase(stop,seed)
  stop.due = now+(success ? 6+6*jitter : 1+2*jitter)
}

// Stratify the category draw into seven equal bands, keeping the low two
// bits free for all four variants. At zero pressure this preserves the
// original first arrival. A longer coach stay reduces further admissions.
export function parkingStyle(seed:number,coaches:number,capacity:number):number {
  const group = seed>>>2
  const band = group%7
  const draw = (6-band+unit(group))/7
  // Keep the small-lot turnover curve and stop admitting coaches at four.
  const bays = Math.min(16,capacity)
  const chance = bays>0 ? Math.max(0,1-4*coaches/bays)/7 : 0
  if (draw<chance) return carCount+seed%(parkingCarCount-carCount)
  // Redistribute a declined coach across the whole ordinary fleet.
  if (band===6) return Math.floor(unit(seed ^ 0x9e3779b9)*carCount)
  return (4*band+(seed&3))%carCount
}
