import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import { OrthographicCamera } from 'three'
import { createServer } from 'vite'
import { inspectionStop } from '../src/harbor/inspection-paths.ts'

let server, ParkingVisits, PassageBook, start
before(async () => {
  server = await createServer({
    configFile: false,
    server: { middlewareMode: true, hmr: false, ws: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  })
  ;({ ParkingVisits } = await server.ssrLoadModule('/src/harbor/parking-visits.ts'))
  ;({ PassageBook } = await server.ssrLoadModule('/src/harbor/passage-book.ts'))
  const { parkingDrive, nextDriveTime } = await server.ssrLoadModule('/src/harbor/parking-drive.ts')
  start = nextDriveTime(parkingDrive(lot,0,false),14,[])
})
after(async () => { await server?.close() })

const lot = { x:160, z:-98, turn:1, kind:'parking' }
const tavern = { x:144, z:-98, turn:2, kind:'tavern' }
const tent = { x:144, z:-90, turn:2, kind:'tent' }
const mine = { kind:'M', index:0, x:152, z:-98, turn:1 }
const camera = new OrthographicCamera(-600,600,600,-600,.1,1200)
const visible = visits => visits.root.children.filter(node => node.name==='visitor' && node.visible)
const backAt = p => p.walk.start+p.walk.route.duration
const byArrival = v => [...v.passengers].sort((a,b) => backAt(a)-backAt(b))
const toursEnd = v => Math.min(...v.passengers.map(p => p.walk.route.sightsEndAt))

// The car asks for a room when its first visitor has seen everything, then
// every two seconds on the way back, until somebody boards. Returns the time
// of the last request.
function askForRoom(v,tick) {
  const until = Math.min(...v.passengers.map(backAt))
  let now = toursEnd(v)
  assert.ok(now<until)
  for (;;now+=2) {
    tick(now)
    if (v.passengers[0].stay || now+2>=until) return now
  }
}

function assertOuting(v,book,from,empty=true) {
  const budget = v.returnAt-from
  if (v.passengers.length===5) assert.equal(Math.round(budget),3600)
  else assert.ok(budget>=240-1e-6 && budget<=360+1e-6)
  let previous
  for (const p of v.passengers) {
    const {points,lineVisits,targets} = p.walk.route
    if (!previous) assert.equal(p.returnAt,v.returnAt)
    const board = points.at(-2), end = points.at(-1)
    assert.ok(end.at<=p.returnAt+1e-6 && p.returnAt<=v.returnAt)
    if (empty) assert.ok(end.at>=p.returnAt-10)
    assert.ok(Math.abs(end.at-board.at-.45)<1e-6)
    assert.deepEqual([board.x,board.z],[end.x,end.z])
    assert.notDeepEqual([points.at(-3).x,points.at(-3).z],[end.x,end.z])
    assert.ok(points.some(point => Math.hypot(point.x-end.x,point.z-end.z)>1))
    assert.equal(book.walkDelay(points,p,lineVisits),0)
    assert.ok(book.walkDelay(points)>0)
    assert.equal(new Set(targets.map(t => t.x+','+t.z)).size,targets.length)
    if (previous) {
      assert.ok(p.walk.start>previous.walk.start)
      assert.ok(p.returnAt<previous.returnAt)
    }
    previous = p
  }
  const order = byArrival(v)
  for (let i=1;i<order.length;i++) {
    assert.ok(backAt(order[i-1])<=order[i].walk.route.points.at(-2).at+1e-6)
  }
  assert.ok(v.exit.start>=backAt(order.at(-1))-1e-6)
  assert.equal(book.driveDelay(v.exit,v),0)
  assert.equal(book.parkedDelay(v.entry,v.exit,v),0)
}

function arrive(seed,target,dusk=false,beforeArrival) {
  const places = target ? [target].flat() : []
  let nightFrom = !dusk && places.some(p => p.kind==='tavern' || p.kind==='tent') ? start : Infinity
  const book = new PassageBook()
  const visits = new ParkingVisits(() => ((seed-0x9e3779b1)>>>0)/0x100000000,book)
  visits.index([lot],[lot,...places])
  // An ordinary car tours first, then looks for lodging. For the dusk
  // cases, wait until the visitors are already walking to turn dark.
  function tick(now,morning=0) {
    const night = !morning && now>=nightFrom ? 1 : 0
    const second = morning ? 6*3600-1 : (night ? 20 : 16)*3600
    visits.tick(now,second,night,camera,15,1,undefined,
      {cycleIndex:100+morning,second,sunrise:6*3600,sunset:18*3600,night})
  }
  if (seed%28>=24) {
    // A coach already admitted before the neighbourhood lost its sights
    // still unloads, walks, boards and leaves, even on an empty block.
    const [stop] = visits.stops.values()
    visits.reserveArrival(start,start+1,stop,0,seed,seed%28)
    visits.next = start+1
  }
  tick(start)
  visits.next = Infinity
  const [v] = visits.active
  assert.ok(Number.isFinite(v.exit.start) && v.passengers.every(p => !p.stay))
  const bookedExit = v.exit.start
  const arrival = v.entry.start+v.entry.drive.duration
  if (dusk==='afterReturn') nightFrom = Math.min(...v.passengers.map(backAt))+.1
  else if (dusk) nightFrom = v.passengers[0].walk.route.points[1].at+.1
  tick(arrival-.1)
  assert.equal(visible(visits).length,0)
  beforeArrival?.(visits,v,book)
  tick(arrival)
  assert.equal(v.car.style,seed%28)
  assert.ok(v.passengers.every(p => !p.stay))
  assert.equal(v.exit.start,bookedExit)
  const car = v.car.root, parked = car.position.clone(), yaw = car.rotation.y
  function stillParked() {
    assert.equal(v.stop.bays[v.bay],v)
    assert.ok(car.visible && car.parent===visits.root && car.position.distanceTo(parked)<1e-6)
    assert.ok(Math.abs(car.rotation.y-yaw)<1e-6)
  }
  function cleared() {
    assert.equal(v.stop.bays[v.bay],undefined)
    assert.equal(visits.active.length,0)
    assert.equal(visits.root.children.length,0)
    assert.equal(book.entries.size,0)
  }
  function depart(morning=0) {
    const ready = Math.max(...v.passengers.map(backAt))
    assert.ok(Number.isFinite(v.exit.start) && v.exit.start>=ready-1e-6)
    tick(v.exit.start+.5,morning)
    assert.ok(v.passengers.every(p => p.returned))
    assert.equal(visible(visits).length,0)
    assert.ok(car.visible && car.position.distanceTo(parked)>.01)
    tick(v.exit.start+v.exit.drive.duration+.1,morning)
    cleared()
  }
  const seeking = nightFrom===start && v.style<24
  const now = seeking ? askForRoom(v,tick) : arrival
  return {visits,v,book,arrival,now,bookedExit,nightFrom,tick,stillParked,cleared,depart}
}

// The first two draws select the same car body with different party sizes.
for (const [seed,count,target,dusk] of [
  [28,1],[2072,2],[24,5],[25,5],[26,5],[27,5],[26,5,mine],
  [24,5,tavern],[25,5,tavern],[26,5,tavern],[27,5,tavern],[24,5,tavern,true],[24,5,tent],
]) {
  const scenario = target===tavern ? (dusk ? ' without lodging when night falls' : ' without lodging at night')
    : target===mine ? ' beside a mine' : target===tent ? ' without camping at night' : ''
  test(`parking style ${seed%28} unloads and collects ${count} in one bay${scenario}`, () => {
    const {visits,v,book,arrival,bookedExit,nightFrom,tick,stillParked,depart} = arrive(seed,target,dusk)
    assert.equal(v.passengers.length,count)
    assertOuting(v,book,arrival,!target || target===tavern || target===tent)
    assert.equal(book.driveDelay(v.entry,v),0)
    assert.equal(book.parkedDelay(v.entry,v.exit,v),0)
    assert.equal(book.driveDelay(v.exit,v),0)
    const lastOff = v.passengers.at(-1).walk.start+.1
    const lastBack = byArrival(v).at(-1)
    if (count===5) assert.ok(lastOff<Math.min(...v.passengers.map(backAt)))
    const door = v.passengers[0].walk.route.points[0]
    const events = [{at:arrival}]
    if (dusk) events.push({at:nightFrom})
    let doorFree = arrival
    for (const p of v.passengers) {
      const {start,route} = p.walk
      assert.ok(start>=doorFree)
      doorFree = route.points[1].at
      assert.ok(book.walkDelay(route.points)>0)
      assert.equal(book.walkDelay(route.points,p,route.lineVisits),0)
      for (const at of [start+.1,backAt(p)-.1]) events.push({at,p})
      if (p!==lastBack) events.push({at:backAt(p)+.01,boarded:p})
    }
    for (const {at,p,boarded} of events.sort((a,b) => a.at-b.at)) {
      tick(at)
      stillParked()
      const people = visible(visits)
      if (boarded) {
        assert.ok(boarded.returned)
        assert.ok(!boarded.person?.root.visible)
        assert.ok(!lastBack.returned && lastBack.person.root.visible)
      }
      if (target===tavern || target===tent) {
        for (const guest of v.passengers) {
          assert.equal(guest.stay,undefined)
          assert.deepEqual(guest.walk.route.targets,[])
        }
        assert.equal(visits.doorOpen(target.x,target.z),0)
        assert.equal(v.exit.start,bookedExit)
        if (dusk && at===nightFrom) assert.ok(people.includes(v.passengers[0].person.root))
      }
      if (!p) continue
      if (count===5 && at===lastOff) assert.equal(people.length,5)
      assert.equal(people.length,v.passengers.filter(q => q.walk.start<at && at<backAt(q)).length)
      assert.ok(people.includes(p.person.root))
      const {x,z} = p.person.root.position
      assert.ok(Math.hypot(x-door.x,z-door.z)<1e-6)
    }
    depart()
  })
}

test('the first visitor back from sightseeing boards immediately while their companions are still out', () => {
  const {v,book,arrival,tick,stillParked,depart} = arrive(26,mine)
  const [first,...away] = byArrival(v)
  const tours = v.passengers.flatMap(p => p.walk.route.lineVisits).sort((a,b) => a.from-b.from)
  assert.ok(tours.length>0)
  for (let i=1;i<tours.length;i++) assert.ok(tours[i-1].to<=tours[i].from)
  assert.ok(backAt(first)<arrival+3600-180)
  assert.ok(backAt(first)<first.returnAt)
  tick(backAt(first)-.01)
  assert.ok(first.person.root.visible)
  tick(backAt(first)+.01)
  assert.ok(first.returned && !first.person?.root.visible)
  assert.ok(away.every(p => !p.returned && p.person.root.visible))
  assert.equal(book.walkDelay(first.walk.route.points,undefined,first.walk.route.lineVisits),0)
  stillParked()
  depart()
})

// Replay existing room claims without bringing another car through the
// same aisle. The fixture's motion starts after this frame and is never drawn.
function occupiedCar(car,claims) {
  const fixture = {...car,stop:{...car.stop,bays:[]},car:undefined,
    entry:{...car.entry,start:car.entry.start+600},exit:{...car.exit,start:Infinity}}
  fixture.stop.bays[fixture.bay] = fixture
  fixture.passengers = claims.map(({stay,start}) => ({
    ...car.passengers[0],visit:fixture,walk:{...car.passengers[0].walk,start:start ?? car.entry.start},stay,
  }))
  return fixture
}

function nightCar(seed,place,prepare,second=3600,sights=[mine]) {
  const book = new PassageBook()
  const visits = new ParkingVisits(() => ((seed-0x9e3779b1)>>>0)/0x100000000,book)
  visits.index([lot],[lot,...sights,place])
  prepare?.(visits,book)
  function tick(now) {
    const day = {cycleIndex:101,second:second+(now-start),sunrise:6*3600,sunset:16*3600,night:1}
    visits.tick(now,day.second,day.night,camera,15,1,undefined,day)
  }
  tick(start)
  visits.next = Infinity
  const [stop] = visits.stops.values()
  return {visits,book,v:stop.bays[0],tick}
}

test('at dark 17:30 a full inn still gets ordinary cars and the party checks for beds only after its tour', () => {
  const source = arrive(28,tavern)
  for (const [seed,count,beds] of [[28,1,4],[28,1,3],[2072,2,4],[2072,2,3],[2072,2,0]]) {
    const {visits,book,v,tick} = nightCar(seed,tavern,visits => {
      if (!beds) return
      const stay = {phase:'inside',tavern,nights:2,checkoutDawn:103,checkoutOffset:0}
      visits.active.push(occupiedCar(source.v,Array.from({length:beds},() => ({stay}))))
    },17*3600+1800,[])
    assert.ok(v.started && !v.arrived)
    assert.equal(v.passengers.length,count)
    const exit = v.exit, walks = v.passengers.map(p => p.walk)
    const arrival = v.entry.start+v.entry.drive.duration
    assert.ok(Number.isFinite(exit.start))
    function touring() {
      assert.equal(v.passengers.length,count)
      assert.equal(v.exit,exit)
      for (const [i,p] of v.passengers.entries()) {
        assert.equal(p.stay,undefined)
        assert.equal(p.walk,walks[i])
      }
    }
    const end = toursEnd(v)
    assert.ok(end-arrival>60)
    for (const at of [arrival-.1,arrival,(arrival+end)/2,end-.1]) {
      tick(at)
      touring()
    }
    askForRoom(v,tick)
    if (beds+count<=4) {
      assert.ok(v.passengers.every(p => p.stay?.tavern===tavern && p.stay.phase==='approach'))
      assert.equal(v.exit.start,Infinity)
    } else {
      touring()
      // Without beds everyone boards and leaves exactly as booked.
      visits.active.splice(0,1)
      assert.deepEqual(visits.active,[v])
      tick(exit.start+.5)
      assert.ok(v.passengers.every(p => p.returned))
      tick(exit.start+exit.drive.duration+.1)
      assert.equal(visits.active.length,0)
      assert.equal(book.entries.size,0)
    }
    visits.index([],[])
  }
  source.visits.index([],[])
})

test('a post-midnight departure sizes the party before leaving and never takes an occupied bed', () => {
  const source = arrive(28,tavern)
  for (const beds of [2,3,4]) {
    const {visits,book,v} = nightCar(2072,tavern,visits => {
      const stay = {phase:'inside',tavern,nights:2,checkoutDawn:102,checkoutOffset:0}
      visits.active.push(occupiedCar(source.v,Array.from({length:beds},() => ({stay}))))
    })
    if (beds===4) {
      assert.equal(v,undefined)
      assert.equal(visits.active.length,1)
      assert.equal(book.entries.size,0)
    } else {
      assert.ok(v.started && !v.arrived)
      assert.equal(v.passengers.length,4-beds)
      for (const p of v.passengers) {
        assert.equal(p.stay.tavern,tavern)
        assert.equal(p.stay.phase,'approach')
        assert.deepEqual(p.walk.route.targets,[])
        assert.deepEqual(p.walk.route.lineVisits,[])
      }
    }
  }
  source.visits.index([],[])
})

test('a blocked second night check-in cancels the car and both walks before departure', () => {
  const control = nightCar(2072,tavern)
  assert.equal(control.v.passengers.length,2)
  const [first,second] = control.v.passengers
  const end = first.walk.route.points.at(-1)
  assert.ok(end.at<backAt(second))
  const {v,book,visits} = nightCar(2072,tavern,(_,book) => {
    book.set('obstacle',[{...end,at:end.at+.001},{...end,at:end.at+600}])
  })
  assert.equal(v,undefined)
  assert.equal(visits.active.length,0)
  assert.equal(book.entries.size,1)
  book.remove('obstacle')
  assert.equal(book.walkDelay(first.walk.route.points),0)
  control.visits.index([],[])
})

test('a two-person car takes both beds at one tavern or passes up separate vacancies', () => {
  const other = {...tavern,x:136}
  for (const occupied of [[3],[3,3],[3,2],[2,2]]) {
    const places = [tavern,other].slice(0,occupied.length)
    const {visits,v,bookedExit} = arrive(2072,places,false,(visits,v) => {
      for (const [i,count] of occupied.entries()) {
        const stay = {phase:'inside',tavern:places[i],nights:1,checkoutDawn:101,checkoutOffset:0}
        visits.active.push(occupiedCar(v,Array.from({length:count},() => ({stay}))))
      }
    })
    visits.active.splice(1)
    const free = places.filter((_,i) => occupied[i]<=2)
    const [first,second] = v.passengers.map(p => p.stay?.tavern)
    assert.equal(v.passengers.length,2)
    assert.equal(first,second)
    assert.ok(free.length ? free.includes(first) : !first)
    assert.equal(v.exit.start,free.length ? Infinity : bookedExit)
    visits.index([],[])
  }
})

test('the nearer free lodging wins even when listed after a more distant site', () => {
  const farther = {...tavern,x:136}
  for (const places of [[farther,tavern],[tavern,farther]]) {
    const {visits,v} = arrive(28,places)
    assert.deepEqual(v.passengers.map(p => p.stay.tavern),[tavern])
    visits.index([],[])
  }
})

for (const [seed,count] of [[28,1],[2072,2]]) {
  test(`nightfall never interrupts a tour, and a party of ${count} looks for a room at the end of it`, () => {
    const {visits,v,bookedExit,nightFrom,tick} = arrive(seed,tavern,true)
    const walks = v.passengers.map(p => p.walk), end = toursEnd(v)
    assert.equal(v.passengers.length,count)
    assert.ok(nightFrom<end-60)
    for (const at of [nightFrom,nightFrom+6,(nightFrom+end)/2,end-.1]) {
      tick(at)
      assert.equal(v.exit.start,bookedExit)
      for (const [i,p] of v.passengers.entries()) {
        assert.equal(p.stay,undefined)
        assert.equal(p.walk,walks[i])
      }
    }
    askForRoom(v,tick)
    assert.equal(v.exit.start,Infinity)
    for (const [i,p] of v.passengers.entries()) {
      assert.equal(p.stay.phase,'approach')
      assert.equal(p.walk.start,walks[i].start)
      // The part already walked stays exactly as it was.
      const {points} = p.walk.route
      const walked = walks[i].route.points.filter(point => point.at<=end)
      assert.deepEqual(points.slice(0,walked.length),walked)
    }
    visits.index([],[])
  })
}

test('the other half of the cars drive home after dark even if every bed is free', () => {
  for (const seed of [84,112,140]) {
    const {visits,v,bookedExit,depart} = arrive(seed,tavern)
    assert.deepEqual(visits.active,[v])
    assert.ok(v.passengers.every(p => !p.stay))
    assert.equal(v.exit.start,bookedExit)
    depart()
  }
})

// Put a neighbour in the other bay while a solo car that wants a room tours.
// The neighbour is not simulated and takes no bed, so the inn has vacancies.
function besideNeighbour(stay,sleeperElsewhere) {
  const trip = arrive(28,tavern,true,(visits,v) => {
    assert.equal(v.bay,0)
    v.stop.bays[1] = Object.assign(occupiedCar(v,[{stay}]),{stop:v.stop,bay:1})
    if (sleeperElsewhere) visits.active.push(occupiedCar(v,[{stay:sleeperElsewhere}]))
  })
  return {...trip,neighbour:trip.v.stop.bays[1],end:toursEnd(trip.v)}
}
const sleeping = (phase='inside') => ({phase,tavern,nights:2,checkoutDawn:102,checkoutOffset:0})

test('before 23:00 a car beside sleepers drives home after its tour and frees the bay for the next tour', () => {
  for (const phase of ['approach','inside']) {
    const {visits,v,neighbour,bookedExit,tick,depart} = besideNeighbour(sleeping(phase))
    askForRoom(v,tick)
    assert.ok(v.passengers.every(p => !p.stay))
    assert.equal(v.exit.start,bookedExit)
    depart()
    visits.next = 0
    const free = bookedExit+v.exit.drive.duration+1
    for (let t=0;t<=15 && !visits.active.length;t++) tick(free+t)
    assert.equal(visits.active.length,1)
    const [next] = visits.active
    assert.equal(next.bay,0)
    assert.ok(Number.isFinite(next.exit.start) && next.passengers.every(p => !p.stay))
    assert.equal(v.stop.bays[1],neighbour)
    visits.index([],[])
  }
})

test('a car beside sleepers can still book from 23:00 or once they check out, and other lots do not matter', () => {
  function booked(v) {
    assert.ok(v.passengers.every(p => p.stay?.phase==='approach' && p.stay.tavern===tavern))
    assert.equal(v.exit.start,Infinity)
  }
  for (const change of ['23:00','checkout']) {
    const {visits,v,neighbour,end,tick} = besideNeighbour(sleeping())
    // The first request falls before the change and must not delay the next.
    tick(end)
    assert.ok(v.passengers.every(p => !p.stay))
    assert.equal(v.nextInquiry,undefined)
    if (change==='checkout') neighbour.passengers[0].stay.phase = 'checkout'
    askForRoom(v,change==='checkout' ? tick : now => visits.tick(now,23*3600,1,camera,15,1,undefined,
      {cycleIndex:100,second:23*3600,sunrise:6*3600,sunset:18*3600,night:1}))
    booked(v)
    visits.index([],[])
  }
  // A touring neighbour, and a sleeping car at a different lot.
  const {visits,v,tick} = besideNeighbour(undefined,sleeping())
  askForRoom(v,tick)
  booked(v)
  visits.active.splice(1)
  visits.index([],[])
})

// Replay the current room claims when another solo guest asks for a room,
// without introducing traffic conflicts that could also prevent a check-in.
const spareRoom = {...tavern,x:136}
function nextSoloStay(owner,now) {
  const {visits,v} = arrive(28,[tent,spareRoom],false,(visits,car) => {
    const offset = toursEnd(car)-now
    visits.active.push(occupiedCar(car,owner.passengers.map(p => ({stay:p.stay,start:p.walk.start+offset}))))
  })
  visits.active.splice(1)
  assert.equal(v.passengers.length,1)
  const stay = v.passengers[0].stay
  visits.index([],[])
  return stay?.tavern
}

test('even a solo guest reserves the entire tent on the way in', () => {
  const {visits,v,arrival} = arrive(28,tent)
  assert.equal(v.passengers[0].stay.tavern,tent)
  assert.equal(v.passengers[0].stay.phase,'approach')
  assert.equal(nextSoloStay(v,arrival),spareRoom)
  visits.index([],[])
})

test('a night driver claims the entire tent while the car is still on the road', () => {
  const {visits,v} = nightCar(28,tent)
  assert.ok(v.started && !v.arrived)
  assert.equal(v.passengers.length,1)
  assert.equal(v.passengers[0].stay.tavern,tent)
  assert.equal(nextSoloStay(v,start),spareRoom)
  visits.index([],[])
})

test('an interior tent hosts both companions until the last checkout starts', () => {
  const {visits,v,book,arrival,tick,stillParked,depart} = arrive(2072,tent)
  const [first,last] = v.passengers
  const door = first.walk.route.points[0]
  assert.deepEqual(v.passengers.map(p => p.stay.tavern),[tent,tent])
  assert.equal(visible(visits).length,2)
  tick(arrival+600)
  assert.ok(v.passengers.every(p => p.stay.phase==='inside'))
  assert.equal(visible(visits).length,0)
  stillParked()
  const morning = first.stay.nights, dawn = arrival+86400*morning
  assert.equal(last.stay.nights,morning)
  assert.equal(last.stay.checkoutDawn,first.stay.checkoutDawn)
  assert.equal(last.stay.checkoutOffset,first.stay.checkoutOffset)
  tick(dawn,morning)
  assert.equal(first.stay.phase,'checkout')
  assert.equal(last.stay.phase,'checkout')
  assertOuting(v,book,first.walk.start)
  assert.equal(nextSoloStay(v,last.walk.start-.01),spareRoom)
  assert.equal(nextSoloStay(v,last.walk.start+.1),tent)
  const [early,late] = byArrival(v)
  tick(backAt(early)+.1,morning)
  assert.ok(early.returned && !late.returned)
  stillParked()
  tick(backAt(late)-.1,morning)
  stillParked()
  assert.ok(late.person.root.visible)
  const {x,z} = late.person.root.position
  assert.ok(Math.hypot(x-door.x,z-door.z)<1e-6)
  depart(morning)
})

test('removing a tent or replacing it with a tavern sends campers back to their car', () => {
  for (const replace of [false,true]) {
    const site = replace ? {...tavern,kind:'tent'} : tent
    const {visits,v,arrival,tick,stillParked,depart} = arrive(28,site)
    tick(arrival+600)
    const [guest] = v.passengers
    assert.equal(guest.stay.phase,'inside')
    visits.index([lot],replace ? [lot,tavern] : [lot])
    tick(arrival+601)
    assert.ok(guest.stay.removed)
    assert.equal(guest.stay.phase,'checkout')
    tick(guest.walk.start+.1)
    assert.equal(visits.doorOpen(site.x,site.z),0)
    stillParked()
    depart()
  }
})

for (const lodging of [tent,tavern]) {
  test(`replacing an occupied ${lodging.kind} in place recalls both guests without opening the new door`, () => {
    const place = {...lodging,instanceId:41}
    const {visits,v,book,arrival,tick,stillParked,depart} = arrive(2072,place)
    tick(arrival+600)
    visits.index([lot],[lot,{...place}])
    tick(arrival+601)
    assert.ok(v.passengers.every(p => !p.stay.removed && p.stay.phase==='inside'))
    visits.index([lot],[lot,{...place,instanceId:42}])
    tick(arrival+602)
    stillParked()
    for (const p of v.passengers) {
      assert.ok(p.stay.removed)
      assert.equal(p.stay.phase,'checkout')
      assert.equal(p.walk.route.targets.length,0)
      assert.equal(book.walkDelay(p.walk.route.points,p),0)
      tick(p.walk.start+.1)
      assert.equal(visits.doorOpen(place.x,place.z),0)
    }
    depart()
  })
}

for (const stage of ['waiting','fading in','on the path']) {
  test(`a tavern replaces a tent during checkout while the camper is ${stage}`, () => {
    const site = {...tavern,kind:'tent'}
    const {visits,v,book,arrival,tick,stillParked,depart} = arrive(28,site)
    const [guest] = v.passengers
    const flap = guest.walk.route.points.at(-1)
    tick(arrival+600)
    const dawn = arrival+3*86400
    if (stage==='waiting') book.set('hold',[{...flap,at:dawn},{...flap,at:dawn+2}])
    tick(dawn,3)
    assert.equal(guest.stay.phase,'checkout')
    const original = guest.walk, exit = v.exit.start
    const now = stage==='waiting' ? dawn+.1 : stage==='fading in' ? original.start+.1 : original.route.points[2].at+.1
    tick(now,3)
    const before = guest.person?.root.position.clone()
    if (stage==='waiting') {
      assert.ok(now<original.start)
      book.remove('hold')
    } else assert.ok(guest.person.root.visible)
    visits.index([lot],[lot,tavern])
    tick(now,3)
    if (stage==='on the path') {
      assert.notEqual(guest.walk,original)
      assert.equal(guest.walk.start,original.start)
      assert.ok(backAt(guest)<original.start+original.route.duration)
      assert.ok(v.exit.start<exit)
      assert.ok(guest.person.root.position.distanceTo(before)<1e-6)
    } else {
      if (guest.stay.phase==='inside') tick(now+1,3)
      assert.equal(guest.stay.phase,'checkout')
      assert.notEqual(guest.walk,original)
      tick(guest.walk.start+.1,3)
      const {x,z} = inspectionStop(site)
      const position = guest.person.root.position
      assert.ok(guest.person.root.visible && Math.hypot(position.x-x,position.z-z)<1e-6)
    }
    assert.equal(visits.doorOpen(site.x,site.z),0)
    assert.equal(book.walkDelay(guest.walk.route.points,guest),0)
    stillParked()
    depart(3)
  })
}

test('a blocked second check-in restores both original walks and the departure', () => {
  const control = arrive(2072,tavern)
  const [first,second] = byArrival(control.v)
  assert.ok(first.stay && second.stay)
  const end = first.walk.route.points.at(-1)
  const obstacle = [{...end,at:end.at+.001},{...end,at:end.at+600}]
  control.visits.index([],[])
  let original
  const {v,book,bookedExit,depart} = arrive(2072,tavern,false,(_,v,book) => {
    original = v.passengers.map(p => p.walk)
    book.set('obstacle',obstacle)
  })
  assert.equal(v.exit.start,bookedExit)
  for (const [i,p] of v.passengers.entries()) {
    assert.equal(p.stay,undefined)
    assert.equal(p.walk,original[i])
    assert.ok(book.walkDelay(p.walk.route.points)>0)
    assert.equal(book.walkDelay(p.walk.route.points,p),0)
  }
  book.remove('obstacle')
  assert.equal(book.entries.size,3)
  assert.equal(book.walkDelay([end]),0)
  depart()
})

test('a blocked checkout slows nearby arrivals, leaves distant lots open and retries first', () => {
  const {visits,v,book,arrival,tick,stillParked} = arrive(2072,tavern)
  const door = v.passengers[0].walk.route.points.at(-1)
  tick(arrival+600)
  const dawn = arrival+3*86400
  const alternate = {...lot,x:-160,turn:3}
  visits.index([lot,alternate],[lot,alternate,tavern])
  book.set('hold',[{...door,at:dawn},{...door,at:dawn+1200}])
  tick(dawn,3)
  visits.next = dawn
  const morning = t => visits.tick(t,6*3600,0,camera,15,1,undefined,
    {cycleIndex:103,second:6*3600,sunrise:6*3600,sunset:18*3600,night:0})
  const serial = visits.serial
  // Model a recent attempt at the same lot. The normal 6–12s interval
  // has passed but this long-blocked party still needs the aisle.
  const recent = dawn+166
  v.stop.lastAttempt = recent
  assert.ok(v.stop.due<dawn+180 && !v.stop.bays[1])
  morning(dawn+180)
  assert.equal(visits.serial,serial)
  assert.equal(v.stop.lastAttempt,recent)
  assert.equal(v.checkoutSince,dawn)
  assert.ok(v.checkoutRetry>dawn+180)
  assert.ok(v.passengers.every(p => p.stay.phase==='inside'))
  assert.equal(book.entries.size,2) // Parked car and the obstruction only.
  assert.equal(v.exit.start,Infinity)
  stillParked()
  // The newly indexed distant lot is due by now, while the near one is
  // still inside its extended interval. The blocked doorway stays booked.
  morning(dawn+186)
  assert.equal(visits.serial,serial+1)
  assert.equal(v.stop.lastAttempt,recent)
  assert.ok(visits.active.some(other => other.stop.lot===alternate))
  assert.ok(v.passengers.every(p => p.stay.phase==='inside'))
  assert.equal(v.checkoutSince,dawn)
  assert.equal(v.exit.start,Infinity)
  stillParked()
  book.remove('hold')
  const owners = []
  const set = book.set.bind(book)
  book.set = (owner,...args) => {
    owners.push(owner)
    return set(owner,...args)
  }
  morning(dawn+187)
  assert.equal(owners[0],v.passengers[0])
  assert.equal(owners[1],v.passengers[1])
  assert.ok(v.passengers.every(p => p.stay.phase==='checkout'))
  assert.equal(v.checkoutSince,undefined)
  assert.equal(v.checkoutRetry,undefined)
  assert.equal(visits.serial,serial+2)
  assert.equal(v.stop.lastAttempt,dawn+187)
  assert.ok(Number.isFinite(v.exit.start) && v.exit.start>=Math.max(...v.passengers.map(backAt)))
  for (const p of v.passengers) assert.equal(book.walkDelay(p.walk.route.points,p),0)
  visits.index([],[])
  morning(dawn+188)
  morning(dawn+189)
  assert.equal(book.entries.size,0)
})

test('a stale departure never takes the car away from an outstanding passenger', () => {
  const {v,book,arrival,tick,stillParked,depart} = arrive(2072)
  v.exit = {...v.exit,start:arrival+1}
  book.set(v,[],[v.entry,v.exit])
  tick(arrival+2)
  stillParked()
  assert.equal(v.exit.start,Infinity)
  const ready = Math.max(...v.passengers.map(backAt))
  tick(ready+.01)
  assert.ok(v.passengers.every(p => p.returned))
  assert.equal(book.driveDelay(v.exit,v),0)
  depart()
})

test('invalid walks, missing passengers and bad dates release the car and all reservations', () => {
  for (const issue of ['duration','missing passenger','date']) {
    const {v,now,tick,cleared} = arrive(2072,issue==='date' ? tavern : undefined)
    tick(now+.1)
    const [p] = v.passengers
    if (issue==='missing passenger') v.passengers.shift()
    else if (issue==='date') p.stay.checkoutDawn = NaN
    else p.walk.route.duration = Infinity
    tick(now+.2)
    cleared()
  }
})

test('nightfall after the first return cannot send the other passenger to a tavern alone', () => {
  const {v,tick,nightFrom,bookedExit,depart} = arrive(2072,tavern,'afterReturn')
  tick(nightFrom-.05)
  assert.equal(v.passengers.filter(p => p.returned).length,1)
  tick(nightFrom)
  assert.ok(v.passengers.every(p => !p.stay))
  assert.equal(v.exit.start,bookedExit)
  depart()
})

test('dawn between check-ins interrupts the stay for both companions', () => {
  const {v,tick,stillParked,depart} = arrive(2080,tavern)
  const [first,second] = byArrival(v)
  const dawn = first.walk.route.doorStartsAt+1
  assert.ok(first.stay.nights>1 && dawn<second.walk.route.doorStartsAt)
  tick(dawn,1)
  stillParked()
  for (let t=1;t<=120 && !Number.isFinite(v.exit.start);t++) tick(dawn+t,1)
  assert.ok(v.passengers.every(p => !p.stay || p.stay.phase==='checkout'))
  depart(1)
})

test('each guest enters the reserved room on arrival, then boards independently after checkout', () => {
  const {visits,v,book,arrival,tick,stillParked,depart} = arrive(2072,tavern)
  assert.equal(v.passengers.length,2)
  const door = v.passengers[0].walk.route.points[0]
  const [early,late] = byArrival(v)
  assert.equal(early.stay.tavern,late.stay.tavern)
  const insideAt = backAt(early)
  assert.ok(insideAt+.01<backAt(late))
  tick(insideAt-.01)
  assert.ok(early.person.root.visible)
  tick(insideAt+.01)
  assert.equal(early.stay.phase,'inside')
  assert.equal(late.stay.phase,'approach')
  assert.deepEqual(visible(visits),[late.person.root])
  assert.equal(v.exit.start,Infinity)
  stillParked()
  tick(backAt(late)+.01)
  assert.ok(v.passengers.every(p => p.stay.phase==='inside'))
  assert.equal(visible(visits).length,0)
  tick(arrival+600)
  const guests = v.passengers.filter(p => p.stay?.phase==='inside')
  assert.equal(guests.length,2)
  assert.deepEqual(guests.map(p => p.stay.nights),[1,1])
  stillParked()
  const probe = [{x:v.car.root.position.x,z:v.car.root.position.z,at:arrival+600}]
  assert.ok(book.walkDelay(probe)>0)
  assert.equal(book.walkDelay(probe,v),0)
  // Resume after all stays are due. Both reservations commit together.
  const dawn = arrival+3*86400
  tick(dawn,3)
  assert.ok(guests.every(p => p.stay.phase==='checkout'))
  assertOuting(v,book,guests[0].walk.start)
  const [first,last] = byArrival(v)
  tick(backAt(first)+.1,3)
  assert.ok(first.returned && !last.returned)
  stillParked()
  tick(backAt(last)-.1,3)
  stillParked()
  assert.ok(last.person.root.visible)
  const {x,z} = last.person.root.position
  assert.ok(Math.hypot(x-door.x,z-door.z)<1e-6)
  depart(3)
})

test('confirmed parking removal fades the party together and releases every reservation', () => {
  const {visits,v,book,tick,stillParked,cleared} = arrive(25)
  const now = v.passengers.map(p => p.walk.start+.5).find(at =>
    v.passengers.filter(p => p.walk.start<at && at+.2<backAt(p)).length>=2)
  assert.ok(Number.isFinite(now))
  tick(now)
  const outside = visible(visits)
  assert.ok(outside.length>=2)
  const reservations = book.entries.size
  visits.index([],[])
  tick(now)
  tick(now+.225)
  stillParked()
  assert.ok(Math.abs(visits.selectionOpacity(lot)-.5)<1e-6)
  assert.deepEqual(visible(visits),outside)
  tick(now+.449)
  assert.equal(book.entries.size,reservations)
  tick(now+.45)
  cleared()
})
