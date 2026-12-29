import * as T from 'three'
import { withinTourismRange } from '../game/parking'
import { isEnterableDecoration } from '../game/production-lines.ts'
import { detailLevel, release } from './bricks'
import { illuminate } from './line-light'
import { parkingBeam } from './parking-beam'
import { parkingLamp } from './parking-lot'
import { nextDriveTime, parkingDrive, prepareParkingTraffic } from './parking-drive'
import { activeCapacity, capacityFor, nextStop, parkingStyle, reschedule, returnCapacity, type Schedule } from './parking-schedule'
import { dawnOffset, estateSeed, parkingWindow, seededArrivals, stayPlan, staysOvernight, tourSeconds, type SeededArrival } from './parking-seed'
import { prepareInspectionPaths } from './inspection-paths'
import { carCount, trafficCar } from './traffic-cars'
import { visitorModel, visitorPrograms } from './visitor-model'
import { isVisitorSight, returnFromTavern, sameTarget, strollStops, visitorWalk, walkToTavern } from './visitor-walk'
import { PassageBook, type LineVisit } from './passage-book'
import { period } from './traffic-network'
import { inTrafficView } from './traffic'
import type { LocalEmitter } from './local-light-pass'
import type { SunView } from './sun-view'

type Lot = { x:number, z:number, turn:number, instanceId?:number }
type Decoration = Lot & { kind:string, index?:number }
type Drive = ReturnType<typeof parkingDrive>
type Booking = { drive:Drive, start:number }
type Walk = { route:ReturnType<typeof visitorWalk>, start:number }
type Bay = 0 | 1
type Stop = Schedule & {
  lot:Lot, next:Bay, lastAttempt?:number,
  bays:[Visit?,Visit?], taverns?:Decoration[], allowCoach?:boolean, hidden?:boolean
}
type Stay = {
  tavern:Decoration, phase:'approach'|'inside'|'checkout',
  nights:number, checkoutDawn:number, checkoutOffset:number,
  removed?:boolean, interrupted?:boolean, displaced?:boolean, departing?:boolean, retryAt?:number, tentExitAt?:number
}
type EstateDay = {cycleIndex:number, second:number, sunrise:number, sunset:number, night?:number}
type CheckIn = {dawn:number,daybreak:number}
type DirectStay = CheckIn & {rooms:Decoration[],count:number}
// All stay candidates of a lot use the same bay. held is the dawn until
// which an already finished stay is known to have occupied it.
type History = { at:number, day:EstateDay, queue:SeededArrival[], index:number, held:Map<Stop,number> }
type SelectionFade = { start?:number, opacity:number, car:boolean }
type Visit = {
  stop:Stop, bay:Bay, seed:number, style:number, started:boolean, arrived:boolean,
  entry:Booking, exit:Booking, parkedDistance:number, passengers:Passenger[],
  fade?:SelectionFade, leaving?:boolean, car?:ReturnType<typeof guestCar>,
  ordinary:boolean, returning:boolean, returnAt:number, nextInquiry?:number, nextTavern?:number,
  checkoutSince?:number, checkoutRetry?:number, exitSince?:number, exitRetry?:number
}
type Passenger = {
  visit:Visit, seed:number, walk:Walk, revision:number, returnAt:number, retryAt?:number, returned?:boolean,
  stay?:Stay, waitingSince?:number, homeOnly?:boolean, stroll?:Lot,
  fading?:boolean, takingPhoto?:boolean, personOpacity:number, person?:ReturnType<typeof visitorModel>
}
const walkEnd = (walk:Walk) => walk.start+walk.route.duration
const site = (p:Lot) => p.x+','+p.z
const sameSite = (a:Lot,b:Lot) => a.x===b.x && a.z===b.z
const selectionDuration = .45 // The visitor's door fade, in traffic seconds.
const routeCacheLimit = 16
export const tavernCapacity = 4
const nightThreshold = .64
const spacing = (seed:number) => 6+((seed>>>8)%7)
const carPassengers = (seed:number) => 1+(((seed>>>16)^(seed>>>11))&1)
const waitAge = (now:number,since?:number) => since===undefined ? 0 : Math.max(0,now-since)
const retryDelay = (age:number) => Math.max(1,6-Math.floor(age/6))
// The first visitor to finish touring would board alone, so the whole car
// looks for a room from then on.
function lodgingFrom(v:Visit) {
  let from = Infinity
  for (const p of v.passengers) from = Math.min(from,p.walk.route.sightsEndAt)
  return from
}
// Sleepers hold a bay for nights: until 23:00 keep the other for tours. Reloads need no check, their stays share one bay.
const besideSleepers = (v:Visit) => !!v.stop.bays[v.bay===0 ? 1 : 0]?.passengers.some(p =>
  p.stay && p.stay.phase!=='checkout')
// Keep the previous four spare places as the catalogue grows.
const spareCapacity = 4
// Prepare the models due in the next few seconds. A coach lets five guests
// off within a few seconds: leave room for them and two more small parties.
const leadTime = 12, unseenCars = 4, unseenGuests = 8
// Highest speeds in parkingDrive and visitorWalk. Whoever is further from
// the view than this allows cannot enter it within the lead time.
const drivingSpeed = 11, walkingSpeed = 2
type Appearance = { at:number, visit:Visit, guest?:Passenger }
const soonest = (a:Appearance,b:Appearance) => a.at-b.at

function allowsCoach(lot:Lot,targets:Iterable<Decoration>) {
  const kinds = new Set<string>()
  for (const d of targets) {
    if (!isVisitorSight(d) || !withinTourismRange(lot,d)) continue
    kinds.add((d.index===undefined ? 'decoration:' : 'line:')+d.kind)
    if (kinds.size>=10) return true
  }
  return false
}

// A visiting car owns its lamp uniform. Copy the two shared brick materials
// once per vehicle. The lenses and the road beam already have private materials.
function guestCar(style:number) {
  const beam = parkingBeam()
  const car = trafficCar(style,beam.geometry)
  const lamp = new T.Vector4()
  const copies = new Map<T.Material,T.Material>(), owned = new Set<T.Material>()
  let fading = false
  car.root.traverse(node => {
    if (!(node instanceof T.Mesh)) return
    const source = node.material as T.Material
    if (source instanceof T.MeshStandardMaterial || source instanceof T.MeshPhongMaterial && source.vertexColors) {
      let copy = copies.get(source)
      if (!copy) {
        copy = source.clone()
        copy.onBeforeCompile = source.onBeforeCompile
        illuminate(copy,lamp)
        copies.set(source,copy)
      }
      node.material = copy
    }
    owned.add(node.material)
  })
  return {
    root:car.root, style, lamp, setSkin:car.setSkin,
    update(distance:number,night:number,lot:Lot,opacity:number) {
      car.update(distance,night)
      if (night>0) beam.update(car.root,lot)
      if (opacity===1) return
      if (!fading) {
        fading = true
        car.root.traverse(node => { node.castShadow = false })
      }
      for (const material of owned) {
        // The road decal uses its own alpha, reset by car.update each frame.
        if (material instanceof T.ShaderMaterial) material.uniforms.strength.value *= opacity
        else {
          if (!material.transparent) {
            material.transparent = true
            material.needsUpdate = true
          }
          material.opacity = opacity
        }
      }
    },
    dispose() {
      release(car.root)
      beam.geometry.dispose()
      for (const material of owned) material.dispose()
    }
  }
}

// Materials release their programs with the last visitor, flash or guest
// car. Hold one hidden copy of each, solid and fading, for the next arrival.
function heldPrograms() {
  const root = visitorPrograms()
  root.name = 'visit-programs'
  const solid = guestCar(0), fading = guestCar(0)
  fading.update(0,0,{x:0,z:0,turn:0},.5)
  root.add(solid.root,fading.root)
  root.traverse(node => {
    node.castShadow = false
    node.raycast = () => {}
  })
  root.visible = false
  return root
}

// Each delay skips a conflicting interval, then the traffic timetable
// must be checked again. Give up this attempt rather than claiming a bay
// for more than a traffic cycle just to wait for a clear passage.
const attempts = 8
function bookDrive(book:PassageBook,drive:Drive,ready:number,reserved:Booking[],ignore?:Passenger) {
  let earliest = ready
  for (let i=0;i<attempts && earliest-ready<=period;i++) {
    const start = nextDriveTime(drive,earliest,reserved)
    if (!Number.isFinite(start) || start-ready>period) return
    const leg = {drive,start}
    const delay = book.driveDelay(leg,ignore)
    if (delay===0) return leg
    earliest = start+delay
  }
}

// A station probe is advisory. Only a complete walk, including both door
// fades, crossings and the final return, can reserve the passenger.
function clearPath(book:PassageBook,ignore?:Passenger) {
  return (points:Walk['route']['points']) => book.walkDelay(points,ignore,[],0)===0
}

function bookRoute(book:PassageBook,arrival:number,plan:(start:number)=>Walk['route']|undefined,
  ignore?:Passenger,window=period,preferVisit=false) {
  // Wait in the car or indoors. A later start can change the crossing windows.
  let start = arrival, fallback:Walk|undefined
  for (let i=0;i<attempts && start-arrival<=window;i++) {
    const route = plan(start)
    if (!route) {
      if (!preferVisit) return
      start++
      continue
    }
    const delay = book.walkDelay(route.points,ignore,route.lineVisits,Math.max(0,window-(start-arrival)))
    if (delay>0) {
      start += delay
      continue
    }
    // A failed departure may contain only its two stationary door fades.
    // Wait for a new crossing window instead of treating this as a trip.
    if (route.points.length<=3) {
      start++
      continue
    }
    if (!preferVisit || route.targets.length) return {start,route}
    // The first choice can miss every sight just while a companion
    // clears the door. Retry before accepting a safe short circuit.
    if (fallback) break
    fallback = {start,route}
    start++
  }
  return fallback
}

export class ParkingVisits {
  readonly root = new T.Group()
  readonly flashes:LocalEmitter[] = []
  private speed = 0
  get shadowSpeed() { return this.speed }
  // Past arrivals are still waiting to be booked, one per tick.
  get restoring() { return this.history!==undefined }
  private stops = new Map<string,Stop>()
  private active:Visit[] = []
  // Keep the committed owners available for cleanup even if a malformed
  // visit loses part of its passenger list.
  private parties = new WeakMap<Visit,readonly Passenger[]>()
  private decorations:Decoration[] = []
  private targets = new Map<string,Decoration>()
  private taverns:Decoration[] = []
  private shops:Decoration[] = []
  private doors = new Map<string,number>()
  private lastTick = -Infinity
  private nextCheckout = 0
  private lastDawn = 0
  private sinceDawn = 0
  private clockRate = 1
  private spare = new Map<number,ReturnType<typeof guestCar>>()
  private paths = new Map<string,[Drive,Drive]>()
  private next = 0
  private serial = 0
  private revision = 0
  private readonly initialSession:number
  private session:number
  private estate?:{accountSeed:string,completedRuns:number,runAgeSeconds:number,pending:boolean}
  private history?:History
  private readonly book:PassageBook
  private readonly canVisit = (visit:LineVisit) => this.book.lineAvailable(visit)
  private far = false
  private camera!:T.OrthographicCamera
  private solar?:SunView
  private nextPrepare = 0
  private programs?:T.Group

  constructor(random:()=>number=Math.random,book=new PassageBook()) {
    this.initialSession = this.session = Math.floor(random()*0x100000000)
    this.book = book
  }

  // Build the fixed tables one per step while the map loads. Later calls
  // find them ready, and an unprepared session still builds them on demand.
  *prepareStatic():Generator<void,void,void> {
    prepareParkingTraffic()
    yield
    // The grid of the scheduled cars comes first, then the walkways on it.
    prepareInspectionPaths()
    yield
    prepareInspectionPaths()
    yield
    if (!this.programs) this.root.add(this.programs = heldPrograms())
  }

  seedEstate(accountSeed:string,completedRuns:number,runAgeSeconds=Infinity) {
    if (this.estate?.accountSeed===accountSeed && this.estate.completedRuns===completedRuns) return
    this.estate = {accountSeed,completedRuns,runAgeSeconds,pending:true}
    this.history = undefined
    // Other street users share this book. Only retire our own owners.
    for (const v of this.active) this.retire(v)
    this.active.length = 0
    this.trim()
    this.doors.clear()
    this.flashes.length = 0
    this.speed = this.next = this.nextCheckout = this.serial = 0
    this.session = this.initialSession
    for (const stop of this.stops.values()) {
      stop.due = stop.lastAttempt = stop.attempts = undefined
      stop.next = 0
    }
  }

  private beginHistory(now:number,second:number,rate:number,day?:EstateDay) {
    const estate = this.estate!
    // A run that starts with no lots must not invent visitors when a
    // player later builds one. Preview time keeps the live-only flow.
    estate.pending = false
    if (!day || rate!==1) return
    const seed = estateSeed(estate.accountSeed,estate.completedRuns)
    this.session = (seed^Math.imul(day.cycleIndex,0x9e3779b1)^Math.imul(Math.floor(second),0x85ebca6b))>>>0
    if (!this.stops.size) return
    const sample = {...day,second}
    const lots = Array.from(this.stops.values(),stop => stop.lot)
    const queue = seededArrivals(seed,lots,sample,!!this.taverns.length,
      lot => !!this.stops.get(site(lot))?.allowCoach)
      .filter(a => Number.isFinite(a.age) && a.age>=0 && a.age<=estate.runAgeSeconds)
    if (queue.length) this.history = {at:now,day:sample,queue,index:0,held:new Map()}
  }

  selectionOpacity(lot:Lot) {
    for (const v of this.active) {
      if (v.fade && sameSite(v.stop.lot,lot)) return v.fade.opacity
    }
    return 0
  }

  doorOpen(x:number,z:number) {
    return this.doors.get(x+','+z) ?? 0
  }

  index(lots:readonly Lot[],decorations:Decoration[],selected?:Lot) {
    this.flashes.length = 0
    const stops = new Map<string,Stop>()
    for (const lot of lots) {
      const key = site(lot), old = this.stops.get(key)
      stops.set(key, old && old.lot.turn===lot.turn && old.lot.instanceId===lot.instanceId
        ? old : {lot,next:0,bays:[]})
    }
    if (this.history && (stops.size!==this.stops.size ||
        [...stops].some(([key,stop]) => this.stops.get(key)!==stop))) this.history = undefined
    this.stops = stops
    this.decorations = lots.length ? decorations : []
    if (this.decorations.length!==this.targets.size ||
        this.decorations.some(d => !sameTarget(this.targets.get(site(d)),d))) {
      this.revision++
      this.history = undefined
      this.taverns = this.decorations.filter(d => d.kind==='tavern' || d.kind==='tent')
      this.shops = this.decorations.filter(d => isEnterableDecoration(d.kind))
      for (const stop of stops.values()) {
        stop.taverns = undefined
        stop.allowCoach = undefined
      }
    }
    this.targets.clear()
    for (const d of this.decorations) this.targets.set(site(d),d)
    for (const stop of stops.values()) {
      stop.allowCoach ??= allowsCoach(stop.lot,this.targets.values())
      // Only update live stops. A removed stop keeps its previous visibility
      // through the remaining fade, including when the same site is reused.
      stop.hidden = !!selected && sameSite(stop.lot,selected)
      if (stop.hidden) for (const visit of stop.bays) {
        if (visit?.car) visit.car.root.visible = false
      }
    }
    for (const v of this.active) {
      for (const p of v.passengers) {
        const stay = p.stay
        if (!stay || stay.removed || p.returned) continue
        const live = this.targets.get(site(stay.tavern))
        if (!sameTarget(live,stay.tavern)) {
          stay.removed = stay.interrupted = true
          v.checkoutRetry = stay.retryAt = p.retryAt = undefined
          p.waitingSince = this.lastTick
          this.doors.delete(site(stay.tavern))
        }
      }
      if (v.fade || stops.get(site(v.stop.lot))===v.stop) continue
      // The caller indexes only committed lots. Keep the old stop, even
      // off camera, until the car and all walkers have faded together.
      if (!v.started) this.retire(v)
      else {
        v.fade = {opacity:1,car:!v.stop.hidden}
        for (const p of v.passengers) {
          p.fading = !p.returned && p.stay?.phase!=='inside' &&
            p.walk.start<=this.lastTick && this.lastTick<walkEnd(p.walk)
          if (p.fading && !p.person?.root.visible) p.personOpacity = p.walk.route.sample(this.lastTick-p.walk.start).opacity
        }
      }
    }
    this.active = this.active.filter(v => v.stop.bays[v.bay]===v)
    if (!stops.size) {
      this.paths.clear()
      this.next = 0
    }
    this.trim()
  }

  private hidePassenger(p:Passenger) {
    if (p.person) {
      p.person.root.visible = false
      p.person.flashLight.visible = false
      p.person.flashLight.intensity = 0
      p.person.dispose()
      p.person = undefined
    }
    p.waitingSince = undefined
    this.book.remove(p)
  }

  private retire(v:Visit) {
    this.book.remove(v)
    if (v.stop.bays[v.bay]===v) v.stop.bays[v.bay] = undefined
    for (const p of this.parties.get(v) ?? v.passengers) this.hidePassenger(p)
    this.parties.delete(v)
    if (v.car) {
      v.car.root.removeFromParent()
      // A faded car's materials and shadow flags are no longer reusable.
      if (v.fade) v.car.dispose()
      else this.keepSpare(v.car)
    }
  }

  private keepSpare(car:ReturnType<typeof guestCar>) {
    if (this.spare.has(car.style)) {
      car.dispose()
      return
    }
    if (this.spare.size>=spareCapacity) {
      const oldest = this.spare.values().next().value!
      this.spare.delete(oldest.style)
      oldest.dispose()
    }
    this.spare.set(car.style,car)
  }

  private assignCar(v:Visit) {
    const car = this.spare.get(v.style) ?? guestCar(v.style)
    this.spare.delete(v.style)
    car.setSkin(v.seed)
    const {x,z,turn} = v.stop.lot
    parkingLamp(x,z,turn,car.lamp)
    detailLevel(car.root,this.far)
    return v.car = car
  }

  // The next moment within the lead time at which show() needs the car.
  private carDue(v:Visit,now:number) {
    const until = Math.min(now+leadTime,v.exit.start+v.exit.drive.duration)
    for (let t=Math.max(now,v.entry.start);t<until;t++) {
      const {drive,start} = t>=v.exit.start ? v.exit : v.entry
      const pose = drive.sample(t-start)
      if (inTrafficView(this.camera,pose,8,this.solar)) return t
      if (!inTrafficView(this.camera,pose,8+drivingSpeed*(until-t),this.solar)) break
    }
    return Infinity
  }

  private guestDue(p:Passenger,now:number) {
    const {stay,walk,visit} = p
    if (stay?.phase==='inside') {
      // The walk out is booked at checkout, often for that same moment.
      const wait = ((stay.checkoutDawn-this.lastDawn)*86400+stay.checkoutOffset-this.sinceDawn)/this.clockRate
      const at = stay.departing ? Math.max(now,visit.checkoutRetry ?? now) : now+Math.max(0,wait)
      return at<now+leadTime && inTrafficView(this.camera,stay.tavern,5,this.solar) ? at : Infinity
    }
    const until = Math.min(now+leadTime,walkEnd(walk))
    for (let t=Math.max(now,walk.start);t<until;t++) {
      const pose = walk.route.sample(t-walk.start)
      if (!inTrafficView(this.camera,pose,5+walkingSpeed*(until-t),this.solar)) break
      if (pose.opacity>0 && inTrafficView(this.camera,pose,5,this.solar)) return t
    }
    return Infinity
  }

  // Build at most one car or guest about to enter the last view. The visit
  // owns the model, detached until show() first needs it, so every way a
  // visit ends also releases it. A model that comes too late is built there.
  prepareNext() {
    const now = this.lastTick
    if (!this.active.length || now<this.nextPrepare) return false
    const cars:Appearance[] = [], guests:Appearance[] = []
    for (const visit of this.active) {
      if (visit.fade) continue
      if (!visit.car?.root.parent) {
        cars.push({at:visit.stop.hidden ? Infinity : this.carDue(visit,now),visit})
      }
      for (const guest of visit.passengers) {
        if (guest.returned || guest.person?.root.parent) continue
        guests.push({at:this.guestDue(guest,now),visit,guest})
      }
    }
    const next = [...this.dueFirst(cars,unseenCars),...this.dueFirst(guests,unseenGuests)].sort(soonest)
    for (const {visit,guest} of next) {
      if (guest) {
        if (guest.person) continue
        guest.person = visitorModel(guest.seed)
        // index() reads this as whether the guest has been on display.
        guest.person.root.visible = false
        return true
      }
      if (visit.car) continue
      const pooled = this.spare.has(visit.style)
      this.assignCar(visit)
      if (!pooled) return true
    }
    this.nextPrepare = now+1
    return false
  }

  // Keep the nearest few. Rerouting or moving the view can postpone others
  // indefinitely: give up their models, if they already have one.
  private dueFirst(list:Appearance[],limit:number) {
    const due = list.filter(a => a.at<Infinity).sort(soonest).slice(0,limit)
    for (const a of list) {
      const {visit,guest} = a
      if (!(guest ? guest.person : visit.car) || due.includes(a)) continue
      if (guest) {
        guest.person!.dispose()
        guest.person = undefined
      } else {
        this.keepSpare(visit.car!)
        visit.car = undefined
      }
    }
    return due
  }

  private trim() {
    if (this.active.length) return
    this.root.visible = false
    for (const car of this.spare.values()) car.dispose()
    this.spare.clear()
  }

  private routes(lot:Lot,bay:Bay) {
    const key = site(lot)+','+lot.turn+','+bay
    let pair = this.paths.get(key)
    if (!pair) {
      pair = [parkingDrive(lot,bay,false),parkingDrive(lot,bay,true)]
      // Keep recent route calculations across successive visits. Large
      // estates need no geometry or traffic tables per unoccupied bay.
      if (this.paths.size>=routeCacheLimit) this.paths.delete(this.paths.keys().next().value!)
      this.paths.set(key,pair)
    }
    return pair
  }

  private bookWalk(p:Passenger,now:number) {
    const {visit:v,seed,returnAt} = p
    const avoid = new Set(v.passengers.flatMap(q => q===p ? [] : q.walk.route.targets.map(site)))
    const nearby = this.nearby(v.stop.lot)
    const plan = {returnAt,avoid,canWalk:clearPath(this.book,p)}
    return bookRoute(this.book,p.walk.start,start => visitorWalk(v.stop.lot,v.bay,nearby,seed,start,
      this.canVisit,p.stroll,false,plan),p,now>p.walk.start ? 0 : 3,nearby.length>0)
  }

  private nearby(lot:Lot) {
    const sights = this.decorations.filter(d => isVisitorSight(d) && withinTourismRange(lot,d))
    const nearbyShops = this.shops.filter(shop => withinTourismRange(lot,shop))
    return nearbyShops.length ? [...sights,...nearbyShops] : sights
  }

  private bookParty(v:Visit,count:number,arrival:number,strolls:Lot[],order:'normal'|'detour'|'last',
    crossFirst=0,across?:Lot[]) {
    const {stop,bay,passengers} = v
    const avoid = new Set<string>(), used = new Set<Lot>()
    const nearby = this.nearby(stop.lot)
    const canWalk = clearPath(this.book)
    const gap = spacing(v.seed)+(order==='normal' ? 0 : order==='detour' ? 6 : 12)
    if (crossFirst && (!across || across.length<crossFirst)) return
    for (let j=0;j<count;j++) {
      const seed = (v.seed+Math.imul(j,0x85ebca6b))>>>0
      // Stagger the latest possible returns, not the actual boarding
      // order. A passenger who runs out of sights can return at once.
      const door = passengers[j-1]?.walk.route.points[1]
      const ready = door?.at ?? arrival
      const returnAt = v.returnAt-j*gap
      const plan = {returnAt,avoid:new Set(avoid),canWalk}
      const crossing = j<crossFirst
      const first = crossing ? 0 : Math.floor((j-crossFirst)*strolls.length/(count-crossFirst))
      const stride = Math.max(1,Math.floor((strolls.length-first)/attempts))
      let walk:Walk|undefined, stroll:Lot|undefined
      const window = crossFirst ? Math.min(crossing ? 12 : 6,arrival+24-ready) : order==='normal' ? 3 : 6
      // Clear the last passenger's doorway before probing individual
      // stations, so one occupied point cannot veto every possible stop.
      const delay = door && nearby.length ? this.book.walkDelay([door],undefined,[],window) : 0
      if (delay>window) return
      const local = Math.min(attempts,Math.ceil((strolls.length-first)/stride))
      const wrap = j>=3 && first ? Math.min(4,first) : 0
      const limit = !crossFirst && order==='last' && count===5 ? 4 : 0
      const choices = crossing ? across!.length : Math.max(1,local+wrap+limit)
      for (let i=0;!walk && i<choices;i++) {
        // Later passengers can run out of near turns. Sample the unused
        // part of the block before considering a timed road crossing.
        let turn:Lot|undefined
        if (crossing) turn = across![across!.length-1-i]
        else if (i<local) turn = strolls[first+i*stride]
        else if (i<local+wrap) turn = strolls[Math.floor((i-local)*first/wrap)]
        else if (limit) {
          across ??= strollStops(stop.lot,bay,true)
          // Sample separate distance bands rather than adjacent faces of
          // one distant plot. Start nearer for the last passengers.
          const bands = Math.min(limit,across.length)
          const offset = i-local-wrap
          if (offset>=bands) break
          const band = (Math.floor(j*bands/count)+offset)%bands
          turn = across[Math.floor(band*across.length/bands)]
        }
        if (!turn && i>0) break
        if (turn && used.has(turn)) continue
        const draw = (seed^Math.imul(i,0x6d2b79f5))>>>0
        walk = bookRoute(this.book,ready+delay,start => visitorWalk(stop.lot,bay,nearby,draw,start,
          this.canVisit,turn,order==='detour',plan),undefined,window-delay,nearby.length>0)
        if (walk && turn) {
          used.add(turn)
          stroll = turn
        }
      }
      if (!walk) return
      const p:Passenger = {visit:v,seed,stroll,walk,returnAt,revision:this.revision,personOpacity:0}
      for (const target of walk.route.targets) avoid.add(site(target))
      passengers.push(p)
      this.bookPassenger(p)
    }
    const lastOff = passengers[count-1].walk.route.points[1].at
    if (passengers.some(p => walkEnd(p.walk)<=lastOff)) return
    return Math.max(...passengers.map(p => walkEnd(p.walk)))
  }

  private bookPassenger(p:Passenger,walk=p.walk) {
    const {points,lineVisits} = walk.route
    this.book.set(p,points,[],lineVisits)
  }

  private dispatch(now:number,closesAt:number,capacity:number,checkIn?:CheckIn) {
    this.next = now+1
    if (checkIn && !this.taverns.length) return
    const blocked = new Set<string>(), nearby = new Set<Stop>()
    // A full neighbourhood must not consume the next free dispatch slot.
    // Count the beds once, before computing any driving or walking paths.
    const occupied = checkIn && this.occupancy(now)
    if (occupied) for (const [key,stop] of this.stops) {
      if (!this.lodging(stop).some(t => this.freeBeds(t,occupied)>0)) blocked.add(key)
    }
    if (blocked.size===this.stops.size) return
    let coaches = 0
    for (const v of this.active) {
      if (v.fade) blocked.add(site(v.stop.lot))
      if (v.style>=carCount) coaches++
      const age = this.waiting(v,now)
      if (age<6 || v.fade) continue
      // Throttle only arrivals near an older return request. Even a
      // permanently obstructed exit cannot close the rest of the estate.
      const interval = Math.min(30,6+Math.floor(age/6))
      for (const stop of this.stops.values()) {
        if (!withinTourismRange(v.stop.lot,stop.lot)) continue
        nearby.add(stop)
        if (stop.lastAttempt!==undefined && now-stop.lastAttempt<interval) blocked.add(site(stop.lot))
      }
    }
    // Admit a due distant car first. When no such bay is available the
    // congested neighbourhood can still use a throttled local slot.
    let stop = nextStop(this.stops.values(),now,this.session,blocked)
    if (!stop) return
    if (nearby.has(stop)) {
      const distant = [...this.stops.values()].filter(other => !nearby.has(other))
      stop = nextStop(distant,now,this.session,blocked) ?? stop
    }
    stop.lastAttempt = now
    const bay = stop.bays[stop.next] ? (stop.next===0 ? 1 : 0) : stop.next
    stop.next = bay===0 ? 1 : 0
    const seed = (this.session+Math.imul(++this.serial,0x9e3779b1))>>>0
    const style = parkingStyle(seed,coaches,!checkIn && stop.allowCoach ? capacity : 0)
    const direct = checkIn && occupied && this.directStay(stop,seed,checkIn,occupied)
    if (!checkIn || direct) this.reserveArrival(now,closesAt,stop,bay,seed,style,undefined,direct)
    reschedule(stop,now,seed,!!stop.bays[bay])
  }

  // Book a past arrival with the normal timetable. The first tick anchors
  // both clocks: spreading work over frames never moves the departure.
  private restoreNext(now:number,visits:number,active:number,capacity:number) {
    const history = this.history!
    const {day,at,queue} = history
    if (visits>=capacity || active>=activeCapacity || now<at) {
      this.history = undefined
      return
    }
    // Skipped candidates make no reservations. Reuse the opening snapshot
    // until this frame attempts its one real booking.
    let occupied:Map<string,number>|undefined
    while (history.index<queue.length) {
      const candidate = queue[history.index++]
      const {lot,bay,seed,age,stayDawn,coach} = candidate
      const stop = this.stops.get(site(lot))
      if (!stop || stop.lot!==lot || stop.bays[bay]) continue
      if (stayDawn!==undefined && stayDawn<(history.held.get(stop) ?? -Infinity)) continue
      const departure = at-age
      const civil = day.second-age
      const second = civil-Math.floor(civil/86400)*86400
      const {mode,remaining} = parkingWindow({second,sunrise:day.sunrise,sunset:day.sunset})
      if (mode==='closed') continue
      // Evening lodging candidates still need a complete tour. Only the
      // departure window decides whether the car can reserve beds up front.
      if (stayDawn!==undefined && (coach || !this.lodging(stop).length)) continue
      let direct:DirectStay|undefined
      if (mode==='stay') {
        if (stayDawn===undefined) continue
        const daybreak = at-day.second+day.sunrise+dawnOffset+(stayDawn+1-day.cycleIndex)*86400
        occupied ??= this.occupancy(at)
        direct = this.directStay(stop,seed,{dawn:stayDawn,daybreak},occupied)
        if (!direct) continue
      } else if (stayDawn!==undefined && age>2*period+tourSeconds(seed)) {
        // Without beds for its whole party an evening car leaves after its
        // tour. Skip planning a trip that must be over by now, even after
        // the longest wait before each drive. Both drives take less than an
        // hour: only recent departures need the routes.
        occupied ??= this.occupancy(at)
        const count = carPassengers(seed), driving = age-2*period-tourSeconds(seed)
        if (!this.lodging(stop).some(t => this.freeBeds(t,occupied!)>=count) &&
            (driving>3600 || driving>this.routes(stop.lot,bay).reduce((sum,drive) => sum+drive.duration,0))) continue
      }
      if (coach) {
        let coaches = 0
        for (const v of this.active) if (v.style>=carCount) coaches++
        if (parkingStyle(seed,coaches,capacity)<carCount) continue
      }
      const style = coach ? carCount+seed%4 : seed%carCount
      const booked = this.reserveArrival(departure,departure+remaining,stop,bay,seed,style,{
        latest:at,
        accept:v => this.restoreParty(v,now,history,stayDawn)
      },direct)
      if (booked && (stop.lastAttempt===undefined || booked.entry.start>stop.lastAttempt)) {
        stop.lastAttempt = booked.entry.start
        stop.next = bay===0 ? 1 : 0
        reschedule(stop,booked.entry.start,seed,true)
      }
      break
    }
    if (history.index===queue.length) this.history = undefined
  }

  private restoreParty(v:Visit,now:number,history:History,stayDawn?:number) {
    const {at,day} = history
    const arrival = v.entry.start+v.entry.drive.duration
    v.started = true
    v.arrived = now>=arrival
    if (!v.arrived) return true
    const booked = v.passengers[0].stay
    const morning = at-day.second+day.sunrise+dawnOffset
    if (stayDawn!==undefined) {
      const daybreak = morning+(stayDawn+1-day.cycleIndex)*86400
      if (arrival>=daybreak) return false
      if (!booked) {
        // An evening car tours first. Until then, or without a room, restore
        // its original trip below and leave any further search to the ticks.
        const ready = Math.max(arrival,lodgingFrom(v))
        if (now>=ready && ready<daybreak) this.seekRoom(v,ready,stayDawn,daybreak)
      }
    }
    if (v.passengers[0].stay) {
      const {checkoutDawn,checkoutOffset} = v.passengers[0].stay
      if (now>=morning+(checkoutDawn-day.cycleIndex)*86400+checkoutOffset) {
        // This stay is over, but it did hold the bay. Remember that and let
        // reserveArrival release the car, the walks and the beds again.
        history.held.set(v.stop,checkoutDawn)
        return false
      }
      if (booked) this.book.set(v,[],[v.entry,v.exit])
      for (const p of v.passengers) if (now>=walkEnd(p.walk)) this.indoors(p,p.stay!)
      v.ordinary = v.passengers.some(p => p.stay!.phase==='approach')
    } else {
      if (now>=v.exit.start+v.exit.drive.duration) return false
      for (const p of v.passengers) if (now>=walkEnd(p.walk)) {
        this.hidePassenger(p)
        p.returned = true
      }
    }
    return true
  }

  private reserveArrival(now:number,closesAt:number,stop:Stop,bay:Bay,seed:number,style:number,
    past?:{latest:number,accept:(visit:Visit)=>boolean},direct?:DirectStay) {
    const count = direct?.count ?? (style>=carCount ? 5 : carPassengers(seed))
    const reserved = this.reserved()
    const [inbound,outbound] = this.routes(stop.lot,bay)
    let strolls:Lot[]|undefined
    let earliest = now
    for (let i=0;i<attempts && earliest-now<=period;i++) {
      const entry = bookDrive(this.book,inbound,earliest,reserved)
      if (!entry || entry.start-now>period || entry.start>=closesAt || past && entry.start>past.latest) return
      if (!direct && count>1) strolls ??= strollStops(stop.lot,bay)
      const arrival = entry.start+entry.drive.duration
      const parkedDistance = entry.drive.sample(entry.drive.duration).distance
      const returnAt = direct ? arrival : arrival+(style>=carCount ? 3600 : tourSeconds(seed))
      const v:Visit = {stop,bay,seed,style,entry,exit:{drive:outbound,start:Infinity},parkedDistance,returnAt,
        passengers:[],started:false,arrived:false,ordinary:true,returning:false}
      try {
        const exit = direct ? v.exit : this.bookTour(v,count,arrival,strolls ?? [],reserved)
        if (!exit) return
        // An earlier pedestrian can still cross the unoccupied bay.
        const delay = this.book.parkedDelay(entry,exit)
        if (delay!==0) {
          earliest = entry.start+delay
          continue
        }
        if (direct) {
          // Hold the bay indefinitely. Only checkout can schedule an exit.
          const {rooms,dawn,daybreak} = direct
          if (!rooms.some(t => this.bookRooms(v,t,arrival,dawn,daybreak,count))) return
        } else {
          v.exit = exit
          this.book.set(v,[],[entry,exit])
        }
        if (past && !past.accept(v)) return
        stop.bays[bay] = v
        this.parties.set(v,v.passengers.slice())
        this.active.push(v)
        return v
      } finally {
        if (stop.bays[bay]!==v) {
          this.book.remove(v)
          for (const p of v.passengers) this.book.remove(p)
        }
      }
    }
  }

  private bookTour(v:Visit,count:number,arrival:number,turns:Lot[],reserved:Booking[]) {
    const {stop,bay} = v
    let ready = this.bookParty(v,count,arrival,turns,'normal')
    if (ready===undefined && count>1) {
      // The first tour may occupy the only way out of the bay.
      // Roll the entire group back before changing the order.
      const strip = count===5 && turns.length && turns.every(turn => turn.z===stop.lot.z)
      let across:Lot[]|undefined
      // On a single row a local promenade can cut off the only way
      // to the crossing. Let the longer walks clear the verge first,
      // then divide the entire local row among the last passengers.
      for (const [order,crossFirst] of [['detour',0],['last',0],['last',3],['last',2]] as const) {
        if (crossFirst && !strip) break
        if (strip && order==='last') across ??= strollStops(stop.lot,bay,true)
        for (const p of v.passengers) this.book.remove(p)
        v.passengers.length = 0
        ready = this.bookParty(v,count,arrival,turns,order,crossFirst,across)
        if (ready!==undefined) break
      }
    }
    if (ready!==undefined) return bookDrive(this.book,v.exit.drive,ready,reserved)
  }

  private replaceWalk(p:Passenger,plan:()=>Walk|undefined) {
    const v = p.visit
    const parked = {drive:v.exit.drive,start:Infinity}
    // Replan against the stationary car, never its superseded departure.
    // Only the passenger being rerouted may ignore their own old walk.
    const original = v.exit
    if (Number.isFinite(original.start)) this.book.set(v,[],[v.entry,parked])
    try {
      const walk = plan()
      if (!walk) return false
      if (walk.start!==p.walk.start && p.stay?.phase!=='inside') {
        // A passenger still waiting to get off must not swap places with
        // the next person when a sight or a room changes.
        const next = v.passengers[v.passengers.indexOf(p)+1]
        if (next && walk.start>=next.walk.start) return false
      }
      if (!p.stay && !v.passengers.some(q => q.stay)) {
        const last = v.passengers[v.passengers.length-1]
        const lastOff = (last===p ? walk : last.walk).route.points[1].at
        if (walkEnd(walk)<=lastOff || v.passengers.some(q => q!==p && walkEnd(q.walk)<=lastOff)) return false
      }
      let ready = walkEnd(walk)
      for (const other of v.passengers) {
        if (other===p || other.returned) continue
        if (other.stay && other.stay.phase!=='checkout') {
          ready = Infinity
          break
        }
        ready = Math.max(ready,walkEnd(other.walk))
      }
      let exit:Booking = parked
      if (Number.isFinite(ready)) {
        const departure = bookDrive(this.book,original.drive,ready,this.reserved(v),p)
        if (departure) exit = departure
        else if (Number.isFinite(original.start) && ready<=original.start) exit = original
        // If no drive fits yet, keep the bay reserved until the last
        // passenger boards and retry the drive separately.
      }
      if (exit.start>original.start && this.book.parkedDelay(v.entry,exit,p)!==0) return false
      p.walk = walk
      this.bookPassenger(p)
      v.exit = exit
      return true
    } finally {
      if (Number.isFinite(original.start) || original!==v.exit) this.book.set(v,[],[v.entry,v.exit])
    }
  }

  private reviewWalk(p:Passenger,now:number,forceHome=false) {
    const changed = p.revision!==this.revision
    if (!changed && (p.retryAt===undefined || now<p.retryAt)) return
    p.revision = this.revision
    p.retryAt = undefined
    const {route,start} = p.walk
    const urgent = forceHome || p.returnAt-now<=spacing(p.visit.seed) || waitAge(now,p.waitingSince)>=6
    const atCar = now<=start || !p.visit.arrived && now<=route.points[1].at
    if (!urgent && !p.stay && atCar && this.replaceWalk(p,() => this.bookWalk(p,now))) return
    if (!forceHome && !route.needsReplan(now,this.targets)) {
      // A new sight can interrupt an empty-neighbourhood stroll once per
      // edit. Keep the booked circuit if the optional detour cannot fit.
      const stay = p.stay
      const touring = !stay || stay.phase==='checkout' && !stay.removed && !stay.interrupted && !stay.displaced
      if (changed && !urgent && !atCar && touring && !p.homeOnly && !p.returned && !route.targets.length) {
        const next = route.replan(now,this.targets,false,this.canVisit,clearPath(this.book,p))
        if (next?.targets.length) this.replaceWalk(p,() => this.checkedWalk(p,start,next))
      }
      p.waitingSince = undefined
      return
    }
    // Retain every travelled segment including the current crossing.
    // An older request goes straight home without adding another sight.
    for (const homeOnly of urgent ? [true] : [false,true]) {
      const next = route.replan(now,this.targets,homeOnly,this.canVisit,clearPath(this.book,p))
      if (next && this.replaceWalk(p,() => this.checkedWalk(p,start,next))) {
        p.homeOnly = homeOnly
        p.waitingSince = undefined
        return
      }
    }
    route.cancelMissingLooks(now,this.targets)
    p.waitingSince ??= now
    p.retryAt = now+1
  }

  private checkedWalk(p:Passenger,start:number,route:Walk['route']|undefined) {
    if (route && this.book.walkDelay(route.points,p,route.lineVisits,0)===0) return {start,route}
  }

  private lodging(stop:Stop) {
    const distance = (t:Decoration) => (stop.lot.x-t.x)**2+(stop.lot.z-t.z)**2
    return stop.taverns ??= this.taverns.filter(t => withinTourismRange(stop.lot,t))
      .sort((a,b) => distance(a)-distance(b))
  }

  private occupancy(now:number) {
    const guests = new Map<string,number>()
    for (const v of this.active) for (const p of v.passengers) {
      const stay = p.stay
      if (v.fade || !stay || stay.removed || stay.phase==='checkout' && now>=p.walk.start) continue
      const key = site(stay.tavern)
      guests.set(key,(guests.get(key) ?? 0)+1)
    }
    return guests
  }

  private freeBeds(tavern:Decoration,occupied:Map<string,number>) {
    const guests = occupied.get(site(tavern)) ?? 0
    // One car claims a whole tent from the first reservation until the
    // last companion starts checkout. Taverns share their four beds.
    return tavern.kind==='tent' ? (guests ? 0 : 2) : tavernCapacity-guests
  }

  private directStay(stop:Stop,seed:number,checkIn:CheckIn,occupied:Map<string,number>):DirectStay|undefined {
    const nearby = this.lodging(stop)
    const count = carPassengers(seed)===2 && nearby.some(t => this.freeBeds(t,occupied)>=2) ? 2 : 1
    const available = nearby.filter(t => this.freeBeds(t,occupied)>=count)
    if (!available.length) return
    // Limit path searches per attempt. If a whole group of entrances was
    // blocked, start the next attempt at the following group.
    const first = ((stop.attempts ?? 0)%Math.ceil(available.length/attempts))*attempts
    const rooms = available.slice(first,first+attempts)
    return {...checkIn,count,rooms}
  }

  private seekRoom(v:Visit,now:number,dawn:number,daybreak:number) {
    // Coaches never book a room, including when night falls during a walk.
    if (v.style>=carCount || !this.taverns.length || now<(v.nextInquiry ?? 0)) return
    // Darkness never cuts a tour short, and half of the cars just drive home.
    if (!staysOvernight(v.seed) || now<lodgingFrom(v)) return
    const {stop,passengers} = v
    // Also check the timestamps: after a time jump a walk may have
    // ended before the passenger's returned flag has been updated.
    for (const p of passengers) if (p.stay || p.returned || p.homeOnly || now>=walkEnd(p.walk)) return
    const nearby = this.lodging(stop)
    // The walk back can be short. Without a room it simply continues.
    v.nextInquiry = now+2
    const first = v.nextTavern ?? 0
    v.nextTavern = undefined
    if (!nearby.length) return
    const occupied = this.occupancy(now)
    let tried = 0
    for (let i=0;i<nearby.length;i++) {
      const index = (first+i)%nearby.length
      const tavern = nearby[index]
      if (this.freeBeds(tavern,occupied)<passengers.length) continue
      if (tried++>=attempts) {
        v.nextTavern = index
        break
      }
      if (this.bookRooms(v,tavern,now,dawn,daybreak)) return
    }
  }

  private bookRooms(v:Visit,tavern:Decoration,now:number,dawn:number,daybreak:number,directCount=0) {
    const {stop,bay,passengers} = v
    const parked = {drive:v.exit.drive,start:Infinity}
    const walks:Walk[] = []
    // Replace only this car's plans. Each new walk includes any already
    // travelled prefix and must clear the previous guest's new approach.
    for (const p of passengers) this.book.remove(p)
    try {
      // A direct car already checked the open-ended bay in reserveArrival.
      if (!directCount && this.book.parkedDelay(v.entry,parked)!==0) return false
      this.book.set(v,[],[v.entry,parked],[],directCount>0)
      let ready = now
      const count = directCount || passengers.length
      for (let i=0;i<count;i++) {
        let p = passengers[i]
        const next = !p || now<=p.walk.start
          ? bookRoute(this.book,Math.max(ready,p?.walk.start ?? now),start => walkToTavern(stop.lot,bay,tavern,start))
          : this.checkedWalk(p,p.walk.start,p.walk.route.toTavern(now,tavern))
        if (!next || (next.route.doorStartsAt ?? Infinity)>daybreak) return false
        if (!p) {
          const seed = (v.seed+Math.imul(i,0x85ebca6b))>>>0
          p = {visit:v,seed,walk:next,returnAt:walkEnd(next),revision:this.revision,personOpacity:0}
          passengers.push(p)
        }
        walks.push(next)
        this.bookPassenger(p,next)
        ready = next.route.points[1].at
      }
      // Commit the beds, one draw for this car and the open-ended bay
      // reservation together only after everyone can reach the door.
      const plan = stayPlan(v.seed,dawn)
      for (const [i,p] of passengers.entries()) {
        p.retryAt = p.waitingSince = undefined
        p.walk = walks[i]
        p.stay = {tavern,phase:'approach',...plan}
      }
      if (directCount) v.returnAt = Math.max(...walks.map(walkEnd))
      v.exit = parked
      return true
    } finally {
      if (v.exit!==parked && directCount) {
        for (const p of passengers) this.book.remove(p)
        passengers.length = 0
        this.book.remove(v)
      } else if (v.exit!==parked) {
        for (const p of passengers) this.bookPassenger(p)
        this.book.set(v,[],[v.entry,v.exit])
      }
    }
  }

  private reviewCheckIn(v:Visit,now:number,dark:boolean,dawn:number) {
    // Once the doors start opening a guest can finish entering. If
    // anyone is still on the way at dawn, nobody stays another night.
    // Mark the whole car before processing a companion already inside.
    for (const p of v.passengers) {
      const stay = p.stay
      if (stay?.phase!=='approach' || now>=(p.walk.route.doorStartsAt ?? Infinity)) continue
      if (dark && dawn<=stay.checkoutDawn-stay.nights) continue
      for (const other of v.passengers) if (other.stay) other.stay.interrupted = true
      return
    }
  }

  private indoors(p:Passenger,stay:Stay) {
    stay.phase = 'inside'
    stay.retryAt = undefined
    const v = p.visit
    if (Number.isFinite(v.exit.start)) {
      v.exit = {drive:v.exit.drive,start:Infinity}
      this.book.set(v,[],[v.entry,v.exit])
    }
    this.hidePassenger(p)
  }

  private reviewStay(p:Passenger,stay:Stay,now:number,dawn:number,sinceDawn:number) {
    const {start,route} = p.walk
    const inDoor = stay.removed && (route.doorOpen?.(now-start) ?? 0)>0
    if (stay.phase==='checkout') {
      const leavingTent = stay.removed && stay.tentExitAt!==undefined && now<stay.tentExitAt
      // Before reaching the public path a displaced guest can no longer
      // use the old doorway. A guest already outside must keep the prefix.
      if (!inDoor && !leavingTent && !(stay.removed && !stay.displaced && now<=start)) {
        if (now<walkEnd(p.walk)) {
          const interruptedTour = !!stay.removed && !p.homeOnly
          if (stay.removed && !interruptedTour) p.waitingSince = undefined
          this.reviewWalk(p,now,interruptedTour)
        }
        return
      }
      this.indoors(p,stay)
    }
    const due = dawn>stay.checkoutDawn || dawn===stay.checkoutDawn && sinceDawn>=stay.checkoutOffset
    if (stay.removed || due || stay.interrupted) stay.departing = true
    if (stay.phase==='approach') {
      if (stay.departing && (now<start || now===start && !p.visit.arrived)) {
        // The guest is still aboard. Cancel only their unused room and walk.
        this.hidePassenger(p)
        p.stay = undefined
        p.returned = true
        return
      }
      const entering = now>=(route.doorStartsAt ?? Infinity)
      if (now>=walkEnd(p.walk) || stay.removed && entering) this.indoors(p,stay)
      else if (!stay.departing || entering) return
    }
    if (!stay.departing || now<(stay.retryAt ?? 0)) return
    if (stay.phase==='approach') {
      // Daybreak or an edit interrupted the walk. Respect the old path
      // through a crossing until a complete safe return can replace it.
      stay.retryAt = now+1
      p.waitingSince ??= now
      if (this.replaceWalk(p,() => this.checkedWalk(p,start,
        route.replan(now,this.targets,true,this.canVisit,clearPath(this.book,p))))) {
        p.stay = undefined
        p.homeOnly = true
        p.waitingSince = undefined
        p.revision = this.revision
      }
      return
    }
    p.waitingSince = undefined
    p.visit.checkoutSince ??= now
  }

  private reserved(ignore?:Visit) {
    const bookings:Booking[] = []
    for (const v of this.active) if (v!==ignore) bookings.push(v.entry,v.exit)
    return bookings
  }

  private bookCheckout(v:Visit,now:number,tour:boolean) {
    const guests = v.passengers.filter(p => !p.returned && p.stay?.phase==='inside')
    if (!guests.length || tour && guests.some(p => p.stay!.interrupted)) return false
    const walks:Walk[] = []
    const gap = spacing(v.seed)
    const duration = tourSeconds(v.seed^0x6d2b79f5)
    const lodging = guests[0].stay!.tavern
    const targets = tour ? this.decorations.filter(d =>
      isVisitorSight(d) && (withinTourismRange(v.stop.lot,d) || withinTourismRange(lodging,d)) ||
      isEnterableDecoration(d.kind) && withinTourismRange(v.stop.lot,d)) : []
    // A blocked threshold is common to every route. Check it before
    // probing alternate strolls, unless the original entrance is gone.
    if (!guests[0].stay!.removed) {
      const door = guests[0].walk.route.points.at(-1)!
      if (this.book.walkDelay([{...door,at:now}],guests[0],[],period)>period) return false
    }
    let committed = false
    try {
      const rounds = tour && guests.length>1 ? 2 : 1
      for (let round=0;round<rounds;round++) {
        const avoid = new Set<string>()
        let ready = now
        for (const [i,p] of guests.entries()) {
          const stay = p.stay!
          const door = walks[i-1]?.route.points[0]
          const delay = door ? this.book.walkDelay([{...door,at:ready}],p,[],period) : 0
          if (delay>period) break
          // Moving the departure alone cannot separate two guests using
          // the same turn for the whole morning. Try another circuit first.
          const canWalk = clearPath(this.book,p)
          const choices = tour ? attempts/rounds : 1
          let walk:Walk|undefined
          for (let choice=0;choice<choices && !walk;choice++) {
            const seed = (p.seed^Math.imul(round*choices+choice,0x6d2b79f5))>>>0
            walk = bookRoute(this.book,ready+delay,at => {
              const returnAt = (walks[0]?.start ?? at)+duration-i*gap
              const plan = {returnAt,avoid:new Set(avoid),canWalk}
              const outing = tour ? {targets,seed,canVisit:this.canVisit,plan} : undefined
              return returnFromTavern(v.stop.lot,v.bay,stay.tavern,at,stay.removed,outing)
            },p,period-delay,targets.length>0)
            // A delay past the group's budget needs a different route,
            // not a nominal outing that only starts after the car is due.
            if (walk && tour && walkEnd(walk)>(walks[0]?.start ?? walk.start)+duration-i*gap+1e-6) walk = undefined
          }
          if (!walk) break
          for (const target of walk.route.targets) avoid.add(site(target))
          this.bookPassenger(p,walk)
          walks.push(walk)
          ready = Math.max(walk.route.points[1].at,walk.start+1)
        }
        if (walks.length===guests.length) break
        // The first walk can occupy the only available route. Roll it
        // back and change both draws before falling back to a direct return.
        for (let i=0;i<walks.length;i++) this.book.remove(guests[i])
        walks.length = 0
      }
      if (walks.length!==guests.length) return false
      const returnAt = walks[0].start+duration
      for (const [i,p] of guests.entries()) {
        const stay = p.stay!
        p.walk = walks[i]
        p.returnAt = tour ? returnAt-i*gap : walkEnd(p.walk)
        p.homeOnly = !tour
        stay.phase = 'checkout'
        stay.displaced = stay.removed
        stay.tentExitAt = !stay.removed && stay.tavern.kind==='tent' ? p.walk.route.points[2].at : undefined
        p.revision = this.revision
        p.retryAt = p.waitingSince = undefined
      }
      v.returnAt = tour ? returnAt : Math.max(...walks.map(walkEnd))
      v.returning = true
      v.checkoutSince = v.checkoutRetry = undefined
      this.reserveExit(v,now)
      committed = true
      return true
    } finally {
      if (!committed) for (const p of guests) this.book.remove(p)
    }
  }

  private reserveExit(v:Visit,now:number) {
    let ready = now
    for (const p of v.passengers) {
      if (p.returned) continue
      if (p.stay && p.stay.phase!=='checkout') return
      ready = Math.max(ready,walkEnd(p.walk))
    }
    const departure = bookDrive(this.book,v.exit.drive,ready,this.reserved(v))
    if (departure) {
      v.exit = departure
      v.exitSince = v.exitRetry = undefined
      this.book.set(v,[],[v.entry,departure])
    } else {
      v.exitSince ??= now
      v.exitRetry = now+retryDelay(now-v.exitSince)
    }
  }

  private checkout(now:number,returns:number,active:number) {
    if (now<this.nextCheckout) return active
    let next:Visit|undefined, priority = -Infinity
    for (const v of this.active) {
      if (v.fade || v.checkoutSince===undefined || now<(v.checkoutRetry ?? 0)) continue
      // A displaced guest may have a companion already outside. Joining
      // that companion needs no second shared slot for this car.
      if (!v.returning && returns>=returnCapacity) continue
      if (!v.ordinary && !v.returning && active>=activeCapacity) continue
      // An older queue promotes its retries. Reset the time since the
      // last attempt so one blocked doorway cannot starve a different car.
      const rank = now-(v.checkoutRetry ?? v.checkoutSince)+Math.min(5,(now-v.checkoutSince)/6)
      if (rank>priority) {
        next = v
        priority = rank
      }
    }
    if (!next) return active
    const age = waitAge(now,next.checkoutSince)
    const alreadyActive = next.ordinary || next.returning
    this.nextCheckout = now+1
    if ((age<tourSeconds(next.seed) && this.bookCheckout(next,now,true)) || this.bookCheckout(next,now,false)) {
      return alreadyActive ? active : active+1
    }
    next.checkoutRetry = now+retryDelay(age)
    return active
  }

  private show(v:Visit,now:number,night:number,camera:T.OrthographicCamera,solar?:SunView) {
    const {entry,exit,stop,fade} = v
    const opacity = fade?.opacity ?? 1
    // Continue the current drive or walk without starting the next one.
    if (!fade) v.leaving = now>=exit.start
    const leg = v.leaving ? exit : entry
    const age = now-leg.start
    const pose = leg.drive.sample(Math.min(age,leg.drive.duration))
    const carVisible = (fade ? fade.car : !stop.hidden) && inTrafficView(camera,pose,8,solar)
    if (carVisible) {
      if (age<leg.drive.duration && opacity===1) this.speed = Math.max(this.speed,pose.speed)
      const car = v.car ?? this.assignCar(v)
      if (!car.root.parent) this.root.add(car.root)
      car.root.visible = true
      car.root.position.set(pose.x,pose.y,pose.z)
      car.root.rotation.y = pose.yaw
      car.update(pose.distance+(v.leaving?v.parkedDistance:0),age<leg.drive.duration ? night : 0,stop.lot,opacity)
    } else if (v.car) v.car.root.visible = false

    let visible = carVisible
    for (const p of v.passengers) {
      if (!p.returned && this.showPassenger(p,now,night,camera,solar)) visible = true
    }
    return visible
  }

  private showPassenger(guest:Passenger,now:number,night:number,camera:T.OrthographicCamera,solar?:SunView) {
    const {walk,seed,visit:{fade}} = guest
    const opacity = fade?.opacity ?? 1
    const walking = now-walk.start
    if (guest.stay?.phase!=='inside' && (!fade || guest.fading) && walking>=0 && walking<walk.route.duration) {
      if (guest.stay && !guest.stay.removed && walk.route.doorOpen) {
        // Fading a selected lot changes the guest's alpha, not the
        // clearance needed while their body is crossing the threshold.
        const amount = walk.route.doorOpen(walking)
        if (amount>0) {
          const key = site(guest.stay.tavern)
          this.doors.set(key,Math.max(amount,this.doors.get(key) ?? 0))
        }
      }
      const shopDoor = walk.route.shopDoor?.(walking)
      if (shopDoor && shopDoor.open>0 && sameTarget(this.targets.get(site(shopDoor.target)),shopDoor.target)) {
        const key = site(shopDoor.target)
        this.doors.set(key,Math.max(shopDoor.open,this.doors.get(key) ?? 0))
      }
      const p = walk.route.sample(walking)
      if (p.opacity>0 && inTrafficView(camera,p,5,solar)) {
        guest.person ??= visitorModel(seed)
        if (!guest.person.root.parent) this.root.add(guest.person.root)
        guest.person.root.visible = true
        guest.person.root.position.set(p.x,p.y,p.z)
        guest.person.root.rotation.y = p.yaw
        // Suppress the shutter even while a conflicting route awaits retry.
        const target = p.target && this.targets.get(site(p.target))
        if (!fade) guest.takingPhoto = p.photo>0 && (!p.target || sameTarget(target,p.target))
        const photo = guest.takingPhoto ? p.photo : 0
        // Finish an existing pulse even when the last lot leaves the index.
        const shutter = fade ? guest.person.flashLight.visible : target
        const flash = shutter && photo>0 && night>.001 ? night*p.flash : 0
        // Stop the door fade-in at the last displayed alpha. A passenger
        // already boarding can still fade out faster at the door.
        if (!fade) guest.personOpacity = p.opacity
        const alpha = Math.min(p.opacity,guest.personOpacity)*opacity
        guest.person.update(p.distance,p.walking,photo,alpha,flash)
        if (alpha===1) this.speed = Math.max(this.speed,p.speed)
        const light = guest.person.flashLight
        if (light.visible && light.intensity>0) this.flashes.push(light)
        return true
      }
    }
    if (guest.person) {
      guest.person.root.visible = false
      guest.person.flashLight.visible = false
      guest.person.flashLight.intensity = 0
    }
    return false
  }

  private waiting(v:Visit,now:number) {
    let age = Math.max(waitAge(now,v.checkoutSince),waitAge(now,v.exitSince))
    for (const p of v.passengers) age = Math.max(age,waitAge(now,p.waitingSince))
    return age
  }

  private valid(v:Visit) {
    const committed = this.parties.get(v)
    if (committed && committed.length!==v.passengers.length) return false
    if (!Number.isFinite(v.entry.start+v.entry.drive.duration) ||
        !Number.isFinite(v.exit.drive.duration) || !Number.isFinite(v.returnAt) ||
        v.exit.start!==Infinity && !Number.isFinite(v.exit.start) ||
        !v.passengers.length) return false
    for (const p of v.passengers) {
      if (p.returned) continue
      if (!Number.isFinite(p.returnAt) || !p.walk?.route || !(p.walk.route.duration>0) ||
          !Number.isFinite(walkEnd(p.walk)) || p.walk.route.points.length<2) return false
      if (p.stay && (!Number.isFinite(p.stay.checkoutDawn) || !p.stay.tavern)) return false
    }
    return true
  }

  private canDepart(v:Visit,mode:ReturnType<typeof parkingWindow>['mode']|undefined,closesAt:number,daybreak:number) {
    if (v.style>=carCount && !v.stop.allowCoach) return false
    if (!mode) return true
    if (v.entry.start>=closesAt) return false
    if (mode==='stay') return v.passengers.every(p =>
      p.stay && !p.stay.removed && (p.walk.route.doorStartsAt ?? Infinity)<=daybreak)
    return mode==='tour' && !v.passengers[0].stay
  }

  tick(now:number,second:number,night:number,camera:T.OrthographicCamera,scale:number,rate=1,solar?:SunView,day?:EstateDay) {
    this.lastTick = now
    this.camera = camera
    this.solar = solar
    this.flashes.length = 0
    this.doors.clear()
    this.speed = 0
    if (this.estate?.pending) this.beginHistory(now,second,rate,day)
    if (rate!==1) this.history = undefined
    if (!this.stops.size && !this.active.length) return false
    // The solar sample can lag the traffic tick. Use the current estate
    // second for both deadlines, including a reservation crossing midnight.
    const window = day && parkingWindow({second,sunrise:day.sunrise,sunset:day.sunset})
    const open = window ? window.mode!=='closed' : second>=6*3600 && second<23*3600
    const closesAt = now+(window?.remaining ?? 23*3600-second)/rate
    const dark = (day?.night ?? night)>=nightThreshold
    // Ordinary cars start again at 06:00. In winter it can still be dark,
    // but a room taken now would have to be vacated almost immediately.
    const morning = !!day && second>=6*3600 && second<(day.sunrise+day.sunset)/2
    const lodgingNight = window?.mode==='stay' || dark || !!day && second<day.sunrise+dawnOffset
    const capacity = capacityFor(this.stops.size)
    // The civil date of the most recent dawn. Before morning light the
    // preceding evening and the hours past midnight belong to one stay.
    // Date differences also cover several missed days without replaying them.
    const dawn = day ? day.cycleIndex - (lodgingNight && second<(day.sunrise+day.sunset)/2 ? 1 : 0) : this.lastDawn
    const daybreak = day && lodgingNight ? now+((dawn+1-day.cycleIndex)*86400+day.sunrise+dawnOffset-second)/rate : now
    const sinceDawn = day ? (day.cycleIndex-dawn)*86400+second-day.sunrise-dawnOffset : 0
    if (rate!==this.clockRate) {
      // Switching the preview clock changes the calendar origin. Carry
      // the remaining nights across without charging a jump in dates.
      for (const v of this.active) for (const p of v.passengers) {
        if (p.stay) p.stay.checkoutDawn += dawn-this.lastDawn
      }
      this.clockRate = rate
    }
    this.lastDawn = dawn
    this.sinceDawn = sinceDawn
    // Prepare one static index per closed tick. Timed paths and bookings
    // still use the actual departure time, even if we open on the first tick.
    if (!open && this.stops.size && !prepareParkingTraffic()) prepareInspectionPaths()
    if (this.far!==(scale<10)) {
      this.far = scale<10
      for (const v of this.active) if (v.car) detailLevel(v.car.root,this.far)
    }
    // All times are on the traffic clock. Discard finished trips directly
    // on resume, without replaying the walks or dispatching missed visits.
    let visits = 0, returns = 0, active = 0
    const retry:Visit[] = []
    for (let i=this.active.length-1;i>=0;i--) {
      const v = this.active[i]
      // The layout can be indexed after a scheduled departure but before
      // this frame's tick. Use the current clock to cancel only future runs.
      const pending = !v.started && now<v.entry.start
      if (!this.valid(v) || pending && !this.canDepart(v,window?.mode,closesAt,daybreak) ||
          !day && !open && !v.started) {
        this.retire(v)
        this.active.splice(i,1)
        continue
      }
      if (v.fade) {
        const start = v.fade.start ??= now
        if (now<start+selectionDuration) {
          v.fade.opacity = 1-T.MathUtils.smoothstep(now-start,0,selectionDuration)
          if (v.returning) returns++
          if (v.ordinary) visits++
          if (v.ordinary || v.returning) active++
          continue
        }
        this.retire(v)
        this.active.splice(i,1)
        continue
      }
      const arrival = v.entry.start+v.entry.drive.duration
      if (now<arrival && !pending && v.passengers[0].stay?.removed) {
        // The car has left but everyone is still aboard. Cancel unused
        // approaches now and reserve the return once the bay is reached.
        for (const p of v.passengers) if (p.stay?.removed) this.reviewStay(p,p.stay,now,dawn,sinceDawn)
      }
      if (now>=arrival) {
        let ordinary = false, returning = false, aboard = true
        if (v.ordinary) {
          if (!Number.isFinite(v.exit.start)) {
            if (!v.arrived) this.book.set(v,[],[v.entry,v.exit])
            this.reviewCheckIn(v,now,lodgingNight,dawn)
          } else if (day && dark && !morning && (window?.mode!=='tour' || !besideSleepers(v))) this.seekRoom(v,now,dawn,daybreak)
        }
        for (const p of v.passengers) {
          if (p.returned) continue
          if (p.stay) this.reviewStay(p,p.stay,now,dawn,sinceDawn)
          else if (now<walkEnd(p.walk)) this.reviewWalk(p,now)
          if (p.returned) continue
          const phase = p.stay?.phase
          if ((!phase || phase==='checkout') && now>=walkEnd(p.walk)) {
            this.hidePassenger(p)
            p.returned = true
            continue
          }
          aboard = false
          if (phase==='checkout') returning = true
          else if (phase!=='inside') ordinary = true
        }
        v.arrived = true
        // A parked group with only sleeping and already returned guests
        // releases both slots. Keep the last active slot through the drive.
        if (!aboard) {
          v.ordinary = ordinary
          v.returning = returning
        } else if (v.returning) v.ordinary = false
        if (!aboard && Number.isFinite(v.exit.start) && v.passengers.some(p =>
          !p.returned && (p.stay && p.stay.phase!=='checkout' || walkEnd(p.walk)>v.exit.start))) {
          // A stale departure must never take a car away from its walkers.
          v.exit = {drive:v.exit.drive,start:Infinity}
          this.book.set(v,[],[v.entry,v.exit])
        }
        if (v.exit.start===Infinity && (aboard || v.exitSince!==undefined) && now>=(v.exitRetry ?? 0)) {
          retry.push(v)
        }
      }
      if (now>=v.exit.start+v.exit.drive.duration) {
        this.retire(v)
        this.active.splice(i,1)
      } else {
        if (v.returning) returns++
        if (v.ordinary) visits++
        if (v.ordinary || v.returning) active++
      }
    }
    // Give the oldest unserved departures the first choice of gaps.
    // Renew walks and drives before allowing any new arrivals to compete.
    retry.sort((a,b) => (a.exitSince ?? now)-(b.exitSince ?? now))
    for (const v of retry) this.reserveExit(v,now)
    // Spend the shared slot on a queued checkout before admitting a car
    // in this same frame. Sleeping parties retain only their parking bays.
    active = this.checkout(now,returns,active)
    if (this.history) this.restoreNext(now,visits,active,capacity)
    else if (open && now>=this.next && visits<capacity && active<activeCapacity) {
      this.dispatch(now,closesAt,capacity,window?.mode==='stay' ? {dawn,daybreak} : undefined)
    }
    let visible = false
    for (const v of this.active) {
      if (now<v.entry.start) continue
      v.started = true
      if (this.show(v,now,night,camera,solar)) visible = true
    }
    this.trim()
    this.root.visible = visible
    return visible
  }
}
