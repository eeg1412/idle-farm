// node .agents/skills/idle-farm-manor-owner-3d/scripts/render-manor-owner-3d.mjs --tag <name>
// 离线渲染庄园主 3D 积木风格人仔多角度审查拼图（正面 / 左前 45° / 右前 45° / 背面 3/4），
// 输出到 assets/source/ui-reviews/manor-owner-3d/<tag>/（已由 .gitignore 忽略，不入库）。
import { mkdir, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { chromium } from 'playwright-core';
import sharp from 'sharp';

const project = fileURLToPath(new URL('../../../../', import.meta.url));
const { build } = createRequire(import.meta.resolve('vite'))('esbuild');

const { values } = parseArgs({
  options: {
    tag: { type: 'string', default: 'latest' },
    preset: { type: 'string', default: 'showcase' },
  },
});

const outDir = join(project, 'assets/source/ui-reviews/manor-owner-3d', values.tag);

const SHOWCASE_CASES = [
  {
    name: '01-f1-straw-apron',
    appearance: {
      bodyType: 'body_b', skin: 'porcelain', eyes: 'eyes_f1_emerald',
      hair: 'hair_f1_cream_braids', outfit: 'outfit_f1_olive_apron',
      shoes: 'shoes_f1_mary_janes', headwear: 'headwear_f1_straw_hat',
    },
    expression: 'smile',
  },
  {
    name: '02-f3-silver-long-bonnet',
    appearance: {
      bodyType: 'body_b', skin: 'peach', eyes: 'eyes_f3_skyblue',
      hair: 'hair_f3_silver_long', outfit: 'outfit_f3_vineyard_cardigan',
      shoes: 'shoes_f3_ballet_flats', headwear: 'headwear_f4_lace_bonnet',
    },
    expression: 'happy',
  },
  {
    name: '03-m2-cowboy-riding-boots',
    appearance: {
      bodyType: 'body_a', skin: 'wheat', eyes: 'eyes_m2_amber_sharp',
      hair: 'hair_m2_charcoal_crop', outfit: 'outfit_m2_corduroy_jacket',
      shoes: 'shoes_m2_riding_boots', headwear: 'headwear_m2_cowboy_straw',
    },
    expression: 'smile',
  },
  {
    name: '04-m5-deerstalker-denim',
    appearance: {
      bodyType: 'body_a', skin: 'cocoa', eyes: 'eyes_m5_warm_brown',
      hair: 'hair_m5_mahogany_spiky', outfit: 'outfit_m5_denim_chore',
      shoes: 'shoes_m5_loafers', headwear: 'headwear_m5_deerstalker',
    },
    expression: 'angry',
  },
  {
    name: '05-f2-wreath-sailor-unhappy',
    appearance: {
      bodyType: 'body_b', skin: 'caramel', eyes: 'eyes_f2_sakura',
      hair: 'hair_f4_caramel_waves', outfit: 'outfit_f2_harbor_sailor',
      shoes: 'shoes_f2_chelsea_boots', headwear: 'headwear_f2_floral_wreath',
    },
    expression: 'unhappy',
  },
  {
    name: '06-m4-goggles-bare',
    appearance: {
      bodyType: 'body_a', skin: 'peach', eyes: 'eyes_m4_cobalt',
      hair: 'hair_m4_blonde_part', outfit: 'outfit_m4_oatmeal_vest',
      shoes: 'shoes_m4_canvas_sneakers', headwear: 'headwear_m4_goggles',
    },
    expression: 'happy',
  },
];

const HATLESS_CASES = [
  { name: 'h01-f1-cream-braids', appearance: { bodyType: 'body_b', skin: 'porcelain', eyes: 'eyes_f1_emerald', hair: 'hair_f1_cream_braids', outfit: 'outfit_f1_olive_apron', shoes: 'shoes_f1_mary_janes', headwear: null }, expression: 'smile' },
  { name: 'h02-f2-cherry-sidepony', appearance: { bodyType: 'body_b', skin: 'peach', eyes: 'eyes_f2_sakura', hair: 'hair_f2_cherry_sidepony', outfit: 'outfit_f2_harbor_sailor', shoes: 'shoes_f2_chelsea_boots', headwear: null }, expression: 'smile' },
  { name: 'h03-f3-silver-long', appearance: { bodyType: 'body_b', skin: 'porcelain', eyes: 'eyes_f3_skyblue', hair: 'hair_f3_silver_long', outfit: 'outfit_f3_vineyard_cardigan', shoes: 'shoes_f3_ballet_flats', headwear: null }, expression: 'smile' },
  { name: 'h04-f4-caramel-waves', appearance: { bodyType: 'body_b', skin: 'wheat', eyes: 'eyes_f4_honey', hair: 'hair_f4_caramel_waves', outfit: 'outfit_f4_apricot_tea', shoes: 'shoes_f4_suede_ankle', headwear: null }, expression: 'smile' },
  { name: 'h05-f5-raven-short', appearance: { bodyType: 'body_b', skin: 'peach', eyes: 'eyes_f5_amethyst', hair: 'hair_f5_raven_short', outfit: 'outfit_f5_orange_overalls', shoes: 'shoes_f5_espadrilles', headwear: null }, expression: 'smile' },
  { name: 'h06-m1-flax-curly', appearance: { bodyType: 'body_a', skin: 'porcelain', eyes: 'eyes_m1_olive', hair: 'hair_m1_flax_curly', outfit: 'outfit_m1_leather_vest', shoes: 'shoes_m1_oxfords', headwear: null }, expression: 'smile' },
  { name: 'h07-m2-charcoal-crop', appearance: { bodyType: 'body_a', skin: 'wheat', eyes: 'eyes_m2_amber_sharp', hair: 'hair_m2_charcoal_crop', outfit: 'outfit_m2_corduroy_jacket', shoes: 'shoes_m2_riding_boots', headwear: null }, expression: 'smile' },
  { name: 'h08-m3-copper-wolf', appearance: { bodyType: 'body_a', skin: 'peach', eyes: 'eyes_m3_silver_calm', hair: 'hair_m3_copper_wolf', outfit: 'outfit_m3_harbor_stripe', shoes: 'shoes_m3_work_boots', headwear: null }, expression: 'smile' },
  { name: 'h09-m4-blonde-part', appearance: { bodyType: 'body_a', skin: 'peach', eyes: 'eyes_m4_cobalt', hair: 'hair_m4_blonde_part', outfit: 'outfit_m4_oatmeal_vest', shoes: 'shoes_m4_canvas_sneakers', headwear: null }, expression: 'smile' },
  { name: 'h10-m5-mahogany-spiky', appearance: { bodyType: 'body_a', skin: 'cocoa', eyes: 'eyes_m5_warm_brown', hair: 'hair_m5_mahogany_spiky', outfit: 'outfit_m5_denim_chore', shoes: 'shoes_m5_loafers', headwear: null }, expression: 'smile' },
  { name: 'h11-f1-floral-wreath', appearance: { bodyType: 'body_b', skin: 'porcelain', eyes: 'eyes_f1_emerald', hair: 'hair_f1_cream_braids', outfit: 'outfit_f1_olive_apron', shoes: 'shoes_f1_mary_janes', headwear: 'headwear_f2_floral_wreath' }, expression: 'smile' },
  { name: 'h12-f1-gingham-bow', appearance: { bodyType: 'body_b', skin: 'porcelain', eyes: 'eyes_f1_emerald', hair: 'hair_f1_cream_braids', outfit: 'outfit_f1_olive_apron', shoes: 'shoes_f1_mary_janes', headwear: 'headwear_f3_gingham_bow' }, expression: 'smile' },
];

const CASES = values.preset === 'hatless' ? HATLESS_CASES : SHOWCASE_CASES;

function studio(T, createManorOwnerPreview) {
  const renderer = new T.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.outputColorSpace = T.SRGBColorSpace;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.setClearColor(0xf6efe3, 1);

  const scene = new T.Scene();
  const key = new T.DirectionalLight(0xfff4dd, 2.2);
  key.position.set(-4.5, 8.5, 6.5);
  const rim = new T.DirectionalLight(0xcbe8ff, 1.0);
  rim.position.set(4, 5, -5);
  const hemi = new T.HemisphereLight(0xfffaf0, 0xc9c3b3, 1.6);
  scene.add(key, rim, hemi);

  const camera = new T.PerspectiveCamera(28, 1, 0.1, 40);

  return {
    render(spec) {
      const { appearance, expression, yaw, width, height } = spec;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.position.set(0, 2.15, 8.4);
      camera.lookAt(0, 1.62, 0);
      camera.updateProjectionMatrix();

      const preview = createManorOwnerPreview(appearance, expression);
      preview.root.rotation.y = (yaw * Math.PI) / 180;
      scene.add(preview.root);
      renderer.render(scene, camera);
      const dataUrl = renderer.domElement.toDataURL('image/png');
      scene.remove(preview.root);
      preview.dispose();
      return dataUrl;
    },
  };
}

const bundle = await build({
  stdin: {
    resolveDir: project,
    contents: `
      import * as T from 'three'
      import { createManorOwnerPreview } from './src/harbor/figures/manor-owner/index.ts'
      globalThis.ownerStudio = (${studio.toString()})(T, createManorOwnerPreview)
    `,
  },
  bundle: true,
  write: false,
  format: 'iife',
});

await mkdir(outDir, { recursive: true });

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
});

const ANGLES = [0, -40, 40, 155];
const CELL_W = 360;
const CELL_H = 480;

try {
  const page = await browser.newPage({ offline: true });
  page.on('pageerror', (e) => console.error(e));
  await page.addScriptTag({ content: bundle.outputFiles[0].text });

  for (const item of CASES) {
    const panels = [];
    for (let i = 0; i < ANGLES.length; i++) {
      const dataUrl = await page.evaluate(
        (spec) => globalThis.ownerStudio.render(spec),
        { appearance: item.appearance, expression: item.expression, yaw: ANGLES[i], width: CELL_W, height: CELL_H },
      );
      panels.push({
        input: Buffer.from(dataUrl.split(',')[1], 'base64'),
        left: i * CELL_W,
        top: 0,
      });
    }
    const outPath = join(outDir, `${item.name}.png`);
    await sharp({
      create: { width: CELL_W * ANGLES.length, height: CELL_H, channels: 4, background: { r: 246, g: 239, b: 227, alpha: 1 } },
    })
      .composite(panels)
      .png({ compressionLevel: 9 })
      .toFile(outPath);
    console.log(outPath);
  }
} finally {
  await browser.close();
}
