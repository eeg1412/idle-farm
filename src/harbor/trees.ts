import type { Kit } from './bricks'

type Point = [number, number, number]
export type LeafAnchor = (x: number, y: number, z: number) => void
const tau = 2 * Math.PI
const base: Point = [0, 0, 0]
const at = (y: number): Point => [0, y, 0]
const step = ([x, y, z]: Point, angle: number, r: number, dy = 0): Point =>
  [x + Math.sin(angle) * r, y + dy, z + Math.cos(angle) * r]
const chestnut = 0x834125, shadow = 0x582c22, russet = 0xa7552d
const bark = [chestnut, 0x743820, 0x914828]
const leaves = [
  [0x127348, 0x24954c, 0x55ad40, 0x9fc544], // oak
  [0x08594a, 0x087454, 0x12815c, 0x279663],
  [0xf978a8, 0xffa5c8, 0xffc2d7, 0xffedf0],
  [0x198254, 0x7ead29, 0x96bf27, 0xb6d633],
  [0x119254, 0x39b863, 0x91c92f, 0xc0d937],
  [0x087a4c, 0x0a9655, 0x28b65b, 0x69c843],
  [0x065941, 0x0d704a, 0x1d8554, 0x329c52],
  [0xb6291a, 0xe34117, 0xf77912, 0xffb615],
  [0x107546, 0x13934a, 0x36ac54, 0x93c239],
  bark,
  [0x0b623d, 0x11804c, 0x3b9542, 0x84ad39]
]

// All positions are local to the foot of a tree. Tubes point along local Y,
// plates along local Z. Calculate their pivots before applying the tree scale.
class Plant {
  angle: number
  greens: number[]
  private kit: Kit
  private x: number
  private z: number
  public type: number
  private s: number
  constructor(kit: Kit, x: number, z: number,
              type: number, s: number, seed: number) {
    this.kit = kit
    this.x = x
    this.z = z
    this.type = type
    this.s = s
    this.angle = seed * 2.39996323
    this.greens = leaves[type] ?? leaves[0]
  }

  disc([x,y,z]: Point, radius: number, h: number, c: number, taper = 1) {
    const s = this.s
    this.kit.cyl(this.x + s*x, s*(y-h/2), this.z + s*z, s*radius, s*h, c, s*radius*taper)
  }

  tube(a: Point, b: Point, radius: number, c: number, taper = 1) {
    const dx = b[0]-a[0], dy = b[1]-a[1], dz = b[2]-a[2]
    const length = Math.hypot(dx,dy,dz), s = this.s
    this.kit.cyl(this.x+s*(a[0]+dx/2), s*(a[1]+dy/2-length/2), this.z+s*(a[2]+dz/2),
      s*radius, s*length, c, s*radius*taper, -Math.atan2(dx,Math.hypot(dy,dz)), Math.atan2(dz,dy))
  }

  bar(a: Point, b: Point, width: number, thick: number, c: number, rounded = false) {
    const dx = b[0]-a[0], dy = b[1]-a[1], dz = b[2]-a[2], s = this.s
    this.kit[rounded ? 'box' : 'flat'](this.x+s*(a[0]+dx/2), s*(a[1]+dy/2-thick/2),
      this.z+s*(a[2]+dz/2), s*width, s*thick, s*Math.hypot(dx,dy,dz), c,
      0, -Math.atan2(dy,Math.hypot(dx,dz)), Math.atan2(dx,dz))
  }

  roots(count: number, spread: number, floor = 0) {
    for (let i=0; i<count; i++) {
      const a = this.angle + tau*i/count
      const knee = step(at(floor+.36),a,.55*spread)
      const tip = step(at(floor+.1),a+.14,spread*(1-.12*(i%2)))
      this.bar(step(at(floor+1.12*spread),a,.18*spread),knee,.34,.33,bark[i%3],true)
      this.bar(knee,tip,.28,.21,bark[i%3],true)
    }
  }

  // One moulded spray with a mounting boss, radiating fingers, round ends
  // and exposed studs. The fan opens away from its branch.
  spray(p: Point, a: number, scale: number, tint: number, drop = .19, count = 5, anchor?: LeafAnchor) {
    const c = this.greens[tint], m = scale
    this.disc(p,.38*m,.22*m,c)
    this.disc(step(p,0,0,.18*m),.18*m,.15*m,c)
    for (let i=0; i<count; i++) {
      const u = a + (i-(count-1)/2)*(.97 + (5-count)*.12)
      const r = m*(i%2 ? .72 : .84)
      const tip = step(p,u,r,-drop*r)
      // Take the underside of the first leaf blade, not the centre stud.
      if (i === 0 && anchor) {
        const [x,y,z] = step(p,u,r*.85,-drop*r*.85-.13*m)
        anchor(this.x+this.s*x,this.s*y,this.z+this.s*z)
      }
      const color = this.type===2 && i%2 ? 0xffd3df : c
      this.bar(step(p,u,.15*m),tip,.425*m,.155*m,color)
      this.disc(tip,.215*m,.16*m,color)
      this.disc(step(tip,u,0,.136*m),.143*m,.125*m,color)
    }
  }

  blossom(p: Point, a: number, white: boolean) {
    const c = white ? 0xfff6ed : 0xff579a
    for(let i=0; i<4; i++) this.disc(step(p,a+i*tau/4,.136,.17),.13,.115,c)
    this.disc(step(p,a,0,.26),.095,.115,white ? 0xffcb47 : 0xff93b0)
  }

  // A jointed stalk, with hinged leaflets on the outer side of each joint.
  trailer(start: Point, a: number, length: number, c: number, leafy: boolean) {
    let p = start
    for (let i=0; i<4; i++) {
      const u = a + (i%2 ? .92 : -.92)
      const q = step(p,u,i===0 ? .21 : .105,-length/4)
      this.tube(p,q,.061,c)
      if (leafy) this.bar(step(p,u,0,-.04),step(q,u,.17,-.13),.19,.105,c,true)
      p = q
    }
  }
}

function broadleaf(t: Plant) {
  const {type,angle,greens} = t
  const cherry = type===2, willow = type===3, maple = type===7, banyan = type===10
  const tilt = 1.48 + .34*Math.sin(angle)
  const bend = cherry ? .48 : willow ? -.23 : .07
  const waist = step(at(1.54),tilt,bend), fork = step(at(2.76),tilt,-bend*.48)
  const mid = step(at(4.1),tilt,-bend*.75), upper = step(at(5.32),tilt,bend*.28)
  const peak = step(at(6.15),tilt,bend*.42)
  t.roots(banyan ? 7 : 5,banyan ? 1.32 : 1.14)
  t.tube(base,waist,banyan ? .7 : .55,chestnut,.72)
  t.tube(waist,fork,.41,bark[1])
  t.tube(fork,mid,.395,chestnut,.72)
  t.tube(mid,upper,.3,bark[1],.72)
  t.tube(upper,peak,.218,chestnut,.72)
  for(let i=0; i<4; i++) {
    const a = angle+i*tau/4
    t.bar(step(waist,a,.35,-.1),step(fork,a,.36,.07),.23,.19,bark[i%3],true)
  }

  for(let layer=0; layer<3; layer++) {
    const count = [5,4,3][layer], joint = [fork,mid,upper][layer]
    for(let i=0; i<count; i++) {
      const a = angle + tau*i/count + layer*.81
      const reach = [1.39,1.12,.76][layer]
      const elbow = step(joint,a-.13,reach*.62,.43)
      const end = step(joint,a,reach,.85-.13*layer+.14*Math.sin(3*a))
      const width = [.23,.17,.13][layer]
      t.tube(step(joint,a,0,-.29),elbow,width,bark[i%3],.72)
      t.tube(elbow,end,width*.75,bark[i%3],.72)
      const tint = (i+2*layer)%4
      const m = [1.11,1.04,.92][layer]
      t.spray(end,a,m,cherry ? 1+i%2 : willow ? 1+tint%3 : tint,willow ? .38 : .21)
      if (cherry) {
        t.blossom(step(end,a,.84*m,-.21*.84*m),a,i%3===1)
        t.blossom(step(end,a-.97,.72*m,-.21*.72*m),a,i%3===0)
      } else if (willow && layer<2) {
        for (const side of [-1,1]) {
          const u = a+side*.97
          t.trailer(step(end,u,.72*m,-.38*.72*m),u,1.45+.53*layer+.42*Math.sin(a+side),
            greens[1+(i+(side>0?1:0))%3],true)
        }
        if(!layer) t.trailer(step(end,a,.83,-.31),a,2.36,greens[0],false)
      } else if (banyan && !layer) {
        const knot = step(end,a+.16,-.15,-1.67)
        const toe = step(at(.06),a-.1,1.19)
        t.tube(end,knot,.07,chestnut)
        t.tube(knot,toe,.078,bark[1])
        t.trailer(step(end,a,.88,-.18),a,1.37,greens[1],false)
      } else if (maple || (i+layer)%3===0) {
        const u = a+.97, seat = step(end,u,.72*m,-.21*.72*m+.18)
        for(const d of [-.66,.66]) t.bar(seat,step(seat,u+d,.38,.09),.205,.105,greens[3],true)
      }
    }
  }
  t.spray(peak,angle+.28,.87,cherry ? 2 : 1,.12,6)
  if (cherry) t.blossom(step(peak,0,0,.1),angle,false)
  else for(let i=0;i<3;i++) {
    const a = angle + tau*i/3, p = step(peak,a,0,.19)
    t.bar(p,step(p,a,.38,.13),.23,.11,greens[2],true)
  }
}

function pine(t: Plant) {
  t.roots(4,.77)
  t.disc(at(.69),.4,1.38,russet,.72)
  t.disc(at(3.69),.3,4.85,chestnut,.72)
  for(let j=0;j<6;j++) {
    const y=2.12+.72*j, r=2.26-.31*j, n=8-Math.floor(j/2)
    const c = t.greens[Math.floor(j/2)]
    t.disc(at(y),.37-.025*j,.32,c)
    for(let i=0;i<n;i++) {
      const a=t.angle+tau*i/n+.45*j
      const p=step(at(y),a,r*.62,-.36*r)
      const q=step(p,a,r*.38,-.045*r)
      t.bar(step(at(y),a,.12),p,.41*r,.21,c,true)
      t.bar(p,q,.34*r,.17,c,true)
      for(const side of [-1,1]) {
        const v=a+side*.61
        t.bar(step(p,v,.04*r),step(p,v,.36*r,-.01),.145*r,.126,t.greens[1+j%2])
      }
    }
  }
  t.disc(at(6.12),.218,.57,t.greens[2],.72)
  t.disc(at(6.44),.134,.12,t.greens[2])
}

function birch(t: Plant, underLeaf?: LeafAnchor) {
  const white=0xfff8e8, black=0x403731
  for(let i=0;i<3;i++) {
    const a=t.angle+tau*i/3, h=[6.13,5.48,5.08][i]
    let p=step(base,a,.42)
    for(let j=0;j<6;j++) {
      const q=step(p,a+.24*Math.sin(j),j>2 ? .25 : .036,h/6)
      t.tube(p,q,.173-.012*j,white)
      if(j<5) t.disc(q,.176-.012*j,j%2 ? .085 : .145,black)
      if(j===2 || j===4) {
        const u=a+(j===2 ? -.94 : .81)
        const elbow=step(q,u,.48,.43), end=step(elbow,u,.64,.16)
        t.tube(q,elbow,.101,white)
        t.tube(elbow,end,.088,white)
        t.spray(end,u,.78,(i+j/2)%4,.44,4,j===2 ? underLeaf : undefined)
      }
      p=q
    }
    t.spray(p,a,.87,i,.16)
    t.spray(step(p,a,-.1,-.32),a+Math.PI,.77,2+i%2,.25,4)
  }
}

function palm(t: Plant) {
  const a=1.55+.55*Math.sin(t.angle)
  let p=base
  for(let i=0;i<8;i++) {
    const q=step(p,a,.19*Math.sin(i*.72-.67)+.035,.744)
    t.tube(p,q,.256-.006*i,bark[i%3],.72)
    p=q
  }
  for(let i=0;i<3;i++) {
    const u=t.angle+tau*i/3
    t.tube(step(p,u,.43,-.68),step(p,u,.24,-.11),.25,0xc27c23,.72)
  }
  for(let j=0;j<2;j++) {
    const n=j ? 5 : 7, r=j ? 1.77 : 2.38
    const crown=step(p,a,0,.21*j)
    t.disc(crown,.36,.25,t.greens[1+j])
    for(let i=0;i<n;i++) {
      const u=t.angle+tau*i/n+.48*j, c=t.greens[(i%2)+j]
      const bend=step(crown,u,.47*r,j ? .21 : -.14)
      const end=step(crown,u,r,j ? -.22 : -1.04)
      t.bar(crown,bend,.31,.148,c,true)
      t.bar(bend,end,.247,.126,c,true)
      for(const side of [-1,1]) {
        for(let h=0;h<2;h++) {
          const stem=step(bend,u,.24*h*r,h*(j ? -.19 : -.41))
          t.bar(stem,step(stem,u+side*(.66-.2*h),r*(.44-.16*h),j ? -.43 : -.78),
            .23-.05*h,.118,c,true)
        }
      }
    }
  }
  t.disc(step(p,0,0,.41),.194,.17,t.greens[2])
}

function bonsai(t: Plant) {
  const a=1.62+.37*Math.sin(t.angle), taupe=0xc9a477
  const slab=(y:number, width:number, depth:number, h:number, c:number)=>
    t.bar(step(at(y),a,-width/2),step(at(y),a,width/2),depth,h,c,true)
  slab(.10,2.11,1.37,.20,shadow)
  slab(.35,2.58,1.65,.34,taupe)
  slab(.55,2.85,1.85,.18,0xefd3a2)
  slab(.66,2.52,1.50,.11,0x568334)
  t.roots(5,.69,.71)
  const knots: Point[] = [at(.71),step(at(1.84),a,.48),step(at(2.52),a,.35),
    step(at(3.08),a,-.52),step(at(3.89),a,-.64),step(at(4.54),a,.14),
    step(at(5.36),a,-.12),at(6.18)]
  for(let i=0;i<7;i++) t.tube(knots[i],knots[i+1],.34-.034*i,bark[i%3],.72)
  for(let i=0;i<4;i++) {
    const u=a+(i%2 ? Math.PI : 0)+.24*Math.sin(t.angle+i*2)
    const joint=knots[i+2], elbow=step(joint,u,.74,.44)
    const end=step(at(elbow[1]+.07),u,1.68-i*.17)
    t.tube(joint,elbow,.154-.017*i,chestnut,.72)
    t.tube(elbow,end,.127-.013*i,bark[1])
    t.spray(end,u,.98,i%2,.03,6)
    const v=u+1.81, pad=step(end,v,.56,.32)
    t.tube(end,pad,.085,chestnut)
    t.spray(pad,v,.74,2,.04,5)
  }
  t.spray(knots[7],a,1.08,1,.04,6)
}

function baobab(t: Plant) {
  t.disc(at(1.32),.85,2.64,bark[1])
  t.disc(at(3.11),.85,1.14,chestnut,.72)
  t.disc(at(4.3),.62,1.35,bark[1],.72)
  for(let i=0;i<10;i++) {
    const a=t.angle+tau*i/10, c=bark[i%3]
    const lower=step(at(.72),a,.98), upper=step(at(1.92),a,.99)
    t.bar(step(at(.09),a,.69),lower,.54,.28,c,true)
    t.bar(lower,upper,.55,.28,c,true)
    t.bar(upper,step(at(3.56),a,.55),.46,.27,c,true)
  }
  for(let i=0;i<9;i++) {
    const a=t.angle+tau*i/9, h=i%3 ? 4.7 : 5.78
    const p=step(at(h-.21),a,.86), q=step(at(h),a,i%3 ? 1.49 : 1.02)
    t.tube(at(h-.93),p,.225,chestnut,.72)
    t.tube(p,q,.16,bark[1])
    t.spray(q,a,.96,i%4,.045)
  }
  t.tube(at(4.86),at(6.17),.27,chestnut,.72)
  t.spray(at(6.17),t.angle,1,2,.07,6)
}

function winter(t: Plant) {
  t.roots(5,1.12)
  t.tube(base,at(1.67),.59,chestnut,.72)
  t.tube(at(1.66),at(3.22),.43,bark[1])
  t.tube(at(3.21),at(5.14),.36,chestnut,.72)
  for(let i=0;i<11;i++) {
    const a=t.angle+2.4*i, y=2.23+.268*i, r=1.79-.105*i
    const p=step(at(y+.42),a,r*.62), q=step(p,a+.28,r*.38,.24)
    const tip=step(q,a-.19,.32,.58)
    t.tube(at(y),p,.218-.01*i,chestnut,.72)
    t.tube(p,q,.141-.005*i,bark[i%3])
    t.tube(q,tip,.11,bark[1],.72)
    for(const d of [-1,1]) {
      const end=step(tip,a+d*1.19,.32,d>0 ? .31 : .13)
      t.tube(tip,end,.057,chestnut,.72)
    }
    const side=step(p,a+1.53,.41,.46)
    t.tube(p,side,.086,chestnut)
    t.tube(side,step(side,a+.95,.24,.33),.062,bark[1],.72)
    t.tube(side,step(side,a+2.25,.28,.13),.062,chestnut,.72)
    t.disc(p,.167-.004*i,.192,bark[1])
  }
}

export function tree(k: Kit, x: number, z: number, type: number, size: number, seed = 0, underLeaf?: LeafAnchor): void {
  const t = new Plant(k,x,z,type,size,seed)
  switch (type) {
    case 1: return pine(t)
    case 4: return birch(t, underLeaf)
    case 5: return palm(t)
    case 6: return bonsai(t)
    case 8: return baobab(t)
    case 9: return winter(t)
    default: return broadleaf(t)
  }
}

// Woodland silhouettes use the same radiating plate construction. Broad
// leaf plates take the place of the individual fingers and mounting pads.
export function woodland(k: Kit, x: number, z: number, type: number, size: number, seed = 0): void {
  const t = new Plant(k,x,z,type,size,seed)
  const {angle,greens} = t
  if(type===1) {
    t.bar(base,at(5.89),.51,.51,chestnut)
    for(let j=0;j<4;j++) {
      const n=j<2 ? 5 : 4, r=2.15-.43*j, hub=at(2.55+j*1.08)
      for(let i=0;i<n;i++) {
        const a=angle+tau*i/n+.59*j
        const p=step(hub,a,.61*r,-.51*r)
        t.bar(hub,p,.7*r,.43,greens[j])
        t.bar(p,step(p,a,.4*r,-.16),.61*r,.31,greens[j])
      }
    }
    t.disc(at(6.07),.32,.68,greens[2],.72)
    t.disc(at(6.48),.17,.16,greens[3])
    return
  }
  if(type===5) {
    const a=angle+.36, bend=step(at(2.46),a,.14), top=step(at(5.96),a,.68)
    t.tube(base,bend,.31,chestnut,.72)
    t.tube(bend,top,.27,russet,.72)
    for(let i=0;i<8;i++) {
      const u=angle+tau*i/8, c=greens[i%3], d=i%2 ? -.29 : .27
      const p=step(top,u,1.06,d)
      t.bar(top,p,.56,.21,c)
      t.bar(p,step(p,u,1.21,-.83+d),.35,.16,c)
      for(const sign of [-1,1]) t.bar(p,step(p,u+sign*.56,1.04,-.78+d),.28,.14,c)
    }
    t.disc(step(top,a,0,.2),.28,.29,greens[2])
    for(const side of [-1,1]) t.disc(step(top,a+side,.34,-.31),.25,.44,0xc78026)
    return
  }
  if(type===9) {
    t.tube(base,at(2.64),.55,chestnut,.72)
    t.tube(at(2.6),at(5.43),.38,bark[1],.72)
    for(let i=0;i<9;i++) {
      const a=angle+i*2.4, p=at(2.21+.36*i), q=step(p,a,1.5-.11*i,.7)
      const tip=step(q,a+.4,.42,.53)
      t.bar(p,q,.29,.26,chestnut)
      t.bar(q,tip,.17,.16,bark[1])
      for(const side of [-1,1]) t.bar(tip,step(tip,a+side,.39,.28),.1,.1,bark[1])
    }
    return
  }
  const willow=type===3, banyan=type===10, birch=type===4, baobab=type===8
  const wood=birch ? 0xfff8ee : chestnut
  if(birch) {
    for(const sign of [-1,1]) {
      const p=step(base,angle,.28*sign)
      t.bar(p,step(p,angle,-sign*.24,5.43),.255,.255,wood)
      t.disc(step(p,angle,-sign*.083,1.82),.177,.16,0x443f38)
    }
  } else if(baobab) {
    t.disc(at(1.82),1.01,3.64,chestnut,.72)
    t.disc(at(4.84),.58,2.47,bark[1],.72)
  } else {
    const waist=step(at(2.33),angle,type===2 || type===6 ? .44 : .08)
    t.bar(base,waist,.76,.76,chestnut)
    t.bar(waist,at(5.85),.54,.54,bark[1])
    if(type===6) t.disc(at(.36),1.18,.72,0xd5b380)
  }
  const n=willow || banyan ? 9 : 11
  for(let i=0;i<n;i++) {
    const j=i<5 ? 0 : i<9 ? 1 : 2, a=angle+[tau*i/5,tau*(i-5)/4+.71,Math.PI*i+.29][j]
    const y=baobab ? 4.71+.59*j : 3.5+1.12*j
    const p=at(y-.64), r=[1.27,1.01,.57][j]
    const q=step(at(y+.12*Math.cos(a*3)),a,r)
    const c=greens[(i+2*j)%4]
    t.bar(p,q,.29,.25,wood)
    t.bar(step(q,a,-.86,.17),step(q,a,1.02,-.21),1.27-.12*j,.37,c)
    t.disc(step(q,a,.44,.155),.262,.19,type===2 ? 0xff5f98 : c)
    if(!j && (willow || banyan)) {
      const tip=step(q,a,.89,-.16)
      t.bar(tip,step(tip,a,.19,-1.82-.4*Math.cos(a)),.27,.23,greens[1+i%3])
    }
  }
  t.disc(at(5.95),.67,.49,greens[1])
  t.disc(at(6.29),.31,.21,greens[2])
}
