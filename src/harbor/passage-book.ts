import { blockedWindow,carHalfLength as halfLength,carHalfWidth as halfWidth,streetDelay,
  walkerRadius as radius,type WalkPoint } from './inspection-traffic.ts'

export type { WalkPoint }
export type DriveBooking={
  drive:{duration:number,sample(age:number):{x:number,z:number,yaw:number}}
  start:number
}
type Owner=object|string
type Box={minX:number,maxX:number,minZ:number,maxZ:number,from:number,to:number}
type Leg=Box & {x:number,z:number,dx:number,dz:number}
type Window={lo:number,hi:number}
type Grid<T extends Box>=Map<number,T[]>
type Vehicle={start:number,grid:Grid<Box>}
const gap=2*radius
const diagonal=Math.hypot(halfLength,halfWidth)

// Each pair contributes a closed interval of forbidden shifts. Skip the
// entire connected interval containing zero, including chained conflicts.
function delay(blocked:Window[]){
  let wait=0
  for(const {lo,hi} of blocked.sort((a,b)=>a.lo-b.lo)){
    if(lo>wait)break
    wait=Math.max(wait,hi+Math.max(.001,Math.abs(hi)*Number.EPSILON))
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
function people(a:Leg,b:Leg,blocked:Window[]){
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
  if(hi>=0)blocked.push({lo,hi})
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
function* nearby<T extends Box>(grid:Grid<T>,leg:Leg,pad:number){
  const x=leg.minX-pad,z=leg.minZ-pad
  for(let i=cell(x);i<=cell(leg.maxX+pad);i++)for(let j=cell(z);j<=cell(leg.maxZ+pad);j++){
    const list=grid.get(i+j*128)
    if(!list)continue
    for(const b of list){
      if(x>b.maxX||z>b.maxZ||leg.maxX+pad<b.minX||leg.maxZ+pad<b.minZ)continue
      if(i===cell(Math.max(x,b.minX))&&j===cell(Math.max(z,b.minZ)))yield b
    }
  }
}

function sweep(grid:Grid<Box>,from:number,to:number,x:number,z:number,yaw:number,
  end:{x:number,z:number,yaw:number},stationary=false){
  const turn=yaw!==end.yaw,c=Math.abs(Math.cos(yaw)),s=Math.abs(Math.sin(yaw))
  // A parking-drive quarter turn lasts at least .75 s. In .125 s a turn
  // stays monotone on each axis. Straight runs can reverse between samples:
  // any excursion beyond the endpoints consumes twice the extra distance.
  const extra=stationary?0:Math.max(0,11*(to-from)-Math.hypot(end.x-x,end.z-z))/2
  const w=radius+(turn?diagonal:c*(halfLength+extra)+s*halfWidth)
  const d=radius+(turn?diagonal:s*(halfLength+extra)+c*halfWidth)
  add(grid,{from,to,minX:Math.min(x,end.x)-w,maxX:Math.max(x,end.x)+w,
    minZ:Math.min(z,end.z)-d,maxZ:Math.max(z,end.z)+d})
}
const sweeps=new WeakMap<DriveBooking['drive'],Grid<Box>>()
function moving({drive,start}:DriveBooking):Vehicle{
  let grid=sweeps.get(drive)
  if(!grid){
    grid=new Map()
    let {x,z,yaw}=drive.sample(0)
    let t=0
    do{
      const next=Math.min(t+.125,drive.duration),p=drive.sample(next)
      sweep(grid,t,next,x,z,yaw,p)
      x=p.x;z=p.z;yaw=p.yaw;t=next
    }while(t<drive.duration)
    sweeps.set(drive,grid)
  }
  return {start,grid}
}
function parked({drive,start}:DriveBooking,departure:DriveBooking):Vehicle{
  const grid:Grid<Box>=new Map(),at=start+drive.duration
  if(departure.start>at){
    const p=drive.sample(drive.duration)
    sweep(grid,0,departure.start-at,p.x,p.z,p.yaw,p,true)
  }
  return {start:at,grid}
}

// Clip the entire walk segment to each swept vehicle rectangle. Reversing
// the query (delaying the vehicle) negates the forbidden time interval.
function vehicles(walk:Leg[],vehicle:Vehicle,driving:boolean,blocked:Window[]){
  for(const a of walk)for(const b of nearby(vehicle.grid,a,0)){
    const w=blockedWindow(a,b,vehicle.start)
    if(!w)continue
    if(driving?w.lo<=0:w.hi>=0)blocked.push(driving?{lo:-w.hi,hi:-w.lo}:w)
  }
}

export class PassageBook {
  private entries=new Map<Owner,{walk:Leg[],grid:Grid<Leg>,cars:Vehicle[]}>()
  private checkStreet:typeof streetDelay
  constructor(checkStreet=streetDelay){this.checkStreet=checkStreet}
  set(owner:Owner,points:readonly WalkPoint[],drives:readonly DriveBooking[]=[]){
    const walk=legs(points),grid:Grid<Leg>=new Map()
    for(const leg of walk)add(grid,leg)
    // A guest spending the night has no booked departure yet. Only the
    // occupied bay remains after check-in, never a walk or a moving exit.
    const cars=drives[1]?.start===Infinity ? (walk.length ? [moving(drives[0])] : []) : drives.map(moving)
    if(drives.length===2)cars.push(parked(drives[0],drives[1]))
    this.entries.set(owner,{walk,grid,cars})
  }
  remove(owner:Owner){this.entries.delete(owner)}
  walkDelay(points:readonly WalkPoint[],ignore?:Owner){
    const street=this.checkStreet(points)
    if(street===Infinity)return Infinity
    const walk=legs(points),blocked:Window[]=[]
    for(const [owner,{grid,cars}] of this.entries){
      if(owner===ignore)continue
      for(const a of walk)for(const b of nearby(grid,a,gap))people(a,b,blocked)
      for(const car of cars)vehicles(walk,car,false,blocked)
    }
    return Math.max(street,delay(blocked))
  }
  private vehicleDelay(car:Vehicle,ignore?:Owner){
    const blocked:Window[]=[]
    for(const [owner,{walk}] of this.entries)if(owner!==ignore)vehicles(walk,car,true,blocked)
    return delay(blocked)
  }
  driveDelay(booking:DriveBooking,ignore?:Owner){
    return this.vehicleDelay(moving(booking),ignore)
  }
  parkedDelay(arrival:DriveBooking,departure:DriveBooking,ignore?:Owner){
    return this.vehicleDelay(parked(arrival,departure),ignore)
  }
}
