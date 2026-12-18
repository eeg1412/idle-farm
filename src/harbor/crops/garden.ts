import type { Kit } from '../bricks'
import { type CropBuilder, flower, fruit, furrows, lastRootX, leaf, paddyDepth, rod, rootBase, sprout } from './parts'

const pi = Math.PI
const grass = 0x55a33c, lime = 0xa4d944, pine = 0x267340, jade = 0x399458
const bark = 0x84512c, cream = 0xfff4cd, gold = 0xffbe21
const yam = 0xb74762, taro = 0x94583c, lotus = 0xffe0a1
const berry = 0xee3238, blue = 0x3649a4, plum = 0x592279, shiso = 0x933565
const harvest: Record<number, number> = {
  3: berry, 6: blue, 7: lime, 18: 0xf7cb62, 19: 0xa32a36, 20: yam, 21: taro, 22: lotus,
  33: plum, 34: 0xfb4324, 35: 0x16a746, 36: 0xff8513, 37: 0xc6e870, 38: jade, 39: shiso, 40: 0x94ce21,
}

// The two nodes remain visible between the thickened sections, even from above.
function rhizome(k: Kit, x: number, z: number, s: number, detail: boolean) {
  const y = -paddyDepth + .05
  k.box(x,y-.085*s,z,1.13*s,.17*s,.17*s,0xe6b76f)
  for (const i of [-1,0,1]) {
    k.cyl(x+i*.41*s,y-.18*s,z,.14*s,.36*s,lotus,.14*s,pi/2)
  }
  if (detail) {
    for (let i=0;i<5;i++) {
      const a = i*2*pi/5
      k.cyl(x+.59*s,y+(.092*Math.sin(a)-.014)*s,z+.092*s*Math.cos(a),.033*s,.028*s,bark,.033*s,pi/2)
    }
  }
}

function sow(k: Kit, n: number, x: number, z: number, detail: boolean) {
  if (n===20 || n===21) {
    if (n===20) k.cyl(x,-.03,z,.14,.45,yam,.09,1.26)
    else k.cyl(x,0,z,.23,.28,taro,.15)
    leaf(k,x,.28,z,.4,.23,.17,.17,lime)
  } else if (n===22) {
    rhizome(k.submerged,x,z,.55,detail)
    rod(k,x-.22,-.09,z,x-.30,.38,z,.075,jade)
  } else if (n===3 || n===6 || n===7 || n===40) {
    const h = n===3 ? .14 : .35
    k.cyl(x,0,z,.09,h,n===3 ? grass : bark,.065)
    leaf(k,x,h,z,.5,.26,.19,.13,n===6 ? jade : lime)
    if (detail) leaf(k,x,h*.7,z,pi,.17,.13,.14,grass)
  } else {
    const bean = n===18 || n===19
    const r = bean ? .16 : n===36 ? .2 : .125
    k.cyl(x,0,z,r,bean ? .19 : .1,bean ? harvest[n] : n===38 ? 0x49352b : cream,r*.8)
    if (detail) k.box(x+.02,bean ? .18 : .095,z,r,.03,.055,0xbf8541)
  }
}

function seedling(k: Kit, n: number, x: number, z: number, detail: boolean) {
  if (n===38) {
    k.cyl(x,0,z,.12,.25,cream,.09)
    for (const d of [-1,1]) rod(k,x,.2,z,x+d*.15,.86+d*.12,z,.11,jade)
  } else if (n===22) {
    k.cyl(x,0,z,.05,.58,jade)
    k.cyl(x,.55,z,.32,.075,0x60bf75)
    k.cyl(x,.62,z,.07,.04,lime)
  } else {
    const woody = n===6 || n===7 || n===40
    const h = woody || n===19 ? .94 : n===3 || n===20 || n===36 ? .54 : .73
    sprout(k,x,0,z,h,n===39 ? shiso : n===33 ? pine : grass)
    if (!detail) return
    if (woody) k.cyl(x,0,z,.067,h*.57,bark,.052)
    if (n===18 || n===19) fruit(k,x,.22,z+.08,.114,harvest[n])
    if (n===20 || n===36) rod(k,x,.09,z,x+.48,.1,z-.18,.095,jade)
    leaf(k,x,h*.54,z,-1.44,h*.29,n===21 || n===37 ? .45 : .19,h*.59,n===39 ? 0xc45386 : lime)
  }
}

function adult(k: Kit, n: number, stage: number, detail: boolean, x: number, z: number, side: number) {
  const ripe = stage===4, setting = stage===3 || ripe
  const size = ripe ? 1 : .65
  const color = ripe ? harvest[n] : 0x9bd452
  // One solid blade at field scale, a stepped tip in close-up.
  function blade(px: number, y: number, pz: number, a: number, len: number, w: number, rise: number, c: number) {
    if (detail) leaf(k,px,y,pz,a,len,w,rise,c)
    else k.box(px+Math.cos(a)*len/2,y+rise/2-.07,pz+Math.sin(a)*len/2,Math.hypot(len,rise),.14,w,c,Math.atan2(rise,len),0,-a)
  }
  function bloom(px: number, y: number, pz: number, r: number, c: number) {
    if (detail) flower(k,px,y,pz,r,c,gold)
    else k.cyl(px,y-.05,pz,r,.14,c,r*.81)
  }
  function fan(y: number, count: number, len: number, w: number, rise: number, c: number, alt: number) {
    for (let i=0;i<count;i++) {
      blade(x,y,z,i*2*pi/count+side*.22,len,w,rise+(i%2)*.09,i%2 ? alt : c)
    }
  }
  switch (n) {
    case 3: { // Strawberries hang tip down below a small calyx.
      k.cyl(x,0,z,.14,.47,pine,.19)
      fan(.32,detail ? 6 : 3,.68,.45,.37,pine,grass)
      if (stage===2) bloom(x,.84,z,.29,0xfffcf2)
      if (setting || stage===-2) for (const d of detail ? [-1,1] : [side]) {
        const px = x+d*.32, pz = z+.36
        if (detail) rod(k,x,.41,z,px,.87,pz,.07,grass)
        if (!setting) continue
        k.cyl(px,.86-.52*size,pz,.072*size,.52*size,ripe ? berry : 0xffe7ae,.25*size)
        if (detail) {
          k.box(px,.85,pz,.34,.08,.25,jade,0,0,.46)
          for (const s of [-1,1]) k.box(px+s*.08*size,.86-.19*size,pz+.177*size,.045,.06,.05,cream)
        }
      }
      break
    }
    case 6: { // Blueberries on forked woody canes.
      k.cyl(x,0,z,.14,1.3,bark,.085)
      for (const d of [-1,1]) {
        const px = x+d*.38, y = 1.18+d*side*.19
        if (detail) rod(k,x,.46,z,px,y,z,.13,bark)
        k.box(px,y-.26,z,.82,.53,.85,d===1 ? jade : pine,0,0,d*.18)
        if (detail) {
          blade(px,y+.15,z,d*.8,.41,.28,.35,grass)
        }
        if (stage===2) k.cyl(px,y-.26,z+.46,.15,.28,0xffe7e9,.1)
        if (setting) {
          const c = ripe ? blue : 0x88cb91
          if (detail) {
            for (const offset of [-.14,.14,0]) {
              const fy = y+(offset===0 ? -.23 : .04)
              fruit(k,px+offset,fy,z+.46,.159*size,c)
              if (offset===0) k.cyl(px+offset,fy+.155*size,z+.46,.065*size,.032,ripe ? 0x202161 : pine)
            }
          } else k.cyl(px,y-.25*size,z+.45,.24*size,.45*size,c,.18*size)
        }
      }
      break
    }
    case 7: { // A clipped tea hedge with upright pairs of tender tips.
      k.cyl(x,0,z,.13,.66,bark)
      k.box(x,.46,z,1.56,.51,1.17,pine)
      k.box(x,.9,z,1.35,.33,.97,grass)
      if (detail) for (const d of [-1,1]) {
        rod(k,x,.17,z,x+d*.52,.6,z,.11,bark)
        blade(x+d*.36,.91,z+.35,d*.6,.41,.23,.17,jade)
      }
      if (stage===2) bloom(x,1.31,z+.33,.19,cream)
      if (setting) for (const d of [-1,1]) {
        const px = x+d*.33
        blade(px,1.2,z,d>0 ? .32 : pi,.34*size,.22,.49*size,ripe ? lime : 0x79bf42)
        if (detail) {
          blade(px,1.21,z,1.45,.33*size,.21,.38*size,0x91cd32)
          k.cyl(px,1.21,z,.074,.59*size,ripe ? 0xc8e93b : lime,.028)
        }
      }
      break
    }
    case 18:
    case 19: {
      const red = n===19, h = red ? 1.91 : 1.26, dx = red ? side*.26 : 0
      const stalk = ripe ? 0xbd8330 : grass
      rod(k,x,0,z,x+dx,h,z,.125,stalk)
      if (detail) fan(.32,2,.62,.31,.29,ripe ? 0xc79e42 : pine,grass)
      for (const d of [-1,1]) {
        const py = h*(d===1 ? .92 : .7), px = x+dx*py/h
        const a = d===1 ? -.26 : pi+.26
        blade(px,py,z,a,.55,red ? .29 : .41,.32,ripe ? 0xe8bb50 : jade)
        if (detail) blade(px,py,z,a+d*.82,.44,.31,.19,ripe ? 0xc59938 : grass)
        if (stage===2) bloom(px+d*.24,py+.09,z+.18,.16,red ? 0xffdf3b : 0xcf98ec)
        if (!setting) continue
        const tip = px+d*(red ? .36 : .25)
        const end = py-(red ? .81 : .54)*size
        rod(k,px,py,z,tip,end,z+.36,red ? .14 : .22,ripe ? red ? 0x98432e : 0xecaf34 : lime)
        if (detail) for (let i=1;i<=3;i++) {
          const t = i*.29
          k.cyl(px+(tip-px)*t,py+(end-py)*t-.08,z+.36*t+.08,.114*size,.18*size,color)
        }
      }
      break
    }
    case 20:
    case 36: {
      const pumpkin = n===36
      k.cyl(x,0,z,.15,.16,pumpkin ? jade : 0x893d57)
      for (const d of [-1,1]) {
        const px = x+d*.43, pz = z-d*.24
        rod(k,x,.07,z,px,.2,pz,.12,pumpkin ? jade : 0x893d57)
        blade(px,.2,pz,d>0 ? -1.2 : 2.07,.48,pumpkin ? .72 : .47,.45,pumpkin ? pine : jade)
        if (detail) {
          blade(px,.22,pz,d>0 ? .45 : 3.6,.29,.33,.27,grass)
          blade(x,.13,z,d>0 ? -1.4 : 3,.62,.51,.48,grass)
        }
      }
      if (stage===2) bloom(x,.44,z+.23,.31,pumpkin ? gold : 0xe2b3f9)
      if (!setting) break
      if (pumpkin) {
        const r = .46*size
        k.cyl(x,0,z+.3,r,r*1.73,color,r*.84)
        if (detail) {
          for (let i=0;i<7;i++) {
            const a = i*2*pi/7
            k.cyl(x+Math.cos(a)*r*.71,.052,z+.3+Math.sin(a)*r*.71,r*.43,r*1.49,i%2 ? color : ripe ? 0xffa323 : grass,r*.36)
          }
          k.cyl(x,r*1.69,z+.3,.09,.21,pine,.07,-.32)
        }
      } else {
        k.cyl(x,-.18*size,z+.34,.23*size,.75*size,ripe ? yam : 0xe88082,.13*size,1.39)
        if (detail) fruit(k,x-.34,.17,z+.18,.19*size,yam,1.36)
      }
      break
    }
    case 21: { // Elephant-ear leaves above a ringed corm.
      k.cyl(x,0,z,.19*size,setting ? .52*size : .2,taro,.31*size)
      if (detail && setting) for (let i=1;i<=3;i++) k.cyl(x,i*.115*size,z,(.23+i*.026)*size,.041,0xd99f73)
      for (const d of detail ? [-1,0,1] : [-1,1]) {
        const h = d===0 ? 2.16 : 1.44+d*.23*side
        const px = x+.31*d, pz = z+(d===0 ? -.35 : .04)
        rod(k,x,.11,z,px,h,pz,.14,0x9fbf58)
        const a = pi/2+.33*d
        blade(px,h,pz,a,.67,.86,-.39,d===0 ? jade : pine)
        if (detail) {
          blade(px,h,pz,a+pi,.34,.71,.07,grass)
          rod(k,px,h+.07,pz,px+Math.cos(a)*.59,h-.25,pz+.56,.057,0xa4d656)
        }
      }
      break
    }
    case 22: {
      k.cyl(x,0,z,.12,.1,jade)
      for (const d of [-1,1]) {
        const px = x+d*.32, pz = z-.23*d, h = d===1 ? 1.12 : .63
        rod(k,x,.04,z,px,h,pz,.087,jade)
        k.cyl(px,h-.04,pz,.46,.104,d===1 ? jade : 0x6abc55,.51)
        if (detail) {
          k.cyl(px,h+.06,pz,.085,.054,lime)
          for (const a of [-.68,.68]) k.box(px,h+.06,pz,.86,.016,.028,0x94d663,0,0,a)
        }
      }
      if (detail) {
        rod(k,x,0,z,x,1.49,z+.16,.09,grass)
        if (ripe) k.cyl(x,1.47,z+.16,.1,.26,0x83a132,.24)
        else flower(k,x,1.5,z+.16,stage===2 ? .29 : .43,0xff89ae,gold,4)
      } else if (!setting) {
        rod(k,x,.04,z,x,1.47,z+.13,.15,grass)
        k.cyl(x,1.45,z+.13,.13,.21,0xff85ac,.32)
      }
      if (setting) {
        // Set the lower edge into the mud, inside the timber lining.
        if (detail) rhizome(k.submerged,x,z+.19,.55*size,true)
        else k.submerged.box(x,-paddyDepth,z+.19,.65*size,.11*size,.2*size,lotus)
      }
      break
    }
    case 33:
    case 34:
    case 35: {
      const eggplant = n===33, tomato = n===34
      const h = eggplant ? 1.63 : tomato ? 2.08 : 1.38
      const stem = eggplant ? 0x6a4162 : pine
      if (tomato) rootBase(k,x,z,0x924f2e)
      k.cyl(x,0,z,.103,h,stem,.07)
      if (detail) {
        if (tomato) {
          k.box(x,.1,z-.14,.09,2.18,.09,0xb68140)
          k.box(x,1.41,z-.06,.25,.08,.38,cream)
        }
        fan(.48,2,.65,eggplant ? .46 : .27,.37,jade,grass)
      }
      for (const d of [-1,1]) {
        const y = h*(.82+.12*d*side), px = x+d*.37
        const a = d>0 ? .37 : pi-.37
        blade(x,y,z,a,.75,eggplant ? .61 : tomato ? .33 : .25,eggplant ? .17 : .38,pine)
        if (detail) {
          rod(k,x,y-.21,z,px,y,z+.23,.091,stem)
          if (stage!==2 && !tomato) blade(px,y,z+.23,a+d*.78,.35,.23,.23,grass)
        }
        if (stage===2) bloom(px,y+.03,z+.26,.21,eggplant ? 0xc98bf8 : tomato ? gold : 0xfffdf1)
        if (!setting) continue
        const pz = z+.27
        if (eggplant) {
          const c = ripe ? plum : 0xac8fca
          k.cyl(px,y-.86*size,pz,.234*size,.86*size,c,.121*size,d*.17)
          if (detail) {
            k.cyl(px+d*.064,y-.92*size,pz,.15*size,.12*size,c,.23*size)
            k.cyl(px,y-.14,pz,.19,.18,grass,.085)
          }
        } else if (tomato) {
          if (detail) {
            fruit(k,px,y-.23*size,pz,.264*size,color,.94)
            fruit(k,px-d*.26,y-.43*size,pz+.1,.193*size,color)
            k.box(px,y-.02,pz,.31,.064,.16,grass,0,0,.62)
          } else k.cyl(px,y-.5*size,pz,.29*size,.49*size,color,.25*size)
        } else {
          k.box(px,y-.61*size,pz,.41*size,.59*size,.39*size,color)
          if (detail) {
            for (const i of [-1,1]) k.cyl(px+i*.105*size,y-.63*size,pz+.14*size,.107*size,.52*size,color,.14*size)
            k.cyl(px,y-.1,pz,.089,.18,pine,.055)
          }
        }
      }
      break
    }
    case 37: {
      const r = stage===2 ? .24 : ripe ? .55 : .38
      k.cyl(x,0,z,.15,.14,jade)
      fan(.11,detail ? 7 : 4,.7,.56,.38,jade,grass)
      k.cyl(x,.09,z,r*.69,r*1.7,ripe ? harvest[n] : lime,r)
      if (detail) {
        for (let i=0;i<5;i++) {
          const a = 2*pi*i/5+side*.24
          blade(x+r*Math.cos(a),r*1.08,z+r*Math.sin(a),a+pi,r*.8,r*1.06,r*.92,i%2 ? 0xd5ed83 : 0xb2d95b)
        }
      }
      break
    }
    case 38: {
      const h = stage===2 ? 1.13 : ripe ? 2.08 : 1.57
      k.cyl(x,0,z,.19,h*.43,cream,.149)
      for (const d of [-1,0,1]) {
        const px = x+d*.39, pz = z+d*.25*side, y = h*(1-Math.abs(d)*.16)
        rod(k,x,h*.39,z,px,y,pz,.18,d===0 ? 0x55b752 : jade)
        if (detail) {
          k.cyl(px,y-.04,pz,.092,.077,0x81c662)
          k.cyl(px,y+.035,pz,.056,.016,pine)
          rod(k,x,h*.4,z,x-d*.24,h*.79,z+.45,.157,pine)
        }
      }
      if (detail) k.cyl(x,h*.34,z,.167,.21,0xbadb7b,.18)
      break
    }
    case 39: {
      const stem = 0x633053
      k.cyl(x,0,z,.094,1.65,stem,.067)
      if (!detail) k.box(x,1.06,z,.56,.16,1.19,shiso,0,.21)
      for (const d of [-1,1]) {
        const a = d<0 ? pi+.41 : .41
        blade(x,.52,z,a,.69,.52,.32,0x772960)
        if (detail) {
          rod(k,x,.42,z,x+d*.34,1.02,z-.22,.086,stem)
          blade(x+d*.34,1,z-.22,a,.37,.38,.2,shiso)
          blade(x,1.09,z,a+pi/2,.57,.39,.26,0x6c2656)
        }
        if (setting) {
          blade(x,1.47,z,a,.67*size,.47*size,.36*size,ripe ? 0xc4447c : shiso)
          if (detail) {
            for (const t of [-1,1]) {
              k.box(x+d*.34*size,1.61,z+d*.14*size+t*.15*size,.28*size,.09,.27*size,shiso,d*.41,0,.37)
            }
            rod(k,x,1.52,z,x+d*.54*size,1.86,z+d*.23*size,.043,0xf983ac)
          }
        }
      }
      break
    }
    case 40: { // Pinnate sprays with a tight cluster of green peppercorns.
      k.cyl(x,0,z,.115,1.58,bark,.08)
      if (!detail) k.box(x,1.1,z,1.23,.34,.69,pine,side*.32)
      for (const d of [-1,1]) {
        const y = 1.41+d*side*.24, px = x+d*.48
        rod(k,x,.75,z,px,y,z,.16,detail ? bark : jade)
        if (detail) {
          for (let i=stage===2 ? 2 : 1;i<=3;i++) {
            for (const t of [-1,1]) {
              k.box(x+d*(i*.16+.04),.75+(y-.75)*i/3,z+t*.17,.21,.098,.44,i%2 ? jade : pine,d*.2,t*-.44,d*t*.49)
            }
          }
        }
        if (stage===2) bloom(px,y+.09,z,.18,cream)
        if (setting) {
          if (detail) {
            for (const off of [-1,0,1]) k.cyl(px+off*.14,y+.04,z+.11,.115*size,.21*size,ripe ? color : jade)
            k.cyl(px,y+.18*size,z+.12,.13*size,.21*size,ripe ? lime : grass)
          } else k.cyl(px,y-.08,z,.24*size,.32*size,ripe ? color : grass,.19*size)
        }
      }
      break
    }
  }
}

export const garden: CropBuilder = (k,n,stage,detail,shape) => {
  if (stage===-2 && ((n>=18 && n<=22) || n===37 || n===38)) return
  for (let row=-1;row<=1;row++) for (let col=-1;col<=1;col++) {
    const x = col*2, z = furrows[row+1]
    if (x > lastRootX(z,shape)) continue
    const side = (row+col)%2===0 ? 1 : -1
    if (n===22 && stage>0) k.submerged.cyl(x,-paddyDepth,z,.05,paddyDepth,jade)
    if (stage===0) sow(k,n,x,z,detail)
    else if (stage===1) seedling(k,n,x,z,detail)
    else adult(k,n,stage,detail,x,z,side)
  }
}
