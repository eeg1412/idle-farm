// node scripts/export-manor-owner.mjs
// 从正式源素材目录 assets/source/art/manor-owner/ 执行：
// 1. 按 farm-pixelize 默认参数（--skin body --eyes eyes）把全部 116 张原图像素化到临时目录
// 2. 按 safe_crop.full_body (185, 165, 470, 1020) 裁切并用 1/2 最近邻缩放到 235x510，输出无损 WebP 到 public/manor-owner/
// 3. 按部位锚点裁切生成 96x96 部位特写 WebP 缩略图到 public/manor-owner/thumbs/
// 4. 生成运行时目录 src/content/manor-owner.json（零依赖任何 docs/ 临时目录）
// 5. 在 assets/source/ui-reviews/pixelize/manor-owner-preview.png 输出拼装与像素化审核图
import { execFile } from 'node:child_process';
import { mkdir, readFile, rm, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs, promisify } from 'node:util';
import sharp from 'sharp';

const execFileAsync = promisify(execFile);
const root = fileURLToPath(new URL('../', import.meta.url));

const { values: cli } = parseArgs({
  options: {
    src: { type: 'string' },
  },
});
if (!cli.src) {
  console.error('用法：node scripts/export-manor-owner.mjs --src <本地未提交的原素材目录>');
  process.exit(1);
}

const SRC_ROOT = path.resolve(cli.src);
const SRC_MANIFEST = path.join(SRC_ROOT, 'manifest.json');
const PIXELIZED_DIR = path.join(root, 'assets/source/ui-reviews/pixelize/manor-owner');
const PIXELIZE_SCRIPT = path.join(root, '.agents/skills/farm-pixelize/scripts/pixelize.mjs');
const PUBLIC_OUT = path.join(root, 'public/manor-owner');
const RUNTIME_MANIFEST = path.join(root, 'src/content/manor-owner.json');

// 源画布 832x1248；仅裁切四周纯透明空白保留 safe_crop.full_body (185, 165, 470, 1020)，不缩小（SCALE = 1）。
const CROP = { left: 185, top: 165, width: 470, height: 1020 };
const SCALE = 1;
const OUT_W = CROP.width; // 470
const OUT_H = CROP.height; // 1020

// 原始坐标空间（832x1248）下的部位特写框，用于生成 128x128 选择器缩略图
const THUMB_SIZE = 128;
const THUMB_CROPS = {
  body: { left: 330, top: 220, width: 185, height: 185 },
  eyes: { left: 355, top: 247, width: 146, height: 146 },
};
const TRIM_THUMB_PADS = {
  hair: 0.08,
  headwear: 0.08,
  outfit: 0.06,
  shoes: 0.08,
};

// 5 档肤色标准键（与 body_a / body_b 对应）
const SKIN_KEYS = ['porcelain', 'peach', 'wheat', 'caramel', 'cocoa'];
const SKIN_HEX = {
  porcelain: '#FDE2C9',
  peach: '#F4C099',
  wheat: '#E1AA80',
  caramel: '#DE9D6F',
  cocoa: '#9E6647',
};

function skinKeyFromId(id) {
  const key = SKIN_KEYS.find((k) => id.endsWith('_' + k));
  if (!key) throw new Error(`无法解析肤色键: ${id}`);
  return key;
}

function toPublicRel(assetPath) {
  // assets/shared/eyes/feminine/foo.png -> manor-owner/shared/eyes/feminine/foo.webp
  const stripped = assetPath.replace(/^assets\//, '').replace(/\.png$/i, '.webp');
  return `manor-owner/${stripped}`;
}

async function exportLayer(relPngPath) {
  const srcFile = path.join(PIXELIZED_DIR, relPngPath.replace(/^assets\//, ''));
  const pubRel = toPublicRel(relPngPath);
  const outFile = path.join(root, 'public', pubRel);
  await mkdir(path.dirname(outFile), { recursive: true });
  await sharp(srcFile)
    .extract(CROP)
    .webp({ quality: 85, alphaQuality: 100, effort: 6 })
    .toFile(outFile);
  return pubRel;
}

async function exportThumb(id, category, frontRelPng, backRelPng = null, bodyOverlayRelPng = null) {
  const box = THUMB_CROPS[category];
  const layers = [];
  if (backRelPng) {
    layers.push(path.join(PIXELIZED_DIR, backRelPng.replace(/^assets\//, '')));
  }
  if (bodyOverlayRelPng) {
    layers.push(path.join(PIXELIZED_DIR, bodyOverlayRelPng.replace(/^assets\//, '')));
  }
  layers.push(path.join(PIXELIZED_DIR, frontRelPng.replace(/^assets\//, '')));

  const [first, ...rest] = layers;
  let pipeline = sharp(first);
  if (rest.length) {
    pipeline = pipeline.composite(rest.map((input) => ({ input })));
  }
  const composited = await pipeline.png().toBuffer();

  let cropped;
  if (Object.hasOwn(TRIM_THUMB_PADS, category)) {
    // 按单件实际非透明包围盒裁剪并留小边距，保证短发/低帮鞋/小发卡与长发/长靴同等饱满清晰
    const padRatio = TRIM_THUMB_PADS[category];
    const trimmed = await sharp(composited).trim({ threshold: 10 }).png().toBuffer({ resolveWithObject: true });
    const inner = Math.round(THUMB_SIZE * (1 - padRatio * 2));
    const resized = await sharp(trimmed.data)
      .resize(inner, inner, {
        fit: 'contain',
        background: { r: 0, g: 0, b: 0, alpha: 0 },
        kernel: sharp.kernel.lanczos3,
      })
      .png()
      .toBuffer();
    cropped = await sharp({
      create: { width: THUMB_SIZE, height: THUMB_SIZE, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } },
    })
      .composite([{ input: resized, gravity: 'center' }])
      .webp({ quality: 88, alphaQuality: 100, effort: 6 })
      .toBuffer();
  } else {
    // 肤色与眼睛按紧致人脸特写框提取，平滑缩放到 128x128 透明画布
    cropped = await sharp(composited)
      .extract(box)
      .resize(THUMB_SIZE, THUMB_SIZE, {
        fit: 'contain',
        background: { r: 0, g: 0, b: 0, alpha: 0 },
        kernel: sharp.kernel.lanczos3,
      })
      .webp({ quality: 88, alphaQuality: 100, effort: 6 })
      .toBuffer();
  }

  const thumbRel = `manor-owner/thumbs/${category}/${id}.webp`;
  const thumbFile = path.join(root, 'public', thumbRel);
  await mkdir(path.dirname(thumbFile), { recursive: true });
  await writeFile(thumbFile, cropped);
  return thumbRel;
}

async function main() {
  const manifest = JSON.parse(await readFile(SRC_MANIFEST, 'utf8'));

  // 1. 像素化全部源图
  console.log('步骤 1/4: 使用 farm-pixelize 像素化源素材...');
  await rm(PIXELIZED_DIR, { recursive: true, force: true });
  const { stdout } = await execFileAsync(process.execPath, [
    PIXELIZE_SCRIPT,
    '--in', path.join(SRC_ROOT, 'assets'),
    '--out', PIXELIZED_DIR,
    '--skin', 'body',
    '--eyes', 'eyes',
  ]);
  console.log(stdout.trim());

  // 2. 清理并重建 public/manor-owner/
  console.log('步骤 2/4: 裁切、缩放并压缩导出 WebP 图层与缩略图...');
  await rm(PUBLIC_OUT, { recursive: true, force: true });
  await mkdir(PUBLIC_OUT, { recursive: true });

  const baseBodyThumbOverlay = manifest.assets.body_b.body[0].path; // 用于眼睛缩略图衬底，让眼睛在卡片上清晰可见

  // 2a. 体型与肤色（按 skinKey 合并，便于切换 bodyType 时保持肤色）
  const skins = [];
  for (const key of SKIN_KEYS) {
    const a = manifest.assets.body_a.body.find((b) => skinKeyFromId(b.id) === key);
    const b = manifest.assets.body_b.body.find((b) => skinKeyFromId(b.id) === key);
    const pathA = await exportLayer(a.path);
    const pathB = await exportLayer(b.path);
    const thumb = await exportThumb(`skin_${key}`, 'body', b.path);
    skins.push({
      id: key,
      hex: SKIN_HEX[key],
      body_a: pathA,
      body_b: pathB,
      thumb,
    });
  }

  // 2b. 眼睛（含 4 表情）
  const eyes = [];
  for (const item of manifest.assets.shared.eyes) {
    const expressions = {};
    for (const [expr, p] of Object.entries(item.expressions)) {
      expressions[expr] = await exportLayer(p);
    }
    const thumb = await exportThumb(item.id, 'eyes', item.expressions.smile, null, baseBodyThumbOverlay);
    eyes.push({
      id: item.id,
      style: item.style,
      expressions,
      thumb,
    });
  }

  // 2c. 发型（含可选 back_path）
  const hair = [];
  for (const item of manifest.assets.shared.hair) {
    const front = await exportLayer(item.path);
    const back = item.back_path ? await exportLayer(item.back_path) : undefined;
    const thumb = await exportThumb(item.id, 'hair', item.path, item.back_path ?? null);
    hair.push({
      id: item.id,
      style: item.id.startsWith('hair_m') ? 'masculine' : item.style,
      path: front,
      ...(back ? { back_path: back } : {}),
      thumb,
    });
  }

  // 2d. 头饰（含可选 back_path 与 closedCrown 标记）
  const closedSet = new Set(manifest.z_order_rules.closed_crown_hat_ids ?? []);
  const headwear = [];
  for (const item of manifest.assets.shared.headwear) {
    const front = await exportLayer(item.path);
    const back = item.back_path ? await exportLayer(item.back_path) : undefined;
    const thumb = await exportThumb(item.id, 'headwear', item.path, item.back_path ?? null);
    headwear.push({
      id: item.id,
      style: item.style,
      closedCrown: closedSet.has(item.id),
      path: front,
      ...(back ? { back_path: back } : {}),
      thumb,
    });
  }

  // 2e. 服装（合并 body_a / body_b 路径）
  const outfits = [];
  for (const itemA of manifest.assets.body_a.outfit) {
    const itemB = manifest.assets.body_b.outfit.find((o) => o.id === itemA.id);
    if (!itemB) throw new Error(`body_b 缺少服装: ${itemA.id}`);
    const pathA = await exportLayer(itemA.path);
    const pathB = await exportLayer(itemB.path);
    const thumb = await exportThumb(itemA.id, 'outfit', itemA.path);
    outfits.push({
      id: itemA.id,
      style: itemA.style,
      body_a: pathA,
      body_b: pathB,
      thumb,
    });
  }

  // 2f. 鞋子（合并 body_a / body_b 路径）
  const shoesOverSet = new Set(manifest.z_order_rules.shoes_over_outfit_ids ?? []);
  const shoes = [];
  for (const itemA of manifest.assets.body_a.shoes) {
    const itemB = manifest.assets.body_b.shoes.find((s) => s.id === itemA.id);
    if (!itemB) throw new Error(`body_b 缺少鞋子: ${itemA.id}`);
    const pathA = await exportLayer(itemA.path);
    const pathB = await exportLayer(itemB.path);
    const thumb = await exportThumb(itemA.id, 'shoes', itemA.path);
    shoes.push({
      id: itemA.id,
      style: itemA.style,
      overOutfit: shoesOverSet.has(itemA.id),
      body_a: pathA,
      body_b: pathB,
      thumb,
    });
  }

  // 3. 写入运行时清单 src/content/manor-owner.json
  console.log('步骤 3/4: 生成 src/content/manor-owner.json...');
  const runtime = {
    canvas: { width: OUT_W, height: OUT_H },
    // 头像裁切区（基于 235x510 输出画布，居中覆盖头部与肩领，留出帽檐空间）
    avatarCrop: {
      x: Math.round((255 - CROP.left) / SCALE),
      y: Math.round((165 - CROP.top) / SCALE),
      width: Math.round(310 / SCALE),
      height: Math.round(310 / SCALE),
    },
    // tuckHairUnderClosedHat 换算后的阈值（源画布 292/320 映射至 235x510）
    hatTuck: {
      pocketMaxY: Math.round((292 - CROP.top) / SCALE),
      islandMaxY: Math.round((320 - CROP.top) / SCALE),
      rimPadPx: Math.max(2, Math.round(4 / SCALE)),
      maxIslandPx: Math.max(20, Math.round(150 / (SCALE * SCALE))),
    },
    expressions: ['smile', 'happy', 'unhappy', 'angry'],
    defaultAppearance: {
      bodyType: 'body_b',
      skin: 'porcelain',
      eyes: 'eyes_f1_emerald',
      hair: 'hair_f1_cream_braids',
      outfit: 'outfit_f1_olive_apron',
      shoes: 'shoes_f1_mary_janes',
      headwear: 'headwear_f1_straw_hat',
    },
    skins,
    eyes,
    hair,
    headwear,
    outfits,
    shoes,
  };
  await writeFile(RUNTIME_MANIFEST, JSON.stringify(runtime, null, 2) + '\n', 'utf8');

  // 4. 统计导出大小并生成审图对照（原图拼装 vs 像素化导出 WebP 拼装 + 缩略图拼版）
  let totalBytes = 0;
  let totalFiles = 0;
  async function walk(dir) {
    const entries = await (await import('node:fs/promises')).readdir(dir, { withFileTypes: true });
    for (const e of entries) {
      const full = path.join(dir, e.name);
      if (e.isDirectory()) await walk(full);
      else {
        totalFiles++;
        totalBytes += (await stat(full)).size;
      }
    }
  }
  await walk(PUBLIC_OUT);

  // 拼装一张 470x1020 原尺寸完整角色供视觉检查像素质感（1:1 不缩放）
  const demoLayers = [
    path.join(root, 'public', headwear[0].back_path),
    path.join(root, 'public', skins[0].body_b),
    path.join(root, 'public', shoes[0].body_b),
    path.join(root, 'public', outfits[0].body_b),
    path.join(root, 'public', eyes[0].expressions.smile),
    path.join(root, 'public', hair[0].path),
    path.join(root, 'public', headwear[0].path),
  ];
  const compBuf = await sharp(demoLayers[0])
    .composite(demoLayers.slice(1).map((input) => ({ input })))
    .png()
    .toBuffer();

  // 取前 6 个缩略图拼成一排（肤色/眼睛/发型/帽子/衣服/鞋子各 1 个）
  const sampleThumbs = [
    skins[0].thumb, eyes[0].thumb, hair[0].thumb, headwear[0].thumb, outfits[0].thumb, shoes[0].thumb,
  ].map((rel, idx) => ({
    input: path.join(root, 'public', rel),
    left: OUT_W + 24 + (idx % 2) * (THUMB_SIZE + 16),
    top: 24 + Math.floor(idx / 2) * (THUMB_SIZE + 16),
  }));

  const previewOut = path.join(root, 'assets/source/ui-reviews/pixelize/manor-owner-preview.png');
  await sharp({
    create: { width: OUT_W + 260, height: OUT_H, channels: 4, background: { r: 246, g: 237, b: 222, alpha: 1 } },
  })
    .composite([{ input: compBuf, left: 0, top: 0 }, ...sampleThumbs])
    .png()
    .toFile(previewOut);

  console.log(`步骤 4/4: 导出完成！共 ${totalFiles} 个 WebP 文件，总计 ${(totalBytes / 1024 / 1024).toFixed(2)} MB`);
  console.log(`审图文件: ${previewOut}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
