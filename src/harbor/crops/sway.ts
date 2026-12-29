import * as T from 'three'

// How far a plant leans sideways per unit of height above its soil.
export const swayLean = .012

type Plot = { x: number, z: number }
/** Lean of the field on this plot, for a rig posed on the CPU. */
export const plotLean = (time: number, p: Plot) => swayLean * Math.sin(time*1.9 + p.x + .3*p.z)

// x is the wind's phase, shared by all plots, and y its strength. Wrap the
// phase in doubles: seconds since page load lose precision as a float.
const breeze = { value: new T.Vector2() }
export function blow(time: number, detail: boolean) {
  breeze.value.set(time*1.9 % (2*Math.PI), detail ? swayLean : 0)
}

// For one field: the world direction of its lean, the phase of its plot and
// the height of its soil. A zero direction leaves the instance as it is.
export function plotSway(root: T.Group, bed: T.Group, p: Plot, to: T.Vector4) {
  const e = root.matrixWorld.elements
  return to.set(e[0], e[2], p.x + .3*p.z, bed.position.y)
}

// Shear the instance matrix itself. Everything Three and the kit derive from
// it, positions, normals and shadow coordinates, then follows the lean just
// as it does when the shear is part of the uploaded matrix.
const header = `
attribute vec4 cropSway;
uniform vec2 cropBreeze;
mat4 swayedInstance;
mat4 leanInstance() {
  mat4 m = instanceMatrix;
  vec2 lean = cropBreeze.y * sin(cropBreeze.x + cropSway.z) * cropSway.xy;
  m[0].xz += lean * m[0].y;
  m[1].xz += lean * m[1].y;
  m[2].xz += lean * m[2].y;
  m[3].xz += lean * (m[3].y - cropSway.w);
  return m;
}
#define instanceMatrix swayedInstance
`

function sway(material: T.Material) {
  const baseKey = material.customProgramCacheKey()
  const previous = material.onBeforeCompile
  material.customProgramCacheKey = () => baseKey + '/crop-sway'
  material.onBeforeCompile = (shader, renderer) => {
    previous.call(material,shader,renderer)
    shader.uniforms.cropBreeze = breeze
    shader.vertexShader = header + shader.vertexShader.replace('void main() {',`void main() {
      swayedInstance = leanInstance();`)
  }
}

/** The mesh must already own its material. Its shadow leans as well. */
export function prepareSway(mesh: T.InstancedMesh) {
  sway(mesh.material as T.Material)
  if (!mesh.castShadow) return
  // Same as Three's own shadow material, which knows nothing of the lean.
  mesh.customDepthMaterial ??= new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking})
  sway(mesh.customDepthMaterial)
}
