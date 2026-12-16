import type { Color, Kit } from './bricks'

const iron=0x1c2b3d
type Bulb={x:number,y:number,z:number,r:number}

// Each board places its fittings in the same space as its rails and artwork.
// The mounting depth is the front of the supporting rail.
export function plaqueFixtures(k:Kit){
  const bulbs:Bulb[]=[]

  // Tilt the enamel hood out from the board so the globe is still visible
  // from above. Distances along its axis start at the centre of the bulb.
  function hood(x:number,armY:number,railZ:number,r:number,shade:Color,trim:Color){
    const offset=2.25*r*Math.SQRT1_2
    const y=armY-offset,z=railZ+.31+offset
    k.box(x,armY-.07,railZ+.13,.15,.14,.44,iron)
    function ring(start:number,h:number,radius:number,c:Color,top=radius){
      const d=(start+h/2)*r*Math.SQRT1_2
      k.cyl(x,y+d-h*r/2,z-d,radius*r,h*r,c,top*r,0,-Math.PI/4)
    }
    ring(1.81,.84,.52,iron)
    ring(1.14,.8,1.25,shade,.6)
    ring(.94,.23,1.31,trim)
    ring(.78,.2,.67,iron)
    bulbs.push({x,y,z,r})
  }

  // Raise a single lamp clear of a round crest or narrow top rail.
  function crown(x:number,top:number,z:number,post:Color,shade:Color,trim:Color){
    k.cyl(x,top-.1,z,.16,.24,trim)
    k.cyl(x,top+.1,z,.088,.67,post)
    hood(x,top+.67,z,.21,shade,trim)
  }

  // A pair of upright globes on short wall brackets leaves the centre free.
  function sconces(span:number,y:number,faceZ:number,body:Color,trim:Color){
    for(const x of [-span,span]){
      const z=faceZ+.44
      k.box(x,y-.53,faceZ,.28,.4,.16,body)
      k.box(x,y-.44,faceZ+.24,.16,.15,.56,body)
      k.cyl(x,y-.46,z,.11,.16,trim)
      k.cyl(x,y-.34,z,.11,.15,body,.22)
      k.cyl(x,y-.21,z,.23,.065,trim)
      bulbs.push({x,y,z,r:.19})
    }
  }

  return {bulbs,hood,crown,sconces}
}
