import type { Kit } from './bricks'
import { type CarBody, cream, chrome, trim, sides, pins, greenhouse } from './traffic-body'

const coral=0xff6243,jade=0x208b68,violet=0x6052bd,azure=0x159fdb,pearl=0xf6fbff

function doors(k:Kit,roof:number,postX:number,post:number,mirrorX:number,paint:number,rearHandle:number){
  for(const s of sides){
    k.box(postX,1.36,s*.94,.11,roof-1.36,.08,post)
    k.box(mirrorX,1.41,s*1.05,.2,.15,.32,paint)
    for(const x of [rearHandle,postX+.2])k.box(x,1.22,s*1.03,.21,.065,.06,chrome)
  }
}

// A tall cabin and a short, raised boot.
function compact(k:Kit){
  greenhouse(k,-1.04,.52,2.12,.52,.55,0x4f91ad,coral)
  doors(k,2.12,-.19,trim,.81,coral,-1.07)
  k.box(-.26,2.12,0,1.69,.15,1.96,coral)
  pins(k,-.5,2.27,coral)
  k.box(-1.81,1.36,0,.38,.16,1.92,coral)
  k.box(-2.04,1.29,0,.08,.06,.73,chrome)
  pins(k,1.5,1.36,coral)
  k.box(2.04,1.23,0,.08,.1,.79,coral)
  k.box(2.1,1.24,0,.04,.08,.21,chrome)
}

// Upright glass, flat deck lids and a contrasting square roof.
function notchback(k:Kit){
  greenhouse(k,-.83,.5,2.04,.21,.31,0x3b7288,jade)
  doors(k,2.04,-.14,jade,.61,chrome,-.82)
  k.box(-.165,2.04,0,1.53,.19,2,cream)
  k.box(-1.57,1.36,0,.86,.14,1.96,jade)
  pins(k,-1.5,1.5,jade)
  k.box(1.45,1.36,0,1.1,.12,1.96,jade)
  pins(k,1.5,1.48,jade)
  for(const s of sides)k.box(0,1.18,s*1.02,3.9,.035,.04,cream)
  k.box(2.04,1.25,0,.08,.09,.9,chrome)
  for(const z of [-.24,0,.24])k.box(2.09,.82,z,.05,.43,.055,chrome)
}

// The extra rear quarter window sits behind the second row.
function comfort(k:Kit){
  greenhouse(k,-1.33,.6,2.08,.27,.48,0x355471,violet)
  doors(k,2.08,-.12,trim,.85,violet,-.91)
  for(const s of sides){
    k.box(-1.11,1.36,s*.94,.08,.72,.08,trim)
    k.box(-.25,1.3,s*1.02,2.52,.055,.04,chrome)
  }
  k.box(-.365,2.08,0,2.09,.08,1.99,chrome)
  k.box(-.365,2.16,0,1.95,.12,1.86,violet)
  pins(k,-.5,2.28,violet)
  k.box(-1.84,1.36,0,.32,.1,1.95,violet)
  k.box(-2.04,1.28,0,.08,.055,1.79,chrome)
  pins(k,1.5,1.36,violet)
  k.box(2.04,1.28,0,.08,.065,1.84,chrome)
  k.box(2.09,1.19,0,.04,.14,.15,violet)
}

// A long glazed tailgate reaches the rear edge of the body.
function liftback(k:Kit){
  greenhouse(k,-.57,.53,2.03,1.32,.54,0x356882,trim)
  doors(k,2.03,-.05,trim,.78,azure,-.94)
  k.box(-.02,2.03,0,1.26,.13,1.93,azure)
  k.box(-2.04,1.06,0,.08,.15,.93,trim)
  k.box(-2.1,1.1,0,.04,.07,.37,chrome)
  k.box(1.57,1.36,0,.82,.08,1.83,azure)
  pins(k,1.5,1.44,azure)
  for(const s of sides)k.box(2.04,1.28,s*.57,.08,.06,.66,trim)
}

// Flush glass between the roof rails, with a closed nose between the lamps.
function electric(k:Kit){
  greenhouse(k,-.86,.32,1.95,.74,.79,0x264967,trim)
  doors(k,1.95,-.22,trim,.74,pearl,-1.08)
  k.box(-.27,1.95,0,1.34,.12,1.52,0x264967)
  for(const s of sides)k.box(-.27,1.95,s*.87,1.34,.12,.22,pearl)
  k.box(-1.84,1.36,0,.32,.07,1.88,pearl)
  k.box(-2.04,1.15,0,.08,.075,.95,0xc92739)
  pins(k,1.5,1.36,pearl)
  k.box(2.055,.76,0,.12,.57,.9,pearl)
  k.box(2.13,1.2,0,.03,.045,.87,0x84dcf9)
}

export const sedans:readonly CarBody[]=[
  {paint:coral,build:compact,round:true},
  {paint:jade,build:notchback},
  {paint:violet,build:comfort},
  {paint:azure,build:liftback},
  {paint:pearl,build:electric},
]
