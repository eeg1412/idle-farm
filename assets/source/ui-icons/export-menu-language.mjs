import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const icon = process.argv.includes('--save') ? 'menu-save' : 'menu-language';
const source = new URL(`./raw/${icon}.png`, import.meta.url);
const sprite = new URL(`./${icon}.png`, import.meta.url);
const published = new URL(`../../../public/ui-icons/${icon}.webp`, import.meta.url);
const { data, info } = await sharp(fileURLToPath(source))
  .ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width, height, channels } = info;

// Select the bottom-right cell of the 2 × 2 source grid.
const cellLeft = Math.floor(width / 2);
const cellTop = Math.floor(height / 2);
let left = width;
let right = cellLeft;
let top = height;
let bottom = cellTop;
for (let y = cellTop; y < height; y += 1) {
  for (let x = cellLeft; x < width; x += 1) {
    const alpha = (y * width + x) * channels + channels - 1;
    if (data[alpha] < 12) data[alpha] = 0;
    if (data[alpha] < 16) continue;
    left = Math.min(left, x);
    right = Math.max(right, x);
    top = Math.min(top, y);
    bottom = Math.max(bottom, y);
  }
}
if (left > right || top > bottom ||
    left <= cellLeft + 1 || top <= cellTop + 1 || right >= width - 2 || bottom >= height - 2) {
  throw new Error(`${icon} requires an isolated sprite with a transparent border.`);
}
const crop = { left: left - 2, top: top - 2, width: right - left + 5, height: bottom - top + 5 };
const art = await sharp(data, { raw: info }).extract(crop)
  .resize(88, 88, { fit: 'inside', kernel: 'nearest' }).png().toBuffer();
const { width: artWidth, height: artHeight } = await sharp(art).metadata();
const transparent = { r: 0, g: 0, b: 0, alpha: 0 };
const centered = await sharp({ create: { width: 96, height: 96, channels: 4, background: transparent } })
  .composite([{ input: art, left: Math.floor((96 - artWidth) / 2), top: Math.floor((96 - artHeight) / 2) }])
  .png().toBuffer();
await sharp(centered).toFile(fileURLToPath(sprite));
await sharp(centered).webp({ quality: 70, alphaQuality: 100, effort: 6 })
  .toFile(fileURLToPath(published));

if (process.argv.includes('--review')) {
  const icons = ['menu-map', 'menu-fish', 'menu-research', 'menu-settings', 'menu-language'];
  if (icon === 'menu-save') icons.push(icon);
  const reviewFolder = icon === 'menu-save' ? 'save-menu' : 'language-menu';
  const output = new URL(`./reviews/${reviewFolder}/`, import.meta.url);
  await mkdir(output, { recursive: true });
  const background = { r: 255, g: 249, b: 238 };
  for (const size of [27, 32, 96]) {
    const tile = size + 12;
    const panels = await Promise.all(icons.map(async (name, index) => ({
      input: await sharp(fileURLToPath(new URL('../../../public/ui-icons/' + name + '.webp', import.meta.url)))
        .resize(size, size, { kernel: 'nearest' }).png().toBuffer(),
      left: index * tile + 6,
      top: 6,
    })));
    await sharp({ create: { width: tile * icons.length, height: tile, channels: 3, background } })
      .composite(panels).png().toFile(fileURLToPath(new URL('comparison-' + size + '.png', output)));
  }
}
