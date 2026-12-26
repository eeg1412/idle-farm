import { mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { managerPortraitSource } from './manager-portrait-source.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const fromRoot = (rel) => resolve(root, rel);

const ICON_CANVAS = 96;
const ICON_TARGET = 84;
const ALPHA_BBOX_THRESHOLD = 16;
const PLAQUE_ALPHA_THRESHOLD = 92; // Three.js alphaTest 0.36 (~92 / 255)
const ICON_WEBP_OPTIONS = { quality: 70, alphaQuality: 100 };
const BG_WEBP_OPTIONS = { quality: 84 };

// Native RGBA 2x2 pixel-art sheets (alpha=0 background; never apply chroma-key or flood-fill).
const ICON_SHEETS = [
  {
    source: 'assets/source/ui-icons/raw/commerce-core.png',
    quadrants: [
      'public/ui-icons/menu-commerce.webp',
      'public/ui-icons/tech/commerceMarkup.webp',
      'public/ui-icons/tech/commerceMarketingDiscount.webp',
      'public/ui-icons/tech/commerceStorageDiscount.webp',
    ],
  },
  {
    source: 'assets/source/ui-icons/raw/commerce-shops-1.png',
    quadrants: [
      'public/ui-icons/shop-bakery.webp',
      'public/ui-icons/shop-beverage.webp',
      'public/ui-icons/shop-deli.webp',
      'public/ui-icons/shop-seafood.webp',
    ],
  },
  {
    source: 'assets/source/ui-icons/raw/commerce-shops-2.png',
    quadrants: [
      'public/ui-icons/shop-apothecary.webp',
      'public/ui-icons/shop-textile.webp',
      'public/ui-icons/shop-general.webp',
      'public/ui-icons/shop-jewelry.webp',
    ],
  },
];

// Single native RGBA pixel-art icons (alpha=0 background; never apply chroma-key or flood-fill).
const SINGLE_ICONS = [
  {
    source: 'assets/source/ui-icons/raw/shop-raw-market.png',
    output: 'public/ui-icons/shop-raw-market.webp',
  },
  {
    source: 'assets/source/ui-icons/raw/shop-material-market.png',
    output: 'public/ui-icons/shop-material-market.webp',
  },
];

const BACKGROUND_SOURCE = 'assets/source/art/managers/commerce/background-day.png';
const BACKGROUND_OUTPUT = 'public/art/managers/backgrounds/commerce.webp';
const BACKGROUND_SIZE = { width: 960, height: 320 };

const BACKGROUND_VARIANTS = ['dawn', 'sunset', 'night', 'rain-day', 'rain-night'];

async function exportIconSheets() {
  for (const sheet of ICON_SHEETS) {
    const sourcePath = fromRoot(sheet.source);
    const { data, info } = await sharp(sourcePath)
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });

    const quadWidth = Math.floor(info.width / 2);
    const quadHeight = Math.floor(info.height / 2);

    for (let index = 0; index < sheet.quadrants.length; index++) {
      const outputRel = sheet.quadrants[index];
      if (!outputRel) continue;
      const col = index % 2;
      const row = Math.floor(index / 2);
      const ox = col * quadWidth;
      const oy = row * quadHeight;

      let minX = quadWidth;
      let minY = quadHeight;
      let maxX = -1;
      let maxY = -1;
      for (let y = 0; y < quadHeight; y++) {
        for (let x = 0; x < quadWidth; x++) {
          const alpha = data[((oy + y) * info.width + (ox + x)) * 4 + 3];
          if (alpha >= ALPHA_BBOX_THRESHOLD) {
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }
      if (maxX < 0 || maxY < 0) {
        throw new Error(`Empty quadrant (${row}, ${col}) in ${sheet.source}`);
      }

      const crop = {
        left: ox + minX,
        top: oy + minY,
        width: maxX - minX + 1,
        height: maxY - minY + 1,
      };

      const resized = await sharp(sourcePath)
        .extract(crop)
        .resize(ICON_TARGET, ICON_TARGET, { fit: 'inside', kernel: 'nearest' })
        .png()
        .toBuffer({ resolveWithObject: true });

      const left = Math.floor((ICON_CANVAS - resized.info.width) / 2);
      const top = Math.floor((ICON_CANVAS - resized.info.height) / 2);
      const outPath = fromRoot(outputRel);
      await mkdir(dirname(outPath), { recursive: true });

      await sharp({
        create: {
          width: ICON_CANVAS,
          height: ICON_CANVAS,
          channels: 4,
          background: { r: 0, g: 0, b: 0, alpha: 0 },
        },
      })
        .composite([{ input: resized.data, left, top }])
        .webp(ICON_WEBP_OPTIONS)
        .toFile(outPath);

      console.log(
        `icon: ${outputRel} <= crop(${crop.left},${crop.top},${crop.width}x${crop.height}) -> ${resized.info.width}x${resized.info.height} @ (${left},${top})`,
      );
    }
  }
}

async function exportSingleIcons() {
  for (const item of SINGLE_ICONS) {
    const sourcePath = fromRoot(item.source);
    const { data, info } = await sharp(sourcePath)
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });

    if (data[3] !== 0) {
      throw new Error(`Expected native transparent background (tlA=0) in ${item.source}, got ${data[3]}`);
    }

    let minX = info.width;
    let minY = info.height;
    let maxX = -1;
    let maxY = -1;
    for (let y = 0; y < info.height; y++) {
      for (let x = 0; x < info.width; x++) {
        if (data[(y * info.width + x) * 4 + 3] >= ALPHA_BBOX_THRESHOLD) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }
    if (maxX < 0 || maxY < 0) {
      throw new Error(`Empty icon in ${item.source}`);
    }

    const crop = {
      left: minX,
      top: minY,
      width: maxX - minX + 1,
      height: maxY - minY + 1,
    };

    const resized = await sharp(sourcePath)
      .extract(crop)
      .resize(ICON_TARGET, ICON_TARGET, { fit: 'inside', kernel: 'nearest' })
      .png()
      .toBuffer({ resolveWithObject: true });

    const left = Math.floor((ICON_CANVAS - resized.info.width) / 2);
    const top = Math.floor((ICON_CANVAS - resized.info.height) / 2);
    const outPath = fromRoot(item.output);
    await mkdir(dirname(outPath), { recursive: true });

    await sharp({
      create: {
        width: ICON_CANVAS,
        height: ICON_CANVAS,
        channels: 4,
        background: { r: 0, g: 0, b: 0, alpha: 0 },
      },
    })
      .composite([{ input: resized.data, left, top }])
      .webp(ICON_WEBP_OPTIONS)
      .toFile(outPath);

    console.log(
      `icon: ${item.output} <= crop(${crop.left},${crop.top},${crop.width}x${crop.height}) -> ${resized.info.width}x${resized.info.height} @ (${left},${top})`,
    );
  }
}

async function exportBackground(source, output) {
  const background = sharp(fromRoot(source));
  const { width, height } = await background.metadata();
  if (width !== height * 3) {
    throw new Error(`Expected 3:1 background in ${source}, got ${width}x${height}`);
  }
  const outPath = fromRoot(output);
  await mkdir(dirname(outPath), { recursive: true });
  await background
    .resize(BACKGROUND_SIZE.width, BACKGROUND_SIZE.height)
    .removeAlpha()
    .webp(BG_WEBP_OPTIONS)
    .toFile(outPath);
  console.log(`bg: ${output} <= ${source}`);
}

async function exportBackgrounds() {
  await exportBackground(BACKGROUND_SOURCE, BACKGROUND_OUTPUT);
  for (const name of BACKGROUND_VARIANTS) {
    const stem = `art/scene-variants/managers/backgrounds/commerce-${name}`;
    await exportBackground(`assets/source/${stem}.png`, `public/${stem}.webp`);
  }
}

async function measureVisibleRows(relPath, alphaThreshold) {
  const { data, info } = await sharp(fromRoot(relPath))
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  let first = info.height;
  let last = -1;
  for (let y = 0; y < info.height; y++) {
    for (let x = 0; x < info.width; x++) {
      if (data[(y * info.width + x) * 4 + 3] >= alphaThreshold) {
        if (y < first) first = y;
        if (y > last) last = y;
        break;
      }
    }
  }
  return [first, last + 1];
}

const PORTRAIT_EXPRESSIONS = ['smile', 'happy', 'sad', 'angry'];
const PORTRAIT_GENDERS = ['female', 'male'];
const PORTRAIT_BODY_HEIGHT = 283;
const PORTRAIT_TOP_PAD = 6;
const PORTRAIT_FINAL_HEIGHT = PORTRAIT_BODY_HEIGHT + PORTRAIT_TOP_PAD; // 289
const PORTRAIT_MIN_WIDTH = 460;
const PORTRAIT_PAD_WIDTH = 480;
const PORTRAIT_ALPHA_THRESHOLD = 8;
const PORTRAIT_WEBP_OPTIONS = { quality: 88, alphaQuality: 100 };

function measureHeadMainFaceX(rgba, width, height) {
  const yStart = Math.floor(height * 0.12);
  const yEnd = Math.floor(height * 0.42);
  const bandH = yEnd - yStart;
  const visited = new Uint8Array(width * bandH);
  let bestCount = 0;
  let bestSumX = 0;

  for (let y = 0; y < bandH; y++) {
    for (let x = 0; x < width; x++) {
      const idx = y * width + x;
      if (visited[idx] || rgba[((y + yStart) * width + x) * 4 + 3] < PORTRAIT_ALPHA_THRESHOLD) {
        continue;
      }
      visited[idx] = 1;
      const stack = [idx];
      let count = 0;
      let sumX = 0;
      while (stack.length > 0) {
        const p = stack.pop();
        const px = p % width;
        const py = Math.floor(p / width);
        count++;
        sumX += px;
        if (px > 0) {
          const n = p - 1;
          if (!visited[n] && rgba[((py + yStart) * width + (px - 1)) * 4 + 3] >= PORTRAIT_ALPHA_THRESHOLD) {
            visited[n] = 1;
            stack.push(n);
          }
        }
        if (px + 1 < width) {
          const n = p + 1;
          if (!visited[n] && rgba[((py + yStart) * width + (px + 1)) * 4 + 3] >= PORTRAIT_ALPHA_THRESHOLD) {
            visited[n] = 1;
            stack.push(n);
          }
        }
        if (py > 0) {
          const n = p - width;
          if (!visited[n] && rgba[((py - 1 + yStart) * width + px) * 4 + 3] >= PORTRAIT_ALPHA_THRESHOLD) {
            visited[n] = 1;
            stack.push(n);
          }
        }
        if (py + 1 < bandH) {
          const n = p + width;
          if (!visited[n] && rgba[((py + 1 + yStart) * width + px) * 4 + 3] >= PORTRAIT_ALPHA_THRESHOLD) {
            visited[n] = 1;
            stack.push(n);
          }
        }
      }
      if (count > bestCount) {
        bestCount = count;
        bestSumX = sumX;
      }
    }
  }
  if (bestCount === 0) throw new Error('Unable to locate head region in portrait.');
  return bestSumX / bestCount;
}

async function exportPortraits() {
  const metrics = {};

  for (const gender of PORTRAIT_GENDERS) {
    let unionLeft = Infinity;
    let unionTop = Infinity;
    let unionRight = -1;
    let unionBottom = -1;

    const sources = PORTRAIT_EXPRESSIONS.map((expr) => ({
      expr,
      srcRel: managerPortraitSource('commerce', gender, expr),
      outRel: `public/art/managers/portraits/commerce/${gender}-${expr}.webp`,
    }));

    for (const item of sources) {
      const { data, info } = await sharp(fromRoot(item.srcRel))
        .ensureAlpha()
        .raw()
        .toBuffer({ resolveWithObject: true });

      if (data[3] !== 0) {
        throw new Error(`Expected native transparent background (tlA=0) in ${item.srcRel}, got ${data[3]}`);
      }

      for (let y = 0; y < info.height; y++) {
        for (let x = 0; x < info.width; x++) {
          if (data[(y * info.width + x) * 4 + 3] >= PORTRAIT_ALPHA_THRESHOLD) {
            if (x < unionLeft) unionLeft = x;
            if (x > unionRight) unionRight = x;
            if (y < unionTop) unionTop = y;
            if (y > unionBottom) unionBottom = y;
          }
        }
      }
    }

    const crop = {
      left: unionLeft,
      top: unionTop,
      width: unionRight - unionLeft + 1,
      height: unionBottom - unionTop + 1,
    };
    const scaledWidth = Math.round((crop.width * PORTRAIT_BODY_HEIGHT) / crop.height);
    const finalWidth = scaledWidth < PORTRAIT_MIN_WIDTH ? PORTRAIT_PAD_WIDTH : scaledWidth;
    const padLeft = Math.floor((finalWidth - scaledWidth) / 2);
    const padRight = finalWidth - scaledWidth - padLeft;

    let inkLeft = finalWidth;
    let inkRight = 0;
    let faceXSum = 0;

    for (const item of sources) {
      const outPath = fromRoot(item.outRel);
      await mkdir(dirname(outPath), { recursive: true });

      await sharp(fromRoot(item.srcRel))
        .extract(crop)
        .resize(scaledWidth, PORTRAIT_BODY_HEIGHT, { fit: 'fill', kernel: 'nearest' })
        .extend({
          top: PORTRAIT_TOP_PAD,
          bottom: 0,
          left: padLeft,
          right: padRight,
          background: { r: 0, g: 0, b: 0, alpha: 0 },
        })
        .webp(PORTRAIT_WEBP_OPTIONS)
        .toFile(outPath);

      const { data, info } = await sharp(outPath)
        .ensureAlpha()
        .raw()
        .toBuffer({ resolveWithObject: true });
      if (info.width !== finalWidth || info.height !== PORTRAIT_FINAL_HEIGHT) {
        throw new Error(`Unexpected portrait size ${info.width}x${info.height} for ${item.outRel}`);
      }

      for (let y = 0; y < info.height; y++) {
        for (let x = 0; x < info.width; x++) {
          if (data[(y * info.width + x) * 4 + 3] >= PORTRAIT_ALPHA_THRESHOLD) {
            if (x < inkLeft) inkLeft = x;
            if (x + 1 > inkRight) inkRight = x + 1;
          }
        }
      }
      faceXSum += measureHeadMainFaceX(data, info.width, info.height);
      console.log(
        `portrait: ${item.outRel} <= crop(${crop.left},${crop.top},${crop.width}x${crop.height}) -> ${scaledWidth}x${PORTRAIT_BODY_HEIGHT} padded(${padLeft},${PORTRAIT_TOP_PAD},${padRight},0) = ${finalWidth}x${PORTRAIT_FINAL_HEIGHT}`,
      );
    }

    metrics[gender] = {
      width: finalWidth,
      height: PORTRAIT_FINAL_HEIGHT,
      faceX: Number((faceXSum / sources.length).toFixed(1)),
      inkLeft,
      inkRight,
    };
  }

  console.log('portrait metrics:', JSON.stringify(metrics, null, 2));
}

const args = new Set(process.argv.slice(2));
const explicit = args.has('--icons') || args.has('--single-icons') || args.has('--portraits') || args.has('--backgrounds');
const runIcons = args.has('--icons') || !explicit;
const runSingleIcons = args.has('--single-icons') || runIcons;
const runPortraits = args.has('--portraits') || !explicit;

if (runIcons) await exportIconSheets();
if (runSingleIcons) await exportSingleIcons();
if (runIcons || args.has('--backgrounds')) await exportBackgrounds();
if (runIcons) {
  const [first, end] = await measureVisibleRows('public/ui-icons/menu-commerce.webp', PLAQUE_ALPHA_THRESHOLD);
  console.log(`plaque printRows commerce (alpha >= ${PLAQUE_ALPHA_THRESHOLD}): [${first}, ${end})`);
}

if (runPortraits) {
  await exportPortraits();
}
