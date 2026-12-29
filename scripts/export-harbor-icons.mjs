import { existsSync } from 'node:fs';
import sharp from 'sharp';

// The hand-painted sheets have transparent gutters. Slice at those gutters,
// then resample each tile separately so neighbours cannot bleed into its mipmap.
const sheets = [
  ['actions', 2, ['harbor-cancel', 'harbor-retrieve', 'harbor-rotate', 'harbor-confirm']],
  ['delete', 2, ['harbor-delete', null, null, null], 'actions'],
  ['lines', 2, ['harbor-lines', null, null, null]],
  ['park', 5, [
    'build', 'garden', 'fountain', 'bench', 'lamp',
    'pine', 'windmill', 'cherry', 'maple', 'willow',
    'oak', 'cypress', 'topiary', 'roseArch', 'gazebo',
    'pergola', 'swing', 'picnic', 'well', 'pond',
    'bridge', 'rockery', 'statue', 'path', 'crossroads',
  ].map(id => 'harbor-' + id)],
  ['town', 4, [
    'menu-field', 'menu-livestock', 'menu-fish', 'menu-mine',
    null, null, 'menu-warehouse', 'menu-merchant',
    'menu-research', 'menu-operations', 'menu-tasks', null,
    'harbor-test', 'menu-map', null, 'menu-catalog',
  ]],
  // Export these replacements with town, or by sheet name on their own.
  ['production-orders', 2, [
    'menu-processing', 'menu-refining',
    'menu-orders', null,
  ], 'town'],
  ['menu-house', 1, ['menu-house'], 'town', 'menu-house.png'],
  // One picture each (assets/source/ui-icons/entertainment-house-icons-prompts.md).
  ...['house-type-studio-cabin', 'house-type-villa', 'house-type-villa-luxury', 'house-type-villa-palace']
    .map(id => [id, 1, [id], 'entertainment-house', id + '.png']),
  ['house-1', 2, [
    'house-exit', 'house-decorate',
    'house-rotate-left', 'house-rotate-right',
  ], 'house', 'house-icons-1.png'],
  ['house-2', 2, [
    'house-wall-full', 'house-wall-half',
    'house-wall-low', 'house-reset-view',
  ], 'house', 'house-icons-2.png'],
  ['house-3', 2, [
    'house-light-on', 'house-light-off',
    'house-apply-all', null,
  ], 'house', 'house-icons-3.png'],
  ['house-map-actions', 2, [
    'harbor-house-edit', 'harbor-house-enter',
    null, null,
  ], 'house', 'house-map-actions.png'],
  ['house-name-exit', 2, ['harbor-house-rename', 'house-exit', null, null], 'house', 'house-name-exit.png'],
  ['house-roof-color', 2, ['harbor-house-roof-color', null, null, null], 'house', 'house-roof-color.png'],
];

const target = process.argv[2];
for (const [name, count, ids, group, file] of sheets) {
  if (target && target !== name && target !== group) continue;
  const source = 'assets/source/ui-icons/raw/' + (file ?? 'harbor-' + name + '.png');
  if (group === 'entertainment-house' && !existsSync(source)) {
    console.log('missing: ' + source);
    continue;
  }
  const sheet = sharp(source);
  const {width, height} = await sheet.metadata();
  const x = i => Math.round(i * width / count);
  const y = i => Math.round(i * height / count);
  for (const [index, id] of ids.entries()) {
    if (!id) continue;
    const u = index % count, v = Math.floor(index / count);
    const left = x(u), top = y(v);
    await sheet.clone().extract({left, top, width:x(u+1)-left, height:y(v+1)-top})
      .resize(96, 96, { fit: 'contain', background: '#00000000' })
      .webp({quality:70, alphaQuality:100})
      .toFile('public/ui-icons/' + id + '.webp');
  }
}
