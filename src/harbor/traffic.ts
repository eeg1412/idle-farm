import * as T from 'three'
import { detailLevel } from './bricks'
import { carCount, trafficCar } from './traffic-cars'
import { period, trips } from './traffic-network'

export function traffic(){
  const root=new T.Group()
  root.name='forest-traffic'
  const fleets=Array.from({length:carCount},()=>({
    used:0, cars:[] as ReturnType<typeof trafficCar>[]
  }))
  const pose={x:0,z:0,yaw:0,distance:0}
  let start:number|undefined, elapsed=0, distant=false
  function tick(seconds:number,night:number,camera:T.OrthographicCamera,scale:number){
    // The first trip is already on its way when the map opens. All later
    // positions are absolute, including after a pan or a hidden tab.
    start??=seconds-14
    elapsed=seconds-start
    const m=camera.matrixWorldInverse.elements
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
      if(Math.abs(m[0]*x+m[8]*z+m[12])>camera.right+8 ||
         Math.abs(m[1]*x+m[9]*z+m[13])>camera.top+8)continue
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
  return {root,tick,get elapsed(){return elapsed}}
}
