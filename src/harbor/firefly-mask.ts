import * as T from 'three'
import {coastalPlots} from '../game/harbor-land.ts'
import {isHouseKind} from '../game/house-catalog.ts'
import {boardOffset,boardWidth} from './plot-grid.ts'

type Plot={x:number,z:number}

// Sample at integer world coordinates, including both edges of the board.
// A clear border lets clamp-to-edge stay clear outside the buildable land.
export function fireflyMask(){
  const xs=coastalPlots.map(p=>p.x),zs=coastalPlots.map(p=>p.z)
  const edge=boardOffset-boardWidth/2
  const origin=new T.Vector2(Math.min(...xs)+edge-1,Math.min(...zs)+edge-1)
  const width=Math.max(...xs)+edge+boardWidth-origin.x+2
  const height=Math.max(...zs)+edge+boardWidth-origin.y+2
  const data=new Uint8Array(width*height)
  const texture=new T.DataTexture(data,width,height,T.RedFormat)
  texture.minFilter=texture.magFilter=T.LinearFilter
  texture.needsUpdate=true
  const preview=new T.Vector3()
  let occupied=new Set<number>()
  function indexTaverns(exposed:readonly (Plot & {kind:string})[]){
    const next=new Set<number>()
    for(const {kind,x,z} of exposed){
      if(kind==='tavern'||isHouseKind(kind))next.add((z+edge-origin.y)*width+x+edge-origin.x)
    }
    if(next.size===occupied.size&&[...next].every(i=>occupied.has(i)))return
    occupied=next
    data.fill(0)
    for(const start of occupied){
      for(let row=0;row<=boardWidth;row++){
        const i=start+row*width
        data.fill(255,i,i+boardWidth+1)
      }
    }
    texture.needsUpdate=true
  }
  function previewTavern(plot?:Plot){
    if(plot)preview.set(plot.x+boardOffset,plot.z+boardOffset,1)
    else preview.set(0,0,0)
  }
  return {texture,origin,preview,indexTaverns,previewTavern,dispose:()=>texture.dispose()}
}
