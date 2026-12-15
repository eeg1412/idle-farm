import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const path = (relative) => fileURLToPath(new URL(relative, import.meta.url));
const key = (id) => id === 'dailySurprise' ? 'task-surprise' : `objectives/${id}`;
const published = (name) => path(`../../../public/ui-icons/${name}.webp`);
const evidence = path('./reviews/card-v2/');
const [partA, partB, branches] = await Promise.all(['a', 'b', 'c'].map(async (part) =>
  JSON.parse(await readFile(path(`./card-v2-${part}.json`), 'utf8')).sheets));
const originalSheets = [...partA, ...partB];
const sheets = [...originalSheets, ...branches];
const columns = (sheet) => sheet.name === 'card-v2-06' ? 5 : 3;
const cardIds = sheets.flatMap((sheet) => sheet.ids);

// 用较实的连通块定位整件物品，避免透明底上的低 Alpha 雾把相邻两格连成一件。
// 轮廓附近再收回半透明边缘，裁切边界仍按 Alpha >= 16 计算。
function splitSprites({ name, ids }, cols, data, { width, height }) {
  const rows = ids.length / cols;
  const cells = ids.map(() => ({ left: width, right: -1, top: height, bottom: -1, pixels: [] }));
  const owner = new Uint8Array(width * height);
  const queue = new Int32Array(owner.length);
  const alpha = (p) => data[4 * p + 3];
  for (let start = 0; start < owner.length; start += 1) {
    if (owner[start] || alpha(start) < 96) continue;
    owner[start] = 255;
    queue[0] = start;
    let count = 1;
    let left = width, right = -1, top = height, bottom = -1;
    for (let i = 0; i < count; i += 1) {
      const x = queue[i] % width;
      const y = Math.floor(queue[i] / width);
      left = Math.min(left, x);
      right = Math.max(right, x);
      top = Math.min(top, y);
      bottom = Math.max(bottom, y);
      for (let v = Math.max(0, y - 1); v <= Math.min(height - 1, y + 1); v += 1) {
        for (let u = Math.max(0, x - 1); u <= Math.min(width - 1, x + 1); u += 1) {
          const p = v * width + u;
          if (owner[p] || alpha(p) < 96) continue;
          owner[p] = 255;
          queue[count++] = p;
        }
      }
    }
    if (count < 6) continue; // 忽略孤立噪点
    const col = Math.floor(cols * (left + right) / (2 * width));
    const row = Math.floor(rows * (top + bottom) / (2 * height));
    for (let i = 0; i < count; i += 1) owner[queue[i]] = row * cols + col + 1;
  }

  // 只从主体向外延伸两层，噪点不能继续传播归属。
  let count = 0;
  for (let p = 0; p < owner.length; p += 1) {
    if (owner[p] === 255) owner[p] = 0;
    if (owner[p]) queue[count++] = p;
  }
  let end = count;
  for (let i = 0, layer = 0; layer < 2; layer += 1, end = count) {
    for (; i < end; i += 1) {
      const p = queue[i];
      const x = p % width, y = Math.floor(p / width);
      for (let v = Math.max(0, y - 1); v <= Math.min(height - 1, y + 1); v += 1) {
        for (let u = Math.max(0, x - 1); u <= Math.min(width - 1, x + 1); u += 1) {
          const q = v * width + u;
          if (owner[q] || alpha(q) < 12) continue;
          owner[q] = owner[p];
          queue[count++] = q;
        }
      }
    }
  }
  for (let i = 0; i < count; i += 1) {
    const p = queue[i];
    const cell = cells[owner[p] - 1];
    cell.pixels.push(p);
    if (alpha(p) < 16) continue;
    const x = p % width, y = Math.floor(p / width);
    cell.left = Math.min(cell.left, x);
    cell.right = Math.max(cell.right, x);
    cell.top = Math.min(cell.top, y);
    cell.bottom = Math.max(cell.bottom, y);
  }
  for (const [i, cell] of cells.entries()) {
    if (cell.pixels.length < width * height / ids.length / 100) {
      throw new Error(`${name}: missing sprite for ${ids[i]}`);
    }
  }
  return cells;
}

async function exportIcon(id, { left, right, top, bottom, pixels }, source, stride) {
  const raw = { width: right - left + 5, height: bottom - top + 5, channels: 4 };
  const crop = Buffer.alloc(raw.width * raw.height * 4);
  for (const p of pixels) {
    const x = p % stride - left + 2, y = Math.floor(p / stride) - top + 2;
    source.copy(crop, 4 * (y * raw.width + x), 4 * p, 4 * p + 4);
  }
  const { data, info } = await sharp(crop, { raw })
    .resize(88, 88, { fit: 'inside', kernel: 'nearest' }).png().toBuffer({ resolveWithObject: true });
  const icon = await sharp(data).extend({
    left: Math.floor((96 - info.width) / 2), right: Math.ceil((96 - info.width) / 2),
    top: Math.floor((96 - info.height) / 2), bottom: Math.ceil((96 - info.height) / 2),
    background: '#00000000',
  }).png().toBuffer();
  await writeFile(path(`./${key(id)}.png`), icon);
  await sharp(icon).webp({ quality: 70, alphaQuality: 100, effort: 6 }).toFile(published(key(id)));
}

const references = ['task-process', 'task-product', 'sale-retain', 'nav-research', 'nav-warehouse'];
const card = '#fff9ee';
const surface = '#f6e9d0';

async function contactSheet(filename, rows, size, background) {
  const cols = rows[0].length;
  const tile = size + 16;
  const panels = await Promise.all(rows.flatMap((row, y) => row.map(async (name, x) => ({
    input: await sharp(Buffer.isBuffer(name) ? name : published(name))
      .resize(size, size, { kernel: 'nearest' }).flatten({ background })
      .extend({ top: 2, bottom: 2, left: 2, right: 2, background }).png().toBuffer(),
    left: (x + (cols - row.length) / 2) * tile + 6,
    top: y * tile + 6,
  }))));
  await sharp({ create: { width: cols * tile, height: rows.length * tile, channels: 3, background: card } })
    .composite(panels).png().toFile(evidence + filename);
}

function grid(ids, cols) {
  return Array.from({ length: Math.ceil(ids.length / cols) }, (_, row) => ids.slice(row * cols, (row + 1) * cols).map(key));
}

// 旧入口仅重导各自负责的成品，避免相互覆盖。直接运行本脚本时导出全套。
export async function exportCardIcons(include = () => true) {
  const selected = new Set(cardIds.filter(include));
  await mkdir(path('./objectives/'), { recursive: true });
  await mkdir(path('../../../public/ui-icons/objectives/'), { recursive: true });
  for (const sheet of sheets) {
    if (!sheet.ids.some((id) => selected.has(id))) continue;
    const { data, info } = await sharp(path(`../../../${sheet.source}`))
      .toColourspace('srgb').ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    const cells = splitSprites(sheet, columns(sheet), data, info);
    for (const [index, id] of sheet.ids.entries()) {
      if (selected.has(id)) await exportIcon(id, cells[index], data, info.width);
    }
  }
  return selected;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  // --branches-only 仅写入新增九项及其对照，保留前六组和原 55 项总览。
  const branchesOnly = process.argv.includes('--branches-only');
  const selected = branchesOnly ? branches : sheets;
  const ids = new Set(selected.flatMap((sheet) => sheet.ids));
  await exportCardIcons((id) => ids.has(id));
  if (process.argv.includes('--review')) {
    await mkdir(evidence, { recursive: true });
    for (const sheet of selected) {
      const rows = [references, ...grid(sheet.ids, columns(sheet))];
      for (const size of [88, 96, 288]) await contactSheet(`${sheet.name}-${size}.png`, rows, size, surface);
    }
    if (!branchesOnly) {
      await contactSheet('overview.png', grid(originalSheets.flatMap((sheet) => sheet.ids), 11), 96, card);
    }
    await contactSheet('overview-all.png', grid(cardIds, 8), 96, card);
    const { originalObjectives } = await import('./export-objectives.mjs');
    const focus = ['orderPlan', 'firstChallenge', 'firstExpedition'];
    const before = await originalObjectives('objectives-07', focus);
    await contactSheet('card-v2-07-before-after.png', [before, focus.map(key)], 96, card);
    await contactSheet('card-v2-07-branches.png', grid(branches[0].ids, 3), 96, card);
  }
}
