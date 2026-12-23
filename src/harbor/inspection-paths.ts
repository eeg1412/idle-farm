import { district,sections } from '../game/harbor-land.ts'
import { townWalkways } from './inspection-town.ts'
import { prepareInspectionGrid,safeDeparture,safeStop } from './inspection-traffic.ts'
import { boardOffset,grassBounds,plotColumns,plotRows,plotWidth,vergeWidth } from './plot-grid.ts'
import { crosswalks,crosswalkTop,type Crosswalk } from './production-roads.ts'
import { crossings } from './traffic-network.ts'

type Point={x:number,z:number,y?:number}
export type Stop=Point & {yaw:number}
type Step=Point & {y:number,at:number}
type Junction=Point & {id:number,links:{target:Junction,crossing?:Crosswalk}[]}
type WalkLine={min:number,max:number,points:Point[]}
const key=(x:number,z:number)=>`${x},${z}`
const distance=(a:Point,b:Point)=>Math.abs(a.x-b.x)+Math.abs(a.z-b.z)

// Streets and board aisles are fixed even when a player moves a line. Build
// once, independent of the loaded scene chunks and of today's occupied plots.
function walkways(){
  // Index x, then z, to look up a junction without building a string.
  const nodes=new Map<number,Map<number,Junction>>(),stops=new Map<string,Stop[]>()
  let count=0
  const find=(x:number,z:number)=>nodes.get(x)?.get(z)
  const access={x:new Map<number,WalkLine[]>(),z:new Map<number,WalkLine[]>()}
  function node({x,z,y}:Point){
    let p=find(x,z)
    if(!p&&safeStop(x,z)){
      p={id:count++,x,z,y,links:[]}
      const column=nodes.get(x)
      if(column)column.set(z,p)
      else nodes.set(x,new Map([[z,p]]))
    }
    return p
  }
  function link(a:Point,b:Point,crossing?:Crosswalk){
    const start=node(a),end=node(b)
    if(!start||!end||start===end)return
    start.links.push({target:end,crossing})
    end.links.push({target:start,crossing})
  }
  function join(points:Point[],axis:'x'|'z',min:number,max:number){
    points.sort((a,b)=>a[axis]-b[axis])
    for(let i=1;i<points.length;i++)link(points[i-1],points[i])
    // Keep each block separate even where the next verge is collinear.
    // Only ordinary paths joined above are entrances, never a street arm.
    const fixed=axis==='x'?'z':'x',line=points[0][fixed]
    const usable=points.filter(p=>find(p.x,p.z)?.links.some(
      edge=>!edge.crossing&&edge.target[fixed]===line))
    if(!usable.length)return
    const lines=access[axis].get(line)??[]
    lines.push({min,max,points:usable})
    access[axis].set(line,lines)
  }

  const marks=crosswalks()
  townWalkways(link,marks)
  // Match both approaches to the same painted crossing. Unpaired arms at
  // the outer boundary never become streets or shortcuts through a corner.
  const approaches=new Map<Crosswalk,Point>()
  function approach(mark:Crosswalk,p:Point){
    const other=approaches.get(mark)
    if(other)link(other,p,mark)
    else approaches.set(mark,p)
  }
  for(const mark of marks){
    if(mark.horizontal&&mark.z===district.front&&[20,28].includes(Math.abs(mark.x)))
      approach(mark,{x:mark.x,z:district.front+4})
  }

  for(const {x,z,strip} of sections){
    const count=plotRows(!!strip)
    const {left,right,top,bottom}=grassBounds(!!strip)
    const verges=[
      {lane:strip?-66:z===-32?-51:z-20,row:0,side:-1,edge:z+top},
      {lane:strip?-51:z+20,row:count-1,side:1,edge:z+bottom}
    ].map(v=>({...v,z:v.edge-v.side*vergeWidth/2,points:[] as Point[]}))
    const aisles=Array.from({length:plotColumns-1},()=>[] as Point[])
    for(let i=0;i<plotColumns;i++)for(let j=0;j<count;j++){
      const px=x+(i-(plotColumns-1)/2)*plotWidth,pz=z+(j-(count-1)/2)*plotWidth
      const cx=px+boardOffset,cz=pz+boardOffset
      const faces:Stop[]=[]
      for(const v of verges){
        if(j!==v.row)continue
        // The verge beside a live east-west lane is for transit only.
        if(!crossings.some(c=>c===v.lane)){
          const p={x:cx,z:v.z}
          v.points.push(p)
          faces[v.side<0?2:0]={...p,yaw:v.side<0?0:Math.PI}
        }
        if(i<aisles.length){
          const corner={x:cx+plotWidth/2,z:v.z}
          v.points.push(corner)
          aisles[i].push(corner)
        }
      }
      if(!faces.length){
        for(const side of [-1,1]){
          const aisle=aisles[side<0?i-1:i]
          if(!aisle)continue
          const p={x:cx+side*plotWidth/2,z:cz+side*1.5}
          aisle.push(p)
          faces[side<0?3:1]={...p,yaw:-side*Math.PI/2}
        }
      }
      stops.set(key(px,pz),faces)
    }
    for(const v of verges){
      for(const mark of marks){
        const half=mark.width/2
        if(mark.horizontal){
          // Use the eastern arm, clear of the southwest corner lamp.
          if(mark.z-v.side*half!==v.edge||mark.x<=x+left+1||mark.x>x+right-vergeWidth)continue
          const p={x:mark.x,z:v.z}
          v.points.push(p)
          approach(mark,p)
        }else{
          // The southern arm clears the northeast lamp and side planters.
          // A single-row strip has no northeast lamp and uses its north arm.
          if(Math.abs(mark.z-v.z)>1||(!strip&&v.side<0))continue
          const side=mark.x+half===x+left?-1:mark.x-half===x+right?1:0
          if(!side)continue
          const px=mark.x-side*(half+vergeWidth-.5)
          const corner={x:px,z:v.z},p={x:px,z:mark.z}
          v.points.push(corner)
          link(corner,p)
          approach(mark,p)
        }
      }
      join(v.points,'x',x+left,x+right)
    }
    for(const aisle of aisles)join(aisle,'z',verges[0].z,verges[1].z)
  }
  // Scratch for inspectionPath: the best arrival per junction, valid only
  // where the stamp names the current search.
  return {find,stops,access,best:new Float64Array(count),stamp:new Float64Array(count),search:0}
}

let graph:ReturnType<typeof walkways>
export function prepareInspectionPaths(){
  // walkways calls safeStop for each new junction. Give its grid a separate frame.
  if(graph||prepareInspectionGrid())return
  graph=walkways()
}

// A visitor starts partway along a verge or seam. Offer only its immediate
// neighbours so the trip can head directly toward the selected destination.
export function inspectionAccess(x:number,z:number,axis:'x'|'z'):Stop[]{
  graph??=walkways()
  const at=axis==='x'?x:z
  const lines=graph.access[axis].get(axis==='x'?z:x)
  const line=lines?.find(({min,max})=>at>=min&&(axis==='x'?at<max:at<=max))
  if(!line||!safeStop(x,z))return []
  const {points}=line
  const result:Stop[]=[]
  let i=0
  while(i<points.length&&points[i][axis]<at)i++
  if(i>0&&points[i]?.[axis]!==at)result.push({...points[i-1],yaw:0})
  if(i<points.length)result.push({...points[i],yaw:0})
  return result
}

// A side entrance can pass the waiting point before reaching the verge.
// Expose the near bank only, leaving the timed crossing to inspectionPath.
export function inspectionArm(x:number,z:number):Stop|undefined{
  graph??=walkways()
  if(!graph.access.x.get(z)?.some(({min,max})=>x>=min&&x<max))return
  const corner=graph.find(x,z)
  const arm=corner?.links.find(({target,crossing})=>!crossing&&target.x===x&&
    target.links.some(edge=>edge.crossing&&!edge.crossing.horizontal))
  if(arm)return {x,z:arm.target.z,yaw:0}
}

export function inspectionStop(p:{x:number,z:number,turn:number}):Stop{
  graph??=walkways()
  const faces=graph.stops.get(key(p.x,p.z))!
  for(const offset of [0,1,3,2]){
    const stop=faces[(p.turn+offset)%4]
    if(stop)return stop
  }
  throw new Error('Missing inspection stop')
}

type Visit={p:Junction,at:number,depart:number,score:number,prev?:Visit,crossing?:Crosswalk}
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

const height=(p:Junction)=>p.y??0
function itinerary(last:Visit){
  const out:Step[]=[]
  let next:Visit|undefined
  for(let v=last;v;v=v.prev){
    const {x,z}=v.p,y=height(v.p)
    // Keep both banks even if a crossing is straight and needs no wait.
    if(!next||!v.prev||next.crossing||v.crossing||next.depart>v.at||v.depart>v.prev.at||
      height(next.p)!==y||height(v.prev.p)!==y||
      (next.p.x!==v.prev.p.x&&next.p.z!==v.prev.p.z))out.push({x,y,z,at:v.at})
    if(v.prev&&v.crossing){
      // These two height samples are animation only. The whole crossing
      // has already been reserved as one uninterrupted, constant-speed leg.
      const mark=v.crossing,axis=mark.horizontal?'z':'x'
      const start=v.prev.p[axis],span=v.p[axis]-start
      const half=Math.sign(span)*mark.width/2
      for(const pos of [mark[axis]+half,mark[axis]-half]){
        const t=(pos-start)/span
        if(t>0&&t<1)out.push({x,z,[axis]:pos,y:crosswalkTop,at:v.depart+t*(v.at-v.depart)})
      }
    }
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
  const start=graph.find(from.x,from.z),end=graph.find(to.x,to.z)
  if(!start||!end||!(speed>0))return
  // The search never yields or calls back into itself, so one set of
  // arrays serves every trip.
  const {best,stamp}=graph,search=++graph.search
  best[start.id]=elapsed
  stamp[start.id]=search
  const heap:Visit[]=[{p:start,at:elapsed,depart:elapsed,score:elapsed+distance(start,end)/speed}]
  while(heap.length){
    const v=pop(heap),a=v.p
    if(a===end)return itinerary(v)
    if(v.at!==best[a.id])continue
    for(const {target:b,crossing} of a.links){
      const travel=distance(a,b)/speed,limit=stamp[b.id]===search?best[b.id]:Infinity
      if(v.at+travel>=limit)continue
      const depart=crossing?safeDeparture(a.x,a.z,b.x,b.z,v.at,speed):v.at
      const at=depart+travel
      if(at>=limit)continue
      best[b.id]=at
      stamp[b.id]=search
      push(heap,{p:b,at,depart,score:at+distance(b,end)/speed,prev:v,crossing})
    }
  }
}
