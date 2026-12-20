import { safeStop } from './inspection-traffic.ts'
import { boardOffset, boardWidth, plotColumns, plotRows, plotWidth, vergeWidth } from './plot-grid.ts'

type Point = {x:number,z:number}
type View = Point & {distance:number,wait:number,photo:boolean}
const span = (a:Point,b:Point) => Math.abs(a.x-b.x)+Math.abs(a.z-b.z)

// A free walk starts and ends at an inspection stop. Enter a horizontal
// seam from the inside aisle, clear of the main verge and of the car door.
// The one-row strip has no such seam, so use the opposite verge there.
export function promenade(plot:Point,block:Point & {strip?:boolean},stop:Point,
  seconds:number,speed:number,random:()=>number,move:(p:Point,seconds:number)=>void) {
  const half=plotWidth/2, x=plot.x+boardOffset, z=plot.z+boardOffset
  const outer=(plotColumns-1)*half, row=(plotRows(!!block.strip)-1)*half
  const side=stop.x!==x ? Math.sign(stop.x-x)
    : Math.abs(plot.x-block.x)===outer ? Math.sign(block.x-plot.x) : random()<.5 ? -1 : 1
  const aisle=x+side*half
  const north=plot.z-block.z===row || plot.z-block.z!==-row && random()<.5
  const join={x:aisle,z:stop.z}
  // A stop on a strip's vertical aisle may lie on the centre line.
  // Either verge is reachable from the centre of a vertical aisle.
  const verge=(boardWidth+vergeWidth)/2
  const entry={x:aisle,z:row ? z+(north ? -half : half)
    : z+(stop.z<z || stop.z===z && random()<.5 ? verge : -verge)}
  const centre=block.x+boardOffset
  // Leave the furnished outer columns clear. On a strip, share the two
  // verges by walking one board per guest. Only the approach and return
  // reach the aisle, leaving three studs between neighbouring circuits.
  const dir=Math.abs(aisle-centre)===outer-half ? Math.sign(centre-aisle) : -side
  const distance=row ? Math.min(2*plotWidth,outer-half-(aisle-centre)*dir) : plotWidth
  const margin=row ? 1 : 1.5
  const first=span(stop,join), second=span(join,entry)
  const approach=first+second
  const room=seconds*speed/2
  // Walk as much of the approach as fits, including the second leg.
  // Instead of stepping a fraction of a stud past a corner and straight
  // back, spend at most one second looking around at that corner.
  const short=Math.min(1,speed/2)
  if (room<approach+short) {
    const pastJoin=room>=first
    const start=pastJoin ? join : stop, goal=pastJoin ? entry : join
    const available=room-(pastJoin ? first : 0)
    const reach=available<short ? 0 : Math.min(available,span(start,goal))
    if (pastJoin && first) move(join,first/speed)
    const tip={x:start.x+Math.sign(goal.x-start.x)*reach,z:start.z+Math.sign(goal.z-start.z)*reach}
    if (reach) move(tip,reach/speed)
    if (available>reach) move(tip,2*(available-reach)/speed)
    if (reach) move(start,reach/speed)
    if (pastJoin && first) move(stop,first/speed)
    return
  }
  if (first) move(join,first/speed)
  if (second) move(entry,second/speed)
  const length=distance-margin, width=length-margin
  const end=(at:number)=>({x:entry.x+dir*at,z:entry.z})
  // Count only outward distance. Every outward stud has a matching
  // inward stud by the time the guest is back at the aisle.
  const inset=width*.1
  let from=0,remaining=room-approach,nextLook=Math.floor(random()*4)
  for (let i=0;;i++) {
    let pause=0
    if (i===nextLook && remaining>length) {
      pause=Math.min(1+random()*1.75,width/speed)
      remaining-=pause*speed/2
      nextLook+=4+Math.floor(random()*4)
    }
    // Leave at least half a corridor for the final turn, even if the
    // budget would otherwise take us just beyond the end of this lap.
    const last=remaining<=length
    const far=last ? remaining : Math.min(length-random()*inset,remaining-width/2)
    const near=last ? 0 : margin+random()*inset
    if (pause && far-from>=4 && random()>.5) {
      const at=from+(far-from)*(.25+random()*.5)
      move(end(at),(at-from)/speed)
      move(end(at),pause)
      from=at
      pause=0
    }
    move(end(far),(far-from)/speed)
    if (pause) move(end(far),pause)
    move(end(near),(far-near)/speed)
    if (last) break
    remaining-=far-near
    from=near
  }
  if (second) move(join,second/speed)
  if (first) move(stop,first/speed)
}

// The inspection stop is on one of these sides, sometimes partway between
// the corner and the centre. Split that edge without cutting across a board.
function insertStop(line:Point[],stop:Point) {
  for (let i=0;i<line.length-1;i++) {
    const a=line[i], b=line[i+1]
    if (!span(a,stop)) return i
    if (span(a,stop)+span(stop,b)!==span(a,b)) continue
    if (span(b,stop)) line.splice(i+1,0,stop)
    return i+1
  }
  throw new Error('Inspection stop outside the decoration perimeter')
}

// The two new legs subdivide a single straight segment. Near a corner,
// stop at the corner itself instead of adding a tiny step on either side.
function addLook(route:View[], distance:number, wait:number, snap:number) {
  let i=1
  while (route[i].distance<distance) i++
  const a=route[i-1], b=route[i]
  if (!a.wait && distance-a.distance<=snap) a.wait=wait
  else if (!b.wait && b.distance-distance<=snap) b.wait=wait
  else {
    const t=(distance-a.distance)/(b.distance-a.distance)
    route.splice(i,0,{x:a.x+(b.x-a.x)*t,z:a.z+(b.z-a.z)*t,distance,wait,photo:false})
  }
}

// Endpoints, pictures and changes of direction already require pauses.
// Allocate additional pauses to the longest uninterrupted walks first,
// then space them evenly within each stretch of the actual perimeter.
function distributeLooks(route:View[], turns:View[], spare:number) {
  const count=Math.max(turns.length,Math.ceil(spare/2.9))
  const wait=spare/count
  for (const turn of turns) turn.wait=wait
  const fixed=route.filter(p=>p.wait)
  const gaps=fixed.slice(1).map((p,i)=>({
    start:fixed[i].distance, length:p.distance-fixed[i].distance, parts:1
  }))
  for (let i=turns.length;i<count;i++) {
    const longest=gaps.reduce((a,b)=>a.length/a.parts>=b.length/b.parts ? a : b)
    longest.parts++
  }
  for (const {start,length,parts} of gaps) {
    const step=length/parts
    const snap=Math.max(0,Math.min(.75,(step-2.5)/2))
    for (let j=1;j<parts;j++) addLook(route,start+j*step,wait,snap)
  }
}

export function visitorTour(plot:Point,block:Point & {strip?:boolean},stop:Point,
  seconds:number,speed:number,photoSeconds:number,draw:number) {
  const x=plot.x+boardOffset, z=plot.z+boardOffset
  const half=plotWidth/2, verge=(boardWidth+vergeWidth)/2
  const row=(plotRows(!!block.strip)-1)*half
  const north=z-(block.z-plot.z===row ? verge : half)
  const south=z+(plot.z-block.z===row ? verge : half)
  const outer=Math.abs(plot.x-block.x)===(plotColumns-1)*half
  const route:View[]=[]
  const turns:View[]=[]
  let distance=0, photos=0
  function add(p:Point,photo=false,reverse=false) {
    if (route.length) distance+=span(route[route.length-1],p)
    if (photo) photos++
    const view={x:p.x,z:p.z,distance,wait:photo ? photoSeconds : 0,photo}
    route.push(view)
    if (reverse && !photo) turns.push(view)
  }
  // Spend roughly half the visit walking at the normal speed. A trip
  // along three sides and back is longer than one full circuit.
  function circuits(length:number) {
    return Math.max(2,Math.min(outer ? 4 : 5,Math.round(seconds*speed/(2*length))))
  }
  add(stop)
  const third=seconds>=90
  if (outer) {
    // Leave the furnished east/west verge entirely to its planters, fences
    // and corner lamps. At a bend the car sweep may also reach the outer
    // two studs of the north/south verge. End at its centre in that case.
    const side=Math.sign(plot.x-block.x), inner=x-side*half
    const tip=(z:number) => ({x:safeStop(x+side*2,z) ? x+side*2 : x,z})
    const line=[tip(north),{x:inner,z:north},{x:inner,z},{x:inner,z:south},tip(south)]
    const middle=line[2]
    let i=insertStop(line,stop)
    const entry=i, first=draw<.5 ? 0 : line.length-1, other=line.length-1-first
    const laps=circuits(2*(span(line[0],middle)+span(middle,line[line.length-1])))
    const early=Math.floor(laps/4)
    // Stop to look at each open end before reversing. Photograph each
    // end only once, and take the third picture from the inside aisle.
    for (let lap=0;lap<laps;lap++) for (const goal of [first,other,entry]) {
      while (i!==goal) {
        i+=Math.sign(goal-i)
        const p=line[i]
        const shot=i===first && lap===early || i===other && lap===laps-1-early ||
          third && p===middle && goal===other && lap===Math.floor((laps-1)/2)
        add(p,shot,i===first || i===other)
      }
    }
  } else {
    const n={x,z:north}, s={x,z:south}, w={x:x-half,z}, e={x:x+half,z}
    const ring=[n,{x:e.x,z:north},e,{x:e.x,z:south},s,{x:w.x,z:south},w,{x:w.x,z:north},n]
    const entry=insertStop(ring,stop), size=ring.length-1
    const horizontal=stop.x===x
    const opposite=horizontal ? stop.z<z ? s : n : stop.x<x ? e : w
    const direction=draw<.5 ? -1 : 1
    const laps=circuits(2*(e.x-w.x+south-north)), early=Math.floor(laps/4)
    // Spread the pictures over the trip without repeating a viewpoint.
    let first:Point|undefined
    for (let lap=0;lap<laps;lap++) for (let k=1;k<=size;k++) {
      const p=ring[(entry+direction*k+size)%size]
      const side=horizontal ? p===w || p===e : p===n || p===s
      if (side) first??=p
      const shot=side && (p===first ? lap===early : lap===laps-1-early)
      add(p,shot || third && p===opposite && lap===Math.floor((laps-1)/2))
    }
  }
  // Both boundaries include time to look around before changing direction.
  route[0].wait=route[route.length-1].wait=2
  const spare=seconds-distance/speed-photos*photoSeconds-4
  distributeLooks(route,turns,spare)
  return route
}
