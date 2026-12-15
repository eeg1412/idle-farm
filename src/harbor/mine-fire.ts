import * as T from 'three'
import type { Line } from './line-parts'

// The mine mouth masks a warm glow, its reflection across the sleepers and
// four embers. All mines share one additive draw, independent of daylight.
const quad = new T.PlaneGeometry(2, 2)
const fire = new T.ShaderMaterial({
  transparent: true, depthWrite: false, blending: T.AdditiveBlending,
  side: T.DoubleSide,
  vertexShader: `
    varying vec2 p;
    varying float kind;
    varying float power;
    void main() {
      // Animated batches copy the world transform every frame. Recover the
      // envelope and four-second loop from it, leaving instance colours fixed.
      mat4 cave = modelMatrix * instanceMatrix;
      float unit = length(cave[0].xyz);
      float height = length(cave[1].xyz) / unit;
      float depth = length(cave[2].xyz) / unit;
      cave[1].xyz /= height;
      cave[2].xyz /= depth;
      float cycle = depth - 1.;
      float angle = 6.2831853 * cycle;
      float flicker = .85 + .12 * sin(17. * angle) + .09 * sin(29. * angle + .5);
      power = (height - 1.) * flicker;
      p = position.xy;
      kind = instanceColor.r;
      vec3 point;
      if (kind < .5) {
        point = vec3(1.55 * p.x + .09 * sin(7. * angle),
                     1.51 + (.89 + .45 * flicker) * p.y, -1.06);
      } else if (kind < 1.5) {
        point = vec3(1.63 * p.x, .625, -.25 - 1.87 * p.y);
        power *= .54;
      } else {
        float rise = fract((kind + 1.) * cycle + kind * .382);
        float x = (kind - 3.5) * .46 + .15 * sin(6. * rise + kind);
        point = vec3(x + .067 * p.x, 1.18 + 1.91 * rise + .13 * p.y, -.72);
        power *= 1.55 * sin(3.1415927 * rise);
      }
      gl_Position = projectionMatrix * viewMatrix * cave * vec4(point, 1.);
    }`,
  fragmentShader: `
    varying vec2 p;
    varying float kind;
    varying float power;
    void main() {
      float r = length(p);
      float heat = 1. - smoothstep(.0, 1., r);
      vec3 hue = mix(vec3(1., .13, .018), vec3(1., .63, .14), heat * heat);
      if (kind > 1.5) {
        hue = vec3(1., .79, .32);
        heat = 1. - smoothstep(.28, 1., abs(p.x) + abs(p.y));
      }
      gl_FragColor = vec4(hue, heat * power);
    }`,
})

export function mineFire(line: Line) {
  const glow = new T.InstancedMesh(quad, fire, 6)
  glow.userData.motion = true
  glow.raycast = () => {}
  for (let i = 0; i < glow.count; i++) glow.setColorAt(i, new T.Color(i, 0, 0))
  line.root.add(glow)
  return (seconds: number, strength: number) => {
    glow.visible = strength > 0
    glow.scale.set(1, 1 + strength, 1 + (seconds % 4) / 4)
  }
}
