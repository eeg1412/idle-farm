import * as T from 'three'
import {haloDepth} from './lamp-halo'
import {markDepth,markDot,markGap,markStem,type roofSignal} from './roof-signal'

// The middle strip follows the upright faces. The two outer strips stop
// changing depth at the ends instead of extending the tilt into the town.
const quad=new T.PlaneGeometry(2,2,1,3)
const vertexShader=`
  uniform vec4 backRect;
  varying vec2 offset, depthUV;
  varying vec3 roofNormal;
  varying float height;
  varying vec2 extent;
  varying float depthRange, depthShift, exposed, power;
  void main(){
    vec4 center=modelViewMatrix*instanceMatrix[3];
    power=instanceMatrix[0].x;
    height=instanceMatrix[0].y;
    roofNormal=mat3(viewMatrix)*instanceMatrix[1].xyz;
    exposed=${(markStem+markGap+markDot).toFixed(4)}*power;
    // Project the common cross section and its nearest edge. A single
    // centre depth would cover the lower block but sit behind the stem.
    vec2 halfSize=.5*vec2(${markDot.toFixed(4)},${markDepth.toFixed(4)});
    extent=abs(viewMatrix[0].xy)*halfSize.x+abs(viewMatrix[2].xy)*halfSize.y;
    float front=dot(abs(vec2(viewMatrix[0].z,viewMatrix[2].z)),halfSize);
    float endY=sign(position.y)*.5*exposed;
    offset=position.xy*2.8;
    if(abs(position.y)<.5) offset.y=endY*viewMatrix[1].y-extent.y;
    depthShift=endY*viewMatrix[1].z+front+.002;
    center.xy+=offset;
    center.z+=depthShift;
    gl_Position=projectionMatrix*center;
    depthUV=backRect.xy+(.5*gl_Position.xy+.5)*backRect.zw;
    depthRange=-2./projectionMatrix[2].z;
  }
`
const fragmentShader=`
  uniform bool cached;
  uniform highp sampler2D backDepth;
  uniform float backShift, night;
  varying vec2 offset, depthUV;
  varying vec3 roofNormal;
  varying float height;
  varying vec2 extent;
  varying float depthRange, depthShift, exposed, power;
  void main(){
    float r2=dot(offset,offset);
    float edge=1.-smoothstep(4.,7.84,r2);

    // Both faces get the same low red contribution. Only the distance
    // outside their projected edges controls the two falloffs.
    const float stemEnd=${markStem.toFixed(4)};
    const float squareStart=stemEnd+${markGap.toFixed(4)};
    float lift=viewMatrix[1].y;
    float fromTop=.5*exposed*lift-offset.y;
    float stem=clamp(fromTop,0.,min(exposed,stemEnd)*lift);
    float square=clamp(fromTop,squareStart*lift,max(exposed,squareStart)*lift);
    float dy=abs(fromTop-stem);
    float emerging=smoothstep(squareStart,squareStart+.12,exposed);
    dy=mix(dy,min(dy,abs(fromTop-square)),emerging);
    vec2 outside=max(vec2(abs(offset.x),dy)-extent,vec2(0.));
    float distance2=dot(outside,outside);
    float core=.43*exp(-5.5*distance2);
    float veil=.08*exp(-1.22*distance2);
    // Darken only the projected opening, leaving both edges equally lit.
    float middle=fromTop-.5*(stemEnd+squareStart)*lift;
    float halfGap=max(.001,.5*(squareStart-stemEnd)*lift-extent.y);
    float separation=1.-.9*(1.-smoothstep(0.,halfGap,abs(middle)))*exp(-2.*outside.x*outside.x);

    // Orthographic view: offset and depth gap are the three components
    // of the light-to-surface vector in world units. The sawtooth roof
    // has its own pitch. Distant scenery gets no reflection.
    float along=dot(offset,roofNormal.xy);
    float gap;
    if(cached){
      // Return to the original light centre for the roof reflection.
      gap=(texture2D(backDepth,depthUV).r+backShift-gl_FragCoord.z)*depthRange-depthShift;
    }else{
      // Direct mode has no sampled depth. Intersect the view ray with
      // the local roof plane at the moving mark's current height.
      gap=(height+along)/max(.01,roofNormal.z);
    }
    float d2=r2+gap*gap;
    float incidence=clamp((gap*roofNormal.z-along)*inversesqrt(max(.01,d2)),0.,1.);
    float bounce=incidence*(1.-smoothstep(4.,9.,d2))/(1.+.45*d2);
    bounce*=smoothstep(0.,.12,distance2);
    vec3 red=vec3(.82,.086,.045)*core + vec3(.74,.035,.048)*(veil+.5*bounce);
    // Soften the intersection with the roof before the depth test cuts
    // off the quad. In direct mode only the estimated bounce uses the seat.
    float air=cached?smoothstep(0.,.30,gap+depthShift):1.;
    gl_FragColor=vec4(red,power*edge*separation*air*mix(.44,.6,night));
  }
`

export function roofGlow(capacity:number){
  const night={value:0}
  const material=new T.ShaderMaterial({
    uniforms:{...haloDepth,night},vertexShader,fragmentShader,
    transparent:true,depthTest:true,depthWrite:false,blending:T.AdditiveBlending
  })
  const root=new T.InstancedMesh(quad,material,capacity)
  root.instanceMatrix.setUsage(T.DynamicDrawUsage)
  root.frustumCulled=false
  root.raycast=()=>{}
  root.visible=false
  const matrix=new T.Matrix4()
  function begin(){root.count=0}
  function add(x:number,z:number,{glow,normal,origin,strength}:ReturnType<typeof roofSignal>){
    if(strength<=0)return
    // A billboard only uses translation. Pack the intensity, signed
    // height and roof normal into the first two unused columns.
    const height=normal.dot(glow)-normal.dot(origin)
    matrix.set(strength,normal.x,0,x+glow.x,
               height,normal.y,0,glow.y,
               0,normal.z,1,z+glow.z,
               0,0,0,1)
    root.setMatrixAt(root.count++,matrix)
  }
  function finish(level:number){
    night.value=level
    root.visible=root.count>0
    if(root.visible)root.instanceMatrix.needsUpdate=true
  }
  return {root,begin,add,finish}
}
