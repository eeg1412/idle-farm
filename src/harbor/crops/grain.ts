import type { Kit } from '../bricks'
import { furrows, lastRootX, leaf, paddyDepth, rod, rootBase, type CropBuilder } from './parts'

const grass = 0x79b52c, jade = 0x40903f, lime = 0xb6d936
const straw = 0xe1a531, gold = 0xffc437, cream = 0xffec94
const sides = [-1, 1]

// Each blade grows from a joint. The upper plates turn away from the lower pair.
function blades(k: Kit, x: number, z: number, h: number, angle: number, broad: boolean, dry: boolean, detail: boolean) {
 for (const s of sides) {
  if (!detail && !broad && s < 0) continue
  const a = angle + (s < 0 ? Math.PI : 0)
  leaf(k,x,h*.17,z,a,broad ? .7 : .48,broad ? .35 : .17,h*.36,dry ? straw : jade)
  if (detail) {
   leaf(k,x,h*.46,z,a+1.2,broad ? .64 : .37,broad ? .28 : .14,h*.35,dry ? gold : grass)
   leaf(k,x,h*.67,z,a-.23,.33,broad ? .24 : .12,h*.28,dry ? cream : lime)
  }
 }
}

// Wheat has interlocking grains, barley a long beard, rye a narrow two-ranked ear.
function spike(k: Kit, n: number, x: number, y: number, z: number, ripe: boolean, detail: boolean) {
 const rye = n === 66, barley = n === 15
 const husk = ripe ? rye ? 0xc39558 : barley ? 0xe5ad49 : gold : grass
 const tip = ripe ? rye ? 0xf6d090 : cream : lime
 const length = rye ? 1.08 : barley ? .65 : .91
 k.box(x,y-.07,z,detail ? .17 : .34,length,.23,husk)
 if (!detail) {
  k.box(x,y+length-.14,z,barley ? .29 : .17,barley ? .59 : .22,.15,tip)
  return
 }
 for (const s of sides) {
  const count = barley ? 3 : 4
  for (let i=0;i<count;i++) {
   const b = y-.09+(i+(s+1)*.18)*length/count
   k.box(x+s*(rye ? .09 : .13),b,z+s*.042,rye ? .13 : .19,.31,.22,i%2 ? tip : husk,-s*(rye ? .32 : .57))
   if (barley) rod(k,x+s*.13,b+.18,z,x+s*(.32-i*.06),b+.85,z,.052,tip)
  }
  if (rye) rod(k,x+s*.1,y+.92,z,x+s*.17,y+1.35,z,.054,tip)
 }
 if (rye) k.cyl(x,y+length-.1,z,.103,.24,tip,.038)
}

// Glutinous rice bends under a long hanging panicle. Japonica has short fans.
function rice(k: Kit, x: number, h: number, z: number, dir: number, sticky: boolean, ripe: boolean, detail: boolean) {
 const husk = ripe ? sticky ? 0xffedb3 : gold : lime
 const stem = ripe ? straw : grass
 for (const s of sides) {
  if (!detail && s < 0) continue
  const dx = dir * (s > 0 ? .26 : -.19)
  const ex = x+dx, ez = z+s*.18
  const top = h+(s > 0 ? .43 : .17)
  rod(k,x,h-.16,z,ex,top,ez,.095,stem)
  if (sticky) {
   const drop = ripe ? .8 : .46
   rod(k,ex,top,ez,ex+dx*.63,top-drop,ez+s*.22,.18,husk)
   if (detail) for (let i=0;i<4;i++) {
    k.box(ex+dx*.19*i+dir*.066*(i%2),top-.17-drop*i*.29,ez+s*.064*i,.18,.23,.17,i%2 ? husk : stem,-dir*.4)
   }
  } else {
   const count = detail ? 3 : 1
   for (let i=0;i<count;i++) {
    const tilt = (i-1)*.53
    k.box(ex+.14*(i-1),top-.09,ez,.18,.43,.2,i===1 ? stem : husk,-tilt)
   }
  }
 }
}

function millet(k: Kit, x: number, h: number, z: number, dir: number, ripe: boolean, detail: boolean) {
 const seed = ripe ? 0xe58919 : lime
 rod(k,x,h-.1,z,x+dir*.25,h+.39,z,.15,ripe ? straw : grass)
 k.cyl(x+dir*.32,h-.34,z,.14,.82,seed,.24,dir*.27)
 if (detail) for (let i=0;i<6;i++) {
  const r = .165+.106*Math.sin(i*.55)
  k.cyl(x+dir*(.42-.038*i),h-.36+i*.137,z,r,.126,i%2 ? seed : ripe ? gold : grass,r,dir*.27)
 }
}

function cane(k: Kit, x: number, h: number, z: number, dir: number, ripe: boolean, detail: boolean) {
 rootBase(k,x,z,ripe ? 0xa25752 : jade)
 for (const s of sides) {
  if (!detail && s < 0) continue
  const cx = x+s*.18, cz = z+s*.09, height = h*(s > 0 ? 1 : .77)
  const skin = ripe ? s > 0 ? 0x964260 : 0xba6f52 : 0x92c942
  k.cyl(cx,.1,cz,.175,height-.1,skin)
  for (let i=1;i<=5;i++) {
   if (detail || i%2===0) k.cyl(cx,height*i/5-.104,cz,.205,.105,ripe ? 0xf4c679 : jade)
  }
  const count = detail ? 6 : 3
  for (let i=0;i<count;i++) {
   const a = dir*.45+i*2.4
   leaf(k,cx,height-.18,cz,a,i%2 ? .34 : .55,.22,i%2 ? .94 : .49,i%2 ? lime : grass)
   if (detail && i%2===0) leaf(k,cx+.55*Math.cos(a),height+.31,cz+.55*Math.sin(a),a,.11,.18,-.26,jade)
  }
 }
}

function corn(k: Kit, x: number, h: number, z: number, dir: number, ripe: boolean, detail: boolean) {
 k.box(x,0,z,.21,h,.21,jade)
 blades(k,x,z,h,dir*.66,true,false,detail)
 for (const s of sides) {
  if (!detail && s < 0) continue
  const side = dir*s, cx = x+side*.28, y = h*(s > 0 ? .56 : .32)
  k.cyl(cx,y,z,.209,.81,ripe ? gold : lime,.154,-side*.29)
  leaf(k,x,y-.08,z,side>0 ? 0 : Math.PI,.42,.34,.46,grass)
  if (detail) {
   k.cyl(cx+side*.116,y+.76,z,.099,.18,ripe ? 0x93381c : cream,.055)
   if (ripe) for (let i=0;i<4;i++) {
    k.cyl(cx+side*(i-1)*.05,y+.21+i*.145,z,.21-i*.009,.116,i%2 ? 0xffd238 : 0xf5ac13,.195-i*.009,-side*.29)
   }
  }
 }
 for (const s of detail ? [-1,0,1] : [0]) rod(k,x,h-.06,z,x+s*.26,h+.67-Math.abs(s)*.24,z,.095,ripe ? 0xc78636 : cream)
}

function broadleaf(k: Kit, x: number, h: number, z: number, sesame: boolean, ripe: boolean, detail: boolean) {
 const stalk = sesame ? grass : 0xbf5149
 k.box(x,0,z,.133,h,.133,stalk)
 for (const s of sides) {
  leaf(k,x,h*.2,z,s>0 ? .38 : 3.52,.61,.4,.3,jade)
  if (detail) leaf(k,x,h*.38,z,s*1.57,.52,.36,.38,grass)
 }
 if (sesame) {
  const count = detail ? 7 : 2
  for (let i=0;i<count;i++) {
   const s = i%2 ? 1 : -1, y = h*(1-i*.071)
   const cx = x+s*.165
   k.cyl(cx,y-.06,z,.114,.4,ripe ? 0xe4c379 : 0xffe7ff,ripe ? .081 : .189,-s*.41)
   if (detail) {
    leaf(k,x,y-.05,z,s>0 ? .155 : 3.3,.37,.18,.11,grass)
    if (ripe) k.box(cx,y,z+.092,.044,.28,.045,cream,-s*.41)
    else k.cyl(cx+s*.082,y+.31,z,.123,.045,0xec92ba)
   }
  }
  k.cyl(x,h,z,.124,.45,ripe ? cream : 0xfffafa,.07)
 } else {
  for (const s of detail ? [-1,0,1] : [0]) {
   const cx = x+s*.43, y = h-Math.abs(s)*.27
   if (s) rod(k,x,h*.49,z,cx,y,z,.104,stalk)
   if (detail) leaf(k,cx,y-.08,z,s+.57,.3,.34,.15,grass)
   for (let i=0;i<(detail ? 5 : 3);i++) {
    const a = i*2.4
    const grain = ripe ? i%2 ? 0x693e35 : 0x9a5834 : i%2 ? 0xffc3cb : 0xfff8f6
    k.box(cx+.136*Math.cos(a),y+i*.06,z+.136*Math.sin(a),.23,.23,.23,grain,.72,.39,a)
   }
  }
 }
}

function young(k: Kit, n: number, x: number, h: number, z: number, angle: number, detail: boolean) {
 const ricePlant = n===13 || n===14
 const broad = n===2 || n===4 || n===16 || n===41
 const width = broad ? .18 : .11
 if (n===2) {
  k.cyl(x,0,z,.147,h,grass)
  for (const y of detail ? [.4,.76] : [.54]) k.cyl(x,h*y,z,.161,.083,lime)
 } else k.box(x,0,z,width,h,width,n===16 ? 0xbf5149 : jade)
 if (ricePlant) {
  for (let i=-1;i<=1;i++) {
   const a = angle+i*2.1
   leaf(k,x,.03,z,a,n===13 ? .49 : .32,.127,h*(i ? .94 : 1.37),i ? grass : lime)
   if (detail) leaf(k,x,0,z,a+.91,.33,.117,h*.73,jade)
  }
  return
 }
 blades(k,x,z,h,angle,broad,false,detail)
 if (n===16) {
  for (const s of detail ? sides : [1]) {
   rod(k,x,h*.43,z,x+s*.35,h,z,.083,0xbf5149)
   leaf(k,x+s*.35,h,z,s>0 ? .43 : 3.57,.31,.39,.18,lime)
  }
 } else if (n===41) {
  for (const s of sides) leaf(k,x,h,z,s*1.57,.35,.26,.24,lime)
 } else if (n===4 || n===2) {
  for (const s of sides) leaf(k,x,h-.08,z,angle+s*1.57,.35,n===2 ? .15 : .27,.53,lime)
 } else {
  leaf(k,x,h*.88,z,angle+.83,.16,.16,n===66 ? .77 : .47,lime)
  if (detail) for (const s of sides) {
   if (n===17) leaf(k,x,h*.72,z,angle+s*1.57,.48,.24,.31,grass)
   else if (n===15) leaf(k,x,h*.31,z,s*1.57,.58,.19,.17,grass)
   else rod(k,x,0,z,x+s*.26,h*.82,z+s*.23,.099,grass)
  }
 }
}

const heights: Record<number, number> = {
 1: 2.12, 2: 3.44, 4: 3.57, 13: 1.78, 14: 1.58,
 15: 1.92, 16: 2.06, 17: 2.57, 41: 2.81, 66: 2.94
}

export const grain: CropBuilder = (k,n,stage,detail,shape) => {
 if (stage===-2) return
 const paddy = n===13 || n===14
 const broad = n===2 || n===4 || n===16 || n===41
 const half = broad ? 1 : 2
 const ripe = stage===4
 for (let row=-1;row<=1;row++) {
  for (let col=-half;col<=half;col++) {
   const x = broad ? col*2 : col, z = furrows[row+1]
   if (x > lastRootX(z,shape)) continue
   // Keep the former edge plant leaning inward when adding its neighbour.
   const dir = x>=lastRootX(z) ? -1 : col===-half ? 1 : (row+col)%2 ? -1 : 1
   const angle = (dir===1 ? 0 : Math.PI)+.43+row*.16
   const height = heights[n]*(1-((col+half+(row+1)*3)%5)*.031)
   if (paddy) {
    if (stage===0) {
     k.submerged.cyl(x,-paddyDepth,z,.24,.065,0x924f2e,.19)
     k.submerged.box(x,-.086,z,.17,.072,.116,gold,.12,0,angle)
     continue
    }
    k.submerged.box(x,-paddyDepth,z,.1,paddyDepth,.1,jade)
   }
   if (stage===0) {
    k.cyl(x,0,z,broad ? .37 : .28,.129,0x924f2e,broad ? .29 : .21)
    if (n===2) {
     k.cyl(x,-.16,z,.111,.65,0xa25752,.111,Math.PI/2)
     k.cyl(x,.14,z,.131,.088,lime,.131,Math.PI/2)
    } else {
     k.box(x,.098,z,n===4 ? .23 : .17,.114,.116,n===16 ? 0x663425 : n===41 ? cream : gold,.24,0,angle)
    }
   } else if (stage===1) {
    const h = .21+height*.087
    const paired = n===16 || n===41
    k.box(x,0,z,.1,h,.1,n===16 ? 0xbf5149 : grass)
    leaf(k,x,paired ? h : h*.29,z,angle,.32,broad ? .24 : .14,paired ? .14 : h,lime)
    leaf(k,x,paired ? h : h*.35,z,angle+Math.PI,.25,broad ? .21 : .14,paired ? .14 : h*.67,grass)
   } else {
    const h = height*(stage===2 ? .51 : ripe ? 1 : .86)
    if (stage===2) young(k,n,x,h,z,angle,detail)
    else if (n===2) cane(k,x,h,z,dir,ripe,detail)
    else if (n===4) corn(k,x,h,z,dir,ripe,detail)
    else if (n===16 || n===41) broadleaf(k,x,h,z,n===41,ripe,detail)
    else {
     k.box(x,0,z,.114,h,.114,ripe ? straw : jade)
     blades(k,x,z,h,angle,false,ripe && n!==17,detail)
     if (paddy) rice(k,x,h,z,dir,n===13,ripe,detail)
     else if (n===17) millet(k,x,h,z,dir,ripe,detail)
     else {
      spike(k,n,x,h,z,ripe,detail)
      if (detail && n===1) for (const s of sides) {
       rod(k,x,0,z,x+s*.26,h*.82,z+s*.23,.099,ripe ? straw : grass)
       k.box(x+s*.27,h*.8,z+s*.23,.23,.68,.21,ripe ? gold : lime,-s*.16)
      }
     }
    }
   }
  }
 }
}
