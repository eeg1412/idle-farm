import { district,sections } from '../game/harbor-land.ts'
import type { Kit } from './bricks.ts'
import { boardEdge,grassBounds,vergeWidth } from './plot-grid.ts'
import type { Apron } from './parking-apron.ts'
import { crossings,portalX,portalZ,tunnelLength } from './traffic-network.ts'

const stones=[0xd2c4ac,0xe6d7b8,0xd8c8ac,0xd9ccba]
export const curbColor=0xffebce
export const curb=.22
const roadTop=.025,crosswalkHeight=.035
export const crosswalkTop=roadTop+crosswalkHeight
export function roadStone(x:number,z:number){
  return stones[Math.abs(Math.floor(x/2)+2*Math.floor(z/2))%stones.length]
}
type Course=[left:number,top:number,width:number,depth:number,color:number]
// horizontal refers to traffic along X. Pedestrians then cross along Z.
export type Crosswalk={x:number,z:number,horizontal:boolean,width:number}
export const townStreets=[-24,0,24] as const
export const townCrossings=[-30,-10,10,28] as const
export const townCrosswalks:readonly Crosswalk[]=townStreets.flatMap(x=>
  townCrossings.flatMap(z=>{
    const arms:Crosswalk[]=[]
    for(const s of [-1,1]){
      arms.push({x:x+s*4,z,horizontal:true,width:4})
      if(z!==28||s<0)arms.push({x,z:z+s*4,horizontal:false,width:4})
    }
    return arms
  })
)

// The long axis of each white bar follows traffic. Leave room for both curbs.
export function crosswalk(k:Kit,x:number,z:number,horizontal:boolean,width:number){
  for(let i=0;i<width;i++){
    const offset=(i-(width-1)/2)*.75
    if(horizontal)k.flat(x,roadTop,z+offset,1.4,crosswalkHeight,.4,0xffffff)
    else k.flat(x+offset,roadTop,z,.4,crosswalkHeight,1.4,0xffffff)
  }
}

// Static road geometry is independent of scene creation and chunk visibility.
let shared:ReturnType<typeof buildRoadPlan>|undefined
function layout(){return shared??=buildRoadPlan()}
export function roadPlan(){return layout().roads}
export function crosswalks():readonly Crosswalk[]{return layout().crosswalks}

function buildRoadPlan(){
  // Plan changes on the original 2×2 grid before either neighbour claims a tile.
  const key=(x:number,z:number)=>z*1024+x
  const paved=new Map<number,Course[]>(),links:Course[]=[]
  const junctions=new Map<number,[number,number]>()
  function junction(x:number,z:number){junctions.set(key(x,z),[x,z])}
  const wider=new Set<number>(),deeper=new Set<number>(),shifted=new Set<number>()
  const halfWidth=28,roadWidth=4
  const west=roadWidth/2-halfWidth
  const blockDepth=(strip:boolean)=>strip?14:40
  for(const {x,z,strip} of sections){
    const {top,right,bottom}=grassBounds(!!strip)
    const north=(roadWidth-blockDepth(!!strip))/2
    for(let b=north;b+2<=bottom;b+=2){
      if(b>=top)wider.add(key(x+west-2,z+b))
    }
    for(let a=west;a<right;a+=2){
      if(strip){
        // Move both rows of the shared crossing from [-54,-50] to [-53,-49].
        // This also covers the extra stud on the north of the block below.
        shifted.add(key(x+a,z+bottom-1))
        shifted.add(key(x+a,z+bottom+1))
      }else deeper.add(key(x+a,z+north-2))
    }
  }
  function tile(tiles:Course[],x:number,z:number,w:number,d:number,offsetZ=0){
    // Keep the colour anchored to the unmodified world grid.
    const color=roadStone(x,z)
    z+=offsetZ
    if(paved.has(key(x,z)))return
    for(let b=z;b<z+d;b++)for(let a=x;a<x+w;a++)paved.set(key(a,b),tiles)
    tiles.push([x,z,w,d,color])
  }
  function fill(tiles:Course[],x:number,z:number,w:number,d:number){
    for(let b=z-d/2;b<z+d/2;b+=2)for(let a=x-w/2;a<x+w/2;a+=2){
      const id=key(a,b)
      if(shifted.has(id))tile(tiles,a,b,2,2,1)
      else tile(tiles,a,b,wider.has(id)?3:2,deeper.has(id)?3:2)
    }
  }
  const blocks=sections.map(({x,z,strip})=>{
    const tiles:Course[]=[],depth=blockDepth(!!strip)
    for(const side of [-1,1]){
      junction(x-halfWidth,z+side*depth/2)
      junction(x+halfWidth,z+side*depth/2)
      fill(tiles,x,z+side*depth/2,halfWidth*2+roadWidth,roadWidth)
      fill(tiles,x+side*halfWidth,z,roadWidth,depth-roadWidth)
    }
    // The odd-length west edge leaves one stud beside the first or last tile.
    const {left,top,bottom}=grassBounds(!!strip)
    tile(tiles,x+west,z+(strip?bottom-1:top),left-west,1)
    return tiles
  })
  // Extend one course into the centre for adjacency only. townCenter owns it.
  for(const x of townStreets){
    junction(x,district.front)
    fill(links,x,-57,4,14)
    fill([],x,-49,4,2)
  }
  for(const side of [-1,1]){
    for(const z of [-52,-30,10,28]){
      junction(side*halfWidth*2,z)
      fill(links,side*51,z,6,4)
    }
    for(const z of townCrossings)fill([],side*47,z,2,4)
    // The centre street at -10 steps north two studs to the wing at -12.
    fill(links,side*50,-10,4,4)
    fill(links,side*52,-12,4,4)
  }
  // Share the block grid so curbs break at each junction. One adjacency-only
  // course behind each tunnel keeps the far end free of a transverse curb.
  const approaches:Course[][]=[]
  const edgeX=district.halfWidth+roadWidth/2,endX=portalX+tunnelLength
  for(const z of crossings)for(const side of [-1,1]){
    const tiles:Course[]=[]
    fill(tiles,side*(edgeX+endX)/2,z,endX-edgeX,roadWidth)
    fill([],side*(endX+1),z,2,roadWidth)
    approaches.push(tiles)
  }
  const edgeZ=district.back-roadWidth/2,endZ=portalZ-tunnelLength
  const north:Course[]=[]
  fill(north,0,(edgeZ+endZ)/2,roadWidth,edgeZ-endZ)
  fill([],0,endZ-1,roadWidth,2)
  approaches.push(north)
  // Sample both rows under each crossing beyond the junction. A fifth stud
  // can widen an arm, or the entire four-stud lane can shift (−52 to −51).
  const walks=new Map<Course[],Crosswalk[]>()
  for(const [x,z] of junctions.values()){
    const arms:Crosswalk[]=[]
    for(const horizontal of [true,false])for(const side of [-1,1]){
      // On the stepped town links only the two studs nearest the wing
      // run straight across the full width of the street at −12.
      const stepped=horizontal&&z===-12&&x===-side*halfWidth*2
      const u=(horizontal?x:z)+side*(stepped?3:roadWidth),v=horizontal?z:x
      const at=(a:number,b:number)=>horizontal?key(a,b):key(b,a)
      const spans=(b:number)=>paved.has(at(u-1,b))&&paved.has(at(u,b))
      if(!spans(v))continue
      let lo=v,hi=v+1
      while(spans(lo-1))lo--
      while(spans(hi))hi++
      // The waterfront fence posts project into the south edge of the road.
      const mid=(lo+hi)/2-(horizontal&&z===28?.15:0)
      arms.push({x:horizontal?u:mid,z:horizontal?mid:u,horizontal,width:hi-lo})
    }
    if(arms.length<3)continue
    for(const arm of arms){
      const owner=paved.get(key(Math.floor(arm.x),Math.floor(arm.z)))!
      const list=walks.get(owner)
      if(list)list.push(arm)
      else walks.set(owner,[arm])
    }
  }
  // The adjoining block may own the street. Address only the first paved
  // row in front of the parking board, without mutating the shared road plan.
  const owners=new Map(blocks.map((tiles,i)=>[tiles,i]))
  function opening({x,z,dx,dz}:Apron,cut:(block:number,cell:number)=>void){
    const v=boardEdge+vergeWidth+1
    for(let u=-boardEdge;u<=boardEdge;u++){
      const cell=key(Math.floor(x+dx*v+dz*u),Math.floor(z+dz*v-dx*u))
      const tiles=paved.get(cell)
      if(!tiles)continue
      const owner=owners.get(tiles)
      if(owner!==undefined)cut(owner,cell)
    }
  }
  function drawCurbs(k:Kit,tiles:Course[],horizontal:boolean,side:number,open?:ReadonlySet<number>){
    // u runs along the curb, v is the last paved row inside the edge.
    const at=(u:number,v:number)=>horizontal?key(u,v):key(v,u)
    const rows=new Map<number,number[]>()
    for(const [x,z,w,d] of tiles){
      const start=horizontal?x:z,end=start+(horizontal?w:d)
      const v=(horizontal?z:x)+(side>0?(horizontal?d:w)-1:0)
      for(let u=start;u<end;u++){
        if(paved.has(at(u,v+side))||open?.has(at(u,v)))continue
        const row=rows.get(v)
        if(row)row.push(u)
        else rows.set(v,[u])
      }
    }
    for(const [v,row] of rows){
      row.sort((a,b)=>a-b)
      // Keep the full curb on pavement. Horizontal runs fill inside corners
      // and vertical runs stop short of them at outside corners.
      function extension(u:number){
        if(horizontal)return paved.has(at(u,v+side))?curb:0
        return paved.has(at(u,v))?0:-curb
      }
      const edge=v+.5+side*(1-curb)/2
      for(let i=0;i<row.length;){
        const start=row[i++]
        let end=start+1
        while(row[i]===end){i++;end++}
        const a=start-extension(start-1),b=end+extension(end),mid=(a+b)/2
        if(horizontal)k.flat(mid,.025,edge,b-a,.16,curb,curbColor)
        else k.flat(edge,.025,mid,curb,.16,b-a,curbColor)
      }
    }
  }
  function draw(k:Kit,tiles:Course[],open?:ReadonlySet<number>){
    for(const [left,top,w,d,color] of tiles){
      const x=left+w/2,z=top+d/2
      k.flat(x,-.065,z,w-.035,.09,d-.035,color)
    }
    for(const side of [-1,1]){
      drawCurbs(k,tiles,true,side,open)
      drawCurbs(k,tiles,false,side,open)
    }
    for(const {x,z,horizontal,width} of walks.get(tiles)??[])crosswalk(k,x,z,horizontal,width)
  }
  return {roads:{blocks,links,approaches,draw,opening},crosswalks:townCrosswalks.concat(...walks.values())}
}
