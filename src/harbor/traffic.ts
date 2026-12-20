import * as T from 'three'
import { detailLevel } from './bricks'
import { carCount, trafficCar } from './traffic-cars'
import { period, trips } from './traffic-network'
import type { SunView } from './sun-view'

// Four world units cover the highest roof load on the raised parking
// apron and the visitor's hat. Dispatch uses only the original view.
export function inTrafficView(camera:T.OrthographicCamera,p:{x:number,z:number},pad:number,solar?:SunView){
  const m=camera.matrixWorldInverse.elements
  const x=m[0]*p.x+m[8]*p.z+m[12], y=m[1]*p.x+m[9]*p.z+m[13]
  const w=camera.right+pad,h=camera.top+pad
  return solar?solar.covers(x,y,w,h,4):Math.abs(x)<=w&&Math.abs(y)<=h
}

export function traffic(){
  const root=new T.Group()
  root.name='forest-traffic'
  const fleets=Array.from({length:carCount},()=>({
    used:0, cars:[] as ReturnType<typeof trafficCar>[]
  }))
  const pose={x:0,z:0,yaw:0,distance:0,speed:0}
  let start:number|undefined, elapsed=0, distant=false, shadowSpeed=0
  function tick(seconds:number,night:number,camera:T.OrthographicCamera,scale:number,solar?:SunView,initialElapsed=14){
    // Only the first frame establishes the phase. Later civil clock changes,
    // new parking lots and hidden tabs all keep the original monotonic origin.
    start??=seconds-initialElapsed
    elapsed=seconds-start
    shadowSpeed=0
    const far=scale<10
    if(distant!==far){
      distant=far
      detailLevel(root,distant)
    }
    for(const fleet of fleets)fleet.used=0
    let visible=false
    for(let i=0;i<trips.length;i++){
      const {route,at}=trips[i]
      const time=elapsed-at+route.center
      const cycle=Math.floor(time/period)
      const age=time-cycle*period
      if(age>=route.duration)continue
      route.sample(age,pose)
      const {x,z}=pose
      // Include the beams and shadow as the car enters the viewport.
      if(!inTrafficView(camera,pose,8,solar))continue
      shadowSpeed=Math.max(shadowSpeed,pose.speed)
      // Both strides are coprime to 24. Keep a trip's style even across
      // a pan, including trips that began in the previous cycle.
      const style=((i*5+cycle*13)%carCount+carCount)%carCount
      const fleet=fleets[style]
      let car=fleet.cars[fleet.used++]
      if(!car){
        car=trafficCar(style)
        fleet.cars.push(car)
        root.add(car.root)
        if(distant)detailLevel(car.root,true)
      }
      visible=car.root.visible=true
      // Town stone ends at y=0, production roads at .025. Blend across
      // one wheelbase where the front and back axles straddle the join.
      const y=.025*T.MathUtils.smoothstep(Math.max(Math.abs(x)-48,-50-z),-1.26,1.26)
      car.root.position.set(x,y,z)
      car.root.rotation.y=pose.yaw
      car.update(pose.distance,night)
    }
    for(const fleet of fleets){
      for(let i=fleet.used;i<fleet.cars.length;i++)fleet.cars[i].root.visible=false
    }
    root.visible=visible
    return visible
  }
  return {root,tick,get elapsed(){return elapsed},get shadowSpeed(){return shadowSpeed}}
}
