import assert from 'node:assert/strict'
import { test } from 'node:test'
import { safeStop,streetDelay } from '../src/harbor/inspection-traffic.ts'
import { promenade } from '../src/harbor/visitor-tour.ts'
import { returnFromTavern,strollStops,visitorWalk } from '../src/harbor/visitor-walk.ts'

const lot={kind:'parking',x:-16,z:-74,turn:0}
const inn={kind:'tavern',x:-40,z:-74,turn:0}
const line={kind:'C',x:-24,z:-82,turn:0,index:2}
const lamp={kind:'lamp',x:-32,z:-74,turn:0,instanceId:42}
const elapsed=119

function checkWalk(trip,returnAt) {
  const {points}=trip
  const end=points.at(-1)
  assert.ok(end.at<=returnAt+1e-6)
  if (!trip.targets.length) assert.ok(end.at>=returnAt-1e-6)
  assert.equal(trip.sample(trip.duration).opacity,0)
  assert.equal(streetDelay(points),0)
  let anchor=points[0]
  for (let i=1;i<points.length;i++) {
    const p=points[i],prev=points[i-1]
    assert.ok(p.at>prev.at)
    assert.ok(p.x===prev.x || p.z===prev.z)
    const distance=Math.hypot(p.x-prev.x,p.z-prev.z)
    if (distance) assert.ok(Math.abs(distance-2*(p.at-prev.at))<1e-6)
    if (anchor.x!==p.x || anchor.z!==p.z) anchor=p
    else {
      assert.ok(p.at-anchor.at<=3+1e-6)
      assert.ok(safeStop(p.x,p.z))
    }
  }
}

test('empty lots keep walking until the assigned return, including explicit coach turns',()=>{
  for (const bay of [0,1]) for (const seconds of [300,3600]) {
    const returnAt=elapsed+seconds
    for (const stop of [undefined,strollStops(lot,bay)[0]]) {
      const trip=visitorWalk(lot,bay,[],7,elapsed,undefined,stop,false,{returnAt})
      checkWalk(trip,returnAt)
      assert.deepEqual(trip.targets,[])
      assert.deepEqual(trip.lineVisits,[])
      const {x,z}=trip.points[0],end=trip.points.at(-1)
      assert.deepEqual([end.x,end.z],[x,z])
      // A one-board route has six studs between the two margins, with
      // up to 10% inset at either end. A two-board route spans farther.
      const middle=trip.points.filter(p=>p.at>elapsed+seconds*.25 && p.at<elapsed+seconds*.75)
      const xs=middle.map(p=>p.x)
      const oneBoard=seconds===3600 && xs.length>0 && Math.max(...xs)-Math.min(...xs)<=6
      // Two turns per extra lap and at most one two-point look per four.
      const extra=oneBoard ? Math.ceil(seconds/(6*.8))-Math.ceil(seconds/(14*.8)) : 0
      assert.ok(trip.points.length<800+2*extra+2*Math.ceil(extra/4))
      assert.ok(trip.sample(seconds*.8).distance>trip.sample(seconds*.2).distance+10)
      if (seconds===3600) {
        const holds=trip.points.flatMap((p,i,a)=>i && p.x===a[i-1].x && p.z===a[i-1].z
          ? [{x:p.x,duration:p.at-a[i-1].at}] : [])
        assert.ok(new Set(holds.map(p=>p.x)).size>10)
        assert.ok(new Set(holds.map(p=>p.duration.toFixed(2))).size>10)
      }
      const home=trip.replan(elapsed+seconds/2,new Map(),true)
      assert.ok(home && home.duration<trip.duration-30)
      assert.deepEqual(home.sample(1),trip.sample(1))
      assert.equal(streetDelay(home.points),0)
    }
  }
})

test('an ongoing promenade can add a newly built sight without discarding its travelled path',()=>{
  const returnAt=elapsed+3600
  const trip=visitorWalk(lot,0,[],7,elapsed,undefined,undefined,false,{returnAt})
  const original=structuredClone(trip.points)
  const i=original.findIndex((p,i)=>p.at>elapsed+600 &&
    (p.x!==original[i-1].x || p.z!==original[i-1].z))
  assert.ok(i>0)
  const now=(original[i-1].at+original[i].at)/2
  const position={...trip.sample(now-elapsed)}
  const live=new Map([['-24,-82',line]])
  assert.equal(trip.needsReplan(now,live),false)
  assert.equal(trip.replan(now,new Map()),undefined)
  assert.equal(trip.replan(returnAt-59,live),undefined)

  let lineChecks=0, pathChecks=0
  assert.equal(trip.replan(now,live,false,()=>{ lineChecks++; return false }),undefined)
  assert.equal(trip.replan(now,live,false,()=>true,()=>{ pathChecks++; return false }),undefined)
  assert.ok(lineChecks>0 && pathChecks>0)
  assert.deepEqual(trip.points,original)
  assert.deepEqual(trip.targets,[])
  assert.deepEqual(trip.lineVisits,[])
  assert.deepEqual(trip.sample(now-elapsed),position)
  checkWalk(trip,returnAt)

  const revised=trip.replan(now,live,false,()=>true,()=>true)
  assert.ok(revised)
  assert.deepEqual(revised.points.slice(0,i),original.slice(0,i))
  const splice=revised.sample(now-elapsed)
  assert.ok(Math.hypot(splice.x-position.x,splice.z-position.z)<1e-6)
  assert.deepEqual(revised.targets,[line])
  assert.equal(revised.lineVisits.length,1)
  const [booking]=revised.lineVisits
  assert.ok(booking.from>=now && booking.to-booking.from>=60-1e-6)
  assert.equal(revised.needsReplan(now,live),false)
  assert.equal(revised.replan(now,live),undefined)
  assert.ok(revised.duration<trip.duration)
  checkWalk(revised,returnAt)
})

test('a strip aisle centre leads to the verge before the first horizontal step',()=>{
  const plot={x:-4,z:-59},block={x:0,z:-59,strip:true}
  const stop={x:.5,z:-58.5}
  let prev=stop,at=0,crossed=false
  promenade(plot,block,stop,300,2,()=>.25,(next,dt)=>{
    if (prev.x!==next.x) {
      assert.equal(prev.z,next.z)
      assert.equal(Math.abs(next.z-stop.z),4.5)
      crossed=true
    }
    const distance=Math.hypot(next.x-prev.x,next.z-prev.z)
    if (distance) assert.ok(Math.abs(distance-dt*2)<1e-7)
    else assert.ok(dt<=3)
    prev=next
    at+=dt
  })
  assert.ok(crossed && Math.abs(at-300)<1e-6)
  assert.deepEqual(prev,stop)
})

test('prefer an unclaimed stop and book only a full visit that fits before return',()=>{
  const returnAt=elapsed+340
  const plan={returnAt,avoid:new Set(['-32,-74'])}
  const trip=visitorWalk(lot,0,[lamp,line],7,elapsed,undefined,undefined,false,plan)
  checkWalk(trip,returnAt)
  assert.equal(trip.targets[0],line)
  const [reservation]=trip.lineVisits
  assert.ok(reservation.to-reservation.from>=60 && reservation.to-reservation.from<=180)
  assert.ok(reservation.to<returnAt)
  const busy=visitorWalk(lot,0,[lamp,line],7,elapsed,()=>false,undefined,false,plan)
  checkWalk(busy,returnAt)
  assert.deepEqual(busy.targets,[lamp])
  assert.deepEqual(busy.lineVisits,[])
  const short=visitorWalk(lot,0,[line],7,elapsed,undefined,undefined,false,{returnAt:elapsed+59})
  checkWalk(short,elapsed+59)
  assert.deepEqual(short.targets,[])
  assert.deepEqual(short.lineVisits,[])
})

test('a timed tour takes every reachable site once and returns without filling the spare hour',()=>{
  const sites=[-48,-40,-32,-24,-16].flatMap((x,i)=>[
    {...lamp,x,z:-98,turn:2,instanceId:2*i+1},
    {...lamp,x,z:-82,turn:0,instanceId:2*i+2},
  ])
  const returnAt=elapsed+3600
  const trip=visitorWalk(lot,0,sites,7,elapsed,undefined,undefined,false,{returnAt})
  checkWalk(trip,returnAt)
  assert.equal(trip.targets.length,sites.length)
  assert.deepEqual(new Set(trip.targets),new Set(sites))
  assert.ok(trip.duration<sites.length*(180+60)+60)

  const solo=visitorWalk(lot,0,[line],7,elapsed,undefined,undefined,false,{returnAt})
  checkWalk(solo,returnAt)
  assert.deepEqual(solo.targets,[line])
  assert.equal(solo.lineVisits.length,1)
  assert.ok(solo.points.at(-1).at-solo.lineVisits[0].to<60)
})

test('a blocked path switches to another sight, then revisits the first candidate without ghost bookings',()=>{
  const returnAt=elapsed+600, attempts=[]
  const trip=visitorWalk(lot,0,[lamp,line],7,elapsed,undefined,undefined,false,{
    returnAt,avoid:new Set(['-32,-74']),
    canWalk(points) {
      attempts.push(points)
      return attempts.length>1
    },
  })
  checkWalk(trip,returnAt)
  assert.deepEqual(trip.targets,[lamp,line])
  assert.equal(attempts.length,3)
  assert.deepEqual(attempts[1][0],attempts[0][0])
  assert.equal(trip.lineVisits.length,1)
  assert.ok(trip.lineVisits[0].from>=attempts[1].at(-1).at)
  assert.ok(trip.points.at(-1).at-trip.lineVisits[0].to<60)
})

test('a temporarily occupied line is retried after a short walk, even if a companion chose it first',()=>{
  const returnAt=elapsed+360, requests=[], walks=[]
  const available=visit=>{
    requests.push(visit)
    return visit.from>requests[0].from+1
  }
  const trip=visitorWalk(lot,0,[line],7,elapsed,available,strollStops(lot,0)[0],false,{
    returnAt,avoid:new Set(['-24,-82']),
    canWalk(points) {
      walks.push(points)
      return true
    },
  })
  checkWalk(trip,returnAt)
  assert.equal(requests.length,2)
  assert.deepEqual(trip.targets,[line])
  assert.deepEqual(trip.lineVisits,[requests[1]])
  const pause=walks[0]
  assert.ok(pause.at(-1).at-pause[0].at<=60+1e-6)
  assert.ok(pause.some(p=>p.x!==pause[0].x || p.z!==pause[0].z))
  assert.ok(requests[1].from>=pause.at(-1).at)
  assert.ok(trip.points.at(-1).at-requests[1].to<60)
})

test('replacement at the same address invalidates an instance and retains the return budget',()=>{
  const returnAt=elapsed+310
  const trip=visitorWalk(lot,0,[lamp],7,elapsed,undefined,undefined,false,{returnAt})
  const live=new Map([['-32,-74',{...lamp,instanceId:43}],['-24,-82',line]])
  const now=elapsed+2
  assert.ok(trip.needsReplan(now,live))
  const revised=trip.replan(now,live)
  assert.ok(revised)
  checkWalk(revised,returnAt)
  assert.deepEqual(revised.targets,[line])
  assert.deepEqual(revised.sample(1),trip.sample(1))
  assert.equal(revised.needsReplan(now,live),false)
  const home=trip.replan(now,new Map())
  assert.ok(home && home.duration<trip.duration-60)
  assert.deepEqual(home.targets,[])
})

test('lodging and parking alone allow a timed promenade but never become sights',()=>{
  const returnAt=elapsed+240
  const excluded=[inn,{...inn,x:-48},{...lot,x:-8},{...inn,kind:'tent',x:-32,z:-82}]
  const live=new Map(excluded.map(p=>[p.x+','+p.z,p]))
  const stroll=visitorWalk(lot,1,excluded,7,elapsed,undefined,undefined,false,{returnAt})
  checkWalk(stroll,returnAt)
  assert.deepEqual(stroll.targets,[])
  assert.equal(stroll.replan(elapsed+30,live),undefined)
  const trip=returnFromTavern(lot,1,inn,elapsed,false,{seed:7,targets:excluded,plan:{returnAt}})
  checkWalk(trip,returnAt)
  assert.deepEqual(trip.targets,[])
  assert.equal(trip.doorOpen(trip.points[1].at-elapsed),1)
  assert.equal(trip.replan(elapsed+30,live),undefined)
})

test('a removed attraction can be replaced by a production line but never a nearby lodging or lot',()=>{
  const returnAt=elapsed+600
  const trip=visitorWalk(lot,0,[lamp],7,elapsed,undefined,undefined,false,{returnAt})
  assert.deepEqual(trip.targets,[lamp])
  const excluded=[inn,{...lot,x:-8},{...inn,kind:'tent',x:-32,z:-82}]
  const live=new Map(excluded.map(p=>[p.x+','+p.z,p]))
  const now=elapsed+2
  assert.ok(trip.needsReplan(now,live))
  const direct=trip.replan(now,live)
  assert.ok(direct && direct.duration<trip.duration)
  assert.deepEqual(direct.targets,[])
  live.set('-24,-82',line)
  const revised=trip.replan(now,live)
  assert.deepEqual(revised.targets,[line])
  assert.equal(revised.lineVisits.length,1)
  checkWalk(revised,returnAt)
})
