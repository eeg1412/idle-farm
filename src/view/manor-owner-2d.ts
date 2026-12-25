import { CanvasSource, Texture } from '../gl-ui/index.ts';
import {
  manorOwnerCatalog, sanitizeManorAppearance,
  type ManorExpressionId, type ManorOwnerAppearance,
} from '../game/manor-profile.ts';
import { assetUrl, reportAssetLoadFailure } from './asset-url.ts';

type SkinEntry = (typeof manorOwnerCatalog.skins)[number];
type EyesEntry = (typeof manorOwnerCatalog.eyes)[number];
type HairEntry = (typeof manorOwnerCatalog.hair)[number];
type HeadwearEntry = (typeof manorOwnerCatalog.headwear)[number];
type OutfitEntry = (typeof manorOwnerCatalog.outfits)[number];
type ShoesEntry = (typeof manorOwnerCatalog.shoes)[number];

const skinById = new Map<string, SkinEntry>(manorOwnerCatalog.skins.map((item) => [item.id, item]));
const eyesById = new Map<string, EyesEntry>(manorOwnerCatalog.eyes.map((item) => [item.id, item]));
const hairById = new Map<string, HairEntry>(manorOwnerCatalog.hair.map((item) => [item.id, item]));
const headwearById = new Map<string, HeadwearEntry>(manorOwnerCatalog.headwear.map((item) => [item.id, item]));
const outfitById = new Map<string, OutfitEntry>(manorOwnerCatalog.outfits.map((item) => [item.id, item]));
const shoesById = new Map<string, ShoesEntry>(manorOwnerCatalog.shoes.map((item) => [item.id, item]));

const CANVAS_WIDTH = manorOwnerCatalog.canvas.width;
const CANVAS_HEIGHT = manorOwnerCatalog.canvas.height;
const HAT_TUCK = manorOwnerCatalog.hatTuck;
const AVATAR_CROP = manorOwnerCatalog.avatarCrop;

const imageCache = new Map<string, Promise<HTMLImageElement>>();

function loadLayerImage(relPath: string): Promise<HTMLImageElement> {
  const url = assetUrl(relPath);
  const cached = imageCache.get(url);
  if (cached) return cached;
  const pending = new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => {
      imageCache.delete(url);
      reportAssetLoadFailure();
      reject(new Error(`Failed to load manor owner layer: ${relPath}`));
    };
    img.src = url;
  });
  imageCache.set(url, pending);
  return pending;
}

function resolveExpression(expression?: ManorExpressionId): ManorExpressionId {
  return expression && manorOwnerCatalog.expressionIds.has(expression) ? expression : 'smile';
}

function createCanvas2D(
  width: number,
  height: number,
  willReadFrequently = false,
  smooth = false,
): { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D } {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d', willReadFrequently ? { willReadFrequently: true } : undefined);
  if (!ctx) throw new Error('Unable to acquire 2D context for manor owner compositor');
  ctx.imageSmoothingEnabled = smooth;
  if (smooth) ctx.imageSmoothingQuality = 'high';
  return { canvas, ctx };
}

// Multi-step high-quality downsampling (at most 0.5x per pass) to prevent aliasing/jaggies
// when scaling the 470x1020 portrait down to preview stage or HUD avatar sizes.
function downsampleCanvasSmooth(
  source: HTMLCanvasElement,
  targetW: number,
  targetH: number,
): HTMLCanvasElement {
  const w = Math.max(1, Math.round(targetW));
  const h = Math.max(1, Math.round(targetH));
  if (w >= source.width && h >= source.height) return source;
  let current = source;
  while (current.width * 0.5 > w && current.height * 0.5 > h) {
    const nextW = Math.max(w, Math.round(current.width * 0.5));
    const nextH = Math.max(h, Math.round(current.height * 0.5));
    const step = createCanvas2D(nextW, nextH, false, true);
    step.ctx.drawImage(current, 0, 0, nextW, nextH);
    current = step.canvas;
  }
  if (current.width === w && current.height === h) return current;
  const finalStep = createCanvas2D(w, h, false, true);
  finalStep.ctx.drawImage(current, 0, 0, w, h);
  return finalStep.canvas;
}

function removeFloatingHairIslands(
  data: Uint8ClampedArray,
  width: number,
  regionH: number,
  maxIslandPx: number,
): void {
  const size = regionH * width;
  const visited = new Uint8Array(size);
  const queue = new Int32Array(size);
  const comp = new Int32Array(size);

  for (let sy = 0; sy < regionH; sy += 1) {
    for (let sx = 0; sx < width; sx += 1) {
      const idx = sy * width + sx;
      if (visited[idx] || data[idx * 4 + 3] <= 15) continue;
      let qHead = 0;
      let qTail = 0;
      let cLen = 0;
      visited[idx] = 1;
      queue[qTail++] = idx;

      while (qHead < qTail) {
        const cur = queue[qHead++];
        comp[cLen++] = cur;
        const cy = Math.floor(cur / width);
        const cx = cur - cy * width;
        for (let dy = -1; dy <= 1; dy += 1) {
          const ny = cy + dy;
          if (ny < 0 || ny >= regionH) continue;
          for (let dx = -1; dx <= 1; dx += 1) {
            if (dx === 0 && dy === 0) continue;
            const nx = cx + dx;
            if (nx < 0 || nx >= width) continue;
            const nIdx = ny * width + nx;
            if (!visited[nIdx] && data[nIdx * 4 + 3] > 15) {
              visited[nIdx] = 1;
              queue[qTail++] = nIdx;
            }
          }
        }
      }

      if (cLen < maxIslandPx) {
        for (let i = 0; i < cLen; i += 1) {
          data[comp[i] * 4 + 3] = 0;
        }
      }
    }
  }
}

function measureHatColumnBounds(hatImg: HTMLImageElement): { yTopByCol: Int32Array; yBotByCol: Int32Array } {
  const { ctx } = createCanvas2D(CANVAS_WIDTH, CANVAS_HEIGHT, true);
  ctx.drawImage(hatImg, 0, 0);
  const hatData = ctx.getImageData(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT).data;

  const yTopByCol = new Int32Array(CANVAS_WIDTH).fill(-1);
  const yBotByCol = new Int32Array(CANVAS_WIDTH).fill(-1);

  for (let y = 0; y < CANVAS_HEIGHT; y += 1) {
    for (let x = 0; x < CANVAS_WIDTH; x += 1) {
      const a = hatData[(y * CANVAS_WIDTH + x) * 4 + 3];
      if (a > 16) {
        if (yTopByCol[x] === -1) yTopByCol[x] = y;
        yBotByCol[x] = y;
      }
    }
  }
  return { yTopByCol, yBotByCol };
}

function tuckHairUnderClosedHat(
  hairImg: HTMLImageElement,
  bounds: { yTopByCol: Int32Array; yBotByCol: Int32Array },
): HTMLCanvasElement {
  const { canvas, ctx } = createCanvas2D(CANVAS_WIDTH, CANVAS_HEIGHT, true);
  ctx.drawImage(hairImg, 0, 0);
  const imageData = ctx.getImageData(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  const { data } = imageData;
  const { yTopByCol, yBotByCol } = bounds;
  const { pocketMaxY, islandMaxY, rimPadPx, maxIslandPx } = HAT_TUCK;

  for (let x = 0; x < CANVAS_WIDTH; x += 1) {
    const yt = yTopByCol[x];
    const yb = yBotByCol[x];
    if (yt !== -1) {
      const topLimit = Math.min(yt + rimPadPx, CANVAS_HEIGHT);
      const pocketLimit = Math.min(pocketMaxY, yb, CANVAS_HEIGHT);
      const limit = Math.max(topLimit, pocketLimit);
      for (let y = 0; y < limit; y += 1) {
        data[(y * CANVAS_WIDTH + x) * 4 + 3] = 0;
      }
    }
  }

  removeFloatingHairIslands(data, CANVAS_WIDTH, Math.min(islandMaxY, CANVAS_HEIGHT), maxIslandPx);
  ctx.putImageData(imageData, 0, 0);
  return canvas;
}

export function manorAppearanceKey(
  appearance: ManorOwnerAppearance,
  expression: ManorExpressionId = 'smile',
): string {
  const safe = sanitizeManorAppearance(appearance);
  const expr = resolveExpression(expression);
  return [
    safe.bodyType,
    safe.skin,
    safe.eyes,
    expr,
    safe.hair,
    safe.outfit,
    safe.shoes,
    safe.headwear ?? 'none',
  ].join('|');
}

export async function renderManorOwner2D(
  appearance: ManorOwnerAppearance,
  expression: ManorExpressionId = 'smile',
): Promise<HTMLCanvasElement> {
  const safe = sanitizeManorAppearance(appearance);
  const expr = resolveExpression(expression);

  const skinDef = skinById.get(safe.skin)!;
  const eyesDef = eyesById.get(safe.eyes)!;
  const hairDef = hairById.get(safe.hair)!;
  const outfitDef = outfitById.get(safe.outfit)!;
  const shoesDef = shoesById.get(safe.shoes)!;
  const headwearDef = safe.headwear ? headwearById.get(safe.headwear) ?? null : null;

  const bodyPath = skinDef[safe.bodyType];
  const outfitPath = outfitDef[safe.bodyType];
  const shoesPath = shoesDef[safe.bodyType];
  const eyesPath = eyesDef.expressions[expr];
  const hairFrontPath = hairDef.path;
  const hairBackPath = 'back_path' in hairDef ? hairDef.back_path : undefined;
  const headwearFrontPath = headwearDef?.path;
  const headwearBackPath = headwearDef && 'back_path' in headwearDef ? headwearDef.back_path : undefined;

  const [
    headwearBackImg,
    hairBackImg,
    bodyImg,
    outfitImg,
    shoesImg,
    eyesImg,
    hairFrontImg,
    headwearFrontImg,
  ] = await Promise.all([
    headwearBackPath ? loadLayerImage(headwearBackPath) : Promise.resolve(null),
    hairBackPath ? loadLayerImage(hairBackPath) : Promise.resolve(null),
    loadLayerImage(bodyPath),
    loadLayerImage(outfitPath),
    loadLayerImage(shoesPath),
    loadLayerImage(eyesPath),
    loadLayerImage(hairFrontPath),
    headwearFrontPath ? loadLayerImage(headwearFrontPath) : Promise.resolve(null),
  ]);

  const shouldTuck = Boolean(headwearDef?.closedCrown && headwearFrontImg);
  const hatBounds = shouldTuck && headwearFrontImg ? measureHatColumnBounds(headwearFrontImg) : null;
  const hairBackLayer: CanvasImageSource | null = hairBackImg
    ? (hatBounds ? tuckHairUnderClosedHat(hairBackImg, hatBounds) : hairBackImg)
    : null;
  const hairFrontLayer: CanvasImageSource = hatBounds
    ? tuckHairUnderClosedHat(hairFrontImg, hatBounds)
    : hairFrontImg;

  const { canvas, ctx } = createCanvas2D(CANVAS_WIDTH, CANVAS_HEIGHT);

  if (headwearBackImg) ctx.drawImage(headwearBackImg, 0, 0);
  if (hairBackLayer) ctx.drawImage(hairBackLayer, 0, 0);
  ctx.drawImage(bodyImg, 0, 0);
  if (shoesDef.overOutfit) {
    ctx.drawImage(outfitImg, 0, 0);
    ctx.drawImage(shoesImg, 0, 0);
  } else {
    ctx.drawImage(shoesImg, 0, 0);
    ctx.drawImage(outfitImg, 0, 0);
  }
  ctx.drawImage(eyesImg, 0, 0);
  ctx.drawImage(hairFrontLayer, 0, 0);
  if (headwearFrontImg) ctx.drawImage(headwearFrontImg, 0, 0);

  return canvas;
}

function wrapCanvasTexture(canvas: HTMLCanvasElement): { texture: Texture; destroy: () => void } {
  const source = new CanvasSource({
    resource: canvas,
    width: canvas.width,
    height: canvas.height,
    resolution: 1,
    transparent: true,
    alphaMode: 'premultiply-alpha-on-upload',
    scaleMode: 'linear',
  });
  source.update();
  const texture = new Texture({ source });
  let destroyed = false;
  return {
    texture,
    destroy: () => {
      if (destroyed) return;
      destroyed = true;
      texture.destroy(true);
    },
  };
}

export async function createManorOwnerFullTexture(
  appearance: ManorOwnerAppearance,
  expression: ManorExpressionId = 'smile',
  targetW?: number,
  targetH?: number,
): Promise<{ texture: Texture; destroy: () => void }> {
  const fullCanvas = await renderManorOwner2D(appearance, expression);
  let outputCanvas = fullCanvas;
  if (targetW && targetH && targetW > 0 && targetH > 0) {
    const scale = Math.min(1, targetW / fullCanvas.width, targetH / fullCanvas.height);
    if (scale < 0.98) {
      outputCanvas = downsampleCanvasSmooth(
        fullCanvas,
        Math.max(1, Math.round(fullCanvas.width * scale)),
        Math.max(1, Math.round(fullCanvas.height * scale)),
      );
    }
  }
  return wrapCanvasTexture(outputCanvas);
}

export async function createManorOwnerAvatarTexture(
  appearance: ManorOwnerAppearance,
  expression: ManorExpressionId = 'smile',
  size = 128,
): Promise<{ texture: Texture; destroy: () => void }> {
  const targetSize = Math.max(1, Math.round(size));
  const fullCanvas = await renderManorOwner2D(appearance, expression);
  const cropStage = createCanvas2D(AVATAR_CROP.width, AVATAR_CROP.height, false, true);
  cropStage.ctx.drawImage(
    fullCanvas,
    AVATAR_CROP.x,
    AVATAR_CROP.y,
    AVATAR_CROP.width,
    AVATAR_CROP.height,
    0,
    0,
    AVATAR_CROP.width,
    AVATAR_CROP.height,
  );
  const smoothAvatar = downsampleCanvasSmooth(cropStage.canvas, targetSize, targetSize);
  return wrapCanvasTexture(smoothAvatar);
}
