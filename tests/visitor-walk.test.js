import assert from 'node:assert/strict'
import { test } from 'node:test'
import { coastalPlots } from '../src/game/harbor-land.ts'
import { decorationGroups } from '../src/game/production-lines.ts'
import { inspectionStop } from '../src/harbor/inspection-paths.ts'
import { safeStop, streetDelay } from '../src/harbor/inspection-traffic.ts'
import { apron, bayOffset, boardingOffset, boardingZ, parkedZ } from '../src/harbor/parking-apron.ts'
import { parkingDrive } from '../src/harbor/parking-drive.ts'
import { boardOffset, boardWidth, onPlot } from '../src/harbor/plot-grid.ts'
import { crosswalks } from '../src/harbor/production-roads.ts'
import { roadStudMask } from '../src/harbor/road-studs.ts'
import { returnFromTavern, visitorWalk } from '../src/harbor/visitor-walk.ts'

const lot = { kind:'parking', x:-16, z:-74, turn:0 }
const lamp = (x,z,turn=0) => ({kind:'lamp', x, z, turn})

// Keep the same timer through a turn, a change of activity or a traffic
// wait. Only movement in the ground plane starts another pause.
function assertPauseLimit(trip) {
  const {points} = trip
  let anchor = points[0]
  for (let i=1;i<points.length;i++) {
    const a = points[i-1], b = points[i]
    assert.ok(b.at>a.at)
    if (Math.hypot(b.x-anchor.x,b.z-anchor.z)>1e-7) {
      const distance = Math.hypot(b.x-a.x,b.z-a.z)
      const p = trip.sample((a.at+b.at)/2-points[0].at)
      assert.ok(Math.abs(distance-2*(b.at-a.at))<1e-6)
      assert.ok(p.walking && Math.abs(p.speed-2)<1e-6)
      anchor = b
      continue
    }
    const seconds = b.at-anchor.at
    assert.ok(seconds<=3+1e-6,`stationary at (${b.x},${b.z}) for ${seconds}s from ${anchor.at}`)
    assert.ok(safeStop(b.x,b.z))
    const p = trip.sample((a.at+b.at)/2-points[0].at)
    assert.ok(!p.walking && Math.hypot(p.x-b.x,p.z-b.z)<1e-6)
  }
}

test('both bays fade beside the parked car, stroll without photos and return to that bay', () => {
  for (const bay of [0,1]) {
    const trip = visitorWalk(lot,bay,[lot,{...lot,x:-8},lamp(-72,-74)],21,5)
    assertPauseLimit(trip)
    assert.ok(Number.isFinite(trip.duration))
    const seat = [lot.x+boardOffset+boardingOffset(bay), 0, lot.z+boardOffset+boardingZ]
    for (const t of [0,trip.duration]) {
      const p = trip.sample(t)
      assert.deepEqual([p.x,p.y,p.z],seat)
      assert.equal(p.opacity,0)
      assert.ok(!p.walking)
    }
    for (const t of [.2,trip.duration-.2]) {
      const p = trip.sample(t)
      assert.ok(p.opacity>0 && p.opacity<1)
      assert.deepEqual([p.x,p.y,p.z],seat)
    }
    let away = false
    for (let t=0; t<trip.duration; t+=.125) {
      const p = trip.sample(t)
      assert.equal(p.photo,0)
      assert.equal(p.flash,0)
      if (p.walking && p.opacity===1 && Math.abs(p.x-lot.x)>6) away = true
    }
    assert.ok(away)
    const pauses = trip.points.slice(2,-1).flatMap((p,i) => {
      const prev = trip.points[i+1]
      return p.x===prev.x && p.z===prev.z ? [p.at-prev.at] : []
    })
    assert.equal(pauses.length,2)
    for (const seconds of pauses) assert.ok(Math.abs(seconds-1.5)<1e-6)
  }
})

test('visitors leave and return through the outer door of the actual car in all four orientations', () => {
  const lots = [lot, {...lot,x:-8,turn:1}, {...lot,z:-98,turn:2}, {...lot,x:-48,turn:3}]
  for (const start of lots) for (const bay of [0,1]) {
    const {x,z,dx,dz} = apron(start), side = bay ? 1 : -1
    const drive = parkingDrive(start,bay,false), car = drive.sample(drive.duration)
    for (const places of [[],[lamp(-24,-82)]]) {
      const trip = visitorWalk(start,bay,[...lots,...places],2,0)
      assert.deepEqual(shots(trip),places)
      assert.ok(Math.abs(trip.points[1].at-.45)<1e-6)
      assert.ok(Math.abs(trip.duration-trip.points.at(-2).at-.45)<1e-6)
      for (const t of [0,.2,.44,trip.duration-.44,trip.duration-.2,trip.duration]) {
        const p = trip.sample(t)
        const rx = p.x-car.x, rz = p.z-car.z
        // The actual car's long axis is local +X. Stand abreast of the
        // midpoint, clear of the 2.5-wide body, never by either bumper.
        assert.ok(Math.abs(rx*Math.cos(car.yaw)-rz*Math.sin(car.yaw))<1e-6)
        assert.ok(Math.hypot(rx,rz)>=1.25+1.35)
        assert.ok(Math.abs((p.x-x)*dz-(p.z-z)*dx-side*4)<1e-6)
        assert.ok(Math.abs((p.x-x)*dx+(p.z-z)*dz-parkedZ)<1e-6)
        assert.equal(p.y,0)
        assert.equal(p.walking,false)
        if (t===0 || t===trip.duration) {
          const outward = side*(Math.sin(p.yaw)*dz-Math.cos(p.yaw)*dx)
          assert.ok(t===0 ? outward>.999 : outward<-.999)
          assert.equal(p.opacity,0)
        } else assert.ok(p.opacity>0 && p.opacity<1)
      }
      const nearby = coastalPlots.filter(q => Math.abs(q.x-start.x)<=8 && Math.abs(q.z-start.z)<=8)
      for (let i=1;i<trip.points.length;i++) {
        const a = trip.points[i-1], b = trip.points[i]
        assert.ok(a.x===b.x || a.z===b.z)
        for (const q of nearby) assertClearOfBoard(a,b,q)
        if (i===2 || i===trip.points.length-2) assert.equal(trip.sample((a.at+b.at)/2).y,0)
      }
    }
  }
})

function assertClearOfBoard(a,b,q) {
  const x = q.x+boardOffset, z = q.z+boardOffset, half = boardWidth/2
  assert.ok(Math.max(a.x,b.x)<x-half || Math.min(a.x,b.x)>x+half ||
            Math.max(a.z,b.z)<z-half || Math.min(a.z,b.z)>z+half)
}

test('passing another car park keeps the visitor on the original verge', () => {
  const neighbour = {...lot,x:-24}
  const trip = visitorWalk(lot,0,[lot,neighbour,lamp(-40,-74)],4,0)
  let passed = false
  for (let t=0; t<trip.duration; t+=.125) {
    const p = trip.sample(t)
    if (Math.abs(p.x-neighbour.x-.5)>3 || p.z!==neighbour.z+.5+4.5) continue
    assert.equal(p.y,0)
    passed = true
  }
  assert.ok(passed)
})

function shots(trip) {
  assert.ok(Number.isFinite(trip.duration))
  assertPauseLimit(trip)
  const targets = []
  const photos = []
  const shutters = []
  const angles = new Map()
  let raised = false, flashing = false
  // Even the shortest phase (the 60 ms flash peak) spans a sample.
  for (let t=0; t<trip.duration; t+=1/32) {
    const p = trip.sample(t)
    if (p.flash>0) {
      assert.ok(p.flash<=1)
      assert.equal(p.photo,1)
      if (!flashing) shutters.push(p.target)
    }
    flashing = p.flash>0
    if (p.photo===1) {
      assert.ok(!p.walking && p.target)
      const bearing = Math.atan2(p.target.x+boardOffset-p.x,p.target.z+boardOffset-p.z)
      assert.ok(Math.cos(p.yaw-bearing)>.999)
      if (!raised) {
        photos.push(p.target)
        if (targets.at(-1)!==p.target) targets.push(p.target)
        if (!angles.has(p.target)) angles.set(p.target,[])
        angles.get(p.target).push(p.yaw)
      }
    }
    raised = p.photo===1
  }
  assert.deepEqual(shutters,photos)
  for (const bearings of angles.values()) {
    assert.ok(bearings.length>=2)
    assert.ok(bearings.some(a => bearings.some(b => Math.cos(a-b)<=.5+1e-6)))
  }
  return targets
}

// Only the pauses at the inspection point mark arrival and departure.
// A straight passage along the same verge is not another visit.
function visitRange(points,target) {
  const stop = inspectionStop(target)
  const holds = points.flatMap((p,i) => {
    const next = points[i+1]
    return p.x===stop.x && p.z===stop.z && next?.x===p.x && next.z===p.z ? [i] : []
  })
  assert.ok(holds.length>=2)
  return [holds[0],holds.at(-1)+1]
}

// A sightseer may turn after looking at the building. Outside the visit,
// check both approaches even when the U-turn is hidden by a wait.
function assertNoRetrace(trip,target,context) {
  const [first,last] = visitRange(trip.points,target)
  let previous
  for (let i=1; i<trip.points.length; i++) {
    const a = trip.points[i-1], b = trip.points[i]
    const dx = b.x-a.x, dz = b.z-a.z
    assert.ok(b.at>a.at && (dx===0 || dz===0),context)
    if (!dx && !dz) {
      assert.ok(safeStop(a.x,a.z),context)
      if (i>first && i<=last) previous = undefined
      continue
    }
    assert.ok(Math.abs(Math.hypot(dx,dz)-2*(b.at-a.at))<1e-6,context)
    if (previous) {
      assert.ok(previous.dx*dx+previous.dz*dz>=0,
        `${context}: retraced (${previous.x},${previous.z}) → (${a.x},${a.z}) → (${b.x},${b.z})`)
    }
    previous = {x:a.x,z:a.z,dx,dz}
  }
}

for (const [name,parking,target] of [
  // Heading north, the old entrance connected (-19.5,-101.5) to the
  // inspection stop at (-19.5,-99) before heading back up to the verge.
  ['north crossing',{x:-16,z:-98,turn:2},lamp(-16,-114)],
  ['south crossing',{x:-16,z:-114,turn:0},lamp(-16,-98,2)],
  ['east driveway',{x:-8,z:-90,turn:1},lamp(-16,-98,1)],
  ['west driveway',{x:-48,z:-90,turn:3},lamp(-40,-82,3)],
  // The side approach passes the crosswalk landing at (-3.5,-70)
  // before the verge at (-3.5,-69). Do not walk past it and come back.
  ['side entrance to crossing',{x:-8,z:-74,turn:1},lamp(24,-90,2)],
  ['westbound verge',lot,lamp(-40,-74)],
  ['eastbound verge',lot,lamp(-8,-74)]
]) {
  test(`visitors join the route without doubling back on either side of the photo: ${name}`, () => {
    for (const bay of [0,1]) {
      const trip = visitorWalk(parking,bay,[target],43,119)
      assert.deepEqual(shots(trip),[target])
      const start = trip.points[0], end = trip.points.at(-1)
      assert.deepEqual([end.x,end.z],[start.x,start.z])
      assertNoRetrace(trip,target,`${name}, bay ${bay}`)
    }
  })
}

// These outer bays lie beside the turning traffic at the waterfront.
// Both doors still need a route that goes beyond the two fades.
for (const [z,turn,bay] of [[-20,0,1],[-4,2,0]]) {
  const parking = {kind:'parking',x:-64,z,turn}
  const target = lamp(-80,z,turn)
  for (const places of [[target],[]]) {
    const purpose = places.length ? 'photograph a same-row decoration' : 'take a stroll'
    test(`the bay beside the waterfront bend at z=${z} lets a visitor ${purpose} and return`, () => {
      const trip = visitorWalk(parking,bay,[parking,...places],43,119)
      assert.deepEqual(shots(trip),places)
      const start = trip.points[0], end = trip.points.at(-1)
      assert.deepEqual([end.x,end.z],[start.x,start.z])
      let away = false
      for (let t=0; t<trip.duration; t+=.125) {
        const p = trip.sample(t)
        if (!places.length) assert.equal(p.photo,0)
        if (p.walking && p.opacity===1 && Math.abs(p.x-start.x)>6) away = true
        if (!p.walking && p.opacity===1) assert.ok(safeStop(p.x,p.z))
      }
      assert.ok(away,'the visitor must leave the bay between fades')
      if (places.length) assertNoRetrace(trip,target,`waterfront bend z=${z}`)
    })
  }
}

test('neighbourhood visits sample different decorations without replacement', () => {
  const places = [-8,-24,-32,-40,-48].map(x => lamp(x,-74))
  const orders = new Set()
  for (let seed=0; seed<8; seed++) {
    const targets = shots(visitorWalk(lot,0,[lot,...places],seed,10))
    assert.ok(targets.length===2 || targets.length===3)
    assert.equal(new Set(targets).size,targets.length)
    assert.ok(targets.every(p => places.includes(p)))
    orders.add(targets.map(p => p.x).join(','))
  }
  assert.ok(orders.size>1)
  const edge = lamp(-64,-74)
  assert.deepEqual(shots(visitorWalk(lot,1,[edge,lamp(-64,-82)],0,0)),[edge])
})

const inn = {kind:'tavern',x:-40,z:-74,turn:0}
const tent = {kind:'tent',x:-32,z:-82,turn:2}
const otherInn = {...inn,x:-48}
const lotEdge = {kind:'C',index:0,x:32,z:-74,turn:0}
const innEdge = {kind:'P',index:0,x:-88,z:-74,turn:0}
const beyond = {...innEdge,index:1,z:-82}

test('no building on the tourism tab can be a sightseeing or photo target', () => {
  for (const kind of decorationGroups.tourismTab) {
    const building = {kind,x:-24,z:-74,turn:0}
    const trip = visitorWalk(lot,0,[building],7,10)
    assert.deepEqual(trip.targets,[],kind)
    assert.deepEqual(shots(trip),[],kind)
    const checkout = returnFromTavern(lot,1,inn,10,false,{seed:7,targets:[building]})
    assert.deepEqual(checkout.targets,[],kind)
    assert.deepEqual(shots(checkout),[],kind)
  }
})

test('day visitors photograph all six production types alongside decorations within the lot circle', () => {
  const decor = lamp(-24,-74)
  const excluded = [lot,{...lot,x:-8},inn,tent,innEdge,beyond]
  const stroll = visitorWalk(lot,0,excluded,7,10)
  assert.deepEqual(stroll.targets,[])
  assert.deepEqual(shots(stroll),[])
  for (const kind of ['C','L','F','M','I','P']) {
    const line = {...lotEdge,kind,index:2}
    const targets = shots(visitorWalk(lot,0,[...excluded,decor,line],7,10))
    assert.equal(targets.length,2)
    assert.deepEqual(new Set(targets),new Set([line,decor]))
  }
})

test('checkout draws from both inclusive circles, skips the lodging and visits an overlapping site once', () => {
  const seed = 7, elapsed = 10
  const checkout = places => returnFromTavern(lot,1,inn,elapsed,false,{
    seed,targets:[lot,{...lot,x:-8},{...inn},otherInn,tent,beyond,...places]
  })
  assert.deepEqual(shots(checkout([])),[])
  const edges = checkout([lotEdge,innEdge])
  const targets = shots(edges)
  assert.equal(targets.length,2)
  assert.deepEqual(new Set(targets),new Set([lotEdge,innEdge]))
  const end = edges.sample(edges.duration)
  assert.deepEqual([end.x,end.z,end.opacity],[lot.x+boardOffset+boardingOffset(1),lot.z+boardOffset+boardingZ,0])

  const shared = lamp(-24,-74)
  const overlap = checkout([shared])
  assert.deepEqual(shots(overlap),[shared])
  // Consecutive photos of the same target collapse in shots(). An extra
  // tour of the same plot would still extend its reserved time.
  const [first,last] = visitRange(overlap.points,shared)
  const [seconds] = visitDurations([shared],seed,elapsed)
  assert.ok(Math.abs(overlap.points[last].at-overlap.points[first].at-seconds)<1e-6)
})

test('losing a sight during checkout preserves the doorway and allows a replacement in the inn circle', () => {
  const elapsed = 119
  const trip = returnFromTavern(lot,0,inn,elapsed,false,{seed:7,targets:[lotEdge]})
  const [inside,open,outside,closed] = trip.points
  const now = (open.at+outside.at)/2
  assert.equal(trip.doorOpen(now-elapsed),1)
  const live = new Map([lot,inn,otherInn,tent,innEdge,beyond].map(p => [p.x+','+p.z,p]))
  assert.ok(trip.needsReplan(now,live))
  const revised = trip.replan(now,live)
  assert.ok(revised)
  assert.deepEqual(revised.points.slice(0,4),[inside,open,outside,closed])
  for (let age=0;age<closed.at-elapsed;age+=.125) {
    assert.equal(revised.doorOpen(age),trip.doorOpen(age))
    assert.deepEqual(revised.sample(age),trip.sample(age))
  }
  assert.deepEqual(shots(revised),[innEdge])
  assert.equal(revised.needsReplan(now,live),false)
  const [first,last] = visitRange(revised.points,innEdge)
  assert.deepEqual(revised.lineVisits,[{
    role:'visitor',line:innEdge,from:revised.points[first].at,to:revised.points[last].at
  }])
  const offers = []
  const busy = trip.replan(now,live,false,visit => {
    offers.push(visit)
    return false
  })
  assert.deepEqual(offers,revised.lineVisits)
  assert.deepEqual(busy.lineVisits,[])
  assert.deepEqual(shots(busy),[])
  const end = revised.sample(revised.duration)
  assert.deepEqual([end.x,end.z,end.opacity],[lot.x+boardOffset+boardingOffset(0),lot.z+boardOffset+boardingZ,0])
})

function visitDurations(places,seed,elapsed) {
  const trip = visitorWalk(lot,0,places,seed,elapsed)
  const targets = shots(trip)
  assert.equal(targets.length,places.length)
  assert.deepEqual(new Set(targets),new Set(places))
  return targets.map(place => {
    const [first,last] = visitRange(trip.points,place)
    const duration = trip.points[last].at-trip.points[first].at
    const seconds = Math.round(duration)
    assert.ok(Math.abs(duration-seconds)<1e-6)
    assert.ok(seconds>=60 && seconds<=180)
    const boards = coastalPlots.filter(p => Math.abs(p.x-place.x)<=8 && Math.abs(p.z-place.z)<=8)
    const sides = new Set()
    let walked = 0, paused = 0, photos = 0
    for (let i=first;i<last;i++) {
      const a = trip.points[i], b = trip.points[i+1]
      const span = b.at-a.at, distance = Math.hypot(b.x-a.x,b.z-a.z)
      assert.ok(span>0 && (a.x===b.x || a.z===b.z))
      // Axis-aligned legs cannot intersect the current or adjacent boards,
      // even between two sampled animation frames.
      for (const q of boards) assertClearOfBoard(a,b,q)
      const middle = trip.sample(a.at-elapsed+span/2)
      assert.equal(middle.walking,distance>0)
      assert.ok(Math.hypot(middle.x-(a.x+b.x)/2,middle.z-(a.z+b.z)/2)<1e-6)
      if (distance) {
        assert.ok(Math.abs(distance-2*span)<1e-6)
        assert.equal(middle.photo,0)
        const axis = a.x===b.x ? 'x' : 'z'
        const offset = a[axis]-place[axis]-boardOffset
        if (Math.abs(offset)>boardWidth/2) sides.add(axis+Math.sign(offset))
        walked += distance
        paused = 0
      } else {
        paused += span
        assert.ok(paused<=3+1e-6)
        assert.ok(safeStop(a.x,a.z))
        if (middle.photo) {
          photos++
          assert.ok(Math.abs(span-2.2)<1e-6)
          assertPhoto(trip,place,a.at-elapsed,a.x,a.z)
        }
      }
    }
    assert.ok(walked>=8 && sides.size>=2 && photos>=2)
    return seconds
  })
}

function assertPhoto(trip,place,start,x,z) {
  const yaw = Math.atan2(place.x+boardOffset-x,place.z+boardOffset-z)
  for (const [dt,photo] of [
    [.1,0],[.499,0],[.501,'raising'],[.7,'raising'],[.899,'raising'],
    [.901,1],[.949,1],[1.251,1],[1.299,1],
    [1.301,'lowering'],[1.5,'lowering'],[1.699,'lowering'],[1.701,0],[2.199,0]
  ]) {
    const p = trip.sample(start+dt)
    assert.deepEqual([p.x,p.z,p.walking,p.opacity],[x,z,false,1])
    if (dt>=.5) assert.ok(Math.cos(p.yaw-yaw)>.999)
    if (typeof photo==='number') assert.equal(p.photo,photo)
    else assert.ok(p.photo>0 && p.photo<1,photo)
    if (p.photo) assert.equal(p.target,place)
    assert.equal(p.flash,0)
  }
  // Trigger 50 ms after the camera reaches eye level. Check the exact
  // boundaries independently of where any animation frame happens to land.
  const shutter = start+.95
  assert.equal(trip.sample(shutter-.001).flash,0)
  for (const [dt,expected] of [[0,1],[.06,1],[.12,.84375],[.18,.5],[.24,.15625],[.3,0]]) {
    const p = trip.sample(shutter+dt)
    assert.deepEqual([p.target,p.photo,p.walking],[place,1,false])
    assert.ok(Math.abs(p.flash-expected)<1e-6)
  }
  assert.ok(trip.sample(shutter+.299).flash>0)
  assert.equal(trip.sample(shutter+.3).flash,0)
  assert.equal(trip.sample(shutter+1).flash,0)
}

test('decoration visits vary by seed and stop, retaining their minute-scale durations on rescheduling', () => {
  const places = [lamp(-32,-74),lamp(-40,-74)]
  const samples = []
  for (let seed=0; seed<12; seed++) {
    const durations = visitDurations(places,seed,119.375)
    assert.deepEqual(visitDurations(places,seed,148.875),durations)
    assert.deepEqual(visitDurations([...places].reverse(),seed,148.875),durations)
    samples.push(durations)
  }
  // Equal draws are allowed, but the two stops cannot always share one draw.
  assert.ok(samples.some(([first,second]) => first!==second))
  for (const index of [0,1]) assert.ok(new Set(samples.map(row => row[index])).size>1)
})

test('long tours keep moving between short stops at inner plots and all four block corners', () => {
  const elapsed = 119.375
  const targets = [
    lamp(-24,-82,0),lamp(-8,-74,1),lamp(-48,-74,3),
    lamp(-8,-98,2),lamp(-48,-98,0)
  ]
  for (const target of targets) {
    let covered = false
    for (let seed=0;seed<32 && !covered;seed++) {
      const trip = visitorWalk(lot,seed%2,[target],seed,elapsed)
      const [first,last] = visitRange(trip.points,target)
      const duration = trip.points[last].at-trip.points[first].at
      if (duration<150-1e-6) continue
      covered = true
      assert.ok(duration<=180+1e-6)
      assert.deepEqual(shots(trip),[target])
      assertReservationMatches(trip,elapsed)
      let departures = 0, moving = false
      for (let i=first;i<last;i++) {
        const a = trip.points[i], b = trip.points[i+1]
        const distance = Math.hypot(b.x-a.x,b.z-a.z)
        if (distance>0) {
          assert.ok(Math.abs(distance-2*(b.at-a.at))<1e-6)
          if (!moving) departures++
        }
        moving = distance>0
      }
      assert.ok(departures>=3)
    }
    assert.ok(covered,`no long visit at (${target.x},${target.z})`)
  }
})

test('a photo visit also pauses to look around near the entrance on the way back', () => {
  const trip = visitorWalk(lot,0,[lamp(-40,-74)],7,0)
  const gate = trip.points.at(-1)
  let photographed = false, stopped = 0
  for (let t=0; t<trip.duration; t+=.125) {
    const p = trip.sample(t)
    if (p.photo) photographed = true
    if (photographed && !p.walking && !p.photo && p.opacity===1 &&
        Math.hypot(p.x-gate.x,p.z-gate.z)<=5) stopped += .125
  }
  assert.ok(stopped>=1)
})

function assertRoundTripCrossings(trip,destination) {
  const { left, top, width, data } = roadStudMask(), marks = crosswalks()
  assert.deepEqual(shots(trip),[destination])
  let visited = false, out = false, back = false
  let leg = 1
  for (let t=0; t<trip.duration; t+=.125) {
    const p = trip.sample(t)
    if (p.photo) visited = true
    if (!data[(Math.floor(p.z)-top)*width + Math.floor(p.x)-left]) continue
    assert.ok(p.walking)
    const at = trip.points[0].at+t
    while (leg<trip.points.length-1 && trip.points[leg].at<=at) leg++
    const a = trip.points[leg-1], b = trip.points[leg]
    assert.ok(Math.abs(Math.hypot(b.x-a.x,b.z-a.z)-2*(b.at-a.at))<1e-6)
    assert.ok(marks.some(w => w.horizontal
      ? p.x===w.x && Math.abs(p.z-w.z)<=w.width/2+.15
      : p.z===w.z && Math.abs(p.x-w.x)<=w.width/2))
    if (visited) back = true
    else out = true
  }
  assert.ok(out && back)
}

test('the outward and return paths cross the live lane on the actual white bars', () => {
  const destination = lamp(-16,-114)
  const trip = visitorWalk({...lot,z:-98,turn:2},1,[destination],43,119)
  assertRoundTripCrossings(trip,destination)
})

test('losing a destination on the crossing preserves the crossing before returning to the same door', () => {
  const elapsed = 119, destination = lamp(-16,-114)
  const trip = visitorWalk({...lot,z:-98,turn:2},1,[destination],43,elapsed)
  const {left,top,width,data} = roadStudMask()
  const onRoad = p => data[(Math.floor(p.z)-top)*width+Math.floor(p.x)-left]
  const [arrival] = visitRange(trip.points,destination)
  let age = 0
  while (age<trip.points[arrival].at-elapsed && !onRoad(trip.sample(age))) age += .125
  assert.ok(onRoad(trip.sample(age)))
  const live = new Map(), now = elapsed+age
  assert.ok(trip.needsReplan(now,live))
  const back = trip.replan(now,live)
  assert.ok(back && back.duration<trip.duration)
  assert.equal(back.points[0].at,elapsed)
  assert.equal(streetDelay(back.points),0)
  assert.deepEqual(shots(back),[])
  const landing = trip.points.find(p => p.at>now && !onRoad(p) && trip.sample(p.at-elapsed).y<1e-6)
  assert.ok(landing)
  for (let t=age;t<landing.at-elapsed;t+=.125) {
    const before = trip.sample(t), after = back.sample(t)
    assert.ok(Math.hypot(before.x-after.x,before.z-after.z,before.y-after.y)<1e-6)
    assert.ok(after.walking)
  }
  const landed = back.sample(landing.at-elapsed)
  assert.ok(Math.hypot(landed.x-landing.x,landed.z-landing.z,landed.y)<1e-6)
  const door = trip.points[0], end = back.sample(back.duration)
  assert.deepEqual([end.x,end.z,end.opacity],[door.x,door.z,0])
})

test('removing a future stop leaves the current sightseeing and photographs intact', () => {
  const elapsed = 119.375, places = [lamp(-32,-74),lamp(-40,-74)]
  const trip = visitorWalk(lot,0,places,7,elapsed)
  const [current,next] = shots(trip)
  assert.ok(current && next)
  const [first,last] = visitRange(trip.points,current)
  const now = (trip.points[first].at+trip.points[first+1].at)/2
  const live = new Map([[current.x+','+current.z,{...current}]])
  assert.ok(trip.needsReplan(now,live))
  const revised = trip.replan(now,live)
  assert.ok(revised && revised.duration<trip.duration)
  assert.equal(revised.needsReplan(now,live),false)
  assert.deepEqual(shots(revised),[current])
  assert.equal(streetDelay(revised.points),0)
  assertReservationMatches(revised,elapsed)
  for (let t=0;t<trip.points[last].at-elapsed;t+=.125) {
    assert.deepEqual(revised.sample(t),trip.sample(t))
  }
})

test('a long wait for the return crossing never strands the visitor at the kerb', () => {
  // This return used to stop at (-4,-102) from 253.8875 to 257.441909.
  const destination = lamp(-24,-98,3)
  const trip = visitorWalk({x:8,z:-130,turn:3},0,[destination],443,83.125)
  assertRoundTripCrossings(trip,destination)
  assert.equal(streetDelay(trip.points),0)
  assertReservationMatches(trip,83.125)
})

test('a one-stud approach splits the wait between landing and bank without moving the crossing', () => {
  const elapsed = 117.125, destination = lamp(24,-122,3)
  const trip = visitorWalk({x:-8,z:-98,turn:2},1,[destination],1677,elapsed)
  const {points} = trip
  const i = points.findIndex((p,j) => p.x===-3.5 && p.z===-109 &&
    points[j+1]?.x===-3.5 && points[j+1].z===-110)
  assert.ok(i>0)
  const [corner,bank,leave,crossing] = points.slice(i,i+4)
  const landed = points.findLastIndex((p,j) => j<=i && points[j-1]?.y>0 && !p.y)
  assert.ok(landed>=0 && landed<i)
  const [landing,resume] = points.slice(landed,landed+2)
  assert.deepEqual([landing.x,landing.z],[resume.x,resume.z])
  assert.ok(resume.at>landing.at && resume.at-landing.at<=3+1e-6)
  assert.ok(Math.abs(bank.at-corner.at-.5)<1e-6)
  assert.deepEqual([leave.x,leave.z],[bank.x,bank.z])
  assert.ok(leave.at-bank.at<=3+1e-6)
  assert.ok(Math.abs(leave.at-131.250135)<1e-6)
  assert.ok(crossing.x>leave.x && crossing.z===leave.z)
  assert.ok(Math.abs(crossing.x-leave.x-2*(crossing.at-leave.at))<1e-6)
  assertRoundTripCrossings(trip,destination)
  assert.equal(streetDelay(points),0)
  assertReservationMatches(trip,elapsed)
})

test('east and west exits on the single-row strip go around the boards', () => {
  for (const [x,turn] of [[-64,1],[-104,3]]) {
    const parking = {x,z:-59,turn}
    const target = lamp(-80,-59)
    const trip = visitorWalk(parking,0,[target],3,12)
    assert.deepEqual(shots(trip),[target])
    let previous
    for (let t=0; t<trip.duration; t+=.125) {
      const p = trip.sample(t)
      assert.ok(!coastalPlots.some(q => onPlot(q,p)))
      if (previous) assert.ok(Math.abs(p.x-previous.x)+Math.abs(p.z-previous.z)<=.25+1e-6)
      previous = {x:p.x,z:p.z}
    }
  }
})

function assertReservationMatches(trip,elapsed) {
  const { points } = trip
  assert.equal(points[0].at,elapsed)
  assert.equal(points.at(-1).at,elapsed+trip.duration)
  let photo = false
  for (let i=1; i<points.length; i++) {
    const a = points[i-1], b = points[i]
    assert.ok(b.at>a.at)
    assert.ok(a.x===b.x || a.z===b.z)
    const hold = a.x===b.x && a.z===b.z
    if (hold) assert.ok(safeStop(a.x,a.z))
    if (i===1 || i===points.length-1) assert.ok(hold)
    for (const t of [.1,.5,.9]) {
      const p = trip.sample(a.at-elapsed+(b.at-a.at)*t)
      assert.ok(Math.abs(p.x-(a.x+(b.x-a.x)*t))<1e-6)
      assert.ok(Math.abs(p.z-(a.z+(b.z-a.z)*t))<1e-6)
      assert.equal(p.walking,!hold)
      if (p.photo) photo = true
    }
  }
  assert.ok(photo)
}

test('reservations trace the rendered trip in absolute traffic seconds including every hold', () => {
  const elapsed = 119.375
  const trip = visitorWalk({...lot,z:-98,turn:2},0,[lamp(-16,-114)],43,elapsed)
  assertPauseLimit(trip)
  assertReservationMatches(trip,elapsed)
})

test('the full path clears both parked cars and occupied neighbours on either side of the aisle', () => {
  const lots = [
    {...lot,x:-8,z:-98,turn:1}, {...lot,x:-16,z:-98,turn:2},
    {...lot,x:-48,z:-98,turn:3}, {...lot,x:-40,z:-98,turn:2},
    {...lot,x:-8,z:-90,turn:1}, {...lot,x:-48,z:-90,turn:3}, lot
  ]
  // In each lot's frame all walking segments are axis-aligned. The two
  // interval separations give exact segment-to-car distance, also at rest.
  function gap(a,b,centre,half) {
    return Math.max(0,Math.min(a,b)-centre-half,centre-half-Math.max(a,b))
  }
  for (const start of lots) for (const bay of [0,1]) {
    const { points } = visitorWalk(start,bay,[...lots,lamp(-24,-82)],31,12)
    for (const lot of lots) {
      const {x,z,dx,dz} = apron(lot)
      const u = p => (p.x-x)*dz-(p.z-z)*dx
      const v = p => (p.x-x)*dx+(p.z-z)*dz
      for (let i=1; i<points.length; i++) {
        const a = points[i-1], b = points[i]
        assert.ok(a.x===b.x || a.z===b.z)
        const longitudinal = gap(v(a),v(b),parkedZ,2.25)
        for (const side of [0,1]) {
          const lateral = gap(u(a),u(b),bayOffset(side),1.25)
          assert.ok(Math.hypot(longitudinal,lateral)>=1.35)
        }
      }
    }
  }
})
