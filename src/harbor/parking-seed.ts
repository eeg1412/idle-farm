import { accountRandom } from '../game/account-random'
import { carCount, parkingCarCount } from './traffic-cars'

type Lot = {x:number,z:number,turn:number,instanceId?:number}
type Clock = {second:number,sunrise:number,sunset:number}
type Day = Clock & {cycleIndex:number}
export type SeededArrival = {
  lot:Lot, bay:0|1, seed:number, age:number, stayDawn?:number, coach:boolean
}

const hour = 3600, daySeconds = 24*hour, opens = 6*hour, closes = 23*hour
// Invert estateDayAt's morning and evening smoothsteps at night = .64.
const twilight = Math.sin(Math.asin(2*.64-1)/3)
export const dawnOffset = 60*(-40+55*(.5-twilight))
const duskOffset = 60*(-12+57*(.5+twilight))

// Count past midnight from the evening that opened the lodging window.
function stayCutoff(day:Clock) {
  return daySeconds+Math.min(opens,day.sunrise-hour)
}

export function parkingWindow(day:Clock):{mode:'tour'|'stay'|'closed',remaining:number} {
  const {second} = day
  if (second>=opens && second<closes) return {mode:'tour',remaining:closes-second}
  const remaining = stayCutoff(day)-(second<opens ? daySeconds+second : second)
  if (remaining>0) return {mode:'stay',remaining}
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

// About half of the cars from before 23:00 look for a room after their tour.
// The rest drive home, even if beds are free.
export function staysOvernight(seed:number):boolean {
  return !!(mix(seed,56)&1)
}

// Draw the evening and the extra hours after 23:00 independently. Only an
// actual booking can decide which of the two cars takes the bay. The evening
// car uses its own seed, exactly as a live arrival does.
function lodgingSlots(key:number,bay:number,stayDawn:number,start:number,end:number) {
  const slots:{seed:number,slot:number,from:number,to:number}[] = []
  const evening = mix(key,bay,stayDawn,-1), seed = mix(evening,1)
  if (start<closes && staysOvernight(seed)) slots.push({seed,slot:evening,from:start,to:closes})
  const late = mix(key,bay,stayDawn,-2)
  if (closes<end && (late&1)) slots.push({seed:mix(late,1),slot:late,from:closes,to:end})
  return slots
}

function lodgings(lot:Lot,key:number,day:Day,start:number,end:number):SeededArrival[] {
  // Reuse today's solar schedule for past nights. Slots past midnight still
  // belong to the preceding evening, including the draw for checkout.
  const bay = (key&1) as 0|1
  const drawn:(SeededArrival & {stayDawn:number})[] = []
  // A guest still here arrived at most three evenings ago. Two more cover
  // every earlier stay that could have held the bay on that evening.
  for (let past=5;past>=0;past--) {
    const stayDawn = day.cycleIndex-past
    for (const {seed,slot,from,to} of lodgingSlots(key,bay,stayDawn,start,end)) {
      const departure = from+Math.floor((slot>>>1)/0x80000000*(to-from))
      const age = past*daySeconds+day.second-departure
      if (age>=0) drawn.push({lot,bay,seed,age,stayDawn,coach:false})
    }
  }
  // A finished stay only matters if it could have kept a later candidate
  // out of this bay. Walk backwards so that this also holds along a chain.
  const kept:typeof drawn = []
  for (const stay of drawn.reverse()) {
    const {checkoutDawn,checkoutOffset} = stayPlan(stay.seed,stay.stayDawn)
    const finished = checkoutDawn<day.cycleIndex || checkoutDawn===day.cycleIndex &&
      day.second>=day.sunrise+dawnOffset+checkoutOffset
    const next = kept[kept.length-1]
    if (!finished || next && next.stayDawn<checkoutDawn) kept.push(stay)
  }
  return kept.reverse()
}

function tour(lot:Lot,key:number,bay:0|1,day:Day,last:number,canCoach?:(lot:Lot)=>boolean):SeededArrival|undefined {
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
  // Timetable slots are whole seconds. Cap departures at 23:00, but keep
  // ageing tours and coaches already on the road against the actual clock.
  const last = Math.min(Math.floor(day.second),closes-1)
  const night = Math.max(opens,Math.ceil(day.sunset+duskOffset))
  const cutoff = Math.ceil(stayCutoff(day))
  const ordered = lots.map(lot => ({
    lot,key:mix(session,lot.x,lot.z,lot.turn,lot.instanceId ?? 0)
  })).sort((a,b) => a.key-b.key || a.lot.x-b.lot.x || a.lot.z-b.lot.z ||
    a.lot.turn-b.lot.turn || (a.lot.instanceId ?? 0)-(b.lot.instanceId ?? 0))
  const stays:SeededArrival[] = [], first:SeededArrival[] = [], second:SeededArrival[] = []
  const deferred:SeededArrival[] = []
  for (const {lot,key} of ordered) {
    const a = tour(lot,key,0,day,last,canCoach)
    const b = tour(lot,key,1,day,last,canCoach)
    let stayBay:0|1|undefined
    if (hasLodging) for (const stay of lodgings(lot,key,day,night,cutoff)) {
      // Let an earlier tour still using this bay try its actual route first.
      const tourFirst = stay.stayDawn===day.cycleIndex && day.second-stay.age>=closes &&
        (stay.bay ? b : a)
      if (tourFirst) deferred.push(stay)
      else {
        stays.push(stay)
        stayBay = stay.bay
      }
    }
    // Offer the other bay first, keeping the regular tours in their usual order.
    if (a && b) {
      const preferA = stayBay===undefined ? a.age>=b.age : stayBay===1
      first.push(preferA ? a : b)
      second.push(preferA ? b : a)
    } else if (a) first.push(a)
    else if (b) first.push(b)
  }
  stays.sort((a,b) => b.age-a.age)
  deferred.sort((a,b) => b.age-a.age)
  return stays.concat(first,second,deferred)
}
