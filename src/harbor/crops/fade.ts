import * as T from 'three'

function cropShader(material:T.Material,shadow:boolean,reverse=false,preview?:T.Material){
 const previous=material.onBeforeCompile
 const baseKey=material.customProgramCacheKey()
 const key=shadow?reverse?'crop-fade-depth-out':'crop-fade-depth':baseKey+'/crop-fade'
 material.customProgramCacheKey=()=>preview?key+'/preview':key
 material.onBeforeCompile=(shader,renderer)=>{
  previous.call(material,shader,renderer)
  // A single preview uses the surface's native opacity. Three's packed
  // depth shader does not read it, so bind the same value there directly.
  if(preview)shader.uniforms.vCropOpacity={get value(){return preview.opacity}}
  else shader.vertexShader='attribute float cropOpacity;\nvarying float vCropOpacity;\n'+
    shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvCropOpacity = cropOpacity;')
  // Shadow maps only store depth. A stable threshold per shadow texel
  // fades the coverage under PCF. Complementary masks keep shadows solid
  // wherever the incoming and outgoing silhouettes overlap.
  const coverage=shadow?`
   float threshold = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
   if (${reverse?'1.0 - vCropOpacity > threshold':'vCropOpacity <= threshold'}) discard;
  `:'diffuseColor.a *= vCropOpacity;'
  shader.fragmentShader=(preview?'uniform':'varying')+' float vCropOpacity;\n'+
   shader.fragmentShader.replace('#include <alphatest_fragment>',coverage+'\n#include <alphatest_fragment>')
 }
}

// Kit's plastic and stud materials are shared by every model in town.
// Each transition batch or placement preview owns its surface and depth.
function prepareFade(mesh:T.InstancedMesh,solid:boolean,incoming:boolean,preview:boolean){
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
 if(!preview)cropShader(material,false)
 mesh.material=material
 if(mesh.castShadow){
  const depth=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking})
  cropShader(depth,true,!solid&&!incoming,preview?material:undefined)
  mesh.customDepthMaterial=depth
 }
 return material
}

export function prepareInstanceFade(mesh:T.InstancedMesh,solid=false,incoming=false){
 prepareFade(mesh,solid,incoming,false)
}

export function preparePreviewFade(mesh:T.InstancedMesh,solid:boolean,incoming=false){
 const material=prepareFade(mesh,solid,incoming,true)
 mesh.addEventListener('dispose',()=>{
  material.dispose()
  mesh.customDepthMaterial?.dispose()
 })
 return material
}
