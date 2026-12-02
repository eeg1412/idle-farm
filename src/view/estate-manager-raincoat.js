import { Container3D, Geometry3D, Material3D, Mesh3D } from '@pixi/3d';
import { drawEstateManagerActionPart, estateManagerActionPose } from '../../assets/source/art/estate-managers/actions.mjs';
import {
  drawManager, drawMerchantWaveArm, drawMerchantWaveForearm, drawMerchantWaveUpper, merchantWaveElbow, merchantWavePhases,
} from '../../assets/source/art/estate-managers/model.mjs';
import { farmProfiles } from '../../assets/source/art/estate-managers/profiles-farm.mjs';
import { townProfiles } from '../../assets/source/art/estate-managers/profiles-town.mjs';

const profiles = new Map([...farmProfiles, ...townProfiles].map(profile => [profile.id, profile]));
const phases = [null, 0, 1 / 6, 2 / 6, 3 / 6, 4 / 6, 5 / 6, 'reach', ...merchantWavePhases];

// Waterproof canvas, taped seams, and trim use a different palette for each job.
const fabrics = {
  estate: [0xc18c36, 0x804f2e, 0xf7d688],
  tasks: [0x677fa3, 0x455b78, 0xbdcbdc],
  orders: [0xa86542, 0x70412c, 0xe5b482],
  research: [0x857299, 0x564666, 0xd6bddb],
  merchant: [0xb46938, 0x733f2e, 0xe9b87d],
  field: [0xb39c3e, 0x706429, 0xead688],
  livestock: [0x7d9158, 0x4f613c, 0xc8d495],
  fish: [0x4e9299, 0x305c69, 0xaeced3],
  mine: [0xc48b39, 0x7c542a, 0xf1cd83],
  warehouse: [0x678389, 0x42606a, 0xb8cfd0],
  refining: [0xab6253, 0x6f403c, 0xe9b8a3],
  processing: [0x658765, 0x405d45, 0xc2d2ab],
};

const add = (a, b) => a.map((value, axis) => value + b[axis]);
const sub = (a, b) => a.map((value, axis) => value - b[axis]);
const times = (v, scalar) => v.map(value => value * scalar);
const cross = ([ax, ay, az], [bx, by, bz]) => [ay * bz - az * by, az * bx - ax * bz, ax * by - ay * bx];
const unit = vector => times(vector, 1 / Math.hypot(...vector));
const channels = [16, 8, 0];
const mix = (a, b, t) => channels.reduce((color, shift) =>
  color | (Math.round(((a >> shift) & 255) * (1 - t) + ((b >> shift) & 255) * t) << shift), 0);
const linear = channel => {
  const srgb = channel / 255;
  return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
};

// The canvas follows the planes of a tailored coat and still has depth at the side.
function section(y, w, d, x = 0, z = 0, bevel = 0.28) {
  if (bevel === 0) {
    return [[x - w, y, z + d], [x + w, y, z + d], [x + w, y, z - d], [x - w, y, z - d]];
  }
  const a = w * (1 - bevel);
  const b = d * (1 - bevel);
  return [[x - a, y, z + d], [x + a, y, z + d], [x + w, y, z + b], [x + w, y, z - b],
    [x + a, y, z - d], [x - a, y, z - d], [x - w, y, z - b], [x - w, y, z + b]];
}

// The original figure is authored against Ink's shape API. This adapter builds
// native lit geometry instead of projecting individual color surfaces to a sprite.
function surfaces(triangle) {
  const quad = (a, b, c, d, color) => {
    triangle(a, b, c, color);
    triangle(a, c, d, color);
  };
  function polygon(points, color) {
    for (let i = 1; i < points.length - 1; i++) triangle(points[0], points[i], points[i + 1], color);
  }
  function bridge(a, b, color) {
    for (let i = 0; i < a.length; i++) {
      const j = (i + 1) % a.length;
      quad(a[i], a[j], b[j], b[i], color);
    }
  }
  function solid(rings, color) {
    polygon([...rings[0]].reverse(), color);
    for (let i = 1; i < rings.length; i++) bridge(rings[i - 1], rings[i], color);
    polygon(rings.at(-1), color);
  }
  function box(x, y, z, w, h, d, color) {
    solid([section(y, w / 2, d / 2, x, z, 0), section(y + h, w / 2, d / 2, x, z, 0)], color);
  }
  function beam(a, b, width, color) {
    const axis = unit(sub(b, a));
    const pole = Math.abs(axis[1]) > 0.9 ? [0, 0, 1] : [0, 1, 0];
    const u = times(unit(cross(axis, pole)), width / 2);
    const v = times(cross(axis, unit(u)), width / 2);
    const offsets = [add(u, v), sub(v, u), times(add(u, v), -1), sub(u, v)];
    solid([a, b].map(center => offsets.map(offset => add(center, offset))), color);
  }
  function rock(x, y, z, rx, ry, rz, color) {
    const rings = [2.26, 1.48, 0.68].map((latitude, band) => Array.from({ length: 8 }, (_, i) => {
      const angle = (i + (band % 2) * 0.18) * Math.PI / 4;
      return [x + rx * Math.sin(latitude) * Math.cos(angle), y + ry * Math.cos(latitude),
        z - rz * Math.sin(latitude) * Math.sin(angle)];
    }));
    for (let i = 1; i < rings.length; i++) bridge(rings[i - 1], rings[i], color);
    for (let i = 0; i < 8; i++) {
      const j = (i + 1) % 8;
      triangle(rings[0][i], [x, y - ry, z], rings[0][j], color);
      triangle(rings[2][i], rings[2][j], [x, y + ry, z], color);
    }
  }
  function face(origin, right, up, width, height, paint) {
    const point = (x, y) => add(origin, add(times(right, x / width), times(up, y / height)));
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const color = typeof paint === 'function' ? paint(x, height - y - 1) : paint;
        if (color != null) quad(point(x, y), point(x + 1, y), point(x + 1, y + 1), point(x, y + 1), color);
      }
    }
  }
  return { litByScene: true, triangle, polygon, bridge, solid, box, beam, rock, face };
}

function drawHood(m, canvas, seam, trim, wider) {
  const width = wider ? 1.065 : 1;
  const contour = points => points.map(([x, y, z]) => [x * width, y, z]);
  const inner = contour([
    [-0.48, 3.14, 0.76], [0.48, 3.14, 0.76], [0.79, 3.36, 0.89], [0.91, 3.82, 0.936],
    [0.85, 4.27, 0.978], [0.56, 4.61, 1.045], [-0.56, 4.61, 1.045], [-0.85, 4.27, 0.978],
    [-0.91, 3.82, 0.936], [-0.79, 3.36, 0.89],
  ]);
  const rim = contour([
    [-0.55, 3.04, 0.79], [0.55, 3.04, 0.79], [0.91, 3.29, 0.927], [1.03, 3.81, 0.963],
    [0.99, 4.33, 1.025], [0.61, 4.72, 1.13], [-0.61, 4.72, 1.13], [-0.99, 4.33, 1.025],
    [-1.03, 3.81, 0.963], [-0.91, 3.29, 0.927],
  ]);
  const shell = contour([
    [-0.62, 2.92, 0.18], [0.62, 2.92, 0.18], [1.08, 3.25, 0.25], [1.24, 3.84, 0.28],
    [1.18, 4.56, 0.31], [0.71, 5.14, 0.24], [-0.71, 5.14, 0.24], [-1.18, 4.56, 0.31],
    [-1.24, 3.84, 0.28], [-1.08, 3.25, 0.25],
  ]);
  const back = contour([
    [-0.56, 2.90, -0.49], [0.56, 2.90, -0.49], [0.95, 3.24, -0.65], [1.08, 3.82, -0.81],
    [1.06, 4.60, -0.83], [0.68, 5.09, -0.68], [-0.68, 5.09, -0.68], [-1.06, 4.60, -0.83],
    [-1.08, 3.82, -0.81], [-0.95, 3.24, -0.65],
  ]);
  const rear = back.map(([x, y]) => [x * 0.68, 3.94 + 0.77 * (y - 3.94), -1.09]);
  m.bridge(rear, back, canvas);
  m.polygon([...rear].reverse(), canvas);
  m.bridge(back, shell, canvas);
  m.bridge(shell, rim, canvas);
  m.bridge(rim, inner, seam);
  m.bridge(inner, inner.map(([x, y, z]) => [x * 0.97, y, z - 0.13]), seam);
  m.beam([-0.57 * width, 4.725, 1.125], [0.57 * width, 4.725, 1.125], 0.042, trim);
  m.beam([0, 5.143, 0.229], [0, 5.094, -0.669], 0.045, mix(canvas, trim, 0.31));
}

function coatShoulder(profile) {
  return profile.id === 'tasks-female' ? 0.70 : profile.id.endsWith('-female') ? 0.63 : 0.73;
}

// `waveArm` false leaves out the raised arm, which the jointed wave coat draws in two parts.
function drawCoat(m, profile, phase, bodyOnly = false, waveArm = true) {
  const role = profile.id.replace(/-(male|female)$/, '');
  const [canvas, seam, trim] = fabrics[role];
  const taskFigure = profile.id === 'tasks-female';
  const shoulder = coatShoulder(profile);
  const walking = typeof phase === 'number';
  const stride = walking ? Math.cos(phase * 2 * Math.PI) : 0;
  const swing = walking ? Math.sin(phase * 2 * Math.PI) : 0;
  const skin = profile.skin ?? 0xe4aa8f;
  const flap = mix(canvas, seam, 0.48);
  const band = mix(canvas, trim, 0.31);

  const hem = taskFigure ? 0.88 : 1.12;
  m.solid([section(hem, 0.775, 0.46), section(hem + 0.145, 0.84, 0.50), section(1.66, 0.69, 0.47),
    section(2.42, shoulder + 0.10, 0.48), section(2.70, shoulder + 0.06, 0.426), section(2.95, 0.44, 0.37)], canvas);
  m.solid([section(hem, 0.781, 0.467), section(hem + 0.077, 0.813, 0.488)], flap);
  m.solid([section(2.85, 0.462, 0.38), section(3.05, 0.58, 0.40, 0, 0.02)], seam);
  m.beam([0.045, hem + 0.06, 0.506], [0.045, 2.46, 0.492], 0.129, flap);
  m.beam([0.045, 2.46, 0.492], [0.045, 2.99, 0.434], 0.129, flap);
  for (const y of [1.47, 1.91, 2.35]) m.box(0.046, y, 0.562, 0.071, 0.066, 0.027, trim);

  for (const side of [-1, 1]) {
    m.box(side * 0.40, 1.40, 0.478, 0.33, 0.32, 0.055, flap);
    m.box(side * 0.40, 1.694, 0.514, 0.378, 0.096, 0.052, band);
    m.beam([side * 0.17, 2.45, 0.490], [side * 0.49, 2.43, 0.490], 0.063, trim);
    if (bodyOnly) continue;
    if (side === 1 && merchantWavePhases.includes(phase)) {
      if (waveArm) drawMerchantWaveArm(m, shoulder, phase, { sleeve: canvas, cuff: seam, skin });
      continue;
    }
    const reaches = phase === 'reach' && side === 1;
    const wristX = side * (taskFigure ? (reaches ? 0.96 : 1.055) : shoulder + (reaches ? 0.30 : 0.40));
    const wristY = reaches ? 2.23 : (taskFigure ? 1.78 : 1.74) + Math.abs(swing) * 0.035;
    const wristZ = reaches ? 1.08 : -side * stride * 0.47 + 0.095;
    const hand = [wristX, wristY, wristZ];
    const upper = [side * (shoulder + 0.055), 2.56, 0.016];
    const elbow = [side * (shoulder + 0.275), reaches ? 2.35 : 2.25, wristZ * 0.41];
    const cuff = [wristX - side * 0.048, wristY + (reaches ? 0.034 : 0.15), wristZ - (reaches ? 0.14 : 0.030)];
    const axis = unit(sub(cuff, upper));
    const u = unit(cross(axis, [0, 0, 1]));
    const v = cross(axis, u);
    const ring = (center, radius, depth) => Array.from({ length: 8 }, (_, i) => {
      const angle = Math.PI / 8 + Math.PI * i / 4;
      return add(center, add(times(u, Math.cos(angle) * radius), times(v, Math.sin(angle) * depth)));
    });
    const cuffEnd = add(cuff, times(unit(sub(hand, cuff)), 0.051));
    m.solid([ring(upper, 0.294, 0.316), ring(elbow, 0.25, 0.266), ring(cuff, 0.202, 0.204)], canvas);
    m.solid([ring(cuff, 0.215, 0.213), ring(cuffEnd, 0.189, 0.194)], seam);
    m.rock(...hand, 0.158, reaches ? 0.132 : 0.176, reaches ? 0.200 : 0.148, skin);
    m.rock(wristX - side * 0.083, wristY + (reaches ? 0.060 : 0), wristZ + 0.103,
      0.074, 0.086, 0.075, mix(skin, 0xffe5cb, 0.27));
  }
  if (!bodyOnly) drawHood(m, canvas, seam, band, taskFigure);
}

// The bespoke task manager predates the part callback. These ranges separate
// her facial details and boots from the work clothes and hat in that model.
const taskHair = new Set([0x482a38, 0x633a44, 0x935546, 0xb67757, 0xd59666]);
const taskBoots = new Set([0x292136, 0x392532, 0x633b3b, 0x935a46, 0x303d73, 0x445998, 0x23284b, 0x8d5c37, 0xe1a94e]);
const taskBeret = new Set([0x303d73, 0x445998, 0x23284b, 0x617cc0, 0x8d5c37, 0xe1a94e, 0xffdb77]);
const omit = () => {};
const hiddenPart = { litByScene: true, triangle: omit, box: omit, beam: omit, rock: omit, face: omit };

function geometryFrom(draw) {
  const positions = [];
  const normals = [];
  const colors = [];
  const swatches = new Map();
  function triangle(a, b, c, paint) {
    const normal = cross(sub(b, a), sub(c, a));
    const magnitude = Math.hypot(...normal);
    if (!(magnitude > 1e-8)) return;
    const direction = times(normal, 1 / magnitude);
    let color = swatches.get(paint);
    if (!color) {
      color = [...channels.map(shift => linear((paint >> shift) & 255)), 1];
      swatches.set(paint, color);
    }
    positions.push(...a, ...b, ...c);
    normals.push(...direction, ...direction, ...direction);
    colors.push(...color, ...color, ...color);
  }
  draw(surfaces(triangle), triangle);
  return new Geometry3D({
    positions: Float32Array.from(positions),
    normals: Float32Array.from(normals),
    colors: Float32Array.from(colors),
  });
}

function bareHeadFrom(triangle) {
  return surfaces((a, b, c, paint) => {
    if ([a, b, c].every(([, y]) => y >= 3.03 && y < 5.10)) triangle(a, b, c, paint);
  });
}

function geometryFor(profile, pose) {
  const phase = phases[pose];
  return geometryFrom((ink, triangle) => {
    if (profile.id === 'tasks-female') {
      const curatedParts = surfaces((a, b, c, paint) => {
        const corners = [a, b, c];
        const feet = taskBoots.has(paint) && corners.every(([x, y]) => Math.abs(x) <= 0.697 && y <= 1.20);
        const face = corners.every(([x, y]) => Math.abs(x) < 1.4 && y >= 3.02 && y <= 5.08)
          && (!taskBeret.has(paint) || corners.every(([, , z]) => z > 0.75))
          && (taskHair.has(paint) || corners.every(([, , z]) => z > -0.44));
        if (feet || face) triangle(a, b, c, paint);
      });
      curatedParts.face = ink.face;
      drawManager(curatedParts, profile, phase);
    } else {
      const bareHead = bareHeadFrom(triangle);
      drawManager(ink, profile, phase, part => part === 'head' ? bareHead : part === 'leg' ? ink : hiddenPart);
    }
    drawCoat(ink, profile, phase);
  });
}

let sharedMaterial;
const unshadowed = new Set(['float', 'grain', 'line', 'ripple', 'seed', 'splash', 'water-drop']);

function coatMaterial() {
  return sharedMaterial ??= new Material3D({
    label: 'Waxed canvas and character',
    vertexColors: true,
    doubleSided: true,
    metallic: 0,
    roughness: 0.78,
  });
}

// Effect parts that move farther than this between adjacent frames (model units) show the
// current frame's value instead of blending, so restarting particles never fly backwards.
export const estateManagerEffectJumpLimit = 0.8;
export const estateManagerEffectParts = Object.freeze(['grain', 'seed', 'splash', 'water-drop', 'ripple', 'float', 'line']);
const effectParts = new Set(estateManagerEffectParts);
const origin = Object.freeze([0, 0, 0]);
const unitScale = Object.freeze([1, 1, 1]);
const identity = Object.freeze([0, 0, 0, 1]);
const isBoots = part => part === 'boots' || part.startsWith('boots-');

// Adjacent frames blend only when they list the same parts in order; the walking
// boots are separate drawings, so the shown frame keeps its own.
function partsMatch(from, to) {
  if (from.length !== to.length) return false;
  return from.every(({ part }, index) => part === to[index].part || (isBoots(part) && isBoots(to[index].part)));
}

function lerpInto(out, a, b, amount) {
  for (let axis = 0; axis < out.length; axis += 1) out[axis] = a[axis] + (b[axis] - a[axis]) * amount;
}

function nlerpInto(out, a, b, amount) {
  const sign = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3] < 0 ? -1 : 1;
  let length = 0;
  for (let axis = 0; axis < 4; axis += 1) {
    out[axis] = a[axis] + (sign * b[axis] - a[axis]) * amount;
    length += out[axis] * out[axis];
  }
  length = Math.sqrt(length) || 1;
  for (let axis = 0; axis < 4; axis += 1) out[axis] /= length;
}

// Pose value for the jointed wave; the forearm turns by setWaveAngle.
export const estateManagerRaincoatWave = 'jointed wave';

// The coat over the `Wave base` stance, a fixed raised upper sleeve, and a forearm built
// around the elbow pivot so it turns with the same rotation as the dry forearm.
function mountWaveCoat(actor, profile, role) {
  const [canvas, seam] = fabrics[role];
  const shoulder = coatShoulder(profile);
  const skin = profile.skin ?? 0xe4aa8f;
  const base = geometryFrom((ink, triangle) => {
    const bareHead = bareHeadFrom(triangle);
    drawManager(ink, profile, 'Wave 1', part => part === 'head' ? bareHead : part === 'leg' ? ink : hiddenPart);
    drawCoat(ink, profile, 'Wave 1', false, false);
  });
  const upper = geometryFrom(ink => drawMerchantWaveUpper(ink, shoulder, { sleeve: canvas }));
  const forearm = geometryFrom(ink => drawMerchantWaveForearm(ink, shoulder, { sleeve: canvas, cuff: seam, skin }));
  const root = new Container3D({ visible: false });
  const arm = new Mesh3D({ geometry: forearm, material: coatMaterial(), castShadow: true });
  arm.position.set(...merchantWaveElbow(shoulder));
  root.addChild(new Mesh3D({ geometry: base, material: coatMaterial(), castShadow: true }),
    new Mesh3D({ geometry: upper, material: coatMaterial(), castShadow: true }), arm);
  actor.addChild(root);
  let angle;
  return {
    root,
    // Same quaternion as merchantWaveForearmRotation(angle), written in place.
    setAngle(value) {
      if (angle === value) return;
      angle = value;
      arm.quaternion.set(0, 0, -Math.sin(value / 2), Math.cos(value / 2));
    },
    destroy() {
      root.destroy({ children: true });
      for (const geometry of [base, upper, forearm]) geometry.destroy(true);
    },
  };
}

function mountActionCoat(actor, profile, role) {
  const root = new Container3D({ visible: false });
  actor.addChild(root);
  const [sleeve, cuff, trim] = fabrics[role];
  const pools = new Map();
  return {
    root,
    setPose(parts) {
      for (const pool of pools.values()) pool.used = 0;
      for (const { part, translation, rotation, scale } of parts) {
        let pool = pools.get(part);
        if (!pool) {
          const geometry = geometryFrom((ink, triangle) => {
            if (part === 'body') {
              drawCoat(ink, profile, null, true);
            } else if (part === 'head') {
              const head = bareHeadFrom(triangle);
              drawManager(ink, profile, null, name => name === 'head' ? head : hiddenPart);
              drawHood(ink, sleeve, cuff, mix(sleeve, trim, 0.31), false);
            } else {
              drawEstateManagerActionPart(ink, profile, part, { sleeve, cuff });
            }
          });
          pool = { geometry, meshes: [], used: 0 };
          pools.set(part, pool);
        }
        let mesh = pool.meshes[pool.used];
        if (!mesh) {
          mesh = new Mesh3D({ geometry: pool.geometry, material: coatMaterial(), castShadow: !unshadowed.has(part) });
          root.addChild(mesh);
          pool.meshes.push(mesh);
        }
        pool.used++;
        if (translation) mesh.position.set(...translation);
        if (rotation) mesh.quaternion.set(...rotation);
        if (scale) mesh.scale.set(...scale);
        else mesh.scale.set(1, 1, 1);
        mesh.visible = true;
      }
      for (const { used, meshes } of pools.values()) {
        for (let i = used; i < meshes.length; i++) meshes[i].visible = false;
      }
    },
    destroy() {
      root.destroy({ children: true });
      for (const { geometry } of pools.values()) geometry.destroy(true);
      pools.clear();
    },
  };
}

export function mountEstateManagerRaincoat(actor, { role, gender }) {
  const outfitRole = role === 'operations' ? 'estate' : role;
  const profile = profiles.get(outfitRole + '-' + gender);
  if (!profile) throw new Error('Missing raincoat profile for ' + role + '/' + gender);
  const poses = new Map();
  const actionParts = new Map();
  const partMatches = new Map();
  const blendPool = [];
  const blendedParts = [];
  let actionCoat;
  let waveCoat;
  let waveAngle = 0;
  let current;
  let pose = 0;
  let nextPose;
  let blend = 0;
  let visible = false;

  function partsFor(label) {
    if (!actionParts.has(label)) actionParts.set(label, estateManagerActionPose(profile, label));
    return actionParts.get(label);
  }

  function blendTarget(parts) {
    if (!(blend > 0) || typeof nextPose !== 'string') return undefined;
    const target = partsFor(nextPose);
    if (!target) return undefined;
    let matches = partMatches.get(parts);
    if (!matches) {
      matches = new Map();
      partMatches.set(parts, matches);
    }
    if (!matches.has(target)) matches.set(target, partsMatch(parts, target));
    return matches.get(target) ? target : undefined;
  }

  // Same interpolation as the dry clothes: linear position and scale, normalized quaternion blend.
  function blendParts(from, to, amount) {
    blendedParts.length = from.length;
    for (let index = 0; index < from.length; index += 1) {
      const out = blendPool[index] ??= { part: '', translation: [0, 0, 0], rotation: [0, 0, 0, 1], scale: [1, 1, 1] };
      const a = from[index];
      const b = to[index];
      out.part = a.part;
      const fromPoint = a.translation ?? origin;
      const toPoint = b.translation ?? origin;
      const share = effectParts.has(a.part) && Math.hypot(toPoint[0] - fromPoint[0], toPoint[1] - fromPoint[1],
        toPoint[2] - fromPoint[2]) > estateManagerEffectJumpLimit ? 0 : amount;
      lerpInto(out.translation, fromPoint, toPoint, share);
      lerpInto(out.scale, a.scale ?? unitScale, b.scale ?? unitScale, share);
      nlerpInto(out.rotation, a.rotation ?? identity, b.rotation ?? identity, share);
      blendedParts[index] = out;
    }
    return blendedParts;
  }

  function selectPose() {
    if (current) current.visible = false;
    current = undefined;
    if (!visible) return;
    if (pose === estateManagerRaincoatWave) {
      waveCoat ??= mountWaveCoat(actor, profile, outfitRole);
      waveCoat.setAngle(waveAngle);
      current = waveCoat.root;
      current.visible = true;
      return;
    }
    let basePose = pose;
    if (typeof pose === 'string') {
      const parts = partsFor(pose);
      if (parts) {
        actionCoat ??= mountActionCoat(actor, profile, outfitRole);
        const target = blendTarget(parts);
        actionCoat.setPose(target ? blendParts(parts, target, blend) : parts);
        current = actionCoat.root;
        current.visible = true;
        return;
      }
      basePose = 0;
    }
    current = poses.get(basePose);
    if (!current) {
      current = new Mesh3D({ geometry: geometryFor(profile, basePose), material: coatMaterial(), castShadow: true });
      actor.addChild(current);
      poses.set(basePose, current);
    }
    current.visible = true;
  }

  return {
    get mesh() { return current; },
    setVisible(value) {
      if (visible === value) return;
      visible = value;
      selectPose();
    },
    // The jointed wave forearm angle (radians), applied while the pose is estateManagerRaincoatWave.
    setWaveAngle(value) {
      if (waveAngle === value) return;
      waveAngle = value;
      if (visible && pose === estateManagerRaincoatWave) waveCoat?.setAngle(value);
    },
    // `next` and `amount` blend an action frame towards the following frame label.
    setPose(value, next, amount = 0) {
      if (!(amount > 0) || next === undefined) {
        next = undefined;
        amount = 0;
      }
      if (pose === value && nextPose === next && blend === amount) return;
      pose = value;
      nextPose = next;
      blend = amount;
      if (visible) selectPose();
    },
    destroy() {
      for (const mesh of poses.values()) mesh.destroy({ geometry: true });
      poses.clear();
      actionCoat?.destroy();
      waveCoat?.destroy();
      actionParts.clear();
      partMatches.clear();
      current = undefined;
    },
  };
}
