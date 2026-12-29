/**
 * Reusable verification and compositing QA script for Idle Farm Manor Owner modular portrait parts.
 * Usage:
 *   node verify_and_composite.mjs --body body_a_porcelain.png --arm-mask body_a_arms_mask.png [--front-max-x 405] --outfit new_outfit.png --outfit-back new_outfit_back.png --shoes new_shoes.png --hair hair.png --hair-back hair_back.png --headwear hat.png --headwear-back hat_back.png --out qa_preview.png
 */
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';
import sharp from 'sharp';

export const EXPECTED_SIZE = [832, 1248];
export const SAFE_CROP_FULL = { left: 185, top: 165, width: 655 - 185, height: 1185 - 165 };
export const SAFE_CROP_HEAD = { left: 240, top: 165, width: 580 - 240, height: 520 - 165 };
export const SAFE_CROP_FEET = { left: 240, top: 880, width: 580 - 240, height: 1185 - 880 };
export const DEFAULT_ARM_FRONT_MAX_X_FULL = 405;
export const DEFAULT_ARM_FRONT_MAX_X_CROPPED = 220;

const [EXPECTED_WIDTH, EXPECTED_HEIGHT] = EXPECTED_SIZE;

export function defaultArmFrontMaxX(width = EXPECTED_WIDTH) {
  if (width === SAFE_CROP_FULL.width) return DEFAULT_ARM_FRONT_MAX_X_CROPPED;
  if (width === EXPECTED_WIDTH) return DEFAULT_ARM_FRONT_MAX_X_FULL;
  return Math.round((DEFAULT_ARM_FRONT_MAX_X_FULL / EXPECTED_WIDTH) * width);
}

function modeFromMetadata(meta) {
  if (meta.channels === 4 && meta.hasAlpha) return 'RGBA';
  if (meta.channels === 3) return 'RGB';
  if (meta.channels === 2 && meta.hasAlpha) return 'LA';
  if (meta.channels === 1) return 'L';
  return `${meta.space ?? 'UNKNOWN'}(${meta.channels ?? 0})`;
}

export async function auditPng(filePath) {
  const img = sharp(filePath);
  const meta = await img.metadata();
  const mode = modeFromMetadata(meta);
  const { data, info } = await img.ensureAlpha().raw().toBuffer({ resolveWithObject: true });

  const width = info.width;
  const height = info.height;
  const totalPixels = width * height;
  const ignoreXStart = Math.max(0, width - 140);
  const ignoreYStart = Math.max(0, height - 140);

  let transCount = 0;
  let minX = width;
  let minY = height;
  let maxX = -1;
  let maxY = -1;

  for (let y = 0; y < height; y++) {
    const inIgnoreY = y >= ignoreYStart;
    const rowOffset = y * width * 4;
    for (let x = 0; x < width; x++) {
      const alpha = inIgnoreY && x >= ignoreXStart ? 0 : data[rowOffset + x * 4 + 3];
      if (alpha < 10) transCount++;
      if (alpha > 20) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  const transPct = (transCount / totalPixels) * 100;
  const hasOpaque = maxX >= 0;
  const bbox = hasOpaque ? [minX, minY, maxX, maxY] : [0, 0, 0, 0];
  const ok =
    mode === 'RGBA' &&
    width === EXPECTED_WIDTH &&
    height === EXPECTED_HEIGHT &&
    transPct >= 50.0 &&
    hasOpaque;

  return {
    path: filePath,
    ok,
    mode,
    size: [width, height],
    transPct: Math.round(transPct * 10) / 10,
    bbox,
  };
}

export async function applyClipPolyToRgba(hairRgba, clipPoly, width = EXPECTED_WIDTH, height = EXPECTED_HEIGHT) {
  if (!clipPoly || clipPoly.length < 3) return hairRgba;
  const pts = clipPoly.map(([x, y]) => `${x},${y}`).join(' ');
  const svg = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><polygon points="${pts}" fill="#ffffff"/></svg>`,
  );
  return sharp(Buffer.from(hairRgba), { raw: { width, height, channels: 4 } })
    .composite([{ input: svg, blend: 'dest-out' }])
    .raw()
    .toBuffer();
}

function removeFloatingHairIslands(out, width, height, scanMaxY = 320, maxIslandPx = 150) {
  const scanH = Math.min(scanMaxY, height);
  const visited = new Uint8Array(scanH * width);
  const queue = new Int32Array(scanH * width);
  const comp = [];
  const dirs = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
    [-1, -1],
    [-1, 1],
    [1, -1],
    [1, 1],
  ];

  for (let sy = 0; sy < scanH; sy++) {
    for (let sx = 0; sx < width; sx++) {
      const startIdx = sy * width + sx;
      if (visited[startIdx] || out[startIdx * 4 + 3] <= 15) continue;

      visited[startIdx] = 1;
      let head = 0;
      let tail = 0;
      queue[tail++] = startIdx;
      comp.length = 0;

      while (head < tail) {
        const cur = queue[head++];
        comp.push(cur);
        const cy = Math.floor(cur / width);
        const cx = cur - cy * width;
        for (const [dy, dx] of dirs) {
          const ny = cy + dy;
          const nx = cx + dx;
          if (ny < 0 || ny >= scanH || nx < 0 || nx >= width) continue;
          const nIdx = ny * width + nx;
          if (!visited[nIdx] && out[nIdx * 4 + 3] > 15) {
            visited[nIdx] = 1;
            queue[tail++] = nIdx;
          }
        }
      }

      if (comp.length < maxIslandPx) {
        for (let i = 0; i < comp.length; i++) {
          out[comp[i] * 4 + 3] = 0;
        }
      }
    }
  }
}

const OUTER_BRIM_ALPHA_THRESHOLD = 16;
const OUTER_BRIM_EDGE_SPAN_PX = 4;
const OUTER_BRIM_SCAN_PAD_Y = 4;
const OUTER_BRIM_TUCK_INSET_PX = 2;
const OUTER_BRIM_MAX_OVERFLOW_PX = 28;
const OUTER_BRIM_ANCHOR_SPAN_PX = 42;
const OUTER_BRIM_FADE_H_PX = 44;

function smoothstep(t) {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

function sampleRowBilinearPremul(src, width, y, sx, out, outIdx) {
  if (sx <= -1 || sx >= width) {
    out[outIdx] = 0;
    out[outIdx + 1] = 0;
    out[outIdx + 2] = 0;
    out[outIdx + 3] = 0;
    return;
  }
  const x0 = Math.floor(sx);
  const x1 = x0 + 1;
  const f = sx - x0;
  const w0 = 1 - f;
  const w1 = f;
  const rowBase = y * width;
  const valid0 = x0 >= 0 && x0 < width;
  const valid1 = x1 >= 0 && x1 < width;
  const i0 = valid0 ? (rowBase + x0) * 4 : 0;
  const i1 = valid1 ? (rowBase + x1) * 4 : 0;
  const a0 = valid0 ? src[i0 + 3] : 0;
  const a1 = valid1 ? src[i1 + 3] : 0;
  const a = a0 * w0 + a1 * w1;
  if (a <= 0.5) {
    out[outIdx] = 0;
    out[outIdx + 1] = 0;
    out[outIdx + 2] = 0;
    out[outIdx + 3] = 0;
    return;
  }
  out[outIdx] = Math.round((src[i0] * a0 * w0 + src[i1] * a1 * w1) / a);
  out[outIdx + 1] = Math.round((src[i0 + 1] * a0 * w0 + src[i1 + 1] * a1 * w1) / a);
  out[outIdx + 2] = Math.round((src[i0 + 2] * a0 * w0 + src[i1 + 2] * a1 * w1) / a);
  out[outIdx + 3] = Math.round(a);
}

function compressOuterBrimHair(out, width, height, bounds, geom) {
  const { minX: hatMinX, maxX: hatMaxX, leftBrimBotY, rightBrimBotY } = bounds;
  if (hatMaxX < hatMinX) return;

  const { cropLeft, contentW, scale } = geom;
  const brimPadY = Math.max(1, Math.round(OUTER_BRIM_SCAN_PAD_Y * scale));
  const tuckInsetPx = Math.max(1, Math.round(OUTER_BRIM_TUCK_INSET_PX * scale));
  const maxOverflowPx = Math.round(OUTER_BRIM_MAX_OVERFLOW_PX * scale);
  const anchorSpan = Math.round(OUTER_BRIM_ANCHOR_SPAN_PX * scale);
  const fadeH = Math.max(1, Math.round(OUTER_BRIM_FADE_H_PX * scale));

  let leftHairMinX = width;
  let rightHairMaxX = -1;
  const leftScanMaxY = leftBrimBotY >= 0 ? Math.min(height - 1, leftBrimBotY + brimPadY) : -1;
  const rightScanMaxY = rightBrimBotY >= 0 ? Math.min(height - 1, rightBrimBotY + brimPadY) : -1;
  const scanMaxY = Math.max(leftScanMaxY, rightScanMaxY);

  for (let y = 0; y <= scanMaxY; y++) {
    const rowOff = y * width * 4;
    for (let x = 0; x < width; x++) {
      if (out[rowOff + x * 4 + 3] > OUTER_BRIM_ALPHA_THRESHOLD) {
        if (y <= leftScanMaxY && x < leftHairMinX) leftHairMinX = x;
        if (y <= rightScanMaxY && x > rightHairMaxX) rightHairMaxX = x;
      }
    }
  }

  const leftOverflow = leftHairMinX < hatMinX + tuckInsetPx
    ? Math.min(maxOverflowPx, (hatMinX + tuckInsetPx) - leftHairMinX)
    : 0;
  const rightOverflow = rightHairMaxX > hatMaxX - tuckInsetPx
    ? Math.min(maxOverflowPx, rightHairMaxX - (hatMaxX - tuckInsetPx))
    : 0;

  if (leftOverflow <= 0 && rightOverflow <= 0) return;

  const src = new Uint8Array(out);

  if (leftOverflow > 0 && leftBrimBotY >= 0) {
    const leftAnchorX = Math.min(cropLeft + Math.round(contentW * 0.42), hatMinX + anchorSpan);
    if (leftAnchorX > leftHairMinX + leftOverflow + 2) {
      const yEnd = Math.min(height - 1, leftBrimBotY + fadeH);
      const srcSpan = leftAnchorX - leftHairMinX;
      for (let y = 0; y <= yEnd; y++) {
        const vy = y <= leftBrimBotY ? 1 : 1 - smoothstep((y - leftBrimBotY) / fadeH);
        if (vy <= 1e-4) continue;
        const shift = vy * leftOverflow;
        const dstMinX = leftHairMinX + shift;
        const dstSpan = leftAnchorX - dstMinX;
        if (dstSpan <= 1) continue;
        for (let x = 0; x <= leftAnchorX; x++) {
          const outIdx = (y * width + x) * 4;
          const sx = x < dstMinX
            ? x - shift
            : leftHairMinX + ((x - dstMinX) / dstSpan) * srcSpan;
          sampleRowBilinearPremul(src, width, y, sx, out, outIdx);
        }
      }
    }
  }

  if (rightOverflow > 0 && rightBrimBotY >= 0) {
    const rightAnchorX = Math.max(cropLeft + Math.round(contentW * 0.58), hatMaxX - anchorSpan);
    if (rightAnchorX < rightHairMaxX - rightOverflow - 2) {
      const yEnd = Math.min(height - 1, rightBrimBotY + fadeH);
      const srcSpan = rightHairMaxX - rightAnchorX;
      for (let y = 0; y <= yEnd; y++) {
        const vy = y <= rightBrimBotY ? 1 : 1 - smoothstep((y - rightBrimBotY) / fadeH);
        if (vy <= 1e-4) continue;
        const shift = vy * rightOverflow;
        const dstMaxX = rightHairMaxX - shift;
        const dstSpan = dstMaxX - rightAnchorX;
        if (dstSpan <= 1) continue;
        for (let x = rightAnchorX; x < width; x++) {
          const outIdx = (y * width + x) * 4;
          const sx = x > dstMaxX
            ? x + shift
            : rightAnchorX + ((x - rightAnchorX) / dstSpan) * srcSpan;
          sampleRowBilinearPremul(src, width, y, sx, out, outIdx);
        }
      }
    }
  }
}

export function tuckHairUnderClosedHat(hairRgba, hatRgba, width = EXPECTED_WIDTH, height = EXPECTED_HEIGHT) {
  const out = new Uint8Array(hairRgba);
  const colMinY = new Int32Array(width).fill(-1);
  const colMaxY = new Int32Array(width).fill(-1);

  let xMin = width;
  let xMax = -1;

  for (let y = 0; y < height; y++) {
    const rowOffset = y * width * 4;
    for (let x = 0; x < width; x++) {
      const hatA = hatRgba[rowOffset + x * 4 + 3];
      if (hatA > OUTER_BRIM_ALPHA_THRESHOLD) {
        if (x < xMin) xMin = x;
        if (x > xMax) xMax = x;
        if (colMinY[x] === -1) colMinY[x] = y;
        colMaxY[x] = y;
      }
    }
  }

  if (xMax < 0) return out;

  const isFullCanvas = width === EXPECTED_WIDTH && height === EXPECTED_HEIGHT;
  const cropLeft = isFullCanvas ? SAFE_CROP_FULL.left : 0;
  const cropTop = isFullCanvas ? SAFE_CROP_FULL.top : 0;
  const contentW = isFullCanvas ? SAFE_CROP_FULL.width : width;
  const scale = contentW / SAFE_CROP_FULL.width;

  const edgeSpan = Math.max(1, Math.round(OUTER_BRIM_EDGE_SPAN_PX * scale));
  let leftBrimBotY = -1;
  const leftEnd = Math.min(xMax, xMin + edgeSpan);
  for (let x = xMin; x <= leftEnd; x++) {
    if (colMaxY[x] > leftBrimBotY) leftBrimBotY = colMaxY[x];
  }
  let rightBrimBotY = -1;
  const rightStart = Math.max(xMin, xMax - edgeSpan);
  for (let x = rightStart; x <= xMax; x++) {
    if (colMaxY[x] > rightBrimBotY) rightBrimBotY = colMaxY[x];
  }

  // 1) Softly tuck outer-brim overflowing hair inward (preserving original dark outline)
  //    before crown/pocket clearing; zero deformation when hair is already inside hat width.
  compressOuterBrimHair(
    out,
    width,
    height,
    { minX: xMin, maxX: xMax, leftBrimBotY, rightBrimBotY },
    { cropLeft, contentW, scale },
  );

  // 2) Clear hair strictly above hat's top contour per column (+4px) AND inside any
  //    concave crown-to-visor/bow pocket above pocketMaxY within the hat's own columns,
  //    without bridging across open face windows (> 9px gap) to cheek straps or hanging ears.
  const rimPadPx = Math.max(1, Math.round(4 * scale));
  const pocketMaxY = cropTop + Math.round(127 * scale);
  const islandMaxY = cropTop + Math.round(155 * scale);
  const maxPocketGapPx = Math.max(1, Math.round(9 * scale));

  for (let x = xMin; x <= xMax; x++) {
    const yTop = colMinY[x];
    if (yTop !== -1) {
      let crownBot = yTop;
      let gap = 0;
      const scanEnd = Math.min(height - 1, pocketMaxY);
      for (let y = yTop + 1; y <= scanEnd; y++) {
        if (hatRgba[(y * width + x) * 4 + 3] > OUTER_BRIM_ALPHA_THRESHOLD) {
          crownBot = y;
          gap = 0;
        } else {
          gap += 1;
          if (gap > maxPocketGapPx) break;
        }
      }
      const topLimit = Math.min(yTop + rimPadPx, height);
      const pocketLimit = Math.min(pocketMaxY, crownBot, height);
      const yEnd = Math.max(topLimit, pocketLimit);
      for (let y = 0; y < yEnd; y++) {
        out[(y * width + x) * 4 + 3] = 0;
      }
    }
  }

  // 3) Remove tiny disconnected spike-tip islands (< 150px) in upper region
  removeFloatingHairIslands(out, width, height, islandMaxY, 150);
  return out;
}

export function extractMaskedRgba(sourceRgba, maskRgba, { width = EXPECTED_WIDTH, maxX = null } = {}) {
  const out = new Uint8Array(sourceRgba.length);
  const limitX = maxX === null || maxX === undefined
    ? width
    : Math.max(0, Math.min(width, Math.round(maxX)));
  if (limitX <= 0) return out;
  const totalPixels = Math.floor(sourceRgba.length / 4);
  const height = Math.floor(totalPixels / width);
  for (let y = 0; y < height; y++) {
    const rowOffset = y * width * 4;
    for (let x = 0; x < limitX; x++) {
      const i = rowOffset + x * 4;
      const a = Math.round((sourceRgba[i + 3] * maskRgba[i + 3]) / 255);
      if (a > 0) {
        out[i] = sourceRgba[i];
        out[i + 1] = sourceRgba[i + 1];
        out[i + 2] = sourceRgba[i + 2];
        out[i + 3] = a;
      }
    }
  }
  return out;
}

export function eraseMaskedRgba(sourceRgba, maskRgba) {
  const out = new Uint8Array(sourceRgba.length);
  for (let i = 0; i < sourceRgba.length; i += 4) {
    const a = Math.round((sourceRgba[i + 3] * (255 - maskRgba[i + 3])) / 255);
    if (a > 0) {
      out[i] = sourceRgba[i];
      out[i + 1] = sourceRgba[i + 1];
      out[i + 2] = sourceRgba[i + 2];
      out[i + 3] = a;
    }
  }
  return out;
}

async function loadRgba(filePath) {
  if (!filePath) return null;
  const { data, info } = await sharp(filePath).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  return { data, width: info.width, height: info.height };
}

export async function compositeLayers({
  bodyPath,
  armMaskPath = null,
  frontMaxX = undefined,
  shoesPath = null,
  outfitPath = null,
  outfitBackPath = null,
  hideBaseArms = false,
  eyesPath = null,
  hairPath = null,
  hairBackPath = null,
  headwearPath = null,
  headwearBackPath = null,
  shoesOverOutfit = false,
  closedCrownHat = false,
  clipPoly = null,
}) {
  const [bodyRes, armMaskRes, shoesRes, outfitRes, outfitBackRes, eyesRes, rawHairRes, rawHairBackRes, headwearRes, headwearBackRes] = await Promise.all([
    loadRgba(bodyPath),
    loadRgba(armMaskPath),
    loadRgba(shoesPath),
    loadRgba(outfitPath),
    loadRgba(outfitBackPath),
    loadRgba(eyesPath),
    loadRgba(hairPath),
    loadRgba(hairBackPath),
    loadRgba(headwearPath),
    loadRgba(headwearBackPath),
  ]);

  const width = bodyRes?.width ?? EXPECTED_WIDTH;
  const height = bodyRes?.height ?? EXPECTED_HEIGHT;
  const body = bodyRes?.data ?? null;
  const armMask = armMaskRes?.data ?? null;
  const shoes = shoesRes?.data ?? null;
  const outfit = outfitRes?.data ?? null;
  const outfitBack = outfitBackRes?.data ?? null;
  const eyes = eyesRes?.data ?? null;
  let hair = rawHairRes?.data ?? null;
  let hairBack = rawHairBackRes?.data ?? null;
  const headwear = headwearRes?.data ?? null;
  const headwearBack = headwearBackRes?.data ?? null;

  const hasClipPoly = Array.isArray(clipPoly) && clipPoly.length >= 3;
  if (headwear && (closedCrownHat || hasClipPoly)) {
    const tuckLayer = async (layerBuf) => {
      if (hasClipPoly) {
        const clipped = await applyClipPolyToRgba(layerBuf, clipPoly, width, height);
        const cleaned = new Uint8Array(clipped);
        removeFloatingHairIslands(cleaned, width, height);
        return Buffer.from(cleaned);
      }
      return Buffer.from(tuckHairUnderClosedHat(layerBuf, headwear, width, height));
    };
    if (hair) hair = await tuckLayer(hair);
    if (hairBack) hairBack = await tuckLayer(hairBack);
  }

  const resolvedFrontMaxX = frontMaxX === undefined || frontMaxX === null
    ? defaultArmFrontMaxX(width)
    : frontMaxX;
  const bodyLayer = body && hideBaseArms && armMask
    ? Buffer.from(eraseMaskedRgba(body, armMask))
    : body;
  const bodyFrontArmLayer = body && outfitBack && !hideBaseArms && armMask
    ? Buffer.from(extractMaskedRgba(body, armMask, { width, maxX: resolvedFrontMaxX }))
    : null;

  const ordered = [
    headwearBack,
    hairBack,
    bodyLayer,
    !shoesOverOutfit ? shoes : null,
    outfitBack,
    bodyFrontArmLayer,
    outfit,
    shoesOverOutfit ? shoes : null,
    eyes,
    hair,
    headwear,
  ];

  const overlays = ordered
    .filter(Boolean)
    .map((input) => ({
      input,
      raw: { width, height, channels: 4 },
      blend: 'over',
    }));

  return sharp({
    create: {
      width,
      height,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite(overlays)
    .raw()
    .toBuffer();
}

async function main() {
  const { values } = parseArgs({
    options: {
      body: { type: 'string' },
      'arm-mask': { type: 'string' },
      'front-max-x': { type: 'string' },
      shoes: { type: 'string' },
      outfit: { type: 'string' },
      'outfit-back': { type: 'string' },
      'hide-base-arms': { type: 'boolean', default: false },
      eyes: { type: 'string' },
      hair: { type: 'string' },
      'hair-back': { type: 'string' },
      headwear: { type: 'string' },
      'headwear-back': { type: 'string' },
      'shoes-over-outfit': { type: 'boolean', default: false },
      'closed-crown-hat': { type: 'boolean', default: false },
      'clip-poly': { type: 'string' },
      out: { type: 'string' },
    },
    strict: true,
  });

  if (!values.body || !values.out) {
    console.error('Error: --body and --out are required.');
    process.exit(1);
  }

  const inputs = [
    values.body,
    values['arm-mask'],
    values.shoes,
    values.outfit,
    values['outfit-back'],
    values.eyes,
    values.hair,
    values['hair-back'],
    values.headwear,
    values['headwear-back'],
  ].filter(Boolean);

  for (const p of inputs) {
    const res = await auditPng(p);
    console.log(
      `AUDIT ${res.ok ? 'PASS' : 'FAIL'} | ${path.basename(p)} | ${res.mode} (${res.size.join(', ')}) | trans=${res.transPct.toFixed(1)}% | bbox=(${res.bbox.join(', ')})`,
    );
  }

  const bodyMeta = await sharp(values.body).metadata();
  const frontMaxX = values['front-max-x'] !== undefined ? Number(values['front-max-x']) : undefined;

  const compositedRaw = await compositeLayers({
    bodyPath: values.body,
    armMaskPath: values['arm-mask'] ?? null,
    frontMaxX,
    shoesPath: values.shoes ?? null,
    outfitPath: values.outfit ?? null,
    outfitBackPath: values['outfit-back'] ?? null,
    hideBaseArms: Boolean(values['hide-base-arms']),
    eyesPath: values.eyes ?? null,
    hairPath: values.hair ?? null,
    hairBackPath: values['hair-back'] ?? null,
    headwearPath: values.headwear ?? null,
    headwearBackPath: values['headwear-back'] ?? null,
    shoesOverOutfit: Boolean(values['shoes-over-outfit']),
    closedCrownHat: Boolean(values['closed-crown-hat']),
    clipPoly: values['clip-poly'] ? JSON.parse(values['clip-poly']) : null,
  });

  const alreadyCropped = bodyMeta.width === SAFE_CROP_FULL.width && bodyMeta.height === SAFE_CROP_FULL.height;
  const croppedRaw = alreadyCropped
    ? compositedRaw
    : await sharp(compositedRaw, {
        raw: { width: bodyMeta.width ?? EXPECTED_WIDTH, height: bodyMeta.height ?? EXPECTED_HEIGHT, channels: 4 },
      })
        .extract(SAFE_CROP_FULL)
        .raw()
        .toBuffer();

  const outAbs = path.resolve(values.out);
  await mkdir(path.dirname(outAbs), { recursive: true });

  await sharp({
    create: {
      width: SAFE_CROP_FULL.width,
      height: SAFE_CROP_FULL.height,
      channels: 4,
      background: { r: 248, g: 245, b: 239, alpha: 1 },
    },
  })
    .composite([
      {
        input: croppedRaw,
        raw: { width: SAFE_CROP_FULL.width, height: SAFE_CROP_FULL.height, channels: 4 },
        blend: 'over',
      },
    ])
    .png()
    .toFile(outAbs);

  console.log('Saved QA composite ->', values.out);
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  await main();
}
