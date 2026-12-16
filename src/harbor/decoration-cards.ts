import * as T from 'three'
import { CanvasSource, Texture } from '../gl-ui/index.ts'
import { decorationModel } from './decorations'

// Render only cards that the scrolling chooser mounts. Reuse the map renderer
// and one small render target. The retained texture is independent of game time.
// The map may replace its renderer, so read the current one for every card.
export function decorationCards(currentRenderer:()=>T.WebGLRenderer) {
  const width=192,height=160
  const target=new T.WebGLRenderTarget(width,height,{colorSpace:T.SRGBColorSpace})
  const pixels=new Uint8Array(width*height*4)
  const stage=new T.Scene()
  const key=new T.DirectionalLight(0xfff2d7,2.5)
  key.position.set(-5,9,6)
  const edge=new T.DirectionalLight(0xc5ebff,1.1)
  edge.position.set(3,5,-5)
  stage.add(key,edge,new T.HemisphereLight(0xfff9ef,0xc7cda8,1.8))
  const camera=new T.OrthographicCamera(-6,6,5,-5,.1,80)
  camera.position.set(10,15,26)
  camera.lookAt(0,0,0)
  camera.updateMatrixWorld()
  const cache=new Map<string,Texture>()
  const pending=new Map<string,((texture:Texture)=>void)[]>()
  let scheduled=false

  function render(kind:string) {
    const model=decorationModel(kind)
    const renderer=currentRenderer()
    const previous=renderer.getRenderTarget(),clear=renderer.getClearColor(new T.Color())
    const alpha=renderer.getClearAlpha(),shadow=renderer.shadowMap.enabled,auto=renderer.autoClear
    try {
      const bounds=new T.Box3(),box=new T.Box3(),mat=new T.Matrix4()
      stage.add(model.root)
      model.root.updateMatrixWorld(true)
      model.root.traverse(node=>{
        if (!(node instanceof T.InstancedMesh)) return
        // Lamp glows follow the live clock and have no physical extent.
        if(node.material instanceof T.ShaderMaterial){node.visible=false;return}
        if(!node.geometry.boundingBox)node.geometry.computeBoundingBox()
        for(let i=0;i<node.count;i++){
          node.getMatrixAt(i,mat)
          mat.premultiply(node.matrixWorld).premultiply(camera.matrixWorldInverse)
          bounds.union(box.copy(node.geometry.boundingBox!).applyMatrix4(mat))
        }
      })
      const center=bounds.getCenter(new T.Vector3()),size=bounds.getSize(new T.Vector3())
      const unit=1.09*Math.max(size.x/width,size.y/height)
      camera.left=center.x-width*unit/2;camera.right=center.x+width*unit/2
      camera.bottom=center.y-height*unit/2;camera.top=center.y+height*unit/2
      camera.updateProjectionMatrix()
      renderer.shadowMap.enabled=false
      renderer.autoClear=true
      renderer.setRenderTarget(target)
      renderer.setClearColor(0,0)
      renderer.render(stage,camera)
      renderer.readRenderTargetPixels(target,0,0,width,height,pixels)
      const source=new CanvasSource({width,height,resolution:1,transparent:true,scaleMode:'linear'})
      const ctx=source.context2D, image=ctx.createImageData(width,height)
      const stride=width*4
      for(let y=0;y<height;y++){
        image.data.set(pixels.subarray(y*stride,(y+1)*stride),(height-y-1)*stride)
      }
      ctx.putImageData(image,0,0)
      source.update()
      return new Texture({source})
    } finally {
      renderer.setRenderTarget(previous)
      renderer.setClearColor(clear,alpha)
      renderer.shadowMap.enabled=shadow
      renderer.autoClear=auto
      model.dispose()
    }
  }
  function next(){
    scheduled=false
    const kind=pending.keys().next().value
    if(!kind)return
    if(!currentRenderer().getContext().isContextLost()){
      const callbacks=pending.get(kind)!
      pending.delete(kind)
      const texture=render(kind)
      cache.set(kind,texture)
      for(const receive of callbacks)receive(texture)
    }
    schedule()
  }
  function schedule(){
    if(!scheduled&&pending.size){scheduled=true;requestAnimationFrame(next)}
  }
  return (kind:string,receive:(texture:Texture)=>void)=>{
    const texture=cache.get(kind)
    if(texture){receive(texture);return}
    const queue=pending.get(kind)??[]
    queue.push(receive)
    pending.set(kind,queue)
    schedule()
    return ()=>{
      const i=queue.indexOf(receive)
      if(i!==-1)queue.splice(i,1)
      if(!queue.length&&pending.get(kind)===queue)pending.delete(kind)
    }
  }
}
