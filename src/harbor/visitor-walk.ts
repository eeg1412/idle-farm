import { sections } from '../game/harbor-land.ts'
import { withinTourismRange } from '../game/parking.ts'
import { inspectionAccess, inspectionArm, inspectionPath, inspectionStop, type Stop } from './inspection-paths.ts'
import { safeStop } from './inspection-traffic.ts'
import { apron, boardingOffset, boardingZ, type ParkingLot as Plot } from './parking-apron.ts'
import { boardOffset, boardWidth, plotColumns, plotRows, plotWidth, vergeWidth } from './plot-grid.ts'
import { tavernInsideZ, tavernOutsideZ } from './tavern-layout.ts'
import { visitorTour } from './visitor-tour.ts'

type Point = { x:number, z:number }
type Decoration = Plot & { kind:string }
type TimedPoint = Point & { at:number }
type Step = TimedPoint & { y:number }
type Leg = {
  from:Step, to:Step, startYaw:number, yaw:number, distance:number, length:number,
  target?:Decoration, redirect?:{at:number,startYaw:number,yaw:number}
}
type Pose = Point & {
  y:number, yaw:number, distance:number, speed:number, walking:boolean,
  photo:number, flash:number, opacity:number, target?:Decoration
}
type Layout = ReadonlyMap<string,Decoration>
type Visit = { target:Decoration, index:number, start:number, arrival:number, end:number, cancelled?:boolean }
export type VisitorRoute = {
  duration:number, points:readonly TimedPoint[], sample(age:number):Pose
  toTavern(now:number,tavern:Decoration):VisitorRoute|undefined
  doorStartsAt?:number // Absolute traffic time, including the walk to the door.
  doorOpen?(age:number):number
  needsReplan(now:number,live:Layout):boolean
  replan(now:number,live:Layout,homeOnly?:boolean):VisitorRoute|undefined
  cancelMissingLooks(now:number,live:Layout):void
}
const site = (p:Point) => p.x+','+p.z

function present(target:Decoration,live:Layout) {
  const current = live.get(site(target))
  return current?.kind===target.kind && current.turn===target.turn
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

function addAccess(links:Access[], via:Point[], axis:'x'|'z') {
  const end = via[via.length-1]
  let length = 0
  for (let i=1;i<via.length;i++) length += span(via[i-1],via[i])
  for (const gate of inspectionAccess(end.x,end.z,axis)) {
    links.push({via,gate,length:length+span(end,gate)})
  }
}

function tavernEntrance(plot:Plot) {
  const {x,z,dx,dz} = apron(plot)
  const inside = {x:x+dx*tavernInsideZ,z:z+dz*tavernInsideZ}
  const outside = {x:x+dx*tavernOutsideZ,z:z+dz*tavernOutsideZ}
  const block = blockOf(plot), half = plotWidth/2
  const outerRow = (plotRows(!!block.strip)-1)*half
  const links:Access[] = []
  if (dz) {
    // The waiting point is on the verge centreline, one stud from
    // both the inward-opening doors and the curb.
    addAccess(links,[outside],'x')
    // Where the turn sweeps the verge, join via the inside aisle. The
    // complete timed approach and door hold still go through streetDelay.
    if (!links.length) for (const side of [-1,1]) {
      addAccess(links,[outside,{x:x+half*side,z:outside.z}],'z')
    }
  } else {
    // Follow the cleared side verge to the doorway, skipping the
    // street corners occupied by lamp posts.
    for (const side of [-1,1]) {
      if ((plot.z-block.z)*side===outerRow) {
        if (dx<0 ? side>0 : side<0 && !block.strip) continue
        addAccess(links,[outside,{x:outside.x,z:z+side*(boardWidth+vergeWidth)/2}],'x')
      } else {
        const gap = {x:outside.x,z:z+side*half}
        if (safeStop(gap.x,gap.z)) addAccess(links,[outside,gap,{x:x-dx*half,z:gap.z}],'z')
      }
    }
  }
  return {inside,outside,links,outward:Math.atan2(dx,dz)}
}

function entrance(lot:Plot, bay:0|1) {
  const { x, z, dx:sin, dz:cos } = apron(lot)
  const u = boardingOffset(bay)
  const start = { x:x+u*cos+boardingZ*sin, z:z-u*sin+boardingZ*cos }
  const outward = Math.atan2(u*cos,-u*sin)
  const half = plotWidth/2, verge = (boardWidth+vergeWidth)/2
  const links:Access[] = []
  function join(via:Point[], axis:'x'|'z') {
    addAccess(links,via,axis)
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

// The middle of a tour can lie on a seam between two boards, outside the
// inspection graph. Follow just that seam to its nearest access on either
// side, skipping the old looks. Never extend a seam across a road.
function rejoin(points:Step[], next:number, start:Step) {
  const links:Access[] = []
  let door:Point[]|undefined
  function join(via:Point[], length:number) {
    const p = via[via.length-1]
    const gates = [...inspectionAccess(p.x,p.z,'x'),...inspectionAccess(p.x,p.z,'z')]
    // A crossing arm may be a node without being part of an aisle.
    const node = {x:p.x,z:p.z,yaw:0}
    if (!gates.length && inspectionPath(node,node,start.at,speed)) gates.push(node)
    for (const gate of gates) links.push({via,gate,length:length+span(p,gate)})
    return gates.length>0
  }
  const connected = join([start],0)
  for (const direction of [-1,1]) {
    if (direction>0 && connected) break
    const via:Point[] = [start]
    let length = 0
    for (let i=direction<0 ? next-1 : next; points[i]; i+=direction) {
      const p = points[i]
      if (p.y) break
      const step = span(via[via.length-1],p)
      if (step) {
        length += step
        via.push(p)
      }
      if (i<=1) door = via
      if (step && (connected || join(via,length))) break
    }
  }
  return {links,door}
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

// A return across the very same road can begin on the landing itself.
// There is then no approach left to slow down. Spend the wait walking a
// short way along the reserved exit and back, keeping departure unchanged.
function useLanding(points:Step[], path:Step[], ahead:Step[]) {
  const bank = points[points.length-1]
  if (path.length<2 || span(bank,path[0]) || span(bank,path[1])) return
  let i = points.length-1
  while (i>0 && !span(bank,points[i-1])) i--
  if (path[1].at-points[i].at<=maxWait) return
  const wait = path[1].at-bank.at
  const limit = Math.min(3,wait*speed/2)
  const lead = [{x:bank.x,z:bank.z,distance:0}]
  let length = 0
  for (const p of ahead) {
    if (p.y || length>=limit) break
    const a = lead[lead.length-1], step = span(a,p)
    if (!step) continue
    const d = Math.min(limit-length,step)
    const t = d/step
    const x = a.x+(p.x-a.x)*t, z = a.z+(p.z-a.z)*t
    if (!safeStop(x,z)) break
    length += d
    lead.push({x,z,distance:length})
  }
  if (!length) return
  const out = lead.slice(1).map(({x,z,distance}) => ({x,z,y:0,at:bank.at+wait*distance/(2*length)}))
  const back = out.slice(0,-1).reverse().map(p => ({...p,at:path[1].at-(p.at-bank.at)}))
  path.splice(1,0,...out,...back)
}

type Continuation = {
  legs:Leg[], points:Step[], visits:Visit[], excluded:Set<string>,
  yaw:number, distance:number, access:ReturnType<typeof rejoin>,
  pending:Visit[], live:Layout, homeOnly:boolean, ahead:Step[]
}

export function visitorWalk(lot:Plot, bay:0|1, decorations:readonly Decoration[], seed:number, elapsed:number):VisitorRoute {
  return planWalk(lot,bay,decorations,seed,elapsed)!
}

type Stay = {tavern:Decoration, phase:'enter'|'leave'|'removed'}

export function walkToTavern(lot:Plot, bay:0|1, tavern:Decoration, elapsed:number) {
  return planWalk(lot,bay,[],0,elapsed,undefined,{tavern,phase:'enter'})
}

export function returnFromTavern(lot:Plot, bay:0|1, tavern:Decoration, elapsed:number, removed=false) {
  return planWalk(lot,bay,[],0,elapsed,undefined,{tavern,phase:removed ? 'removed' : 'leave'})
}

function planWalk(lot:Plot, bay:0|1, decorations:readonly Decoration[], initialSeed:number, elapsed:number,
  resume?:Continuation, stay?:Stay):VisitorRoute|undefined {
  let seed = initialSeed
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
  const arrival = stay?.phase==='enter' ? tavernEntrance(stay.tavern) : undefined
  const departure = stay?.phase==='leave' ? tavernEntrance(stay.tavern) : undefined
  // A replacement on the old plot can occupy the entire former doorway.
  // Start outside that board when waking a guest whose tavern is gone.
  const displaced = stay?.phase==='removed' ? inspectionStop(stay.tavern) : undefined
  const source = displaced ?? departure?.inside ?? start
  const destination = arrival?.outside ?? start
  const inward = (arrival?.outward ?? outward)+Math.PI
  const legs = resume?.legs ?? []
  const visits = resume?.visits ?? []
  const excluded = resume?.excluded ?? new Set<string>()
  // Collision reservations use the exact world-space endpoints of the
  // rendered legs. Repeated positions retain both ends of every hold.
  const points:Step[] = resume?.points ?? [{...source,y:0,at:elapsed}]
  const splice = points.length-1
  let point = points[points.length-1]
  let yaw = resume?.yaw ?? departure?.outward ?? displaced?.yaw ?? outward, distance = resume?.distance ?? 0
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
    if (resume && points.length===splice+1) useLanding(points,path,resume.ahead)
    for (const p of path) append(p)
  }
  // Wait clear of the swinging leaves on either side. Only the central
  // walk between those holds passes the threshold, with both leaves open.
  let opening = Infinity, closing = Infinity
  function passDoor(to:Point,face:number) {
    opening = point.at
    append({...point,at:opening+fade},face)
    approach(to)
    closing = point.at
    append({...point,at:closing+fade})
  }
  function doorOpen(age:number) {
    return ease(Math.max(0,Math.min(1,(age-(opening-elapsed))/fade,(closing+fade-elapsed-age)/fade)))
  }
  if (departure) passDoor(departure.outside,departure.outward)
  else if (!resume) append({...point,at:point.at+fade})

  // All A* calls use absolute traffic time, including the arrival fade,
  // the walk to the gate and each complete stop. Only commit a visit
  // if a timed return to this same bay also exists. The best approach
  // from the last stop can differ from the one used for the first stop.
  let origin:Stop|undefined
  let home:ReturnType<typeof connect>
  const approaches = resume?.access.links ?? departure?.links ?? links
  function visit(options:(Plot|Decoration)[], count:number, first=0) {
    let visited = 0
    while (options.length && visited<count) {
      const i = Math.floor(random()*options.length), plot = options[i]
      options[i] = options[options.length-1]
      options.pop()
      const stop = inspectionStop(plot)
      const outbound = origin ? undefined : connect(approaches,stop,point.at,false)
      const path = origin ? inspectionPath(origin,stop,point.at,speed) : outbound?.path
      if (!path) continue
      const target = 'kind' in plot ? plot : undefined
      const index = first+visited
      const seconds = target ? visitSeconds(index) : 1.5
      const arrival = path[path.length-1].at, until = arrival + seconds
      const back = connect(links,stop,until,true)
      if (!back) continue
      const departed = point.at
      follow(path,outbound?.link.via)
      if (target) {
        visits.push({target,index,start:departed,arrival,end:until})
        excluded.add(site(target))
        const draw = fraction(durationSeed^Math.imul(index+1,0x85ebca6b))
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
  const nearby = (p:Decoration) => p.kind !== 'parking' && withinTourismRange(p,lot)
  let photographed = 0, homeVia:Point[] = []
  function transfer(to:Access[]) {
    for (const {gate,length,via} of approaches) {
      const back = connect(to,gate,point.at+length/speed,true)
      if (back && (!home || back.arrival<home.arrival)) {
        home = back
        homeVia = via
      }
    }
  }
  if (stay) {
    if (displaced) home = connect(links,displaced,point.at,true)
    else transfer(arrival?.links ?? links)
    if (!home) return
  } else if (!resume) {
    photographed = visit(decorations.filter(nearby),random()<.5 ? 2 : 3)
    if (!photographed) visit(stroll(lot,random),2)
  } else {
    const {live,pending,access} = resume
    if (!resume.homeOnly) {
      for (const {target,index,cancelled} of pending) {
        if (!cancelled && present(target,live)) photographed += visit([target],1,index)
      }
      // One replacement only when there is no reachable scheduled stop.
      if (!photographed) {
        const alternatives = [...live.values()].filter(p => nearby(p) && !excluded.has(site(p)))
        photographed = visit(alternatives,1,pending[0].index)
      }
    }
    if (!photographed) {
      if (access.door) {
        for (const p of access.door) approach(p)
      } else {
        transfer(links)
        if (!home) return
      }
    }
  }
  if (home) {
    const {path,link:{via}} = home
    follow(path,homeVia)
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
    approach(destination)
  }
  if (arrival) passDoor(arrival.inside,inward)
  else {
    if (!resume || distance>resume.distance) yaw = inward
    append({...point,at:point.at+fade},inward)
  }
  if (resume || stay) {
    // Include time already spent at the splice, even when a different
    // activity (a traffic wait or a new look) starts at the same position.
    let anchor = splice
    while (anchor>0 && !span(points[anchor-1],points[anchor])) anchor--
    for (let i=splice+1;i<points.length;i++) {
      if (span(points[anchor],points[i])) anchor = i
      else if (points[i].at-points[anchor].at>maxWait+1e-7) return
    }
  }
  const duration = point.at-elapsed

  const pose:Pose = {x:0,y:0,z:0,yaw:0,distance:0,speed:0,walking:false,photo:0,flash:0,opacity:0}
  // Reuse the pose for both collision queries and drawing. Copy values
  // before sampling the same trip again.
  function sample(age:number) {
    const time = elapsed+Math.max(0,Math.min(duration,age))
    let lo = 0, hi = legs.length-1
    while (lo<hi) {
      const mid = (lo+hi)>>>1
      // A partly walked leg keeps its original interpolation and shutter
      // timing, but its reservation ends at the splice into the new route.
      const end = points[mid+1].at
      if (end<=time || end-elapsed===age) lo = mid+1
      else hi = mid
    }
    const leg = legs[lo]
    const {from,to,distance:stride,length,target} = leg
    const dt = Math.max(0,time-from.at), span = to.at-from.at, t = dt/span
    pose.x = from.x+(to.x-from.x)*t
    pose.z = from.z+(to.z-from.z)*t
    pose.y = from.y+(to.y-from.y)*t
    pose.distance = stride+length*t
    pose.speed = length/span
    const turn = leg.redirect && (time>=leg.redirect.at || age===leg.redirect.at-elapsed) ? leg.redirect : undefined
    const {startYaw,yaw} = turn ?? leg
    const angle = yaw-startYaw
    const progress = turn ? Math.max(0,time-turn.at)/Math.min(to.at-turn.at,turnTime) : dt/Math.min(span,turnTime)
    pose.yaw = startYaw+Math.atan2(Math.sin(angle),Math.cos(angle))*ease(Math.min(1,progress))
    // Finish turning towards the door on the last approach, before fading.
    if (lo===legs.length-2 && length) {
      const turn = inward-pose.yaw
      const t = Math.max(0,1-(span-dt)/Math.min(span,turnTime))
      pose.yaw += Math.atan2(Math.sin(turn),Math.cos(turn))*ease(t)
    }
    pose.walking = length>0
    pose.photo = 0
    pose.flash = 0
    if (target && !turn) {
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
  function invalid(now:number,live:Layout) {
    return visits.findIndex(v => now<v.end && (v.cancelled || !present(v.target,live)))
  }
  // Both replacements are blocked. Keep every reservation and all earlier
  // poses, but face the walk ahead instead of looking at the empty plot.
  function cancelMissingLooks(now:number,live:Layout) {
    for (let k=0;k<visits.length;k++) {
      const v = visits[k]
      if (v.cancelled || now>=v.end || present(v.target,live)) continue
      visits[k] = {...v,cancelled:true}
      for (let i=0;i<legs.length && points[i].at<v.end;i++) {
        const leg = legs[i]
        if (leg.length || leg.from.at<v.arrival || leg.to.at<=now) continue
        let j = i+1
        while (j<legs.length && !legs[j].length) j++
        const yaw = legs[j]?.yaw ?? inward
        const at = Math.max(now,leg.from.at)
        const startYaw = now>leg.from.at ? sample(now-elapsed).yaw : leg.startYaw
        legs[i] = {...leg,redirect:{at,startYaw,yaw}}
        for (let h=i+1;h<j;h++) legs[h] = {...legs[h],startYaw:yaw,yaw}
        if (j<legs.length) legs[j] = {...legs[j],startYaw:yaw}
      }
    }
  }
  function continuation(at:number,live:Layout,index:number,homeOnly:boolean):Continuation {
    // Once a crossing has started it is indivisible, including both ramps.
    let next = points.findIndex(p => p.at>at)
    if (points[next-1].y || points[next].y && points[next-1].at<at) {
      while (points[next].y) next++
      at = points[next++].at
    }
    const {x,y,z,yaw,distance} = sample(at-elapsed)
    const prefix = points.slice(0,next)
    if (prefix[next-1].at<at) prefix.push({x,y,z,at})
    const access = at===points[1].at ? {links,door:[start]} : rejoin(points,next,prefix[prefix.length-1])
    return {
      legs:legs.slice(0,prefix.length-1),points:prefix,visits:visits.slice(0,index),
      excluded:new Set(excluded),yaw,distance,access,pending:visits.slice(index),live,homeOnly,
      ahead:points.slice(next)
    }
  }
  function toTavern(now:number,tavern:Decoration) {
    if (stay || now>=points[points.length-2].at) return
    // Keep the boarding fade and any shutter sequence already underway.
    let at = Math.max(now,points[1].at)
    const next = points.findIndex(p => p.at>at)
    const active = legs[next-1]
    if (active?.target && !active.redirect) at = points[next].at
    const resume = continuation(at,new Map(),0,true)
    return planWalk(lot,bay,[],initialSeed,elapsed,resume,{tavern,phase:'enter'})
  }
  function needsReplan(now:number,live:Layout) {
    if (stay?.phase==='enter') return now<closing && !present(stay.tavern,live)
    return invalid(now,live)>=0
  }
  function replan(now:number,live:Layout,homeOnly=false) {
    if (stay?.phase==='enter') {
      // Daybreak can divert a walker until the door starts moving. A
      // check-in already underway belongs to the scheduled stay.
      if (now>=closing || present(stay.tavern,live) && (!homeOnly || now>=opening)) return
      const resume = continuation(Math.max(now,points[1].at),live,0,true)
      return planWalk(lot,bay,[],initialSeed,elapsed,resume)
    }
    const index = invalid(now,live)
    if (index<0) return
    const resume = continuation(Math.max(now,visits[index].start),live,index,homeOnly)
    return planWalk(lot,bay,[],initialSeed,elapsed,resume)
  }
  return {duration,points,sample,toTavern,
    doorStartsAt:arrival||departure ? opening : undefined,doorOpen:arrival||departure ? doorOpen : undefined,
    needsReplan,replan,cancelMissingLooks}
}
