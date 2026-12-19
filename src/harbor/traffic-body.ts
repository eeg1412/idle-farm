import type { Kit } from './bricks'

export type CarBody = {
  paint:number
  build:(k:Kit)=>void
  round?:boolean
}

export const cream=0xfff2cf,chrome=0xc8d9db,rubber=0x202333,trim=0x29384a
export const sides=[-1,1]

// The 4 x 2 floor is centred between studs on both axes.
export function pins(k:Kit,x:number,top:number,color:number){
  for(const side of sides)k.gridStud(x,top-.004,side*.5,color,false,.5)
}

export function greenhouse(k:Kit,back:number,front:number,roof:number,rearRun:number,frontRun:number,tint:number,post:number,base=1.36){
  const height=roof-base
  k.box((back+front)/2,base,0,front-back,height,1.8,tint)
  // Fill the lower half out to the midpoint of each slope. This leaves
  // half the triangle altitude to cover, keeping long panes inside the belt.
  if(rearRun||frontRun){
    const left=rearRun?back-rearRun/2:back+.02
    const right=frontRun?front+frontRun/2:front-.02
    k.box((left+right)/2,base,0,right-left,height/2,1.796,tint)
  }
  function end(x:number,run:number){
    const angle=Math.atan2(run,height),length=Math.hypot(run,height)
    const center=x+run/2,y=base+(height-length)/2
    if(run){
      const thickness=.55*Math.abs(run)*height/length+.02
      // Shift inward along the normal so the outer face follows the posts.
      k.box(center-Math.sign(run)*thickness*height/(2*length),y-thickness*Math.abs(run)/(2*length),0,thickness,length,1.798,tint,angle)
    }
    for(const s of sides)k.box(center,y,s*.9,.1,length,.1,post,angle)
  }
  end(back,-rearRun)
  end(front,frontRun)
}
