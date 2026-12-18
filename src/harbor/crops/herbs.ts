import type { Kit } from '../bricks'
import { flower, fruit, furrows, lastRootX, leaf, rod, type CropBuilder } from './parts'

const rootColor: Record<number, number> = {
  74: 0xbe7339, 75: 0xf3b852, 76: 0x975736, 77: 0xe79978, 78: 0xc48d52,
  79: 0xf1ca78, 80: 0xd99e60, 81: 0xa35534, 84: 0xffdf9e, 86: 0xf3d2a3,
}
const sides = [-1, 1]
const green = 0x438433, lime = 0x92c839, pine = 0x237046

// The same jointed rhizome appears at planting and maturity.
function ginger(k: Kit, x: number, y: number, z: number, detail: boolean) {
  k.box(x,y,z,.94,.34,.38,rootColor[75],.06)
  k.box(x+.23,y+.08,z+.19,.34,.39,.42,0xffcf68,-.25)
  if (detail) {
    k.box(x-.32,y+.14,z-.14,.29,.38,.34,0xe9a548,.33)
    k.cyl(x-.38,y+.49,z-.14,.11,.08,0xffefac)
    k.cyl(x+.25,y+.45,z+.19,.095,.13,0xf68f6a,.055)
  }
}

export const herbs: CropBuilder = (k,n,stage,detail,shape) => {
  if (stage === -2 && n !== 85) return
  const ripe = stage === 4, budding = stage === 3
  const growth = stage === 2 ? .68 : budding ? .88 : 1
  const root = rootColor[n]
  // Every other stud, in the same columns as vegetables and flowers.
  for (let row=-1;row<=1;row++) for (let col=-1;col<=1;col++) {
    const x = col*2, z = furrows[row+1]
    if (x > lastRootX(z,shape)) continue
    const side = (row+col)%2===0 ? 1 : -1
    if (stage === 0) {
      if (n === 75) ginger(k,x,0,z,detail)
      else if (n === 76 || n === 77 || n === 81) {
        k.box(x,0,z,.51,.24,.31,root,.11)
        k.cyl(x+.1,.21,z,.09,.15,0xf89683,.04)
      } else if (n === 85) {
        rod(k,x,0,z,x+.13,.55,z,.14,0x905832)
        leaf(k,x+.08,.35,z,2.7,.31,.21,.19,lime)
      } else {
        k.cyl(x,0,z,n === 84 ? .21 : .16,.15,n === 84 ? 0xf9dd9a : root,.11)
        if (detail) k.box(x+.03,.15,z,.065,.035,.14,0xffe6a9)
      }
      continue
    }
    if (stage === 1) {
      const spear = n === 75 || n === 78 || n === 86
      const crown = n === 81 || n === 77 || n === 84
      const h = crown ? .15 : spear ? .44 : .31
      k.cyl(x,0,z,.09,h,n === 77 ? 0xb94a56 : green,.07)
      for (const s of sides) {
        leaf(k,x,h*.9,z,s>0 ? .38 : 3.52,spear ? .23 : .43,spear ? .15 : .27,
          spear ? .48 : .21,s>0 ? lime : green)
      }
      if (crown || n === 76) leaf(k,x,h,z,-1.32,.31,.27,.43,lime)
      if (n === 75) k.box(x,0,z,.56,.19,.32,root)
      continue
    }

    // Broad blades have stepped tips up close and one mould at town scale.
    const blade = (px:number,y:number,pz:number,a:number,l:number,w:number,rise:number,c:number) => {
      if (detail) leaf(k,px,y,pz,a,l,w,rise,c)
      else k.box(px+Math.cos(a)*l/2,y+rise/2-.07,pz+Math.sin(a)*l/2,
        Math.hypot(l,rise),.14,w,c,Math.atan2(rise,l),0,-a)
    }
    if (ripe && n !== 75 && n !== 85) {
      const r = n === 76 || n === 81 ? .36 : n === 78 ? .13 : .235
      k.cyl(x,0,z,r,.32,root,r*.68)
      if (detail && n !== 78) for (const s of sides) {
        k.cyl(x+s*r*.86,.03,z+.09,r*.59,.17,root,r*.34)
      }
    }
    switch (n) {
      case 74: { // Licorice, pinnate leaves and lilac spikes
        const h = 1.86*growth
        k.box(x,0,z,.15,h,.15,green)
        for (const s of sides) {
          const y = h*(s>0 ? .35 : .49)
          rod(k,x,y,z,x+s*.78,y+.43,z,.095,green)
          if (detail) for (const t of [.33,.66,1]) for (const d of sides) {
            leaf(k,x+s*.76*t,y+.42*t,z,s*1.57+d*.46,.38,.21,.12,d>0 ? lime : green)
          }
          else blade(x,y,z,s>0 ? 0 : Math.PI,.83,.56,.44,green)
        }
        if (budding || ripe) {
          k.cyl(x,h-.1,z,ripe ? .25 : .16,ripe ? .78 : .44,0x9c66ca,.08)
          if (detail) for (let i=0;i<(ripe ? 5 : 3);i++) {
            k.box(x+.14*Math.cos(i*2.5),h+i*.11,z+.14*Math.sin(i*2.5),.21,.17,.22,0xe3b1ff)
          }
        }
        break
      }
      case 75: { // Ginger, alternating blades on tall canes and a basal cone
        if (ripe) ginger(k,x,0,z,detail)
        for (const p of detail ? [0,-1,1] : [0]) {
          const px = x+p*.31, pz = z+p*.16, h = (2.49-.71*Math.abs(p))*growth
          const fork = p ? .34 : 0
          if (p) rod(k,x,.1,z,px,fork,pz,.16,0x729f37)
          k.cyl(px,fork,pz,.105,h-fork,0x729f37,.065)
          for (let i=0;i<4;i++) {
            blade(px,h*(.39+.19*i),pz,p*.72+(i%2 ? 3.14 : 0),.73-.19*Math.abs(p),
              .21,.39+i*.06,i%2 ? 0x489852 : 0x7dbd39)
          }
        }
        if (budding || ripe) {
          rod(k,x,.1,z,x-.33,.32,z+.35,.17,green)
          k.cyl(x-.33,.32,z+.35,.14,.34,green)
          k.cyl(x-.33,.59,z+.35,.205,ripe ? .61 : .31,ripe ? 0xf87e61 : 0xaccb43,.06)
        }
        break
      }
      case 76: { // Kudzu, low runners with three wide leaflets
        const h = 1.14*growth
        rod(k,x,0,z,x+.23*side,h,z,.18,pine)
        for (const p of detail ? [-1,0,1] : [0]) {
          const px = x+(p ? p*.46 : .23*side), y = p ? h*.46 : h, pz = z+.12*p
          if (p) rod(k,x+.09*side,y,z,px,y,pz,.12,green)
          for (let i=0;i<3;i++) {
            blade(px,y,pz,i*2.094-.49,p ? .46 : .69,p ? .38 : .51,.18+i*.09,i===1 ? lime : pine)
          }
        }
        if (budding || ripe) {
          k.cyl(x+.23*side,h,z,.19,ripe ? .91 : .48,0x9247ab,.085)
          if (detail) for (let i=0;i<5;i++) {
            k.box(x+.23*side+(i%2 ? .12 : -.12),h+.12+i*.13,z+.09,.22,.16,.23,0xd88ddb)
          }
        }
        break
      }
      case 77: { // Peony, nested tiers of ruffled petals
        const h = 1.65*growth
        k.cyl(x,0,z,.125,h,0x824b47,.085)
        const count = detail ? 6 : 4
        for (let i=0;i<count;i++) {
          blade(x,h*(.27+.09*i),z,6.28*i/count,.73,.39,.4,i%2 ? pine : 0x54a249)
        }
        if (budding) fruit(k,x,h+.16,z,.31,0xe64070)
        if (ripe && detail) {
          flower(k,x,h,z,.72,0xe73268,0xfcb048,8)
          flower(k,x,h+.14,z,.52,0xff80a0,0xffcb4c,6)
          flower(k,x,h+.26,z,.31,0xffbfbd,0xffc037,4)
        } else if (ripe) {
          k.cyl(x,h-.12,z,.68,.29,0xee356c,.54)
          k.cyl(x,h+.16,z,.43,.22,0xff99ab,.31)
          k.cyl(x,h+.37,z,.17,.09,0xffbe34)
        }
        break
      }
      case 78: { // Slender forks of yellow bupleurum
        const h = 2.4*growth
        k.box(x,0,z,.115,h,.115,green)
        for (const s of sides) {
          rod(k,x,h*.55,z,x+s*.58,h-.24,z+s*.17,.1,green)
          blade(x,h*.3,z,s>0 ? .36 : 3.5,.58,.14,.79,lime)
          if (detail) for (let i=0;i<3;i++) {
            leaf(k,x,h*(.4+.15*i),z,s*1.36+i,.47,.125,.47,green)
          }
        }
        if (ripe || budding) for (const p of [-1,0,1]) {
          const px=x+p*.58, y=h-(p ? .24 : 0), pz=z+p*.17
          k.cyl(px,y-.06,pz,ripe ? .29 : .14,.16,ripe ? 0xffbc16 : 0xced83d)
          if (detail && ripe) flower(k,px,y+.11,pz,.28,0xffe533,0xff9010,5)
        }
        break
      }
      case 79: { // Astragalus, arching sprays and pendulous pea blossoms
        const h = 1.81*growth
        k.cyl(x,0,z,.12,h,green,.07)
        for (const s of sides) {
          rod(k,x,h*.45,z,x+s*.64,h+.12,z,.12,green)
          if (detail) for (const t of [.3,.65,1]) for (const d of sides) {
            leaf(k,x+s*.64*t,h*.45+(h*.55+.12)*t,z,d*1.31,.41,.18,.09,t>.6 ? lime : green)
          }
          else blade(x,h*.45,z,s>0 ? 0 : 3.14,.64,.53,h*.55+.12,lime)
          if (budding || ripe) {
            k.cyl(x+s*.52,h-(ripe ? .45 : .26),z+.13,.21,ripe ? .51 : .32,ripe ? 0xffe594 : 0xbadf69,.13)
            if (detail) for (let i=0;i<3;i++) {
              k.box(x+s*(.43+i*.095),h-.55+i*.17,z+.34,.19,.24,.19,0xfff4d6,-s*.4)
            }
          }
        }
        break
      }
      case 80: { // Angelica, thick purple stem and domed white umbels
        const h = 2.21*growth
        k.cyl(x,0,z,.19,h,0x914259,.13)
        for (const s of sides) {
          const y = h*(s>0 ? .32 : .5)
          blade(x,y,z,s>0 ? .2 : 3.34,.78,.41,.52,pine)
          if (detail) for (const d of sides) for (const t of [.35,.72]) {
            leaf(k,x+s*.76*t,y+.52*t,z+s*.15*t,d*1.36,.4,.19,.2,green)
          }
        }
        if (budding || ripe) {
          const count = detail ? 6 : 3
          for (let i=0;i<count;i++) {
            const a=i*6.28/count, px=x+.49*Math.cos(a), pz=z+.43*Math.sin(a)
            if (detail) rod(k,x,h-.38,z,px,h,pz,.08,0x87a44c)
            k.cyl(px,h-.1,pz,ripe ? .32 : .21,.2,ripe ? 0xfff7d7 : 0xbdd767,.17)
          }
          k.cyl(x,h-.14,z,.42,.41,ripe ? 0xfffff2 : 0xd8e580,.28)
        }
        break
      }
      case 81: { // Rehmannia, ground rosette and pink tubular flowers
        const h = 1.37*growth
        k.cyl(x,0,z,.11,h,0x9b4955,.075)
        const count=detail ? 9 : 4
        for (let i=0;i<count;i++) {
          blade(x,.15,z,6.28*i/count,.74-i*.023,.45,.22+i*.07,i%2 ? green : 0x80b431)
        }
        if (ripe || budding) for (const s of sides) {
          const y=h-(s>0 ? .38 : .06)
          rod(k,x,y,z,x+s*.44,y+.17,z,.23,ripe ? 0xe36b89 : 0xb04a7a)
          if (detail && ripe) {
            k.cyl(x+s*.43,y+.07,z,.11,.24,0xff9caa,.24,-s*1.18)
            k.cyl(x+s*.56,y+.17,z,.13,.05,0xffce65,.13,-s*1.18)
          }
        }
        break
      }
      case 84: { // Ginseng, palm-like whorl with a single cluster of berries
        const h = 1.62*growth
        k.cyl(x,0,z,.105,h,green,.075)
        for (let i=0;i<5;i++) {
          const a=1.2566*i+.24
          blade(x,h*.66,z,a,.73,.34,.26,i%2 ? pine : 0x6bad33)
          if (detail) for (const s of sides) {
            leaf(k,x+.28*Math.cos(a),h*.66+.1,z+.28*Math.sin(a),a+s*.58,.39,.13,.21,green)
          }
        }
        if (budding) k.cyl(x,h-.04,z,.22,.22,0xffedb7)
        if (ripe) {
          if (detail) for (let i=0;i<6;i++) {
            k.cyl(x+.2*Math.cos(i*1.047),h-.04,z+.2*Math.sin(i*1.047),.14,.25,0xd82623,.11)
          }
          else k.cyl(x,h-.04,z,.38,.27,0xdf241c,.29)
          k.cyl(x,h+.14,z,.17,.23,0xff4631,.13)
        }
        break
      }
      case 85: { // Honeysuckle retains the trellis and every leaf after picking.
        k.box(x,0,z,.16,2.63,.16,0x90542a)
        k.box(x,2.28,z,2,.15,.16,0xc28643)
        for (const s of sides) {
          const px=x+s*.66
          rod(k,x,.03,z,px,2.34,z,.16,pine)
          if (detail) for (const i of [2,4]) for (const d of sides) {
            leaf(k,x+s*.165*i,.58*i,z,d*1.19+s*.25,.52,.31,.17,i%2 ? green : lime)
          }
          else blade(x,1.79,z,s>0 ? .28 : 3.42,.92,.74,.54,green)
          if (budding || ripe) {
            const color = s>0 ? 0xffcb31 : 0xfff9de
            rod(k,px,2.3,z,px+s*.16,ripe ? 2.89 : 2.62,z+.23,.19,budding ? 0xe7ef9a : color)
            if (detail && ripe) {
              flower(k,px+s*.16,2.9,z+.23,.26,color,0xf39720,4)
              rod(k,px,2.31,z,px-s*.15,2.72,z-.24,.15,0xfff0b8)
              k.cyl(px-s*.15,2.66,z-.24,.16,.16,color)
            }
          }
        }
        break
      }
      case 86: { // Balloon flower, inflated buds opening to five-pointed stars
        const h = 2.02*growth
        k.box(x,0,z,.14,h,.14,pine)
        for (let i=0;i<(detail ? 8 : 4);i++) {
          blade(x,h*(.21+.08*i),z,i*2.36,.58,.24,.31,i%2 ? green : 0x419487)
        }
        if (budding) fruit(k,x,h+.26,z,.34,0x7567d6,1.24)
        if (ripe) {
          k.cyl(x,h-.21,z,.14,.48,0x544ac3,.44)
          if (detail) {
            flower(k,x,h+.28,z,.69,0x8675ff,0xffedb1,5)
            rod(k,x,h*.59,z,x+.62,h*.79,z+.19,.09,pine)
            fruit(k,x+.62,h*.84,z+.19,.21,0x7962cb,1.36)
          } else {
            k.cyl(x,h+.23,z,.59,.17,0x8675ff)
            k.cyl(x,h+.39,z,.17,.08,0xffedb1)
          }
        }
        break
      }
    }
  }
}
