// Check elapsed work between complete pieces. A slow piece may exceed the
// budget, but the next one won't run in the same browser task.
const sliceMs=8

function nextTask(){
 const scheduler=(globalThis as typeof globalThis & {scheduler?:{yield?:()=>Promise<void>}}).scheduler
 return scheduler?.yield?.()??new Promise<void>(resolve=>setTimeout(resolve,0))
}

export async function runStartup<T>(steps:Generator<void,T,void>):Promise<T>{
 let deadline=performance.now()+sliceMs
 for(;;){
  if(typeof document!=='undefined'&&document.hidden){
   await new Promise<void>(resolve=>document.addEventListener('visibilitychange',()=>resolve(),{once:true}))
   deadline=performance.now()+sliceMs
   continue
  }
  const step=steps.next()
  if(step.done)return step.value
  if(performance.now()>=deadline){
   await nextTask()
   deadline=performance.now()+sliceMs
  }
 }
}
