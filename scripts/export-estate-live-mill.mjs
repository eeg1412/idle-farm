import { mkdir, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { packEstateGeometry } from './estate-glb-packing.mjs';
import { estateDoorPivot, estateModel } from './estate-ink-kit.mjs';
import {
  processingEntrance, processingLiveParts, processingWheelMount,
} from '../assets/source/art/estate-ink/scenes/industry.mjs';
import { models as movement } from '../assets/source/art/estate-ink/motion/industry.mjs';

const [upstream] = process.argv.slice(2);
if (!upstream) throw new Error('Usage: node scripts/export-estate-live-mill.mjs <ink-studio-checkout>');

const require = createRequire(import.meta.url);
const source = resolve(upstream);
const kit = require(source).load();
const { document, pack, readGlb } = require(resolve(source, 'cli/glb-file.js'));
const { encode } = require(resolve(source, 'cli/png.js'));
const doc = document();

function addInkSurface(name, model, { origin = [0, 0, 0], atlasSize } = {}) {
  const { vertices, width, height, pixels } = estateModel(kit, model, { albedo: true, atlasSize }).spriteSurfaces;
  const position = [];
  const normal = [];
  const uv = [];
  for (let offset = 0; offset < vertices.length; offset += 15) {
    const a = vertices.subarray(offset, offset + 3);
    const b = vertices.subarray(offset + 5, offset + 8).map((value, axis) => value - a[axis]);
    const c = vertices.subarray(offset + 10, offset + 13).map((value, axis) => value - a[axis]);
    const cross = [b[1] * c[2] - b[2] * c[1], b[2] * c[0] - b[0] * c[2], b[0] * c[1] - b[1] * c[0]];
    const length = Math.hypot(...cross);
    if (length <= 1e-10) continue;
    const faceNormal = cross.map(value => value / length);
    for (let corner = offset; corner < offset + 15; corner += 5) {
      for (const [axis, value] of origin.entries()) position.push(vertices[corner + axis] - value);
      normal.push(...faceNormal);
      uv.push(vertices[corner + 3] / width, vertices[corner + 4] / height);
    }
  }
  const material = doc.add('materials', {
    name: `${name} Ink atlas`,
    alphaMode: 'MASK',
    alphaCutoff: 0.5,
    doubleSided: true,
    pbrMetallicRoughness: {
      baseColorTexture: { index: doc.texture(encode(width, height, pixels, 4), name) },
      metallicFactor: 0,
      roughnessFactor: 1,
    },
  });
  return doc.add('meshes', {
    name,
    primitives: [{
      attributes: {
        POSITION: doc.accessor(Float32Array.from(position), 'VEC3', { target: 34962, bounds: true }),
        NORMAL: doc.accessor(Float32Array.from(normal), 'VEC3', { target: 34962 }),
        TEXCOORD_0: doc.accessor(Float32Array.from(uv), 'VEC2', { target: 34962 }),
      },
      material,
    }],
  });
}

const doorPivot = estateDoorPivot(processingEntrance);
const wheel = { draw: mesh => movement.processing.draw(mesh, 0) };
const wheelScale = processingWheelMount.scale;
const structureNode = doc.add('nodes', {
  name: 'Mill structure',
  mesh: addInkSurface('Mill structure', processingLiveParts.structure),
});
const doorNode = doc.add('nodes', {
  name: 'Mill door',
  mesh: addInkSurface('Mill door', processingLiveParts.door, { origin: doorPivot, atlasSize: [128, 256] }),
  translation: doorPivot,
});
const wheelNode = doc.add('nodes', {
  name: 'Water wheel',
  mesh: addInkSurface('Water wheel', wheel, { atlasSize: [512, 1024] }),
  translation: processingWheelMount.position,
  scale: [wheelScale, wheelScale, wheelScale],
});
doc.gltf.scenes[0].nodes.push(structureNode, doorNode, wheelNode);

const times = Float32Array.from([0, 2, 4, 6, 8]);
const rotations = Array.from(times, time => {
  const halfAngle = -Math.PI * time / times.at(-1);
  return [0, 0, Math.sin(halfAngle), Math.cos(halfAngle)];
}).flat();
doc.add('animations', {
  name: 'Water wheel',
  samplers: [{
    interpolation: 'LINEAR',
    input: doc.accessor(times, 'SCALAR', { bounds: true }),
    output: doc.accessor(Float32Array.from(rotations), 'VEC4'),
  }],
  channels: [{ sampler: 0, target: { node: wheelNode, path: 'rotation' } }],
});

const { gltf, bin } = readGlb(doc.finish());
for (const sampler of gltf.samplers) {
  sampler.magFilter = 9728;
  sampler.minFilter = 9728;
}
const output = new URL('../public/art/estate-live/', import.meta.url);
await mkdir(output, { recursive: true });
const glb = pack(gltf, packEstateGeometry(gltf, bin));
await writeFile(new URL('processing.glb', output), glb);
console.log(`public/art/estate-live/processing.glb (${glb.length} bytes)`);
