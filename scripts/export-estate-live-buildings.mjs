import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createEstateGlb } from './estate-live-glb.mjs';
import { projectEstateArtBounds, projectEstateOccluders } from './estate-shadow-geometry.mjs';
import { models as civic, liveParts as civicLiveParts } from '../assets/source/art/estate-ink/scenes/civic.mjs';
import { models as rural, liveParts as ruralLiveParts } from '../assets/source/art/estate-ink/scenes/rural.mjs';
import { models as industry, liveParts as industryLiveParts } from '../assets/source/art/estate-ink/scenes/industry.mjs';

const [upstream] = process.argv.slice(2);
if (!upstream) throw new Error('Usage: node scripts/export-estate-live-buildings.mjs <ink-studio-checkout>');

const root = new URL('../', import.meta.url);
const output = new URL('public/art/estate-live/', root);
const manifestPath = new URL('assets/source/art/estate-ink/manifest.json', root);
const registration = JSON.parse(await readFile(manifestPath, 'utf8'));
const models = { ...civic, ...rural, ...industry };
const liveParts = { ...civicLiveParts, ...ruralLiveParts, ...industryLiveParts };
const buildingMetadata = {};
const expandedBuildings = new Set(['tasks', 'orders', 'warehouse', 'field', 'livestock', 'fish']);
await mkdir(output, { recursive: true });

for (const [id, model] of Object.entries(models)) {
  const { face, dy } = registration.release[id];
  const { target, yaw, pitch, dist, fov } = registration.facilities[id][face].camera;
  const file = `art/estate-live/${id}.glb`;
  const metadata = { file, camera: { target, yaw, pitch, dist, fov }, offsetY: dy };
  buildingMetadata[id] = metadata;

  // The mill keeps the established exporter for its animated water wheel and door.
  if (id === 'processing') {
    metadata.doors = [{ label: 'Mill door', angle: -0.51 * Math.PI }];
    continue;
  }

  const { doc, addSurface, finish } = createEstateGlb(upstream);
  const { structure = model, doors = [], passage, clearAt, reachAt, defaultOpen } = liveParts[id] ?? {};
  const shadowGeometry = expandedBuildings.has(id) ? { occluders: [] } : undefined;
  function addNode(name, surface, pivot, options) {
    const mesh = addSurface(name, surface, pivot ? { origin: pivot, atlasSize: [128, 256], ...options } : options);
    const node = doc.add('nodes', { name, mesh, ...(pivot && { translation: pivot }) });
    doc.gltf.scenes[0].nodes.push(node);
  }

  addNode(`${id} structure`, structure, undefined, { shadowGeometry, onPositions(positions) {
    metadata.artBounds = projectEstateArtBounds(positions, metadata.camera, registration.canvas, dy);
  } });
  for (const door of doors) addNode(door.label, door, door.pivot);
  if (doors.length) metadata.doors = doors.map(({ label, angle, axis, travel, hideAt }) => ({
    label, angle, axis, travel, hideAt,
  }));
  if (passage) metadata.passage = { points: passage, clearAt, reachAt };
  if (defaultOpen) metadata.defaultOpen = true;
  const solarOccluders = model.shadow?.() ?? shadowGeometry;
  if (solarOccluders) metadata.shadow = projectEstateOccluders(solarOccluders, metadata.camera, registration.canvas);

  const bytes = finish();
  await writeFile(new URL(`${id}.glb`, output), bytes);
  console.log(`public/${file} (${bytes.length} bytes)`);
}

const registrations = Object.entries(buildingMetadata).map(([id, { shadow, ...building }]) => {
  const fields = Object.entries(building).map(([key, value]) =>
    `    ${JSON.stringify(key)}: ${JSON.stringify(value, null, 2).replaceAll('\n', '\n    ')}`);
  if (shadow) {
    const { occluders, ...dimensions } = shadow;
    const triangles = occluders.map(triangle => `        ${JSON.stringify(triangle)}`).join(',\n');
    fields.push(`    "shadow": {\n      "width": ${dimensions.width},\n      "height": ${dimensions.height},\n      "groundReceiverHeight": ${dimensions.groundReceiverHeight},\n      "occluders": [\n${triangles}\n      ]\n    }`);
  }
  return `  ${JSON.stringify(id)}: {\n${fields.join(',\n')}\n  }`;
});
await writeFile(new URL('src/content/estate-live-buildings.json', root), `{\n${registrations.join(',\n')}\n}\n`);
