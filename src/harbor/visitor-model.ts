import * as T from 'three'
import {brickPlastic,Kit} from './bricks'
import {LocalEmitter} from './local-light-pass'
import {bake,cycleLength,hipHeight,stepLeg} from './citizens'
import {boot,disc,face,glasses,hand,mould,sides,type Figure} from './figures/parts'

const cream=0xfff5d9, ink=0x283245

function haircut(head:Figure['head'],style:number,hair:number,highlight:number,accent:number){
  head.cyl(0,2.675,0,.598,.302,hair,.502)
  head.box(0,2.201,-.401,.833,.599,.369,hair)
  for(const s of sides){
    head.box(s*.476,2.37,-.062,.241,.483,.599,hair,s*.15)
    head.box(s*.412,2.542,.365,.205,.288,.226,highlight,s*.52,0,s*.62)
  }
  if(style===0){ // swept fringe
    head.box(-.098,2.638,.414,.753,.274,.308,hair,.299)
    head.box(-.112,2.81,.306,.689,.206,.342,highlight,.288)
  }else if(style===1){ // bob
    head.box(0,2.631,.451,.78,.23,.196,hair)
    for(const s of sides){
      head.box(s*.516,2.038,-.045,.248,.676,.686,hair,-s*.12)
      head.box(s*.481,2.136,.33,.162,.508,.179,highlight,s*.164)
    }
  }else if(style===2){ // high ponytail
    head.cyl(0,2.804,-.32,.227,.247,accent)
    head.box(0,2.841,-.524,.446,.35,.654,hair,0,.23)
    head.box(0,2.277,-.877,.391,.806,.379,hair,0,.23)
    head.box(0,2.188,-1.011,.358,.256,.285,highlight,0,.397)
  }else if(style===3){ // curls
    for(let i=0;i<8;i++){
      const a=i*Math.PI/4
      head.cyl(.46*Math.cos(a),2.619,.46*Math.sin(a),.214,.346,i%3?hair:highlight,.173)
    }
    head.cyl(0,2.89,0,.435,.203,hair,.322)
  }else if(style===4){ // baseball cap
    head.cyl(0,2.753,0,.65,.356,accent,.49)
    head.box(0,2.753,.54,.983,.105,.658,accent)
    disc(head,0,2.968,.567,.092,cream)
    head.cyl(0,3.089,0,.115,.082,cream)
  }else{ // straw sunhat
    head.cyl(0,2.775,0,.899,.094,0xffd98c)
    head.cyl(0,2.853,0,.599,.39,0xe8af65,.472)
    head.cyl(0,2.865,0,.612,.136,accent,.571)
  }
}

function outfit(seed:number){
  // Local stream, independent of the party's itinerary and animation updates.
  function choice(n:number){
    seed=(seed+0x6d2b79f5)|0
    let v=Math.imul(seed^(seed>>>15),seed|1)
    v^=v+Math.imul(v^(v>>>7),v|61)
    return Math.floor(((v^(v>>>14))>>>0)*n/0x100000000)
  }
  const skin=[0xffd6bd,0xffbf99,0xe59c70,0xb97051,0x8c513d][choice(5)]
  const [hair,highlight]=[
    [0x352b31,0x58404a],[0x754132,0xa86145],[0xd78d3f,0xffbf6e],
    [0x943c25,0xd76436],[0x8c8790,0xc7c3bf],[0x332d55,0x645787]
  ][choice(6)]
  const fabric=[0xef6545,0x008687,0x3f70b6,0xe8a52a,0x9971c7,0x669546,0xd15378,0x34527e]
  const shirt=fabric[choice(fabric.length)],accent=[cream,0xf9cb46,0xf38160,0x63dad3][choice(4)]
  const pants=[0x294771,0x6197ad,0x644354,0xc08a52,0x415f4b][choice(5)]
  const shoes=[ink,0x8a5335,shirt,cream][choice(4)]
  const cut=choice(4),shorts=choice(2),style=choice(6),specs=choice(6),bag=choice(2)
  const leftHand=new Kit(),rightHand=new Kit(),camera=new Kit(),strap=new Kit()
  const parts=mould(({head,body,arm,leg})=>{
    face(head,skin)
    haircut(head,style,hair,highlight,shirt)
    if(specs<2)glasses(head,ink,specs===0)

    body.box(0,.854,0,1,1.026,.66,shirt)
    if(cut===0){ // sailor stripes
      for(let y=.953;y<1.8;y+=.234)body.flat(0,y,0,1.008,.088,.673,cream)
    }else if(cut===1){ // open jacket
      body.flat(0,.897,.33,.491,.96,.048,cream)
      for(const s of sides)body.box(s*.257,1.475,.348,.139,.412,.099,accent,-s*.254)
    }else if(cut===2){ // dungarees
      body.box(0,.846,0,1.011,.392,.69,pants)
      body.flat(0,1.181,.351,.694,.378,.051,pants)
      for(const s of sides){
        body.flat(s*.281,1.476,.345,.141,.408,.053,pants,-s*.155)
        disc(body,s*.281,1.537,.39,.044,accent)
      }
    }else{ // hoodie
      body.box(0,1.611,-.393,.923,.317,.371,shirt)
      body.box(0,.858,0,1.011,.122,.686,accent)
      for(const s of sides)body.flat(s*.193,1.57,.358,.04,.276,.049,cream,s*.129)
    }
    if(bag){
      body.box(0,1.022,-.513,.767,.712,.411,pants)
      body.box(0,1.096,-.739,.647,.319,.136,accent)
      body.flat(0,1.378,-.815,.624,.055,.041,ink)
    }
    for(const s of sides){
      const sleeve=arm(s),limb=leg(s)
      body.box(s*.381,1.814,.108,.078,.086,.491,ink)
      strap.flat(s*.381,.844,.329,.057,1,.034,ink)
      sleeve.box(s*.665,1.399,0,.346,.481,.459,shirt)
      sleeve.box(s*.673,1.176,0,.289,.277,.35,cut%2?shirt:skin)
      sleeve.box(s*.665,cut%2?1.228:1.382,0,.355,.098,.474,accent)
      hand(s<0?leftHand:rightHand,s,skin)
      limb.box(s*.25,.23,0,.465,.69,.57,shorts?skin:pants)
      if(shorts)limb.box(s*.25,.534,0,.481,.385,.592,pants)
      boot(limb,s,shoes,cream)
      limb.flat(s*.25,.196,.348,.301,.046,.032,accent)
    }
  },!!choice(2),hair)
  // Wrist and camera bones use the same bind-space coordinates as the mould.
  camera.box(0,-.194,0,.904,.389,.241,ink)
  camera.box(0,.116,0,.887,.083,.246,0xbdc7cc)
  camera.box(0,.168,0,.25,.154,.219,ink)
  camera.box(.291,.198,0,.119,.058,.131,0xff5536)
  disc(camera,0,0,.158,.208,0xdad8c5,.119)
  disc(camera,0,0,.249,.177,ink,.144)
  disc(camera,0,0,.325,.114,0x327497,.028)
  disc(camera,-.041,.041,.341,.043,0xacf4ff,.018)
  parts.push({kit:camera,bone:6},{kit:leftHand,bone:7},{kit:rightHand,bone:8},{kit:strap,bone:9})
  return parts
}

function cameraFlash(){
  const material=new T.ShaderMaterial({
    transparent:true,blending:T.AdditiveBlending,depthTest:true,depthWrite:false,toneMapped:false,
    uniforms:{strength:{value:0}},
    vertexShader:`
      varying vec2 offset;
      varying float facing;
      void main(){
        offset=uv*2.-1.;
        // Local +Z is the lens axis. Keep the scattered light visible from
        // behind without moving it through the visitor towards the viewer.
        facing=.78+.22*smoothstep(-.66,.66,normalize(modelViewMatrix[2].xyz).z);
        vec4 center=modelViewMatrix[3];
        center.xy+=position.xy*length(modelViewMatrix[0].xyz);
        gl_Position=projectionMatrix*center;
      }
    `,
    fragmentShader:`
      uniform float strength;
      varying vec2 offset;
      varying float facing;
      void main(){
        float r=length(offset);
        float core=1.-smoothstep(.16,.36,r);
        float halo=1.-smoothstep(.08,1.,r);
        vec2 p=abs(offset);
        float width=mix(.102,.012,min(r,1.));
        float crossRay=(1.-smoothstep(0.,width,min(p.x,p.y)))*(1.-smoothstep(.29,.98,r));
        float diagonal=(1.-smoothstep(0.,width,abs(p.x-p.y)*.7071))*(1.-smoothstep(.24,.73,r));
        float white=max(core,max(crossRay,.78*diagonal));
        vec3 tint=mix(vec3(.32,.66,1.),vec3(1.),white);
        gl_FragColor=vec4(tint,strength*facing*min(1.,white+.72*halo));
        #include <colorspace_fragment>
      }
    `
  })
  const glow=new T.Mesh(new T.PlaneGeometry(3.8,3.8),material)
  glow.name='visitor-flash'
  // Place the bloom just beyond the front lens (z=.35) so the upper rays
  // can clear hair and hats in the elevated rear view. Keep its real depth.
  glow.position.set(0,.262,.49)
  glow.visible=false
  return glow
}

function figureMesh(geometry:T.BufferGeometry){
  const mesh=new T.SkinnedMesh(geometry,brickPlastic(true))
  mesh.receiveShadow=true
  return mesh
}

// One plain brick per program a visitor needs: the solid figure, its door
// fade and the flash. They are only compiled, never posed or drawn.
export function visitorPrograms(){
  const root=new T.Group(),brick=new Kit()
  brick.box(0,0,0,1,1,1,cream)
  const geometry=bake([{kit:brick,bone:0}],true)
  const solid=figureMesh(geometry),fading=figureMesh(geometry)
  fading.material.transparent=true
  for(const mesh of [solid,fading])mesh.bind(new T.Skeleton([new T.Bone()]))
  root.add(solid,fading,cameraFlash())
  return root
}

export function visitorModel(seed:number){
  const root=new T.Group()
  root.name='visitor'
  const geometry=bake(outfit(seed),true)
  const mesh=figureMesh(geometry)
  const {material}=mesh
  const joints=Array.from({length:10},()=>new T.Bone())
  const [body,head,left,right,legL,legR,camera,wristL,wristR,strap]=joints
  const hips=new T.Bone()
  hips.position.y=hipHeight
  hips.add(body,legL,legR)
  body.add(head,left,right,camera,strap)
  head.position.set(0,1.095,0)
  left.position.set(-.65,.861,0)
  right.position.set(.65,.861,0)
  legL.position.x=-.25
  legR.position.x=.25
  left.add(wristL)
  right.add(wristR)
  wristL.position.set(-.046,-.639,.04)
  wristR.position.set(.046,-.639,.04)
  camera.position.y=-hipHeight
  strap.position.set(0,1.844-hipHeight,.329)
  mesh.add(hips)
  mesh.updateMatrixWorld(true)
  mesh.bind(new T.Skeleton(joints))
  mesh.boundingSphere=new T.Sphere(new T.Vector3(0,1.65,0),2.25)
  root.add(mesh)
  const glow=cameraFlash()
  // Leave room for falloff beyond a subject four to five studs away.
  const flashLight=new LocalEmitter(0xe0efff,0,7,1.5)
  flashLight.name='visitor-flash-light'
  flashLight.position.copy(glow.position)
  camera.add(glow,flashLight)

  const grip=new T.Euler()
  function setFlash(strength:number){
    glow.visible=flashLight.visible=strength>0
    glow.material.uniforms.strength.value=strength
    flashLight.intensity=16*strength
  }
  function update(distance:number,walking:boolean,photo:number,opacity:number,flash=0){
    material.opacity=T.MathUtils.clamp(opacity,0,1)
    mesh.visible=material.opacity>0
    setFlash(T.MathUtils.clamp(flash,0,1)*material.opacity)
    if(!mesh.visible)return
    const fading=material.opacity<1
    if(material.transparent!==fading){
      material.transparent=fading
      material.needsUpdate=true
    }
    mesh.castShadow=!fading
    const reach=T.MathUtils.smoothstep(photo,0,.31)
    const lift=T.MathUtils.smoothstep(photo,.31,1)
    const walk=walking?1-reach:0
    const cycle=distance/cycleLength%1
    const swing=Math.cos(Math.PI*2*cycle)*walk
    hips.position.y=hipHeight+.052*swing*swing
    stepLeg(legL,cycle,walk,hips.position.y)
    stepLeg(legR,(cycle+.5)%1,walk,hips.position.y)
    body.rotation.y=-.039*swing
    head.rotation.y=.074*Math.sin(distance*1.3)*walk

    // First grasp the resting camera. Then rotate both shoulders while the
    // wrists counter-rotate, keeping the viewfinder level through the arc.
    grip.set(-.79-1.3*lift,0,-.26)
    const roll=T.MathUtils.lerp(.019,grip.z,reach)
    left.rotation.set(.163*swing+grip.x*reach,0,-roll)
    right.rotation.set(-.163*swing+grip.x*reach,0,roll)
    wristL.quaternion.copy(left.quaternion).invert()
    wristR.quaternion.copy(right.quaternion).invert()
    camera.position.copy(wristR.position).applyEuler(grip)
    camera.position.x=0
    camera.position.y+=right.position.y+.054
    camera.position.z+=.208
    const dy=camera.position.y+.12-strap.position.y
    const dz=camera.position.z-.095-strap.position.z
    strap.rotation.x=-Math.atan2(dz,-dy)
    strap.scale.y=Math.hypot(dy,dz)
  }
  update(0,false,0,1)
  function dispose(){
    root.removeFromParent()
    setFlash(0)
    glow.geometry.dispose()
    glow.material.dispose()
    mesh.skeleton.dispose()
    geometry.dispose()
    material.dispose()
    root.clear()
  }
  return {root,update,dispose,flashLight}
}
