import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const sourcePath = fileURLToPath(new URL('../assets/source/estate/raw/surprise-balloons.png', import.meta.url));
const outputDirectory = new URL('../public/art/estate/', import.meta.url);
const outputWidth = 96;
const outputHeight = 144;
const artworkHeight = 115;
const minimumAlpha = 16;
const transparent = { r: 0, g: 0, b: 0, alpha: 0 };

const { data, info } = await sharp(sourcePath)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });
const { width, height, channels } = info;

// All variants use the red quadrant artwork. The hemp cord starts at source row 328.
const cordTop = 328;
const paletteSamples = [
  { x: 345, y: 68 },
  { x: 360, y: 260 },
  { x: 437, y: 198 },
  { x: 372, y: 125 },
];
const variants = [
  { color: 'red' },
  { color: 'blue', paletteOffset: { x: 702, y: 0 } },
  { color: 'gold', paletteOffset: { x: 0, y: 535 } },
];

function rgbAt(x, y) {
  const index = (y * width + x) * channels;
  return [data[index], data[index + 1], data[index + 2]];
}

function redArtwork() {
  const cellWidth = Math.floor(width / 2);
  const cellHeight = Math.floor(height / 2);
  let left = cellWidth;
  let top = cellHeight;
  let right = -1;
  let bottom = -1;

  for (let y = 0; y < cellHeight; y += 1) {
    for (let x = 0; x < cellWidth; x += 1) {
      const alphaIndex = (y * width + x) * channels + channels - 1;
      if (data[alphaIndex] < minimumAlpha) {
        data[alphaIndex] = 0;
        continue;
      }
      left = Math.min(left, x);
      top = Math.min(top, y);
      right = Math.max(right, x);
      bottom = Math.max(bottom, y);
    }
  }

  if (right < left || left === 0 || right === cellWidth - 1 || top === 0 || bottom === cellHeight - 1) {
    throw new Error('The red source artwork must fit inside the first quadrant');
  }
  return { left, top, width: right - left + 1, height: bottom - top + 1 };
}

function paletteDeltas(offset) {
  const samples = paletteSamples.map(({ x, y }) => {
    const source = rgbAt(x, y);
    const target = rgbAt(x + offset.x, y + offset.y);
    return { tone: source[0] + source[1], delta: target.map((value, channel) => value - source[channel]) };
  });
  // Keep the shared cream glints, fading the color adjustment above the main fabric tone.
  return [...samples, { tone: 490, delta: [0, 0, 0] }];
}

function recolorBalloon(pixels, crop, balloonRows, offset) {
  const palette = paletteDeltas(offset);
  const recolored = Buffer.from(pixels);
  for (let y = 0; y < balloonRows; y += 1) {
    for (let x = 0; x < crop.width; x += 1) {
      const index = (y * crop.width + x) * crop.channels;
      if (pixels[index + 3] === 0) continue;
      const tone = pixels[index] + pixels[index + 1];
      const upperIndex = palette.findIndex((sample) => sample.tone >= tone);
      if (upperIndex === -1) continue;
      const upper = palette[upperIndex];
      const lower = palette[Math.max(0, upperIndex - 1)];
      const mix = upper === lower ? 0 : (tone - lower.tone) / (upper.tone - lower.tone);
      for (let channel = 0; channel < 3; channel += 1) {
        const delta = lower.delta[channel] + (upper.delta[channel] - lower.delta[channel]) * mix;
        recolored[index + channel] = Math.max(0, Math.min(255, Math.round(pixels[index + channel] + delta)));
      }
    }
  }
  return recolored;
}

const artwork = redArtwork();
const { data: pixels, info: crop } = await sharp(data, { raw: info })
  .extract(artwork)
  .raw()
  .toBuffer({ resolveWithObject: true });

for (const { color, paletteOffset } of variants) {
  const variant = paletteOffset ? recolorBalloon(pixels, crop, cordTop - artwork.top, paletteOffset) : pixels;
  const { data: sprite, info: spriteInfo } = await sharp(variant, { raw: crop })
    .resize({ width: outputWidth - 2, height: artworkHeight, fit: 'inside', kernel: 'nearest' })
    .png()
    .toBuffer({ resolveWithObject: true });
  const outputPath = fileURLToPath(new URL(`surprise-balloon-${color}.webp`, outputDirectory));
  await sharp({ create: { width: outputWidth, height: outputHeight, channels: 4, background: transparent } })
    .composite([{
      input: sprite,
      left: Math.floor((outputWidth - spriteInfo.width) / 2),
      top: Math.floor((outputHeight - spriteInfo.height) / 2),
    }])
    .webp({ quality: 70, alphaQuality: 100 })
    .toFile(outputPath);
}
