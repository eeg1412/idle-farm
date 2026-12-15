import type { Color, Kit } from './bricks'

const oak=0xb85a25, brass=0xffcb45, cream=0xfff5dc, cherry=0xb72027
const iron=0x1c2b3d, steel=0xb2c8d6, teal=0x00686b, navy=0x18385a
type Bulb={x:number,y:number,z:number,r:number}

// All coordinates are local to the building. The mounting depth is the
// front of the supporting rail, which can protrude beyond the painted face.
export function plaqueFixtures(id:string,k:Kit):Bulb[]{
  const bulbs:Bulb[]=[]

  // Tilt the enamel hood out from the wall so the globe is still visible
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

  switch(id){
    case 'field':
      // Both brackets sit on the oak uprights, forward of the mill sails.
      for(const s of [-1,1])hood(s*1.78,6.46,6,.19,cherry,brass)
      break
    case 'livestock':
      crown(0,8.71,4.57,oak,navy,cream)
      break
    case 'fish':
      for(const s of [-1,1])hood(s*1.53,5.86,5.57,.175,navy,cream)
      break
    case 'mine':
      sconces(1.53,6.02,5.975,iron,steel)
      break
    case 'processing':
      for(const s of [-1,1])hood(4+s*1.75,3.41,6.395,.18,teal,brass)
      break
    case 'refining':
      sconces(2.04,7.64,5.14,iron,brass)
      break
    case 'research':
      crown(0,7.27,5.04,steel,navy,0x40c8fa)
      break
    case 'operations':
      sconces(1.49,5.77,5.905,teal,brass)
      break
    case 'warehouse':
      // Align with the left-hand board, keeping the hoist at x=0 clear.
      crown(-1.64,8.48,4.76,oak,navy,brass)
      break
    case 'merchant':
      // Fasten the arm to the existing brass hanger above the medallion.
      hood(6,5.16,4.59,.21,0x732eac,brass)
      break
    case 'tasks':
      for(const s of [-1,1])hood(6+s*1.59,4.03,6.15,.175,cherry,cream)
      break
    case 'orders':
      crown(4,4.32,6.69,teal,teal,cream)
      break
  }
  return bulbs
}
