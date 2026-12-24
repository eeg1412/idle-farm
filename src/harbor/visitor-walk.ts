import { sections } from '../game/harbor-land.ts'
import { withinTourismRange } from '../game/parking.ts'
import { isEnterableDecoration, isNonSightDecoration } from '../game/production-lines.ts'
import { inspectionAccess, inspectionArm, inspectionPath, inspectionStop, type Stop } from './inspection-paths.ts'
import { safeStop } from './inspection-traffic.ts'
import { apron, boardingOffset, boardingZ, type ParkingLot as Plot } from './parking-apron.ts'
import type { LineVisit } from './passage-book.ts'
import { boardEdge, boardOffset, boardWidth, plotColumns, plotRows, plotWidth, vergeWidth } from './plot-grid.ts'
import { tavernInsideZ, tavernOutsideZ } from './tavern-layout.ts'
import { promenade, visitorTour } from './visitor-tour.ts'

type Point = { x:number, z:number }
type Decoration = Plot & { kind:string, index?:number, instanceId?:number }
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
type ShopVisit = {
  target:Decoration, enterOpen:number, enterClose:number, insideStart:number, insideEnd:number,
  exitOpen:number, exitClose:number, doorEnd:number, emergeStart?:number, emergeEnd?:number
}
type Visit = { target:Decoration, index:number, start:number, arrival:number, end:number, cancelled?:boolean, shop?:ShopVisit }
type CanVisit = (visit:LineVisit)=>boolean
type CanWalk = (points:readonly TimedPoint[])=>boolean
export type TourPlan = {returnAt:number, avoid?:ReadonlySet<string>, canWalk?:CanWalk}
export type VisitorRoute = {
  duration:number, points:readonly TimedPoint[], sample(age:number):Pose
  readonly targets:readonly Decoration[]
  lineVisits:LineVisit[]
  sightsEndAt:number // Absolute traffic time at which the walk back begins.
  toTavern(now:number,tavern:Decoration):VisitorRoute|undefined
  doorStartsAt?:number // Absolute traffic time, including the walk to the door.
  doorOpen?(age:number):number
  shopDoor?(age:number):{target:Decoration,open:number}|undefined
  needsReplan(now:number,live:Layout):boolean
  replan(now:number,live:Layout,homeOnly?:boolean,canVisit?:CanVisit,canWalk?:CanWalk):VisitorRoute|undefined
  cancelMissingLooks(now:number,live:Layout):void
}
const site = (p:Point) => p.x+','+p.z

export function isVisitorSight(p:{kind:string}):boolean {
  return !isNonSightDecoration(p.kind)
}

// Callers look up the same plot first. A different line of the same type
// on that plot still replaces the subject of a scheduled picture.
export function sameTarget(a:Decoration|undefined,b:Decoration):boolean {
  return a?.kind===b.kind && a.turn===b.turn && a.index===b.index && a.instanceId===b.instanceId
}

function present(target:Decoration,live:Layout) {
  return sameTarget(live.get(site(target)),target)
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

function tavernEntrance(plot:Decoration) {
  const {x,z,dx,dz} = apron(plot)
  const block = blockOf(plot), half = plotWidth/2
  const outerRow = (plotRows(!!block.strip)-1)*half
  const roadside = dz ? (plot.z-block.z)*dz===outerRow : (plot.x-block.x)*dx===(plotColumns-1)*half
  // The open tent flap is at +2.5. Fade at the centre of the free stud
  // in front, between the tied canvas and the lantern two studs to its side.
  const threshold = plot.kind==='tent' ? boardEdge : tavernInsideZ
  const aisle = roadside ? tavernOutsideZ : half
  const inside = {x:x+dx*threshold,z:z+dz*threshold}
  const outside = {x:x+dx*aisle,z:z+dz*aisle}
  const links:Access[] = []
  if (dz) {
    // Join the verge directly, except where a turning vehicle sweeps it.
    // Interior tents follow the horizontal seam to the same inner aisles.
    if (roadside) addAccess(links,[outside],'x')
    if (!links.length) for (const side of [-1,1]) {
      addAccess(links,[outside,{x:x+half*side,z:outside.z}],'z')
    }
  } else if (!roadside) {
    // East/west flaps facing another board open directly onto an aisle.
    addAccess(links,[outside],'z')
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
function rejoin(points:Step[], next:number, start:Step, first:number, onPromenade:boolean) {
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
    for (let i=direction<0 ? next-1 : next; i>=first && points[i]; i+=direction) {
      const p = points[i]
      if (p.y) break
      const last = via[via.length-1]
      if (onPromenade && via.length>1) {
        // The same aisle can be reached after many passes over a seam.
        // Collapse only consecutive collinear legs, keeping every corner
        // and never extending beyond the pavement already in this walk.
        const prev = via[via.length-2]
        if (prev.x===last.x && last.x===p.x || prev.z===last.z && last.z===p.z) {
          length -= span(prev,last)
          via.pop()
        }
      }
      const step = span(via[via.length-1],p)
      if (step) {
        length += step
        via.push(p)
      }
      if (i===1) door = via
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

// A group can turn back at different points along the existing block
// walkways. Keep only one plot per stop, leaving nearer turns for later
// passengers so that the group need not pass head-on in the same aisle.
export function strollStops(lot:Plot,bay:0|1,across=false) {
  const local = blockOf(lot)
  const {start,links} = entrance(lot,bay)
  const stops = new Map<string,{plot:Plot,length:number}>()
  // Only the fallback asks for other blocks. Offer interior walkways
  // within the original lot's radius; the timed graph still decides
  // whether there is a usable crossing for each outward and return leg.
  for (const block of across ? sections : [local]) {
    if (across && (block===local || block.strip)) continue
    const rows = plotRows(!!block.strip)
    for (let i=0;i<plotColumns;i++) for (let j=0;j<rows;j++) {
      const x = block.x+(i-(plotColumns-1)/2)*plotWidth
      const z = block.z+(j-(rows-1)/2)*plotWidth
      if (x===lot.x && z===lot.z || across && !withinTourismRange({x,z},lot)) continue
      for (let turn=0;turn<4;turn++) {
        const plot = {x,z,turn}
        const stop = inspectionStop(plot), key = site(stop)
        if (stops.has(key) || !safeStop(stop.x,stop.z)) continue
        stops.set(key,{plot,length:span(start,stop)})
      }
    }
  }
  const options = [...stops.values()]
  if (!across) return options.sort((a,b) => b.length-a.length).map(s => s.plot)

  // Try close crossings first. Skip neighbouring faces of the same
  // two-board promenade so the next passenger gets a separate corridor.
  // The graph has fixed, bidirectional links. Probe connectivity once;
  // visitorWalk recomputes both crossing times at the actual appointment.
  const turns:Plot[] = []
  for (const {plot} of options.sort((a,b) => a.length-b.length)) {
    if (turns.some(p => Math.abs(plot.x-p.x)<2*plotWidth && Math.abs(plot.z-p.z)<2*plotWidth)) continue
    if (!connect(links,inspectionStop(plot),0,false)) continue
    turns.push(plot)
    if (turns.length===5) break
  }
  return turns
}

// Keep the arrival at each landing and the departure from each bank fixed.
// Move waits onto the approach, shifting whole legs without stretching them.
function spaceCrossingWaits(path:Step[], points:Step[], ahead?:Step[]) {
  const start = points[points.length-1]
  let anchor = points.length-1
  while (anchor>0 && !span(start,points[anchor-1])) anchor--
  const stood = start.at-points[anchor].at
  crossings: for (let i=path.length-1; i>0; i--) {
    const bank = path[i-1], leave = path[i], wait = leave.at-bank.at
    const prior = i===1 && !span(start,bank) ? stood : 0
    if (bank.y || span(bank,leave) || wait+prior<=maxWait+1e-7) continue
    let first = i-1
    while (first>0 && !path[first-1].y && span(path[first-1],path[first])) first--
    if (!first && span(start,path[0])) {
      path.unshift(start)
      i++
    }
    if (first===i-1) {
      // A splice can already be on the bank, partway through a hold.
      if (!first) useLanding(path,ahead,points,anchor)
      continue
    }

    // Even a one-stud approach can use both ends. Keep clear of an
    // existing hold (a look or a door fade) at the start of this path.
    const count = Math.ceil(wait/maxWait), extra = wait-wait/count
    const available = bank.at-path[first].at
    const useStart = first>0 || !stood
    const interval = Math.min(3/speed,available/(useStart ? count-1 : count))
    const at = Math.max(path[first].at,bank.at-interval)
    let j = i-1
    while (j>first && path[j-1].at>=at) j--
    let stop = path[j]
    if (stop.at!==at) {
      const a = path[j-1], t = (at-a.at)/(stop.at-a.at)
      stop = {x:a.x+(stop.x-a.x)*t,z:a.z+(stop.z-a.z)*t,y:0,at}
    }
    if (!safeStop(stop.x,stop.z)) {
      // Prefer an existing safe junction. With just a single leg after
      // a prior hold, narrow the interval towards its known safe bank.
      j = i-2
      while (j>first && !safeStop(path[j].x,path[j].z)) j--
      if (j>first || useStart && count===2 && safeStop(path[j].x,path[j].z)) stop = path[j]
      else {
        j = i-1
        stop = path[j-1]
        for (;;) {
          const middle = (stop.at+bank.at)/2
          if (middle<=stop.at || middle>=bank.at) continue crossings
          stop = {x:(stop.x+bank.x)/2,z:(stop.z+bank.z)/2,y:0,at:middle}
          if (safeStop(stop.x,stop.z)) break
        }
      }
    }
    const existing = stop===path[j]
    for (let k=j;k<i;k++) path[k] = {...path[k],at:path[k].at+extra}
    if (existing) path.splice(j,0,stop)
    else path.splice(j,0,stop,{...stop,at:stop.at+extra})
    // Revisit the new pause if more than two holds were needed.
    i = j+2
  }
}

// No approach remains to split. Walk along the original ground-level
// exit, or back along the incoming pavement if already waiting to cross.
function useLanding(path:Step[], ahead:Step[]|undefined, points:Step[], anchor:number) {
  const [bank,leave] = path
  const wait = leave.at-bank.at
  const limit = Math.min(3,wait*speed/2)
  const lead = [{x:bank.x,z:bank.z,distance:0}]
  let length = 0
  const exit = ahead?.find(p => span(p,bank))?.y===0 ? ahead : points.slice(0,anchor).reverse()
  for (const p of exit) {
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
  if (length<turnTime*speed) return
  const travel = length/speed
  const trips = Math.ceil(wait/(2*(travel+maxWait)))
  const pause = wait/(2*trips)-travel
  const steps:Step[] = []
  for (let n=0;n<trips;n++) {
    const at = bank.at+n*wait/trips
    const out = lead.slice(1).map(({x,z,distance}) => ({x,z,y:0,at:at+distance/speed}))
    steps.push(...out)
    if (pause>0) steps.push({...out[out.length-1],at:at+travel+pause})
    for (let j=lead.length-2;j>=0;j--) {
      const {x,z,distance} = lead[j]
      steps.push({x,z,y:0,at:at+2*travel+pause-distance/speed})
    }
    if (pause>0 && n+1<trips) steps.push({...bank,at:at+wait/trips})
  }
  path.splice(1,0,...steps)
}

type Continuation = {
  legs:Leg[], points:Step[], visits:Visit[], shopVisits:ShopVisit[], lineVisits:LineVisit[], excluded:Set<string>,
  yaw:number, distance:number, access:ReturnType<typeof rejoin>, emerge?:Stop,
  exit?:{index:number, opening:number, closing:number},
  pending:Visit[], live:Layout, homeOnly:boolean, ahead:Step[]
}

export function visitorWalk(lot:Plot, bay:0|1, decorations:readonly Decoration[], seed:number, elapsed:number,
  canVisit?:CanVisit,strollStop?:Plot,strollFirst=false,plan?:TourPlan):VisitorRoute {
  return planWalk(lot,bay,decorations,seed,elapsed,undefined,undefined,canVisit,strollStop,strollFirst,plan)!
}

type Stay = {tavern:Decoration, phase:'enter'|'leave'|'removed'}

export function walkToTavern(lot:Plot, bay:0|1, tavern:Decoration, elapsed:number) {
  return planWalk(lot,bay,[],0,elapsed,undefined,{tavern,phase:'enter'})
}

export function returnFromTavern(lot:Plot, bay:0|1, tavern:Decoration, elapsed:number, removed=false,
  outing?:{targets:readonly Decoration[],seed:number,canVisit?:CanVisit,plan?:TourPlan}) {
  if (removed) return planWalk(lot,bay,[],0,elapsed,undefined,{tavern,phase:'removed'})
  return planWalk(lot,bay,outing?.targets ?? [],outing?.seed ?? 0,elapsed,undefined,{tavern,phase:'leave'},outing?.canVisit,
    undefined,false,outing?.plan)
}

function planWalk(lot:Plot, bay:0|1, decorations:readonly Decoration[], initialSeed:number, elapsed:number,
  resume?:Continuation, stay?:Stay, canVisit?:CanVisit, strollStop?:Plot, strollFirst=false,request?:TourPlan):VisitorRoute|undefined {
  // The passage query belongs to this booking attempt only. A diversion
  // must check the new book while excluding its own old reservation.
  const plan = request && {returnAt:request.returnAt,avoid:request.avoid}
  let canWalk = request?.canWalk
  let seed = initialSeed
  // Index a separate stream by completed visits. Retrying an approach or
  // rescheduling the trip never consumes a duration or a destination draw.
  const durationSeed = seed^0x9e3779b9
  function visitSeconds(index:number) {
    const draw = fraction((durationSeed+Math.imul(index+1,0x6d2b79f5))|0)
    return 60+Math.floor(draw*121)
  }
  function shopDwellSeconds(index:number) {
    const draw = fraction((durationSeed^Math.imul(index+1,0x517cc1b7))|0)
    return 6+Math.floor(draw*7)
  }
  function connectLinks(fromLinks:Access[], toLinks:Access[], at:number) {
    let best:{outVia:Point[],back:NonNullable<ReturnType<typeof connect>>}|undefined
    for (const {gate,length,via} of fromLinks) {
      const back = connect(toLinks,gate,at+length/speed,true)
      if (back && (!best || back.arrival<best.back.arrival)) best = {outVia:via,back}
    }
    return best
  }
  function random() {
    seed = (seed+0x6d2b79f5)|0
    return fraction(seed)
  }
  const {start,links,outward} = entrance(lot,bay)
  const arrival = stay?.phase==='enter' ? tavernEntrance(stay.tavern) : undefined
  const checkout = stay?.phase==='leave' ? stay.tavern : undefined
  const departure = checkout && tavernEntrance(checkout)
  // A replacement on the old plot can occupy the entire former doorway.
  // Start outside that board when waking a guest whose tavern is gone.
  const displaced = stay?.phase==='removed' ? inspectionStop(stay.tavern) : undefined
  const source = displaced ?? departure?.inside ?? start
  const destination = arrival?.outside ?? start
  const inward = (arrival?.outward ?? outward)+Math.PI
  const legs = resume?.legs ?? []
  const visits = resume?.visits ?? []
  const shopVisits = resume?.shopVisits ? [...resume.shopVisits] : []
  const lineVisits = resume?.lineVisits ?? []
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
    spaceCrossingWaits(path,points,points.length===splice+1 ? resume?.ahead : undefined)
    for (const p of path) append(p)
  }
  // Wait clear of the swinging leaves on either side. Only the central
  // walk between those holds passes the threshold, with both leaves open.
  let opening = resume?.exit?.opening ?? Infinity, closing = resume?.exit?.closing ?? Infinity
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
  if (!resume) {
    if (departure && checkout?.kind!=='tent') passDoor(departure.outside,departure.outward)
    else {
      append({...point,at:point.at+fade})
      if (departure) approach(departure.outside)
    }
  }
  // Even an edit before departure keeps the complete passage through the
  // door. Reconnect only from the outside, never through the tavern again.
  const exit = departure && (resume?.exit ?? {index:points.length-1,opening,closing})

  // All A* calls use absolute traffic time, including the arrival fade,
  // the walk to the gate and each complete stop. Only commit a visit
  // if a timed return to this same bay also exists. The best approach
  // from the last stop can differ from the one used for the first stop.
  let origin:Stop|undefined
  let lastPlot:Plot|undefined
  let home:ReturnType<typeof connect>
  let homeVia:Point[] = []
  const approaches = resume?.access.links ?? departure?.links ?? links
  let currentLinks = approaches
  if (resume?.emerge) {
    const out = resume.emerge
    // Move while invisible to the public sidewalk outside the removed shop, then fade in.
    append({x:out.x,z:out.z,y:0,at:point.at+0.05},out.yaw)
    append({x:out.x,z:out.z,y:0,at:point.at+fade},out.yaw)
    origin = out
  }
  const deadline = plan ? plan.returnAt-fade : Infinity
  const timed = Number.isFinite(deadline)
  function visit(options:(Plot|Decoration)[], count:number, first=0, walk?:'short'|'free', blocked?:Decoration[]) {
    let visited = 0
    while (options.length && visited<count) {
      const i = Math.floor(random()*options.length), plot = options[i]
      options[i] = options[options.length-1]
      options.pop()
      const target = !walk && 'kind' in plot ? plot : undefined
      const shop = !!target && isEnterableDecoration(target.kind)
      if (target && !isVisitorSight(target) && !shop) continue
      if (timed && target && excluded.has(site(target))) continue
      if (shop) {
        const entranceInfo = tavernEntrance(target)
        if (!entranceInfo.links.length) continue
        const index = first+visited
        const dwell = shopDwellSeconds(index)
        const doorWalk = span(entranceInfo.outside,entranceInfo.inside)/speed
        const stayTotal = 4*fade+2*doorWalk+dwell
        if (point.at+stayTotal+span(point,entranceInfo.outside)/speed+span(entranceInfo.outside,start)/speed>deadline) continue
        let shopOutVia:Point[] = []
        let shopBack:ReturnType<typeof connect>
        if (origin) shopBack = connect(entranceInfo.links,origin,point.at,true)
        else {
          const conn = connectLinks(currentLinks,entranceInfo.links,point.at)
          if (conn) {
            shopOutVia = conn.outVia
            shopBack = conn.back
          }
        }
        if (!shopBack) continue
        const arrival = shopBack.arrival
        const until = arrival+stayTotal
        if (until+span(entranceInfo.outside,start)/speed>deadline) continue
        let homeConn = connectLinks(entranceInfo.links,links,until)
        if (!homeConn || homeConn.back.arrival>deadline+1e-7) continue
        const before = point, heading = yaw, walked = distance, mark = legs.length, shopMark = shopVisits.length
        follow(shopBack.path,shopOutVia)
        for (let k=shopBack.link.via.length-1;k>=0;k--) approach(shopBack.link.via[k])
        const shopInward = entranceInfo.outward+Math.PI
        const enterOpen = point.at
        append({...point,at:enterOpen+fade},shopInward)
        approach(entranceInfo.inside)
        const enterClose = point.at
        const insideStart = enterClose+fade
        append({...point,at:insideStart},shopInward)
        const insideEnd = insideStart+dwell
        append({...point,at:insideEnd},entranceInfo.outward)
        const exitOpen = insideEnd
        append({...point,at:exitOpen+fade},entranceInfo.outward)
        approach(entranceInfo.outside)
        const exitClose = point.at
        const doorEnd = exitClose+fade
        append({...point,at:doorEnd},entranceInfo.outward)
        if (Math.abs(doorEnd-until)>1e-5) homeConn = connectLinks(entranceInfo.links,links,doorEnd)
        if (!homeConn || homeConn.back.arrival>deadline+1e-7 || canWalk && !canWalk(points.slice(mark))) {
          legs.length = mark
          points.length = mark+1
          shopVisits.length = shopMark
          point = before
          yaw = heading
          distance = walked
          blocked?.push(target)
          continue
        }
        const shopVisit:ShopVisit = {
          target,enterOpen,enterClose,insideStart,insideEnd,exitOpen,exitClose,doorEnd
        }
        shopVisits.push(shopVisit)
        visits.push({target,index,start:before.at,arrival,end:doorEnd,shop:shopVisit})
        excluded.add(site(target))
        origin = undefined
        currentLinks = entranceInfo.links
        lastPlot = target
        home = homeConn.back
        homeVia = homeConn.outVia
        visited++
        continue
      }
      const minimum = target ? 60 : walk ? .5 : 1.5
      if (point.at+minimum+span(point,start)/speed>deadline) {
        if (target) continue
        break
      }
      const stop = inspectionStop(plot)
      if (point.at+minimum+(span(point,stop)+span(stop,start))/speed>deadline) continue
      const outbound = origin ? undefined : connect(currentLinks,stop,point.at,false)
      const path = origin ? inspectionPath(origin,stop,point.at,speed) : outbound?.path
      if (!path) continue
      const index = first+visited
      const arrival = path[path.length-1].at
      if (plan && origin && !span(origin,stop) && !walk) {
        if (target) blocked?.push(target)
        continue
      }
      // Spend only the available time, including the true timed walk
      // back to this door. Crossing delays can change as we leave earlier.
      const budget = deadline-arrival-span(stop,start)/speed
      let walking = budget
      if (walk==='short') {
        // End away from the blocked sight. Leave time for at least one
        // approach, a complete minimum visit and the walk back to the bay.
        let remaining = Infinity
        for (const p of blocked ?? []) {
          const next = inspectionStop(p)
          if (span(stop,next)) remaining = Math.min(remaining,span(stop,next)+span(next,start))
        }
        walking = Math.min(60-(arrival-point.at),deadline-arrival-60-remaining/speed)
      }
      let seconds = Math.min(budget,target ? visitSeconds(index) : walk ? walking : 1.5)
      if (seconds<minimum || !Number.isFinite(seconds)) continue
      let until = arrival+seconds
      let back = connect(links,stop,until,true)
      for (let retry=0;back && back.arrival>deadline+1e-7 && seconds>minimum && retry<3;retry++) {
        // Arriving a fraction earlier can still produce the very same
        // crossing slot. Back off farther on a repeated miss.
        seconds = Math.max(minimum,seconds-Math.max(back.arrival-deadline,retry*maxWait))
        until = arrival+seconds
        back = connect(links,stop,until,true)
      }
      if (!back || back.arrival>deadline+1e-7) continue
      // Reserve the full circuit, including looks between photos, but
      // exclude the walk to the plot and the onward journey.
      const interval:LineVisit|undefined = target?.index===undefined ? undefined : {
        role:'visitor', line:{...target,index:target.index}, from:arrival, to:until
      }
      if (interval && canVisit && !canVisit(interval)) {
        if (target) blocked?.push(target)
        continue
      }
      const before = point, heading = yaw, walked = distance, mark = legs.length
      follow(path,outbound?.link.via)
      if (target) {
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
      } else if (walk) {
        // Adding a sight to an already assigned group turn must leave
        // this guest on the same seam. Use a separate stream for the walk.
        let walkSeed = initialSeed^0x4e3b287d
        const walkDraw = () => fraction(walkSeed=(walkSeed+0x6d2b79f5)|0)
        promenade(plot,blockOf(plot),stop,seconds,speed,walkDraw,(p,dt) => {
          append({x:p.x,z:p.z,y:0,at:point.at+dt})
        })
        point.at = until
      } else append({...point,at:until},stop.yaw)
      // Check just this approach and circuit, including their join to
      // the retained route. Commit the subject and line only on success.
      if (walk!=='free' && canWalk && !canWalk(points.slice(mark))) {
        legs.length = mark
        points.length = mark+1
        point = before
        yaw = heading
        distance = walked
        if (target) blocked?.push(target)
        continue
      }
      if (target) {
        visits.push({target,index,start:before.at,arrival,end:until})
        if (interval) lineVisits.push(interval)
        excluded.add(site(target))
      }
      origin = stop
      currentLinks = approaches
      lastPlot = plot
      home = back
      homeVia = []
      visited++
    }
    return visited
  }
  const nearby = (p:Decoration) =>
    isVisitorSight(p) && (!checkout || span(p,checkout)>0) &&
      (withinTourismRange(p,lot) || !!checkout && withinTourismRange(p,checkout)) ||
    isEnterableDecoration(p.kind) && withinTourismRange(p,lot)
  function sights(options:Decoration[],count:number,first=0,blocked?:Decoration[]) {
    const avoid = plan?.avoid
    if (!avoid?.size) return visit(options,count,first,undefined,blocked)
    const fresh = visit(options.filter(p => !avoid.has(site(p))),count,first,undefined,blocked)
    return fresh+visit(options.filter(p => avoid.has(site(p))),count-fresh,first+fresh,undefined,blocked)
  }
  function freeWalk(walk:'short'|'free',retry?:Decoration[]) {
    if (strollStop && visit([strollStop],1,0,walk,retry)) return true
    if (visit(stroll(lot,random),1,0,walk,retry)) return true
    return !!lastPlot && !!visit([lastPlot],1,0,walk,retry)
  }
  function timedSights(options:Decoration[]) {
    let visited = 0, first = 0, delayed = false
    let blocked:Decoration[] = []
    // Keep the surviving appointments in order after an edit, then use
    // any time still available for additional, personally unseen sights.
    if (resume) {
      const scheduled = new Set<string>()
      for (const {target,index,cancelled} of resume.pending) {
        if (cancelled || !present(target,resume.live)) continue
        scheduled.add(site(target))
        visited += visit([target],1,index,undefined,blocked)
        first = index+1
      }
      options = options.filter(p => !scheduled.has(site(p)))
    }
    // Only a successful visit or a single short walk advances the clock
    // for a retry. A passenger's choices are preferences for companions,
    // never a permanent exclusion from their later rounds.
    let progress = visited
    for (;;) {
      const added = sights(options,Infinity,first,blocked)
      visited += added
      first += added
      const minNeed = blocked.some(p => isEnterableDecoration(p.kind)) ? 12 : 60
      if (!blocked.length || point.at+minNeed+span(point,start)/speed>deadline) break
      if (!progress && !added) {
        if (delayed || !freeWalk('short',blocked)) break
        delayed = true
      }
      progress = 0
      options = blocked
      blocked = []
    }
    return visited
  }
  let photographed = 0
  let sightsEndAt:number|undefined
  let emptyStroll:{from:number,to:number}|undefined
  function transfer(to:Access[]) {
    for (const {gate,length,via} of currentLinks) {
      const back = connect(to,gate,point.at+length/speed,true)
      if (back && (!home || back.arrival<home.arrival)) {
        home = back
        homeVia = via
      }
    }
  }
  if (arrival || displaced) {
    if (displaced) home = connect(links,displaced,point.at,true)
    else transfer(arrival?.links ?? links)
    if (!home) return
  } else if (!resume) {
    const from = point.at
    // If the first nearby sight would block a group's only way out,
    // pass the distant turn before starting the normal sightseeing tour.
    const detour = strollFirst && strollStop && visit([strollStop],1)
    const options = decorations.filter(nearby)
    if (timed) {
      const empty = !options.length
      photographed = timedSights(options)
      // With no sights, the full promenade is scheduled as one route.
      // A blocked booking instead leaves the next attempt to the caller.
      if (empty) {
        if (freeWalk('free')) emptyStroll = {from,to:point.at}
      } else if (!home && !departure && deadline-point.at<=60) freeWalk('free')
    } else photographed = sights(options,random()<.5 ? 2 : 3)
    if (!home && !photographed && !detour) {
      if (departure) {
        transfer(links)
        if (!home) return
      } else if (!plan && (!strollStop || !visit([strollStop],1))) visit(stroll(lot,random),2)
    }
  } else {
    const {live,pending,access} = resume
    if (!resume.homeOnly && timed) {
      photographed = timedSights([...live.values()].filter(nearby))
    } else if (!resume.homeOnly) {
      for (const {target,index,cancelled} of pending) {
        if (!cancelled && present(target,live)) photographed += visit([target],1,index)
      }
      // One replacement only when there is no reachable scheduled stop.
      if (!photographed) {
        const alternatives = [...live.values()].filter(p => nearby(p) && !excluded.has(site(p)))
        photographed = sights(alternatives,1,pending[0].index)
      }
    }
    if (!home) {
      if (origin) {
        home = connect(links,origin,point.at,true)
        homeVia = []
        if (!home) return
      } else if (access.door) {
        sightsEndAt = point.at
        for (const p of access.door) approach(p)
      } else {
        transfer(links)
        if (!home) return
      }
    }
  }
  // Everything appended from here on is the way back.
  sightsEndAt ??= point.at
  canWalk = undefined
  if (home) {
    const {path,link:{via}} = home
    follow(path,homeVia)
    for (let i=via.length-1; i>0; i--) approach(via[i])
    if (photographed && !plan) {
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
  if (arrival && stay?.tavern.kind!=='tent') passDoor(arrival.inside,inward)
  else {
    if (arrival) {
      approach(arrival.inside)
      // At dawn, reaching the open flap commits the guest to the fade.
      opening = closing = point.at
    }
    if (!resume || distance>resume.distance) yaw = inward
    append({...point,at:point.at+fade},inward)
  }
  if (resume || stay) {
    const inShopDwell = (a:number,b:number) =>
      shopVisits.some(sv => a>=sv.enterClose-1e-6 && b<=(sv.emergeEnd ?? sv.exitOpen+fade)+1e-6)
    // Include time already spent at the splice, even when a different
    // activity (a traffic wait or a new look) starts at the same position.
    let anchor = splice
    while (anchor>0 && !span(points[anchor-1],points[anchor])) anchor--
    for (let i=splice+1;i<points.length;i++) {
      if (span(points[anchor],points[i])) anchor = i
      else if (!inShopDwell(points[anchor].at,points[i].at) && points[i].at-points[anchor].at>maxWait+1e-7) return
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
    let opacity = ease(Math.max(0,Math.min(1,age/fade,(duration-age)/fade)))
    for (const sv of shopVisits) {
      const fadeOutEnd = sv.insideStart
      const fadeInStart = sv.emergeStart ?? sv.insideEnd
      const fadeInEnd = sv.emergeEnd ?? sv.exitOpen+fade
      if (time>sv.enterClose && time<fadeInEnd) {
        if (time<fadeOutEnd) opacity *= ease(Math.max(0,1-(time-sv.enterClose)/fade))
        else if (time<fadeInStart) { opacity = 0; break }
        else opacity *= ease(Math.min(1,(time-fadeInStart)/fade))
      }
    }
    pose.opacity = opacity
    return pose
  }
  function shopDoor(age:number) {
    const time = elapsed+Math.max(0,Math.min(duration,age))
    for (const sv of shopVisits) {
      if (time>=sv.enterOpen && time<=sv.insideStart) {
        const open = ease(Math.max(0,Math.min(1,(time-sv.enterOpen)/fade,(sv.insideStart-time)/fade)))
        if (open>0) return {target:sv.target,open}
      }
      if (sv.emergeStart===undefined && time>=sv.exitOpen && time<=sv.doorEnd) {
        const open = ease(Math.max(0,Math.min(1,(time-sv.exitOpen)/fade,(sv.doorEnd-time)/fade)))
        if (open>0) return {target:sv.target,open}
      }
    }
  }
  function invalid(now:number,live:Layout) {
    return visits.findIndex(v => now<(v.shop ? v.shop.exitClose : v.end) && (v.cancelled || !present(v.target,live)))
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
  function continuation(at:number,live:Layout,index:number,homeOnly:boolean,
    emerge?:Stop,extraShopVisits:ShopVisit[]=[]):Continuation {
    // Once a crossing has started it is indivisible, including both ramps.
    let next = points.findIndex(p => p.at>at)
    if (points[next-1].y || points[next].y && points[next-1].at<at) {
      while (points[next].y) next++
      at = points[next++].at
    }
    const {x,y,z,yaw,distance} = sample(at-elapsed)
    const prefix = points.slice(0,next)
    if (prefix[next-1].at<at) prefix.push({x,y,z,at})
    const first = exit?.index ?? 1
    const onPromenade = !!emptyStroll && at>=emptyStroll.from && at<emptyStroll.to
    const access = emerge ? {links:[],door:undefined}
      : at!==points[first].at ? rejoin(points,next,prefix[prefix.length-1],first,onPromenade)
      : departure ? {links:departure.links,door:undefined} : {links,door:[start]}
    const pending = visits.slice(index), seen = new Set(excluded)
    // Unwalked reservations are still candidates at a different time.
    if (timed) for (const v of pending) {
      if (!v.cancelled && present(v.target,live) && v.arrival>=at) seen.delete(site(v.target))
    }
    const keptShopVisits = shopVisits.filter(sv => sv.doorEnd<=at).concat(extraShopVisits)
    return {
      legs:legs.slice(0,prefix.length-1),points:prefix,visits:visits.slice(0,index),
      shopVisits:keptShopVisits,
      // The splice can interrupt a circuit or keep a shutter sequence
      // through its end. Only the retained prefix still occupies the line.
      lineVisits:lineVisits.filter(v => v.from<at).map(v => v.to<=at ? v : {...v,to:at}),
      excluded:seen,yaw,distance,access,emerge,exit,pending,live,homeOnly,
      ahead:points.slice(next)
    }
  }
  function toTavern(now:number,tavern:Decoration) {
    if (stay || now>=points[points.length-2].at) return
    // Keep the boarding fade and any shutter sequence already underway.
    let at = Math.max(now,points[1].at)
    const activeShop = shopVisits.find(sv => at>=sv.enterOpen && at<sv.doorEnd)
    if (activeShop) {
      at = activeShop.doorEnd
      if (at>=points[points.length-2].at) return
    }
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
  function replan(now:number,live:Layout,homeOnly=false,canVisit?:CanVisit,canWalk?:CanWalk) {
    if (stay?.phase==='enter') {
      // Daybreak can divert a walker until the door starts moving. A
      // check-in already underway belongs to the scheduled stay.
      if (now>=closing || present(stay.tavern,live) && (!homeOnly || now>=opening)) return
      const resume = continuation(Math.max(now,points[1].at),live,0,true)
      return planWalk(lot,bay,[],initialSeed,elapsed,resume)
    }
    const revised = plan && {...plan,canWalk}
    const index = invalid(now,live)
    if (homeOnly && plan) {
      let at = Math.max(now,points[exit?.index ?? 1].at)
      const activeShop = shopVisits.find(sv => at>=sv.enterOpen && at<sv.doorEnd)
      if (!activeShop || present(activeShop.target,live)) {
        if (activeShop) at = activeShop.doorEnd
        if (at>=points[points.length-2].at) return
        const completed = visits.filter(v => v.end<=at).length
        const resume = continuation(at,live,completed,true)
        return planWalk(lot,bay,[],initialSeed,elapsed,resume,stay,canVisit,strollStop,false,revised)
      }
    }
    if (index<0) {
      // An empty neighbourhood can gain a sight or shop during the promenade.
      // This diversion is optional: keep the existing booking unless a
      // new visit actually fits. Never turn a returning passenger around.
      const hasShop = [...live.values()].some(p => isEnterableDecoration(p.kind) && nearby(p))
      if (!emptyStroll || now<emptyStroll.from || now>=emptyStroll.to || deadline-now<(hasShop ? 20 : 60) ||
          ![...live.values()].some(nearby)) return
      const walk = continuation(now,live,0,false)
      const route = planWalk(lot,bay,[],initialSeed,elapsed,walk,stay,canVisit,strollStop,false,revised)
      return route?.targets.length ? route : undefined
    }
    const broken = visits[index]
    const sv = broken.shop
    if (sv) {
      if (now<sv.enterOpen) {
        const resume = continuation(Math.max(now,broken.start),live,index,homeOnly)
        return planWalk(lot,bay,[],initialSeed,elapsed,resume,stay,canVisit,strollStop,false,revised)
      }
      if (now<sv.enterClose) {
        const resume = continuation(now,live,index,homeOnly)
        return planWalk(lot,bay,[],initialSeed,elapsed,resume,stay,canVisit,strollStop,false,revised)
      }
      if (now<sv.exitOpen) {
        // Already fading out or hidden inside the removed shop: finish hiding if
        // needed, then emerge safely on the public sidewalk outside that plot.
        const at = Math.max(now,sv.insideStart)
        const emerge = inspectionStop(sv.target)
        const adjusted:ShopVisit = {...sv,emergeStart:at+0.05,emergeEnd:at+0.05+fade}
        const resume = continuation(at,live,index,homeOnly,emerge,[adjusted])
        return planWalk(lot,bay,[],initialSeed,elapsed,resume,stay,canVisit,strollStop,false,revised)
      }
      const adjusted:ShopVisit = {...sv,emergeStart:sv.insideEnd,emergeEnd:sv.insideEnd+fade}
      const resume = continuation(now,live,index,homeOnly,undefined,[adjusted])
      return planWalk(lot,bay,[],initialSeed,elapsed,resume,stay,canVisit,strollStop,false,revised)
    }
    const resume = continuation(Math.max(now,broken.start),live,index,homeOnly)
    return planWalk(lot,bay,[],initialSeed,elapsed,resume,stay,canVisit,strollStop,false,revised)
  }
  return {duration,points,sample,toTavern,lineVisits,targets:visits.map(v=>v.target),sightsEndAt,
    doorStartsAt:Number.isFinite(opening) ? opening : undefined,
    doorOpen:(arrival||departure) && stay?.tavern.kind!=='tent' ? doorOpen : undefined,
    shopDoor:shopVisits.length ? shopDoor : undefined,
    needsReplan,replan,cancelMissingLooks}
}
