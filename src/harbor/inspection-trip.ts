import {addresses} from './addresses.ts'
import {inspectionPath,inspectionStop,type Stop} from './inspection-paths.ts'
import {inspectionGate} from './inspection-town.ts'
import type {LineVisit} from './passage-book.ts'

export type Parcel={kind:string,index:number,x:number,z:number,turn:number}

const roles=new Map([
  ['field','C'],['livestock','L'],['fish','F'],['mine','M'],['processing','I'],['refining','P']
])
export function inspectionKind(id:string):string|undefined {
  return roles.get(id)
}

export const inspectionActionSeconds=6
export const maxInspectionSeconds=240
const minInspectionSeconds=120
const turnSeconds=.45 // roamingTurnSeconds in routine.ts
type Point={x:number,y:number,z:number,at:number}
type Step={
  from:Point,to:Point,yaw:number,startYaw:number,endYaw:number,
  distance:number,stride:number,walkStart:number,walkEnd:number,
  visit?:{target:(current:readonly Parcel[])=>string|undefined,observing:boolean}
}

// The trip keeps its original timetable even when a board moves. Only check
// the destination again when the layout changes, including during a visit.
function visitAt(lines:readonly Parcel[],slot:number){
  const {kind,index,x,z,turn}=lines[slot]
  let layout=lines,valid=true
  return (current:readonly Parcel[])=>{
    if(layout!==current){
      layout=current
      const p=current.find(q=>q.kind===kind && q.index===index)
      valid=!!p && p.x===x && p.z===z && p.turn===turn
    }
    return valid ? kind : undefined
  }
}

function turn(a:number,b:number,t:number){
  return a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*t
}

const ease=(t:number)=>t*t*(3-2*t)
function heading(step:Step,time:number){
  const {from,to,startYaw,yaw,endYaw}=step
  const duration=to.at-from.at
  if(!step.distance) return startYaw===endYaw ? yaw : turn(startYaw,endYaw,ease((time-from.at)/duration))
  // A continuous bend uses the two halves of one easing curve. At a
  // standstill, complete the full curve on the moving side of the stop.
  const leaving=step.walkStart===from.at,arriving=step.walkEnd===to.at
  const start=Math.min(duration/2,leaving ? turnSeconds : turnSeconds/2)
  const end=Math.min(duration/2,arriving ? turnSeconds : turnSeconds/2)
  if(startYaw!==yaw && time-from.at<start){
    const t=(time-from.at)/start
    return turn(yaw,startYaw,leaving ? ease(1-t) : 2*ease((1-t)/2))
  }
  if(endYaw!==yaw && to.at-time<end){
    const t=1-(to.at-time)/end
    return turn(yaw,endYaw,arriving ? ease(t) : 2*ease(t/2))
  }
  return yaw
}

// Lines are grouped by inspectionKind in staff. All timestamps are absolute
// traffic seconds, including waits at crossings and both indoor approaches.
export function planInspection(id:string,lines:readonly Parcel[],at:number,speed:number,
  random:(min:number,max:number)=>number){
  const kind=inspectionKind(id)
  const house=addresses.find(([key])=>key===id)
  if(!kind || !house || !lines.length) return
  const [,x,z]=house
  const first=Math.floor(random(0,lines.length))
  const slots=[first]
  if(lines.length>1 && random(0,1)<.5){
    const second=Math.floor(random(0,lines.length-1))
    slots.push(second<first ? second : second+1)
  }

  const inside:Point={x,y:.19,z:z+1.95,at}
  const apron={x,y:.19,z:z+6.55}
  const gate=inspectionGate(x,z)
  const steps:Step[]=[]
  const lineVisits:LineVisit[]=[]
  let point=inside,mileage=0
  function append(to:Point,stop?:Stop,visit?:Step['visit']){
    const from=point
    if(to.at<=from.at) return
    const prev=steps[steps.length-1]
    const distance=Math.hypot(to.x-from.x,to.z-from.z)
    const yaw=distance ? Math.atan2(to.x-from.x,to.z-from.z) : stop?.yaw ?? prev.yaw
    const step:Step={from,to,yaw,startYaw:yaw,endYaw:yaw,distance,stride:mileage,
      walkStart:from.at,walkEnd:to.at,visit}
    if(prev){
      // Split a bend across both moving segments. At a stop the moving
      // segment takes the entire turn so the visit starts facing the board.
      if(distance && prev.distance){
        step.startYaw=prev.endYaw=turn(prev.yaw,yaw,.5)
        step.walkStart=prev.walkStart
      }else if(prev.distance) prev.endYaw=yaw
      else step.startYaw=prev.yaw
    }
    mileage+=distance
    steps.push(step)
    point=to
  }
  function approach(p:{x:number,y:number,z:number}){
    append({...p,at:point.at+Math.abs(p.z-point.z)/speed})
  }
  let origin:Stop=gate
  function route(to:Stop){
    const leavingVisit=steps[steps.length-1].visit
    const leaveAt=point.at+(leavingVisit ? turnSeconds : 0)
    const path=inspectionPath(origin,to,leaveAt,speed)
    if(!path) return false
    if(leavingVisit){
      // Face the first actual movement before leaving the plot. Initial
      // waits keep that heading. A shared stop needs only the next board's yaw.
      const next=path.find(p=>p.x!==point.x || p.z!==point.z)
      const yaw=next ? Math.atan2(next.x-point.x,next.z-point.z) : to.yaw
      append({...point,at:leaveAt},{...origin,yaw})
    }
    for(let i=1;i<path.length;i++) append(path[i])
    origin=to
    return true
  }
  approach(apron)
  approach(gate)
  for(const slot of slots){
    if(lines[slot].kind!==kind) return
    const stop=inspectionStop(lines[slot])
    if(!route(stop)) return
    const from=point.at
    // A wait at the destination may leave us facing away from the board.
    const prev=steps[steps.length-1]
    if(!prev.distance && prev.yaw!==stop.yaw) append({...point,at:point.at+turnSeconds},stop)
    // Plan each complete gesture and the quiet observation after it as
    // stationary steps. Seeking uses the same timeline as the return route.
    const until=point.at+random(minInspectionSeconds,maxInspectionSeconds)
    const target=visitAt(lines,slot)
    const gesture={target,observing:false},observation={target,observing:true}
    do{
      append({...point,at:point.at+inspectionActionSeconds},stop,gesture)
      const next=point.at+random(6,18)
      append({...point,at:next+inspectionActionSeconds<=until ? next : until},stop,observation)
    }while(point.at<until)
    // Reserve this board through the departure turn in route(), not the walk to the next stop.
    lineVisits.push({role:'inspection',line:{...lines[slot]},from,to:point.at+turnSeconds})
  }
  if(!route(gate)) return
  approach(apron)
  approach(inside)
  for(let i=steps.length-2;i>=0;i--){
    if(steps[i].distance && steps[i+1].distance) steps[i].walkEnd=steps[i+1].walkEnd
  }
  const end=point.at
  function sample(elapsed:number,current:readonly Parcel[]){
    const time=Math.max(at,Math.min(end,elapsed))
    let lo=0,hi=steps.length-1
    while(lo<hi){
      const mid=(lo+hi)>>>1
      if(steps[mid].to.at<=time) lo=mid+1
      else hi=mid
    }
    const step=steps[lo]
    const {from,to,distance}=step
    const t=(time-from.at)/(to.at-from.at)
    const visiting=step.visit?.target(current)
    return {
      x:from.x+(to.x-from.x)*t-x,y:from.y+(to.y-from.y)*t,z:from.z+(to.z-from.z)*t-z,
      yaw:heading(step,time),walk:distance ? Math.min(1,(time-step.walkStart)*8,(step.walkEnd-time)*8) : 0,
      stride:step.stride+distance*t,action:visiting ? 'inspection' : '',
      inspection:visiting && !step.visit?.observing ? {kind:visiting,progress:t} : undefined
    }
  }
  // Share the sampler's actual linear segments, including both approaches,
  // traffic waits, turns and every stationary part of a visit.
  const points=[inside,...steps.map(step=>step.to)]
  return {duration:end-at,sample,points,lineVisits}
}
