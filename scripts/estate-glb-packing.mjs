import { createHash } from 'node:crypto';
import { MeshoptDecoder } from 'meshoptimizer/decoder';
import { MeshoptEncoder } from 'meshoptimizer/encoder';

await Promise.all([MeshoptDecoder.ready, MeshoptEncoder.ready]);

const meshopt = 'KHR_meshopt_compression';
const oldMeshopt = 'EXT_meshopt_compression';
const arrayBuffer = 34962;
const indexBuffer = 34963;
const align4 = size => Math.ceil(size / 4) * 4;
const bytesOf = data => Buffer.from(data.buffer, data.byteOffset, data.byteLength);

function decodeViews(gltf, bin) {
  return gltf.bufferViews.map(view => {
    const extension = view.extensions?.[oldMeshopt];
    const range = extension ?? view;
    if (range.buffer !== 0) throw new Error('Estate GLB expects embedded data');
    const start = range.byteOffset ?? 0;
    const bytes = bin.subarray(start, start + range.byteLength);
    if (!extension) return bytes;
    const decoded = Buffer.alloc(view.byteLength);
    MeshoptDecoder.decodeGltfBuffer(decoded, extension.count, extension.byteStride, bytes, extension.mode, extension.filter);
    return decoded;
  });
}

function planView(data, target, count, mode) {
  const plan = { data, target, bytes: data, cost: align4(data.length) };
  if (target === arrayBuffer) plan.byteStride = data.length / count;
  if (!mode || !count) return plan;
  const byteStride = data.length / count;
  const encoded = mode === 'ATTRIBUTES'
    ? MeshoptEncoder.encodeVertexBufferLevel(data, count, byteStride, 3, 1)
    : MeshoptEncoder.encodeGltfBuffer(data, count, byteStride, mode, 1);
  if (align4(encoded.length) + 144 < plan.cost) {
    plan.bytes = encoded;
    plan.codec = { byteStride, count, mode };
    plan.cost = align4(encoded.length) + 144;
  }
  return plan;
}

function writeViews(gltf) {
  const chunks = [];
  const views = new Map();
  let length = 0;
  let fallbackLength = 0;
  gltf.bufferViews = [];

  function add({ bytes, target, data, codec, byteStride }) {
    const key = `${target}:${byteStride}:${createHash('sha256').update(data).digest('base64')}`;
    if (views.has(key)) return views.get(key);
    const view = { buffer: 0, byteOffset: length, byteLength: data.length };
    if (target) view.target = target;
    // Shared vertex bufferViews must declare a stride, even when tightly packed.
    if (byteStride) view.byteStride = byteStride;
    if (codec) {
      view.extensions = { [meshopt]: { buffer: 0, byteOffset: length, byteLength: bytes.length, ...codec } };
      view.buffer = 1;
      view.byteOffset = fallbackLength;
      fallbackLength += align4(data.length);
    }
    const number = gltf.bufferViews.push(view) - 1;
    views.set(key, number);
    const padded = align4(bytes.length);
    chunks.push(bytes, Buffer.alloc(padded - bytes.length));
    length += padded;
    return number;
  }

  function finish() {
    gltf.buffers = [{ byteLength: length }];
    for (const key of ['extensionsUsed', 'extensionsRequired']) {
      gltf[key] = (gltf[key] ?? []).filter(name => name !== oldMeshopt);
      if (fallbackLength) gltf[key].push(meshopt);
      if (!gltf[key].length) delete gltf[key];
    }
    if (fallbackLength) {
      gltf.buffers.push({ byteLength: fallbackLength, extensions: { [meshopt]: { fallback: true } } });
    }
    return Buffer.concat(chunks, length);
  }

  return { add, finish };
}

function indexPlan(indices, data) {
  const plan = planView(data, indexBuffer, indices.length, 'INDICES');
  if (indices.length % 3) return plan;
  const triangles = planView(data, indexBuffer, indices.length, 'TRIANGLES');
  if (triangles.cost < plan.cost) {
    const decoded = Buffer.alloc(data.length);
    MeshoptDecoder.decodeGltfBuffer(decoded, indices.length, indices.BYTES_PER_ELEMENT, triangles.bytes, 'TRIANGLES');
    // The triangle codec can rotate corners within a triangle. Keep the original order.
    if (decoded.equals(data)) return triangles;
  }
  return plan;
}

function records(bytes, count, stride, remap) {
  const ordered = Buffer.alloc(bytes.length);
  for (let row = 0; row < count; row++) {
    const start = row * stride;
    bytes.copy(ordered, remap[row] * stride, start, start + stride);
  }
  return ordered;
}

function sparsePlan(data, count, stride, base, dense) {
  const changes = [];
  const source = base.data;
  if (source.length < data.length) return dense;
  if (data.equals(source.subarray(0, data.length))) return { base, cost: 0 };
  for (let offset = 0; offset < data.length; offset += stride) {
    if (!data.subarray(offset, offset + stride).equals(source.subarray(offset, offset + stride))) {
      changes.push(offset / stride);
    }
  }
  const componentType = count <= 256 ? 5121 : count <= 65536 ? 5123 : 5125;
  const IndexArray = { 5121: Uint8Array, 5123: Uint16Array, 5125: Uint32Array }[componentType];
  const changedRows = Buffer.alloc(changes.length * stride);
  for (const [row, index] of changes.entries()) {
    const offset = index * stride;
    data.copy(changedRows, row * stride, offset, offset + stride);
  }
  const indices = planView(bytesOf(IndexArray.from(changes)), undefined, changes.length,
    componentType === 5121 ? undefined : 'INDICES');
  const values = planView(changedRows, undefined, changes.length, 'ATTRIBUTES');
  const cost = indices.cost + values.cost + 230;
  return cost < dense.cost ? { base, changes: changes.length, componentType, indices, values, cost } : dense;
}

// A morph target delta keeps only its moving rows, as a sparse accessor over implicit zeros.
function targetPlan(data, count, stride) {
  const changes = [];
  for (let row = 0; row < count; row++) {
    for (let offset = row * stride; offset < (row + 1) * stride; offset += 4) {
      if (data.readFloatLE(offset) !== 0) {
        changes.push(row);
        break;
      }
    }
  }
  // glTF needs at least one sparse row; a still target stores a zero row 0.
  if (!changes.length) changes.push(0);
  const componentType = count <= 256 ? 5121 : count <= 65536 ? 5123 : 5125;
  const IndexArray = { 5121: Uint8Array, 5123: Uint16Array, 5125: Uint32Array }[componentType];
  const changedRows = Buffer.alloc(changes.length * stride);
  for (const [row, index] of changes.entries()) data.copy(changedRows, row * stride, index * stride, (index + 1) * stride);
  return {
    changes: changes.length,
    componentType,
    indices: planView(bytesOf(IndexArray.from(changes)), undefined, changes.length,
      componentType === 5121 ? undefined : 'INDICES'),
    values: planView(changedRows, undefined, changes.length, 'ATTRIBUTES'),
  };
}

function vertexKeys(surface) {
  const { attributes, count } = surface;
  const positions = attributes.POSITION.data;
  const normals = attributes.NORMAL.data;
  const uvs = attributes.TEXCOORD_0.data;
  return Array.from({ length: count }, (_, i) => {
    const position = positions.toString('latin1', i * 12, (i + 1) * 12);
    const withNormal = position + normals.toString('latin1', i * 12, (i + 1) * 12);
    return [withNormal + uvs.toString('latin1', i * 8, (i + 1) * 8), withNormal, position];
  });
}

function matchRows(surface, base) {
  const keys = surface.keys ??= vertexKeys(surface);
  const baseKeys = base.keys ??= vertexKeys(base);
  const remap = new Int32Array(surface.count).fill(-1);
  const used = new Uint8Array(surface.count);
  for (let layer = 0; layer < 3; layer++) {
    const byKey = new Map();
    for (let row = surface.count - 1; row >= 0; row--) {
      if (used[row]) continue;
      const key = baseKeys[row][layer];
      if (!byKey.has(key)) byKey.set(key, []);
      byKey.get(key).push(row);
    }
    for (let row = 0; row < surface.count; row++) {
      if (remap[row] !== -1) continue;
      const slot = byKey.get(keys[row][layer])?.pop();
      if (slot === undefined) continue;
      remap[row] = slot;
      used[slot] = 1;
    }
  }
  let next = 0;
  for (let row = 0; row < surface.count; row++) {
    if (remap[row] !== -1) continue;
    while (used[next]) next++;
    remap[row] = next++;
  }
  return remap;
}

function deduplicate(surface) {
  const keys = surface.keys ??= vertexKeys(surface);
  const unique = new Map();
  const remap = new Uint32Array(surface.count);
  for (const [row, [key]] of keys.entries()) {
    if (!unique.has(key)) unique.set(key, unique.size);
    remap[row] = unique.get(key);
  }
  return { remap, count: unique.size };
}

function planSurface(surface, remap, count, base) {
  const attributes = {};
  let cost = 0;
  for (const [name, { data, stride }] of Object.entries(surface.attributes)) {
    const ordered = remap ? records(data, surface.count, stride, remap).subarray(0, count * stride) : data;
    const dense = planView(ordered, arrayBuffer, count, 'ATTRIBUTES');
    const plan = base ? sparsePlan(ordered, count, stride, base.attributes[name], dense) : dense;
    attributes[name] = plan;
    cost += plan.cost;
  }
  let indices;
  if (surface.indices || remap) {
    const Ctor = count <= 65536 ? Uint16Array : Uint32Array;
    const ordered = remap ? (surface.indices
      ? Ctor.from(surface.indices, index => remap[index]) : Ctor.from(remap)) : surface.indices;
    indices = indexPlan(ordered, bytesOf(ordered));
    indices.count = ordered.length;
    indices.componentType = ordered instanceof Uint16Array ? 5123 : 5125;
    cost += indices.cost;
  }
  return { attributes, indices, count, cost };
}

/** Pack the estate exporter’s tightly packed geometry while preserving every ordered triangle corner. */
export function packEstateGeometry(gltf, bin) {
  if (gltf.extensionsUsed?.includes(meshopt) || gltf.accessors.some(accessor => accessor.sparse)) {
    throw new Error('Estate packing expects dense source geometry');
  }
  const input = decodeViews(gltf, bin);
  const output = writeViews(gltf);
  const read = accessor => input[accessor.bufferView];
  const used = new Set();
  const surfaces = gltf.meshes.flatMap(mesh => mesh.primitives).map((primitive, order) => {
    const attributes = Object.fromEntries(Object.entries(primitive.attributes).map(([name, index]) => {
      const accessor = gltf.accessors[index];
      used.add(index);
      return [name, { data: read(accessor), stride: read(accessor).length / accessor.count }];
    }));
    const [position, index] = [gltf.accessors[primitive.attributes.POSITION], gltf.accessors[primitive.indices]];
    let indices;
    if (index) {
      used.add(primitive.indices);
      const data = read(index);
      const IndexArray = index.componentType === 5123 ? Uint16Array : Uint32Array;
      indices = new IndexArray(data.buffer, data.byteOffset, index.count);
    }
    return { primitive, attributes, indices, order, count: position.count };
  });
  surfaces.sort((a, b) => b.count - a.count);
  const anchors = [];
  for (const surface of surfaces) {
    const targets = surface.primitive.targets;
    if (targets) {
      // Morph targets address the base rows, so a morphed surface keeps its own row order.
      for (const target of targets) {
        for (const index of Object.values(target)) {
          const accessor = gltf.accessors[index];
          const data = read(accessor);
          const plan = targetPlan(data, accessor.count, data.length / accessor.count);
          used.add(index);
          delete accessor.bufferView;
          delete accessor.byteOffset;
          accessor.sparse = { count: plan.changes,
            indices: { bufferView: output.add(plan.indices), componentType: plan.componentType },
            values: { bufferView: output.add(plan.values) } };
        }
      }
    }
    let best = planSurface(surface, undefined, surface.count);
    if (!targets && (!surface.indices || (gltf.scenes.length === 1 && surfaces.length < 5))) {
      const unique = deduplicate(surface);
      if (unique.count < surface.count) {
        const candidate = planSurface(surface, unique.remap, unique.count);
        if (candidate.cost < best.cost) best = candidate;
      }
    }
    const anchor = anchors.reduce((closest, candidate) => !closest ||
      Math.abs(candidate.order - surface.order) < Math.abs(closest.order - surface.order) ? candidate : closest, undefined);
    if (anchor && surface.indices && !targets) {
      const remap = matchRows(surface, anchor);
      const candidate = planSurface(surface, remap, surface.count, anchor);
      if (candidate.cost < best.cost) best = candidate;
    }
    // A sparse accessor must reference a dense bufferView. Keep each anchor's original count and index layout.
    if (!targets && Object.values(best.attributes).every(plan => !plan.base) && best.count === surface.count) {
      if (Object.entries(best.attributes).every(([name, plan]) => plan.data === surface.attributes[name].data)) {
        anchors.push({ ...surface, attributes: best.attributes });
      }
    }
    for (const [name, plan] of Object.entries(best.attributes)) {
      const accessor = gltf.accessors[surface.primitive.attributes[name]];
      accessor.count = best.count;
      accessor.bufferView = output.add(plan.base ?? plan);
      if (plan.changes) {
        accessor.sparse = { count: plan.changes,
          indices: { bufferView: output.add(plan.indices), componentType: plan.componentType },
          values: { bufferView: output.add(plan.values) } };
      }
    }
    if (best.indices) {
      const { count, componentType } = best.indices;
      const entry = { bufferView: output.add(best.indices), componentType, count, type: 'SCALAR' };
      if (surface.primitive.indices === undefined) surface.primitive.indices = gltf.accessors.push(entry) - 1;
      else gltf.accessors[surface.primitive.indices] = entry;
      used.add(surface.primitive.indices);
    }
  }
  for (const [index, accessor] of gltf.accessors.entries()) {
    if (!used.has(index)) accessor.bufferView = output.add(planView(read(accessor)));
  }
  for (const image of gltf.images) image.bufferView = output.add(planView(input[image.bufferView]));
  return output.finish();
}
