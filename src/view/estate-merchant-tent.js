import { Container3D, CubeGeometry, FlatMaterial, Geometry3D, Material3D, Mesh3D } from '@pixi/3d';

const halfWidth = 0.78;
const halfLength = 1.02;
const ridge = 1.64;
const eave = 0.75;
const front = halfLength + 0.01;
const jamb = 0.49;
const lintel = 1.24;

function rise(value, first, last) {
  const t = Math.max(0, Math.min(1, (value - first) / (last - first)));
  return t * t * (3 - 2 * t);
}

function quad(a, b, c, d) {
  return [[a, b, c], [a, c, d]];
}

function fabricGeometry(faces) {
  const positions = [];
  const normals = [];
  for (const [a, b, c] of faces) {
    const u = b.map((n, i) => n - a[i]);
    const v = c.map((n, i) => n - a[i]);
    const normal = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    const length = Math.hypot(...normal);
    if (length === 0) continue;
    const unit = normal.map(n => n / length);
    positions.push(...a, ...b, ...c, ...c, ...b, ...a);
    normals.push(...unit, ...unit, ...unit, ...unit.map(n => -n), ...unit.map(n => -n), ...unit.map(n => -n));
  }
  const indices = Uint16Array.from({ length: positions.length / 3 }, (_, i) => i);
  return new Geometry3D({ positions: Float32Array.from(positions), normals: Float32Array.from(normals), indices });
}

function shadowGeometry() {
  const steps = 16;
  const positions = [0, 0.008, 0];
  const colors = [1, 1, 1, 1];
  const indices = [];
  for (const [scale, alpha] of [[0.68, 1], [1, 0]]) {
    for (let i = 0; i < steps; i++) {
      const a = i * 2 * Math.PI / steps;
      positions.push(Math.cos(a) * 1.08 * scale, 0.008, Math.sin(a) * 1.20 * scale);
      colors.push(1, 1, 1, alpha);
    }
  }
  for (let i = 0; i < steps; i++) {
    const inner = 1 + i;
    const next = 1 + (i + 1) % steps;
    indices.push(0, next, inner, inner, next, inner + steps, inner + steps, next, next + steps);
  }
  return new Geometry3D({
    positions: Float32Array.from(positions), colors: Float32Array.from(colors), indices: Uint16Array.from(indices),
  });
}

export function mountEstateMerchantTent(root) {
  const shelter = new Container3D({ label: 'merchant-tent' });
  const floor = new Container3D();
  const poles = new Container3D();
  const canvas = new Container3D();
  const ends = new Container3D();
  const pack = new Container3D({ label: 'merchant-tent-bundle' });
  root.addChild(shelter, pack);
  shelter.addChild(floor, poles, canvas, ends);
  shelter.visible = pack.visible = false;

  const geometries = [new CubeGeometry(), shadowGeometry()];
  const [cube, shadow] = geometries;
  const materials = [];
  function paint(baseColor) {
    const material = new Material3D({ baseColor, roughness: 1 });
    materials.push(material);
    return material;
  }
  const ochre = paint(0xd6a454);
  const seam = paint(0xe9be77);
  const canvasShade = paint(0xaf7947);
  const hem = paint(0x814f45);
  const pole = paint(0x9b7853);
  const anchor = paint(0x554239);
  const cord = paint(0xd9bb8d);
  const groundsheet = paint(0x5c594d);
  const linen = paint(0x83a091);

  function mesh(parent, geometry, material) {
    const node = new Mesh3D({ geometry, material, castShadow: false });
    parent.addChild(node);
    return node;
  }

  function sheets(parent, material, faces) {
    const geometry = fabricGeometry(faces);
    geometries.push(geometry);
    return mesh(parent, geometry, material);
  }

  function box(parent, material, at, size) {
    const node = mesh(parent, cube, material);
    node.position.set(...at);
    node.scale.set(...size);
    return node;
  }

  function rod(parent, material, a, b, width) {
    const delta = b.map((n, i) => n - a[i]);
    const length = Math.hypot(...delta);
    const node = box(parent, material, a.map((n, i) => n + delta[i] / 2), [width, length + width * 0.45, width]);
    const horizontal = Math.hypot(delta[0], delta[2]);
    if (horizontal > 0) {
      const half = Math.atan2(horizontal, delta[1]) / 2;
      const sin = Math.sin(half) / horizontal;
      node.quaternion.set(delta[2] * sin, 0, -delta[0] * sin, Math.cos(half));
    }
    return node;
  }

  const shade = new FlatMaterial({ baseColor: 0x3b3629, alpha: 0.3, alphaMode: 'blend', vertexColors: true });
  materials.push(shade);
  const footprint = mesh(shelter, shadow, shade);
  box(floor, groundsheet, [0, 0.028, 0], [1.50, 0.05, 2.04]);
  box(floor, linen, [0, 0.069, -0.24], [0.72, 0.069, 1.42]);
  box(floor, seam, [0, 0.104, -0.82], [0.56, 0.11, 0.32]);
  box(floor, hem, [0, 0.036, front], [0.97, 0.054, 0.052]);

  for (const z of [-halfLength, halfLength]) {
    for (const x of [-0.76, 0.76]) {
      rod(poles, pole, [x, 0.022, z], [x, eave, z], 0.046);
      rod(poles, pole, [x, eave, z], [0, ridge, z], 0.041);
    }
  }
  rod(poles, pole, [0, ridge, -1.07], [0, ridge, 1.09], 0.047);

  const wings = [];
  for (const side of [-1, 1]) {
    const wing = new Container3D({ y: ridge });
    canvas.addChild(wing);
    wings.push(wing);
    const roof = (u, z) => [side * halfWidth * u, (eave - ridge) * u - 0.014 * Math.sin(Math.PI * u), z];
    for (const [from, to, pigment] of [[0, 0.06, seam], [0.06, 0.51, ochre], [0.51, 0.55, canvasShade],
      [0.55, 0.91, ochre], [0.91, 0.96, seam], [0.96, 1, hem]]) {
      sheets(wing, pigment, quad(roof(from, -1.055), roof(to, -1.055), roof(to, 1.095), roof(from, 1.095)));
    }
    const edge = side * halfWidth;
    sheets(wing, canvasShade, quad([edge, eave - ridge, -1.03], [edge, eave - ridge, 1.03],
      [edge * 0.97, 0.048 - ridge, 1.03], [edge * 0.97, 0.048 - ridge, -1.03]));
    rod(wing, hem, [edge * 0.97, 0.056 - ridge, -1.02], [edge * 0.97, 0.056 - ridge, 1.02], 0.028);
  }

  sheets(ends, canvasShade, [
    ...quad([-halfWidth, 0.045, -halfLength], [halfWidth, 0.045, -halfLength],
      [halfWidth, eave, -halfLength], [-halfWidth, eave, -halfLength]),
    [[-halfWidth, eave, -halfLength], [halfWidth, eave, -halfLength], [0, ridge, -halfLength]],
  ]);
  const flaps = [];
  for (const side of [-1, 1]) {
    const edge = side * halfWidth;
    const lintelCorner = side * halfWidth * (ridge - lintel) / (ridge - eave);
    const cloth = new Container3D({ x: side * jamb, z: front + 0.015 });
    ends.addChild(cloth);
    flaps.push({ side, cloth });
    sheets(ends, canvasShade, [
      ...quad([edge, 0.05, front], [side * jamb, 0.05, front], [lintelCorner, lintel, front], [edge, eave, front]),
      [[0, ridge, front], [lintelCorner, lintel, front], [0, lintel, front]],
    ]);
    sheets(cloth, ochre, quad([0, 0.045, 0], [-side * jamb, 0.045, 0],
      [-side * jamb, lintel, 0], [lintelCorner - side * jamb, lintel, 0]));
    box(cloth, hem, [-side * jamb / 2, 0.061, 0.012], [jamb, 0.04, 0.025]);
    box(cloth, cord, [-side * jamb * 0.89, 0.56, 0.026], [0.068, 0.072, 0.026]);
  }
  box(ends, hem, [0, lintel + 0.022, front + 0.019], [0.54, 0.042, 0.034]);

  const ties = [];
  for (const side of [-1, 1]) {
    for (const z of [-0.86, 0.80]) {
      const top = [side * 0.77, eave - 0.04, z * 0.76];
      const tip = [side * 0.99, 0.10, z];
      const peg = box(shelter, anchor, [tip[0], 0.068, tip[2]], [0.055, 0.14, 0.054]);
      peg.rotation.z = side * 0.28;
      const tether = rod(shelter, cord, top, tip, 0.018);
      ties.push({ top, tip, peg, tether, length: tether.scale.y });
    }
  }

  // In the cart and in hand: waxed cloth cinched round a pair of short poles.
  box(pack, canvasShade, [0, 0, 0], [0.63, 0.17, 0.285]);
  box(pack, ochre, [0.014, 0.056, -0.014], [0.59, 0.105, 0.26]);
  box(pack, seam, [0.007, 0.102, -0.017], [0.50, 0.036, 0.22]);
  for (const x of [-0.19, 0.19]) {
    box(pack, anchor, [x, 0.013, -0.005], [0.038, 0.22, 0.308]);
    box(pack, cord, [x, 0.114, 0.042], [0.057, 0.031, 0.048]);
  }
  for (const z of [-0.135, -0.075]) {
    box(pack, pole, [-0.017, 0.069, z], [0.76, 0.036, 0.036]);
  }

  let previous;
  return {
    update(next) {
      const { x = 0, y = 0, z = 0, yaw = 0, progress = 0, flap = 0, bundle = false,
        bundleX = x, bundleY = y, bundleZ = z, bundleYaw = yaw } = next;
      const sample = [progress, bundle];
      if (progress > 0) sample.push(x, y, z, yaw, flap);
      if (bundle) sample.push(bundleX, bundleY, bundleZ, bundleYaw);
      if (previous && sample.every((value, i) => value === previous[i])) return false;
      previous = sample;
      shelter.visible = progress > 0;
      pack.visible = bundle;
      if (bundle) {
        pack.position.set(bundleX, bundleY, bundleZ);
        pack.rotation.y = bundleYaw;
      }
      if (!shelter.visible) return true;
      shelter.position.set(x, y, z);
      shelter.rotation.y = yaw;

      const spread = rise(progress, 0, 0.26);
      floor.scale.z = Math.max(0.01, spread);
      floor.position.z = -halfLength * (1 - spread);
      shade.alpha = 0.29 * spread;
      footprint.scale.z = Math.max(0.01, spread);
      footprint.position.z = floor.position.z;

      const height = rise(progress, 0.23, 0.56);
      poles.visible = height > 0;
      poles.scale.y = Math.max(0.01, height);
      canvas.visible = progress > 0.51;
      for (const [i, wing] of wings.entries()) {
        const cloth = rise(progress, 0.51 + i * 0.09, 0.77 + i * 0.10);
        wing.visible = cloth > 0;
        wing.scale.set(Math.max(0.01, cloth), Math.max(0.01, cloth), 1);
        wing.position.y = ridge * height;
      }
      const drop = rise(progress, 0.68, 0.88);
      ends.visible = drop > 0;
      ends.scale.y = Math.max(0.01, drop);
      ends.position.y = ridge * (1 - drop);
      for (const [i, { top, tip, peg, tether, length }] of ties.entries()) {
        const step = i * 0.012;
        const setPeg = rise(progress, 0.81 + step, 0.89 + step);
        peg.visible = setPeg > 0;
        peg.position.y = 0.068 + (1 - setPeg) * 0.19;
        const tension = rise(progress, 0.89 + step, 0.96 + step);
        tether.visible = tension > 0;
        tether.scale.y = length * tension;
        tether.position.set(...top.map((v, axis) => v + (tip[axis] - v) * tension / 2));
      }
      for (const { side, cloth } of flaps) {
        cloth.rotation.y = side * flap * 0.78;
        cloth.scale.x = 1 - flap * 0.9;
        cloth.position.x = side * (jamb + 0.025 * flap);
      }
      return true;
    },
    destroy() {
      if (!shelter.destroyed) shelter.destroy({ children: true });
      if (!pack.destroyed) pack.destroy({ children: true });
      for (const geometry of geometries) geometry.destroy();
      for (const material of materials) material.destroy();
    },
  };
}
