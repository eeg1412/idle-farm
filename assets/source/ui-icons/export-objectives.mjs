import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const path = (relative) => fileURLToPath(new URL(relative, import.meta.url));
const published = (id) => path(`../../../public/ui-icons/objectives/${id}.webp`);
const evidence = path('./reviews/objectives/');
const review = process.argv.includes('--review');
const { sheets } = JSON.parse(await readFile(path('./objectives.json'), 'utf8'));
const background = { r: 255, g: 249, b: 238 };
const transparent = { r: 0, g: 0, b: 0, alpha: 0 };

// 画面各行、列的透明间隔并非严格对齐。按连通区域的中心分格，保留跨过等分线的边缘。
function splitSprites(data, { width, height }) {
  const cells = Array.from({ length: 9 }, () => ({
    left: width, right: -1, top: height, bottom: -1, pixels: [],
  }));
  const visited = new Uint8Array(width * height);
  const queue = new Int32Array(width * height);
  for (let start = 0; start < visited.length; start += 1) {
    if (visited[start] || data[start * 4 + 3] < 16) continue;
    visited[start] = 1;
    queue[0] = start;
    let count = 1;
    let left = width, right = -1, top = height, bottom = -1;
    for (let i = 0; i < count; i += 1) {
      const p = queue[i];
      const x = p % width;
      const y = Math.floor(p / width);
      if (data[p * 4 + 3] >= 16) {
        left = Math.min(left, x);
        right = Math.max(right, x);
        top = Math.min(top, y);
        bottom = Math.max(bottom, y);
      }
      for (let row = Math.max(y - 1, 0); row <= Math.min(y + 1, height - 1); row += 1) {
        for (let col = Math.max(x - 1, 0); col <= Math.min(x + 1, width - 1); col += 1) {
          const next = row * width + col;
          if (visited[next] || data[next * 4 + 3] < 12) continue;
          visited[next] = 1;
          queue[count++] = next;
        }
      }
    }
    const column = Math.floor(3 * (left + right) / (2 * width));
    const row = Math.floor(3 * (top + bottom) / (2 * height));
    const cell = cells[row * 3 + column];
    cell.left = Math.min(cell.left, left);
    cell.right = Math.max(cell.right, right);
    cell.top = Math.min(cell.top, top);
    cell.bottom = Math.max(cell.bottom, bottom);
    cell.pixels.push(queue.slice(0, count));
  }
  return cells;
}

async function makeIcon(id, cell, source, stride) {
  const { left, right, top, bottom, pixels } = cell;
  if (!pixels.length) throw new Error(`Missing sprite for ${id}`);
  const raw = { width: right - left + 5, height: bottom - top + 5, channels: 4 };
  const crop = Buffer.alloc(raw.width * raw.height * 4);
  for (const region of pixels) {
    for (const p of region) {
      const x = p % stride - left + 2;
      const y = Math.floor(p / stride) - top + 2;
      if (x < 0 || y < 0 || x >= raw.width || y >= raw.height) continue;
      source.copy(crop, (y * raw.width + x) * 4, p * 4, p * 4 + 4);
    }
  }
  const { data, info } = await sharp(crop, { raw })
    .resize(88, 88, { fit: 'inside', kernel: 'nearest' }).png().toBuffer({ resolveWithObject: true });
  return sharp({
    create: { width: 96, height: 96, channels: 4, background: transparent },
  }).composite([{
    input: data,
    left: Math.floor((96 - info.width) / 2),
    top: Math.floor((96 - info.height) / 2),
  }]).png().toBuffer();
}

const webp = (icon) => sharp(icon).webp({ quality: 70, alphaQuality: 100, effort: 6 });

// 对照图从初版原画按原参数还原，旧图只在内存中使用，不写回新版资源。
export async function originalObjectives(name, ids) {
  const sheet = sheets.find((item) => item.name === name);
  const { data, info } = await sharp(path(`./raw/${name}.png`))
    .toColourspace('srgb').ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const cells = splitSprites(data, info);
  return Promise.all(ids.map(async (id) => {
    const icon = await makeIcon(id, cells[sheet.ids.indexOf(id)], data, info.width);
    return webp(icon).toBuffer();
  }));
}

async function comparison({ name, ids }, size) {
  const columns = size === 288 ? 3 : 4;
  const tile = size + 12;
  const entries = ids.map((id, index) => id && [published(id), index % 3, Math.floor(index / 3)]);
  if (columns === 4) {
    for (const [row, key] of ['menu-tasks', 'menu-orders', 'menu-catalog'].entries()) {
      entries.push([path(`../../../public/ui-icons/${key}.webp`), 3, row]);
    }
  }
  const panels = await Promise.all(entries.filter(Boolean).map(async ([file, column, row]) => ({
    input: await sharp(file).resize(size, size, { kernel: 'nearest' }).png().toBuffer(),
    left: column * tile + 6,
    top: row * tile + 6,
  })));
  await sharp({
    create: { width: columns * tile, height: 3 * tile, channels: 3, background },
  }).composite(panels).png().toFile(`${evidence}${name}-${size}.png`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { exportCardIcons } = await import('./export-card-v2.mjs');
  const updated = await exportCardIcons((id) => id !== 'dailySurprise');
  if (review) await mkdir(evidence, { recursive: true });
  for (const sheet of sheets) {
    if (sheet.ids.some((id) => id && !updated.has(id))) {
      const { data, info } = await sharp(path(`./raw/${sheet.name}.png`))
        .toColourspace('srgb').ensureAlpha().raw().toBuffer({ resolveWithObject: true });
      const cells = splitSprites(data, info);
      for (const [index, id] of sheet.ids.entries()) {
        if (!id || updated.has(id)) continue;
        const icon = await makeIcon(id, cells[index], data, info.width);
        await writeFile(path(`./objectives/${id}.png`), icon);
        await webp(icon).toFile(published(id));
      }
    }
    if (review) {
      for (const size of [32, 96, 288]) await comparison(sheet, size);
    }
  }
}
