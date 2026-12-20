import * as T from 'three'

function cropShader(material:T.Material,shadow:boolean,reverse=false){
 const previous=material.onBeforeCompile
 const baseKey=material.customProgramCacheKey()
 material.customProgramCacheKey=()=>shadow?reverse?'crop-fade-depth-out':'crop-fade-depth':baseKey+'/crop-fade'
 material.onBeforeCompile=(shader,renderer)=>{
  previous.call(material,shader,renderer)
  shader.vertexShader='attribute float cropOpacity;\nvarying float vCropOpacity;\n'+
   shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvCropOpacity = cropOpacity;')
  // Shadow maps only store depth. A stable threshold per shadow texel
  // fades the coverage under PCF. Complementary masks keep shadows solid
  // wherever the incoming and outgoing silhouettes overlap.
  const coverage=shadow?`
   float threshold = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
   if (${reverse?'1.0 - vCropOpacity > threshold':'vCropOpacity <= threshold'}) discard;
  `:'diffuseColor.a *= vCropOpacity;'
  shader.fragmentShader='varying float vCropOpacity;\n'+
   shader.fragmentShader.replace('#include <alphatest_fragment>',coverage+'\n#include <alphatest_fragment>')
 }
}

// Kit's plastic and stud materials are shared by every model in town.
// Only the transition batch owns the clones and their shader hooks.
export function prepareInstanceFade(mesh:T.InstancedMesh,solid=false,incoming=false){
 const original=mesh.material as T.Material
 const material=original.clone()
 // Keep the same daylight response on both sides of a cross-fade.
 material.onBeforeCompile=original.onBeforeCompile
 material.transparent=true
 // The front wall of a cart has to occlude the ore sprite in its bed.
 // Draw the old layer without blocking new shoots behind it. New leaves
 // need the same depth ordering as the opaque pose they will become.
 material.depthWrite=solid||incoming
 if(incoming)material.alphaTest=.001
 if(solid)mesh.renderOrder=-1
 cropShader(material,false)
 mesh.material=material
 if(mesh.castShadow){
  const depth=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking})
  cropShader(depth,true,!solid&&!incoming)
  mesh.customDepthMaterial=depth
 }
}
