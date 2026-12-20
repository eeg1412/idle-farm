import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import { Color, DirectionalLight, Group, OrthographicCamera, Scene, Texture, Vector3 } from 'three'
import { createServer } from 'vite'
import { apron, bayOffset, parkedZ } from '../src/harbor/parking-apron.ts'
import { inspectionStop } from '../src/harbor/inspection-paths.ts'
import { tavernDoorZ } from '../src/harbor/tavern-layout.ts'

let server, ParkingVisits, visitCapacity, Backdrop, LocalEmitter, parkingDrive, nextDriveTime, PassageBook
before(async () => {
  server = await createServer({
    configFile: false,
    server: { middlewareMode: true, hmr: false, ws: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  })
  ;({ ParkingVisits, visitCapacity } = await server.ssrLoadModule('/src/harbor/parking-visits.ts'))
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
  return visits
}

test('parking dispatch opens at 06:00, closes at 23:00 and allows started visits to finish', () => {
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

const daySeconds = 86400
function estateDay(clock,night) {
  return {cycleIndex:100+Math.floor(clock/daySeconds), second:clock%daySeconds,
    sunrise:6*3600, sunset:18*3600, night}
}

// Fixed session draws producing one, two and three nights on the first dispatch.
const stays = [[0xcef40044,1],[0x4ef40044,2],[0x8ef40044,3]]
function lastArrival(place,night,session=stays[0][0]) {
  const visits = new ParkingVisits(() => session/0x100000000)
  visits.index([lot],[lot,place])
  const start = nextDriveTime(parkingDrive(lot,0,false),14,[])
  const tick = (now,light=night,day=estateDay(closes-1+now-start,light)) =>
    visits.tick(now,day.second,light,camera,15,1,undefined,day)
  tick(start)
  const [guest] = visits.active
  const arrival = guest.entry.start+guest.entry.drive.duration
  // Shut dispatch after the first car leaves the tunnel.
  tick(arrival)
  return {visits,guest,tick,arrival}
}

test('a visitor only seeks lodging at night and within the parking catchment', () => {
  for (const [place,night] of [[tavern,.639],[{...tavern,x:104},1]]) {
    const {visits,guest,tick} = lastArrival(place,night)
    assert.equal(guest.stay,undefined)
    assert.ok(Number.isFinite(guest.exit.start))
    tick(guest.exit.start+guest.exit.drive.duration+.1)
    assert.equal(visits.active.length,0)
  }
})

test('each stay keeps its original length across midnight and checks out on its own dawn', () => {
  for (const [session,nights] of stays) {
    const {visits,guest,tick,arrival} = lastArrival(tavern,1,session)
    assert.equal(guest.stay.nights,nights)
    assert.equal(guest.stay.checkoutDawn,100+nights)
    tick(arrival+600)
    for (let morning=1;morning<=nights;morning++) {
      visits.index([lot],[lot,{...tavern}])
      const midnight = arrival+3600+(morning-1)*daySeconds
      tick(midnight,1)
      assert.equal(guest.stay.phase,'inside')
      assert.equal(guest.exit.start,Infinity)
      assert.equal(guest.stay.checkoutDawn,100+nights)
      tick(midnight+5*3600,.639)
      assert.equal(guest.stay.phase,morning===nights ? 'checkout' : 'inside')
    }
    assert.ok(Number.isFinite(guest.exit.start))
    visits.index([],[])
  }
})

test('a time jump past the final dawn triggers checkout even if the sky is dark again', () => {
  const {visits,guest,tick,arrival} = lastArrival(tavern,1,stays[2][0])
  tick(arrival+600)
  assert.equal(guest.stay.phase,'inside')
  tick(arrival+601,1,estateDay(2*daySeconds+closes,1))
  assert.equal(guest.stay.phase,'inside')
  tick(arrival+602,1,estateDay(4*daySeconds+closes,1))
  assert.equal(guest.stay.phase,'checkout')
  assert.ok(Number.isFinite(guest.exit.start))
  visits.index([],[])
})

test('the first actual dawn diverts a guest still outside but preserves an ongoing check-in', () => {
  for (const entering of [false,true]) {
    const {visits,guest,tick} = lastArrival(tavern,1,stays[2][0])
    const {start,route} = guest.walk
    const dawn = estateDay(daySeconds+5*3600,.639)
    // The rendered sky is still dark during the blend into morning.
    tick(entering ? route.doorStartsAt+.1 : route.points[1].at,1,dawn)
    if (entering) {
      tick(start+route.duration+.1,1,dawn)
      assert.equal(guest.stay.phase,'inside')
      assert.equal(guest.stay.checkoutDawn,103)
    } else {
      assert.equal(guest.stay,undefined)
      assert.ok(Number.isFinite(guest.exit.start))
    }
    visits.index([],[])
  }
})

test('switching clocks preserves the remaining nights across different calendar origins', () => {
  const {visits,guest,tick,arrival} = lastArrival(tavern,1,stays[2][0])
  tick(arrival+600)
  function advance(elapsed,cycle,night,rate) {
    const day = estateDay(cycle*daySeconds+5*3600,night)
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
  const {visits,guest,tick,arrival} = lastArrival(tavern,.64)
  assert.equal(guest.stay.phase,'approach')
  assert.deepEqual(guest.stay.tavern,tavern)
  const car = guest.car.root, parked = car.position.clone()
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
  assert.equal(guest.exit.start,Infinity)
  assert.equal(guest.stop.bays[guest.bay],guest)
  assert.equal(visits.doorOpen(tavern.x,tavern.z),0)
  assert.ok(!visits.root.children.some(node => node.name==='visitor' && node.visible))
  assert.ok(car.visible && car.position.distanceTo(parked)<1e-6)
  tick(arrival+6*3600,.639)
  assert.equal(guest.stay.phase,'checkout')
  crossing(dz,.639)
  const returned = guest.walk.route.points.at(-1)
  assert.deepEqual([returned.x,returned.z],[boarding.x,boarding.z])
  assert.ok(Number.isFinite(guest.exit.start) && guest.exit.start>=returned.at-1e-6)
  tick(guest.exit.start+guest.exit.drive.duration+.1,.639)
  assert.equal(visits.doorOpen(tavern.x,tavern.z),0)
  assert.equal(visits.active.length,0)
  assert.equal(guest.stop.bays[guest.bay],undefined)
})

test('removing an occupied tavern sends its guest back without opening a missing door', () => {
  const {visits,guest,tick,arrival} = lastArrival(tavern,1)
  tick(arrival+600)
  assert.equal(guest.stay.phase,'inside')
  visits.index([lot],[lot])
  tick(arrival+601)
  assert.equal(guest.stay.phase,'checkout')
  assert.ok(Number.isFinite(guest.exit.start))
  tick(guest.walk.start+1)
  assert.equal(visits.doorOpen(tavern.x,tavern.z),0)
  tick(guest.exit.start+guest.exit.drive.duration+.1)
  assert.equal(visits.active.length,0)
})

test('four sleepers fill one tavern without reducing the eight ordinary visit slots', () => {
  assert.equal(visitCapacity,8)
  const lots = [-98,-90,-82,-74].flatMap(z => [{...lot,z},{...lot,x:120,z,turn:3}])
  const visits = setup()
  visits.index(lots,[...lots,tavern])
  const outside = new OrthographicCamera(-1,1,1,-1,.1,1200)
  let extra, now = 14
  for (;now<1800;now++) {
    const day = estateDay(20*3600+now,1)
    visits.tick(now,day.second,1,outside,15,1,undefined,day)
    const guests = visits.active.filter(v => v.stay)
    const sleeping = guests.filter(v => v.stay.phase==='inside')
    assert.ok(guests.length<=4)
    assert.ok(visits.active.length-sleeping.length<=visitCapacity)
    assert.ok(sleeping.every(v => v.stop.bays[v.bay]===v && v.exit.start===Infinity))
    if (sleeping.length!==4 || visits.active.length!==4+visitCapacity) continue
    extra = visits.active.find(v => !v.stay && v.arrived)
    if (extra) break
  }
  assert.ok(extra && Number.isFinite(extra.exit.start))
  // Offer new destinations away from the departing guests' manoeuvres.
  const morningLots = [...lots,...lots.map(p => ({...p,x:-p.x,turn:4-p.turn}))]
  visits.index(morningLots,[...morningLots,tavern])
  let concurrent = false
  for (let elapsed=1;elapsed<=120;elapsed++) {
    const day = estateDay(3*daySeconds+opens+elapsed,0)
    visits.tick(now+elapsed,day.second,0,outside,15,1,undefined,day)
    const checkingOut = visits.active.filter(v => v.stay?.phase==='checkout')
    const ordinary = visits.active.filter(v => !v.stay)
    assert.ok(checkingOut.length<=8 && ordinary.length<=visitCapacity)
    if (checkingOut.length+ordinary.length>visitCapacity) concurrent = true
  }
  assert.ok(concurrent,'checkout traffic must not take ordinary dispatch slots')
  visits.index([],[])
  assert.equal(visits.active.length,0)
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
    visits.index([],[])
    assert.equal(visits.root.visible,false)
    assert.equal(visits.root.children.length,0)
    assert.equal(visits.tick(t+3600,opens+t+3600,0,camera,15),false)
    return
  }
  assert.fail('both bays must park a car and let a visitor out')
})

// Record the public reservations while still using the real conflict checks.
function monitoredBook() {
  return new class extends PassageBook {
    updates = []
    set(owner,walk,drives) {
      super.set(owner,walk,drives)
      if (drives) {
        // Multiple annotations at the same position are a single pause,
        // even if one belongs to the preceding tour or a crossing wait.
        let anchor = walk[0]
        for (const point of walk) {
          if (Math.hypot(point.x-anchor.x,point.z-anchor.z)>1e-7) anchor = point
          assert.ok(point.at-anchor.at<=3+1e-6,
            `reservation at (${point.x},${point.z}) lasted ${point.at-anchor.at}s`)
        }
        this.updates.push({owner,walk,drives})
      }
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
    assert.ok(Math.abs(duration-Math.round(duration))<1e-6 && duration>=60-1e-6 && duration<=180+1e-6)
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
  const person = owner.person.root, car = owner.car.root, parked = car.position.clone()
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
    assert.equal(current.drives[1],owner.exit)
    assert.ok(current.walk.at(-1).at<previous.walk.at(-1).at)
    assert.equal(book.walkDelay(current.walk,owner),0)
    assert.equal(book.driveDelay(owner.exit,owner),0)
    assert.equal(book.parkedDelay(entry,owner.exit,owner),0)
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
  assert.equal(owner.exit,initial.drives[1])
  assert.ok(book.walkDelay(walk)>0)
  assert.equal(book.walkDelay(walk,owner),0)
  book.remove('staff')
  for (let t=moving+.25;t<tour.at(-1).at && book.updates.length===1;t+=.25) tick(t)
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
  let target = null, complete = true
  const renderer = {
    debug:{}, shadowMap:{enabled:false}, domElement:{width:400,height:300},
    capabilities:{maxTextureSize:2048,maxSamples:0},
    getContext:() => ({FRAMEBUFFER_COMPLETE:1,checkFramebufferStatus:() => complete ? 1 : 0}),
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
  const flashes = Array.from({length:visitCapacity},(_,i) => new LocalEmitter(0xffffff,i+1,7,1.5))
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
  // The live capture remains usable when the GPU rejects the backdrop.
  complete = false
  backdrop.resample()
  flashes[0].visible = true
  assertBatch(draw([flashes[0]]),[flashes[0]])
  assert.equal(passes.length,2)
  assert.equal(passes[0].cached,false)
})

test('a shared pedestrian reservation delays the car and a layout edit replaces the visit under one owner', () => {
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
  assert.equal(book.driveDelay(entry,initial.owner),0)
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
  visits.index([],[])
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
