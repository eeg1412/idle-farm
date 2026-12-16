import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import sharp from 'sharp';
import catalog from '../src/content/game-data.json' with { type: 'json' };
import cropVisuals from '../src/content/harbor-crops.json' with { type: 'json' };
import cropHarvest from '../src/content/crop-harvest.json' with { type: 'json' };
import fishVisuals from '../src/content/harbor-fish.json' with { type: 'json' };
import tinyLivestock from '../src/content/tiny-livestock.json' with { type: 'json' };
import { itemName } from './lib/item-names.mjs';

const locate = (file) => new URL('../' + file, import.meta.url);
const digest = (bytes) => createHash('sha256').update(bytes).digest('hex');
async function imageFile(file, width, height, alpha = false) {
  const bytes = await readFile(locate(file));
  const metadata = await sharp(bytes).metadata();
  if (metadata.width !== width || metadata.height !== height || (alpha && !metadata.hasAlpha)) {
    throw new Error(`图片规格或透明通道不符：${file}，需要 ${width}×${height}${alpha ? ' 透明图' : ''}`);
  }
  return bytes;
}
function opaqueBounds(pixels, width, height, alphaThreshold = 128) {
  let left = width; let top = height; let right = -1; let bottom = -1;
  for (let y = 0; y < height; y += 1) for (let x = 0; x < width; x += 1) {
    if (pixels[(y * width + x) * 4 + 3] < alphaThreshold) continue;
    left = Math.min(left, x); top = Math.min(top, y);
    right = Math.max(right, x); bottom = Math.max(bottom, y);
  }
  return { left, top, right, bottom, width: right - left + 1, height: bottom - top + 1 };
}
function sameIDs(expected, actual, label) {
  if (JSON.stringify([...expected].sort()) !== JSON.stringify([...actual].sort())) {
    throw new Error(`${label}未与目录全部 ID 一一对应。`);
  }
}

const rawKinds = new Set(['C', 'L', 'F', 'M']);
const ids = Object.entries(catalog.items).filter(([, item]) => rawKinds.has(item.kind)).map(([id]) => id);
await Promise.all(ids.map((id) => imageFile(`public/wiki/icons/${id}.webp`, 96, 96, true)));
console.log(`已检查 ${ids.length} 个原料物品图标。`);

const crops = ids.filter((id) => catalog.items[id].kind === 'C');
sameIDs(crops, Object.keys(cropVisuals), '作物运行登记');
sameIDs(crops, Object.keys(cropHarvest), '作物采收分类登记');
for (const id of crops) {
  const policy = cropHarvest[id];
  if (!['wholePlant', 'retainedPlant'].includes(policy.mode) || cropVisuals[id].harvestMode !== policy.mode ||
      typeof policy.harvestedPart !== 'string' || !policy.harvestedPart.trim()) {
    throw new Error(`作物必须有一致的整株/保留植株采收分类与采收部分：${id}`);
  }
}
console.log(`已覆盖 ${crops.length} 种作物的整株/保留植株采收分类。`);

// 选择图出处：assets/source/art/choices/registration.json 登记的 ID 以独立源图与
// 成品哈希为出处（scripts/export-choice-icons.mjs）；未登记的 ID 沿用旧导出中间 PNG。
const choiceRegistrationPath = 'assets/source/art/choices/registration.json';
const choiceRegistration = JSON.parse(await readFile(locate(choiceRegistrationPath), 'utf8'));
const choiceKindCodes = { livestock: 'L', fish: 'F' };
for (const [kind, code] of Object.entries(choiceKindCodes)) {
  for (const [id, record] of Object.entries(choiceRegistration[kind] ?? {})) {
    if (catalog.items[id]?.kind !== code) throw new Error(`选择图登记不是目录${kind}：${id}`);
    const source = await readFile(locate(record.source));
    const sourceMeta = await sharp(source).metadata();
    if (record.source !== `assets/source/art/choices/${kind}-${id}.png` || sourceMeta.format !== 'png' ||
        !sourceMeta.hasAlpha || digest(source) !== record.sourceSha256) {
      throw new Error(`选择图源图登记过期或不是透明 PNG：${kind}-${id}`);
    }
  }
}
async function choicePortrait(kind, id) {
  const path = `public/ui-icons/${kind}-${id}.webp`;
  const record = choiceRegistration[kind]?.[id];
  if (!record) await imageFile(`assets/${kind}/icons/${id}.png`, 96, 96, true);
  const portrait = await imageFile(path, 96, 96, true);
  if (record && (record.path !== path || digest(portrait) !== record.sha256)) {
    throw new Error(`选择图成品与登记不符：${kind}-${id}`);
  }
  return portrait;
}

const livestock = ids.filter((id) => catalog.items[id].kind === 'L');
for (const id of livestock) {
  const portrait = await choicePortrait('livestock', id);
  const bounds = opaqueBounds(await sharp(portrait).ensureAlpha().raw().toBuffer(), 96, 96);
  if (Math.max(bounds.width, bounds.height) < 72 || bounds.left < 2 || bounds.top < 2 || bounds.right > 93 || bounds.bottom > 93) {
    throw new Error(`牲畜选择图主体过小或边缘裁断：${id}`);
  }
}
console.log(`已覆盖 ${livestock.length} 种牲畜的透明选择图；画风仍需实际审阅。`);

const tinyLivestockDisplayCount = 6;
const pointInTinyScene = ({ x, y }) =>
  Number.isFinite(x) && x >= 0 && x <= 320 && Number.isFinite(y) && y >= 0 && y <= 320;
for (const [id, definition] of Object.entries(tinyLivestock)) {
  if (catalog.items[id]?.kind !== 'L') throw new Error(`极小牲畜登记不是目录牲畜：${id}`);
  if (definition.mode === 'flight') {
    const { atlas, flights } = definition;
    if (!atlas || atlas.frameSize !== 64 || atlas.frames !== 4 ||
        !Array.isArray(flights) || flights.length !== tinyLivestockDisplayCount || flights.some((flight) =>
          !pointInTinyScene(flight) || ['radiusX', 'radiusY', 'periodMs', 'size'].some((key) =>
            !Number.isFinite(flight[key]) || flight[key] <= 0))) {
      throw new Error(`极小牲畜飞行登记无效：${id}`);
    }
  } else if (definition.mode !== 'rack' || !Array.isArray(definition.placements) ||
      definition.placements.length !== tinyLivestockDisplayCount ||
      definition.placements.some((position) => !pointInTinyScene(position) ||
        !Number.isFinite(position.scale) || position.scale <= 0)) {
    throw new Error(`极小牲畜蚕架站位登记无效：${id}`);
  }
}
console.log(`已覆盖 ${Object.keys(tinyLivestock).length} 种极小牲畜的飞行与蚕架站位登记。`);

const fish = ids.filter((id) => catalog.items[id].kind === 'F');
const fishSizes = ['small', 'medium', 'large'];
const habitatNames = ['river', 'sea'];
sameIDs(fish, Object.keys(fishVisuals), '鱼类运行登记');
for (const id of fish) {
  if (!fishSizes.includes(fishVisuals[id].size) || !habitatNames.includes(fishVisuals[id].habitat)) {
    throw new Error(`鱼类必须登记大中小体型与河海分类：${id}`);
  }
  const portrait = await choicePortrait('fish', id);
  const bounds = opaqueBounds(await sharp(portrait).ensureAlpha().raw().toBuffer(), 96, 96);
  if (bounds.right < 0 || bounds.left < 1 || bounds.top < 1 || bounds.right > 94 || bounds.bottom > 94) {
    throw new Error(`鱼类活体选择图为空或主体触及裁切边缘：${id}`);
  }
}
console.log(`已覆盖 ${fish.length} 种鱼类的体型、河海分类与透明活鱼选择图；画风仍需实际审阅。`);

const miningManifest = JSON.parse(await readFile(locate('assets/mining/registration.json'), 'utf8'));
const miningItems = Object.entries(catalog.items).filter(([, item]) => ['M', 'IM', 'PM'].includes(item.kind)).map(([id]) => id);
sameIDs(miningItems, Object.keys(miningManifest.items), '矿业物品原画登记');
if (miningManifest.generatedWith !== 'built-in image_gen' || miningManifest.promptFile !== 'assets/mining/prompts.md') {
  throw new Error('矿业必须保留内置生成原画及提示词来源。');
}
await readFile(locate(miningManifest.promptFile));
for (const source of Object.values(miningManifest.sources)) {
  if (source.generatedWith !== 'built-in image_gen' || digest(await readFile(locate(source.path))) !== source.sha256) {
    throw new Error('矿业原画来源登记过期：' + source.path);
  }
}
for (const id of miningItems) {
  const record = miningManifest.items[id];
  const source = await imageFile(record.png, 96, 96, true);
  const published = await imageFile('public/wiki/icons/' + id + '.webp', 96, 96, true);
  if (record.name !== itemName(id) || record.path !== 'public/wiki/icons/' + id + '.webp' ||
      digest(source) !== record.pngSha256 || digest(published) !== record.sha256 ||
      !miningManifest.sources[record.source]) throw new Error('矿业物品身份或源图登记不符：' + id);
}
const expectedMiningUI = ['mining-tab', 'facility-empty-mine', 'mining-buy', 'mining-upgrade', 'mining-yield', 'mining-research', 'mining-processing', 'mining-cycle', 'mining-refining'];
sameIDs(expectedMiningUI, Object.keys(miningManifest.ui), '矿业界面图标');
for (const name of expectedMiningUI) {
  const record = miningManifest.ui[name];
  const source = await imageFile(record.png, 96, 96, true);
  const published = await imageFile('public/ui-icons/' + name + '.webp', 96, 96, true);
  if (digest(source) !== record.pngSha256 || digest(published) !== record.sha256) throw new Error('矿业界面图标登记过期：' + name);
}
console.log(`已覆盖矿业全目录 ${miningItems.length} 个物品图标与 9 个界面图标的来源登记。`);
