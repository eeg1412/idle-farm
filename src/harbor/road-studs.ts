import { crosswalks,roadPlan,townCrossings,townStreets } from './production-roads.ts'

// One byte per world stud. The empty border keeps clamped texture samples
// outside the road network clear, including at the tunnel ends.
export function roadStudMask(){
  const {blocks,links,approaches}=roadPlan()
  const courses=[...blocks,links,...approaches]
  let left=-48,right=48,top=-50,bottom=30
  for(const tiles of courses)for(const [x,z,w,d] of tiles){
    left=Math.min(left,x)
    right=Math.max(right,x+w)
    top=Math.min(top,z)
    bottom=Math.max(bottom,z+d)
  }
  const width=right-left+2,height=bottom-top+2
  left--
  top--
  const road=127,hidden=255,data=new Uint8Array(width*height)
  function fill(x:number,z:number,w:number,d:number,value:number){
    for(let row=0;row<d;row++){
      const start=(z+row-top)*width+x-left
      data.fill(value,start,start+w)
    }
  }
  // Join the town and working blocks before identifying the exposed sides.
  for(const x of townStreets)fill(x-2,-50,4,80,road)
  for(const z of townCrossings)fill(-48,z-2,96,4,road)
  for(const tiles of courses)for(const [x,z,w,d] of tiles)fill(x,z,w,d,road)
  // Curbs extend around inside corners, so diagonals also count as edges.
  const neighbours=[-width-1,-width,-width+1,-1,1,width-1,width,width+1]
  for(let i=0;i<data.length;i++){
    if(!data[i])continue
    for(const offset of neighbours)if(!data[i+offset]){
      data[i]=hidden
      break
    }
  }
  // Clear both rows across the whole carriageway, including the gaps between
  // bars. Undo the small paint inset along the waterfront to find the cells.
  for(const {x,z,horizontal,width:w} of crosswalks()){
    if(horizontal)fill(x-1,Math.round(z-w/2),2,w,hidden)
    else fill(Math.round(x-w/2),z-1,w,2,hidden)
  }
  return {left,top,width,height,data}
}
