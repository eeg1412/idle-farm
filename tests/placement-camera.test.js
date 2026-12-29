import assert from 'node:assert/strict'
import {test} from 'node:test'
import * as T from 'three'
import {CameraGlide,PlacementFocus,cameraLimits,lineLift,lineBob} from '../src/harbor/placement-camera.ts'
import {boardOffset,boardWidth} from '../src/harbor/plot-grid.ts'

const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`)
const peak=lineLift+lineBob

function fixture(w,h,zoom,height,plotZ=-366){
 const angle=.165,elevation=.747,camera=new T.OrthographicCamera(-1,1,1,-1,.1,1080)
 const view={w,h,zoom,angle,elevation,camera,cx:-8,cz:-3}
 const model=new T.Group()
 model.position.set(140+boardOffset,.58,plotZ+boardOffset)
 const mesh=new T.InstancedMesh(new T.BoxGeometry(boardWidth,height,boardWidth),new T.MeshBasicMaterial(),1)
 mesh.setMatrixAt(0,new T.Matrix4().makeTranslation(0,height/2,0))
 model.add(mesh)
 function project(x=0,y=0,z=0){
  const {cx,cz}=view
  view.scale=Math.min(w/53,h/87)*view.zoom
  const halfX=w/view.scale/2,halfY=h/view.scale/2
  Object.assign(camera,{left:-halfX,right:halfX,top:halfY,bottom:-halfY})
  const arm=435*Math.cos(elevation)
  camera.position.set(cx+arm*Math.sin(angle),435*Math.sin(elevation),cz+arm*Math.cos(angle))
  camera.lookAt(cx,0,cz)
  camera.updateProjectionMatrix()
  camera.updateMatrixWorld()
  const p=new T.Vector3(model.position.x+x,y,model.position.z+z).project(camera)
  return {x:(1+p.x)*w/2,y:(1-p.y)*h/2}
 }
 project()
 const top=50,bottom=h-90
 const focus=new PlacementFocus(view,model,peak,top,bottom)
 return {view,project,focus,top,bottom,model}
}

test('initial placement keeps the board centred on the free map in both orientations',()=>{
 for(const [w,h] of [[390,844],[844,390]]){
  const {view,project,focus,top,bottom}=fixture(w,h,.58,2)
  const start=project()
  assert.equal(focus.advance(view,5000),false)
  close(view.zoom,.58)
  const mid=(top+bottom)/2
  focus.advance(view,5100)
  focus.advance(view,5200)
  close(project().x,(start.x+w/2)/2)
  close(project().y,(start.y+mid)/2)
  focus.advance(view,5300)
  assert.equal(focus.advance(view,5400),true)
  assert.ok(view.zoom>1)
  close(project().x,w/2)
  close(project().y,mid)
 }
})

test('keep close zoom if it fits, frame the peak of tall previews above the board',()=>{
 const near=fixture(390,844,4,2)
 near.focus.finish(near.view)
 close(near.view.zoom,4)
 const height=13
 const {view,focus,project,top,bottom}=fixture(844,390,5.5,height)
 focus.finish(view)
 assert.ok(view.zoom<5.5)
 for(const x of [-boardWidth/2,boardWidth/2])for(const z of [-boardWidth/2,boardWidth/2]){
  assert.ok(project(x,height+peak,z).y>=top-1e-7)
  assert.ok(project(x,0,z).y<=bottom+1e-7)
 }
})

test('a delayed first render cannot use up the whole placement transition',()=>{
 const {view,focus}=fixture(390,844,1,2)
 assert.equal(focus.advance(view,30000),false)
 assert.equal(focus.advance(view,31000),false)
 const partial=view.zoom
 focus.finish(view)
 assert.ok(partial>1&&partial<view.zoom)
})

test('the north edge still leaves space for tall roofs under the HUD',()=>{
 const {view,focus,project,top,bottom}=fixture(844,390,5.5,13,-378)
 focus.finish(view)
 assert.ok(view.cz>=cameraLimits.back)
 close(project().x,view.w/2)
 const edge=boardWidth/2
 assert.ok(project(-edge,13+peak,-edge).y>=top-1e-7)
 assert.ok(project(edge,0,edge).y<=bottom+1e-7)
})

test('lamp glows cannot pull the camera back or start a second trip on the same plot',()=>{
 const {view,focus,model,project,top,bottom}=fixture(390,844,1,2)
 focus.finish(view)
 project()
 const glow=new T.InstancedMesh(new T.BoxGeometry(100,100,100),new T.ShaderMaterial(),1)
 model.add(glow)
 const repeat=new PlacementFocus(view,model,peak,top,bottom)
 assert.equal(repeat.advance(view,4200),true)
 assert.equal(glow.visible,true)
})

test('viewing a building slides there without changing the zoom',()=>{
 const view={cx:-8,cz:-3,zoom:2},target={cx:92,cz:-203}
 const glide=new CameraGlide(view,target)
 let now=9000,last=view.cx
 assert.equal(glide.advance(view,now),false)
 close(view.cx,-8)
 while(!glide.advance(view,now+=16)){
  assert.ok(view.cx>=last&&view.cx<target.cx)
  assert.equal(glide.arrived,false)
  last=view.cx
 }
 assert.ok(now-9000>=600&&now-9000<=1300+16)
 assert.equal(glide.arrived,true)
 assert.deepEqual(view,{...target,zoom:2})
 assert.equal(new CameraGlide(view,target).arrived,true)
})
