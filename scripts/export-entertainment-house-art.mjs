// Entertainment and house managers: bust portraits, mahjong full-body portraits and banner backgrounds.
// Run from anywhere: node scripts/export-entertainment-house-art.mjs [--portraits] [--mahjong] [--backgrounds]
// Without options every part runs. Missing background originals are skipped and listed.
import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = fileURLToPath(new URL('../', import.meta.url));
const fromRoot = (path) => resolve(root, path);

// Face centers: middle between the outer edge of the ear and the far cheek, in source pixels.
const roles = [
  { role: 'entertainment', directory: '16_娱乐业管理', name: '娱乐业管理', faceCenters: { female: 536, male: 546 } },
  { role: 'house', directory: '17_房屋管理', name: '房屋管理', faceCenters: { female: 494, male: 484 } },
];
const genders = { female: '女', male: '男' };
const expressions = { smile: '微笑', happy: '高兴', sad: '不高兴', angry: '生气' };
const portraitSource = ({ directory, name }, gender, expression) =>
  `docs/Pixel-Characters-Complete-Pack/立绘/${directory}/${name}_${genders[gender]}_${expressions[expression]}.png`;

const sourceWidth = 1024;
const sourceHeight = 1536;
const bustHeight = 566;
const topPadding = 6;
const inkAlpha = 8;

async function writeImage(image, output) {
  await mkdir(dirname(fromRoot(output)), { recursive: true });
  return image.toFile(fromRoot(output));
}

// Exclusive right and bottom edges of the pixels whose alpha reaches the threshold.
function alphaBounds({ data, info }, threshold, rows = info.height) {
  let left = info.width, top = rows, right = 0, bottom = 0;
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < info.width; x++) {
      if (data[(y * info.width + x) * info.channels + 3] < threshold) continue;
      left = Math.min(left, x);
      right = Math.max(right, x + 1);
      top = Math.min(top, y);
      bottom = Math.max(bottom, y + 1);
    }
  }
  if (right === 0) throw new Error('Image has no visible pixels');
  return { left, top, right, bottom };
}

async function readPortrait(path) {
  const { width, height, hasAlpha } = await sharp(fromRoot(path)).metadata();
  if (!hasAlpha || width !== sourceWidth || height !== sourceHeight) {
    throw new Error(`Expected a ${sourceWidth}x${sourceHeight} RGBA portrait: ${path}`);
  }
  return sharp(fromRoot(path)).raw().toBuffer({ resolveWithObject: true });
}

// Same rule as the other managers: top 566 source rows, columns shared by all four expressions,
// halved by nearest sampling, with 6 transparent rows on top.
async function exportPortraits(entry, gender) {
  const images = [];
  for (const expression of Object.keys(expressions)) {
    images.push([expression, await readPortrait(portraitSource(entry, gender, expression))]);
  }
  const bounds = images.map(([, image]) => alphaBounds(image, 1, bustHeight));
  const left = Math.floor(Math.min(...bounds.map((box) => box.left)) / 2) * 2;
  const right = Math.ceil(Math.max(...bounds.map((box) => box.right)) / 2) * 2;
  const width = (right - left) / 2;
  const height = bustHeight / 2 + topPadding;
  const ink = [];
  for (const [expression, { data, info }] of images) {
    const output = `public/art/managers/portraits/${entry.role}/${gender}-${expression}.webp`;
    const frame = await sharp(data, { raw: info })
      .extract({ left, top: 0, width: right - left, height: bustHeight })
      .resize(width, bustHeight / 2, { kernel: 'nearest' })
      .extend({ top: topPadding, background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .raw().toBuffer({ resolveWithObject: true });
    ink.push(alphaBounds(frame, inkAlpha));
    await writeImage(sharp(frame.data, { raw: frame.info }).webp({ quality: 88, alphaQuality: 100, effort: 6 }), output);
    console.log(`portrait: ${output} ${width}x${height}, source columns ${left}-${right}`);
  }
  return {
    width, height, faceX: (entry.faceCenters[gender] - left) / 2,
    inkLeft: Math.min(...ink.map((box) => box.left)), inkRight: Math.max(...ink.map((box) => box.right)),
  };
}

// Replaces only this script's roles; the text of every other role stays as it is.
async function registerPortraits(metrics) {
  const path = fromRoot('src/content/manager-portraits.json');
  let text = await readFile(path, 'utf8');
  for (const [role, value] of Object.entries(metrics)) {
    const block = `  "${role}": ` + JSON.stringify(value, null, 2).replaceAll('\n', '\n  ');
    const current = new RegExp(`^  "${role}": \\{[\\s\\S]*?^  \\}`, 'm');
    text = current.test(text) ? text.replace(current, block) : text.replace(/\s*\}\s*$/, `,\n${block}\n}\n`);
  }
  JSON.parse(text);
  await writeFile(path, text);
  console.log('portrait metrics:', JSON.stringify(metrics, null, 2));
}

// Same output as the full portraits in export-mahjong-overhaul-art.mjs.
async function exportMahjongPortrait(entry, gender) {
  const image = await readPortrait(portraitSource(entry, gender, 'happy'));
  const { left, top, right, bottom } = alphaBounds(image, 16);
  const output = `public/art/mahjong/full-portraits/${entry.role}/${gender}-happy.webp`;
  const { width, height } = await writeImage(sharp(image.data, { raw: image.info })
    .extract({ left, top, width: right - left, height: bottom - top })
    .resize({ height: 760, kernel: 'lanczos3', withoutEnlargement: true })
    .webp({ quality: 82, alphaQuality: 100 }), output);
  console.log(`mahjong: ${output} ${width}x${height}`);
}

const backgroundVariants = ['dawn', 'sunset', 'night', 'rain-day', 'rain-night'];
const backgroundFiles = ({ role }) => [
  [`assets/source/art/managers/backgrounds/${role}.png`, `public/art/managers/backgrounds/${role}.webp`],
  ...backgroundVariants.map((variant) => {
    const stem = `art/scene-variants/managers/backgrounds/${role}-${variant}`;
    return [`assets/source/${stem}.png`, `public/${stem}.webp`];
  }),
];

async function exportBackgrounds() {
  const missing = [];
  for (const entry of roles) {
    let daySize;
    for (const [source, output] of backgroundFiles(entry)) {
      if (!existsSync(fromRoot(source))) {
        missing.push(source);
        continue;
      }
      const { width, height } = await sharp(fromRoot(source)).metadata();
      if (width < 960 || height < 320) throw new Error(`Background is smaller than 960x320: ${source}`);
      if (Math.abs(width / height - 3) > 0.03) {
        console.warn(`background: ${source} is ${width}x${height}, not 3:1; the longer side is cropped around the center`);
      }
      const size = `${width}x${height}`;
      daySize ??= size;
      if (size !== daySize) console.warn(`background: ${source} is ${size}, the first image of this set is ${daySize}`);
      await writeImage(sharp(fromRoot(source))
        .resize(960, 320, { fit: 'cover', position: 'centre', kernel: 'lanczos3' })
        .removeAlpha()
        .webp({ quality: 84, effort: 6 }), output);
      console.log(`background: ${output} <= ${source}`);
    }
  }
  if (missing.length) console.log(`missing backgrounds (${missing.length}):\n${missing.map((path) => '  ' + path).join('\n')}`);
}

const parts = new Set(process.argv.slice(2));
const runs = (part) => parts.size === 0 || parts.has(part);
if (runs('--portraits')) {
  const metrics = {};
  for (const entry of roles) {
    metrics[entry.role] = {};
    for (const gender of Object.keys(genders)) metrics[entry.role][gender] = await exportPortraits(entry, gender);
  }
  await registerPortraits(metrics);
}
if (runs('--mahjong')) {
  for (const entry of roles) for (const gender of Object.keys(genders)) await exportMahjongPortrait(entry, gender);
}
if (runs('--backgrounds')) await exportBackgrounds();
