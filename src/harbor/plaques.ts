import * as T from 'three'
import { Kit, type Color } from './bricks'
import { plaqueFixtures } from './plaque-fixtures'
import { lightPlaque } from './plaque-light'
import { assetUrl, reportAssetLoadFailure } from '../view/asset-url.js'

const both=[-1,1], half=Math.PI/2
const oak=0xb85a25, cedar=0x753522, honey=0xeb923b, gold=0xffc52b
const milk=0xfff5dc, red=0xe63327, navy=0x18385a, ink=0x1c2b3d
const teal=0x00686b, steel=0xb2c8d6, brass=0xffdc64

export function beam(k:Kit,x1:number,y1:number,x2:number,y2:number,z:number,
                     width:number,depth:number,c:Color){
  k.box((x1+x2)/2,(y1+y2-width)/2,z,Math.hypot(x2-x1,y2-y1),width,depth,c,
    Math.atan2(y2-y1,x2-x1))
}

export function disk(k:Kit,x:number,y:number,z:number,r:number,c:Color,d=.16){
  k.cyl(x,y-d/2,z,r,d,c,r,0,half)
}

const face = new T.PlaneGeometry()
const loader = new T.TextureLoader()

// The same painted WebP appears in the navigation menu and on the shop.
// A decal is fixed to the front of its support, including when the map turns.
export function storefront(id:string,invalidate:()=>void){
  const k=new Kit()
  const print=(x:number,y:number,z:number,size:number)=>{
    const material=new T.MeshStandardMaterial({
      roughness:.58,alphaTest:.36,visible:false,emissive:0xffffff,emissiveIntensity:.13,
    })
    const picture=new T.Mesh(face,material)
    picture.position.set(x,y,z)
    picture.scale.set(size,size,1)
    picture.raycast=()=>{}
    loader.load(assetUrl('ui-icons/menu-'+id+'.webp'),texture=>{
      texture.colorSpace=T.SRGBColorSpace
      texture.anisotropy=4
      material.map=material.emissiveMap=texture
      material.visible=true
      material.needsUpdate=true
      invalidate()
    },undefined,reportAssetLoadFailure)
    const bulbs=plaqueFixtures(id,k)
    return lightPlaque(k.build(),picture,bulbs)
  }
  switch(id){
    case 'field':
      // The lintel is just forward of the moving sails.
      k.box(0,5.04,5.79,3.91,1.59,.31,cedar)
      for(const s of both){
        k.box(s*1.78,4.73,5.12,.31,.32,1.7,oak,0,-.48)
        k.box(s*1.78,4.99,5.81,.28,1.7,.38,oak)
        disk(k,s*1.78,5.32,6.02,.11,brass,.09)
      }
      disk(k,0,5.8,5.96,1.22,cedar,.2)
      return print(0,5.8,6.08,2.58)
    case 'livestock':
      // The painted bull's head fits between the hayloft windows.
      disk(k,0,7.23,4.57,1.48,cedar,.39)
      disk(k,0,7.23,4.78,1.32,milk,.1)
      return print(0,7.23,4.85,3.05)
    case 'fish':
      for(const s of both){
        k.box(s*1.5,5.72,5.03,.25,.24,1.08,cedar)
        k.cyl(s*1.5,5.29,5.44,.081,.5,navy)
        disk(k,s*1.5,5.32,5.62,.093,brass,.09)
      }
      k.box(0,4.49,5.41,3.7,1.5,.33,cedar)
      k.box(0,4.64,5.59,3.39,1.17,.07,milk)
      return print(0,5.24,5.66,2.44)
    case 'mine':
      k.box(0,4.55,5.73,3.58,2.16,.49,ink)
      for(const s of both){
        disk(k,s*1.51,4.86,6,.12,steel)
        disk(k,s*1.51,6.39,6,.12,steel)
      }
      return print(0,5.65,6.02,2.64)
    case 'processing':
      // A slatted pallet and sack label leave the drive gear unobstructed.
      for(const s of both)k.tile(4,0,6+s*.5,4,1,cedar,.36)
      for(let i=0;i<4;i++)k.tile(2.5+i,.36,6,1,2,oak,.2)
      k.box(4,.56,6,3.71,2.92,.52,teal)
      for(const s of both){
        k.box(4+s*1.75,.56,6,.24,3.04,.76,honey)
        k.box(4,1.92+s*1.4,6,3.92,.19,.79,honey)
      }
      return print(4,2,6.3,3.18)
    case 'refining':
      k.box(0,5.58,4.72,4.64,2.5,.84,ink)
      k.box(0,5.54,5.16,4.82,.24,1.16,cedar)
      k.box(0,5.66,5.72,4.73,.11,.09,brass)
      for(const s of both)disk(k,s*2.04,6.84,5.16,.105,brass,.09)
      return print(0,6.88,5.18,3.44)
    case 'research':
      k.box(0,4.68,4.83,2.54,1.69,.49,navy)
      k.box(0,4.64,5.06,2.76,.21,.68,0x40c8fa)
      disk(k,0,5.95,5.04,1.32,navy,.25)
      return print(0,5.97,5.19,2.62)
    case 'operations':
      k.box(0,4.69,5.67,3.75,1.73,.47,teal)
      for(const s of both)k.box(s*1.79,4.69,5.89,.18,1.73,.22,milk)
      return print(0,5.58,5.95,2.05)
    case 'warehouse':
      // Offset from the centre so the descending crane hook stays visible.
      k.box(0,6.08,4.73,5.25,.32,.53,cedar)
      k.box(-1.64,6.38,4.67,2.36,2.1,.42,cedar)
      for(const i of [0,1,2])k.box(1.63,6.54+.5*i,4.68,1.66,.28,.37,navy)
      return print(-1.64,7.4,4.92,2.4)
    case 'merchant':
      k.box(4.5,3.98,4.5,.34,2.26,.46,cedar)
      k.box(5.38,6.02,4.5,2.24,.26,.41,cedar)
      beam(k,4.5,5.09,5.54,6.09,4.5,.23,.29,gold)
      k.cyl(6,4.24,4.5,.096,1.91,brass)
      for(const y of [4.42,5.76])k.cyl(6,y,4.5,.16,.19,honey)
      disk(k,6,3.15,4.5,1.28,gold,.47)
      disk(k,6,3.15,4.75,1.12,cedar,.1)
      return print(6,3.15,4.84,2.35)
    case 'tasks':
      for(const s of both){
        k.tile(6+s*1.5,0,5.5,1,1,oak,.41)
        k.box(6+s*1.5,.41,5.5,.34,3.71,.42,cedar)
      }
      k.box(6,1.11,5.62,3.34,2.83,.35,oak)
      k.box(6,1.27,5.82,3.08,2.49,.16,teal)
      k.box(6,1.02,5.69,3.58,.28,.66,honey)
      k.box(6,3.94,5.64,3.69,.34,1.04,red,0,.19)
      return print(6,2.58,5.93,2.98)
    case 'orders':
      // Rollers and their loading bay carry a printed parcel on the fascia.
      for(const s of both){
        k.tile(4,0,6+s*.5,4,1,teal,.38)
        k.box(4,.38,6+s*.72,3.92,1.5,.26,teal)
      }
      for(let i=0;i<10;i++)k.cyl(2.2+i*.4,.955,6,.19,1.63,steel,.19,0,half)
      k.box(4,1.96,6,2.82,2.31,1.71,honey)
      k.box(4,4.12,6,2.91,.2,1.78,brass)
      for(const s of both)k.box(4+s*1.21,1.96,6,.19,2.39,1.82,red)
      return print(4,3.09,6.89,2.52)
  }
}
