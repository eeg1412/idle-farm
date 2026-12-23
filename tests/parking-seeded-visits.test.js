import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import { OrthographicCamera } from 'three'
import { createServer } from 'vite'
import { apron } from '../src/harbor/parking-apron.ts'
import { tavernDoorZ } from '../src/harbor/tavern-layout.ts'

let server, ParkingVisits, PassageBook, estateSeed, seededArrivals, stayPlan, parkingDrive, nextDriveTime, dawn
before(async () => {
  server = await createServer({
    configFile:false,
    server:{middlewareMode:true,hmr:false,ws:false,watch:null},
    optimizeDeps:{noDiscovery:true},
  })
  ;({ ParkingVisits } = await server.ssrLoadModule('/src/harbor/parking-visits.ts'))
  ;({ PassageBook } = await server.ssrLoadModule('/src/harbor/passage-book.ts'))
  const timetable = await server.ssrLoadModule('/src/harbor/parking-seed.ts')
  ;({ estateSeed, seededArrivals, stayPlan } = timetable)
  dawn = 6*3600+timetable.dawnOffset
  ;({ parkingDrive, nextDriveTime } = await server.ssrLoadModule('/src/harbor/parking-drive.ts'))
})
after(async () => { await server?.close() })

const lot = {kind:'parking',x:160,z:-98,turn:1,instanceId:1}
const tavern = {kind:'tavern',x:144,z:-98,turn:2,instanceId:2}
const lamp = {kind:'lamp',x:152,z:-98,turn:1,instanceId:3}
// Six production kinds plus lamp, bench and statue. Tourism buildings,
// a duplicate field and the fountain 56 studs away add no eligible kinds.
const lines = ['C','L','F','M','I','P'].map((kind,i) => ({
  kind,index:0,x:136-8*(i%3),z:i<3 ? -98 : -90,turn:i%4,
}))
const nine = [lot,lamp,tavern,...lines,
  {kind:'bench',x:144,z:-90,turn:0,instanceId:4},
  {kind:'statue',x:144,z:-82,turn:0,instanceId:7},
  {kind:'tent',x:136,z:-82,turn:2,instanceId:8},
  {...lines[0],index:1,x:152,z:-82},
  {kind:'fountain',x:104,z:-98,turn:2,instanceId:5},
]
const ten = [...nine,{kind:'fountain',x:152,z:-90,turn:2,instanceId:6}]
const camera = new OrthographicCamera(-600,600,600,-600,.1,1200)
const daySeconds = 86400, noon = 12*3600+.125
const runs = 3
const clock = second => 4*daySeconds+second
function dayAt(now,sunset=18*3600) {
  const second = now%daySeconds
  return {cycleIndex:96+Math.floor(now/daySeconds),second,sunrise:6*3600,sunset,
    night:second<=dawn || second>=sunset+3600 ? 1 : 0}
}

function limits(visits) {
  const cars = visits.active
  assert.ok(cars.filter(v => v.ordinary).length<=Math.min(24,2*visits.stops.size))
  assert.ok(cars.filter(v => v.returning).length<=16)
  assert.ok(cars.filter(v => v.ordinary || v.returning).length<=32)
  assert.ok(cars.filter(v => v.style>=24).length<=4)
  const beds = new Map(), tents = new Map()
  for (const v of cars) {
    assert.equal(v.stop.bays[v.bay],v)
    for (const p of v.passengers) {
      assert.ok(p.walk.route.targets.every(t => !['parking','tavern','tent'].includes(t.kind)))
      if (v.style>=24) assert.equal(p.stay,undefined)
      if (!p.stay || p.stay.phase==='checkout') continue
      const lodging = p.stay.tavern, key = lodging.instanceId
      if (lodging.kind==='tent') {
        if (tents.has(key)) assert.equal(tents.get(key),v)
        tents.set(key,v)
      } else {
        beds.set(key,(beds.get(key) ?? 0)+1)
        assert.ok(beds.get(key)<=4)
      }
    }
  }
}

function loadEstate(account,places,second,random=.125,prepare) {
  const now = clock(second)
  const original = structuredClone(places)
  const decorations = Object.freeze(places.map(d => Object.freeze({...d})))
  const lots = Object.freeze(decorations.filter(d => d.kind==='parking'))
  const book = new PassageBook()
  prepare?.(book)
  const visits = new ParkingVisits(() => random,book)
  visits.index(lots,decorations)
  function frame(at,run=runs,age=Infinity) {
    const day = dayAt(at)
    visits.seedEstate(account,run,age)
    visits.tick(at,day.second,day.night,camera,15,1,undefined,day)
    limits(visits)
    assert.deepEqual(decorations,original)
  }
  // Each frame uses up at least one candidate: at most two stays for each
  // of six evenings and one tour in either bay of a lot.
  let frames = 0
  do {
    const before = visits.active.length
    frame(now)
    assert.ok(visits.active.length<=before+1)
    assert.ok(++frames<=14*lots.length+1,'seed queue must drain across repeated frames')
  } while (visits.history)
  return {visits,book,now,frame,frames}
}

function clearEstate({visits,book}) {
  visits.seedEstate('999999',runs+1,0)
  assert.equal(visits.active.length,0)
  assert.equal(visits.root.children.length,0)
  assert.equal(book.entries.size,0)
}

// Select a candidate in a bounded, repeatable account range. A candidate
// is not a booked trip: traffic and the passage book can reject it.
function example(second,places,accept,booked) {
  const day = dayAt(clock(second))
  let attempts = 0
  for (let i=1000;i<2024 && attempts<8;i++) {
    const account = String(i)
    const candidates = seededArrivals(estateSeed(account,runs),[lot],day,places.includes(tavern),() => places===ten)
      .filter(accept)
    if (!candidates.length) continue
    attempts++
    const scene = loadEstate(account,places,second)
    const v = scene.visits.active.find(v => v.arrived && !v.leaving &&
      candidates.some(c => v.seed===c.seed && v.bay===c.bay) && booked(v,scene.now))
    if (v) return {account,scene,v}
    clearEstate(scene)
  }
  assert.fail('no matching parked trip in '+attempts+' candidate bookings at '+second)
}

// Only the first stay in the queue is certain to find its bay empty.
const firstStay = (a,i,dawn) => i===0 && a.stayDawn!==undefined && stayPlan(a.seed,a.stayDawn).checkoutDawn>dawn

// A seed's nominal age can outlast the last sight. Only compare walkers
// who are actually out of the car throughout both sampled frames.
function walkingThrough(v,until) {
  return v.passengers.every(p => p.person?.root.visible && !p.returned &&
    p.walk.start+p.walk.route.duration>until)
}

function parked(scene,v) {
  const {visits,book,now} = scene
  assert.ok(v.started && v.arrived && v.entry.start+v.entry.drive.duration<now)
  assert.ok(v.car.root.visible && v.car.root.parent===visits.root)
  assert.equal(v.car.style,v.style)
  assert.equal(v.stop.bays[v.bay],v)
  const {x,z} = v.car.root.position
  const bay = v.entry.drive.sample(v.entry.drive.duration)
  assert.ok(Math.hypot(x-bay.x,z-bay.z)<1e-6)
  const probe = [{x,z,at:now}]
  assert.ok(book.walkDelay(probe)>0)
  assert.equal(book.walkDelay(probe,v),0)
  assert.equal(book.parkedDelay(v.entry,v.exit,v),0)
  return [v.seed,v.style,v.stop.lot.instanceId,v.bay,x,z,v.car.root.rotation.y]
}

function departure(scene,v) {
  const {visits,frame,book} = scene
  visits.next = Infinity
  const ready = Math.max(...v.passengers.map(p => p.walk.start+p.walk.route.duration))
  assert.ok(Number.isFinite(v.exit.start) && v.exit.start>=ready-1e-6)
  assert.equal(book.driveDelay(v.exit,v),0)
  const position = v.car.root.position.clone()
  frame(ready-.1)
  assert.equal(v.stop.bays[v.bay],v)
  assert.ok(v.car.root.position.distanceTo(position)<1e-6)
  assert.ok(v.passengers.some(p => p.person?.root.visible))
  frame(v.exit.start+.5)
  assert.ok(v.passengers.every(p => p.returned && !p.person?.root.visible))
  assert.ok(v.car.root.position.distanceTo(position)>.01)
  frame(v.exit.start+v.exit.drive.duration+.1)
  assert.ok(!visits.active.includes(v))
  assert.notEqual(v.stop.bays[v.bay],v)
}

test('nearby reloads restore the same parked tour at the current point on its booked walk', () => {
  const places = [lot,lamp]
  const {account,scene,v} = example(noon,places,
    a => !a.coach && a.age>=40 && a.age<=120,
    (car,now) => walkingThrough(car,now+.5) && car.passengers.some(p => p.walk.route.targets.length))
  const reload = loadEstate(account,places,noon+.25,.875)
  const same = reload.visits.active.find(other => other.seed===v.seed)
  assert.ok(same)
  assert.deepEqual(parked(reload,same),parked(scene,v))
  assert.equal(same.entry.start,v.entry.start)
  assert.equal(same.exit.start,v.exit.start)
  assert.equal(same.passengers.length,v.passengers.length)
  for (const [i,p] of same.passengers.entries()) {
    const prior = v.passengers[i]
    assert.equal(p.seed,prior.seed)
    assert.deepEqual(p.walk.route.points,prior.walk.route.points)
    const {points,lineVisits} = p.walk.route
    assert.ok(reload.book.walkDelay(points)>0)
    assert.equal(reload.book.walkDelay(points,p,lineVisits),0)
    assert.ok(p.person.root.visible)
    const expected = prior.walk.route.sample(reload.now-prior.walk.start)
    const {x,z} = p.person.root.position
    assert.ok(Math.hypot(x-expected.x,z-expected.z)<1e-6)
  }
  reload.frame(reload.now+.01)
  assert.equal(same.stop.bays[same.bay],same)
  departure(reload,same)
  clearEstate(scene)
  clearEstate(reload)
})

test('both sleepers keep the same room and car across refresh, then check out and leave together', () => {
  const places = [lot,tavern]
  const {account,scene,v} = example(noon,places,
    (a,i) => firstStay(a,i,100) && (((a.seed>>>16)^(a.seed>>>11))&1)===1,
    car => car.passengers.length===2 && car.passengers.every(p => p.stay?.phase==='inside'))
  const reload = loadEstate(account,places,noon+.25,.875)
  const same = reload.visits.active.find(other => other.seed===v.seed)
  assert.ok(same)
  assert.deepEqual(parked(reload,same),parked(scene,v))
  assert.equal(same.exit.start,Infinity)
  assert.equal(same.passengers.length,2)
  const stay = v.passengers[0].stay
  for (const p of same.passengers) {
    assert.equal(p.stay.phase,'inside')
    assert.deepEqual(p.stay.tavern,tavern)
    assert.equal(p.stay.nights,stay.nights)
    assert.equal(p.stay.checkoutDawn,stay.checkoutDawn)
    assert.equal(p.stay.checkoutOffset,stay.checkoutOffset)
    assert.ok(!p.person?.root.visible)
  }
  const morning = (stay.checkoutDawn-96)*daySeconds+6*3600-1
  reload.frame(morning-3600)
  assert.ok(same.passengers.every(p => p.stay.phase==='inside'))
  reload.frame(morning)
  assert.ok(same.passengers.every(p => p.stay.phase==='checkout'))
  assert.ok(same.passengers[0].walk.start<same.passengers[1].walk.start)
  for (const p of same.passengers) assert.equal(reload.book.walkDelay(p.walk.route.points,p),0)
  departure(reload,same)
  clearEstate(scene)
  clearEstate(reload)
})

// Reopen the same trip just after its actual departure. A stayDawn
// candidate can represent either an evening tour or a direct booking.
function checkInbound(account,places,v,direct) {
  const scene = loadEstate(account,places,v.entry.start-clock(0)+.25)
  const car = scene.visits.active.find(other => other.seed===v.seed && other.bay===v.bay)
  assert.ok(car?.started && !car.arrived)
  assert.equal(car.entry.start,v.entry.start)
  assert.equal(car.passengers.length,v.passengers.length)
  assert.equal(car.exit.start===Infinity,direct)
  for (const p of car.passengers) assert.equal(p.stay?.phase,direct ? 'approach' : undefined)
  clearEstate(scene)
}

// Reopen while the same party is still sightseeing. The room is only booked
// once the first visitor has finished, as on a visit seen from the start.
function checkTouring(account,places,v) {
  const arrival = v.entry.start+v.entry.drive.duration
  const scene = loadEstate(account,places,arrival-clock(0)+30)
  const {visits,frame} = scene
  const car = visits.active.find(other => other.seed===v.seed && other.bay===v.bay)
  assert.ok(car?.arrived && !car.leaving && Number.isFinite(car.exit.start))
  assert.equal(car.entry.start,v.entry.start)
  assert.ok(car.passengers.every(p => !p.stay && !p.returned))
  const end = Math.min(...car.passengers.map(p => p.walk.route.sightsEndAt))
  const until = Math.min(...car.passengers.map(p => p.walk.start+p.walk.route.duration))
  assert.ok(end>scene.now)
  visits.next = Infinity
  // A tour in the other bay could finish first and take the lot's only
  // lodging place before 23:00. Follow this party alone.
  for (const other of visits.active) if (other!==car) visits.retire(other)
  visits.active = [car]
  frame(end-.1)
  assert.ok(car.passengers.every(p => !p.stay))
  for (let now=end;now<until && !car.passengers[0].stay;now+=2) frame(now)
  assert.equal(car.exit.start,Infinity)
  for (const [i,p] of car.passengers.entries()) {
    const {tavern:inn,checkoutDawn,checkoutOffset} = v.passengers[i].stay
    assert.equal(p.stay?.phase,'approach')
    assert.deepEqual([p.stay.tavern,p.stay.checkoutDawn,p.stay.checkoutOffset],[inn,checkoutDawn,checkoutOffset])
  }
  clearEstate(scene)
}

test('a pre-23:00 stay candidate reloads in transit, then on its tour, and as a checked-in party later that night', () => {
  const places = [lot,tavern,lamp], second = 23*3600
  // Allow for the wait at the tunnel, the longest tour and the walk to the inn.
  const {account,scene,v} = example(second,places,
    (a,i) => firstStay(a,i,100) && a.stayDawn===100 && a.age>900 && a.age<4*3600,
    car => car.passengers.every(p => p.stay?.phase==='inside'))
  assert.ok(v.entry.start>=clock(19*3600) && v.entry.start<clock(second))
  checkInbound(account,places,v,false)
  checkTouring(account,places,v)
  parked(scene,v)
  assert.equal(v.exit.start,Infinity)
  for (const p of v.passengers) {
    assert.deepEqual(p.stay.tavern,tavern)
    assert.equal(p.stay.checkoutDawn,100+p.stay.nights)
  }
  clearEstate(scene)
})

test('a post-midnight departure reloads with a direct room booking from the preceding evening', () => {
  const places = [lot,tavern,lamp], second = 4*3600
  const {account,scene,v} = example(second,places,
    (a,i) => firstStay(a,i,99) && a.stayDawn===99 && a.age>600 && a.age<second,
    car => car.passengers.every(p => p.stay?.phase==='inside'))
  checkInbound(account,places,v,true)
  const reload = loadEstate(account,places,second+.25,.875)
  const same = reload.visits.active.find(other => other.seed===v.seed)
  assert.ok(same && same.style<24 && same.entry.start>clock(0))
  assert.deepEqual(parked(reload,same),parked(scene,v))
  assert.equal(same.entry.start,v.entry.start)
  assert.equal(same.exit.start,Infinity)
  for (const [i,p] of same.passengers.entries()) {
    assert.deepEqual(p.stay,v.passengers[i].stay)
    assert.deepEqual(p.stay.tavern,tavern)
    assert.equal(p.stay.checkoutDawn,99+p.stay.nights)
    assert.deepEqual(p.walk.route.targets,[])
    assert.deepEqual(p.walk.route.lineVisits,[])
    assert.ok(!p.person?.root.visible)
  }
  clearEstate(scene)
  clearEstate(reload)
})

// Stand in the inn's doorway for a while, so that nobody can check in.
function blockDoor(from,to) {
  const {x,z,dz} = apron(tavern), door = {x,z:z+dz*tavernDoorZ}
  return book => book.set('staff',[{...door,at:from},{...door,at:to}])
}

const staysAt = (account,second) =>
  seededArrivals(estateSeed(account,runs),[lot],dayAt(clock(second)),true).filter(a => a.stayDawn!==undefined)

test('a failed evening check-in leaves the bay to the direct booking after 23:00', () => {
  const places = [lot,tavern,lamp], second = 4*3600
  const elevenPM = clock(-3600)
  let attempts = 0
  for (let i=1000;i<2024 && attempts<8;i++) {
    const account = String(i), [evening,late,...rest] = staysAt(account,second)
    // Both cars belong to the same evening and nobody older is in the bay.
    // The evening car has finished its tour, given up on the doorway and
    // driven off well before 23:00.
    if (!late || rest.length || evening.stayDawn!==99 || late.stayDawn!==99 ||
        clock(second)-evening.age>elevenPM-3600 || late.age<1200) continue
    attempts++
    const usual = loadEstate(account,places,second)
    const checkedIn = usual.visits.active.some(v => v.seed===evening.seed)
    if (checkedIn) assert.ok(!usual.visits.active.some(v => v.seed===late.seed))
    clearEstate(usual)
    const scene = loadEstate(account,places,second,.125,blockDoor(clock(-6*3600),elevenPM-1))
    const {visits,book} = scene
    assert.ok(!visits.active.some(v => v.seed===evening.seed))
    const v = visits.active.find(v => v.seed===late.seed)
    if (checkedIn && v) {
      assert.ok(v.entry.start>=elevenPM)
      parked(scene,v)
      assert.equal(v.exit.start,Infinity)
      for (const p of v.passengers) {
        assert.equal(p.stay.phase,'inside')
        assert.deepEqual(p.stay.tavern,tavern)
        assert.equal(p.stay.checkoutDawn,99+p.stay.nights)
        assert.deepEqual(p.walk.route.targets,[])
      }
      assert.deepEqual(new Set(book.entries.keys()),new Set(['staff',v]))
    }
    book.remove('staff')
    clearEstate(scene)
    if (checkedIn && v) return
  }
  assert.fail('no direct booking after a failed evening in '+attempts+' accounts')
})

test('a stay that has ended still keeps out the overlapping one, unless it could not check in', () => {
  const places = [lot,tavern,lamp]
  let attempts = 0
  for (let i=1000;i<2024 && attempts<8;i++) {
    const account = String(i), [old,later,...rest] = staysAt(account,noon)
    if (!later || rest.length || old.stayDawn>=later.stayDawn ||
        stayPlan(old.seed,old.stayDawn).checkoutDawn>100) continue
    attempts++
    const usual = loadEstate(account,places,noon)
    const seeds = usual.visits.active.map(v => v.seed)
    assert.ok(!seeds.includes(old.seed))
    // Only the restored visits may keep anything booked.
    const owners = new Set(usual.visits.active.flatMap(v => [v,...v.passengers]))
    for (const owner of usual.book.entries.keys()) assert.ok(owners.has(owner))
    clearEstate(usual)
    // Close the doorway for the older car only, on its own evening.
    const departed = clock(noon)-old.age
    const scene = loadEstate(account,places,noon,.125,blockDoor(departed,departed+3600))
    const {visits,book} = scene
    assert.ok(!visits.active.some(v => v.seed===old.seed))
    const v = visits.active.find(v => v.seed===later.seed)
    const found = v && !seeds.includes(later.seed)
    if (found) {
      parked(scene,v)
      assert.equal(v.exit.start,Infinity)
      assert.ok(v.passengers.every(p => p.stay?.phase==='inside' && p.stay.checkoutDawn>100))
    }
    book.remove('staff')
    clearEstate(scene)
    if (found) return
  }
  assert.fail('no later stay depended on an ended one in '+attempts+' accounts')
})

function eveningCoach(evening) {
  const {account,scene,v} = example(evening,ten,
    // Leave out bays that a restored sleeper can claim first.
    (a,_,all) => a.coach && a.age>60 && a.age<450 && !all.some(b => b.stayDawn!==undefined && b.bay===a.bay),
    (car,now) => car.style>=24 && walkingThrough(car,now+7.5))
  const below = loadEstate(account,nine,evening)
  assert.equal([...below.visits.stops.values()][0].allowCoach,false)
  assert.equal(v.stop.allowCoach,true)
  assert.ok(below.visits.active.every(other => other.style<24))
  clearEstate(below)
  parked(scene,v)
  assert.equal(v.passengers.length,5)
  assert.ok(Math.abs(v.returnAt-v.entry.start-v.entry.drive.duration-3600)<1e-6)
  scene.visits.next = Infinity
  scene.frame(scene.now+7)
  for (const p of v.passengers) {
    assert.equal(p.stay,undefined)
    assert.ok(p.person.root.visible)
    assert.equal(scene.book.walkDelay(p.walk.route.points,p,p.walk.route.lineVisits),0)
  }
  departure(scene,v)
  clearEstate(scene)
}

test('a seeded coach keeps all five touring when night falls', () => eveningCoach(19*3600+10))
test('a seeded coach after dark still needs ten local kinds and never checks in', () => eveningCoach(20*3600+1800+.125))

function dispatchCoachDraw(places,delayed=false,second=noon,sunset=18*3600) {
  const book = new PassageBook()
  const visits = new ParkingVisits(() => ((24-0x9e3779b1)>>>0)/0x100000000,book)
  const drive = parkingDrive(lot,0,false)
  const now = nextDriveTime(drive,clock(second),[])
  if (delayed) {
    const {x,z} = drive.sample(drive.duration/2)
    book.set('staff',[{x,z,at:now},{x,z,at:now+drive.duration}])
  }
  // Re-index the same stop before dispatch to cover both cache directions.
  visits.index([lot],places===ten ? nine : ten)
  visits.index([lot],places)
  function frame(at) {
    const day = dayAt(at,sunset)
    visits.tick(at,day.second,day.night,camera,15,1,undefined,day)
    limits(visits)
  }
  frame(now)
  // Keep this first live draw isolated through edits, boarding and exit.
  visits.next = Infinity
  assert.equal(visits.active.length,1)
  const [v] = visits.active
  assert.equal(v.seed,24)
  return {visits,book,now,frame,v}
}

test('the 17:30 draw can still dispatch a coach after a 16:00 sunset', () => {
  const scene = dispatchCoachDraw(ten,false,17*3600+1800,16*3600)
  const {v,frame} = scene
  assert.equal(v.style,24)
  assert.equal(v.passengers.length,5)
  frame(v.entry.start+v.entry.drive.duration+.1)
  assert.ok(v.arrived && Number.isFinite(v.exit.start))
  assert.ok(v.passengers.every(p => !p.stay))
  clearEstate(scene)
})

test('from 23:00 the same coach draw books only a room-bound ordinary car', () => {
  const scene = dispatchCoachDraw(ten,false,23*3600)
  const {v} = scene
  assert.equal(v.stop.allowCoach,true)
  assert.ok(v.style<24 && v.passengers.length<=2)
  assert.equal(v.exit.start,Infinity)
  for (const p of v.passengers) {
    assert.equal(p.stay.phase,'approach')
    assert.deepEqual(p.walk.route.targets,[])
    assert.deepEqual(p.walk.route.lineVisits,[])
  }
  clearEstate(scene)
})

test('the same live draw needs ten local kinds, and losing one leaves an underway coach alone', () => {
  const below = dispatchCoachDraw(nine)
  assert.equal(below.v.stop.allowCoach,false)
  assert.ok(below.v.style<24 && below.v.passengers.length<=2)
  clearEstate(below)
  const scene = dispatchCoachDraw(ten)
  const {visits,v,frame,now} = scene
  assert.equal(v.stop.allowCoach,true)
  assert.equal(v.style,24)
  assert.ok(v.started && !v.arrived)
  const riders = [...v.passengers]
  assert.equal(riders.length,5)
  visits.index([lot],nine)
  frame(now+.01)
  assert.equal(v.stop.bays[v.bay],v)
  assert.ok(!v.fade)
  frame(v.entry.start+v.entry.drive.duration+.1)
  assert.ok(v.arrived && v.car.root.visible)
  assert.equal(v.passengers.length,5)
  for (const [i,p] of riders.entries()) assert.equal(v.passengers[i],p)
  departure(scene,v)
  clearEstate(scene)
})

test('losing the tenth kind cancels a pending coach and all five unused walk reservations', () => {
  const scene = dispatchCoachDraw(ten,true)
  const {visits,book,now,frame,v} = scene
  assert.equal(v.style,24)
  assert.ok(!v.started && v.entry.start>now+.01)
  assert.equal(v.passengers.length,5)
  assert.equal(book.entries.size,7)
  visits.index([lot],nine)
  frame(now+.01)
  assert.equal(visits.active.length,0)
  assert.equal(v.stop.bays[v.bay],undefined)
  assert.equal(book.entries.size,1)
  book.remove('staff')
  clearEstate(scene)
})

test('building the first lot after an empty load only allows new departures', () => {
  const scene = loadEstate('1001',[],noon)
  const {visits,now,frame} = scene
  assert.equal(visits.active.length,0)
  visits.index([lot],[lot,tavern])
  const built = now+10
  for (let t=0;t<=15 && !visits.active.length;t++) frame(built+t)
  assert.equal(visits.history,undefined)
  assert.equal(visits.active.length,1)
  const [v] = visits.active
  assert.ok(v.entry.start>=built && !v.arrived)
  assert.ok(v.passengers.every(p => !p.stay))
  clearEstate(scene)
})

test('changing runs clears visitors immediately, keeps staff and never imports pre-sale arrivals', () => {
  const {account,scene,v} = example(noon,[lot,lamp],a => !a.coach && a.age>=40 && a.age<120,
    (car,now) => walkingThrough(car,now+.5))
  const {visits,book,now,frame} = scene
  const staff = [{x:0,z:0,at:now},{x:0,z:0,at:now+60}]
  book.set('staff',staff)
  visits.seedEstate(account,runs,120)
  assert.equal(v.stop.bays[v.bay],v)
  assert.ok(v.car.root.visible)
  visits.seedEstate(account,runs+1,0)
  assert.equal(v.stop.bays[v.bay],undefined)
  assert.equal(visits.active.length,0)
  assert.equal(visits.root.children.length,0)
  assert.equal(visits.history,undefined)
  assert.equal(book.entries.size,1)
  assert.ok(book.walkDelay(staff)>0)
  book.remove('staff')
  for (let t=0;t<=15 && !visits.active.length;t++) frame(now+t,runs+1,t)
  assert.equal(visits.history,undefined)
  assert.equal(visits.active.length,1)
  assert.ok(visits.active[0].entry.start>=now)
  clearEstate(scene)
})

test('seeded arrivals fill real bays in batches without duplicating a room or a vehicle', () => {
  const east = [-98,-90,-82,-74].flatMap(z => [{...lot,z},{...lot,x:120,z,turn:3}])
  const lots = [...east,...east.map(l => ({...l,x:-l.x,turn:4-l.turn}))]
    .map((l,i) => ({...l,instanceId:10+i}))
  const tent = {...tavern,kind:'tent',x:-144,instanceId:4}
  const scene = loadEstate('1001',[...lots,tavern,tent],noon)
  const {visits,frames,book} = scene
  assert.ok(frames>1)
  assert.ok(visits.active.length>1)
  assert.equal(new Set(visits.active.map(v => v.stop.lot.instanceId+','+v.bay)).size,visits.active.length)
  for (const v of visits.active) {
    assert.ok(v.entry.start<=scene.now)
    assert.equal(book.driveDelay(v.entry,v),0)
    assert.equal(book.parkedDelay(v.entry,v.exit,v),0)
    if (Number.isFinite(v.exit.start)) assert.equal(book.driveDelay(v.exit,v),0)
    for (const p of v.passengers) {
      if (p.returned || p.stay?.phase==='inside') continue
      assert.equal(book.walkDelay(p.walk.route.points,p,p.walk.route.lineVisits),0)
    }
  }
  clearEstate(scene)
})
