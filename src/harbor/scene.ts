import * as T from 'three'
import {tierFor} from './bricks'
import {PlotMarks} from './plot-marks'
import {Backdrop} from './backdrop'
import {SunView} from './sun-view'
import {liveSunRain} from './sun-response'
import type {LocalLightPass} from './local-light-pass'
import {Assembly} from './batches'
import {Production,slot,tickLine} from './production'
import {LineGhosts} from './line-ghosts'
import {cropPhase} from './crops/cycle'
export {slot} from './production'
import {building} from './buildings'
import {addresses} from './addresses'
import {roofSignal} from './roof-signal'
import {roofGlow} from './roof-glow'
import {applyNaturalLighting,renderSunDirection,skylight} from './daylight'
import {Atmosphere} from './atmosphere'
import {mark,traceFrame} from '../platform/diagnostics.ts'
import {canvasPresented} from '../platform/canvas-cover.ts'
import {DeferredPrograms,OpeningPrograms,type GpuProgram} from './program-warmup.ts'
import {rehearsalJobs,rehearsalRoot} from './program-rehearsal.ts'
import {shopTotalStock} from '../game/commerce.ts'
import {isEnterableDecoration,validPlacement} from '../game/production-lines.ts'
import {isHouseKind,type HouseRoofColorId} from '../game/house-catalog.ts'
import {isShopKind,shopStorageCapacity,type ShopKind} from '../game/shop-catalog.ts'
import {buildTown,type Town} from './town'
import {traffic} from './traffic'
import {ParkingVisits} from './parking-visits'
import {PassageBook} from './passage-book'
import {isRoadside,parkingTurns,showsTourismRange,withinTourismRange} from '../game/parking.ts'
import {life} from './life'
import {townspeople} from './staff'
import {HarborFlight} from './flight'
import {lineModel} from './lines'
import {lawnPower,previewLamp} from './line-light'
import {lightProgress} from './line-progress'
import {plaquePower} from './plaque-light'
import {bakeLampShadows,restoreLampShadows} from './lamp-shadows'
import {decorationModel,pathConnections,type DecorationChoice} from './decorations'
import type {DecorationLights} from './decoration-light'
import {DecorationPlacement,decorationPeakLift,projectedHeight} from './placement'
import {modelOutline,type Outline} from './model-outline'
import {CameraGlide,PlacementFocus,cameraLimits,clampZoom,lineLift,lineBob} from './placement-camera'
import {boardOffset,onPlot} from './plot-grid'
import {decorationFootprint,isProtectedDecoration,layoutOf,plots,validDecorationPlacement} from '../game/harbor.ts'
import {estateDayAt,estateSunAt} from './day-cycle'
import {graphicsProfile,onGraphicsChange} from '../platform/graphics'
import {frameWork} from '../platform/diagnostics.ts'
// Imported for its side effect as well: it settles the initial automatic tier before any Harbor exists.
import {harborFrameProbe,invalidateMapTimer,mapPerformanceSession} from '../platform/graphics-detect'
import {getSharedThreeHost,type SharedThreeHost} from './shared-renderer'

export {addresses}
type Ornament=DecorationChoice & {kind:string,x:number,z:number,turn:number,instanceId?:number}
type OrnamentModel=DecorationChoice & ReturnType<typeof decorationModel> & {kind:string,joins:number}
const emptyOrnaments:Ornament[]=[]
function plotIndex(items:readonly {x:number,z:number}[]){
 const index=new Map<string,number>()
 items.forEach(({x,z},i)=>index.set(x+','+z,i))
 return index
}
function ornamentPlotIndex(items:readonly Ornament[]){
 const index=new Map<string,number>()
 items.forEach((item,i)=>{
  for(const cell of decorationFootprint(item.kind,item.x,item.z,item.turn)){
   index.set(cell.x+','+cell.z,i)
  }
 })
 return index
}
const drivewayKey=({x,z,turn}:Ornament)=>x+','+z+','+turn
const sameChoice=(a:DecorationChoice,b:DecorationChoice)=>a.variety===b.variety&&a.stage===b.stage&&a.roofColor===b.roofColor
// Models kept for decorations that left the view. The oldest go first. The
// limit rises to the most ever in view at once, so zooming back out finds them.
const parkedLimit=96
// Terrain and coming cars and guests are prepared only after the map has
// rested for a while, one step at a time, and only in frames that still have
// most of their time left.
const prewarmRest=30,prewarmSpacing=8,prewarmSpare=8
// Frame time so far plus the expected cost of the step must stay below this.
const prewarmLimit=12
// Between the first frame and the reveal the loading screen still covers the
// map. Programs and terrain share one slice per frame, past guests get another.
// It ends after calm frames in a row once both queues are empty, or at the limit.
const settlingSlice=10,settlingLimit=1500,settlingGap=1000
const calmFrames=3,calmGap=40
// Share of the opening progress that ends with the first frame.
const firstFrameShare=.9
// Everything layoutOf() reads. Game actions either replace these arrays or
// append to them, so the references and lengths identify one layout.
function layoutInputs(world:any):unknown[]{
 const {lineGhosts,decorations,pendingLines,bricks,facilities,stations}=world
 return [lineGhosts,decorations,pendingLines,bricks,
  lineGhosts?.length,decorations?.length,pendingLines?.length,bricks?.length,
  facilities.C.length,facilities.L.length,facilities.F.length,facilities.M.length,
  stations.I.length,stations.P.length]
}
const clamp=T.MathUtils.clamp, half=Math.PI/2
const seaBlue=new T.Color(0x399dd3),moonBlue=new T.Color(0x183e76)
// Unforced map frames are paced to 60 per second on a fixed grid of due times.
// A frame up to this early still counts, so 60 Hz timing jitter never drops one.
const frameInterval=1000/60,frameSlack=4
// About as many steps as buildTown() yields. It only paces the progress bar.
const townSteps=110
// Report the steps of one builder as its share of the whole startup.
function* share<R>(work:Generator<void,R,void>,steps:number,from:number,to:number):Generator<number,R,void>{
 for(let n=1;;n++){
  const step=work.next()
  if(step.done)return step.value as R
  yield from+(to-from)*Math.min(1,n/steps)
 }
}
export class Harbor {
 private readonly host:SharedThreeHost
 scene=new T.Scene()
 camera=new T.OrthographicCamera(-1,1,1,-1,.1,1080)
 private graphics!:ReturnType<typeof graphicsProfile>
 private graphicsPending=false
 renderer!:T.WebGLRenderer
 light=new T.DirectionalLight(0xfff1cd,2.18)
 sky=new T.HemisphereLight(0xfffcf3,0xa9b7de,1.84)
 rim=new T.DirectionalLight(0xb8ddff,.52)
 land!:Town
 cars!:ReturnType<typeof traffic>
 // Preview and accountless sessions use the original random draw. The live
 // estate replaces it with its own seed before the first dispatch.
 private visits!:ParkingVisits
 private parkingLots:Ornament[]=[]
 private heldDriveways=new Map<string,Ornament>()
 fx!:ReturnType<typeof life>
 crew!:ReturnType<typeof townspeople>
 flight=new HarborFlight((x,y,z)=>this.project(x,y,z))
 buildings:ReturnType<Harbor['createBuilding']>[]=[]
 private createBuilding([id,x,z]:typeof addresses[number]){
  const {hatch,...b}=building(id,()=>{this.backdrop?.invalidate();this.flag=true})
  b.root.position.set(x,0,z)
  // The lid stays in the moving batch even when closed. Keep the model's
  // live active and strength getters when attaching the reminder state.
  const signal=Object.assign(roofSignal(hatch),{raised:false,updated:0})
  b.root.add(signal.root)
  return {...b,id,x,z,signal}
 }
 signalLayout=0
 private roofLights=roofGlow(addresses.length)
 production=new Production()
 private lineGhosts=new LineGhosts()
 houses=new Assembly()
 backdrop!:Backdrop
 private readonly atmosphere=new Atmosphere()
 private prepareOutputs=true
 // Set until the map has been drawn once: compile without drawing first.
 private opening?:OpeningPrograms
 // Programs the first frame did not need, compiled while the map runs.
 private deferred?:DeferredPrograms
 // Set from the first frame until the one-off work behind it is done.
 private settling?:{elapsed:number,calm:number,fresh:boolean}
 // 0-1. The first frame's programs come first, then the settling. 1 once the
 // map has been drawn and has settled. Never decreases.
 openingProgress=0
 layoutDirty=true
 private planned?:unknown[]
 private prewarming=true
 // Expected cost of the next step in milliseconds.
 private prewarmCost=0
 private restingFrames=0
 projection=0
 bakedProjection=-1
 lastView?:T.OrthographicCamera
 renderedProjection=-1
 visibleBuildings:typeof this.buildings=[]
 bg=seaBlue.clone()
 private sunDirection=new T.Vector3()
 private readonly casters=new SunView()
 private readonly sunriseDirection=new T.Vector3()
 private sunriseKey=''
 private transmittedSun=0
 private renderedSun!:readonly number[]
 sampleTime=0
 daylight:any
 needed=0
 averageFrame=16.67
 parcels:any[]=[]
 ornaments:Ornament[]=[]
 private parcelIndex=plotIndex(this.parcels)
 private ornamentIndex=ornamentPlotIndex(this.ornaments)
 private visibleOrnaments=new Map<string,OrnamentModel>()
 private parkedOrnaments=new Map<string,OrnamentModel>()
 // Most decorations in view at once, and how many the layout had back then.
 private ornamentPeak=0
 private ornamentCount=0
 private activeOrnaments:OrnamentModel[]=[]
 private roofColorPreview:{instanceId:number,roofColor?:HouseRoofColorId}|null=null
 private houseRoofColors=new Map<number,HouseRoofColorId|undefined>()
 private shopStockRatios=new Map<ShopKind,number>()
 private missingParking=new Set<string>()
 private warningPoints:{x:number,y:number}[]=[]
 private roofOrientation=new T.Quaternion()
 private tavernHeights=new Map<number,number>()
 private tentHeights=new Map<number,number>()
 private ornamentHeights=new Map<string,number>()
 private lawnLights:T.Group[]=[]
 private fixtureLights:DecorationLights[]=[]
 private lampPosition=new T.Vector3()
 private placement?:DecorationPlacement
 private placementFocus?:PlacementFocus|CameraGlide

 w=1;h=1;scale=1;zoom=1;cx=-8;cz=-3
 angle=.165;targetAngle=.165; elevation=.747
 rain=0;night=0;seconds=0
 ray=new T.Raycaster()
 seaPlane=new T.Plane(new T.Vector3(0,1,0),0)
 worldRef:any
 lastFrame=0
 marks=new PlotMarks()
 private markerKey=''
 private markerSpan=0
 private markerX=0
 private markerZ=0
 private markerAngle=0
 probe!:ReturnType<typeof skylight>
 ghost:any
 current:any
 private get placementEdit(){return this.current?.ghostSelection?null:this.current}
 flag=true
 contextLost=false
 private suspendedForInterior=false
 private viewTargetsReleased=false
 private pendingRendererSync=false
 private pendingContextRestore=false
 private frameProbe!:ReturnType<typeof harborFrameProbe>
 private constructor(host:SharedThreeHost){
  this.host=host
 }
 // Yields the share of the work done so far.
 static *startup(host?:SharedThreeHost){
  host??=getSharedThreeHost()
  yield .02
  const map=new Harbor(host)
  map.land=yield* share(buildTown(),townSteps,.02,.55)
  yield .55
  map.cars=traffic()
  const passages=new PassageBook()
  map.visits=new ParkingVisits(Math.random,passages)
  yield .58
  yield* share(map.visits.prepareStatic(),4,.58,.72)
  yield .72
  map.fx=life()
  yield .75
  map.crew=townspeople(addresses,passages)
  for(let i=0;i<addresses.length;i++){
   yield .78+.18*i/addresses.length
   map.buildings.push(map.createBuilding(addresses[i]))
  }
  yield .96
  map.attachRenderer()
  yield 1
  return {scene:map,host}
 }
 // No yields between reading the current renderer/profile and subscribing
 // to changes: a renderer replacement can't strand the new environment map.
 private attachRenderer(){
  const host=this.host
  this.graphics=graphicsProfile()
  this.renderer=host.renderer
  this.contextLost=host.contextLost
  // Bake first. A failed bake must not leave a Backdrop shader-error
  // listener retaining this attempt on the shared renderer during retry.
  this.probe=skylight(this.renderer)
  this.backdrop=new Backdrop(this.renderer,this.scene,this.light)
  this.frameProbe=harborFrameProbe(this.renderer)
  this.scene.environment=this.probe.texture
  this.light.castShadow=true
  const sh=this.light.shadow
  Object.assign(sh.camera,{left:-68,right:68,top:68,bottom:-68,near:.5,far:345})
  sh.camera.updateProjectionMatrix(); sh.bias=-.000074;sh.normalBias=0
  this.setupRenderer()
  this.opening=new OpeningPrograms(this.renderer)
  this.rim.position.set(24,25,-36)
  this.scene.add(this.light,this.light.target,this.sky,this.rim)
  this.backdrop.fixed(this.land.root,this.houses.fixed.root,this.production.rigs.fixed.root)
  // Blend memories over the opaque actors and plot marks. Their depth
  // prepass never writes into the cached terrain or its lighting data.
  this.backdrop.live(this.land.moving,this.cars.root,this.visits.root,this.fx.root,this.crew.root,this.flight.root,this.marks,this.lineGhosts.root,
   this.houses.moving.root,this.roofLights.root,this.production.rigs.moving.root,rehearsalRoot())
  this.host.subscribe({
   onBeforeRendererReplace:()=>{
    this.frameProbe.dispose()
    this.atmosphere.dispose()
    this.probe.dispose()
    this.scene.environment=null
    const shadow=this.light.shadow
    shadow.map?.dispose();shadow.map=null
    this.backdrop.releaseTransientTargets()
   },
   onRendererReplaced:(r)=>{
    this.renderer=r
    this.contextLost=false
    if(this.suspendedForInterior){
     this.pendingRendererSync=true
     this.pendingContextRestore=false
     return
    }
    this.syncReplacedRenderer(r)
   },
   onContextLost:()=>{
    this.contextLost=true
    invalidateMapTimer()
   },
   onContextRestored:(r)=>{
    this.renderer=r
    this.contextLost=false
    if(this.suspendedForInterior){
     this.pendingContextRestore=true
     return
    }
    this.restoreAfterContextLoss()
   }
  })
  // The Harbor lives for the whole session. A change waits for the next frame
  // that can render: the map may be unmounted, hidden or without a context.
  onGraphicsChange(()=>{this.graphicsPending=true;this.flag=true})
 }
 private syncGraphicsLighting(){
  const g=this.graphics
  this.backdrop.setLocalLightSteps(g.localLightSteps)
  this.backdrop.configureSun({
   rebakePixels:g.sunRebakePixels,
   rebakeAngle:g.sunRebakeAngle,
   trafficPixels:g.trafficShadowPixels,
   minIntervalMs:g.minShadowIntervalMs
  })
 }
 private applyRendererState(){
  const r=this.renderer
  r.setRenderTarget(null)
  r.setScissorTest(false)
  r.setPixelRatio(1)
  r.toneMapping=T.NoToneMapping
  r.toneMappingExposure=1
  r.shadowMap.enabled=true
  r.shadowMap.type=this.graphics.shadowFilter==='basic'?T.BasicShadowMap:T.PCFShadowMap
  r.shadowMap.autoUpdate=false
  r.autoClear=true
 }
 // Shadow and pipeline settings of the current shared renderer.
 private setupRenderer(){
  const r=this.renderer
  this.restartPrograms()
  this.applyRendererState()
  this.backdrop.multisample=this.graphics.antialias
  this.syncGraphicsLighting()
  const res=Math.min(this.graphics.shadowSize,r.capabilities.maxTextureSize)
  this.light.shadow.mapSize.set(res,res)
 }
 // Programs belong to one renderer and one context. A map already on screen
 // redraws at once and only queues the rest again.
 private restartPrograms(){
  this.prepareOutputs=true
  this.deferred=undefined
  if(this.opening)this.opening=new OpeningPrograms(this.renderer)
 }
 private syncReplacedRenderer(r:T.WebGLRenderer){
  this.pendingRendererSync=false
  this.pendingContextRestore=false
  this.graphicsPending=false
  this.renderer=r
  this.graphics=graphicsProfile()
  this.backdrop.attach(r)
  this.setupRenderer()
  this.probe=skylight(r)
  this.scene.environment=this.probe.texture
  restoreLampShadows()
  this.fitBuffer()
  this.frameProbe=harborFrameProbe(r)
  this.contextLost=false
  this.flag=true
 }
 private restoreAfterContextLoss(){
  mark('map-restore-start')
  this.pendingContextRestore=false
  this.contextLost=false
  this.restartPrograms()
  this.atmosphere.dispose()
  this.probe.dispose()
  mark('map-skylight-start')
  this.probe=skylight(this.renderer)
  mark('map-skylight-end')
  this.scene.environment=this.probe.texture
  restoreLampShadows()
  this.flag=true;this.backdrop.restore()
  mark('map-restore-end')
 }
 resize(w:number,h:number){
  if(w===this.w&&h===this.h)return
  this.finishPlacementFocus()
  this.w=w;this.h=h;this.backdrop.invalidate()
  this.fitBuffer()
  this.view()
 }
 private fitBuffer(){
  const {w,h}=this
  const dpr=Math.min(devicePixelRatio||1,2,Math.sqrt(this.graphics.pixels/(w*h)))
  this.renderer.setSize(Math.round(w*dpr),Math.round(h*dpr),false)
 }
 // Apply the latest profile. Only the settings that changed are redone.
 private applyGraphics(){
  this.graphicsPending=false
  const before=this.graphics,next=graphicsProfile()
  this.graphics=next
  // Only the GPU choice needs a new context. Tier changes never rebuild the renderer.
  // A shadow filter change would need every program recompiled, which a new renderer
  // does by itself; the current tier table keeps every tier on PCF, so it never occurs.
  if(next.powerPreference!==before.powerPreference||next.shadowFilter!==before.shadowFilter){
   if(this.host.syncGraphicsIfNeeded())return
  }
  this.syncGraphicsLighting()
  if(next.maxCasterReachRatio!==before.maxCasterReachRatio)this.backdrop.invalidate()
  if(next.antialias!==before.antialias){
   // Reallocate the static cache with the new sample count. Programs do not
   // depend on a target's samples, so nothing is recompiled.
   this.backdrop.multisample=next.antialias
   this.backdrop.resample()
  }
  if(next.shadowSize!==before.shadowSize){
   const sh=this.light.shadow
   sh.map?.dispose();sh.map=null
   const res=Math.min(next.shadowSize,this.renderer.capabilities.maxTextureSize)
   sh.mapSize.set(res,res)
   this.backdrop.resetShadows()
  }
  if(next.pixels!==before.pixels){
   this.fitBuffer()
   this.backdrop.invalidate()
  }
  this.flag=true
 }
 view(){
  this.projection++
  const {w,h,camera:c}=this
  this.scale=Math.min(w/53,h/87)*this.zoom
  const x=w/this.scale/2,y=h/this.scale/2
  Object.assign(c,{left:-x,right:x,top:y,bottom:-y})
  this.cz=clamp(this.cz,cameraLimits.back,cameraLimits.front)
  this.cx=clamp(this.cx,cameraLimits.left,cameraLimits.right)
  const arm=435*Math.cos(this.elevation)
  c.position.set(this.cx+arm*Math.sin(this.angle),435*Math.sin(this.elevation),this.cz+arm*Math.cos(this.angle))
  c.lookAt(this.cx,0,this.cz);c.updateProjectionMatrix();c.updateMatrixWorld()
  this.flag=true
 }
 focusPlacement(top:number,bottom:number){
  this.stopPlacementFocus()
  if(!this.placementEdit||!this.ghost||bottom<=top)return
  const peak=this.placement?decorationPeakLift:lineLift+lineBob
  this.placementFocus=new PlacementFocus(this,this.ghost.root,peak,top,bottom)
  this.flag=true
 }
 stopPlacementFocus(){this.placementFocus=undefined}
 private finishPlacementFocus(){
  if(!this.placementFocus)return
  this.placementFocus.finish(this)
  this.stopPlacementFocus()
  this.view()
 }
 home(){this.stopPlacementFocus();this.cx=-8;this.cz=-3;this.zoom=1;this.angle=this.targetAngle=.165;this.view()}
 focus(x:number,z:number){this.stopPlacementFocus();this.cx=x;this.cz=z+2;this.view()}
 // Returns the camera to `start` and slides it to where it stands now. Any manual input stops the trip.
 glideFrom(start:{cx:number,cz:number}){
  this.stopPlacementFocus()
  const glide=new CameraGlide(start,this)
  if(glide.arrived)return glide
  this.cx=start.cx;this.cz=start.cz;this.view()
  this.placementFocus=glide
  return glide
 }
 following(glide:CameraGlide){return this.placementFocus===glide}
 pan(dx:number,dy:number){
  this.stopPlacementFocus()
  const a=this.angle,cs=Math.cos(a),sn=Math.sin(a)
  dy/=Math.sin(this.elevation)
  this.cx-=(dx*cs+dy*sn)/this.scale;this.cz-=(dy*cs-dx*sn)/this.scale;this.view()
 }
 magnify(f:number,x=this.w/2,y=this.h/2){
  this.stopPlacementFocus()
  const at=this.unproject(x,y)
  this.zoom=clampZoom(this.zoom*f);this.view()
  const to=this.unproject(x,y)
  this.cx+=at.x-to.x;this.cz+=at.z-to.z;this.view()
 }
 project(x:number,y:number,z:number){
  const v=new T.Vector3(x,y,z).project(this.camera)
  return {x:(v.x+1)*this.w/2,y:(1-v.y)*this.h/2}
 }
 unproject(x:number,y:number){
  this.ray.setFromCamera(new T.Vector2(2*x/this.w-1,1-2*y/this.h),this.camera)
  return this.ray.ray.intersectPlane(this.seaPlane,new T.Vector3())!
 }
 pick(x:number,y:number){
  const p=this.unproject(x,y)
  if(this.placementEdit){
   return {type:'place',plot:plots.find(q=>onPlot(q,p))}
  }
  const list:any[]=[...this.buildings.map(b=>({root:b.root,type:'house',id:b.id})),
    ...Array.from(this.visibleOrnaments.values(),m=>({root:m.root,type:'empty',plot:{x:m.root.position.x-boardOffset,z:m.root.position.z-boardOffset}})),
    ...this.crew.staff.filter(p=>p.outdoors).map(p=>({root:p.node,type:'person',p})),
    ...Array.from(this.production.models.values()).map(m=>({root:m.root,type:'line',p:m.p}))]
  let nearest=this.flight.hit(this.ray.ray,this.scale),match=Number.isFinite(nearest)?{type:'parcel'}:undefined
  for(const obj of list){
   if(!obj.root.visible)continue
   const q=this.project(obj.root.position.x,3,obj.root.position.z)
   if(Math.hypot(x-q.x,y-q.y)>this.scale*16+12)continue
   obj.root.updateMatrixWorld(true)
   const hit=this.ray.intersectObject(obj.root,true).find(hit=>{
    for(let m:T.Object3D|null=hit.object;m;m=m.parent)if(!m.visible)return false
    return true
   })
   if(hit&&hit.distance<nearest){match=obj;nearest=hit.distance}
  }
  const memory=this.lineGhosts.pick(this.ray.ray,nearest)
  if(memory)return {type:'ghost',p:memory}
  if(match)return match
  const found=this.parcels.find(q=>onPlot(q,p))
  if(found)return {type:'line',p:found}
  const plot=plots.find(q=>onPlot(q,p))
  const ghost=this.ghostAt(plot)
  if(ghost)return {type:'ghost',p:ghost}
  if(plot){
   const decor=this.ornamentAt(plot)
   return {type:'empty',plot:decor?{x:decor.x,z:decor.z}:plot}
  }
  const house=this.buildings.find(b=>Math.abs(b.x-p.x)<7&&Math.abs(b.z-p.z)<6)
  if(house)return {type:'house',id:house.id}
  return {type:'ground'}
 }
 // The map has been drawn and the loading screen may reveal it.
 get settled(){return this.openingProgress===1}
 get needsRendererRestore(){
  return this.contextLost||this.host.contextLost||this.pendingRendererSync||this.pendingContextRestore
 }
 suspendForInterior(){
  this.suspendedForInterior=true
  // The return from a house has no loading screen of its own. Draw at once.
  this.opening=undefined
  this.settling=undefined
  this.stopPlacementFocus()
  this.releaseViewTargets()
  this.flag=false
 }
 private releaseViewTargets(){
  if(this.viewTargetsReleased)return
  this.backdrop.releaseTransientTargets()
  const sh=this.light.shadow
  sh.map?.dispose();sh.map=null
  this.viewTargetsReleased=true
 }
 releaseBackgroundResources(){
  if(this.suspendedForInterior||this.viewTargetsReleased||this.contextLost||this.host.contextLost||
    this.renderer.getContext().isContextLost())return
  // Keep the camera and placement intact. prepare() rebakes at the current quality.
  this.releaseViewTargets()
  this.flag=true
 }
 resumeFromInterior(){
  this.suspendedForInterior=false
  this.host.syncGraphicsIfNeeded()
  if(this.pendingRendererSync){
   this.syncReplacedRenderer(this.host.renderer)
  }else if(this.pendingContextRestore){
   this.restoreAfterContextLoss()
  }
  this.applyRendererState()
  this.fitBuffer()
  this.backdrop.invalidate()
  this.flag=true
 }
 free(q:any,edit:any){
  if(!q)return false
  if(edit.decor){
   if(!validDecorationPlacement(edit.kind,q.x,q.z,edit.turn))return false
   if(isRoadside(edit.kind)&&!parkingTurns(q.x,q.z).length)return false
  }else if(!validPlacement(q.x,q.z,edit.turn)){
   return false
  }
  const cells=edit.decor?decorationFootprint(edit.kind,q.x,q.z,edit.turn):[q]
  const o=edit.decor?edit.origin:undefined
  const sameOrigin=(d:Ornament)=>!!o&&d.x===o.x&&d.z===o.z&&d.kind===o.kind&&
   d.turn===o.turn&&d.instanceId===o.instanceId&&sameChoice(d,o)
  for(const cell of cells){
   const i=this.parcelIndex.get(cell.x+','+cell.z)
   if(i!==undefined){
    const p=this.parcels[i]
    if(edit.decor||p.index!==edit.index||p.kind!==edit.kind)return false
   }
   const d=this.ornamentAt(cell)
   if(!d)continue
   if(!edit.decor){
    if(isProtectedDecoration(d.kind))return false
   }else if(o){
    if(!sameOrigin(d))return false
   }else if(isProtectedDecoration(d.kind)&&!(d.x===q.x&&d.z===q.z&&d.kind===edit.kind)){
    return false
   }
  }
  return true
 }
 decorationAnchor(){
  return this.placement?.anchor(this.camera,this.w,this.h)??{x:this.w/2,y:this.h/2}
 }
 tavernWarnings(){
  return this.warningPoints
 }
 // Each model is measured once per camera direction. Moving and zooming the map only shift and scale it.
 private outlines=new WeakMap<T.Group,{angle:number,elevation:number,turn:number,outline:Outline}>()
 private modelBounds(root:T.Group,skip?:T.Object3D,sweep?:(visit:()=>void)=>void){
  const {angle,elevation,scale}=this,turn=root.rotation.y
  let known=this.outlines.get(root)
  if(!known||known.angle!==angle||known.elevation!==elevation||known.turn!==turn){
   known={angle,elevation,turn,outline:modelOutline(root,this.camera,skip,sweep)}
   this.outlines.set(root,known)
  }
  const {left,right,bottom,top}=known.outline
  const {x,y,z}=root.position,at=this.project(x,y,z)
  return {left:at.x+left*scale,right:at.x+right*scale,top:at.y-top*scale,bottom:at.y-bottom*scale}
 }
 // Canvas rectangles around the whole model, wherever it lies on or off the screen.
 // The roof signal is left out: its height depends on whether it is raised.
 buildingBounds(b:Harbor['buildings'][number]){return this.modelBounds(b.root,b.signal.root,b.sweep)}
 // Undefined until the decoration's model has been gathered for the view.
 ornamentBounds(x:number,z:number){
  const m=this.visibleOrnaments.get(x+','+z)
  return m&&this.modelBounds(m.root)
 }
 ornamentRoofPoint(x:number,z:number):{x:number,y:number}|null{
  const m=this.visibleOrnaments.get(x+','+z)
  if(!m||!m.root.visible)return null
  const camera=this.camera
  if(this.roofOrientation.angleTo(camera.quaternion)>1e-6){
   this.roofOrientation.copy(camera.quaternion)
   this.tavernHeights.clear()
   this.tentHeights.clear()
   this.ornamentHeights.clear()
  }
  const key=`${m.kind}:${m.joins}:${m.variety??''}:${m.stage??''}:${m.root.rotation.y}`
  let height=this.ornamentHeights.get(key)
  if(height===undefined){
   height=projectedHeight(m.root,camera)
   this.ornamentHeights.set(key,height)
  }
  const {x:mx,z:mz}=m.root.position
  const p=this.project(mx,0,mz)
  p.y-=height*this.scale
  return p.x>=0&&p.x<=this.w&&p.y>=0&&p.y<=this.h?p:null
 }
 ornamentAt(q:any){
  if(!q)return q
  const i=this.ornamentIndex.get(q.x+','+q.z)
  return i===undefined?undefined:this.ornaments[i]
 }
 ghostAt(q?:{x:number,z:number}|null){
  return q?this.lineGhosts.at(q):undefined
 }
 private roofColorFor(item?:{kind?:string,instanceId?:number}):HouseRoofColorId|undefined{
  if(!item||!isHouseKind(item.kind)||!Number.isSafeInteger(item.instanceId))return undefined
  if(this.roofColorPreview&&this.roofColorPreview.instanceId===item.instanceId)return this.roofColorPreview.roofColor
  return this.worldRef?.houseInteriors?.[String(item.instanceId)]?.roofColor
 }
 private ornamentChoice(item:Ornament):DecorationChoice{
  const roofColor=this.roofColorFor(item)
  return roofColor===undefined
   ?{variety:item.variety,stage:item.stage}
   :{variety:item.variety,stage:item.stage,roofColor}
 }
 private stockRatioFor(kind:string,world=this.worldRef):number|undefined{
  if(!isShopKind(kind))return undefined
  const level=world?.commerce?.shops?.[kind]?.storageLevel??0
  const capacity=shopStorageCapacity(level,kind)
  if(capacity<=0n)return 0
  const total=shopTotalStock(world,kind)
  if(total<=0n)return 0
  if(total>=capacity)return 1
  const scaled=Number(total*10_000n/capacity)/10_000
  return scaled>0?scaled:1e-4
 }
 private syncShopStockRatios(world:any,ornaments:readonly Ornament[]){
  let changed=false
  const placed=new Set<ShopKind>()
  for(const d of ornaments){
   if(!isShopKind(d.kind))continue
   placed.add(d.kind)
   const ratio=this.stockRatioFor(d.kind,world)??0
   if(this.shopStockRatios.get(d.kind)!==ratio){
    this.shopStockRatios.set(d.kind,ratio)
    changed=true
   }
   const entry=this.visibleOrnaments.get(d.x+','+d.z)
   if(entry&&entry.kind===d.kind&&entry.stockRatio!==ratio){
    entry.setStockRatio?.(ratio)
    entry.stockRatio=ratio
    changed=true
   }
  }
  for(const kind of this.shopStockRatios.keys()){
   if(!placed.has(kind))this.shopStockRatios.delete(kind)
  }
  if(this.ghost&&isShopKind(this.ghost.kind)){
   const ratio=this.stockRatioFor(this.ghost.kind,world)??0
   if(this.ghost.stockRatio!==ratio){
    this.ghost.setStockRatio?.(ratio)
    this.ghost.stockRatio=ratio
    changed=true
   }
  }
  return changed
 }
 setHouseRoofPreview(instanceId:number|null,roofColor?:HouseRoofColorId){
  const prev=this.roofColorPreview
  if(instanceId===null){
   if(!prev)return
   this.roofColorPreview=null
  }else{
   if(prev&&prev.instanceId===instanceId&&prev.roofColor===roofColor)return
   this.roofColorPreview={instanceId,roofColor}
  }
  this.layoutDirty=true
  this.backdrop.invalidate()
  this.flag=true
 }
 private houseRoofColorChanged(world:any){
  const interiors=world?.houseInteriors
  for(const [id,color] of this.houseRoofColors){
   if(interiors?.[String(id)]?.roofColor!==color)return true
  }
  return false
 }
 private syncHouseRoofColors(world:any,ornaments:readonly Ornament[]){
  const interiors=world?.houseInteriors
  let changed=false
  let count=0
  for(const d of ornaments){
   if(!isHouseKind(d.kind)||!Number.isSafeInteger(d.instanceId))continue
   const id=d.instanceId!
   count++
   const color:HouseRoofColorId|undefined=interiors?.[String(id)]?.roofColor
   if(!this.houseRoofColors.has(id)||this.houseRoofColors.get(id)!==color){
    this.houseRoofColors.set(id,color)
    changed=true
   }
  }
  if(this.houseRoofColors.size!==count){
   const keep=new Set<number>()
   for(const d of ornaments){
    if(isHouseKind(d.kind)&&Number.isSafeInteger(d.instanceId))keep.add(d.instanceId!)
   }
   for(const id of this.houseRoofColors.keys()){
    if(!keep.has(id)){
     this.houseRoofColors.delete(id)
     changed=true
    }
   }
  }
  return changed
 }
 private selectedLot(edit:any):Ornament|undefined{
  if(!edit?.decor||edit.kind!=='parking'||!edit.origin)return
  // A committed layout can arrive before the placement panel closes. Never
  // hide a replacement or a newly rotated lot on behalf of the old edit.
  const origin=edit.origin,lot=this.ornamentAt(origin)
  if(lot?.kind==='parking'&&lot.turn===origin.turn&&lot.instanceId===origin.instanceId)return lot
 }
 // Decorations share the static building pass. Only keep models inside the
 // camera's padded bounds, and leave the lower layer intact in the save.
 private gatherOrnaments(level:number,c:T.OrthographicCamera){
  this.lawnLights.length=0
  const fixtures:DecorationLights[]=[]
  const cs=Math.cos(this.angle),sn=Math.sin(this.angle),up=Math.sin(this.elevation)
  const next:typeof this.visibleOrnaments=new Map()
  const edit=this.placementEdit
  // A lifted line still covers any reception site underneath until the move commits.
  const occupied=new Set<string>()
  const placedLines=this.parcels.filter(p=>{
   const placed=p.kind!==edit?.kind||p.index!==edit?.index
   if(placed||showsTourismRange(this.ornamentAt(p)?.kind))occupied.add(p.x+','+p.z)
   return placed
  })
  this.lineGhosts.cover(occupied)
  // The preview may obscure a real reception site without interrupting its guests.
  const underPreview=this.ornamentAt(edit)
  const selected=this.selectedLot(edit)
  if(edit&&!showsTourismRange(underPreview?.kind))occupied.add(edit.x+','+edit.z)
  if(edit?.decor&&edit.origin&&!showsTourismRange(edit.kind))occupied.add(edit.origin.x+','+edit.origin.z)
  // Visits and street furniture clearance at side doors use the full layout. Camera culling
  // only changes which models are baked, never a trip already under way.
  if(this.layoutDirty){
   const destinations=this.ornaments.filter(d=>!occupied.has(d.x+','+d.z))
   this.fx.indexTaverns(underPreview?.kind==='tavern'?destinations.filter(d=>d!==underPreview):destinations)
   const lots=destinations.filter(d=>d.kind==='parking')
   this.missingParking.clear()
   for(const d of destinations){
    if((d.kind==='tavern'||d.kind==='tent')&&!lots.some(lot=>withinTourismRange(lot,d)))this.missingParking.add(d.x+','+d.z)
   }
   this.visits.index(lots,[...destinations,...placedLines],selected)
   // Retain each old approach until its last fading car is gone, including
   // direct removal, rotation and covering by a line. A new lot can share it.
   const held=this.heldDriveways
   for(const lot of this.parkingLots)if(this.visits.selectionOpacity(lot)>0)held.set(drivewayKey(lot),lot)
   this.parkingLots=lots
   if(held.size)for(const lot of lots)held.delete(drivewayKey(lot))
   const approaches=[...lots,...held.values()]
   for(const d of destinations){
    if(d.turn%2!==1)continue
    // A tent or shop can face another plot. Only a street-facing door needs a gap.
    if(d.kind==='tavern'||(d.kind==='tent'||isEnterableDecoration(d.kind))&&parkingTurns(d.x,d.z).includes(d.turn))approaches.push(d)
   }
   this.land.parking(approaches)
   this.prewarming=true
   // Drop parked models whose decoration was sold, moved, covered or changed.
   if(this.parkedOrnaments?.size)for(const [key,m] of this.parkedOrnaments){
    const i=this.ornamentIndex.get(key),item=i===undefined?undefined:this.ornaments[i]
    if(item&&item.x+','+item.z===key&&!occupied.has(key)&&m.kind===item.kind&&sameChoice(m,this.ornamentChoice(item)))continue
    this.parkedOrnaments.delete(key)
    m.dispose()
   }
  }
  // Hide the lifted lot only in the render pass, including its lamps and
  // shadow casters. This also applies when a camera change rebuilds the batch.
  if(selected)occupied.add(selected.x+','+selected.z)
  if(edit)occupied.add(edit.x+','+edit.z)
  const connections=pathConnections(this.ornaments,occupied)
  const parked=this.parkedOrnaments??=new Map()
  const outside=new Map<string,Ornament>()
  for(const item of this.ornaments){
   const {kind,x,z,turn}=item
   const dx=x+boardOffset-this.cx,dz=z+boardOffset-this.cz
   const key=x+','+z
   if(!this.casters.covers(dx*cs-dz*sn,2-(dx*sn+dz*cs)*up,c.right+8,c.top+10,12)){
    if(this.visibleOrnaments.has(key)&&!occupied.has(key))outside.set(key,item)
    continue
   }
   if(occupied.has(key))continue
   const joins=connections(item)
   const choice=this.ornamentChoice(item)
   const stockRatio=this.stockRatioFor(kind)
   const fits=(m?:OrnamentModel)=>m?.kind===kind&&m.joins===joins&&sameChoice(m,choice)
   let m=this.visibleOrnaments.get(key)
   if(!m||!fits(m)){
    const kept=parked.get(key)
    parked.delete(key)
    if(kept&&fits(kept)){
     // Return to the pose of a new model. The door and any animation are
     // set again later in this frame, before the map is drawn.
     m=kept
     m.root.visible=true
     m.setDoorOpen?.(0)
    }else{
     kept?.dispose()
     const buildChoice=stockRatio===undefined?choice:{...choice,stockRatio}
     m={
      kind,joins,variety:choice.variety,stage:choice.stage,roofColor:choice.roofColor,stockRatio,
      ...decorationModel(kind,joins,buildChoice)
     }
    }
   }
   if(stockRatio!==undefined&&m.stockRatio!==stockRatio){
    m.setStockRatio?.(stockRatio)
    m.stockRatio=stockRatio
   }
   m.root.position.set(x+boardOffset,0,z+boardOffset);m.root.rotation.y=turn*half
   this.houses.add(m.root,level)
   if(m.fixtures){
    // Assembly.add has just updated the complete world transform.
    m.fixtures.place()
    fixtures.push(m.fixtures)
   }
   if(m.root.userData.lawnLights)this.lawnLights.push(m.root)
   next.set(key,m)
  }
  for(const [key,m] of this.visibleOrnaments){
   if(next.get(key)===m)continue
   const item=outside.get(key)
   if(item&&m.kind===item.kind&&sameChoice(m,this.ornamentChoice(item)))parked.set(key,m)
   else m.dispose()
  }
  // A layout that lost decorations starts over from what is in view now.
  const shrunk=this.ornaments.length<this.ornamentCount
  this.ornamentCount=this.ornaments.length
  this.ornamentPeak=Math.max(shrunk?0:this.ornamentPeak??0,next.size)
  const limit=Math.max(parkedLimit,this.ornamentPeak)
  for(const [key,m] of parked){
   if(parked.size<=limit)break
   parked.delete(key)
   m.dispose()
  }
  this.visibleOrnaments=next
  this.fixtureLights=fixtures
 }
 private collectLamps=(pass:LocalLightPass)=>{
  // Match the switching curves of the corresponding glass. Work lights
  // already have their own five-face shadow atlas in line-light.ts.
  const minRadius=this.scale<this.graphics.minorLampMinScale?4.5:0
  const street=this.land.lightPower
  if(street>0)for(const [x,y,z] of this.land.lights)pass.add(x,y,z,8,street)
  const sign=plaquePower(this.night)
  if(sign>0&&4.3>=minRadius)for(const b of this.visibleBuildings){
   if(b.plaqueLights)for(const p of b.plaqueLights)pass.add(p.x,p.y,p.z,4.3,.42*sign)
  }
  const lawn=lawnPower(this.night)
  if(lawn>0){
   this.flight.addLights(pass)
   for(const root of this.lawnLights)this.addLawnLights(pass,root,lawn,minRadius)
   // All decoration fittings are short-range. Skip the entire placed list
   // at low zoom on reduced tiers, but always show the held model's light.
   if(!minRadius)for(const fixture of this.fixtureLights)fixture.submit(pass,lawn)
   const held:DecorationLights|undefined=this.ghost?.fixtures
   if(held){
    held.place(true)
    held.submit(pass,lawn)
   }
   const preview=this.ghost?.root
   if(preview?.userData.lawnLights){
    preview.updateWorldMatrix(true,false)
    this.addLawnLights(pass,preview,lawn,0)
   }
  }
 }
 private addLawnLights(pass:LocalLightPass,root:T.Group,power:number,minRadius=0){
  const {anchors,radius,selfRadius}=root.userData.lawnLights
  if(radius<minRadius)return
  for(const anchor of anchors){
   const p=this.lampPosition.copy(anchor).applyMatrix4(root.matrixWorld)
   pass.add(p.x,p.y,p.z,radius,power,undefined,0,undefined,selfRadius)
  }
 }
 // Once morning twilight starts, prepare the first sun-facing strip on
 // the next background refresh. Do not turn on the sun or change the
 // simulation clock while getting the caster list ready.
 private updateCasters(sun:T.Vector3,strength:number){
  const maxRatio=this.graphics.maxCasterReachRatio
  const day=this.daylight
  if(strength<=0&&day.second<=day.sunrise&&day.twilight.dawn+day.twilight.sunrise>0){
   const key=day.dayKey+'/'+(day.rate??1)
   if(key!==this.sunriseKey){
    this.sunriseKey=key
    // The civil crossing is rounded to a second. Sample just inside daylight.
    const second=day.sunrise+1
    const epochMs=day.coordinates?day.epochMs+(second-day.second)*1000:undefined
    const rise=estateDayAt({...day,second,epochMs})
    this.sunriseDirection.fromArray(renderSunDirection(rise.direction))
   }
   return this.casters.update(this.camera,this.sunriseDirection,1,maxRatio)
  }
  return this.casters.update(this.camera,sun,strength,maxRatio)
 }
 // Match the live line bounds, even when panning within the larger baked
 // terrain. The cached bases stay put; only the live parts use root.visible.
 private inOrnamentView(root:T.Group,tall=false){
  const {x,z}=root.position,c=this.camera,e=c.matrixWorldInverse.elements
  // The tavern ridge and chimney can still be in view when the ground floor
  // is outside the frame. Keep generous padding for tall buildings.
  return this.casters.covers(e[0]*x+e[8]*z+e[12],e[1]*x+e[9]*z+e[13]+2,
   c.right+(tall?8:6),c.top+(tall?10:7),tall?12:6)
 }
 private selectOrnaments(){
  this.activeOrnaments.length=0
  this.warningPoints.length=0
  const camera=this.camera
  if(this.roofOrientation.angleTo(camera.quaternion)>1e-6){
   this.roofOrientation.copy(camera.quaternion)
   this.tavernHeights.clear()
   this.tentHeights.clear()
   this.ornamentHeights.clear()
  }
  for(const [key,m] of this.visibleOrnaments){
   if(m.animate||m.setDoorOpen){
    m.root.visible=this.inOrnamentView(m.root,m.kind==='tavern'||isHouseKind(m.kind)||isEnterableDecoration(m.kind))
    if(!m.root.visible)continue
    this.activeOrnaments.push(m)
   }else if(m.kind!=='tent')continue
   if(!this.missingParking.has(key))continue
   // Static tents also need anchors. Cache each roof shape by orientation.
   const heights=m.kind==='tent'?this.tentHeights:this.tavernHeights
   const angle=m.root.rotation.y
   let height=heights.get(angle)
   if(height===undefined){
    height=projectedHeight(m.root,camera)
    heights.set(angle,height)
   }
   const {x,z}=m.root.position
   const p=this.project(x,0,z)
   p.y-=height*this.scale
   if(p.x>=0&&p.x<=this.w&&p.y>=0&&p.y<=this.h)this.warningPoints.push(p)
  }
 }
 sync(world:any){
  const changedGhosts=this.lineGhosts.index(world.lineGhosts)
  const ornaments=world.decorations??emptyOrnaments
  const changedStock=this.syncShopStockRatios(world,ornaments)
  // The stock rails belong to the moving batch. The cached terrain is unaffected.
  if(changedStock)this.flag=true
  const missingOrnamentIndex=ornaments.length>0&&this.ornamentIndex.size===0
  if(this.worldRef===world&&this.ornaments===ornaments&&!missingOrnamentIndex&&!changedGhosts&&!this.houseRoofColorChanged(world)&&!this.production.changed(world))return
  // Most world updates only advance production. The current parcels already
  // hold the plan of the same inputs.
  const inputs=layoutInputs(world),planned=this.planned
  const samePlan=!!planned&&inputs.every((value,i)=>value===planned[i])
  this.planned=inputs
  const arr=samePlan?this.parcels:layoutOf(world)
  const changed=!samePlan&&(arr.length!==this.parcels.length||arr.some((p,i)=>{
   const a=this.parcels[i]
   return p.kind!==a.kind||p.index!==a.index||p.turn!==a.turn||p.x!==a.x||p.z!==a.z
  }))
  const changedRoofColors=this.syncHouseRoofColors(world,ornaments)
  const changedDecor=missingOrnamentIndex||changedRoofColors||ornaments.length!==this.ornaments.length||ornaments.some((d,i)=>{
   const a=this.ornaments[i]
   return d.kind!==a.kind||d.turn!==a.turn||d.x!==a.x||d.z!==a.z||d.instanceId!==a.instanceId||!sameChoice(d,a)
  })
  this.worldRef=world
  this.ornaments=ornaments
  if(!changed&&!changedDecor&&!changedGhosts&&!this.production.changed(world))return
  this.markerKey=''
  this.parcels=arr
  if(changed){
   this.parcelIndex=plotIndex(arr)
   this.crew.index(arr,this.placementEdit)
  }
  if(changedDecor)this.ornamentIndex=ornamentPlotIndex(ornaments)
  this.production.index(arr)
  this.layoutDirty=true
  this.backdrop.invalidate();this.flag=true
 }
 place(next:any){
  // Selecting a memory affects just its marker. It neither hides the
  // remembered model nor creates a live preview or an inspection target.
  const before=this.placementEdit
  this.current=next
  const edit=this.placementEdit
  // Moving across empty plots leaves the static layout untouched.
  this.fx.previewTavern(edit?.decor&&(edit.kind==='tavern'||isHouseKind(edit.kind))?edit:undefined)
  // Remount tears down the old preview before restoring the same edit.
  // Explicit cancellation and manual input already stopped the journey.
  const changedTarget=before?.index!==edit?.index||before?.kind!==edit?.kind
  if(!next)this.finishPlacementFocus()
  else if(changedTarget||before?.x!==edit?.x||before?.z!==edit?.z)this.stopPlacementFocus()
  // Moving between bare plots changes only the live preview. A lifted lot
  // already left the static pass when selected, unlike a tavern or tent.
  const oldLot=this.selectedLot(before),newLot=this.selectedLot(edit)
  const covered=(e:any,selected:Ornament|undefined)=>{
   if(!e)return ''
   if(e.decor&&e.origin&&!showsTourismRange(e.kind)&&e.x===e.origin.x&&e.z===e.origin.z)return ''
   const target=this.ghostAt(e)??this.ornamentAt(e)
   return target&&target!==selected?`${target.kind}:${target.x},${target.z}`:''
  }
  // A pending line only enters parcels on commit. Resolve both sides
  // against the current layout so closing the preview restores that line.
  const lifted=(e:any)=>e&&!e.decor&&e.index>=0
   ?this.parcels.find(p=>p.kind===e.kind&&p.index===e.index):undefined
  const changedLine=changedTarget&&lifted(before)!==lifted(edit)
  if(changedLine||oldLot!==newLot||
     before?.origin?.x!==edit?.origin?.x||before?.origin?.z!==edit?.origin?.z||covered(before,oldLot)!==covered(edit,newLot)){
   this.backdrop.invalidate();this.layoutDirty=true
  }else if(changedTarget)this.backdrop.restartLiveShadow()
  if(changedLine)this.crew.index(this.parcels,edit)
  this.markerKey=''
  if(!edit)this.marks.hide()
  const editChoice:DecorationChoice|undefined=edit?.decor?{
   variety:edit.variety,
   stage:edit.stage,
   roofColor:isHouseKind(edit.kind)&&edit.origin?this.roofColorFor(edit.origin):undefined
  }:undefined
  if(this.ghost && (!edit||this.ghost.kind!==edit.kind||this.ghost.recipe!==edit.recipe||
     !!this.placement!==!!edit.decor||editChoice&&!sameChoice(this.ghost,editChoice))){
   this.placement?.dispose();this.placement=undefined
   this.ghost.dispose();this.ghost=undefined
  }
  if(edit){
   const stockRatio=edit.decor?this.stockRatioFor(edit.kind):undefined
   const previewChoice=editChoice&&stockRatio!==undefined
    ?{...editChoice,stockRatio}:editChoice
   const m=this.ghost??={
    ...(edit.decor?decorationModel(edit.kind,0,previewChoice,'preview'):lineModel(edit.kind,edit.recipe,true)),
    kind:edit.kind,recipe:edit.recipe,variety:editChoice?.variety,stage:editChoice?.stage,roofColor:editChoice?.roofColor,stockRatio
   }
   m.root.position.set(edit.x+boardOffset,.58,edit.z+boardOffset);m.root.rotation.y=edit.turn*half;if(!m.root.parent)this.backdrop.live(m.root)
   if(edit.decor&&!this.placement){
    this.placement=new DecorationPlacement(m.root,showsTourismRange(edit.kind))
    this.backdrop.live(this.placement)
   }
  }
  this.flag=true
 }
 private tickDecorationPreview(time:number,placement:DecorationPlacement){
  if(this.ghost.animate&&this.inOrnamentView(this.ghost.root,isShopKind(this.ghost.kind)))this.ghost.animate(time)
  if(this.ghost.setDoorOpen){
   const {origin,x,z}=this.current
   this.ghost.setDoorOpen(origin&&x===origin.x&&z===origin.z?this.visits.doorOpen(x,z):0)
  }
  placement.tick(time)
  if(this.ghost.root.userData.workLamp)previewLamp(this.ghost.root)
 }
 private releaseDriveways(){
  const held=this.heldDriveways
  if(!held.size)return
  const count=held.size
  for(const [key,lot] of held)if(!this.visits.selectionOpacity(lot))held.delete(key)
  if(held.size!==count){
   this.layoutDirty=true
   this.backdrop.invalidate()
  }
 }
 // While placing a line or a decoration, every plot in view where it can go
 // shows a pale border and cross; the selected plot is yellow.
 updateMarks(edit:any){
  // Borders keep at least about 3 screen pixels, so the grid stays readable when zoomed out.
  const line=Math.min(.7,Math.max(.21,3/this.scale))
  const key=edit.kind+','+edit.x+','+edit.z+','+edit.turn+','+line.toFixed(2)
  const span=Math.hypot(this.camera.right,this.camera.top/Math.sin(this.elevation))
  if(this.markerKey===key&&span<=this.markerSpan&&this.markerAngle===this.angle&&
     Math.hypot(this.cx-this.markerX,this.cz-this.markerZ)<9)return
  this.markerSpan=span
  this.markerAngle=this.angle;this.markerX=this.cx;this.markerZ=this.cz
  this.markerKey=key
  this.marks.plots.length=0
  const cs=Math.cos(this.angle),sn=Math.sin(this.angle),up=Math.sin(this.elevation)
  for(const p of edit.ghostSelection?[edit]:plots){
   const dx=p.x-this.cx,dz=p.z-this.cz
   if(Math.abs(dx*cs-dz*sn)>this.camera.right+16||Math.abs((dx*sn+dz*cs)*up)>this.camera.top+16)continue
   const selected=p.x===edit.x&&p.z===edit.z
   if(!selected&&!this.free(p,edit))continue
   this.marks.plots.push(p)
  }
  this.marks.draw(edit,line)
 }
 // Keep global light colours and exposure on the same sample as the
 // baked surfaces. Moving objects and cards consume these same lights.
 private updateLighting(direction:T.Vector3,strength:number,evening:number){
  const result=applyNaturalLighting(
   {sunLight:this.light,hemiLight:this.sky,rimLight:this.rim,scene:this.scene},
   {day:this.daylight,sunY:direction.y,sunStrength:strength,night:this.night,rain:this.rain,evening}
  )
  this.transmittedSun=result.transmittedSun
  this.bg.copy(seaBlue).lerp(moonBlue,this.night)
  // Fade the estate palette into the harbor's noon and night sky.
  // Lamp levels reach full night 20 minutes before the last twilight colors.
  if(evening>0)this.bg.lerp(result.skyTint,.65*evening)
 }
 private tickTraffic(time:number,clock:{second:number,rate?:number,epochMs?:number}){
  const world=this.worldRef,rate=clock.rate??1
  const estate=typeof world?.accountSeed==='string'&&world.accountSeed.length>0&&
   Number.isSafeInteger(world.completedRuns)&&world.completedRuns>=0
  // Seed even an empty estate. A parking lot built later starts with no past guests.
  if(estate){
   // No reconstructed guest can have arrived before the most recent sale.
   const sale=world.farmSaleHistory?.at(-1),epoch=clock.epochMs
   const age=sale?.run===world.completedRuns&&Number.isSafeInteger(sale.soldAt)&&sale.soldAt>=0&&
    epoch!==undefined&&Number.isFinite(epoch)&&epoch>=0?Math.max(0,(epoch-sale.soldAt)/1000):undefined
   this.visits.seedEstate(world.accountSeed,world.completedRuns,age)
  }
  // Leave room before midnight for the longest stays and their arrival trips.
  // Guests, through traffic and staff all use this same elapsed time.
  const initial=estate&&this.parkingLots.length&&rate===1?4*86400+clock.second:undefined
  const {night,camera,scale,casters}=this
  const driving=this.cars.tick(time,night,camera,scale,casters,initial)
  // The daylight palette is cached. Use the current sample for dispatch and arrival times.
  let visiting=this.visits.tick(this.cars.elapsed,clock.second,night,camera,scale,rate,casters,this.daylight)
  if(this.settling){
   // Each tick books one past arrival. Repeat it at the same instant: retries
   // and dispatches wait for a later time, and the poses come out the same.
   const until=performance.now()+settlingSlice
   while(this.visits.restoring&&performance.now()<until)
    visiting=this.visits.tick(this.cars.elapsed,clock.second,night,camera,scale,rate,casters,this.daylight)
  }
  return driving||visiting
 }
 frame(now:number,clock:number,sample:any,rain:number,force=false){
  if(this.suspendedForInterior)return false
  this.host.syncGraphicsIfNeeded()
  if(this.contextLost||(!force&&!this.flag&&now<this.needed-frameSlack))return false
  this.viewTargetsReleased=false
  if(this.graphicsPending)this.applyGraphics()
  if(this.opening){
   // Nothing is on screen yet. Do not fade the light or the weather in.
   force=true
   if(!this.advanceOpening())return false
  }
  const session=mapPerformanceSession()
  if(!session){
   const shown=traceFrame('map-frame',()=>this.drawFrame(now,clock,sample,rain,force))
   if(shown)canvasPresented('scene',this.renderer.getContext())
   return shown
  }
  // 各 pass 共用一份计数，保留 Three 的 render.frame 和外层已有的累计值。
  const info=this.renderer.info,autoReset=info.autoReset
  if(autoReset)info.reset()
  const {calls,triangles,points,lines}=info.render
  const start=performance.now()
  let completed=false,drawn=false
  try{
   info.autoReset=false
   drawn=traceFrame('map-frame',()=>this.drawFrame(now,clock,sample,rain,force))
   completed=true
  }finally{
   info.autoReset=autoReset
   if(!completed)invalidateMapTimer()
  }
  if(!drawn)return false
  canvasPresented('scene',this.renderer.getContext())
  const r=info.render
  if(session===mapPerformanceSession()&&!this.contextLost)
   session.listener.frame(performance.now()-start,r.calls-calls,r.triangles-triangles,r.points-points,r.lines-lines)
  return true
 }
 private linkProgram=(program:GpuProgram)=>this.backdrop.link(program)
 // Compile the first frame's programs a slice at a time. True when the frame
 // can be prepared, for the first time or again to draw it.
 private advanceOpening():boolean{
  const opening=this.opening!,direct=this.backdrop.direct
  const ready=opening.advance(this.backdrop.cache,this.linkProgram)
  if(this.backdrop.direct!==direct)opening.restart()
  this.openingProgress=Math.max(this.openingProgress,firstFrameShare*opening.progress)
  if(!ready)this.flag=true
  return ready
 }
 // False if the frame was only prepared, while its programs still compile.
 private drawFrame(now:number,clock:number,sample:any,rain:number,force:boolean):boolean{
  // Compiling would count as frame cost. Measure the map once that is over.
  const probing=!this.prepareOutputs&&!this.deferred&&!this.settling
  if(probing)this.frameProbe.begin(now)
  const {lastFrame,needed,averageFrame}=this
  const elapsed=now-this.lastFrame
  if(elapsed>0&&elapsed<90)this.averageFrame+=.05*(elapsed-this.averageFrame)
  // Advance the due time by one interval, so 144 Hz alternates two and three
  // refreshes and averages 60. After a stall restart the grid from this frame
  // instead of catching up; an early forced frame cannot push it further ahead.
  const due=this.needed+frameInterval
  this.needed=due<now||due>now+frameInterval+frameSlack?now+frameInterval:due
  const dt=Math.min(.12,(now-this.lastFrame)/1000)
  this.flag=false;this.lastFrame=now
  if(this.placementFocus){
   if(this.placementFocus.advance(this,now))this.stopPlacementFocus()
   this.view()
   // This projection is consumed below. Keep the next frame on the normal grid.
   this.flag=false
  }
  if(Math.abs(this.targetAngle-this.angle)>.0005){
   this.angle+=(this.targetAngle-this.angle)*Math.min(1,dt*12);this.view()
  }
  const time=now/1000
  const clockSample=sample.sample()
  const clockChanged=!this.daylight||this.daylight.rate!==clockSample.rate
  if(clockChanged||now-this.sampleTime>200||force||
     this.daylight.dayKey!==clockSample.dayKey){
   this.daylight=estateDayAt(clockSample);this.sampleTime=now
   this.renderedSun=renderSunDirection(this.daylight.direction)
  }
  const day=this.daylight
  const night=day.night
  const f=force?1:Math.min(1,dt*3.8)
  this.seconds=clockSample.second
  this.night=clockChanged?night:this.night+(night-this.night)*f
  if((night===0||night===1)&&Math.abs(night-this.night)<.001)this.night=night
  this.rain+=(rain-this.rain)*f
  // End the smoothing tail so clearing skies release the rain-only passes.
  if((rain===0||rain===1)&&Math.abs(rain-this.rain)<.001)this.rain=rain
  const n=this.night,r=this.rain
  const filter=this.graphics.rainShadowFilter
  liveSunRain.value=filter==='full'?r:0
  const sunlight=day.strength*(1-n)
  const evening=day.twilight.sunset+day.twilight.dusk
  const c=this.camera
  const snapshot=this.backdrop.prepare(c,this.angle,n,r,(1-day.strength)*(1-n),evening,this.renderedSun,sunlight,filter==='off'?0:r,
   !force&&elapsed<90)
  // Use the direction and strength committed for the shadow map, so live
  // objects and cards follow the cached terrain between solar updates.
  const direction=this.sunDirection.subVectors(this.light.position,this.light.target.position).normalize()
  const strength=this.backdrop.sunStrength
  if(snapshot)this.updateLighting(direction,strength,evening)
  // Most daylight changes can reuse the previous selection. Repack only
  // when a different strip outside the viewport can cast onto the scene.
  const castersChanged=snapshot&&this.updateCasters(direction,strength)
  if(snapshot&&(castersChanged||this.layoutDirty||this.bakedProjection!==this.projection||snapshot!==this.lastView)){
   this.lastView=snapshot;this.bakedProjection=this.projection
   const {cx,cz,scale,angle,elevation}=this
   const {right:x,top:y}=snapshot
   const up=Math.sin(elevation),sn=Math.sin(angle),cs=Math.cos(angle)
   const level=tierFor(scale)
   this.houses.begin()
   this.visibleBuildings.length=0
   for(const b of this.buildings){
    const dx=b.x-cx,dz=b.z-cz
    b.root.visible=this.casters.covers(dx*cs-dz*sn,4-(dx*sn+dz*cs)*up,x+22,y+17,b.roof.y+4)
    if(!b.root.visible)continue
    this.visibleBuildings.push(b)
    this.houses.add(b.root,level===1?2:level,true)
   }
   this.gatherOrnaments(level,snapshot)
   this.layoutDirty=false
   // The forest bins take full, symmetric camera spans. Keep the physical
   // viewport and pick ray unchanged when retaining upstream casters.
   const forestW=x+this.casters.extentX(12),forestH=y+this.casters.extentY(12)
   this.land.view(cx,cz,Math.hypot(forestW,forestH/up),scale,angle,forestW*2,forestH*2,elevation)
   this.houses.finish()
   const edit=this.placementEdit
   this.production.gather(this.worldRef,edit,level,cx,cz,angle,elevation,snapshot,this.casters)
   this.lineGhosts.gather(edit,level,cx,cz,angle,elevation,snapshot)
   this.backdrop.layoutChanged()
  }
  const moved=this.renderedProjection!==this.projection
  if(snapshot||moved){
   this.production.select(this.cx,this.cz,this.angle,this.elevation,c,this.casters)
   this.selectOrnaments()
   this.renderedProjection=this.projection
  }
  if(this.current)this.updateMarks(this.current)
  // The hand-shaded sea doesn't use the direct irradiance of the sun.
  this.fx.tick(time,n,r,this.cx,this.cz,Math.max(this.w,this.h)/this.scale,this.scale,c,this.transmittedSun)
  // The accelerated preview can cross several minutes between sky samples.
  // Keep the gull projection on the solar arc without rebaking the terrain.
  let liveSun:readonly number[]|undefined
  if(strength>0&&this.land.seaVisible){
   const ray=clockSample.rate>1&&now!==this.sampleTime
    ?renderSunDirection(estateSunAt(clockSample).direction):this.renderedSun
   if(ray[1]>0&&ray.every(Number.isFinite))liveSun=ray
  }
  const gullShadow=this.land.tick(time,n,r,c,strength>0?direction:undefined,liveSun)
  const trafficMotion=frameWork('traffic',()=>this.tickTraffic(time,clockSample))
  const walking=this.crew.tick(clockSample,time,r,this.visibleBuildings,this.cars.elapsed,c,this.casters)
  this.roofLights.begin()
  for(const b of this.visibleBuildings){
   b.tick(time,n,this.crew.doors.get(b.id)??0,this.crew.smoke.get(b.id)??0)
   const s=b.signal
   if(!s.raised&&!s.active)continue
   const wasActive=s.active
   // Resume a culled animation without replaying missed frames.
   s.update(s.raised,s.updated?Math.max(0,now-s.updated)/1000:0)
   s.updated=now
   if(wasActive&&!s.active)this.signalLayout++
   this.roofLights.add(b.x,b.z,s)
  }
  this.roofLights.finish(n)
  this.flight.light(lawnPower(n))
  lightProgress(n,time)
  let ornamentMotion=false
  for(const m of this.activeOrnaments){
   if(m.animate){m.animate(time);ornamentMotion=true}
   if(m.setDoorOpen){
    const {x,z}=m.root.position
    const open=this.visits.doorOpen(x-boardOffset,z-boardOffset)
    m.setDoorOpen(open)
    if(open>0)ornamentMotion=true
   }
  }
  this.houses.animate()
  const moving=this.production.hasScheduled||walking||!!this.ghost||ornamentMotion||this.flight.root.visible||this.visibleBuildings.length>0||this.land.seaVisible
  const shadowMotion=gullShadow?'gulls':trafficMotion?'traffic':moving?'adaptive':'idle'
  const shadowSpeed=Math.max(this.cars.shadowSpeed,this.visits.shadowSpeed)*this.renderer.domElement.width/(2*c.right)
  const castShadow=this.backdrop.willUpdateShadow(now,shadowMotion,this.averageFrame,shadowSpeed)
  this.production.tick(this.worldRef,time,clock,n,castShadow)
  if(this.placement)this.tickDecorationPreview(time,this.placement)
  else if(this.ghost){
   const {ghost,current}=this
   const facility=current.index<0?undefined:slot(this.worldRef,current.kind,current.index)
   ghost.crop?.show(cropPhase(facility ?? {},clock),tierFor(this.scale)>=2)
   tickLine(ghost,time,clock,facility)
   ghost.root.position.y=lineLift+lineBob*Math.sin(time*3)
   previewLamp(ghost.root)
  }
  bakeLampShadows(this.renderer)
  const lantern=this.crew.lantern(),{flashes}=this.visits
  const lamps=this.land.lightPower>0||this.night>.001?this.collectLamps:undefined
  if(this.opening){
   // Actors, lamps and the light may have changed since the last attempt.
   // Draw only if this very frame needs no further program.
   const jobs=this.backdrop.drawJobs(c,lantern,flashes,lamps)
   if(this.atmosphere.draws(day.twilight,r))jobs.push(...this.atmosphere.programJobs())
   const ready=this.opening.cover(jobs,this.backdrop.cache)
   this.openingProgress=Math.max(this.openingProgress,firstFrameShare*this.opening.progress)
   if(!ready){
    // The map has not been shown. Leave the pacing, the view and the roof
    // signals as they are before a first frame.
    this.lastFrame=lastFrame;this.needed=needed;this.averageFrame=averageFrame
    this.backdrop.forgetView()
    for(const {signal} of this.visibleBuildings)signal.updated=0
    this.flag=true
    return false
   }
  }
  frameWork(snapshot?'map-bake':'map-draw',()=>this.backdrop.draw(c,now,this.cx,this.cz,this.bg,shadowMotion,
   this.averageFrame,lantern,flashes,lamps,shadowSpeed))
  this.atmosphere.draw(this.renderer,day.twilight,n,r)
  // A context lost during this draw is replaced before anything was shown.
  if(this.opening&&!this.renderer.getContext().isContextLost()){
   this.opening=undefined
   this.settling={elapsed:0,calm:0,fresh:true}
   mark('map-first-frame',{ms:Math.round(performance.now()-now)})
  }
  const settling=!!this.settling
  if(this.prepareOutputs){
   // Also after a restored context, where the settling goes on next frame.
   this.deferred=frameWork('programs',()=>new DeferredPrograms(this.renderer,
    [...this.backdrop.prepareOutputs(c),...this.atmosphere.programJobs(),...rehearsalJobs()]))
   this.prepareOutputs=false
  }else if(settling)this.settle(elapsed)
  else if(this.deferred){
   const {deferred}=this
   // The full scene path has no bake: it returns the camera itself.
   const busy=moved||!!snapshot&&snapshot!==c||this.backdrop.staging
   if(frameWork('programs',()=>deferred.step(busy,this.backdrop.cache,this.linkProgram)))this.deferred=undefined
  }
  if(!this.opening&&!this.settling)this.openingProgress=1
  // Invalidate after draw so the next prepare can rebuild the affected street blocks.
  this.releaseDriveways()
  const finished=performance.now()
  if(probing)this.frameProbe.end(finished)
  if(!settling)this.prewarm(moved,!snapshot&&!this.backdrop.staging&&!force&&finished-now<=prewarmSpare,finished-now)
  return true
 }
 // One frame of the one-off work behind the loading screen. gap is the time
 // since the frame before. Whatever is left at the end goes on frame by frame.
 private settle(gap:number){
  const state=this.settling!,until=performance.now()+settlingSlice
  // The first gap holds the first frame itself, which is not part of the limit.
  // A hidden page draws nothing: cap the gap, so that time does not count.
  if(state.fresh)state.fresh=false
  else{
   state.elapsed+=Math.min(gap,settlingGap)
   state.calm=gap<=calmGap?state.calm+1:0
  }
  const {deferred}=this
  if(deferred&&frameWork('programs',()=>deferred.rush(this.backdrop.cache,this.linkProgram,until)))this.deferred=undefined
  while(this.prewarming&&!this.current&&!this.layoutDirty&&performance.now()+this.prewarmCost<until)this.buildTerrain()
  const programsDone=!this.deferred,visitorsDone=!this.visits.restoring
  if(state.elapsed>=settlingLimit||programsDone&&visitorsDone&&state.calm>=calmFrames){
   this.settling=undefined
   mark('map-settled',{ms:Math.round(state.elapsed),programsDone,visitorsDone,terrainDone:!this.prewarming})
   return
  }
  const share=Math.max(state.elapsed/settlingLimit,.9*(this.deferred?.share??1))
  this.openingProgress=Math.max(this.openingProgress,firstFrameShare+(1-firstFrameShare)*Math.min(.99,share))
 }
 private prewarmLand=()=>this.land.prewarm()
 // Cars and guests about to enter the view. Both look ahead from the positions
 // of this frame's ticks.
 private prewarmTraffic=()=>this.visits.prepareNext()||this.cars.prepareNext()
 // Remember the cost: a cheap step only halves the estimate, since street
 // blocks, tree models and cars take turns with very different sizes.
 private prewarmed(start:number){
  this.prewarmCost=Math.max(performance.now()-start,this.prewarmCost*.5)
 }
 private buildTerrain(){
  const start=performance.now()
  this.prewarming=frameWork('terrain',this.prewarmLand)
  this.prewarmed(start)
 }
 // Panning into new land otherwise builds several street blocks and tree
 // models in one frame. Build them one by one while nothing else moves the
 // view. They stay hidden until land.view(), which also prepares materials.
 // Cars and guests take their turn first: they are due within seconds.
 private prewarm(moved:boolean,spare:boolean,spent:number){
  if(moved||this.current||this.placementFocus||this.layoutDirty){
   this.restingFrames=0
   return
  }
  // A frame that baked, or ran long, waits for the next turn.
  if(++this.restingFrames<prewarmRest||this.restingFrames%prewarmSpacing||!spare)return
  // Lower the estimate with every delay, so an expensive step still gets built.
  if(spent+this.prewarmCost>prewarmLimit){
   this.prewarmCost*=.9
   return
  }
  const start=performance.now()
  if(frameWork('traffic-models',this.prewarmTraffic))this.prewarmed(start)
  else if(this.prewarming)this.buildTerrain()
 }
}
