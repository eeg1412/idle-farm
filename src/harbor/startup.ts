// Check elapsed work between complete pieces. A slow piece may exceed the
// budget, but the next one won't run in the same browser task.
const sliceMs=8
// scheduler.yield() resumes ahead of rendering, so a long build could keep the
// loading screen from being painted. Let one frame through at this interval.
const paintMs=100

function nextTask(){
 const scheduler=(globalThis as typeof globalThis & {scheduler?:{yield?:()=>Promise<void>}}).scheduler
 return scheduler?.yield?.()??new Promise<void>(resolve=>setTimeout(resolve,0))
}

// Resolves after the next frame has been painted. Animation frames stop in a
// hidden page, so going to the background resolves it as well.
function nextPaint(){
 if(typeof requestAnimationFrame!=='function'||typeof document==='undefined'||document.hidden)return nextTask()
 return new Promise<void>(resolve=>{
  const done=()=>{
   cancelAnimationFrame(frame)
   document.removeEventListener('visibilitychange',done)
   resolve()
  }
  const frame=requestAnimationFrame(()=>setTimeout(done,0))
  document.addEventListener('visibilitychange',done)
 })
}

// A yielded number is the share of the work done so far, from 0 to 1. The
// reported value never decreases and ends at 1.
export async function runStartup<T>(steps:Generator<number|void,T,void>,onProgress?:(value:number)=>void):Promise<T>{
 let deadline=performance.now()+sliceMs,painted=deadline-sliceMs,progress=0
 const report=(value:unknown)=>{
  if(typeof value!=='number'||value<=progress)return
  progress=Math.min(1,value)
  onProgress?.(progress)
 }
 for(;;){
  if(typeof document!=='undefined'&&document.hidden){
   await new Promise<void>(resolve=>document.addEventListener('visibilitychange',()=>resolve(),{once:true}))
   deadline=performance.now()+sliceMs
   continue
  }
  const step=steps.next()
  if(step.done){
   report(1)
   return step.value as T
  }
  report(step.value)
  const now=performance.now()
  if(now>=deadline){
   if(now-painted>=paintMs){
    await nextPaint()
    painted=performance.now()
   }else await nextTask()
   deadline=performance.now()+sliceMs
  }
 }
}
