import {Kit} from './bricks'
import {boardOffset} from './plot-grid'
import {bush,flower} from './gardens'
import type {PlantTree} from './forest'

const white=0xfff6dc,bronze=0xc08232,sand=0xeac990,rock=0x8898a8,slate=0x243449
const pine=0xc87736,teal=0x008285,scarlet=0xd83a31,water=0x2bc6de
const sides=[-1,1]

function fountain(k:Kit,x:number,z:number){
  // Nine courses form a clipped square base beneath the circular basin.
  for(let i=-4;i<=4;i++)k.tile(x,0,z+i,[9,9,9,7,5][Math.abs(i)],1,rock,.2)
  k.cyl(x,.19,z,4.3,.08,rock)
  k.cyl(x,.27,z,4.05,.35,sand)
  k.water.cyl(x,.62,z,3.86,.22,water)
  for(const dx of sides)for(const dz of sides)
    k.water.gridStud(x+2*dx,.83,z+2*dz,0x65e3ff,false,boardOffset)
  for(let i=0;i<20;i++){
    const a=i*Math.PI/10,s=Math.sin(a),c=Math.cos(a)
    const tone=i%2?sand:white
    k.box(x+s*4,.57,z+c*4,1.27,.54,.8,tone,0,0,a)
    if(i%5!==0)continue
    const [dx,dz]=[[0,1],[1,0],[0,-1],[-1,0]][i/5]
    k.gridStud(x+dx*4,1.11,z+dz*4,tone,false,boardOffset)
    for(const sign of sides){
      // Aim the stream at a stud on the basin floor, one pitch to
      // either side of the rim's radial axis.
      const u=3*dx+sign*dz,v=3*dz-sign*dx
      for(let j=0;j<8;j++){
        const t=j/7,f=.47+.53*t
        k.water.cyl(x+u*f,2.29+.74*t-2.2*t*t,z+v*f,
          .128,j<5?.26:.37,j%3?0x65e3ff:0xd5ffff)
      }
      k.water.gridStud(x+u,.83,z+v,0xb2f8ff,false,boardOffset)
    }
  }
  k.cyl(x,.84,z,1.34,.35,white,.94)
  k.cyl(x,1.19,z,.74,.73,teal,.62)
  k.cyl(x,1.92,z,.84,.55,sand,1.84)
  k.cyl(x,2.47,z,1.86,.24,white)
  k.water.cyl(x,2.71,z,1.68,.1,water)
  k.cyl(x,2.81,z,.41,1.32,teal,.32)
  k.cyl(x,4.09,z,.72,.36,bronze,1.04)
  k.cyl(x,4.45,z,1.04,.15,white)
  k.water.cyl(x,4.6,z,.86,.13,water)
  k.water.cyl(x,4.73,z,.31,.65,0x66deff,.32)
  k.water.gridStud(x,5.38,z,0xd3ffff,false,boardOffset)
  for(let i=0;i<8;i++){
    const a=i*Math.PI/4
    k.water.cyl(x+Math.sin(a)*1.04,2.78,z+Math.cos(a)*1.04,.077,1.78,0x86edff)
  }
}

function terrace(k:Kit,x:number,z:number,accent:number){
  k.cyl(x,0,z,.48,.28,slate)
  k.cyl(x,.28,z,.14,.95,slate)
  k.cyl(x,1.23,z,1.19,.2,white)
  k.cyl(x,1.43,z,.085,2.86,bronze)
  k.cyl(x,3.84,z,2.06,.68,white,.48)
  for(let i=0;i<16;i++){
    const a=i*Math.PI/8,c=i%2?white:accent
    for(const [r,y,w] of [[.67,4.34,.265],[1.17,4.13,.46],[1.78,3.88,.71]]){
      k.box(x+r*Math.sin(a),y,z+r*Math.cos(a),w,.15,.7,c,0,.38,a)
    }
    k.box(x+2.055*Math.sin(a),3.66,z+2.055*Math.cos(a),.815,.31,.145,c,0,0,a)
  }
  k.cyl(x,4.48,z,.48,.16,accent)
  k.gridStud(x,4.64,z,white,false,boardOffset)
  for(const s of sides){
    const u=x+2*s
    k.tile(u,0,z,1,1,slate,.14)
    for(const dx of sides)for(const dz of sides)k.cyl(u+.34*dx,.13,z+.34*dz,.083,.7,slate)
    k.box(u,.75,z,1,.18,1.02,accent)
    k.box(u+.44*s,.91,z,.14,1.01,1.02,accent)
    k.cyl(x+.61*s,1.43,z,.3,.063,white)
    k.cyl(x+.61*s,1.49,z,.18,.31,accent,.225)
    k.cyl(x+.61*s,1.8,z,.175,.012,0x5c311f)
  }
}
export function square(k:Kit,plant:PlantTree,seat:(k:Kit,x:number,z:number,s:number)=>void,
  lamp:(x:number,z:number,type:number)=>void){
  // West to east: lily garden, fountain court, open terrace and rose walk.
  for(let i=0;i<6;i++){
    const w=[4,8,10,10,8,4][i],z=[-4.5,-3,-1,1,3,4.5][i],d=i===0||i===5?1:2
    k.tile(-36,0,z,w,d,rock,.09)
    for(let j=0;j<w/2;j++)k.water.tile(-36-w/2+1+2*j,.09,z,2,d,
      [0x20b6cf,0x1c9fc6,0x36c6d0][(i+j)%3],.27)
    for(const s of sides)k.tile(-36+s*(w/2+.5),0,z,1,d,rock,.52)
  }
  for(const [x,z] of [[-37,-2],[-33,0],[-38,2]])flower(k,x,z,5,.82,.353)
  for(const [x,z] of [[-36.5,3.5],[-35.5,3.5],[-39.5,-.5],[-34.5,-2.5]])
    k.water.gridStud(x,.35,z,0x65e3ff,false,boardOffset)
  plant(-42.5,-4.5,3,1.32,5)
  plant(-30.5,-5.5,2,1.15,3)
  plant(-44.5,4.5,4,.84,2)
  seat(k,-28.5,1.5,-1)
  lamp(-28.5,5.5,2)
  bush(k,-44.5,.5,2)
  for(const x of [-40,-36,-32])flower(k,x,6,4,.95)
  fountain(k,-12.5,.5)
  for(const s of sides){
    seat(k,-12+s*6.5,.5,-s)
    lamp(-12+s*8.5,4.5,5)
    plant(-12+s*7.5,-5.5,2,1.01,s)
    flower(k,-12+s*4.5,6,1)
    bush(k,-12+s*8.5,-.5,4,.87)
  }
  // Open seating and flower borders, with no counter, façade or roof.
  for(const x of [7.5,11.5,15.5])flower(k,x,-6,1,1.16)
  for(const s of sides){
    seat(k,12+s*2.5,-2.5,-s)
    bush(k,12+s*5.5,-4.5,4,.84)
  }
  plant(11.5,-2.5,2,.83,8)
  terrace(k,7.5,2.5,0x1686cb)
  terrace(k,16.5,2.5,0xf5b124)
  for(const s of sides){
    flower(k,12+5*s,-2,0)
    bush(k,12+8.5*s,-.5,3,.94)
    lamp(12+8.5*s,5.5,1)
    plant(12+7.5*s,-5.5,5,1.09,s*3)
  }
  for(let i=0;i<5;i++){
    flower(k,36.5+(i-2)*3,-6.5,2)
    bush(k,36+(i-2)*2,-4.5,1,.76)
  }
  for(const s of sides){
    for(const z of [0,4])flower(k,36+s*4,z,3)
    bush(k,36+2.5*s,5.5,0,.86)
    seat(k,36+7.5*s,1.5,-s)
    lamp(36+7.5*s,5.5,2)
  }
  plant(36.5,.5,6,1.28,1)
  plant(44.5,-3.5,10,1.16,5)
  plant(28.5,-3.5,7,.89,3)
}
