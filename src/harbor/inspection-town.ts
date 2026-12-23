import {addresses} from './addresses.ts'
import type {Crosswalk} from './production-roads.ts'

type Point={x:number,z:number,y?:number}
type Link=(a:Point,b:Point,crossing?:Crosswalk)=>void

// The waterfront planters and mine walls reach the curb at z=26. Leave
// the doorstep on the near edge of the paving, without crossing this street.
export function inspectionGate(x:number,z:number){
  return z===20 ? {x,z:26.75,y:.025,yaw:0} : {x,z:z+7,y:0,yaw:0}
}

export function townWalkways(link:Link,walks:readonly Crosswalk[]){
  for(const [id,x,z] of addresses){
    if(z!==20 && id!=='processing' && id!=='refining')continue
    const gate=inspectionGate(x,z)
    // Each side of the two northbound streets leads to its own row of
    // painted crossings. Keep the waiting points three studs off the axis.
    const sign=Math.sign(x),inner=Math.abs(x)===12
    const lane=sign*(inner ? 20 : 28)
    const verge=sign*(inner ? 21.625 : 26.375)
    let p:Point=gate
    function via(x:number,z:number,y=0,crossing?:Crosswalk){
      const q={x,z,y}
      link(p,q,crossing)
      p=q
    }
    function cross(z:number){
      const walk=walks.find(w=>w.horizontal&&w.x===lane&&w.z===z)
      if(!walk)throw new Error(`Missing town crosswalk: ${lane},${z}`)
      via(lane,z+3)
      via(lane,z-3,0,walk)
    }
    // The workshops join the outer paths from the waterfront. Round the
    // refining shop's pots between the planter and the wall, past the door.
    const side=id==='field' ? verge : sign*(inner ? 19 : 29)
    if(z===-20){
      if(id==='refining'){
        via(33,gate.z)
        via(33,-14.5)
        via(side,-14.5)
      }else via(side,gate.z)
      continue
    }

    // Pass the pasture and fishery beds on the building side, then skirt
    // the plaza lamps and benches and pass between the next rows of trees.
    const front=id==='livestock' || id==='fish' ? side : verge
    via(front,gate.z,gate.y)
    via(front,25)
    via(front,13)
    cross(10)
    via(verge,7)
    via(verge,-7)
    cross(-10)
    via(side,-13)
    if(lane===28)via(side,-14.5)
    via(side,-27)
    cross(-30)
    via(verge,-33)
    via(verge,-63)
    cross(-66)
    via(verge,-69)
    via(verge,-102)
    via(lane,-102)
  }
}
