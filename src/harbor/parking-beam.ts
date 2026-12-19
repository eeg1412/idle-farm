import * as T from 'three'
import { sections } from '../game/harbor-land'
import { curbEnd, curbStart, parkingHeight, type ParkingLot } from './parking-apron'
import { boardOffset, boardWidth, grassBounds, plotWidth } from './plot-grid'
import { curb } from './production-roads'
import { beamCenter, beamLength, beamWidth } from './traffic-cars'

const half = boardWidth/2, hx = beamLength/2, hz = beamWidth/2
const deckY = parkingHeight(0), grassY = parkingHeight((half+curbStart)/2)
const curbY = parkingHeight(curbStart), roadY = parkingHeight(curbEnd)
const reach = plotWidth + Math.hypot(beamCenter+hx,hz)
const blocks = sections.map(({x,z,strip}) => {
  const b = grassBounds(!!strip)
  return {left:x+b.left,right:x+b.right,top:z+b.top,bottom:z+b.bottom}
})

// Split the footprint at the block curb, grass edge and board edge, in
// that order. Each cut emits the outside once, keeping the inside for
// subsequent cuts. All three rectangles share the same world axes.
export function parkingBeam() {
  const geometry = new T.BufferGeometry()
  // A cut through a convex polygon adds at most two triangles overall.
  const vertices = 3*(2+2*4*3)
  const position = new T.BufferAttribute(new Float32Array(vertices*3),3).setUsage(T.DynamicDrawUsage)
  const uv = new T.BufferAttribute(new Float32Array(vertices*2),2).setUsage(T.DynamicDrawUsage)
  geometry.setAttribute('position',position)
  geometry.setAttribute('uv',uv)
  geometry.setDrawRange(0,0)
  geometry.boundingSphere = new T.Sphere(new T.Vector3(),Math.hypot(hx,hz,deckY-grassY))

  // At most four beam edges and four axis-aligned edges. Keep X/Z in
  // beam space so both lobes sample the original continuous decal.
  const quad = new Float64Array([-hx,-hz, -hx,hz, hx,hz, hx,-hz])
  let polygon = new Float64Array(16), inside = new Float64Array(16)
  const outside = new Float64Array(16)
  let size = 0, written = 0, baseY = 0
  function vertex(points:Float64Array,i:number,height:number) {
    const x = points[i], z = points[i+1]
    position.setXYZ(written,x,height-baseY,z)
    uv.setXY(written,.5+x/beamLength,.5-z/beamWidth)
    written++
  }
  function emit(points:Float64Array,end:number,height:number) {
    for (let i=2;i+2<end;i+=2) {
      vertex(points,0,height)
      vertex(points,i,height)
      vertex(points,i+2,height)
    }
  }
  // Signed distance to a world edge in the rotating beam's coordinates.
  function split(a:number,b:number,d:number,height:number) {
    if (size<6) return
    let keep = 0, drop = 0
    let px = polygon[size-2], pz = polygon[size-1], prev = a*px+b*pz+d
    for (let i=0;i<size;i+=2) {
      const x = polygon[i], z = polygon[i+1], dist = a*x+b*z+d
      if (prev*dist<0) {
        const t = prev/(prev-dist)
        inside[keep++] = outside[drop++] = px+t*(x-px)
        inside[keep++] = outside[drop++] = pz+t*(z-pz)
      }
      if (dist>=0) { inside[keep++] = x; inside[keep++] = z }
      if (dist<=0) { outside[drop++] = x; outside[drop++] = z }
      px = x; pz = z; prev = dist
    }
    emit(outside,drop,height)
    const spare = polygon
    polygon = inside
    inside = spare
    size = keep
  }

  let site:ParkingLot|undefined, block:ReturnType<typeof grassBounds>
  let onRoad = false, cx = 0, cz = 0, c = 1, s = 0
  function rectangle(left:number,right:number,top:number,bottom:number,height:number) {
    split(c,s,cx-left,height)
    split(-c,-s,right-cx,height)
    split(-s,c,cz-top,height)
    split(s,-c,bottom-cz,height)
  }
  function update(root:T.Group,lot:ParkingLot) {
    const {x,y,z} = root.position
    const bx = lot.x+boardOffset, bz = lot.z+boardOffset
    let road = Math.abs(x-bx)>reach || Math.abs(z-bz)>reach
    if (!road) {
      if (site!==lot) {
        site = lot
        block = blocks.find(b => bx>=b.left && bx<b.right && bz>=b.top && bz<b.bottom)!
      }
      c = Math.cos(root.rotation.y)
      s = Math.sin(root.rotation.y)
      cx = x+c*beamCenter
      cz = z-s*beamCenter
      const dx = Math.abs(c)*hx+Math.abs(s)*hz, dz = Math.abs(s)*hx+Math.abs(c)*hz
      road = cx+dx<=block.left-curb || cx-dx>=block.right+curb ||
             cz+dz<=block.top-curb || cz-dz>=block.bottom+curb
    }
    if (road && onRoad && baseY===y) return
    onRoad = road
    baseY = y
    written = 0
    if (road) emit(quad,quad.length,roadY)
    else {
      polygon.set(quad)
      size = quad.length
      const {left,right,top,bottom} = block
      rectangle(left-curb,right+curb,top-curb,bottom+curb,roadY)
      rectangle(left,right,top,bottom,curbY)
      rectangle(bx-half,bx+half,bz-half,bz+half,grassY)
      emit(polygon,size,deckY)
    }
    geometry.setDrawRange(0,written)
    position.needsUpdate = uv.needsUpdate = true
  }
  return {geometry,update}
}
