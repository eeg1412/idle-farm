// 牲畜／鱼类配方选择图导出：输入独立绘制的透明全身源图，
// 输出 public/ui-icons/<kind>-<ID>.webp，不读取任何 2D 动画帧或图集。
// 用法：
//   node scripts/export-choice-icons.mjs                 处理源目录下全部源图
//   node scripts/export-choice-icons.mjs livestock       处理全部牲畜源图
//   node scripts/export-choice-icons.mjs livestock L33   只处理一个 ID
//   node scripts/export-choice-icons.mjs fish F34
// 源图路径：assets/source/art/choices/<livestock|fish>-<ID>.png
// 只处理存在源图的 ID；没有源图的现有选择图保持不变。
import { createHash } from 'node:crypto';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import sharp from 'sharp';

export const choiceSourceRoot = 'assets/source/art/choices';
export const choiceRegistrationPath = choiceSourceRoot + '/registration.json';
export const choiceKinds = { livestock: 'L', fish: 'F' };
const size = 96;

// 牲畜沿用 assets/livestock/export-choices.mjs：alpha 二值化（阈值 200）、
// trim、nearest 缩放 inside 88px、居中到 96×96、WebP quality 70 / alphaQuality 100。
// 鱼类沿用 export-fish-animation.mjs（git HEAD 版）：alpha≥16 外接框裁切、
// 最长边 nearest 缩放到 84px、居中到 96×96、WebP quality 70 / effort 5。
export const choiceExportParams = {
  livestock: {
    canvas: size, alphaIsolationThreshold: 200, crop: 'sharp trim', fit: 'inside', box: size - 8,
    kernel: 'nearest', center: 'floor', webp: { quality: 70, alphaQuality: 100 },
  },
  fish: {
    canvas: size, alphaBoundsThreshold: 16, crop: 'alpha bounds', fit: 'longest side', box: 84,
    kernel: 'nearest', center: 'floor', webp: { quality: 70, effort: 5 },
  },
};

const hash = (bytes) => createHash('sha256').update(bytes).digest('hex');
const transparent = (width, height) => sharp({ create: { width, height, channels: 4,
  background: { r: 0, g: 0, b: 0, alpha: 0 } } });
const centered = async (content) => {
  const metadata = await sharp(content).metadata();
  return transparent(size, size).composite([{ input: content,
    left: Math.floor((size - metadata.width) / 2), top: Math.floor((size - metadata.height) / 2) }]).png().toBuffer();
};

function alphaBounds(bytes, width, height, threshold) {
  let left = width; let top = height; let right = -1; let bottom = -1;
  for (let y = 0; y < height; y += 1) for (let x = 0; x < width; x += 1) {
    if (bytes[(y * width + x) * 4 + 3] < threshold) continue;
    left = Math.min(left, x); top = Math.min(top, y);
    right = Math.max(right, x); bottom = Math.max(bottom, y);
  }
  if (right < left) return null;
  return { left, top, width: right - left + 1, height: bottom - top + 1 };
}

async function livestockPortrait(source) {
  const params = choiceExportParams.livestock;
  const pixels = await sharp(source).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let offset = 0; offset < pixels.data.length; offset += 4) {
    if (pixels.data[offset + 3] < params.alphaIsolationThreshold) pixels.data.fill(0, offset, offset + 4);
    else pixels.data[offset + 3] = 255;
  }
  if (!alphaBounds(pixels.data, pixels.info.width, pixels.info.height, 1)) throw new Error('源图没有不透明主体');
  const isolated = await sharp(pixels.data, { raw: pixels.info }).png().toBuffer();
  const content = await sharp(isolated).trim()
    .resize(params.box, params.box, { fit: 'inside', kernel: params.kernel }).png().toBuffer();
  return centered(content);
}

async function fishPortrait(source) {
  const params = choiceExportParams.fish;
  const pixels = await sharp(source).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const bounds = alphaBounds(pixels.data, pixels.info.width, pixels.info.height, params.alphaBoundsThreshold);
  if (!bounds) throw new Error('源图没有不透明主体');
  const cut = await sharp(pixels.data, { raw: pixels.info }).extract(bounds).png().toBuffer();
  const ratio = params.box / Math.max(bounds.width, bounds.height);
  const content = await sharp(cut).resize(Math.max(1, Math.round(bounds.width * ratio)),
    Math.max(1, Math.round(bounds.height * ratio)), { kernel: params.kernel, fit: 'fill' }).png().toBuffer();
  return centered(content);
}

// 纯转换：源 PNG 字节 → 选择图 WebP 字节，不写文件。
export async function convertChoiceIcon(kind, source) {
  if (!choiceKinds[kind]) throw new Error(`未知选择图类别：${kind}`);
  const metadata = await sharp(source).metadata();
  if (metadata.format !== 'png' || !metadata.hasAlpha) throw new Error('源图必须是带透明通道的 PNG');
  const portrait = kind === 'livestock' ? await livestockPortrait(source) : await fishPortrait(source);
  return sharp(portrait).webp(choiceExportParams[kind].webp).toBuffer();
}

async function listSources(kind, id) {
  let files;
  try {
    files = await readdir(choiceSourceRoot);
  } catch (error) {
    if (error.code === 'ENOENT') return [];
    throw error;
  }
  const pattern = /^(livestock|fish)-([A-Z]+\d+)\.png$/;
  return files.map((file) => file.match(pattern)).filter(Boolean)
    .map(([file, fileKind, fileId]) => ({ file, kind: fileKind, id: fileId }))
    .filter((entry) => (!kind || entry.kind === kind) && (!id || entry.id === id))
    .sort((a, b) => a.file.localeCompare(b.file));
}

async function readRegistration() {
  try {
    const registration = JSON.parse(await readFile(choiceRegistrationPath, 'utf8'));
    for (const kind of Object.keys(choiceKinds)) registration[kind] ??= {};
    return registration;
  } catch (error) {
    if (error.code === 'ENOENT') return { livestock: {}, fish: {} };
    throw error;
  }
}

export async function exportChoiceIcons(kind, id) {
  if (kind && !choiceKinds[kind]) throw new Error(`类别必须是 livestock 或 fish：${kind}`);
  if (id && !kind) throw new Error('指定 ID 时必须同时指定类别');
  const catalog = JSON.parse(await readFile('src/content/game-data.json', 'utf8'));
  if (id && catalog.items[id]?.kind !== choiceKinds[kind]) throw new Error(`目录中没有该${kind} ID：${id}`);
  const sources = await listSources(kind, id);
  if (!sources.length) {
    console.log(`未找到源图（${choiceSourceRoot}/${kind ?? '<livestock|fish>'}-${id ?? '<ID>'}.png），未写入任何文件。`);
    return {};
  }
  for (const entry of sources) {
    if (catalog.items[entry.id]?.kind !== choiceKinds[entry.kind]) {
      throw new Error(`源图 ID 不是目录中的${entry.kind}：${entry.file}`);
    }
  }
  const registration = await readRegistration();
  const records = {};
  for (const entry of sources) {
    const sourcePath = choiceSourceRoot + '/' + entry.file;
    const source = await readFile(sourcePath);
    const webp = await convertChoiceIcon(entry.kind, source);
    const publishedPath = `public/ui-icons/${entry.kind}-${entry.id}.webp`;
    await writeFile(publishedPath, webp);
    records[entry.id] = registration[entry.kind][entry.id] = {
      source: sourcePath, sourceSha256: hash(source),
      path: publishedPath, sha256: hash(webp),
      params: choiceExportParams[entry.kind],
    };
    console.log(`已导出 ${publishedPath}`);
  }
  for (const kindName of Object.keys(choiceKinds)) {
    registration[kindName] = Object.fromEntries(Object.entries(registration[kindName])
      .sort(([a], [b]) => a.localeCompare(b, 'en', { numeric: true })));
  }
  await writeFile(choiceRegistrationPath, JSON.stringify(registration, null, 2) + '\n');
  return records;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [kind, id] = process.argv.slice(2);
  await exportChoiceIcons(kind, id);
}
