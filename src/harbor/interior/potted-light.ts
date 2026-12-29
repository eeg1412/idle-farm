import * as T from 'three'
import { localRadiance } from '../local-radiance'

// Furniture-local coordinates, before the placed model's turn and translation.
function underLeaf(x: number, y: number, z: number, drop: number, radius: number) {
  return {
    source: new T.Vector4(x, y, z, radius),
    axis: new T.Vector3(-x, -drop, -z).normalize(),
  }
}

// Centre the return under the rosette so the rear lip also catches it.
// The soil ends at y + 0.27 and the shelf is just beyond the light radius.
function succulent(x: number, y: number, z: number) {
  return {
    source: new T.Vector4(x, y + 0.32, z, 0.32),
    axis: new T.Vector3(0, -1, 0),
  }
}

const fittings = new Map([
  // Three low leaves around the trunk / petioles in furniture-part2.
  ['ldFiddleFig', [
    underLeaf(-0.42, 1.54, 0.24, 0.5, 0.92),
    underLeaf(0.42, 1.62, 0.24, 0.5, 0.92),
    underLeaf(0.04, 1.68, -0.40, 0.5, 0.92),
  ]],
  ['ldPeachTree', [
    underLeaf(-0.42, 1.54, 0.24, 0.5, 0.92),
    underLeaf(0.42, 1.62, 0.24, 0.5, 0.92),
    underLeaf(0.04, 1.68, -0.40, 0.5, 0.92),
  ]],
  ['ldMonsteraPot', [
    underLeaf(-0.42, 1.47, 0.30, 0.32, 0.79),
    underLeaf(0.44, 1.53, 0.26, 0.32, 0.79),
    underLeaf(-0.38, 1.65, -0.36, 0.32, 0.79),
  ]],
  // hcSucculentStand in furniture-part3, excluding the watering can.
  ['hcSucculentStand', [
    succulent(-0.50, 0.48, -0.30), succulent(0.04, 0.48, -0.28),
    succulent(0.52, 0.48, -0.30), succulent(-0.44, 0.48, 0.28),
    succulent(-0.48, 1.18, 0.02), succulent(0, 1.18, -0.06), succulent(0.48, 1.18, 0.04),
    succulent(-0.46, 1.80, 0), succulent(0, 1.80, 0), succulent(0.46, 1.80, 0),
  ]],
  // hcRabbitGarden in furniture-part3, its succulents without the carrots.
  ['hcRabbitGarden', [
    succulent(-0.50, 0.48, -0.34), succulent(0.02, 0.48, -0.36), succulent(-0.46, 1.18, -0.24),
    succulent(-0.46, 1.80, -0.40), succulent(0.02, 1.80, -0.40), succulent(0.48, 1.80, -0.40),
  ]],
])

export function pottedLight(base: T.MeshStandardMaterial) {
  const materials = new Map<string, T.MeshStandardMaterial>()
  const night = { value: 0 }

  function forId(id: string): T.MeshStandardMaterial {
    const lamps = fittings.get(id)
    if (!lamps) return base
    const existing = materials.get(id)
    if (existing) return existing

    const material = base.clone()
    const count = lamps.length
    material.customProgramCacheKey = () => `${base.customProgramCacheKey()}:potted:${count}`
    material.onBeforeCompile = (shader, renderer) => {
      base.onBeforeCompile(shader, renderer)
      shader.uniforms.uPotNight = night
      shader.uniforms.uPotPower = { value: id === 'hcSucculentStand' || id === 'hcRabbitGarden' ? 2.25 : 2.45 }
      shader.uniforms.uPotSource = { value: lamps.map(l => l.source) }
      shader.uniforms.uPotAxis = { value: lamps.map(l => l.axis) }
      const varyings = 'varying vec3 vPotPosition, vPotNormal;\n'
      // Reuse createInteriorBrickMaterial's instance transform. Undo the
      // normal matrix so both the incidence and beam stay in model space.
      shader.vertexShader = varyings + shader.vertexShader.replace(
        '#include <project_vertex>',
        `vPotPosition = intOccLocalPos.xyz;
        vPotNormal = normalize(transformedNormal * mat3(modelViewMatrix));
        #include <project_vertex>`,
      )
      shader.fragmentShader = varyings + /* glsl */ `
        ${localRadiance}
        uniform float uPotNight;
        uniform float uPotPower;
        uniform vec4 uPotSource[${count}];
        uniform vec3 uPotAxis[${count}];
      ` + shader.fragmentShader.replace(
        '#include <lights_fragment_end>',
        /* glsl */ `
        #if defined( RE_IndirectDiffuse )
          if (uPotNight > 0.0) {
            vec3 n = normalize(vPotNormal);
            // Use the courtyard's night paint response for the soft return
            // from the leaves. Keep the upper face of the canopy dark.
            vec3 basePaint = diffuseColor.rgb * 0.10;
            vec3 paint = mix(basePaint, sqrt(basePaint), 0.8);
            vec3 bounce = vec3(0.0);
            float light = 0.0;
            for (int i = 0; i < ${count}; ++i) {
              vec4 source = uPotSource[i];
              vec3 delta = source.xyz - vPotPosition;
              float d2 = dot(delta, delta);
              float radius2 = source.w * source.w;
              if (d2 >= radius2) continue;
              float below = smoothstep(-0.32 * source.w, 0.04 * source.w, delta.y);
              bounce += below * canopyBounce(paint, uPotPower, d2, radius2);
              vec3 L = delta * inversesqrt(max(d2, 0.000001));
              float beam = smoothstep(0.0, 1.0, dot(-L, uPotAxis[i]));
              light += below * beam * max(dot(n, L), 0.0) * lampFalloff(d2, radius2, 0.0);
            }
            irradiance += vec3(1.0, 0.61, 0.24) * (uPotNight * uPotPower * light);
            totalEmissiveRadiance += uPotNight * bounce;
          }
        #endif
        #include <lights_fragment_end>`,
      )
    }
    materials.set(id, material)
    return material
  }

  return {
    forId,
    all: () => Array.from(fittings.keys(), forId),
    setNight(n: number) { night.value = T.MathUtils.clamp(n, 0, 1) },
    dispose() {
      for (const material of materials.values()) material.dispose()
      materials.clear()
    },
  }
}
