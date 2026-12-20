import * as T from 'three'
import { studLighting } from './bricks'
import { liveSunFilter } from './sun-filter.ts'
import { liveSunRain } from './sun-response.ts'
import { waterSurface, waterUniforms } from './water'

const surfaceY=-1.4,depth=.42
const cols=56,rows=24,shore=30

// The orthographic camera has one incident direction for the entire view.
// Reproject each submerged vertex to its apparent position through the clear tiles.
const bedVertex=/* glsl */`
varying vec2 bed, slope;
#ifdef SUBMERGED_PEG
  varying vec3 button;
#endif
void main(){
  vec4 point=vec4(position,1.);
  #ifdef SUBMERGED_PEG
    button=position;
    point=instanceMatrix*point;
  #endif
  vec4 world=modelMatrix*point;
  bed=world.xz;
  vec3 eye=vec3(viewMatrix[0].z,viewMatrix[1].z,viewMatrix[2].z);
  vec3 through=refract(eye,vec3(0.,-1.,0.),1./1.4);
  slope=through.xz/through.y;
  world.xz+=(${surfaceY}-world.y)*(slope-eye.xz/max(.12,eye.y));
  gl_Position=projectionMatrix*viewMatrix*world;
}
`

const bedFragment=/* glsl */`
#include <common>
${studLighting}
varying vec2 bed, slope;
uniform vec4 patchRect;
uniform bool distant;
#ifdef SUBMERGED_PEG
  varying vec3 button;
#endif

// Matched shading for the moulded cylinders and distant analytic silhouettes.
vec3 studColor(vec3 base,vec2 q,float lid,float aa,vec3 sun) {
  float r=length(q);
  vec2 n=q/max(.001,r);
  float light=dot(n,sun.xy);
  float rim=1.-smoothstep(.009,.032+aa,abs(r-.264));
  float gloss=sun.z*(smoothstep(.52,.98,light)+.35*smoothstep(.72,1.,-light));
  vec3 side=base*(.45+.18*light*sun.z)+vec3(.009,.076,.091)*gloss;
  vec3 top=base*(1.21-.22*smoothstep(.19,.3,r))+vec3(.054,.115,.102);
  top+=vec3(.29,.55,.58)*rim*(.18+gloss);
  return mix(side,top,lid);
}

vec3 seabed(vec2 p,float aa){
  vec3 sun=studSun();
  #ifndef SUBMERGED_PEG
    // At a few pixels per stud, two filtered discs give the same stepped
    // profile without a ray/cylinder intersection or per-pixel rim lighting.
    if(distant){
      float band=.5+.25*sin(.31*p.x+.47*p.y)+.25*sin(.47*p.x-.13*p.y);
      float deep=smoothstep(3.,58.,coast(p));
      vec3 pool=mix(vec3(.012,.075,.233),vec3(.025,.388,.48),band);
      vec3 base=mix(pool,vec3(.009,.134,.385),deep*.86);
      base*=.81+.54*hash(floor(p*vec2(.5,.25)));
      vec2 q=fract(p+.09*slope)-.5;
      vec2 top=q+.09*slope;
      float detail=1.-smoothstep(.13,.32,aa);
      float wall=1.-smoothstep(.106-aa*.65,.15+aa*.65,dot(q,q));
      float lid=1.-smoothstep(.073-aa*.54,.095+aa*.54,dot(top,top));
      vec3 cap=base*.58+vec3(.074,.14,.137)*(.94+1.414*dot(top,sun.xy)*sun.z);
      return base+detail*(lid*cap-.36*wall*base);
    }
  #endif
  vec2 cell=floor(p);
  float wave=sin(dot(p,vec2(.35,.46))+seconds*1.07);
  float depth=smoothstep(3.,58.,coast(p)+3.*wave);
  float band=.5+.25*sin(.31*p.x+.47*p.y)+.25*sin(.47*p.x-.13*p.y+wave);
  float id=hash(floor(p*vec2(.5,.25)));
  vec3 pool=mix(vec3(.012,.075,.233),vec3(.025,.388,.48),band);
  vec3 base=mix(pool,vec3(.009,.134,.385),depth*.86);
  base*=.71+.54*id+.14*hash(cell+7.);
  #ifdef SUBMERGED_PEG
    vec3 color=studColor(base,button.xz,smoothstep(.142,.165,button.y),min(.05,aa),sun);
  #else
    // Keep narrow moving caustics on the bed. Both the mesh lids and
    // their analytic continuation use the same uninterrupted pool tint.
    float caustic=abs(sin(p.x*1.51+wave+seconds*.61)+sin(p.y*1.95-wave));
    vec3 floorTint=base+vec3(.023,.10,.094)*(1.-smoothstep(.01,.27,caustic))*(1.-depth*.61);
    // The contact shadow falls away from the sun. Occlusion stays centred.
    vec2 q=fract(p)-.5;
    float ao=1.-smoothstep(.28,.42+aa,length(q));
    float shade=sun.z*(1.-smoothstep(.29,.345+aa,length(q+.134*sun.xy*sun.z)));
    float detail=1.-smoothstep(.13,.32,aa);
    vec3 color=floorTint*(1.-detail*(.36*ao+.28*shade));
    // Intersect the projected upper and lower discs outside the instanced strip.
    // This maintains a one-stud pitch out to sea without a map-sized mesh.
    vec2 lift=.18*slope;
    vec2 center=floor(p+.5*lift)+.5;
    if(any(lessThan(center,patchRect.xy))||any(greaterThan(center,patchRect.zw))){
      vec2 low=p-center,top=low+lift;
      float h=clamp(-dot(low,lift)/max(.00001,dot(lift,lift)),0.,1.);
      float body=1.-smoothstep(.30-aa,.31+aa,length(low+h*lift));
      float lid=1.-smoothstep(.282-aa,.301+aa,length(top));
      color=mix(color,studColor(base,top,lid,aa,sun),body*detail);
    }
  #endif
  return color;
}
void main(){
  vec3 color=seabed(bed,max(.004,.4*length(fwidth(bed))));
  color*=mix(vec3(1.),vec3(.08,.143,.26),night);
  color*=mix(vec3(1.),vec3(.73,.69,.79),rain);
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
}
`

const surfaceVertex=/* glsl */`
#include <common>
#include <shadowmap_pars_vertex>
varying vec2 sea;
varying vec3 seaViewPosition;
#ifdef GLASS_PEG
  varying vec3 peg;
#endif
void main(){
  vec4 point=vec4(position,1.);
  #ifdef GLASS_PEG
    peg=position;
    point=instanceMatrix*point;
  #endif
  vec4 worldPosition=modelMatrix*point;
  vec3 transformedNormal=normalMatrix*normal;
  #include <shadowmap_vertex>
  sea=worldPosition.xz;
  vec4 viewPoint=viewMatrix*worldPosition;
  seaViewPosition=viewPoint.xyz;
  gl_Position=projectionMatrix*viewPoint;
}
`

const surfaceFragment=/* glsl */`
#include <common>
#include <packing>
${studLighting}
#include <shadowmap_pars_fragment>
${liveSunFilter}
${waterSurface}
varying vec2 sea;
varying vec3 seaViewPosition;
uniform float shadowRain;

#ifdef GLASS_PEG
float sunlight(){
  return 1.-liveSunCover(seaViewPosition,shadowRain)*sunStrength;
}
varying vec3 peg;
void main(){
  float r=length(peg.xz);
  float aa=min(.07,.48*fwidth(r));
  vec2 direction=peg.xz/max(.001,r);
  float lid=smoothstep(.14,.17,peg.y);
  vec3 sun=studSun();
  float facing=dot(direction,sun.xy);
  float sparkle=sun.z*smoothstep(.63,.99,abs(facing));
  float lip=1.-smoothstep(.012,.036+aa,abs(r-.266));
  float ring=1.-smoothstep(.004,.022+aa,abs(peg.y-.06));
  float gloss=lip*lid+ring*.69+(1.-lid)*sparkle*.57;
  vec3 glass=mix(vec3(.004,.076,.198),vec3(.29,.67,.83),lid);
  glass+=vec3(.73,.91,.96)*gloss*(.25+.87*sparkle);
  glass*=mix(vec3(1.),vec3(.08,.15,.26),night);
  glass*=(.30+.70*sunlight())*(1.-.29*rain);
  gl_FragColor=vec4(glass,min(.93,.46-.30*lid+.53*gloss));
  #include <colorspace_fragment>
}
#else
float distantSunCover(){
  #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
    if(!receiveShadow||directionalLightShadows[0].shadowIntensity<=0.)return 0.;
    vec3 p=vDirectionalShadowCoord[0].xyz;
    if(any(lessThanEqual(p,vec3(0.)))||any(greaterThanEqual(p,vec3(1.))))return 0.;
    vec2 size=vec2(textureSize(directionalShadowMap[0],0));
    vec2 grid=p.xy*size-.5;
    vec2 base=floor(grid),f=grid-base;
    vec2 lo=clamp(base,vec2(0.),size-1.),hi=clamp(base+1.,vec2(0.),size-1.);
    float bias=.000074*(345.-.5)*length(transpose(mat3(directionalShadowMatrix[0]))[2]);
    float a=sunCover(directionalShadowMap[0],ivec2(lo),p.z,bias);
    float b=sunCover(directionalShadowMap[0],ivec2(hi.x,lo.y),p.z,bias);
    float c=sunCover(directionalShadowMap[0],ivec2(lo.x,hi.y),p.z,bias);
    float d=sunCover(directionalShadowMap[0],ivec2(hi),p.z,bias);
    return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);
  #else
    return 0.;
  #endif
}
float sunlight(){
  float cover;
  if(distant){
    cover=distantSunCover();
  }else{
    cover=liveSunCover(seaViewPosition,shadowRain);
  }
  return 1.-cover*sunStrength;
}
void main(){
  vec2 p=sea;
  WaterSample surface=sampleWater(p);
  float t=surface.t,aa=surface.aa,wave=surface.wave;
  float d=coast(p);
  float deep=smoothstep(6.,65.,d+2.*wave+2.*sin(dot(p,vec2(.18,.14))));
  float shelf=exp(-.07*max(d,0.));

  // Stagger transparent 1 x 2 tiles. Each seam has a dark gap, a bright
  // moulded bevel and a second, offset line seen through the plastic.
  vec2 tile=vec2(p.x,(p.y+mod(floor(p.x),2.))*.5);
  float id=hash(floor(tile));
  vec2 local=(fract(tile)-.5)*vec2(1.,2.);
  vec2 edge=vec2(.5,1.)-abs(local);
  float seam=min(edge.x,edge.y);
  float crisp=1.-smoothstep(.065,.24,aa);
  float gap=(1.-smoothstep(.005,.024+aa,seam))*crisp;
  float bevel=0.,inner=0.;
  if(!distant){
    bevel=1.-smoothstep(.004,.025+aa,abs(seam-.044));
    vec3 sun=studSun();
    float glancing=sun.z*(edge.x<edge.y ? sign(local.x)*sun.x : sign(local.y)*sun.y);
    bevel*=crisp*(1.-.85*gap)*(.58+.35*glancing)*(.85+.28*wave);
    inner=crisp*(1.-smoothstep(.003,.021+aa,abs(seam-.108)));
  }else{
    gap*=.55;
  }
  float opal=smoothstep(.73,1.,id);
  vec3 tint=mix(vec3(.015,.242,.56),vec3(.006,.121,.397),deep);
  tint=mix(tint,vec3(.03,.563,.615),shelf*.75);
  tint*=.60+.67*id+.09*wave;
  tint+=vec3(.193,.216,.16)*opal;
  float alpha=.29+.18*opal+.29*deep+.07*rain;
  tint=mix(tint,vec3(.003,.032,.105),gap*.97);
  tint+=vec3(.47,.68,.73)*bevel+vec3(.043,.112,.13)*inner;
  alpha+=gap*.54+bevel*.24;
  tint*=mix(vec3(1.),vec3(.09,.138,.27),night);
  tint=mix(tint,tint*vec3(.66,.63,.79)+vec3(.017,.025,.035),rain);

  // Occlusion under the quay, hulls and piers. Keep the floor visible in shade.
  float shadow=max(1.-sunlight(),1.-smoothstep(.3,1.88,d));
  tint=mix(tint,vec3(.002,.015,.05)*(1.-.73*night),.94*shadow);
  reflectWater(tint,alpha,surface.glint,shadow);
  alpha=mix(alpha,.78,shadow);
  if(d<3.){
    float tide=.25*wave+.11*sin(1.8*(p.x+p.y)+t);
    float froth=1.-smoothstep(.07,.145+aa,abs(d-.49-tide));
    froth+=.73*(1.-smoothstep(.036,.097+aa,abs(d-1.66-1.65*tide)))*
        smoothstep(-.32,.58,sin(.64*dot(p,vec2(1.2,1.))+t*.88));
    tint+=mix(vec3(.66,.75,.65),vec3(.044,.154,.22),night)*froth;
    alpha+=.47*froth;
  }

  if(night>.001&&d<48.&&abs(p.x)<40.){
    float x=p.x+wave*1.2;
    float beacon=(x+26.)*.95,west=x+2.45,east=x-30.39;
    float beam=exp(-.4*beacon*beacon-.13*abs(p.y-34.))
        +exp(-.43*west*west-.133*abs(p.y-39.64))
        +exp(-.43*east*east-.133*abs(p.y-36.27));
    float ripples=.5+.5*sin(surface.uv.y*4.4+t*2.4+1.6*wave);
    float reflection=night*beam*(.093+.54*ripples*ripples+.84*surface.glint);
    tint+=vec3(1.,.43,.082)*reflection;
    alpha+=reflection*.74;
  }
  gl_FragColor=vec4(tint,min(alpha,.96));
  #include <colorspace_fragment>
}
#endif
`

export function harborSea(uniforms:Record<string,T.IUniform>,common:string){
  const root=new T.Group()
  const patchRect=new T.Vector4()
  const {distant}=waterUniforms
  const sheet=new T.PlaneGeometry(1,1).rotateX(-Math.PI*.5)
  const bedShader={
    uniforms:{...T.UniformsUtils.clone(T.UniformsLib.lights),...uniforms,distant,patchRect:{value:patchRect}},
    lights:true,
    vertexShader:bedVertex,fragmentShader:common+bedFragment
  }
  const bedMaterial=new T.ShaderMaterial(bedShader)
  const pegMaterial=new T.ShaderMaterial({...bedShader,defines:{SUBMERGED_PEG:1}})
  const bed=new T.Mesh(sheet,bedMaterial)
  bed.name='harbor-seabed'

  const shape=new T.LatheGeometry([
    new T.Vector2(.309,0),new T.Vector2(.302,.148),
    new T.Vector2(.273,.18),new T.Vector2(0,.18)
  ],14)
  const pegs=new T.InstancedMesh(shape,pegMaterial,cols*rows)
  pegs.name='harbor-submerged-studs'
  const matrix=new T.Matrix4()

  const surfaceShader={
    uniforms:{...T.UniformsUtils.clone(T.UniformsLib.lights),...uniforms,distant,shadowRain:liveSunRain},
    vertexShader:surfaceVertex,fragmentShader:common+surfaceFragment,
    lights:true,transparent:true,depthWrite:false
  }
  const water=new T.Mesh(sheet,new T.ShaderMaterial(surfaceShader))
  water.name='harbor-water'
  water.renderOrder=-2
  water.receiveShadow=true

  // One clear exposed stud among each cluster of smooth shallow-water tiles.
  const glass=new T.ShaderMaterial({...surfaceShader,defines:{GLASS_PEG:1}})
  const caps=new T.InstancedMesh(shape,glass,72*5)
  const positions=new Float32Array(caps.count*2)
  let seed=417
  function offset(){
    seed=(seed*16807)%2147483647
    return 1.5+Math.floor(seed/2147483647*4)
  }
  for(let i=0;i<caps.count;i++){
    positions[i*2]=6*(i%72-36)+offset()
    positions[i*2+1]=shore+6*Math.floor(i/72)+offset()
  }
  caps.name='harbor-glass-studs'
  caps.renderOrder=-1
  caps.receiveShadow=true
  for(const obj of [water,bed,pegs,caps]){
    obj.raycast=()=>{}
    // Bounds and compact instance lists below already cover the view.
    obj.frustumCulled=false
  }
  for(const mesh of [pegs,caps])mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  root.add(bed,pegs,water,caps)

  function commit(mesh:T.InstancedMesh,count:number){
    mesh.count=count
    mesh.visible=count>0
    if(count){
      mesh.instanceMatrix.addUpdateRange(0,count*16)
      mesh.instanceMatrix.needsUpdate=true
    }
  }

  // Project x,z to the orthographic camera's horizontal and vertical axes.
  // Snap the centre to a stud and pad for refraction, cap height and rounding.
  let a=1,b=0,c=0,d=1,u=0,v=0,x0=0,z0=0,quality=-1
  function inView(x:number,z:number){
    const dx=x-x0,dz=z-z0
    return Math.abs(a*dx+b*dz)<=u+1.6&&Math.abs(c*dx+d*dz)<=v+1.6
  }
  function update(cx:number,cz:number,span:number,scale?:number,camera?:T.OrthographicCamera){
    const m=camera?.matrixWorldInverse.elements
    const ra=m?.[0]??1,rb=m?.[8]??0,rc=m?.[1]??0,rd=m?.[9]??1
    const k=1/(ra*rd-rb*rc)
    // With only span available, bound all rotations at the harbour elevation.
    let halfW=span*.91+2,halfH=halfW
    if(camera&&m){
      halfW=(camera.right-camera.left)*.5/camera.zoom
      halfH=(camera.top-camera.bottom)*.5/camera.zoom
      const h=(camera.left+camera.right)*.5-m[12]-surfaceY*m[4]
      const j=(camera.top+camera.bottom)*.5-m[13]-surfaceY*m[5]
      cx=(rd*h-rb*j)*k
      cz=(ra*j-rc*h)*k
    }
    const x=Math.round(cx),z=Math.round(cz)
    const level=scale===undefined?(span<126?2:1):scale>=10?2:scale>=4?1:0
    if(x0===x&&z0===z&&quality===level&&u===halfW&&v===halfH&&
        a===ra&&b===rb&&c===rc&&d===rd)return
    x0=x;z0=z;quality=level;u=halfW;v=halfH
    a=ra;b=rb;c=rc;d=rd
    const halfZ=Math.ceil((Math.abs(c)*u+Math.abs(a)*v)*Math.abs(k)+1.6)
    root.visible=z0+halfZ>=shore
    distant.value=level<2
    if(!root.visible)return
    const halfX=Math.ceil((Math.abs(d)*u+Math.abs(b)*v)*Math.abs(k)+1.6)
    const front=z0+halfZ,back=Math.max(shore-1,z0-halfZ),mid=(front+back)/2
    water.position.set(x0,surfaceY,mid)
    bed.position.set(x0,surfaceY-depth,mid)
    water.scale.set(halfX*2,1,front-back)
    bed.scale.copy(water.scale)

    let count=0
    if(level===2){
      const width=Math.min(cols/2,halfX)
      const left=x0-width,right=x0+width
      const start=Math.max(shore,back),end=Math.min(shore+rows,front)
      patchRect.set(left,start,right,end)
      for(let p=start+.5;p<end;p++)for(let q=left+.5;q<right;q++){
        if(inView(q,p))pegs.setMatrixAt(count++,matrix.makeTranslation(q,surfaceY-depth,p))
      }
    }else patchRect.set(0,0,0,0)
    commit(pegs,count)
    count=0
    for(let i=0;i<positions.length;i+=2){
      const px=positions[i],pz=positions[i+1]
      if(inView(px,pz))caps.setMatrixAt(count++,matrix.makeTranslation(px,surfaceY,pz))
    }
    commit(caps,count)
  }
  update(0,0,100)
  function dispose(){
    root.removeFromParent()
    pegs.dispose()
    caps.dispose()
    glass.dispose()
    shape.dispose()
    sheet.dispose()
    water.material.dispose()
    bedMaterial.dispose()
    pegMaterial.dispose()
  }
  return {root,update,dispose}
}
