import { mkdir, writeFile } from 'node:fs/promises';
import { createEstateGlb } from './estate-live-glb.mjs';
import { models as civic, ordersLiveParts, tasksLiveParts } from '../assets/source/art/estate-ink/motion/civic.mjs';
import { models as rural } from '../assets/source/art/estate-ink/motion/rural.mjs';
import {
  mineLiveParts, models as machinery, warehouseLiveParts,
} from '../assets/source/art/estate-ink/motion/industry.mjs';
import {
  ordersSwingHinge, tasksSwingHinge, warehouseChainLinks, warehouseHookDrop,
} from '../assets/source/art/estate-ink/motion/live-poses.mjs';
import { models as effects } from '../assets/source/art/estate-ink/motion/vfx.mjs';
import { models as civicScenes } from '../assets/source/art/estate-ink/scenes/civic.mjs';
import { models as ruralScenes } from '../assets/source/art/estate-ink/scenes/rural.mjs';
import { models as industryScenes } from '../assets/source/art/estate-ink/scenes/industry.mjs';
import { mineTrackFrame } from '../assets/source/art/estate-ink/scenes/mine-track.mjs';
import estate from '../assets/source/art/estate-ink/manifest.json' with { type: 'json' };
import motionCalibration from '../assets/source/art/estate-ink/motion/calibration.json' with { type: 'json' };

const [upstream, ...only] = process.argv.slice(2);
if (!upstream) throw new Error('Usage: node scripts/export-estate-live-motion.mjs <ink-studio-checkout> [motion IDs...]');
// Listed IDs limit which GLBs are written; the motion manifest always lists every part.
const writes = id => !only.length || only.includes(id);

const root = new URL('../', import.meta.url);
const output = new URL('public/art/estate-live/motion/', root);
const scenes = { ...civicScenes, ...ruralScenes, ...industryScenes };
const models = { ...civic, ...rural, ...machinery, ...effects };
const placements = {};
const atlasSize = [512, 1024];

const props = {
  operations: { size: 65 / 518, frames: 16 },
  tasks: { size: 94 / 379, frames: 16 },
  livestock: { size: 113 / 470, frames: 12 },
  field: { size: 89 / 458, frames: 20 },
  fish: { size: 64 / 517, frames: 12 },
  warehouse: { size: 106 / 476, frames: 24 },
  orders: { size: 92 / 468, frames: 20 },
};

function cameraFor(id) {
  const { face, footprint } = estate.release[id];
  const camera = estate.facilities[id][face].camera;
  return {
    ...camera,
    footprintWidth: footprint[2] - footprint[0],
    pixelsPerUnit: estate.canvas[1] / (2 * camera.dist * Math.tan(camera.fov / 2)),
  };
}

function register(id, site, anchor, spriteScale, extras = {}) {
  const model = models[id];
  const view = cameraFor(site);
  const angle = view.yaw - (model.yaw ?? view.yaw);
  const scale = motionCalibration[id].pixelsPerUnit * spriteScale / view.pixelsPerUnit;
  const location = scenes[site].anchors[anchor];
  return { id, position: [...location], yaw: angle, scale, ...extras };
}

function baseName(id) {
  return 'art/estate-live/motion/' + id + '.glb';
}

function poseRecord(id, frames) {
  const walkFrames = models[id].walkFrames ?? 0;
  return { path: baseName(id), frames, ...(walkFrames ? { walkFrames } : {}) };
}

async function savePoses(id, frames, origin = models[id].anchor) {
  const record = poseRecord(id, frames);
  if (!writes(id)) return record;
  const { doc, addSurface, finish } = createEstateGlb(upstream);
  const model = models[id];
  const scene = doc.gltf.scenes[0];
  function addPoses(draw, count, offset = 0) {
    for (let index = 0; index < count; index++) {
      const phase = index / count;
      const name = 'Pose ' + (offset + index);
      const mesh = addSurface(name, { draw: m => draw(m, phase) }, { origin, atlasSize, unlit: id === 'smoke' });
      scene.nodes.push(doc.add('nodes', { name, mesh }));
    }
  }
  addPoses(model.draw, frames);
  if (record.walkFrames) addPoses(model.drawWalk, record.walkFrames, frames);
  await writeFile(new URL(id + '.glb', output), finish());
  return record;
}

// Frames 0..frames-1 sample `draw`, then walk frames sample `drawWalk`; the map blends neighbours.
async function saveMorph(id, frames) {
  const record = poseRecord(id, frames);
  if (!writes(id)) return record;
  const { doc, addMorphSurface, finish } = createEstateGlb(upstream);
  const model = models[id];
  const samples = (draw, count) => Array.from({ length: count }, (_, index) => ({
    draw: m => draw(m, index / count),
  }));
  const poses = [...samples(model.draw, frames), ...samples(model.drawWalk, record.walkFrames ?? 0)];
  const mesh = addMorphSurface('Motion', poses, { origin: model.anchor, atlasSize });
  doc.gltf.scenes[0].nodes.push(doc.add('nodes', { name: 'Motion', mesh }));
  await writeFile(new URL(id + '.glb', output), finish());
  return record;
}

const minus = (a, b) => a.map((value, axis) => value - b[axis]);
const offset = translation => translation.some(Boolean) ? { translation } : {};

// A part's mesh holds its vertices relative to `origin`.
function partNode(doc, addSurface, name, draw, origin, extra = {}) {
  const mesh = addSurface(name, { draw }, { origin, atlasSize });
  return doc.add('nodes', { name, mesh, ...extra });
}

// A rest-pose mount plus a hanging part drawn about the hinge. The map turns `<label> twist` about
// Y, then `<label> swing` about Z; extra twist children ride with the hanging part.
async function saveSwing(id, frames, label, { mount, hanging }, hinge, extras = () => []) {
  const record = poseRecord(id, frames);
  if (!writes(id)) return record;
  const { doc, addSurface, finish } = createEstateGlb(upstream);
  const { anchor } = models[id];
  const part = (name, draw, origin) => partNode(doc, addSurface, name, draw, origin);
  const mountNode = part(label + ' mount', mount, anchor);
  const children = [part(label + ' hanging', hanging, hinge),
    ...extras((name, draw) => part(name, draw, hinge))];
  const twist = doc.add('nodes', { name: label + ' twist', children });
  const swing = doc.add('nodes', { name: label + ' swing', ...offset(minus(hinge, anchor)), children: [twist] });
  doc.gltf.scenes[0].nodes.push(mountNode, swing);
  await writeFile(new URL(id + '.glb', output), finish());
  return record;
}

// The drum turns about the model X axis. Hoist children are drawn with `hookY = 0`, and the map
// lowers the hoist by `hookY` and turns the hook about its pivot.
async function saveWarehouse(frames) {
  const id = 'warehouse';
  const record = poseRecord(id, frames);
  if (!writes(id)) return record;
  const { doc, addSurface, finish } = createEstateGlb(upstream);
  const { anchor } = models[id];
  const center = [0, 0, 0];
  const part = (name, draw, origin = center, extra) => partNode(doc, addSurface, name, draw, origin, extra);
  const posts = part('Warehouse posts', warehouseLiveParts.posts, anchor);
  const drum = part('Warehouse drum', warehouseLiveParts.drum, center, offset(minus(center, anchor)));
  const links = Array.from({ length: warehouseChainLinks }, (_, index) =>
    part('Chain link ' + index, m => warehouseLiveParts.link(m, index)));
  const block = part('Warehouse block', warehouseLiveParts.block);
  const pivot = [0, -warehouseHookDrop, 0];
  const hook = part('Warehouse hook', warehouseLiveParts.hook, pivot, { translation: pivot });
  const hoist = doc.add('nodes', {
    name: 'Warehouse hoist', ...offset(minus(center, anchor)), children: [...links, block, hook],
  });
  doc.gltf.scenes[0].nodes.push(posts, drum, hoist);
  await writeFile(new URL(id + '.glb', output), finish());
  return record;
}

const exporters = {
  operations: frames => saveMorph('operations', frames),
  field: frames => saveMorph('field', frames),
  livestock: frames => saveMorph('livestock', frames),
  tasks: frames => saveSwing('tasks', frames, 'Tasks',
    { mount: tasksLiveParts.mount, hanging: tasksLiveParts.lantern }, tasksSwingHinge,
    pane => Array.from({ length: frames }, (_, index) =>
      pane('Tasks panes ' + index, m => tasksLiveParts.panes(m, index / frames)))),
  orders: frames => saveSwing('orders', frames, 'Orders',
    { mount: ordersLiveParts.mount, hanging: ordersLiveParts.sign }, ordersSwingHinge),
  warehouse: saveWarehouse,
};

await mkdir(output, { recursive: true });
const assets = {};
for (const [id, { size, frames }] of Object.entries(props)) {
  const { width, height } = motionCalibration[id];
  const view = cameraFor(id);
  const motion = register(id, id, 'prop', size * view.footprintWidth / Math.max(width, height));
  if (id === 'fish') {
    motion.position[1] += motion.scale * 0.12 + 0.006;
    motion.orbit = {
      right: [Math.cos(view.yaw), 0, -Math.sin(view.yaw)],
      forward: [Math.sin(view.yaw), 0, Math.cos(view.yaw)],
      lateralRadius: view.footprintWidth * 28 / (517 * view.pixelsPerUnit),
      depthRadius: view.footprintWidth * 12 / (517 * view.pixelsPerUnit * Math.sin(view.pitch)),
    };
  }
  placements[id] = [motion];
  assets[id] = await (exporters[id] ?? (count => savePoses(id, count)))(frames);
}

placements.merchant = [];
for (const [id, anchor, frames] of [
  ['merchant-flag', 'pennant', 12],
  ['merchant-lamp', 'lantern', 16],
]) {
  const { widthFactor, period } = motionCalibration[id];
  const spriteScale = cameraFor('merchant').footprintWidth * widthFactor;
  placements.merchant.push(register(id, 'merchant', anchor, spriteScale, { period }));
  assets[id] = await savePoses(id, frames);
}

{
  const id = 'research-bubbles';
  const view = cameraFor('research');
  placements.research = [register(id, 'research', 'bubbles', view.footprintWidth / 478, {
    period: motionCalibration[id].period,
  })];
  assets[id] = await savePoses(id, 12, [0, 0.62, 0]);
}

{
  const id = 'smoke';
  const { width, height } = motionCalibration[id];
  for (const [site, widthRatio] of [['processing', 0.37], ['refining', 0.34]]) {
    const view = cameraFor(site);
    const smokeUnit = (0.37 / 472) * view.footprintWidth / widthRatio;
    const motion = register(id, site, 'smoke', 88 * smokeUnit / Math.max(width, height), {
      period: 4.4,
      repeats: 3,
      drift: [12 * Math.cos(view.yaw), 20 / Math.cos(view.pitch), -12 * Math.sin(view.yaw)]
        .map(value => value * smokeUnit / view.pixelsPerUnit),
    });
    placements[site] = [motion];
  }
  assets[id] = await savePoses(id, 12);
}

{
  const id = 'mine';
  if (writes(id)) {
    const { doc, addSurface, finish } = createEstateGlb(upstream);
    const scene = doc.gltf.scenes[0];
    function part(name, draw, origin) {
      const mesh = addSurface(name, { draw }, { origin, atlasSize });
      scene.nodes.push(doc.add('nodes', { name, mesh, translation: origin }));
    }
    part('Mine cart', mineLiveParts.chassis);
    part('Cargo', mineLiveParts.cargo, [0, 0.91, -0.68]);
    mineLiveParts.wheels.forEach(({ draw, center }, index) => part('Wheel ' + index, draw, center));
    await writeFile(new URL(id + '.glb', output), finish());
  }
  assets[id] = { path: baseName(id) };
  placements[id] = [{
    id,
    trackStart: mineTrackFrame(0).position,
    trackEnd: mineTrackFrame(1).position,
    yaw: -mineTrackFrame(0).yaw,
    wheelRoll: mineLiveParts.rollRadians,
  }];
}

await writeFile(new URL('src/content/estate-live-motion.json', root),
  JSON.stringify({ assets, placements }, null, 2) + '\n');
for (const [id, { path }] of Object.entries(assets)) if (writes(id)) console.log('public/' + path);
