import { CanvasSource, persistentContext2D, Texture } from '../gl-ui/index.ts';
import {
  manorOwnerCatalog, sanitizeManorAppearance,
  type ManorBodyType, type ManorExpressionId, type ManorOwnerAppearance, type ManorSkinId,
} from '../game/manor-profile.ts';
import { assetUrl, reportAssetLoadFailure } from './asset-url.ts';

type SkinEntry = (typeof manorOwnerCatalog.skins)[number];
type EyesEntry = (typeof manorOwnerCatalog.eyes)[number];
type HairEntry = (typeof manorOwnerCatalog.hair)[number];
type HeadwearEntry = (typeof manorOwnerCatalog.headwear)[number];
type OutfitEntry = (typeof manorOwnerCatalog.outfits)[number] & {
  body_a_back?: string;
  body_b_back?: string;
  hideBaseArms?: boolean;
};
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
  smooth = false,
): { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D } {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = persistentContext2D(canvas);
  if (!ctx) throw new Error('Unable to acquire 2D context for manor owner compositor');
  ctx.imageSmoothingEnabled = smooth;
  if (smooth) ctx.imageSmoothingQuality = 'high';
  return { canvas, ctx };
}

function downsampleCanvasSmooth(
  source: HTMLCanvasElement,
  targetW: number,
  targetH: number,
): HTMLCanvasElement {
  const dstW = Math.max(1, Math.round(targetW));
  const dstH = Math.max(1, Math.round(targetH));
  if (source.width === dstW && source.height === dstH) return source;
  let current = source;
  while (current.width > dstW * 2 || current.height > dstH * 2) {
    const nextW = Math.max(dstW, Math.ceil(current.width * 0.5));
    const nextH = Math.max(dstH, Math.ceil(current.height * 0.5));
    const stage = createCanvas2D(nextW, nextH, true);
    stage.ctx.drawImage(current, 0, 0, current.width, current.height, 0, 0, nextW, nextH);
    current = stage.canvas;
  }
  if (current.width === dstW && current.height === dstH) return current;
  const finalStage = createCanvas2D(dstW, dstH, true);
  finalStage.ctx.drawImage(current, 0, 0, current.width, current.height, 0, 0, dstW, dstH);
  return finalStage.canvas;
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

type HatColumnBounds = {
  yTopByCol: Int32Array;
  yBotByCol: Int32Array;
  yCrownBotByCol: Int32Array;
  minX: number;
  maxX: number;
  leftBrimBotY: number;
  rightBrimBotY: number;
};

const OUTER_BRIM_ALPHA_THRESHOLD = 16;
const MAX_CROWN_POCKET_GAP_PX = 9;
const OUTER_BRIM_EDGE_SPAN_PX = 4;
const OUTER_BRIM_SCAN_PAD_Y = 4;
const OUTER_BRIM_TUCK_INSET_PX = 2;
const OUTER_BRIM_MAX_OVERFLOW_PX = 28;
const OUTER_BRIM_ANCHOR_SPAN_PX = 42;
const OUTER_BRIM_FADE_H_PX = 44;

function smoothstep(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

function sampleRowBilinearPremul(
  src: Uint8ClampedArray,
  width: number,
  y: number,
  sx: number,
  out: Uint8ClampedArray,
  outIdx: number,
): void {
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

function compressOuterBrimHair(
  data: Uint8ClampedArray,
  width: number,
  height: number,
  bounds: HatColumnBounds,
): void {
  const { minX: hatMinX, maxX: hatMaxX, leftBrimBotY, rightBrimBotY } = bounds;
  if (hatMaxX < hatMinX) return;

  let leftHairMinX = width;
  let rightHairMaxX = -1;
  const leftScanMaxY = leftBrimBotY >= 0 ? Math.min(height - 1, leftBrimBotY + OUTER_BRIM_SCAN_PAD_Y) : -1;
  const rightScanMaxY = rightBrimBotY >= 0 ? Math.min(height - 1, rightBrimBotY + OUTER_BRIM_SCAN_PAD_Y) : -1;
  const scanMaxY = Math.max(leftScanMaxY, rightScanMaxY);

  for (let y = 0; y <= scanMaxY; y += 1) {
    const rowOff = y * width * 4;
    for (let x = 0; x < width; x += 1) {
      if (data[rowOff + x * 4 + 3] > OUTER_BRIM_ALPHA_THRESHOLD) {
        if (y <= leftScanMaxY && x < leftHairMinX) leftHairMinX = x;
        if (y <= rightScanMaxY && x > rightHairMaxX) rightHairMaxX = x;
      }
    }
  }

  const leftOverflow = leftHairMinX < hatMinX + OUTER_BRIM_TUCK_INSET_PX
    ? Math.min(OUTER_BRIM_MAX_OVERFLOW_PX, (hatMinX + OUTER_BRIM_TUCK_INSET_PX) - leftHairMinX)
    : 0;
  const rightOverflow = rightHairMaxX > hatMaxX - OUTER_BRIM_TUCK_INSET_PX
    ? Math.min(OUTER_BRIM_MAX_OVERFLOW_PX, rightHairMaxX - (hatMaxX - OUTER_BRIM_TUCK_INSET_PX))
    : 0;

  if (leftOverflow <= 0 && rightOverflow <= 0) return;

  const src = new Uint8ClampedArray(data);

  if (leftOverflow > 0 && leftBrimBotY >= 0) {
    const leftAnchorX = Math.min(Math.round(width * 0.42), hatMinX + OUTER_BRIM_ANCHOR_SPAN_PX);
    if (leftAnchorX > leftHairMinX + leftOverflow + 2) {
      const yEnd = Math.min(height - 1, leftBrimBotY + OUTER_BRIM_FADE_H_PX);
      const srcSpan = leftAnchorX - leftHairMinX;
      for (let y = 0; y <= yEnd; y += 1) {
        const vy = y <= leftBrimBotY ? 1 : 1 - smoothstep((y - leftBrimBotY) / OUTER_BRIM_FADE_H_PX);
        if (vy <= 1e-4) continue;
        const shift = vy * leftOverflow;
        const dstMinX = leftHairMinX + shift;
        const dstSpan = leftAnchorX - dstMinX;
        if (dstSpan <= 1) continue;
        for (let x = 0; x <= leftAnchorX; x += 1) {
          const outIdx = (y * width + x) * 4;
          const sx = x < dstMinX
            ? x - shift
            : leftHairMinX + ((x - dstMinX) / dstSpan) * srcSpan;
          sampleRowBilinearPremul(src, width, y, sx, data, outIdx);
        }
      }
    }
  }

  if (rightOverflow > 0 && rightBrimBotY >= 0) {
    const rightAnchorX = Math.max(Math.round(width * 0.58), hatMaxX - OUTER_BRIM_ANCHOR_SPAN_PX);
    if (rightAnchorX < rightHairMaxX - rightOverflow - 2) {
      const yEnd = Math.min(height - 1, rightBrimBotY + OUTER_BRIM_FADE_H_PX);
      const srcSpan = rightHairMaxX - rightAnchorX;
      for (let y = 0; y <= yEnd; y += 1) {
        const vy = y <= rightBrimBotY ? 1 : 1 - smoothstep((y - rightBrimBotY) / OUTER_BRIM_FADE_H_PX);
        if (vy <= 1e-4) continue;
        const shift = vy * rightOverflow;
        const dstMaxX = rightHairMaxX - shift;
        const dstSpan = dstMaxX - rightAnchorX;
        if (dstSpan <= 1) continue;
        for (let x = rightAnchorX; x < width; x += 1) {
          const outIdx = (y * width + x) * 4;
          const sx = x > dstMaxX
            ? x + shift
            : rightAnchorX + ((x - rightAnchorX) / dstSpan) * srcSpan;
          sampleRowBilinearPremul(src, width, y, sx, data, outIdx);
        }
      }
    }
  }
}

function measureHatColumnBounds(hatImg: HTMLImageElement): HatColumnBounds {
  const { ctx } = createCanvas2D(CANVAS_WIDTH, CANVAS_HEIGHT);
  ctx.drawImage(hatImg, 0, 0);
  const hatData = ctx.getImageData(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT).data;

  const yTopByCol = new Int32Array(CANVAS_WIDTH).fill(-1);
  const yBotByCol = new Int32Array(CANVAS_WIDTH).fill(-1);
  const yCrownBotByCol = new Int32Array(CANVAS_WIDTH).fill(-1);
  let minX = CANVAS_WIDTH;
  let maxX = -1;

  for (let y = 0; y < CANVAS_HEIGHT; y += 1) {
    for (let x = 0; x < CANVAS_WIDTH; x += 1) {
      const a = hatData[(y * CANVAS_WIDTH + x) * 4 + 3];
      if (a > OUTER_BRIM_ALPHA_THRESHOLD) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (yTopByCol[x] === -1) yTopByCol[x] = y;
        yBotByCol[x] = y;
      }
    }
  }

  // Track the bottom of the upper crown/visor run per column without bridging across large
  // open face windows (> MAX_CROWN_POCKET_GAP_PX) down to cheek straps or hanging ears.
  const pocketScanMaxY = Math.min(CANVAS_HEIGHT - 1, HAT_TUCK.pocketMaxY);
  for (let x = minX; x <= maxX; x += 1) {
    const yt = yTopByCol[x];
    if (yt === -1) continue;
    let crownBot = yt;
    let gap = 0;
    for (let y = yt + 1; y <= pocketScanMaxY; y += 1) {
      if (hatData[(y * CANVAS_WIDTH + x) * 4 + 3] > OUTER_BRIM_ALPHA_THRESHOLD) {
        crownBot = y;
        gap = 0;
      } else {
        gap += 1;
        if (gap > MAX_CROWN_POCKET_GAP_PX) break;
      }
    }
    yCrownBotByCol[x] = crownBot;
  }

  let leftBrimBotY = -1;
  let rightBrimBotY = -1;
  if (maxX >= minX) {
    const leftEnd = Math.min(maxX, minX + OUTER_BRIM_EDGE_SPAN_PX);
    for (let x = minX; x <= leftEnd; x += 1) {
      if (yBotByCol[x] > leftBrimBotY) leftBrimBotY = yBotByCol[x];
    }
    const rightStart = Math.max(minX, maxX - OUTER_BRIM_EDGE_SPAN_PX);
    for (let x = rightStart; x <= maxX; x += 1) {
      if (yBotByCol[x] > rightBrimBotY) rightBrimBotY = yBotByCol[x];
    }
  }

  return { yTopByCol, yBotByCol, yCrownBotByCol, minX, maxX, leftBrimBotY, rightBrimBotY };
}

function tuckHairUnderClosedHat(
  hairImg: HTMLImageElement,
  bounds: HatColumnBounds,
): HTMLCanvasElement {
  const { canvas, ctx } = createCanvas2D(CANVAS_WIDTH, CANVAS_HEIGHT);
  ctx.drawImage(hairImg, 0, 0);
  const imageData = ctx.getImageData(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  const { data } = imageData;
  const { yTopByCol, yCrownBotByCol } = bounds;
  const { pocketMaxY, islandMaxY, rimPadPx, maxIslandPx } = HAT_TUCK;

  compressOuterBrimHair(data, CANVAS_WIDTH, CANVAS_HEIGHT, bounds);

  for (let x = 0; x < CANVAS_WIDTH; x += 1) {
    const yt = yTopByCol[x];
    const yc = yCrownBotByCol[x];
    if (yt !== -1) {
      const topLimit = Math.min(yt + rimPadPx, CANVAS_HEIGHT);
      const pocketLimit = Math.min(pocketMaxY, yc, CANVAS_HEIGHT);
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

function extractMaskedLayer(
  sourceImg: CanvasImageSource,
  maskImg: CanvasImageSource,
  maxX?: number,
): HTMLCanvasElement {
  const { canvas, ctx } = createCanvas2D(CANVAS_WIDTH, CANVAS_HEIGHT);
  const w = maxX === undefined ? CANVAS_WIDTH : Math.max(0, Math.min(CANVAS_WIDTH, Math.round(maxX)));
  if (w <= 0) return canvas;
  ctx.drawImage(sourceImg, 0, 0, w, CANVAS_HEIGHT, 0, 0, w, CANVAS_HEIGHT);
  ctx.globalCompositeOperation = 'destination-in';
  ctx.drawImage(maskImg, 0, 0, w, CANVAS_HEIGHT, 0, 0, w, CANVAS_HEIGHT);
  ctx.globalCompositeOperation = 'source-over';
  return canvas;
}

function eraseMaskedLayer(
  sourceImg: CanvasImageSource,
  maskImg: CanvasImageSource,
): HTMLCanvasElement {
  const { canvas, ctx } = createCanvas2D(CANVAS_WIDTH, CANVAS_HEIGHT);
  ctx.drawImage(sourceImg, 0, 0);
  ctx.globalCompositeOperation = 'destination-out';
  ctx.drawImage(maskImg, 0, 0);
  ctx.globalCompositeOperation = 'source-over';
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
  const outfitBackKey = `${safe.bodyType}_back` as const;
  const outfitBackPath = outfitDef[outfitBackKey];
  const hideBaseArms = Boolean(outfitDef.hideBaseArms);
  const armMaskPath = outfitBackPath || hideBaseArms
    ? manorOwnerCatalog.armMasks?.[safe.bodyType]
    : undefined;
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
    armMaskImg,
    outfitBackImg,
    outfitImg,
    shoesImg,
    eyesImg,
    hairFrontImg,
    headwearFrontImg,
  ] = await Promise.all([
    headwearBackPath ? loadLayerImage(headwearBackPath) : Promise.resolve(null),
    hairBackPath ? loadLayerImage(hairBackPath) : Promise.resolve(null),
    loadLayerImage(bodyPath),
    armMaskPath ? loadLayerImage(armMaskPath) : Promise.resolve(null),
    outfitBackPath ? loadLayerImage(outfitBackPath) : Promise.resolve(null),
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
  const bodyLayer: CanvasImageSource =
    hideBaseArms && armMaskImg ? eraseMaskedLayer(bodyImg, armMaskImg) : bodyImg;

  const { canvas, ctx } = createCanvas2D(CANVAS_WIDTH, CANVAS_HEIGHT);

  if (headwearBackImg) ctx.drawImage(headwearBackImg, 0, 0);
  if (hairBackLayer) ctx.drawImage(hairBackLayer, 0, 0);
  ctx.drawImage(bodyLayer, 0, 0);
  if (!shoesDef.overOutfit) ctx.drawImage(shoesImg, 0, 0);
  if (outfitBackImg) {
    ctx.drawImage(outfitBackImg, 0, 0);
    if (!hideBaseArms && armMaskImg) {
      ctx.drawImage(
        extractMaskedLayer(bodyImg, armMaskImg, manorOwnerCatalog.armMasks?.frontMaxX),
        0,
        0,
      );
    }
  }
  ctx.drawImage(outfitImg, 0, 0);
  if (shoesDef.overOutfit) ctx.drawImage(shoesImg, 0, 0);
  ctx.drawImage(eyesImg, 0, 0);
  ctx.drawImage(hairFrontLayer, 0, 0);
  if (headwearFrontImg) ctx.drawImage(headwearFrontImg, 0, 0);

  return canvas;
}

function wrapCanvasTexture(
  canvas: HTMLCanvasElement,
  smooth = false,
): { texture: Texture; destroy: () => void } {
  const source = new CanvasSource({
    resource: canvas,
    width: canvas.width,
    height: canvas.height,
    resolution: 1,
    transparent: true,
    alphaMode: 'premultiply-alpha-on-upload',
    scaleMode: smooth ? 'linear' : 'nearest',
    autoGenerateMipmaps: smooth,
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

export async function createManorOwnerBodyThumbTexture(
  bodyType: ManorBodyType,
  skin: ManorSkinId,
  _targetW: number,
  _targetH: number,
): Promise<{ texture: Texture; destroy: () => void }> {
  const skinDef = skinById.get(skin) ?? manorOwnerCatalog.skins[0];
  const safeBody: ManorBodyType = bodyType === 'body_b' ? 'body_b' : 'body_a';
  const bodyImg = await loadLayerImage(skinDef[safeBody]);
  const srcW = bodyImg.naturalWidth || CANVAS_WIDTH;
  const srcH = bodyImg.naturalHeight || CANVAS_HEIGHT;
  const { canvas: srcCanvas, ctx } = createCanvas2D(srcW, srcH);
  ctx.drawImage(bodyImg, 0, 0, srcW, srcH);
  return wrapCanvasTexture(srcCanvas);
}

export async function createManorOwnerFullTexture(
  appearance: ManorOwnerAppearance,
  expression: ManorExpressionId = 'smile',
  _targetW?: number,
  _targetH?: number,
): Promise<{ texture: Texture; destroy: () => void }> {
  const fullCanvas = await renderManorOwner2D(appearance, expression);
  return wrapCanvasTexture(fullCanvas);
}

export interface ManorOwnerAvatarOptions {
  smooth?: boolean;
}

export async function createManorOwnerAvatarTexture(
  appearance: ManorOwnerAppearance,
  expression: ManorExpressionId = 'smile',
  size = 128,
  options?: ManorOwnerAvatarOptions,
): Promise<{ texture: Texture; destroy: () => void }> {
  const fullCanvas = await renderManorOwner2D(appearance, expression);
  const cropStage = createCanvas2D(AVATAR_CROP.width, AVATAR_CROP.height);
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
  if (options?.smooth) {
    const targetSize = Math.max(1, Math.round(Number.isFinite(size) && size > 0 ? size : 128));
    const smoothAvatar = downsampleCanvasSmooth(cropStage.canvas, targetSize, targetSize);
    return wrapCanvasTexture(smoothAvatar, true);
  }
  return wrapCanvasTexture(cropStage.canvas);
}
