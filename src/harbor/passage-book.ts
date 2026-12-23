import { blockedWindow,carHalfLength as halfLength,carHalfWidth as halfWidth,streetDelay,
  walkerRadius as radius,type WalkPoint } from './inspection-traffic.ts'

export type { WalkPoint }
export type LineVisit={
  role:'visitor'|'inspection'
  line:{kind:string,index:number,x:number,z:number,turn:number}
  from:number
  to:number
}
export type DriveBooking={
  drive:{duration:number,sample(age:number):{x:number,z:number,yaw:number}}
  start:number
}
type Owner=object|string
type Box={minX:number,maxX:number,minZ:number,maxZ:number,from:number,to:number}
type Leg=Box & {x:number,z:number,dx:number,dz:number}
type Window={lo:number,hi:number,open?:boolean}
type Grid<T extends Box>=Map<number,T[]>
type Sweep={grid:Grid<Box>,box:Box}
type Vehicle=Sweep & {start:number}
const gap=2*radius
const diagonal=Math.hypot(halfLength,halfWidth)

// Line visits use [arrival, departure) in traffic seconds. Unlike physical
// contact, their forbidden shifts exclude both endpoints, even on opposite sides.
function visitWindow(a:LineVisit,b:LineVisit):Window|undefined{
  if(a.role===b.role||a.from>=a.to||b.from>=b.to||b.to<=a.from)return
  const p=a.line,q=b.line
  if(p.kind!==q.kind||p.index!==q.index||p.x!==q.x||p.z!==q.z||p.turn!==q.turn)return
  return {lo:b.from-a.to,hi:b.to-a.from,open:true}
}

// At equal lower bounds process closed windows first: a physical contact
// can force the walk past an otherwise valid handoff between line visits.
function delay(blocked:Window[]){
  let wait=0
  for(const {lo,hi,open} of blocked.sort((a,b)=>a.lo-b.lo||Number(!!a.open)-Number(!!b.open))){
    if(lo>wait||open&&lo===wait)break
    wait=Math.max(wait,open?hi:hi+Math.max(.001,Math.abs(hi)*Number.EPSILON))
  }
  return wait
}

function legs(points:readonly WalkPoint[]){
  const result:Leg[]=[]
  for(let i=points.length===1?0:1;i<points.length;i++){
    const a=points[i?i-1:0],b=points[i]
    result.push({x:a.x,z:a.z,dx:b.x-a.x,dz:b.z-a.z,from:a.at,to:b.at,
      minX:Math.min(a.x,b.x),maxX:Math.max(a.x,b.x),
      minZ:Math.min(a.z,b.z),maxZ:Math.max(a.z,b.z)})
  }
  return result
}

// On the two segments (parameters u,v), contact is a convex subset of
// [0,1]². The delay B(v).time - A(u).time has extrema on the four edges
// or at a tangent to the contact circle. Waits and parallel legs need
// only the edges. This also catches an encounter entirely between frames.
function people(a:Leg,b:Leg){
  const da=a.to-a.from,db=b.to-b.from,base=b.from-a.from
  let lo=Infinity,hi=-Infinity
  function edge(line:Leg,x:number,z:number,offset:number,rate:number){
    const dx=x-line.x,dz=z-line.z,len=line.dx**2+line.dz**2
    let from=0,to=1
    if(len){
      const d=gap*gap*len-(dx*line.dz-dz*line.dx)**2
      if(d<0)return
      const along=dx*line.dx+dz*line.dz,span=Math.sqrt(d)
      from=Math.max(0,(along-span)/len)
      to=Math.min(1,(along+span)/len)
      if(from>to)return
    }else if(dx*dx+dz*dz>gap*gap)return
    lo=Math.min(lo,offset+from*rate,offset+to*rate)
    hi=Math.max(hi,offset+from*rate,offset+to*rate)
  }
  edge(a,b.x,b.z,base,-da)
  edge(a,b.x+b.dx,b.z+b.dz,base+db,-da)
  edge(b,a.x,a.z,base,db)
  edge(b,a.x+a.dx,a.z+a.dz,base-da,db)
  const det=a.dx*b.dz-a.dz*b.dx
  if(det){
    const gx=a.dz*db-b.dz*da,gz=b.dx*da-a.dx*db
    const length=Math.hypot(gx,gz)
    for(const s of [-1,1]){
      const x=b.x-a.x+(length?s*gap*gx/length:0)
      const z=b.z-a.z+(length?s*gap*gz/length:0)
      const u=(x*b.dz-z*b.dx)/det,v=(x*a.dz-z*a.dx)/det
      if(u<0||u>1||v<0||v>1)continue
      const shift=base+db*v-da*u
      lo=Math.min(lo,shift)
      hi=Math.max(hi,shift)
    }
  }
  if(hi>=0)return {lo,hi}
}

// Bounds of a whole reservation. The time span also covers a leg whose
// ends are out of order.
const noBounds=():Box=>({minX:Infinity,maxX:-Infinity,minZ:Infinity,maxZ:-Infinity,from:Infinity,to:-Infinity})
function include(all:Box,b:Box){
  all.minX=Math.min(all.minX,b.minX)
  all.maxX=Math.max(all.maxX,b.maxX)
  all.minZ=Math.min(all.minZ,b.minZ)
  all.maxZ=Math.max(all.maxZ,b.maxZ)
  all.from=Math.min(all.from,b.from,b.to)
  all.to=Math.max(all.to,b.from,b.to)
}
function bounds(boxes:readonly Box[]){
  const all=noBounds()
  for(const b of boxes)include(all,b)
  return all
}
// Same padded comparisons as nearby(). Rounding is monotone, so bounds
// that are apart leave no pair of their members for it to return.
function apart(a:Box,b:Box,pad:number){
  return a.minX-pad>b.maxX||a.minZ-pad>b.maxZ||a.maxX+pad<b.minX||a.maxZ+pad<b.minZ
}
// Far above the rounding of the few time sums in people() and
// blockedWindow(). An open-ended stay makes it infinite and is never skipped.
function timeMargin(a:Box,b:Box,start=0){
  return 1e-6+1e-9*Math.max(Math.abs(a.from),Math.abs(a.to),Math.abs(b.from),Math.abs(b.to),Math.abs(start))
}

// Index occupied cells once per reservation, including long walk segments.
const cell=(x:number)=>Math.floor(x/12)
function add<T extends Box>(grid:Grid<T>,box:T){
  for(let i=cell(box.minX);i<=cell(box.maxX);i++)for(let j=cell(box.minZ);j<=cell(box.maxZ);j++){
    const key=i+j*128,list=grid.get(key)
    if(list)list.push(box)
    else grid.set(key,[box])
  }
}
// Each pedestrian cell is a subsequence of a single chronological walk.
// Only shifts in [0, maxDelay] matter: skip visits already over and stop
// when the earliest shift for this and all later visits exceeds the limit.
function firstPossible(list:Box[],from:number){
  // people() computes the latest shift as (b.from-from)+(b.to-b.from)
  // or less. Keep near ties where rounding those differences can cancel.
  const earliest=from-4*Number.EPSILON*Math.max(Math.abs(from),Math.abs(list[0].from))
  let lo=0,hi=list.length
  while(lo<hi){
    const mid=(lo+hi)>>>1
    if(list[mid].to<earliest)lo=mid+1
    else hi=mid
  }
  return lo
}
// The caller reads the matches before the next query overwrites them.
function nearby<T extends Box>(grid:Grid<T>,leg:Leg,pad:number,maxDelay:number,found:T[]){
  found.length=0
  const x=leg.minX-pad,z=leg.minZ-pad
  const bounded=maxDelay<Infinity&&leg.from<=leg.to
  for(let i=cell(x);i<=cell(leg.maxX+pad);i++)for(let j=cell(z);j<=cell(leg.maxZ+pad);j++){
    const list=grid.get(i+j*128)
    if(!list)continue
    for(let k=bounded?firstPossible(list,leg.from):0;k<list.length;k++){
      const b=list[k]
      // Use the same subtraction order as people()'s base-da.
      if(bounded&&b.from-leg.from-(leg.to-leg.from)>maxDelay)break
      if(x>b.maxX||z>b.maxZ||leg.maxX+pad<b.minX||leg.maxZ+pad<b.minZ)continue
      if(i===cell(Math.max(x,b.minX))&&j===cell(Math.max(z,b.minZ)))found.push(b)
    }
  }
  return found
}
const nearLegs:Leg[]=[],nearBoxes:Box[]=[]

function sweep({grid,box}:Sweep,from:number,to:number,x:number,z:number,yaw:number,
  end:{x:number,z:number,yaw:number},stationary=false){
  const turn=yaw!==end.yaw,c=Math.abs(Math.cos(yaw)),s=Math.abs(Math.sin(yaw))
  // A parking-drive quarter turn lasts at least .75 s. In .125 s a turn
  // stays monotone on each axis. Straight runs can reverse between samples:
  // any excursion beyond the endpoints consumes twice the extra distance.
  const extra=stationary?0:Math.max(0,11*(to-from)-Math.hypot(end.x-x,end.z-z))/2
  const w=radius+(turn?diagonal:c*(halfLength+extra)+s*halfWidth)
  const d=radius+(turn?diagonal:s*(halfLength+extra)+c*halfWidth)
  const part={from,to,minX:Math.min(x,end.x)-w,maxX:Math.max(x,end.x)+w,
    minZ:Math.min(z,end.z)-d,maxZ:Math.max(z,end.z)+d}
  add(grid,part)
  include(box,part)
}
const sweeps=new WeakMap<DriveBooking['drive'],Sweep>()
function moving({drive,start}:DriveBooking):Vehicle{
  let swept=sweeps.get(drive)
  if(!swept){
    swept={grid:new Map(),box:noBounds()}
    let {x,z,yaw}=drive.sample(0)
    let t=0
    do{
      const next=Math.min(t+.125,drive.duration),p=drive.sample(next)
      sweep(swept,t,next,x,z,yaw,p)
      x=p.x;z=p.z;yaw=p.yaw;t=next
    }while(t<drive.duration)
    sweeps.set(drive,swept)
  }
  return {start,grid:swept.grid,box:swept.box}
}
function parked({drive,start}:DriveBooking,departure:DriveBooking):Vehicle{
  const swept:Sweep={grid:new Map(),box:noBounds()},at=start+drive.duration
  if(departure.start>at){
    const p=drive.sample(drive.duration)
    sweep(swept,0,departure.start-at,p.x,p.z,p.yaw,p,true)
  }
  return {start:at,grid:swept.grid,box:swept.box}
}

// Clip the entire walk segment to each swept vehicle rectangle. Reversing
// the query (delaying the vehicle) negates the forbidden time interval.
function vehicles(walk:Leg[],all:Box,{start,grid,box}:Vehicle,driving:boolean,blocked:Window[]){
  if(apart(all,box,0))return
  // A walker already gone before the car sets off has lo>0 when driving.
  // A car already gone before the walker arrives has hi<0 otherwise.
  const margin=timeMargin(all,box,start)
  const first=start+box.from-margin,last=start+box.to+margin
  for(const a of walk){
    if(driving?first>Math.max(a.from,a.to):last<Math.min(a.from,a.to))continue
    if(apart(a,box,0))continue
    for(const b of nearby(grid,a,0,Infinity,nearBoxes)){
      const w=blockedWindow(a,b,start)
      if(!w)continue
      if(driving?w.lo<=0:w.hi>=0)blocked.push(driving?{lo:-w.hi,hi:-w.lo}:w)
    }
  }
}

export class PassageBook {
  private entries=new Map<Owner,{walk:Leg[],box:Box,grid:Grid<Leg>,ordered:boolean,cars:Vehicle[],visits:readonly LineVisit[]}>()
  private checkStreet:typeof streetDelay
  constructor(checkStreet=streetDelay){this.checkStreet=checkStreet}
  set(owner:Owner,points:readonly WalkPoint[],drives:readonly DriveBooking[]=[],lineVisits:readonly LineVisit[]=[],keepArrival=false){
    const walk=legs(points),grid:Grid<Leg>=new Map()
    for(const leg of walk)add(grid,leg)
    // A direct check-in reserves its approach before the car even leaves
    // the tunnel. A car that books after parking only needs the bay.
    const cars=drives[1]?.start===Infinity ? (keepArrival||walk.length ? [moving(drives[0])] : []) : drives.map(moving)
    if(drives.length===2)cars.push(parked(drives[0],drives[1]))
    const ordered=walk.every(leg=>leg.from<=leg.to)
    this.entries.set(owner,{walk,box:bounds(walk),grid,ordered,cars,visits:lineVisits})
  }
  remove(owner:Owner){this.entries.delete(owner)}
  lineAvailable(visit:LineVisit){
    for(const {visits} of this.entries.values())for(const booked of visits){
      const window=visitWindow(visit,booked)
      if(window&&window.lo<0)return false
    }
    return true
  }
  // A result above maxDelay only signals that no retry fits the budget.
  walkDelay(points:readonly WalkPoint[],ignore?:Owner,lineVisits:readonly LineVisit[]=[],maxDelay=Infinity){
    const street=this.checkStreet(points)
    if(street===Infinity||street>maxDelay)return street
    const walk=legs(points),all=bounds(walk),blocked:Window[]=[]
    for(const [owner,{box,grid,ordered,cars,visits}] of this.entries){
      if(owner===ignore)continue
      for(const visit of lineVisits)for(const booked of visits){
        const window=visitWindow(visit,booked)
        if(window)blocked.push(window)
      }
      const limit=ordered?maxDelay:Infinity
      if(!apart(all,box,gap)){
        const margin=timeMargin(all,box)
        for(const a of walk){
          // people() drops a contact that is already over (hi<0). With a
          // limit nearby() also stops at legs that start too late.
          if(box.to+margin<Math.min(a.from,a.to))continue
          if(limit<Infinity&&a.from<=a.to&&box.from-a.to-margin>limit)continue
          if(apart(a,box,gap))continue
          for(const b of nearby(grid,a,gap,limit,nearLegs)){
            const window=people(a,b)
            if(!window)continue
            if(window.lo<=0&&window.hi>=maxDelay)return Infinity
            blocked.push(window)
          }
        }
      }
      for(const car of cars)vehicles(walk,all,car,false,blocked)
    }
    return Math.max(street,delay(blocked))
  }
  private vehicleDelay(car:Vehicle,ignore?:Owner){
    const blocked:Window[]=[]
    for(const [owner,{walk,box}] of this.entries)if(owner!==ignore)vehicles(walk,box,car,true,blocked)
    return delay(blocked)
  }
  driveDelay(booking:DriveBooking,ignore?:Owner){
    return this.vehicleDelay(moving(booking),ignore)
  }
  parkedDelay(arrival:DriveBooking,departure:DriveBooking,ignore?:Owner){
    return this.vehicleDelay(parked(arrival,departure),ignore)
  }
}
