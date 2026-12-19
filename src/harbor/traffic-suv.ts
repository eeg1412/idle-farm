import type { Kit } from './bricks'
import { type CarBody, cream, chrome, trim, sides, pins, greenhouse } from './traffic-body'

const mango=0xffa922,fern=0x39ae83,berry=0xd63356,ocean=0x2876c6,lilac=0xab93ef

function mirrors(k:Kit,x:number,base:number,color:number){
  for(const s of sides)k.box(x,base,s*1.05,.18,.16,.3,color)
}

function shortHatch(k:Kit){
  // Short rear overhang, broad painted quarter pillars and a cream cap.
  k.box(0,1.36,0,4,.16,1.98,mango)
  greenhouse(k,-1.4,.41,2.22,.44,.65,0x407996,trim,1.52)
  k.box(-.5,2.22,0,2,.16,2,cream)
  pins(k,-.5,2.38,cream)
  for(const s of sides){
    k.box(-1.2,1.52,s*.93,.28,.7,.06,mango)
    k.box(-.22,1.52,s*.93,.13,.7,.06,trim)
    k.box(-.07,1.39,s*1.015,.17,.07,.05,chrome)
    k.box(0,.57,s*1.01,1.34,.18,.06,trim)
    k.box(0,.62,s*1.06,.86,.07,.04,chrome)
  }
  mirrors(k,.67,1.52,cream)
  k.box(-2.04,1.26,0,.08,.14,.84,trim)
  k.box(-2.1,1.31,0,.04,.05,.36,chrome)
  k.box(2.04,1.4,0,.08,.06,1.76,chrome)
}

function squareCompact(k:Kit){
  greenhouse(k,-1.9,.7,2.21,0,.31,0x4f879c,fern)
  k.box(-.55,2.21,0,2.9,.2,2,fern)
  pins(k,-1.5,2.41,fern)
  pins(k,1.5,1.36,fern)
  for(const s of sides){
    k.box(-1.65,1.36,s*.94,.36,.85,.08,fern)
    k.box(-.34,1.36,s*.94,.18,.85,.08,fern)
    k.box(-.2,1.2,s*1.035,.2,.09,.07,trim)
    k.box(2.04,.79,s*.445,.08,.43,.06,chrome)
  }
  mirrors(k,.78,1.39,trim)
  k.box(-2.04,1.05,0,.08,.1,.42,chrome)
  k.box(2.04,1.22,0,.08,.08,.95,chrome)
}

function fastback(k:Kit){
  // A long swept rear window meets a slim split-colour roof.
  k.box(0,1.36,0,4,.2,1.98,berry)
  greenhouse(k,-.89,.41,2.22,1,.79,0x395d7b,trim,1.56)
  k.box(-.25,2.22,0,1.5,.12,1.6,trim)
  pins(k,-.5,2.34,trim)
  for(const s of sides){
    k.box(-.25,2.22,s*.89,1.5,.12,.18,berry)
    k.box(-.1,1.56,s*.93,.12,.66,.06,trim,.19)
    k.box(1.61,1.56,s*.68,.66,.06,.16,berry)
    k.box(.02,1.45,s*1.015,.22,.05,.05,chrome)
    k.box(0,.57,s*1.015,1.36,.11,.07,berry)
    k.box(0,.605,s*1.07,1.22,.05,.04,trim,-.04)
  }
  mirrors(k,.8,1.56,berry)
  k.box(-2.04,1.39,0,.08,.06,.94,chrome)
  k.box(2.04,.72,0,.08,.07,1.44,trim)
}

function sevenSeat(k:Kit){
  greenhouse(k,-1.89,.91,2.29,.05,.5,0x366382,ocean)
  k.box(-.5,2.29,0,3,.16,2,ocean)
  pins(k,-1.5,2.45,ocean)
  k.box(0,2.45,0,1.68,.04,1.34,trim)
  for(const s of sides){
    k.box(-.94,1.36,s*.93,.12,.93,.06,trim)
    k.box(.03,1.36,s*.93,.1,.93,.06,trim)
    k.box(-.26,1.27,s*1.025,3.38,.07,.05,chrome)
    k.box(-.5,2.45,s*.84,2.68,.08,.1,chrome)
    k.box(2.04,1.29,s*.66,.08,.07,.52,ocean)
  }
  mirrors(k,1.08,1.39,ocean)
  k.box(-2.04,1.27,0,.08,.07,1.9,chrome)
  k.box(2.04,1.24,0,.08,.12,.8,chrome)
}

function electric(k:Kit){
  // A high belt line runs to the short bonnet below the dark glass canopy.
  k.box(0,1.36,0,4,.24,1.98,lilac)
  greenhouse(k,-1.4,.88,2.15,.46,.78,0x35546b,trim,1.6)
  k.box(-.25,2.15,0,2.5,.13,1.96,trim)
  pins(k,.5,2.28,trim)
  for(const s of sides){
    k.box(-.16,1.6,s*.93,.09,.55,.06,trim)
    for(const x of [-1,.1])k.box(x,1.45,s*1.01,.18,.05,.04,trim)
  }
  mirrors(k,1.18,1.63,trim)
  k.box(-2.04,1.36,0,.08,.14,1.82,trim)
  k.box(2.04,1.37,0,.08,.13,1.83,trim)
  k.box(2.1,1.41,0,.04,.05,1.6,chrome)
}

export const suv:readonly CarBody[]=[
  {paint:mango,build:shortHatch,round:true},
  {paint:fern,build:squareCompact},
  {paint:berry,build:fastback},
  {paint:ocean,build:sevenSeat},
  {paint:lilac,build:electric},
]
