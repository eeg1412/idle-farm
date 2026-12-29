import * as T from 'three'
import {BufferImageSource,Container,Rectangle,Sprite,Texture} from '../gl-ui/index.ts'
import {CardRig,cardStage} from './line-card-stage'
import type {Harbor} from './scene'

type Line={kind:string,index:number}
type Box={x:number,y:number,width:number,height:number}
type Card=Line&{
 rig:CardRig,views:Map<Sprite,number>,sheet?:Sheet,row:number,ready:boolean,
 parcels?:Harbor['parcels'],plot?:any,revision:number,
 // Views that lay out around the model's visible height; told on every published change.
 watchers:Map<Sprite,(fill:number)=>void>,fill?:number,
 // While a new size is rendered and read back, every view keeps showing this last published frame.
 held?:Held
}
type Held={sheet:Sheet,row:number}
// Occupies a held row: no card renders into it, no other card takes it, and its sheet stays alive.
// Its pixels stay in the render target (scissored passes clear only their own row).
const reserved={reserved:true} as const
const cardAt=(entry:Card|typeof reserved|undefined)=>entry===reserved?undefined:entry

// One readback in flight. Pixels start at the first row read; the other fields are per strip row,
// as they were when the read was issued.
type Capture={pixels:Uint8Array,cards:(Card|undefined)[],revisions:number[],drawn:number[]}

// One contiguous PBO read and one UI texture upload per publish, over the rows redrawn since they
// were last published. Frame coordinates start at the bottom of the render target, so flip the
// sprite, not the bytes. source.resource always holds the newest published pixels of every row:
// the UI uploads the whole buffer after a context restore.
class Sheet {
 readonly target:T.WebGLRenderTarget
 readonly source:BufferImageSource
 readonly frames:Texture[]
 readonly rows:(Card|typeof reserved|undefined)[]
 readonly spare:Capture[]=[]
 // Per row: serial of the last render, and the render serial of the pixels in source.resource.
 readonly drawn:number[]
 readonly shown:number[]
 pending=0
 sequence=0
 published=0
 disposed=false
 readonly size:number
 constructor(size:number,limit:number){
  this.size=size
  // Batch a full list together where possible, but keep each transfer at
  // most 2 MiB (or a single native-resolution detail card).
  const count=Math.max(1,Math.min(8,Math.floor(limit/size),Math.floor(512*1024/(size*size))))
  const height=size*count
  this.rows=new Array(count).fill(undefined)
  this.drawn=new Array(count).fill(0)
  this.shown=new Array(count).fill(0)
  this.target=new T.WebGLRenderTarget(size,height,{colorSpace:T.SRGBColorSpace,generateMipmaps:false})
  this.target.scissorTest=true
  this.source=new BufferImageSource({resource:new Uint8Array(size*height*4),width:size,height,format:'rgba8unorm',
   alphaMode:'premultiplied-alpha',scaleMode:'linear'})
  this.frames=this.rows.map((_,i)=>new Texture({source:this.source,frame:new Rectangle(0,i*size,size,size)}))
 }
 capture():Capture{
  const count=this.rows.length
  return this.spare.pop()??{pixels:new Uint8Array(this.size*this.size*count*4),
   cards:new Array(count).fill(undefined),revisions:new Array(count).fill(0),drawn:new Array(count).fill(0)}
 }
 dispose(){
  this.disposed=true
  this.spare.length=0
  this.target.dispose()
  for(const frame of this.frames)frame.destroy()
  this.source.destroy()
 }
}

function reportFill(card:Card){
 if(!card.ready||card.fill===card.rig.fill)return
 card.fill=card.rig.fill
 for(const watch of card.watchers.values())watch(card.fill)
}

function present(card:Card){
 const shown=card.ready?{sheet:card.sheet!,row:card.row}:card.held
 for(const [sprite,side] of card.views){
  sprite.visible=Boolean(shown)
  if(shown){
   const {sheet,row}=shown
   sprite.texture=sheet.frames[row]
   sprite.scale.set(side/sheet.size,-side/sheet.size)
  }else sprite.texture=Texture.EMPTY
 }
}

export function lineCards(map:Harbor,markDirty:()=>void){
 const cards=new Map<string,Card>(),sheets:Sheet[]=[]
 // Read map.renderer at each use: the map may replace it (graphics settings).
 const {production}=map
 let stage:ReturnType<typeof cardStage>|undefined
 let pending=0,dirty=false,cleanup=false
 let environment=map.scene.environment

 function freeRow(sheet:Sheet,row:number){
  sheet.rows[row]=undefined
  if(!sheet.rows.some(Boolean)){
   sheets.splice(sheets.indexOf(sheet),1)
   sheet.dispose()
  }
 }
 // Call after present() has moved the sprites off the held frame.
 function freeHeld(held?:Held){
  if(held)freeRow(held.sheet,held.row)
 }
 // resize: the card moves to a sheet of another size. Its last published frame stays shown, with
 // its row reserved, until the new size is read back. A resize before that keeps the older frame.
 function detach(card:Card,resize=false){
  const sheet=card.sheet,held=card.held
  const hold=resize&&card.ready&&sheet
  const drop=held&&(!resize||hold)
  if(drop)card.held=undefined
  if(!sheet){freeHeld(drop?held:undefined);return}
  card.revision++
  card.ready=false
  card.sheet=undefined
  if(hold){
   card.held={sheet,row:card.row}
   sheet.rows[card.row]=reserved
  }
  present(card)
  if(!hold)freeRow(sheet,card.row)
  freeHeld(drop?held:undefined)
 }
 function release(){
  cleanup=false
  for(const [id,card] of cards){
   if(card.views.size)continue
   detach(card)
   card.rig.dispose()
   production.releaseCard(id)
   cards.delete(id)
  }
  if(!cards.size){stage?.dispose();stage=undefined}
 }
 function mount(parent:Container,{kind,index}:Line,box:Box,watch?:(fill:number)=>void){
  const id=kind+index
  let card=cards.get(id)
  if(!card){
   card={kind,index,views:new Map(),watchers:new Map(),rig:new CardRig(),row:-1,ready:false,revision:0}
   cards.set(id,card)
  }
  const sprite=parent.addChild(new Sprite({eventMode:'none'}))
  sprite.anchor.set(.5)
  sprite.position.set(box.x+box.width/2,box.y+box.height/2)
  card.views.set(sprite,Math.min(box.width,box.height))
  if(watch){
   card.watchers.set(sprite,watch)
   if(card.ready)watch(card.fill??card.rig.fill)
  }
  present(card)
  markDirty()
  function remove(){
   card!.watchers.delete(sprite)
   if(!card!.views.delete(sprite))return
   if(!sprite.destroyed)sprite.destroy()
   // The same list/detail may be remounted during this synchronous redraw.
   if(!cleanup){cleanup=true;queueMicrotask(release)}
   markDirty()
  }
  sprite.once('destroyed',remove)
  return remove
 }

 async function publish(sheet:Sheet){
  const {target,size,rows,drawn,shown}=sheet
  const serial=++sheet.sequence,probe=environment
  const capture=sheet.capture()
  const {pixels}=capture
  // Read one span from the first to the last row not yet published. Rows of an earlier read still
  // in flight belong to it, so the newest result never lacks a row that only an older one has.
  let first=rows.length,last=0
  for(let i=0;i<rows.length;i++){
   const card=cardAt(rows[i])
   capture.cards[i]=card
   capture.revisions[i]=card?card.revision:0
   capture.drawn[i]=drawn[i]
   if(rows[i]&&drawn[i]>shown[i]){first=Math.min(first,i);last=i}
  }
  const texels=size*size
  const renderer=map.renderer
  const gl=renderer.getContext() as WebGL2RenderingContext
  pending++;sheet.pending++
  try {
   const result=renderer.readRenderTargetPixelsAsync(target,0,first*size,size,(last-first+1)*size,
    pixels.subarray(0,(last-first+1)*texels*4))
   // r180 keeps the PBO bound while waiting for its fence. Leave the shared
   // context ready for the map and the decoration chooser's readback.
   gl.bindBuffer(gl.PIXEL_PACK_BUFFER,null)
   await result
   if(sheet.disposed||map.contextLost||map.scene.environment!==probe)return
   // Fence polling can resolve out of order. A newer read covers every row
   // unpublished when it was issued, so it subsumes all older results.
   if(serial<=sheet.published)return
   sheet.published=serial
   // An older read may have published the outer rows meanwhile. The rows
   // rendered for this read are still unpublished, so both loops stop.
   let from=first,to=last
   while(capture.drawn[from]<=shown[from])from++
   while(capture.drawn[to]<=shown[to])to--
   for(let i=from;i<=to;i++)shown[i]=capture.drawn[i]
   ;(sheet.source.resource as Uint8Array).set(
    pixels.subarray((from-first)*texels*4,(to-first+1)*texels*4),from*texels*4)
   sheet.source.update(from*texels,(to+1)*texels)
   for(let i=0;i<rows.length;i++){
    const card=cardAt(rows[i])
    if(!card||card!==capture.cards[i]||card.revision!==capture.revisions[i])continue
    if(!card.ready){
     // The new size replaces the held frame in the same step.
     const held=card.held
     card.held=undefined
     card.ready=true;present(card)
     freeHeld(held)
    }
    reportFill(card)
   }
   dirty=true
   markDirty()
  } catch(error){
   if(!gl.isContextLost()&&!sheet.disposed&&map.scene.environment===probe){
    for(const entry of sheet.rows){const card=cardAt(entry);if(card)card.rig.invalid=true}
    throw error
   }
  } finally {
   pending--;sheet.pending--
   capture.cards.fill(undefined)
   sheet.spare.push(capture)
  }
 }

 function update(world:any,clock:number){
  if(cleanup)release()
  if(!cards.size||map.contextLost)return false
  if(environment!==map.scene.environment){
   // Harbor replaces its probe on context restoration. Even the cached
   // rows and stationary shadow maps now need to be rendered again.
   environment=map.scene.environment
   for(const card of cards.values())card.rig.invalid=true
  }
  const {renderer}=map
  const limit=renderer.capabilities.maxTextureSize
  const scale=renderer.domElement.width/map.w
  for(const card of cards.values()){
   const before=card.plot
   if(card.parcels!==map.parcels){
    card.parcels=map.parcels
    card.plot=map.parcels.find(p=>p.kind===card.kind&&p.index===card.index)
   }
   const model=production.cardModel(world,card.kind,card.index,card.plot,map.lastFrame/1000,clock)
   const plot=card.plot
   if(card.rig.model!==model||before?.x!==plot?.x||before?.z!==plot?.z||before?.turn!==plot?.turn){
    card.rig.model=model
    card.rig.invalid=true
    card.revision++
    // A changed model or plot clears every view, held frame included.
    const held=card.held
    card.held=undefined
    card.ready=false;present(card)
    freeHeld(held)
    dirty=true
   }
   const size=Math.min(limit,Math.max(32,Math.ceil(Math.max(...card.views.values())*scale/32)*32))
   if(card.sheet?.size!==size){
    detach(card,true)
    let sheet=sheets.find(s=>s.size===size&&s.rows.includes(undefined))
    if(!sheet){sheet=new Sheet(size,limit);sheets.push(sheet)}
    card.sheet=sheet
    card.rig.invalid=true
    card.row=sheet.rows.indexOf(undefined)
    sheet.rows[card.row]=card
   }
  }
  // r180 issues readPixels into a private PBO before awaiting its fence.
  // The same target can accept the next frame immediately, with no shared
  // CPU destination. Two samples per strip cover an outstanding frame.
  // Never enqueue skipped frames. Saturated strips resume at map.lastFrame.
  for(let left=sheets.length;left>0&&pending<6;left--){
   const sheet=sheets.shift()!
   sheets.push(sheet)
   // A strip holding only held frames has nothing to render or read back.
   if(sheet.pending>=2||!sheet.rows.some(cardAt))continue
   stage??=cardStage(map)
   if(stage.render(sheet.target,sheet.rows.map(entry=>cardAt(entry)?.rig),sheet.drawn,sheet.sequence+1))void publish(sheet)
  }
  const changed=dirty
  dirty=false
  return changed
 }
 function clear(){
  for(const card of cards.values())for(const sprite of card.views.keys())sprite.destroy()
  release()
 }
 return {mount,update,clear}
}
