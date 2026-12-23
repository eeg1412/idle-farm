import { accountRandom } from '../game/account-random'
import { carCount, parkingCarCount } from './traffic-cars'

type Lot = {x:number,z:number,turn:number,instanceId?:number}
type Clock = {second:number,sunrise:number,sunset:number}
type Day = Clock & {cycleIndex:number}
export type SeededArrival = {
  lot:Lot, bay:0|1, seed:number, age:number, stayDawn?:number, coach:boolean
}

const hour = 3600, daySeconds = 24*hour
// Invert estateDayAt's morning and evening smoothsteps at night = .64.
const twilight = Math.sin(Math.asin(2*.64-1)/3)
export const dawnOffset = 60*(-40+55*(.5-twilight))
const duskOffset = 60*(-12+57*(.5+twilight))

function departures(day:Clock) {
  return {
    tourStart:Math.max(6*hour,day.sunrise+dawnOffset),
    dusk:day.sunset+duskOffset,
    stayEnd:day.sunrise-hour,
  }
}

export function parkingWindow(day:Clock):{mode:'tour'|'stay'|'closed',remaining:number} {
  const {tourStart,dusk,stayEnd} = departures(day)
  const {second} = day
  if (second>=dusk) return {mode:'stay',remaining:daySeconds+stayEnd-second}
  if (second<stayEnd) return {mode:'stay',remaining:stayEnd-second}
  if (second>=tourStart) return {mode:'tour',remaining:dusk-second}
  return {mode:'closed',remaining:0}
}

export function estateSeed(accountSeed:string,completedRuns:number):number {
  return Number(accountRandom(accountSeed,'parking-visits',completedRuns)(0x100000000n))
}

export function tourSeconds(seed:number):number {
  return 240+((Math.imul(seed ^ 0x51d27c1d,0x45d9f3b)>>>0)%121)
}

export function stayPlan(seed:number,dawn:number) {
  const roll = Math.imul(seed ^ 0x6d2b79f5,0x045d9f3b)>>>0
  const nights = 1+Math.floor(roll*3/0x100000000)
  const checkoutOffset = (Math.imul(seed ^ 0x5f44d17b,0x45d9f3b)>>>0)%901
  return {nights,checkoutDawn:dawn+nights,checkoutOffset}
}

// Derive each slot directly. Adding a lot or omitting a failed booking never
// advances any other lot's random stream.
function mix(seed:number,...words:number[]) {
  for (const word of words) {
    seed = Math.imul(seed ^ word,0x9e3779b1)
    seed = Math.imul(seed ^ (seed>>>16),0x85ebca6b)
    seed ^= seed>>>13
  }
  return seed>>>0
}

function lodging(lot:Lot,key:number,day:Day,start:number,end:number):SeededArrival|undefined {
  // Reuse today's solar schedule for past nights. Slots past midnight still
  // belong to the preceding evening, including the draw for checkout.
  const bay = (key&1) as 0|1
  for (let past=3;past>=0;past--) {
    const stayDawn = day.cycleIndex-past
    const slot = mix(key,bay,stayDawn,-1)
    if (!(slot&1)) continue
    const departure = start+Math.floor((slot>>>1)/0x80000000*(end-start))
    const age = past*daySeconds+day.second-departure
    if (age<0) continue
    const seed = mix(slot,1)
    const {checkoutDawn,checkoutOffset} = stayPlan(seed,stayDawn)
    if (checkoutDawn<day.cycleIndex || checkoutDawn===day.cycleIndex &&
      day.second>=day.sunrise+dawnOffset+checkoutOffset) continue
    // Reject overlaps at the evening of arrival, not at the time of refresh.
    // Only the previous two nights can have reserved this bay that evening.
    let occupied = false
    for (let prior=stayDawn-2;prior<stayDawn;prior++) {
      const earlier = mix(key,bay,prior,-1)
      if ((earlier&1) && stayPlan(mix(earlier,1),prior).checkoutDawn>stayDawn) {
        occupied = true
        break
      }
    }
    if (occupied) continue
    return {lot,bay,seed,age,stayDawn,coach:false}
  }
}

function tour(lot:Lot,key:number,bay:0|1,day:Day,opens:number,last:number,canCoach?:(lot:Lot)=>boolean):SeededArrival|undefined {
  if (last<opens) return
  const date = mix(key,day.cycleIndex)
  const lane = mix(date,bay)
  // Nine departures per hour allow a six-minute tour plus 40 seconds of
  // driving. Stagger the two bays by half a headway. The live route decides
  // whether an arrival in this window has already driven out.
  const interval = hour/9
  const first = opens+(date+bay*interval/2)%interval
  if (first>last) return
  // Only an eligible coach replaces nine slots on this bay's timetable.
  // Negative slot indices are reserved for coaches.
  const firstCoach = first+(lane%9)*interval
  if (firstCoach<=last) {
    const index = Math.floor((last-firstCoach)/hour)
    const seed = mix(lane,-1-index)
    const age = day.second-firstCoach-index*hour
    if (seed%parkingCarCount>=carCount && (!canCoach || canCoach(lot))) {
      if (age<hour) return {lot,bay,seed,age,coach:true}
      return
    }
  }
  const index = Math.floor((last-first)/interval)
  const seed = mix(lane,index)
  const age = day.second-first-index*interval
  if (age<tourSeconds(seed)+40) return {lot,bay,seed,age,coach:false}
}

export function seededArrivals(
  session:number,lots:readonly Lot[],day:Day,hasLodging:boolean,canCoach?:(lot:Lot)=>boolean,
):SeededArrival[] {
  // Timetable slots are whole seconds. Cap departures at dusk, but keep
  // ageing tours and coaches already on the road against the actual clock.
  const {tourStart,dusk,stayEnd} = departures(day)
  const opens = Math.ceil(tourStart), night = Math.ceil(dusk)
  const last = Math.min(Math.floor(day.second),night-1)
  const cutoff = daySeconds+Math.ceil(stayEnd)
  const ordered = lots.map(lot => ({
    lot,key:mix(session,lot.x,lot.z,lot.turn,lot.instanceId ?? 0)
  })).sort((a,b) => a.key-b.key || a.lot.x-b.lot.x || a.lot.z-b.lot.z ||
    a.lot.turn-b.lot.turn || (a.lot.instanceId ?? 0)-(b.lot.instanceId ?? 0))
  const stays:SeededArrival[] = [], first:SeededArrival[] = [], second:SeededArrival[] = []
  for (const {lot,key} of ordered) {
    const stay = hasLodging ? lodging(lot,key,day,night,cutoff) : undefined
    if (stay) stays.push(stay)
    const a = tour(lot,key,0,day,opens,last,canCoach)
    const b = tour(lot,key,1,day,opens,last,canCoach)
    // Offer the other bay first. A tour for the stay's own bay is usable
    // only if the real lodging or route reservation could not be made.
    if (a && b) {
      const preferA = stay ? stay.bay===1 : a.age>=b.age
      first.push(preferA ? a : b)
      second.push(preferA ? b : a)
    } else if (a) first.push(a)
    else if (b) first.push(b)
  }
  stays.sort((a,b) => b.age-a.age)
  return stays.concat(first,second)
}
