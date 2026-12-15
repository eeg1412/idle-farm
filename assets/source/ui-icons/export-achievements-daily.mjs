import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { exportCardIcons } from './export-card-v2.mjs';

const path = (relative) => fileURLToPath(new URL(relative, import.meta.url));
const published = (name) => path(`../../../public/ui-icons/${name}.webp`);
const evidence = path('./reviews/achievements-daily/');
const review = process.argv.includes('--review');
const icons = ['menu-achievements', 'task-surprise'];
const background = { r: 255, g: 249, b: 238 };
const original = path('./raw/achievements-daily.png');
const { data, info } = await sharp(original).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const cellWidth = Math.floor(info.width / 2);
const cellHeight = Math.floor(info.height / 2);

// The two sprites occupy the top row. Keep the source sheet untouched.
function cropFor(column) {
  const start = column * cellWidth;
  const end = start + cellWidth;
  let left = end;
  let right = start - 1;
  let top = cellHeight;
  let bottom = -1;
  for (let y = 0; y < cellHeight; y += 1) {
    for (let x = start; x < end; x += 1) {
      const alpha = (y * info.width + x) * info.channels + info.channels - 1;
      if (data[alpha] < 12) data[alpha] = 0;
      if (data[alpha] < 16) continue;
      left = Math.min(left, x);
      right = Math.max(right, x);
      top = Math.min(top, y);
      bottom = Math.max(bottom, y);
    }
  }
  if (left > right || left < start + 2 || right >= end - 2 || top < 2 || bottom >= cellHeight - 2) {
    throw new Error(`${icons[column]} requires a sprite with a two-pixel transparent margin.`);
  }
  return { left: left - 2, top: top - 2, width: right - left + 5, height: bottom - top + 5 };
}

await exportCardIcons((id) => id === 'dailySurprise');
for (const [column, name] of icons.entries()) {
  if (name === 'task-surprise') continue;
  const crop = cropFor(column);
  const { data: art, info: size } = await sharp(data, { raw: info }).extract(crop)
    .resize(88, 88, { fit: 'inside', kernel: 'nearest' }).png().toBuffer({ resolveWithObject: true });
  const icon = await sharp({
    create: { width: 96, height: 96, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } },
  }).composite([{
    input: art,
    left: Math.floor((96 - size.width) / 2),
    top: Math.floor((96 - size.height) / 2),
  }]).png().toBuffer();
  await writeFile(path(`./${name}.png`), icon);
  await sharp(icon).webp({ quality: 70, alphaQuality: 100, effort: 6 }).toFile(published(name));
}

if (review) {
  await mkdir(evidence, { recursive: true });
  await sharp(original).flatten({ background }).png().toFile(evidence + 'original.png');
  const groups = [
    [icons[0], 'menu-tasks', 'menu-catalog', 'coin'],
    [icons[1], 'menu-orders', 'market-up'],
  ];
  for (const size of [27, 32, 96]) {
    const tile = size + 12;
    const panels = await Promise.all(groups.flatMap((group, row) => group.map(async (name, column) => ({
      input: await sharp(published(name)).resize(size, size, { kernel: 'nearest' }).png().toBuffer(),
      left: column * tile + 6,
      top: row * tile + 6,
    }))));
    await sharp({
      create: { width: tile * groups[0].length, height: tile * groups.length, channels: 3, background },
    }).composite(panels).png().toFile(evidence + `comparison-${size}.png`);
  }
}
