import * as T from 'three'

// One object whose programs must exist for one kind of output. r180 keys a
// program by output colour space: the default framebuffer differs from every
// offscreen target, while all offscreen targets share the same programs.
export type ProgramJob={scene:T.Scene,camera:T.Camera,object:T.Object3D,offscreen:boolean}
// isReady() is missing from the Three type declarations. program is the GL
// object, undefined once Three has released it.
export type GpuProgram={isReady():boolean,getUniforms():unknown,program?:WebGLProgram}
type Link=(program:GpuProgram)=>void
type Target=T.WebGLRenderTarget|undefined

const openingSlice=8,openingLimit=20000,longestGap=1000
const lookupSlice=2,busyFrames=30,stuckAfter=20000

function drawable(node:any):boolean{
 return !!node.material&&!!(node.isMesh||node.isPoints||node.isLine||node.isSprite)
}

// Every object of a scene, hidden ones included, for each output in turn.
// Depth materials only draw into shadow maps, which are always offscreen.
export function everyJob(scene:T.Scene,camera:T.Camera,outputs:readonly boolean[]):ProgramJob[]{
 const jobs:ProgramJob[]=[]
 scene.traverse(object=>{
  if(!drawable(object))return
  const depth=(object as T.Mesh).material instanceof T.MeshDepthMaterial
  for(const offscreen of outputs)if(offscreen||!depth)jobs.push({scene,camera,object,offscreen})
 })
 return jobs
}

const frustum=new T.Frustum(),clip=new T.Matrix4()
// What Three would draw of this root right now.
export function visibleJobs(scene:T.Scene,root:T.Object3D,camera:T.Camera,offscreen:boolean):ProgramJob[]{
 const jobs:ProgramJob[]=[]
 root.updateMatrixWorld()
 frustum.setFromProjectionMatrix(clip.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
 root.traverseVisible((object:any)=>{
  if(!drawable(object)||!object.layers.test(camera.layers))return
  if(!Array.isArray(object.material)&&!object.material.visible)return
  // Instances and skins keep the bounds of their first test, which belongs
  // to the first draw. Count them as visible instead of testing them early.
  if(object.isMesh&&object.frustumCulled&&object.boundingSphere===undefined&&!frustum.intersectsObject(object))return
  jobs.push({scene,camera,object,offscreen})
 })
 return jobs
}

// An object can leave the scene, and release its materials, while it waits.
function attached({scene,object}:ProgramJob):boolean{
 let root=object
 while(root.parent)root=root.parent
 return root===scene
}

class Compiler {
 created=0
 // Without KHR_parallel_shader_compile isReady() is always true, and the
 // first use of a program waits for its compilation.
 readonly parallel:boolean
 private pending:GpuProgram[]=[]
 private readonly r:T.WebGLRenderer
 constructor(r:T.WebGLRenderer){
  this.r=r
  this.parallel=r.extensions.has('KHR_parallel_shader_compile')
 }
 get waiting():number{return this.pending.length}
 get lost():boolean{return this.r.getContext().isContextLost()}
 abandon(){this.pending=[]}
 // Create the programs of jobs[from...] until more() declines, and return the
 // next index. A program that already exists costs only its key lookup.
 submit(jobs:readonly ProgramJob[],from:number,target:Target,more:(created:boolean)=>boolean):number{
  if(from>=jobs.length)return from
  const {r}=this,compiler=this,programs=r.info.programs as unknown as GpuProgram[]
  const previous=r.getRenderTarget(),face=r.getActiveCubeFace(),level=r.getActiveMipmapLevel()
  let next=from,open=true,scratch:Target
  try{
   while(open&&next<jobs.length){
    const {scene,camera}=jobs[next]
    // compile() takes the lights and environment from the real scene, then
    // asks its first argument for the objects. Handing them over one by one
    // sets up the lights once per call and leaves out hidden objects.
    const batch={
     traverseVisible(){},
     traverse(prepare:(object:T.Object3D)=>void){
      while(open&&next<jobs.length&&jobs[next].scene===scene){
       const job=jobs[next++]
       if(!attached(job))continue
       // Three reads the output colour space from the bound target.
       const output=job.offscreen?target??(scratch??=new T.WebGLRenderTarget(1,1)):null
       if(r.getRenderTarget()!==output)r.setRenderTarget(output)
       const count=programs.length
       prepare(job.object)
       for(let i=count;i<programs.length;i++)compiler.pending.push(programs[i])
       compiler.created+=programs.length-count
       open=more(programs.length>count)
      }
     }
    }
    r.compile(batch as unknown as T.Object3D,camera,scene)
   }
  }finally{
   r.setRenderTarget(previous,face,level)
   scratch?.dispose()
  }
  return next
 }
 // Drop the programs that have finished. link() makes their first use happen
 // here, until the given time; a finished program left over stays for the next
 // call. Without the extension that wait is limited to one program per call.
 settle(link:Link,until:number){
  const programs=this.r.info.programs as unknown as GpuProgram[]
  let linked=0
  this.pending=this.pending.filter(program=>{
   // Released with its last material. Its GL object no longer exists.
   if(!programs.includes(program))return false
   if(!program.isReady())return true
   if(this.parallel?performance.now()>=until:linked>0)return true
   linked++
   link(program)
   return false
  })
 }
}

// Before the map is first shown: the programs of its first frame, submitted in
// short slices and compiled in the background while the page keeps painting.
export class OpeningPrograms {
 // Share of the first frame's programs that are ready. Never decreases.
 progress=0
 private readonly compiler:Compiler
 private jobs:readonly ProgramJob[]=[]
 private next=0
 private waited=0
 private last=-1
 constructor(r:T.WebGLRenderer){this.compiler=new Compiler(r)}
 private get expired():boolean{return this.waited>=openingLimit}
 private get unfinished():boolean{return this.next<this.jobs.length||this.compiler.waiting>0}
 // Work in here counts in full. The gap between two frames is capped, so the
 // time spent in a hidden tab does not use up the limit.
 private clock(working:boolean):number{
  const now=performance.now()
  if(this.last>=0)this.waited+=working?now-this.last:Math.min(now-this.last,longestGap)
  return this.last=now
 }
 private report(){
  const {created,waiting}=this.compiler
  const submitted=this.jobs.length?this.next/this.jobs.length:0
  const linked=created?(created-waiting)/created:1
  this.progress=Math.max(this.progress,.99*submitted*(.2+.8*linked))
 }
 // The list no longer matches the way the map will be drawn.
 restart(){this.jobs=[];this.next=0}
 // True once nothing submitted so far is still compiling, or time is up.
 advance(target:Target,link:Link):boolean{
  const {compiler}=this
  // A new context replaces this object. Wait for it instead of drawing.
  if(compiler.lost)return false
  const until=this.clock(false)+openingSlice
  if(this.expired)return true
  this.next=compiler.submit(this.jobs,this.next,target,()=>performance.now()<until)
  compiler.settle(link,until)
  this.report()
  this.clock(true)
  return this.expired||!this.unfinished
 }
 // Called with exactly what the frame is about to draw. True if every program
 // is ready. Lookups always run to the end, or the frame could never start;
 // only new programs are cut off by the slice.
 cover(jobs:readonly ProgramJob[],target:Target):boolean{
  const {compiler}=this
  if(this.expired)return true
  if(compiler.lost)return false
  const until=this.clock(false)+openingSlice
  let fresh=false
  this.jobs=jobs
  this.next=compiler.submit(jobs,0,target,created=>{
   fresh||=created
   return !fresh||performance.now()<until
  })
  this.report()
  this.clock(true)
  return !this.unfinished
 }
}

// After the first frame: everything else the map can draw. rush() works behind
// the loading screen. step() runs in the visible game, one new program at a
// time, each submitted only after the one before it has finished.
export class DeferredPrograms {
 private readonly compiler:Compiler
 private readonly jobs:readonly ProgramJob[]
 private next=0
 private skipped=0
 private submitted=0
 constructor(r:T.WebGLRenderer,jobs:readonly ProgramJob[]){
  this.compiler=new Compiler(r)
  this.jobs=jobs
 }
 // Share of the list submitted so far.
 get share():number{return this.jobs.length?this.next/this.jobs.length:1}
 // Submit and link as much as fits before the given time, without waiting for
 // earlier programs to finish. True once the whole list is done.
 rush(target:Target,link:Link,until:number):boolean{
  const {compiler}=this
  if(compiler.lost)return false
  compiler.settle(link,until)
  // step() measures a stuck driver from here if it takes over the rest.
  this.submitted=performance.now()
  this.next=compiler.submit(this.jobs,this.next,target,()=>performance.now()<until)
  return this.next>=this.jobs.length&&!compiler.waiting
 }
 // True once the whole list is done. A busy frame is left alone, up to a limit.
 step(busy:boolean,target:Target,link:Link):boolean{
  const {compiler}=this
  if(compiler.lost||busy&&++this.skipped<=busyFrames)return false
  this.skipped=0
  // The first use reads the program back from the driver. Do it here, a slice
  // at a time, instead of in the frame that first draws it. Without the
  // extension it also waits for the compilation: one program per call.
  compiler.settle(link,performance.now()+lookupSlice)
  const now=performance.now()
  if(compiler.waiting){
   if(now-this.submitted<stuckAfter)return false
   compiler.abandon()
  }
  this.submitted=now
  this.next=compiler.submit(this.jobs,this.next,target,created=>!created&&performance.now()<now+lookupSlice)
  return this.next>=this.jobs.length&&!compiler.waiting
 }
}
