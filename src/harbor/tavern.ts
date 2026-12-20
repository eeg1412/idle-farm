import { Group } from 'three'
import { Kit, release } from './bricks'
import { mountInnSign } from './inn-sign'
import { lawnLamp, signLamp, signLampFace, type LampView } from './line-light'
import { boardEdge as edge, boardWidth } from './plot-grid'
import { tavernDoorHeight as lintel, tavernDoorWidth, tavernDoorZ } from './tavern-layout'

// The harbour's plaster and stone, blue tile courses and varnished shop doors.
const milk = 0xfff5dc, white = 0xfffef3, butter = 0xffdc86, stone = 0x9098a4, slate = 0x47576b
const blue = 0x1269ce, sky = 0x179cea, navy = 0x18385a, pane = 0x318bc2
const oak = 0xb85a25, cedar = 0x753522, honey = 0xeb923b, brass = 0xffcb45
const sides = [-1, 1], half = tavernDoorWidth / 2
const front = tavernDoorZ-.5, back = -edge

// Fit the town shell's inset glass, projecting sill and cap to the one- and
// two-stud bays. Only the joinery extends past the wall's outer face.
function windowBay(k: Kit, glass: Kit, x: number, z: number, dx: number, dz: number, span: number) {
  const w = dx ? 1 : span, d = dz ? 1 : span
  k.tile(x,.4,z,w,d,butter,lintel-.4)
  const width = span-.23
  function frame(kit: Kit, u: number, y: number, relief: number, length: number, h: number, depth: number, color: number) {
    kit.box(x+dx*(.5+relief)+dz*u,y,z+dz*(.5+relief)-dx*u,
      dx ? depth : length,h,dz ? depth : length,color)
  }
  frame(k,0,1.02,.005,width+.16,2.05,.15,navy)
  frame(glass,0,1.16,.1,width-.07,1.79,.072,pane)
  frame(k,0,1.15,.145,.095,1.81,.075,white)
  frame(k,0,2.19,.145,width,.105,.075,white)
  frame(k,0,.91,.075,width+.21,.2,.37,milk)
  frame(k,0,3.01,.06,width+.21,.18,.29,milk)
  if (dz) for (const s of sides) {
    k.flat(x+s*width*.22,2.47,z+dz*.642,.073,.37,.009,0xa2def1,-.52)
  }
}

function shell(k: Kit, glass: Kit) {
  // The cedar backing shows through the joints. Finish the planks, sill
  // and wall footings at .033, below both in-swinging leaves.
  k.tile(0,0,0,boardWidth,boardWidth,cedar,.023)
  function lay(x: number, z: number, w: number, d: number, color: number) {
    k.flat(x,.016,z,w-.026,.017,d-.026,color)
  }
  function footing(x: number, z: number, w: number, d: number) {
    lay(x,z,w,d,slate)
    k.tile(x,.04,z,w,d,stone,.36)
  }
  for (let z=back+1;z<front;z++) {
    const side = z%2 ? 1 : -1
    lay(side*1.5,z,2,1,0xefa654)
    lay(-side,z,3,1,0xffcd7e)
  }
  lay(0,front,tavernDoorWidth,1,oak)
  footing(0,back,boardWidth,1)
  k.tile(0,.4,back,1,1,butter,lintel-.4)
  for (const s of sides) {
    const x = s*edge
    footing(x,0,1,boardWidth-2)
    footing(s*(half+1),front,2,1)
    k.tile(x,.4,0,1,1,butter,lintel-.4)
    for (const end of [back,front]) k.tile(x,.4,end,1,1,milk,lintel-.4)
    // Stagger the corner stones on each return and carry the bed joints
    // through the exposed plaster between the windows.
    for (let i=0;i<4;i++) {
      const y = .4+i*.8, span = i%2 ? 1 : .73
      k.flat(s*(edge+.5),y,0,.045,.034,boardWidth-2,stone)
      for (const t of sides) {
        k.box(s*(edge+.5-span/2),y,t*(edge+.48),span-.025,.765,.19,white)
        k.box(s*(edge+.48),y,t*(edge+.5-span/2),.19,.765,span-.025,white)
        k.flat(s*(edge+.505),y,t*(i%2 ? 1.5 : .5),.033,.8,.035,stone)
      }
    }
    windowBay(k,glass,s*(half+.5),front,0,1,1)
    windowBay(k,glass,s*1.5,back,0,-1,2)
    for (const z of [-1.5,1.5]) windowBay(k,glass,x,z,s,0,2)
    k.tile(x,lintel,0,1,boardWidth-2,milk)
    k.box(s*(half+.075),.04,tavernDoorZ,.15,lintel-.04,.15,navy)
    // Stripe and valance end at the jamb, clear of the in-swinging doors.
    for (const u of [edge-1,edge]) {
      const color = u===edge ? blue : white
      k.box(s*u,3.39,tavernDoorZ+.15,.985,.21,.71,color,0,.26)
      k.box(s*u,3.13,tavernDoorZ+.47,.98,.3,.15,color)
    }
  }
  for (const z of [back,front]) k.tile(0,lintel,z,boardWidth,1,milk)
}

function pitched(k: Kit) {
  // The same sloping underlay, staggered tiles and contrasting bargeboards
  // as the town shops. A single stud-wide ridge fits this odd-width board.
  const base = lintel+.4, rise = 1.44, run = boardWidth/2
  const pitch = Math.atan2(rise,run), length = Math.hypot(run,rise)
  k.tile(0,base,0,boardWidth,boardWidth,navy,.2)
  for (const z of [back,front]) {
    k.tile(0,base+.2,z,5,1,butter,.39)
    k.tile(0,base+.59,z,3,1,butter,.39)
  }
  k.tile(0,base+.98,0,1,boardWidth,milk,.42)
  for (const s of sides) {
    const angle = -s*pitch
    k.box(s*run/2,base+rise/2-.22,0,length-.12,.26,boardWidth-.28,blue,angle)
    for (let row=1;row<=edge;row++) {
      const y = base+rise*(1-row/run)
      // Project each mortar line to a half-cell on the board, with the
      // longer tile alternating between the centre and the rear course.
      const spans = row%2 ? [2,3,2] : [3,2,2]
      let joint = -run
      for (const span of spans) {
        const z = joint+span/2
        const color = row===2 && z<0 || row===1 && z>1 ? sky : blue
        k.box(s*row,y-.035,z,1/Math.cos(pitch)-.025,.25,span-.026,color,angle)
        joint += span
      }
    }
    for (const t of sides) {
      k.box(s*run/2,base+rise/2-.25,t*(run-.08),length-.2,.51,.21,white,angle)
    }
  }
  k.tile(0,base+1.4,0,1,boardWidth,sky)
  for (let z=back;z<=front;z++) k.gridStud(0,base+1.79,z,sky)
}

// Both hoods fit below the crown and flank the decal even from above.
const signY = 4.84, signZ = tavernDoorZ+.4
const faceWidth = 2.64, faceHeight = 2.11, lampX = 1.22, lampY = 1.01
const signPaint = signLampFace(faceWidth,faceHeight,lampX,lampY)
function storefront(root: Group, k: Kit, view: LampView) {
  const face = new Kit(), glass = new Kit()
  k.box(0,signY-1.175,signZ-.32,2.92,2.35,.38,blue)
  face.box(0,signY-faceHeight/2,signZ-.09,faceWidth,faceHeight,.13,0x102344)
  k.box(0,lintel,signZ-.26,3.12,.19,.5,brass)
  for (const s of sides) {
    k.cyl(s*1.19,signY-.055,signZ-.026,.071,.11,brass,.071,0,Math.PI/2)
    const x = s*lampX, y = signY+lampY
    k.box(x,y-.14,signZ-.1,.19,.23,.2,navy)
    k.box(x,y+.06,signZ-.03,.4,.095,.29,blue)
    glass.box(x,y-.07,signZ+.045,.3,.14,.13,0xffebbc)
  }
  signLamp(root,face,glass,view,signPaint)
}

// Both leaves swing into the inn. Keep the back of each door clear of
// the jamb and the brass pulls within the .095 hinge radius when open.
function doorLeaf(side: number, view: LampView) {
  const k = new Kit(), glass = new Kit()
  const inward = -side, center = inward*half/2
  k.box(center,.04,.027,half-.024,lintel-.09,.05,oak)
  for (const y of [.16,1.23,3.29]) k.box(center,y,.055,half-.12,.14,.014,honey)
  k.box(center,.4,.055,half-.32,.69,.014,cedar)
  k.box(center,.49,.065,half-.48,.51,.012,oak)
  k.box(center,1.86,.055,half-.32,1.31,.014,navy)
  glass.box(center,1.97,.065,half-.49,1.09,.012,pane)
  k.flat(center,1.95,.074,.085,1.13,.014,honey)
  k.flat(center,2.47,.074,half-.47,.09,.013,honey)
  for (const y of [.42,2.82]) k.cyl(0,y,0,.095,.41,brass)
  for (const y of [1.51,1.87]) k.cyl(inward*1.25,y,.066,.077,.032,brass,.077,0,Math.PI/2)
  k.box(inward*1.25,1.58,.084,.105,.4,.02,brass)
  const leaf = k.build()
  lawnLamp(leaf,glass,view)
  leaf.name = side<0 ? 'tavern-door-left' : 'tavern-door-right'
  leaf.userData.motion = true
  leaf.position.set(side*half,0,tavernDoorZ)
  return leaf
}

export function tavern(view: LampView) {
  const k = new Kit(), glass = new Kit()
  shell(k,glass)
  pitched(k)
  const root = new Group(), left = doorLeaf(-1,view), right = doorLeaf(1,view)
  storefront(root,k,view)
  root.add(k.build(),left,right)
  lawnLamp(root,glass,view)
  const disposeSign = mountInnSign(root,0,signY,signZ,1.98)
  function setDoorOpen(fraction: number) {
    const angle = Math.max(0,Math.min(1,fraction))*Math.PI/2
    left.rotation.y = angle
    right.rotation.y = -angle
  }
  return { root, setDoorOpen, dispose: () => { disposeSign(); release(root) } }
}
