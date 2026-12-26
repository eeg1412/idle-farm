import {
  CanvasTextMetrics,
  Container,
  FillGradient,
  Graphics,
  Rectangle,
  Sprite,
  Texture,
  TextStyle,
  type FederatedPointerEvent,
} from '../gl-ui/index.ts';
import {
  manorOwnerCatalog,
  randomManorAppearance,
  sanitizeManorAppearance,
  type ManorBodyType,
  type ManorExpressionId,
  type ManorOwnerAppearance,
  type ManorProfileInput,
  type ManorSkinId,
} from '../game/manor-profile.ts';
import { purchasedTechLevels, techTotalLevels } from '../game/advancement.ts';
import { objectives } from '../game/objectives.ts';
import { catalog } from '../game/world.ts';
import type { ManorOwnerStage } from '../harbor/manor-owner-preview.ts';
import { localeTypography, t } from '../i18n/index.ts';
import { productionSummary } from './management-records.ts';
import {
  createManorOwnerBodyThumbTexture,
  createManorOwnerFullTexture,
  manorAppearanceKey,
} from './manor-owner-2d.ts';
import { compact } from './numbers.ts';
import { mountSceneRain, sceneVariantPath } from './scene-weather.ts';

export type ManorProfileCategory = 'body' | 'skin' | 'eyes' | 'hair' | 'outfit' | 'shoes' | 'headwear';
export type ManorProfileModalMode = 'detail' | 'edit';

export type ManorProfileOpenOptions = {
  world: any;
  firstTime: boolean;
  initialMode?: ManorProfileModalMode;
  getWorld?: () => any;
  getStageFactory: () => (() => ManorOwnerStage) | undefined;
  onSubmit: (payload: ManorProfileInput) => Promise<boolean>;
  onClose?: () => void;
  onEditName: (
    field: 'owner' | 'estate',
    currentDisplayName: string,
    onDone: (nextName: string) => void,
  ) => void;
};

export type ManorProfileModalDeps = {
  stage: Container;
  panel: (parent: any, x: number, y: number, w: number, h: number, fill: any, outline?: any, radius?: number) => any;
  textNode: (parent: any, value: string, x: number, y: number, w: number, options?: any) => any;
  getAssetTexture: (relPath: string) => Texture | undefined;
  loadAssetTexture: (relPath: string) => Promise<Texture | undefined>;
  getSceneVariant: () => string;
  getRainAmount: () => number;
  palette: Record<string, any>;
  markDirty: () => void;
  canInteract: () => boolean;
  onOpen: (firstTime: boolean) => void;
  onClosed: (firstTime: boolean) => void;
};

const CATEGORIES: readonly ManorProfileCategory[] = [
  'body', 'skin', 'eyes', 'hair', 'outfit', 'shoes', 'headwear',
];

const EXPRESSIONS: readonly ManorExpressionId[] = ['smile', 'happy', 'unhappy', 'angry'];

const COLORS = {
  shade: 0x1c140c,
  cardFill: 0xfbf5e8,
  cardBorder: 0x8f7350,
  headerFill: 0x4b8b54,
  headerLine: 0x3b7143,
  headerCloseFill: 0x397041,
  stageBorder: 0xa68964,
  pillBg: 0xf0e3ca,
  pillBorder: 0xb99d76,
  pillActiveGreen: 0x4b8b54,
  pillActiveGold: 0xf2b73b,
  pillActiveGoldBorder: 0xc2831a,
  btnFill: 0xf6ead6,
  btnBorder: 0xc6ac87,
  btnActiveFill: 0xf5be41,
  btnActiveBorder: 0xc5861b,
  nameFill: 0xfffcf5,
  nameBorder: 0xd0b892,
  tabFill: 0xefe2ca,
  tabBorder: 0xc9b08a,
  tabActiveFill: 0x4b8b54,
  tabActiveBorder: 0x397041,
  gridBg: 0xf3e7d2,
  gridBorder: 0xc9b08a,
  itemFill: 0xf8f0e2,
  itemBorder: 0xd5be9b,
  itemSelectedFill: 0xfff5d8,
  itemSelectedBorder: 0xe5a229,
  badgeGreen: 0x4b8b54,
  badgeRing: 0xfffdf8,
  confirmFill: 0xf2b73b,
  confirmBorder: 0xb87d1a,
  confirmDisabledFill: 0xd8cfc0,
  confirmDisabledBorder: 0xb4aa9a,
  scrollTrack: 0xdccab0,
  scrollThumb: 0x8f7350,
  inkDark: 0x2a1d0c,
  inkWarm: 0x4d3b26,
  inkMuted: 0x6f5b43,
  nameInnerBorder: 0xede0c8,
  runBadgeFill: 0xece2be,
  runBadgeBorder: 0xd8ca9a,
  runBadgeInk: 0x5f4b23,
  assetPillFill: 0xf9e8c2,
  assetPillBorder: 0xdec08a,
  assetPillInk: 0x3b2612,
  progressTrackFill: 0xe2d4bc,
  progressTrackBorder: 0xd1bfa1,
  progressGreenFill: 0x5ba053,
  progressGoldFill: 0xe5a632,
};

const STAGE_BG_GRADIENTS: Record<string, readonly [string, string, string]> = {
  day: ['#cde8fa', '#eaf4fb', '#f7f1e3'],
  dawn: ['#f5cfc2', '#fae2d2', '#f7edd9'],
  sunset: ['#e9a882', '#f3c7a2', '#f5e2c6'],
  night: ['#1f2d56', '#304170', '#48506c'],
  'rain-day': ['#9bb4c8', '#bcccd9', '#d9d8d0'],
  'rain-night': ['#24314c', '#33425e', '#464f60'],
};

const STAGE_3D_IDLE_INTERVAL_MS = 40;
const ERROR_TIP_MS = 1800;
const FOOT_2D_BOTTOM_FRAC = 0.971;
const FOOT_3D_BOTTOM_FRAC = 0.925;

function clamp(value: number, low: number, high: number): number {
  return Math.max(low, Math.min(high, value));
}

function parseHexColor(hex: string): number {
  const cleaned = hex.replace(/^#/, '');
  const parsed = Number.parseInt(cleaned, 16);
  return Number.isFinite(parsed) ? parsed : 0xfde2c9;
}

function fitSpriteIntoBox(
  sprite: Sprite,
  texture: Texture,
  boxX: number,
  boxY: number,
  boxW: number,
  boxH: number,
  alignBottom = false,
): void {
  const tw = Math.max(1, texture.width);
  const th = Math.max(1, texture.height);
  const factor = Math.min(boxW / tw, boxH / th);
  sprite.texture = texture;
  sprite.scale.set(factor);
  const drawW = tw * factor;
  const drawH = th * factor;
  sprite.position.set(
    boxX + (boxW - drawW) / 2,
    alignBottom ? boxY + boxH - drawH : boxY + (boxH - drawH) / 2,
  );
  sprite.visible = true;
}

export function createManorProfileModal({
  stage,
  panel: _panel,
  textNode,
  getAssetTexture,
  loadAssetTexture,
  getSceneVariant,
  getRainAmount,
  palette,
  markDirty,
  canInteract,
  onOpen,
  onClosed,
}: ManorProfileModalDeps) {
  const layer = stage.addChild(new Container({ label: 'manor-profile-modal' }));
  layer.visible = false;
  layer.eventMode = 'static';

  let layout: any;
  let openOpts: ManorProfileOpenOptions | undefined;
  let currentWorld: any;
  let mode: ManorProfileModalMode = 'detail';
  let active = false;
  let firstTime = false;
  let submitting = false;
  let disposed = false;
  let lastDetailSnapshotKey: string | undefined;
  let pendingDetailRedraw = false;

  let draftOwnerName: string | undefined;
  let draftEstateName: string | undefined;
  let draftAppearance: ManorOwnerAppearance = sanitizeManorAppearance(undefined);
  let expression: ManorExpressionId = 'smile';
  let activeCategory: ManorProfileCategory = 'body';

  // 2D composited full-body preview cache (key includes target pixel bucket for smooth anti-aliased scaling)
  let full2DCache: { key: string; texture: Texture; destroy: () => void } | undefined;
  let loading2DKey: string | undefined;
  let full2DRequestId = 0;
  let mounted2DSprite: { sprite: Sprite; box: Rectangle } | undefined;

  // Smooth downsampled body-type thumbnail cache (cleared on close/dispose)
  const bodyThumbCache = new Map<string, { texture: Texture; destroy: () => void }>();
  const bodyThumbLoading = new Set<string>();
  const bodyThumbWaiters = new Map<string, Array<{ sprite: Sprite; x: number; y: number; w: number; h: number }>>();
  let bodyThumbEpoch = 0;

  // 2D interactive zoom & pan state (wheel / pinch zoom + drag pan, clipped to preview stage)
  const ZOOM_2D_MIN = 0.7;
  const ZOOM_2D_MAX = 3.0;
  let zoom2D = 1;
  let pan2DX = 0;
  let pan2DY = 0;
  let stageRect: Rectangle | undefined;
  const stage2DPointers = new Map<number, { x: number; y: number }>();
  let stage2DLastTapAt = 0;
  let stage2DLastTapPos: { x: number; y: number } | undefined;
  let stage2DPointerDownPos: { pointerId: number; x: number; y: number; moved: boolean } | null = null;
  let zoom2DRefreshTimer: ReturnType<typeof setTimeout> | undefined;

  // 3D turntable stage cache
  let stage3D: ManorOwnerStage | undefined;
  let stage3DAppearanceKey: string | undefined;
  let stage3DSize: { w: number; h: number } | undefined;
  let stage3DLastRenderAt = 0;
  let stage3DHasRendered = false;
  let rotating3D: { pointerId: number; lastX: number } | null = null;
  let stage3DVisibleInDraw = false;

  // Scrollable thumbnail grid state
  let cardContainer: Container | undefined;
  let stageGradient: FillGradient | undefined;
  let stageBgMount: { sprite: Sprite; sx: number; sy: number; sw: number; sh: number; anchorX?: number } | undefined;
  let stageBgVariant: string | undefined;
  let stageBgRequestId = 0;
  let stageRainUpdate: ((now: number, amount: number) => boolean) | undefined;
  let gridScroll = 0;
  let gridMaxScroll = 0;
  let gridRect: Rectangle | undefined;
  let gridBody: Container | undefined;
  let gridThumb: Graphics | undefined;
  let gridThumbTrack: { y: number; range: number } | undefined;
  let gridDrag: { pointerId: number; startY: number; startScroll: number; moved: boolean } | null = null;
  let gridBlockTap = false;

  // Portrait edit horizontal category tabs scroll state
  let tabScrollX = 0;
  let tabMaxScrollX = 0;
  let tabRect: Rectangle | undefined;
  let tabBody: Container | undefined;
  let tabDrag: { pointerId: number; startX: number; startScroll: number; moved: boolean } | null = null;
  let tabBlockTap = false;
  let ensureActiveTabVisible = false;

  // Portrait edit horizontal item card strip scroll state
  let stripScrollX = 0;
  let stripMaxScrollX = 0;
  let stripRect: Rectangle | undefined;
  let stripBody: Container | undefined;
  let stripDrag: { pointerId: number; startX: number; startScroll: number; moved: boolean } | null = null;
  let stripBlockTap = false;
  let ensureSelectedStripVisible = false;

  // Inline error tip (save failed)
  let errorTip: { message: string; started: number } | undefined;
  let errorTipNode: any;
  let errorTipAnchorY = 0;

  function clear2DCache() {
    full2DRequestId += 1;
    full2DCache?.destroy();
    full2DCache = undefined;
    loading2DKey = undefined;
    mounted2DSprite = undefined;
  }

  function clearBodyThumbCache() {
    bodyThumbEpoch += 1;
    for (const entry of bodyThumbCache.values()) {
      entry.destroy();
    }
    bodyThumbCache.clear();
    bodyThumbLoading.clear();
    bodyThumbWaiters.clear();
  }

  function disposeStage3D() {
    stage3D?.dispose();
    stage3D = undefined;
    stage3DAppearanceKey = undefined;
    stage3DSize = undefined;
    stage3DLastRenderAt = 0;
    stage3DHasRendered = false;
    rotating3D = null;
  }

  function clearLayer() {
    cardContainer = undefined;
    stageGradient?.destroy();
    stageGradient = undefined;
    stageBgMount = undefined;
    stageBgVariant = undefined;
    stageBgRequestId += 1;
    stageRainUpdate = undefined;
    mounted2DSprite = undefined;
    stageRect = undefined;
    stage2DPointers.clear();
    stage2DPointerDownPos = null;
    gridRect = undefined;
    gridBody = undefined;
    gridThumb = undefined;
    gridThumbTrack = undefined;
    tabRect = undefined;
    tabBody = undefined;
    tabMaxScrollX = 0;
    stripRect = undefined;
    stripBody = undefined;
    stripMaxScrollX = 0;
    errorTipNode = undefined;
    stage3DVisibleInDraw = false;
    for (const child of layer.removeChildren()) {
      child.destroy({ children: true });
    }
  }

  function reset2DView() {
    zoom2D = 1;
    pan2DX = 0;
    pan2DY = 0;
    stage2DPointers.clear();
    stage2DPointerDownPos = null;
    if (zoom2DRefreshTimer !== undefined) {
      clearTimeout(zoom2DRefreshTimer);
      zoom2DRefreshTimer = undefined;
    }
  }

  function clampPan2D() {
    if (!mounted2DSprite || !stageRect) return;
    const { box } = mounted2DSprite;
    const baseAspect = manorOwnerCatalog.canvas.width / manorOwnerCatalog.canvas.height;
    const baseScale = Math.min(box.width / manorOwnerCatalog.canvas.width, box.height / manorOwnerCatalog.canvas.height);
    const drawW = manorOwnerCatalog.canvas.width * baseScale * zoom2D;
    const drawH = (drawW / baseAspect);
    // Allow generous drag exploration while always keeping at least part of the character inside the stage
    const maxPanX = Math.max(stageRect.width * 0.35, (drawW - stageRect.width) * 0.5 + stageRect.width * 0.28);
    const maxPanY = Math.max(stageRect.height * 0.35, (drawH - stageRect.height) * 0.5 + stageRect.height * 0.28);
    pan2DX = clamp(pan2DX, -maxPanX, maxPanX);
    pan2DY = clamp(pan2DY, -maxPanY, maxPanY);
  }

  function apply2DTransform(tex?: Texture) {
    if (!mounted2DSprite || mounted2DSprite.sprite.destroyed) return;
    const { sprite, box } = mounted2DSprite;
    const texture = tex ?? sprite.texture;
    if (!texture || texture === Texture.EMPTY || texture.destroyed) return;
    const tw = Math.max(1, texture.width);
    const th = Math.max(1, texture.height);
    const baseScale = Math.min(box.width / tw, box.height / th);
    const baseW = tw * baseScale;
    const baseH = th * baseScale;
    const baseCx = box.x + box.width * 0.5;
    const baseCy = box.y + box.height - baseH * 0.5;
    clampPan2D();
    const scale = baseScale * zoom2D;
    const drawW = tw * scale;
    const drawH = th * scale;
    sprite.texture = texture;
    sprite.scale.set(scale);
    sprite.position.set(
      baseCx + pan2DX - drawW * 0.5,
      baseCy + pan2DY - drawH * 0.5,
    );
    sprite.visible = true;
  }

  function schedule2DQualityRefresh() {
    if (zoom2DRefreshTimer !== undefined) clearTimeout(zoom2DRefreshTimer);
    zoom2DRefreshTimer = setTimeout(() => {
      zoom2DRefreshTimer = undefined;
      if (!active || disposed || !mounted2DSprite) return;
      request2DTexture(mounted2DSprite.box.width, mounted2DSprite.box.height);
    }, 120);
  }

  function zoom2DAt(nextZoomRaw: number, anchorX: number, anchorY: number) {
    if (!mounted2DSprite) return;
    const nextZoom = clamp(nextZoomRaw, ZOOM_2D_MIN, ZOOM_2D_MAX);
    if (Math.abs(nextZoom - zoom2D) < 0.001) return;
    const { box } = mounted2DSprite;
    const baseScale = Math.min(box.width / manorOwnerCatalog.canvas.width, box.height / manorOwnerCatalog.canvas.height);
    const baseH = manorOwnerCatalog.canvas.height * baseScale;
    const baseCx = box.x + box.width * 0.5;
    const baseCy = box.y + box.height - baseH * 0.5;
    const ratio = nextZoom / zoom2D;
    // Keep the point under (anchorX, anchorY) stationary while zooming
    const curCx = baseCx + pan2DX;
    const curCy = baseCy + pan2DY;
    const nextCx = anchorX + (curCx - anchorX) * ratio;
    const nextCy = anchorY + (curCy - anchorY) * ratio;
    zoom2D = nextZoom;
    pan2DX = nextCx - baseCx;
    pan2DY = nextCy - baseCy;
    apply2DTransform();
    markDirty();
    schedule2DQualityRefresh();
  }

  function preview2DTargetSize(boxW: number, boxH: number): { keySuffix: string; targetW: number; targetH: number } {
    const dpr = typeof window !== 'undefined' ? Math.min(2, Math.max(1, window.devicePixelRatio || 1)) : 1;
    // Scale target resolution with zoom2D (clamped to native 470x1020) so zoomed-in details stay crisp
    const effectiveScale = dpr * Math.max(1, zoom2D);
    const targetW = Math.min(manorOwnerCatalog.canvas.width, Math.max(64, Math.ceil((boxW * effectiveScale) / 32) * 32));
    const targetH = Math.min(manorOwnerCatalog.canvas.height, Math.max(128, Math.ceil((boxH * effectiveScale) / 32) * 32));
    return { keySuffix: `@${targetW}x${targetH}`, targetW, targetH };
  }

  function request2DTexture(boxW = 240, boxH = 520) {
    const { keySuffix, targetW, targetH } = preview2DTargetSize(boxW, boxH);
    const key = manorAppearanceKey(draftAppearance, expression) + keySuffix;
    if (full2DCache?.key === key) {
      if (mounted2DSprite && !mounted2DSprite.sprite.destroyed) {
        apply2DTransform(full2DCache.texture);
        markDirty();
      }
      return;
    }
    if (loading2DKey === key) return;
    loading2DKey = key;
    const reqId = ++full2DRequestId;
    const appearanceCopy: ManorOwnerAppearance = { ...draftAppearance };
    const exprCopy = expression;
    void createManorOwnerFullTexture(appearanceCopy, exprCopy, targetW, targetH).then((created) => {
      if (!active || disposed || reqId !== full2DRequestId) {
        created.destroy();
        return;
      }
      full2DCache?.destroy();
      full2DCache = { key, ...created };
      loading2DKey = undefined;
      if (mounted2DSprite && !mounted2DSprite.sprite.destroyed) {
        apply2DTransform(created.texture);
      }
      markDirty();
    }).catch(() => {
      if (loading2DKey === key) loading2DKey = undefined;
    });
  }

  function ensureStage3D(): ManorOwnerStage | undefined {
    if (stage3D) return stage3D;
    const factory = openOpts?.getStageFactory();
    if (!factory) return undefined;
    try {
      stage3D = factory();
      stage3DAppearanceKey = undefined;
      stage3DSize = undefined;
      stage3DHasRendered = false;
      return stage3D;
    } catch {
      return undefined;
    }
  }

  function syncStage3D(boxW: number, boxH: number): ManorOwnerStage | undefined {
    const s = ensureStage3D();
    if (!s) return undefined;
    const dpr = typeof window !== 'undefined' ? Math.min(2, Math.max(1, window.devicePixelRatio || 1)) : 1;
    const supersample = Math.max(dpr, 96 / Math.max(1, Math.min(boxW, boxH)));
    let targetW = Math.max(1, Math.round(boxW * supersample));
    let targetH = Math.max(1, Math.round(boxH * supersample));
    const maxDim = 512;
    if (targetW > maxDim || targetH > maxDim) {
      const k = maxDim / Math.max(targetW, targetH);
      targetW = Math.max(64, Math.round(targetW * k));
      targetH = Math.max(64, Math.round(targetH * k));
    }
    if (!stage3DSize || stage3DSize.w !== targetW || stage3DSize.h !== targetH) {
      s.setSize(targetW, targetH);
      stage3DSize = { w: targetW, h: targetH };
      stage3DHasRendered = false;
    }
    const key = manorAppearanceKey(draftAppearance, expression);
    if (stage3DAppearanceKey !== key) {
      s.setAppearance({ ...draftAppearance }, expression);
      stage3DAppearanceKey = key;
      stage3DHasRendered = false;
    }
    if (!stage3DHasRendered) {
      if (s.renderNow()) {
        stage3DHasRendered = true;
        stage3DLastRenderAt = performance.now();
        markDirty();
      }
    }
    return s;
  }

  function applyGridScroll(nextScroll: number) {
    gridScroll = clamp(nextScroll, 0, gridMaxScroll);
    if (gridBody && !gridBody.destroyed && gridRect) {
      gridBody.y = gridRect.y - gridScroll;
    }
    if (gridThumb && !gridThumb.destroyed && gridThumbTrack && gridMaxScroll > 0) {
      gridThumb.y = gridThumbTrack.y + gridThumbTrack.range * (gridScroll / gridMaxScroll);
    }
    markDirty();
  }

  function applyTabScroll(nextScroll: number) {
    tabScrollX = clamp(nextScroll, 0, tabMaxScrollX);
    if (tabBody && !tabBody.destroyed) {
      tabBody.x = -tabScrollX;
    }
    markDirty();
  }

  function applyStripScroll(nextScroll: number) {
    stripScrollX = clamp(nextScroll, 0, stripMaxScrollX);
    if (stripBody && !stripBody.destroyed) {
      stripBody.x = -stripScrollX;
    }
    markDirty();
  }

  function mountAssetSprite(
    parent: Container,
    relPath: string,
    x: number,
    y: number,
    w: number,
    h: number,
  ) {
    const sprite = parent.addChild(new Sprite({ texture: Texture.EMPTY, roundPixels: false }));
    sprite.eventMode = 'none';
    sprite.visible = false;
    const cached = getAssetTexture(relPath);
    if (cached && !cached.destroyed) {
      fitSpriteIntoBox(sprite, cached, x, y, w, h, false);
      return;
    }
    void loadAssetTexture(relPath).then((tex) => {
      if (!tex || tex.destroyed || sprite.destroyed || !active || disposed) return;
      fitSpriteIntoBox(sprite, tex, x, y, w, h, false);
      markDirty();
    });
  }

  function mountBodyThumbSprite(
    parent: Container,
    bodyType: ManorBodyType,
    skin: ManorSkinId,
    x: number,
    y: number,
    w: number,
    h: number,
  ) {
    const sprite = parent.addChild(new Sprite({ texture: Texture.EMPTY, roundPixels: false }));
    sprite.eventMode = 'none';
    sprite.visible = false;
    const dpr = typeof window !== 'undefined' ? Math.min(2, Math.max(1, window.devicePixelRatio || 1)) : 1;
    const targetW = Math.min(manorOwnerCatalog.canvas.width, Math.max(32, Math.ceil((w * dpr) / 16) * 16));
    const targetH = Math.min(manorOwnerCatalog.canvas.height, Math.max(64, Math.ceil((h * dpr) / 16) * 16));
    const key = `${bodyType}|${skin}@${targetW}x${targetH}`;
    const cached = bodyThumbCache.get(key);
    if (cached && !cached.texture.destroyed) {
      fitSpriteIntoBox(sprite, cached.texture, x, y, w, h, false);
      return;
    }
    let waiters = bodyThumbWaiters.get(key);
    if (!waiters) {
      waiters = [];
      bodyThumbWaiters.set(key, waiters);
    }
    waiters.push({ sprite, x, y, w, h });
    if (bodyThumbLoading.has(key)) return;
    bodyThumbLoading.add(key);
    const epoch = bodyThumbEpoch;
    void createManorOwnerBodyThumbTexture(bodyType, skin, targetW, targetH).then((created) => {
      if (epoch !== bodyThumbEpoch || !active || disposed) {
        created.destroy();
        return;
      }
      bodyThumbLoading.delete(key);
      const prev = bodyThumbCache.get(key);
      prev?.destroy();
      bodyThumbCache.set(key, created);
      const pending = bodyThumbWaiters.get(key);
      bodyThumbWaiters.delete(key);
      let mounted = false;
      if (pending) {
        for (const item of pending) {
          if (!item.sprite.destroyed) {
            fitSpriteIntoBox(item.sprite, created.texture, item.x, item.y, item.w, item.h, false);
            mounted = true;
          }
        }
      }
      if (mounted) markDirty();
    }).catch(() => {
      if (epoch === bodyThumbEpoch) {
        bodyThumbLoading.delete(key);
        bodyThumbWaiters.delete(key);
      }
    });
  }

  function drawCheckBadge(parent: Container, cx: number, cy: number) {
    const badge = new Graphics();
    badge.eventMode = 'none';
    badge.circle(cx, cy, 8.5).fill(COLORS.badgeGreen).stroke({ color: COLORS.badgeRing, width: 1.6 });
    badge.moveTo(cx - 4, cy + 0.3).lineTo(cx - 1.1, cy + 3.2).lineTo(cx + 4.2, cy - 3.0)
      .stroke({ color: 0xffffff, width: 2.1, cap: 'round', join: 'round' });
    parent.addChild(badge);
  }

  function drawCloseIcon(parent: Container, cx: number, cy: number, size: number) {
    const g = new Graphics();
    g.eventMode = 'none';
    const r = size * 0.5;
    g.circle(cx, cy, r).fill(COLORS.headerCloseFill);
    const arm = size * 0.22;
    g.moveTo(cx - arm, cy - arm).lineTo(cx + arm, cy + arm)
      .moveTo(cx + arm, cy - arm).lineTo(cx - arm, cy + arm)
      .stroke({ color: 0xffffff, width: 2.2, cap: 'round' });
    parent.addChild(g);
  }

  function drawInteractiveButton(
    parent: Container,
    x: number,
    y: number,
    w: number,
    h: number,
    opts: {
      fill: number;
      border?: number;
      borderWidth?: number;
      radius?: number;
      label?: string;
      text?: string;
      textColor?: number;
      textSize?: number;
      textWeight?: string;
      textPadX?: number;
      icon?: string;
      iconSize?: number;
      iconGap?: number;
      disabled?: boolean;
      onTap: () => void;
    },
  ) {
    const g = new Graphics();
    const radius = opts.radius ?? 9;
    g.roundRect(x, y, w, h, Math.min(radius, w / 2, h / 2)).fill(opts.fill);
    if (opts.border != null) {
      g.stroke({ color: opts.border, width: opts.borderWidth ?? 1.4 });
    }
    if (opts.label) g.label = opts.label;
    g.eventMode = 'static';
    g.hitArea = new Rectangle(x, y, w, h);
    if (!opts.disabled) {
      g.cursor = 'pointer';
      g.on('pointerdown', (e) => e.stopPropagation());
      g.on('pointertap', (e) => {
        e.stopPropagation();
        if (!active || submitting || !canInteract()) return;
        opts.onTap();
      });
    }
    parent.addChild(g);

    const textColor = opts.textColor ?? COLORS.inkDark;
    const textSize = opts.textSize ?? 13;
    const textWeight = opts.textWeight ?? '750';
    if (opts.icon && opts.text) {
      const iconSize = opts.iconSize ?? Math.min(16, h - 8);
      const pad = 6;
      const gap = opts.iconGap ?? 3;
      const maxTextW = Math.max(12, w - pad * 2 - iconSize - gap);
      const label = textNode(parent, opts.text, 0, 0, maxTextW, {
        size: textSize, color: textColor, weight: textWeight, wrap: false, align: 'left',
      });
      const totalW = iconSize + gap + label.width;
      const startX = x + Math.max(pad, (w - totalW) / 2);
      mountAssetSprite(parent, 'ui-icons/' + opts.icon + '.webp', startX, y + (h - iconSize) / 2, iconSize, iconSize);
      label.position.set(startX + iconSize + gap, y + (h - label.height) / 2);
    } else if (opts.text) {
      const padX = opts.textPadX ?? 4;
      const label = textNode(parent, opts.text, x + padX, y, Math.max(8, w - padX * 2), {
        size: textSize, color: textColor, weight: textWeight, wrap: false, align: 'center',
      });
      label.y = y + (h - label.height) / 2;
    }
    return g;
  }

  function applyStageBgTexture(
    mount: { sprite: Sprite; sx: number; sy: number; sw: number; sh: number; anchorX?: number },
    tex: Texture,
  ) {
    if (!tex || tex.destroyed || mount.sprite.destroyed) return;
    const iw = Math.max(1, tex.width);
    const ih = Math.max(1, tex.height);
    const coverScale = Math.max(mount.sw / iw, mount.sh / ih);
    const dw = iw * coverScale;
    const dh = ih * coverScale;
    // Anchor slightly toward bottom so the sunlit cobblestone terrace stays beneath the character's feet
    mount.sprite.texture = tex;
    mount.sprite.scale.set(coverScale);
    mount.sprite.position.set(
      mount.sx + (mount.sw - dw) * (mount.anchorX ?? 0.5),
      mount.sy + (mount.sh - dh) * 0.82,
    );
    mount.sprite.visible = true;
  }

  function syncStageBackground(variant: string) {
    if (!stageBgMount || stageBgMount.sprite.destroyed) return;
    if (stageBgVariant === variant) return;
    stageBgVariant = variant;
    const reqId = ++stageBgRequestId;
    const mount = stageBgMount;
    const relPath = sceneVariantPath('art/manor-owner-stage.webp', variant);
    const cached = getAssetTexture(relPath);
    if (cached && !cached.destroyed) {
      applyStageBgTexture(mount, cached);
      markDirty();
      return;
    }
    void loadAssetTexture(relPath).then((tex) => {
      if (!active || disposed || reqId !== stageBgRequestId) return;
      if (!tex || tex.destroyed || stageBgMount !== mount || mount.sprite.destroyed) return;
      applyStageBgTexture(mount, tex);
      markDirty();
    });
  }

  function drawPreviewStage(
    card: Container,
    sx: number,
    sy: number,
    sw: number,
    sh: number,
    landscape: boolean,
  ) {
    // Soft weather-matched gradient card as fallback while the painted terrace loads
    const currentVariant = getSceneVariant();
    const [topStop, midStop, botStop] = STAGE_BG_GRADIENTS[currentVariant] ?? STAGE_BG_GRADIENTS.day;
    stageGradient?.destroy();
    const gradient = new FillGradient({
      type: 'linear',
      start: { x: 0, y: 0 },
      end: { x: 0, y: 1 },
      textureSpace: 'local',
      colorStops: [
        { offset: 0, color: topStop },
        { offset: 0.65, color: midStop },
        { offset: 1, color: botStop },
      ],
    });
    stageGradient = gradient;
    const bg = new Graphics();
    bg.eventMode = 'none';
    bg.roundRect(sx, sy, sw, sh, 12).fill(gradient);
    card.addChild(bg);

    // Painted pixel-art pastoral terrace background + rain layer, cover-fitted & clipped to rounded stage
    const bgWrap = card.addChild(new Container({ label: 'manor-stage-bg-wrap' }));
    bgWrap.eventMode = 'none';
    const bgMask = new Graphics();
    bgMask.eventMode = 'none';
    bgMask.roundRect(sx + 1, sy + 1, Math.max(1, sw - 2), Math.max(1, sh - 2), 11).fill(0xffffff);
    card.addChild(bgMask);
    bgWrap.mask = bgMask;

    const stageBgSprite = bgWrap.addChild(new Sprite({ texture: Texture.EMPTY, roundPixels: false, label: 'manor-stage-bg' }));
    stageBgSprite.eventMode = 'none';
    stageBgSprite.visible = false;
    stageBgMount = { sprite: stageBgSprite, sx, sy, sw, sh };
    stageBgVariant = undefined;
    syncStageBackground(currentVariant);

    stageRainUpdate = mountSceneRain(bgWrap, { x: sx, y: sy, width: sw, height: sh });
    stageRainUpdate(performance.now(), getRainAmount());

    const stageFrame = new Graphics();
    stageFrame.eventMode = 'none';
    stageFrame.roundRect(sx, sy, sw, sh, 12).stroke({ color: COLORS.stageBorder, width: 1.8 });
    card.addChild(stageFrame);

    stageRect = new Rectangle(sx, sy, sw, sh);
    stage3DVisibleInDraw = true;

    const topPad = landscape ? 8 : 8;
    const bottomPad = landscape ? 8 : 7;
    const sidePad = 6;

    // 1. Primary 2D full-body portrait (no ground shadow; clipped inside stage mask so zoom/pan stays tidy)
    const main2DWidth = Math.max(80, Math.round(sw * (landscape ? 0.72 : 0.76)));
    const main2DX = sx + sidePad + Math.round((sw - sidePad * 2 - main2DWidth) * 0.22);
    const main2DY = sy + topPad;
    const main2DH = Math.max(48, sh - topPad - bottomPad);

    const preview2DWrap = card.addChild(new Container({ label: 'manor-preview-2d-wrap' }));
    preview2DWrap.eventMode = 'none';
    preview2DWrap.mask = bgMask;

    const sprite2D = preview2DWrap.addChild(new Sprite({ texture: Texture.EMPTY, roundPixels: false, label: 'manor-preview-2d' }));
    sprite2D.eventMode = 'none';
    sprite2D.visible = false;
    const box = new Rectangle(main2DX, main2DY, main2DWidth, main2DH - 2);
    mounted2DSprite = { sprite: sprite2D, box };

    const { keySuffix } = preview2DTargetSize(box.width, box.height);
    const key2D = manorAppearanceKey(draftAppearance, expression) + keySuffix;
    if (full2DCache?.key === key2D && !full2DCache.texture.destroyed) {
      apply2DTransform(full2DCache.texture);
    } else {
      if (full2DCache && !full2DCache.texture.destroyed) {
        apply2DTransform(full2DCache.texture);
      }
      request2DTexture(box.width, box.height);
    }

    // Interactive hit area over preview stage for 2D drag pan, pinch zoom & double-tap reset
    // Mounted beneath the mini 3D drag surface so dragging the 3D figure still rotates 3D exclusively.
    const stage2DHit = new Graphics();
    stage2DHit.label = 'manor-preview-2d-hit';
    stage2DHit.eventMode = 'static';
    stage2DHit.cursor = 'grab';
    stage2DHit.hitArea = new Rectangle(sx, sy, sw, sh);
    stage2DHit.on('pointerdown', (event: FederatedPointerEvent) => {
      event.stopPropagation();
      if (!active || submitting || !canInteract() || !cardContainer) return;
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      const p = layer.toLocal(event.global);
      const lx = p.x - cardContainer.x;
      const ly = p.y - cardContainer.y;
      stage2DPointers.set(event.pointerId, { x: lx, y: ly });
      if (stage2DPointers.size === 1) {
        stage2DPointerDownPos = { pointerId: event.pointerId, x: lx, y: ly, moved: false };
      } else {
        stage2DPointerDownPos = null;
      }
    });
    card.addChild(stage2DHit);

    // 2. Compact 3D LEGO minifigure anchored to the bottom-right of the 2D portrait (no toggle)
    const baseScale2D = Math.min(
      box.width / manorOwnerCatalog.canvas.width,
      box.height / manorOwnerCatalog.canvas.height,
    );
    const portraitW = manorOwnerCatalog.canvas.width * baseScale2D;
    const portraitH = manorOwnerCatalog.canvas.height * baseScale2D;
    const portraitCx = box.x + box.width * 0.5;
    const portraitBottom = box.y + box.height;

    const miniH = landscape
      ? clamp(Math.round(portraitH * 0.36), 72, 150)
      : clamp(Math.round(portraitH * 0.405), 66, 93);
    const miniW = Math.max(48, Math.round(miniH * 0.80));
    const desiredMiniX = Math.round(portraitCx + portraitW * 0.24);
    const miniX = clamp(desiredMiniX, sx + 6, sx + sw - miniW - 6);
    const foot2DY = portraitBottom - portraitH * (1 - FOOT_2D_BOTTOM_FRAC);
    const desiredMiniY = Math.round(foot2DY - miniH * FOOT_3D_BOTTOM_FRAC);
    const miniY = clamp(desiredMiniY, sy + 6, sy + sh - miniH - 2);

    const stageInst = syncStage3D(miniW, miniH);
    if (stageInst) {
      const sprite3D = card.addChild(new Sprite({ texture: stageInst.texture, roundPixels: false, label: 'manor-preview-3d' }));
      sprite3D.eventMode = 'none';
      sprite3D.position.set(miniX, miniY);
      sprite3D.scale.set(
        miniW / Math.max(1, stageInst.texture.width),
        miniH / Math.max(1, stageInst.texture.height),
      );

      // Direct drag-to-rotate 360° hit region over the bottom-right 3D figure (with 6px touch comfort pad clamped to stage)
      const hitPad = 6;
      const hitLeft = clamp(miniX - hitPad, sx, sx + sw);
      const hitTop = clamp(miniY - hitPad, sy, sy + sh);
      const hitRight = clamp(miniX + miniW + hitPad, sx, sx + sw);
      const hitBottom = clamp(miniY + miniH + hitPad, sy, sy + sh);
      const dragArea = new Graphics();
      dragArea.label = 'manor-preview-3d-drag';
      dragArea.eventMode = 'static';
      dragArea.cursor = 'ew-resize';
      dragArea.hitArea = new Rectangle(
        hitLeft,
        hitTop,
        Math.max(0, hitRight - hitLeft),
        Math.max(0, hitBottom - hitTop),
      );
      dragArea.on('pointerdown', (event: FederatedPointerEvent) => {
        event.stopPropagation();
        if (!active || submitting || !canInteract() || !event.isPrimary || event.button !== 0) return;
        const p = layer.toLocal(event.global);
        rotating3D = { pointerId: event.pointerId, lastX: p.x };
      });
      card.addChild(dragArea);
    }
  }

  function drawExpressionAndRandomRow(card: Container, x: number, y: number, w: number, h: number) {
    const gap = 4;
    const randomW = Math.min(92, Math.max(66, Math.round(w * 0.26)));
    const exprW = (w - randomW - gap * 4) / 4;
    const textSize = exprW < 50 ? 11 : 12;

    EXPRESSIONS.forEach((exprId, index) => {
      const bx = x + index * (exprW + gap);
      const selected = expression === exprId;
      drawInteractiveButton(card, bx, y, exprW, h, {
        fill: selected ? COLORS.btnActiveFill : COLORS.btnFill,
        border: selected ? COLORS.btnActiveBorder : COLORS.btnBorder,
        borderWidth: selected ? 1.8 : 1.2,
        radius: 8,
        label: 'manor-expr-' + exprId,
        text: t('manorProfile.expressions.' + exprId),
        textColor: selected ? COLORS.inkDark : COLORS.inkWarm,
        textSize,
        textWeight: selected ? '850' : '700',
        onTap: () => {
          if (expression === exprId) return;
          expression = exprId;
          stage3DAppearanceKey = undefined;
          draw();
        },
      });
    });

    const rx = x + w - randomW;
    drawInteractiveButton(card, rx, y, randomW, h, {
      fill: COLORS.btnFill,
      border: COLORS.pillBorder,
      borderWidth: 1.3,
      radius: 8,
      label: 'manor-random',
      icon: 'owner-random',
      iconSize: Math.min(20, h - 6),
      text: t('manorProfile.random'),
      textColor: COLORS.inkDark,
      textSize,
      textWeight: '750',
      onTap: () => {
        draftAppearance = randomManorAppearance();
        stage3DAppearanceKey = undefined;
        draw();
      },
    });
  }

  function drawNameEditorCard(
    card: Container,
    x: number,
    y: number,
    w: number,
    h: number,
    field: 'owner' | 'estate',
    inline: boolean,
    compact: boolean,
  ) {
    const labelStr = t(field === 'owner' ? 'manorProfile.ownerNameLabel' : 'manorProfile.estateNameLabel');
    const displayValue = field === 'owner'
      ? (draftOwnerName || t('manorProfile.defaultOwnerName'))
      : (draftEstateName || t('manorProfile.defaultEstateName'));

    const hit = new Graphics();
    hit.label = 'manor-edit-' + field;
    hit.roundRect(x, y, w, h, 9).fill(COLORS.nameFill).stroke({ color: COLORS.nameBorder, width: 1.4 });
    hit.eventMode = 'static';
    hit.hitArea = new Rectangle(x, y, w, h);
    hit.cursor = 'pointer';
    hit.on('pointerdown', (e) => e.stopPropagation());
    hit.on('pointertap', (e) => {
      e.stopPropagation();
      if (!active || submitting || !canInteract() || !openOpts) return;
      openOpts.onEditName(field, displayValue, (nextName) => {
        const defaultName = t(field === 'owner' ? 'manorProfile.defaultOwnerName' : 'manorProfile.defaultEstateName');
        if (field === 'owner') {
          draftOwnerName = nextName === defaultName && !draftOwnerName ? undefined : nextName;
        } else {
          draftEstateName = nextName === defaultName && !draftEstateName ? undefined : nextName;
        }
        draw();
      });
    });
    card.addChild(hit);

    const iconSize = compact ? 20 : 22;
    const iconX = x + w - iconSize - 7;
    const iconY = y + (h - iconSize) / 2;
    mountAssetSprite(card, 'ui-icons/owner-edit.webp', iconX, iconY, iconSize, iconSize);

    if (inline) {
      // Portrait single-row card: left label + subtle divider + value + right pencil icon
      const labelMaxW = Math.min(76, Math.round(w * 0.28));
      const lbl = textNode(card, labelStr, x + 9, y, labelMaxW, {
        size: 13, color: COLORS.inkMuted, weight: '750', wrap: false, align: 'left',
      });
      lbl.y = y + (h - lbl.height) / 2;
      const divX = x + 13 + lbl.width;
      const div = new Graphics();
      div.eventMode = 'none';
      div.rect(divX, y + 7, 1.2, h - 14).fill(0xdcc9ad);
      card.addChild(div);
      const valX = divX + 7;
      const valW = Math.max(24, iconX - valX - 6);
      const val = textNode(card, displayValue, valX, y, valW, {
        size: 14, color: COLORS.inkDark, weight: '800', wrap: false, align: 'left',
      });
      val.y = y + (h - val.height) / 2;
    } else {
      // Landscape two-line card: label on top, value below, pencil on right
      const textW = Math.max(24, iconX - (x + 9) - 5);
      const topLabel = textNode(card, labelStr, x + 9, y + (compact ? 3 : 5), textW, {
        size: compact ? 10.5 : 11.5, color: COLORS.inkMuted, weight: '750', wrap: false, align: 'left',
      });
      const valTop = topLabel.y + topLabel.height + (compact ? 1 : 2);
      const valNode = textNode(card, displayValue, x + 9, valTop, textW, {
        size: compact ? 13 : 15, color: COLORS.inkDark, weight: '800', wrap: false, align: 'left',
      });
      const remainH = y + h - valTop - (compact ? 3 : 4);
      if (remainH > valNode.height) valNode.y = valTop + (remainH - valNode.height) / 2;
    }
  }

  function drawCategoryTabs(card: Container, x: number, y: number, w: number, h: number) {
    const gap = 3;
    const count = CATEGORIES.length;
    const availW = w - gap * (count - 1);
    const baseSize = availW / count < 46 ? 11 : 12.5;
    const labels = CATEGORIES.map((cat) => t('manorProfile.tabs.' + cat));
    const measureStyle = new TextStyle({
      fontFamily: localeTypography().fontFamily,
      fontSize: baseSize,
      fontWeight: '850',
    });
    const weights = labels.map((label) => Math.max(24, CanvasTextMetrics.measureText(label, measureStyle).width + 8));
    const totalWeight = weights.reduce((sum, item) => sum + item, 0);

    let cursor = x;
    CATEGORIES.forEach((cat, index) => {
      const isLast = index === count - 1;
      const tw = isLast
        ? Math.max(16, x + w - cursor)
        : Math.max(16, Math.round((availW * weights[index]) / totalWeight));
      const tx = cursor;
      cursor += tw + gap;
      const selected = activeCategory === cat;
      drawInteractiveButton(card, tx, y, tw, h, {
        fill: selected ? COLORS.tabActiveFill : COLORS.tabFill,
        border: selected ? COLORS.tabActiveBorder : COLORS.tabBorder,
        borderWidth: selected ? 1.6 : 1.1,
        radius: 8,
        label: 'manor-tab-' + cat,
        text: labels[index],
        textColor: selected ? 0xffffff : COLORS.inkWarm,
        textSize: baseSize,
        textWeight: selected ? '850' : '700',
        textPadX: 2,
        onTap: () => {
          if (activeCategory === cat) return;
          activeCategory = cat;
          gridScroll = 0;
          draw();
        },
      });
    });
  }

  type GridEntry =
    | { kind: 'body'; id: ManorBodyType; relPath: string; label: string; selected: boolean }
    | { kind: 'skin'; id: ManorOwnerAppearance['skin']; relPath: string; hex: string; label: string; selected: boolean }
    | { kind: 'none'; label: string; selected: boolean }
    | { kind: 'part'; field: 'eyes' | 'hair' | 'outfit' | 'shoes' | 'headwear'; id: string; relPath: string; selected: boolean };

  function buildGridEntries(): GridEntry[] {
    if (activeCategory === 'body') {
      const skinDef = manorOwnerCatalog.skins.find((s) => s.id === draftAppearance.skin) ?? manorOwnerCatalog.skins[0];
      return [
        {
          kind: 'body',
          id: 'body_a',
          relPath: skinDef.body_a,
          label: t('manorProfile.bodyA'),
          selected: draftAppearance.bodyType === 'body_a',
        },
        {
          kind: 'body',
          id: 'body_b',
          relPath: skinDef.body_b,
          label: t('manorProfile.bodyB'),
          selected: draftAppearance.bodyType === 'body_b',
        },
      ];
    }
    if (activeCategory === 'skin') {
      return manorOwnerCatalog.skins.map((s) => ({
        kind: 'skin',
        id: s.id as ManorOwnerAppearance['skin'],
        relPath: s.thumb,
        hex: s.hex,
        label: t('manorProfile.skins.' + s.id),
        selected: draftAppearance.skin === s.id,
      }));
    }
    if (activeCategory === 'eyes') {
      return manorOwnerCatalog.eyes.map((item) => ({
        kind: 'part',
        field: 'eyes',
        id: item.id,
        relPath: item.thumb,
        selected: draftAppearance.eyes === item.id,
      }));
    }
    if (activeCategory === 'hair') {
      return manorOwnerCatalog.hair.map((item) => ({
        kind: 'part',
        field: 'hair',
        id: item.id,
        relPath: item.thumb,
        selected: draftAppearance.hair === item.id,
      }));
    }
    if (activeCategory === 'outfit') {
      return manorOwnerCatalog.outfits.map((item) => ({
        kind: 'part',
        field: 'outfit',
        id: item.id,
        relPath: item.thumb,
        selected: draftAppearance.outfit === item.id,
      }));
    }
    if (activeCategory === 'shoes') {
      return manorOwnerCatalog.shoes.map((item) => ({
        kind: 'part',
        field: 'shoes',
        id: item.id,
        relPath: item.thumb,
        selected: draftAppearance.shoes === item.id,
      }));
    }
    return [
      {
        kind: 'none',
        label: t('manorProfile.none'),
        selected: draftAppearance.headwear === null,
      },
      ...manorOwnerCatalog.headwear.map((item) => ({
        kind: 'part' as const,
        field: 'headwear' as const,
        id: item.id,
        relPath: item.thumb,
        selected: draftAppearance.headwear === item.id,
      })),
    ];
  }

  function selectGridEntry(entry: GridEntry) {
    if (entry.kind === 'body') {
      if (draftAppearance.bodyType === entry.id) return;
      draftAppearance = { ...draftAppearance, bodyType: entry.id };
    } else if (entry.kind === 'skin') {
      if (draftAppearance.skin === entry.id) return;
      draftAppearance = { ...draftAppearance, skin: entry.id };
    } else if (entry.kind === 'none') {
      if (draftAppearance.headwear === null) return;
      draftAppearance = { ...draftAppearance, headwear: null };
    } else {
      if (draftAppearance[entry.field] === entry.id) return;
      draftAppearance = { ...draftAppearance, [entry.field]: entry.id };
    }
    stage3DAppearanceKey = undefined;
    draw();
  }

  function drawThumbnailGrid(card: Container, gx: number, gy: number, gw: number, gh: number) {
    const bg = new Graphics();
    bg.roundRect(gx, gy, gw, gh, 10).fill(COLORS.gridBg).stroke({ color: COLORS.gridBorder, width: 1.3 });
    bg.eventMode = 'static';
    bg.hitArea = new Rectangle(gx, gy, gw, gh);
    bg.on('pointerdown', (event: FederatedPointerEvent) => {
      event.stopPropagation();
      if (!active || submitting || !canInteract() || !event.isPrimary || event.button !== 0 || gridMaxScroll <= 0) return;
      const p = layer.toLocal(event.global);
      gridDrag = { pointerId: event.pointerId, startY: p.y, startScroll: gridScroll, moved: false };
    });
    card.addChild(bg);

    const viewport = card.addChild(new Container({ label: 'manor-grid-viewport' }));
    const mask = new Graphics().roundRect(gx + 1, gy + 1, Math.max(1, gw - 2), Math.max(1, gh - 2), 9).fill(0xffffff);
    mask.eventMode = 'none';
    card.addChild(mask);
    viewport.mask = mask;

    const body = viewport.addChild(new Container({ label: 'manor-grid-body' }));
    body.x = gx;

    const entries = buildGridEntries();
    const columns = activeCategory === 'body' ? 2 : 4;
    const padLeft = 6;
    const padRight = 11;
    const padY = 6;
    const gap = 6;
    const usableW = Math.max(40, gw - padLeft - padRight);
    const cellW = (usableW - gap * (columns - 1)) / columns;
    const cellH = activeCategory === 'body'
      ? Math.min(Math.max(124, Math.round(cellW * 1.12)), Math.max(124, gh - padY * 2))
      : activeCategory === 'skin' || activeCategory === 'headwear'
        ? Math.round(cellW + 14)
        : Math.round(cellW);

    entries.forEach((entry, index) => {
      const col = index % columns;
      const row = Math.floor(index / columns);
      const cx = padLeft + col * (cellW + gap);
      const cy = padY + row * (cellH + gap);

      const tile = new Graphics();
      tile.roundRect(cx, cy, cellW, cellH, 9)
        .fill(entry.selected ? COLORS.itemSelectedFill : COLORS.itemFill)
        .stroke({
          color: entry.selected ? COLORS.itemSelectedBorder : COLORS.itemBorder,
          width: entry.selected ? 2.6 : 1.3,
        });
      tile.label = entry.kind === 'none' ? 'manor-item-none' : 'manor-item-' + entry.id;
      tile.eventMode = 'static';
      tile.cursor = 'pointer';
      tile.hitArea = new Rectangle(cx, cy, cellW, cellH);
      tile.on('pointerdown', (event: FederatedPointerEvent) => {
        event.stopPropagation();
        if (!active || submitting || !canInteract() || !event.isPrimary || event.button !== 0) return;
        if (gridMaxScroll > 0) {
          const p = layer.toLocal(event.global);
          gridDrag = { pointerId: event.pointerId, startY: p.y, startScroll: gridScroll, moved: false };
        }
      });
      tile.on('pointertap', (event: FederatedPointerEvent) => {
        event.stopPropagation();
        if (gridBlockTap || !active || submitting || !canInteract()) return;
        selectGridEntry(entry);
      });
      body.addChild(tile);

      if (entry.kind === 'body') {
        const labelH = 22;
        const imgPad = 4;
        mountBodyThumbSprite(
          body,
          entry.id,
          draftAppearance.skin,
          cx + imgPad,
          cy + imgPad,
          cellW - imgPad * 2,
          cellH - labelH - imgPad * 1.2,
        );
        const lbl = textNode(body, entry.label, cx + 6, cy + cellH - labelH, cellW - 12, {
          size: 13, color: COLORS.inkDark, weight: '800', wrap: false, align: 'center',
        });
        lbl.y = cy + cellH - labelH + (labelH - lbl.height) / 2;
      } else if (entry.kind === 'skin') {
        const labelH = 18;
        const imgPad = 3;
        mountAssetSprite(body, entry.relPath, cx + imgPad, cy + imgPad, cellW - imgPad * 2, cellH - labelH - imgPad * 1.2);
        const swatch = new Graphics();
        swatch.eventMode = 'none';
        swatch.circle(cx + 12, cy + 12, 6.2).fill(parseHexColor(entry.hex)).stroke({ color: 0xffffff, width: 1.8 });
        body.addChild(swatch);
        const lbl = textNode(body, entry.label, cx + 4, cy + cellH - labelH, cellW - 8, {
          size: 11.5, color: COLORS.inkWarm, weight: '750', wrap: false, align: 'center',
        });
        lbl.y = cy + cellH - labelH + (labelH - lbl.height) / 2;
      } else if (entry.kind === 'none') {
        const labelH = 18;
        const iconSize = Math.min(44, cellW - 12, cellH - labelH - 8);
        mountAssetSprite(
          body,
          'ui-icons/owner-none.webp',
          cx + (cellW - iconSize) / 2,
          cy + (cellH - labelH - iconSize) / 2 + 2,
          iconSize,
          iconSize,
        );
        const lbl = textNode(body, entry.label, cx + 4, cy + cellH - labelH, cellW - 8, {
          size: 12, color: COLORS.inkMuted, weight: '750', wrap: false, align: 'center',
        });
        lbl.y = cy + cellH - labelH + (labelH - lbl.height) / 2;
      } else {
        const imgPad = 3;
        mountAssetSprite(body, entry.relPath, cx + imgPad, cy + imgPad, cellW - imgPad * 2, cellH - imgPad * 2);
      }

      if (entry.selected) {
        drawCheckBadge(body, cx + cellW - 10, cy + 10);
      }
    });

    const rows = Math.ceil(entries.length / columns);
    const contentH = padY * 2 + rows * cellH + Math.max(0, rows - 1) * gap;
    gridMaxScroll = Math.max(0, contentH - gh);
    gridScroll = clamp(gridScroll, 0, gridMaxScroll);
    body.y = gy - gridScroll;

    gridRect = new Rectangle(gx, gy, gw, gh);
    gridBody = body;

    if (gridMaxScroll > 0) {
      const trackX = gx + gw - 6.5;
      const trackY = gy + 6;
      const trackH = Math.max(16, gh - 12);
      const track = new Graphics();
      track.eventMode = 'none';
      track.roundRect(trackX, trackY, 4, trackH, 2).fill({ color: COLORS.scrollTrack, alpha: 0.7 });
      card.addChild(track);

      const thumbH = Math.max(22, Math.round(trackH * (gh / contentH)));
      const range = Math.max(1, trackH - thumbH);
      const thumb = new Graphics();
      thumb.eventMode = 'none';
      thumb.roundRect(trackX, 0, 4, thumbH, 2).fill({ color: COLORS.scrollThumb, alpha: 0.78 });
      thumb.y = trackY + range * (gridScroll / gridMaxScroll);
      card.addChild(thumb);

      gridThumb = thumb;
      gridThumbTrack = { y: trackY, range };
    } else {
      gridThumb = undefined;
      gridThumbTrack = undefined;
    }
  }

  function syncDraftFromWorld(world: any) {
    const profile = world?.manorProfile;
    draftOwnerName = typeof profile?.ownerName === 'string' && profile.ownerName.trim()
      ? profile.ownerName.trim() : undefined;
    draftEstateName = typeof profile?.estateName === 'string' && profile.estateName.trim()
      ? profile.estateName.trim() : undefined;
    const nextAppearance = sanitizeManorAppearance(profile?.appearance);
    const prevKey = manorAppearanceKey(draftAppearance, expression);
    const nextKey = manorAppearanceKey(nextAppearance, 'smile');
    draftAppearance = nextAppearance;
    expression = 'smile';
    if (prevKey !== nextKey) {
      stage3DAppearanceKey = undefined;
    }
  }

  function collectDetailMetrics(w: any) {
    const estateName = draftEstateName || t('manorProfile.defaultEstateName');
    const ownerName = draftOwnerName || t('manorProfile.defaultOwnerName');
    const runNumber = BigInt(Math.max(0, Number(w?.completedRuns ?? 0)) + 1);
    const coins = BigInt(w?.coins ?? 0n);
    const capsules = BigInt(w?.capsules ?? 0n);
    const decorationShells = BigInt(w?.decorationShells ?? 0n);
    const basicResearchPoints = BigInt(w?.basicResearchPoints ?? 0n);
    const researchPoints = BigInt(w?.researchPoints ?? 0n);

    const totalCatalog = Object.keys(catalog.items).length;
    const unlockedCatalog = Array.isArray(w?.unlocked)
      ? w.unlocked.filter((id: string) => Object.hasOwn(catalog.items, id)).length
      : 0;

    const techCur = w?.tech ? purchasedTechLevels(w) : 0;
    const techTotal = techTotalLevels;

    let doneAch = 0;
    let totalAch = 0;
    if (w?.stats && w?.facilities && w?.stations) {
      const achs = objectives(w).achievements;
      totalAch = achs.length;
      doneAch = achs.filter((item: any) => item.done).length;
    }

    let activeLines = 0;
    let totalLines = 0;
    if (w?.facilities && w?.stations) {
      for (const line of productionSummary(w)) {
        activeLines += line.active;
        totalLines += line.total;
      }
    }

    return {
      estateName,
      ownerName,
      runNumber,
      coins,
      capsules,
      decorationShells,
      basicResearchPoints,
      researchPoints,
      unlockedCatalog,
      totalCatalog,
      techCur,
      techTotal,
      doneAch,
      totalAch,
      activeLines,
      totalLines,
      appearanceKey: manorAppearanceKey(draftAppearance, expression),
    };
  }

  function detailSnapshotKey(m: ReturnType<typeof collectDetailMetrics>): string {
    return [
      m.estateName, m.ownerName, m.appearanceKey, m.runNumber.toString(),
      m.coins.toString(), m.capsules.toString(), m.decorationShells.toString(),
      m.basicResearchPoints.toString(), m.researchPoints.toString(),
      m.unlockedCatalog, m.totalCatalog, m.techCur, m.techTotal,
      m.doneAch, m.totalAch, m.activeLines, m.totalLines,
    ].join('|');
  }

  function enterEditMode() {
    if (!active || submitting || !canInteract() || mode === 'edit') return;
    currentWorld = openOpts?.getWorld?.() ?? currentWorld;
    syncDraftFromWorld(currentWorld);
    errorTip = undefined;
    pendingDetailRedraw = false;
    rotating3D = null;
    reset2DView();
    gridDrag = null;
    gridBlockTap = false;
    tabDrag = null;
    tabBlockTap = false;
    stripDrag = null;
    stripBlockTap = false;
    activeCategory = 'body';
    gridScroll = 0;
    tabScrollX = 0;
    stripScrollX = 0;
    ensureActiveTabVisible = true;
    ensureSelectedStripVisible = true;
    mode = 'edit';
    draw();
  }

  function cancelEditToDetail() {
    if (!active || firstTime || submitting || !canInteract() || mode !== 'edit') return;
    currentWorld = openOpts?.getWorld?.() ?? currentWorld;
    syncDraftFromWorld(currentWorld);
    errorTip = undefined;
    pendingDetailRedraw = false;
    rotating3D = null;
    reset2DView();
    gridDrag = null;
    gridBlockTap = false;
    tabDrag = null;
    tabBlockTap = false;
    stripDrag = null;
    stripBlockTap = false;
    mode = 'detail';
    draw();
  }

  function drawDetailNameplate(
    card: Container,
    x: number,
    y: number,
    w: number,
    h: number,
    estateName: string,
    ownerName: string,
    runNumber: bigint,
  ) {
    const dense = h < 58;
    const bg = new Graphics();
    bg.eventMode = 'none';
    bg.roundRect(x, y, w, h, 10).fill(COLORS.nameFill).stroke({ color: COLORS.nameBorder, width: 1.4 });
    if (w > 16 && h > 16) {
      bg.roundRect(x + 3.5, y + 3.5, w - 7, h - 7, 7).stroke({ color: COLORS.nameInnerBorder, width: 1 });
    }
    card.addChild(bg);

    const padX = dense ? 10 : 14;
    const badgeText = t('manorProfile.runBadge', { run: compact(runNumber) });
    const badgeFontSize = dense ? 11.5 : 13;
    const badgeH = dense ? 20 : 24;
    const badgePadX = dense ? 8 : 11;
    const badgeMaxW = Math.min(Math.round(w * 0.42), 144);
    const badgeMeasureStyle = new TextStyle({
      fontFamily: localeTypography().fontFamily,
      fontSize: badgeFontSize,
      fontWeight: '800',
    });
    const measuredBadgeW = CanvasTextMetrics.measureText(badgeText, badgeMeasureStyle).width;
    const badgeW = clamp(Math.ceil(measuredBadgeW + badgePadX * 2), 54, badgeMaxW);
    const badgeX = x + w - padX - badgeW;

    const estateSize = dense ? 16 : (h >= 74 ? 22 : 19);
    const ownerSize = dense ? 11.5 : (h >= 74 ? 14 : 13);
    const lineGap = dense ? 1 : (h >= 74 ? 3 : 2);
    const estateMaxW = Math.max(40, badgeX - (x + padX) - 8);

    const estateNode = textNode(card, estateName, x + padX, 0, estateMaxW, {
      size: estateSize, color: COLORS.inkDark, weight: '850', wrap: false, align: 'left',
    });
    const ownerText = t('manorProfile.ownerLine', { name: ownerName });
    const ownerEstH = Math.ceil(ownerSize * 1.36);
    const stackH = estateNode.height + lineGap + ownerEstH;
    const stackTop = y + Math.max(4, Math.round((h - stackH) / 2));
    estateNode.y = stackTop;

    const badgeY = clamp(
      Math.round(estateNode.y + (estateNode.height - badgeH) / 2),
      y + 5,
      y + h - badgeH - 5,
    );
    const badgeBg = new Graphics();
    badgeBg.eventMode = 'none';
    badgeBg.roundRect(badgeX, badgeY, badgeW, badgeH, badgeH / 2)
      .fill(COLORS.runBadgeFill)
      .stroke({ color: COLORS.runBadgeBorder, width: 1 });
    card.addChild(badgeBg);

    const badgeLabel = textNode(card, badgeText, badgeX + 4, badgeY, Math.max(12, badgeW - 8), {
      size: badgeFontSize, color: COLORS.runBadgeInk, weight: '800', wrap: false, align: 'center',
    });
    badgeLabel.y = badgeY + (badgeH - badgeLabel.height) / 2;

    const ownerY = estateNode.y + estateNode.height + lineGap;
    const ownerMaxW = badgeY + badgeH + 2 <= ownerY ? Math.max(40, w - padX * 2) : estateMaxW;
    textNode(card, ownerText, x + padX, ownerY, ownerMaxW, {
      size: ownerSize, color: COLORS.inkMuted, weight: '700', wrap: false, align: 'left',
    });
  }

  function drawDetailAssetRows(
    card: Container,
    x: number,
    y: number,
    w: number,
    pillH: number,
    rowGap: number,
    metrics: ReturnType<typeof collectDetailMetrics>,
  ) {
    const colGap = w < 320 ? 6 : 8;
    const radius = Math.min(10, Math.round(pillH * 0.34));
    const iconSize = clamp(Math.round(pillH * 0.64), 16, 24);
    const numSize = clamp(Math.round(pillH * 0.44), 12.5, 16.5);

    const drawRow = (rowY: number, entries: readonly { icon: string; value: string }[]) => {
      const count = entries.length;
      const cellW = (w - colGap * (count - 1)) / count;
      const padX = cellW < 96 ? 6 : 8;
      const gap = cellW < 96 ? 4 : 6;
      const maxTextW = Math.max(20, cellW - padX * 2 - iconSize - gap);

      entries.forEach((entry, index) => {
        const cx = x + index * (cellW + colGap);
        const pill = new Graphics();
        pill.eventMode = 'none';
        pill.roundRect(cx, rowY, cellW, pillH, radius)
          .fill(COLORS.assetPillFill)
          .stroke({ color: COLORS.assetPillBorder, width: 1.2 });
        card.addChild(pill);

        const valNode = textNode(card, entry.value, 0, 0, maxTextW, {
          size: numSize, color: COLORS.assetPillInk, weight: '850', wrap: false, align: 'left',
        });
        const groupW = iconSize + gap + valNode.width;
        const startX = cx + Math.max(padX, (cellW - groupW) / 2);
        mountAssetSprite(card, entry.icon, startX, rowY + (pillH - iconSize) / 2, iconSize, iconSize);
        valNode.position.set(startX + iconSize + gap, rowY + (pillH - valNode.height) / 2);
      });
    };

    drawRow(y, [
      { icon: 'ui-icons/coin.webp', value: compact(metrics.coins) },
      { icon: 'wiki/icons/time-capsule.webp', value: compact(metrics.capsules) },
      { icon: 'ui-icons/decoration-shell.webp', value: compact(metrics.decorationShells) },
    ]);
    drawRow(y + pillH + rowGap, [
      { icon: 'ui-icons/research-point-basic.webp', value: compact(metrics.basicResearchPoints) },
      { icon: 'ui-icons/research-point.webp', value: compact(metrics.researchPoints) },
    ]);
  }

  function drawDetailProgressGrid(
    card: Container,
    x: number,
    y: number,
    w: number,
    cardH: number,
    rowGap: number,
    metrics: ReturnType<typeof collectDetailMetrics>,
  ) {
    const colGap = w < 320 ? 7 : 10;
    const cardW = (w - colGap) / 2;
    const items = [
      {
        icon: 'ui-icons/nav-catalog.webp',
        title: t('manorProfile.stats.catalog'),
        current: metrics.unlockedCatalog,
        total: metrics.totalCatalog,
      },
      {
        icon: 'ui-icons/nav-research.webp',
        title: t('manorProfile.stats.tech'),
        current: metrics.techCur,
        total: metrics.techTotal,
      },
      {
        icon: 'ui-icons/menu-achievements.webp',
        title: t('manorProfile.stats.achievements'),
        current: metrics.doneAch,
        total: metrics.totalAch,
      },
      {
        icon: 'ui-icons/harbor-lines.webp',
        title: t('manorProfile.stats.lines'),
        current: metrics.activeLines,
        total: metrics.totalLines,
      },
    ];

    const padX = cardW < 155 ? 8 : 11;
    const isSmall = cardH < 72;
    const isLarge = cardH >= 96;
    const padTop = isSmall ? 6 : (isLarge ? 12 : 8);
    const padBot = isSmall ? 7 : (isLarge ? 12 : 9);
    const barH = isSmall ? 6.5 : (isLarge ? 9 : 7.5);
    const barGap = isSmall ? 4 : (isLarge ? 8 : 6);
    const titleSize = isSmall ? 13 : (isLarge ? 16.5 : 14.5);
    const valSize = isSmall ? 12 : (isLarge ? 14.5 : 13);
    const textGap = isSmall ? 1 : (isLarge ? 3 : 2);
    const iconGap = cardW < 155 ? 7 : 10;

    items.forEach((item, index) => {
      const col = index % 2;
      const row = Math.floor(index / 2);
      const cx = x + col * (cardW + colGap);
      const cy = y + row * (cardH + rowGap);

      const bg = new Graphics();
      bg.eventMode = 'none';
      bg.roundRect(cx, cy, cardW, cardH, 10)
        .fill(COLORS.itemFill)
        .stroke({ color: COLORS.itemBorder, width: 1.3 });
      card.addChild(bg);

      const barX = cx + padX;
      const barW = Math.max(24, cardW - padX * 2);
      const barY = cy + cardH - padBot - barH;
      const barR = barH / 2;

      const barTrack = new Graphics();
      barTrack.eventMode = 'none';
      barTrack.roundRect(barX, barY, barW, barH, barR)
        .fill(COLORS.progressTrackFill)
        .stroke({ color: COLORS.progressTrackBorder, width: 0.8 });
      const ratio = item.total > 0 ? clamp(item.current / item.total, 0, 1) : 0;
      const isComplete = item.total > 0 && item.current >= item.total;
      const barColor = isComplete ? COLORS.progressGoldFill : COLORS.progressGreenFill;
      if (item.current > 0 && ratio > 0) {
        const fillW = Math.max(barH, Math.min(barW, barW * ratio));
        barTrack.roundRect(barX, barY, fillW, barH, barR).fill(barColor);
      }
      card.addChild(barTrack);

      const upperTop = cy + padTop;
      const upperH = Math.max(24, barY - upperTop - barGap);
      const iconSize = clamp(Math.round(Math.min(upperH * 0.90, cardW * 0.24)), 24, 42);
      const iconX = cx + padX;
      const iconY = upperTop + (upperH - iconSize) / 2;
      mountAssetSprite(card, item.icon, iconX, iconY, iconSize, iconSize);

      const tx = iconX + iconSize + iconGap;
      const tw = Math.max(28, cx + cardW - padX - tx);
      const titleNode = textNode(card, item.title, tx, 0, tw, {
        size: titleSize, color: COLORS.inkDark, weight: '800', wrap: false, align: 'left',
      });
      const valStr = compact(item.current) + ' / ' + compact(item.total);
      const valNode = textNode(card, valStr, tx, 0, tw, {
        size: valSize, color: COLORS.inkMuted, weight: '750', wrap: false, align: 'left',
      });
      const totalTextH = titleNode.height + textGap + valNode.height;
      const textTop = upperTop + Math.max(0, (upperH - totalTextH) / 2);
      titleNode.y = textTop;
      valNode.y = textTop + titleNode.height + textGap;
    });
  }

  function drawDetailBody(
    card: Container,
    panelW: number,
    panelH: number,
    headerH: number,
    landscape: boolean,
    compactLand: boolean,
  ) {
    const metrics = collectDetailMetrics(currentWorld);
    lastDetailSnapshotKey = detailSnapshotKey(metrics);
    pendingDetailRedraw = false;

    if (landscape) {
      const padX = compactLand ? 10 : 14;
      const padY = compactLand ? 8 : 12;
      const colGap = compactLand ? 10 : 14;
      const innerW = panelW - padX * 2;
      const innerY = headerH + padY;
      const innerH = panelH - headerH - padY * 2;

      const leftW = Math.round((innerW - colGap) * 0.43);
      const rightX = padX + leftW + colGap;
      const rightW = innerW - leftW - colGap;

      // Left column: full-height live 2D + 3D terrace stage
      drawPreviewStage(card, padX, innerY, leftW, innerH, true);

      // Right column: nameplate + 2 asset pill rows + 2×2 progress cards + bottom edit CTA
      const secGap = clamp(Math.round(innerH * 0.024), 6, 13);
      const pillRowGap = clamp(Math.round(innerH * 0.017), 5, 10);
      const statRowGap = clamp(Math.round(innerH * 0.022), 6, 12);
      const baseBtnGap = clamp(Math.round(innerH * 0.026), 7, 14);
      const nameCardH = clamp(Math.round(innerH * 0.16), 48, 82);
      const pillH = clamp(Math.round(innerH * 0.088), 28, 44);
      const editBtnH = clamp(Math.round(innerH * 0.105), 36, 54);
      const nonStatH = nameCardH + secGap * 2 + pillH * 2 + pillRowGap + statRowGap + baseBtnGap + editBtnH;
      const statCardH = Math.max(52, Math.floor((innerH - nonStatH) / 2));
      const editBtnY = innerY + innerH - editBtnH;

      let cy = innerY;
      drawDetailNameplate(card, rightX, cy, rightW, nameCardH, metrics.estateName, metrics.ownerName, metrics.runNumber);
      cy += nameCardH + secGap;

      drawDetailAssetRows(card, rightX, cy, rightW, pillH, pillRowGap, metrics);
      cy += pillH * 2 + pillRowGap + secGap;

      drawDetailProgressGrid(card, rightX, cy, rightW, statCardH, statRowGap, metrics);

      drawInteractiveButton(card, rightX, editBtnY, rightW, editBtnH, {
        fill: COLORS.confirmFill,
        border: COLORS.confirmBorder,
        borderWidth: 2,
        radius: 11,
        label: 'manor-profile-edit',
        icon: 'owner-edit',
        iconSize: compactLand ? 19 : 21,
        iconGap: 6,
        text: t('manorProfile.editProfile'),
        textColor: COLORS.inkDark,
        textSize: compactLand ? 15 : 17,
        textWeight: '850',
        onTap: enterEditMode,
      });
    } else {
      const padX = panelW < 340 ? 9 : 12;
      const padTop = 10;
      const padBottom = 10;
      const innerW = panelW - padX * 2;
      const contentTop = headerH + padTop;
      const contentH = panelH - headerH - padTop - padBottom;

      const secGap = clamp(Math.round(contentH * 0.015), 6, 12);
      const pillRowGap = clamp(Math.round(contentH * 0.011), 5, 9);
      const statRowGap = clamp(Math.round(contentH * 0.013), 6, 11);
      const btnGap = clamp(Math.round(contentH * 0.017), 7, 13);
      const editBtnH = clamp(Math.round(contentH * 0.068), 38, 50);
      const nameCardH = clamp(Math.round(contentH * 0.105), 52, 76);
      const pillH = clamp(Math.round(contentH * 0.056), 29, 41);
      const statCardH = clamp(Math.round(contentH * 0.125), 58, 92);

      const lowerH = secGap * 3 + nameCardH + pillH * 2 + pillRowGap + statCardH * 2 + statRowGap + btnGap + editBtnH;
      const stageH = Math.max(100, contentH - lowerH);
      const editBtnY = panelH - padBottom - editBtnH;

      let cy = contentTop;
      drawPreviewStage(card, padX, cy, innerW, stageH, false);
      cy += stageH + secGap;

      drawDetailNameplate(card, padX, cy, innerW, nameCardH, metrics.estateName, metrics.ownerName, metrics.runNumber);
      cy += nameCardH + secGap;

      drawDetailAssetRows(card, padX, cy, innerW, pillH, pillRowGap, metrics);
      cy += pillH * 2 + pillRowGap + secGap;

      drawDetailProgressGrid(card, padX, cy, innerW, statCardH, statRowGap, metrics);

      drawInteractiveButton(card, padX, editBtnY, innerW, editBtnH, {
        fill: COLORS.confirmFill,
        border: COLORS.confirmBorder,
        borderWidth: 2,
        radius: 12,
        label: 'manor-profile-edit',
        icon: 'owner-edit',
        iconSize: 20,
        iconGap: 6,
        text: t('manorProfile.editProfile'),
        textColor: COLORS.inkDark,
        textSize: 17,
        textWeight: '850',
        onTap: enterEditMode,
      });
    }
  }

  async function submitProfile() {
    if (!active || submitting || !canInteract() || !openOpts) return;
    submitting = true;
    errorTip = undefined;
    draw();
    const payload: ManorProfileInput = {
      ...(draftOwnerName ? { ownerName: draftOwnerName } : {}),
      ...(draftEstateName ? { estateName: draftEstateName } : {}),
      appearance: { ...draftAppearance },
    };
    let ok = false;
    try {
      ok = await openOpts.onSubmit(payload);
    } catch {
      ok = false;
    }
    if (!active || disposed) return;
    submitting = false;
    if (ok) {
      if (firstTime) {
        close();
        return;
      }
      if (openOpts.getWorld) {
        const latest = openOpts.getWorld();
        if (latest) {
          currentWorld = latest;
          openOpts.world = latest;
          syncDraftFromWorld(latest);
        }
      } else {
        expression = 'smile';
        stage3DAppearanceKey = undefined;
      }
      errorTip = undefined;
      pendingDetailRedraw = false;
      rotating3D = null;
      reset2DView();
      gridDrag = null;
      gridBlockTap = false;
      tabDrag = null;
      tabBlockTap = false;
      stripDrag = null;
      stripBlockTap = false;
      mode = 'detail';
      draw();
      return;
    }
    errorTip = { message: t('manorProfile.saveFailed'), started: performance.now() };
    draw();
  }

  function drawPortraitEditModal(
    width: number,
    height: number,
    inset: { top: number; bottom: number; left: number; right: number },
  ) {
    const card = layer.addChild(new Container({ label: 'manor-profile-card' }));
    card.position.set(0, 0);
    cardContainer = card;

    const sidePad = clamp(Math.round(width * 0.032), 10, 16);
    const usableH = Math.max(280, height - inset.top - inset.bottom);

    // Bottom warm-cream dock dimensions (roughly 21%-24% of viewport height including inset.bottom)
    const padTop = clamp(Math.round(usableH * 0.015), 11, 14);
    const tabH = clamp(Math.round(width * 0.094), 34, 40);
    const rowGap = clamp(Math.round(usableH * 0.015), 10, 14);
    const padBottom = clamp(Math.round(usableH * 0.019), 12, 18);
    const cardGap = clamp(Math.round(width * 0.023), 7, 11);
    const baseCardW = Math.max(56, Math.floor((width - inset.left - sidePad - cardGap * 4) / 4.45));
    const desiredCardH = clamp(Math.round(baseCardW * 1.28), 82, 124);
    const badgeHeadroom = 7;
    const maxCardH = Math.max(66, Math.round(usableH * 0.25) - padTop - tabH - rowGap - badgeHeadroom - padBottom);
    const cardH = Math.min(desiredCardH, maxCardH);
    const usableDockH = padTop + tabH + rowGap + badgeHeadroom + cardH + padBottom;
    const dockH = usableDockH + inset.bottom;
    const dockY = height - dockH;

    // Top floating bar metrics (computed first so 2D portrait sits cleanly below topBarBottom)
    const topY = inset.top + clamp(Math.round(height * 0.014), 8, 14);
    const topBtnH = clamp(Math.round(width * 0.105), 36, 44);
    const saveW = clamp(Math.round(width * 0.215), 68, 96);
    const topBtnGap = 8;
    const closeD = topBtnH;
    const closeX = width - inset.right - sidePad - closeD;
    const saveX = firstTime
      ? width - inset.right - sidePad - saveW
      : closeX - topBtnGap - saveW;
    const rightGroupLeft = saveX;

    const nameX = inset.left + sidePad;
    const nameW = Math.max(136, rightGroupLeft - nameX - 10);
    const nameRowH = clamp(Math.round(width * 0.078), 28, 34);
    const namePadY = 4;
    const nameCardH = nameRowH * 2 + namePadY * 2;
    const topBarBottom = topY + nameCardH;

    // 1. Full-bleed stage background layer clipped to [0, 0, width, dockY]
    const currentVariant = getSceneVariant();
    const [topStop, midStop, botStop] = STAGE_BG_GRADIENTS[currentVariant] ?? STAGE_BG_GRADIENTS.day;
    stageGradient?.destroy();
    const gradient = new FillGradient({
      type: 'linear',
      start: { x: 0, y: 0 },
      end: { x: 0, y: 1 },
      textureSpace: 'local',
      colorStops: [
        { offset: 0, color: topStop },
        { offset: 0.65, color: midStop },
        { offset: 1, color: botStop },
      ],
    });
    stageGradient = gradient;
    const bg = new Graphics();
    bg.eventMode = 'none';
    bg.rect(0, 0, width, dockY).fill(gradient);
    card.addChild(bg);

    const bgWrap = card.addChild(new Container({ label: 'manor-stage-bg-wrap' }));
    bgWrap.eventMode = 'none';
    const bgMask = new Graphics();
    bgMask.eventMode = 'none';
    bgMask.rect(0, 0, width, dockY).fill(0xffffff);
    card.addChild(bgMask);
    bgWrap.mask = bgMask;

    const stageBgSprite = bgWrap.addChild(new Sprite({ texture: Texture.EMPTY, roundPixels: false, label: 'manor-stage-bg' }));
    stageBgSprite.eventMode = 'none';
    stageBgSprite.visible = false;
    stageBgMount = { sprite: stageBgSprite, sx: 0, sy: 0, sw: width, sh: dockY, anchorX: 0.56 };
    stageBgVariant = undefined;
    syncStageBackground(currentVariant);

    stageRainUpdate = mountSceneRain(bgWrap, { x: 0, y: 0, width, height: dockY });
    stageRainUpdate(performance.now(), getRainAmount());

    stageRect = new Rectangle(0, 0, width, dockY);
    stage3DVisibleInDraw = true;

    // 2. Full-body 2D portrait layer (clipped to the same stage mask)
    const boxY = topBarBottom + 4;
    const boxBottomPad = Math.round(clamp(dockY * 0.025, 10, 18));
    const boxH = Math.max(180, dockY - boxY - boxBottomPad);
    const boxW = Math.round(width * 0.84);
    const boxX = Math.round((width - boxW) / 2);

    const preview2DWrap = card.addChild(new Container({ label: 'manor-preview-2d-wrap' }));
    preview2DWrap.eventMode = 'none';
    preview2DWrap.mask = bgMask;

    const sprite2D = preview2DWrap.addChild(new Sprite({ texture: Texture.EMPTY, roundPixels: false, label: 'manor-preview-2d' }));
    sprite2D.eventMode = 'none';
    sprite2D.visible = false;
    const box = new Rectangle(boxX, boxY, boxW, boxH);
    mounted2DSprite = { sprite: sprite2D, box };

    const { keySuffix } = preview2DTargetSize(box.width, box.height);
    const key2D = manorAppearanceKey(draftAppearance, expression) + keySuffix;
    if (full2DCache?.key === key2D && !full2DCache.texture.destroyed) {
      apply2DTransform(full2DCache.texture);
    } else {
      if (full2DCache && !full2DCache.texture.destroyed) {
        apply2DTransform(full2DCache.texture);
      }
      request2DTexture(box.width, box.height);
    }

    // 3. 2D stage interactive hit area (drag pan, pinch zoom, wheel zoom, double-tap reset)
    const stage2DHit = new Graphics();
    stage2DHit.label = 'manor-preview-2d-hit';
    stage2DHit.eventMode = 'static';
    stage2DHit.cursor = 'grab';
    stage2DHit.hitArea = new Rectangle(0, 0, width, dockY);
    stage2DHit.on('pointerdown', (event: FederatedPointerEvent) => {
      event.stopPropagation();
      if (!active || submitting || !canInteract() || !cardContainer) return;
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      const p = layer.toLocal(event.global);
      const lx = p.x - cardContainer.x;
      const ly = p.y - cardContainer.y;
      stage2DPointers.set(event.pointerId, { x: lx, y: ly });
      if (stage2DPointers.size === 1) {
        stage2DPointerDownPos = { pointerId: event.pointerId, x: lx, y: ly, moved: false };
      } else {
        stage2DPointerDownPos = null;
      }
    });
    card.addChild(stage2DHit);

    // 4. Bottom-right 3D LEGO minifigure + exclusive 360° drag-rotate hit area
    const baseScale2D = Math.min(
      box.width / manorOwnerCatalog.canvas.width,
      box.height / manorOwnerCatalog.canvas.height,
    );
    const portraitW = manorOwnerCatalog.canvas.width * baseScale2D;
    const portraitH = manorOwnerCatalog.canvas.height * baseScale2D;
    const portraitCx = box.x + box.width * 0.5;
    const portraitBottom = box.y + box.height;
    const miniH = clamp(Math.round(portraitH * 0.36), 84, 141);
    const miniW = Math.round(miniH * 0.80);
    const maxMiniX = width - inset.right - miniW - 8;
    const minMiniX = Math.min(Math.round(portraitCx + portraitW * 0.22), maxMiniX);
    const miniX = clamp(Math.round(portraitCx + portraitW * 0.34), minMiniX, maxMiniX);
    const foot2DY = portraitBottom - portraitH * (1 - FOOT_2D_BOTTOM_FRAC);
    const desiredMiniY = Math.round(foot2DY - miniH * FOOT_3D_BOTTOM_FRAC);
    const miniY = clamp(desiredMiniY, topBarBottom + 20, dockY - miniH - 2);

    const stageInst = syncStage3D(miniW, miniH);
    if (stageInst) {
      const sprite3D = card.addChild(new Sprite({ texture: stageInst.texture, roundPixels: false, label: 'manor-preview-3d' }));
      sprite3D.eventMode = 'none';
      sprite3D.position.set(miniX, miniY);
      sprite3D.scale.set(
        miniW / Math.max(1, stageInst.texture.width),
        miniH / Math.max(1, stageInst.texture.height),
      );

      const hitPad = 6;
      const hitLeft = clamp(miniX - hitPad, 0, width);
      const hitTop = clamp(miniY - hitPad, 0, dockY);
      const hitRight = clamp(miniX + miniW + hitPad, 0, width);
      const hitBottom = clamp(miniY + miniH + hitPad, 0, dockY);
      const dragArea = new Graphics();
      dragArea.label = 'manor-preview-3d-drag';
      dragArea.eventMode = 'static';
      dragArea.cursor = 'ew-resize';
      dragArea.hitArea = new Rectangle(
        hitLeft,
        hitTop,
        Math.max(0, hitRight - hitLeft),
        Math.max(0, hitBottom - hitTop),
      );
      dragArea.on('pointerdown', (event: FederatedPointerEvent) => {
        event.stopPropagation();
        if (!active || submitting || !canInteract() || !event.isPrimary || event.button !== 0) return;
        const p = layer.toLocal(event.global);
        rotating3D = { pointerId: event.pointerId, lastX: p.x };
      });
      card.addChild(dragArea);
    }

    // 5. Floating controls layer (above 2D stage hit area; stopPropagation prevents stage drag)
    // 5a. Top-left merged nameplate card with two independent editable rows + 2 pencil badges
    const nameShadow = new Graphics();
    nameShadow.eventMode = 'none';
    nameShadow.roundRect(nameX, topY + 2.5, nameW, nameCardH, 12).fill({ color: 0x3b2814, alpha: 0.18 });
    card.addChild(nameShadow);

    const nameCardBg = new Graphics();
    nameCardBg.roundRect(nameX, topY, nameW, nameCardH, 12)
      .fill(0xfcf6e8)
      .stroke({ color: 0xcab590, width: 1.6 });
    nameCardBg.eventMode = 'static';
    nameCardBg.hitArea = new Rectangle(nameX, topY, nameW, nameCardH);
    nameCardBg.on('pointerdown', (e) => e.stopPropagation());
    nameCardBg.on('pointertap', (e) => e.stopPropagation());
    card.addChild(nameCardBg);

    const nameDivider = new Graphics();
    nameDivider.eventMode = 'none';
    nameDivider.rect(nameX + 10, topY + namePadY + nameRowH - 0.5, Math.max(8, nameW - 20), 1).fill(0xeadcc4);
    card.addChild(nameDivider);

    const nameFontSize = clamp(Math.round(width * 0.038), 12.5, 15.5);
    const leadIconSize = clamp(Math.round(nameRowH * 0.62), 16, 20);
    const drawNameRow = (rowIndex: 0 | 1, field: 'owner' | 'estate') => {
      const ry = topY + namePadY + rowIndex * nameRowH;
      const hitY = rowIndex === 0 ? topY : topY + namePadY + nameRowH;
      const hitH = nameRowH + namePadY;
      const displayValue = field === 'owner'
        ? (draftOwnerName || t('manorProfile.defaultOwnerName'))
        : (draftEstateName || t('manorProfile.defaultEstateName'));

      const rowHit = new Graphics();
      rowHit.label = 'manor-edit-' + field;
      rowHit.eventMode = 'static';
      rowHit.cursor = 'pointer';
      rowHit.hitArea = new Rectangle(nameX, hitY, nameW, hitH);
      rowHit.on('pointerdown', (e) => e.stopPropagation());
      rowHit.on('pointertap', (e) => {
        e.stopPropagation();
        if (!active || submitting || !canInteract() || !openOpts) return;
        openOpts.onEditName(field, displayValue, (nextName) => {
          const defaultName = t(field === 'owner' ? 'manorProfile.defaultOwnerName' : 'manorProfile.defaultEstateName');
          if (field === 'owner') {
            draftOwnerName = nextName === defaultName && !draftOwnerName ? undefined : nextName;
          } else {
            draftEstateName = nextName === defaultName && !draftEstateName ? undefined : nextName;
          }
          draw();
        });
      });
      card.addChild(rowHit);

      const badgeD = Math.min(24, nameRowH - 6);
      const badgeX = nameX + nameW - 9 - badgeD;
      const badgeY = ry + (nameRowH - badgeD) / 2;
      const badgeCircle = new Graphics();
      badgeCircle.eventMode = 'none';
      badgeCircle.circle(badgeX + badgeD / 2, badgeY + badgeD / 2, badgeD / 2)
        .fill(0xf5e9d2)
        .stroke({ color: 0xc9b08a, width: 1.2 });
      card.addChild(badgeCircle);

      const pencilSize = Math.round(badgeD * 0.66);
      mountAssetSprite(
        card,
        'ui-icons/owner-edit.webp',
        badgeX + (badgeD - pencilSize) / 2,
        badgeY + (badgeD - pencilSize) / 2,
        pencilSize,
        pencilSize,
      );

      const leadIconX = nameX + 9;
      const leadIconY = ry + (nameRowH - leadIconSize) / 2;
      mountAssetSprite(
        card,
        field === 'owner' ? 'ui-icons/owner-person.webp' : 'ui-icons/owner-estate.webp',
        leadIconX,
        leadIconY,
        leadIconSize,
        leadIconSize,
      );

      const textX = leadIconX + leadIconSize + 6;
      const textMaxW = Math.max(36, badgeX - textX - 7);
      const rowLabel = textNode(card, displayValue, textX, ry, textMaxW, {
        size: nameFontSize, color: COLORS.inkDark, weight: '800', wrap: false, align: 'left',
      });
      rowLabel.y = ry + (nameRowH - rowLabel.height) / 2;
    };

    drawNameRow(0, 'owner');
    drawNameRow(1, 'estate');

    // 5b. Top-right gold Save/Confirm pill button
    const saveShadow = new Graphics();
    saveShadow.eventMode = 'none';
    saveShadow.roundRect(saveX, topY + 2.5, saveW, topBtnH, topBtnH / 2)
      .fill({ color: submitting ? 0x5c554b : 0x7d4e0b, alpha: 0.28 });
    card.addChild(saveShadow);

    drawInteractiveButton(card, saveX, topY, saveW, topBtnH, {
      fill: submitting ? COLORS.confirmDisabledFill : 0xf2b73b,
      border: submitting ? COLORS.confirmDisabledBorder : 0xb87d1a,
      borderWidth: 2,
      radius: topBtnH / 2,
      label: 'manor-profile-confirm',
      text: firstTime ? t('common.confirm') : t('manorProfile.saveShort'),
      textColor: submitting ? COLORS.inkMuted : COLORS.inkDark,
      textSize: clamp(Math.round(width * 0.042), 14, 17),
      textWeight: '850',
      textPadX: 8,
      disabled: submitting,
      onTap: () => { void submitProfile(); },
    });

    // 5c. Top-right green circular close button (hidden on firstTime)
    if (!firstTime) {
      const closeCx = closeX + closeD / 2;
      const closeCy = topY + closeD / 2;
      const closeR = closeD / 2;

      const closeShadow = new Graphics();
      closeShadow.eventMode = 'none';
      closeShadow.circle(closeCx, closeCy + 2.5, closeR).fill({ color: 0x224427, alpha: 0.30 });
      card.addChild(closeShadow);

      const closeBtn = new Graphics();
      closeBtn.label = 'manor-profile-close';
      closeBtn.circle(closeCx, closeCy, closeR)
        .fill(0x4e8c56)
        .stroke({ color: 0x36673d, width: 2 });
      const arm = closeD * 0.20;
      closeBtn.moveTo(closeCx - arm, closeCy - arm).lineTo(closeCx + arm, closeCy + arm)
        .moveTo(closeCx + arm, closeCy - arm).lineTo(closeCx - arm, closeCy + arm)
        .stroke({ color: 0xffffff, width: 2.8, cap: 'round' });
      closeBtn.eventMode = 'static';
      closeBtn.cursor = 'pointer';
      closeBtn.hitArea = new Rectangle(closeX - 2, topY - 2, closeD + 4, closeD + 4);
      closeBtn.on('pointerdown', (e) => e.stopPropagation());
      closeBtn.on('pointertap', (e) => {
        e.stopPropagation();
        if (!active || submitting || !canInteract()) return;
        cancelEditToDetail();
      });
      card.addChild(closeBtn);
    }

    // 5d. Left vertical stack of 4 expression pills
    const exprX = inset.left + sidePad;
    const exprW = clamp(Math.round(width * 0.215), 68, 92);
    const exprH = clamp(Math.round(width * 0.088), 31, 38);
    const exprGap = clamp(Math.round(height * 0.013), 8, 12);
    const totalExprH = exprH * EXPRESSIONS.length + exprGap * (EXPRESSIONS.length - 1);
    const exprMinY = topBarBottom + 12;
    const exprMaxY = Math.max(exprMinY, dockY - totalExprH - 24);
    const exprStartY = clamp(
      Math.round(topBarBottom + (dockY - topBarBottom) * 0.24),
      exprMinY,
      exprMaxY,
    );
    const exprFontSize = clamp(Math.round(width * 0.038), 12.5, 15);

    EXPRESSIONS.forEach((exprId, index) => {
      const by = exprStartY + index * (exprH + exprGap);
      const selected = expression === exprId;

      const shadow = new Graphics();
      shadow.eventMode = 'none';
      shadow.roundRect(exprX, by + 2, exprW, exprH, exprH / 2).fill({ color: 0x3b2814, alpha: 0.20 });
      card.addChild(shadow);

      drawInteractiveButton(card, exprX, by, exprW, exprH, {
        fill: selected ? 0xf5be41 : 0xf9f2e3,
        border: selected ? 0xc5861b : 0xbda582,
        borderWidth: selected ? 2 : 1.6,
        radius: exprH / 2,
        label: 'manor-expr-' + exprId,
        text: t('manorProfile.expressions.' + exprId),
        textColor: selected ? COLORS.inkDark : COLORS.inkWarm,
        textSize: exprFontSize,
        textWeight: selected ? '850' : '750',
        textPadX: 8,
        onTap: () => {
          if (expression === exprId) return;
          expression = exprId;
          stage3DAppearanceKey = undefined;
          draw();
        },
      });
    });

    // 5e. Right floating Random pill button (aligned with 3rd expression pill, above 3D minifigure)
    const randW = clamp(Math.round(width * 0.24), 78, 104);
    const randH = clamp(Math.round(width * 0.094), 34, 40);
    const randX = width - inset.right - sidePad - randW;
    const randDesiredY = Math.min(exprStartY + 2 * (exprH + exprGap) - 2, miniY - randH - 14);
    const randY = clamp(randDesiredY, topBarBottom + 12, Math.max(topBarBottom + 12, miniY - randH - 8));

    const randShadow = new Graphics();
    randShadow.eventMode = 'none';
    randShadow.roundRect(randX, randY + 2, randW, randH, randH / 2).fill({ color: 0x3b2814, alpha: 0.20 });
    card.addChild(randShadow);

    drawInteractiveButton(card, randX, randY, randW, randH, {
      fill: 0xf9f2e3,
      border: 0xbda582,
      borderWidth: 1.6,
      radius: randH / 2,
      label: 'manor-random',
      icon: 'owner-random',
      iconSize: clamp(Math.round(randH * 0.56), 18, 22),
      iconGap: 5,
      text: t('manorProfile.random'),
      textColor: COLORS.inkDark,
      textSize: clamp(Math.round(width * 0.039), 13, 15.5),
      textWeight: '800',
      onTap: () => {
        draftAppearance = randomManorAppearance();
        stage3DAppearanceKey = undefined;
        ensureSelectedStripVisible = true;
        draw();
      },
    });

    // 6. Bottom warm-cream Dock
    const availDockW = width - inset.left - inset.right;
    const dockBg = new Graphics();
    dockBg.label = 'manor-portrait-dock';
    dockBg.rect(0, dockY, width, dockH).fill(0xfbf5e8);
    dockBg.rect(0, dockY, width, 1.5).fill(0xc9b08a);
    dockBg.eventMode = 'static';
    dockBg.hitArea = new Rectangle(0, dockY, width, dockH);
    dockBg.on('pointerdown', (e) => e.stopPropagation());
    dockBg.on('pointertap', (e) => e.stopPropagation());
    card.addChild(dockBg);

    // 6a. Horizontally scrollable category tabs (centered when all tabs fit)
    const tabY = dockY + padTop;
    const tabGap = clamp(Math.round(width * 0.022), 7, 10);
    const tabFontSize = clamp(Math.round(width * 0.037), 12.5, 15);
    const minTabW = clamp(Math.round(width * 0.155), 52, 68);
    const maxTabW = clamp(Math.round(width * 0.28), 88, 120);
    const tabMeasureStyle = new TextStyle({
      fontFamily: localeTypography().fontFamily,
      fontSize: tabFontSize,
      fontWeight: '850',
    });

    const tabHitBg = new Graphics();
    tabHitBg.eventMode = 'static';
    tabHitBg.hitArea = new Rectangle(0, tabY - 2, width, tabH + 4);
    tabHitBg.on('pointerdown', (event: FederatedPointerEvent) => {
      event.stopPropagation();
      if (!active || submitting || !canInteract() || !event.isPrimary || event.button !== 0 || tabMaxScrollX <= 0) return;
      const p = layer.toLocal(event.global);
      tabDrag = { pointerId: event.pointerId, startX: p.x, startScroll: tabScrollX, moved: false };
    });
    card.addChild(tabHitBg);

    const tabsViewport = card.addChild(new Container({ label: 'manor-tabs-viewport' }));
    const tabsMask = new Graphics().rect(0, tabY - 2, width, tabH + 4).fill(0xffffff);
    tabsMask.eventMode = 'none';
    card.addChild(tabsMask);
    tabsViewport.mask = tabsMask;

    const tBody = tabsViewport.addChild(new Container({ label: 'manor-tabs-body' }));
    tBody.y = tabY;

    const tabVisPad = Math.min(sidePad, 12);
    const tabVisLeft = inset.left + tabVisPad;
    const tabVisRight = width - inset.right - tabVisPad;

    const tabLabels = CATEGORIES.map((cat) => t('manorProfile.tabs.' + cat));
    const tabWidths = tabLabels.map((labelStr) => {
      const measuredW = CanvasTextMetrics.measureText(labelStr, tabMeasureStyle).width;
      return clamp(Math.ceil(measuredW + 20), minTabW, maxTabW);
    });
    const totalTabsW = tabWidths.reduce((sum, tw) => sum + tw, 0) + tabGap * (CATEGORIES.length - 1);
    const tabsCentered = totalTabsW <= availDockW - sidePad * 2;
    const tabStartX = tabsCentered
      ? inset.left + Math.round((availDockW - totalTabsW) / 2)
      : inset.left + sidePad;

    let tabCursor = tabStartX;
    let activeTabBounds: { x: number; w: number } | undefined;

    CATEGORIES.forEach((cat, index) => {
      const labelStr = tabLabels[index];
      const tw = tabWidths[index];
      const tx = tabCursor;
      tabCursor += tw + tabGap;
      const selected = activeCategory === cat;
      if (selected) activeTabBounds = { x: tx, w: tw };

      const tabBtn = new Graphics();
      tabBtn.label = 'manor-tab-' + cat;
      tabBtn.roundRect(tx, 0, tw, tabH, 9)
        .fill(selected ? 0x4b8b54 : 0xf3e7d2)
        .stroke({
          color: selected ? 0x397041 : 0xc9b08a,
          width: selected ? 1.6 : 1.3,
        });
      tabBtn.eventMode = 'static';
      tabBtn.cursor = 'pointer';
      tabBtn.hitArea = new Rectangle(tx, 0, tw, tabH);
      tabBtn.on('pointerdown', (event: FederatedPointerEvent) => {
        event.stopPropagation();
        if (!active || submitting || !canInteract() || !event.isPrimary || event.button !== 0) return;
        if (tabMaxScrollX > 0) {
          const p = layer.toLocal(event.global);
          tabDrag = { pointerId: event.pointerId, startX: p.x, startScroll: tabScrollX, moved: false };
        }
      });
      tabBtn.on('pointertap', (event: FederatedPointerEvent) => {
        event.stopPropagation();
        if (tabBlockTap || !active || submitting || !canInteract()) return;
        if (activeCategory === cat) {
          if (tx - tabScrollX < tabVisLeft) {
            applyTabScroll(tx - tabVisLeft);
          } else if (tx + tw - tabScrollX > tabVisRight) {
            applyTabScroll(tx + tw - tabVisRight);
          }
          return;
        }
        activeCategory = cat;
        gridScroll = 0;
        stripScrollX = 0;
        ensureActiveTabVisible = true;
        ensureSelectedStripVisible = true;
        draw();
      });
      tBody.addChild(tabBtn);

      const lbl = textNode(tBody, labelStr, tx + 6, 0, Math.max(12, tw - 12), {
        size: tabFontSize,
        color: selected ? 0xffffff : 0x4d3b26,
        weight: selected ? '850' : '750',
        wrap: false,
        align: 'center',
      });
      lbl.y = (tabH - lbl.height) / 2;
    });

    if (tabsCentered) {
      tabMaxScrollX = 0;
      tabScrollX = 0;
      ensureActiveTabVisible = false;
    } else {
      const tabContentW = tabCursor - tabGap + inset.right + sidePad;
      tabMaxScrollX = Math.max(0, tabContentW - width);
      if (ensureActiveTabVisible && activeTabBounds) {
        if (activeTabBounds.x - tabScrollX < tabVisLeft) {
          tabScrollX = activeTabBounds.x - tabVisLeft;
        } else if (activeTabBounds.x + activeTabBounds.w - tabScrollX > tabVisRight) {
          tabScrollX = activeTabBounds.x + activeTabBounds.w - tabVisRight;
        }
        ensureActiveTabVisible = false;
      }
      tabScrollX = clamp(tabScrollX, 0, tabMaxScrollX);
    }
    tBody.x = -tabScrollX;
    tabRect = new Rectangle(0, tabY - 2, width, tabH + 4);
    tabBody = tBody;

    // 6b. Single-row horizontally scrollable item card strip (centered when all cards fit)
    const cardY = tabY + tabH + rowGap + badgeHeadroom;
    const stripMaskY = cardY - badgeHeadroom;
    const stripMaskH = cardH + badgeHeadroom + 4;

    const stripHitBg = new Graphics();
    stripHitBg.eventMode = 'static';
    stripHitBg.hitArea = new Rectangle(0, stripMaskY, width, stripMaskH);
    stripHitBg.on('pointerdown', (event: FederatedPointerEvent) => {
      event.stopPropagation();
      if (!active || submitting || !canInteract() || !event.isPrimary || event.button !== 0 || stripMaxScrollX <= 0) return;
      const p = layer.toLocal(event.global);
      stripDrag = { pointerId: event.pointerId, startX: p.x, startScroll: stripScrollX, moved: false };
    });
    card.addChild(stripHitBg);

    const stripViewport = card.addChild(new Container({ label: 'manor-strip-viewport' }));
    const stripMask = new Graphics().rect(0, stripMaskY, width, stripMaskH).fill(0xffffff);
    stripMask.eventMode = 'none';
    card.addChild(stripMask);
    stripViewport.mask = stripMask;

    const sBody = stripViewport.addChild(new Container({ label: 'manor-strip-body' }));
    sBody.y = cardY;

    const entries = buildGridEntries();
    const cardW = activeCategory === 'body'
      ? Math.min(Math.round((availDockW - sidePad * 2 - cardGap) / 2), Math.round(cardH * 1.35))
      : baseCardW;
    const stripVisLeft = inset.left + sidePad;
    const stripVisRight = width - inset.right - sidePad;
    const totalCardsW = entries.length > 0 ? entries.length * cardW + (entries.length - 1) * cardGap : 0;
    const stripCentered = totalCardsW <= availDockW - sidePad * 2;
    const stripStartX = stripCentered
      ? inset.left + Math.round((availDockW - totalCardsW) / 2)
      : inset.left + sidePad;

    let selectedCardBounds: { x: number; w: number } | undefined;
    let selectedBadgePos: { x: number; y: number } | undefined;

    entries.forEach((entry, index) => {
      const cx = stripStartX + index * (cardW + cardGap);
      const cy = 0;
      if (entry.selected) {
        selectedCardBounds = { x: cx, w: cardW };
        selectedBadgePos = { x: cx + cardW - 6, y: cy + 6 };
      }

      const tile = new Graphics();
      tile.roundRect(cx, cy, cardW, cardH, 10)
        .fill(entry.selected ? 0xfff8e4 : 0xfaf3e4)
        .stroke({
          color: entry.selected ? 0xe5a229 : 0xd5be9b,
          width: entry.selected ? 2.8 : 1.3,
        });
      tile.label = entry.kind === 'none' ? 'manor-item-none' : 'manor-item-' + entry.id;
      tile.eventMode = 'static';
      tile.cursor = 'pointer';
      tile.hitArea = new Rectangle(cx, cy, cardW, cardH);
      tile.on('pointerdown', (event: FederatedPointerEvent) => {
        event.stopPropagation();
        if (!active || submitting || !canInteract() || !event.isPrimary || event.button !== 0) return;
        if (stripMaxScrollX > 0) {
          const p = layer.toLocal(event.global);
          stripDrag = { pointerId: event.pointerId, startX: p.x, startScroll: stripScrollX, moved: false };
        }
      });
      tile.on('pointertap', (event: FederatedPointerEvent) => {
        event.stopPropagation();
        if (stripBlockTap || !active || submitting || !canInteract()) return;
        if (entry.selected) {
          if (cx - stripScrollX < stripVisLeft) {
            applyStripScroll(cx - stripVisLeft);
          } else if (cx + cardW - stripScrollX > stripVisRight) {
            applyStripScroll(cx + cardW - stripVisRight);
          }
          return;
        }
        ensureSelectedStripVisible = true;
        selectGridEntry(entry);
      });
      sBody.addChild(tile);

      if (entry.kind === 'body') {
        const labelH = 19;
        const imgPad = 4;
        mountBodyThumbSprite(
          sBody,
          entry.id,
          draftAppearance.skin,
          cx + imgPad,
          cy + imgPad,
          cardW - imgPad * 2,
          cardH - labelH - imgPad * 1.2,
        );
        const lbl = textNode(sBody, entry.label, cx + 5, cy + cardH - labelH, cardW - 10, {
          size: 12, color: COLORS.inkDark, weight: '800', wrap: false, align: 'center',
        });
        lbl.y = cy + cardH - labelH + (labelH - lbl.height) / 2;
      } else if (entry.kind === 'skin') {
        const labelH = 17;
        const imgPad = 4;
        mountAssetSprite(sBody, entry.relPath, cx + imgPad, cy + imgPad, cardW - imgPad * 2, cardH - labelH - imgPad * 1.2);
        const swatch = new Graphics();
        swatch.eventMode = 'none';
        swatch.circle(cx + 11, cy + 11, 5.5).fill(parseHexColor(entry.hex)).stroke({ color: 0xffffff, width: 1.6 });
        sBody.addChild(swatch);
        const lbl = textNode(sBody, entry.label, cx + 4, cy + cardH - labelH, cardW - 8, {
          size: 11, color: COLORS.inkWarm, weight: '750', wrap: false, align: 'center',
        });
        lbl.y = cy + cardH - labelH + (labelH - lbl.height) / 2;
      } else if (entry.kind === 'none') {
        const labelH = 17;
        const iconSize = Math.min(40, cardW - 14, cardH - labelH - 10);
        mountAssetSprite(
          sBody,
          'ui-icons/owner-none.webp',
          cx + (cardW - iconSize) / 2,
          cy + (cardH - labelH - iconSize) / 2 + 2,
          iconSize,
          iconSize,
        );
        const lbl = textNode(sBody, entry.label, cx + 4, cy + cardH - labelH, cardW - 8, {
          size: 11.5, color: COLORS.inkMuted, weight: '750', wrap: false, align: 'center',
        });
        lbl.y = cy + cardH - labelH + (labelH - lbl.height) / 2;
      } else {
        const imgPad = 4;
        mountAssetSprite(sBody, entry.relPath, cx + imgPad, cy + imgPad, cardW - imgPad * 2, cardH - imgPad * 2);
      }
    });

    if (selectedBadgePos) {
      drawCheckBadge(sBody, selectedBadgePos.x, selectedBadgePos.y);
    }

    if (stripCentered) {
      stripMaxScrollX = 0;
      stripScrollX = 0;
      ensureSelectedStripVisible = false;
    } else {
      const stripContentW = inset.left + sidePad + totalCardsW + inset.right + sidePad;
      stripMaxScrollX = Math.max(0, stripContentW - width);
      if (ensureSelectedStripVisible && selectedCardBounds) {
        if (selectedCardBounds.x - stripScrollX < stripVisLeft) {
          stripScrollX = selectedCardBounds.x - stripVisLeft;
        } else if (selectedCardBounds.x + selectedCardBounds.w - stripScrollX > stripVisRight) {
          stripScrollX = selectedCardBounds.x + selectedCardBounds.w - stripVisRight;
        }
        ensureSelectedStripVisible = false;
      }
      stripScrollX = clamp(stripScrollX, 0, stripMaxScrollX);
    }
    sBody.x = -stripScrollX;
    stripRect = new Rectangle(0, stripMaskY, width, stripMaskH);
    stripBody = sBody;

    // 7. Inline error tip below top nameplate
    errorTipAnchorY = topBarBottom + 24;
    if (errorTip) {
      const tipW = Math.min(width - sidePad * 2, 280);
      const label = textNode(layer, errorTip.message, (width - tipW) / 2, errorTipAnchorY, tipW, {
        size: 14, color: palette.red ?? 0xa03221, weight: '850', align: 'center', maxLines: 2,
      });
      label.style.stroke = { color: palette.cream ?? 0xfffdf7, width: 4, join: 'round' };
      label.y = errorTipAnchorY - label.height / 2;
      errorTipNode = label;
    }

    markDirty();
  }

  function draw() {
    if (!active || !layout || disposed) return;
    clearLayer();

    const { x, y, scale, inset } = layout;
    const width = layout.width / scale;
    const height = layout.height / scale;
    layer.position.set(x, y);
    layer.scale.set(scale);
    layer.hitArea = new Rectangle(0, 0, width, height);

    const landscape = width > height;
    if (!landscape && mode === 'edit') {
      drawPortraitEditModal(width, height, inset);
      return;
    }

    // Full-screen warm-dark backdrop shade
    const shade = new Graphics();
    shade.label = 'manor-profile-shade';
    shade.rect(0, 0, width, height).fill({ color: COLORS.shade, alpha: 0.56 });
    shade.eventMode = 'static';
    shade.hitArea = new Rectangle(0, 0, width, height);
    shade.on('pointerdown', (e) => e.stopPropagation());
    shade.on('pointertap', (e) => {
      e.stopPropagation();
      if (!active || firstTime || submitting || !canInteract()) return;
      if (mode === 'edit') cancelEditToDetail();
      else close();
    });
    layer.addChild(shade);

    const availW = Math.max(240, width - inset.left - inset.right);
    const availH = Math.max(280, height - inset.top - inset.bottom);

    const panelW = landscape
      ? Math.min(availW - 20, 880)
      : Math.min(availW - 14, 460);
    const panelH = landscape
      ? Math.min(availH - 16, 600)
      : Math.min(availH - 14, 820);
    const panelX = inset.left + Math.round((availW - panelW) / 2);
    const panelY = inset.top + Math.round((availH - panelH) / 2);

    const compactLand = landscape && height < 460;
    const headerH = landscape ? (compactLand ? 36 : 46) : 42;

    const card = layer.addChild(new Container({ label: 'manor-profile-card' }));
    card.position.set(panelX, panelY);
    cardContainer = card;

    // Card surface absorbs clicks so backdrop doesn't close on inner clicks
    const cardBg = new Graphics();
    cardBg.roundRect(0, 0, panelW, panelH, 16)
      .fill(COLORS.cardFill)
      .stroke({ color: COLORS.cardBorder, width: 2.5 });
    cardBg.eventMode = 'static';
    cardBg.hitArea = new Rectangle(0, 0, panelW, panelH);
    cardBg.on('pointerdown', (e) => e.stopPropagation());
    cardBg.on('pointertap', (e) => e.stopPropagation());
    card.addChild(cardBg);

    // Green title bar
    const header = new Graphics();
    header.eventMode = 'none';
    header.roundRect(1.5, 1.5, panelW - 3, headerH - 1.5, 14).fill(COLORS.headerFill);
    header.rect(1.5, headerH - 12, panelW - 3, 12).fill(COLORS.headerFill);
    header.rect(1.5, headerH - 1.2, panelW - 3, 1.2).fill(COLORS.headerLine);
    card.addChild(header);

    const closeBtnReserve = firstTime ? 16 : headerH + 8;
    const titleW = Math.max(80, panelW - closeBtnReserve * 2);
    const headerTitle = mode === 'detail' ? t('manorProfile.detailTitle') : t('manorProfile.title');
    const titleNode = textNode(card, headerTitle, (panelW - titleW) / 2, 0, titleW, {
      size: compactLand ? 18 : 21, color: 0xffffff, weight: '850', wrap: false, align: 'center',
    });
    titleNode.y = (headerH - titleNode.height) / 2;

    if (!firstTime) {
      const btnSize = Math.min(30, headerH - 10);
      const closeCx = panelW - headerH / 2 - 2;
      const closeCy = headerH / 2;
      drawCloseIcon(card, closeCx, closeCy, btnSize);
      const closeHit = new Graphics();
      closeHit.label = 'manor-profile-close';
      closeHit.eventMode = 'static';
      closeHit.cursor = 'pointer';
      const hitSize = Math.max(36, headerH);
      closeHit.hitArea = new Rectangle(panelW - hitSize, 0, hitSize, headerH);
      closeHit.on('pointerdown', (e) => e.stopPropagation());
      closeHit.on('pointertap', (e) => {
        e.stopPropagation();
        if (!active || submitting || !canInteract()) return;
        if (mode === 'edit') cancelEditToDetail();
        else close();
      });
      card.addChild(closeHit);
    }

    if (mode === 'detail') {
      drawDetailBody(card, panelW, panelH, headerH, landscape, compactLand);
      markDirty();
      return;
    }

    const confirmText = firstTime ? t('manorProfile.confirmFirst') : t('manorProfile.confirmEdit');

    const padX = compactLand ? 10 : 14;
    const padY = compactLand ? 8 : 12;
    const colGap = compactLand ? 10 : 14;
    const innerW = panelW - padX * 2;
    const innerY = headerH + padY;
    const innerH = panelH - headerH - padY * 2;

    const leftW = Math.round((innerW - colGap) * 0.42);
    const rightX = padX + leftW + colGap;
    const rightW = innerW - leftW - colGap;

    // Left column: unified preview stage (2D portrait + bottom-right mini 3D figure) + expression/random row
    const exprH = compactLand ? 28 : 32;
    const leftGap = compactLand ? 6 : 8;
    const stageH = Math.max(140, innerH - exprH - leftGap);

    drawPreviewStage(card, padX, innerY, leftW, stageH, true);
    drawExpressionAndRandomRow(card, padX, innerY + stageH + leftGap, leftW, exprH);

    // Right column: names row + 7 category tabs + scrollable grid + bottom confirm button
    const nameH = compactLand ? 40 : 50;
    const nameGap = 8;
    const nameCardW = (rightW - nameGap) / 2;
    drawNameEditorCard(card, rightX, innerY, nameCardW, nameH, 'owner', false, compactLand);
    drawNameEditorCard(card, rightX + nameCardW + nameGap, innerY, nameCardW, nameH, 'estate', false, compactLand);

    const tabY = innerY + nameH + (compactLand ? 6 : 8);
    const tabH = compactLand ? 28 : 34;
    drawCategoryTabs(card, rightX, tabY, rightW, tabH);

    const confirmH = compactLand ? 38 : 44;
    const confirmY = innerY + innerH - confirmH;
    const gridY = tabY + tabH + (compactLand ? 6 : 8);
    const gridH = Math.max(96, confirmY - gridY - (compactLand ? 7 : 10));
    drawThumbnailGrid(card, rightX, gridY, rightW, gridH);

    errorTipAnchorY = panelY + confirmY - 12;
    drawInteractiveButton(card, rightX, confirmY, rightW, confirmH, {
      fill: submitting ? COLORS.confirmDisabledFill : COLORS.confirmFill,
      border: submitting ? COLORS.confirmDisabledBorder : COLORS.confirmBorder,
      borderWidth: 2,
      radius: 11,
      label: 'manor-profile-confirm',
      text: confirmText,
      textColor: submitting ? COLORS.inkMuted : COLORS.inkDark,
      textSize: compactLand ? 15 : 17,
      textWeight: '850',
      disabled: submitting,
      onTap: () => { void submitProfile(); },
    });

    // Inline error tip if save failed
    if (errorTip) {
      const tipW = Math.min(panelW - 24, 280);
      const label = textNode(layer, errorTip.message, panelX + (panelW - tipW) / 2, errorTipAnchorY, tipW, {
        size: 14, color: palette.red ?? 0xa03221, weight: '850', align: 'center', maxLines: 2,
      });
      label.style.stroke = { color: palette.cream ?? 0xfffdf7, width: 4, join: 'round' };
      label.y = errorTipAnchorY - label.height / 2;
      errorTipNode = label;
    }

    markDirty();
  }

  // Global pointer tracking for 3D drag rotation, 2D drag pan / pinch zoom, and thumbnail grid touch scrolling
  layer.on('globalpointermove', (event: FederatedPointerEvent) => {
    if (!active || disposed) return;
    if (rotating3D && event.pointerId === rotating3D.pointerId) {
      const p = layer.toLocal(event.global);
      const dx = p.x - rotating3D.lastX;
      rotating3D.lastX = p.x;
      if (stage3D && dx !== 0) {
        stage3D.setYaw(stage3D.getYaw() + dx * 0.012);
        if (stage3D.renderNow()) {
          stage3DHasRendered = true;
          stage3DLastRenderAt = performance.now();
          markDirty();
        }
      }
      return;
    }
    if (stage2DPointers.has(event.pointerId) && cardContainer) {
      const p = layer.toLocal(event.global);
      const lx = p.x - cardContainer.x;
      const ly = p.y - cardContainer.y;
      const prev = stage2DPointers.get(event.pointerId)!;
      if (stage2DPointers.size === 1) {
        const dx = lx - prev.x;
        const dy = ly - prev.y;
        prev.x = lx;
        prev.y = ly;
        if (stage2DPointerDownPos && stage2DPointerDownPos.pointerId === event.pointerId) {
          if (Math.hypot(lx - stage2DPointerDownPos.x, ly - stage2DPointerDownPos.y) > 5) {
            stage2DPointerDownPos.moved = true;
          }
        }
        if (dx !== 0 || dy !== 0) {
          pan2DX += dx;
          pan2DY += dy;
          apply2DTransform();
          markDirty();
        }
      } else {
        // Two-finger pinch zoom + midpoint pan
        const entries = Array.from(stage2DPointers.entries());
        const other = entries.find(([id]) => id !== event.pointerId)?.[1];
        if (other) {
          const prevMidX = (prev.x + other.x) * 0.5;
          const prevMidY = (prev.y + other.y) * 0.5;
          const prevDist = Math.hypot(prev.x - other.x, prev.y - other.y);
          prev.x = lx;
          prev.y = ly;
          const nextMidX = (prev.x + other.x) * 0.5;
          const nextMidY = (prev.y + other.y) * 0.5;
          const nextDist = Math.hypot(prev.x - other.x, prev.y - other.y);
          pan2DX += nextMidX - prevMidX;
          pan2DY += nextMidY - prevMidY;
          if (prevDist > 8 && nextDist > 8) {
            zoom2DAt(zoom2D * (nextDist / prevDist), nextMidX, nextMidY);
          } else {
            apply2DTransform();
            markDirty();
          }
        } else {
          prev.x = lx;
          prev.y = ly;
        }
      }
      return;
    }
    if (gridDrag && event.pointerId === gridDrag.pointerId) {
      const p = layer.toLocal(event.global);
      const dy = p.y - gridDrag.startY;
      if (Math.abs(dy) > 6) {
        gridDrag.moved = true;
        gridBlockTap = true;
      }
      if (gridDrag.moved) {
        applyGridScroll(gridDrag.startScroll - dy);
      }
      return;
    }
    if (tabDrag && event.pointerId === tabDrag.pointerId) {
      const p = layer.toLocal(event.global);
      const dx = p.x - tabDrag.startX;
      if (Math.abs(dx) > 6) {
        tabDrag.moved = true;
        tabBlockTap = true;
      }
      if (tabDrag.moved) {
        applyTabScroll(tabDrag.startScroll - dx);
      }
      return;
    }
    if (stripDrag && event.pointerId === stripDrag.pointerId) {
      const p = layer.toLocal(event.global);
      const dx = p.x - stripDrag.startX;
      if (Math.abs(dx) > 6) {
        stripDrag.moved = true;
        stripBlockTap = true;
      }
      if (stripDrag.moved) {
        applyStripScroll(stripDrag.startScroll - dx);
      }
    }
  });

  function endActivePointer(event: FederatedPointerEvent) {
    if (rotating3D && event.pointerId === rotating3D.pointerId) {
      rotating3D = null;
    }
    if (stage2DPointers.has(event.pointerId)) {
      const pos = stage2DPointers.get(event.pointerId)!;
      stage2DPointers.delete(event.pointerId);
      if (stage2DPointerDownPos && stage2DPointerDownPos.pointerId === event.pointerId) {
        const wasTap = !stage2DPointerDownPos.moved && stage2DPointers.size === 0;
        stage2DPointerDownPos = null;
        if (wasTap) {
          const now = performance.now();
          if (stage2DLastTapPos && now - stage2DLastTapAt < 320 &&
              Math.hypot(pos.x - stage2DLastTapPos.x, pos.y - stage2DLastTapPos.y) < 28) {
            stage2DLastTapAt = 0;
            stage2DLastTapPos = undefined;
            if (zoom2D !== 1 || pan2DX !== 0 || pan2DY !== 0) {
              reset2DView();
              apply2DTransform();
              markDirty();
              schedule2DQualityRefresh();
            }
          } else {
            stage2DLastTapAt = now;
            stage2DLastTapPos = { x: pos.x, y: pos.y };
          }
        }
      }
    }
    if (gridDrag && event.pointerId === gridDrag.pointerId) {
      const wasMoved = gridDrag.moved;
      gridDrag = null;
      if (wasMoved) {
        setTimeout(() => { gridBlockTap = false; }, 0);
      }
    }
    if (tabDrag && event.pointerId === tabDrag.pointerId) {
      const wasMoved = tabDrag.moved;
      tabDrag = null;
      if (wasMoved) {
        setTimeout(() => { tabBlockTap = false; }, 0);
      }
    }
    if (stripDrag && event.pointerId === stripDrag.pointerId) {
      const wasMoved = stripDrag.moved;
      stripDrag = null;
      if (wasMoved) {
        setTimeout(() => { stripBlockTap = false; }, 0);
      }
    }
    if (pendingDetailRedraw && active && !disposed && mode === 'detail' && !rotating3D && stage2DPointers.size === 0) {
      pendingDetailRedraw = false;
      draw();
    }
  }

  layer.on('pointerup', endActivePointer);
  layer.on('pointerupoutside', endActivePointer);
  layer.on('pointercancel', endActivePointer);

  layer.on('wheel', (event: any) => {
    if (!active || disposed || !canInteract() || !layout || !cardContainer) return;
    const p = layer.toLocal(event.global);
    const localX = p.x - cardContainer.x;
    const localY = p.y - cardContainer.y;

    // Wheel zoom over the 2D preview stage (anchored at cursor position)
    if (stageRect &&
        localX >= stageRect.x && localX <= stageRect.x + stageRect.width &&
        localY >= stageRect.y && localY <= stageRect.y + stageRect.height) {
      const unit = event.deltaMode === 1 ? 24 : event.deltaMode === 2 ? stageRect.height : 1;
      const factor = Math.exp(-event.deltaY * unit * 0.0018);
      zoom2DAt(zoom2D * factor, localX, localY);
      return;
    }

    // Horizontal wheel scroll over portrait edit category tabs
    if (tabRect && tabMaxScrollX > 0 &&
        localX >= tabRect.x && localX <= tabRect.x + tabRect.width &&
        localY >= tabRect.y && localY <= tabRect.y + tabRect.height) {
      const rawDelta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
      const unit = event.deltaMode === 1 ? 18 : event.deltaMode === 2 ? tabRect.width : 1;
      applyTabScroll(tabScrollX + (rawDelta * unit) / layout.scale);
      return;
    }

    // Horizontal wheel scroll over portrait edit item card strip
    if (stripRect && stripMaxScrollX > 0 &&
        localX >= stripRect.x && localX <= stripRect.x + stripRect.width &&
        localY >= stripRect.y && localY <= stripRect.y + stripRect.height) {
      const rawDelta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
      const unit = event.deltaMode === 1 ? 18 : event.deltaMode === 2 ? stripRect.width : 1;
      applyStripScroll(stripScrollX + (rawDelta * unit) / layout.scale);
      return;
    }

    if (!gridRect || gridMaxScroll <= 0) return;
    if (localX < gridRect.x || localX > gridRect.x + gridRect.width ||
        localY < gridRect.y || localY > gridRect.y + gridRect.height) return;
    const unit = event.deltaMode === 1 ? 18 : event.deltaMode === 2 ? gridRect.height : 1;
    applyGridScroll(gridScroll + (event.deltaY * unit) / layout.scale);
  });

  function close() {
    if (!active) return;
    const wasFirstTime = firstTime;
    const closeCb = openOpts?.onClose;
    active = false;
    firstTime = false;
    mode = 'detail';
    submitting = false;
    openOpts = undefined;
    currentWorld = undefined;
    lastDetailSnapshotKey = undefined;
    pendingDetailRedraw = false;
    errorTip = undefined;
    rotating3D = null;
    reset2DView();
    gridDrag = null;
    gridBlockTap = false;
    tabDrag = null;
    tabBlockTap = false;
    stripDrag = null;
    stripBlockTap = false;
    clear2DCache();
    clearBodyThumbCache();
    disposeStage3D();
    clearLayer();
    layer.visible = false;
    onClosed(wasFirstTime);
    markDirty();
    if (closeCb) queueMicrotask(closeCb);
  }

  return {
    get active() { return active; },
    get firstTime() { return firstTime; },
    get busy() { return submitting; },
    get mode() { return mode; },
    open(options: ManorProfileOpenOptions) {
      if (disposed || !layout) return;
      if (active) close();
      openOpts = options;
      currentWorld = options.getWorld?.() ?? options.world;
      active = true;
      firstTime = Boolean(options.firstTime);
      mode = firstTime ? 'edit' : (options.initialMode ?? 'detail');
      submitting = false;
      lastDetailSnapshotKey = undefined;
      pendingDetailRedraw = false;
      errorTip = undefined;
      rotating3D = null;
      reset2DView();
      gridDrag = null;
      gridBlockTap = false;
      tabDrag = null;
      tabBlockTap = false;
      stripDrag = null;
      stripBlockTap = false;

      syncDraftFromWorld(currentWorld);
      activeCategory = 'body';
      gridScroll = 0;
      tabScrollX = 0;
      stripScrollX = 0;
      ensureActiveTabVisible = true;
      ensureSelectedStripVisible = true;

      layer.visible = true;
      onOpen(firstTime);
      draw();
    },
    refreshWorld(nextWorld: any) {
      if (!active || disposed || !openOpts || !nextWorld) return;
      currentWorld = nextWorld;
      openOpts.world = nextWorld;
      if (mode !== 'detail') return;
      syncDraftFromWorld(nextWorld);
      const nextSnap = detailSnapshotKey(collectDetailMetrics(nextWorld));
      if (nextSnap === lastDetailSnapshotKey) return;
      if (rotating3D || stage2DPointers.size > 0) {
        pendingDetailRedraw = true;
        return;
      }
      draw();
    },
    close,
    resize(nextLayout: any) {
      if (layout === nextLayout) return;
      layout = nextLayout;
      if (active) {
        ensureActiveTabVisible = true;
        ensureSelectedStripVisible = true;
        draw();
      }
    },
    update(now: number) {
      if (!active || disposed) return;
      if (stageBgMount && !stageBgMount.sprite.destroyed) {
        syncStageBackground(getSceneVariant());
      }
      if (stageRainUpdate && stageRainUpdate(now, getRainAmount())) {
        markDirty();
      }
      if (errorTip) {
        const age = now - errorTip.started;
        if (age >= ERROR_TIP_MS) {
          errorTip = undefined;
          if (errorTipNode && !errorTipNode.destroyed) {
            errorTipNode.destroy();
            errorTipNode = undefined;
            markDirty();
          }
        } else if (errorTipNode && !errorTipNode.destroyed) {
          errorTipNode.alpha = Math.max(0, 1 - Math.max(0, age - 1100) / 700);
          markDirty();
        }
      }
      if (stage3DVisibleInDraw) {
        if (!stage3D) {
          if (ensureStage3D()) {
            draw();
            return;
          }
        } else if (!stage3DHasRendered || now - stage3DLastRenderAt >= STAGE_3D_IDLE_INTERVAL_MS) {
          if (stage3D.renderNow()) {
            stage3DHasRendered = true;
            stage3DLastRenderAt = now;
            markDirty();
          }
        }
      }
    },
    refresh() {
      if (active) draw();
    },
    key(event: KeyboardEvent): boolean {
      if (!active || disposed) return false;
      if (event.key === 'Escape') {
        if (!firstTime && !submitting && canInteract()) {
          if (mode === 'edit') cancelEditToDetail();
          else close();
        }
        return true;
      }
      return true;
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      active = false;
      firstTime = false;
      mode = 'detail';
      submitting = false;
      openOpts = undefined;
      currentWorld = undefined;
      lastDetailSnapshotKey = undefined;
      pendingDetailRedraw = false;
      errorTip = undefined;
      rotating3D = null;
      gridDrag = null;
      gridBlockTap = false;
      tabDrag = null;
      tabBlockTap = false;
      stripDrag = null;
      stripBlockTap = false;
      reset2DView();
      clear2DCache();
      clearBodyThumbCache();
      disposeStage3D();
      clearLayer();
      layer.visible = false;
      if (!layer.destroyed) layer.destroy({ children: true });
    },
  };
}
