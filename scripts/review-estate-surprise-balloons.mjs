import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

// Static art-review evidence. This script does not load game modules.
const root = new URL('../', import.meta.url);
const out = 'assets/source/ui-icons/reviews/estate-surprises';
const colors = ['red', 'blue', 'gold'];
const source = 'assets/source/estate/raw/surprise-balloons.png';
const prompts = 'assets/source/estate/surprise-balloons-prompts.md';
const asset = (name) => `public/art/estate/${name}.webp`;
const spritePaths = colors.map((color) => asset(`surprise-balloon-${color}`));
const terrain = [
  { path: asset('background'), top: 224 },
  { path: asset('background-bottom'), top: 2102 },
  { path: asset('background-top'), top: 0 },
];
const sign = asset('sign');
const sha256 = (data) => createHash('sha256').update(data).digest('hex');
const sources = await Promise.all([source, prompts, ...spritePaths, ...terrain.map(({ path }) => path), sign]
  .map(async (path) => ({ path, sha256: sha256(await readFile(new URL(path, root))) })));
const image = (path) => sharp(fileURLToPath(new URL(path, root)));
const blank = (width, height, background) => sharp({ create: { width, height, channels: 4, background } });
const nearest = { fit: 'fill', kernel: 'nearest' };
const reviewImages = [];
await mkdir(new URL(`${out}/`, root), { recursive: true });

async function save(name, buffer, purpose) {
  const path = `${out}/${name}.png`;
  await writeFile(new URL(path, root), buffer);
  reviewImages.push({ path, sha256: sha256(buffer), purpose });
}

async function pngs(width, height) {
  return Promise.all(spritePaths.map((path) => image(path).resize(width, height, nearest).png().toBuffer()));
}

function row(layers, left, top, spacing) {
  return layers.map((input, index) => ({ input, left: left + index * spacing, top }));
}

const original = await image(source).flatten({ background: '#8396a0' }).png().toBuffer();
await save('source', original, 'Exact source PNG flattened over slate at its full canvas resolution.');

const skinDetail = await pngs(192, 288);
const woodPlaque = await image(sign).resize({ width: 192, kernel: 'nearest' }).png().toBuffer();
const spriteProof = await blank(844, 312, '#8396a0').composite([
  ...row(skinDetail, 12, 12, 208), { input: woodPlaque, left: 636, top: 124 },
]).png().toBuffer();
await save('skin-detail', spriteProof, 'Final 96×144 WebP files at 2× nearest-neighbor and the existing sign on the same neutral background.');

const pixels = await Promise.all(spritePaths.map((path) => image(path).ensureAlpha().raw()
  .toBuffer({ resolveWithObject: true })));
const pixelEvidence = pixels.map(({ data, info: { width, height } }, index) => {
  const bounds = { left: width, top: height, right: -1, bottom: -1 };
  let alphaDifferencesFromRed = 0;
  let lowerRgbDifferencesFromRed = 0;
  let lowerRgbPeakDifference = 0;
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const offset = (y * width + x) * 4;
      if (data[offset + 3] !== pixels[0].data[offset + 3]) alphaDifferencesFromRed += 1;
      if (data[offset + 3] === 0) continue;
      bounds.left = Math.min(bounds.left, x);
      bounds.top = Math.min(bounds.top, y);
      bounds.right = Math.max(bounds.right, x);
      bounds.bottom = y;
      if (y < 85) continue;
      const delta = Math.max(...[0, 1, 2].map((channel) =>
        Math.abs(data[offset + channel] - pixels[0].data[offset + channel])));
      if (delta > 0) lowerRgbDifferencesFromRed += 1;
      lowerRgbPeakDifference = Math.max(lowerRgbPeakDifference, delta);
    }
  }
  return { color: colors[index], width, height, bounds, alphaDifferencesFromRed, lowerRgbDifferencesFromRed, lowerRgbPeakDifference };
});

const joinedTerrain = await blank(816, 2326, '#1b2632').composite(await Promise.all(terrain.map(async ({ path, top }) => ({
  input: await image(path).png().toBuffer(), left: 0, top,
})))).png().toBuffer();
const map = await sharp(joinedTerrain).resize(320, 912, nearest).png().toBuffer();
await save('map-reference', map, 'Current painted map terrain, assembled from the three release strips at a 320 logical-pixel map width.');

const inMap = await pngs(32, 48);
const plaque = await image(sign).resize({ width: 72, kernel: 'nearest' }).png().toBuffer();
const view = { left: 0, top: 170, width: 320, height: 372 };
const patches = [{ left: 49, top: 74 }, { left: 145, top: 238 }, { left: 241, top: 288 }];
for (const { name, tint } of [
  { name: 'day', tint: [1, 1, 1] },
  { name: 'night', tint: [0.37, 0.46, 0.68] },
]) {
  // Terrain tint corresponds to the full day/night presets in estate-day-cycle.js.
  const backdrop = await sharp(map).extract(view).removeAlpha().linear(tint, [0, 0, 0]).png().toBuffer();
  const examples = inMap.map((input, index) => ({ input, ...patches[index] }));
  const mapProof = await sharp(backdrop).composite([{ input: plaque, left: 125, top: 153 }, ...examples]).png().toBuffer();
  await save(`map-${name}-32x48`, mapProof, 'Three 32×48 balloon canvases over current terrain, with the sign as a style reference.');
  const enlarged = await Promise.all(patches.map(async ({ left, top }) => sharp(mapProof)
    .extract({ left: left - 12, top: top - 12, width: 56, height: 72 }).png().toBuffer()
    .then((crop) => sharp(crop).resize(224, 288, nearest).png().toBuffer())));
  const details = await blank(702, 304, '#8396a0').composite(row(enlarged, 8, 8, 232)).png().toBuffer();
  await save(`map-${name}-4x`, details, 'The same in-map placements enlarged 4× with nearest-neighbor sampling.');
}

console.log(JSON.stringify({ sources, pixelEvidence, reviewImages }, null, 2));
