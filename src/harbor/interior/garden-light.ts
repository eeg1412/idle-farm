import * as T from 'three'
import { Kit } from '../bricks'
import { lawnPower } from '../line-light'
import { localRadiance } from '../local-radiance'
import { treeLights } from '../tree-lights'

type Socket = { position: T.Vector3; radius: number; axis: T.Vector3; power: number; denseLeaves?: boolean }

// One record per brick, two texels per socket. The three nearest cones cover
// a full tree fork. A shared geometry attribute would be lost on LOD changes.
const sockets = 3
const stride = 2 * sockets
const width = 512

export class GardenKit extends Kit {
  readonly masonry = new Kit()
  private readonly lamps: Socket[] = []

  tree(kind: string, placement: T.Matrix4) {
    treeLights(kind, (x, y, z, radius, power, dx, dy, dz) => {
      const position = new T.Vector3(x, y, z).applyMatrix4(placement)
      const axis = new T.Vector3(dx, dy, dz).transformDirection(placement)
      // Negative power tags tree sockets for scattered light inside the crown.
      this.lamps.push({ position, radius, axis, power: -power })
    })
  }

  underLeaves(x: number, y: number, z: number, radius: number, power: number, dx: number, dz: number,
    denseLeaves = false) {
    const position = new T.Vector3(x, y, z)
    const axis = new T.Vector3(dx, -radius * .45, dz).normalize()
    this.lamps.push({ position, radius, axis, power, denseLeaves })
  }

  buildGarden() {
    // Keep Kit.build's shape and instance order. Append the unlit fence and
    // fountains after the plant records so both still use a single draw per shape.
    const counts = Array.from(this.parts.values(), parts => parts.length)
    const total = counts.reduce((sum, count) => sum + count, 0)
    const height = Math.ceil(total * stride / width)
    const data = new Float32Array(width * height * 4)
    const center = new T.Vector3()
    const nearest: Socket[] = []
    let offset = 0
    for (const parts of this.parts.values()) {
      for (const { matrix } of parts) {
        center.setFromMatrixPosition(matrix)
        const reach = matrix.getMaxScaleOnAxis() * Math.sqrt(.75)
        nearest.length = 0
        for (const lamp of this.lamps) {
          if (center.distanceToSquared(lamp.position) < (reach + lamp.radius) ** 2) nearest.push(lamp)
        }
        if (nearest.length > sockets) {
          nearest.sort((a, b) => center.distanceToSquared(a.position) / a.radius ** 2 -
            center.distanceToSquared(b.position) / b.radius ** 2)
        }
        for (let i = 0; i < Math.min(nearest.length, sockets); i++) {
          const { position, radius, axis, power, denseLeaves } = nearest[i]
          const start = offset + i * 8
          position.toArray(data, start)
          // The sign distinguishes dense shrubs from the open flower beds.
          data[start + 3] = (denseLeaves ? -1 : 1) * radius * radius
          axis.toArray(data, start + 4)
          data[start + 7] = power
        }
        offset += stride * 4
      }
    }
    for (const [shape, parts] of this.masonry.parts) {
      const batch = this.parts.get(shape)
      if (batch) batch.push(...parts)
      else this.parts.set(shape, parts)
    }

    const group = this.build(true)
    const table = new T.DataTexture(data, width, height, T.RGBAFormat, T.FloatType)
    table.needsUpdate = true
    const night = { value: 0 }
    const materials: T.Material[] = []
    function attach() {
      let first = 0
      group.children.forEach((mesh, i) => {
        const count = counts[i]
        if (!count || !(mesh instanceof T.InstancedMesh)) return
        const base = mesh.material as T.MeshStandardMaterial
        const material = base.clone()
        const range = { value: new T.Vector2(first, count) }
        first += count
        material.customProgramCacheKey = () => base.customProgramCacheKey() + ':garden-v2'
        material.onBeforeCompile = (shader, renderer) => {
          base.onBeforeCompile(shader, renderer)
          shader.uniforms.gardenTable = { value: table }
          shader.uniforms.gardenRange = range
          shader.uniforms.gardenNight = night
          shader.vertexShader = vertex + shader.vertexShader.replace('#include <begin_vertex>', `
            #include <begin_vertex>
            readGardenLights();
          `)
          shader.fragmentShader = fragment + shader.fragmentShader.replace('#include <emissivemap_fragment>', `
            #include <emissivemap_fragment>
            if (gardenNight > 0.) totalEmissiveRadiance += gardenLight(normal, -vViewPosition, diffuseColor.rgb);
          `)
        }
        materials.push(material)
        mesh.material = material
      })
    }
    function setGardenNight(n: number) { night.value = lawnPower(n) }
    function dispose() {
      for (const material of materials) material.dispose()
      table.dispose()
    }
    return { group, attach, setGardenNight, dispose }
  }
}

// D3D11 pixel shaders cannot dynamically index an input array. Emit one
// named source/beam pair per socket on both sides of the shader interface.
const lanes = Array.from({ length: sockets }, (_, i) => i)
function gardenVaryings(direction: 'in' | 'out') {
  return lanes.map(i => `flat ${direction} vec4 gardenSource${i}, gardenBeam${i};`).join('\n')
}

const vertex = /* glsl */ `
uniform highp sampler2D gardenTable;
uniform vec2 gardenRange;
uniform float gardenNight;
${gardenVaryings('out')}
vec4 gardenTexel(int index) {
  return texelFetch(gardenTable, ivec2(index % ${width}, index / ${width}), 0);
}
void readGardenLights() {
  int start = (int(gardenRange.x) + gl_InstanceID) * ${stride};
  bool lit = gardenNight > 0. && gl_InstanceID < int(gardenRange.y);
  ${lanes.map(i => `
    gardenSource${i} = lit ? gardenTexel(start + ${2 * i}) : vec4(0.);
    gardenBeam${i} = lit ? gardenTexel(start + ${2 * i + 1}) : vec4(0.);
  `).join('')}
}
`

const fragment = /* glsl */ `
uniform float gardenNight;
${gardenVaryings('in')}
${localRadiance}
void addGardenLight(vec4 source, vec4 beam, vec3 n, vec3 surface, vec3 paint, inout vec3 energy) {
  bool shrub = source.w < 0.;
  source.w = abs(source.w);
  vec3 delta = (viewMatrix * vec4(source.xyz, 1.)).xyz - surface;
  float d2 = dot(delta, delta);
  if (d2 >= source.w) return;
  float power = 4. * abs(beam.w);
  if (beam.w < 0.) energy += canopyBounce(paint, power, d2, source.w);
  else if (shrub) energy += .65 * canopyBounce(paint, power, d2, source.w);
  if (d2 < .000001) return;
  vec3 L = delta * inversesqrt(d2);
  float angular = smoothstep(0., 1., dot(mat3(viewMatrix) * beam.xyz, -L));
  energy += lampRadiance(n, L, paint, vec3(1., .61, .24), power,
    max(0., dot(n, L)), angular, lampFalloff(d2, source.w, 0.));
}
vec3 gardenLight(vec3 n, vec3 surface, vec3 albedo) {
  vec3 energy = vec3(0.);
  // Use the unlit ABS paint here. The map pass samples an already darkened
  // night image, so scale down the diffuse input before its paint response.
  vec3 base = albedo * .10;
  vec3 paint = mix(base, sqrt(base), .8);
  ${lanes.map(i => `
    if (gardenSource${i}.w == 0.) return energy * gardenNight;
    addGardenLight(gardenSource${i}, gardenBeam${i}, n, surface, paint, energy);
  `).join('')}
  return energy * gardenNight;
}
`
