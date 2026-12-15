import sharp from 'sharp';
import { readFile } from 'node:fs/promises';
import { paddyTiles } from './paddy-tiles.mjs';
import { sceneVariantPath, sceneVariants } from '../src/view/scene-weather.js';

// Composite on the original field stencil so the verge, horizon alpha,
// sky opening and all planting positions stay registered in every weather.
const size = 320;
const raw = { width: size, height: size, channels: 4 };
const texture = (name, variant) => 'public/' + sceneVariantPath('art/plot/' + name + '.webp', variant);
const rgba = path => sharp(path).ensureAlpha().raw().toBuffer();
const original = await rgba(texture('ground', 'day'));
const field = [];
const paddy = [];
// Sunlit top, inner wall and wet lower edge of the irrigation trough.
const backRail = [0x603519,0x86451f,0xbe702e,0xf7b85d,0x874e24];
const frontRail = [0x69381b,0xffc86b,0xe59c44,0xbd6829,0x945027,0x753c1e];
const contactShadow = [.54,.7,.84,.94];
for (let x = 0; x < size; x++) {
  // Every column crosses the brown bed at y=166. Follow it to the first
  // green pixels on each bank, staying below the fence and above the flowers.
  const soil = y => {
    const i = (y * size + x) * 4;
    return original[i] > original[i + 1] && original[i] > original[i + 2];
  };
  let top = 166, bottom = 166;
  while (top > 56 && soil(top - 1)) top--;
  while (bottom < 301 && soil(bottom + 1)) bottom++;
  for (let y = top; y <= bottom; y++) field.push((y * size + x) * 4);

  // Project the timber lining along the four straight banks of this
  // 320 px scene. The left and right corners are outside the crop.
  // Leave the grass in front of the near rail, including individual blades.
  const back = Math.round(Math.max(131 - .325*x, 34 + .122*x));
  const front = Math.round(Math.min(240 + .403*x, 390 - .523*x));
  for (let y = Math.min(top, back-backRail.length); y <= bottom; y++) {
    const far = y-back, near = front-y;
    const i = (y*size+x)*4;
    const edge = Math.min(far,near);
    if (edge >= 0) {
      paddy.push({ i, shade: contactShadow[edge] ?? 1 });
    } else {
      const plank = far < 0 ? backRail : frontRail;
      const rgb = plank[Math.min(plank.length,-edge)-1];
      paddy.push({ i, rail: [rgb>>16, (rgb>>8)&255, rgb&255] });
    }
  }
}

// Match the verge's blue moonlight and amber evening light. Water retains
// a cool specular component even under the orange sunset sky.
const exposure = {
  day: [1, 1, 1, 0, 0, 0],
  dawn: [1, .93, .94, 11, 0, 32],
  sunset: [1.23, .69, .59, 21, 0, 14],
  night: [.19, .39, .55, 0, 0, 59],
  'rain-day': [.66, .78, .89, 0, 0, 12],
  'rain-night': [.14, .29, .41, 0, 0, 45],
};
const { C22 } = JSON.parse(await readFile('src/content/crop-visuals.json', 'utf8'));
for (const name of ['orchard', 'paddy-bed', 'paddy-water']) {
  const water = name === 'paddy-water';
  const input = water ? paddyTiles(size, C22.planting.projection) : await sharp('assets/plot/surfaces/' + name + '.png')
    .resize(size, size).ensureAlpha().raw().toBuffer();
  for (const variant of ['day', ...sceneVariants]) {
    const pixels = water ? Buffer.alloc(size * size * 4) : await rgba(texture('ground', variant));
    const tint = exposure[variant];
    const paint = (i, shade = 1, rail) => {
      for (let c = 0; c < 3; c++) {
        const gain = water && c === 2 && variant === 'sunset' ? .78 : tint[c];
        const channel = rail ? rail[c] : input[i+c];
        pixels[i + c] = Math.min(255, Math.round(channel * gain * shade + tint[c + 3]));
      }
      pixels[i + 3] = 255;
    };
    if (name === 'orchard') {
      for (const i of field) paint(i);
    } else {
      for (const { i, shade, rail } of paddy) {
        if (!water || !rail) paint(i, shade, rail);
      }
    }
    await sharp(pixels, { raw }).webp({ quality: 87, smartSubsample: true }).toFile(texture(name, variant));
  }
}
