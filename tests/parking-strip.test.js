import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import { createServer } from 'vite'
import { coastalPlots } from '../src/game/harbor-land.ts'
import { promenade } from '../src/harbor/visitor-tour.ts'

let server, ParkingVisits, PassageBook, parkingTurns
before(async () => {
  server = await createServer({
    configFile: false,
    server: { middlewareMode: true, hmr: false, ws: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  })
  ;({ ParkingVisits } = await server.ssrLoadModule('/src/harbor/parking-visits.ts'))
  ;({ PassageBook } = await server.ssrLoadModule('/src/harbor/passage-book.ts'))
  ;({ parkingTurns } = await server.ssrLoadModule('/src/game/parking.ts'))
})
after(async () => { await server?.close() })

test('each strip promenade uses one board of the opposite verge and returns via its aisle', () => {
  const plot = {x:-96,z:-59}, block = {x:-84,z:-59,strip:true}
  for (const side of [-1,1]) for (const direction of [-1,1]) {
    const stop = {x:-95.5,z:-58.5+direction*4.5}
    const aisle = stop.x+side*4, verge = -58.5-direction*4.5
    const steps = []
    let elapsed = 0, previous = stop
    promenade(plot,block,stop,3500,2,() => side<0 ? .25 : .75,(p,dt) => {
      const distance = Math.hypot(p.x-previous.x,p.z-previous.z)
      if (!distance) assert.ok(dt<=3)
      else assert.ok(Math.abs(distance-2*dt)<1e-6)
      elapsed += dt
      steps.push(p)
      previous = p
    })
    assert.deepEqual(steps.slice(0,2),[{x:aisle,z:stop.z},{x:aisle,z:verge}])
    assert.deepEqual(steps.slice(-3),[{x:aisle,z:verge},{x:aisle,z:stop.z},stop])
    const circuit = steps.slice(2,-3)
    assert.ok(circuit.length>2)
    assert.ok(circuit.every(p => p.z===verge && Math.abs(p.x-stop.x)<=2.5))
    assert.ok(Math.abs(elapsed-3500)<1e-6)
  }
})

test('short strip walks keep their speed through both corners and the final turn', () => {
  const plot={x:-96,z:-59}, block={x:-84,z:-59,strip:true}, stop={x:-95.5,z:-54}
  // Four studs to the aisle, another nine to the verge, then 6.5 to the far end.
  for (const speed of [1.25,2,3]) for (const room of [.5,3.9,4,4.1,7,12.9,13,13.1,14,19.5,19.51,25,55]) {
    const seconds=2*room/speed
    let from=stop, elapsed=0, walked=0, held=0
    promenade(plot,block,stop,seconds,speed,()=>.75,(to,dt)=>{
      assert.ok(dt>0)
      assert.ok(from.x===to.x || from.z===to.z)
      const distance=Math.hypot(to.x-from.x,to.z-from.z)
      if (distance) {
        assert.ok(distance>=Math.min(1,speed/2)-1e-7)
        assert.ok(Math.abs(distance-dt*speed)<1e-7)
        walked+=distance
        held=0
      } else {
        held+=dt
        assert.ok(held<=3)
      }
      elapsed+=dt
      from=to
    })
    assert.deepEqual(from,stop)
    assert.ok(Math.abs(elapsed-seconds)<1e-7)
    if (room===7 || room===19.5) assert.ok(Math.abs(walked-2*room)<1e-7)
  }
})

function tryCoach(lot,bay,index) {
  for (let i=0;i<5;i++) {
    const seed = 24+index%4+28*i
    const book = new PassageBook()
    const visits = new ParkingVisits(() => ((seed-0x9e3779b1)>>>0)/0x100000000,book)
    visits.index([lot],[lot])
    const [stop] = visits.stops.values()
    // Exercise the route of an existing coach on a bare strip. New coach
    // admissions are tested separately with a qualifying neighbourhood.
    visits.reserveArrival(14+i*17,310,stop,bay,seed,seed%28)
    const [v] = visits.active
    if (!v) {
      assert.equal(book.entries.size,0)
      continue
    }
    assert.equal(v.bay,bay)
    assert.equal(v.passengers.length,5)
    const arrival = v.entry.start+v.entry.drive.duration
    assert.ok(Math.abs(v.returnAt-arrival-3600)<1e-6)
    assert.equal(book.driveDelay(v.entry,v),0)
    assert.equal(book.parkedDelay(v.entry,v.exit,v),0)
    assert.equal(book.driveDelay(v.exit,v),0)
    for (const p of v.passengers) {
      const {points,lineVisits} = p.walk.route
      assert.equal(book.walkDelay(points,p,lineVisits,0),0)
      assert.ok(book.walkDelay(points,undefined,[],0)>0)
      const end = points.at(-1)
      assert.ok(Math.abs(end.at-p.returnAt)<=10)
      assert.ok(end.at<=v.exit.start+1e-6)
      assert.deepEqual([end.x,end.z],[points[0].x,points[0].z])
      assert.ok(points.some(q => Math.hypot(q.x-end.x,q.z-end.z)>1))
    }
    return true
  }
  return false
}

test('all waterfront strip orientations and bays can book five complete coach walks', () => {
  const failed = [], regression = []
  let count = 0
  for (const {x,z} of coastalPlots) {
    if (z!==-59) continue
    for (const turn of parkingTurns(x,z)) for (const bay of [0,1]) {
      if (x===-96) regression.push([turn,bay])
      if (!tryCoach({kind:'parking',x,z,turn},bay,count++)) failed.push({x,z,turn,bay})
    }
  }
  assert.deepEqual(regression,[[0,0],[0,1],[2,0],[2,1]])
  assert.equal(count,112)
  assert.deepEqual(failed,[])
})
