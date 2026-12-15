// Static art contact sheets only. No Pixi or WebGL scene is run here.
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';
import { cropSurface, fieldScenePaths, hasSprinkler, lotusWaterline, paddyOpacity } from '../src/content/crop-surface.js';
import { sceneVariantPath, sceneVariants } from '../src/view/scene-weather.js';

const directory = 'assets/plot/reviews/surfaces';
await mkdir(directory, { recursive: true });
const manifest = { note: '证据图仅本地保存', sources: {}, published: {}, sheets: {} };
const digest = async path => createHash('sha256').update(await readFile(path)).digest('hex');
const blank = (width, height) => sharp({ create: { width, height, channels: 4, background: '#00000000' } });
const crops = JSON.parse(await readFile('src/content/crop-visuals.runtime.json', 'utf8'));
const pathFor = (path, variant) => 'public/' + sceneVariantPath(path, variant);
const variants = ['day', ...sceneVariants];
for (const file of ['scripts/export-crop-surfaces.mjs', 'src/content/crop-visuals.json']) {
  manifest.sources[file] = await digest(file);
}
for (const name of ['orchard', 'paddy-bed', 'paddy-water']) {
  const file = name === 'paddy-water' ? 'scripts/paddy-tiles.mjs' : 'assets/plot/surfaces/' + name + '.png';
  manifest.sources[file] = await digest(file);
  for (const variant of variants) {
    const path = pathFor('art/plot/' + name + '.webp', variant);
    manifest.published[path] = await digest(path);
  }
}
async function sheet(name, images, columns, width, height) {
  const output = directory + '/' + name + '.png';
  await blank(width * columns, height * Math.ceil(images.length / columns)).composite(
    images.map((input, i) => ({ input, left: (i % columns) * width, top: Math.floor(i / columns) * height }))
  ).png().toFile(output);
  manifest.sheets[output] = await digest(output);
}
async function surface(name, variant) {
  const paths = fieldScenePaths[name];
  const layers = [{ input: pathFor(paths.ground, variant) }];
  if (paths.water) {
    const water = await sharp(pathFor(paths.water, variant)).ensureAlpha()
      .linear([1, 1, 1, paddyOpacity], [0, 0, 0, 0]).png().toBuffer();
    layers.push({ input: water });
  }
  return sharp(pathFor(paths.sky, variant)).composite(layers).png().toBuffer();
}
const day = {}, weather = [], close = [];
for (const name of ['orchard', 'paddy']) {
  for (const variant of variants) {
    const image = await surface(name, variant);
    weather.push(image);
    if (variant === 'day') {
      day[name] = image;
      close.push(await sharp(image).extract({ left: 96, top: 107, width: 128, height: 128 })
        .resize(384, 384, { kernel: 'nearest' }).png().toBuffer());
    }
  }
}
await sheet('weather', weather, 3, 320, 320);
await sheet('paddy', [day.paddy], 1, 320, 320);
await sheet('detail', close, 2, 384, 384);
const cards = [];
for (const id of ['C05', 'C69', 'C13', 'C14', 'C22']) {
  const { roots, stages } = crops[id];
  const name = cropSurface(id);
  for (const [index, stage] of stages.entries()) {
    const layers = [];
    const lotus = id === 'C22' && index === 3;
    const visible = lotus ? lotusWaterline : stage.height;
    if (name === 'orchard') {
      const soil = roots.map(({x, y, scale}) =>
        `<ellipse cx="${x}" cy="${y}" rx="${11*scale}" ry="${3.4*scale}" />`).join('');
      layers.push({ input: Buffer.from(`<svg width="320" height="320"><g fill="#89532b" opacity=".8">${soil}</g></svg>`) });
    }
    const plant = await sharp('public/' + stage.path)
      .extract({ left: 0, top: 0, width: stage.width, height: visible }).png().toBuffer();
    let sprinkler = hasSprinkler(id);
    for (const root of [...roots].sort((a,b) => a.y-b.y || a.x-b.x)) {
      if (root.y >= 191 && sprinkler) {
        for (const part of ['base', 'ne']) layers.push({ input: 'public/art/plot/sprinkler-' + part + '.webp', left: 128, top: 140 });
        sprinkler = false;
      }
      const scale = Math.min(stage.baseScale * root.scale, root.maxHeight / stage.height);
      const w = Math.max(1, Math.round(stage.width * scale)), h = Math.max(1, Math.round(visible * scale));
      const x = Math.round(root.x - stage.anchorX * scale), y = Math.round(root.y - (lotus ? visible-1 : stage.anchorY) * scale);
      const input = await sharp(plant).resize(w,h,{ kernel: 'nearest', fit: 'fill' }).png().toBuffer();
      layers.push({ input, left: x, top: y });
    }
    const image = await sharp(day[name]).composite(layers).png().toBuffer();
    cards.push(await sharp(image).resize(138,138,{ kernel: 'nearest' })
      .extract({ left: 4, top: 0, width: 130, height: 138 }).png().toBuffer());
  }
}
await sheet('cards', cards, 4, 130, 138);
await writeFile('docs/art-reviews/crop-surfaces.json', JSON.stringify(manifest, null, 2) + '\n');
