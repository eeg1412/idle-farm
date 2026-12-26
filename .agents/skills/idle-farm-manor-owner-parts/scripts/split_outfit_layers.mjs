/**
 * Lossless pixel-level outfit layer splitter for Idle Farm Manor Owner 2D portraits.
 * Splits a single complete outfit image into outfit_front + outfit_back with a seam-safe
 * overlap (filled from adjacent back pixels under opaque front pixels only).
 *
 * Single-file usage:
 *   node split_outfit_layers.mjs --in outfit.png --front-out outfit_front.png --back-out outfit_back.png --waist-y 520 [--overlap 3] [--waist-poly "0,520;220,515;470,525"] [--left-cuff-poly "90,480;160,480;155,590;85,590"] [--back-poly "..."]
 *
 * Batch usage:
 *   node split_outfit_layers.mjs --config split-config.json
 */
import { mkdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';
import sharp from 'sharp';

const OPAQUE_FRONT_ALPHA_MIN = 250;

export function parsePolyString(raw) {
  if (!raw) return null;
  if (Array.isArray(raw)) {
    return raw.map(([x, y]) => {
      const nx = Number(x);
      const ny = Number(y);
      if (!Number.isFinite(nx) || !Number.isFinite(ny)) {
        throw new Error(`Invalid coordinate in polygon: [${x}, ${y}]`);
      }
      return [nx, ny];
    });
  }
  const trimmed = String(raw).trim();
  if (!trimmed) return null;
  if (trimmed.startsWith('[')) {
    return parsePolyString(JSON.parse(trimmed));
  }
  return trimmed
    .split(';')
    .map((s) => s.trim())
    .filter(Boolean)
    .map((pair) => {
      const [xs, ys] = pair.split(',');
      const x = Number(xs);
      const y = Number(ys);
      if (!Number.isFinite(x) || !Number.isFinite(y)) {
        throw new Error(`Invalid coordinate pair in polygon: "${pair}"`);
      }
      return [x, y];
    });
}

export function pointInPoly(x, y, poly) {
  if (!poly || poly.length < 3) return false;
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    const intersects = (yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi;
    if (intersects) inside = !inside;
  }
  return inside;
}

export function buildSplitYByCol(width, { waistY = null, waistPoly = null } = {}) {
  const splitY = new Int32Array(width);
  if (waistPoly && waistPoly.length >= 2) {
    const pts = [...waistPoly].sort((a, b) => a[0] - b[0]);
    const first = pts[0];
    const last = pts[pts.length - 1];
    let seg = 0;
    for (let x = 0; x < width; x++) {
      if (x <= first[0]) {
        splitY[x] = Math.round(first[1]);
      } else if (x >= last[0]) {
        splitY[x] = Math.round(last[1]);
      } else {
        while (seg + 1 < pts.length - 1 && x > pts[seg + 1][0]) seg++;
        const [x0, y0] = pts[seg];
        const [x1, y1] = pts[seg + 1];
        const span = x1 - x0;
        const t = span > 0 ? (x - x0) / span : 0;
        splitY[x] = Math.round(y0 + t * (y1 - y0));
      }
    }
    return splitY;
  }
  if (typeof waistY === 'number' && Number.isFinite(waistY)) {
    splitY.fill(Math.round(waistY));
    return splitY;
  }
  throw new Error('Either waistY or waistPoly (at least 2 points) is required.');
}

/**
 * Partition an RGBA image buffer into front and back layers without altering original pixels,
 * then extend back pixels up to `overlap` px into adjacent 100%-opaque front areas to prevent
 * 1px seam gaps without bleeding under light or semi-transparent cuffs.
 */
export function splitOutfitRgba(
  srcRgba,
  width,
  height,
  { waistY = null, waistPoly = null, overlap = 3, frontPolys = [], backPolys = [] } = {},
) {
  const pixelCount = width * height;
  const splitYByCol = buildSplitYByCol(width, { waistY, waistPoly });
  const frontRgba = new Uint8Array(srcRgba.length);
  const backRgba = new Uint8Array(srcRgba.length);
  const isBackMask = new Uint8Array(pixelCount);

  const validFrontPolys = (frontPolys ?? []).filter((p) => Array.isArray(p) && p.length >= 3);
  const validBackPolys = (backPolys ?? []).filter((p) => Array.isArray(p) && p.length >= 3);

  for (let y = 0; y < height; y++) {
    const rowPix = y * width;
    for (let x = 0; x < width; x++) {
      const idx = rowPix + x;
      const off = idx * 4;
      const a = srcRgba[off + 3];
      if (a === 0) continue;

      let isBack = y >= splitYByCol[x];
      if (isBack && validFrontPolys.length) {
        for (const poly of validFrontPolys) {
          if (pointInPoly(x, y, poly)) {
            isBack = false;
            break;
          }
        }
      }
      if (!isBack && validBackPolys.length) {
        for (const poly of validBackPolys) {
          if (pointInPoly(x, y, poly)) {
            isBack = true;
            break;
          }
        }
      }

      if (isBack) {
        isBackMask[idx] = 1;
        backRgba[off] = srcRgba[off];
        backRgba[off + 1] = srcRgba[off + 1];
        backRgba[off + 2] = srcRgba[off + 2];
        backRgba[off + 3] = a;
      } else {
        frontRgba[off] = srcRgba[off];
        frontRgba[off + 1] = srcRgba[off + 1];
        frontRgba[off + 2] = srcRgba[off + 2];
        frontRgba[off + 3] = a;
      }
    }
  }

  const overlapPx = Math.max(0, Math.round(overlap ?? 3));
  if (overlapPx > 0) {
    const dist = new Int16Array(pixelCount).fill(-1);
    const queue = new Int32Array(pixelCount);
    let head = 0;
    let tail = 0;

    // Seed BFS from back pixels directly adjacent to 100%-opaque front pixels.
    for (let y = 0; y < height; y++) {
      const rowPix = y * width;
      for (let x = 0; x < width; x++) {
        const idx = rowPix + x;
        if (!isBackMask[idx]) continue;
        dist[idx] = 0;
        const touchesOpaqueFront =
          (y > 0 && !isBackMask[idx - width] && frontRgba[(idx - width) * 4 + 3] >= OPAQUE_FRONT_ALPHA_MIN) ||
          (y + 1 < height && !isBackMask[idx + width] && frontRgba[(idx + width) * 4 + 3] >= OPAQUE_FRONT_ALPHA_MIN) ||
          (x > 0 && !isBackMask[idx - 1] && frontRgba[(idx - 1) * 4 + 3] >= OPAQUE_FRONT_ALPHA_MIN) ||
          (x + 1 < width && !isBackMask[idx + 1] && frontRgba[(idx + 1) * 4 + 3] >= OPAQUE_FRONT_ALPHA_MIN);
        if (touchesOpaqueFront) {
          queue[tail++] = idx;
        }
      }
    }

    const dirs = [
      [0, -1],
      [0, 1],
      [-1, 0],
      [1, 0],
    ];

    while (head < tail) {
      const cur = queue[head++];
      const d = dist[cur];
      if (d >= overlapPx) continue;
      const cy = Math.floor(cur / width);
      const cx = cur - cy * width;
      const curOff = cur * 4;

      for (const [dx, dy] of dirs) {
        const nx = cx + dx;
        const ny = cy + dy;
        if (nx < 0 || nx >= width || ny < 0 || ny >= height) continue;
        const nIdx = ny * width + nx;
        if (dist[nIdx] !== -1) continue;
        const nOff = nIdx * 4;
        if (frontRgba[nOff + 3] < OPAQUE_FRONT_ALPHA_MIN) continue;

        dist[nIdx] = d + 1;
        backRgba[nOff] = backRgba[curOff];
        backRgba[nOff + 1] = backRgba[curOff + 1];
        backRgba[nOff + 2] = backRgba[curOff + 2];
        backRgba[nOff + 3] = backRgba[curOff + 3];
        queue[tail++] = nIdx;
      }
    }
  }

  return { frontRgba, backRgba };
}

async function writeLosslessImage(rgba, width, height, outPath) {
  const absOut = path.resolve(outPath);
  await mkdir(path.dirname(absOut), { recursive: true });
  const pipeline = sharp(Buffer.from(rgba), { raw: { width, height, channels: 4 } });
  if (/\.webp$/i.test(absOut)) {
    await pipeline.webp({ lossless: true, effort: 6 }).toFile(absOut);
  } else {
    await pipeline.png({ compressionLevel: 9 }).toFile(absOut);
  }
}

export async function splitOutfitImage({
  inPath,
  frontOutPath,
  backOutPath,
  waistY = null,
  waistPoly = null,
  overlap = 3,
  leftCuffPoly = null,
  frontPolys = [],
  backPolys = [],
}) {
  const { data, info } = await sharp(inPath).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const mergedFrontPolys = [
    ...(leftCuffPoly ? [parsePolyString(leftCuffPoly)] : []),
    ...(frontPolys ?? []).map(parsePolyString),
  ].filter(Boolean);
  const mergedBackPolys = (backPolys ?? []).map(parsePolyString).filter(Boolean);
  const parsedWaistPoly = waistPoly ? parsePolyString(waistPoly) : null;

  const { frontRgba, backRgba } = splitOutfitRgba(data, info.width, info.height, {
    waistY: waistY !== null && waistY !== undefined ? Number(waistY) : null,
    waistPoly: parsedWaistPoly,
    overlap,
    frontPolys: mergedFrontPolys,
    backPolys: mergedBackPolys,
  });

  await Promise.all([
    writeLosslessImage(frontRgba, info.width, info.height, frontOutPath),
    writeLosslessImage(backRgba, info.width, info.height, backOutPath),
  ]);

  return { width: info.width, height: info.height, frontOutPath, backOutPath };
}

async function main() {
  const { values } = parseArgs({
    options: {
      in: { type: 'string' },
      'front-out': { type: 'string' },
      'back-out': { type: 'string' },
      'waist-y': { type: 'string' },
      'waist-poly': { type: 'string' },
      overlap: { type: 'string', default: '3' },
      'left-cuff-poly': { type: 'string' },
      'back-poly': { type: 'string' },
      config: { type: 'string' },
    },
    strict: true,
  });

  if (values.config) {
    const cfgAbs = path.resolve(values.config);
    const cfgDir = path.dirname(cfgAbs);
    const cfg = JSON.parse(await readFile(cfgAbs, 'utf8'));
    const defaultOverlap = cfg.overlap ?? Number(values.overlap ?? 3);
    const items = Array.isArray(cfg) ? cfg : cfg.items ?? [];
    if (!items.length) {
      throw new Error('Batch config contains no items.');
    }
    for (const item of items) {
      const resolveRel = (p) => (path.isAbsolute(p) ? p : path.resolve(cfgDir, p));
      const res = await splitOutfitImage({
        inPath: resolveRel(item.in),
        frontOutPath: resolveRel(item.frontOut),
        backOutPath: resolveRel(item.backOut),
        waistY: item.waistY ?? null,
        waistPoly: item.waistPoly ?? null,
        overlap: item.overlap ?? defaultOverlap,
        leftCuffPoly: item.leftCuffPoly ?? null,
        frontPolys: item.frontPolys ?? [],
        backPolys: item.backPolys ?? [],
      });
      console.log(`SPLIT OK | ${path.basename(item.in)} (${res.width}x${res.height}) -> ${item.frontOut}, ${item.backOut}`);
    }
    return;
  }

  if (!values.in || !values['front-out'] || !values['back-out']) {
    console.error('Error: --in, --front-out, and --back-out are required (or use --config <json>).');
    process.exit(1);
  }

  const res = await splitOutfitImage({
    inPath: values.in,
    frontOutPath: values['front-out'],
    backOutPath: values['back-out'],
    waistY: values['waist-y'] !== undefined ? Number(values['waist-y']) : null,
    waistPoly: values['waist-poly'] ?? null,
    overlap: Number(values.overlap ?? 3),
    leftCuffPoly: values['left-cuff-poly'] ?? null,
    backPolys: values['back-poly'] ? [values['back-poly']] : [],
  });
  console.log(`SPLIT OK | ${path.basename(values.in)} (${res.width}x${res.height}) -> ${res.frontOutPath}, ${res.backOutPath}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  await main();
}
