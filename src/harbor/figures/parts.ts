import { Kit } from '../bricks'

export const sides = [-1,1] as const
class Head extends Kit {
  // Keep the face and spectacles visible under the rain hood.
  readonly features=new Kit()
}
export interface Figure {
  body: Kit
  head: Head
  arm(side:number): Kit
  leg(side:number): Kit
}

export type FaceExpression = 'smile' | 'happy' | 'unhappy' | 'angry'
export type AnimalFaceStyle = 'rabbit' | 'sheep' | 'cat' | 'dog' | 'hamster'
export interface FaceOptions {
  expression?: FaceExpression
  iris?: number
  skin?: number
  blush?: number
  lip?: number
  tongue?: number
  animalStyle?: AnimalFaceStyle
}

// Put the replaceable outfit last in the index buffer. The raincoat and
// hood can then replace it without rebuilding the mesh or changing bones.
export type Moulding={kit:Kit,bone:number,underRainwear?:boolean}
export function mould(
  build:(figure:Figure)=>void,
  female:boolean,
  brow?:number,
  faceOptions?:FaceOptions,
) {
  const body=new Kit(), head=new Head()
  const arms=[new Kit(),new Kit()], legs=[new Kit(),new Kit()]
  build({body,head,arm:s=>arms[s<0?0:1],leg:s=>legs[s<0?0:1]})
  printFace(head.features,female,brow,faceOptions)
  return [
    {kit:head.features,bone:1},
    {kit:arms[0],bone:2},{kit:arms[1],bone:3},
    {kit:legs[0],bone:4},{kit:legs[1],bone:5},
    {kit:body,bone:0,underRainwear:true},{kit:head,bone:1,underRainwear:true},
  ]
}

export function disc(k:Kit,x:number,y:number,z:number,r:number,color:number,depth=.05) {
  k.cyl(x,y-depth/2,z,r,depth,color,r,0,Math.PI/2)
}

export function face({features:head}:Head,skin:number,neck=skin,ears=true) {
  head.cyl(0,1.868,0,.301,.179,neck)
  head.cyl(0,1.997,0,.546,.849,skin)
  if(ears)for(const s of sides)head.box(s*.536,2.24,-.005,.113,.208,.162,skin)
}

// Original minifigure print, independent of the pose in the full-body art.
// Omitting `options` renders the default black dot eyes (e.g. visitors); passing `options.iris` overlays colored irises.
export function printFace(k:Kit,female:boolean,brow?:number,options?:FaceOptions) {
  const ink=0x252433
  const expr=options?.expression??'smile'
  const iris=options?.iris
  const blush=options?.blush??0xe37b5c

  if(!options){
    for(const s of sides){
      const x=s*.191
      disc(k,x,2.414,.517,.067,ink,.056)
      disc(k,x-.016,2.437,.548,.019,0xfff6d9,.015)
      k.flat(s*.102,2.202,.536,.115,.034,.03,ink,s*.53)
      if(female)k.flat(s*.308,2.313,.455,.116,.05,.029,blush,0,0,s*.61)
      if(brow!==undefined)k.flat(x,2.533,.521,.151,.041,.035,brow,s*.18)
    }
    k.flat(0,2.183,.544,.129,.03,.03,ink)
    return
  }

  const eyeY=expr==='happy'?2.418:expr==='unhappy'?2.404:expr==='angry'?2.408:2.414
  const browY=expr==='happy'?2.548:expr==='unhappy'?2.532:expr==='angry'?2.514:2.533
  const glintZ=iris!==undefined?.552:.548
  const animal=options.animalStyle
  const glintR=animal==='hamster'?.024:.020

  for(const s of sides){
    const x=s*.191
    disc(k,x,eyeY,.517,.068,ink,.056)
    if(iris!==undefined)disc(k,x,eyeY-.016,.538,.040,iris,.024)
    disc(k,x-.017,eyeY+.023,glintZ,glintR,0xfff6d9,.016)
    if(expr==='happy'){
      disc(k,x+.020,eyeY-.019,glintZ,.011,0xfff6d9,.016)
      if(options.skin!==undefined){
        k.flat(x,eyeY-.072,.542,.132,.024,.024,options.skin,s*.08)
      }
    }else if(expr==='angry'&&options.skin!==undefined){
      k.flat(x,eyeY+.050,.542,.144,.030,.024,options.skin,s*.24)
    }
    if(animal==='hamster'){
      const blushR=expr==='happy'?.060:.052
      disc(k,s*.315,2.302,.462,blushR,0xf28fa0,.028)
    }else if(expr==='happy'){
      k.flat(s*.308,2.313,.455,.126,.054,.029,blush,0,0,s*.61)
    }else if(expr==='smile'&&(female||animal==='rabbit'||animal==='sheep'||animal==='cat')){
      k.flat(s*.308,2.313,.455,.116,.050,.029,blush,0,0,s*.61)
    }
    if(brow!==undefined){
      const baseTilt=animal==='sheep'?-s*.06:s*.18
      const browRz=expr==='happy'?s*.08:expr==='unhappy'?-s*.20:expr==='angry'?s*.30:baseTilt
      k.flat(x,browY,.521,.151,.041,.035,brow,browRz)
    }
  }

  if(expr==='smile'){
    if(animal==='cat'){
      // Cute minimalist ":3" cat smile (center notch + twin upturned curves)
      k.flat(0,2.200,.545,.040,.026,.028,ink)
      for(const s of sides){
        k.flat(s*.054,2.184,.542,.072,.028,.028,ink,-s*.34)
        k.flat(s*.114,2.200,.534,.078,.028,.028,ink,s*.56)
      }
    }else{
      k.flat(0,2.183,.544,.129,.030,.030,ink)
      for(const s of sides)k.flat(s*.102,2.202,.536,.115,.034,.030,ink,s*.53)
    }
  }else if(expr==='happy'){
    disc(k,0,2.180,.532,.062,options.lip??0xc25457,.036)
    disc(k,0,2.154,.544,.035,options.tongue??0xec8e89,.020)
    if(options.skin!==undefined){
      k.flat(0,2.216,.546,.140,.036,.024,options.skin)
    }
    k.flat(0,2.204,.550,.130,.026,.026,ink)
    for(const s of sides)k.flat(s*.088,2.212,.542,.070,.026,.026,ink,s*.48)
  }else if(expr==='unhappy'){
    k.flat(0,2.198,.544,.112,.028,.030,ink)
    for(const s of sides)k.flat(s*.088,2.181,.536,.092,.030,.030,ink,-s*.46)
  }else{
    k.flat(0,2.196,.544,.128,.030,.030,ink)
    for(const s of sides)k.flat(s*.098,2.174,.536,.106,.032,.030,ink,-s*.52)
  }
}

export function glasses({features:head}:Head,color:number,round:boolean) {
  const n=round?10:4
  for(const s of sides) {
    const x=s*.202
    for(let i=0;i<n;i++) {
      const t=i*2*Math.PI/n
      const w=round?.166:.164, h=round?.153:.131
      const length=round?.111:(i%2===0?.282:.342)
      head.flat(x+w*Math.cos(t),2.391+h*Math.sin(t),.574,
        length,.029,.036,color,t+Math.PI/2)
    }
    head.flat(s*.457,2.418,.293,.038,.044,.603,color,0,0,-s*.34)
  }
  head.flat(0,2.413,.577,.104,.035,.04,color)
}

// Extra lift of a working arm, about the shoulder. The poses and grips are laid
// out for a palm .125 ahead of the middle of the arm, and this brings it there.
export const handLift=.177
// A solid flat plate with the outline of a U seen from the side, centred under
// the cuff.
export function hand(k:Kit,s:number,color:number) {
  const x=s*.696
  k.cyl(x,1.15,.04,.09,.078,color)
  k.mitt(x,.91,0,.2,.275,.37,color)
}

// Keep the sole footprint in sync with stepLeg's heel and toe pivots.
export const bootCenter=.064, bootDepth=.723
export function boot(k:Kit,s:number,upper:number,sole:number) {
  k.box(s*.25,0,bootCenter,.482,.088,bootDepth,sole)
  k.box(s*.25,.077,bootCenter,.477,.223,bootDepth-.016,upper)
}
