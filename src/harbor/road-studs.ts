import { roadPlan,townCrossings,townStreets } from './production-roads.ts'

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
  const data=new Uint8Array(width*height)
  function fill(x:number,z:number,w:number,d:number){
    for(let row=0;row<d;row++){
      const start=(z+row-top)*width+x-left
      data.fill(255,start,start+w)
    }
  }
  // Cover the whole road footprint, including joints and crossing stripes.
  for(const x of townStreets)fill(x-2,-50,4,80)
  for(const z of townCrossings)fill(-48,z-2,96,4)
  for(const tiles of courses)for(const [x,z,w,d] of tiles)fill(x,z,w,d)
  return {left,top,width,height,data}
}
