import {Container,Graphics,Rectangle} from '../gl-ui/index.ts'
import {Harbor,slot} from './scene'
import {runStartup} from './startup'
import type {CameraGlide} from './placement-camera'
import type {SharedThreeHost} from './shared-renderer'
import {inspectionDemo} from './inspection-demo'
import {boardOffset} from './plot-grid'
import {initialPlot} from './initial-plot'
import {mountProductionFloats} from './production-floats'
import {mountTavernWarnings} from './tavern-warnings'
import {mountHouseActions,type HouseActionId} from './house-actions'
import {decorationCards} from './decoration-cards'
import {lineCards} from './line-cards'
import {createManorOwnerStage} from './manor-owner-preview'
import {isRaining} from './weather'
import {decorationFootprint,decorationKinds,farmDecorKind,nearestLineGhost,sameDecoration} from '../game/harbor.ts'
import {decorationUnlocked} from '../game/crop-decorations.ts'
import {countDecorations,decorationAtLimit,decorationQuote} from '../game/decoration-economy.ts'
import {isRoadside,parkingTurns} from '../game/parking.ts'
import {isEntertainmentKind} from '../game/entertainment-catalog.ts'
import {isHouseKind,type HouseRoofColorId} from '../game/house-catalog.ts'
import {isShopKind} from '../game/shop-catalog.ts'
import {houseHasFurniture} from '../game/house-interior.ts'
import {t} from '../i18n/index.ts'
import {taskGuide} from './task-guide'
import {mountEstateManagerWish} from '../view/estate-manager-wish.ts'
import {mountEstateSurprise} from '../view/estate-surprise.ts'
import {createPerformanceHud} from '../view/performance-hud.ts'

declare const __DEV_TEST_MODE__:boolean
const development=typeof __DEV_TEST_MODE__!=='undefined'&&__DEV_TEST_MODE__

type Frame={left:number,top:number,right:number,bottom:number}
const ghostSnapshot=({kind,x,z,turn})=>({kind,x,z,turn})
const sameGhost=(a,b)=>!!a&&!!b&&a.kind===b.kind&&a.x===b.x&&a.z===b.z&&a.turn===b.turn
const decorChoice=({variety,stage})=>variety===undefined?{}:stage===undefined?{variety}:{variety,stage}
const sameQuote=(a,b)=>a.cost===b.cost&&a.stock===b.stock&&(a.target===b.target||sameDecoration(a.target,b.target))
const sameHouse=(a,b)=>!!a&&!!b&&a.kind===b.kind&&a.x===b.x&&a.z===b.z&&a.turn===b.turn&&a.instanceId===b.instanceId
const hasRoofActionBubble=(kind:string)=>isHouseKind(kind)||isEntertainmentKind(kind)
// Called only for a free plot. Keep the entrance on the same side when possible.
function plotTurn({kind,turn},{x,z}){
 if(!isRoadside(kind))return turn
 const turns=parkingTurns(x,z)
 return turns.includes(turn)?turn:turns[0]
}

// The UI canvas stage owns all controls, dialogs, badges and tutorial overlays.
// Only contextual indicators are projected. Building hits use the model itself.
export async function harborFactory(sharedHost?:SharedThreeHost,options?:{onProgress?:(value:number)=>void}){
 const {scene,host}=await runStartup(Harbor.startup(sharedHost),options?.onProgress)
 let preview:ReturnType<typeof decorationCards>
 let committing:object|null=null
 let inInterior=false
 // 「查看」: the camera is on its way to this building, whose bubble opens on arrival. Kept across remounts.
 let trip:{instanceId:number,glide:CameraGlide}|undefined
 function mount(parent:Container,opts:any){
  const {width:W,height:H,markDirty,getWorld,blocked}=opts
  preview??=decorationCards(()=>host.renderer)
  const cards=lineCards(scene,markDirty)
  scene.resize(W,H);scene.sync(getWorld())
  scene.crew.configure(opts.sessionSeed,opts.managerGenders)
  if(opts.inIntro())scene.home()
  // The shared host owns the underlying WebGL canvas, its lifecycle and DOM replacement.
  // UI canvas hit areas stay in logical map coordinates even when the portrait viewport moves.
  const ui=opts.renderer.canvas as HTMLCanvasElement
  host.mountCanvas(ui)
  function placeCanvas({x,y,width,height}){
   host.placeCanvas({x,y,width,height})
  }
  const surface=parent.addChild(new Container())
  surface.hitArea=new Rectangle(0,0,W,H)
  surface.eventMode='static';surface.cursor='grab'
  const indicators=parent.addChild(new Container({eventMode:'none'}))
  const hudBottom=(opts.insetTop??0)+50
  const gh=Math.max(18,Math.min(20,Math.round(W*.05)))
  let presentation=opts,lastFrame=0,edit=null,active=true
  // Readiness belongs to this mount. Keep lastFrame for pacing and weather smoothing on return.
  let openingReady=false
  let previewSite:string|null=null,previewRaised=false
  let demo:ReturnType<typeof inspectionDemo>|undefined
  const gate=()=>!active||blocked()||parent.destroyed||!parent.parent
  // A page or dialog is open over the map. Panning, zooming and taps outside it still work; a tap
  // that opens something closes the open page or dialog first.
  const covered=()=>!!opts.covered?.()
  const takeOver=(run:()=>void)=>covered()&&opts.takeOver?opts.takeOver(run):run()
  const pins=scene.buildings.map((b,i)=>{
   const {id}=b
   const cell=indicators.addChild(new Container({label:'estate-indicator-'+id}))
   const focus=cell.addChild(new Graphics())
   const keyboard=indicators.addChild(new Container())
   const bind=opts.bind(keyboard,0,0,1,1,()=>{
    if(gate()||edit)return
    if(!cell.visible)scene.focus(b.x,b.z)
    opts.onOpen(id)
   })
   let guide,guideSignature='',bounds
   // The highest point on screen above the roof centre, including a raised signal.
   function peak(){
    const {signal}=b,size=scene.scale
    let y=scene.project(b.x+b.roof.x,b.roof.y,b.z+b.roof.z).y
    // Hold the full clearance until the lid closes. From the front its
    // far edge can project above the top of the exclamation mark.
    if(signal.raised||signal.active){
     const {top:tip,lidTop}=signal
     const edge=scene.project(b.x+lidTop.x,lidTop.y,b.z+lidTop.z)
     // The camera's local up vector projects the lid's half-width onto screen Y.
     const edgeRise=.98*Math.abs(scene.camera.matrixWorld.elements[4])*size
     y=Math.min(y,scene.project(b.x+tip.x,tip.y,b.z+tip.z).y,edge.y-edgeRise)
    }
    return y
   }
   // The whole model with its sign, chimneys and moving parts, a raised signal and the guide bubble.
   function frame():Frame{
    const {left,right,top,bottom}=scene.buildingBounds(b)
    return {left:Math.min(left,guide?.left??left),right:Math.max(right,guide?.right??right),
     top:Math.min(top,peak(),guide?.top??top),bottom:Math.max(bottom,guide?.bottom??bottom)}
   }
   function position(){
    const signal=b.signal
    const testing=development&&(previewSite==='all'||previewSite===id)
    const raised=testing?previewRaised:!edit&&presentation.signalSites.has(id)
    if(signal.raised!==raised){
     signal.raised=raised
     signal.updated=scene.lastFrame
    }
    if(edit&&!testing&&signal.active)signal.update(false,1)
    const mid=scene.project(b.x,0,b.z),at=scene.project(b.x+b.roof.x,b.roof.y,b.z+b.roof.z)
    const size=scene.scale
    const x=Math.round(at.x),y=Math.round(mid.y)
    const top=Math.round(peak()-.4*size)
    const bottom=Math.round(y+size*5.25),radius=Math.ceil(7.4*size)
    cell.position.set(x,y)
    cell.visible=!edit&&((x>0&&x<W&&bottom>hudBottom&&top<H)||(id==='tasks'&&opts.inIntro()))
    const focused=presentation.focusedIndex===i
    focus.visible=focused
    if(focused)focus.clear().roundRect(-radius,top-y,2*radius,bottom-top,6)
      .stroke({color:0xfff0a9,width:2})
    // Only the merchant shows a guide bubble; the task house has no current-task bubble.
    const name=id==='merchant'?presentation.merchantGuide:undefined
    const key=name&&cell.visible?[name,focused,x,top,bottom,y].join('|'):''
    if(guideSignature!==key){
     guide?.layer.destroy({children:true})
     guide=key?taskGuide(cell,name,W,gh,top,bottom,hudBottom,focused):undefined
     guideSignature=key
    }
    bounds={left:Math.max(0,Math.min(x-radius,guide?.left??W)),
     right:Math.min(W,Math.max(x+radius,guide?.right??0)),
     top:Math.max(hudBottom,Math.min(top,guide?.top??H)),
     bottom:Math.min(H,Math.max(bottom,guide?.bottom??0))}
    bind(cell.visible?bounds:{left:0,top:0,right:0,bottom:0})
   }
   return {id,cell,position,frame,
    hit(x,y){
     return cell.visible&&guide&&x>=guide.left&&x<=guide.right&&y>=guide.top&&y<=guide.bottom
    }}
  })
  const outputs=mountProductionFloats(parent,scene,opts.managerWish,hudBottom)
  const warnings=mountTavernWarnings(parent,hudBottom,opts.parkingWarningIcon)
  const wishes=mountEstateManagerWish(parent,{width:W,...opts.managerWish})
  const roaming={forEachIdleOutdoors(visit,has,delay=0){
    if(edit||opts.inIntro()||(development&&demo))return
    for(const p of scene.crew.staff){
     if(!p.outdoors||!p.node.visible||!has(p.role)||p.activity||scene.lastFrame/1000-p.since<delay)continue
     const at=scene.project(p.node.position.x,3.65,p.node.position.z)
     // Bubbles grow with the camera when zoomed in; zooming out keeps the base size.
     if(at.x>0&&at.x<W&&at.y>hudBottom+25&&at.y<H)visit(p.id,p.role,p.gender,at.x,at.y,scene.zoom)
    }
  }}
  const surprise=mountEstateSurprise(parent,{...opts.estateSurprise,width:W,height:H,hudBottom,flight:scene.flight,markDirty})
  surprise.setViewport(0,H)
  const houseActions=mountHouseActions(parent,{width:W,height:H,hudBottom,icon:opts.houseActionIcon})
  const pointers=new Map<number,any>()
  let skip=false
  let hoverPoint:{x:number;y:number}|null=null
  const overHouseAction=(pos:{x:number;y:number}|null)=>
   !!pos&&!gate()&&!edit&&!covered()&&!(development&&demo)&&houseActions.visible&&houseActions.hit(pos.x,pos.y)!==null
  const isGrabbing=()=>{
   if(!pointers.size)return false
   if(pointers.size>1||skip)return true
   for(const p of pointers.values())return !p.houseAction
   return false
  }
  const desiredCursor=()=>isGrabbing()?'grabbing':overHouseAction(hoverPoint)?'pointer':'grab'
  function syncCursor(forceEvents=false){
   const next=desiredCursor()
   surface.cursor=next
   if(!hoverPoint&&!forceEvents)return
   const events=opts.renderer?.events
   if(!events)return
   const cursor=gate()||(!isGrabbing()&&covered())?null:next
   if(events.rootBoundary)events.rootBoundary.cursor=cursor
   events.setCursor?.(cursor)
  }
  function findHouseById(instanceId:number,world=getWorld()){
   if(!Number.isSafeInteger(instanceId)||!world?.decorations)return undefined
   return world.decorations.find(d=>isHouseKind(d.kind)&&d.instanceId===instanceId)
  }
  function projectedHouseRoof(house:{x:number;z:number}){
   const p=scene.project(house.x+boardOffset,7.5,house.z+boardOffset)
   return p.x>=0&&p.x<=W&&p.y>=0&&p.y<=H?p:null
  }
  function houseRoofFor(house:{x:number;z:number},allowFallback=false){
   return scene.ornamentRoofPoint(house.x,house.z)??(allowFallback?projectedHouseRoof(house):null)
  }
  function liveHouse(target,world=getWorld()){
   if(!target||!hasRoofActionBubble(target.kind)||!world?.decorations)return undefined
   return world.decorations.find(d=>sameHouse(d,target))
  }
  // Set while a bubble opened by id waits for its building's model: the camera has just reached it.
  let awaitingModel=false
  function dismissHouseActions(){
   if(houseActions.dismiss()){markDirty();syncCursor()}
  }
  const houseActionsBlocked=(allowWhileBlocked:boolean)=>
   (allowWhileBlocked?!active||parent.destroyed||!parent.parent:gate())||edit||covered()||opts.inIntro()||(development&&demo)
  function showHouseActions(ornament,allowWhileBlocked=false){
   if(houseActionsBlocked(allowWhileBlocked)){dismissHouseActions();return false}
   const live=liveHouse(ornament)
   if(!live){dismissHouseActions();return false}
   opts.cancelHouseRoofColor?.()
   let moved=false
   let roof=houseRoofFor(live,allowWhileBlocked)
   if(!roof&&allowWhileBlocked){
    scene.focus(live.x+boardOffset,live.z+boardOffset)
    position()
    moved=true
    roof=houseRoofFor(live,true)
   }
   if(!roof){dismissHouseActions();return false}
   const top=houseActions.topAt(roof.y,scene.zoom)
   if(top<hudBottom+4){
    scene.pan(0,hudBottom+8-top)
    if(allowWhileBlocked)position()
    moved=true
    roof=houseRoofFor(live,allowWhileBlocked)
    if(!roof){dismissHouseActions();return false}
   }
   awaitingModel=allowWhileBlocked&&!scene.ornamentRoofPoint(live.x,live.z)
   const changed=houseActions.open(live,roof,scene.zoom)
   if(changed||moved){markDirty();syncCursor()}
   return houseActions.visible
  }
  const buildingById=(instanceId:number)=>
   getWorld()?.decorations?.find(d=>d.instanceId===instanceId&&hasRoofActionBubble(d.kind))
  // Slides to the building with room for its bubble under the top bar, then opens the bubble.
  function travelTo(instanceId:number):boolean{
   trip=undefined
   const live=buildingById(instanceId)
   if(!live||houseActionsBlocked(true))return false
   dismissHouseActions()
   const start={cx:scene.cx,cz:scene.cz}
   scene.focus(live.x+boardOffset,live.z+boardOffset)
   const roof=houseRoofFor(live,true)
   const top=roof?houseActions.topAt(roof.y,scene.zoom):Infinity
   if(top<hudBottom+4)scene.pan(0,hudBottom+8-top)
   const glide=scene.glideFrom(start)
   if(glide.arrived)return showHouseActions(live,true)
   trip={instanceId,glide}
   markDirty()
   return true
  }
  function continueTrip(){
   if(!trip)return
   // A model that loaded on the way can stand higher than estimated: slide on to the corrected spot.
   if(trip.glide.arrived)travelTo(trip.instanceId)
   else if(!scene.following(trip.glide))trip=undefined
  }
  function syncHouseActions(world){
   if(!houseActions.visible)return false
   let changed=false
   if(edit||covered()||opts.inIntro()||(development&&demo))changed=houseActions.dismiss()
   else{
    const live=liveHouse(houseActions.selected,world)
    let roof=live?scene.ornamentRoofPoint(live.x,live.z):null
    if(live&&awaitingModel){
     if(roof){
      // The real roof can stand higher than the estimate the bubble opened with.
      awaitingModel=false
      const top=houseActions.topAt(roof.y,scene.zoom)
      if(top<hudBottom+4){scene.pan(0,hudBottom+8-top);roof=scene.ornamentRoofPoint(live.x,live.z)}
     }else roof=projectedHouseRoof(live)
    }
    changed=live?houseActions.update(roof,scene.zoom):houseActions.dismiss()
   }
   if(changed)syncCursor()
   return changed
  }

  function projectPlotCenter(x:number,z:number,height=2.2){
   return scene.project(x+boardOffset,height,z+boardOffset)
  }
  function projectDecorationCenter(kind:string,x:number,z:number,turn=0):{x:number;y:number}{
   const cells=decorationFootprint(kind,x,z,turn)
   const count=cells.length||1
   let sumX=0,sumZ=0
   for(const cell of cells){sumX+=cell.x;sumZ+=cell.z}
   const cx=(cells.length?sumX/count:x)+boardOffset
   const cz=(cells.length?sumZ/count:z)+boardOffset
   const base=scene.project(cx,0,cz)
   const roof=scene.ornamentRoofPoint(x,z)
   if(roof&&Number.isFinite(roof.x)&&Number.isFinite(roof.y)){
    return {x:(base.x+roof.x)/2,y:(base.y+roof.y)/2}
   }
   return scene.project(cx,2.2,cz)
  }
  // The model is gathered in the frame after the camera reaches it. Until then use a house-sized box.
  function houseFrame(house:{x:number;z:number}):Frame{
   const model=scene.ornamentBounds(house.x,house.z)
   if(model)return model
   const base=scene.project(house.x+boardOffset,0,house.z+boardOffset)
   const roof=scene.project(house.x+boardOffset,7.5,house.z+boardOffset)
   const side=5.2*scene.scale
   return {left:base.x-side,right:base.x+side,top:roof.y,bottom:base.y+3.6*scene.scale}
  }
  // The guide's ring reaches 12 px past the frame. When any of it would be cut, move the camera, and
  // zoom out if the frame is too large, leaving room for the arrow above and the small bubble below.
  function reveal(frameOf:()=>Frame):Frame|undefined{
   let frame=frameOf()
   const ring=12
   if(frame.left<ring||frame.right>W-ring||frame.top<hudBottom+ring||frame.bottom>H-ring){
    let top=hudBottom+60,bottom=H-80
    if(bottom-top<96){top=hudBottom+ring+2;bottom=H-ring-2}
    const side=24
    const fit=Math.min((W-2*side)/(frame.right-frame.left),(bottom-top)/(frame.bottom-frame.top))
    if(fit<1){scene.magnify(fit);position();frame=frameOf()}
    scene.pan((W-frame.left-frame.right)/2,(top+bottom-frame.top-frame.bottom)/2)
    position()
    markDirty()
    frame=frameOf()
   }
   const left=Math.max(0,Math.floor(frame.left)),right=Math.min(W,Math.ceil(frame.right))
   const top=Math.max(hudBottom,Math.floor(frame.top)),bottom=Math.min(H,Math.ceil(frame.bottom))
   return right>left&&bottom>top?{left,top,right,bottom}:undefined
  }
  const emitSceneFloat=(message:string,at?:{x:number;y:number})=>{
   if(opts.sceneFloat)opts.sceneFloat(message,at)
   else opts.toast(message)
  }
  function canPlaceAt(plot,request){
   return !!plot&&scene.free(plot,request)
  }
  // Quote the actual plot after automatic selection or a tap, including any
  // decoration hidden under a line ghost. Keep the target independent of world.
  function atPlot(world,request,plot){
   const current=scene.ornamentAt(plot)
   const turn=plotTurn(request,plot)
   const next={...request,x:plot.x,z:plot.z,turn,cover:!!current}
   if(!request.decor)return next
   // New placements share this check on launch, retarget and both sides of ghost approval.
   const placed=countDecorations(world.decorations)
   if(!request.origin&&decorationAtLimit(request.kind,placed)){
    opts.toast(t('harbor.decorLimit'))
    return null
   }
   const target=current?{...current}:null
   const quote=decorationQuote(world,request.kind,target,placed)
   const cost=request.origin?0n:quote.cost
   return {...next,cost,decorQuote:{cost,stock:quote.stock,target}}
  }
  function begin(kind,index=-1,preferred=null,cost=0n,origin=null){
   const w=getWorld()
   scene.sync(w)
   const decor=decorationKinds.includes(kind)
   if(decor&&!origin&&!decorationUnlocked(kind,w.unlocked))return
   const pending=index>=0&&w.pendingLines?.some(b=>b.kind===kind&&b.index===index)
   const line=index<0?null:scene.parcels.find(b=>b.kind===kind&&b.index===index)
   if(index>=0&&!line&&!pending)return
   // A matching ghost supplies only the initial plot and turn for the preview.
   const match=!preferred&&!decor&&!line?nearestLineGhost(w,kind):null
   const current=decor&&scene.ornamentAt(preferred)
   const roadside=isRoadside(kind)
   const newRoadside=roadside&&!origin
   const request={kind,index,cost,decor,pending,origin,turn:line?.turn??match?.turn??(current?.kind===kind?current.turn:0),
     recipe:index>=0?slot(w,kind,index).recipe:null}
   let dest=line||preferred||match
   if(!canPlaceAt(dest,request)||(newRoadside&&current?.kind===kind)){
    if(match){opts.toast(t('harbor.busy'));return}
    dest=initialPlot(scene,w.lineGhosts??[],kind,preferred,origin)
    if(!dest){
     const canClear=w.lineGhosts?.some(p=>canPlaceAt(p,request)&&(!newRoadside||scene.ornamentAt(p)?.kind!==kind))
     opts.toast(t(canClear?'harbor.clearGhosts':roadside?'harbor.noParkingSpace':'harbor.noSpace'))
     return
    }
   }
   const next=atPlot(w,{...request,...(origin&&decorChoice(origin))},dest)
   if(!next)return
   opts.cancelHouseRoofColor?.()
   const dismissed=houseActions.dismiss()
   edit=next
   position()
   if(dismissed)syncCursor()
   scene.place(edit)
   if(!line&&!origin)scene.focusPlacement(hudBottom,opts.placementBottom(kind))
   else{
    const x=edit.x+boardOffset,z=edit.z+boardOffset
    const v=scene.project(x,0,z)
    if(v.x<45||v.x>W-45||v.y<hudBottom+62||v.y>H-135)scene.focus(x,z)
   }
   markDirty()
  }
  function cancel(){scene.stopPlacementFocus();edit=null;position();scene.place(null);opts.refresh()}
  function selectGhost(ghost){
   scene.sync(getWorld())
   if(!sameGhost(scene.ghostAt(ghost),ghost))return
   opts.cancelHouseRoofColor?.()
   const dismissed=houseActions.dismiss()
   edit={...ghostSnapshot(ghost),index:-2,ghostSelection:true}
   position();if(dismissed)syncCursor();scene.place(edit);markDirty();opts.refresh()
  }
  // Orientation and locale changes remount the map with the same immutable edit object.
  async function submit(name,...args){
   if(!edit||committing)return false
   scene.stopPlacementFocus()
   committing=edit
   try{
    if(!await opts.action(name,...args))return false
    const map=opts.currentMap()
    if(map?.edit!==committing)return false
    scene.sync(getWorld())
    map.cancel()
    return true
   }finally{committing=null}
  }
  function removeGhost(){
   if(!edit?.ghostSelection||gate())return
   return submit('removeLineGhost',ghostSnapshot(edit))
  }
  async function retrieve(){
   if(!edit?.decor||gate())return
   const {origin,kind}=edit
   if(!origin){
    cancel()
    opts.openPlot(null,kind)
    return
   }
   const doRetrieve=async()=>{
    const at=projectDecorationCenter(origin.kind,origin.x,origin.z,origin.turn)
    if(!await submit('placeDecoration',null,origin.x,origin.z,origin.turn,origin,null))return
    emitSceneFloat(t('harbor.removed'),at)
   }
   if(isHouseKind(origin.kind)&&houseHasFurniture(getWorld(),origin.instanceId)&&opts.confirmRetrieveHouse){
    opts.confirmRetrieveHouse(origin,doRetrieve)
    return
   }
   await doRetrieve()
  }
  function blockedMessage(plot){
   if(isRoadside(edit?.kind)&&(!plot||!parkingTurns(plot.x,plot.z).length))return t('harbor.'+edit.kind+'Road')
   const target=plot&&scene.ornamentAt(plot)
   const sameOriginTarget=!!target&&!!edit?.origin&&edit.origin.x===target.x&&edit.origin.z===target.z&&edit.origin.instanceId===target.instanceId
   if(target&&isHouseKind(target.kind)&&!(edit?.decor&&edit.kind===target.kind&&(!edit.origin||sameOriginTarget))){
    return t('harbor.houseBlocked')
   }
   if(target&&isShopKind(target.kind)&&!sameOriginTarget){
    return t('harbor.shopBlocked')
   }
   if(target&&isEntertainmentKind(target.kind)&&!sameOriginTarget){
    return t('harbor.entertainmentBlocked')
   }
   if(!plot||!edit?.decor)return t('harbor.busy')
   if(edit.origin&&target&&!scene.parcels.some(p=>p.x===plot.x&&p.z===plot.z))return t('harbor.decorBusy')
   return t('harbor.occupied')
  }
  const directions=(e:any)=>isRoadside(e.kind)?parkingTurns(e.x,e.z):[0,1,2,3]
  const rotatable=(e:any)=>!!e&&!e.ghostSelection&&directions(e).length>1
  function rotate(){
   if(!edit||edit.ghostSelection)return
   const turns=directions(edit)
   if(turns.length<2){
    if(turns.length===1&&!committing&&!gate()&&!covered()&&isRoadside(edit.kind)){
     opts.toast(t('harbor.'+edit.kind+'Facing'))
    }
    return
   }
   edit={...edit,turn:turns[(turns.indexOf(edit.turn)+1)%turns.length]};scene.place(edit)
   markDirty()
  }
  function chooseVariety(expected,choice){
   if(edit!==expected||!edit?.decor||!farmDecorKind(edit.kind)||committing||gate())return false
   // Replace both fields together, leaving the original record for move/retrieval validation.
   const {variety,stage,...placement}=edit
   edit={...placement,...choice}
   scene.place(edit);markDirty()
   return true
  }
  async function confirm(approval=null,expectedEdit=null){
   // The overwrite dialog blocks normal confirms. Its button may commit only the
   // exact edit and ghost captured when it opened.
   if(!edit||edit.ghostSelection||(expectedEdit?edit!==expectedEdit||!active||parent.destroyed:gate()))return false
   const approvedGhost=expectedEdit?approval:null
   const {kind,index,x,z,turn,cost,decor,pending}=edit
   const world=getWorld()
   scene.sync(world)
   const footprint=decor?decorationFootprint(kind,x,z,turn):[edit]
   const ghosts=footprint.map(cell=>scene.ghostAt(cell)).filter(Boolean)
   if(ghosts.length>1){opts.toast(t('harbor.clearGhosts'));return false}
   const ghost=ghosts[0]
   if(expectedEdit&&!sameGhost(ghost,approvedGhost))return false
   if(!scene.free(edit,edit)){opts.toast(blockedMessage(edit));return false}
   if(decor){
    // Recheck on both sides of the overwrite dialog. A stock preview must
    // never become a purchase without first showing the new quote.
    const next=atPlot(world,edit,edit)
    if(!next)return false
    const changed=!sameQuote(edit.decorQuote,next.decorQuote)
    if(changed){
     edit=next;scene.place(edit);markDirty();opts.refresh()
    }
    if(world.decorationShells<next.cost){opts.toast(t('harbor.shellShort'));return false}
    if(changed)return false
   }
   if(ghost&&!approvedGhost&&(decor||ghost.kind!==kind)){
    opts.confirmGhost(ghostSnapshot(ghost),edit)
    return false
   }
   if(decor){
    const current=scene.ornamentAt(edit)
    if(!ghost&&current&&current.x===edit.x&&current.z===edit.z&&sameDecoration(current,edit)){cancel();return true}
    const creatingHouse=isHouseKind(kind)&&!edit.origin&&current?.kind!==kind
    const creatingShop=isShopKind(kind)&&!edit.origin
    if(!await submit('placeDecoration',kind,x,z,turn,edit.origin,approvedGhost,decorChoice(edit),edit.decorQuote))return false
    if(!creatingHouse){
     const at=projectDecorationCenter(kind,x,z,turn)
     emitSceneFloat(t('harbor.placed'),at)
    }
    if(creatingHouse){
     const placed=getWorld()?.decorations?.find(d=>d.x===x&&d.z===z&&d.kind===kind&&Number.isSafeInteger(d.instanceId))
     if(placed)opts.onHouseCreated?.(placed)
    }
    if(creatingShop)opts.onShopCreated?.(kind)
    return true
   }
   // Confirming a line left where it was simply ends the move.
   if(index>=0&&scene.parcels.some(p=>p.kind===kind&&p.index===index&&p.x===x&&p.z===z&&p.turn===turn)){
    cancel();return true
   }
   const id=index<0?(getWorld().facilities[kind]??getWorld().stations[kind]).length:index
   if(!await submit('placeBrick',kind,index,x,z,turn,null,cost,approvedGhost))return false
   if(index<0)opts.openLine(kind,id)
   else{
    const at=projectPlotCenter(x,z,2.0)
    emitSceneFloat(t(pending?'harbor.placed':'harbor.moved'),at)
   }
   return true
  }
  function tap(x:number,y:number,held:boolean){
   if(gate()||(development&&demo))return
   // A move in progress stays as it is while a page or dialog is open.
   if(edit&&covered())return
   if(!edit&&houseActions.visible){
    const action=y>=hudBottom?houseActions.hit(x,y):null
    if(action){
     const target=houseActions.selected
     dismissHouseActions()
     const live=liveHouse(target)
     if(!live)return
     if(action==='edit')takeOver(()=>startMove(live.kind,-1,{x:live.x,z:live.z},0n,{...live}))
     else if(action==='roofColor')takeOver(()=>opts.openHouseRoofColor?.(live))
     else if(action==='rename')takeOver(()=>opts.renameHouse?.(live))
     else if(isEntertainmentKind(live.kind))takeOver(()=>opts.openEntertainment?.(live))
     else takeOver(()=>opts.openHouse?.(live))
     return
    }
    if(y<hudBottom){dismissHouseActions();return}
    const pick:any=scene.pick(x,y)
    const ornament=pick.type==='empty'?scene.ornamentAt(pick.plot):undefined
    if(!held&&ornament&&hasRoofActionBubble(ornament.kind)){
     if(sameHouse(ornament,houseActions.selected))dismissHouseActions()
     else showHouseActions(ornament)
     return
    }
    dismissHouseActions()
    return
   }
   const bubble=y>=hudBottom&&wishes.bubbleAt(x,y)
   if(!edit&&bubble){takeOver(()=>opts.onManagerTap(bubble));return}
   if(y<hudBottom)return
   if(!edit&&warnings.hit(x,y)){takeOver(opts.onParkingWarning);return}
   const hint=pins.find(p=>p.hit(x,y))
   if(!edit&&hint){takeOver(()=>opts.onOpen(hint.id));return}
   const pick:any=scene.pick(x,y)
   // A release can reach the input queue before the long-press timer runs.
   if(held&&pick.type==='ghost')return
   if(edit?.ghostSelection){
    const plot=pick.type==='line'||pick.type==='ghost'?pick.p:pick.plot
    if(plot&&(plot.x!==edit.x||plot.z!==edit.z))cancel()
    return
   }
   if(edit){
    if(!pick.plot&&!isRoadside(edit.kind))return
    const world=getWorld()
    if(edit.decor)scene.sync(world)
    if(!canPlaceAt(pick.plot,edit)){opts.toast(blockedMessage(pick.plot));return}
    scene.stopPlacementFocus()
    const next=atPlot(world,edit,pick.plot)
    if(!next)return
    const refresh=(edit.decor?!sameQuote(edit.decorQuote,next.decorQuote):next.cover!==edit.cover)||rotatable(edit)!==rotatable(next)
    edit=next;scene.place(edit);markDirty()
    if(refresh)opts.refresh()
   }else if(pick.type==='house')takeOver(()=>opts.onOpen(pick.id))
   else if(pick.type==='parcel')void surprise.claim()
   else if(pick.type==='person'){
    const {role,gender,activity,id}=pick.p
    const manager={role,gender,activity,raining:isRaining(opts.weatherSession.rain),wish:wishes.shownItem(id)}
    takeOver(()=>opts.onManagerTap(manager))
   }
   else if(pick.type==='line'){const {kind,index}=pick.p;takeOver(()=>opts.openLine(kind,index))}
   else if(pick.type==='ghost')takeOver(()=>opts.currentMap()?.selectGhost(pick.p))
   else if(pick.type==='empty'){
    const ornament=scene.ornamentAt(pick.plot)
    if(!ornament){takeOver(()=>opts.openPlot(pick.plot));return}
    if(hasRoofActionBubble(ornament.kind)){
     if(!held)takeOver(()=>showHouseActions(ornament))
     return
    }
    if(isShopKind(ornament.kind)){
     if(!held)takeOver(()=>opts.openShop?.(ornament))
     return
    }
    takeOver(()=>startMove(ornament.kind,-1,{x:ornament.x,z:ornament.z},0n,{...ornament}))
   }
  }
  function startMove(kind,index=-1,preferred=null,cost=0n,origin=null){
   begin(kind,index,preferred,cost,origin)
   opts.refresh()
  }
  const longPressMs=500
  let longPress
  const stopTimer=()=>{clearTimeout(longPress);longPress=undefined}
  const coords=e=>parent.toLocal(e.global)
  const updateHover=e=>{
   if(e.pointerType!=='mouse')return
   const pos=coords(e)
   hoverPoint={x:pos.x,y:pos.y}
   surface.cursor=desiredCursor()
  }
  surface.on('pointerover',updateHover)
  surface.on('pointermove',updateHover)
  surface.on('pointerout',e=>{
   if(e.pointerType!=='mouse')return
   hoverPoint=null
   surface.cursor=isGrabbing()?'grabbing':'grab'
  })
  surface.on('pointerdown',e=>{
   if(gate())return
   scene.stopPlacementFocus()
   if(!pointers.size)skip=false
   const pos=coords(e)
   const isMouse=e.pointerType==='mouse'
   if(isMouse)hoverPoint={x:pos.x,y:pos.y}
   const houseAction=isMouse&&!pointers.size&&overHouseAction(pos)
   pointers.set(e.pointerId,{start:pos,at:pos,down:e.timeStamp,houseAction})
   syncCursor()
   if(pointers.size>1){skip=true;stopTimer();return}
   if(!edit&&pos.y>hudBottom&&!(development&&demo)&&!warnings.hit(pos.x,pos.y)&&!houseActions.hit(pos.x,pos.y))longPress=setTimeout(()=>{
    if(gate()||edit||skip||!pointers.has(e.pointerId))return
    const hit:any=scene.pick(pos.x,pos.y)
    // A long press moves a line or a decoration alike.
    if(hit.type==='line'){skip=true;dismissHouseActions();const {kind,index}=hit.p;takeOver(()=>startMove(kind,index))}
    else if(hit.type==='ghost')skip=true
    else if(hit.type==='empty'){
     const ornament=scene.ornamentAt(hit.plot)
     if(ornament){skip=true;dismissHouseActions();takeOver(()=>startMove(ornament.kind,-1,{x:ornament.x,z:ornament.z},0n,{...ornament}))}
    }
   },longPressMs)
  })
  surface.on('globalpointermove',e=>{
   const a=pointers.get(e.pointerId)
   if(!a||gate())return
   const now=coords(e),before=a.at
   if(!skip&&Math.hypot(now.x-a.start.x,now.y-a.start.y)>6){skip=true;stopTimer();syncCursor()}
   if(pointers.size>1){
    const [first,second]=pointers.values()
    const other=a===first?second:a===second?first:undefined
    if(other){
     const b=other.at
     scene.magnify(Math.max(2,Math.hypot(now.x-b.x,now.y-b.y))/Math.max(2,Math.hypot(before.x-b.x,before.y-b.y)),(b.x+now.x)/2,(b.y+now.y)/2)
    }
   }else if(skip)scene.pan(now.x-before.x,now.y-before.y)
   a.at=now
  })
  const stop=(e,cancelled=false)=>{
   const pointer=pointers.get(e.pointerId)
   if(!pointer)return
   stopTimer()
   if(cancelled)hoverPoint=null
   pointers.delete(e.pointerId)
   if(cancelled){
    if(!pointers.size)syncCursor()
    return
   }
   const isMouse=e.pointerType==='mouse'
   if(!pointers.size){
    const v=coords(e)
    if(isMouse)hoverPoint={x:v.x,y:v.y}
    if(!skip)tap(v.x,v.y,e.timeStamp-pointer.down>=longPressMs)
    syncCursor(isMouse)
   }
  }
  surface.on('pointerup',e=>stop(e));surface.on('pointerupoutside',e=>stop(e,true));surface.on('pointercancel',e=>stop(e,true))
  const onWindowPointerEnd=(e:PointerEvent)=>stop(e,true)
  const onWindowBlur=()=>{
   stopTimer()
   if(!pointers.size)return
   pointers.clear()
   hoverPoint=null
   syncCursor()
  }
  window.addEventListener('pointercancel',onWindowPointerEnd)
  window.addEventListener('pointerup',onWindowPointerEnd)
  window.addEventListener('blur',onWindowBlur)
  surface.on('wheel',e=>{
   if(gate())return
   const v=coords(e)
   scene.magnify(Math.exp(-Math.max(-160,Math.min(e.deltaY,160))*.0018),v.x,v.y)
  })
  function keyboard(e){
   const target=e.target as {tagName?:string;isContentEditable?:boolean}|null
   const tag=typeof target?.tagName==='string'?target.tagName.toUpperCase():''
   if(tag==='INPUT'||tag==='TEXTAREA'||tag==='SELECT'||target?.isContentEditable)return
   if(gate()||covered()||e.ctrlKey||e.metaKey||e.altKey)return
   // Escape closes the live tool before it can cancel a placement.
   if(development&&(previewSite||demo)&&e.key==='Escape')return
   const keys={a:()=>scene.pan(50,0),d:()=>scene.pan(-50,0),w:()=>scene.pan(0,50),s:()=>scene.pan(0,-50),
    home:()=>scene.home(),'+':()=>scene.magnify(1.24),'=':()=>scene.magnify(1.24),'-':()=>scene.magnify(1/1.24),
    ...(edit?{r:rotate,escape:cancel}:houseActions.visible?{escape:dismissHouseActions}:{})}
   const key=e.key.toLowerCase()
   if(Object.hasOwn(keys,key)){
    e.preventDefault();e.stopImmediatePropagation()
    if(key==='r'&&e.repeat&&isRoadside(edit.kind)&&!rotatable(edit))return
    keys[key]();markDirty()
   }
  }
  window.addEventListener('keydown',keyboard,true)
  function pause(){stopTimer();pointers.clear();surface.cursor=desiredCursor();surprise.pause();outputs.clear()}
  function suspend(){
   if(development&&demo){demo.play(null);demo=undefined}
   scene.setHouseRoofPreview(null)
   houseActions.dismiss()
   hoverPoint=null;surface.cursor='grab'
   active=false;if(!inInterior)host.hideCanvas();pause();cards.clear();if(edit){edit=null;scene.place(null)}
  }
  parent.on('destroyed',()=>{
   suspend()
   window.removeEventListener('keydown',keyboard,true)
   window.removeEventListener('pointercancel',onWindowPointerEnd)
   window.removeEventListener('pointerup',onWindowPointerEnd)
   window.removeEventListener('blur',onWindowBlur)
  })
  let projection=-1,signalLayout=-1,lastEdit
  function position(){
   for(const pin of pins)pin.position()
   if(edit){warnings.update();if(houseActions.dismiss())syncCursor()}
   projection=scene.projection;signalLayout=scene.signalLayout;lastEdit=edit
  }
  function update(now,enabled,live){
   active=true
   const world=getWorld()
   if(!world||(!live&&lastFrame)){
    if(!world&&houseActions.dismiss())syncCursor()
    return outputs.clear()
   }
   scene.sync(world)
   // An expansion can restore the selected plot while another drawer is open.
   if(edit?.ghostSelection&&!committing&&!sameGhost(scene.ghostAt(edit),edit))cancel()
   const balloon=surprise.update(now,enabled&&!edit)
   const clock=opts.clock(now)
   const rendered=scene.frame(now,clock,opts.estateClock,opts.weatherSession.rain,!lastFrame)
   const produced=enabled&&!edit&&!opts.inIntro()&&!(development&&demo)?outputs.update(now,world):outputs.clear()
   if(!rendered){
    const houseAction=syncHouseActions(world)
    return balloon||produced||houseAction
   }
   continueTrip()
   const previews=cards.update(world,clock)
   const moved=!lastFrame||projection!==scene.projection||signalLayout!==scene.signalLayout||lastEdit!==edit
   lastFrame=now
   if(moved)position()
   const warning=warnings.update(edit||opts.inIntro()||(development&&demo)?undefined:scene.tavernWarnings(),scene.zoom)
   const bubble=wishes.update(now,roaming)
   const houseAction=syncHouseActions(world)
   // A lost context can precede its canvas event. Only query GL until the map is ready.
   // The loading screen also covers the one-off work that follows the first frame.
   if(!openingReady)openingReady=scene.settled&&!scene.needsRendererRestore&&!host.renderer.getContext().isContextLost()
   return moved||warning||bubble||balloon||produced||previews||houseAction
  }
  // The final action redraw can already show the purchased line on this plot. Keep the
  // in-flight edit through that redraw so submit can finish and open the new line once.
  const resume=opts.resumeEdit
  if(resume&&(resume===committing||(resume.ghostSelection?sameGhost(scene.ghostAt(resume),resume):scene.free(resume,resume)))){
   edit=resume
   scene.place(edit)
  }
  position()
  return {placeCanvas,launch:begin,editDecoration(ornament:any){if(ornament){scene.sync(getWorld());startMove(ornament.kind,-1,{x:ornament.x,z:ornament.z},0n,{...ornament})}},cancel,rotate,confirm,retrieve,chooseVariety,selectGhost,removeGhost,get edit(){return edit},get rotatable(){return rotatable(edit)},
   // A placement or move is being submitted (its panel stays until the action has finished).
   get committing(){return !!committing},
   decorationAnchor:()=>scene.decorationAnchor(),decorationPreview:preview,
   linePreview:cards.mount,
   home(){scene.home();markDirty()},
   focus(id){const b=scene.buildings.find(b=>b.id===id);if(b){scene.focus(b.x,b.z);markDirty()}},
   height:H,update,suspend,pauseAnimations:pause,
   get openingReady(){return openingReady},
   get openingProgress(){return scene.openingProgress},
   get needsRendererRestore(){return scene.needsRendererRestore},
   get suspendedForInterior(){return inInterior},
   get renderer(){return host.renderer},
   suspendForInterior(){openingReady=false;inInterior=true;active=false;scene.setHouseRoofPreview(null);houseActions.dismiss();hoverPoint=null;surface.cursor='grab';pause();scene.suspendForInterior()},
   resumeFromInterior(){openingReady=false;inInterior=false;active=true;scene.resumeFromInterior();markDirty()},
   setHouseRoofPreview(instanceId:number|null,roofColor?:HouseRoofColorId){
    scene.setHouseRoofPreview(instanceId,roofColor)
    markDirty()
   },
   revealHouseForBottomPanel(x:number,z:number,panelTop:number){
    const wx=x+boardOffset,wz=z+boardOffset
    const base=scene.project(wx,0,wz)
    const roof=scene.project(wx,7.5,wz)
    const left=44,right=W-44
    const top=hudBottom+12,bottom=panelTop-16
    const minX=Math.min(base.x,roof.x),maxX=Math.max(base.x,roof.x)
    const minY=Math.min(base.y,roof.y),maxY=Math.max(base.y,roof.y)
    let dx=0,dy=0
    if(right>=left){
     if(minX<left&&maxX>right)dx=(left+right)/2-(minX+maxX)/2
     else if(minX<left)dx=left-minX
     else if(maxX>right)dx=right-maxX
    }
    if(bottom>=top){
     if(maxY-minY>bottom-top)dy=(top+bottom)/2-(minY+maxY)/2
     else if(maxY>bottom)dy=bottom-maxY
     else if(minY<top)dy=top-minY
    }else{
     dy=(top+bottom)/2-(minY+maxY)/2
    }
    if(dx||dy){
     scene.pan(dx,dy)
     markDirty()
    }
   },
   prepareBuildings(){scene.flag=true;position()},
   setPresentation(next){presentation=next;scene.flag=true;position()},
   ...(development?{
    setInspectionPreview(site:string|null){
     if(site!==null){
      if(edit||!active)return 'unavailable'
      if(houseActions.dismiss())syncCursor()
      stopTimer()
      scene.sync(getWorld())
      demo??=inspectionDemo(scene)
     }
     const result=demo?.play(site)??'unavailable'
     if(!site||result==='unavailable'){
      if(site)demo?.play(null)
      demo=undefined
     }
     scene.flag=true;position();markDirty()
     return result
    },
    setRoofSignalPreview(site:string|null,raised:boolean){
     if(site!==previewSite&&site&&site!=='all'){
      const b=scene.buildings.find(b=>b.id===site)
      if(!b)return
      const p=b.signal.top
      const at=scene.project(b.x+p.x,p.y,b.z+p.z)
      scene.pan(W/2-at.x,H*.42-at.y)
     }
     previewSite=site;previewRaised=raised
     scene.flag=true;position();markDirty()
    }
   }:{}),
   invalidateLiveScenes(){scene.flag=true},
   retryFailedAssets(keys){surprise.retryFailedAssets(keys)},
   // Guided play and the opening: bring the building wholly into view, then return the
   // rectangle around its whole model, or undefined when it does not show.
   revealSite(id){
    const pin=pins.find(p=>p.id===id)
    return pin&&!edit?reveal(pin.frame):undefined
   },
   revealHouse(instanceId:number):Frame|undefined{
    const house=findHouseById(instanceId)
    return house&&reveal(()=>houseFrame(house))
   },
   // The action bubble of one placed house or entertainment building. `moveCamera` slides the camera to
   // it first and opens the bubble there; otherwise the camera jumps, only when the roof is off screen.
   openHouseActionsById(instanceId:number,moveCamera=false):boolean{
    if(moveCamera)return travelTo(instanceId)
    const building=buildingById(instanceId)
    return !!building&&showHouseActions(building,true)
   },
   houseActionBounds(instanceId:number,actionId:HouseActionId):{left:number;top:number;right:number;bottom:number}|null{
    if(houseActions.selected?.instanceId!==instanceId)return null
    const live=liveHouse(houseActions.selected,getWorld())
    if(!live)return null
    const roof=houseRoofFor(live,true)
    if(houseActions.update(roof,scene.zoom)){markDirty();syncCursor()}
    return houseActions.actionBounds(actionId)
   },
   projectDecorationCenter
  }
 }
 // The factory retains both caches across UI unmounts. Never create either to trim it.
 return Object.assign(mount,{
  createPerformanceHud(options:Omit<Parameters<typeof createPerformanceHud>[0],'getHost'>){
   return createPerformanceHud({...options,getHost:()=>host})
  },
  createManorOwnerStage,
  releaseBackgroundResources():void{
   preview?.releaseBackgroundResources()
   scene.releaseBackgroundResources()
   // No frame follows while hidden: submit the deletions, including those of a house scene.
   if(!host.contextLost)host.renderer.getContext().flush()
  }
 })
}
