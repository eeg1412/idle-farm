import {localOcclusion} from './local-light-pass'
import {visitCapacity} from './parking-visits'

// The miner and every visiting party may illuminate the cache simultaneously.
export const liveLights=1+visitCapacity

// Orthographic translation changes every point's screen position and depth
// by the same amount. Keep a small border so dragging is normally a UV shift.
// All buffers stay on the GPU. The depth channel lets moving parts go behind
// fences, glass frames, trees and individual studs without a second depth pass.
export const vertexShader=`
varying vec2 st;
void main(){
 st=uv;
 gl_Position=vec4(position.xy,0.,1.);
}`
export const composite=`
#include <packing>
varying vec2 st;
uniform sampler2D colorMap,shadeMap,combined;
uniform highp sampler2D depthMap;
uniform sampler2D lampMask;
uniform bool useLampMask;
uniform vec4 rect;
uniform mat4 toSun;
uniform float depthOffset,shadowDepthScale,shadowPlaneScale,sunRain;
uniform bool sunlit;
uniform vec3 cacheSpan;
uniform int liveLightCount;
uniform vec4 positionRadius[${liveLights}],colorDecay[${liveLights}];
${localOcclusion}
// The combined map already holds the nearest of the static and live
// occluders. One depth comparison covers both, even at their seam.
float sunCover(ivec2 texel,float z){
 if(z<=0.||z>=1.)return 0.;
 float d=unpackRGBAToDepth(texelFetch(combined,texel,0));
 return step(d+.000074*shadowDepthScale,z);
}
// t is the offset from the nearest texel centre. Move equal weight to
// both neighbours, reaching a quadratic B-spline at full rain. The weights
// sum to one and the outer tap vanishes as the nearest centre changes.
vec3 rainWeights(float t){
 float edge=.5-abs(t);
 float spread=.5*sunRain*edge*edge;
 return vec3(max(-t,0.)+spread,1.-abs(t)-2.*spread,max(t,0.)+spread);
}
float rainRow(vec3 x,float y,vec3 z,vec3 weights){
 return dot(weights,vec3(sunCover(ivec2(x.x,y),z.x),
                         sunCover(ivec2(x.y,y),z.y),
                         sunCover(ivec2(x.z,y),z.z)));
}
float receiverShadow(vec3 p,vec3 plane,vec3 dx,vec3 dy){
 vec2 size=vec2(textureSize(combined,0));
 vec2 grid=p.xy*size-.5;
 // Avoid extrapolating across a silhouette or an almost edge-on plane.
 // Both limits are slopes in world units (depth per lateral distance).
 if(abs(dx.z)>4.*abs(dx.x)||abs(dy.z)>4.*abs(dy.y)||
    length(plane.xy)>=4.*shadowPlaneScale*abs(plane.z)){
  return sunCover(ivec2(clamp(floor(grid+.5),vec2(0.),size-1.)),p.z);
 }
 // Nearest-filtered RGBA depths belong to texel centres, not to p.
 // Intersect each light ray with the local receiver before comparing
 // depth, then interpolate coverage rather than packed depths.
 vec2 slope=-plane.xy/(plane.z*size);
 if(sunRain>0.){
  vec2 centre=floor(grid+.5),offset=grid-centre;
  vec3 wx=rainWeights(offset.x),wy=rainWeights(offset.y);
  vec3 taps=vec3(-1.,0.,1.);
  vec3 x=clamp(centre.x+taps,0.,size.x-1.);
  vec3 y=clamp(centre.y+taps,0.,size.y-1.);
  // Use the clamped centres for both depth and lookup at map edges.
  vec3 z=p.z+slope.x*(x-grid.x);
  vec3 dz=slope.y*(y-grid.y);
  return dot(wy,vec3(rainRow(x,y.x,z+dz.x,wx),
                     rainRow(x,y.y,z+dz.y,wx),
                     rainRow(x,y.z,z+dz.z,wx)));
 }
 vec2 base=floor(grid),f=grid-base;
 vec2 lo=max(base,vec2(0.)),hi=min(base+1.,size-1.);
 float z=p.z+dot(slope,lo-grid);
 vec2 dz=slope*(hi-lo);
 float a=sunCover(ivec2(lo),z);
 float b=sunCover(ivec2(hi.x,lo.y),z+dz.x);
 float c=sunCover(ivec2(lo.x,hi.y),z+dz.y);
 float d=sunCover(ivec2(hi),z+dz.x+dz.y);
 return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);
}
void main(){
 vec2 uv=rect.xy+st*rect.zw;
 float depth=texture2D(depthMap,uv).r;
 vec3 rgb=texture2D(colorMap,uv).rgb;
 gl_FragDepth=depth>=1.?1.:clamp(depth+depthOffset,0.,1.);
 if(sunlit){
  // Evaluate derivatives before any per-pixel sky or frustum rejection.
  vec3 surface=vec3(uv,depth);
  vec3 p=(toSun*vec4(surface*2.-1.,1.)).xyz;
  vec3 plane=cross(dFdx(p),dFdy(p));
  vec3 dx=dFdx(surface)*cacheSpan,dy=dFdy(surface)*cacheSpan;
  if(depth<1.&&all(greaterThan(p,vec3(0.)))&&all(lessThan(p,vec3(1.)))){
   float cover=receiverShadow(p,plane,dx,dy);
   if(cover>0.)rgb=mix(rgb,textureLod(shadeMap,uv,0.).rgb,cover);
  }
 }
 // As for the miner's lantern, both positions use the padded cache,
 // before the live view's depth shift. Use the original surface colour
 // for every light so overlapping flashes add independently.
 vec3 base=rgb;
 for(int i=0;i<liveLightCount;i++){
  vec4 source=positionRadius[i];
  vec3 toLight=(source.xyz-vec3(uv,depth))*cacheSpan;
  vec3 dx=dFdx(toLight),dy=dFdy(toLight);
  float d=length(toLight);
  if(depth<1.&&d<source.w){
   vec3 normal=normalize(cross(dx,dy));
   float cosine=max(dot(normal,toLight),0.)/max(d,.0001);
   if(cosine<=0.)continue;
   float visibility=lampVisibility(depthMap,vec3(uv,depth),source.xyz,cacheSpan,rect,source.w);
   float cutoff=1.-pow(d/source.w,4.);
   float attenuation=cutoff*cutoff/max(pow(d,colorDecay[i].w),.01);
   vec3 paint=mix(base,sqrt(base),.55);
   rgb+=paint*colorDecay[i].rgb*(visibility*cosine*attenuation/3.14159265);
  }
 }
 gl_FragColor=vec4(rgb,1.);
 #include <colorspace_fragment>
 if(useLampMask){
  vec3 gain=texture2D(lampMask,st).rgb;
  gl_FragColor.rgb+=gain*(1.-gl_FragColor.rgb);
 }
}`

// Copy a shadow texel to the identical pixel of the live sun map.
// gl_FragDepth merges it with moving models using the depth test.
export const seedShadow=`
#include <packing>
uniform sampler2D sunMap;
void main(){
 vec4 packedZ=texelFetch(sunMap,ivec2(gl_FragCoord.xy),0);
 gl_FragDepth=unpackRGBAToDepth(packedZ);
 gl_FragColor=packedZ;
}`
