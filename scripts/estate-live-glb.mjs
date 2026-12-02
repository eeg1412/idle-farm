import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { packEstateGeometry } from './estate-glb-packing.mjs';
import { estateModel } from './estate-ink-kit.mjs';

export function createEstateGlb(upstream) {
  const require = createRequire(import.meta.url);
  const source = resolve(upstream);
  const kit = require(source).load();
  const { document, pack, readGlb } = require(resolve(source, 'cli/glb-file.js'));
  const { encode } = require(resolve(source, 'cli/png.js'));
  const doc = document();
  const materials = new Map();

  function atlasMaterial(name, { width, height, pixels }, unlit) {
    const key = createHash('sha256').update(`${width}x${height}:${unlit}:`).update(pixels).digest('hex');
    if (!materials.has(key)) {
      const texture = doc.texture(encode(width, height, pixels, 4), name);
      if (unlit) doc.gltf.extensionsUsed = ['KHR_materials_unlit'];
      materials.set(key, doc.add('materials', {
        name: `${name} Ink atlas`,
        alphaMode: 'MASK',
        alphaCutoff: 0.5,
        doubleSided: true,
        pbrMetallicRoughness: {
          baseColorTexture: { index: texture },
          metallicFactor: 0,
          roughnessFactor: 1,
        },
        ...(unlit && { extensions: { KHR_materials_unlit: {} } }),
      }));
    }
    return materials.get(key);
  }

  function addSurface(name, model, { origin = [0, 0, 0], atlasSize, albedo = true, unlit = false, shadowGeometry,
    onPositions } = {}) {
    const atlas = estateModel(kit, model, { albedo, atlasSize, shadowGeometry }).spriteSurfaces;
    const { vertices, width, height } = atlas;
    const position = [];
    const normal = [];
    const uv = [];
    const indices = [];
    const cornerIndices = new Map();
    for (let offset = 0; offset < vertices.length; offset += 15) {
      const ax = vertices[offset], ay = vertices[offset + 1], az = vertices[offset + 2];
      const bx = vertices[offset + 5] - ax, by = vertices[offset + 6] - ay, bz = vertices[offset + 7] - az;
      const cx = vertices[offset + 10] - ax, cy = vertices[offset + 11] - ay, cz = vertices[offset + 12] - az;
      const cross = [by * cz - bz * cy, bz * cx - bx * cz, bx * cy - by * cx];
      const length = Math.hypot(...cross);
      if (length <= 1e-10) continue;
      const faceNormal = cross.map(value => value / length);
      const normalKey = faceNormal.map(value => Math.round(value * 1e6)).join();
      for (let corner = offset; corner < offset + 15; corner += 5) {
        const point = vertices.subarray(corner, corner + 5);
        const key = `${point.join()},${normalKey}`;
        if (!cornerIndices.has(key)) {
          cornerIndices.set(key, position.length / 3);
          position.push(point[0] - origin[0], point[1] - origin[1], point[2] - origin[2]);
          normal.push(...faceNormal);
          uv.push(point[3] / width, point[4] / height);
        }
        indices.push(cornerIndices.get(key));
      }
    }
    onPositions?.(position);
    const IndexArray = cornerIndices.size <= 65536 ? Uint16Array : Uint32Array;
    return doc.add('meshes', {
      name,
      primitives: [{
        attributes: {
          POSITION: doc.accessor(Float32Array.from(position), 'VEC3', { target: 34962, bounds: true }),
          NORMAL: doc.accessor(Float32Array.from(normal), 'VEC3', { target: 34962 }),
          TEXCOORD_0: doc.accessor(Float32Array.from(uv), 'VEC2', { target: 34962 }),
        },
        indices: doc.accessor(IndexArray.from(indices), 'SCALAR', { target: 34963 }),
        material: atlasMaterial(name, atlas, unlit),
      }],
    });
  }

  // One mesh whose frame 0 is the base and every later frame is a morph target. All frames keep the
  // triangle order and the atlas and UVs of frame 0; a vertex merges only where it matches in every frame.
  function addMorphSurface(name, frames, { origin = [0, 0, 0], atlasSize, albedo = true, unlit = false } = {}) {
    const atlases = frames.map(model => estateModel(kit, model, { albedo, atlasSize }).spriteSurfaces);
    const [atlas] = atlases;
    const { width, height } = atlas;
    const corners = atlas.vertices.length / 5;
    for (const [frame, { vertices }] of atlases.entries()) {
      if (vertices.length !== atlas.vertices.length) throw new Error(`${name} frame ${frame} changes the triangle count`);
    }
    const frameNormal = (vertices, offset) => {
      const ax = vertices[offset], ay = vertices[offset + 1], az = vertices[offset + 2];
      const bx = vertices[offset + 5] - ax, by = vertices[offset + 6] - ay, bz = vertices[offset + 7] - az;
      const cx = vertices[offset + 10] - ax, cy = vertices[offset + 11] - ay, cz = vertices[offset + 12] - az;
      const cross = [by * cz - bz * cy, bz * cx - bx * cz, bx * cy - by * cx];
      const length = Math.hypot(...cross);
      return length <= 1e-10 ? undefined : cross.map(value => value / length);
    };
    const positions = frames.map(() => []);
    const normals = frames.map(() => []);
    const uv = [];
    const indices = [];
    const cornerIndices = new Map();
    for (let offset = 0; offset < corners * 5; offset += 15) {
      const faceNormals = atlases.map(({ vertices }) => frameNormal(vertices, offset));
      if (faceNormals.every(normal => !normal)) continue;
      // A triangle that collapses in some frames keeps the normal of the nearest earlier frame.
      let previous = faceNormals.findLast(Boolean);
      for (let frame = 0; frame < faceNormals.length; frame++) previous = faceNormals[frame] ??= previous;
      for (let corner = offset; corner < offset + 15; corner += 5) {
        const keys = [atlas.vertices[corner + 3], atlas.vertices[corner + 4]];
        for (const [frame, { vertices }] of atlases.entries()) {
          keys.push(vertices[corner], vertices[corner + 1], vertices[corner + 2],
            ...faceNormals[frame].map(value => Math.round(value * 1e6)));
        }
        const key = keys.join();
        if (!cornerIndices.has(key)) {
          cornerIndices.set(key, uv.length / 2);
          for (const [frame, { vertices }] of atlases.entries()) {
            positions[frame].push(vertices[corner] - origin[0], vertices[corner + 1] - origin[1],
              vertices[corner + 2] - origin[2]);
            normals[frame].push(...faceNormals[frame]);
          }
          uv.push(atlas.vertices[corner + 3] / width, atlas.vertices[corner + 4] / height);
        }
        indices.push(cornerIndices.get(key));
      }
    }
    const delta = (values, base) => Float32Array.from(values, (value, i) => Math.fround(value) - Math.fround(base[i]));
    const targets = frames.slice(1).map((_, i) => ({
      POSITION: doc.accessor(delta(positions[i + 1], positions[0]), 'VEC3', { bounds: true }),
      NORMAL: doc.accessor(delta(normals[i + 1], normals[0]), 'VEC3'),
    }));
    const IndexArray = cornerIndices.size <= 65536 ? Uint16Array : Uint32Array;
    return doc.add('meshes', {
      name,
      primitives: [{
        attributes: {
          POSITION: doc.accessor(Float32Array.from(positions[0]), 'VEC3', { target: 34962, bounds: true }),
          NORMAL: doc.accessor(Float32Array.from(normals[0]), 'VEC3', { target: 34962 }),
          TEXCOORD_0: doc.accessor(Float32Array.from(uv), 'VEC2', { target: 34962 }),
        },
        targets,
        indices: doc.accessor(IndexArray.from(indices), 'SCALAR', { target: 34963 }),
        material: atlasMaterial(name, atlas, unlit),
      }],
      weights: targets.map(() => 0),
    });
  }

  function finish() {
    const { gltf, bin } = readGlb(doc.finish());
    for (const sampler of gltf.samplers ?? []) {
      sampler.magFilter = 9728;
      sampler.minFilter = 9728;
    }
    return pack(gltf, packEstateGeometry(gltf, bin));
  }

  return { doc, addSurface, addMorphSurface, finish };
}
