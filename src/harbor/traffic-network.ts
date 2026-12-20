import { district } from '../game/harbor-land.ts'

// Existing east/west roads, from the waterfront wings to the back of town.
// The forest, paving, portals and journeys all use these same coordinates.
export const crossings = [-12,-106,-226,-346] as const
export const portalX = district.halfWidth + 30
export const portalZ = district.back - 30
export const tunnelLength = 16

type Point = [x:number,z:number]
type Pose = {x:number,z:number,yaw:number,distance:number,speed?:number}
const cruise = 11, corner = 5, radius = 2.4

// Orthogonal streets with tangent quarter circles at junctions. Brake on
// the last six studs of a straight and recover speed over the next six.
function path(points:Point[], pivot=0) {
  const legs:((t:number,pose:Pose)=>void)[] = []
  const ends:number[] = []
  let time=0, distance=0, center=0
  let [x,z]=points[0]
  function straight(length:number,dx:number,dz:number,v0:number,v1:number) {
    const duration=2*length/(v0+v1)
    const startX=x,startZ=z,base=distance,yaw=Math.atan2(-dz,dx)
    legs.push((t,p)=>{
      const d=t*(v0+.5*(v1-v0)*t/duration)
      p.x=startX+dx*d
      p.z=startZ+dz*d
      p.yaw=yaw
      p.distance=base+d
      p.speed=v0+(v1-v0)*t/duration
    })
    x+=dx*length
    z+=dz*length
    distance+=length
    ends.push(time+=duration)
  }
  for(let i=1;i<points.length;i++){
    const [endX,endZ]=points[i]
    const dx=Math.sign(endX-points[i-1][0]),dz=Math.sign(endZ-points[i-1][1])
    const turn=i<points.length-1
    const length=Math.hypot(endX-x,endZ-z)-(turn?radius:0)
    if(i>1)straight(6,dx,dz,corner,cruise)
    straight(length-(i>1?6:0)-(turn?6:0),dx,dz,cruise,cruise)
    if(!turn)break
    straight(6,dx,dz,cruise,corner)
    const nx=Math.sign(points[i+1][0]-endX),nz=Math.sign(points[i+1][1]-endZ)
    const cx=x+nx*radius,cz=z+nz*radius
    const base=distance, arc=radius*Math.PI/2
    if(i===pivot)center=time+arc/(2*corner)
    legs.push((t,p)=>{
      const angle=t*corner/radius, s=Math.sin(angle),c=Math.cos(angle)
      p.x=cx+radius*(dx*s-nx*c)
      p.z=cz+radius*(dz*s-nz*c)
      p.yaw=Math.atan2(-dz*c-nz*s,dx*c+nx*s)
      p.distance=base+t*corner
      p.speed=corner
    })
    x=endX+nx*radius
    z=endZ+nz*radius
    distance+=arc
    ends.push(time+=arc/corner)
  }
  // Straight and symmetric routes cross x=0 halfway through the journey.
  return { duration:time, center:center||time/2, sample(age:number,p:Pose) {
    let i=0
    while(age>ends[i])i++
    legs[i](age-(i?ends[i-1]:0),p)
  }}
}

// Both ends of each trip are ten studs inside a covered section, beyond
// the reach of the headlights. No spawn or despawn on an open stretch.
const end=portalX+10, north:Point=[0,portalZ-10]
const west:Point[]=[[-end,crossings[0]],[-56,crossings[0]],[-56,10]]
const east:Point[]=[[56,10],[56,crossings[0]],[end,crossings[0]]]
const across=path([...west,...east])
const outbound=path([...west,[0,10],north],3)
const inbound=path([north,[0,10],...east],1)

// Timetable at the centre of each crossing, in seconds. The narrow roads
// carry one direction at a time. The north road is occupied at 0..40 and
// 56..96. Its crossings at -106/-226/-346 are clear for the slots below.
export const period=120
export const trips=[
  {route:outbound,at:0},
  ...[18,33,55,71,84].map(at=>({route:across,at})),
  {route:inbound,at:96}
]
const slots=[[1,18,60,78],[13,32,78,94],[4,19,69,86]]
for(let i=0;i<slots.length;i++){
  const z=crossings[i+1]
  const right=path([[-end,z],[end,z]])
  const left=path([[end,z],[-end,z]])
  // A crossing takes 416/11 seconds end to end. Allow the last car to
  // disappear under the far roof before sending another in reverse.
  for(const at of slots[i])trips.push({route:at<60?right:left,at})
}
