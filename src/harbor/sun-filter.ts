// The backdrop reconstructs a point from depth. A live receiver has the
// projected point from Three. Both filter the same nearest-occluder map.
export const sunFilter = /* glsl */`
float sunCover(sampler2D depths,ivec2 texel,float z,float bias){
 if(z<=0.||z>=1.)return 0.;
 return step(unpackRGBAToDepth(texelFetch(depths,texel,0))+bias,z);
}
// At full rain the weights form a quadratic B-spline. Their sum stays
// one and the outer tap vanishes as the nearest centre changes.
vec3 rainWeights(float t,float wet){
 float edge=.5-abs(t);
 float spread=.5*wet*edge*edge;
 return vec3(max(-t,0.)+spread,1.-abs(t)-2.*spread,max(t,0.)+spread);
}
float rainRow(sampler2D depths,vec3 x,float y,vec3 z,vec3 weights,float bias){
 return dot(weights,vec3(sunCover(depths,ivec2(x.x,y),z.x,bias),
                         sunCover(depths,ivec2(x.y,y),z.y,bias),
                         sunCover(depths,ivec2(x.z,y),z.z,bias)));
}
float receiverShadow(sampler2D depths,vec3 p,vec3 viewPoint,float wet,float depthScale,float planeScale,bool sky){
 // Evaluate derivatives before rejecting individual sky or frustum pixels.
 vec3 plane=cross(dFdx(p),dFdy(p));
 vec3 dx=dFdx(viewPoint),dy=dFdy(viewPoint);
 if(sky||any(lessThanEqual(p,vec3(0.)))||any(greaterThanEqual(p,vec3(1.))))return 0.;
 vec2 size=vec2(textureSize(depths,0));
 vec2 grid=p.xy*size-.5;
 float bias=.000074*depthScale;
 // Slopes in world units. Avoid extrapolating across a silhouette or
 // an almost edge-on plane.
 if(abs(dx.z)>4.*abs(dx.x)||abs(dy.z)>4.*abs(dy.y)||
    length(plane.xy)>=4.*planeScale*abs(plane.z)){
  return sunCover(depths,ivec2(clamp(floor(grid+.5),vec2(0.),size-1.)),p.z,bias);
 }
 // Intersect each light ray with the receiver plane at its texel centre,
 // then interpolate coverage, never the packed depths.
 vec2 slope=-plane.xy/(plane.z*size);
 if(wet>0.){
  vec2 centre=floor(grid+.5),offset=grid-centre;
  vec3 wx=rainWeights(offset.x,wet),wy=rainWeights(offset.y,wet);
  vec3 taps=vec3(-1.,0.,1.);
  vec3 x=clamp(centre.x+taps,0.,size.x-1.);
  vec3 y=clamp(centre.y+taps,0.,size.y-1.);
  vec3 z=p.z+slope.x*(x-grid.x);
  vec3 dz=slope.y*(y-grid.y);
  return dot(wy,vec3(rainRow(depths,x,y.x,z+dz.x,wx,bias),
                     rainRow(depths,x,y.y,z+dz.y,wx,bias),
                     rainRow(depths,x,y.z,z+dz.z,wx,bias)));
 }
 vec2 base=floor(grid),f=grid-base;
 vec2 lo=max(base,vec2(0.)),hi=min(base+1.,size-1.);
 float z=p.z+dot(slope,lo-grid);
 vec2 dz=slope*(hi-lo);
 float a=sunCover(depths,ivec2(lo),z,bias);
 float b=sunCover(depths,ivec2(hi.x,lo.y),z+dz.x,bias);
 float c=sunCover(depths,ivec2(lo.x,hi.y),z+dz.y,bias);
 float d=sunCover(depths,ivec2(hi),z+dz.x+dz.y,bias);
 return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);
}
`

// The shadow matrix maps world space to the unit texture cube. Its rows
// supply inverse depth range and inverse width for this particular map,
// including the cameras fitted to individual line cards.
export const liveSunFilter = /* glsl */`
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
 uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
 ${sunFilter}
#endif
float liveSunCover(vec3 viewPoint,float wet){
 #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
  if(!receiveShadow||directionalLightShadows[0].shadowIntensity<=0.)return 0.;
  mat3 axes=transpose(mat3(directionalShadowMatrix[0]));
  float invDepth=length(axes[2]);
  vec3 p=vDirectionalShadowCoord[0].xyz;
  return receiverShadow(directionalShadowMap[0],p,viewPoint,wet,
                        (345.-.5)*invDepth,invDepth/length(axes[0]),false);
 #else
  return 0.;
 #endif
}
`
