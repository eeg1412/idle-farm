import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import type { Kit } from './bricks'
import { type Line, ink, smooth } from './line-parts'
import { boardEdge, boardWidth } from './plot-grid'

const studs = Array.from({length:boardWidth}, (_,i) => i-boardEdge)
const night = { value: 0 }
let now = 0

export function lightProgress(darkness: number, timeSeconds: number) {
  night.value = smooth(darkness, 0, .85)
  now = timeSeconds
}

// Match Kit.stud's .613 diameter with a rolled shoulder and curved glass cap.
const profile = [[.3065, .065], [.3065, .15], [.287, .213], [.229, .26], [.13, .29], [0, .302]]
  .map(([r, y]) => new T.Vector2(r, y))
// The seven lenses are modelled down the right sill. Z identifies each
// stud, and the two planes per stud encode its halo and its light pool.
const lenses = mergeGeometries(studs.map(z => new T.LatheGeometry(profile, 12).translate(0, 0, z)))
const glows = mergeGeometries(studs.flatMap(z => [0, 1].map(layer =>
  new T.PlaneGeometry(.8, .8).translate(layer, 0, z)
)))

const signals = `
  varying vec3 hue;
  varying float power;
  varying float pulse;
`
// Assembly uploads moving transforms every frame, but colours only on repack.
// Pass progress and the completion pulse in two axis lengths, then restore
// the original transform for both the standalone rig and the batched draw.
const readRow = `
  mat4 row = modelMatrix * instanceMatrix;
  float unit = length(row[0].xyz);
  float height = length(row[1].xyz) / unit;
  float depth = length(row[2].xyz) / unit;
  row[1].xyz /= height;
  row[2].xyz /= depth;
  float progress = height - 2.;
  pulse = clamp(depth - 1., 0., 1.);
  float index = floor(-position.z + ${(boardWidth/2).toFixed(1)});
  float lit = smoothstep(-1., 0., progress * ${(boardWidth-1).toFixed(1)} - index);
  power = mix(lit, 1., pulse);
  vec3 colour = vec3(1. - .98 * smoothstep(.52, .92, progress),
                     .012 + .988 * smoothstep(0., .57, progress), .018);
  // Only lenses that belong to the next batch blend back to its colour.
  hue = mix(colour, vec3(.04, 1., .14), pulse / max(power, .0001));
  // A stopped line encodes a red alert below 1: only the n-th lens lit, at brightness b.
  if (height < 1.) {
    float v = height - .045;
    float n = floor(v / .1);
    float b = clamp((v - .005 - n * .1) / .09, 0., 1.);
    power = abs(index - (n - 1.)) < .5 ? b : 0.;
    pulse = 0.;
    hue = vec3(1., .012, .018);
  }
`
const glass = new T.ShaderMaterial({
  transparent: true, depthWrite: false, uniforms: { night },
  vertexShader: `
    ${signals}
    varying vec3 surface;
    void main() {
      ${readRow}
      surface = mat3(viewMatrix * row) * normal;
      gl_Position = projectionMatrix * viewMatrix * row * vec4(position, 1.);
    }`,
  fragmentShader: `
    ${signals}
    uniform float night;
    varying vec3 surface;
    void main() {
      vec3 n = normalize(surface);
      float core = smoothstep(.48, 1., n.z);
      float glint = pow(max(0., dot(n, normalize(vec3(-.42, .48, 1.)))), 58.);
      vec3 smoke = vec3(.07, .095, .135) * (1. - .67 * night) * (1. - .55 * core);
      vec3 light = hue * (.56 + .84 * core + .2 * night + pulse)
                 + vec3(core * core * (.25 + .32 * pulse));
      gl_FragColor = vec4(mix(smoke, light, power) + vec3(.95 * glint), .62 + .34 * power);
      #include <colorspace_fragment>
    }`,
})

const glow = new T.ShaderMaterial({
  transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { night },
  vertexShader: `
    ${signals}
    varying vec2 offset;
    varying float pool;
    void main() {
      ${readRow}
      offset = uv * 2. - 1.;
      pool = step(.5, position.x);
      float z = ${boardEdge.toFixed(1)} - index;
      vec4 center = viewMatrix * row * vec4(0., 0., z, 1.);
      if (pool > .5) {
        float span = abs(z) > 2.5 ? .47 : .76;
        center += viewMatrix * row * vec4(offset.x * .46, .008, -offset.y * span, 0.);
      } else {
        center += viewMatrix * row * vec4(0., .19, 0., 0.);
        center.xy += offset * (.79 + .22 * pulse) * unit;
      }
      gl_Position = projectionMatrix * center;
    }`,
  fragmentShader: `
    ${signals}
    uniform float night;
    varying vec2 offset;
    varying float pool;
    void main() {
      float r = length(offset);
      float fade = max(0., 1. - r);
      float falloff = mix(fade * fade, 1. - smoothstep(.25, 1., r), pool);
      float strength = (.37 + .52 * night + .35 * pulse) * power;
      gl_FragColor = vec4(sqrt(hue), falloff * strength);
    }`,
})

// Red alerts of a stopped line, as row.scale.y below 1 (see readRow): only the n-th lens lit, at b.
const alert = (n: number, b: number) => .05 + .1 * n + .09 * b
// With a recipe but no batch: the first lens blinks red (on/off, once a second).
const stalled = () => alert(1, (now % 1) < .5 ? 1 : 0)
// Without a recipe: one red lens at a time runs from the first to the last, then starts over.
const chaseStep = .22
const unassigned = () => alert(Math.floor(now / chaseStep) % studs.length + 1, 1)

function railChannel(k: Kit, x: number, y: number, z: number, trim: number, frontEdge?: number) {
  // A keyed channel with a dark bed, two thin side rails and end stops.
  // The seven sockets sit at integer stud centres, clear of the work deck.
  if (frontEdge === undefined) {
    k.box(x, y, z, .96, .12, boardWidth - .04, ink)
    k.box(x, y + .12, z, .79, .065, boardWidth - .22, 0x596575)
    for (const s of [-1, 1]) {
      k.box(x + s * .434, y + .12, z, .076, .1, boardWidth - .22, trim)
      k.box(x, y + .12, z + s * (boardEdge + .41), .94, .115, .12, trim)
    }
  } else {
    const bedBack = boardWidth / 2 - .02
    const bedDepth = bedBack + frontEdge
    const bedZ = z + (frontEdge - bedBack) / 2
    const slotBack = boardWidth / 2 - .11
    const slotDepth = slotBack + frontEdge
    const slotZ = z + (frontEdge - slotBack) / 2
    k.box(x, y, bedZ, .96, .12, bedDepth, ink)
    k.box(x, y + .12, slotZ, .79, .065, slotDepth, 0x596575)
    for (const s of [-1, 1]) {
      k.box(x + s * .434, y + .12, slotZ, .076, .1, slotDepth, trim)
    }
    k.box(x, y + .12, z - (boardEdge + .41), .94, .115, .12, trim)
  }
  for (const dz of studs) k.cyl(x, y + .185, z + dz, .36, .075, ink)
}

export function mountStockRail(
  root: T.Group,
  k: Kit,
  opts: { x: number; y: number; z: number; trim: number; frontEdge?: number },
) {
  const { x, y, z, trim, frontEdge } = opts
  railChannel(k, x, y, z, trim, frontEdge)

  const row = new T.Group()
  row.position.set(x, y + .185, z)
  row.userData.motion = true
  const caps = new T.InstancedMesh(lenses, glass, 1)
  const halos = new T.InstancedMesh(glows, glow, 1)
  for (const mesh of [caps, halos]) {
    mesh.setColorAt(0, new T.Color())
    mesh.raycast = () => {}
    row.add(mesh)
  }
  root.add(row)

  let ratio = 0
  const apply = (timeSeconds: number) => {
    row.scale.y = ratio > 0 ? 2 + ratio : alert(1, (timeSeconds % 1) < .5 ? 1 : 0)
    row.scale.z = 1
    halos.visible = true
  }
  apply(now)

  return {
    setRatio(next: number) {
      ratio = Number.isFinite(next) ? T.MathUtils.clamp(next, 0, 1) : 0
      apply(now)
    },
    tick(timeSeconds: number) {
      if (ratio <= 0) apply(timeSeconds)
    },
    isBlinking() {
      return ratio <= 0
    },
  }
}

export function lineProgress(line: Line, kind: string) {
  const k = line.base
  const seat = kind === 'F' ? .86 : .4
  const trim = kind === 'C' ? 0x75933d : kind === 'L' ? 0xb96839
    : kind === 'F' ? 0x207890 : kind === 'M' ? 0xd39431 : 0x98adbb
  railChannel(k, boardEdge, seat, 0, trim)

  const row = new T.Group()
  row.position.set(boardEdge, seat+.185, 0)
  row.userData.motion = true
  const caps = new T.InstancedMesh(lenses, glass, 1)
  const halos = new T.InstancedMesh(glows, glow, 1)
  for (const mesh of [caps, halos]) {
    mesh.setColorAt(0, new T.Color())
    mesh.raycast = () => {}
    row.add(mesh)
  }
  line.root.add(row)
  let completed = -Infinity
  line.actions.push((_, progress, running, _clock, facility) => {
    // Wall time keeps the last completion visible after the line stops; the red alert of a
    // stopped line starts once that flash has faded.
    const flashing = now - completed < .52
    const configured = Boolean(facility?.batch?.id ?? facility?.recipe)
    row.scale.y = running ? 2 + progress : flashing ? 1 : configured ? stalled() : unassigned()
    row.scale.z = 2 - smooth(now - completed, .11, .52)
    halos.visible = running || row.scale.z > 1 || row.scale.y < 1
  })
  return {
    flash(timeSeconds: number) { completed = timeSeconds },
    reset() {
      completed = -Infinity
      row.scale.setScalar(1)
      halos.visible = false
    },
  }
}
