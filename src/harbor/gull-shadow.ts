import * as T from 'three'

// Only the shadow pass uses the second pose. The visible instance matrices
// and Kit's shared box geometry stay independent of the shadow animation.
export function gullShadow(mesh:T.InstancedMesh,seaY:number){
  const geometry=mesh.geometry.clone()
  mesh.geometry=geometry
  mesh.addEventListener('dispose',()=>geometry.dispose())
  const matrices=new T.InstancedBufferAttribute(new Float32Array(mesh.count*16),16)
  matrices.setUsage(T.DynamicDrawUsage)
  geometry.setAttribute('gullPose',matrices)

  // Chain the depth material created by preparePreviewFade, including its
  // coverage mask. The flock's instance matrices already use world space.
  const depth=mesh.customDepthMaterial!
  const previous=depth.onBeforeCompile,key=depth.customProgramCacheKey()
  const shift=new T.Vector2(),sun=new T.Vector3()
  depth.customProgramCacheKey=()=>key+'/gull-pose'
  depth.onBeforeCompile=(shader,renderer)=>{
    previous.call(depth,shader,renderer)
    shader.uniforms.gullShift={value:shift}
    shader.uniforms.gullSeaY={value:seaY}
    shader.vertexShader='attribute mat4 gullPose;\nuniform vec2 gullShift;\nuniform float gullSeaY;\n'+
      shader.vertexShader.replace('#include <project_vertex>',`
        vec4 mvPosition = gullPose * vec4(transformed, 1.0);
        mvPosition.xz += gullShift * (mvPosition.y - gullSeaY);
        mvPosition = modelViewMatrix * mvPosition;
        gl_Position = projectionMatrix * mvPosition;
      `)
  }

  function update(direction?:T.Vector3,liveSun?:readonly number[]){
    if(!direction || !(direction.y>0) || !Number.isFinite(direction.lengthSq()))return undefined
    sun.copy(direction)
    if(liveSun && liveSun[1]>0 && Number.isFinite(liveSun[0]+liveSun[1]+liveSun[2])){
      sun.set(liveSun[0],liveSun[1],liveSun[2])
    }
    // The shadow map keeps its committed light. Offset each vertex so the
    // ray lands at the live sun's intersection with the sea between commits.
    shift.set(direction.x/direction.y-sun.x/sun.y,direction.z/direction.y-sun.z/sun.y)
    return sun.normalize()
  }
  return {matrices,update}
}
