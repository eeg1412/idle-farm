import * as T from 'three'
import type { Color, Kit } from './bricks'
import type { OfficeTools, RoofHatch } from './buildings'
import { beam, disk } from './plaques'

// A small theatre for the parlour and the board game club. Bricks use the town grid: whole
// cells between integers, stud centres on the halves. The body spans x -5..5 and z -4..5.
const both=[-1,1], half=Math.PI/2
const indigo=0x46329b, violet=0x5c45bd, midnight=0x2a2064
const rose=0xe0356f, wine=0xa81c50, brass=0xffcb45, sun=0xffb114
const milk=0xfff5dc, white=0xfffef3, butter=0xffdc86, ink=0x1c2b3d
const jade=0x009878, mint=0x76e3c6, sky=0x40c8fa, oak=0xb85a25, honey=0xeb923b
const terrace=5.6, stage=6, archY=7, roof=8.4, attic=9

// A round piece whose axis runs along x.
function button(k:Kit,x:number,y:number,z:number,r:number,c:Color,d:number) {
  k.cyl(x,y-d/2,z,r,d,c,r,half)
}

function star(k:Kit,x:number,y:number,z:number,r:number,c:Color,d=.12) {
  const tip=(i:number)=>[x+r*Math.sin(i*Math.PI*.4),y+r*Math.cos(i*Math.PI*.4)]
  for(let i=0;i<5;i++) {
    const [x1,y1]=tip(i),[x2,y2]=tip(i+2)
    beam(k,x1,y1,x2,y2,z,r*.2,d,c)
  }
  disk(k,x,y,z,r*.46,c,d-.01)
}

// Pips for one to six on a face, in units of the outer pip distance.
const pips=[[],[[0,0]],[[-1,1],[1,-1]],[[-1,1],[0,0],[1,-1]],[[-1,-1],[-1,1],[1,-1],[1,1]],
  [[-1,-1],[-1,1],[0,0],[1,-1],[1,1]],[[-1,-1],[-1,0],[-1,1],[1,-1],[1,0],[1,1]]]

function die(k:Kit,x:number,y:number,z:number,size:number,body:Color,pip:Color) {
  k.box(x,y-size/2,z,size,size,size,body)
  const span=size*.26, r=size*.1, face=size/2, d=.06
  const radius=(n:number)=>n===1?r*1.6:r
  for(const [n,s] of [[5,1],[2,-1]])for(const [u,v] of pips[n])
    disk(k,x+u*span,y+v*span,z+s*face,radius(n),pip,d)
  for(const [n,s] of [[3,1],[4,-1]])for(const [u,v] of pips[n])
    button(k,x+s*face,y+v*span,z+u*span,radius(n),pip,d)
  for(const [n,s] of [[1,1],[6,-1]])for(const [u,v] of pips[n])
    k.cyl(x+u*span,y+s*face-d/2,z+v*span,radius(n),d,pip)
}

// A board game pawn with a round head and spread arms.
function meeple(k:Kit,x:number,y:number,z:number,h:number,c:Color) {
  const box=(u:number,v:number,w:number,t:number,tilt=0)=>k.box(x+u*h,y+v*h,z,w*h,t*h,.3*h,c,tilt)
  for(const s of both) {
    box(s*.19,0,.27,.32,-s*.16)
    box(s*.3,.44,.36,.2,s*.2)
  }
  box(0,.22,.42,.44)
  disk(k,x,y+.8*h,z,.2*h,c,.3*h)
}

export function entertainmentOffice({k,panes,shell,pivot,roofHatch}:OfficeTools):RoofHatch {
  shell({w:9,d:8,h:5.2,wall:violet,trim:milk,frame:brass,door:rose,footing:midnight,opening:3.6})

  // Velvet drapes in the shop windows, clear of the glazing bars.
  for(const s of both) {
    const u=s*3.235
    for(const v of both) {
      k.box(u+v*.56,1.7,4.95,.3,2.36,.1,rose)
      k.box(u+v*.56,2.4,4.97,.34,.13,.13,brass)
    }
    for(let i=-1;i<=1;i++)k.box(u+i*.46,3.62+.1*Math.abs(i),4.97,.45,.46,.1,i?rose:wine)
    // Gilded pilasters with a column of lamps beside the doorway.
    k.box(s*2.2,.67,4.84,.36,.3,.3,brass)
    k.box(s*2.2,.97,4.84,.28,3.2,.22,indigo)
    k.box(s*2.2,4.17,4.84,.36,.26,.3,brass)
    for(let i=0;i<6;i++)disk(k,s*2.2,1.3+i*.52,4.98,.085,i%2?milk:sun,.1)
  }

  // The marquee. Its underside is above the door leaves.
  k.box(0,4.46,4.99,6,.86,1.04,indigo)
  k.box(0,4.42,4.99,6.14,.13,1.14,brass)
  k.box(0,5.24,4.99,6.14,.13,1.14,brass)
  k.box(0,4.62,5.52,5.3,.56,.08,brass)
  panes.box(0,4.67,5.57,5.14,.46,.08,white)
  for(const s of both) {
    for(const u of [1.1,1.95])star(k,s*u,4.89,5.63,.17,milk,.05)
    k.box(s*2.99,4.62,4.99,.08,.56,.84,rose)
    for(const z of [4.76,5.22])button(k,s*3.05,4.9,z,.09,sun,.08)
  }
  star(k,0,4.9,5.66,.37,rose,.1)
  star(k,0,4.9,5.7,.23,brass,.1)
  for(let i=0;i<13;i++) {
    const x=-2.88+i*.48
    for(const y of [4.485,5.305])disk(k,x,y,5.6,.075,i%2?milk:sun,.11)
  }

  // Beads run around the cornice under the terrace.
  for(let i=0;i<13;i++)for(const s of both)
    button(k,s*4.79,4.98,-3.1+i*.6,.1,i%2?sun:rose,.12)
  for(let i=0;i<13;i++)disk(k,-3.6+i*.6,4.98,-3.79,.1,i%2?sun:rose,.12)
  for(const s of both)for(let i=0;i<3;i++)disk(k,s*(3.42+i*.45),4.98,4.79,.1,i%2?rose:sun,.12)

  ticketBooth(k,panes)
  // Rope barrier on the other side of the door.
  for(const x of [2.35,3.25,4.15]) {
    k.cyl(x,0,5.42,.22,.12,brass)
    k.cyl(x,.12,5.42,.07,1.02,brass)
    k.cyl(x,1.14,5.42,.12,.15,sun)
  }
  for(const x of [2.8,3.7])for(const s of both)
    beam(k,x+s*.42,1.02,x,.76,5.42,.1,.1,rose)
  rearWall(k)

  // Terrace, 10 by 9 cells.
  k.tile(0,5.2,.5,10,9,milk)
  for(const s of both) {
    for(let i=0;i<7;i++)k.stud(s*3.5,terrace,-3.5+i,milk)
    for(let i=0;i<4;i++)k.box(s*4.72,terrace,-3.7+i*2.1,.2,.82,.2,brass)
    k.box(s*4.72,terrace+.62,-.55,.13,.16,6.3,rose)
    k.box(s*4.72,terrace+.24,-.55,.09,.1,6.3,brass)
    for(let i=0;i<4;i++)k.cyl(s*4.72,terrace+.82,-3.7+i*2.1,.13,.14,sun)
  }
  k.box(0,terrace+.62,-3.7,9.3,.16,.13,rose)
  k.box(0,terrace+.24,-3.7,9.3,.1,.09,brass)
  for(const x of [-2.36,0,2.36]) {
    k.box(x,terrace,-3.7,.2,.82,.2,brass)
    k.cyl(x,terrace+.82,-3.7,.13,.14,sun)
  }

  // Stage house, 6 by 4 cells, with its boards two courses above the terrace.
  k.tile(0,terrace,-1,6,4,indigo,roof-terrace-.4)
  k.tile(0,roof-.4,-1,6,4,milk,.4)
  k.tile(0,terrace,2.5,6,3,oak,.4)
  for(let i=0;i<6;i++)k.box(-2.5+i,stage-.02,2.5,.95,.05,2.94,i%2?honey:butter)
  k.box(0,terrace+.05,4.03,5.9,.26,.1,rose)
  for(let i=0;i<6;i++) {
    const x=-2.5+i
    k.cyl(x,terrace,4.42,.27,.13,brass)
    k.cyl(x,terrace+.13,4.42,.16,.2,midnight,.25)
    panes.cyl(x,terrace+.33,4.42,.2,.08,white)
  }
  for(const s of both) {
    for(const z of [-2.1,-.1]) {
      button(k,s*3.02,6.95,z,.72,brass,.14)
      button(panes,s*3.08,6.95,z,.57,white,.12)
      k.box(s*3.14,6.91,z,.06,.08,1.12,milk)
      k.box(s*3.14,6.39,z,.055,1.12,.08,milk)
    }
    k.box(s*3.02,terrace,-1,.12,.32,3.9,rose)
  }
  proscenium(k,panes)
  meeple(k,0,stage+.03,2.75,1.5,sun)
  meeple(k,-1.05,stage+.03,2.2,1.12,jade)
  meeple(k,1.05,stage+.03,2.2,1.12,sky)

  // Dartboard on the back of the stage house.
  for(const [r,c] of [[1.02,ink],[.88,milk],[.68,rose],[.48,milk],[.28,jade],[.12,sun]] as const)
    disk(k,0,7,-3.02-(1.02-r)*.15,r,c,.12)

  // Attic, 4 by 3 cells, below the reminder lid.
  k.tile(0,roof,-1.5,4,3,rose,attic-roof)
  k.box(0,attic-.17,-1.5,4.08,.12,3.08,brass)
  for(const s of both)for(const z of [-2.5,-1.5,-.5])k.stud(s*1.5,attic-.01,z,rose)
  for(const x of [-.5,.5])k.stud(x,attic-.01,-2.5,rose)
  const hatch=roofHatch(k,0,attic+.4,-1,brass,.4)

  // Follow spots on the shoulders of the roof.
  for(const s of both) {
    k.tile(s*2.5,roof,-.5,1,1,midnight,.2)
    for(const z of [-1.5,-2.5])k.stud(s*2.5,roof-.01,z,milk)
    k.cyl(s*2.5,roof+.2,-.5,.16,.32,brass)
    pivot(s*2.5,roof+.52,-.5,p=>{
      p.box(0,0,0,.84,.12,.22,midnight)
      for(const v of both)p.box(v*.4,.04,0,.09,.6,.2,midnight)
      const tilt=.42,cos=Math.cos(tilt),sin=Math.sin(tilt)
      const tube=(from:number,len:number,r:number,c:Color,top=r)=>{
        const mid=from+len/2
        p.cyl(0,.5+sin*mid-len/2,cos*mid,r,len,c,top,0,half-tilt)
      }
      tube(-.5,.16,.2,midnight,.3)
      tube(-.36,.72,.32,violet)
      tube(.32,.16,.38,brass)
      tube(.46,.06,.3,butter)
    },(g,t)=>g.rotation.y=s*(.12+.42*Math.sin(t*Math.PI/6)))
  }

  // Dice on the west corner. The upper one spins on its point in a brass cup.
  die(k,-4,terrace+.93,4,1.86,white,rose)
  k.cyl(-4,7.46,4,.34,.24,brass,.5)
  const size=1.14, upright=new T.Quaternion().setFromUnitVectors(
    new T.Vector3(1,1,1).normalize(),new T.Vector3(0,1,0))
  const spin=new T.Quaternion(), up=new T.Vector3(0,1,0)
  pivot(-4,7.64+size*Math.sqrt(3)/2,4,p=>die(p,0,0,0,size,rose,white),
    (g,t)=>g.quaternion.copy(spin.setFromAxisAngle(up,t*Math.PI/4)).multiply(upright))
  tiles(k)
  return hatch
}

// Horseshoe arch around the stage, with drapes and a night sky backdrop.
function proscenium(k:Kit,panes:Kit) {
  const n=14
  function ring(inner:number,outer:number,from:number,to:number,c:Color) {
    const r=(inner+outer)/2, h=outer-inner, w=2*outer*Math.tan(half/n)+.01
    for(let i=0;i<n;i++) {
      const a=(i+.5)*Math.PI/n
      k.box(r*Math.cos(a),archY+r*Math.sin(a)-h/2,(from+to)/2,w,h,to-from,c,a-half)
    }
    for(const s of both)k.box(s*r,stage,(from+to)/2,h,archY-stage+.05,to-from,c)
  }
  disk(k,0,archY,.52,2.5,indigo,1)
  disk(panes,0,archY,1.06,2.2,white,.1)
  panes.box(0,stage,1.055,4.2,1.1,.1,white)
  ring(2.2,2.62,.9,2.4,brass)
  ring(2,2.24,.9,2.22,milk)
  // Lamps on the face of the arch.
  for(let i=0;i<=n;i++) {
    const a=i*Math.PI/n
    disk(k,2.41*Math.cos(a),archY+2.41*Math.sin(a),2.42,.105,i%2?white:rose,.12)
  }
  for(const s of both) {
    for(const y of [6.3,6.66])disk(k,s*2.41,y,2.42,.105,y>6.5?white:rose,.12)
    k.box(s*2.8,terrace+.4,1.6,.4,1.7,1.2,indigo)
    k.box(s*2.8,7.7,1.6,.46,.2,1.28,brass)
    // Gathered side drapes.
    for(let i=0;i<4;i++) {
      const x=1.86-i*.27, top=archY+Math.sqrt(4-x*x)-.04
      k.box(s*x,stage+.03+i*.1,1.72-i*.05,.29,top-stage-.03-i*.1,.3,i%2?wine:rose)
    }
    k.box(s*1.5,6.82,1.72,.98,.15,.4,brass)
  }
  // Scalloped pelmet.
  for(let i=-2;i<=2;i++) {
    const x=i*.5, top=archY+Math.sqrt(4-(Math.abs(x)+.1)**2), drop=.5+.1*Math.abs(i)
    k.box(x,top-drop,1.98,.5,drop,.16,i%2?wine:rose)
    k.box(x,top-drop-.05,1.99,.44,.1,.19,brass)
  }
  for(const [x,y,r] of [[-.72,7.5,.17],[.05,7.95,.2],[.74,7.55,.15]])star(k,x,y,1.13,r,sun,.06)
  // Crest standing on the crown of the arch.
  k.box(0,9.5,2,.9,.16,.6,brass)
  star(k,0,9.52,2.46,.56,sun,.2)
  star(k,0,9.52,2.56,.32,milk,.14)
}

// One-dot and bamboo mahjong tiles on the east corner.
function tiles(k:Kit) {
  k.box(4,terrace,4,1.9,.34,1.9,jade)
  k.box(4,terrace+.33,4,1.88,.55,1.88,white)
  const y=terrace+.88
  k.box(4,y,3.62,1.5,2.12,.4,jade)
  k.box(4,y,4.06,1.5,2.12,.56,white)
  const cy=y+1.06
  disk(k,4,cy,4.35,.66,jade,.06)
  disk(k,4,cy,4.38,.53,white,.06)
  for(let i=0;i<8;i++)disk(k,4+.38*Math.cos(i*Math.PI/4),cy+.38*Math.sin(i*Math.PI/4),4.4,.1,i%2?jade:rose,.06)
  disk(k,4,cy,4.42,.2,rose,.06)
  // Bamboo sticks on the front edge of the lying tile.
  for(let i=-2;i<=2;i++)k.box(4+i*.32,terrace+.42,4.95,.13,.36,.05,i%2?rose:jade)
}

function ticketBooth(k:Kit,panes:Kit) {
  const x=-3.38,z=5.4
  k.box(x,0,z,2,.2,.72,midnight)
  for(let i=0;i<6;i++)k.box(x-.75+i*.3,.18,z,.29,1.02,.58,i%2?milk:rose)
  k.box(x,1.18,z,2,.14,.74,brass)
  k.box(x,1.3,z-.2,1.7,1.4,.2,indigo)
  for(const s of both)k.box(x+s*.82,1.3,z+.02,.17,1.42,.5,brass)
  panes.box(x,1.36,z+.02,1.5,1.22,.24,white)
  k.box(x,1.32,z+.16,.52,.36,.08,milk)
  k.box(x,1.32,z+.21,.34,.24,.04,ink)
  k.box(x,2.68,z,2.02,.16,.74,brass)
  // Striped hood rising in two steps to a ball.
  for(let i=0;i<6;i++)k.box(x-.75+i*.3,2.82,z,.29,.3,.64,i%2?milk:rose)
  k.box(x,3.1,z,1.3,.24,.52,indigo)
  k.box(x,3.32,z,.7,.12,.44,brass)
  star(k,x,3.5,z+.18,.24,sun,.12)
  // A strip of tickets on the counter.
  k.box(x-.6,1.31,z+.28,.3,.05,.18,sun)
}

// Game board and two card posters on the back of the ground floor.
function rearWall(k:Kit) {
  const z=-3.53
  k.box(0,.86,z,3.5,3.5,.14,brass)
  k.box(0,1.01,z-.05,3.2,3.2,.12,white)
  const cell=1.06
  for(const [u,v,c] of [[-1,1,rose],[1,1,sky],[-1,-1,sun],[1,-1,jade]] as const) {
    k.box(u*cell,2.61+v*cell-.5,z-.1,1,1,.1,c)
    disk(k,u*cell,2.61+v*cell,z-.15,.36,white,.08)
    disk(k,u*cell,2.61+v*cell,z-.18,.2,c,.08)
  }
  for(let i=-1;i<=1;i++)for(const s of both) {
    k.box(i*.33,2.61+s*.78-.13,z-.1,.27,.27,.08,i?mint:s>0?sky:sun)
    k.box(i*.33,2.61+s*1.3-.13,z-.1,.27,.27,.08,i?mint:s>0?sky:sun)
    k.box(s*.78,2.61+i*.33-.13,z-.1,.27,.27,.08,i?mint:s>0?jade:rose)
    k.box(s*1.3,2.61+i*.33-.13,z-.1,.27,.27,.08,i?mint:s>0?jade:rose)
  }
  star(k,0,2.61,z-.12,.36,brass,.12)
  for(const s of both) {
    const x=s*2.85
    k.box(x,1.3,z,1.5,2.6,.14,brass)
    k.box(x,1.42,z-.05,1.28,2.36,.12,s<0?milk:indigo)
    if(s<0) {
      // Heart.
      for(const v of both)disk(k,x+v*.2,2.76,z-.12,.27,rose,.1)
      k.box(x,2.32,z-.12,.52,.52,.1,rose,Math.PI/4)
    }else k.box(x,2.2,z-.12,.78,.78,.1,sun,Math.PI/4)
    for(const v of both)k.box(x+v*.42,v>0?3.4:1.6,z-.12,.18,.18,.08,s<0?rose:sun,Math.PI/4)
  }
}
