import type { Kit } from './bricks'
import { type CarBody, cream, chrome, trim, sides, pins, greenhouse } from './traffic-body'

const pink=0xff739a,blue=0x149ee7,lime=0x9ecd41,orange=0xff862e,lilac=0xb191ff

function threeDoor(k:Kit){
  greenhouse(k,-1.2,.05,2.1,.48,.65,0x467896,pink)
  k.box(-.57,2.1,0,1.42,.16,1.95,cream)
  pins(k,-.5,2.26,cream)
  k.box(1.38,1.36,0,1.22,.09,1.94,pink)
  pins(k,1.5,1.45,pink)
  k.box(-1.87,1.36,0,.24,.1,1.92,pink)
  k.box(-2.01,1.22,0,.07,.08,.46,trim)
  k.box(2.01,1.25,0,.08,.085,.72,cream)
  for(const s of sides){
    k.box(-.76,1.36,s*.917,.1,.74,.075,trim)
    k.box(-.59,1.23,s,.24,.072,.06,chrome)
    k.box(.42,1.47,s*1.045,.2,.16,.32,cream)
  }
}

function fiveDoor(k:Kit){
  greenhouse(k,-1.45,.4,2.17,.38,.58,0x365570,blue)
  k.box(-.57,2.17,0,2.12,.14,1.96,blue)
  pins(k,-.5,2.31,blue)
  k.box(-1.64,2.175,0,.055,.065,.83,0xe73124)
  k.box(1.52,1.36,0,.94,.08,1.95,blue)
  k.box(2.01,1.264,0,.075,.056,1.67,chrome)
  for(const s of sides){
    k.box(-.43,1.425,s*.917,.14,.745,.08,trim)
    k.box(-.5,1.36,s*.921,2.25,.065,.11,chrome)
    for(const x of [-1.32,-.21])k.box(x,1.23,s,.21,.067,.06,chrome)
    k.box(.72,1.49,s*1.05,.23,.15,.32,blue)
  }
}

function tallKei(k:Kit){
  greenhouse(k,-1.87,.89,2.46,.035,.25,0x518596,lime)
  k.box(-.46,2.46,0,2.96,.18,1.98,trim)
  for(const x of [-1.5,.5])pins(k,x,2.64,trim)
  k.box(1.6,1.36,0,.78,.18,1.96,lime)
  k.box(2,1.32,0,.08,.115,1.82,trim)
  k.box(-2,1.26,0,.08,.078,1.72,chrome)
  for(const s of sides){
    k.box(-.39,1.36,s*.914,.17,1.1,.09,trim)
    k.box(-1.54,1.36,s*.915,.09,1.1,.08,lime)
    for(const x of [-.55,-.22])k.box(x,1.19,s,.09,.14,.056,trim)
    k.box(.97,1.56,s*1.04,.19,.23,.32,trim)
  }
}

function retroHatch(k:Kit){
  greenhouse(k,-1.35,.25,2.12,.44,.49,0x4a829a,orange)
  k.box(-.55,2.12,0,1.84,.075,1.97,chrome)
  // Rounded ends on a short contrasting roof.
  k.box(-.55,2.195,0,1.52,.23,1.93,cream)
  for(const x of [-1.31,.21])k.cyl(x,1.36,0,.115,1.9,cream,.115,0,Math.PI/2)
  pins(k,-.5,2.425,cream)
  k.box(1.4,1.36,0,1.18,.13,1.84,orange)
  k.box(1.4,1.49,0,1.04,.047,1.12,orange)
  k.cyl(2.035,1.26,0,.066,.07,chrome,.066,-Math.PI/2)
  for(const s of sides){
    k.box(-.8,1.36,s*.919,.11,.76,.09,cream)
    k.box(0,1.266,s,3.87,.055,.058,cream)
    k.box(-.63,1.19,s,.21,.063,.055,chrome)
    k.box(.51,1.51,s*1.04,.2,.155,.32,chrome)
  }
}

function electricHatch(k:Kit){
  const glass=0x354969
  greenhouse(k,-1.24,.04,2.34,.68,1.48,glass,trim)
  k.box(-.6,2.34,0,1.42,.125,1.64,glass)
  k.box(1.78,1.36,0,.42,.07,1.94,lilac)
  k.box(2.015,1.28,0,.08,.061,1.8,0xb7f3ff)
  k.box(-2.01,1.155,0,.08,.065,.95,0xe73142)
  for(const s of sides){
    k.box(-.6,2.34,s*.9,1.44,.105,.16,lilac)
    k.box(-.59,1.354,s*.916,.105,.992,.081,trim,-.15)
    for(const x of [-1.35,-.43])k.box(x,1.24,s,.24,.048,.035,trim)
    k.box(.95,1.525,s*1.048,.22,.125,.33,lilac)
  }
}

export const city:readonly CarBody[]=[
  {paint:pink,build:threeDoor,round:true},
  {paint:blue,build:fiveDoor},
  {paint:lime,build:tallKei},
  {paint:orange,build:retroHatch,round:true},
  {paint:lilac,build:electricHatch},
]
