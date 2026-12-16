import { beltX as mid, beltSpan, beltZ, conveyorMotion } from './conveyor'
import { Kit } from './bricks'
import { Line, ground, ink, cream, mint, gold, smooth, wheel } from './line-parts'
import { lineSign } from './line-sign'

const steel = 0x758595, chrome = 0xd0e4ea
const colors: Record<string, number> = {
  I: 0x148e81, IL: 0x519ac4, IF: 0x2363ad, IM: 0xa55638,
  P: 0xd73935, PL: 0xef7c35, PF: 0x146895, PM: 0x5e6074, PD: 0xc84576, PT: 0x8152aa,
}

export function machine(line: Line, kind: string, inputs: string[]) {
  const k = line.base, packing = kind[0]==='P'
  const color = colors[kind] ?? colors[kind[0]]
  const code=(line.id||kind).split('').reduce((a,c)=>(a*33+c.charCodeAt(0))>>>0,17)
  const period=3.4+((code>>3)%13)*.1
  ground(k,0xd6c6ad,steel,(_x,z) => z!==0)
  // A four-wide engine block and two stepped radiator pods share the
  // six-column bed. The outlets face forward rather than into the lenses.
  k.tile(mid,.4,-2,beltSpan,3,ink,.54)
  k.tile(mid,.94,-2,4,3,color,2.14)
  k.tile(mid,3.08,-2,4,3,cream,.3)
  for (let x=-2;x<=1;x++) {
    for (let z=-3;z<=-1;z++) {
      if (!packing && Math.abs(x-mid)<1 && z===-1) continue
      k.stud(x,3.37,z,cream)
    }
  }
  for (const x of [-3,2]) {
    k.tile(x,.94,-2,1,3,color,1.87)
    k.tile(x,2.81,-2,1,3,cream,.3)
    k.studs(x,3.1,-1.5,1,2,cream)
    k.box(x,1.22,-.5,.84,1.35,.16,cream)
    for (let i=0;i<4;i++) k.box(x,1.39+.28*i,-.396,.65,.13,.09,ink)
    k.cyl(x,3.11,-3,.44,.28,ink)
    k.cyl(x,3.39,-3,.31,1.12,steel)
    k.cyl(x,3.96,-3,.32,.25,cream)
    k.cyl(x,4.51,-3,.41,.22,color)
    k.cyl(x,4.73,-3,.27,.04,ink)
  }

  // End bearings and the two runs of rollers end before the side channel.
  for (const x of [-3,2]) {
    k.tile(x,.4,beltZ,1,2,steel,.4)
    k.box(x,.8,beltZ,.94,.11,1.6,steel)
  }
  k.box(mid,.91,beltZ,beltSpan-.03,.43,1.78,ink)
  for (const s of [-1,1]) {
    k.box(mid,1.12,beltZ+s*.86,beltSpan-.16,.22,.13,color)
    for (let i=-3;i<=2;i++) {
      wheel(k,i,1.14,beltZ+s*.9,.33,.14,chrome)
      wheel(k,i,1.14,beltZ+s*.98,.14,.05,ink)
    }
  }
  const pitch=(beltSpan-.6)/10, width=pitch-.1, run=5*pitch
  const belt = new Kit(), end = new Kit()
  for (let i=0;i<10;i++) belt.box(i*pitch,0,0,width,.12,1.62,steel)
  end.box(0,0,0,width,.12,1.62,steel)
  const chain = line.part(belt,mid-run,1.34,beltZ)
  // Clip the two end slats to the deck. At the pitch boundary the full
  // incoming slat exactly replaces the first slat of the next cycle.
  const incoming=line.id ? line.part(end,mid-run,1.34,beltZ) : null
  const outgoingSlat=line.part(end,mid+run,1.34,beltZ)
  function moveBelt(offset:number){
    chain.position.x=mid-run+offset
    const enter=Math.max(0,width-pitch+offset)
    const leave=Math.max(0,width-offset)
    // Park fully retracted slats inside the dark deck, keeping the same
    // instance slots for every other machine throughout each revolution.
    if(incoming){
      incoming.position.x=mid-run+(enter ? -(width-enter)/2 : pitch)
      incoming.position.y=enter ? 1.34 : 1.05
      incoming.scale.x=enter ? enter/width : 1
    }
    outgoingSlat.position.x=mid+run+(leave ? (width-leave)/2 : -pitch)
    outgoingSlat.position.y=leave ? 1.34 : 1.05
    outgoingSlat.scale.x=leave ? leave/width : 1
  }
  conveyorMotion(line, inputs, pitch, moveBelt)

  // The housing bridges the two conveyor rows. A fixed service step
  // takes the former front sill and supports the press or flywheel.
  k.tile(mid,.4,0,4,1,color,2.75)
  k.tile(mid,3.15,1,3,3,color,.33)
  k.box(mid,1.48,beltZ,.46,1.67,1.94,ink)
  k.box(mid,1.48,2.3,2.82,1.67,.36,color)
  for (const x of [mid-1,mid+1]) {
    k.box(x,1.48,.42,.4,1.67,.14,cream)
    k.box(x,1.48,2.3,.4,1.67,.39,cream)
    k.box(x,1.48,2.1,.42,1.55,.13,ink)
    k.box(x,3.03,beltZ,.42,.12,1.84,ink)
    k.box(x,3.19,2.46,.42,.2,.13,cream)
  }
  k.tile(mid,.4,3,beltSpan,1,steel,.25)
  for (const x of [-3,2]) {
    k.stud(x,.64,3,steel)
    k.box(x,.45,3.476,.64,.12,.036,chrome)
  }
  k.tile(mid,.65,3,4,1,ink,.33)
  k.box(mid,.98,2.98,3,.5,.91,color)
  if (packing) {
    // Chrome work bed with two latches and a recessed press shoe.
    k.box(mid,1.05,3.45,1.81,.32,.05,steel)
    for (const x of [mid-1.18,mid+1.18]) wheel(k,x,1.22,3.45,.13,.05,chrome)
    k.tile(mid,1.48,3,3,1,ink,.18)
    for (const x of [mid-1,mid+1]) k.box(x,1.66,3,.35,1.82,.45,cream)
    k.box(mid,1.66,2.56,1.95,1.82,.18,ink)
    k.box(mid,1.66,3,1.78,.43,.36,steel)
    k.box(mid,2.09,3,1.55,.12,.4,chrome)
    k.tile(mid,3.48,beltZ,3,4,cream,.42)
    k.tile(mid,3.9,1,3,3,color,.65)
    k.tile(mid,4.55,1,4,3,cream,.22)
    for (let x=-2;x<=1;x++) {
      for (let z=0;z<=2;z++) if (Math.abs(x-mid)>1 || z===0) k.gridStud(x,4.76,z,cream)
    }
    lineSign(line,'P',mid,4.763,2,color)
    k.box(mid,3.9,3,2.86,.65,.82,color)
    k.cyl(mid,4.77,1,.48,.45,color)
    k.stud(mid,5.21,1,gold)
    for (let i=-1;i<=1;i++) wheel(k,mid+i,4.2,3.44,.17,.1,i===0 ? mint : gold)
    const ram = new Kit()
    ram.cyl(0,.31,0,.15,1.1,chrome)
    ram.box(0,.1,0,1.54,.28,.4,steel)
    ram.box(0,0,0,1.39,.13,.37,gold)
    const press = line.part(ram,mid,3.04,3)
    line.actions.push(t => {
      const f = t/period % 1
      press.position.y = 3.04-.83*(smooth(f,.25,.4)-smooth(f,.44,.59))
    })
  } else {
    // A slotted intake beneath the drive wheel and a two-stud bearing cap.
    k.box(mid,1.04,3.45,2.43,.36,.05,ink)
    for (let i=-3;i<=3;i++) k.box(mid+.32*i,1.08,3.477,.14,.27,.04,chrome,-.28)
    k.cyl(mid,3.38,-1,.48,1.46,0xe69544,1.19)
    k.cyl(mid,4.84,-1,1.26,.2,gold)
    k.cyl(mid,5.04,-1,1.08,.045,0x774333)
    // The wheel reaches y=4.20 and starts at z=2.47. Stop the cap
    // at z=2.46 and carry the sign just above the rim.
    k.box(mid,3.473,beltZ,1.974,.757,1.92,color)
    for (const x of [mid-.5,mid+.5]) k.gridStud(x,4.227,1,color)
    lineSign(line,'I',mid,4.23,2,color)
    wheel(k,mid,2.94,2.64,1.26,.34,color)
    wheel(k,mid,2.94,2.83,1.11,.21,cream)
    wheel(k,mid,2.94,2.95,.92,.13,ink)
    const hub = new Kit()
    for (let i=0;i<3;i++) hub.box(0,-.12,0,1.76,.24,.16,gold,i*Math.PI/3)
    wheel(hub,0,0,.1,.37,.19,0xce6a23)
    wheel(hub,0,0,.21,.2,.12,chrome)
    const rotor = line.part(hub,mid,2.94,3.11)
    line.actions.push(t => {rotor.rotation.z = -2.12*t})
  }
}
