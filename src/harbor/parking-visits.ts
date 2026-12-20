import * as T from 'three'
import { withinTourismRange } from '../game/parking'
import { detailLevel, release } from './bricks'
import { illuminate } from './line-light'
import { parkingBeam } from './parking-beam'
import { parkingLamp } from './parking-lot'
import { nextDriveTime, parkingDrive, prepareParkingTraffic } from './parking-drive'
import { prepareInspectionPaths } from './inspection-paths'
import { carCount, trafficCar } from './traffic-cars'
import { visitorModel } from './visitor-model'
import { returnFromTavern, visitorWalk, walkToTavern } from './visitor-walk'
import { PassageBook } from './passage-book'
import { period } from './traffic-network'
import { inTrafficView } from './traffic'
import type { LocalEmitter } from './local-light-pass'
import type { SunView } from './sun-view'

type Lot = { x:number, z:number, turn:number }
type Decoration = Lot & { kind:string }
type Drive = ReturnType<typeof parkingDrive>
type Booking = { drive:Drive, start:number }
type Walk = { route:ReturnType<typeof visitorWalk>, start:number }
type Bay = 0 | 1
type Stop = {
  lot:Lot, next:Bay, last:number,
  bays:[Visit?,Visit?], taverns?:Decoration[]
}
type Stay = {
  tavern:Decoration, phase:'approach'|'inside'|'checkout',
  nights:number, checkoutDawn:number,
  removed?:boolean, departing?:boolean, retryAt?:number
}
type EstateDay = {cycleIndex:number, second:number, sunrise:number, sunset:number, night?:number}
type SelectionFade = { start?:number, opacity:number, car:boolean, person:boolean }
type Visit = {
  stop:Stop, bay:Bay, seed:number, started:boolean, arrived:boolean, revision:number, retryAt?:number,
  entry:Booking, exit:Booking, walk:Walk, parkedDistance:number,
  stay?:Stay, nextInquiry?:number, nextTavern?:number,
  fade?:SelectionFade, leaving?:boolean, takingPhoto?:boolean, personOpacity:number,
  car?:ReturnType<typeof guestCar>, person?:ReturnType<typeof visitorModel>
}
const site = (p:Lot) => p.x+','+p.z
const sameSite = (a:Lot,b:Lot) => a.x===b.x && a.z===b.z
const selectionDuration = .45 // The visitor's door fade, in traffic seconds.
export const visitCapacity = 8
export const tavernCapacity = 4
// Keep the previous four spare places as the catalogue grows.
const spareCapacity = 4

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
    root:car.root, style, lamp,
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

// Each delay skips a conflicting interval, then the traffic timetable
// must be checked again. Give up this attempt rather than claiming a bay
// for more than a traffic cycle just to wait for a clear passage.
const attempts = 8
function bookDrive(book:PassageBook,drive:Drive,ready:number,reserved:Booking[],ignore?:Visit) {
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

function bookRoute(book:PassageBook,arrival:number,plan:(start:number)=>Walk['route']|undefined,ignore?:Visit) {
  // Wait in the car or indoors. A later start can change the crossing windows.
  let start = arrival
  for (let i=0;i<attempts && start-arrival<=period;i++) {
    const route = plan(start)
    if (!route) return
    const delay = book.walkDelay(route.points,ignore)
    if (delay===0) return {start,route}
    start += delay
  }
}

function bookWalk(book:PassageBook,stop:Stop,bay:Bay,seed:number,decorations:Decoration[],arrival:number,ignore?:Visit) {
  return bookRoute(book,arrival,start => visitorWalk(stop.lot,bay,decorations,seed,start),ignore)
}

export class ParkingVisits {
  readonly root = new T.Group()
  readonly flashes:LocalEmitter[] = []
  private speed = 0
  get shadowSpeed() { return this.speed }
  private stops = new Map<string,Stop>()
  private active:Visit[] = []
  private decorations:Decoration[] = []
  private targets = new Map<string,Decoration>()
  private taverns:Decoration[] = []
  private doors = new Map<string,number>()
  private departures = new Set<Visit>()
  private nextCheckout = 0
  private lastDawn = 0
  private clockRate = 1
  private spare = new Map<number,ReturnType<typeof guestCar>>()
  private paths = new Map<string,[Drive,Drive]>()
  private next = 0
  private serial = 0
  private revision = 0
  private readonly session:number
  private readonly book:PassageBook
  private far = false

  constructor(random:()=>number=Math.random,book=new PassageBook()) {
    this.session = Math.floor(random()*0x100000000)
    this.book = book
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
      stops.set(key, old?.lot.turn===lot.turn ? old : {lot,next:0,last:-Infinity,bays:[]})
    }
    this.stops = stops
    this.decorations = lots.length ? decorations : []
    if (this.decorations.length!==this.targets.size || this.decorations.some(d => {
      const old = this.targets.get(site(d))
      return old?.kind!==d.kind || old.turn!==d.turn
    })) {
      this.revision++
      this.taverns = this.decorations.filter(d => d.kind==='tavern')
      for (const stop of stops.values()) stop.taverns = undefined
    }
    this.targets.clear()
    for (const d of this.decorations) this.targets.set(site(d),d)
    for (const v of this.active) {
      const stay = v.stay
      if (stay && !stay.removed) {
        const live = this.targets.get(site(stay.tavern))
        if (live?.kind!=='tavern' || live.turn!==stay.tavern.turn) {
          stay.removed = true
          stay.retryAt = undefined
          this.doors.delete(site(stay.tavern))
        }
      }
      if (v.fade || stops.get(site(v.stop.lot))===v.stop) continue
      const car = !!v.car?.root.visible, person = !!v.person?.root.visible
      if (selected && sameSite(v.stop.lot,selected) && (car || person)) {
        // Keep this visit's original stop and reservations through the fade,
        // even if a later index reinstates the lot or confirms the move.
        v.fade = {opacity:1,car,person}
      } else this.retire(v)
    }
    this.active = this.active.filter(v => v.stop.bays[v.bay]===v)
    if (!stops.size) {
      this.paths.clear()
      this.next = 0
    }
    this.trim()
  }

  private retire(v:Visit) {
    this.departures.delete(v)
    this.book.remove(v)
    v.stop.bays[v.bay] = undefined
    if (v.person) {
      v.person.flashLight.visible = false
      v.person.flashLight.intensity = 0
      v.person.dispose()
    }
    if (v.car) {
      const {style,root} = v.car
      root.removeFromParent()
      // A faded car's materials and shadow flags are no longer reusable.
      if (v.fade || this.spare.has(style)) v.car.dispose()
      else {
        if (this.spare.size>=spareCapacity) {
          const oldest = this.spare.values().next().value!
          this.spare.delete(oldest.style)
          oldest.dispose()
        }
        this.spare.set(style,v.car)
      }
    }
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
      if (this.paths.size>=visitCapacity*2) this.paths.delete(this.paths.keys().next().value!)
      this.paths.set(key,pair)
    }
    return pair
  }

  private dispatch(now:number,camera:T.OrthographicCamera,closesAt:number) {
    // Alternate an in-view preference with the least recently served stop
    // across the entire map. Try at most one new reservation per second.
    let oldest:Stop|undefined, visible:Stop|undefined
    const fading = new Set<string>()
    for (const v of this.active) if (v.fade && v.fade.opacity>0) fading.add(site(v.stop.lot))
    for (const s of this.stops.values()) {
      if (s.bays[0] && s.bays[1] || s.last+6>now) continue
      if (fading.size && fading.has(site(s.lot))) continue
      if (!oldest || s.last<oldest.last) oldest = s
      if ((!visible || s.last<visible.last) && inTrafficView(camera,s.lot,6)) visible = s
    }
    this.next = now+1
    const stop = this.serial%2===0 && visible ? visible : oldest
    if (!stop) return
    const bay = stop.bays[stop.next] ? (stop.next===0 ? 1 : 0) : stop.next
    stop.last = now
    stop.next = bay===0 ? 1 : 0
    const seed = (this.session+Math.imul(++this.serial,0x9e3779b1))>>>0
    const reserved = this.reserved()
    const [inbound,outbound] = this.routes(stop.lot,bay)
    let earliest = now
    for (let i=0;i<attempts && earliest-now<=period;i++) {
      const entry = bookDrive(this.book,inbound,earliest,reserved)
      if (!entry || entry.start-now>period || entry.start>=closesAt) return
      const arrival = entry.start+entry.drive.duration
      const walk = bookWalk(this.book,stop,bay,seed,this.decorations,arrival)
      if (!walk) return
      const exit = bookDrive(this.book,outbound,walk.start+walk.route.duration,reserved)
      if (!exit) return
      // If an earlier pedestrian crosses the unoccupied bay, keep the
      // whole party in the tunnel and re-plan from the new departure.
      const delay = this.book.parkedDelay(entry,exit)
      if (delay!==0) {
        earliest = entry.start+delay
        continue
      }
      const parkedDistance = entry.drive.sample(entry.drive.duration).distance
      const v:Visit = {stop,bay,seed,entry,walk,exit,parkedDistance,started:false,arrived:false,revision:this.revision,personOpacity:0}
      this.book.set(v,walk.route.points,[entry,exit])
      stop.bays[bay] = v
      this.active.push(v)
      return
    }
  }

  private replaceWalk(v:Visit,walk:Walk,reserved:Booking[]) {
    const ready = walk.start+walk.route.duration
    let exit = bookDrive(this.book,v.exit.drive,ready,reserved,v)
    // An early return may leave the old, still reserved departure outside
    // the drive search window. The visitor can wait in the parked car.
    if (!exit) {
      if (!Number.isFinite(v.exit.start) || ready>v.exit.start || this.book.driveDelay(v.exit,v)!==0) return false
      exit = v.exit
    }
    if (this.book.parkedDelay(v.entry,exit,v)!==0) return false
    // Keep the old reservation until the entire replacement is safe.
    this.book.set(v,walk.route.points,[v.entry,exit])
    v.walk = walk
    v.exit = exit
    return true
  }

  private reviewWalk(v:Visit,arrival:number,now:number) {
    const arriving = !v.arrived
    v.arrived = true
    if (v.revision===this.revision && (v.retryAt===undefined || now<v.retryAt)) return
    v.revision = this.revision
    v.retryAt = undefined
    const {route,start} = v.walk
    if (!arriving && !route.needsReplan(now,this.targets)) return
    const reserved = this.reserved(v)
    if (arriving) {
      // Only this first choice can redraw the whole outing from the bay.
      const walk = bookWalk(this.book,v.stop,v.bay,v.seed,this.decorations,arrival,v)
      if (walk && this.replaceWalk(v,walk,reserved)) return
      if (!route.needsReplan(now,this.targets)) return
    }
    // A pedestrian already outside cannot shift the whole walk in time.
    // Try the surviving stops, then just the way back to the same door.
    for (const homeOnly of [false,true]) {
      const next = route.replan(now,this.targets,homeOnly)
      if (next && this.book.walkDelay(next.points,v)===0 &&
          this.replaceWalk(v,{start,route:next},reserved)) return
    }
    route.cancelMissingLooks(now,this.targets)
    v.retryAt = now+1
  }

  private seekRoom(v:Visit,now:number,dawn:number) {
    if (!this.taverns.length || now<(v.nextInquiry ?? 0)) return false
    const {stop,bay,walk} = v
    const nearby = stop.taverns ??= this.taverns.filter(t => withinTourismRange(stop.lot,t))
    // No searching every frame on a full or unreachable block. Revisit
    // the choice on the same cadence as a new dispatch to this lot.
    v.nextInquiry = now+6
    const fromCar = !v.arrived || now<=walk.start
    const first = v.nextTavern ?? v.seed
    let tried = 0
    for (let i=0;i<nearby.length;i++) {
      const index = (first+i)%nearby.length
      const tavern = nearby[index]
      let guests = 0
      for (const other of this.active) {
        const stay = other.stay
        if (!stay || stay.removed || !sameSite(tavern,stay.tavern)) continue
        if (stay.phase!=='checkout' || now<other.walk.start) guests++
      }
      if (guests>=tavernCapacity) continue
      if (tried++>=attempts) {
        v.nextTavern = index
        break
      }
      let next:Walk|undefined
      if (fromCar) {
        next = bookRoute(this.book,now,start => walkToTavern(stop.lot,bay,tavern,start),v)
      } else {
        const route = walk.route.toTavern(now,tavern)
        if (route && this.book.walkDelay(route.points,v)===0) next = {start:walk.start,route}
      }
      if (!next) continue
      // Claim a room only when the approach and extended parking are safe.
      // Do not guess a traffic time for dawn from the current sky speed.
      const exit = {drive:v.exit.drive,start:Infinity}
      if (this.book.parkedDelay(v.entry,exit,v)!==0) return false
      this.book.set(v,next.route.points,[v.entry,exit])
      v.walk = next
      v.exit = exit
      v.arrived = true
      // A separate draw from the visit seed leaves both the dispatch
      // sequence and the visitor's sightseeing stream untouched.
      const roll = Math.imul(v.seed ^ 0x6d2b79f5,0x045d9f3b)>>>0
      const nights = 1+Math.floor(roll*3/0x100000000)
      v.stay = {tavern,phase:'approach',nights,checkoutDawn:dawn+nights}
      return true
    }
    return false
  }

  private indoors(v:Visit,stay:Stay) {
    stay.phase = 'inside'
    stay.retryAt = undefined
    v.exit = {drive:v.exit.drive,start:Infinity}
    this.book.set(v,[],[v.entry,v.exit])
    v.person?.dispose()
    v.person = undefined
  }

  private reviewStay(v:Visit,stay:Stay,now:number,dark:boolean,dawn:number) {
    const {start,route} = v.walk
    const inDoor = stay.removed && route.doorOpen && (now<=start || route.doorOpen(now-start)>0)
    if (stay.phase==='checkout') {
      // Do not walk through a replacement wall if an edit catches
      // the guest in the doorway. Restart on the adjacent public path.
      if (!inDoor) return
      this.indoors(v,stay)
    }
    // Once the door starts opening, finish entering. A guest still on
    // the way at the first dawn instead tries to go back to the car.
    const onWay = stay.phase==='approach' && now<(route.doorStartsAt ?? Infinity)
    if (stay.removed || dawn>=stay.checkoutDawn ||
        onWay && (!dark || dawn>stay.checkoutDawn-stay.nights)) stay.departing = true
    if (stay.phase==='approach' && (now>=start+route.duration || now>start && inDoor)) {
      this.indoors(v,stay)
    }
    if (!stay.departing || now<(stay.retryAt ?? 0)) return
    if (stay.phase==='approach') {
      // Daybreak or an edit interrupted the walk. Respect the old path
      // through a crossing until a complete safe return can replace it.
      stay.retryAt = now+1
      let walk:Walk|undefined
      if (now<start) walk = bookWalk(this.book,v.stop,v.bay,v.seed,this.decorations,now,v)
      else {
        const back = route.replan(now,this.targets,true)
        if (back && this.book.walkDelay(back.points,v)===0) walk = {start,route:back}
      }
      if (walk && this.replaceWalk(v,walk,this.reserved(v))) {
        v.stay = undefined
        v.revision = this.revision
      }
      return
    }
    this.departures.add(v)
  }

  private reserved(ignore?:Visit) {
    const bookings:Booking[] = []
    for (const v of this.active) if (v!==ignore) bookings.push(v.entry,v.exit)
    return bookings
  }

  private checkout(now:number) {
    if (now<this.nextCheckout) return
    // One attempt per traffic second. A blocked guest rejoins the tail
    // after a delay, so other taverns can still empty out at dawn.
    for (const v of this.departures) {
      this.departures.delete(v)
      if (v.fade) continue
      this.nextCheckout = now+1
      const stay = v.stay!
      const walk = bookRoute(this.book,now,
        at => returnFromTavern(v.stop.lot,v.bay,stay.tavern,at,stay.removed),v)
      if (walk && this.replaceWalk(v,walk,this.reserved(v))) stay.phase = 'checkout'
      else stay.retryAt = now+6
      return
    }
  }

  private show(v:Visit,now:number,night:number,camera:T.OrthographicCamera,solar?:SunView) {
    const {entry,walk,exit,stop,seed,fade} = v
    const opacity = fade?.opacity ?? 1
    // Continue the current drive or walk without starting the next one.
    if (!fade) v.leaving = now>=exit.start
    const leg = v.leaving ? exit : entry
    const age = now-leg.start
    const pose = leg.drive.sample(Math.min(age,leg.drive.duration))
    const carVisible = (!fade || fade.car) && inTrafficView(camera,pose,8,solar)
    if (carVisible) {
      if (age<leg.drive.duration && opacity===1) this.speed = Math.max(this.speed,pose.speed)
      if (!v.car) {
        const style = seed % carCount
        v.car = this.spare.get(style) ?? guestCar(style)
        this.spare.delete(style)
        const {x,z,turn} = stop.lot
        parkingLamp(x,z,turn,v.car.lamp)
        detailLevel(v.car.root,this.far)
        this.root.add(v.car.root)
      }
      v.car.root.visible = true
      v.car.root.position.set(pose.x,pose.y,pose.z)
      v.car.root.rotation.y = pose.yaw
      v.car.update(pose.distance+(v.leaving?v.parkedDistance:0),age<leg.drive.duration ? night : 0,stop.lot,opacity)
    } else if (v.car) v.car.root.visible = false

    const walking = now-walk.start
    if (v.stay?.phase!=='inside' && (!fade || fade.person) && walking>=0 && walking<walk.route.duration) {
      if (v.stay && !v.stay.removed && walk.route.doorOpen) {
        // Fading a selected lot changes the guest's alpha, not the
        // clearance needed while their body is crossing the threshold.
        const amount = walk.route.doorOpen(walking)
        if (amount>0) {
          const key = site(v.stay.tavern)
          this.doors.set(key,Math.max(amount,this.doors.get(key) ?? 0))
        }
      }
      const p = walk.route.sample(walking)
      if (p.opacity>0 && inTrafficView(camera,p,5,solar)) {
        if (!v.person) {
          v.person = visitorModel(seed)
          this.root.add(v.person.root)
        }
        v.person.root.visible = true
        v.person.root.position.set(p.x,p.y,p.z)
        v.person.root.rotation.y = p.yaw
        // Suppress the shutter even while a conflicting route awaits retry.
        const target = p.target && this.targets.get(site(p.target))
        if (!fade) v.takingPhoto = p.photo>0 && (!p.target || target?.kind===p.target.kind && target.turn===p.target.turn)
        const photo = v.takingPhoto ? p.photo : 0
        // Finish an existing pulse even when the last lot leaves the index.
        const shutter = fade ? v.person.flashLight.visible : target
        const flash = shutter && photo>0 && night>.001 ? night*p.flash : 0
        // Stop the door fade-in at the last displayed alpha. A passenger
        // already boarding can still fade out faster at the door.
        if (!fade) v.personOpacity = p.opacity
        const alpha = Math.min(p.opacity,v.personOpacity)*opacity
        v.person.update(p.distance,p.walking,photo,alpha,flash)
        if (alpha===1) this.speed = Math.max(this.speed,p.speed)
        const light = v.person.flashLight
        if (light.visible && light.intensity>0) this.flashes.push(light)
        return true
      }
    }
    if (v.person) {
      v.person.root.visible = false
      v.person.flashLight.visible = false
      v.person.flashLight.intensity = 0
    }
    return carVisible
  }

  tick(now:number,second:number,night:number,camera:T.OrthographicCamera,scale:number,rate=1,solar?:SunView,day?:EstateDay) {
    this.flashes.length = 0
    this.doors.clear()
    this.speed = 0
    if (!this.stops.size && !this.active.length) return false
    const remaining = 23*3600-second
    const open = second>=6*3600 && remaining>0
    const dark = (day?.night ?? night)>=.64
    // The civil date of the most recent dawn. Before morning light the
    // preceding evening and the hours past midnight belong to one stay.
    // Date differences also cover several missed days without replaying them.
    const dawn = day ? day.cycleIndex - (dark && day.second<(day.sunrise+day.sunset)/2 ? 1 : 0) : this.lastDawn
    if (rate!==this.clockRate) {
      // Switching the preview clock changes the calendar origin. Carry
      // the remaining nights across without charging a jump in dates.
      for (const v of this.active) if (v.stay) v.stay.checkoutDawn += dawn-this.lastDawn
      this.clockRate = rate
    }
    this.lastDawn = dawn
    // Prepare one static index per closed tick. Timed paths and bookings
    // still use the actual departure time, even if we open on the first tick.
    if (!open && this.stops.size && !prepareParkingTraffic()) prepareInspectionPaths()
    if (this.far!==(scale<10)) {
      this.far = scale<10
      for (const v of this.active) if (v.car) detailLevel(v.car.root,this.far)
    }
    // All times are on the traffic clock. Discard finished trips directly
    // on resume, without replaying the walks or dispatching missed visits.
    let visits = 0, returns = 0
    for (let i=this.active.length-1;i>=0;i--) {
      const v = this.active[i]
      if (v.fade) {
        const start = v.fade.start ??= now
        if (now<start+selectionDuration) {
          v.fade.opacity = 1-T.MathUtils.smoothstep(now-start,0,selectionDuration)
          if (v.stay?.phase==='checkout') returns++
          else if (v.stay?.phase!=='inside') visits++
          continue
        }
        this.retire(v)
        this.active.splice(i,1)
        continue
      }
      const arrival = v.entry.start+v.entry.drive.duration
      if (v.stay) {
        this.reviewStay(v,v.stay,now,dark,dawn)
      } else if (now>=arrival && now<v.walk.start+v.walk.route.duration && (open || v.started)) {
        if (!day || !dark || !this.seekRoom(v,now,dawn)) this.reviewWalk(v,arrival,now)
      }
      if (now>=v.exit.start+v.exit.drive.duration || !open && !v.started) {
        this.retire(v)
        this.active.splice(i,1)
      } else if (v.stay?.phase==='checkout') returns++
      else if (v.stay?.phase!=='inside') visits++
    }
    // The return queue has its own budget. Neither sleeping guests nor
    // a wave of morning departures can take all incoming visit slots.
    if (returns<visitCapacity && this.departures.size) this.checkout(now)
    if (this.stops.size && open && now>=this.next && visits<visitCapacity) {
      this.dispatch(now,camera,now+remaining/rate)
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
