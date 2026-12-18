import type { Kit } from '../bricks'
import { flower, furrows, lastRootX, leaf, rod, type CropBuilder } from './parts'

type Plant = (k: Kit, x: number, z: number, h: number, a: number, stage: number, detail: boolean) => void
const { cos, sin, PI } = Math
const green = 0x428839, lime = 0x91bd38, straw = 0xe8bb58

// Single mould for a strap leaf or petal, including the distant silhouettes.
function blade(k: Kit, x: number, y: number, z: number, a: number, length: number, width: number, rise: number, color: number) {
  k.box(x+cos(a)*length/2,y+rise/2-.055,z+sin(a)*length/2,
    Math.hypot(length,rise),.11,width,color,Math.atan2(rise,length),0,-a)
}

function disc(k: Kit, x: number, y: number, z: number, r: number, color: number, heart: number) {
  for (const a of [.22,.22+PI/2]) k.box(x,y-.055,z,2*r,.12,r,color,0,0,a)
  k.cyl(x,y+.035,z,.46*r,.16,heart)
}

const cotton: Plant = (k,x,z,h,a,s,d) => {
  k.box(x,0,z,.16,h,.16,0x84602b)
  for (const side of [-1,1]) {
    const t = a+(side>0 ? 0 : PI)
    if (d) {
      rod(k,x,h*.42,z,x+.48*cos(t),h-.32,z+.48*sin(t),.12,0x84602b)
      leaf(k,x,h*.43,z,t+.74,.69,.45,.32,green)
      leaf(k,x,h*.67,z,t-.67,.55,.41,.24,0x6da32a)
    } else blade(k,x,h*.48,z,t,.66,.55,.43,green)
  }
  if (s!==3 && s!==4) return
  for (const side of d ? [-1,0,1] : [0]) {
    const u=x+side*.48*cos(a), v=z+side*.48*sin(a), y=h-(side ? .32 : 0)
    k.cyl(u,y-.09,v,.14,.2,s===3 ? lime : 0xad642c,.25)
    if (s===3) k.cyl(u,y+.08,v,.23,.32,0xf5e393,.1)
    else {
      for (const i of [-1,1]) k.box(u+i*.125,y+.06,v,.32,.35,.42,0xfff9e4,0,0,i*.22)
      if (d) k.box(u,y+.24,v+.04,.36,.28,.38,0xffffff,.15)
    }
  }
}

const ramie: Plant = (k,x,z,h,a,s,d) => {
  k.cyl(x,0,z,.13,h,s===4 ? 0xbd9f59 : 0x8fb948,.085)
  for (let j=0;j<(d ? 6 : 3);j++) {
    const t=a+j*2.62, y=h*(.29+j*(d ? .112 : .23))
    if (d) {
      leaf(k,x,y,z,t,.67,.51,.36,j%2 ? 0x49994e : 0x1d7742)
      blade(k,x,y-.06,z,t,.61,.55,.31,0xb6d79c)
    } else blade(k,x,y,z,t,.69,.54,.36,0x408d47)
  }
  if (s<3) return
  for (const side of [-1,1]) {
    const y=h-(side>0 ? .07 : .29)
    if (d) rod(k,x,y,z,x+.37*side,y-.25,z,.08,0x9ab853)
    k.cyl(x+(d ? .33 : .14)*side,y-.46,z,.08,.34,s===3 ? 0xc3d263 : 0xffedbb,.15)
  }
}

const calendula: Plant = (k,x,z,h,a,s,d) => {
  k.cyl(x,0,z,.1,h,green)
  for (let j=0;j<(d ? 6 : 2);j++) {
    const t=a+j*(d ? PI/3 : PI)
    blade(k,x,.1,z,t,.65,.32,.42+(j%2)*.22,j%2 ? lime : 0x62a436)
    if (d) k.cyl(x+.55*cos(t),.45+(j%2)*.22,z+.55*sin(t),.16,.13,j%2 ? lime : 0x62a436)
  }
  if (s===3) {
    k.cyl(x,h-.07,z,.13,.26,green,.25)
    k.cyl(x,h+.16,z,.21,.16,0xffac10,.14)
  } else if (s===4) {
    if (!d) return disc(k,x,h,z,.61,0xff9312,0xbd4712)
    flower(k,x,h,z,.63,0xff8910,0xffc317,10)
    k.cyl(x,h+.19,z,.18,.1,0xb4420c)
  }
}

const mugwort: Plant = (k,x,z,h,a,s,d) => {
  k.box(x,0,z,.14,h,.14,0x89594b)
  for (let j=0;j<(d ? 6 : 3);j++) {
    const t=a+j*2.55, y=h*(.11+j*(d ? .12 : .24)), c=j%2 ? 0x9cc49d : 0x498568
    blade(k,x,y,z,t,.59,d ? .17 : .38,.48,c)
    if (d) for (const fork of [-1,1])
      blade(k,x+.24*cos(t),y+.19,z+.24*sin(t),t+fork*.86,.33,.17,.29,c)
  }
  if (s>=3) for (const i of d ? [-2,-1,0,1,2] : [-1,1]) {
    const t=a+i*2.45
    blade(k,x,h-.28,z,t,.14*Math.abs(i),.16,(s===3 ? .32 : .59)-.09*Math.abs(i),s===3 ? 0x9ab762 : 0xcfa95d)
  }
}

const flax: Plant = (k,x,z,h,a,s,d) => {
  const c=s===4 ? 0xb8ad41 : 0x6bb04a
  for (const i of d ? [-1,0,1] : [0]) {
    const u=x+.46*i*cos(a), v=z+.46*i*sin(a), y=h-.36*Math.abs(i)
    rod(k,x,0,z,u,y,v,.105,c)
    if (s===3 || (s===4 && !i)) {
      if (d) flower(k,u,y,v,.34,0x4794ff,0xffeda4)
      else disc(k,u,y,v,.39,0x4794ff,0xffeda4)
    } else if (s===4) {
      k.cyl(u,y-.08,v,.17,.27,0xcd8d2e,.1)
      k.cyl(u,y+.18,v,.07,.08,0x894822)
    }
  }
  for (const i of d ? [0,1,2,3] : s===4 ? [0] : [0,1])
    blade(k,x,h*(.25+.14*i),z,a+PI*i+.55,.32,.14,.46,c)
  if (!d && s===4) k.cyl(x,h-.47,z,.18,.25,straw,.11)
}

const jute: Plant = (k,x,z,h,a,s,d) => {
  k.cyl(x,0,z,.15,h,s===4 ? 0xd39a35 : 0x93ae35,.095)
  for (let j=0;j<(d ? 8 : 3);j++) {
    const t=a+j*2.8
    leaf(k,x,h*(.37+j*(d ? .081 : .23)),z,t,.66,d ? .28 : .22,.32,j%2 ? 0x83c32e : green)
  }
  if (s===3) {
    if (d) flower(k,x,h,z,.28,0xffd11c,0xbf680c,4)
    else k.cyl(x,h-.06,z,.24,.22,0xffce13)
  } else if (s===4) for (const i of [-1,1]) {
    k.cyl(x+i*.14,h-.33,z,.125,.67,i===1 ? 0xa9be23 : 0xcf9026,.05,-i*.32)
  }
}

const madder: Plant = (k,x,z,h,a,s,d) => {
  if (s>=3) for (const i of d ? [-1,0,1] : [0])
    rod(k,x,.1,z,x+i*.39,.06,z+.42,s===3 ? .14 : .24,s===3 ? 0xb56938 : 0xd8441b)
  rod(k,x,0,z,x-.34,h*.5,z,.13,0x70842e)
  rod(k,x-.34,h*.5,z,x+.21,h,z,.13,green)
  for (const j of d ? [0,1] : [0]) {
    const u=x+(j ? .21 : -.34), y=j ? h : h*.5
    for (let i=0;i<(d ? 5 : 2);i++)
      blade(k,u,y,z,a+i*(d ? PI*.4 : PI),.5,.23,.2,0x4c9c3d)
  }
  if (s===3 && d) flower(k,x+.21,h+.03,z,.23,0xfffaca,straw,4)
  else if (s>=3) for (const j of d ? [-1,0,1] : [0])
    k.cyl(x+.21+j*.16,h-.05,z+.08,.14,.21,s===3 ? 0xfffaca : 0x472043)
}

// Keep the lower leaves and both branches when the tips are picked.
const indigo: Plant = (k,x,z,h,a,s,d) => {
  k.box(x,0,z,.16,h,.16,0x645d2a)
  for (const i of [-1,1]) {
    const t=a+(i>0 ? 0 : PI), y=h*(i>0 ? .32 : .49)
    rod(k,x,y,z,x+.63*cos(t),y+.65,z+.63*sin(t),.12,0x338366)
    if (s===-2 && i<0) continue
    if (!d) blade(k,x,y,z,t,.7,.59,.73,0x21876c)
    else for (const f of [.28,.58,.88]) for (const side of [-1,1]) {
      const span=s===4 || s===-2 ? .37 : .24
      blade(k,x+.63*f*cos(t),y+.65*f,z+.63*f*sin(t),t+side*1.16,span,.22,.13,side===1 ? 0x116451 : 0x21997b)
    }
  }
  if (s>=3) for (let j=0;j<(d ? 5 : 1);j++)
    k.cyl(x+j*.06,h-.12+j*.12,z,.17-j*.018,.19,s===3 ? 0xef96a4 : 0xde4278)
}

const chamomile: Plant = (k,x,z,h,a,s,d) => {
  k.box(x,0,z,.11,h,.11,0x83b734)
  for (const i of [-1,1]) {
    const t=a+(i>0 ? PI : 0), y=h*(i>0 ? .25 : .42)
    blade(k,x,y,z,t,.57,d ? .12 : .28,.29,0x73b938)
    if (d) for (const side of [-1,1])
      blade(k,x+.29*cos(t),y+.15,z+.29*sin(t),t+side*.98,.25,.095,.19,lime)
  }
  for (const i of d ? [0,1] : [0]) {
    const u=x+i*.47*cos(a), v=z+i*.47*sin(a), y=h-i*.34
    if (i) rod(k,x,h*.38,z,u,y,v,.1,green)
    if (s===3) k.cyl(u,y-.04,v,.14,.21,0xfff8c9,.11)
    if (s!==4) continue
    if (!d) return disc(k,u,y,v,.46,0xfffdf6,0xffbc08)
    flower(k,u,y,v,.39,0xfffdf6,0xffbc08,6)
    k.cyl(u,y+.09,v,.14,.1,0xffce1c,.1)
  }
}

const mint: Plant = (k,x,z,h,a,s,d) => {
  k.box(x,0,z,.18,h,.18,0x764957)
  const mature=s===4 || s===-2
  const pairs=(d ? 4 : 2)/(s===-2 ? 2 : 1)
  for (let j=0;j<pairs;j++) for (const side of [0,PI]) {
    const t=a+j*PI/2+side, y=h*(.19+j*(d ? .2 : .47))
    const c=j%2 ? 0x54c446 : 0x14934a
    if (d) leaf(k,x,y,z,t,mature ? .67 : .49,.45,.26,c)
    else blade(k,x,y,z,t,mature ? .68 : .47,.46,.29,c)
  }
  if (s>=3) for (let j=0;j<(d ? 3 : 1);j++)
    k.cyl(x,h-.09+.14*j,z,.22-j*.04,.17,s===3 ? 0xd2adf7 : 0xad70e1)
}

const coneflower: Plant = (k,x,z,h,a,s,d) => {
  k.cyl(x,0,z,.115,h,green,.085)
  for (let i=0;i<(d ? 5 : 2);i++)
    blade(k,x,h*(.1+i*.12),z,a+i*2.86,.63,.27,.61,i%2 ? 0x679735 : 0x438336)
  if (s===3) k.cyl(x,h-.06,z,.24,.35,0xae5674,.15)
  if (s!==4) return
  const count=d ? 10 : 2
  for (let i=0;i<count;i++) {
    const t=a+i*2*PI/count
    blade(k,x,h,z,t,.63,d ? .25 : .54,-.36,i%2 ? 0xf268a8 : 0xd94290)
  }
  k.cyl(x,h-.12,z,.29,.45,0xc4440b,.12)
  if (d) {
    k.cyl(x,h+.25,z,.16,.12,0xff9416,.1)
    for (let i=0;i<6;i++) k.cyl(x+.19*cos(i*PI/3),h+.06,z+.19*sin(i*PI/3),.06,.13,0xff8113)
  }
}

const lavender: Plant = (k,x,z,h,a,s,d) => {
  for (const i of [-1,0,1]) {
    const u=x+.47*i*cos(a), v=z+.47*i*sin(a), y=h-.33*Math.abs(i)
    rod(k,x,0,z,u,y,v,d ? .11 : .17,0x639269)
    if (d || (i===0 && s===2)) for (const side of [0,PI])
      blade(k,x,.12,z,a+i*.9+side,.52,.16,.76,0x83aa87)
    if (s!==3 && s!==4) continue
    const c=s===3 ? 0x8073b5 : 0x7232cd
    if (!d) k.cyl(u,y-.06,v,.23,s===3 ? .34 : .81,c,.12)
    else for (let j=0;j<(s===3 ? 2 : 5);j++)
      k.cyl(u,y-.06+j*.17,v,.215-j*.02,.19,j%2 ? 0xaf77fa : c,.13)
  }
}

// Mature height, plant model, seed coat. Root positions and yaw stay fixed
// through growth and regrowth at both viewing distances.
const species: Record<number, [number, Plant, number]> = {
  51:[2.21,cotton,0xf2e9d1], 52:[3.09,ramie,0x9c6d42], 53:[1.36,calendula,0xd1963a],
  54:[2.02,mugwort,0x9a765e], 57:[2.64,flax,0xae5024], 58:[3.82,jute,0x733926],
  60:[1.57,madder,0xbd4222], 61:[2.14,indigo,0x534038], 62:[1.72,chamomile,0xe2bb75],
  63:[1.62,mint,0x815147], 64:[2.38,coneflower,0xe5be81], 65:[1.81,lavender,0x68515b]
}

export const flowers: CropBuilder = (k,n,stage,detail,shape) => {
  const [height,plant,seed]=species[n]
  const whole=n===52 || n===54 || n===57 || n===58 || n===60
  if (stage===-2 && whole) return
  for (const row of [-1,0,1]) for (const col of [-1,0,1]) {
    const x=col*2, z=furrows[row+1], a=.53*row+.32*col+n*.73
    if (x > lastRootX(z,shape)) continue
    const h=height*(.95+.05*cos(3*a))
    if (stage===0) {
      k.cyl(x,0,z,n===51 ? .21 : .15,.16,seed,.09)
      if (detail && n!==51) k.box(x+.16*cos(a),.03,z+.16*sin(a),.22,.13,.11,seed,0,0,-a)
    } else if (stage===1) {
      const y=.13+.085*h
      k.box(x,0,z,.12,y,.12,green)
      for (const t of [a,a+PI]) blade(k,x,y,z,t,.41,whole ? .16 : .27,.24,lime)
      if (detail && (n===54 || n===65 || n===57)) blade(k,x,y,z,a+PI/2,.15,.13,.51,green)
    } else plant(k,x,z,stage===2 ? h*.68 : h,a,stage,detail)
  }
}
