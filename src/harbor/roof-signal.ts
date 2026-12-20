import * as T from 'three'
import type {RoofHatch} from './buildings'
import {Kit} from './bricks'

export const markStem=2.2, markGap=.88, markDot=.72, markDepth=.50
const height=markStem+markGap+markDot
const half=.98, duration=.5
const amplitude=.16, period=3.2
const red=new T.MeshPhysicalMaterial({
  emissive:0xff1824,emissiveIntensity:.38,roughness:.24,clearcoat:.8,clearcoatRoughness:.14
})
red.userData.receiveShadow=false

// Each moving piece is a separate source for the same instanced brick batch.
// Its origin is the bottom face, so only the part above the opening is drawn.
function lens(){
  const kit=new Kit()
  kit.box(0,0,0,markDot,1,markDepth,0xf51f2e)
  const piece=kit.build(false)
  for(const mesh of piece.children)if(mesh instanceof T.InstancedMesh){
    mesh.material=red
    mesh.receiveShadow=false
  }
  return piece
}

// Pin each short link to the underside of the lid. Both ends fit inside
// the circular observatory hatch as well as the square roof openings.
function hingeLinks(root:T.Group,hinge:T.Group,pitch:number){
  const pins=new Kit(),links=new Kit(),silver=0xd4dce0
  for(const x of [-.28,.28]){
    pins.cyl(x,-.11,0,.075,.22,silver,.075,Math.PI/2)
    links.box(x,0,0,.13,1,.11,silver)
  }
  const barrels=pins.build(false),arms=links.build(false)
  barrels.position.set(0,-.21,.18)
  hinge.add(barrels)
  // Seat the feet just inside either recess (.24 plain or .252 lined).
  arms.position.set(0,-.26,-.68).applyAxisAngle(new T.Vector3(1,0,0),pitch)
  root.add(arms)
  const span=new T.Vector3()
  return (visible:boolean)=>{
    barrels.visible=arms.visible=visible
    if(!visible)return
    // Measure in the building frame, including the pitch and the short
    // forward slide. Both pins travel together along the same arc.
    span.copy(barrels.position).applyQuaternion(hinge.quaternion)
      .add(hinge.position).sub(arms.position)
    arms.rotation.x=Math.atan2(span.z,span.y)
    arms.scale.y=span.length()
  }
}

export function roofSignal({lid,origin,pitch}:RoofHatch){
  const root=new T.Group(),hinge=new T.Group()
  root.position.copy(origin)
  root.userData.motion=true
  const normal=new T.Vector3(0,Math.cos(pitch),Math.sin(pitch))
  // With the lid shut, its centre coincides with the old roof surface.
  const axleZ=-half*normal.y
  hinge.position.set(0,half*normal.z,axleZ)
  lid.position.z=half
  // Batches group by castShadow at assembly time. Switch visible sources
  // on the same hinge so a shut lid casts no extra shadow on the roof.
  const closedLid=lid.clone()
  closedLid.traverse(piece=>{piece.castShadow=false})
  hinge.add(lid,closedLid)
  root.add(hinge)
  const connect=hingeLinks(root,hinge,pitch)

  const open=pitch?2.32:2*Math.PI/3
  const slide=pitch?0:.14
  const lidTop=origin.clone().add(hinge.position)
  lidTop.y+=2*half*Math.sin(open)
  lidTop.z+=slide+2*half*Math.cos(open)

  // The sign stays upright even on the sloping northlight. Set it forward
  // of the hinge so the dot is clear of the folded panel from behind.
  const z=pitch ? .4 : .2,foot=pitch ? .79 : .73
  const slot=-z*Math.tan(pitch)
  const stem=lens(),dot=lens()
  stem.position.z=dot.position.z=z
  root.add(stem,dot)

  const top=origin.clone().add(new T.Vector3(0,foot+height+amplitude,z))
  const glow=top.clone()
  let phase=0,strength=0,hoverTime=0,offset=0
  function place(bottom:number,shown:number){
    stem.position.y=bottom+Math.max(0,shown-markStem)
    dot.position.y=bottom
    glow.y=origin.y+bottom+shown/2
  }
  function pose(){
    const turn=(pitch+open)*T.MathUtils.smoothstep(phase,0,.54)
    hinge.rotation.x=pitch-turn
    // Slide the knuckle clear of the next row of studs after passing upright.
    hinge.position.z=axleZ+slide*T.MathUtils.clamp((turn-Math.PI/2)/(open-Math.PI/2),0,1)
    connect(phase>0)
    lid.visible=phase>0
    closedLid.visible=phase===0

    // Keep the lower edge at the roof until the whole dot has emerged.
    // The rest of the stroke lifts both pieces together at their full size.
    const travel=(height+foot-slot)*T.MathUtils.smoothstep(phase,.31,1)
    const shown=Math.min(height,travel)
    strength=shown/height
    const square=Math.max(0,shown-markStem-markGap)
    stem.visible=shown>0
    stem.scale.y=Math.min(markStem,shown)||1
    dot.visible=square>0
    dot.scale.y=square||1
    // Freeze the current hover offset on descent. Blend it out above the
    // slot so an immediate reversal follows exactly the same path back.
    const lift=Math.max(0,travel-height)
    place(slot+lift*(1+offset/(foot-slot)),shown)
  }
  pose()
  function update(show:boolean,dt:number){
    const remaining=show?dt-(1-phase)*duration:0
    const next=T.MathUtils.clamp(phase+(show?dt:-dt)/duration,0,1)
    if(next!==phase){
      phase=next
      if(phase===0)hoverTime=offset=0
      pose()
    }
    // Only time past the end of the lift advances the wave. Ease into
    // the first crest, then leave the lid, links and light intensity alone.
    if(phase===1&&remaining>0){
      hoverTime+=remaining
      const fade=T.MathUtils.smoothstep(hoverTime,0,period/4)
      offset=amplitude*fade*Math.sin(2*Math.PI*(hoverTime%period)/period)
      place(foot+offset,height)
    }
  }
  return {root,origin,normal,top,lidTop,glow,update,
    get active(){return phase>0},
    get strength(){return strength}}
}
