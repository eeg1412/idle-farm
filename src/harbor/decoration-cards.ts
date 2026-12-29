import * as T from 'three'
import { CanvasSource, Texture } from '../gl-ui/index.ts'
import { isShopKind } from '../game/shop-catalog.ts'
import { decorationModel, type DecorationChoice } from './decorations'
import { waitForBoardGameSign } from './boardgame-sign'
import { Kit } from './bricks'
import { waitForInnSign } from './inn-sign'
import { ornamentGlass, signLamp } from './line-light'
import { waitForMahjongSign } from './mahjong-sign'
import { everyJob, type ProgramJob } from './program-warmup.ts'
import { waitForShopSign } from './shop-sign'
import { waterUniforms } from './water'

type Receive = (texture:Texture)=>void
type Card = {kind:string,choice:DecorationChoice,users:number,waiting:Receive[],texture?:Texture,releaseSign?:()=>void}

// Lights and view of a card. The number of lights is part of every program key.
function studio() {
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
  return {stage,camera}
}

// One hidden sample of every material a card draws. The bricks and lamps keep
// the shared materials themselves: their keys also hold the sun hooks that the
// map has added to them. A sign has a private material, so copy its settings.
function samples() {
  const {stage,camera}=studio()
  const root=new T.Group()
  const bricks=new Kit(),glass=new Kit(),face=new Kit(),bulb=new Kit()
  for(const kit of [bricks,bricks.water,glass]){
    kit.box(0,0,0,1,1,1,0xffffff)
    kit.stud(0,1,0,0xffffff)
  }
  bricks.stud(0,1,0,0xffffff,true)
  face.box(0,0,0,1,1,1,0xffffff)
  bulb.box(0,0,0,1,1,1,0xffffff)
  root.add(bricks.build())
  ornamentGlass(root,glass,'card',[])
  signLamp(root,face,bulb,'card')
  root.add(new T.Mesh(new T.BufferGeometry(),new T.MeshBasicMaterial({
    map:new T.Texture(),transparent:true,alphaTest:.08,depthWrite:false,toneMapped:false
  })))
  root.visible=false
  stage.add(root)
  return {stage,camera}
}

// Programs of the first cards. Cards only draw to an offscreen target. They
// turn shadows off, but no light on their stage casts any, so the programs are
// the same with the map's renderer state.
let sampled:ReturnType<typeof samples>|undefined
export function cardPrograms():ProgramJob[] {
  const {stage,camera}=sampled??=samples()
  return everyJob(stage,camera,[true])
}

// Render only cards that the scrolling chooser mounts. Reuse the map renderer
// and one small render target. The retained texture is independent of game time.
// The map may replace its renderer, so read the current one for every card.
export function decorationCards(currentRenderer:()=>T.WebGLRenderer) {
  const width=192,height=160
  let previewTarget:T.WebGLRenderTarget|undefined
  const pixels=new Uint8Array(width*height*4)
  const {stage,camera}=studio()
  const cache=new Map<string,Card>()
  const pending=new Set<string>()
  let scheduled=false

  function render({kind,choice}:Card,renderer:T.WebGLRenderer) {
    const target=previewTarget??=new T.WebGLRenderTarget(width,height,{colorSpace:T.SRGBColorSpace})
    const model=decorationModel(kind,0,choice,'card')
    const gl=renderer.getContext() as WebGL2RenderingContext
    const previous=renderer.getRenderTarget(),clear=renderer.getClearColor(new T.Color())
    const alpha=renderer.getClearAlpha(),shadow=renderer.shadowMap.enabled,auto=renderer.autoClear
    const {seconds,night,rain,distant}=waterUniforms
    const water={seconds:seconds.value,night:night.value,rain:rain.value,distant:distant.value}
    try {
      const bounds=new T.Box3(),box=new T.Box3(),mat=new T.Matrix4()
      stage.add(model.root)
      model.root.updateMatrixWorld(true)
      model.root.traverseVisible(node=>{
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
      // Every still uses the same clear daylight and near water detail,
      // including fountains and park ponds after eviction from the cache.
      seconds.value=night.value=rain.value=0
      distant.value=false
      renderer.render(stage,camera)
      // Return the fence promise without awaiting it. Restore the map synchronously.
      return renderer.readRenderTargetPixelsAsync(target,0,0,width,height,pixels)
    } finally {
      gl.bindBuffer(gl.PIXEL_PACK_BUFFER,null)
      seconds.value=water.seconds;night.value=water.night
      rain.value=water.rain;distant.value=water.distant
      renderer.setRenderTarget(previous)
      renderer.setClearColor(clear,alpha)
      renderer.shadowMap.enabled=shadow
      renderer.autoClear=auto
      model.dispose()
    }
  }
  function makeTexture(){
    const source=new CanvasSource({width,height,resolution:1,transparent:true,scaleMode:'linear'})
    const ctx=source.context2D, image=ctx.createImageData(width,height)
    const stride=width*4
    for(let y=0;y<height;y++){
      image.data.set(pixels.subarray(y*stride,(y+1)*stride),(height-y-1)*stride)
    }
    ctx.putImageData(image,0,0)
    source.update()
    return new Texture({source})
  }
  async function publish(id:string,card:Card){
    const renderer=currentRenderer(),gl=renderer.getContext(),state=renderer.state
    if(gl.isContextLost())return
    // Three rebuilds state on restoration even if the GL context object survives.
    const stale=()=>renderer!==currentRenderer()||renderer.state!==state||gl.isContextLost()
    let retry=false
    try {
      await render(card,renderer)
    } catch(error){
      if(!stale())throw error
    } finally {
      retry=stale()
      if(!retry&&cache.get(id)===card){
        pending.delete(id)
        card.releaseSign?.()
        card.releaseSign=undefined
      }
    }
    // A remount after cancellation has a new Card, even under the same id.
    if(retry||cache.get(id)!==card)return
    const texture=card.texture=makeTexture()
    for(const receive of card.waiting.splice(0))receive(texture)
  }
  async function next(){
    // Keep the id queued and the single pixel buffer reserved through the fence.
    // Other mounts of the same card join the existing waiters.
    try {
      if(globalThis.document?.hidden)return
      const id=pending.values().next().value
      if(id)await publish(id,cache.get(id)!)
    } finally {
      scheduled=false
      schedule()
    }
  }
  function schedule(){
    if(!scheduled&&pending.size){scheduled=true;requestAnimationFrame(next)}
  }
  // Generated CanvasSources do not participate in the UI texture GC. Keep
  // up to 40 cards in LRU order, protecting mounted and sliding-out layers.
  function trim(limit=40){
    if(cache.size<=limit)return
    for(const [id,card] of cache){
      if(card.users)continue
      cache.delete(id)
      card.texture?.destroy(true)
      if(cache.size<=limit)break
    }
  }
  function mount(kind:string,receive:Receive,{variety,stage}:DecorationChoice={}){
    const id=[kind,variety,stage].join('/')
    const card:Card=cache.get(id)??{kind,choice:{variety,stage},users:0,waiting:[]}
    cache.delete(id)
    cache.set(id,card)
    card.users++
    trim()
    if(card.texture)receive(card.texture)
    else{
      card.waiting.push(receive)
      // Keep network waits out of the one-card-per-frame queue.
      const enqueue=()=>{pending.add(id);schedule()}
      if(kind==='tavern')card.releaseSign??=waitForInnSign(enqueue)
      else if(isShopKind(kind))card.releaseSign??=waitForShopSign(kind,enqueue)
      else if(kind==='mahjongParlor')card.releaseSign??=waitForMahjongSign(enqueue)
      else if(kind==='boardGameClub')card.releaseSign??=waitForBoardGameSign(enqueue)
      else enqueue()
    }
    let released=false
    return ()=>{
      if(released)return
      released=true
      card.users--
      if(!card.texture){
        const i=card.waiting.indexOf(receive)
        if(i!==-1)card.waiting.splice(i,1)
        if(!card.users){
          card.releaseSign?.()
          pending.delete(id)
          cache.delete(id)
        }
      }
      trim()
    }
  }
  function releaseBackgroundResources(){
    trim(0)
    // scheduled stays true through the asynchronous readback, even after unmount.
    if(!previewTarget||scheduled||currentRenderer().getContext().isContextLost())return
    previewTarget.dispose()
    previewTarget=undefined
  }
  return Object.assign(mount,{releaseBackgroundResources})
}
