import { mkdir, writeFile } from 'node:fs/promises';
import { createEstateGlb } from './estate-live-glb.mjs';
import { drawManager } from '../assets/source/art/estate-managers/model.mjs';
import {
  drawMerchantBedTransition, drawPackedMerchantCamp, drawSleepingMerchant,
} from '../assets/source/art/estate-managers/merchant-sleep.mjs';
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
await mkdir(output, { recursive: true });

for (const profile of profiles) {
  if (selected.size && !selected.has(profile.id)) continue;
  const { doc, addSurface, finish } = createEstateGlb(upstream);
  const nodes = phases.map((phase, index) => {
    const name = `Pose ${index}`;
    const mesh = addSurface(name, { draw: ink => drawManager({ ...ink, litByScene: true }, profile, phase) }, {
      atlasSize: [256, 1024],
    });
    return doc.add('nodes', { name, mesh });
  });
  if (profile.id.startsWith('merchant-')) {
    const surface = (name, draw) => addSurface(name, { draw: ink => draw({ ...ink, litByScene: true }) }, {
      atlasSize: [256, 1024],
    });
    const append = (name, mesh) => nodes.push(doc.add('nodes', { name, mesh }));
    const sleeping = surface('Pose 8', ink => drawSleepingMerchant(ink, profile));
    const standingAtCamp = surface('Pose 9', ink => drawMerchantBedTransition(ink, profile, 'entry', 0));
    append('Pose 8', sleeping);
    for (const sequence of ['entry', 'wake']) {
      for (let frame = 0; frame < 12; frame++) {
        const name = 'Pose ' + nodes.length;
        let mesh;
        if (sequence === 'entry' && frame === 0 || sequence === 'wake' && frame === 11) mesh = standingAtCamp;
        else if (sequence === 'entry' && frame === 11 || sequence === 'wake' && frame === 0) mesh = sleeping;
        else mesh = surface(name, ink => drawMerchantBedTransition(ink, profile, sequence, frame / 11));
        append(name, mesh);
      }
    }
    append('Camp Packed', surface('Camp Packed', drawPackedMerchantCamp));
  }

  // A standard viewer opens the idle pose. The estate runtime selects Poses and switches visibility.
  doc.gltf.scenes[0] = { name: 'Idle', nodes: [nodes[0]] };
  doc.add('scenes', { name: 'Poses', nodes });

  const glb = finish();
  await writeFile(new URL(`${profile.id}.glb`, output), glb);
  console.log(`public/art/estate-live-managers/${profile.id}.glb (${glb.length} bytes)`);
}
