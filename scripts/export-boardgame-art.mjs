import { existsSync } from 'node:fs';
import { copyFile, mkdir, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

// Strict Gemini image rule: native alpha only — NEVER matte, flood-fill, or chroma-key backgrounds.
async function assertNativeTransparent(inputPath, outPngPath) {
  const meta = await sharp(inputPath).metadata();
  if (!meta.hasAlpha) {
    throw new Error(`Missing native alpha channel (rejected without matting): ${inputPath}`);
  }
  const { data, info } = await sharp(inputPath).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;
  const idx = (x, y) => (y * width + x) * channels;
  const corners = [
    [0, 0],
    [width - 1, 0],
    [0, height - 1],
    [width - 1, height - 1],
  ];
  const transparentCorners = corners.every(([x, y]) => data[idx(x, y) + 3] < 16);
  if (!transparentCorners) {
    throw new Error(`Corners are not transparent (rejected without matting): ${inputPath}`);
  }
  if (outPngPath && inputPath !== outPngPath) {
    await copyFile(inputPath, outPngPath);
  }
  return { buf: data, width, height, channels };
}

function alphaBoundingBox(rawBuf, width, height, channels, region) {
  const { left, top, w, h } = region;
  let minX = w;
  let minY = h;
  let maxX = -1;
  let maxY = -1;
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
  if (maxX < minX || maxY < minY) {
    throw new Error(`Empty alpha region at (${left},${top},${w},${h})`);
  }
  return {
    left: left + minX,
    top: top + minY,
    width: maxX - minX + 1,
    height: maxY - minY + 1,
  };
}

async function exportIconWebp(rawBuf, width, height, channels, region, outWebpPath, targetSpan = 84, size = 96) {
  const box = alphaBoundingBox(rawBuf, width, height, channels, region);
  const trimmed = await sharp(rawBuf, { raw: { width, height, channels } })
    .extract(box)
    .resize(targetSpan, targetSpan, { fit: 'inside', kernel: 'lanczos3' })
    .png()
    .toBuffer({ resolveWithObject: true });

  const padLeft = Math.floor((size - trimmed.info.width) / 2);
  const padTop = Math.floor((size - trimmed.info.height) / 2);
  await sharp({
    create: { width: size, height: size, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } },
  })
    .composite([{ input: trimmed.data, left: padLeft, top: padTop }])
    .webp({ quality: 70, alphaQuality: 100 })
    .toFile(outWebpPath);
}

async function exportChromeWebp(inputPath, outPngPath, outWebpPath, maxW, maxH) {
  const img = await assertNativeTransparent(inputPath, outPngPath);
  const box = alphaBoundingBox(img.buf, img.width, img.height, img.channels, {
    left: 0,
    top: 0,
    w: img.width,
    h: img.height,
  });
  await sharp(img.buf, { raw: { width: img.width, height: img.height, channels: img.channels } })
    .extract(box)
    .resize(maxW, maxH, { fit: 'inside', kernel: 'lanczos3', withoutEnlargement: true })
    .webp({ quality: 82, alphaQuality: 100 })
    .toFile(outWebpPath);
}

async function exportOpaqueScene(inputPath, outPngPath, outWebpPath, width = 1440, height = 810, quality = 78) {
  if (inputPath !== outPngPath) {
    await sharp(inputPath).png().toFile(outPngPath);
  }
  await sharp(outPngPath)
    .resize(width, height, { fit: 'cover' })
    .webp({ quality })
    .toFile(outWebpPath);
}

// `node scripts/export-boardgame-art.mjs events` exports only the sugoroku event icons, at the item icons' size.
if (process.argv[2] === 'events') {
  for (const name of [
    'tailwind-all', 'big-wind-rotate', 'random-swap', 'catchup-dash',
    'lucky-double', 'leader-slip', 'rainbow-bridge', 'gacha-party',
  ]) {
    const { buf, width, height, channels } = await assertNativeTransparent(
      `assets/source/ui-icons/raw/boardgame-event-${name}.png`,
    );
    const output = `public/ui-icons/boardgame-event-${name}.webp`;
    await exportIconWebp(
      buf, width, height, channels, { left: 0, top: 0, w: width, h: height }, output, 116, 128,
    );
    console.log(output);
  }
  process.exit(0);
}

// `node scripts/export-boardgame-art.mjs reversi-old-maid` exports the art of Reversi and Old Maid. Sources that are not
// drawn yet are listed and skipped, so it can run again as they arrive.
if (process.argv[2] === 'reversi-old-maid') {
  const missing = [];
  const have = (source) => existsSync(source) || (missing.push(source), false);
  const exportCentered = async (source, output, span, size) => {
    if (!have(source)) return;
    const { buf, width, height, channels } = await assertNativeTransparent(source);
    await exportIconWebp(buf, width, height, channels, { left: 0, top: 0, w: width, h: height }, output, span, size);
    console.log(output);
  };
  const exportOpaque = async (source, output, width, height, quality) => {
    if (!have(source)) return;
    if (!(await sharp(source).stats()).isOpaque) throw new Error(`Expected an opaque picture: ${source}`);
    await exportOpaqueScene(source, source, output, width, height, quality);
    console.log(output);
  };
  const art = 'assets/source/art/boardgame';
  const published = 'public/art/boardgame';
  await mkdir(`${published}/reversi`, { recursive: true });
  await mkdir(`${published}/old-maid`, { recursive: true });

  for (const name of [
    'reversi', 'old-maid', 'reversi-pass',
    'old-maid-shuffle', 'old-maid-offer', 'old-maid-draw', 'old-maid-skip',
  ]) {
    await exportCentered(`assets/source/ui-icons/raw/boardgame-${name}.png`, `public/ui-icons/boardgame-${name}.webp`, 84, 96);
  }
  for (const kind of [
    'wheat', 'tomato', 'carrot', 'grape', 'sunflower', 'watermelon', 'cow', 'hen', 'pig',
    'fish', 'honey', 'windmill', 'tractor', 'ghost',
  ]) {
    await exportCentered(`${art}/old-maid/card-${kind}.png`, `${published}/old-maid/card-${kind}.webp`, 248, 256);
  }
  for (const name of ['emblem-moon', 'emblem-sun']) {
    await exportCentered(`${art}/reversi/${name}.png`, `${published}/reversi/${name}.webp`, 248, 256);
  }
  await exportOpaque(`${art}/old-maid/card-back.png`, `${published}/old-maid/card-back.webp`, 320, 480, 82);
  await exportOpaque(`${art}/reversi/board-felt.png`, `${published}/reversi/board-felt.webp`, 1024, 1024, 78);
  for (const game of ['reversi', 'old-maid']) {
    for (const name of ['table', 'settlement']) {
      await exportOpaque(`${art}/${game}/${name}.png`, `${published}/${game}/${name}.webp`, 1440, 810, 78);
    }
  }
  if (missing.length) console.log(`Not drawn yet:\n${missing.join('\n')}`);
  process.exit(0);
}

const artifactDir = process.argv[2] ?? '';
const resolveSrc = (artifactName, repoPath) =>
  artifactDir && existsSync(`${artifactDir}/${artifactName}`)
    ? `${artifactDir}/${artifactName}`
    : repoPath;

await mkdir('assets/source/ui-icons/raw', { recursive: true });
await mkdir('assets/source/art/boardgame/chrome', { recursive: true });
await mkdir('public/ui-icons', { recursive: true });
await mkdir('public/art/boardgame', { recursive: true });

const exported = [];

// 1. Storefront plaque & combined entertainment hub icons (96x96 transparent WebP)
const signSrc = resolveSrc('boardgame_sign_v2_1798281971944.png', 'assets/source/ui-icons/raw/boardgame-sign.png');
const signImg = await assertNativeTransparent(signSrc, 'assets/source/ui-icons/raw/boardgame-sign.png');
await exportIconWebp(
  signImg.buf, signImg.width, signImg.height, signImg.channels,
  { left: 0, top: 0, w: signImg.width, h: signImg.height },
  'public/ui-icons/boardgame-sign.webp',
  84,
);
exported.push('public/ui-icons/boardgame-sign.webp');

const hubSrc = resolveSrc('entertainment_hub_1798281949848.png', 'assets/source/ui-icons/raw/entertainment-hub.png');
const hubImg = await assertNativeTransparent(hubSrc, 'assets/source/ui-icons/raw/entertainment-hub.png');
await exportIconWebp(
  hubImg.buf, hubImg.width, hubImg.height, hubImg.channels,
  { left: 0, top: 0, w: hubImg.width, h: hubImg.height },
  'public/ui-icons/entertainment-hub.webp',
  84,
);
exported.push('public/ui-icons/entertainment-hub.webp');

// 2. 2x2 UI icon sheet 1: rules, dice, ludo
const ui1Src = resolveSrc('boardgame_ui_icons_1798281932619.png', 'assets/source/ui-icons/raw/boardgame-ui-icons.png');
const ui1 = await assertNativeTransparent(ui1Src, 'assets/source/ui-icons/raw/boardgame-ui-icons.png');
const hw1 = Math.floor(ui1.width / 2);
const hh1 = Math.floor(ui1.height / 2);
for (const [id, region] of [
  ['boardgame-rules', { left: 0, top: 0, w: hw1, h: hh1 }],
  ['boardgame-dice', { left: hw1, top: 0, w: ui1.width - hw1, h: hh1 }],
  ['boardgame-ludo', { left: 0, top: hh1, w: hw1, h: ui1.height - hh1 }],
]) {
  await exportIconWebp(ui1.buf, ui1.width, ui1.height, ui1.channels, region, `public/ui-icons/${id}.webp`, 82);
  exported.push(`public/ui-icons/${id}.webp`);
}

// 3. 2x2 UI icon sheet 2: abandon, trophy, coming-soon
const ui2Src = resolveSrc('boardgame_ui_icons_2_1798281944725.png', 'assets/source/ui-icons/raw/boardgame-ui-icons-2.png');
const ui2 = await assertNativeTransparent(ui2Src, 'assets/source/ui-icons/raw/boardgame-ui-icons-2.png');
const hw2 = Math.floor(ui2.width / 2);
const hh2 = Math.floor(ui2.height / 2);
for (const [id, region] of [
  ['boardgame-abandon', { left: hw2, top: 0, w: ui2.width - hw2, h: hh2 }],
  ['boardgame-trophy', { left: 0, top: hh2, w: hw2, h: ui2.height - hh2 }],
  ['boardgame-coming-soon', { left: hw2, top: hh2, w: ui2.width - hw2, h: ui2.height - hh2 }],
]) {
  await exportIconWebp(ui2.buf, ui2.width, ui2.height, ui2.channels, region, `public/ui-icons/${id}.webp`, 82);
  exported.push(`public/ui-icons/${id}.webp`);
}

// 4. Opaque full-screen scenes: club-bg, table-wood & settlement-board
await exportOpaqueScene(
  resolveSrc('club_bg_1798281928397.jpg', 'assets/source/art/boardgame/club-bg.png'),
  'assets/source/art/boardgame/club-bg.png',
  'public/art/boardgame/club-bg.webp',
  1440,
  810,
  78,
);
exported.push('public/art/boardgame/club-bg.webp');

await exportOpaqueScene(
  resolveSrc('table_wood_1798281936110.jpg', 'assets/source/art/boardgame/table-wood.png'),
  'assets/source/art/boardgame/table-wood.png',
  'public/art/boardgame/table-wood.webp',
  1440,
  810,
  78,
);
exported.push('public/art/boardgame/table-wood.webp');

await exportOpaqueScene(
  resolveSrc('boardgame_settlement_board_1798343019049.jpg', 'assets/source/art/boardgame/settlement-board.png'),
  'assets/source/art/boardgame/settlement-board.png',
  'public/art/boardgame/settlement-board.webp',
  1440,
  810,
  80,
);
exported.push('public/art/boardgame/settlement-board.webp');

// 5. Native-transparent focal UI chrome textures (circular dice medallion)
const chromeSpecs = [
  ['dice_pad_1798282458267.png', 'dice-pad', 320, 320],
];
for (const [artifactName, id, maxW, maxH] of chromeSpecs) {
  const repoPng = `assets/source/art/boardgame/chrome/${id}.png`;
  const src = resolveSrc(artifactName, repoPng);
  if (existsSync(src)) {
    await exportChromeWebp(src, repoPng, `public/art/boardgame/${id}.webp`, maxW, maxH);
    exported.push(`public/art/boardgame/${id}.webp`);
  }
}

await writeFile(
  'assets/source/ui-icons/boardgame-sign-prompt.txt',
  '16-bit cozy pixel-art storefront plaque emblem for a Board Game Club: round warm-wood & brass badge topped with a 3/4-view glossy ivory six-sided die (crimson & navy pips), red wooden meeple, tiny golden toy airplane, and two golden sparkles, crisp dark-brown pixel outline, native transparent background.\n',
  'utf8',
);
await writeFile(
  'assets/source/ui-icons/entertainment-hub-prompt.txt',
  '16-bit cozy pixel-art active-entertainment hub icon: emerald-backed ivory Mahjong tile tucked behind a tumbling ivory six-sided board-game die with red pips and a small golden star sparkle, crisp dark-brown pixel outline, native transparent background.\n',
  'utf8',
);
await writeFile(
  'assets/source/ui-icons/boardgame-ui-icons-prompt.txt',
  '2x2 cozy 16-bit pixel-art UI icon grid on native transparent background: TL leather tabletop rulebook with die cover emblem, TR ivory 6-pip die with golden sparkles, BL red-and-gold toy airplane over four-color star tile, BR brass-and-teal autopilot gear compass with smiling star spark.\n',
  'utf8',
);
await writeFile(
  'assets/source/ui-icons/boardgame-ui-icons-2-prompt.txt',
  '2x2 cozy 16-bit pixel-art UI icon grid on native transparent background: TL wood-and-brass double-chevron fast-forward speed icon, TR crimson/brass white surrender flag with arched exit door, BL golden trophy cup with ruby star gem, BR mystery board-game box with brass ribbon bow and question mark.\n',
  'utf8',
);

console.log(JSON.stringify({ count: exported.length, exported }, null, 2));
