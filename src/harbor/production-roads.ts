import { district,sections } from '../game/harbor-land.ts'
import type { Kit } from './bricks'
import { grassBounds } from './plot-grid'
import { crossings,portalX,portalZ,tunnelLength } from './traffic-network'

const stones=[0xd2c4ac,0xe6d7b8,0xd8c8ac,0xd9ccba]
export const curbColor=0xffebce
export const curb=.22
export function roadStone(x:number,z:number){
  return stones[Math.abs(Math.floor(x/2)+2*Math.floor(z/2))%stones.length]
}
type Course=[left:number,top:number,width:number,depth:number,color:number]

export function roadPlan(){
  // Plan changes on the original 2×2 grid before either neighbour claims a tile.
  const key=(x:number,z:number)=>z*1024+x
  const paved=new Set<number>(),links:Course[]=[]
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
    for(let b=z;b<z+d;b++)for(let a=x;a<x+w;a++)paved.add(key(a,b))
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
      fill(tiles,x,z+side*depth/2,halfWidth*2+roadWidth,roadWidth)
      fill(tiles,x+side*halfWidth,z,roadWidth,depth-roadWidth)
    }
    // The odd-length west edge leaves one stud beside the first or last tile.
    const {left,top,bottom}=grassBounds(!!strip)
    tile(tiles,x+west,z+(strip?bottom-1:top),left-west,1)
    return tiles
  })
  // Extend one course into the centre for adjacency only. townCenter owns it.
  for(const x of [-24,0,24]){
    fill(links,x,-57,4,14)
    fill([],x,-49,4,2)
  }
  for(const side of [-1,1]){
    for(const z of [-52,-30,10,28])fill(links,side*51,z,6,4)
    for(const z of [-30,-10,10,28])fill([],side*47,z,2,4)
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
  function drawCurbs(k:Kit,tiles:Course[],horizontal:boolean,side:number){
    // u runs along the curb, v is the last paved row inside the edge.
    const at=(u:number,v:number)=>horizontal?key(u,v):key(v,u)
    const rows=new Map<number,number[]>()
    for(const [x,z,w,d] of tiles){
      const start=horizontal?x:z,end=start+(horizontal?w:d)
      const v=(horizontal?z:x)+(side>0?(horizontal?d:w)-1:0)
      for(let u=start;u<end;u++){
        if(paved.has(at(u,v+side)))continue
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
  function draw(k:Kit,tiles:Course[]){
    for(const [left,top,w,d,color] of tiles){
      const x=left+w/2,z=top+d/2
      k.flat(x,-.065,z,w-.035,.09,d-.035,color)
    }
    for(const side of [-1,1]){
      drawCurbs(k,tiles,true,side)
      drawCurbs(k,tiles,false,side)
    }
  }
  return {blocks,links,approaches,draw}
}
