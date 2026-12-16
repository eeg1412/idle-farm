import * as T from 'three'
import { Kit } from './bricks'
import { crossings, portalX, portalZ, tunnelLength } from './traffic-network'

export const tunnelRoof=4.58
export const tunnelSites=[
  ...crossings.flatMap(z=>[
    {x:portalX,z,dx:1,dz:0},
    {x:-portalX,z,dx:-1,dz:0},
  ]),
  {x:0,z:portalZ,dx:0,dz:-1},
]

// Local +X runs into the forest. The centre of the opening lies on a
// plate seam, so translating and turning the portal preserves the town grid.
function tunnel(){
  const k=new Kit(),length=tunnelLength
  const basalt=0x485567,slate=0x687886,granite=0x94a1a3,cream=0xf6e6bd
  // An opaque shell behind the masonry keeps the cars covered even
  // when looking down through joints in the turf from the far side.
  k.flat(length-.4,-.14,0,.8,4.14,4,0x1a2731)
  k.flat(length/2,3.96,0,length,tunnelRoof-3.96,8,basalt)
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
  // The same terraced hillside spans the roof, abutments and far end.
  return k
}

export function forestTunnels(){
  const group=new T.Group(), model=tunnel()
  for(const {x,z,dx,dz} of tunnelSites){
    const portal=model.build()
    portal.position.set(x,0,z)
    portal.rotation.y=Math.atan2(0-dz,dx)
    group.add(portal)
  }
  return group
}
