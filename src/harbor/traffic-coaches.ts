import type { Kit } from './bricks'
import { type CarBody, chrome, cream, greenhouse, pins, sides, trim } from './traffic-body'

const teal=0x079d91,blue=0x2057b9,yellow=0xffb618,red=0xd63028

// Both bays board at the midpoint of the outer side. Keep the paired
// doors between the wheel arches and the step above the chassis sill.
function saloon(k:Kit,paint:number,post:number,tint:number,roof:number,sill:number,front=1.94,run=0){
  k.box(0,1.35,0,4,sill-1.35,2,paint)
  greenhouse(k,-1.94,front,roof,0,run,tint,post,sill)
  for(const s of sides){
    for(const x of [-1.17,(front+.45)/2])k.box(x,sill,s*.9,.095,roof-sill,.11,post)
    k.box(front+run,1.57,s*1.045,.16,.28,.31,post)
    k.box(0,.59,s*1.01,.9,roof-.59,.14,trim)
    for(const x of [-.2,.2]){
      k.box(x,.71,s*1.08,.34,roof-.8,.06,tint)
      k.box(x,1.29,s*1.11,.35,.095,.04,chrome)
    }
    k.box(0,.53,s*1.07,.94,.09,.22,chrome)
  }
}

// Low-floor city bus with a destination panel and a vented roof unit.
function cityBus(k:Kit){
  saloon(k,teal,cream,0x34657c,2.61,1.49)
  k.box(0,2.61,0,4,.21,2,cream)
  k.box(1.96,2.41,0,.12,.35,1.52,trim)
  k.box(2.03,2.49,0,.05,.18,1.27,0xffb426)
  for(const s of sides){
    k.box(0,1.34,s,3.96,.14,.065,cream)
    pins(k,s*1.5,2.82,cream)
  }
  k.box(0,2.82,0,1.98,.29,1.51,teal)
  for(const x of [-.65,-.32,0,.32,.65])k.box(x,3.1,0,.14,.055,1.19,trim)
}

// High-floor touring coach with a raked windscreen, raised glass
// skylight and luggage hatches below the passenger windows.
function tourBus(k:Kit){
  saloon(k,blue,trim,0x5296b1,2.8,1.8,1.58,.36)
  k.box(-.19,2.8,0,3.62,.18,2,cream)
  k.box(0,2.98,0,1.99,.29,1.7,0x325879)
  k.box(0,3.27,0,2,.12,1.82,blue)
  pins(k,-1.5,2.98,cream)
  for(const x of [-.5,.5])pins(k,x,3.39,blue)
  for(const s of sides){
    k.box(0,1.71,s,3.96,.09,.06,cream)
    for(const x of [-1.23,1.23]){
      k.box(x,1.19,s,1.4,.46,.075,0x3382d4)
      k.box(x,1.51,s*1.045,.3,.07,.05,chrome)
    }
  }
}

// Vintage sightseeing coach with a split windscreen and a cream
// chevron between the round headlamps.
function vintageBus(k:Kit){
  saloon(k,yellow,cream,0x407889,2.6,1.53)
  k.box(1.94,1.53,0,.1,1.07,.1,cream)
  k.box(.035,2.6,0,4.14,.14,2.07,cream)
  k.box(0,2.74,0,3.85,.1,1.84,cream)
  k.cyl(2.07,1.17,0,.125,.085,chrome,.125,-Math.PI/2)
  for(const s of sides){
    k.box(2.015,1.31,s*.44,.07,.12,.96,cream,0,-s*.34)
    k.box(0,1.31,s,3.96,.22,.065,cream)
    pins(k,s*1.5,2.84,cream)
  }
  // Strap two cases to a central rack, leaving the rear clear of the lamp.
  for(const s of sides){
    const x=s*.46
    k.box(x,2.84,0,.23,.13,1.72,chrome)
    k.box(0,2.96,s*.81,2,.13,.1,chrome)
    k.box(s*.95,2.96,0,.09,.13,1.58,chrome)
    k.box(x,2.97,0,.84,.34,1.36,s<0?0xa5572d:teal)
    for(const z of [-.39,.39])k.box(x,2.965,z,.86,.37,.1,0x673823)
  }
}

// Open sightseeing deck: two seats per row, rails along both sides
// and a taller wind guard at the front.
function sightseeingBus(k:Kit){
  saloon(k,red,cream,0x366685,2.46,1.49)
  k.box(0,2.46,0,4,.19,2,cream)
  for(const s of sides){
    k.box(0,2.65,s*.93,4,.38,.14,red)
    k.box(.5,3.25,s*.93,3,.09,.13,chrome)
    for(const x of [-.94,.5,1.93])k.box(x,3.03,s*.93,.11,.22,.11,chrome)
    k.box(-1.5,3.03,s*.93,1,.09,.13,chrome)
    k.box(s*1.93,2.65,0,.14,.38,1.75,red)
  }
  // A recessed landing with lower rails clears the overhead bay lamp.
  k.box(-1.48,2.65,0,.82,.05,1.62,trim)
  for(const z of [-.59,-.19,.21,.61])k.box(-1.48,2.7,z,.8,.04,.08,chrome)
  for(const x of [-.5,.5,1.5]){
    for(const s of sides){
      k.box(x,2.65,s*.5,.77,.21,.7,0xb22426)
      k.box(x-.38,2.83,s*.5,.13,.53,.72,red)
    }
    pins(k,x,2.86,red)
  }
  k.box(1.94,3.03,0,.12,.52,1.76,0x689eb3)
  k.box(-1.93,3.03,0,.12,.09,1.76,chrome)
}

export const coaches:readonly CarBody[]=[
  {paint:teal,build:cityBus},
  {paint:blue,build:tourBus},
  {paint:yellow,build:vintageBus,round:true},
  {paint:red,build:sightseeingBus},
]
