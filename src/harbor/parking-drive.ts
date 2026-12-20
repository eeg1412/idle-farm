import { district } from '../game/harbor-land.ts'
import { carHalfLength as halfLength, carHalfWidth as halfWidth } from './inspection-traffic.ts'
import { boardWidth, plotWidth } from './plot-grid.ts'
import { apron, bayOffset, curbEnd, curbStart, parkedZ, parkingHeight, type ParkingLot } from './parking-apron.ts'
import { crossings, period, portalX, portalZ, trips } from './traffic-network.ts'

type Point = {x:number,z:number}
type Pose = Point & {y:number,yaw:number,distance:number,speed:number}
type Drive = {duration:number,sample(age:number):Pose,boundaries?:readonly number[]}
const radius=2.4, cruise=11

// Match trafficCar's two axles and tyre centres. Each edge blends over
// one tyre diameter, including both edges of the narrow curb.
const wheelRadius=.49,axleOffset=1.26,trackOffset=.986
const boardEnd=boardWidth/2
const boardY=parkingHeight(0),grassY=parkingHeight((boardEnd+curbStart)/2)
const curbY=parkingHeight(curbStart),roadY=parkingHeight(curbEnd)
function coverage(v:number,edge:number){
  const t=Math.max(0,Math.min(1,.5+(v-edge)/(2*wheelRadius)))
  return t*t*(3-2*t)
}
function wheelHeight(u:number,v:number){
  if(Math.abs(u)>boardEnd||v< -boardEnd||v>=curbEnd+wheelRadius)return roadY
  if(v<=boardEnd-wheelRadius)return boardY
  if(v<boardEnd+wheelRadius)return boardY+(grassY-boardY)*coverage(v,boardEnd)
  if(v<=curbStart-wheelRadius)return grassY
  // The tyre spans more than the curb. Only the share between the two
  // edges rides on top; the rest is supported by grass or pavement.
  const paved=coverage(v,curbStart),street=coverage(v,curbEnd)
  return grassY*(1-paved)+curbY*(paved-street)+roadY*street
}

// Start at the driveway's intersection with its street. The waterfront
// wings end at x=±56; only the northern cross streets continue through x=0.
function routes(street:Point,horizontal:boolean){
  const {x,z}=street
  const options:{points:Point[],length:number}[]=[]
  function add(...points:Point[]){
    let prev=street,length=0
    for(const p of points){
      length+=Math.abs(p.x-prev.x)+Math.abs(p.z-prev.z)
      prev=p
    }
    options.push({points,length})
  }
  const side=Math.sign(x)||1, end=side*(portalX+10)
  const north={x:0,z:portalZ-10}
  if(horizontal){
    if(z<=district.front)add({x:0,z},north)
    const spine=side*Math.ceil(Math.abs(x)/56)*56
    for(const row of crossings){
      if(row===z)add({x:end,z})
      else add({x:spine,z},{x:spine,z:row},{x:end,z:row})
    }
  }else{
    if(!x)add(north)
    for(const row of crossings){
      if(!x&&row===crossings[0])continue
      add({x,z:row},{x:end,z:row})
    }
  }
  return options.sort((a,b)=>a.length-b.length)
}

// Piecewise constant acceleration, tangent quarter circles. At closely
// spaced corners the entire short straight is used to change speed.
function journey(park:Point,street:Point,path:Point[],outbound:boolean,height:(p:Pose)=>number):Drive{
  const legs:{end:number,run:(t:number)=>void}[]=[]
  const pose:Pose={x:0,z:0,y:.025,yaw:0,distance:0,speed:0}
  let duration=0,distance=0
  function motion(points:Point[],reverse:boolean){
    let {x,z}=points[0]
    let speed=outbound?0:cruise
    const sign=reverse?-1:1,limit=reverse?2.4:cruise
    function straight(length:number,dx:number,dz:number,to:number){
      if(length<=0)return
      const startX=x,startZ=z,from=speed,base=distance,dt=2*length/(from+to)
      const yaw=Math.atan2(-sign*dz,sign*dx)
      legs.push({end:duration+=dt,run(t){
        const d=t*(from+.5*(to-from)*t/dt)
        pose.x=startX+dx*d
        pose.z=startZ+dz*d
        pose.yaw=yaw
        pose.distance=base+sign*d
        // Reversing changes wheel direction, not the speed of the shadow.
        pose.speed=Math.max(0,from+(to-from)*t/dt)
      }})
      x+=dx*length
      z+=dz*length
      distance+=sign*length
      speed=to
    }
    for(let i=1;i<points.length;i++){
      const p=points[i],next=points[i+1]
      const dx=Math.sign(p.x-points[i-1].x),dz=Math.sign(p.z-points[i-1].z)
      const length=Math.hypot(p.x-x,p.z-z)-(next?radius:0)
      const target=next?(reverse?limit:p===street?3.6:5):(reverse||!outbound?0:limit)
      const accelerate=speed<limit?6:0, brake=target<limit?6:0
      if(length>accelerate+brake){
        straight(accelerate,dx,dz,limit)
        straight(length-accelerate-brake,dx,dz,limit)
        straight(brake,dx,dz,target)
      }else straight(length,dx,dz,target)
      if(!next)break
      const nx=Math.sign(next.x-p.x),nz=Math.sign(next.z-p.z)
      const cx=x+nx*radius,cz=z+nz*radius,base=distance,arc=radius*Math.PI/2
      legs.push({end:duration+=arc/target,run(t){
        const angle=t*target/radius,s=Math.sin(angle),c=Math.cos(angle)
        pose.x=cx+radius*(dx*s-nx*c)
        pose.z=cz+radius*(dz*s-nz*c)
        pose.yaw=Math.atan2(-sign*(dz*c+nz*s),sign*(dx*c+nx*s))
        pose.distance=base+sign*t*target
        pose.speed=target
      }})
      x=p.x+nx*radius
      z=p.z+nz*radius
      distance+=sign*arc
    }
  }
  if(outbound){
    // Back out on the side opposite home. Brake to rest beyond the bend,
    // with the nose already pointing along the return street.
    const stop={
      x:street.x-3.6*Math.sign(path[0].x-street.x),
      z:street.z-3.6*Math.sign(path[0].z-street.z)
    }
    motion([park,street,stop],true)
    motion([stop,...path],false)
  }else motion([...path].reverse().concat(street,park),false)
  return {duration,boundaries:legs.map(leg=>leg.end),sample(age){
    const t=Math.max(0,Math.min(duration,age))
    let i=0
    while(t>legs[i].end)i++
    legs[i].run(t-(i?legs[i-1].end:0))
    pose.y=height(pose)
    return pose
  }}
}

// Stop each sweep at the next leg boundary, including the gear change:
// X and Z are then monotone throughout each window. The scheduled traffic
// never reverses and its bends are separated by >.18 s of straight travel.
// Reserve the full diagonal on turns. Straight cars use the body width so
// both bays can be occupied (2.75 between centres, 2.50 across mirrors).
type Window={from:number,to:number}
type Span=Point & Window & {w:number,d:number}
type Index=Map<number,Span[]>
const cell=(x:number,z:number)=>Math.floor(x/8)+128*Math.floor(z/8)
const turnExtent=Math.hypot(halfLength,halfWidth),timeMargin=.02
function footprint(drive:Drive,start=0){
  const spans:Span[]=[]
  let {x,z,yaw}=drive.sample(0)
  let leg=0
  for(let t=0;t<drive.duration;){
    const boundary=drive.boundaries?.[leg]??drive.duration
    const end=Math.min(t+.18,boundary),p=drive.sample(end)
    if(end===boundary)leg++
    // +π and −π coincide. The endpoint of an arc can differ by a few
    // machine ulps from the direction of the straight after it.
    const turn=Math.abs(Math.sin(p.yaw-yaw))>1e-10,horizontal=Math.abs(Math.cos(yaw))>.5
    spans.push({
      x:(p.x+x)/2,z:(p.z+z)/2,from:start+t,to:start+end,
      w:Math.abs(p.x-x)/2+(turn?turnExtent:horizontal?halfLength:halfWidth),
      d:Math.abs(p.z-z)/2+(turn?turnExtent:horizontal?halfWidth:halfLength)
    })
    x=p.x;z=p.z;yaw=p.yaw;t=end
  }
  return spans
}
function index(spans:Span[]){
  const result:Index=new Map()
  for(const span of spans){
    const key=cell(span.x,span.z)
    const list=result.get(key)
    if(list)list.push(span)
    else result.set(key,[span])
  }
  return result
}
let timetable:Index|undefined
function scheduledTraffic(){
  if(!timetable){
    const pose:Pose={x:0,z:0,y:.025,yaw:0,distance:0,speed:0}
    timetable=index(trips.flatMap(({route,at})=>footprint({
      duration:route.duration,sample(t){route.sample(t,pose);return pose}
    },at-route.center)))
  }
  return timetable
}

export function prepareParkingTraffic(){
  if(timetable)return false
  scheduledTraffic()
  return true
}

// Two overlapping swept rectangles rule out the starts for which their
// occupancy windows intersect. Each half-extent is <4, so nine cells suffice.
function overlap(a:Span,b:Span,offset:number,blocked:Window[]){
  if(Math.abs(a.x-b.x)>a.w+b.w||Math.abs(a.z-b.z)>a.d+b.d)return
  // Keep the two bodies apart even at a shared endpoint of closed windows.
  const from=offset+b.from-a.to-timeMargin,to=offset+b.to-a.from+timeMargin
  const last=blocked[blocked.length-1]
  if(last&&last.to>=from&&last.from<=to){
    last.from=Math.min(last.from,from)
    last.to=Math.max(last.to,to)
  }else blocked.push({from,to})
}
function conflicts(spans:Span[],other:Index,offset:number,blocked:Window[]){
  for(const a of spans){
    const key=cell(a.x,a.z)
    for(let row=-128;row<=128;row+=128)for(let col=-1;col<=1;col++){
      const list=other.get(key+row+col)
      if(!list)continue
      for(const b of list)overlap(a,b,offset,blocked)
    }
  }
}
function merge(windows:Window[]){
  const result:Window[]=[]
  for(const w of windows.sort((a,b)=>a.from-b.from)){
    const prev=result[result.length-1]
    if(prev&&prev.to>=w.from)prev.to=Math.max(prev.to,w.to)
    else result.push(w)
  }
  return result
}
function plan(drive:Drive){
  const spans=footprint(drive),windows:Window[]=[],cycle:Window[]=[]
  conflicts(spans,scheduledTraffic(),0,windows)
  for(const w of merge(windows)){
    const from=w.from-period*Math.floor(w.from/period),to=from+w.to-w.from
    cycle.push({from,to:Math.min(period,to)})
    if(to>period)cycle.push({from:0,to:Math.min(period,to-period)})
  }
  return {spans,index:index(spans),blocked:merge(cycle)}
}
const plans=new WeakMap<Drive,ReturnType<typeof plan>>()
type Pair=[Drive,Drive]
// Scene requests both directions together and owns the longer-lived cache.
let lastPair:{x:number,z:number,turn:number,bay:number,pair:Pair}|undefined
function reservations(drive:Drive){
  let result=plans.get(drive)
  if(!result)plans.set(drive,result=plan(drive))
  return result
}
function fullCycle(blocked:Window[]){
  return blocked.length===1&&blocked[0].from===0&&blocked[0].to===period
}

// The pose is scratch storage owned by this drive; read before sampling again.
export function parkingDrive(lot:ParkingLot,bay:0|1,outbound:boolean):Drive{
  const direction=outbound?1:0
  if(lastPair&&lastPair.x===lot.x&&lastPair.z===lot.z&&lastPair.turn===lot.turn&&lastPair.bay===bay){
    return lastPair.pair[direction]
  }
  const {x,z,dx:fx,dz:fz}=apron(lot),u=bayOffset(bay)
  // Move straight until the body clears the adjacent parked car. The
  // nearest street is at local Z=7.5, so even the innermost turning
  // envelope starts beyond 7.5−2.4−2.58=2.52, past parkedZ+2.25=1.875.
  const park={x:x+u*fz+parkedZ*fx,z:z-u*fx+parkedZ*fz}
  const street={x:fx?lot.x+fx*plotWidth:park.x,z:fz?lot.z+fz*plotWidth:park.z}
  // Short blocks share the shifted four-stud road at -51 with the wing.
  if(fz&&lot.z===-59)street.z=fz>0?-51:district.front
  if(fz<0&&lot.z===-44)street.z=-51
  function height(p:Pose){
    const dx=p.x-x,dz=p.z-z
    if(Math.abs(dx)>plotWidth||Math.abs(dz)>plotWidth)return roadY
    const a=fz*dx-fx*dz,b=fx*dx+fz*dz
    const hx=Math.cos(p.yaw),hz=-Math.sin(p.yaw)
    const du=fz*hx-fx*hz,dv=fx*hx+fz*hz
    const ax=du*axleOffset,az=dv*axleOffset,sx=-dv*trackOffset,sz=du*trackOffset
    return (wheelHeight(a+ax+sx,b+az+sz)+wheelHeight(a+ax-sx,b+az-sz)
      +wheelHeight(a-ax+sx,b-az+sz)+wheelHeight(a-ax-sx,b-az-sz))/4
  }
  // Pick one home portal for the whole visit. An opposing flow without
  // a usable gap on either journey rules out that approach for both.
  let pair:Pair
  for(const {points} of routes(street,!!fz)){
    pair=[
      journey(park,street,points,false,height),
      journey(park,street,points,true,height)
    ]
    if(pair.every(drive=>!fullCycle(reservations(drive).blocked)))break
  }
  lastPair={x:lot.x,z:lot.z,turn:lot.turn,bay,pair}
  return pair[direction]
}

type Booking={drive:Drive,start:number}
export function nextDriveTime(drive:Drive,earliest:number,reserved:readonly Booking[]){
  const {spans,blocked}=reservations(drive)
  if(fullCycle(blocked))return Infinity
  const traffic:Window[]=[]
  for(let i=0;i<reserved.length;i++){
    const other=reserved[i],arrived=other.start+other.drive.duration
    if(Number.isFinite(arrived)&&arrived+timeMargin>earliest)conflicts(spans,reservations(other.drive).index,other.start,traffic)
    // Each booked visit keeps the same footprint from arrival to departure.
    // Keep it even when the inbound journey is already over.
    const exit=reserved[i+1]
    if(i%2||!exit||exit.start+timeMargin<=earliest||exit.start<=arrived)continue
    const {x,z,yaw}=other.drive.sample(other.drive.duration)
    const horizontal=Math.abs(Math.cos(yaw))>.5
    const parked:Span={x,z,from:arrived,to:exit.start,
      w:horizontal?halfLength:halfWidth,d:horizontal?halfWidth:halfLength}
    for(const a of spans)overlap(a,parked,0,traffic)
  }
  function afterTraffic(time:number){
    const cycle=period*Math.floor(time/period)
    for(const w of blocked){
      if(time<cycle+w.from)break
      if(time<cycle+w.to)time=cycle+w.to
    }
    if(time===cycle+period&&blocked[0]?.from===0)time+=blocked[0].to
    return time
  }
  let start=afterTraffic(earliest)
  for(const w of merge(traffic)){
    if(start<w.from)break
    if(start<w.to)start=afterTraffic(w.to)
  }
  return start
}
