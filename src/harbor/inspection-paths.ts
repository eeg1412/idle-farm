import { district,sections } from '../game/harbor-land.ts'
import { addresses } from './addresses.ts'
import { safeDeparture,safeStop } from './inspection-traffic.ts'
import { boardOffset,boardWidth,plotColumns,plotRows,plotWidth,vergeWidth } from './plot-grid.ts'
import { crossings } from './traffic-network.ts'

type Point={x:number,z:number}
export type Stop=Point & {yaw:number}
type Step=Point & {y:number,at:number}
type Junction=Point & {block?:number,links:{target:Junction,crossing:boolean}[]}
const key=(x:number,z:number)=>z*1024+x
const distance=(a:Point,b:Point)=>Math.abs(a.x-b.x)+Math.abs(a.z-b.z)

// Streets and board aisles are fixed even when a player moves a line. Build
// once, independent of the loaded scene chunks and of today's occupied plots.
function walkways(){
  const nodes=new Map<number,Junction>(),stops=new Map<number,Stop[]>()
  const rows=new Map<number,Junction[]>(),columns=new Map<number,Junction[]>()
  const lanes=[...crossings,10]
  function node(x:number,z:number,block?:number){
    const id=key(x,z)
    let p=nodes.get(id)
    if(!p){
      if(!safeStop(x,z))throw new Error(`Inspection waypoint on traffic lane: ${x},${z}`)
      p={x,z,block,links:[]}
      nodes.set(id,p)
    }
    return p
  }
  function add(lines:Map<number,Junction[]>,axis:number,p:Junction){
    const points=lines.get(axis)
    if(points)points.push(p)
    else lines.set(axis,[p])
  }
  function street(x:number,z:number){
    const p=node(x,z)
    add(rows,z,p)
    add(columns,x,p)
  }
  function join(points:Junction[],axis:'x'|'z'){
    points.sort((a,b)=>a[axis]-b[axis])
    for(let i=1;i<points.length;i++){
      const a=points[i-1],b=points[i]
      if(a===b)continue
      // Only perpendicular crossings need timetable queries. The ±56
      // bends are outside the network, which ends there at z = -30.
      const crossing=axis==='x'?a.x<0&&b.x>0&&a.z<10:lanes.some(z=>a.z<z&&b.z>z)
      a.links.push({target:b,crossing})
      b.links.push({target:a,crossing})
    }
  }

  // Keep the two wings separate at -51, where the tree walk spans the
  // centre. No path follows a live lane. A crossing has only two vertices,
  // on opposite sides of the carriageway, so waits never split a crossing.
  for(const s of [-1,1]){
    for(const z of [-30,-10,28,district.front]){
      street(s*24,z)
      street(s*6,z)
    }
    for(const z of [4,16])add(columns,s*24,node(s*24,z))
    street(s*56,-30)
    for(const x of [56,112,168]){
      street(s*x,-51)
      street(s*x,28)
      if(x!==56)for(const z of [-18,-6])add(columns,s*x,node(s*x,z))
      for(let z=district.front;z>=district.back;z-=40){
        if(crossings.some(v=>v===z)){
          for(const d of [-6,6])add(columns,s*x,node(s*x,z+d))
        }else{
          street(s*x,z)
          if(x===56)add(rows,z,node(s*6,z))
        }
      }
    }
  }
  for(const [,x,z] of addresses){
    if(z===20)add(rows,28,node(x,28))
    if(z===-20)add(rows,-10,node(x,-10))
  }

  // Walk in from a quiet street onto the two-stud grass strip. Its ends
  // stop at the outer board centres, clear of the corner lamps. Vertical
  // seams avoid the planters and fences on the east/west sides.
  for(const [index,{x,z,strip}] of sections.entries()){
    const count=plotRows(!!strip)
    const north=strip?district.front:z===-32?-51:z-20
    const south=strip?-51:z+20
    const verges=[
      {lane:north,row:0,side:-1,points:[] as Junction[]},
      {lane:south,row:count-1,side:1,points:[] as Junction[]}
    ].filter(v=>!crossings.some(c=>c===v.lane))
    const aisles=Array.from({length:plotColumns-1},()=>[] as Junction[])
    for(let i=0;i<plotColumns;i++)for(let j=0;j<count;j++){
      const px=x+(i-(plotColumns-1)/2)*plotWidth,pz=z+(j-(count-1)/2)*plotWidth
      const cx=px+boardOffset,cz=pz+boardOffset
      const faces:Stop[]=[]
      for(const {row,side,points} of verges){
        if(j!==row)continue
        const p=node(cx,cz+side*(boardWidth+vergeWidth)/2,index)
        points.push(p)
        faces[side<0?2:0]={x:p.x,z:p.z,yaw:side<0?0:Math.PI}
        // Continue every seam onto the grass, including on single-row
        // wings. A blocked side is reached via the opposite entrance.
        if(i<aisles.length){
          const corner=node(cx+plotWidth/2,p.z,index)
          points.push(corner)
          aisles[i].push(corner)
        }
      }
      if(!faces.length){
        for(const side of [-1,1]){
          const aisle=aisles[side<0?i-1:i]
          if(!aisle)continue
          // Share a one-stud seam, three studs apart along it. Face the
          // board edge squarely so both feet stay inside the seam.
          const p=node(cx+side*plotWidth/2,cz+side*1.5,index)
          aisle.push(p)
          faces[side<0?3:1]={x:p.x,z:p.z,yaw:-side*Math.PI/2}
        }
      }
      stops.set(key(px,pz),faces)
    }
    for(const {lane,points} of verges){
      for(const p of points){
        const road=node(p.x,lane)
        add(rows,lane,road)
        join([road,p],'z')
      }
      join(points,'x')
    }
    for(const aisle of aisles)join(aisle,'z')
  }
  for(const [z,points] of rows){
    if(z===-51){
      join(points.filter(p=>p.x<0),'x')
      join(points.filter(p=>p.x>0),'x')
    }else join(points,'x')
  }
  for(const [x,points] of columns){
    if(Math.abs(x)===56)join(points.filter(p=>p.z<=-30),'z')
    else if(Math.abs(x)>6)join(points,'z')
  }
  return {nodes,stops}
}

let graph:ReturnType<typeof walkways>
export function inspectionStop(p:{x:number,z:number,turn:number}):Stop{
  graph??=walkways()
  const faces=graph.stops.get(key(p.x,p.z))!
  for(const offset of [0,1,3,2]){
    const stop=faces[(p.turn+offset)%4]
    if(stop)return stop
  }
  throw new Error('Missing inspection stop')
}

type Visit={p:Junction,at:number,depart:number,score:number,prev?:Visit}
function earlier(a:Visit,b:Visit){
  return a.score<b.score||a.score===b.score&&a.at>b.at
}
function push(heap:Visit[],v:Visit){
  let i=heap.length
  while(i>0){
    const parent=(i-1)>>1
    if(!earlier(v,heap[parent]))break
    heap[i]=heap[parent]
    i=parent
  }
  heap[i]=v
}
function pop(heap:Visit[]){
  const first=heap[0],last=heap.pop()!
  if(heap.length){
    let i=0
    while(i*2+1<heap.length){
      let child=i*2+1
      if(child+1<heap.length&&earlier(heap[child+1],heap[child]))child++
      if(!earlier(heap[child],last))break
      heap[i]=heap[child]
      i=child
    }
    heap[i]=last
  }
  return first
}

const height=(p:Junction)=>p.block===undefined ? .025 : 0
function itinerary(last:Visit){
  const out:Step[]=[]
  let next:Visit|undefined
  for(let v=last;v;v=v.prev){
    const {x,z}=v.p,y=height(v.p)
    // Preserve both ends of waits and street/grass transitions.
    if(!next||!v.prev||next.depart>v.at||v.depart>v.prev.at||
      height(next.p)!==y||height(v.prev.p)!==y||
      (next.p.x!==v.prev.p.x&&next.p.z!==v.prev.p.z))out.push({x,y,z,at:v.at})
    if(v.prev&&v.depart>v.prev.at)out.push({x:v.prev.p.x,y:height(v.prev.p),z:v.prev.p.z,at:v.depart})
    next=v
  }
  return out.reverse()
}

// Time-dependent A*. Every vertex permits waiting, so an earlier arrival
// dominates all later ones. Manhattan travel time ignores waits and is a
// lower bound. The queue favours progress on equal-cost orthogonal routes.
export function inspectionPath(from:Stop,to:Stop,elapsed:number,speed:number):Step[]|undefined{
  graph??=walkways()
  const start=graph.nodes.get(key(from.x,from.z)),end=graph.nodes.get(key(to.x,to.z))
  if(!start||!end||!(speed>0))return
  const best=new Map<Junction,number>([[start,elapsed]])
  const heap:Visit[]=[{p:start,at:elapsed,depart:elapsed,score:elapsed+distance(start,end)/speed}]
  while(heap.length){
    const v=pop(heap),a=v.p
    if(a===end)return itinerary(v)
    if(v.at!==best.get(a))continue
    for(const {target:b,crossing} of a.links){
      if(b.block!==undefined&&b.block!==start.block&&b.block!==end.block)continue
      const travel=distance(a,b)/speed,limit=best.get(b)??Infinity
      if(v.at+travel>=limit)continue
      const depart=crossing?safeDeparture(a.x,a.z,b.x,b.z,v.at,speed):v.at
      const at=depart+travel
      if(at>=limit)continue
      best.set(b,at)
      push(heap,{p:b,at,depart,score:at+distance(b,end)/speed,prev:v})
    }
  }
}
