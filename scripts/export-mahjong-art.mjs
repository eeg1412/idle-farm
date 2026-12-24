import { mkdir, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const artifactDir = process.argv[2] ?? '';

async function ensureTransparent(inputPath, outPngPath) {
  const { data, info } = await sharp(inputPath).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;
  const buf = Buffer.from(data);
  const idx = (x, y) => (y * width + x) * channels;
  // Check corners: if already native transparent (alpha < 16 at all 4 corners), keep pixels untouched.
  const corners = [[0, 0], [width - 1, 0], [0, height - 1], [width - 1, height - 1]];
  const alreadyTransparent = corners.every(([x, y]) => buf[idx(x, y) + 3] < 16);

  if (!alreadyTransparent) {
    // Flood-fill only exterior near-white background starting from border pixels,
    // preserving all interior ivory/white pixels enclosed by dark outlines.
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
      return r >= 238 && g >= 238 && b >= 238 && (maxC - minC) <= 18;
    };
    const push = (x, y) => {
      const p = y * width + x;
      if (visited[p] || !isBg(x, y)) return;
      visited[p] = 1;
      queue[tail++] = p;
    };
    for (let x = 0; x < width; x++) { push(x, 0); push(x, height - 1); }
    for (let y = 0; y < height; y++) { push(0, y); push(width - 1, y); }
    while (head < tail) {
      const p = queue[head++];
      const x = p % width;
      const y = (p - x) / width;
      const i = p * channels;
      buf[i + 3] = 0;
      if (x > 0) push(x - 1, y);
      if (x + 1 < width) push(x + 1, y);
      if (y > 0) push(x, y - 1);
      if (y + 1 < height) push(x, y + 1);
    }
    // Soften 1px bright fringe pixels directly bordering transparent exterior
    for (let y = 1; y < height - 1; y++) {
      for (let x = 1; x < width - 1; x++) {
        const p = y * width + x;
        if (visited[p]) continue;
        const touchesBg = visited[p - 1] || visited[p + 1] || visited[p - width] || visited[p + width];
        if (!touchesBg) continue;
        const i = p * channels;
        const r = buf[i], g = buf[i + 1], b = buf[i + 2];
        if (r >= 225 && g >= 225 && b >= 225 && Math.max(r, g, b) - Math.min(r, g, b) <= 22) {
          buf[i + 3] = 0;
        }
      }
    }
  }

  const out = sharp(buf, { raw: { width, height, channels } }).png();
  if (outPngPath) await out.clone().toFile(outPngPath);
  return { buf, width, height, channels, alreadyTransparent };
}

async function exportTrimmedIcon(rawBuf, width, height, channels, region, outWebpPath, targetSpan = 84) {
  const { left, top, w, h } = region;
  let minX = w, minY = h, maxX = -1, maxY = -1;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const a = rawBuf[((top + y) * width + (left + x)) * channels + 3];
      if (a >= 16) {
        if (x < minX) minX = x;
        if (y < minY) minY = y;
        if (x > maxX) maxX = x;
        if (y > maxY) maxY = y;
      }
    }
  }
  if (maxX < minX || maxY < minY) throw new Error(`Empty icon region for ${outWebpPath}`);
  const cropW = maxX - minX + 1;
  const cropH = maxY - minY + 1;
  const trimmed = await sharp(rawBuf, { raw: { width, height, channels } })
    .extract({ left: left + minX, top: top + minY, width: cropW, height: cropH })
    .resize(targetSpan, targetSpan, { fit: 'inside', kernel: 'lanczos3' })
    .png()
    .toBuffer({ resolveWithObject: true });

  const padLeft = Math.floor((96 - trimmed.info.width) / 2);
  const padTop = Math.floor((96 - trimmed.info.height) / 2);
  await sharp({
    create: { width: 96, height: 96, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } },
  })
    .composite([{ input: trimmed.data, left: padLeft, top: padTop }])
    .webp({ quality: 70, alphaQuality: 100 })
    .toFile(outWebpPath);
}

await mkdir('assets/source/ui-icons/raw', { recursive: true });
await mkdir('assets/source/art/mahjong', { recursive: true });
await mkdir('public/ui-icons', { recursive: true });
await mkdir('public/art/mahjong', { recursive: true });

const signSrc = artifactDir
  ? `${artifactDir}/mahjong_sign_1798096956062.png`
  : 'assets/source/ui-icons/raw/mahjong-sign.png';
const uiSrc = artifactDir
  ? `${artifactDir}/mahjong_ui_icons_1798096960218.png`
  : 'assets/source/ui-icons/raw/mahjong-ui-icons.png';
const parlorSrc = artifactDir
  ? `${artifactDir}/parlor_bg_1798096957994.jpg`
  : 'assets/source/art/mahjong/parlor-bg.png';
const feltSrc = artifactDir
  ? `${artifactDir}/table_felt_1798096958441.jpg`
  : 'assets/source/art/mahjong/table-felt.png';

const signImg = await ensureTransparent(signSrc, 'assets/source/ui-icons/raw/mahjong-sign.png');
await exportTrimmedIcon(
  signImg.buf, signImg.width, signImg.height, signImg.channels,
  { left: 0, top: 0, w: signImg.width, h: signImg.height },
  'public/ui-icons/mahjong-sign.webp',
  84,
);

const uiImg = await ensureTransparent(uiSrc, 'assets/source/ui-icons/raw/mahjong-ui-icons.png');
const halfW = Math.floor(uiImg.width / 2);
const halfH = Math.floor(uiImg.height / 2);
const quadIcons = [
  ['mahjong-rules', { left: 0, top: 0, w: halfW, h: halfH }],
  ['mahjong-shuffle', { left: halfW, top: 0, w: uiImg.width - halfW, h: halfH }],
  ['mahjong-riichi', { left: 0, top: halfH, w: halfW, h: uiImg.height - halfH }],
  ['mahjong-trophy', { left: halfW, top: halfH, w: uiImg.width - halfW, h: uiImg.height - halfH }],
];
for (const [id, region] of quadIcons) {
  await exportTrimmedIcon(
    uiImg.buf, uiImg.width, uiImg.height, uiImg.channels,
    region,
    `public/ui-icons/${id}.webp`,
    82,
  );
}

await sharp(parlorSrc).png().toFile('assets/source/art/mahjong/parlor-bg.png');
await sharp('assets/source/art/mahjong/parlor-bg.png')
  .resize(1440, 810, { fit: 'cover' })
  .webp({ quality: 78 })
  .toFile('public/art/mahjong/parlor-bg.webp');

await sharp(feltSrc).png().toFile('assets/source/art/mahjong/table-felt.png');
await sharp('assets/source/art/mahjong/table-felt.png')
  .resize(1440, 810, { fit: 'cover' })
  .webp({ quality: 78 })
  .toFile('public/art/mahjong/table-felt.webp');

await writeFile(
  'assets/source/ui-icons/mahjong-sign-prompt.txt',
  '16-bit cozy pixel-art storefront plaque emblem for a Japanese Riichi Mahjong parlor: centered single iconic ivory-and-emerald Japanese Mahjong tile in 3/4 view with bold green 發 character and two tiny golden sparkles, crisp dark-brown pixel outline, transparent background.\n',
  'utf8',
);
await writeFile(
  'assets/source/ui-icons/mahjong-ui-icons-prompt.txt',
  '2x2 cozy 16-bit pixel-art UI icon grid on transparent background: TL open rules handbook with green mahjong tile, TR two tumbling ivory mahjong dice with gold sparks, BL diagonal 1000-pt Riichi stick with crimson center dot, BR golden trophy cup with emerald gem.\n',
  'utf8',
);

console.log(JSON.stringify({
  signNativeAlpha: signImg.alreadyTransparent,
  uiNativeAlpha: uiImg.alreadyTransparent,
  exported: [
    'public/ui-icons/mahjong-sign.webp',
    'public/ui-icons/mahjong-rules.webp',
    'public/ui-icons/mahjong-shuffle.webp',
    'public/ui-icons/mahjong-riichi.webp',
    'public/ui-icons/mahjong-trophy.webp',
    'public/art/mahjong/parlor-bg.webp',
    'public/art/mahjong/table-felt.webp',
  ],
}, null, 2));
