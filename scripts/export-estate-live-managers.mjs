import { mkdir, writeFile } from 'node:fs/promises';
import { createEstateGlb } from './estate-live-glb.mjs';
import {
  drawManager, drawMerchantWaveBase, drawMerchantWaveForearm, drawMerchantWaveUpper, merchantWaveArm,
  merchantWaveElbow, merchantWaveForearmRotation, merchantWavePhases,
} from '../assets/source/art/estate-managers/model.mjs';
import {
  drawEstateManagerActionPart, estateManagerActionFrames, estateManagerActionName,
  estateManagerActionPose, estateManagerActionsByRole,
} from '../assets/source/art/estate-managers/actions.mjs';
import { farmProfiles } from '../assets/source/art/estate-managers/profiles-farm.mjs';
import { townProfiles } from '../assets/source/art/estate-managers/profiles-town.mjs';

const [upstream, ...wanted] = process.argv.slice(2);
if (!upstream) {
  throw new Error('Usage: node scripts/export-estate-live-managers.mjs <ink-studio-checkout> [manager IDs...]');
}

const profiles = [...farmProfiles, ...townProfiles];
const selected = new Set(wanted);
for (const id of selected) {
  if (!profiles.some(profile => profile.id === id)) throw new Error(`Unknown estate manager: ${id}`);
}

const output = new URL('../public/art/estate-live-managers/', import.meta.url);
const phases = [null, 0, 1 / 6, 2 / 6, 3 / 6, 4 / 6, 5 / 6, 'reach'];
const compactTransform = vector => vector?.map(value => Math.round(value * 100000) / 100000);
await mkdir(output, { recursive: true });

for (const profile of profiles) {
  if (selected.size && !selected.has(profile.id)) continue;
  const { doc, addSurface, finish } = createEstateGlb(upstream);
  const posePhases = profile.id.startsWith('merchant-') ? [...phases, ...merchantWavePhases] : phases;
  const nodes = posePhases.map((phase, index) => {
    const name = index < phases.length ? `Pose ${index}` : phase;
    const mesh = addSurface(name, { draw: ink => drawManager({ ...ink, litByScene: true }, profile, phase) }, {
      atlasSize: [256, 1024],
    });
    return doc.add('nodes', { name, mesh });
  });
  const role = profile.id.replace(/-(female|male)$/, '');
  const sharedMeshes = new Map();
  const idleMesh = doc.gltf.nodes[nodes[0]].mesh;
  for (const kind of estateManagerActionsByRole[role] ?? []) {
    for (const frame of estateManagerActionFrames[kind].keys()) {
      const name = estateManagerActionName(kind, frame);
      const pose = estateManagerActionPose(profile, name);
      if (!pose) {
        nodes.push(doc.add('nodes', { name, mesh: idleMesh }));
        continue;
      }
      const children = pose.map(({ part, translation, rotation, scale }) => {
        let mesh = sharedMeshes.get(part);
        if (mesh === undefined) {
          mesh = addSurface(part, { draw: ink => drawEstateManagerActionPart({ ...ink, litByScene: true }, profile, part) }, {
            atlasSize: [128, 256],
          });
          sharedMeshes.set(part, mesh);
        }
        return doc.add('nodes', {
          mesh, translation: compactTransform(translation), rotation: compactTransform(rotation),
          scale: compactTransform(scale),
        });
      });
      nodes.push(doc.add('nodes', { name, children }));
    }
  }
  if (profile.id.startsWith('merchant-')) {
    // Smooth waving: body without the waving arm, fixed upper arm, and a forearm turned about the elbow pivot.
    const { shoulder, colors } = merchantWaveArm(profile);
    const lit = ink => ({ ...ink, litByScene: true });
    const base = addSurface('Wave base', { draw: ink => drawMerchantWaveBase(lit(ink), profile) }, { atlasSize: [256, 1024] });
    const upper = addSurface('Wave upper', { draw: ink => drawMerchantWaveUpper(lit(ink), shoulder, colors) }, {
      atlasSize: [128, 256],
    });
    const forearm = addSurface('Wave forearm', { draw: ink => drawMerchantWaveForearm(lit(ink), shoulder, colors) }, {
      atlasSize: [128, 256],
    });
    nodes.push(
      doc.add('nodes', { name: 'Wave base', mesh: base }),
      doc.add('nodes', { name: 'Wave upper', mesh: upper }),
      doc.add('nodes', {
        name: 'Wave forearm', mesh: forearm, translation: compactTransform(merchantWaveElbow(shoulder)),
        rotation: compactTransform(merchantWaveForearmRotation(-0.06)),
      }),
    );
  }
  // A standard viewer opens the idle pose. The estate runtime selects Poses and switches visibility.
  doc.gltf.scenes[0] = { name: 'Idle', nodes: [nodes[0]] };
  doc.add('scenes', { name: 'Poses', nodes });

  const glb = finish();
  await writeFile(new URL(`${profile.id}.glb`, output), glb);
  console.log(`public/art/estate-live-managers/${profile.id}.glb (${glb.length} bytes)`);
}
