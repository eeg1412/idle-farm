import { Kit } from './bricks'
import { tunnelRoof, tunnelSites } from './forest-tunnels'
import { portalX, portalZ, tunnelLength } from './traffic-network'

type Site=typeof tunnelSites[number]
const front=-14,back=tunnelLength+14,side=20
const ground=-.14
const surface=(level:number)=>ground+.4+.8*(Math.abs(level)-1)

// Sample at the centre of a 2×2 brick. Two short, slightly offset ridges
// round off the shoulders. Each two studs of distance drops one course.
// Negative levels start at the shell instead of the forest floor.
function course(u:number,v:number){
  if(u<0&&Math.abs(v)<4)return 0
  const left=Math.hypot(Math.max(0,3-u,u-(tunnelLength-5)),v-1)
  const right=Math.hypot(Math.max(0,5-u,u-(tunnelLength-3)),v+1)
  let level=Math.min(8,9-Math.round(Math.min(left,right)/2))
  if(u<0)level=Math.min(level,(u+Math.abs(v)+8)/2)
  if(level<=0)return 0
  return u>=0&&u<tunnelLength&&Math.abs(v)<4?-level:level
}

export function hillHeight(x:number,z:number){
  if(Math.abs(x)<portalX+front&&z>portalZ-front)return 0
  for(const site of tunnelSites){
    const a=x-site.x,b=z-site.z
    const u=a*site.dx+b*site.dz,v=b*site.dx-a*site.dz
    if(u<front||u>=back||v< -side||v>=side)continue
    const level=course(2*Math.floor(u/2)+1,2*Math.floor(v/2)+1)
    return level?surface(level):0
  }
  return 0
}

export function hillBricks({x,z,dx,dz}:Site):Kit{
  const kit=new Kit(),cols=(back-front)/2
  // Only this entrance needs a temporary grid. Merge equal runs in both
  // directions before transforming their whole-stud edges into world space.
  const grid=new Int8Array(cols*side)
  for(let row=0;row<side;row++)for(let col=0;col<cols;col++){
    grid[row*cols+col]=course(front+2*col+1,2*row-side+1)
  }
  for(let row=0;row<side;row++)for(let col=0;col<cols;col++){
    const i=row*cols+col,level=grid[i]
    if(!level)continue
    let w=1,d=1
    while(col+w<cols&&grid[i+w]===level)w++
    rows:while(row+d<side){
      for(let j=0;j<w;j++)if(grid[i+cols*d+j]!==level)break rows
      d++
    }
    for(let j=0;j<d;j++)grid.fill(0,i+cols*j,i+cols*j+w)
    const u=front+2*col+w,v=2*row-side+d
    const base=level<0?tunnelRoof:ground
    kit.flat(x+dx*u-dz*v,base,z+dz*u+dx*v,dx?2*w:2*d,surface(level)-base,dx?2*d:2*w,0x79ae48)
  }
  return kit
}
