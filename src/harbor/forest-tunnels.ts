import * as T from 'three'
import { Kit } from './bricks'
import { crossings, portalX, portalZ, tunnelLength } from './traffic-network'
import { boardOffset } from './plot-grid'

// Local +X runs into the forest. The centre of the opening lies on a
// plate seam, so translating and turning the portal preserves the town grid.
function tunnel(){
  const k=new Kit(),length=tunnelLength
  const basalt=0x485567,slate=0x687886,granite=0x94a1a3,cream=0xf6e6bd
  const moss=0x589247,grass=0x83b63d,soil=0x724a35
  const stud=(x:number,y:number,z:number,color:number)=>k.gridStud(x,y,z,color,false,boardOffset)
  // An opaque shell behind the masonry keeps the cars covered even
  // when looking down through joints in the turf from the far side.
  k.flat(length-.4,-.14,0,.8,4.14,4,0x1a2731)
  k.flat(length/2,3.96,0,length,.62,8,basalt)
  for(const side of [-1,1]){
    k.flat(length/2,-.14,side*2.98,length,4.1,1.96,basalt)
    k.flat(-.5,-.14,side*3,1,.14,2,basalt)
    for(let row=0;row<5;row++){
      const stone=[slate,granite,slate,0x839298,cream][row]
      k.tile(-.5,row*.8,3*side,1,2,stone,.8)
    }
    // Stepped corners leave a four-stud road and 3.7 studs of headroom.
    k.box(-.5,3.7,side*1.84,.96,.3,.32,cream)
    k.box(-1.04,1.03,side*3,.11,1.35,.7,basalt)
    for(const y of [1.26,1.87])k.box(-1.11,y,side*3,.1,.25,.66,0xffba28,0,.32*side)
    for(const x of [-2.5,-11.5,-21.5]){
      const z=side*2.5
      k.box(x,-.14,z,.4,.38,.4,slate)
      k.box(x,.24,z,.29,.72,.29,cream)
      k.box(x,.96,z,.31,.19,.31,0xf49618)
    }
  }
  for(const z of [-3,3])k.tile(-.5,4,z,1,2,slate,.58)
  for(const z of [-1.5,-.5,.5,1.5])k.tile(-.5,4,z,1,1,cream,.58)
  k.box(-1.02,4,0,.12,.56,.66,0xffb525)
  k.tile(length/2,4.58,0,length,8,soil,.46)
  k.tile(length/2,5.04,0,length,8,moss,.4)
  k.tile(length/2,5.44,0,length-2,6,grass,.4)
  for(let i=0;i<length;i++)for(const s of [-1,1]){
    if(i%3!==1)stud(i+.5,5.43,s*3.5,moss)
  }
  // Short brick pines carry the treeline over the cut.
  for(const [x,z,tiers] of [[3.5,-1.5,2],[6.5,1.5,3],[10.5,-1.5,3],[13.5,1.5,2]]){
    k.cyl(x,5.83,z,.32,1.1,soil)
    for(let i=0;i<tiers;i++){
      const r=1.67-.29*i
      k.cyl(x,6.56+i*1.13,z,r,1.76,[0x106043,0x087352,0x269354][i],.41)
    }
    stud(x,7.18+tiers*1.13,z,0x369f4d)
  }
  return k
}

export function forestTunnels(){
  const group=new T.Group(), model=tunnel()
  function entrance(x:number,z:number,yaw:number){
    const portal=model.build()
    portal.position.set(x,0,z)
    portal.rotation.y=yaw
    group.add(portal)
  }
  for(const z of crossings){
    entrance(portalX,z,0)
    entrance(-portalX,z,Math.PI)
  }
  entrance(0,portalZ,Math.PI/2)
  return group
}
