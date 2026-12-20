import {sunFilter} from './sun-filter'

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
uniform vec4 rect;
uniform mat4 toSun;
uniform float depthOffset,shadowDepthScale,shadowPlaneScale,sunRain;
uniform bool sunlit;
uniform vec3 cacheSpan;
${sunFilter}
void main(){
 vec2 uv=rect.xy+st*rect.zw;
 float depth=texture2D(depthMap,uv).r;
 vec3 rgb=texture2D(colorMap,uv).rgb;
 gl_FragDepth=depth>=1.?1.:clamp(depth+depthOffset,0.,1.);
 if(sunlit){
  vec3 surface=vec3(uv,depth);
  vec3 p=(toSun*vec4(surface*2.-1.,1.)).xyz;
  float cover=receiverShadow(combined,p,surface*cacheSpan,sunRain,shadowDepthScale,shadowPlaneScale,depth>=1.);
  if(cover>0.)rgb=mix(rgb,textureLod(shadeMap,uv,0.).rgb,cover);
 }
 gl_FragColor=vec4(rgb,1.);
 #include <colorspace_fragment>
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
