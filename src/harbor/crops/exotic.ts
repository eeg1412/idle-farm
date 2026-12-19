import type { Kit } from '../bricks'
import { bedRoots, flower, fruit, leaf, rod, rootBase, squareBedRoots, treeRoots, type CropBuilder } from './parts'

const pi = Math.PI
const green = 0x438a36, lime = 0x9ec936, jade = 0x19754a, gold = 0xffba22
const bark = [0x9f572b, 0x784227, 0x714831, 0xae7735, 0x7f3925]
const produce: Record<number, number> = {
  10: 0x673326, 42: gold, 43: 0xffda2c, 45: 0x99542b,
  47: 0x762876, 48: 0xfb2360, 55: 0x4b247c, 56: 0xb0d530
}


function tree(k: Kit,n: number,stage: number,detail: boolean,x: number,z: number) {
  const size = stage===2 ? .47 : stage===3 ? .76 : 1
  const type = n-69
  const cinnamon = n===82
  const wood = cinnamon ? (stage===2 || stage===3 ? 0x91613c : 0xac4822) : bark[type]
  const r = (cinnamon ? .23 : [.28,.26,.43,.34,.31][type])*size
  const h = (cinnamon ? 2.4 : [3.62,3.81,2.58,3.53,1.62][type])*size
  k.cyl(x,0,z,r,h,stage===-2 ? 0xf2c48c : wood,r*.67)
  if (detail) {
    for (let j=0;j<4;j++) {
      const a = pi*.5*j+.38
      rod(k,x,h*.24,z,x+r*1.82*Math.cos(a),.08,z+r*1.82*Math.sin(a),r*.54,wood)
    }
    if (stage===4) for (let j=0;j<3;j++)
      k.box(x+.07*(j%2 ? 1 : -1),.3+j*.37,z+r*.88,.11,.31,.058,cinnamon ? 0xe98541 : 0x65321f)
  }
  // Cedar has a continuous spire. Pine holds spaced shelves on exposed limbs.
  if (n===69) {
    const count = detail ? 5 : 4
    for (let j=0;j<count;j++) {
      const t = j/(count-1)
      const radius = (.82-.42*t)*size
      const y = (1+2.93*t)*size
      k.cyl(x,y,z,radius,1.34*size,j%2 ? 0x248254 : 0x126749,.055*size)
      if (detail) for (const s of [-1,1])
        leaf(k,x,y+.35*size,z,s>0 ? .12 : pi+.12,radius*1.35,.34*size,-.43*size,0x1d7742)
    }
  } else if (n===70) {
    for (let i=0;i<3;i++) {
      const s = i%2 ? -1 : 1
      const dx = s*(.69-i*.11)*size
      const y = (2.04+i*.73)*size
      rod(k,x,y-.45*size,z,x+dx,y+.03*size,z,.18*size,wood)
      k.cyl(x+dx,y,z,.48*size,.52*size,i%2 ? jade : 0x396f33,.28*size)
      if (detail) {
        k.box(x+dx*.67,y+.09*size,z,.94*size,.34*size,1.13*size,0x317643)
        for (const t of [-1,1]) leaf(k,x+dx,y+.14*size,z,t*pi/2,.71*size,.24*size,.37*size,green)
        if (stage===4) k.cyl(x+dx,y-.19,z+.32,.08,.24,0x995128,.14)
      }
    }
    k.cyl(x,h-.22*size,z,.66*size,1.29*size,0x278247,.13*size)
  } else if (n===71) {
    k.box(x,h-.27*size,z,1.56*size,1.28*size,1.49*size,0x3e9537)
    k.cyl(x,h+.91*size,z,.71*size,.54*size,0x83b52c,.46*size)
    for (const s of [-1,1]) {
      const y = h+s*.21*size
      rod(k,x,h*.59,z,x+s*.79*size,y,z,.27*size,wood)
      fruit(k,x+s*.7*size,y+.21*size,z,.49*size,s>0 ? 0x67a82b : 0x25893b,1.25)
      if (detail) for (let i=0;i<5;i++) {
        const a = i*pi*.4
        k.cyl(x+.79*size*Math.cos(a),h+(.3+s*.38)*size,z+.47*size*Math.sin(a),.36*size,.55*size,
          i%2 ? green : 0x64a437,.29*size)
      }
    }
  } else if (n===72) {
    // Narrow, high crown and upright side branches.
    for (const s of [-1,1]) {
      rod(k,x,h*.55,z,x+s*.54*size,h,z,.21*size,wood)
      k.box(x+s*.52*size,h-.75*size,z,.7*size,1.34*size,1.04*size,0x517d29)
      if (detail) for (let j=0;j<4;j++)
        leaf(k,x+s*.59*size,h+(.27*j-.71)*size,z,s>0 ? .49 : pi+.49,.52*size,.3*size,.48*size,
          j%2 ? 0x94b932 : 0x3d8c37)
    }
    k.cyl(x,h-.28*size,z,.73*size,1.53*size,0x528e2b,.5*size)
    k.cyl(x,h+1.21*size,z,.51*size,.64*size,0x96bd33,.13*size)
  } else {
    const count = cinnamon ? 3 : 4
    for (let i=0;i<count;i++) {
      const a = 2*pi*i/count+.23
      const dx = Math.cos(a)*(cinnamon ? .43 : .66)*size
      const dz = Math.sin(a)*.31*size
      const y = h+(cinnamon ? .38+.31*i : .56+.28*(i%3))*size
      rod(k,x,h*.62,z,x+dx,y,z,.21*size,wood)
      const tint = cinnamon ? (i%2 ? 0x297542 : 0x54a037) : (i%2 ? 0x77a344 : 0x478344)
      k.box(x+dx,y-.11*size,z+dz,.88*size,(cinnamon ? .93 : .61)*size,.86*size,tint,0,0,-a)
      if (detail) for (let j=0;j<3;j++) {
        const angle = a+j*2*pi/3
        leaf(k,x+dx,y+.36*size,z+dz,angle,.44*size,.32*size,.46*size,cinnamon && j===1 ? 0xd87432 : tint)
      }
    }
    if (!cinnamon) k.cyl(x,h+.61*size,z,.49*size,.77*size,0x94b64c,.34*size)
  }
}

export const exotic: CropBuilder = (k,n,stage,detail,shape) => {
  const timber = n >= 69 && n <= 73
  if (stage === -2 && timber) return
  // Trees and palms grow on orchard grass in the orchard's 2×2 square. The low
  // plants grow on furrowed soil, every other stud like vegetables. Both LODs
  // and all four stages share the roots.
  const trees = timber || n === 82 || n === 43 || n === 45
  const roots = trees ? (shape === 'singleTree' ? [[0,0]] : treeRoots)
    : shape === 'square' ? squareBedRoots : bedRoots
  for (const [x,z] of roots) {
    if (stage === 0 || stage === 1) nursery(k,n,stage,detail,x,z)
    else if (timber || n === 82) tree(k,n,stage,detail,x,z)
    else if (n === 43 || n === 45) palm(k,n,stage,detail,x,z)
    else if (n === 42 || n === 50 || n === 59) rosette(k,n,stage,detail,x,z)
    else if (n === 48) cactus(k,stage,detail,x,z)
    else vine(k,n,stage,detail,x,z)
  }
}

function nursery(k: Kit,n: number,stage: number,detail: boolean,x: number,z: number) {
  const h = stage ? .87 : .29
  const tint = n === 59 ? 0x459581 : n === 50 ? jade : lime
  if (n === 48) {
    k.box(x,0,z,.31,h,.27,jade)
    if (stage) for (const s of [-1,1]) rod(k,x,.44,z,x+s*.31,.79+s*.1,z,.18,green)
  } else if (n === 42 || n === 50 || n === 59) {
    k.cyl(x,0,z,.18,.15,0x749333)
    const count = stage ? 6 : 3
    for (let i=0;i<count;i++) {
      const a = n === 50 ? i*pi+.08*i : 2*pi*i/count
      leaf(k,x,.09,z,a,h*(n === 42 ? .74 : .45),stage ? .17 : .11,h*(.62+.17*(i%3)),i%2 ? tint : green)
    }
  } else if (n === 43 || n === 45) {
    if (n === 45) fruit(k,x,.23,z,.33,0xaa692d,.74)
    else k.cyl(x,0,z,.22,h*.68,0x8eb335,.14)
    const y = n === 45 ? .38 : h*.59
    for (const s of [-1,1]) leaf(k,x,y,z,s>0 ? .2 : pi+.2,.72*h,n === 43 ? .47*h : .19*h,h*(.63+s*.21),s>0 ? green : lime)
  } else if (n === 69 || n === 70) {
    const r = n === 69 ? .31 : .4
    k.cyl(x,0,z,.082,h*.68,bark[n-69])
    k.cyl(x,h*.31,z,r*(stage ? 1 : .46),h*.74,jade,n === 69 ? .035 : .11)
    if (stage && detail) k.cyl(x,.55,z,.225,.43,green,.035)
  } else {
    const climb = n < 60
    k.box(x,0,z,.13,h,.13,climb ? green : 0x996032)
    if (climb && stage) {
      rootBase(k,x,z,0x924f2e)
      k.box(x,.1,z-.09,.11,1.18,.11,0xb67a3e)
    }
    const a = n*.75
    for (let i=0;i<(stage ? 4 : 2);i++)
      leaf(k,x,h*(.94-i*.17),z,a+2.49*i,.24+.22*stage,n===10 ? .14 : .29,.14+.06*stage,i%2 ? green : lime)
  }
}

function palm(k: Kit,n: number,stage: number,detail: boolean,x: number,z: number) {
  const coco = n === 45
  const size = stage === 2 ? .62 : stage === 3 ? .88 : 1
  const h = (coco ? 3.82 : 2.95)*size
  const lean = coco ? (x>0 ? -.32 : .32)*size : 0
  const cx = x+lean
  if (coco) {
    rod(k,x,0,z,cx,h,z,.35*size,0x9e6038)
    if (detail) for (let i=0;i<7;i++)
      k.cyl(x+lean*i/7,h*i/7,z,(.34-i*.012)*size,.13,0xc98750)
  } else {
    k.cyl(x,0,z,.37*size,h,0x8ba236,.22*size)
    if (detail) for (const s of [-1,1]) {
      rod(k,x+s*.19,.07,z,x+s*.08,h*.7,z+.15,.21,0xc0c93f)
      leaf(k,x,h*.96,z,s>0 ? .19 : pi+.19,.35,.28,.85,0x92cd2b)
    }
  }
  const count = detail ? (coco ? 8 : 6) : 5
  for (let i=0;i<count;i++) {
    const a = i*2*pi/count+.17
    const len = (.68+.41*Math.abs(Math.cos(a)))*size
    const lift = (.2+.25*(i%3))*size
    const color = i%2 ? (coco ? jade : green) : (coco ? green : 0x72b72b)
    const width = coco ? .21*size : detail ? .51*size : .3*len
    if (!detail) {
      leaf(k,cx,h,z,a,len,width,lift,color)
      continue
    }
    const mid = len*.61
    leaf(k,cx,h,z,a,mid,width,lift,color)
    leaf(k,cx+mid*Math.cos(a),h+lift,z+mid*Math.sin(a),a,len-mid,.155*size,-.45*size,color)
  }
  if (stage === -2) return
  const color = stage === 4 ? produce[n] : 0x88b727
  const y = h-.24*size
  if (stage === 2) {
    if (coco) k.cyl(cx,y,z+.25,.14,.31,0xffdf80,.035)
    else k.cyl(cx,y-.38,z+.26,.075,.51,0xb7325d,.24)
  } else if (coco) {
    const r = stage === 3 ? .23 : .31
    for (const s of [-1,1]) {
      if (detail) fruit(k,cx+s*.29,y,z+.22,r,color,1.18)
      else k.cyl(cx+s*.29,y-r,z+.22,r,2*r,color)
    }
    if (detail) fruit(k,cx,y-.21,z-.32,r,0xb58432,1.12)
  } else {
    const rows = stage === 3 ? 2 : 3
    if (detail) {
      rod(k,cx,h,z,cx,y,z+.32,.14,green)
      rod(k,cx,y,z+.32,cx,y-.84,z+.38,.14,green)
    }
    for (let i=0;i<rows;i++) {
      const r = .35-i*.044
      if (detail) {
        for (let j=0;j<4;j++) {
          const a = (j-1.5)*.85
          const bx = cx+Math.sin(a)*r, bz = z+.3+Math.cos(a)*r
          rod(k,cx,y-i*.28,z+.32,bx,y-i*.28+.19,bz,.17,color)
          if (!i) k.cyl(bx,y+.14,bz,.08,.11,color,.05)
        }
      } else k.cyl(cx,y-i*.28-.16,z+.33,r*.71,.29,color,r)
    }
    if (detail) k.cyl(cx,y-.99,z+.38,.04,.25,0x94254c,.13)
  }
}

function cactus(k: Kit,stage: number,detail: boolean,x: number,z: number) {
  const h = stage === 2 ? 1.38 : stage === 3 ? 2.09 : 2.36
  k.box(x,0,z,.44,h,.35,0x28804b)
  if (detail) {
    k.box(x,.06,z+.18,.15,h,.12,0x67ac32)
    k.cyl(x,h-.21,z,.35,.26,jade)
  }
  const count = detail ? 5 : 3
  for (let i=0;i<count;i++) {
    const a = i*2*pi/count+(detail ? .34 : pi/2)
    const l = .54+.21*Math.abs(Math.cos(a))
    const dx = l*Math.cos(a), dz = l*Math.sin(a)
    const y = h+.24+.17*(i%2)
    const color = i%2 ? 0x56a831 : 0x339649
    rod(k,x,h-.12,z,x+dx*.82,y,z+dz*.82,.31,color)
    const end = y-(stage===2 ? .36 : .85)
    rod(k,x+dx*.82,y+.03,z+dz*.82,x+dx,end,z+dz,.29,color)
    if (stage===-2 || (!detail && i>0) || (detail && i%2)) continue
    if (stage===2) {
      if (detail) flower(k,x+dx,y+.15,z+dz,.26,0xfff7d7,gold,7)
      else k.cyl(x+dx,y+.07,z+dz,.21,.19,0xfff7d7)
    } else {
      const r = stage===4 ? .245 : .18
      const tint = stage===4 ? produce[48] : 0xa5cc39
      const px = x+dx, py = end-r, pz = z+dz
      fruit(k,px,py,pz,r,tint,1.33)
      if (detail) for (let j=0;j<4;j++) {
        const b = j*pi/2
        leaf(k,px+.13*Math.cos(b),py-.09,pz+.13*Math.sin(b),b,.1,.09,.26,lime)
      }
    }
  }
}

function vine(k: Kit,n: number,stage: number,detail: boolean,x: number,z: number) {
  const grape = n===55, passion = n===47, hops = n===56
  const h = hops ? 3.65 : grape ? 1.89 : passion ? 2.37 : 2.95
  const height = h*(stage===2 ? .71 : stage===3 ? .91 : 1)
  const wood = 0x986038
  rootBase(k,x,z,0x924f2e)
  k.box(x,.1,z-.09,.17,h-.1,.17,wood)
  if (grape || passion) {
    k.box(x,height-.08,z,2,.14,.16,grape ? 0x774025 : jade)
    if (detail) {
      for (const s of [-1,1]) {
        rod(k,x,.48*height,z,x+s*.72,height,z,.16,grape ? 0x8d4a28 : green)
        if (passion) rod(k,x,.1,z,x+s*.92,height,z,.12,wood)
      }
      k.box(x,.1,z+.09,.19,height-.1,.17,grape ? 0x774025 : jade)
    }
    for (const s of [-1,1]) {
      k.box(x+s*.48,height-.02,z,.95,passion ? .28 : .39,.68,passion ? jade : green)
      if (detail) for (let i=0;i<4;i++) {
        const bx = x+s*(.12+.23*i)
        leaf(k,bx,height+.14,z,i%2 ? 1.19 : 4.43,.6,.41,i%2 ? -.19 : .29,i%2 ? 0x80b632 : 0x429342)
      }
    }
  } else {
    // Vanilla winds up a cane. Hops climb a taller, widening pair of strings.
    if (hops) for (const s of [-1,1]) rod(k,x,.05,z,x+s*.63,height,z,.085,0x709336)
    const count = detail ? 7 : 4
    for (let i=0;i<count;i++) {
      const t = (i+1)/count, y = t*height
      const s = i%2 ? -1 : 1
      const dx = hops ? .63*t : .17
      if (detail) rod(k,i ? x-s*dx : x,i*height/count,z,x+s*dx,y,z+.08,.13,jade)
      leaf(k,x+(hops ? s*dx : 0),y,z,s>0 ? .46 : pi-.46,hops ? .54 : .81,
        detail ? .38 : hops ? .15 : .24,.14,i%2 ? green : 0x6eb635)
    }
  }
  const tint = stage===4 ? produce[n] : 0x9cc945
  const groups = detail && hops && stage!==2 ? 4 : 2
  for (let i=0;i<groups;i++) {
    const side = i%2 ? -1 : 1
    const t = grape || passion ? 1 : 1-i*.21
    const px = x+side*(grape || passion ? .53 : hops ? .63*t : .25)
    const y = height*t
    const pz = z+.28
    if (!detail && (hops || n===10)) rod(k,x+(hops ? side*.63*t : 0),y,z,px,y-.06,pz,.12,green)
    if (stage===2) {
      if (detail) flower(k,px,y+.04,pz,.29,passion ? 0xdcb4ff : 0xfff7c4,passion ? 0x612396 : gold)
      else k.cyl(px,y+.03,pz,.2,.16,passion ? 0xdcb4ff : 0xfff7c4)
      continue
    }
    if (detail) rod(k,px,y,z,px,y-.22,pz,.09,green)
    if (stage===-2) continue
    const r = stage===4 ? .31 : .22
    if (grape) {
      if (detail) {
        for (let row=0;row<3;row++) for (let j=0;j<3-row;j++)
          k.cyl(px+(j-1+row*.5)*r*.83,y-.42-row*r*.76,pz+.055*row,r*.49,r*.91,tint)
      } else k.cyl(px,y-2*r,pz,.085,2*r,tint,r*1.2)
    } else if (passion) {
      fruit(k,px,y-(detail ? .14 : 0)-r,pz,r,tint,1.13)
      if (detail) k.cyl(px,y-.17,pz,.12,.12,lime)
    } else if (hops) {
      k.cyl(px,y-(detail ? .14 : .06)-r*1.8,pz,.055,r*1.8,tint,r*.79)
      if (detail) {
        k.cyl(px,y-.14-r,pz,.1,r*.5,0x7ca429,r*.77)
        k.cyl(px,y-.21,pz,r*.8,.13,tint,.08)
      }
    } else {
      for (let j=0;j<(detail ? 3 : 1);j++) {
        const l = (stage===4 ? .95 : .56)-j*.08
        const bx = px+side*(.09+j*.15)
        rod(k,px,y-.04,pz,bx,y-l,pz+.09,detail ? .105 : .17,tint)
        if (detail) rod(k,bx,y-l,pz+.09,bx-side*.09,y-l-.14,pz+.09,.086,tint)
      }
    }
  }
}

function rosette(k: Kit,n: number,stage: number,detail: boolean,x: number,z: number) {
  const pineapple = n === 42, pandan = n === 50
  const size = stage === 2 ? .58 : stage === 3 ? .81 : 1
  const color = pineapple ? 0x397d31 : pandan ? jade : 0x328978
  k.cyl(x,0,z,.29*size,.38*size,color,.2*size)
  // Pandan grows in adjacent fans. Sisal keeps a single rigid inner spear.
  if (pandan) {
    for (const s of [-1,1]) {
      const bx = x+s*.19*size
      const count = stage === -2 ? 2 : detail ? 7 : 4
      for (let i=0;i<count;i++) {
        const a = (s>0 ? 0 : pi)+(i%3-1)*.86
        const l = (.23+.09*i)*size, rise = (1.89-.16*i)*size
        const tint = [0x68bd37,0x278d44,jade][i%3]
        leaf(k,bx,.13,z,a,l,.23*size,rise,tint)
        if (detail && i>=2) leaf(k,bx+l*Math.cos(a),.13+rise,z+l*Math.sin(a),a,.21,.18,-.35*size,tint)
      }
    }
    return
  }
  const count = detail ? 10 : pineapple ? 5 : 4
  for (let i=0;i<count;i++) {
    const a = 2*pi*i/count+.27
    const l = (pineapple ? .73 : .45)*size
    const rise = (pineapple ? .59+i%2*.3 : 1.45+i%3*.26)*size
    leaf(k,x,.18,z,a,l,.25*size,rise,i%2 ? color : pineapple ? 0x7caf26 : 0x64b491)
    if (detail && !pineapple) leaf(k,x+l*Math.cos(a),.18+rise,z+l*Math.sin(a),a,.068,.1,.21,0xc7dd79)
  }
  if (!pineapple) {
    if (stage !== -2) for (let i=0;i<(detail ? 8 : 4);i++) {
      const a = 2*pi*i/(detail ? 8 : 4)+.47
      leaf(k,x,.12,z,a,(.74+.32*Math.abs(Math.cos(a)))*size,.3*size,.79*size,0x20695c)
    }
    return
  }
  const y = 1.13*size
  k.cyl(x,.17,z,.11,y-.17,green)
  if (stage === -2) return
  if (stage === 2) {
    if (detail) flower(k,x,y+.07,z,.32,0xe56696,0xc94776,7)
    else k.cyl(x,y,z,.23,.2,0xe56696)
    return
  }
  const tint = stage === 4 ? gold : 0x95b32c
  const r = .41*size
  k.cyl(x,y,z,r,.95*size,tint)
  if (detail) {
    for (let i=0;i<3;i++) for (let j=0;j<5;j++) {
      const a = (j+.5*(i%2))*2*pi/5
      k.box(x+r*Math.cos(a),y+(.08+i*.29)*size,z+r*Math.sin(a),.1,.18,.18,stage===4 ? 0xec8122 : green,0,pi/4,-a)
    }
    for (let i=0;i<6;i++) leaf(k,x,y+.93*size,z,i*pi/3,.3,.14,.38+i%2*.21,i%2 ? lime : green)
  } else k.cyl(x,y+.94*size,z,.11,.5,green,.29)
}
