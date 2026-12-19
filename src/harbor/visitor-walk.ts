import { sections } from '../game/harbor-land.ts'
import { inspectionAccess, inspectionArm, inspectionPath, inspectionStop, type Stop } from './inspection-paths.ts'
import { safeStop } from './inspection-traffic.ts'
import { apron, boardingOffset, boardingZ, type ParkingLot as Plot } from './parking-apron.ts'
import { boardOffset, boardWidth, plotColumns, plotRows, plotWidth, vergeWidth } from './plot-grid.ts'
import { visitorTour } from './visitor-tour.ts'

type Point = { x:number, z:number }
type Decoration = Plot & { kind:string }
type TimedPoint = Point & { at:number }
type Step = TimedPoint & { y:number }
type Leg = {
  from:Step, to:Step, startYaw:number, yaw:number, distance:number, length:number,
  target?:Decoration
}
type Pose = Point & {
  y:number, yaw:number, distance:number, walking:boolean,
  photo:number, flash:number, opacity:number, target?:Decoration
}

const speed = 2, fade = .45, turnTime = .45
const maxWait = 3
const cameraMove = .4, cameraHold = .4, settle = .5
const photoSeconds = 2*settle+2*cameraMove+cameraHold
const ease = (t:number) => t*t*(3-2*t)

function fraction(a:number) {
  a = Math.imul(a^(a>>>15),a|1)
  a ^= a+Math.imul(a^(a>>>7),a|61)
  return ((a^(a>>>14))>>>0)/4294967296
}

function blockOf(lot:Plot) {
  return sections.find(b =>
    Math.abs(b.x-lot.x) < plotColumns*plotWidth/2 &&
    Math.abs(b.z-lot.z) < plotRows(!!b.strip)*plotWidth/2)!
}

type Access = { via:Point[], gate:Stop, length:number }
const span = (a:Point,b:Point) => Math.abs(a.x-b.x)+Math.abs(a.z-b.z)

function entrance(lot:Plot, bay:0|1) {
  const { x, z, dx:sin, dz:cos } = apron(lot)
  const u = boardingOffset(bay)
  const start = { x:x+u*cos+boardingZ*sin, z:z-u*sin+boardingZ*cos }
  const outward = Math.atan2(u*cos,-u*sin)
  const half = plotWidth/2, verge = (boardWidth+vergeWidth)/2
  const links:Access[] = []
  function join(via:Point[], axis:'x'|'z') {
    const end = via[via.length-1]
    let length = 0
    for (let i=1;i<via.length;i++) length += span(via[i-1],via[i])
    for (const gate of inspectionAccess(end.x,end.z,axis)) {
      links.push({via,gate,length:length+span(end,gate)})
    }
  }
  if (sin) {
    // Doors facing north/south open onto a gap leading straight to the
    // inside aisle, or just half a stud from the verge at the block end.
    const block = blockOf(lot), side = Math.sign(start.z-z)
    if ((lot.z-block.z)*side===(plotRows(!!block.strip)-1)*half) {
      join([start,{x:start.x,z:z+verge*side}],'x')
    }
    if (!links.length) join([start,{x:x-half*sin,z:start.z}],'z')
  } else {
    // The door is already on a north/south aisle between the boards.
    join([start],'z')
  }
  if (!sin && !links.length) {
    // An outside corner bay has no aisle on its side. Follow the cleared
    // side of this plot to a verge or take the gap behind it to the aisle.
    const block = blockOf(lot), outer = (plotRows(!!block.strip)-1)*half
    const column = Math.sign(start.x-x)
    for (const side of [-1,1]) {
      const gap = z+half*side
      if ((lot.z-block.z)*side===outer) {
        const line = z+verge*side
        // Join a crossing at its near bank if the door faces its approach.
        const arm = inspectionArm(start.x,line)
        if (arm && (arm.z-start.z)*side>0 && (line-arm.z)*side>=0) {
          links.push({via:[start],gate:arm,length:span(start,arm)})
          continue
        }
        // At the waterfront bend a turning vehicle may sweep this corner.
        if (!safeStop(start.x,gap)) continue
        // Only the southwest and full-block northeast corners have lights.
        const lamp = column<0 ? side>0 : side<0 && !block.strip
        if (lamp) {
          const inset = x+boardWidth/2*column
          join([start,{x:start.x,z:gap},{x:inset,z:gap},{x:inset,z:line}],'x')
        } else join([start,{x:start.x,z:line}],'x')
      } else if (safeStop(start.x,gap)) {
        join([start,{x:start.x,z:gap},{x:x-half*column,z:gap}],'z')
      }
    }
  }
  return { start, links, outward }
}

function connect(links:Access[], stop:Stop, at:number, back:boolean) {
  let best:{link:Access,path:Step[],arrival:number,length:number,retrace:boolean}|undefined
  const options = links.map(link => ({ link, lower:link.length+span(link.gate,stop) }))
  options.sort((a,b) => a.lower-b.lower)
  for (const {link,lower} of options) {
    if (best && at+lower/speed>best.arrival+1e-7) break
    const {gate,via} = link
    const path = back ? inspectionPath(stop,gate,at,speed)
      : inspectionPath(gate,stop,at+link.length/speed,speed)
    if (!path) continue
    const arrival = path[path.length-1].at+(back ? link.length/speed : 0)
    let length = link.length
    for (let i=1;i<path.length;i++) length += span(path[i-1],path[i])
    // Different approaches can catch the same gap in traffic. Compare
    // the actual walking directions on either side of any wait at the join.
    const near = via[via.length-1]
    const prev = span(near,gate) ? near : via[via.length-2] ?? near
    const next = back ? path.findLast(p => span(p,gate)>0) : path.find(p => span(p,gate)>0)
    const retrace = !!next && (prev.x-gate.x)*(next.x-gate.x)+(prev.z-gate.z)*(next.z-gate.z)>0
    if (!best || arrival<best.arrival-1e-7 || Math.abs(arrival-best.arrival)<=1e-7 &&
      (retrace!==best.retrace ? !retrace : length<best.length)) {
      best = {link,path,arrival,length,retrace}
    }
  }
  return best
}

// Empty neighbourhoods still get a round trip along the same block.
function stroll(lot:Plot, random:()=>number) {
  const block = blockOf(lot)
  const options:Plot[] = []
  for (let i=0; i<plotColumns; i++) {
    const x = block.x+(i-(plotColumns-1)/2)*plotWidth
    if (x !== lot.x) options.push({x,z:lot.z,turn:Math.floor(random()*4)})
  }
  return options
}

// Work backwards so inserting a pause cannot move a later crossing. Only
// ground-level legs since the last landing or stop belong to this approach.
function spaceCrossingWaits(path:Step[], start:Step) {
  for (let i=path.length-1; i>0; i--) {
    const bank = path[i-1], leave = path[i], wait = leave.at-bank.at
    if (wait<=maxWait || bank.y || span(bank,leave)) continue
    let first = i-1
    while (first>0 && !path[first-1].y && span(path[first-1],path[first])) first--
    const begin = first ? path[first].at : start.at
    const available = bank.at-begin
    // Pause three studs back if possible. At a tight corner the previous
    // landing is also usable. Keep at least 1.5 studs between two pauses.
    const landed = first>0 && path[first-1].y>0
    const lead = Math.min(3/speed,available-(landed ? 0 : 1.5/speed))
    if (lead>=1.5/speed && wait<=2*maxWait) {
      const at = bank.at-lead
      let j = i-1
      while (j>first && path[j-1].at>=at) j--
      const a = path[j-1] ?? start, b = path[j]
      const t = (at-a.at)/(b.at-a.at)
      const pause = b.at===at ? b : {x:a.x+(b.x-a.x)*t,z:a.z+(b.z-a.z)*t,y:0,at}
      if (safeStop(pause.x,pause.z)) {
        const extra = wait/2
        for (let k=j; k<i; k++) path[k] = {...path[k],at:path[k].at+extra}
        if (pause!==b) path.splice(j,0,pause,{...pause,at:at+extra})
        else path.splice(j,0,pause)
        continue
      }
    }
    // A shorter approach cannot fit another distinct stop. Slow only that
    // approach, leaving every crossing departure and arrival untouched.
    if (available>0) for (let k=first; k<i; k++) {
      const p = path[k], t = (p.at-begin)/available
      path[k] = {...p,at:p.at+t*(wait-maxWait)}
    }
  }
}

export function visitorWalk(lot:Plot, bay:0|1, decorations:readonly Decoration[], seed:number, elapsed:number): {
  duration:number, points:readonly TimedPoint[], sample(age:number):Pose
} {
  // Index a separate stream by completed visits. Retrying an approach or
  // rescheduling the trip never consumes a duration or a destination draw.
  const durationSeed = seed^0x9e3779b9
  function visitSeconds(index:number) {
    const draw = fraction((durationSeed+Math.imul(index+1,0x6d2b79f5))|0)
    return 60+Math.floor(draw*121)
  }
  function random() {
    seed = (seed+0x6d2b79f5)|0
    return fraction(seed)
  }
  const {start,links,outward} = entrance(lot,bay)
  const legs:Leg[] = []
  let point:Step = {...start,y:0,at:elapsed}
  // Collision reservations use the exact world-space endpoints of the
  // rendered legs. Repeated positions retain both ends of every hold.
  const points = [point]
  let yaw = outward, distance = 0
  function append(to:Step, face?:number, target?:Decoration) {
    const from = point
    if (to.at <= from.at) return
    const length = Math.hypot(to.x-from.x,to.z-from.z)
    const startYaw = yaw
    yaw = length ? Math.atan2(to.x-from.x,to.z-from.z) : face ?? yaw
    legs.push({from,to,startYaw,yaw,distance,length,target})
    points.push(to)
    distance += length
    point = to
  }
  function approach(p:Point) {
    append({x:p.x,z:p.z,y:0,at:point.at+Math.hypot(p.x-point.x,p.z-point.z)/speed})
  }
  function follow(path:Step[], via:Point[] = []) {
    // Include the door approach when the first graph node is a waiting bank.
    const prefix:Step[] = []
    let from = point
    for (const p of via) {
      if (!span(p,from) || !span(p,path[0])) continue
      from = {...p,y:0,at:from.at+span(from,p)/speed}
      prefix.push(from)
    }
    if (prefix.length) path.unshift(...prefix)
    spaceCrossingWaits(path,point)
    for (const p of path) append(p)
  }
  append({...point,at:point.at+fade})

  // All A* calls use absolute traffic time, including the arrival fade,
  // the walk to the gate and each complete stop. Only commit a visit
  // if a timed return to this same bay also exists. The best approach
  // from the last stop can differ from the one used for the first stop.
  let origin:Stop|undefined
  let home:ReturnType<typeof connect>
  function visit(options:(Plot|Decoration)[], count:number) {
    let visited = 0
    while (options.length && visited<count) {
      const i = Math.floor(random()*options.length), plot = options[i]
      options[i] = options[options.length-1]
      options.pop()
      const stop = inspectionStop(plot)
      const outbound = origin ? undefined : connect(links,stop,point.at,false)
      const path = origin ? inspectionPath(origin,stop,point.at,speed) : outbound?.path
      if (!path) continue
      const target = 'kind' in plot ? plot : undefined
      const seconds = target ? visitSeconds(visited) : 1.5
      const until = path[path.length-1].at + seconds
      const back = connect(links,stop,until,true)
      if (!back) continue
      follow(path,outbound?.link.via)
      if (target) {
        const draw = fraction(durationSeed^Math.imul(visited+1,0x85ebca6b))
        const tour = visitorTour(target,blockOf(target),stop,seconds,speed,photoSeconds,draw)
        for (const view of tour) {
          approach(view)
          if (!view.wait) continue
          const face = Math.atan2(target.x+boardOffset-view.x,target.z+boardOffset-view.z)
          // Pin the exit to the exact timestamp used to reserve the next leg.
          const at = view===tour[tour.length-1] ? until : point.at+view.wait
          append({...point,at},face,view.photo ? target : undefined)
        }
      } else append({...point,at:until},stop.yaw)
      origin = stop
      home = back
      visited++
    }
    return visited
  }
  const nearby = decorations.filter(p => p.kind !== 'parking' &&
    (p.x-lot.x)**2+(p.z-lot.z)**2 <= 48**2)
  const photographed = visit(nearby,random()<.5 ? 2 : 3)
  if (!photographed) visit(stroll(lot,random),2)
  if (home) {
    const {path,link:{via}} = home
    follow(path)
    for (let i=via.length-1; i>0; i--) approach(via[i])
    if (photographed) {
      // Look around near the original door after the final timed crossing.
      const dx = start.x-point.x, dz = start.z-point.z
      const length = Math.hypot(dx,dz)
      const offset = Math.min(length*.75,2+random()*3)
      const t = length ? offset/length : 0
      const pause = {x:start.x-dx*t,z:start.z-dz*t}
      approach(offset && safeStop(pause.x,pause.z) ? pause : start)
      append({...point,at:point.at+1.5},yaw+(random()<.5 ? -1 : 1)*Math.PI/2)
    }
    approach(start)
  }
  const inward = outward+Math.PI
  yaw = inward
  append({...point,at:point.at+fade})
  const duration = point.at-elapsed

  const pose:Pose = {x:0,y:0,z:0,yaw:0,distance:0,walking:false,photo:0,flash:0,opacity:0}
  // Reuse the pose for both collision queries and drawing. Copy values
  // before sampling the same trip again.
  function sample(age:number) {
    const time = elapsed+Math.max(0,Math.min(duration,age))
    let lo = 0, hi = legs.length-1
    while (lo<hi) {
      const mid = (lo+hi)>>>1
      if (legs[mid].to.at<=time) lo = mid+1
      else hi = mid
    }
    const {from,to,startYaw,yaw,distance:stride,length,target} = legs[lo]
    const dt = time-from.at, span = to.at-from.at, t = dt/span
    pose.x = from.x+(to.x-from.x)*t
    pose.z = from.z+(to.z-from.z)*t
    pose.y = from.y+(to.y-from.y)*t
    pose.distance = stride+length*t
    const angle = yaw-startYaw
    pose.yaw = startYaw+Math.atan2(Math.sin(angle),Math.cos(angle))*ease(Math.min(1,dt/Math.min(span,turnTime)))
    // Finish turning towards the door on the last approach, before fading.
    if (lo===legs.length-2 && length) {
      const turn = inward-pose.yaw
      const t = Math.max(0,1-(span-dt)/Math.min(span,turnTime))
      pose.yaw += Math.atan2(Math.sin(turn),Math.cos(turn))*ease(t)
    }
    pose.walking = length>0
    pose.photo = 0
    pose.flash = 0
    if (target) {
      pose.photo = ease(Math.max(0,Math.min(1,
        (dt-settle)/cameraMove,(span-settle-dt)/cameraMove)))
      const sinceShutter = dt-(settle+cameraMove+.05)
      // Recombining an age with absolute traffic time can miss either
      // exact endpoint by a few floating-point units.
      if (sinceShutter>=-1e-9 && sinceShutter<.3-1e-9) {
        pose.flash = sinceShutter<=.06+1e-9 ? 1 : 1-ease((sinceShutter-.06)/.24)
      }
    }
    pose.target = pose.photo ? target : undefined
    pose.opacity = ease(Math.max(0,Math.min(1,age/fade,(duration-age)/fade)))
    return pose
  }
  return {duration,points,sample}
}
