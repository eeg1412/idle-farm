import assert from 'node:assert/strict'
import test from 'node:test'
import { coastalPlots } from '../src/game/harbor-land.ts'
import { parkingTurns } from '../src/game/parking.ts'
import { parkingDrive, nextDriveTime } from '../src/harbor/parking-drive.ts'
import { bayOffset, parkedZ } from '../src/harbor/parking-apron.ts'
import { curb, curbTop } from '../src/harbor/production-roads.ts'
import { carHalfLength, carHalfWidth } from '../src/harbor/inspection-traffic.ts'
import { crossings, period, portalX, portalZ, trips } from '../src/harbor/traffic-network.ts'

const diagonal=Math.hypot(carHalfLength,carHalfWidth)
const lots=[
  {x:8,z:-378,turn:3},
  {x:8,z:-154,turn:3},
  {x:160,z:-114,turn:0},
  {x:-160,z:-59,turn:3},
  {x:88,z:-59,turn:0},
  {x:-80,z:-44,turn:2},
  {x:128,z:-59,turn:2},
  {x:144,z:20,turn:0},
  {x:104,z:20,turn:1}
]
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-6,`${a} != ${b}`)
const edge=5.5,r=.49,axle=1.26,track=.986
// Integrate the centre-weighted contact patch 3/4 (1-x²) over the part
// of a tyre beyond a surface boundary, using tyre radii as units.
function share(v,boundary){
  const x=Math.min(1,Math.max(-1,(v-boundary)/r))
  return .5+.75*x-.25*x**3
}
function streetHeight(v){
  const road=share(v,edge+curb)
  return curbTop*(share(v,edge)-road)+.025*road
}
function checkRoadHeight(p,u,v,yaw){
  // A car turning near the entrance can reach the curb with one tyre
  // even when its centre has already reached the street centreline.
  const c=Math.cos(yaw),s=Math.sin(yaw)
  let sum=0
  for(const x of [-axle,axle])for(const z of [-track,track]){
    const across=u+c*x+s*z,along=v-s*x+c*z
    sum+=Math.abs(across)<=3.5&&along<edge+curb+r?streetHeight(along):.025
  }
  close(p.y,sum/4)
}

test('parking drives connect covered tunnels and both bays with a stationary gear change',()=>{
  const approaches=[...lots,{x:160,z:-154,turn:1},{x:-104,z:-98,turn:3}]
  for(const lot of approaches)for(const bay of [0,1]){
    const arrival=parkingDrive(lot,bay,false),departure=parkingDrive(lot,bay,true)
    const a=lot.turn*Math.PI/2,u=bayOffset(bay)
    close(u,bay?1.375:-1.375)
    close(parkedZ,-.375)
    const portal={...arrival.sample(0)}
    if(Math.abs(portal.x)>1){
      close(Math.abs(portal.x),portalX+10)
      assert.ok(crossings.includes(portal.z))
    }else{
      close(portal.x,0)
      close(portal.z,portalZ-10)
    }
    close(portal.y,.025)
    const home=departure.sample(departure.duration)
    close(home.x,portal.x)
    close(home.z,portal.z)
    close(home.y,.025)
    for(const p of [arrival.sample(arrival.duration),departure.sample(0)]){
      close(p.x,lot.x+.5+u*Math.cos(a)+parkedZ*Math.sin(a))
      close(p.z,lot.z+.5-u*Math.sin(a)+parkedZ*Math.cos(a))
      close(p.y,.22)
      close(Math.cos(p.yaw),-Math.sin(a))
      close(-Math.sin(p.yaw),-Math.cos(a))
    }
    assert.ok(departure.sample(.5).distance<0)
    assert.ok(departure.sample(departure.duration).distance>0)
    for(const drive of [arrival,departure]){
      let prev={...drive.sample(0)},straddledEdge=false,crossedGrass=false,shifted=false
      for(let t=.04;t<drive.duration;t+=.04){
        const p=drive.sample(t)
        const step=Math.hypot(p.x-prev.x,p.z-prev.z)
        assert.ok(step<=11*.04+1e-6)
        assert.ok(Math.cos(p.yaw-prev.yaw)>.99)
        assert.ok(Math.abs(p.y-prev.y)<.04)
        const u=(p.x-lot.x-.5)*Math.cos(a)-(p.z-lot.z-.5)*Math.sin(a)
        const v=(p.x-lot.x-.5)*Math.sin(a)+(p.z-lot.z-.5)*Math.cos(a)
        if(Math.abs(u)>6||v>=7.5-1e-6)checkRoadHeight(p,u,v,p.yaw-a)
        if(Math.abs(u)<3.5&&Math.abs(v-3.5)<.1){
          // One axle is on the parking board, the other on bare grass.
          close(p.y,.11)
          straddledEdge=true
        }
        if(Math.abs(u)<3.5&&Math.abs(v-5.1)<.1){
          assert.ok(p.y<.04)
          crossedGrass=true
        }
        if(drive===departure&&!shifted&&p.distance>prev.distance){
          assert.ok(step<.02)
          shifted=true
        }
        prev={...p}
      }
      assert.ok(straddledEdge&&crossedGrass)
      assert.equal(shifted,drive===departure)
    }
  }
})

test('both bays cross the intact curb in either direction on all four headings',()=>{
  for(const lot of lots)for(const bay of [0,1])for(const outbound of [false,true]){
    const drive=parkingDrive(lot,bay,outbound),a=lot.turn*Math.PI/2
    // On the straight nearest the bay, locate the street-facing axle by
    // position so both manoeuvres are checked independently of their speeds.
    function sampleAt(v){
      let lo=outbound?0:drive.boundaries.at(-2),hi=outbound?drive.boundaries[0]:drive.duration
      for(let i=0;i<40;i++){
        const mid=(lo+hi)/2,p=drive.sample(mid)
        const wheel=(p.x-lot.x-.5)*Math.sin(a)+(p.z-lot.z-.5)*Math.cos(a)+axle
        if((wheel<v)===outbound)lo=mid
        else hi=mid
      }
      return drive.sample(hi).y
    }
    for(const v of [edge-r,edge-r/2,edge,edge+curb/2,edge+curb,edge+curb+r/2,edge+curb+r]){
      // The other axle is still on the board or blending onto grass.
      const other=.22*(1-share(v-2*axle,3.5))
      close(sampleAt(v),(streetHeight(v)+other)/2)
    }
  }
})

// Build independent intervals clipped at the requested horizon, including
// cars that spawned in the previous cycle or finish in the next one.
function regularTraffic(from,to){
  const active=[]
  for(const {route,at} of trips){
    const phase=at-route.center
    const first=phase+period*Math.floor((from-phase)/period)
    for(let start=first;start<to;start+=period){
      if(start+route.duration<=from)continue
      const pose={}
      active.push({from:Math.max(start,from),to:Math.min(start+route.duration,to),
        sample(t){route.sample(Math.max(0,Math.min(route.duration,t-start)),pose);return pose}})
    }
  }
  return active
}
function moving(drive,start){
  return {from:start,to:start+drive.duration,sample:t=>drive.sample(t-start)}
}
// During either half of a window of length dt each centre travels at most
// 11*dt/2. Expand the enclosing circles by this amount to cover all times.
function clearRoads(a,b){
  const stop=Math.min(a.to,b.to)
  for(let t=Math.max(a.from,b.from);t<stop;){
    const end=Math.min(t+.04,stop),mid=(t+end)/2
    const {x,z}=a.sample(mid),p=b.sample(mid)
    assert.ok(Math.hypot(x-p.x,z-p.z)>2*diagonal+11*(end-t),`road conflict at ${t}`)
    t=end
  }
}
test('regular cars stay clear over the entire repeating timetable',()=>{
  const active=regularTraffic(0,period)
  for(let i=0;i<active.length;i++)for(let j=0;j<i;j++)clearRoads(active[i],active[j])
})

test('both approaches to the shifted waterfront street use its paved centre',()=>{
  for(const lot of [lots[4],lots[5]]){
    const drive=parkingDrive(lot,0,false)
    let seen=false
    for(let t=0;t<drive.duration;t+=.1){
      const p=drive.sample(t)
      if(Math.abs(p.z+51)<1e-6&&Math.abs(Math.sin(p.yaw))<1e-6)seen=true
    }
    assert.ok(seen)
  }
})

test('departures and arrivals fit the periodic traffic and respect prior bookings',()=>{
  for(const lot of lots)for(const outbound of [true,false]){
    const drive=parkingDrive(lot,0,outbound)
    const earliest=period-.2
    const start=nextDriveTime(drive,earliest,[])
    assert.ok(start>=earliest&&start<earliest+period)
    const second=nextDriveTime(drive,start,[{drive,start}])
    assert.ok(Number.isFinite(second)&&second>start)
    const journey=moving(drive,start)
    for(const other of regularTraffic(journey.from,journey.to))clearBodies(journey,other)
    clearBodies(journey,moving(drive,second))
  }
})

// For close passes use the four oriented rectangle axes. At the midpoint,
// a separating gap must exceed the maximum motion of both bodies over
// half the window, including tip motion at angular speed 5/2.4.
function clearBodies(a,b){
  function cover(t,end){
    const mid=(t+end)/2
    const {x,z,yaw}=a.sample(mid),p=b.sample(mid)
    const dx=x-p.x,dz=z-p.z
    const margin=(end-t)*(11+diagonal*5/2.4)
    if(Math.hypot(dx,dz)>2*diagonal+margin)return
    const c=Math.abs(Math.cos(yaw-p.yaw)),s=Math.abs(Math.sin(yaw-p.yaw))
    const longitudinal=carHalfLength*(1+c)+carHalfWidth*s+margin
    const lateral=carHalfWidth*(1+c)+carHalfLength*s+margin
    const apart=angle=>
      Math.abs(dx*Math.cos(angle)-dz*Math.sin(angle))>longitudinal||
      Math.abs(dx*Math.sin(angle)+dz*Math.cos(angle))>lateral
    if(apart(yaw)||apart(p.yaw))return
    assert.ok(end-t>1e-6,`body conflict or unresolved clearance at ${t}`)
    cover(t,mid)
    cover(mid,end)
  }
  const stop=Math.min(a.to,b.to)
  for(let t=Math.max(a.from,b.from);t<stop;t+=.5)cover(t,Math.min(stop,t+.5))
}

test('every buildable roadside heading and bay admits a round trip clear of scheduled traffic',()=>{
  const seen=new Set()
  for(const {x,z} of coastalPlots)for(const turn of parkingTurns(x,z)){
    seen.add(turn)
    const lot={x,z,turn}
    for(const bay of [0,1]){
      let earliest=0
      for(const outbound of [false,true]){
        const label=`(${x},${z}) turn ${turn}, bay ${bay}, ${outbound?'departure':'arrival'}`
        const drive=parkingDrive(lot,bay,outbound)
        assert.ok(drive.duration>0&&Number.isFinite(drive.duration),label)
        const start=nextDriveTime(drive,earliest,[])
        assert.ok(start>=earliest&&start<earliest+period,label)
        const journey=moving(drive,start)
        try{
          for(const car of regularTraffic(journey.from,journey.to))clearBodies(journey,car)
        }catch(error){
          throw new Error(label,{cause:error})
        }
        earliest=journey.to
      }
    }
  }
  assert.deepEqual(seen,new Set([0,1,2,3]))
})

test('a parked car protects its bay and leaves its neighbour free for both manoeuvres',()=>{
  for(const lot of lots)for(const bay of [0,1]){
    const entry=parkingDrive(lot,bay,false),exit=parkingDrive(lot,bay,true)
    const start=nextDriveTime(entry,0,[]),arrived=start+entry.duration
    const leaving=nextDriveTime(exit,arrived+3*period,[])
    const reserved=[{drive:entry,start},{drive:exit,start:leaving}]
    const parked={from:arrived,to:leaving,sample:()=>entry.sample(entry.duration)}
    for(const car of regularTraffic(arrived,arrived+period))clearRoads(parked,car)
    const repeat=nextDriveTime(entry,arrived,reserved)
    assert.ok(Number.isFinite(repeat)&&repeat+entry.duration>leaving)
    for(const outbound of [false,true]){
      const other=parkingDrive(lot,1-bay,outbound)
      const at=nextDriveTime(other,arrived,reserved)
      assert.ok(at>=arrived&&at<arrived+period)
      clearBodies(moving(other,at),parked)
      const simultaneous=nextDriveTime(other,start,reserved)
      assert.ok(simultaneous>=start&&simultaneous<=at)
      const booked=moving(other,simultaneous)
      clearBodies(booked,moving(entry,start))
      clearBodies(booked,parked)
      clearBodies(booked,moving(exit,leaving))
    }
  }
})
