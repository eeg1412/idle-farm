import { existsSync } from 'node:fs';
import { copyFile, mkdir, stat } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ARTIFACT_DIR = process.argv[2]
  ?? 'C:/Users/eeg14/.gemini/antigravity/brain/a5ed923d-03fc-4123-a550-355b8e8f05ea';

const CREST_SRC = path.join(ARTIFACT_DIR, 'player_manor_avatar_icon_1798117247556.jpg');
const ABANDON_SRC = path.join(ARTIFACT_DIR, 'forfeit_flag_icon_1798117247193.jpg');
const VICTORY_SRC = path.join(ARTIFACT_DIR, 'riichi_victory_fan_centerpiece_1798123549057.png');
const TABLE_BTN_ACTIVE_SRC = path.join(ARTIFACT_DIR, 'table_btn_jade_active_1798123662372.png');
const SCORE_CARD_SRC = path.join(ARTIFACT_DIR, 'mahjong_score_plaque_wide_1798119521359.jpg');
const LOBBY_KIT_SRC = path.join(ARTIFACT_DIR, 'japanese_manor_ui_2x2_spritesheet_1798119041874.jpg');
const BUTTON_KIT_SRC = path.join(ARTIFACT_DIR, 'ui_button_plaque_spritesheet_1798119074621.jpg');
const SETTLEMENT_SRC = path.join(ARTIFACT_DIR, 'mahjong_settlement_bg_1798115721434.jpg');
const ORNAMENTS_SRC = path.join(ARTIFACT_DIR, 'mahjong_ui_ornaments_sheet_1798115719942.jpg');

const HUMAN_ROLE_FOLDERS = [
  ['tasks', '01_任务管理', '任务管理'],
  ['estate', '02_庄园管理', '庄园管理'],
  ['livestock', '03_畜牧管理', '畜牧管理'],
  ['field', '04_农田管理', '农田管理'],
  ['mine', '05_矿洞管理', '矿洞管理'],
  ['fish', '06_渔场管理', '渔场管理'],
  ['processing', '07_加工管理', '加工管理'],
  ['refining', '08_精制管理', '精制管理'],
  ['warehouse', '09_仓库管理', '仓库管理'],
  ['research', '10_研发管理', '研发管理'],
  ['merchant', '11_行脚商', '行脚商'],
  ['orders', '12_订单管理', '订单管理'],
  ['construction', '13_建造管理', '建造管理'],
  ['commerce', '14_商业管理', '商业管理'],
];

function clampByte(v) {
  return v < 0 ? 0 : v > 255 ? 255 : Math.round(v);
}

/**
 * Exterior flood-fill white background removal with 1px soft anti-aliased fringe.
 * Only touches pixels connected to the outer border, preserving interior whites.
 */
function floodFillRemoveWhite(data, width, height, channels, { threshold = 236, chromaTol = 20 } = {}) {
  const buf = Buffer.from(data);
  const idx = (x, y) => (y * width + x) * channels;
  const visited = new Uint8Array(width * height);
  const queue = new Int32Array(width * height);
  let head = 0;
  let tail = 0;

  const isBg = (x, y) => {
    const i = idx(x, y);
    const r = buf[i], g = buf[i + 1], b = buf[i + 2], a = buf[i + 3];
    if (a < 16) return true;
    const maxC = Math.max(r, g, b);
    const minC = Math.min(r, g, b);
    return minC >= threshold && (maxC - minC) <= chromaTol;
  };

  const push = (x, y) => {
    const p = y * width + x;
    if (visited[p] || !isBg(x, y)) return;
    visited[p] = 1;
    queue[tail++] = p;
  };

  for (let x = 0; x < width; x++) {
    push(x, 0);
    push(x, height - 1);
  }
  for (let y = 0; y < height; y++) {
    push(0, y);
    push(width - 1, y);
  }

  while (head < tail) {
    const p = queue[head++];
    const x = p % width;
    const y = (p - x) / width;
    buf[p * channels + 3] = 0;
    if (x > 0) push(x - 1, y);
    if (x + 1 < width) push(x + 1, y);
    if (y > 0) push(x, y - 1);
    if (y + 1 < height) push(x, y + 1);
  }

  // 1px soft anti-aliasing on pixels directly bordering transparent exterior
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const p = y * width + x;
      if (visited[p]) continue;
      const touchesBg = visited[p - 1] || visited[p + 1] || visited[p - width] || visited[p + width];
      if (!touchesBg) continue;
      const i = p * channels;
      const r = buf[i], g = buf[i + 1], b = buf[i + 2];
      const minC = Math.min(r, g, b);
      const maxC = Math.max(r, g, b);
      const luma = 0.299 * r + 0.587 * g + 0.114 * b;
      if (luma >= 185 && (maxC - minC) <= 36) {
        // Compute soft alpha inversely proportional to brightness near white
        const alpha = Math.max(0, Math.min(1, (242 - luma) / 57));
        if (alpha <= 0.04) {
          buf[i + 3] = 0;
        } else {
          buf[i] = clampByte((r - (1 - alpha) * 255) / alpha);
          buf[i + 1] = clampByte((g - (1 - alpha) * 255) / alpha);
          buf[i + 2] = clampByte((b - (1 - alpha) * 255) / alpha);
          buf[i + 3] = clampByte(alpha * 255);
        }
      } else if (minC >= 220 && (maxC - minC) <= 28) {
        buf[i + 3] = 0;
      }
    }
  }

  return buf;
}

/**
 * Un-blend red watercolor/ink brush splash from white background into smooth alpha.
 */
function unblendRedBrushFromWhite(data, width, height, channels) {
  const buf = Buffer.from(data);
  const total = width * height;
  for (let p = 0; p < total; p++) {
    const i = p * channels;
    const r = buf[i], g = buf[i + 1], b = buf[i + 2];
    const minC = Math.min(r, g, b);
    const dist = 255 - minC;
    if (dist <= 10) {
      buf[i + 3] = 0;
      continue;
    }
    if (dist >= 165) {
      buf[i + 3] = 255;
      continue;
    }
    const alpha = (dist - 10) / 155;
    buf[i] = clampByte((r - (1 - alpha) * 255) / alpha);
    buf[i + 1] = clampByte((g - (1 - alpha) * 255) / alpha);
    buf[i + 2] = clampByte((b - (1 - alpha) * 255) / alpha);
    buf[i + 3] = clampByte(alpha * 255);
  }
  return buf;
}

function findAlphaBounds(buf, width, height, channels, alphaThreshold = 16) {
  let minX = width;
  let minY = height;
  let maxX = -1;
  let maxY = -1;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const a = buf[(y * width + x) * channels + 3];
      if (a >= alphaThreshold) {
        if (x < minX) minX = x;
        if (y < minY) minY = y;
        if (x > maxX) maxX = x;
        if (y > maxY) maxY = y;
      }
    }
  }
  if (maxX < minX || maxY < minY) return null;
  return { left: minX, top: minY, width: maxX - minX + 1, height: maxY - minY + 1 };
}

async function exportCenteredSquare(buf, width, height, channels, bounds, outPath, canvasSize, contentSize, quality) {
  const resized = await sharp(buf, { raw: { width, height, channels } })
    .extract(bounds)
    .resize(contentSize, contentSize, { fit: 'inside', kernel: 'lanczos3' })
    .png()
    .toBuffer({ resolveWithObject: true });

  const padLeft = Math.floor((canvasSize - resized.info.width) / 2);
  const padTop = Math.floor((canvasSize - resized.info.height) / 2);
  await sharp({
    create: { width: canvasSize, height: canvasSize, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } },
  })
    .composite([{ input: resized.data, left: padLeft, top: padTop }])
    .webp({ quality, alphaQuality: 100 })
    .toFile(outPath);
}

async function exportMaxWidth(buf, width, height, channels, bounds, outPath, maxWidth, quality) {
  const targetWidth = Math.min(bounds.width, maxWidth);
  await sharp(buf, { raw: { width, height, channels } })
    .extract(bounds)
    .resize({ width: targetWidth, kernel: 'lanczos3', withoutEnlargement: true })
    .webp({ quality, alphaQuality: 100 })
    .toFile(outPath);
}

async function exportFullPortrait(inputPath, outPath) {
  const { data, info } = await sharp(inputPath).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const bounds = findAlphaBounds(data, info.width, info.height, info.channels, 16);
  if (!bounds) throw new Error(`Empty alpha bounds for portrait: ${inputPath}`);

  await mkdir(path.dirname(outPath), { recursive: true });
  await sharp(data, { raw: { width: info.width, height: info.height, channels: info.channels } })
    .extract(bounds)
    .resize({ height: 760, kernel: 'lanczos3', withoutEnlargement: true })
    .webp({ quality: 82, alphaQuality: 100 })
    .toFile(outPath);
}

// Ensure output directories exist
await mkdir('assets/source/ui-icons/raw', { recursive: true });
await mkdir('assets/source/art/mahjong', { recursive: true });
await mkdir('public/ui-icons', { recursive: true });
await mkdir('public/art/mahjong/full-portraits', { recursive: true });

const exported = [];

// 1. Player estate crest avatar & emblem
{
  const { data, info } = await sharp(CREST_SRC).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const cleanBuf = floodFillRemoveWhite(data, info.width, info.height, info.channels);
  await sharp(cleanBuf, { raw: { width: info.width, height: info.height, channels: info.channels } })
    .png()
    .toFile('assets/source/ui-icons/raw/mahjong-player-avatar.png');

  const bounds = findAlphaBounds(cleanBuf, info.width, info.height, info.channels, 16);
  if (!bounds) throw new Error('Empty bounds for player crest');

  await exportCenteredSquare(
    cleanBuf, info.width, info.height, info.channels, bounds,
    'public/ui-icons/mahjong-player-avatar.webp',
    96, 90, 78,
  );
  exported.push('public/ui-icons/mahjong-player-avatar.webp');

  await exportCenteredSquare(
    cleanBuf, info.width, info.height, info.channels, bounds,
    'public/art/mahjong/player-emblem.webp',
    384, 360, 84,
  );
  exported.push('public/art/mahjong/player-emblem.webp');
}

// 1b. Forfeit white flag icon (mahjong-abandon)
{
  const { data, info } = await sharp(ABANDON_SRC).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const cleanBuf = floodFillRemoveWhite(data, info.width, info.height, info.channels);
  await sharp(cleanBuf, { raw: { width: info.width, height: info.height, channels: info.channels } })
    .png()
    .toFile('assets/source/ui-icons/raw/mahjong-abandon.png');

  const bounds = findAlphaBounds(cleanBuf, info.width, info.height, info.channels, 16);
  if (!bounds) throw new Error('Empty bounds for forfeit flag icon');

  await exportCenteredSquare(
    cleanBuf, info.width, info.height, info.channels, bounds,
    'public/ui-icons/mahjong-abandon.webp',
    96, 84, 78,
  );
  exported.push('public/ui-icons/mahjong-abandon.webp');
}

// 1c. Player Victory Centerpiece vertical art (player-victory-art.webp, native RGBA transparent PNG)
{
  const srcArchive = 'assets/source/art/mahjong/player-victory-art.png';
  await copyFile(VICTORY_SRC, srcArchive);

  const { data, info } = await sharp(srcArchive).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const bounds = findAlphaBounds(data, info.width, info.height, info.channels, 8);
  if (!bounds) throw new Error('Empty bounds for player victory art');

  await sharp(data, { raw: { width: info.width, height: info.height, channels: info.channels } })
    .extract(bounds)
    .resize({ height: 760, kernel: 'lanczos3', withoutEnlargement: true })
    .webp({ quality: 86, alphaQuality: 100 })
    .toFile('public/art/mahjong/player-victory-art.webp');
  exported.push('public/art/mahjong/player-victory-art.webp');
}

// 1d. Table active jade pill button (table-btn-active.webp, native RGBA transparent PNG)
{
  const srcArchive = 'assets/source/art/mahjong/table-btn-active.png';
  await copyFile(TABLE_BTN_ACTIVE_SRC, srcArchive);

  const { data, info } = await sharp(srcArchive).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const bounds = findAlphaBounds(data, info.width, info.height, info.channels, 8);
  if (!bounds) throw new Error('Empty bounds for table-btn-active');

  await sharp(data, { raw: { width: info.width, height: info.height, channels: info.channels } })
    .extract(bounds)
    .resize({ width: 320, kernel: 'lanczos3', withoutEnlargement: true })
    .webp({ quality: 86, alphaQuality: 100 })
    .toFile('public/art/mahjong/table-btn-active.webp');
  exported.push('public/art/mahjong/table-btn-active.webp');
}

// 2. Settlement board background + Mahjong Soul Score-Flow Card Plate
{
  await sharp(SETTLEMENT_SRC).png().toFile('assets/source/art/mahjong/settlement-board.png');
  await sharp(SETTLEMENT_SRC)
    .resize(1440, 810, { fit: 'cover', kernel: 'lanczos3' })
    .webp({ quality: 80 })
    .toFile('public/art/mahjong/settlement-board.webp');
  exported.push('public/art/mahjong/settlement-board.webp');
}

{
  const { data, info } = await sharp(SCORE_CARD_SRC).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const clean = floodFillRemoveWhite(data, info.width, info.height, info.channels, { threshold: 232, chromaTol: 24 });
  await sharp(clean, { raw: { width: info.width, height: info.height, channels: info.channels } })
    .png()
    .toFile('assets/source/art/mahjong/score-flow-card.png');
  const bounds = findAlphaBounds(clean, info.width, info.height, info.channels, 16);
  if (!bounds) throw new Error('Empty bounds for score-flow-card');
  await exportMaxWidth(clean, info.width, info.height, info.channels, bounds, 'public/art/mahjong/score-flow-card.webp', 640, 86);
  exported.push('public/art/mahjong/score-flow-card.webp');
}

// 2b. Lobby hand-painted UI kit (2x2)
{
  await sharp(LOBBY_KIT_SRC).png().toFile('assets/source/art/mahjong/lobby-ui-kit.png');
  const meta = await sharp(LOBBY_KIT_SRC).metadata();
  const fullW = meta.width;
  const fullH = meta.height;
  const halfW = Math.floor(fullW / 2);
  const halfH = Math.floor(fullH / 2);
  const quads = [
    { left: 0, top: 0, width: halfW, height: halfH, out: 'public/art/mahjong/lobby-signboard.webp', maxW: 520 },
    { left: halfW, top: 0, width: fullW - halfW, height: halfH, out: 'public/art/mahjong/lobby-rule-ribbon.webp', maxW: 640 },
    { left: 0, top: halfH, width: halfW, height: fullH - halfH, out: 'public/art/mahjong/lobby-btn-green.webp', maxW: 420 },
    { left: halfW, top: halfH, width: fullW - halfW, height: fullH - halfH, out: 'public/art/mahjong/lobby-btn-start.webp', maxW: 520 },
  ];
  for (const q of quads) {
    const { data, info } = await sharp(LOBBY_KIT_SRC)
      .extract({ left: q.left, top: q.top, width: q.width, height: q.height })
      .ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    const clean = floodFillRemoveWhite(data, info.width, info.height, info.channels, { threshold: 232, chromaTol: 24 });
    const bounds = findAlphaBounds(clean, info.width, info.height, info.channels, 16);
    if (!bounds) throw new Error(`Empty bounds for ${q.out}`);
    await exportMaxWidth(clean, info.width, info.height, info.channels, bounds, q.out, q.maxW, 84);
    exported.push(q.out);
  }
}

// 2c. Lobby cream button + Table dark-walnut brass button & plaque kit (2x2)
{
  await sharp(BUTTON_KIT_SRC).png().toFile('assets/source/art/mahjong/button-skins-kit.png');
  const meta = await sharp(BUTTON_KIT_SRC).metadata();
  const fullW = meta.width;
  const fullH = meta.height;
  const halfW = Math.floor(fullW / 2);
  const halfH = Math.floor(fullH / 2);
  const quads = [
    { left: 0, top: 0, width: halfW, height: halfH, out: 'public/art/mahjong/lobby-btn-cream.webp', maxW: 420 },
    { left: halfW, top: 0, width: fullW - halfW, height: halfH, out: 'public/art/mahjong/table-btn-walnut.webp', maxW: 320 },
    { left: 0, top: halfH, width: halfW, height: fullH - halfH, out: 'public/art/mahjong/table-btn-forfeit.webp', maxW: 320 },
    { left: halfW, top: halfH, width: fullW - halfW, height: fullH - halfH, out: 'public/art/mahjong/table-dora-frame.webp', maxW: 360 },
  ];
  for (const q of quads) {
    const { data, info } = await sharp(BUTTON_KIT_SRC)
      .extract({ left: q.left, top: q.top, width: q.width, height: q.height })
      .ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    const clean = floodFillRemoveWhite(data, info.width, info.height, info.channels, { threshold: 232, chromaTol: 24 });
    const bounds = findAlphaBounds(clean, info.width, info.height, info.channels, 16);
    if (!bounds) throw new Error(`Empty bounds for ${q.out}`);
    await exportMaxWidth(clean, info.width, info.height, info.channels, bounds, q.out, q.maxW, 84);
    exported.push(q.out);
  }
}

// 3. 4-in-1 mahjong ornaments sheet
{
  await sharp(ORNAMENTS_SRC).png().toFile('assets/source/art/mahjong/mahjong-ui-ornaments.png');
  const meta = await sharp(ORNAMENTS_SRC).metadata();
  const fullW = meta.width;
  const fullH = meta.height;
  const halfW = Math.floor(fullW / 2);
  const halfH = Math.floor(fullH / 2);

  // TL: round-banner.webp
  {
    const { data, info } = await sharp(ORNAMENTS_SRC)
      .extract({ left: 0, top: 0, width: halfW, height: halfH })
      .ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    const clean = floodFillRemoveWhite(data, info.width, info.height, info.channels);
    const bounds = findAlphaBounds(clean, info.width, info.height, info.channels, 16);
    if (!bounds) throw new Error('Empty bounds for round-banner');
    await exportMaxWidth(clean, info.width, info.height, info.channels, bounds, 'public/art/mahjong/round-banner.webp', 540, 82);
    exported.push('public/art/mahjong/round-banner.webp');
  }

  // TR: brush-splash-red.webp
  {
    const { data, info } = await sharp(ORNAMENTS_SRC)
      .extract({ left: halfW, top: 0, width: fullW - halfW, height: halfH })
      .ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    const clean = unblendRedBrushFromWhite(data, info.width, info.height, info.channels);
    const bounds = findAlphaBounds(clean, info.width, info.height, info.channels, 12);
    if (!bounds) throw new Error('Empty bounds for brush-splash-red');
    await exportMaxWidth(clean, info.width, info.height, info.channels, bounds, 'public/art/mahjong/brush-splash-red.webp', 360, 82);
    exported.push('public/art/mahjong/brush-splash-red.webp');
  }

  // BL: han-medallion.webp
  {
    const { data, info } = await sharp(ORNAMENTS_SRC)
      .extract({ left: 0, top: halfH, width: halfW, height: fullH - halfH })
      .ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    const clean = floodFillRemoveWhite(data, info.width, info.height, info.channels);
    const bounds = findAlphaBounds(clean, info.width, info.height, info.channels, 16);
    if (!bounds) throw new Error('Empty bounds for han-medallion');
    await exportCenteredSquare(clean, info.width, info.height, info.channels, bounds, 'public/art/mahjong/han-medallion.webp', 240, 232, 82);
    exported.push('public/art/mahjong/han-medallion.webp');
  }

  // BR: action-seal.webp
  {
    const { data, info } = await sharp(ORNAMENTS_SRC)
      .extract({ left: halfW, top: halfH, width: fullW - halfW, height: fullH - halfH })
      .ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    const clean = floodFillRemoveWhite(data, info.width, info.height, info.channels);
    const bounds = findAlphaBounds(clean, info.width, info.height, info.channels, 16);
    if (!bounds) throw new Error('Empty bounds for action-seal');
    await exportMaxWidth(clean, info.width, info.height, info.channels, bounds, 'public/art/mahjong/action-seal.webp', 280, 82);
    exported.push('public/art/mahjong/action-seal.webp');
  }
}

// 4. 30 character full portraits (14 human roles × 2 genders + robot male & female)
const portraitsExported = [];
for (const [role, folder, prefix] of HUMAN_ROLE_FOLDERS) {
  for (const [gender, label] of [['female', '女'], ['male', '男']]) {
    const src = path.join('docs/Pixel-Characters-Complete-Pack/立绘', folder, `${prefix}_${label}_高兴.png`);
    const dst = `public/art/mahjong/full-portraits/${role}/${gender}-happy.webp`;
    await exportFullPortrait(src, dst);
    portraitsExported.push(dst);
  }
}

// Robot portraits
{
  const robotMaleSrc = 'docs/Pixel-Characters-Complete-Pack/立绘/15_夜班代工机器人/robot-night-shift.png';
  const robotMaleDst = 'public/art/mahjong/full-portraits/robot/male-happy.webp';
  await exportFullPortrait(robotMaleSrc, robotMaleDst);
  portraitsExported.push(robotMaleDst);

  const robotFemaleHd = 'assets/source/art/managers/robot/female-happy-hd.png';
  const robotFemaleSrc = existsSync(robotFemaleHd)
    ? robotFemaleHd
    : 'public/art/managers/portraits/robot/female-happy.webp';
  const robotFemaleDst = 'public/art/mahjong/full-portraits/robot/female-happy.webp';
  await exportFullPortrait(robotFemaleSrc, robotFemaleDst);
  portraitsExported.push(robotFemaleDst);
}

// Verify all outputs exist and are non-empty
const allOutputs = [...exported, ...portraitsExported];
for (const file of allOutputs) {
  const s = await stat(file);
  if (s.size <= 0) throw new Error(`Generated empty file: ${file}`);
}

console.log(JSON.stringify({
  newArtCount: exported.length,
  portraitCount: portraitsExported.length,
  exported,
  portraitsExported,
}, null, 2));
