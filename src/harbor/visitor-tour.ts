import { safeStop } from './inspection-traffic.ts'
import { boardOffset, boardWidth, plotColumns, plotRows, plotWidth, vergeWidth } from './plot-grid.ts'

type Point = {x:number,z:number}
type View = Point & {distance:number,wait:number,photo:boolean}
const span = (a:Point,b:Point) => Math.abs(a.x-b.x)+Math.abs(a.z-b.z)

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
