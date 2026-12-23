import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import { Color, DirectionalLight, Group, OrthographicCamera, Scene, Texture, Vector3 } from 'three'
import { createServer } from 'vite'
import { apron, bayOffset, parkedZ } from '../src/harbor/parking-apron.ts'
import { inspectionStop } from '../src/harbor/inspection-paths.ts'
import { tavernDoorZ } from '../src/harbor/tavern-layout.ts'

let server, ParkingVisits, capacityFor, activeCapacity, returnCapacity
let Backdrop, LocalEmitter, parkingDrive, nextDriveTime, PassageBook
before(async () => {
  server = await createServer({
    configFile: false,
    server: { middlewareMode: true, hmr: false, ws: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  })
  ;({ ParkingVisits } = await server.ssrLoadModule('/src/harbor/parking-visits.ts'))
  ;({ capacityFor, activeCapacity, returnCapacity } = await server.ssrLoadModule('/src/harbor/parking-schedule.ts'))
  ;({ Backdrop } = await server.ssrLoadModule('/src/harbor/backdrop.ts'))
  ;({ LocalEmitter } = await server.ssrLoadModule('/src/harbor/local-light-pass.ts'))
  ;({ parkingDrive, nextDriveTime } = await server.ssrLoadModule('/src/harbor/parking-drive.ts'))
  ;({ PassageBook } = await server.ssrLoadModule('/src/harbor/passage-book.ts'))
})
after(async () => { await server?.close() })

const lot = { x:160, z:-98, turn:1, kind:'parking' }
const tavern = { x:144, z:-98, turn:2, kind:'tavern' }
const camera = new OrthographicCamera(-600,600,600,-600,.1,1200)
const opens = 6*3600, closes = 23*3600

function setup(book) {
  const visits = new ParkingVisits(() => .125,book)
  visits.index([lot],[lot])
  if (book) {
    const tick = visits.tick.bind(visits)
    visits.tick = (...args) => {
      const visible = tick(...args)
      book.record(visits.active)
      return visible
    }
  }
  return visits
}

function removeLots(visits,now,view=camera) {
  visits.index([],[])
  visits.tick(now,closes,0,view,15)
  visits.tick(now+.45,closes,0,view,15)
  assert.equal(visits.active.length,0)
  assert.equal(visits.root.children.length,0)
  assert.equal(visits.root.visible,false)
}

test('without an estate day, dispatch keeps the 06:00–23:00 window and allows started visits to finish', () => {
  const visits = setup()
  const drive = parkingDrive(lot,0,false)
  const start = nextDriveTime(drive,14,[])
  assert.ok(Number.isFinite(start))
  assert.equal(visits.tick(start-1,opens-1,0,camera,15),false)
  assert.equal(visits.tick(start,opens,0,camera,15),true)
  const car = visits.root.children[0]
  assert.equal(visits.tick(start+1,closes,1,camera,15),true)
  assert.equal(visits.root.children[0],car)
  assert.equal(visits.tick(start+drive.duration+1,closes+20,1,camera,15),true)
  assert.ok(visits.root.children.some(node => node.name==='visitor' && node.visible))
  assert.equal(visits.tick(start+3600,closes+300,1,camera,15),false)
  assert.equal(visits.root.children.length,0)
  assert.equal(setup().tick(start,closes,1,camera,15),false)
})

test('a camera on the second lot cannot put it ahead of the first due booking', () => {
  const second = {...lot,x:-160,turn:3}
  const start = nextDriveTime(parkingDrive(lot,0,false),14,[])
  const closeup = new OrthographicCamera(-12,12,12,-12,.1,1200)
  closeup.position.x = second.x
  closeup.updateMatrixWorld()
  for (const view of [camera,closeup]) {
    const visits = setup()
    visits.index([lot,second],[lot,second])
    visits.tick(start,opens,0,view,15)
    assert.equal(visits.active.length,1)
    assert.deepEqual(visits.active[0].stop.lot,lot)
    assert.equal(visits.active[0].entry.start,start)
    removeLots(visits,start+.01)
  }
})

const daySeconds = 86400
function estateDay(clock,night) {
  return {cycleIndex:100+Math.floor(clock/daySeconds), second:clock%daySeconds,
    sunrise:6*3600, sunset:18*3600, night}
}

// The car asks for a room when its first visitor has seen everything, then
// every two seconds on the way back, until somebody boards. Returns the time
// of the booking, or undefined after a walk back without one.
function findRoom(visit,tick) {
  const from = Math.min(...visit.passengers.map(p => p.walk.route.sightsEndAt))
  const until = Math.min(...visit.passengers.map(p => p.walk.start+p.walk.route.duration))
  assert.ok(from<until)
  for (let now=from;now<until;now+=2) {
    tick(now)
    if (visit.passengers[0].stay) return now
  }
}

// Fixed session draws producing one, two and three nights on the first dispatch.
// All three cars belong to the half that stays overnight.
const stays = [[0xcef40044,1],[0x4ef40044,2],[0x8ef40044,3]]
function lastArrival(place,night,session=stays[0][0]) {
  const visits = new ParkingVisits(() => session/0x100000000)
  visits.index([lot],[lot,place])
  const start = nextDriveTime(parkingDrive(lot,0,false),14,[])
  const tick = (now,light=night,day=estateDay(closes-1+(now-start),light)) =>
    visits.tick(now,day.second,light,camera,15,1,undefined,day)
  tick(start)
  const [visit] = visits.active
  assert.equal(visit.passengers.length,1)
  const [guest] = visit.passengers
  const arrival = visit.entry.start+visit.entry.drive.duration
  assert.ok(visit.started && !visit.arrived && arrival>start+1)
  assert.ok(Number.isFinite(visit.exit.start) && !guest.stay)
  // Isolate this party even if its morning walk extends past 06:00.
  visits.next = Infinity
  tick(arrival)
  // The tour goes on past 23:00 before the guest looks for a room.
  assert.ok(visit.arrived && !guest.stay && Number.isFinite(visit.exit.start))
  const lodged = findRoom(visit,tick)
  return {visits,visit,guest,tick,arrival,lodged}
}

test('a visitor only seeks lodging at night and within the parking catchment', () => {
  for (const [place,night] of [[tavern,.639],[{...tavern,x:104},1]]) {
    const {visits,visit,guest,tick} = lastArrival(place,night)
    assert.equal(guest.stay,undefined)
    assert.ok(Number.isFinite(visit.exit.start))
    tick(visit.exit.start+visit.exit.drive.duration+.1)
    assert.equal(visits.active.length,0)
  }
})

function morningThreshold() {
  // Invert the morning light curve independently by bisecting its blend window.
  let lo = 0, hi = 1
  for (let i=0;i<48;i++) {
    const x = (lo+hi)/2
    if (1-x*x*(3-2*x)>=.64) lo = x
    else hi = x
  }
  return opens-40*60+55*60*lo
}

function nightDispatch(places,clock,sunrise=opens) {
  const visits = new ParkingVisits(() => stays[0][0]/0x100000000)
  visits.index([lot],[lot,...places])
  const start = nextDriveTime(parkingDrive(lot,0,false),14,[])
  function tick(now,night=1) {
    const day = {...estateDay(clock+(now-start),night),sunrise}
    return visits.tick(now,day.second,night,camera,15,1,undefined,day)
  }
  return {visits,start,tick}
}

test('night cars reserve the drive, bay and direct walk before arrival on either side of midnight', () => {
  const mine = {kind:'M',index:0,x:152,z:-98,turn:1}
  const tent = {...tavern,kind:'tent',z:-90}
  for (const [clock,place] of [[closes,tavern],[daySeconds-1,tent],[daySeconds,tavern],[daySeconds+3600,tent]]) {
    const {visits,start,tick} = nightDispatch([mine,place],clock)
    assert.ok(tick(start))
    visits.next = Infinity
    const [v] = visits.active
    assert.ok(v.started && !v.arrived && v.style<24)
    assert.equal(v.exit.start,Infinity)
    assert.equal(v.stop.bays[v.bay],v)
    const [p] = v.passengers
    assert.equal(p.stay.phase,'approach')
    assert.equal(p.stay.tavern,place)
    assert.equal(p.stay.checkoutDawn,100+p.stay.nights)
    const {drive} = v.entry, at = start+drive.duration/2
    const {x,z} = drive.sample(at-start)
    const probe = [{x,z,at}]
    assert.ok(visits.book.walkDelay(probe)>0)
    assert.equal(visits.book.walkDelay(probe,v),0)
    assert.ok(visits.book.walkDelay(p.walk.route.points)>0)
    assert.equal(visits.book.walkDelay(p.walk.route.points,p),0)
    const walk = p.walk
    assert.ok(walk.start>=start+drive.duration && Number.isFinite(walk.route.doorStartsAt))
    assert.deepEqual(walk.route.targets,[])
    assert.deepEqual(walk.route.lineVisits,[])
    tick(walk.start+.1)
    assert.ok(v.arrived && p.person.root.visible)
    assert.equal(p.walk,walk)
    tick(walk.start+walk.route.duration+.1)
    assert.equal(p.stay.phase,'inside')
    assert.ok(!p.person?.root.visible)
    assert.equal(v.exit.start,Infinity)
    removeLots(visits,walk.start+walk.route.duration+1)
  }
})

test('from 23:00 there is no sightseeing fallback without lodging in range or a clear entrance', () => {
  for (const place of [undefined,{...tavern,x:104},tavern]) {
    const {visits,start,tick} = nightDispatch(place ? [place] : [],closes)
    const {book} = visits
    if (place===tavern) {
      const {x,z,dz} = apron(tavern)
      const door = {x,z:z+dz*tavernDoorZ}
      book.set('staff',[{...door,at:start},{...door,at:start+3600}])
    }
    for (const now of [start,start+10,start+20]) {
      assert.equal(tick(now),false)
      assert.equal(visits.active.length,0)
      assert.ok(![...visits.stops.values()][0].bays.some(Boolean))
      assert.equal(book.entries.size,Number(place===tavern))
    }
  }
})

test('removing the destination cancels a queued night car but lets an underway car return without unloading', () => {
  for (const queued of [true,false]) {
    const {visits,start,tick} = nightDispatch([tavern],closes)
    const {book} = visits
    const drive = parkingDrive(lot,0,false)
    if (queued) {
      const {x,z} = drive.sample(drive.duration/2)
      book.set('staff',[{x,z,at:start},{x,z,at:start+drive.duration}])
    }
    tick(start)
    const [v] = visits.active
    assert.equal(v.started,!queued)
    assert.ok(v.passengers.every(p => p.stay?.tavern===tavern))
    assert.equal(v.entry.start>start+.01,queued)
    visits.index([lot],[lot])
    tick(start+.01)
    if (queued) {
      assert.equal(book.entries.size,1)
      book.remove('staff')
    } else {
      assert.equal(v.stop.bays[v.bay],v)
      assert.ok(v.passengers.every(p => p.returned && !p.stay))
      assert.equal(book.entries.size,1)
      tick(v.entry.start+drive.duration+.01)
      assert.ok(v.arrived && Number.isFinite(v.exit.start))
      assert.ok(!visits.root.children.some(node => node.name==='visitor' && node.visible))
      tick(v.exit.start+v.exit.drive.duration+.1)
    }
    assert.equal(v.stop.bays[v.bay],undefined)
    assert.equal(visits.active.length,0)
    assert.equal(book.entries.size,0)
  }
})

test('a blocked evening tour cannot reserve a departure past 23:00', () => {
  const {visits,start,tick} = nightDispatch([tavern],closes-.01)
  const drive = parkingDrive(lot,0,false)
  const {x,z} = drive.sample(drive.duration/2)
  visits.book.set('staff',[{x,z,at:start},{x,z,at:start+drive.duration}])
  assert.equal(tick(start),false)
  assert.equal(visits.active.length,0)
  assert.equal(visits.book.entries.size,1)
})

test('the direct stay cutoff is one hour before sunrise or 06:00, whichever comes first', () => {
  for (const sunrise of [opens-1800,opens+3600,opens+5400]) {
    const cutoff = Math.min(opens,sunrise-3600)
    const {visits,start,tick} = nightDispatch([tavern],cutoff-1,sunrise)
    assert.ok(tick(start))
    const [v] = visits.active
    assert.equal(v.entry.start,start)
    tick(start+1)
    assert.equal(visits.active[0],v)
    const {walk} = v.passengers[0]
    tick(walk.start+walk.route.duration+.1)
    assert.equal(v.passengers[0].stay.phase,'inside')
    removeLots(visits,walk.start+walk.route.duration+1)

    const blocked = nightDispatch([tavern],cutoff-1,sunrise)
    const drive = parkingDrive(lot,0,false)
    const {x,z} = drive.sample(drive.duration/2)
    blocked.visits.book.set('staff',[{x,z,at:start},{x,z,at:start+drive.duration}])
    assert.equal(blocked.tick(start),false)
    assert.equal(blocked.visits.active.length,0)
    assert.equal(blocked.visits.book.entries.size,1)

    const morning = nightDispatch([tavern],cutoff,sunrise)
    if (cutoff<opens) {
      assert.equal(morning.tick(start),false)
      assert.equal(morning.tick(start+1),false)
      assert.equal(morning.tick(start+opens-cutoff-1,0),false)
      assert.equal(morning.visits.active.length,0)
    }
    morning.tick(start+(opens-cutoff),Number(sunrise>opens))
    assert.equal(morning.visits.active.length,1)
    const [ordinary] = morning.visits.active
    assert.ok(Number.isFinite(ordinary.exit.start) && ordinary.passengers.every(p => !p.stay))
    if (sunrise<=opens) continue
    // The car parks before first light, beside an inn with free beds. Its
    // visitor still takes the booked tour and drives home.
    morning.visits.next = Infinity
    const {exit} = ordinary, parked = ordinary.entry.start+ordinary.entry.drive.duration+.1
    assert.ok(opens+parked-start<morningThreshold()+sunrise-opens)
    morning.tick(parked)
    assert.ok(ordinary.arrived && ordinary.passengers.every(p => !p.returned && !p.stay))
    assert.equal(ordinary.exit,exit)
    morning.tick(exit.start+exit.drive.duration+.1)
    assert.ok(!morning.visits.active.includes(ordinary))
    assert.equal(morning.visits.book.entries.size,0)
  }
})

test('the last companion must reach the door before the actual dawn threshold', () => {
  const daybreak = morningThreshold()
  const start = nextDriveTime(parkingDrive(lot,0,false),14,[])
  function reserve(secondsLeft) {
    const book = new PassageBook()
    const visits = new ParkingVisits(() => ((2072-0x9e3779b1)>>>0)/0x100000000,book)
    visits.index([lot],[lot,tavern])
    visits.tick(start,closes-1,1,camera,15)
    const [v] = visits.active
    const old = v.passengers.map(p => p.walk), exit = v.exit
    // Count down to daybreak from the end of the first visitor's tour.
    const ready = Math.min(...old.map(walk => walk.route.sightsEndAt))
    findRoom(v,now => {
      const day = estateDay(daySeconds+daybreak-secondsLeft+(now-ready),.64)
      visits.tick(now,day.second,.64,camera,15,1,undefined,day)
    })
    return {v,ready,old,exit,book}
  }
  const {v,ready} = reserve(600)
  // The two set off from different places, in either order.
  const [first,last] = v.passengers.map(p => p.walk.route.doorStartsAt-ready).sort((a,b) => a-b)
  assert.ok(first>0 && last>first)
  const tooLate = reserve((first+last)/2)
  assert.equal(tooLate.v.exit,tooLate.exit)
  for (const [i,p] of tooLate.v.passengers.entries()) {
    assert.equal(p.stay,undefined)
    assert.equal(p.walk,tooLate.old[i])
    assert.equal(tooLate.book.walkDelay(p.walk.route.points,p),0)
    assert.ok(tooLate.book.walkDelay(p.walk.route.points)>0)
  }
  const justInTime = reserve(last+.01)
  assert.ok(justInTime.v.passengers.every(p => p.stay?.phase==='approach'))
})

test('each car keeps its checkout time within the first fifteen estate minutes after dawn', () => {
  const offsets = new Set()
  for (const [session,nights] of stays) {
    const {visit,guest,tick,arrival} = lastArrival(tavern,1,session)
    const offset = guest.stay.checkoutOffset
    assert.ok(offset>=0 && offset<=900)
    offsets.add(offset)
    tick(arrival+600)
    const due = nights*daySeconds+morningThreshold()+offset
    tick(arrival+601,.639,estateDay(due-.01,.639))
    assert.equal(guest.stay.phase,'inside')
    assert.equal(visit.exit.start,Infinity)
    tick(arrival+601.02,.639,estateDay(due+.01,.639))
    assert.equal(guest.stay.phase,'checkout')
    assert.ok(visit.exit.start>=guest.walk.start+guest.walk.route.duration-1e-6)
  }
  assert.ok(offsets.size>1)
})

test('each stay keeps its original length across midnight and checks out on its own dawn', () => {
  for (const [session,nights] of stays) {
    const {visits,visit,guest,tick,arrival} = lastArrival(tavern,1,session)
    assert.equal(guest.stay.nights,nights)
    assert.equal(guest.stay.checkoutDawn,100+nights)
    tick(arrival+600)
    for (let morning=1;morning<=nights;morning++) {
      visits.index([lot],[lot,{...tavern}])
      const midnight = arrival+3600+(morning-1)*daySeconds
      tick(midnight,1)
      assert.equal(guest.stay.phase,'inside')
      assert.equal(visit.exit.start,Infinity)
      assert.equal(guest.stay.checkoutDawn,100+nights)
      tick(midnight+5*3600+57*60,.639)
      assert.equal(guest.stay.phase,morning===nights ? 'checkout' : 'inside')
    }
    assert.ok(Number.isFinite(visit.exit.start))
    visits.index([],[])
  }
})

test('a time jump past the final dawn triggers checkout even if the sky is dark again', () => {
  const {visits,visit,guest,tick,arrival} = lastArrival(tavern,1,stays[2][0])
  tick(arrival+600)
  assert.equal(guest.stay.phase,'inside')
  tick(arrival+601,1,estateDay(2*daySeconds+closes,1))
  assert.equal(guest.stay.phase,'inside')
  tick(arrival+602,1,estateDay(4*daySeconds+closes,1))
  assert.equal(guest.stay.phase,'checkout')
  assert.ok(Number.isFinite(visit.exit.start))
  visits.index([],[])
})

test('the first actual dawn diverts a guest still outside but preserves an ongoing check-in', () => {
  for (const entering of [false,true]) {
    const {visits,visit,guest,tick,lodged} = lastArrival(tavern,1,stays[2][0])
    const {start,route} = guest.walk
    const dawn = estateDay(daySeconds+opens-1,.639)
    assert.ok(lodged+.1<route.doorStartsAt)
    // The rendered sky is still dark during the blend into morning.
    tick(entering ? route.doorStartsAt+.1 : lodged+.1,1,dawn)
    if (entering) {
      tick(start+route.duration+.1,1,dawn)
      assert.equal(guest.stay.phase,'inside')
      assert.equal(guest.stay.checkoutDawn,103)
    } else {
      assert.equal(guest.stay,undefined)
      assert.ok(Number.isFinite(visit.exit.start))
    }
    visits.index([],[])
  }
})

test('switching clocks preserves the remaining nights across different calendar origins', () => {
  const {visits,guest,tick,arrival} = lastArrival(tavern,1,stays[2][0])
  tick(arrival+600)
  function advance(elapsed,cycle,night,rate) {
    const day = estateDay(cycle*daySeconds+opens-1,night)
    visits.tick(arrival+elapsed,day.second,night,camera,15,rate,undefined,day)
  }
  advance(601,1,0,1)
  advance(602,50,0,1440)
  assert.equal(guest.stay.checkoutDawn,152)
  advance(603,51,0,1440)
  advance(604,1,0,1)
  assert.equal(guest.stay.checkoutDawn,102)
  assert.equal(guest.stay.phase,'inside')
  advance(605,2,0,1)
  assert.equal(guest.stay.phase,'checkout')
  visits.index([],[])
})

test('the door opens in both directions, the car keeps its bay overnight and the guest returns at dawn', () => {
  const {visits,visit,guest,tick,arrival} = lastArrival(tavern,.64)
  assert.equal(guest.stay.phase,'approach')
  assert.deepEqual(guest.stay.tavern,tavern)
  const car = visit.car.root, parked = car.position.clone()
  const boarding = guest.walk.route.points[0]
  const {x,z,dz} = apron(tavern)
  const threshold = z+dz*tavernDoorZ
  function crossing(direction,light) {
    const points = guest.walk.route.points
    const i = points.findIndex((p,i) => i && (p.z-threshold)*direction>0 &&
      (points[i-1].z-threshold)*direction<0 && p.x===x && points[i-1].x===x)
    assert.ok(i>0)
    const a = points[i-1], b = points[i]
    tick(a.at+(b.at-a.at)*(threshold-a.z)/(b.z-a.z),light)
    assert.equal(visits.doorOpen(tavern.x,tavern.z),1)
    assert.ok(guest.person.root.visible)
    assert.ok(Math.abs(guest.person.root.position.z-threshold)<1e-6)
    assert.ok(car.visible && car.position.distanceTo(parked)<1e-6)
  }
  crossing(-dz,.64)
  visits.index([lot],[lot,{...tavern}])
  tick(arrival+3600)
  assert.equal(guest.stay.phase,'inside')
  assert.equal(visit.exit.start,Infinity)
  assert.equal(visit.stop.bays[visit.bay],visit)
  assert.equal(visits.doorOpen(tavern.x,tavern.z),0)
  assert.ok(!visits.root.children.some(node => node.name==='visitor' && node.visible))
  assert.ok(car.visible && car.position.distanceTo(parked)<1e-6)
  tick(arrival+6*3600+57*60,.639)
  assert.equal(guest.stay.phase,'checkout')
  crossing(dz,.639)
  const returned = guest.walk.route.points.at(-1)
  assert.deepEqual([returned.x,returned.z],[boarding.x,boarding.z])
  assert.ok(Number.isFinite(visit.exit.start) && visit.exit.start>=returned.at-1e-6)
  tick(visit.exit.start+visit.exit.drive.duration+.1,.639)
  assert.equal(visits.doorOpen(tavern.x,tavern.z),0)
  assert.equal(visits.active.length,0)
  assert.equal(visit.stop.bays[visit.bay],undefined)
})

test('checkout books a newly placed production line beyond the lot, then cancels a removed sight and returns to the car', () => {
  const {visits,visit,guest,tick,arrival} = lastArrival(tavern,1)
  const boarding = guest.walk.route.points[0], car = visit.car.root
  const parked = car.position.clone()
  tick(arrival+600)
  assert.equal(guest.stay.phase,'inside')
  // 40 studs from the tavern but 56 from the parked car.
  const line = {kind:'M',index:1,x:104,z:-98,turn:2}
  const busy = {...line,index:0,x:152}
  const dawn = arrival+6*3600+57*60
  // Cover the second stop as well, after the walk and the first tour.
  visits.book.set('mine',[],[],[{role:'inspection',line:busy,from:dawn,to:dawn+600}])
  visits.index([lot],[lot,{...tavern},line,busy])
  tick(dawn,.639)
  assert.equal(guest.stay.phase,'checkout')
  const {route,start} = guest.walk
  assert.deepEqual(route.lineVisits.map(v => v.line),[line])
  const probe = {...route.lineVisits[0],role:'inspection'}
  assert.equal(visits.book.lineAvailable(probe),false)
  const tour = visitLegs(route.points,line)
  const shot = tour.find((p,i) => takingPhoto(guest,p,tour[i+1]))
  assert.ok(shot)
  const now = shot.at+.96
  assert.deepEqual(route.sample(now-start).target,line)
  assert.ok(visit.exit.start>=route.points.at(-1).at-1e-6)
  assert.ok(visits.book.walkDelay(route.points)>0)
  assert.equal(visits.book.walkDelay(route.points,guest),0)
  tick(now,.639)
  assert.equal(visits.flashes[0],guest.person.flashLight)
  const position = guest.person.root.position.clone()
  assert.ok(car.visible && car.position.distanceTo(parked)<1e-6)
  assert.equal(visit.stop.bays[visit.bay],visit)

  visits.index([lot],[lot,tavern,busy])
  tick(now,.639)
  assert.notEqual(guest.walk.route,route)
  assert.equal(guest.walk.start,start)
  assert.ok(visits.book.lineAvailable({...probe,from:now}))
  assert.ok(guest.walk.route.lineVisits.every(v => v.to<=now))
  assert.equal(visits.flashes.length,0)
  assert.ok(guest.person.root.position.distanceTo(position)<1e-6)
  const walk = guest.walk.route.points, returned = walk.at(-1)
  assert.deepEqual([returned.x,returned.z],[boarding.x,boarding.z])
  assert.ok(returned.at<route.points.at(-1).at)
  assert.ok(!guest.walk.route.targets.includes(line))
  assert.ok(Number.isFinite(visit.exit.start) && visit.exit.start>=returned.at-1e-6)
  assert.equal(visits.book.walkDelay(walk,guest),0)
  tick(returned.at-.1,.639)
  assert.ok(car.visible && car.position.distanceTo(parked)<1e-6)
  assert.ok(guest.person.root.visible)
  tick(visit.exit.start+visit.exit.drive.duration+.1,.639)
  assert.equal(visit.stop.bays[visit.bay],undefined)
  assert.equal(visits.book.walkDelay(walk),0)
})

test('removing an occupied tavern sends its guest back without opening a missing door', () => {
  const {visits,visit,guest,tick,arrival} = lastArrival(tavern,1)
  tick(arrival+600)
  assert.equal(guest.stay.phase,'inside')
  visits.index([lot],[lot])
  tick(arrival+601)
  assert.equal(guest.stay.phase,'checkout')
  assert.ok(Number.isFinite(visit.exit.start))
  tick(guest.walk.start+1)
  assert.equal(visits.doorOpen(tavern.x,tavern.z),0)
  tick(visit.exit.start+visit.exit.drive.duration+.1)
  assert.equal(visits.active.length,0)
})

function parkingStreets(rows) {
  const east = rows.flatMap(z => [{...lot,z},{...lot,x:120,z,turn:3}])
  return [...east,...east.map(p => ({...p,x:-p.x,turn:4-p.turn}))]
}
const morningLots = [...parkingStreets([-98,-74,-90,-82]),...[64,88,-64,-88].flatMap(x => [
  {...lot,x,z:-20,turn:0},{...lot,x,z:-4,turn:2},
])]

function exerciseFullRooms(direct) {
  assert.deepEqual([0,1,8,9,11,12,16,32].map(capacityFor),[0,2,16,18,22,24,24,24])
  assert.equal(activeCapacity,32)
  assert.equal(returnCapacity,16)
  const lots = parkingStreets([-98,-74])
  const visitCapacity = capacityFor(lots.length)
  const visits = setup()
  visits.index(lots,[...lots,tavern])
  const outside = new OrthographicCamera(-1,1,1,-1,.1,1200)
  // A mixed party can occupy both budgets. Once everyone is back, the
  // departing car keeps one slot until it reaches the tunnel.
  function groups(capacity=visitCapacity) {
    for (const visit of visits.active) {
      const away = visit.passengers.filter(p => !p.returned)
      if (away.length) {
        assert.equal(visit.ordinary,away.some(p => !p.stay || p.stay.phase==='approach'))
        assert.equal(visit.returning,away.some(p => p.stay?.phase==='checkout'))
      } else assert.equal(Number(visit.ordinary)+Number(visit.returning),1)
    }
    const ordinary = visits.active.filter(v => v.ordinary)
    const checkingOut = visits.active.filter(v => v.returning)
    assert.ok(checkingOut.length<=returnCapacity && ordinary.length<=capacity)
    assert.ok(new Set([...ordinary,...checkingOut]).size<=activeCapacity)
    const coaches = visits.active.filter(v => v.style>=24)
    assert.ok(coaches.length<=4)
    assert.ok(coaches.every(v => v.ordinary && !v.returning && v.passengers.length===5))
    return {ordinary,checkingOut}
  }
  let extra, now = 14, peakSleeping = 0, peakOrdinaryWithFullRooms = 0
  const session = visits.session
  // In the evening only half of the cars ask for a room, after their tour.
  // Each of the four lots near the inn lodges a single car before 23:00, so
  // allow until 22:00 for the last bed.
  for (;now<(direct ? 1800 : 7200);now++) {
    // For the direct bookings, keep all four guests until the third
    // morning and let ordinary traffic resume at the first 06:00.
    const night = Number(!direct || peakSleeping<4)
    const clock = !direct ? 20*3600 : night ? closes : daySeconds+opens
    if (direct) visits.session = night ? (stays[2][0]-Math.imul(visits.serial,0x9e3779b1))>>>0 : session
    const day = estateDay(clock+now,night)
    visits.tick(now,day.second,night,outside,15,1,undefined,day)
    const guests = visits.active.flatMap(v => v.passengers).filter(p => p.stay)
    const sleeping = guests.filter(p => p.stay.phase==='inside')
    assert.ok(guests.length<=4)
    if (!direct) {
      const lodged = new Set(guests.map(p => p.visit))
      assert.equal(new Set([...lodged].map(v => v.stop)).size,lodged.size)
    }
    assert.ok(sleeping.every(({visit:v}) => v.stop.bays[v.bay]===v && v.exit.start===Infinity))
    const {ordinary} = groups()
    if (direct && night) {
      assert.ok(ordinary.every(v => v.passengers.every(p => p.stay?.phase==='approach')))
      if (sleeping.length===4) assert.equal(ordinary.length,0)
    }
    peakSleeping = Math.max(peakSleeping,sleeping.length)
    if (sleeping.length===4) peakOrdinaryWithFullRooms = Math.max(peakOrdinaryWithFullRooms,ordinary.length)
    if (sleeping.length!==4) continue
    const overnightCars = new Set(sleeping.map(p => p.visit))
    for (const v of overnightCars) assert.ok(!v.ordinary && !v.returning)
    assert.equal(visits.active.length,overnightCars.size+ordinary.length)
    assert.ok(visits.active.length<=lots.length*2)
    // Keep at least the original eight concurrent ordinary visits. The
    // sleepers still occupy their bays among the sixteen physical spaces.
    if (ordinary.length<8) continue
    extra = ordinary.find(v => v.arrived && v.passengers.every(p => !p.stay))
    if (extra) break
  }
  assert.equal(peakSleeping,4)
  assert.ok(peakOrdinaryWithFullRooms>=8)
  assert.ok(extra && Number.isFinite(extra.exit.start))
  // Offer new destinations away from the departing guests' manoeuvres.
  const expanded = capacityFor(morningLots.length)
  visits.index(morningLots,[...morningLots,tavern])
  let concurrent = false, grew = false
  for (let elapsed=1;elapsed<=240;elapsed++) {
    const day = estateDay(3*daySeconds+opens+elapsed,0)
    visits.tick(now+elapsed,day.second,0,outside,15,1,undefined,day)
    const {ordinary,checkingOut} = groups(expanded)
    if (ordinary.length>visitCapacity) grew = true
    if (ordinary.length>visitCapacity && checkingOut.length>0) concurrent = true
  }
  assert.ok(grew,'new ordinary visits must use the expanded capacity')
  assert.ok(concurrent,'checkout traffic must not take ordinary dispatch slots')
  removeLots(visits,now+241,outside)
}

test('four sleepers keep their bays while ordinary traffic continues at 20:00', () => exerciseFullRooms(false))
test('four direct bookings keep their bays when ordinary traffic resumes at 06:00', () => exerciseFullRooms(true))

// Isolate the admission limits from path contention. Fill distinct bays
// with counting fixtures whose passengers are waiting to start walking.
// Only the sleeping party and the new arrival use the real passage book.
function capacityFrame({ordinary,returns,mixed=0,sleep=false,coaches=0}) {
  const {visits,visit,guest,tick,arrival} = lastArrival(tavern,1,stays[sleep ? 1 : 0][0])
  tick(arrival+600)
  assert.equal(guest.stay.phase,'inside')
  const now = arrival+daySeconds
  // Only the four-coach case draws another coach. Give its western lot
  // ten local kinds so only the fleet limit can turn that draw into a car.
  const sights = coaches ? ['C','L','F','M','I','P','lamp','bench','fountain','statue']
    .map((kind,i) => ({kind,x:-152+8*(i%4),z:-98+8*Math.floor(i/4),turn:i%4,
      ...(i<6 ? {index:0} : {instanceId:i})})) : []
  visits.index(morningLots,[...morningLots,tavern,...sights])
  const stops = [...visits.stops.values()]
  const destination = stops.find(s => s.lot.x===-160 && s.lot.z===-98)
  if (coaches) assert.equal(destination.allowCoach,true)
  for (const s of stops) s.due = s===destination ? now : Infinity
  const slots = stops.filter(s => s!==destination && s!==visit.stop)
    .flatMap(stop => [0,1].map(bay => ({stop,bay})))
  const fixtures = []
  const reserved = [visit.entry,visit.exit]
  function occupy(isOrdinary,isReturning,coach=false) {
    const {stop,bay} = slots.shift()
    // The drive's endpoint defines the parked footprint. Each counting
    // fixture must occupy its own bay throughout the admission frame.
    const inbound = parkingDrive(stop.lot,bay,false)
    const outbound = parkingDrive(stop.lot,bay,true)
    const previous = fixtures.at(-1)
    const enter = previous ? previous.entry.start+previous.entry.drive.duration+1 : now-daySeconds/2
    const leave = previous ? previous.exit.start+previous.exit.drive.duration+1 : now+3600
    const entry = {drive:inbound,start:nextDriveTime(inbound,enter,reserved)}
    const exit = {drive:outbound,start:nextDriveTime(outbound,leave,reserved)}
    assert.ok(entry.start+inbound.duration<now && Number.isFinite(exit.start))
    reserved.push(entry,exit)
    const v = {...visit,stop,bay,car:undefined,style:coach ? 24 : 0,
      ordinary:isOrdinary,returning:isReturning,entry,exit}
    const passenger = checkout => ({
      ...guest,visit:v,revision:visits.revision,walk:{...guest.walk,start:now+1},
      stay:checkout ? {...guest.stay,phase:'checkout'} : undefined,
    })
    v.passengers = isOrdinary ? Array.from({length:coach ? 5 : 1},() => passenger(false)) : []
    if (isReturning) v.passengers.push(passenger(true))
    stop.bays[bay] = v
    fixtures.push(v)
  }
  for (let i=0;i<ordinary;i++) occupy(true,false,i<coaches)
  for (let i=0;i<returns;i++) occupy(false,true)
  for (let i=0;i<mixed;i++) occupy(true,true)
  visits.active.push(...fixtures)
  const serial = visits.serial
  visits.next = now
  // Force the next draw into the coach band when four coaches are present.
  visits.session = ((coaches ? 24 : 28)-Math.imul(serial+1,0x9e3779b1))>>>0
  const day = estateDay(daySeconds+opens,0)
  const outside = new OrthographicCamera(-1,1,1,-1,.1,1200)
  visits.tick(now,day.second,0,outside,15,1,undefined,day)
  assert.ok(fixtures.every(v => v.stop.bays[v.bay]===v && visits.active.includes(v)))
  const incoming = visits.active.find(v => v.stop===destination)
  assert.equal(visits.serial-serial,Number(!!incoming))
  const active = visits.active.filter(v => v.ordinary || v.returning)
  assert.ok(active.length<=32)
  assert.ok(active.filter(v => v.ordinary).length<=24)
  assert.ok(active.filter(v => v.returning).length<=16)
  assert.ok(active.filter(v => v.style>=24).length<=4)
  assert.equal(visit.stop.bays[visit.bay],visit)
  const out = guest.stay.phase==='checkout'
  if (out) {
    assert.ok(visit.returning && !visit.ordinary)
    assert.equal(visits.book.walkDelay(guest.walk.route.points,guest),0)
    assert.ok(visits.book.walkDelay(guest.walk.route.points)>0)
    assert.ok(Number.isFinite(visit.exit.start) && visit.exit.start>=guest.walk.start+guest.walk.route.duration-1e-6)
  } else {
    assert.equal(guest.stay.phase,'inside')
    assert.ok(!visit.returning && !visit.ordinary)
    assert.equal(visit.exit.start,Infinity)
    assert.equal(visit.checkoutSince,sleep ? undefined : now)
  }
  if (incoming) {
    assert.equal(visits.book.driveDelay(incoming.entry,incoming),0)
    assert.equal(visits.book.parkedDelay(incoming.entry,incoming.exit,incoming),0)
    for (const p of incoming.passengers) assert.equal(visits.book.walkDelay(p.walk.route.points,p),0)
  }
  const result = [out,!!incoming,active.length]
  removeLots(visits,now+.1,outside)
  assert.equal(visits.book.entries.size,0)
  return result
}

test('one mixed car uses one shared slot and checkout gets the last slot before dispatch', () => {
  // [checked out, new car booked, total active vehicles]
  assert.deepEqual(capacityFrame({ordinary:22,returns:7,mixed:1}),[true,true,32])
  assert.deepEqual(capacityFrame({ordinary:22,returns:8,mixed:1}),[true,false,32])
  assert.deepEqual(capacityFrame({ordinary:22,returns:9,mixed:1}),[false,false,32])
  assert.deepEqual(capacityFrame({ordinary:22,returns:8,mixed:1,sleep:true}),[false,true,32])
})

test('ordinary, checkout and coach limits apply independently inside the shared limit', () => {
  assert.deepEqual(capacityFrame({ordinary:23,returns:0,mixed:1}),[true,false,25])
  assert.deepEqual(capacityFrame({ordinary:14,returns:15,mixed:1}),[false,true,31])
  assert.deepEqual(capacityFrame({ordinary:4,returns:0,coaches:4}),[true,true,6])
})

test('both bays receive cars, a hidden visit resumes at traffic time and removing the lot clears all actors', () => {
  const visits = setup()
  const outside = new OrthographicCamera(-1,1,1,-1,.1,1200)
  const bays = new Set()
  for (let t=14;t<360;t+=.5) {
    visits.tick(t,opens+t,0,camera,15)
    for (const node of visits.root.children) {
      if (!node.visible || node.name==='visitor') continue
      const {x,y,z} = node.position
      if (Math.abs(y-.22)<1e-6 && Math.abs(x-(lot.x+.5+parkedZ))<1e-6) {
        const side = z-(lot.z+.5)
        assert.ok(Math.abs(side+bayOffset(side>0 ? 0 : 1))<1e-6)
        bays.add(Math.sign(side))
      }
    }
    if (bays.size!==2 || !visits.root.children.some(node => node.name==='visitor' && node.visible)) continue
    assert.equal(visits.tick(t+.01,opens+t,0,outside,15),false)
    assert.equal(visits.tick(t+.02,opens+t,0,camera,15),true)
    removeLots(visits,t+.03)
    assert.equal(visits.tick(t+3600,opens+t+3600,0,camera,15),false)
    return
  }
  assert.fail('both bays must park a car and let a visitor out')
})

// A dispatch may roll back several tentative bookings. Join the car and
// passenger reservations only after the tick has committed the whole party.
function monitoredBook() {
  return new class extends PassageBook {
    updates = []
    booked = new Map()
    set(owner,walk,drives=[],lineVisits=[]) {
      super.set(owner,walk,drives,lineVisits)
      if (typeof owner!=='string') this.booked.set(owner,{walk,drives,lineVisits})
    }
    remove(owner) {
      super.remove(owner)
      this.booked.delete(owner)
    }
    record(active) {
      for (const key of this.booked.keys()) {
        assert.ok(active.includes(key) || active.some(v => v.passengers.includes(key)),
          'a rejected or retired party left a reservation behind')
      }
      for (const visit of active) {
        const car = this.booked.get(visit)
        assert.equal(car.walk.length,0)
        const {drives} = car
        assert.equal(drives.length,2)
        assert.equal(drives[0],visit.entry)
        assert.equal(drives[1],visit.exit)
        for (const owner of visit.passengers) {
          if (owner.returned) continue
          const booking = this.booked.get(owner)
          assert.equal(booking.drives.length,0)
          assert.equal(booking.walk,owner.walk.route.points)
          const previous = this.updates.findLast(update => update.owner===owner)
          if (previous?.walk===booking.walk && previous.drives[1]===visit.exit) continue
          this.recordWalk(owner,booking.walk,drives,booking.lineVisits)
        }
      }
    }
    recordWalk(owner,walk,drives,lineVisits) {
      // Multiple annotations at the same position are a single pause,
      // even if one belongs to the preceding tour or a crossing wait.
      let anchor = walk[0]
      for (const point of walk) {
        if (Math.hypot(point.x-anchor.x,point.z-anchor.z)>1e-7) anchor = point
        assert.ok(point.at-anchor.at<=3+1e-6,
          `reservation at (${point.x},${point.z}) lasted ${point.at-anchor.at}s`)
      }
      this.updates.push({owner,walk,drives,lineVisits})
    }
  }()
}

// A sightseeing pause can last just as long as a photograph. Identify
// the latter from the booked pose before checking the flash in the scene.
function takingPhoto(owner,a,b) {
  if (!b || a.x!==b.x || a.z!==b.z) return false
  const pose = owner.walk.route.sample((a.at+b.at)/2-owner.walk.start)
  if (!pose.photo) return false
  assert.equal(pose.photo,1)
  assert.ok(pose.target && Math.abs(b.at-a.at-2.2)<1e-6)
  return true
}

function visitLegs(walk,place) {
  const {x,z} = inspectionStop(place)
  const stops = walk.flatMap((p,i) =>
    p.x===x && p.z===z && walk[i+1]?.x===x && walk[i+1].z===z ? [i] : [])
  assert.ok(stops.length>=2)
  return walk.slice(stops[0],stops.at(-1)+2)
}

test('a booked inspection diverts a day visitor to another line and the new booking leaves with its owner', () => {
  const book = monitoredBook(), visits = setup(book)
  const busy = {kind:'C',index:0,x:152,z:-98,turn:1}
  const free = {...busy,index:1,x:136}
  const start = nextDriveTime(parkingDrive(lot,0,false),14,[])
  const inspection = {role:'inspection',line:busy,from:start,to:start+240}
  book.set('field',[],undefined,[inspection])
  visits.index([lot],[lot,busy,free])
  assert.ok(visits.tick(start,closes-1,1,camera,15))
  const {walk,owner,lineVisits} = book.updates[0]
  const tour = visitLegs(walk,free)
  assert.deepEqual(lineVisits,[{role:'visitor',line:free,from:tour[0].at,to:tour.at(-1).at}])
  assert.deepEqual(lineVisits,owner.walk.route.lineVisits)
  const probe = {...lineVisits[0],role:'inspection'}
  assert.equal(book.lineAvailable(probe),false)
  removeLots(visits,start+.1)
  assert.ok(book.lineAvailable(probe))
  assert.equal(book.lineAvailable({...inspection,role:'visitor'}),false)
})

test('a car waits through both variable-length reservations and leaves only after the visitor is back', () => {
  const book = monitoredBook()
  const visits = setup(book)
  const places = [152,136].map(x => ({kind:'lamp',x,z:-98,turn:1}))
  visits.index([lot],[lot,...places])
  const start = nextDriveTime(parkingDrive(lot,0,false),14,[])
  // Close after this departure so no second party joins the scene.
  assert.ok(visits.tick(start,closes-1,1,camera,15))
  const car = visits.root.children[0]
  const {owner,walk,drives:[entry,exit]} = book.updates[0]
  const arrival = entry.start+entry.drive.duration
  const tick = t => visits.tick(t,closes-1+t-start,1,camera,15)
  tick(arrival)
  const parked = car.position.clone()
  function atDoor(t) {
    assert.ok(tick(t))
    const person = visits.root.children.find(node => node.name==='visitor' && node.visible)
    assert.deepEqual([person.position.x,person.position.y,person.position.z],[walk[0].x,0,walk[0].z])
    const local = car.worldToLocal(person.position.clone())
    assert.ok(Math.abs(local.x)<1e-6 && Math.abs(local.z)>=1.25+1.35)
    assert.ok(Math.abs(person.position.z-lot.z-.5-4)<1e-6)
    assert.ok(car.visible && car.position.distanceTo(parked)<1e-6)
    const probe = [{x:person.position.x,z:person.position.z,at:t}]
    assert.ok(book.walkDelay(probe)>0)
    assert.equal(book.walkDelay(probe,owner),0)
    return person
  }
  const passenger = atDoor(walk[0].at+.1)
  const tours = places.map(place => visitLegs(walk,place)).sort((a,b) => a[0].at-b[0].at)
  let total = 0
  for (const tour of tours) {
    const duration = tour.at(-1).at-tour[0].at
    // The final circuit can be clipped at a fractional second to fit the return.
    assert.ok(duration>=60-1e-6 && duration<=180+1e-6)
    total += duration
    let moving = false, flashes = 0
    for (let i=1;i<tour.length;i++) {
      const a = tour[i-1], b = tour[i], span = b.at-a.at
      const walking = a.x!==b.x || a.z!==b.z
      if (walking) moving = true
      else assert.ok(span<=3+1e-6)
      const photo = takingPhoto(owner,a,b)
      const offsets = photo ? [.1,.7,.949,.96,1.1,1.249,1.25,1.5,2.1] : [span/2]
      for (const dt of offsets) {
        const t = a.at+dt, x = a.x+(b.x-a.x)*dt/span, z = a.z+(b.z-a.z)*dt/span
        const probe = [{x,z,at:t}]
        assert.ok(book.walkDelay(probe)>0)
        assert.equal(book.walkDelay(probe,owner),0)
        assert.ok(tick(t))
        const person = visits.root.children.find(node => node.name==='visitor' && node.visible)
        assert.ok(Math.hypot(person.position.x-x,person.position.z-z)<1e-6)
        const lit = person.getObjectByName('visitor-flash').visible
        if (lit && dt===.96) flashes++
        assert.equal(lit,photo && dt>=.95 && dt<1.25)
        assert.equal(visits.flashes.length,lit ? 1 : 0)
        if (lit) assert.equal(visits.flashes[0],person.getObjectByName('visitor-flash-light'))
        assert.ok(car.visible && car.position.distanceTo(parked)<1e-6)
      }
    }
    assert.ok(moving && flashes>=2)
  }
  const returned = walk.at(-1)
  assert.ok(returned.at-arrival>total)
  assert.ok(exit.start+1e-6>=returned.at)
  assert.deepEqual([returned.x,returned.z],[walk[0].x,walk[0].z])
  const person = atDoor(returned.at-.1)
  assert.equal(person,passenger)
  tick(exit.start+.5)
  assert.equal(person.visible,false)
  assert.ok(car.position.distanceTo(parked)>1e-6)
  assert.equal(tick(exit.start+exit.drive.duration+.1),false)
  assert.equal(book.walkDelay(walk),0)
})

test('a night flash follows the light level and clears on the next rendered pose', () => {
  const book = monitoredBook()
  const visits = setup(book)
  const place = {kind:'lamp',x:144,z:-98,turn:1}
  visits.index([lot],[lot,place])
  const start = nextDriveTime(parkingDrive(lot,0,false),14,[])
  visits.tick(start,closes-1,1,camera,15)
  const {owner,walk} = book.updates[0]
  const tour = visitLegs(walk,place)
  const shot = tour.find((p,i) => takingPhoto(owner,p,tour[i+1]))
  assert.ok(shot)
  const shutter = shot.at+.95
  function flash(dt,night) {
    const t = shutter+dt
    visits.tick(t,closes-1+t-start,night,camera,15)
    const person = visits.root.children.find(node => node.name==='visitor' && node.visible)
    const light = person.getObjectByName('visitor-flash-light')
    assert.ok(light instanceof LocalEmitter && !light.isPointLight && light.distance>0)
    assert.equal(light.visible,person.getObjectByName('visitor-flash').visible)
    assert.equal(light.visible,light.intensity>0)
    assert.equal(visits.flashes.length,light.visible ? 1 : 0)
    if (light.visible) assert.equal(visits.flashes[0],light)
    return light.visible
  }
  assert.equal(flash(-.001,1),false)
  assert.equal(flash(.005,0),false)
  assert.equal(flash(.01,.001),false)
  assert.equal(flash(.02,1),true)
  const light = visits.flashes[0], peak = light.intensity
  const outside = new OrthographicCamera(-1,1,1,-1,.1,1200)
  visits.tick(shutter+.025,closes+shutter-start,1,outside,15)
  assert.equal(visits.flashes.length,0)
  assert.equal(light.intensity,0)
  assert.equal(flash(.028,1),true)
  assert.equal(flash(.04,1),true)
  assert.equal(light.intensity,peak)
  assert.equal(flash(.05,.5),true)
  assert.equal(light.intensity,peak*.5)
  assert.equal(flash(.06,1),true)
  assert.equal(light.intensity,peak)
  assert.equal(flash(.18,1),true)
  assert.ok(light.intensity>0 && light.intensity<peak)
  assert.equal(flash(.3,1),false)
  assert.equal(flash(1,1),false)
  visits.index([],[])
})

function reserveVisit(places) {
  const book = monitoredBook(), visits = setup(book)
  visits.index([lot],[lot,...places])
  const start = nextDriveTime(parkingDrive(lot,0,false),14,[])
  const tick = t => visits.tick(t,closes-1+t-start,1,camera,15)
  assert.ok(tick(start))
  return {book,visits,tick,initial:book.updates[0]}
}

test('reclaiming successive sights interrupts an ordinary stop and a live flash, then releases the bay', () => {
  const places = [152,136].map(x => ({kind:'lamp',x,z:-98,turn:1}))
  const {book,visits,tick,initial} = reserveVisit(places)
  const {owner} = initial
  const [entry] = initial.drives, origin = initial.walk[0]
  const [first,second] = places.map(place => ({place,tour:visitLegs(initial.walk,place)}))
    .sort((a,b) => a.tour[0].at-b.tour[0].at)
  function pause(tour,photo) {
    for (let i=1;i<tour.length;i++) {
      const a = tour[i-1], b = tour[i]
      if (a.x===b.x && a.z===b.z && takingPhoto(owner,a,b)===photo) return (a.at+b.at)/2
    }
    assert.fail('expected a booked '+(photo ? 'photo' : 'look around'))
  }
  const look = pause(first.tour,false)
  assert.ok(tick(look))
  const person = owner.person.root, car = owner.visit.car.root, parked = car.position.clone()
  let cameraPose
  const update = owner.person.update
  owner.person.update = function (...args) {
    cameraPose = args[2]
    return update.apply(this,args)
  }
  function interrupt(now,remaining) {
    const position = person.position.clone(), previous = book.updates.at(-1)
    visits.index([lot],[lot,...remaining])
    assert.ok(tick(now))
    const current = book.updates.at(-1)
    assert.notEqual(current,previous)
    assert.equal(current.owner,owner)
    assert.equal(current.drives[0],entry)
    assert.equal(owner.walk.start,origin.at)
    assert.deepEqual(current.walk,owner.walk.route.points)
    assert.equal(current.drives[1],owner.visit.exit)
    if (!remaining.length) assert.ok(current.walk.at(-1).at<previous.walk.at(-1).at)
    else assert.ok(current.walk.at(-1).at<=owner.returnAt+1e-6)
    assert.notDeepEqual(current.walk,previous.walk)
    assert.equal(book.walkDelay(current.walk,owner),0)
    assert.equal(book.driveDelay(owner.visit.exit,owner.visit),0)
    assert.equal(book.parkedDelay(entry,owner.visit.exit,owner.visit),0)
    assert.ok(person.visible && person.position.distanceTo(position)<1e-6)
    assert.equal(cameraPose,0)
    assert.equal(owner.person.flashLight.visible,false)
    assert.equal(owner.person.flashLight.intensity,0)
    assert.equal(visits.flashes.length,0)
    assert.ok(tick(now+.01))
    assert.ok(person.position.distanceTo(position)>0)
    assert.ok(car.visible && car.position.distanceTo(parked)<1e-6)
    return current
  }
  // Re-index cloned decorations and add an unrelated one after arrival.
  visits.index([lot],[lot,...places.map(p => ({...p})),{...first.place,x:144}])
  assert.ok(tick(look))
  assert.equal(book.updates.length,1)
  assert.equal(cameraPose,0)
  const redirected = interrupt(look,[second.place])
  const photo = pause(visitLegs(redirected.walk,second.place),true)
  assert.ok(tick(photo))
  assert.equal(cameraPose,1)
  assert.equal(visits.flashes[0],owner.person.flashLight)
  const returning = interrupt(photo,[])
  // Restore the very same item inside the cancelled flash window.
  visits.index([lot],[lot,second.place])
  assert.ok(tick(photo+.02))
  assert.equal(cameraPose,0)
  assert.equal(visits.flashes.length,0)
  assert.equal(book.updates.at(-1),returning)
  const returned = returning.walk.at(-1), exit = returning.drives[1]
  assert.deepEqual([returned.x,returned.z],[origin.x,origin.z])
  assert.ok(Math.abs(exit.start-nextDriveTime(exit.drive,returned.at,[]))<1e-6)
  assert.ok(tick(returned.at-.1))
  assert.ok(person.visible && Math.hypot(person.position.x-origin.x,person.position.z-origin.z)<1e-6)
  assert.ok(car.visible && car.position.distanceTo(parked)<1e-6)
  assert.ok(tick(exit.start+.5))
  assert.ok(!person.visible && car.position.distanceTo(parked)>1e-6)
  assert.equal(tick(exit.start+exit.drive.duration+.1),false)
  assert.equal(book.walkDelay(returning.walk),0)
})

test('a pedestrian blocking an early return keeps the old reservation intact until a safe retry', () => {
  const place = {kind:'lamp',x:144,z:-98,turn:1}
  const {book,visits,tick,initial} = reserveVisit([place])
  const {owner,walk} = initial
  const tour = visitLegs(walk,place)
  const i = tour.findIndex((p,i) => takingPhoto(owner,p,tour[i+1]))
  assert.ok(i>=0)
  const now = (tour[i].at+tour[i+1].at)/2
  assert.ok(tick(now))
  assert.equal(visits.flashes.length,1)
  const {route} = owner.walk
  const back = route.replan(now,new Map(),true)
  assert.ok(back)
  const door = back.points.at(-1)
  const stop = tour[i+1]
  const j = tour.findIndex((p,j) => j>i+1 && (p.x!==stop.x || p.z!==stop.z))
  assert.ok(j>i+1)
  const departed = tour[j-1].at, next = tour[j]
  const yaw = Math.atan2(next.x-stop.x,next.z-stop.z)
  // Bay 0 opens onto the positive-Z verge. Leave room for the parked
  // car, but not a second pedestrian during the new boarding fade.
  const staff = [now,Math.max(tour.at(-1).at,door.at+2)].map(at => ({x:door.x,z:door.z+.5,at}))
  assert.equal(book.walkDelay(staff),0)
  book.set('staff',staff)
  assert.ok(book.walkDelay(back.points,owner)>0)
  visits.index([lot],[lot])
  // Keep the reservation across the failed retry. The shutter must stay
  // cancelled even in the route pose, before the renderer filters lights.
  const moving = departed+Math.min(.05,(next.at-departed)/2)
  for (const t of [now,now+.05,stop.at-.05,moving]) {
    assert.ok(tick(t))
    const pose = route.sample(t-owner.walk.start)
    assert.deepEqual([pose.target,pose.photo,pose.flash],[undefined,0,0])
    assert.equal(visits.flashes.length,0)
    assert.equal(owner.person.flashLight.intensity,0)
    const person = owner.person.root
    const f = Math.max(0,(t-departed)/(next.at-departed))
    const x = stop.x+(next.x-stop.x)*f, z = stop.z+(next.z-stop.z)*f
    assert.ok(person.visible && Math.hypot(person.position.x-x,person.position.z-z)<1e-6)
    if (t>=stop.at-.05) assert.ok(Math.cos(person.rotation.y-yaw)>.999)
  }
  assert.equal(book.updates.length,1)
  assert.equal(owner.walk.route,route)
  assert.equal(owner.visit.exit,initial.drives[1])
  assert.ok(book.walkDelay(walk)>0)
  assert.equal(book.walkDelay(walk,owner),0)
  book.remove('staff')
  // The older request takes the clear direct route before another stroll.
  for (let t=Math.max(moving+.25,now+6);t<tour.at(-1).at && book.updates.length===1;t+=.25) tick(t)
  assert.equal(book.updates.length,2)
  assert.equal(book.updates[1].owner,owner)
  assert.ok(book.updates[1].walk.at(-1).at<walk.at(-1).at)
  assert.equal(book.walkDelay(book.updates[1].walk,owner),0)
  visits.index([],[])
})

test('cached surfaces receive the lantern and every active flash without baking or retaining the lights', () => {
  // Inspect the render passes and shared instance buffer without a WebGL context.
  const scene = new Scene(), sun = new DirectionalLight(), bg = new Color()
  const passes = []
  let target = null, rejectBackdrop = false
  const renderer = {
    debug:{}, shadowMap:{enabled:false}, domElement:{width:400,height:300},
    capabilities:{maxTextureSize:2048,maxSamples:0},
    getContext:() => ({
      FRAMEBUFFER_COMPLETE:1,
      checkFramebufferStatus:() => rejectBackdrop && target.textures.length>1 ? 0 : 1,
    }),
    getRenderTarget:() => target,
    setRenderTarget(value) { target = value },
    render(root,view) {
      const pass = {view,cached:false}
      root.traverseVisible(node => {
        assert.ok(!node.isPointLight)
        if (node.material?.uniforms?.combined && node.material.uniforms.toSun) pass.cached = true
        if (node.geometry?.attributes.source) pass.batch = node.geometry
      })
      if (target && root===scene) sun.shadow.map = {texture:new Texture(),dispose() {}}
      passes.push(pass)
    },
  }
  const backdrop = new Backdrop(renderer,scene,sun)
  const lantern = new LocalEmitter(0xffddaa,2,9,2)
  const flashes = Array.from({length:capacityFor(16)},(_,i) => new LocalEmitter(0xffffff,i+1,7,1.5))
  const carrier = new Group()
  carrier.position.set(62,2,-110)
  carrier.rotation.y = .52
  flashes.forEach((flash,i) => flash.position.set(i,.25,.5))
  carrier.add(...flashes)
  backdrop.live(lantern,carrier)
  function draw(active) {
    passes.length = 0
    backdrop.prepare(camera,0,1,0,0,0,[0,-1,0],0)
    backdrop.draw(camera,100,0,0,bg,'traffic',16,lantern,active)
    return passes.at(-1).batch
  }
  function assertBatch(batch,lights) {
    assert.equal(batch.instanceCount,lights.length)
    const {source,strength,colorDecay} = batch.attributes
    // The light pass follows the final camera, not the padded bake.
    const view = passes.at(-2).view
    for (const [i,light] of lights.entries()) {
      const uv = light.getWorldPosition(new Vector3()).project(view).multiplyScalar(.5).addScalar(.5)
      assert.ok(uv.distanceTo(new Vector3().fromBufferAttribute(source,i))<1e-6)
      assert.equal(source.getW(i),light.distance)
      assert.equal(strength.getX(i),light.intensity)
      assert.deepEqual([colorDecay.getX(i),colorDecay.getY(i),colorDecay.getZ(i)],light.color.toArray().map(Math.fround))
      assert.equal(colorDecay.getW(i),light.decay)
    }
  }
  const batch = draw(flashes)
  assert.equal(passes.length,3)
  assert.equal(passes[0].batch,undefined)
  assert.equal(passes[1].cached,true)
  assertBatch(batch,[lantern,...flashes])
  const buffer = batch.attributes.source.data
  for (const light of flashes) light.visible = false
  const single = draw([])
  assert.equal(passes.length,2)
  assertBatch(single,[lantern])
  assert.equal(single.attributes.source.data,buffer)
  assert.equal(single.attributes.colorDecay.data,buffer)
  lantern.visible = false
  assert.equal(draw([]),undefined)
  assert.equal(passes.length,1)
  // Reject the two-colour backdrop but allow the single-colour live capture.
  rejectBackdrop = true
  backdrop.resample()
  flashes[0].visible = true
  assertBatch(draw([flashes[0]]),[flashes[0]])
  assert.equal(passes.length,2)
  assert.equal(passes[0].cached,false)
})

test('a shared pedestrian reservation delays the car and a layout edit replaces the visit without changing owners', () => {
  const book = monitoredBook()
  const visits = setup(book)
  const drive = parkingDrive(lot,0,false)
  const start = nextDriveTime(drive,14,[])
  const {x,z} = drive.sample(drive.duration/2)
  book.set('staff',[{x,z,at:start},{x,z,at:start+drive.duration}])
  const outside = new OrthographicCamera(-1,1,1,-1,.1,1200)
  visits.tick(start,opens,0,outside,15)
  const initial = book.updates[0]
  const [entry,exit] = initial.drives
  assert.ok(entry.start>start)
  assert.equal(book.driveDelay(entry,initial.owner.visit),0)
  assert.ok(exit.start+1e-6>=initial.walk.at(-1).at)
  assert.ok(book.walkDelay(initial.walk)>0)
  assert.equal(book.walkDelay(initial.walk,initial.owner),0)
  visits.tick(entry.start,opens+20,0,outside,15)
  visits.index([lot],[lot,{kind:'farmField',x:152,z:-98,turn:0}])
  visits.tick(entry.start+drive.duration+.01,closes,0,camera,15)
  const revisions = book.updates.filter(r => r.owner===initial.owner)
  assert.equal(revisions.length,2)
  assert.equal(revisions[1].drives[0],entry)
  assert.notDeepEqual(revisions[1].walk,initial.walk)
  assert.equal(book.walkDelay(initial.walk,initial.owner),0)
  removeLots(visits,entry.start+drive.duration+.02)
  assert.equal(book.walkDelay(revisions[1].walk),0)
  assert.equal(book.walkDelay(initial.walk),0)
})

test('a permanent obstacle cannot leave a partial reservation or starve the next bay', () => {
  const book = monitoredBook()
  const visits = setup(book)
  const drive = parkingDrive(lot,0,false)
  const start = nextDriveTime(drive,14,[])
  const {x,z} = drive.sample(drive.duration/2)
  book.set('demo',[{x,z,at:0},{x,z,at:Number.MAX_SAFE_INTEGER}])
  visits.tick(start,opens,0,camera,15)
  assert.equal(book.updates.length,0)
  book.remove('demo')
  visits.tick(start+6,opens+6,0,camera,15)
  assert.equal(book.updates.length,1)
  const [entry] = book.updates[0].drives
  assert.ok(Math.abs(entry.drive.sample(entry.drive.duration).z-(lot.z+.5-bayOffset(1)))<1e-6)
  visits.index([],[])
})

test('a delayed drive cannot reserve space if the estate clock will close before departure', () => {
  const book = monitoredBook()
  const visits = setup(book)
  const drive = parkingDrive(lot,0,false)
  const start = nextDriveTime(drive,14,[])
  const {x,z} = drive.sample(drive.duration/2)
  book.set('staff',[{x,z,at:start},{x,z,at:start+drive.duration}])
  visits.tick(start,closes-60,1,camera,15,1440)
  assert.equal(book.updates.length,0)
  assert.equal(visits.root.children.length,0)
})
