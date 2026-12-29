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

// Look this many seconds ahead, about as long as a car takes to cross a
// close view, and hold at most this many cars that have not been shown yet.
// The timetable sends 19 trips in 120 s, two in an average look ahead.
const lead=12,unseenLimit=4

export function traffic(seed=Math.floor(Math.random()*2**32)){
  const root=new T.Group()
  root.name='forest-traffic'
  const fleets=Array.from({length:parkingCarCount},()=>({
    used:0, seen:0, due:0, need:0, cars:[] as ReturnType<typeof trafficCar>[]
  }))
  const pose={x:0,z:0,yaw:0,distance:0,speed:0}
  let start:number|undefined, elapsed=0, distant=false, shadowSpeed=0
  let view:T.OrthographicCamera|undefined, sun:SunView|undefined, nextScan=0
  // Sample a trip into pose. Return the number of its departure while it is
  // on the road and in view.
  function visibleTrip(i:number,now:number){
    const {route,at}=trips[i]
    const time=now-at+route.center
    const cycle=Math.floor(time/period)
    const age=time-cycle*period
    if(age>=route.duration)return
    route.sample(age,pose)
    // Include the beams and shadow as the car enters the viewport.
    if(!inTrafficView(view!,pose,8,sun))return
    // Use the trip's own cycle (possibly negative), never the visible
    // pool slot. A pan can reassign that slot during the same trip.
    return cycle*trips.length+i
  }
  const seedOf=(departure:number)=>seed+Math.imul(departure,0x9e3779b9)
  function addCar(style:number){
    const car=trafficCar(style)
    fleets[style].cars.push(car)
    root.add(car.root)
    if(distant)detailLevel(car.root,true)
    return car
  }
  function tick(seconds:number,night:number,camera:T.OrthographicCamera,scale:number,solar?:SunView,initialElapsed=14){
    // Only the first frame establishes the phase. Later civil clock changes,
    // new parking lots and hidden tabs all keep the original monotonic origin.
    start??=seconds-initialElapsed
    elapsed=seconds-start
    view=camera
    sun=solar
    shadowSpeed=0
    const far=scale<10
    if(distant!==far){
      distant=far
      detailLevel(root,distant)
    }
    for(const fleet of fleets)fleet.used=0
    let visible=false
    for(let i=0;i<trips.length;i++){
      const departure=visibleTrip(i,elapsed)
      if(departure===undefined)continue
      const {x,z}=pose
      shadowSpeed=Math.max(shadowSpeed,pose.speed)
      const tripSeed=seedOf(departure)
      const style=passingStyle(tripSeed)
      const fleet=fleets[style]
      const car=fleet.cars[fleet.used++]??addCar(style)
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
      fleet.seen=Math.max(fleet.seen,fleet.used)
      for(let i=fleet.used;i<fleet.cars.length;i++)fleet.cars[i].root.visible=false
    }
    root.visible=visible
    return visible
  }
  // Build at most one hidden car for a trip about to enter the last view.
  // tick() takes it from the pool, or still builds one if this came too late.
  function prepareNext(){
    if(!view||elapsed<nextScan)return false
    for(const fleet of fleets)fleet.need=0
    let missing=-1
    for(let ahead=1;ahead<=lead;ahead++){
      for(const fleet of fleets)fleet.due=0
      for(let i=0;i<trips.length;i++){
        const departure=visibleTrip(i,elapsed+ahead)
        if(departure===undefined)continue
        const style=passingStyle(seedOf(departure)),fleet=fleets[style]
        fleet.need=Math.max(fleet.need,++fleet.due)
        if(missing<0&&fleet.need>fleet.cars.length)missing=style
      }
    }
    // Moving the view can leave a car behind that no trip needs any more.
    let unseen=0
    for(const fleet of fleets){
      while(fleet.cars.length>Math.max(fleet.seen,fleet.need))fleet.cars.pop()!.dispose()
      unseen+=fleet.cars.length-fleet.seen
    }
    if(missing<0||unseen>=unseenLimit){
      nextScan=elapsed+1
      return false
    }
    addCar(missing).root.visible=false
    return true
  }
  return {root,tick,prepareNext,get elapsed(){return elapsed},get shadowSpeed(){return shadowSpeed}}
}
