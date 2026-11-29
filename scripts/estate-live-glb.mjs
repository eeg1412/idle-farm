import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { MeshoptEncoder } from 'meshoptimizer/encoder';
import { estateModel } from './estate-ink-kit.mjs';

await MeshoptEncoder.ready;

const meshoptExtension = 'EXT_meshopt_compression';
const geometryMode = { 34962: 'ATTRIBUTES', 34963: 'INDICES' };
const align4 = size => Math.ceil(size / 4) * 4;

function compressGeometry(gltf, bin) {
  const oneAccessor = new Map();
  for (const { bufferView, count } of gltf.accessors ?? []) {
    oneAccessor.set(bufferView, oneAccessor.has(bufferView) ? 0 : count);
  }
  const chunks = [];
  let length = 0;
  let fallbackLength = 0;
  for (const [index, view] of (gltf.bufferViews ?? []).entries()) {
    const offset = view.byteOffset ?? 0;
    const decoded = bin.subarray(offset, offset + view.byteLength);
    const count = oneAccessor.get(index);
    const mode = geometryMode[view.target];
    let bytes = decoded;
    if (mode && count) {
      const byteStride = view.byteLength / count;
      // EXT uses the v0 vertex bitstream. INDICES preserves the original corner order.
      const encoded = MeshoptEncoder.encodeGltfBuffer(decoded, count, byteStride, mode, 0);
      if (encoded.length + 144 < decoded.length) {
        view.extensions = { ...view.extensions, [meshoptExtension]: {
          buffer: 0, byteOffset: length, byteLength: encoded.length, byteStride, count, mode,
        } };
        view.buffer = 1;
        view.byteOffset = fallbackLength;
        fallbackLength += align4(decoded.length);
        bytes = encoded;
      }
    }
    if (bytes === decoded) view.byteOffset = length;
    const padded = align4(bytes.length);
    chunks.push(bytes, Buffer.alloc(padded - bytes.length));
    length += padded;
  }
  if (!fallbackLength) return bin;
  gltf.buffers[0].byteLength = length;
  // The extension supplies the bytes for every view that references this placeholder.
  gltf.buffers.push({ byteLength: fallbackLength, extensions: { [meshoptExtension]: { fallback: true } } });
  (gltf.extensionsUsed ??= []).push(meshoptExtension);
  (gltf.extensionsRequired ??= []).push(meshoptExtension);
  return Buffer.concat(chunks, length);
}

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

  function finish() {
    const { gltf, bin } = readGlb(doc.finish());
    for (const sampler of gltf.samplers ?? []) {
      sampler.magFilter = 9728;
      sampler.minFilter = 9728;
    }
    return pack(gltf, compressGeometry(gltf, bin));
  }

  return { doc, addSurface, finish };
}
