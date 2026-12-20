import type * as T from 'three'

// Ground displacement per unit of caster height. Round away from zero so
// one cached selection contains every shadow in the same direction bin.
const step=.25
const outward=(n:number)=>Math.sign(n)*Math.ceil(Math.abs(n)/step)*step

export class SunView {
 private dx=0
 private dy=0
 private distance=0

 update(camera:T.OrthographicCamera,sun:T.Vector3,strength:number,maxRatio=Infinity):boolean{
  let dx=0,dy=0,distance=0
  if(strength>0&&sun.y>0){
   // Trace from a visible receiver towards a possible caster. Project
   // only the ground offset; the caller already pads for the model itself.
   const e=camera.matrixWorld.elements
   let x=sun.x/sun.y,z=sun.z/sun.y
   const raw=Math.hypot(x,z)
   if(raw>maxRatio&&raw>0){
    const k=maxRatio/raw
    x*=k
    z*=k
   }
   dx=outward(x*e[0]+z*e[2])
   dy=outward(x*e[4]+z*e[6])
   distance=outward(Math.hypot(x,z))
  }
  if(dx===this.dx&&dy===this.dy&&distance===this.distance)return false
  this.dx=dx
  this.dy=dy
  this.distance=distance
  return true
 }

 // The radial bin search uses ground units. The two symmetric extents
 // use camera-plane units, just like the half spans passed to covers().
 reach(height:number){return this.distance*height}
 extentX(height:number){return Math.abs(this.dx)*height}
 extentY(height:number){return Math.abs(this.dy)*height}

 covers(x:number,y:number,w:number,h:number,height:number):boolean{
  if(Math.abs(x)<=w&&Math.abs(y)<=h)return true
  // Reflect both axes towards the sun. Only the two sun-facing edges grow.
  if(this.dx<0)x=-x
  if(this.dy<0)y=-y
  const a=Math.abs(this.dx),b=Math.abs(this.dy)
  if(x< -w||y< -h||x>w+a*height||y>h+b*height)return false
  // Both axes must reach the padded view at the same caster height.
  // The bounds above exclude a zero divisor on either entering edge.
  const enter=Math.max(x>w?(x-w)/a:0,y>h?(y-h)/b:0)
  return x+w>=enter*Math.max(0,a-step)&&y+h>=enter*Math.max(0,b-step)
 }
}
