/**
 * Reusable verification and compositing QA script for Idle Farm Manor Owner modular portrait parts.
 * Usage:
 *   node verify_and_composite.mjs --body body_a_porcelain.png --outfit new_outfit.png --shoes new_shoes.png --hair hair.png --hair-back hair_back.png --headwear hat.png --headwear-back hat_back.png --out qa_preview.png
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

const [EXPECTED_WIDTH, EXPECTED_HEIGHT] = EXPECTED_SIZE;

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

function removeFloatingHairIslands(out, width, height) {
  const scanH = Math.min(320, height);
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

      if (comp.length < 150) {
        for (let i = 0; i < comp.length; i++) {
          out[comp[i] * 4 + 3] = 0;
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
      if (hatA > 16) {
        if (x < xMin) xMin = x;
        if (x > xMax) xMax = x;
        if (colMinY[x] === -1) colMinY[x] = y;
        colMaxY[x] = y;
      }
    }
  }

  if (xMax < 0) return out;

  // 1) Clear hair strictly above hat's top contour per column (+4px) AND inside any
  //    concave crown-to-visor/bow pocket above y=292 within the hat's own columns.
  //    Never apply a horizontal guillotine cut outside the hat's left/right silhouette.
  for (let x = xMin; x <= xMax; x++) {
    const yTop = colMinY[x];
    const yBot = colMaxY[x];
    if (yTop !== -1) {
      const topLimit = Math.min(yTop + 4, height);
      const pocketLimit = Math.min(292, yBot, height);
      const yEnd = Math.max(topLimit, pocketLimit);
      for (let y = 0; y < yEnd; y++) {
        out[(y * width + x) * 4 + 3] = 0;
      }
    }
  }

  // 2) Remove tiny disconnected spike-tip islands (< 150px) in upper region (y < 320)
  removeFloatingHairIslands(out, width, height);
  return out;
}

async function loadRgba(filePath) {
  if (!filePath) return null;
  const { data } = await sharp(filePath).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  return data;
}

export async function compositeLayers({
  bodyPath,
  shoesPath = null,
  outfitPath = null,
  eyesPath = null,
  hairPath = null,
  hairBackPath = null,
  headwearPath = null,
  headwearBackPath = null,
  shoesOverOutfit = false,
  closedCrownHat = false,
  clipPoly = null,
}) {
  const [body, shoes, outfit, eyes, rawHair, rawHairBack, headwear, headwearBack] = await Promise.all([
    loadRgba(bodyPath),
    loadRgba(shoesPath),
    loadRgba(outfitPath),
    loadRgba(eyesPath),
    loadRgba(hairPath),
    loadRgba(hairBackPath),
    loadRgba(headwearPath),
    loadRgba(headwearBackPath),
  ]);

  let hair = rawHair;
  let hairBack = rawHairBack;
  const hasClipPoly = Array.isArray(clipPoly) && clipPoly.length >= 3;
  if (headwear && (closedCrownHat || hasClipPoly)) {
    const tuckLayer = async (layerBuf) => {
      if (hasClipPoly) {
        const clipped = await applyClipPolyToRgba(layerBuf, clipPoly, EXPECTED_WIDTH, EXPECTED_HEIGHT);
        const cleaned = new Uint8Array(clipped);
        removeFloatingHairIslands(cleaned, EXPECTED_WIDTH, EXPECTED_HEIGHT);
        return Buffer.from(cleaned);
      }
      return Buffer.from(tuckHairUnderClosedHat(layerBuf, headwear, EXPECTED_WIDTH, EXPECTED_HEIGHT));
    };
    if (hair) hair = await tuckLayer(hair);
    if (hairBack) hairBack = await tuckLayer(hairBack);
  }

  const ordered = shoesOverOutfit
    ? [headwearBack, hairBack, body, outfit, shoes, eyes, hair, headwear]
    : [headwearBack, hairBack, body, shoes, outfit, eyes, hair, headwear];

  const overlays = ordered
    .filter(Boolean)
    .map((input) => ({
      input,
      raw: { width: EXPECTED_WIDTH, height: EXPECTED_HEIGHT, channels: 4 },
      blend: 'over',
    }));

  return sharp({
    create: {
      width: EXPECTED_WIDTH,
      height: EXPECTED_HEIGHT,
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
      shoes: { type: 'string' },
      outfit: { type: 'string' },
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
    values.shoes,
    values.outfit,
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

  const compositedRaw = await compositeLayers({
    bodyPath: values.body,
    shoesPath: values.shoes ?? null,
    outfitPath: values.outfit ?? null,
    eyesPath: values.eyes ?? null,
    hairPath: values.hair ?? null,
    hairBackPath: values['hair-back'] ?? null,
    headwearPath: values.headwear ?? null,
    headwearBackPath: values['headwear-back'] ?? null,
    shoesOverOutfit: Boolean(values['shoes-over-outfit']),
    closedCrownHat: Boolean(values['closed-crown-hat']),
    clipPoly: values['clip-poly'] ? JSON.parse(values['clip-poly']) : null,
  });

  const croppedRaw = await sharp(compositedRaw, {
    raw: { width: EXPECTED_WIDTH, height: EXPECTED_HEIGHT, channels: 4 },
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
