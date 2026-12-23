import * as T from 'three'
import { detailLevel } from './bricks'
import { carCount, parkingCarCount, trafficCar, trafficRoll } from './traffic-cars'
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

function passingStyle(seed:number){
  // Mix the departure seed before splitting the draw into one share for
  // coaches and eleven for ordinary cars, uniform within each group.
  const draw=trafficRoll(seed)*12/2**32
  return draw<1
    ?carCount+Math.floor(draw*(parkingCarCount-carCount))
    :Math.floor((draw-1)*carCount/11)
}

export function traffic(seed=Math.floor(Math.random()*2**32)){
  const root=new T.Group()
  root.name='forest-traffic'
  const fleets=Array.from({length:parkingCarCount},()=>({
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
      // Use the trip's own cycle (possibly negative), never the visible
      // pool slot. A pan can reassign that slot during the same trip.
      const departure=cycle*trips.length+i
      const tripSeed=seed+Math.imul(departure,0x9e3779b9)
      const style=passingStyle(tripSeed)
      const fleet=fleets[style]
      let car=fleet.cars[fleet.used++]
      if(!car){
        car=trafficCar(style)
        fleet.cars.push(car)
        root.add(car.root)
        if(distant)detailLevel(car.root,true)
      }
      car.setSkin(tripSeed^0x51ed270b)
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
