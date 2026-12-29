import * as T from 'three'
import { Kit, type Color } from './bricks'
import { plaqueFixtures } from './plaque-fixtures'
import { lightPlaque } from './plaque-light'
import { loadTexture } from './asset-texture'

const both=[-1,1], half=Math.PI/2
const oak=0xb85a25, cedar=0x753522, honey=0xeb923b, brass=0xffcb45
const milk=0xfff5dc, white=0xfffef3, butter=0xffdc86, sun=0xffb114
const red=0xe63327, cherry=0xb72027, orange=0xff691a, plum=0x732eac
const navy=0x18385a, ink=0x1c2b3d, steel=0xb2c8d6, slate=0x47576b
const teal=0x00686b, jade=0x009878, blue=0x1269ce, sky=0x40c8fa
const indigo=0x46329b, rose=0xe0356f, mist=0x5f93c4, terracotta=0xd4573a

export function beam(k:Kit,x1:number,y1:number,x2:number,y2:number,z:number,
                     width:number,depth:number,c:Color){
  k.box((x1+x2)/2,(y1+y2-width)/2,z,Math.hypot(x2-x1,y2-y1),width,depth,c,
    Math.atan2(y2-y1,x2-x1))
}

export function disk(k:Kit,x:number,y:number,z:number,r:number,c:Color,d=.16){
  k.cyl(x,y-d/2,z,r,d,c,r,0,half)
}

const face = new T.PlaneGeometry()

// Local foot midpoints by street row. The task board keeps its original site.
const north=[7,6.5] as const, middle=[6,6.5] as const, south=[6,5.5] as const

// Visible rows [first, end) of the 96×96 menu-*.webp files at alphaTest .36,
// measured with sharp from the top of each image.
const printRows:Record<string,[number,number]>={
  field:[12,91], livestock:[12,89], fish:[22,84], mine:[15,89],
  processing:[9,94], refining:[9,93], research:[6,92], operations:[9,87],
  warehouse:[5,92], merchant:[7,92], tasks:[4,91], orders:[8,92],
  commerce:[7,89], construction:[16,87], entertainment:[11,84],
  house:[7,92],
}

// Plaques that share a picture with another entry of the interface.
const sharedPictures:Record<string,string>={
  construction:'harbor-build', entertainment:'entertainment-hub',
}

// The same painted WebP appears in the navigation menu and on the shop.
// A decal is fixed to the front of its support, including when the map turns.
export function storefront(id:string,invalidate:()=>void){
  const k=new Kit()
  const {bulbs,hood,crown,sconces}=plaqueFixtures(k)

  // Board origin is the midpoint between the two 1×1 feet. Only the whole
  // assembly moves to its address, including the decal and the light centres.
  function feet(base:Color,post:Color,round=false,h=.4){
    for(const s of both){
      const x=s*1.5
      k.tile(x,0,0,1,1,base,h)
      if(round)k.cyl(x,h,0,.25,4-h,post)
      else k.box(x,h,.08,.38,4-h,.4,post)
    }
  }
  function panel(frame:Color,paint:Color,sill:Color){
    k.box(0,1.07,.13,3.47,2.93,.36,frame)
    k.box(0,1.19,.35,3.08,2.67,.15,paint)
    k.box(0,.95,.15,3.68,.28,.56,sill)
  }
  function print(x:number,z:number,maxSize=2.8,base=1.23,top=3.86,depth=.46){
    const [first,end]=printRows[id]
    const size=Math.min(maxSize,(top-base-2*.16)*96/(end-first))
    // Image rows increase downwards, local Y upwards.
    const y=(base+top)/2+size*((first+end)/2-48)/96
    const material=new T.MeshStandardMaterial({
      roughness:.58,alphaTest:.36,visible:false,emissive:0xffffff,emissiveIntensity:.13,
    })
    const picture=new T.Mesh(face,material)
    picture.position.set(0,y,depth)
    picture.scale.set(size,size,1)
    picture.raycast=()=>{}
    loadTexture('ui-icons/'+(sharedPictures[id]??'menu-'+id)+'.webp',texture=>{
      texture.colorSpace=T.SRGBColorSpace
      texture.anisotropy=4
      material.map=material.emissiveMap=texture
      material.visible=true
      material.needsUpdate=true
      invalidate()
    })
    const plaque=lightPlaque(k.build(),picture,bulbs)
    plaque.root.position.set(x,0,z)
    return plaque
  }
  switch(id){
    case 'field':
      // The lattice and red sloping cap echo the sails and mill roof.
      feet(oak,cedar)
      panel(oak,jade,honey)
      for(const s of both){
        beam(k,s*1.5,.42,s*.8,1.05,.13,.17,.25,oak)
        k.box(s*.92,4.12,.08,1.89,.29,1.02,red,-s*.22)
        k.box(s*.92,4.04,.57,1.9,.13,.14,milk,-s*.22)
        hood(s*1.55,4.11,.58,.19,cherry,brass)
      }
      k.box(0,3.97,.15,3.38,.25,.52,oak)
      k.box(0,4.37,.08,.54,.19,1.04,cherry)
      return print(...south)
    case 'livestock':
      // Low shoes clear the moving door. The white truss and gambrel
      // project forward of its outermost brace, including at full travel.
      feet(cedar,white,false,.18)
      panel(red,cherry,white)
      k.box(0,3.9,.16,3.46,.32,.51,red)
      for(const s of both){
        k.box(s*1.6,1.16,.37,.18,2.85,.19,white)
        beam(k,0,4.58,s*1.16,4.34,.18,.25,.65,navy)
        beam(k,s*1.11,4.36,s*1.85,3.91,.18,.25,.65,navy)
        beam(k,0,4.51,s*1.61,3.99,.49,.15,.15,white)
      }
      k.box(0,3.93,.42,3.57,.15,.2,white)
      k.box(0,4.04,.32,.18,.51,.32,white)
      crown(0,4.67,.35,oak,navy,milk)
      return print(...south)
    case 'fish':
      // Banded dock piles carry a life-ring frame.
      feet(navy,cedar,true)
      for(const s of both){
        k.cyl(s*1.5,.61,0,.28,.24,milk)
        k.cyl(s*1.5,3.42,0,.28,.24,milk)
        hood(s*1.5,4.04,.48,.175,navy,milk)
      }
      k.tile(0,3.89,0,4,1,navy,.29)
      disk(k,0,2.46,.13,1.67,orange,.4)
      for(const s of both){
        k.box(s*1.5,2.23,.34,.34,.46,.14,white)
        k.box(0,2.46+s*1.5-.17,.34,.46,.34,.14,white)
      }
      disk(k,0,2.46,.35,1.38,navy,.16)
      return print(...south,2.86,2.46-1.38,2.46+1.38)
    case 'mine':
      feet(slate,ink)
      panel(slate,ink,oak)
      k.tile(0,3.87,0,4,1,ink,.53)
      for(const s of both){
        for(let i=0;i<3;i++)k.box(s*(.34+i*.46),3.93,.51,.23,.41,.1,sun,-s*.41)
        disk(k,s*1.59,1.08,.46,.11,steel,.1)
      }
      sconces(1.65,4.32,.48,ink,steel)
      return print(...south)
    case 'processing':
      // Two banks of sawtooth skylights over the timber frame.
      feet(oak,honey)
      panel(sun,teal,oak)
      for(const s of both){
        const u=s*.92
        k.box(u,3.92,.09,1.81,.22,.86,butter)
        k.box(u-.72,4.1,.08,.27,.47,.72,sky)
        beam(k,u-.89,4.6,u+.9,4.05,.08,.22,.97,teal)
        hood(s*1.53,4.04,.52,.18,teal,brass)
      }
      return print(...middle)
    case 'refining':
      feet(ink,honey,true)
      panel(ink,0xd74921,brass)
      // Pipe unions join the copper risers to the header.
      k.cyl(0,4.1-3.84/2,.13,.24,3.84,honey,.24,half)
      for(const s of both){
        k.cyl(s*1.5,.59,0,.29,.21,ink)
        k.cyl(s*1.5,3.81,.12,.32,.55,ink)
        k.cyl(s*1.5,4.32,.12,.33,.12,brass)
      }
      sconces(1.5,4.41,.42,ink,brass)
      return print(...middle)
    case 'research':
      feet(blue,white,true)
      panel(blue,navy,sky)
      // Layered blue dome with a brass instrument mount.
      disk(k,0,3.57,.06,1.12,blue,.54)
      disk(k,0,3.57,.34,.92,sky,.09)
      k.tile(0,3.89,0,4,1,white,.25)
      k.box(0,4.59,.13,.68,.13,.55,brass)
      crown(0,4.72,.25,steel,navy,sky)
      return print(...north)
    case 'operations':
      feet(white,milk,true)
      panel(milk,teal,brass)
      for(const s of both){
        k.cyl(s*1.5,.38,0,.35,.23,white)
        k.cyl(s*1.5,3.69,0,.35,.24,white)
      }
      k.tile(0,3.9,0,4,1,milk,.31)
      k.tile(0,4.21,0,4,1,teal,.23)
      k.tile(0,4.44,0,2,1,jade,.22)
      sconces(1.53,4.37,.48,teal,brass)
      return print(...north)
    case 'warehouse':
      // A braced shipping crate with a blue loading-bay lintel.
      feet(cedar,oak)
      for(let i=0;i<4;i++)k.box(0,1.09+i*.71,.15,3.33,.69,.35,honey)
      for(const s of both){
        k.box(s*1.59,1,.33,.25,3,.21,cedar)
        beam(k,s*1.46,1.12,s*.85,1.79,.37,.2,.13,butter)
        beam(k,s*1.46,3.91,s*.85,3.24,.37,.2,.13,butter)
      }
      k.box(0,.95,.13,3.54,.27,.6,oak)
      k.tile(0,3.89,0,4,1,navy,.38)
      crown(0,4.27,.31,oak,navy,brass)
      return print(...north,2.8,1.22,3.89)
    case 'merchant':
      feet(cedar,brass)
      panel(brass,plum,honey)
      k.box(0,3.91,.04,3.66,.48,.66,cedar)
      for(let i=-2;i<=2;i++){
        const u=i*.76,c=i%2?butter:plum
        k.box(u,4.3,.07,.75,.26,1.06,c,0,.27)
        disk(k,u,4.21,.56,.37,c,.21)
        disk(k,u,4.05,.69,.09,brass,.08)
      }
      hood(1.52,4.41,.64,.21,plum,brass)
      return print(...north,2.76,1.23,3.84)
    case 'tasks':
      for(const s of both){
        k.tile(s*1.5,0,0,1,1,oak,.41)
        k.box(s*1.5,.41,0,.34,3.71,.42,cedar)
        hood(s*1.59,4.03,.65,.175,cherry,milk)
      }
      k.box(0,1.11,.12,3.34,2.83,.35,oak)
      k.box(0,1.27,.32,3.08,2.49,.16,teal)
      k.box(0,1.02,.19,3.58,.28,.66,honey)
      k.box(0,3.94,.14,3.69,.34,1.04,red,0,.19)
      return print(6,5.5,2.98,1.3,3.76,.43)
    case 'orders':
      feet(teal,jade)
      panel(honey,teal,teal)
      k.tile(0,3.9,0,4,1,jade,.4)
      // The clipboard clamp sits above the print and below the awning.
      k.box(0,3.86,.48,1.14,.27,.2,steel)
      k.box(0,4.13,.48,.54,.14,.16,slate)
      hood(1.49,4.31,.51,.21,teal,milk)
      return print(...middle,2.69)
    case 'commerce':
      feet(teal,brass,true)
      panel(brass,cherry,jade)
      for(const s of both){
        k.cyl(s*1.5,.38,0,.34,.22,brass)
        k.cyl(s*1.5,3.68,0,.34,.22,brass)
      }
      k.tile(0,3.9,0,4,1,jade,.3)
      k.tile(0,4.2,0,4,1,cherry,.24)
      k.box(0,4.44,.08,2.2,.2,.72,brass)
      sconces(1.56,4.38,.48,jade,brass)
      return print(...north)
    case 'construction':
      feet(cedar,oak)
      panel(oak,navy,brass)
      for(const s of both){
        beam(k,s*1.5,.42,s*.82,1.02,.13,.17,.24,oak)
        k.box(s*1.6,1.16,.37,.16,2.82,.16,brass)
      }
      k.tile(0,3.9,0,4,1,navy,.32)
      k.tile(0,4.22,0,4,1,oak,.22)
      k.box(0,4.44,.08,2.4,.2,.72,brass)
      sconces(1.56,4.38,.48,navy,brass)
      return print(...north)
    case 'entertainment':
      // A theatre board: stepped gold crest with a star and marquee beads.
      feet(indigo,brass,true)
      panel(brass,indigo,rose)
      for(const s of both)for(let i=0;i<5;i++)disk(k,s*1.63,1.5+i*.55,.33,.085,i%2?rose:milk,.09)
      k.tile(0,3.9,0,4,1,rose,.28)
      k.tile(0,4.18,0,2,1,brass,.24)
      for(let i=0;i<5;i++){
        // Each bar joins two tips. The lower tips stand on the crest.
        const a=i*Math.PI*.4,b=a+Math.PI*.8,r=.44,y=4.75
        beam(k,r*Math.sin(a),y+r*Math.cos(a),r*Math.sin(b),y+r*Math.cos(b),.1,.1,.2,sun)
      }
      disk(k,0,4.75,.1,.2,sun,.19)
      sconces(1.56,4.34,.48,indigo,brass)
      return print(...north)
    case 'house':
      // The board is a small house front with a gable and a chimney.
      feet(slate,white)
      panel(white,mist,terracotta)
      k.tile(0,3.9,0,4,1,white,.2)
      k.box(1.05,4.3,-.05,.42,.86,.42,cedar)
      k.box(1.05,5.12,-.05,.54,.14,.54,white)
      for(let i=0;i<3;i++)k.box(0,4.08+i*.24,.05,2.7-i*.9,.26,.6,white)
      for(const s of both){
        beam(k,0,5.06,s*1.9,4.24,.06,.22,.98,terracotta)
        hood(s*1.62,4.13,.36,.18,terracotta,brass)
      }
      // Two studs nearer the door than its row: the inspectors turn at (20,-69).
      return print(5,6.5)
  }
}
