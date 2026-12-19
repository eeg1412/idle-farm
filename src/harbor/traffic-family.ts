import type { Kit } from './bricks'
import { type CarBody, cream, chrome, trim, sides, pins, greenhouse } from './traffic-body'

const coral=0xf45140,lime=0x9ecc34,mint=0x3dd3bc,azure=0x277ed5,honey=0xffae26

function sportEstate(k:Kit){
  greenhouse(k,-1.44,.56,1.94,.48,.56,0x345f78,trim)
  k.box(-.48,1.94,0,2.21,.14,1.94,coral)
  k.box(.21,2.08,0,.69,.045,1.51,0x25465c)
  pins(k,-.5,2.08,coral)
  pins(k,1.5,1.36,coral)
  for(const s of sides){
    k.box(-1.06,1.35,s*.9,.13,.61,.1,coral,-.33)
    k.box(-.19,1.36,s*.9,.1,.58,.09,trim)
    k.box(1.01,1.4,s*1.04,.23,.14,.31,coral)
    k.box(-.51,1.26,s,2.57,.055,.05,chrome)
    k.box(1.99,1.24,s*.27,.09,.085,.45,trim,0,s*.12)
  }
  k.box(-1.99,1.19,0,.09,.09,1.42,trim)
}

function longEstate(k:Kit){
  greenhouse(k,-1.91,.63,2.05,0,.45,0x477f96,lime)
  k.box(-.64,2.05,0,2.72,.18,2,lime)
  k.box(-.65,2.23,0,2.57,.08,1.79,cream)
  for(const x of [-1.5,-.5])pins(k,x,2.31,cream)
  // A long rear quarter light and a framed upright hatch.
  for(const s of sides){
    k.box(-1.85,1.35,s*.91,.21,.71,.12,lime)
    k.box(-.85,1.36,s*.9,.08,.69,.09,trim)
    k.box(-.08,1.36,s*.9,.13,.69,.1,lime)
    for(const x of [-.65,.13])k.box(x,1.22,s,.22,.075,.06,chrome)
    k.box(1.54,1.36,s*.73,.81,.085,.2,lime)
    k.box(.98,1.42,s*1.04,.16,.17,.31,cream)
  }
  k.box(-1.95,1.36,0,.1,.12,1.79,lime)
  k.box(-1.98,1.39,0,.09,.055,.48,chrome)
  k.box(1.99,1.24,0,.11,.07,1.71,chrome)
}

function compactMpv(k:Kit){
  // Short bonnet stepped down from the window line.
  k.box(-.26,1.36,0,3.32,.16,1.98,mint)
  k.box(1.69,1.36,0,.58,.095,1.9,mint)
  greenhouse(k,-1.59,.96,2.21,.25,.42,0x396a89,cream,1.52)
  k.box(-.31,2.21,0,2.71,.19,2,cream)
  for(const x of [-.5,.5])pins(k,x,2.4,cream)
  for(const s of sides){
    k.box(-.94,1.51,s*.91,.18,.71,.11,cream,-.18)
    k.box(.15,1.52,s*.9,.11,.69,.1,trim)
    k.box(1.28,1.59,s*1.04,.19,.18,.32,mint)
    k.box(-.64,1.39,s*.99,.28,.08,.065,cream)
    k.box(.36,1.39,s*.99,.21,.08,.065,cream)
  }
  k.box(-1.92,1.39,0,.08,.1,.74,trim)
  k.box(1.99,1.23,0,.11,.19,.37,cream)
}

function oneBoxMpv(k:Kit){
  greenhouse(k,-1.55,.38,2.26,.33,1.38,0x447f9f,trim)
  k.box(-.58,2.26,0,2.06,.17,1.95,azure)
  pins(k,-.5,2.43,azure)
  // Triangular quarter windows flank the long windscreen.
  for(const s of sides){
    k.box(-1.03,1.35,s*.91,.15,.92,.11,azure,-.26)
    k.box(-.24,1.36,s*.9,.1,.9,.09,trim)
    k.box(.65,1.35,s*.9,.085,.93,.09,trim,.47)
    k.box(1.17,1.43,s*1.04,.25,.16,.31,chrome)
    k.box(-.42,1.235,s,2.83,.06,.05,chrome,.04)
  }
  k.box(1.88,1.36,0,.21,.075,1.74,azure)
  k.box(2,1.23,0,.1,.085,1.35,trim)
  k.box(-2,1.23,0,.09,.07,.89,chrome)
}

function comfortMpv(k:Kit){
  k.box(-.18,1.36,0,3.61,.2,1.98,honey)
  k.box(1.8,1.36,0,.38,.14,1.94,honey)
  greenhouse(k,-1.85,.88,2.33,.07,.71,0x335e7f,honey,1.56)
  k.box(-.49,2.33,0,2.89,.16,2,honey)
  k.box(-.99,2.49,0,1.59,.055,1.58,0x30546b)
  pins(k,.5,2.49,honey)
  for(const s of sides){
    for(const x of [-.97,.18])k.box(x,1.55,s*.9,.14,.79,.11,trim)
    // Paired handles straddle the front edge of each sliding rear door.
    k.box(.18,1.18,s*.994,.037,.38,.047,trim)
    for(const x of [-.04,.4])k.box(x,1.42,s,.29,.085,.08,chrome)
    k.box(-1.36,1.37,s*.99,1.07,.09,.06,trim)
    k.box(-1.36,1.38,s*1.02,.96,.035,.03,chrome)
    k.box(1.43,1.64,s*1.04,.22,.17,.32,honey)
    k.box(-1.96,1.37,s*.8,.115,.22,.18,cream)
  }
  k.box(1.98,1.25,0,.1,.17,1.15,chrome)
  k.box(2.03,1.29,0,.045,.085,.93,trim)
}

export const family: readonly CarBody[]=[
  {paint:coral,build:sportEstate},
  {paint:lime,build:longEstate,round:true},
  {paint:mint,build:compactMpv,round:true},
  {paint:azure,build:oneBoxMpv},
  {paint:honey,build:comfortMpv},
]
