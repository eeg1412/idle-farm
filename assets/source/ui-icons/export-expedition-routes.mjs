import { createHash } from 'node:crypto';
import { mkdir, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const names = ['expedition-suburb', 'expedition-harbor', 'expedition-capital'];
const references = ['menu-merchant', 'menu-field', 'menu-orders'];
const original = new URL('./raw/expedition-routes.png', import.meta.url);
const published = new URL('../../../public/ui-icons/', import.meta.url);
const evidence = new URL('./reviews/expedition-routes/', import.meta.url);
const transparent = { r: 0, g: 0, b: 0, alpha: 0 };
const iconSize = 96;
const maxArtSize = 61;
const review = process.argv.includes('--review');

const { data, info } = await sharp(fileURLToPath(original))
  .ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const cellWidth = Math.floor(info.width / 2);
const cellHeight = Math.floor(info.height / 2);

function artBounds(cell) {
  const cellLeft = (cell % 2) * cellWidth;
  const cellTop = Math.floor(cell / 2) * cellHeight;
  const cellRight = cellLeft + cellWidth;
  const cellBottom = cellTop + cellHeight;
  let left = cellRight;
  let top = cellBottom;
  let right = cellLeft - 1;
  let bottom = cellTop - 1;
  for (let y = cellTop; y < cellBottom; y += 1) {
    for (let x = cellLeft; x < cellRight; x += 1) {
      const alpha = (y * info.width + x) * info.channels + info.channels - 1;
      if (data[alpha] < 8) data[alpha] = 0;
      if (data[alpha] === 0) continue;
      left = Math.min(left, x);
      top = Math.min(top, y);
      right = Math.max(right, x);
      bottom = Math.max(bottom, y);
    }
  }
  if (left > right) return null;
  if (left <= cellLeft || top <= cellTop || right >= cellRight - 1 || bottom >= cellBottom - 1) {
    throw new Error(`Cell ${cell + 1} lacks a transparent border.`);
  }
  return { left, top, width: right - left + 1, height: bottom - top + 1 };
}

const bounds = names.map((_, index) => artBounds(index));
if (bounds.some((crop) => !crop) || artBounds(names.length)) {
  throw new Error('The source must contain three isolated route emblems and one empty cell.');
}
if (review) await mkdir(evidence, { recursive: true });

for (const [index, name] of names.entries()) {
  const { data: art, info: size } = await sharp(data, { raw: info }).extract(bounds[index])
    .resize(maxArtSize, maxArtSize, { fit: 'inside', kernel: 'nearest' })
    .png().toBuffer({ resolveWithObject: true });
  const icon = await sharp({
    create: { width: iconSize, height: iconSize, channels: 4, background: transparent },
  }).composite([{
    input: art,
    left: Math.floor((iconSize - size.width) / 2),
    top: Math.floor((iconSize - size.height) / 2),
  }]).png().toBuffer();
  if (review) await sharp(icon).toFile(fileURLToPath(new URL(`${name}.png`, evidence)));
  await sharp(icon).webp({ quality: 70, alphaQuality: 100, effort: 6 })
    .toFile(fileURLToPath(new URL(`${name}.webp`, published)));
  console.log(JSON.stringify({ name, crop: bounds[index], width: size.width, height: size.height }));
}

if (review) {
  const reviewIcons = [...references, ...names];
  const background = { r: 255, g: 249, b: 238 };
  for (const size of [40, 192]) {
    const tile = size + 12;
    const panels = await Promise.all(reviewIcons.map(async (name, index) => ({
      input: await sharp(fileURLToPath(new URL(`${name}.webp`, published)))
        .resize(size, size, { kernel: 'nearest' }).png().toBuffer(),
      left: (index % references.length) * tile + 6,
      top: Math.floor(index / references.length) * tile + 6,
    })));
    const path = new URL(`comparison-${size}.png`, evidence);
    await sharp({ create: { width: tile * references.length, height: tile * 2, channels: 3, background } })
      .composite(panels).png().toFile(fileURLToPath(path));
    console.log(`${fileURLToPath(path)} ${createHash('sha256').update(await readFile(path)).digest('hex')}`);
  }
}
